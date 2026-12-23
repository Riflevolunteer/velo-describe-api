// Reads normalized CSVs from bike_specs/ (filename pattern `<year>_<brand>_spec*.csv`,
// headers already hand-normalized to canonical labels per file — see the "Bikes"
// plan, Step 0) and generates bike-update.sql: idempotent statements (each
// guarded by WHERE NOT EXISTS) that create any missing brands/spec labels,
// insert bikes, and insert one bike_spec row per non-empty CSV cell.
//
// Columns that map onto a column the `bike` table already has (category,
// sizes, colors, weight — see BIKE_FIELD_LABELS) are written straight into
// that bike's row, not as a bike_spec/bike_spec_label — e.g. a "Color"
// column becomes bike.colors, it never mints a "Color" bike_spec_label.
//
// A spec row is only inserted when the source CSV has a non-empty cell for
// that bike — that's different from the source explicitly saying "None" /
// "Not Specified", which IS stored as-is (display-time normalization only).
//
// component_id linking: exact (case-insensitive/trimmed), then substring,
// match of a spec's value_text against component_detail titles read live
// from the DB, so components added directly to the DB (by hand or by the
// ingest-component-catalog skill) are matchable too. Only labels with
// a component_category mapping in LABEL_TO_CATEGORY are matched at all —
// unmapped labels (Fenders, Other Features, ...) are free text with no
// sensible category to search, so they're never linked. Ambiguous substring
// matches (>1 distinct candidate title) or very short titles (<4 chars) are
// skipped rather than guessed.
//
// Run with: node scripts/generate-bike-update-sql.js [file.csv ...]
// With no args, processes every *.csv in bike_specs/. Reads (read-only) from
// the DB configured in .env — same connection as scripts/load-sql.js.

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');
const { buildBrandIndex } = require('../link-classify');

const BIKE_SPECS_DIR = path.join(__dirname, '..', 'bike_specs');
const OUTPUT_SQL = path.join(__dirname, '..', 'bike-update.sql');

function query(conn, sql, params) {
  return new Promise((resolve, reject) => {
    conn.query(sql, params, (err, results) => (err ? reject(err) : resolve(results)));
  });
}

// Optional two-letter country token before "_spec" (1976_raleigh_gb_spec.csv) for
// a second catalogue of the same brand and year from another market.
const FILENAME_PATTERN = /^(\d{4})_([a-zA-Z]+)_(?:([a-z]{2})_)?spec/;
const MIN_COMPONENT_MATCH_LENGTH = 4;

function sqlEscape(value) {
  return String(value).replace(/'/g, "''");
}

function sqlString(value) {
  return value == null || value === '' ? 'NULL' : `'${sqlEscape(value)}'`;
}

function lookupInsert(table, title) {
  const esc = sqlEscape(title);
  return (
    `INSERT INTO ${table} (title) SELECT '${esc}' FROM DUAL ` +
    `WHERE NOT EXISTS (SELECT 1 FROM ${table} WHERE title = '${esc}');`
  );
}

function lookupSubquery(table, idColumn, title) {
  if (!title) return 'NULL';
  return `(SELECT ${idColumn} FROM ${table} WHERE title = '${sqlEscape(title)}')`;
}

function labelLookupInsert(title, sortOrder) {
  const esc = sqlEscape(title);
  return (
    `INSERT INTO bike_spec_label (title, sort_order) SELECT '${esc}', ${sortOrder} FROM DUAL ` +
    `WHERE NOT EXISTS (SELECT 1 FROM bike_spec_label WHERE title = '${esc}');`
  );
}

// One data_source row per source CSV (label = "<year> <brand> catalogue"),
// so every bike/bike_spec row this script inserts can be traced back to the
// catalogue that produced it instead of sitting at source_ref = NULL forever.
// country is the market the catalogue was printed for (ISO 3166-1 alpha-2), or
// null when unknown; the UPDATE only fills a NULL, never overwrites.
function dataSourceLookupInsert(label, citation, country) {
  const escLabel = sqlEscape(label);
  const escCitation = sqlEscape(citation);
  const countrySql = country ? `'${sqlEscape(country)}'` : 'NULL';
  const lines = [
    `INSERT INTO data_source (source_type, label, citation, country) SELECT 'catalogue', '${escLabel}', '${escCitation}', ${countrySql} FROM DUAL ` +
      `WHERE NOT EXISTS (SELECT 1 FROM data_source WHERE source_type = 'catalogue' AND label = '${escLabel}');`,
  ];
  if (country) {
    lines.push(
      `UPDATE data_source SET country = ${countrySql} WHERE source_type = 'catalogue' AND label = '${escLabel}' AND country IS NULL;`
    );
  }
  return lines.join('\n');
}

function dataSourceSubquery(label) {
  return `(SELECT source_id FROM data_source WHERE source_type = 'catalogue' AND label = '${sqlEscape(label)}')`;
}

const LE_CYCLE_1985_MBK = {
  label: 'Le Cycle, October 1985, p. 12 (MBK road range)',
  citation: 'MBK C662 frame and size range, French-market distribution, printed p. 12. https://img1.wsimg.com/blobby/go/008b0b29-a35a-400f-b4a0-6bc53e2d3076/downloads/nouveaut%C3%A9s%20v%C3%A9lo%20course%20Le%20Cycle%2010-85.pdf?ver=1698322479952#page=5',
  country: 'FR',
};

// A country token in the filename makes a distinct source ("1976 Raleigh (GB)
// catalogue"); files without one keep the original label so loaded rows still match.
// Separate same-year brochures without inventing another bike brand or market.
const GAZELLE_TRADE_1971 = 'Gazelle/Locomotief racing trade price list (NL, 20 January 1971)';
const GAZELLE_RETAIL_1972 = 'Gazelle racing retail price list (NL, 20 May 1972)';
const GAZELLE_RETAIL_1973 = 'Gazelle/Locomotief racing retail price list (NL, 24 February 1973)';
const CATALOGUE_EDITIONS = new Map([
  ['1975_gazelle_nl_spec.csv', {
    label: 'Gazelle general catalogue (NL, 1975)',
    citation: 'Gazelle 1975, pp. 2, 6, 10–11, 15. https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614579 ; market configurations and equipment: April 1975 price list 43, pp. 1–2. https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614316',
    country: 'NL',
  }],
  ['1974_gazelle_nl_spec_price_list_42.csv', {
    label: 'Gazelle general price list No. 42 (NL, December 1974)',
    citation: '1974_gazelle_nl_spec_price_list_42.csv; Gazelle Prijslijst, december 1974, No. 42. Sprinter-Race p. 1, Champion Mondial and brake-system key p. 2. https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609558',
    country: 'NL',
  }],
  ['1973_gazelle_nl_spec_retail.csv', {
    label: GAZELLE_RETAIL_1973,
    citation: '1973_gazelle_nl_spec_retail.csv; Gazelle/Locomotief retail price list, 24-2-1973, incl. BTW, printed pp. 1–3 and 5–6. https://ebykr.com/library/gazelle-racing-retail-prices-1973/',
    country: 'NL',
  }],
  ['1972_gazelle_nl_spec_retail.csv', {
    label: GAZELLE_RETAIL_1972,
    citation: '1972_gazelle_nl_spec_retail.csv; Gazelle retail price list, 20-5-1972, incl. BTW, printed pp. 1–3 and 5–7. https://drive.google.com/file/d/1bKO-DtxKuTcv7jusKMPR-sFZQKTZFaT0/view ; E.1/E.2 size range corroborated by same-day trade list, printed p. 3.',
    country: 'NL',
  }],
  ['1971_gazelle_nl_spec_trade.csv', {
    label: GAZELLE_TRADE_1971,
    citation: '1971_gazelle_nl_spec_trade.csv; N.V. Gazelle Rijwielfabriek, dealer prices excluding BTW, effective 20-1-1971, printed pp. 1–14. https://drive.google.com/file/d/0B32pci5b781hdUNjb1ZpOTVkSE0/view',
    country: 'NL',
  }],
  ['1982_gazelle_nl_spec_price_list_59.csv', {
    label: 'Gazelle general price list No. 59 (NL, April 1982)',
    citation: '1982_gazelle_nl_spec_price_list_59.csv; Gazelle Prijslijst, april 1982, Nr. 59, p. 2, Supersport-Race tables and K10d key. https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20567811#page=2',
    country: 'NL',
  }],
  ['1982_gazelle_nl_spec.csv', {
    label: 'Gazelle Champion Mondial catalogue (NL, c.1982)',
    citation: '1982_gazelle_nl_spec.csv; https://ebykr.com/library/gazelle-racing-brochure-1982/; Dutch pp. 4–10, 13–16, imprint 1081-282-1906. Range corroborated by Gazelle April 1982 price list No. 18.',
    country: 'NL',
  }],
  ['1982_gazelle_spec_aero_insert.csv', {
    label: 'Gazelle Champion Mondial German-language insert (c.1982)',
    citation: '1982_gazelle_spec_aero_insert.csv; https://ebykr.com/library/gazelle-racing-brochure-1982/#p18; aerodynamic road build, PDF pp. 18–19. German-language insert; specific market unconfirmed.',
    country: null,
  }],
  ['1971_schwinn_us_spec.csv', {
    label: '1971 Schwinn (US) catalogue',
    citation: '1971_schwinn_us_spec.csv; Schwinn US Hawaii catalogue, pp. 4-19, https://fleetvelo.com/SchwinnCat/flschwinn_1971_1980/; lightweight supplement pp. 2-3, 7-8 and 1971 dealer sheets for P13-9 and Sports Tourer. See CSV page references and catalogue notes.',
    country: 'US',
  }],
  ['1985_bianchi_us_spec.csv', {
    label: '1985 Bianchi (US) catalogue',
    citation: '1985_bianchi_us_spec.csv; https://www.bikeforums.net/classic-vintage/1320968-mid-1980s-bianchi-models-geometry-components.html#post23748332; paired US spec pages, Centenario to Stelvio. CPSC note and 1985 tubing text; exact printing unknown.',
    country: 'US',
  }],
  ['1991_bianchi_us_spec.csv', {
    label: '1991 Bianchi (US) catalogue',
    citation: '1991_bianchi_us_spec.csv; https://www.bikecatalogs.com/download/2798; 1991 cover p. 1, US-market footer p. 19, build specifications pp. 12–19.',
    country: 'US',
  }],
  ['1991_mbk_spec.csv', {
    label: 'MBK Course catalogue (c.1991)',
    citation: '1991_mbk_spec.csv; https://www.velovintageagogo.com/t11952-catalogue-mbk-gamme-course-1991; catalo10-21.png, table21; matching Tobec10627 photos6571-74. c.1991 attribution, TdF1990 lower bound; no printed year; market unconfirmed.',
    country: null,
  }],
  ['1990_pinarello_spec.csv', {
    label: 'Pinarello catalogue (c.1990)',
    citation: '1990_pinarello_spec.csv; https://www.bikecatalogs.com/download/5849; 17-page copy, complete-bike panels PDF4-12, framesets14/16 excluded. c.1990 archive attribution; no printed year. Market unconfirmed.',
    country: null,
  }],
  ['1989_motobecane_spec.csv', {
    label: 'Motobecane Programm 89 (German-language, partial)',
    citation: '1989_motobecane_spec.csv; Rennrad-News post4814861 (ElliRadler, 3 Oct 2020); dated Programm89 cover attachment843312 and Mirage8 EC185 sheet843314 shown together. One recovered model; market unconfirmed.',
    country: null,
  }],
  ['1986_mbk_spec_1986_87_partial.csv', {
    label: 'MBK Course et Loisir (1986/87, partial)',
    citation: '1986_mbk_spec_1986_87_partial.csv; https://www.rennrad-news.de/forum/threads/les-aventures-de-motob%C3%89cane.119041/page-54 post1064; spreads867796/867797; cover846470 prints1986/87. FR inferred from Le Cycle Oct 1985 p.12 (C662 supplement).',
    country: 'FR',
    yearTo: '1987', // Printed two-year edition; preserve both years on new bike rows.
  }],
  ['1988_mbk_spec.csv', {
    label: 'MBK Catalogue 1988, VTT Course et Loisir (FR)',
    citation: '1988_mbk_spec.csv; https://www.ebay.fr/itm/188879659886 photos1-9; cover Catalogue1988, back Edition01/88 MBK Industrie Saint-Quentin; specs photo9 (road), photo2 (MTB); portraits photos3-7.',
    country: 'FR',
  }],
  ['1986_motobecane_de_spec.csv', {
    label: '1986 Motobecane (DE) catalogue',
    citation: '1986_motobecane_de_spec.csv; https://velopedia.online/veloTable record1352, inventory2332 (old1507); cover Programme86 p.1; Deutsche Motobecane Bielefeld p.16; specifications/portraits pp.2-15. Public previews checked against printed panels.',
    country: 'DE',
  }],
  ['1985_motobecane_fr_spec.csv', {
    label: 'Motobecane France Course-Training catalogue (c. 1984-85)',
    citation: 'https://www.bikecatalogs.com/download/3792; undated French Course-Training, archive c.1984-85; provisional DB year1985, not a printed date. Roche1984 p.2 gives lower bound only; France p.12; specs pp.10-11, portraits pp.4-9.',
    country: 'FR',
  }],
  ['1985_motobecane_spec.csv', {
    label: '1985 Motobecane catalogue',
    citation: '1985_motobecane_spec.csv; https://www.bikecatalogs.com/download/3793; original http://equusbicycle.com/bike/motobecane/catalog85/index.html; six-page general catalogue, printed 1985 edition in descriptions pp.2,3,5; specifications p.6, portraits pp.2-5; archive attributes US edition but market not established by the printed pages, country left NULL; distinct from undated French Course-Training brochure download/3792.',
    country: null,
  }],
  ['1983_motobecane_us_spec.csv', {
    label: '1983 Motobecane (US) catalogue',
    citation: '1983_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3790; original scans http://bulgier.net/pics/bike/Catalogs/Motobecane/83/; Volume 2, cover 1983 p.1, copyright 1983 p.2, specification summary p.14; US market explicit p.4, Motobecane/SMC Melville NY p.16; carried-forward warranty effective January 1 1981 is not catalogue year; tables pp.14-15, portraits pp.3-13.',
    country: 'US',
  }],
  ['1982_motobecane_us_spec.csv', {
    label: '1982 Motobecane (US) catalogue',
    citation: '1982_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3789; original scans http://bulgier.net/pics/bike/Catalogs/Motobecane/82/; printed MOTOBECANE 1982 specification table PDF p.14; US market explicit p.12; specifications pp.14-15, portraits pp.3-13. Grand Record rear-derailleur conflict and Mirage Sport weight discrepancy retained in catalogue notes.',
    country: 'US',
  }],
  ['1981_motobecane_us_spec.csv', {
    label: '1981 Motobecane (US) catalogue',
    citation: '1981_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3788; original scans https://bulgier.net/pics/bike/Catalogs/Motobecane/81/; printed copyright 1981 and warranty effective January 1 1981 PDF p.2; US market Motobecane America NJ address and CPSC p.2; specifications pp.14-15, portraits pp.3-13. Table/portrait conflicts retained in catalogue notes.',
    country: 'US',
  }],
  ['1980_motobecane_us_spec.csv', {
    label: '1980 Motobecane (US) catalogue',
    citation: '1980_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3787; original scans http://bulgier.net/pics/bike/Catalogs/Motobecane/80/; indexed 1980, warranty effective January 1 1980 PDF p.8; US market explicit p.2; specification tables pp.6-7 and portraits pp.2-5; Interclub p.4 has only five-speed freewheel stated.',
    country: 'US',
  }],
  ['1979_motobecane_us_spec.csv', {
    label: '1979 Motobecane (US) catalogue',
    citation: '1979_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3786; original https://velobase.com/CatalogScans/Motobecane/1979_Motobecane_catalog.pdf; printed 1979 range PDF p.16, warranty effective July 1 1978; US audience/CPSC pp.2,16; specifications pp.13-14, portraits pp.3-12.',
    country: 'US',
  }],
  ['1977_motobecane_us_spec.csv', {
    label: 'Motobecane US catalogue (c. 1977)',
    citation: '1977_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3784; original scans http://bulgier.net/pics/bike/Catalogs/Motobecane/77/; archive attribution c.1977, no printed year established; US market explicit PDF p.2; specification tables pp.10-11, checked against portraits pp.4-9.',
    country: 'US',
  }],
  ['1973_motobecane_us_spec.csv', {
    label: 'Motobecane US catalogue (c. 1973)',
    citation: '1973_motobecane_us_spec.csv; https://www.bikecatalogs.com/download/3780; archive attribution c.1973, no printed year established; US dealer stamp PDF p.8; specifications p.8, portraits pp.4-7. Grand Touring portrait/table conflict on saddle and rear derailleur preserved.',
    country: 'US',
  }],
  ['1991_bottecchia_it_spec.csv', {
    label: '1991 Bottecchia (IT) catalogue',
    citation: 'The Professional Bike, Teodoro Carnielli & C., Italian edition, imprint 3/91. Complete bicycle specifications pp. 3-6. https://ebykr.com/library/bottecchia-1991-catalog/',
    country: 'IT',
  }],
  ['1972_bottecchia_us_spec.csv', {
    label: 'Bottecchia US catalogue (September 1972)',
    citation: 'https://web.archive.org/web/20110522004035/http://velo-pages.com/main.php?g2_itemId=27995 (archive: 1973; printed BOTT. USA III - 50.000-9/72)',
    country: 'US',
  }],
  ['1973_falcon_spec_merckx.csv', {
    label: 'Falcon Eddy Merckx brochure (c. 1973)',
    citation: 'https://web.archive.org/web/20110521080322/http://velo-pages.com/main.php?g2_itemId=27333',
    country: null, // English manufacturer address does not establish the market.
  }],
]);

function catalogueLabel(year, brand, fileCountry, filename) {
  const edition = filename && CATALOGUE_EDITIONS.get(path.basename(filename));
  if (edition) return edition.label;
  return fileCountry ? `${year} ${brand} (${fileCountry}) catalogue` : `${year} ${brand} catalogue`;
}

// Bike key: brand + title + year + catalogue. A NULL source_ref (a bike loaded
// before provenance existed) still matches so the back-fill can tag it.
function bikeSourceCond(sourceRefSelect) {
  return `AND (source_ref = ${sourceRefSelect} OR source_ref IS NULL)`;
}

// Market the catalogue was printed for, keyed `<year>|<brand>` (lower case) like
// NON_ROAD_SKIP. Only catalogues whose edition is stated in the source; the
// rest stay NULL rather than guessed. A filename token overrides this.
const CATALOGUE_COUNTRY = new Map([
  ['1987|pinarello', 'US'], // GITA brochure: US bulk postage permit, Charlotte NC (p.6)
  ['1970|raleigh', 'US'], ['1973|raleigh', 'US'], ['1974|raleigh', 'US'], ['1975|raleigh', 'US'],
  ['1976|raleigh', 'US'], ['1977|raleigh', 'US'], ['1978|raleigh', 'US'], ['1979|raleigh', 'US'], ['1980|raleigh', 'US'], ['1981|raleigh', 'CA'], ['1986|raleigh', 'US'], // Raleigh Industries of America / Rampar
  ['1982|raleigh', 'GB'], ['1983|raleigh', 'GB'], ['1984|raleigh', 'GB'], ['1987|raleigh', 'GB'], ['1988|raleigh', 'GB'], ['1989|raleigh', 'GB'], // TI Raleigh UK brochures
  ['1970|falcon', 'GB'], ['1973|falcon', 'GB'], ['1974|falcon', 'GB'], ['1978|falcon', 'GB'], ['1986|falcon', 'GB'], // 1986: Falcon Cycles Ltd, Brigg; undated, IceniCAM files it c1992
  ['1986|cinelli', 'US'], // Ten Speed Drive Imports brochure
  ['1979|miyata', 'US'], // Toyoda America Inc., New York / Chicago / Los Angeles (scan pp. 8-9)
  ['1980|miyata', 'US'], // Distributed by Toyoda America Inc., New York / Chicago / Los Angeles (chart footer p. 9)
  ['1981|miyata', 'US'], // US warranty text naming Toyoda ("some states"), CPSC reflectors; a Canadian rep's card is pasted over the back-page address
  ['1982|miyata', 'US'], // warranty p. 16 names TOYODA AMERICA, INC., New York / Chicago / Los Angeles
  ['1983|miyata', 'US'], // back cover: Imported by Miyata Bicycle of America, Inc., Elk Grove IL; printed Apr. 1983
  ['1984|miyata', 'CA'], // back cover edition code "CAN", printed Nov. 1983; no US distributor address (1979-83 name Toyoda / Miyata Bicycle of America)
  // 1985|miyata: no edition marker or distributor address (warranty boilerplate only), country left NULL
  // 1987|miyata: warranty boilerplate only, no edition code or distributor address; country left NULL
  ['1986|miyata', 'US'], // Miyata Bicycle of America, Elk Grove Village IL (back cover)
  ['1982|battaglin', 'IT'], // Cicli Battaglin, Marostica (VI): Italian-language sheets and a 1981-82 lire price list
  ['1970|peugeot', 'NL'], // Dutch-market "Peugeot '70"
  ['1979|peugeot', 'FR'], // French home-market catalogue
  ['1980|peugeot', 'FR'], // "Les velos sport et course" leaflet; the Dutch Peugeotboek is 1980_peugeot_nl_spec.csv
  ['1981|peugeot', 'FR'], // "Les velos sport et course 1981"; the Swiss one-page PY 10 S is 1981_peugeot_ch_spec.csv
  ['1982|peugeot', 'FR'], // "Peugeot 1982. Une bonne odeur de velo."; the Dutch Peugeotboek is 1982_peugeot_nl_spec.csv
  ['1984|peugeot', 'FR'], // "Peugeot Bicyclettes 1984"; the UK brochure is 1984_peugeot_gb_spec.csv
  ['1985|peugeot', 'FR'], // "Bicyclettes Peugeot 1985"; the UK brochure has blurbs only and is not loaded
  ['1986|peugeot', 'FR'], // "Gamme Course" + sport / ville pages (bikeboompeugeot.com); the US "1986 Brochure" is 1986_peugeot_us_spec.csv
  ['1987|peugeot', 'FR'], // undated "Collection Bicyclettes, Gamme Adulte" (no-suffix codes; bikeboompeugeot.com files it under 1988): Alu / Course / Demi-Course / Ville-Tourisme / VTT
  ['1988|peugeot', 'FR'], // undated W-suffix edition (bikeboompeugeot.com files it under 1987); both dated from the cover-dated UK 1987 / 1988 collections, see known-catalogs/peugeot.md
  ['1989|peugeot', 'NL'], // "Peugeot Cycles 1989", Vanderhulst Nederland B.V. (Veenendaal), Dutch text, guilder prices
  ['1983|peugeot', 'CA'], // Velo Sport (1982) Inc., Quebec, bilingual "Pleasure that lasts"; the Dutch kollektie is 1983_peugeot_nl_spec.csv
  ['1981|kalkhoff', 'DE'], // VeloBase "1981 Kalkhoff Catalog" (kalhoff_prospekt_81.pdf), German text; market not stated
  ['1985|bianchi', 'JP'], // Piaggio Japan range sheet
  ['1991|bianchi', 'JP'], // 2velo / labibleduvelo "1991 catalog": Japanese, yen, NBS Co. (Osaka) Japan agent
  ['1992|bianchi', 'JP'], // 2velo "1992 catalog" pp. 17-23: Japanese, yen
  ['1973|bianchi', 'IT'], // VeloBase title "1973 Bianchi Catalog (Italian market)"
  ['1978|bianchi', 'IT'], // labibleduvelocataloguesbianchi "Bianchi 1978": Italian text, no prices; inferred
  ['1940|bianchi', 'IT'], // inferred
  ['1974|motobecane', 'US'], ['1975|motobecane', 'US'], // VeloBase titles "Motobécane - MBK 197x US Catalog"
  ['1986|colnago', 'IT'], // "Catalogo generale"
  ['1987|colnago', 'IT'], // "Catalogo generale 1987", four-language
  ['1988|colnago', 'IT'], // Colnago Concept catalogue, Italian first of four languages (as 1986)
  ['1979|colnago', 'IT'], // four-language export sheet; user chose IT (2026-10-19)
  ['1984|derosa', 'IT'], // Italian/English dealer brochure; user chose IT (2026-10-19). 1989 stays US (GITA dealer catalogue)
  ['1981|bianchi', 'US'], // Vespa of America catalogue
  ['1985|raleigh', 'US'], // Sheldon Brown "1985 Raleigh USA Bicycle Catalogue"
  ['1982|bianchi', 'US'], // US racing brochure ("available in America")
  ['1988|bianchi', 'US'], // US catalogue (saarf dates it 1986)
  ['1990|bianchi', 'US'], // Bianchi USA Inc., South San Francisco
  ['1989|bianchi', 'US'], // gringineer scans: "for the U.S. market" footer, edge code "MB89 Bianchi USA, Inc.", Minnesota dealer stamp
  ['1987|bianchi', 'US'], // US catalogue (stated by the user 2026-10-19)
  ['1993|bianchi', 'US'], // US catalogue (stated by the user 2026-10-19); probable source retrobike "1993 Bianchi Catalogue", English, lbs
  // Peugeot 1971-74: the user chose FR on 2026-10-19. Transcribed specs are
  // Dutch, with two 1974 Extras cells also quoting French blurbs; see the Peugeot notes.
  ['1971|peugeot', 'FR'], ['1972|peugeot', 'FR'], ['1973|peugeot', 'FR'], ['1974|peugeot', 'FR'], ['1975|peugeot', 'NL'], ['1976|peugeot', 'NL'], ['1978|peugeot', 'NL'], // 1975: Dutch-only "Peugeot Modellen '75"; 1976: Dutch "Peugeot '76" (both Cycles Peugeot Nederland; the 1976 PY 10 spec comes from the French April 1976 leaflet)
  ['1989|derosa', 'US'], // GITA Sporting Goods (Charlotte NC) US dealer catalogue
  // Inferred, not stated by the source (user accepted 2026-10-19); correct if the original says otherwise:
  ['1971|raleigh', 'US'], ['1972|raleigh', 'US'], // Sheldon Brown Retro Raleighs PDF (7 pp excerpt, no printer line); DL model numbers and lbs as the 1970 / 1973 US editions
  ['1973|zeus', 'ES'], // Spanish-language catalogue (Zeus-102)
  ['1983|bianchi', 'IT'], ['1984|bianchi', 'IT'], // ebykr / bulgier.net English catalogues published in Italy by Bianchi; no export market named
]);

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

// Brands whose display name isn't just the capitalized filename token (the
// pattern allows only letters, so multi-word names lose their space). The
// bike_brand title and data_source label are both derived from this, so a
// re-run must produce the same spelling or it mints a duplicate brand.
const BRAND_NAMES = {
  derosa: 'De Rosa',
  mbk: 'MBK',
};

function parseFilename(filename) {
  const m = filename.match(FILENAME_PATTERN);
  if (!m) return null;
  const token = m[2].toLowerCase();
  return { year: m[1], brand: BRAND_NAMES[token] || capitalize(token), fileCountry: m[3] ? m[3].toUpperCase() : null };
}

// Models that stay in the source CSVs but are NOT loaded: the bike table is road
// bikes only (road, touring, mountain, track, tandem, cyclocross). On 2026-10-17
// these 51 city, hybrid and children's models were removed from the DB, but their
// rows are still in bike_specs/*.csv, so without this skip any re-run of a
// catalogue puts them back (it did once, with the 1985 Bianchi "Bambina").
// Framesets (frame-only models) are skipped the same way: they carry a frame
// description and no group, so they add bikes with nothing to link.
// Keyed `<year>|<brand lower-case>` (the display brand, e.g. "de rosa");
// titles are the exact first-column values.
// Classified from each bike's specs (bars, tyre and wheel size, fenders, racks,
// gearing) plus the catalogue category, not from model names. Add a model here
// when a new catalogue brings in a non-road one.
const NON_ROAD_SKIP = new Map(
  Object.entries({
    '1973|bianchi': [
      'Rekord 24in 10 vel. ragazzo (00.5.55)', 'Rekord 24in 5 vel. ragazzo (00.5.56)',
      'Rekord 24in 10 vel. tubolari (00.5.68)', 'Rekord 22in 5 vel. ragazzo (00.5.69)',
      'Sebino 28in Condor 4 vel. (00.5.03)', 'Sebino 26in Condor 4 vel. (00.5.63)',
      'Sebino 28in Lusso (00.5.17)', 'Sport Donna/Cortina 26in (00.5.04)',
      'Touring 28in Sport uomo (00.5.64)', 'Touring 26in Sport donna (00.5.65)',
      'Viaggio Lusso uomo (00.5.01)', 'Touring uomo (00.5.60)',
      'Viaggio Lusso donna (00.5.02)', 'Touring Viaggio donna (00.5.61)',
      'Ghisallo 28in Condor 10 vel. (00.5.05)', 'Ghisallo 26in Condor 10 vel. (00.5.62)',
    ],
    '1985|bianchi': ['Bambina'],
    '1987|bianchi': ['Volpe'],
    '1990|bianchi': ['Intercept', 'Equinox', 'Tangent', 'Axis', 'Volpe', 'Backstreet', 'Boardwalk', 'Advantage', 'Mondiale Frameset'],
    '1993|bianchi': ['Volpe', 'Boardwalk', 'Advantage'],
    '1973|falcon': ['Model 58', 'Super-Tourist De Luxe Model 88', 'Super-Tourist De Luxe Model 89', 'Super Tourist Model 82', 'Super Tourist Model 83'],
    '1974|falcon': ['Model 58', 'Super-Tourist De Luxe Model 88', 'Super-Tourist De Luxe Model 89', 'Tourist Model 82', 'Tourist Model 83'],
    '1974|motobecane': ['Nobly'],
    '1975|motobecane': ['Riviera', 'Nobly/3', 'Nobly/10'],
    '1971|peugeot': ['PE 41', 'PE 22', 'PE 40', 'PE 25', 'PE 45'],
    '1972|peugeot': ['PE 41', 'PE 22', 'PE 40', 'PE 25', 'PE 45'],
    '1979|peugeot': ['PA 55 Sport Dames', 'PH 50'],
    '1977|raleigh': ['Record 24'],
    '1983|raleigh': ['Micron 5'],
    // Framesets (frame only, no group): deleted 2026-10-27, 23 bikes, 1 link between them.
    '1979|colnago': ['Nuovo Mexico'],
    '1986|colnago': ['Super', 'Superissimo SLX', 'Mexico', 'Regal', 'Master', 'Krono CX'],
    '1988|colnago': ['Carbon Volo', 'Master', 'Masterpiù', 'Master Krono 26"-28"', 'Special Krono 26"-28"', 'Conic SLX Total Spiral',
      'Esamexico', 'Superissimo SLX', 'Super', 'Super Sprint Frameset', 'Duall', 'Master Mountainbike'],
    '1986|cinelli': ['SLX Super Corsa Frameset'],
    '1989|de rosa': ['Professional SLX', 'Pista'],
  }).map(([key, titles]) => [key, new Set(titles)])
);

function isNonRoad(year, brand, title) {
  return NON_ROAD_SKIP.get(`${year}|${brand.toLowerCase()}`)?.has(title) === true;
}

// Minimal RFC4180-style CSV parser: handles quoted fields with embedded
// commas/newlines and doubled-quote escaping, which these catalog CSVs use.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  const src = text.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inQuotes) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += c;
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function buildSearchText(title, brand) {
  return [title, brand].filter(Boolean).join(' ').slice(0, 90);
}

// Maps a normalized bike_spec label to the component_detail categor(y/ies)
// it should be matched against. Narrows candidates so, e.g., a "Freewheel"
// spec is only compared to Freewheels components, not also Chains — without
// this a lot of period spec text ends up ambiguous across categories that
// happen to share a brand's naming (Regina made both chains and freewheels).
// Shared with the read-only quality report; unmapped labels are not matched.
const { LABEL_TO_CATEGORY } = require('../spec-categories');

// Maps a raw CSV header to one or more canonical bike_spec_labels. Most
// entries here are true splits: a single "Derailleur(s)" column describes
// one period groupset that covers both the front and rear derailleur (same
// make/model for each, as was typical) — it isn't just describing one
// derailleur (see the "Bikes" plan's note on this). Each resulting label is
// matched independently against its own component_category (Front vs. Rear
// Derailleurs — see LABEL_TO_CATEGORY) rather than the ambiguous union of
// both.
//
// "Handlebars / Stem" is a rename, not a split (maps to a single label):
// despite the header naming both, every value in the one catalog that uses
// this header (1973 Zeus) only ever describes the handlebar (e.g. "Cinelli
// Handlebars") — never a stem. Splitting it like Derailleurs would fabricate
// a Stem spec whose text is really just the handlebar's.
const SPLIT_LABELS = {
  derailleur: ['Front Derailleur', 'Rear Derailleur'],
  derailleurs: ['Front Derailleur', 'Rear Derailleur'],
  'handlebars / stem': ['Handlebars'],
  // 1975 Motobecane: one cell names both ("SUPER CHAMPION rims, ELVEZIA
  // tubulars"), and the DB has rows for each, so match under both categories.
  'wheel rims & tires': ['Rims', 'Tyres'],
  // 1981 Kalkhoff: one groupset name covers both parts.
  'bottom bracket and crankset': ['Bottom Bracket', 'Crankset'],
};

function expandLabel(label) {
  const key = label.trim().toLowerCase();
  if (SPLIT_LABELS[key]) return SPLIT_LABELS[key];
  return [LABEL_ALIASES[key] || label.trim()];
}

// Words that tie one part of a split cell to one of its labels, so
// "Simplex rear, Huret front" or "tubulars, rims" still land correctly.
const SPLIT_PART_HINTS = {
  'Front Brake': /\b(front|frt)\b/i,
  'Rear Brake': /\b(rear|rer)\b/i,
  'Front Derailleur': /\bfront\b/i,
  'Rear Derailleur': /\brear\b/i,
  Rims: /\brims?\b/i,
  Tyres: /\b(tires?|tyres?|tubulars?|clinchers?)\b/i,
  'Bottom Bracket': /\b(bottom bracket|bb)\b/i,
  Crankset: /\b(cranks?|crankset|chainwheel)\b/i,
};

// Assigns a split column's cell to its labels. A cell that divides on
// " / ", ", " or "; " into exactly one part per label is shared out —
// by hint word where every part has exactly one, else by position, but
// only when some part carries its own label's hint word and none carries
// another label's ("SUPER CHAMPION rims, ELVEZIA tubulars" -> Rims /
// Tyres). Without that evidence a comma is just prose ("Campagnolo Nuovo
// Record, 12 speed" stays one groupset for both derailleurs). Anything
// else (one groupset name, "Sakae 42/52") is copied whole to every label,
// which was the only behaviour before cell splitting.
function splitCellValue(labels, valueText) {
  const whole = labels.map((label) => ({ label, valueText }));
  if (labels.length < 2) return whole;
  const parts = valueText.split(/\s+\/\s+|,\s+|;\s+/).map((p) => p.trim()).filter(Boolean);
  if (parts.length !== labels.length) return whole;
  const byHint = labels.map((label) => {
    const hint = SPLIT_PART_HINTS[label];
    const hits = hint ? parts.filter((p) => hint.test(p)) : [];
    return hits.length === 1 ? hits[0] : null;
  });
  if (byHint.every(Boolean) && new Set(byHint).size === labels.length) {
    return labels.map((label, i) => ({ label, valueText: byHint[i] }));
  }
  const hints = labels.map((label) => SPLIT_PART_HINTS[label]);
  const ownHit = parts.some((p, i) => hints[i] && hints[i].test(p));
  const crossHit = parts.some((p, i) => hints.some((h, j) => j !== i && h && h.test(p)));
  if (!ownHit || crossHit) return whole;
  return labels.map((label, i) => ({ label, valueText: parts[i] }));
}

// Maps a normalized CSV header to a column already on the `bike` table
// itself, rather than a bike_spec row. These are bike-level attributes, not
// component references, so they should never become a bike_spec_label
// (e.g. "Type"/"Frame Size"/"Color" would otherwise mint new labels that
// duplicate bike.category/sizes/colors).
const BIKE_FIELD_LABELS = {
  type: 'category',
  category: 'category',
  'model category': 'category',
  'type/style': 'category',
  'frame size': 'sizes',
  sizes: 'sizes',
  size: 'sizes',
  'available sizes': 'sizes',
  color: 'colors',
  colors: 'colors',
  'available colors': 'colors',
  'factory colors': 'colors',
  weight: 'weight',
  'weight.': 'weight',
  'weight approx.': 'weight',
  'weight (approx.)': 'weight',
  'average weight': 'weight',
  'weight (lbs)': 'weight',
};

// Canonical spec labels for header variants that mean the same thing.
// Catalogs write "Brakeset"/"Brakes", "Saddle"/"Saddles", "Extras"/"Standard
// Equipment"... and the detail page should show one label per part across
// brands. Keyed on the lowercased header; the original header is still kept
// in bike_spec.raw_label. Singular wins (majority form); "Brakes" wins over
// "Brakeset" because it's the part and the DB category name. Cassette stays
// distinct from Freewheel, and "Other Features" (1940 Bianchi frame notes)
// is not Extras.
const LABEL_ALIASES = {
  frame: 'Frame Material',
  'frame type': 'Frame Material',
  'frame details': 'Frame Material',
  'frame material/tubing': 'Frame Material',
  brakeset: 'Brakes',
  chains: 'Chain',
  'chain type': 'Chain',
  cranksets: 'Crankset',
  freewheels: 'Freewheel',
  'freewheel & chain': 'Freewheel', // Bottecchia: "Quintuple Regina Oro" identifies the freewheel; chain unspecified.
  'gear cluster': 'Freewheel',
  saddles: 'Saddle',
  'seat posts': 'Seatpost',
  'seat post': 'Seatpost',
  stems: 'Stem',
  tires: 'Tyres',
  'tire configuration': 'Tyres',
  'wheel rims & spokes': 'Rims',
  wheels: 'Rims',
  'rims/wheels': 'Rims',
  'shifters/levers': 'Shifters',
  'extras no charge': 'Extras',
  'included accessories': 'Extras',
  'standard equipment': 'Extras',
  miscellaneous: 'Extras',
  haken: 'Toe Clips',
  // 1985 Raleigh (Sheldon Brown scan): its own header wording.
  'shifting levers': 'Shifters',
  'seat pillar': 'Seatpost',
  handlebar: 'Handlebars',
  'special features': 'Extras',
  accessories: 'Extras',
};

// One global display order for canonical labels (frame -> drivetrain ->
// contact points -> wheels -> extras). Labels not listed sort after these,
// in first-seen order. bike_spec_label.sort_order is set from this.
const LABEL_ORDER = [
  'Frame Material', 'Fork', 'Lugs', 'Headset', 'Handlebars', 'Stem', 'Shifters',
  'Brakes', 'Front Brake', 'Rear Brake', 'Brake Levers', 'Front Derailleur', 'Rear Derailleur', 'Gearing', 'Crankset', 'Bottom Bracket',
  'Chain', 'Freewheel', 'Cassette', 'Pedals', 'Toe Clips', 'Saddle', 'Seatpost',
  'Hubs', 'Spokes', 'Rims', 'Tyres', 'Cable & Tape', 'Fenders', 'Chain Guard',
  'Groupset / Components', 'Other Features', 'Extras',
];
const SHARED_LABEL_POSITIONS = new Map([
  ['Shifting Brake Levers', 'Shifters'],
  ['Chainring', 'Crankset'],
  ['Wheelset', 'Rims'],
  ['Front Hub', 'Hubs'],
  ['Rear Hub', 'Hubs'],
]);
const MOTOBECANE_COURSE_TRAINING_HUB_SPLIT = new Set(['D21', 'DM21', 'CT2', 'CTM2']);
const BIANCHI_1993_TYRE_PAIRS = new Map([
  ['Super Grizzly', '26×2.1 in, Kevlar bead'],
  ['Denali', '26×2.1 in'],
  ['Grizzly', '26×2.1 in, Kevlar bead'],
  ['Peregrine', '26×2.1 in'],
]);
const C35_COLLECTION_GOLD = 'C35 Collection C-Record Gold';
const C35_COLLECTION_DURA_ACE = 'C35 Collection Dura-Ace 8V';
const C35_COMPETITION_GOLD = 'C35 Competition C-Record Gold';
const C35_COMPETITION_DURA_ACE = 'C35 Competition Dura-Ace 8V';
const C35_COLLECTIONS = [C35_COLLECTION_GOLD, C35_COLLECTION_DURA_ACE];
const CINELLI_1994_INTEGRATED_CONTROLS = new Map([
  ['Genius Strada', { shifters: 'campagnolo record ergopower', brakeLevers: 'campagnolo record' }],
  ['Proxima', { shifters: 'campagnolo stratos ergopower', brakeLevers: 'campagnolo stratos' }],
  ['Supercorsa', { shifters: 'campagnolo chorus ergopower', brakeLevers: 'campagnolo chorus' }],
  ['Velociraptor', { shifters: 'shimano alivio', brakeLevers: 'shimano alivio' }],
]);

// CSV columns that are about the source document, not the bike, or that are
// deliberately not kept — dropped entirely (no bike column, no bike_spec row).
// Keyed on the lowercased header.
const IGNORED_LABELS = new Set([
  'catalog page reference', // 1974 Motobecane
  'catalog page', // 1975 Motobecane
  'model reference', // 1991 Bottecchia article numbers: not kept as specs (user decision 2026-12-07)
]);

async function readComponentRecords(conn) {
  const rows = await query(
    conn,
    `SELECT d.component_id, d.title, c.title AS category
       FROM component_detail d
       LEFT JOIN component_category c ON c.category_id = d.category_id
      WHERE d.title IS NOT NULL`
  );
  return rows.map((r) => ({ component_id: r.component_id, title: r.title, category: r.category }));
}

// Include catalogue spellings such as Weinmann for Weinmann AG.
async function readComponentBrandNames(conn) {
  const rows = await query(conn, 'SELECT brand_id, title FROM component_brand WHERE title IS NOT NULL');
  const names = [...rows.map((row) => row.title), ...buildBrandIndex(rows, []).map((entry) => entry.phrase)];
  return new Set(names.map(normalizeMakerName));
}

// Brand spellings that differ between these period catalogs and the DB in a
// way punctuation-stripping can't bridge (a genuinely different spelling,
// not just formatting) — e.g. the catalogs write out "T.T.T." while the DB
// uses the numeral form "3ttt". Keyed/valued on the already-period-stripped,
// lowercased word (see normalizeForMatch).
const WORD_ALIASES = {
  ttt: '3ttt',
  // The DB itself spells this inconsistently across categories: "Huret
  // Alvit" (single-L) under Front Derailleurs vs. "Huret Allvit"
  // (double-L) under Rear Derailleurs. Aliasing to one canonical spelling
  // reconciles both, since normalizeForMatch applies this to both the CSV
  // value and every candidate title alike.
  alvit: 'allvit',
  // French catalogs (1974 Motobecane) spell Huret's derailleur "Jubile".
  jubile: 'jubilee',
  // 1983 Raleigh tables print "600AX"; DB rows and the 1981 Kalkhoff say "600 AX".
  '600ax': '600 ax',
  // 1981 Bianchi (Vespa of America) spells Campagnolo/3ttt "Rekord"; no DB
  // title uses it, so this only reaches spec values, never bike titles.
  rekord: 'record',
};

// Collapses hyphens/dashes/slashes/commas to spaces, drops periods,
// normalizes whitespace/case, and applies WORD_ALIASES — so "Regina-Extra" /
// "Regina Extra" compare equal, so do "G.B. Ventoux" / "GB Ventoux" (the DB
// consistently drops periods from abbreviated brand initials like GB, AVA),
// and so do "T.T.T. Record" / "3ttt Record". Em/en dashes and commas count
// as separators so catalog asides like "SIMPLEX PRESTIGE — stem shifter" or
// "SUN TOUR V.G.T., stem power shifter" key cleanly in COMPONENT_OVERRIDES.
function normalizeForMatch(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[-–—/,]/g, ' ')
    .replace(/\./g, '')
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => WORD_ALIASES[word] || word)
    .join(' ');
}

function normalizeMakerName(value) {
  return normalizeForMatch(value.normalize('NFKD')).replace(/[^\p{L}\p{N}]/gu, '');
}

function isMakerOnlyValue(value, label, year, bikeBrand, brandNames) {
  const name = normalizeMakerName(value);
  // These saddle names also occur in the brand table. Their existing
  // overrides carry the applicable model and catalogue years.
  if (label === 'saddle' && (name === 'unicanitor' || (name === 'mundialita' && Number(year) === 1988))) return false;
  return brandNames?.has(name) || (bikeBrand && name === normalizeMakerName(bikeBrand));
}

// Manual overrides for CSV values that are genuinely ambiguous by title text
// alone (multiple plausible DB candidates, so matchComponent would correctly
// refuse to guess) but are known-correct from catalog/domain knowledge. Keyed
// by [component_category title][normalizeForMatch(value)] -> component_id —
// by DB category rather than by CSV label, so that label spelling variants
// ("Rear Derailleur" / "Rear Derailleurs" / "Brakeset" / "Brakes") all reach
// the same entry via LABEL_TO_CATEGORY. Add sparingly — anything the generic
// matcher can resolve on its own shouldn't be here.
//
// An entry is either a component_id, or an array of { from, to, id } ranges
// (inclusive catalog years, either bound optional) for parts that kept one
// name across several versions — "Campagnolo Nuovo Record" in a 1973 and a
// 1983 catalog are different DB rows. The catalog year picks the range; no
// matching range means no link rather than a wrong-era one. A range may also
// carry `bike` (exact bike title) for one catalog's value that means
// different parts on different bikes; the first matching range wins.
function colnago1991Links(bikes, id) {
  return bikes.map(bike => ({ bike, from: 1991, to: 1991, id }));
}

function mbk1988Links(bikes, id) {
  return bikes.map(bike => ({ bike, from: 1988, to: 1988, id }));
}

const mbkNew600ExBikes = ['C656 Super Record II', 'C456 Team Champion'];

function mbk1991Links(bikes, id) {
  return bikes.map(bike => ({ bike, from: 1991, to: 1991, id }));
}

const mbk1991SuperSprints = ['C127 Super Sprint', 'C127D Super Sprint'];
const mbk1991Trainers = ['C207 Trainer', 'C207D Trainer'];
const MIYATA_FREEHUB_CLUSTERS = {
  '1979_miyata_spec.csv': {
    '912': '6 speed for shimano 600ex freehub 13 28 teeth',
  },
  '1980_miyata_spec.csv': {
    '912': 'shimano 6 speed for 600ex freehub 13 28 teeth',
  },
  '1981_miyata_spec.csv': {
    '912': 'shimano 600 ex freehub silver 13 15 17 19 21 24 teeth',
    'Team Miyata': 'shimano dura ace ex freehub gold 13 14 16 18 20 22 teeth',
  },
  '1982_miyata_spec.csv': {
    'Team Miyata': 'shimano dura ace ex ug freehub gold 13 14 16 18 20 22 teeth',
  },
  '1983_miyata_spec.csv': {
    '912': 'shimano 600ug silver 13 24 teeth',
    'Team Miyata': 'dura ace ex ug gold 13 22 teeth',
  },
  '1984_miyata_spec.csv': {
    'Team Miyata': 'shimano dura ace ex cassette ug 6 speed 13 22 teeth',
  },
};

// The Course table gives only the seven-speed count and 13–23T endpoints.
const mbk1991Cassettes = mbk1991Links([...mbk1991Trainers, 'C227 Mirage', 'C387 Mirage Pro'], null);

// Keep the reviewed scopes when fitment-only component records were retired.
// Explicit nulls preserve their catalogue specs and prevent fallback to a different part.
const COMPONENT_OVERRIDES = {
  'Front Derailleurs': {
    'shimano tourney': [...mbk1991Links(['C117 Sprint'], 7608), { id: undefined }],
    'suntour rt': [...mbk1991Links(mbk1991SuperSprints, 12293), { id: undefined }],
    // Campagnolo's November 1971 supplement pairs the Valentino 2050 front with the Velox 2250 rear.
    'campagnolo velox': [{ bike: 'Model 84', from: 1974, to: 1974, id: 2316 }, { id: undefined }],
    'shimano stx se': [{ bike: 'Argento Vivo', from: 1994, to: 1994, id: 12308 }, { id: undefined }], // Shimano's 1994 Special Edition group lists FD-MC31-CH.
    'suntour gpx': [{ bike: 'Brava', from: 1989, to: 1989, id: 2634 }], // GP00 mount family; exact mount unspecified in the catalogue.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'campagnolo record century finish': [{ bike: 'Proto', from: 1991, to: 1991, id: 11814 }],
    'suntour xc pro top pull with narrow cage': [{ bike: 'Equinox', from: 1991, to: 1991, id: 2659 }, { bike: 'Grizzly', from: 1991, to: 1991, id: 2659 }],
    'suntour xc comp top pull with narrow cage': [{ bike: 'Axis', from: 1991, to: 1991, id: 11021 }],
    'shimano ultegra sis hyperglide': [{ bike: 'Virata', from: 1991, to: 1991, id: 2478 }],
    'shimano 105 sc sis hyperglide': [{ bike: 'Alfana', from: 1991, to: 1991, id: 2467 }],
    'shimano exage 500ex sis hyperglide': [{ bike: 'Forza', from: 1991, to: 1991, id: 7570 }],
    'shimano exage 300ex sis hyperglide': [{ bike: 'Premio', from: 1991, to: 1991, id: 2520 }],
    'suntour xc ltd top pull with narrow cage': [{ bike: 'Sika', from: 1991, to: 1991, id: 2658 }],
    'shimano deore dx top pull': [
      { bike: 'Peregrine', from: 1991, to: 1991, id: 2489 }, // FD-M651 is documented in Shimano's June 1991 service instructions.
      { id: undefined }, // Preserve normal matching outside this bike and year.
    ],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "shimano 1055 sis": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: 2467 }],
    "shimano 300 ex sis": [{ bike: "C207 Trainer", from: 1991, to: 1991, id: 2520 }, { bike: "C207D Trainer", from: 1991, to: 1991, id: 2520 }],
    "shimano rx 100 sis": [{ bike: "C227 Mirage", from: 1991, to: 1991, id: 2531 }],
    'shimano ultegra 7v': [{ bike: 'Asolo Ultegra', from: 1990, to: 1990, id: 2478 }], // c.1990 Pinarello: 6400-series 7-speed; other group variants stay unresolved.
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 2313 }],
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: 2313 }],
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: 2313 }], // Original 3.jpg: black-link, three-hole clamp-on Super Record front.
    'campagnolo record con freni e particolari super record': null, // c.1979 Pinarello Record Special: unspecified mixed-group details.

    'huret rider indexed': [{ from: 1988, to: 1988, id: 8962 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. MT30/MT30D 28-38-48 triples: AV 62.1 T Rider.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "campagnolo triumph": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":2314}], // Standard Triomphe double; LX is the triple set. German 1986 pp.10-11.
    "simplex sja222; braze on (portrait)": [{"bike":"C551","from":1985,"to":1985,"id":2575}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "simplex 6600 aérodynamique": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "huret eco system": [{"bike":"Nomade","from":1985,"to":1985,"id":8796},{"bike":"Le Velo","from":1985,"to":1985,"id":8796}], // 1985 Motobecane general catalogue p.6; brand notes.
    "huret rival system": [{"bike":"Mirage","from":1985,"to":1985,"id":null}], // 1985 Motobecane general catalogue p.6; brand notes.
    "motobecane huret rival system": [{"bike":"Mirage Sport","from":1983,"to":1983,"id":null}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "suntour black line": [{"bike":"Jubilee Sport","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "huret aero (table); shimano adamas ax componentry (portrait)": [{"bike":"Profil","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane simplex 6600": [{"bike":"Team Champion","from":1983,"to":1983,"id":null},{"bike":"Team Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane simplex 6000": [{"bike":"Prolight","from":1983,"to":1983,"id":null},{"bike":"Prolight","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo record 1020": [{"bike":"Le Champion","from":1983,"to":1983,"id":null},{"bike":"Le Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "sja102": [{"bike":"Grand Record","from":1983,"to":1983,"id":2573},{"bike":"Grand Record","from":1982,"to":1982,"id":2573}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane simplex sx610 gt sp": [{"bike":"Grand Jubilee","from":1983,"to":1983,"id":null},{"bike":"Grand Jubilee","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane huret rival": [{"bike":"Randonnee","from":1982,"to":1982,"id":null},{"bike":"Mirage Sport","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "suntour spirit": [{"bike":"Nomade II","from":1982,"to":1982,"id":2601}], // 1982 Motobecane US, pp.14-15; brand notes.
    'simplex sx410gt sp': [{bike: 'Grand Jubile', from: 1981, to: 1981, id: null}], // Printed front/rear cell names a rear code; front unresolved.
    "suntour blue line": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":2622},{"bike":"Jubile Sport","from":1981,"to":1981,"id":2622}], // 1981 Motobecane US, pp.14-15; brand notes.
    "suntour spirt": [{"bike":"Nomade 1","from":1981,"to":1981,"id":2601}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "suntour compe vx": [{"bike":"Grand Touring","from":1981,"to":1981,"id":2614},{"bike":"Grand Touring","from":1980,"to":1980,"id":2614},{"bike":"Super Touring","from":1980,"to":1980,"id":2614}],
    "shimano600ex": [{"bike":"Grand Record","from":1980,"to":1980,"id":2480}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "suntour compe v": [{"bike":"Super Mirage","from":1983,"to":1983,"id":2603},{"bike":"Interclub","from":1983,"to":1983,"id":2603},{"bike":"Super Mirage","from":1982,"to":1982,"id":2603},{"bike":"Interclub","from":1982,"to":1982,"id":2603},{"bike":"Super Mirage","from":1981,"to":1981,"id":2603},{"bike":"Super Mirage","from":1980,"to":1980,"id":2603}, {"bike":"Mirage","from":1979,"to":1979,"id":2603},{"bike":"Super Mirage","from":1979,"to":1979,"id":2603},{"bike":"Inter Club","from":1979,"to":1979,"id":2603}],
    "shimano altus lt": [{"bike":"Grand Sprint","from":1980,"to":1980,"id":2485}, {"bike":"Grand Sprint","from":1979,"to":1979,"id":2485}],
    "suntour sl": [{"bike":"Grand Touring","from":1979,"to":1979,"id":null}],
    "suntour cyclone gt": [{"bike":"Grand Jubile","from":1980,"to":1980,"id":null}, {"bike":"Grand Jubile","from":1979,"to":1979,"id":null}],
    "shimano altus st rs": [{"bike":"Nomade Sprint","from":1979,"to":1979,"id":null}],
    // Bottecchia US III, September 1972: grouped Nuovo Record equipment on pp.2–3.
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 2297 }],
    'campagnolo record with derailleur 10 speed': [{ bike: "Giro d'Italia", from: 1972, to: 1972, id: 2297 }], // Record 1052/1, second body.
    // These rear-mech names do not identify the accompanying front derailleur.
    'campagnolo gran turismo with derailleur 10 speed': [{ bike: 'Gran Turismo', from: 1972, to: 1972, id: null }],
    'campagnolo valentino extra with derailleur 10 speed': [
      { bike: 'Special', from: 1972, to: 1972, id: 2316 },
      { bike: 'Lady Special', from: 1972, to: 1972, id: 2316 }, // Campagnolo No. 16 pairs the Valentino 2050 front with Valentino Extra 2170.
    ],
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'sun tour compe v': [{ from: 1978, to: 1978, id: 2603 }],
    'sun tour sl': [{ from: 1978, to: 1978, id: 2616 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "motobecane simplex slja 522": [{ bike: "Team Champion", from: 1984, to: 1984, id: 7283 }],
    "huret high stepper": [{ bike: "Mt. Becane", from: 1984, to: 1984, id: 2443 }],
    'suntour alpha 5000': [{ from: 1987, to: 1987, id: 11418 }], // 1987 Bianchi Sport SX "Derailleurs: SunTour Alpha-5000" front: FD-5000-SS (1988 English catalogue, source 428; 1987 from this fitment)
    'shimano ax 50': [{ bike: 'Victor', from: 1987, to: 1987, id: 2459 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 204gs': [{ bike: 'Trail Runner', from: 1987, to: 1987, id: 2543 }, { bike: 'Valley Runner', from: 1987, to: 1987, id: 2543 }, { bike: 'Path Winder', from: 1987, to: 1987, id: 2543 }, { bike: '615 GT', from: 1987, to: 1987, id: 2543 }, { bike: '215 ST', from: 1987, to: 1987, id: 2543 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour xc sport 7000 ic': [{ bike: 'Terra Runner', from: 1987, to: 1987, id: 2660 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 2496 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore xt': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 2499 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 206': [{ bike: '512', from: 1987, to: 1987, id: 2544 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 105': [{ bike: '712', from: 1987, to: 1987, id: 2462 }, { from: 1988, to: 1988, id: 2462 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 2481 }, { bike: 'Omnium', from: 1987, to: 1987, id: 2481 }, { bike: '912', from: 1987, to: 1987, id: 2481 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace fd brazed on': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 2510 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 2510 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 2510 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 2510 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour trimec': [{ bike: '110', from: 1983, to: 1983, id: 2654 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano a 105': [{ bike: '310', from: 1983, to: 1983, id: 2466 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour bl': [{ bike: '710', from: 1983, to: 1983, id: 2622 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour new 7': [{ bike: 'Sport-10', from: 1985, to: 1985, id: 2641 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano fdz 204': [{ bike: '110', from: 1984, to: 1984, id: 2543 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour bl': [{ bike: '710', from: 1982, to: 1982, id: 2622 }, { bike: '610', from: 1982, to: 1982, id: 2622 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour vii': [{ bike: '210', from: 1981, to: 1981, id: 2641 }, { bike: '110', from: 1981, to: 1981, id: 2641 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour seven': [{ bike: '210', from: 1980, to: 1980, id: 2641 }, { bike: '110', from: 1980, to: 1980, id: 2641 }, { bike: '110L', from: 1980, to: 1980, id: 2641 }, { bike: '710', from: 1979, to: 1979, id: 2641 }, { bike: '600', from: 1979, to: 1979, id: 2641 }, { bike: '400', from: 1979, to: 1979, id: 2641 }, { bike: '310', from: 1979, to: 1979, id: 2641 }, { bike: '200', from: 1979, to: 1979, id: 2641 }], // 1979 Miyata: printed component; see catalogue review notes.
    // 1991 Colnago: printed group defaults, scoped to this catalogue year.
    // Gold uses the specific Delta Gold brake row; other links identify families.
    // The unresolved Super Record 8V wording is held out of this ingest.
    // No 6/7-speed Syncro or later Ergopower inferred for the 8V lever specs.
    'shimano dura ace 8v': [{ from: 1991, to: 1991, id: 2511 }],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 2511 }],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: 2283 }],
    'campagnolo c record syncro gold plated': [{ from: 1991, to: 1991, id: 2283 }],
    'campagnolo chorus 8v syncro': [
      { bike: 'Conic SLX 91 Chorus 8V', from: 1991, to: 1991, id: 12901 }, // The catalogue specifies a braze-on fitting.
      { from: 1991, to: 1991, id: 2286 },
    ],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: 2302 }],
    'campagnolo centaur 8v': [{ from: 1991, to: 1991, id: null }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: 2487 }],
    'shimano deore xt sti': [{ from: 1991, to: 1991, id: 2501 }],
    // 1992 Colnago MTB groups, preserving the printed STI wording.
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 2501 }],
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 2487 }],
    'shimano deore lx sti': [{ bike: 'De Luxe', from: 1992, to: 1992, id: 2491 }],
    // 1992 Colnago Maxim: "400 STI" is Exage 400LX (M400), distinct from Deore LX.
    'shimano 400 sti': [{ bike: 'Maxim', from: 1992, to: 1992, id: 7589 }], // FD-M400
    'campagnolo c record': [{ to: 1991, id: 2283 }, { from: 1992, to: 1994, id: 2306 }], // C-Record (1985-91) / FD-01SRE, Record (C-Record renamed Record for 1992);/ 1992 Bianchi (JP): 1992-range row
    'campagnolo athena': [{ to: 1991, id: 2281 }, { from: 1992, to: 1994, id: 7044 }], // Athena (1988-91) / FD-01SAT, Athena RS;/ 1992 Bianchi (JP): 1992-range row
    'shimano 600 ultegra 8 speed': 2479, // 1992 Bianchi Virata: FD-6401 (8-speed generation, 1992-97)
    'shimano 105sc': [{ from: 1990, to: 1992, id: 2467 }, { from: 1993, id: 2468 }], // FD-1055 to 1992, FD-1056 from 1993
    'shimano rx100': [{ from: 1989, to: 1993, id: 2531 }], // FD-A550-B / -F; FD-A551 (8750) only from 1994
    // 1991 / 1992 Bianchi (JP) catalogues
    'shimano 105sc (1055)': 2467, // FD-1055
    'suntour xc ltd': 2658, // FD-XL00-GXH
    'suntour xc pro': 2659, // FD-XP00 / XP01-GXH
    // 2026-11-02 front derailleur pass.
    'gipiemme cronosprint': [{ from: 1982, to: 1982, id: 2369 }], // 1982 Battaglin Marostica: Crono Sprint 802 DD (1982-86)
    'raleigh shimano 400': [{ from: 1978, to: 1978, id: 2453 }], // 1978 Raleigh Record: EC-400, Shimano-400 (1977-79)
    'simplex sx32': [{ from: 1986, to: 1986, id: 2578 }], // 1986 Peugeot PH 13: SX A32 double (1983-89)
    'simplex spidel': [{ from: 1981, to: 1981, id: 7283 }], // 1981 Peugeot (CH) PY 10 S: SLJ A522, as the 1981 PY 10 S "Spidel SLJ" (judgement call)
    'alfa junior': [{ from: 1973, to: 1973, id: 2682 }], // 1973 Zeus Z 41: the Alfa front, as "Alfa 72" (judgement call)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 2510 }, { bike: '1200', from: 1979, to: 1979, id: 7434 }, { from: 1986, to: 1986, id: 2510 }], // FD-7400
    'shimano new 600 ex': [
      ...mbk1988Links(mbkNew600ExBikes, 2481), // FD-6207 shared by the friction and SIS builds
      { bike: '912', from: 1984, to: 1985, id: 2481 }, { from: 1986, to: 1986, id: 2481 },
    ],
    'shimano deore xt gs': [{ from: 1986, to: 1986, id: 2497 }], // FD-M700 (printed "Deore XT-GS")
    'shimano z 202': [{ bike: '112', from: 1987, to: 1987, id: 2542 }, { bike: '100', from: 1987, to: 1987, id: 2542 }, { bike: '90', from: 1985, to: 1985, id: 2542 }, { bike: 'Street Runner', from: 1985, to: 1985, id: 2542 }, { from: 1986, to: 1986, id: 2542 }], // FD-Z202-HS
    'shimano z 204': [{ bike: '312', from: 1987, to: 1987, id: 2543 }, { bike: '110', from: 1985, to: 1985, id: 2543 }, { from: 1986, to: 1986, id: 2543 }], // FD-Z204 / FD-Z204-GS
    'shimano z 204 gs': [{ bike: 'Terra Runner OR', from: 1985, to: 1985, id: 2543 }, { bike: '210', from: 1985, to: 1985, id: 2543 }, { from: 1986, to: 1986, id: 2543 }], // FD-Z204 / FD-Z204-GS
    'shimano z 206 gs': [{ bike: '610', from: 1985, to: 1985, id: 2544 }, { from: 1986, to: 1986, id: 2544 }], // FD-Z206-HS
    'suntour new cyclone': [{ bike: '710', from: 1985, to: 1985, id: 2629 }, { from: 1986, to: 1986, id: 2629 }], // FD-3300, the 1984-85 new Cyclone
    'suntour seven': [{"bike":"Nomade 2","from":1981,"to":1981,"id":2641},{ bike: 'Sport-10', from: 1984, to: 1984, id: 2641 }, { from: 1986, to: 1986, id: 2641 }], // FD-1400, Seven
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano 105 sis indexed colour': [{ from: 1987, to: 1989, id: 2462 }], // Delta: FD-1050 (no FD-1051 row)
    'shimano ultegra sis': [{ from: 1988, to: 1991, id: 2478 }], // Road Ace Select: FD-6400
    'shimano a452 sis indexed': 2534, // Elix: FD-A452-B, Sport LX
    'shimano a350 sis front and rear': 2524, // Strada: FD-A351-B, Exage Action
    'shimano deore xt ii': 2500, // Avanti: FD-M732, Deore XT-II
    'shimano deore ii': 2490, // Appalachian: FD-MT62, Deore II
    'shimano m452 sis': 2528, // Ozark: FD-M452, Mountain LX
    'shimano m350 sis': 2527, // Chinook / Touriste: FD-M350 / FD-M351, Exage Trail
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano santé sis indexed': 2533, // Record Ace Moderne: FD-5000, Sante
    'shimano ultegra sis indexed': 2478, // Road Ace Select: FD-6400, 600 Ultegra
    'shimano 105 sis indexed': [{ from: 1987, to: 1989, id: 2462 }], // Team Competition / Quadra / Triathlon: FD-1050, 105
    'exage a450 front and rear sis indexed': 2526, // Corsa: FD-A451-B, the front-SIS Exage Sport
    'shimano deore sis indexed': [
      { bike: 'Randonneur', from: 1988, to: 1988, id: null }, // The UK table names only the indexed derailleur.
      { from: 1987, to: 1989, id: 2496 },
    ],
    'shimano deore sis indexed handlebar control': [{ from: 1987, to: 1989, id: 2496 }], // Avanti: as above
    'shimano 6400 ultegra': [{ from: 1989, to: 1989, id: 2478 }], // 1989 Peugeot (FR) Galibier: FD-6400, 600 Ultegra
    'shimano sport lx a 450': [{ from: 1989, to: 1989, id: 7184 }], // 1989 Peugeot (FR) Aspin: FD-A450, Exage Sport (printed "A 450")
    'sachs huret "new success"': [{ from: 1989, to: 1989, id: 2439 }], // 1989 Peugeot (FR) Savoie: Sachs Huret ARIS New Success (the matcher hit the bare brand row)
    'sachs huret 62 1 d white': [{ from: 1989, to: 1989, id: 8961 }], // 1989 Peugeot (FR) Mont-Blanc "AV: 62-1D": AV 62.1 D, Rival, as 1988
    'simplex sxa 32': [{ from: 1989, to: 1989, id: 2578 }], // 1989 Peugeot (FR) SX A32
    'simplex sxa 32 white': [{ from: 1989, to: 1989, id: 2578 }], // 1989 Peugeot (FR) SX A32
    'simplex sxa 33': [{ from: 1989, to: 1989, id: 7312 }], // 1989 Peugeot (FR) SX A33
    'simplex sxa 33 white': [{ from: 1989, to: 1989, id: 7312 }], // 1989 Peugeot (FR) SX A33
    'shimano exage sport lx': [{ from: 1988, to: 1989, id: 2534 }], // 1989 Peugeot (NL) Aspin / Chamonix: FD-A452-B, Sport LX (Shimano Aug 1988 line-up; was 2526 FD-A451-B)
    'shimano exage mountain': [{ from: 1989, to: 1989, id: 7625 }], // 1989 Peugeot (NL) Alpine Express (SIS): FD-M451
    'sachs rival': [{ from: 1989, to: 1989, id: 2440 }], // 1989 Peugeot (NL) Mont Blanc "Sachs Rival Aris Index": Sachs Huret ARIS Rival (1989)
    'sachs huret': [{ from: 1989, to: 1989, id: null }], // 1989 Peugeot (NL) Avoriaz: bare brand; the matcher hit the 1980 brand row
    'shimano ax 55': [{ from: 1983, to: 1990, id: 2459 }], // 1989 Peugeot (NL) Hudson: FD-AX50 / FD-AX55
    'suntour xcm': [{ from: 1989, to: 1989, id: 11411 }, { from: 1990, to: 1992, id: 2665 }], // 1989 Peugeot (NL) VTT Express: FD-XM34-GXH, XCM 3040 (SunTour Edition No. 89, the 1989 line); FD-XM00 / XM02 from 1990
    // 1987 Peugeot (FR), no-suffix edition: "Shimano 105 NEW" = the 1050 series, "Shimano New 600" = New 600EX SIS.
    'huret rival 62 1 d white': 8961, // PHE 20 Mont-Blanc: Sachs Huret AV 62.1 D, Rival (part number printed)
    'huret rival pilot finish': 8488, // A 400 Comète: Rival 1086-00, as the 1987 Comète
    'simplex slj a 522': 7283, // PY 10 FC: Simplex SLJ A522
    'simplex sja 302': 2549, // PG 10 T Triathlon: SJ A302 (row dated 1989-95 from a later catalogue; printed here in 1988)
    'shimano 105 new': [{ bike: 'C153S Jubilé Sport', from: 1986, to: 1986, id: 2462 }, { from: 1987, to: 1989, id: 2462 }], // German 1986 p.13 / Shimano Aug 1986 scan 16: FD-1050; later A 500 Galaxie unchanged.
    'huret duopar': [{ from: 1986, to: 1986, id: 8962 }], // 1986 Falcon Cotswold: Sachs Huret AV 62.1 T, Rider / Duopar (triple), the 1986 Duopar front
    'sun tour superbe': 2645, // 1980 Raleigh: SunTour FD-1500, Superbe (SunTour linking pass 2026-10-30)
    'sun tour alloy vx': 2614, // 1981 Raleigh: SunTour FD-1600, VX
    'sun tour 7': 2641, // 1980 Raleigh: SunTour FD-1400, Seven
    'suntour svx': 2653, // 1986 Raleigh: SunTour FD-4300, SVX
    'suntour xc sport': 2660, // 1986 Raleigh: SunTour FD-XS00, XC Sport 7000
    'suntour xc sport front': 2660, // 1986 Peugeot (US): FD-XS00, XC Sport 7000
    'sun tour sl alloy': 2605, // 1981 Raleigh: SunTour FD-1700, NSL (New SL)
    'simplex sa 02': 2585, // 1982 Peugeot: Simplex SA02, Serie SA (1975-82) (Simplex spacing links 2026-10-30)
    'huret rider 3 pl': 8962, // 1988 Peugeot (FR) Saint-Bernard: Sachs Huret Rider / Duopar triple front (// linkCoverage pass 2026-10-30)
    'suntour lepree': 2637, // 1986 Raleigh Technium 480: SunTour FD-3400, LePree
    'huret rival av: 62 1d': 8961, // 1988 Peugeot (FR) table: Sachs Huret AV 62.1 D, Rival (part number printed)
    'huret rival white av: 62 1d': 8961, // 1988 Peugeot (FR) table Triathlon: as above
    'shimano fd 105': [{ from: 1987, to: 1989, id: 2462 }], // 1988 Peugeot (FR) Aspin: FD-1050 (SIS 105), not the 1985-86 Golden Arrow A105
    'shimano deore fd mt 60 ag': 2496, // 1988 Peugeot (FR) Normandie: FD-MT60, Deore
    'simplex white sx a32': 2578, // 1988 Peugeot (FR) table: SX A32 in white
    'shimano 6400': [{ from: 1988, to: 1991, id: 2478 }], // 1988 Peugeot (FR, W edition) Puymorens: FD-6400, 600 Ultegra
    'shimano sis 105 fd1050': 2462, // 1987 Peugeot (US) Galaxie / Comete: FD-1050, 105
    'shimano new deore xt sis fd m730': 2499, // 1987 Peugeot (US) Cannon Ball Express: FD-M730, Deore XT
    'huret eco 5': 8489, // 1987 Peugeot (US) Corbier P4 / P14: printed 'ECO 5' = the Eco S of the 1986 Corbier; the Eco S set's front is the Club AS (Huret new 82 leaflet)
    'shimano z 501 stem shifters': 2542, // 1987 Peugeot (US) Avoriaz / Iseran: Z-Series group cell; front as the 1986 FD-Z202
    'shimano z501 stem shifters': 2542, // 1987 Peugeot (US): as above
    'huret rival': [
      { bike: 'C441', from: 1985, to: 1985, id: null },
      { bike: "A 400A W 'Comète'", id: 8488 },
      { bike: "PH 501 'Ventoux'", id: 8488 },
      { bike: 'PXR 80', id: 8488 },
      { bike: 'Comete', from: 1987, to: 1987, id: null }, // US p. 9 leaves the front cage and cable anchor indistinct.
      { bike: 'Comete', id: 8488 },
      { bike: 'Zenith 10', id: 8488 },
      { bike: 'Granada 10', id: 8488 },
    ],
    'huret club': [{"bike":"C331","from":1985,"to":1985,"id":2379},{"bike":"C231","from":1985,"to":1985,"id":2379},{"bike":"C221","from":1985,"to":1985,"id":2379},{"bike":"C150","from":1985,"to":1985,"id":2379},{"bike":"C150DA","from":1985,"to":1985,"id":2379},{"bike":"BC121","from":1985,"to":1985,"id":2379},{"bike":"BC111","from":1985,"to":1985,"id":2379},{"bike":"D21","from":1985,"to":1985,"id":2379},{"bike":"DM21","from":1985,"to":1985,"id":2379},{"bike":"BD10","from":1985,"to":1985,"id":2379},{"bike":"BM10","from":1985,"to":1985,"id":2379},{"bike":"CT2","from":1985,"to":1985,"id":2379},{"bike":"CTM2","from":1985,"to":1985,"id":2379}, {id: 2379}], // 1983 Peugeot UO 5 Club: Huret Club II 1000-01 / 1001-01 (1978-87; July 1981 catalogue, merged with the 1984 Sachs Huret Club 1000-01 row 2026-10-30)
    'huret club 2': 2379, // 1986-87 Peugeot (FR) Avoriaz / Aubisque / Lavandou: Club II
    'huret club brazed on': 10008, // 1984 Raleigh Record Sprint / Quasar / Pulsar / Team Cadet: Huret 3040-01, Club S braze-on (Huret new 82 leaflet)
    'huret eco s': 8489, // 1984 Raleigh Medale / Stratos front: no Eco S front exists, the Eco S set's front is the Club AS (Huret new 82 leaflet)
    'huret rival white': [{ bike: "PG 10B W 'Aravis'", id: 8488 }, { bike: "PG 10 PB 'Aravis'", id: 8488 }, { bike: "PGN 10 P 'Galibier'", id: 8488 }, { bike: "PC 10 'Mont Faron'", id: 8488 }, { bike: "PG 10 W 'Galibier'", id: 8488 }, { bike: 'PH 501 Ventoux', id: 8488 }],
    'shimano fd z202 front': 2542, // 1986 Peugeot (US) Avoriaz / Iseran / City Express: FD-Z202, Z-Series (1984-88)
    'shimano z 202 front': 2542, // 1986 Peugeot (US) U.S. Express
    'huret eco s satin finish': 8489, // 1986 Peugeot (US) Corbier: the Eco S set's front is the Club AS (Huret new 82 leaflet)
    'huret rival front': 8488, // 1986 Peugeot (US) Ventoux / Tourmalet: Sachs Huret Rival 1086-00 (1984)
    'huret rival (set)': 8488, // 1986 Peugeot (FR) PH 501 "Ensemble Huret Rival": the front of the set
    'shimano deore xt front': 2497, // 1986 Peugeot (US) table Canyon Express: FD-M700, Deore XT
    'huret new success front': 8960,
    // Judgement calls 2026-10-30. Bare "Spidel SLJ" (1981 PRO 10 / PY 10 S, 1982 PRO 10): the 1980 models' A522
    // (the 1982 PY 10 S has the A422, from 1981, so this is the user's call).
    'spidel slj': [{ from: 1978, to: 1984, id: 7283 }], // Simplex SLJ A522
    // 1981 "Simplex SJA": only PK 10 / PKN 10, which print SJA 102 in 1980 (and PKN 10 in 1982); PX 10 S, PSV 10, PFN 13 stay unlinked.
    'simplex sja': [
      { bike: 'PK 10', from: 1981, to: 1981, id: 2573 }, // Simplex SJ A102
      { bike: 'PKN 10', from: 1981, to: 1981, id: 2573 },
    ],
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    'shimano santé': [{ from: 1987, to: 1989, id: 2533 }], // FD-5000, Sante
    "campagnolo croce d'aune": [{ from: 1987, to: 1992, id: 2288 }], // + 1992 Bianchi Mondiale (2288 year_to 1991 -> 1992, 2026-11-15)
    'shimano deore xt sis': [{ from: 1987, to: 1990, id: 2499 }], // FD-M730
    // 1980 Peugeot (FR leaflet / NL Peugeotboek): the SJA / SXA names run together or spaced
    'simplex sja 102': 2573, // Simplex SJ A102 (1979-89)
    'simplex sja102': 2573,
    'simplex sja 103': 2574, // Simplex SJ A103 (1979-89); PKN 13 triple
    'simplex sj 103': 2574, // PF 60 prints "SJ 103"; the triple front is the SJ A103
    'simplex sxa22': 2577, // Simplex SX A22
    'spidel slj a522': 7283, // Simplex SLJ A522 (1977-88), Spidel-badged on the PRO 10 / PY 10 S
    'simplex slja522': 7283,
    'simplex sja 222': 2575, // 1982 Peugeot: Simplex SJ A222 (1981-85)
    // 1984 Peugeot (FR table / GB spec): model numbers printed run together
    'simplex sja222': 2575,
    'simplex sja222cx': 2575, // PH 12 braze-on; no CX row
    'simplex slja422': 7263, // Simplex SLJ A422 (1981-86)
    'simplex slja 422': 7263, // 1986 Peugeot (FR) table PRO 10
    'simplex sx a 33': 7312, // 1986 Peugeot (FR) table PH 513 / PH 13 triples
    'simplex sxa32 (parallelogram)': 2578, // 1986 Peugeot (FR) table
    'simplex sxa32': 2578, // Simplex SX A32 (1983-89)
    'simplex sxa33': 7312, // PH 13 triple: Simplex SX A33 (1984-89)
    'simplex sja 422': 7263, // 1983 Peugeot (CA) PY 14 / PX 14: Simplex SLJ A422 (1981-86); "SJA-422" is the SLJ A422
    'simplex sx a 32': 2578, // 1983 Peugeot (CA): Simplex SX A32 (row now 1983-89 from this fitment)
    'simplex sx a 52': 2580, // 1983 Peugeot (CA) PA 60: Simplex SX A52 (1975-83)
    'simplex sja 223': 2576, // 1982 Peugeot PFN 13 triple: SJ A223
    'simplex sja 222 cx': 2575, // 1982 Peugeot (NL) PH 12: braze-on CX version of the SJ A222 (no CX row)
    'spidel slja 422': 7263, // 1982 Peugeot PY 10 S: Simplex SLJ A422 (1981-86), Spidel-badged
    'simplex lja302': 2567, // 1978 Peugeot (NL): Simplex LJ A302
    'simplex slja 502': [{ from: 1978, to: 1981, id: 7281 }], // 1978 Peugeot (NL) PX 10 LE / PY 10 EC / PY 10 CP: SLJ A502 (1978-81)
    'simplex slja 522': [{ from: 1977, to: 1986, id: 7283 }], // 1977 Peugeot (DE) PY 10/CP: SLJ A522 (row now 1977-88 from Peugeot fitment); 1986 Peugeot (FR) PY 10 FC too
    'sun tour vx': [{ bike: '710', from: 1981, to: 1981, id: 2614 }, { bike: '310', from: 1981, to: 1981, id: 2614 }, { bike: '610', from: 1981, to: 1981, id: 2614 }, { from: 1979, to: 1980, id: 2614 }], // 1979-80 Raleigh Super Course / Touring 14: SunTour FD-1600, VX (1978-84)
    'shimano z202': [{ bike: 'Nimbus', from: 1987, to: 1987, id: 2542 }, { from: 1986, to: 1986, id: 2542 }], // 1986 Raleigh Marathon / Pursuit: FD-Z202-HS, Z-Series (1984-88)
    // 1987 Raleigh Randonneur 18 "Huret New Success": the 1987 ARIS-era rows (several New Success rows span 1980-96, so the matcher nulls the bare name).
    // 1985-86: AV 66.3 D (1986 Peugeot (US) Triathlon / Galibier); 1987-90: ARIS.
    'huret new success': [{"bike":"C502 Le Champion","from":1986,"to":1986,"id":null},{ from: 1985, to: 1986, id: 8960 }, { from: 1987, to: 1990, id: 2439 }], // Sachs Huret ARIS New Success (the only New Success front; dated 1987-89 from fitment, ARIS from 1987)
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano new 105 sis': [{ from: 1987, to: 1987, id: 2462 }], // Competition / Triathlon: FD-1050 105
    'shimano 600ex': [{"bike":"Grand Record","from":1981,"to":1981,"id":2480},{ bike: '912', from: 1983, to: 1983, id: 2480 }, { bike: '912', from: 1982, to: 1982, id: 2480 }, { bike: '912', from: 1980, to: 1980, id: 2480 }, { bike: '912', from: 1979, to: 1979, id: 2480 }, { from: 1987, to: 1987, id: 2481 }], // Road Ace / Record Ace: FD-6207 600EX (1984-87)
    'sachs huret rider 2': [{ from: 1989, to: 1989, id: null }], // 1989 Peugeot Lautaret / Lavandou: 42x52 doubles; 8962 is the triple AV 62.1 T and no double Rider front row exists (unlinked 2026-11-15)
    'sachs huret rider': [{ bike: "P 10 S Z 'Avoriaz'", from: 1989, to: 1989, id: null }, { id: 8962 }], // 1989 Peugeot Fun Star / US Express (triples): AV 62.1 T Rider / Duopar; Avoriaz is a 42x52 double (unlinked 2026-11-15)
    'huret rider': [{ bike: 'C354 Super Mirage', from: 1988, to: 1988, id: null }, { bike: "P 15C W 'Manosque'", from: 1988, to: 1988, id: null }, { id: 8962 }], // 1986-88 Peugeot / Raleigh Teton triples: as above; 1987 Manosque is a 42x52 double (unlinked 2026-11-15)
    'shimano 600 ex': [{"bike":"Grand Record","from":1979,"to":1979,"id":2480}, { from: 1981, to: 1981, id: 2480 }, { from: 1987, to: 1987, id: 2481 }], // 1981 Criterium: EC-630 / FD-6200 Arabesque (1978-84; FD-6207 is 1984-87) // Road Ace: FD-6207 600EX (1984-87)
    'sun tour spirt': 2601, // 1981 Royale: SunTour 3700 / FD-1000 Spirt (1973-85)
    'sun tour spirt pub': 2601, // 1981 Record: as Royale
    // 1986 Raleigh (US) Supercourse: bare "Suntour Cyclone"; no row dated 1986 (FD-3300 / FD-3700 end 1985, Cyclone 7000 starts 1987).
    'suntour cyclone': null,
    // 1977-78 Raleigh (Super Course, Grand Prix, Record Ace, Super Grand Prix): the only Compe V row; the
    // "Raleigh/" prefix and the bare "Compe V alloy front" keep the matcher from linking it.
    'raleigh sun tour compe v': [{ from: 1977, to: 1980, id: 2603 }], // SunTour 3701 / FD-1100, Compe-V (5-hole); 1979 Raleigh Grand Prix / Super Grand Prix / Record Ace carry the same text as 1978, and the 1980 Gran Sport / Grand Prix / Super Grand Prix / Super Record the same again (row spans 1970-84) (2602 is 1974-79 but 2603 is the pick already made for 1978)
    'compe v alloy front': [{ from: 1977, to: 1978, id: 2603 }],
    // 1970 Peugeot (Dutch-market catalogue).
    'simplex criterium': [{ from: 1964, to: 1975, id: 2583 }], // Simplex Prestige Criterium AV 223 (no other Criterium front before the 1977 LJ A200)
    // 1974 Peugeot (Dutch catalogue): PA 60 front; also back-fills the 1973 PX 10.
    'simplex super competition': [{ from: 1971, to: 1980, id: 8794 }], // Simplex AV 3, Super-Competition (1971-80; range to 1980 adds the 1978 PA 60, 2026-11-15)
    'simplex super lj': [{ from: 1973, to: 1976, id: 2587 }], // SLJ A500, the Super LJ front (bare VeloBase 2589 merged in, 2026-11-15)
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano dura ace': [{ from: 1990, to: 1993, id: 2511 }], // FD-7403 (8sp HG)
    'shimano ultegra': [{ from: 1988, to: 1991, id: 2478 }], // FD-6400, 600 Ultegra (1989-90 Bianchi; the matcher took a 1990 "Ultegra Tripple" velobase row)
    'shimano deore dx': [{ from: 1990, to: 1993, id: 2487 }], // FD-M650
    'shimano deore lx top pull': [{ bike: 'Osprey', from: 1991, to: 1991, id: 2491 }], // FD-M550 includes the pull-top option in the 1991 Shimano catalogue.
    'shimano deore lx': [{ from: 1990, to: 1992, id: 2491 }], // FD-M550
    'shimano deore lx sis hyperglide': [{ bike: 'Eros', from: 1991, to: 1991, id: 2491 }], // 1991 Bianchi US: FD-M550, inferred from the Shimano group table.
    'shimano m200gs': [{ from: 1990, to: 1991, id: 7595 }], // FD-M200, 200GS
    'shimano exage 500ex': [{ from: 1990, to: 1992, id: 7570 }], // FD-A500
    'suntour xc pro top pull': [{ from: 1990, to: 1992, id: 2659 }], // FD-XP00 / XP01, XC-Pro (no 1990 Top-Pull row; TP10 is 1992)
    'suntour xc comp top pull': [{ from: 1990, to: 1992, id: 7959 }], // FD-XC01, XC-Comp (only XC-Comp front row, dated 1992)
    'suntour xcd top pull': [{ bike: 'Axis', from: 1990, to: 1990, id: null }], // FD-XD10-GXH is bottom-pull.
    'suntour xce top pull': [{ from: 1990, to: 1992, id: 2663 }], // FD-XE01, XCE
    'suntour xce 4050': [{ from: 1989, to: 1989, id: 11396 }], // 1989 Bianchi Forte / Volpe: FD-XE45-GXH, XCE 4050 (SunTour Edition No. 89, the 1989 line; relinked 2026-11-16)
    // 1986-87 Colnago Super Mountain Bike / 1986 Raid "Shimano AL 11" group: FD-AL11 (1980-87 since 2026-11-01).
    // The 1988 catalogue says "AL 11 SIS", but its actual indexed models
    // remain unidentified; this wording does not establish a later AL11 version.
    'shimano al 11': [{ from: 1986, to: 1987, id: 2458 }],
    'shimano fd al 11': [{ from: 1986, to: 1986, id: 2458 }],
    'suntour xcu': [{ bike: 'Ocelot', from: 1991, to: 1991, id: 7963 }], // 1991 SunTour p.14 lists FD-XU00-GXH; Bianchi specifies XCU without a model code.
    'suntour xct': [{ from: 1990, to: 1990, id: 11072 }, { from: 1991, to: 1992, id: 7962 }], // 1990 Bianchi Nyala: FD-XT00-GXH (SunTour 1990 p.17, the only XCT front); FD-XT02 (1992)
    'suntour x 1 top pull': [
      { bike: 'Volpe', from: 1991, to: 1991, id: 7960 },
      { bike: 'Ibex', from: 1991, to: 1991, id: 7960 },
      { from: 1990, to: 1990, id: 2655 }, // X-1 Chroma
    ],
    'suntour radius': [{ from: 1990, to: 1992, id: 2640 }], // FD-RA00-SSH clamp-on (Eros frame has no braze-on)
    // 1988 Bianchi US catalogue (saarf.london, dated 1986 there; Chorus / 600 Ultegra / Victory S3 date it 1988).
    'campagnolo chorus': [{ from: 1994, to: 1994, id: null }, { to: 1991, id: 2286 }, { from: 1992, to: 1994, id: 7040 }], // FD-01FCH, Chorus (1987-91) / FD-01SCH Chorus RS (1992 Bianchi JP)
    'shimano 600 ultegra': 2478, // Shimano FD-6400, 600 Ultegra
    // 1982 Bianchi US racing brochure (saarf.london).
    'shimano 600 gs': 7435, // Shimano EC-600 / FD-6100, Shimano-600 (1977-82; the 600 GS group front)
    // 1981 Bianchi Super Turismo: "Nuovo Gran Sport" = the 1974-85 3500 rear and its 3600/NT front (as 1983 Bianchi Gran Sport).
    'campagnolo nuovo gran sport': 2276, // Campagnolo 3600/NT, Gran Sport
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'shimano 105': [{ bike: "A 500A W 'Galaxie'", from: 1988, to: 1988, id: 2462 }, { bike: 'Junior 105', from: 1987, to: 1987, id: 2462 }, { bike: 'Sirocco 12', from: 1987, to: 1987, id: 2462 }, { bike: 'Ventura 12', from: 1987, to: 1987, id: 2462 }, { to: 1988, id: 2466 }, { from: 1989, to: 1989, id: 2462 }, { from: 1990, to: 1992, id: 2467 }], // Corsa: FD-A105, 105 Golden Arrow (1983-85) / 1989 Bianchi Krono: FD-1050 / 1990 Bianchi: FD-1055 105SC / 1988 Peugeot (FR) Galaxie: FD-1050 (SIS)
    'suntour ar': 2620, // Sirocco: SunTour FD-2500, AR (1982-85)
    'sun tour ar': 2620, // Quasar / Zenith
    'sun tour arx': 2621, // Clubman: SunTour FD-2600, ARX (same row as the 'suntour arx' key)
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    // "990/980" names the budget group; the DB's 1985-era front is the 980 (990 front exists only as the 1987+ century finish).
    'campagnolo 990 980': 2279, // Strada / Bambina: Campagnolo 980
    // 1979 Colnago (Yes advertising catalogue): "Gruppo e freni Campagnolo Record" fan-out.
    'campagnolo record': [{ from: 1994, to: 1994, id: 7059 }, { to: 1969, id: 2305 }, { from: 1970, to: 1977, id: 2297 }, { from: 1978, to: 1982, id: 2299 }, { from: 1983, to: 1985, id: 2300 }], // 1994 Cinelli Genius Strada -> FD-11SRE (2026-11-15, user call) / 1052/1 first body / second body / 1052/NT 3-hole narrow band / 0104007 clip-on
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo super record 30nnale': 2313, // Regal 30nnale: same 1052/SR as the plain Super Record group
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'sun tour \'7\'': 2641, // Royale / Royal: SunTour FD-1400, Seven (1978-85)
    // Only 3701 / FD-1100 Compe-V runs past 1979 (the bare Compe-V row is 1974-79).
    'compe v': 2603, // Europa: SunTour 3701 / FD-1100, Compe-V (5-hole)
    'compe v on 10 speed': 2603, // Stratos
    'shimano at10 x sis': 7721, // 1993 Bianchi "AT10-X" spelling of the AT10 SIS entry below
    'suntour cyclone 7000': 2630, // SunTour FD-CL10-B, Cyclone 7000 (1987 Bianchi; was the white-finish VeloBase row 2631 until 2026-11-15)
    // SunTour No. 61 retitles (bare "Vx" / "ARx" rows now carry codes): keep existing links
    'suntour vx': 2614, // SunTour FD-1600, VX (1981 Kalkhoff)
    'suntour arx': 2621, // SunTour FD-2600, ARX (1985 Raleigh)
    // 1993 Bianchi, from the SunTour 1992 catalogue system chart: FS-E takes the Top-Pull Lite, XC-Comp the Top-Pull Pro.
    'suntour fs e top pull': 7968, // SunTour FD-TP05-GXH, Top-Pull Lite
    'suntour xc comp top pull powerflo': 7966, // SunTour FD-TP10-GXH, Top-Pull Pro
    'shimano at10 sis': 7721, // 1993 Bianchi, from the Jul 1992 manual: Shimano FD-AT10 / FD-AT11, Altus A10
    'shimano ct10 dual sis': 7732, // Shimano FD-CT10, Altus C10
    'shimano ct10 15': 7732,
    'shimano ct20': 7739, // Shimano FD-CT20, Altus C20
    'shimano exage lt top pull dual sis': 7715, // Shimano FD-M320 / FD-M321, Exage LT
    'shimano exage es top pull dual sis': 7712, // Shimano FD-M520 / FD-M521, Exage ES
    'simplex prestige': [{ bike: 'Mirage', from: 1973, to: 1973, id: null }, { id: 2583 }], // Simplex Prestige Criterium AV 223
    // Bare "Shimano 600" substring-hits EC-600 "Shimano-600" (1977-78). Fine
    // to 1978; from 1979 it could be FD-6100 or FD-6200 600EX, so no link.
    // 1986: FD-6207 600EX is the only 600 front (as the 1986 Raleigh "Shimano 600" crank -> FC-6207; 2026-11-02).
    'shimano 600': [
      { bike: 'Amateur 05 S', from: 1981, to: 1981, id: 7435 },
      { bike: 'Touring 05 S', from: 1981, to: 1981, id: 7435 },
      { bike: 'Touring 55 S', from: 1981, to: 1981, id: 7435 },
      { to: 1978, id: 7435 }, { from: 1986, to: 1986, id: 2481 }, { from: 1979, id: null },
    ], // Provisional FD-6100 on the three Kalkhoffs, following the plain 600 wording.
    // 1987 Bianchi Limited/Squadra: the SIS-era 600EX front.
    'shimano 600 sis': 2481, // Shimano FD-6207, 600EX (1984-87)
    // Catalog names the Alfa groupset by its rear derailleur ("Alfa 72");
    // the matching front is the plain Zeus Alfa.
    'alfa 72': 2682, // Zeus Alfa
    // The 1052/1 for 70s catalogs (Raleigh/Motobecane); the 0104007 three-hole
    // band for 80s ones (Bianchi). 1978-81 had the 1052/NT, not yet needed.
    'campagnolo nuovo record': [
      { bike: 'Rekord 748', from: 1981, to: 1981, id: null },
      { to: 1977, id: 2297 }, // Campagnolo 1052/1, Record (second body, 1970-1977)
      { from: 1978, to: 1981, id: 2299 }, // Campagnolo 1052/NT, Record (3-hole narrow band)
      { from: 1982, id: 2300 }, // Campagnolo 0104007, Nuovo Record (clip-on, 3-hole standard band)
    ],
    'new huret jubilee': [{ to: 1976, id: 2396 }, { from: 1977, id: 2395 }], // Huret Jubilee 500: 5-hole cage (1972-76) / 4-hole (1977-80); 1973 Huret catalogue
    // 1974 Raleigh (US) spec table: same picks as 1973, speed count appended.
    'campagnolo nuovo record 10 speed': [{ to: 1977, id: 2297 }], // Campagnolo 1052/1, Record (second body)
    'campagnolo nuovo record 12 speed': [{ to: 1977, id: 2297 }],
    'huret jubilee super light 10 speed': [{ to: 1976, id: 2396 }], // Huret Jubilee 500 (5-hole cage)
    'huret jubilee 5 or 10 speed': [{ to: 1976, id: 2396 }],
    'new huret challenger alloy 10 speed': 2388, // Huret Challenger 950 / 951
    'simplex prestige 10 speed': 2583, // Simplex Prestige Criterium AV 223
    // 1975–76 Raleigh (US) spec tables.
    'huret jubilee 10 speed': [{ to: 1976, id: 2396 }], // Huret Jubilee 500 (5-hole cage)
    'huret challenger 10 speed': 2388, // Huret Challenger 950 / 951
    'huret challenger deluxe 10 speed': 2388,
    // 1977 Raleigh (US). Record 24 "Challenger" is the Huret. Compe V left
    // unlinked (two Compe-V rows); the Gran Sport front is 2316 (Cat 17 p 54).
    'challenger derailleur 10 speed': 2388, // Huret Challenger 950 / 951
    // 1974 Motobecane (shifter asides now split into the Shifters column).
    'huret jubilee': [{ to: 1976, id: 2396 }, { from: 1977, id: 2395 }],
    // 1975 Motobecane.
    'huret jubilee wide ratio': [{ to: 1976, id: 2396 }, { from: 1977, id: 2395 }],
    'huret challenger': [{"bike":"TT21","from":1985,"to":1985,"id":null},{"bike":"Grand Touring","from":1983,"to":1983,"id":null},{"bike":"Grand Touring","from":1982,"to":1982,"id":null}, {id: 2388}], // Huret Challenger 950 / 951 (hinged clamping band)
    // 1981 Kalkhoff. Shimano rows are titled "Shimano FD-7200, Dura-Ace EX"
    // (part number between brand and group), so substring never fires.
    'campagnolo super record': [
      { bike: 'Mexico Oro', from: 1979, to: 1979, id: 2295 },
      { bike: 'Mexico', from: 1979, to: 1979, id: 2295 },
      { bike: 'Specialissima Barcellona (00.4.02)', from: 1978, to: 1978, id: null },
      { bike: 'Prestige', from: 1979, to: 1979, id: null },
      { bike: 'Super Record', from: 1979, to: 1979, id: null },
      { bike: 'Professional 13 S', from: 1981, to: 1981, id: null },
      { bike: 'Super Corsa', from: 1981, to: 1981, id: null },
      { from: 1982, id: 2313 },
    ], // Colnago's Mexico sheets show the fourth cage opening. The other early portraits leave the variant unresolved.
    'campagnolo super record 12 speed': [{ bike: 'Team Professional DL 185', from: 1975, to: 1976, id: 2297 }, { from: 1982, to: 1988, id: 2313 }], // Raleigh 1975/76 catalogue p.3 shows the solid-cage 1052/1.
    'dura ace ex': [{ bike: 'Team Miyata', from: 1983, to: 1983, id: null }, { id: 2518 }], // Shimano FD-7200, Dura-Ace EX (clamp)
    'shimano 600 ax': 2476, // Shimano FD-6300, 600 AX (clamp)
    // 1983 Bianchi: the 80s (Nuovo) Gran Sport is the 3600/NT. The early-70s
    // Gran Sport front is the 2050 (Cat 17 p 54, group 2240), row 2316.
    'campagnolo gran sport': [{ to: 1977, id: 2316 }, { from: 1978, id: 2276 }], // Campagnolo 2050, Valentino / 3600/NT, Gran Sport
    'campagnolo gran sport alloy': [{ to: 1977, id: 2316 }], // 1977 Raleigh Competition GS
    // 1973 Bianchi junior Rekord ("Valentino completo di deragliatore").
    'campagnolo valentino': 2316, // Campagnolo 2050, Valentino (1968-1980)
    // 1987 Bianchi.
    'campagnolo new victory': 2318, // Campagnolo Victory
    'shimano 105 sis': 2462, // Shimano FD-1050, 105
    'shimano dura ace sis 7': 2510, // Shimano FD-7400, Dura-Ace 7400
    // 1993 Bianchi. A comma-less Drivetrain cell fills both derailleurs.
    'campagnolo record 8 speed ergopower': [{ to: 1992, id: 2306 }, { from: 1993, id: 7059 }], // FD-01SRE / FD-11SRE (1993 Range: FD-11 replaces FD-01; 2026-11-15)
    'campagnolo chorus 8 speed ergopower': [{ to: 1992, id: 2286 }, { from: 1993, id: 7060 }], // 1993 Bianchi era fix: FD-11SCH (was 2286 for every year)
    'campagnolo chorus 8 speed downtube shift levers': [{ to: 1992, id: 2286 }, { from: 1993, id: 7060 }], // 1993 Bianchi era fix: FD-11SCH (was 2286 for every year)
    'campagnolo veloce': [{ to: 1992, id: 2317 }, { from: 1993, id: 7061 }], // 1993 Bianchi era fix: FD-01SVL (was 2317 for every year)
    'shimano dura ace sti': 2511, // Shimano FD-7403, Dura-Ace 7400
    'shimano ultegra sti': 2479, // Shimano FD-6401-B / FD-6401-F, 600 Ultegra
    'shimano 105 sti': [{ to: 1992, id: 2467 }, { from: 1993, id: 2468 }], // 1993 Bianchi era fix: FD-1056 (was 2467 for every year)
    'shimano rx100 gs sis': 2531, // Shimano FD-A550, RX100
    'shimano xtr': 2541, // Shimano FD-M900, XTR M900
    'shimano xtr top pull dual sis': 2540, // Shimano FD-M901, XTR M900 (top-pull)
    'shimano deore dx top pull dual sis': 2489, // Shimano FD-M651, Deore DX (top-pull)
    'shimano deore xt top pull dual sis': 2501, // Shimano FD-M735, Deore XT
    'shimano deore lx top pull dual sis': [{ to: 1992, id: 2491 }, { from: 1993, id: 2492 }], // 1993 Bianchi era fix: FD-M561 top-route (was 2491 for every year)
    // 1985 Raleigh (Sheldon Brown scan).
    'suntour "seven"': 2641, // SunTour Seven
    'shimano model 105': 2466, // Shimano FD-A105, 105 Golden Arrow (1983-86)
    'shimano z204': 2543, // Shimano FD-Z204 / FD-Z204-GS
    'shimano z206': 2544, // Shimano FD-Z206-HS, Z-Series
    'shimano deore xt': [{ from: 1994, to: 1994, id: 2503 }, { bike: "VTT 4 L 'Alpine Express'", id: 2499 }, { bike: "Europe Express", from: 1989, to: 1989, id: 2499 }, { to: 1989, id: 2497 }, { from: 1990, to: 1993, id: 2501 }], // FD-M700 (1983-86) / 1990 Bianchi: FD-M735
    'suntour cyclone mkiii': 2629, // SunTour FD-3300, Cyclone (No. 61 / 62)
    'suntour superbe pro': [{ from: 1982, id: 2652 }], // FD-2000 endless band (1982-86 per No. 59 / No. 61). Mounting inferred from group-only text: five linked bikes still need photos/fitment evidence (suntour.md, 2026-11-15).
    'suntour ag tech': 2609, // SunTour FD-2800, AG Tech
    // Victory group fitments include the front changer shown on the c.1987 Pinarello Tre Cime.
    'campagnolo victory': 2318,
    // 1986 Cinelli groupset fan-out.
    'campagnolo record corsa': 2283, // C-Record (1985-90)
    // 1979 Peugeot (French catalogue).
    'simplex slja 302': 2567, // Simplex LJ A302 (1978-79); SLJA is the Spidel-badged name
    'simplex lja 302': 2567, // Simplex LJ A302
    'simplex sx a 22': 2577, // Simplex SX A22 (1977-83)
    'simplex sxa 22': 2577, // Simplex SX A22
    'simplex sa 12': 2586, // Simplex SA12, Serie SA (1975-82)
    'shimano deore sis': [{ from: 1987, to: 1989, id: 2496 }], // 1987 Colnago Master Mountain Bike: FD-MT60, the SIS Deore group (1987-89)
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano deore xt 2': [{ from: 1989, to: 1989, id: 2500 }], // FD-M732, Deore XT-II
    'shimano deore 2': [{ from: 1989, to: 1989, id: 2490 }], // FD-MT62, Deore II
    'shimano mountain lx': [{ from: 1989, to: 1989, id: 2528 }], // FD-M452, Mountain LX
    'shimano exage country': [{ from: 1989, to: 1989, id: 7635 }], // FD-M250
    'shimano exage action': [{ from: 1989, to: 1989, id: 2524 }], // FD-A351-B
    'shimano sport lx': [{ from: 1989, to: 1989, id: 2534 }], // FD-A452-B
    'suntour edge': [{ from: 1989, to: 1989, id: 2633 }], // FD-ED45-SSH, Edge 4050
    'suntour xc 9010': [{ from: 1989, to: 1989, id: 2657 }], // FD-XC00-GX, the only XC 9000 front
    'suntour xcd 6000': [{ from: 1989, to: 1989, id: 2661 }], // FD-XD00-GX (matcher took the "(1990)" row)
  },
  'Rear Derailleurs': {
    'suntour rt': [...mbk1991Links(mbk1991SuperSprints, 12292), { id: undefined }],
    'sachs 2500': [...mbk1991Links(['C147D Super Leader'], 4405), { id: undefined }], // Portrait shows the long cage
    'aris new success': [...mbk1988Links(['C659 Super Record'], 4412), { id: undefined }], // Catalogue portrait and six-speed indexed road double
    'simplex 6 600 aéro': [
      { bike: 'Pro Race', from: 1986, to: 1987, id: 4655 }, // Printed 6600 Aéro and pictured short cage.
      { bike: 'Tri-Delta', from: 1986, to: 1987, id: 4655 }, // Pictured: black-ringed pivot caps, dropped body, short hoop cage. Stamp unreadable.
      { id: undefined },
    ],
    'campagnolo': [{ bike: 'C662CA Super Record', from: 1986, to: 1987, id: null }], // First-style Triomphe or S3.
    'campagnolo stratos': [{ bike: 'Proxima', from: 1994, to: 1994, id: 7070 }], // RD-01ST in the 1994 parts book.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'campagnolo record century finish': [{ bike: 'Proto', from: 1991, to: 1991, id: 11815 }],
    'shimano ultegra sis hyperglide': [{ bike: 'Virata', from: 1991, to: 1991, id: 4466 }],
    'shimano 105 sc sis hyperglide': [{ bike: 'Alfana', from: 1991, to: 1991, id: 4455 }],
    'shimano exage 500ex sis hyperglide': [{ bike: 'Forza', from: 1991, to: 1991, id: 4513 }],
    'shimano exage 300ex sis hyperglide': [{ bike: 'Premio', from: 1991, to: 1991, id: 4510 }],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "shimano 1055 sis": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: 4455 }],
    "shimano 300 ex sis": [{ bike: "C207 Trainer", from: 1991, to: 1991, id: 4510 }, { bike: "C207D Trainer", from: 1991, to: 1991, id: 4510 }],
    "shimano rx 100 sis": [{ bike: "C227 Mirage", from: 1991, to: 1991, id: 4532 }],
    'shimano ultegra 7v': [{ bike: 'Asolo Ultegra', from: 1990, to: 1990, id: 4466 }], // c.1990 Pinarello: 6400-series 7-speed; other group variants stay unresolved.
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 4152 }],
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: null }],
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: null }],
    'campagnolo record con freni e particolari super record': null, // c.1979 Pinarello Record Special: unspecified mixed-group details.

    'huret rider indexed': [{ from: 1988, to: 1988, id: 8958 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. AR 46.1 T Rider, as 'huret rider'.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "campagnolo triumph": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":null}],
    "simplex sr610 sp": [{"bike":"C551","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "simplex 6600 aérodynamique": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "huret eco system": [{"bike":"Nomade","from":1985,"to":1985,"id":4399},{"bike":"Le Velo","from":1985,"to":1985,"id":4399}], // 1985 Motobecane general catalogue p.6; brand notes.
    "huret rival system": [{"bike":"Mirage","from":1985,"to":1985,"id":null}], // 1985 Motobecane general catalogue p.6; brand notes.
    "campagnolo triomphe corsa system": [{"bike":"Grand Record","from":1985,"to":1985,"id":4155}], // 1985 Motobecane general catalogue p.6; brand notes.
    "motobecane huret rival system": [{"bike":"Mirage Sport","from":1983,"to":1983,"id":null}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "suntour black line": [{"bike":"Jubilee Sport","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "huret aero (table); shimano adamas ax componentry (portrait)": [{"bike":"Profil","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane simplex 6000": [{"bike":"Prolight","from":1983,"to":1983,"id":null},{"bike":"Prolight","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane simplex sx610 sp (table); motobecane simplex 6000 (portrait)": [{"bike":"Grand Record","from":1983,"to":1983,"id":null},{"bike":"Grand Record","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "motobecane huret rival": [{"bike":"Randonnee","from":1982,"to":1982,"id":null},{"bike":"Mirage Sport","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "suntour honor gt": [{"bike":"Nomade II","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "simplex 6000": [{"bike":"Prolight","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    "simplex sx410gt sp": [{"bike":"Grand Jubile","from":1981,"to":1981,"id":4620}], // 1981 Motobecane US, pp.14-15; brand notes.
    "suntour blue line": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":7787},{"bike":"Jubile Sport","from":1981,"to":1981,"id":7787}], // 1981 Motobecane US, pp.14-15; brand notes.
    "suntour honor": [{"bike":"Nomade 1","from":1981,"to":1981,"id":4702}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "suntour vxgt": [{"bike":"Super Mirage","from":1983,"to":1983,"id":4707},{"bike":"Interclub","from":1983,"to":1983,"id":4707},{"bike":"Super Mirage","from":1982,"to":1982,"id":4707},{"bike":"Interclub","from":1982,"to":1982,"id":4707},{"bike":"Super Mirage","from":1981,"to":1981,"id":4707},{"bike":"Grand Touring","from":1981,"to":1981,"id":4707},{"bike":"Super Mirage","from":1980,"to":1980,"id":4707},{"bike":"Grand Touring","from":1980,"to":1980,"id":4707},{"bike":"Super Touring","from":1980,"to":1980,"id":4707}],
    "shimano600ex": [{"bike":"Grand Record","from":1980,"to":1980,"id":4468}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "suntour v gt luxe": [{"bike":"Mirage","from":1979,"to":1979,"id":4705},{"bike":"Super Mirage","from":1979,"to":1979,"id":4705},{"bike":"Grand Touring","from":1979,"to":1979,"id":4705},{"bike":"Inter Club","from":1979,"to":1979,"id":4705}],
    "shimano altus lt": [{"bike":"Grand Sprint","from":1980,"to":1980,"id":4477}, {"bike":"Grand Sprint","from":1979,"to":1979,"id":4477}],
    "shimano altus st rs": [{"bike":"Nomade Sprint","from":1979,"to":1979,"id":null}],
    "huret eco or suntour seven gt": [{"bike":"Nomade","from":1977,"to":1977,"id":null}], // c.1977 Motobecane US, specifications pp.10-11.
    "suntour vgt luxe": [{"bike":"Mirage","from":1977,"to":1977,"id":null},{"bike":"Super Mirage","from":1977,"to":1977,"id":null},{"bike":"Grand Touring","from":1977,"to":1977,"id":null}], // c.1977 Motobecane US, specifications pp.10-11.
    "suntour cyclone gt": [{"bike":"Grand Jubile","from":1980,"to":1980,"id":4738}, {"bike":"Grand Jubile","from":1979,"to":1979,"id":4738}, {"bike":"Grand Jubile","from":1977,"to":1977,"id":4738}], // c.1977 Motobecane US, specifications pp.10-11.
    // c.1973 Motobecane: portrait and table conflict; retain both, choose neither.
    'suntour vgt wide ratio (table); huret lux wide ratio (portrait)': [{ bike: 'Grand Touring', from: 1973, to: 1973, id: null }],
    // Bottecchia US III, September 1972, pp.2–7; keep the named rear equipment distinct.
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 4125 }],
    'campagnolo record with derailleur 10 speed': [{ bike: "Giro d'Italia", from: 1972, to: 1972, id: 4131 }], // User selected steel Record 1020 despite the stored 1970 end year.
    'campagnolo gran turismo with derailleur 10 speed': [{ bike: 'Gran Turismo', from: 1972, to: 1972, id: 4120 }],
    'campagnolo valentino extra with derailleur 10 speed': [{ bike: 'Special', from: 1972, to: 1972, id: 4162 }, { bike: 'Lady Special', from: 1972, to: 1972, id: 4162 }],
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'campagnolo 1020 nuovo record': [{ from: 1978, to: 1978, id: 4125 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "huret duopar titanium": [{ bike: "Mt. Becane", from: 1984, to: 1984, id: 8173 }],
    // Portraits pp.7/9 name Eco; keep citation evidence in catalogue notes.
    "huret duopar eco": [{"bike":"Grand Touring","from":1983,"to":1983,"id":null},{"bike":"Grand Touring","from":1982,"to":1982,"id":null},{ bike: "Super Mirage", from: 1984, to: 1984, id: null }, { bike: "City-Becane", from: 1984, to: 1984, id: null }], // 4276 / 4400 identity remains unresolved.
    "campagnolo record 1020": [{"bike":"Le Champion","from":1983,"to":1983,"id":4126},{"bike":"Le Champion","from":1982,"to":1982,"id":4126},{"bike":"Le Champion","from":1981,"to":1981,"id":4125},{"bike":"Team Champion","from":1981,"to":1981,"id":4125},{ bike: "Le Champion", from: 1984, to: 1984, id: 4126 }],
    "motobecane simplex 6600": [{"bike":"Team Champion","from":1983,"to":1983,"id":null},{"bike":"Team Champion","from":1982,"to":1982,"id":null},{ bike: "Team Champion", from: 1984, to: 1984, id: null }],
    "simplex 610": [{ bike: "Prolight", from: 1984, to: 1984, id: null }],
    'shimano l 522 ss': [{ bike: '100', from: 1987, to: 1987, id: 7553 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano l 532 sis': [{ bike: '112', from: 1987, to: 1987, id: 4521 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour rd 2000': [{ bike: 'Street Winder', from: 1987, to: 1987, id: null }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 501gs': [{ bike: 'Path Winder', from: 1987, to: 1987, id: 4544 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano m531 sis': [{ bike: '215 ST', from: 1987, to: 1987, id: 4523 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano rd m531 sis': [{ bike: 'Valley Runner', from: 1987, to: 1987, id: 4523 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano m 531 sis': [{ bike: 'Trail Runner', from: 1987, to: 1987, id: 4523 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour xc sport 7000 ic': [{ bike: 'Terra Runner', from: 1987, to: 1987, id: 4788 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 4487 }, { bike: '615 GT', from: 1987, to: 1987, id: 4487 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore xt': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 4491 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano l 523 sis': [{ bike: '312', from: 1987, to: 1987, id: 4518 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 105': [{ bike: '712', from: 1987, to: 1987, id: 4449 }, { from: 1988, to: 1988, id: 4449 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 4471 }, { bike: 'Omnium', from: 1987, to: 1987, id: 4471 }, { bike: '912', from: 1987, to: 1987, id: 4471 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour trimec': [{ bike: '110', from: 1983, to: 1983, id: 4771 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour cyclone m2gt': [{ bike: '1000', from: 1983, to: 1983, id: 4743 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano a 105': [{ bike: '310', from: 1983, to: 1983, id: 4452 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour bl gt': [{ bike: '710', from: 1983, to: 1983, id: 4731 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour cyclone m2': [{ bike: '1200', from: 1983, to: 1983, id: 4742 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour new 7': [{ bike: 'Sport-10', from: 1985, to: 1985, id: 4756 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano l512 sgs': [{ bike: 'Terra Runner OR', from: 1985, to: 1985, id: 10970 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour superbe': [{ bike: 'Pro Miyata', from: 1985, to: 1985, id: null }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour seven': [{"bike":"Nomade 2","from":1981,"to":1981,"id":4756},{ bike: 'Sport-10', from: 1984, to: 1984, id: 4756 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano rdz 503': [{ bike: '110', from: 1984, to: 1984, id: 4545 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour arx gt': [{ bike: '210', from: 1983, to: 1983, id: 4729 }, { bike: '210', from: 1984, to: 1984, id: 4729 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour mountech gtl': [{ bike: '610', from: 1984, to: 1984, id: 4711 }, { bike: 'Ridge Runner', from: 1984, to: 1984, id: 4711 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano deore xt ex': [{ bike: '1000', from: 1984, to: 1984, id: 4488 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex': [
      ...mbk1988Links(['C656 Super Record II'], 4471), // MBK portrait explicitly describes indexed shifting
      { bike: '912', from: 1984, to: 1985, id: 4470 }, // Miyata friction derailleur
      { bike: '912', from: 1986, to: 1986, id: null }, // The catalogue portrait does not resolve the 600EX version.
    ],
    'sun tour 7': [{ bike: '110', from: 1982, to: 1982, id: 4756 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour bl gt': [{ bike: '710', from: 1982, to: 1982, id: 4731 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour cyclone mark 2 gt': [{ bike: '1000', from: 1982, to: 1982, id: 4743 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour cyclone mark 2': [{ bike: '710', from: 1984, to: 1984, id: 4742 }, { bike: '1200', from: 1982, to: 1982, id: 4742 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 4507 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour vii': [{ bike: '110', from: 1981, to: 1981, id: 4756 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour vx s': [{ bike: '210', from: 1982, to: 1982, id: 4775 }, { bike: '710', from: 1981, to: 1981, id: 4775 }, { bike: '310', from: 1981, to: 1981, id: 4775 }, { bike: '210', from: 1981, to: 1981, id: 4775 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 4509 }, { bike: 'Team Miyata', from: 1982, to: 1982, id: 4509 }, { bike: 'Team Miyata', from: 1981, to: 1981, id: 4509 }, { bike: 'Pro Miyata', from: 1981, to: 1981, id: 4509 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour vxs': [{ bike: '310', from: 1980, to: 1980, id: 4775 }], // 1980 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour seven': [
      { bike: '210', from: 1980, to: 1980, id: 4756 },
      { bike: '110', from: 1980, to: 1980, id: 4756 },
      { bike: '110L', from: 1980, to: 1980, id: 4756 },
      // Miyata lists the plain Seven on both bikes. RD-1900 covers both period weights.
      { bike: '310', from: 1979, to: 1979, id: 4756 },
      { bike: '200', from: 1979, to: 1979, id: 4756 },
    ],
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'shimano stx se': [
      { bike: 'Argento Vivo', from: 1994, to: 1994, id: 12307 }, // 1994 Special Edition plate.
      { from: 1994, to: 1994, id: 4537 },
    ],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [{ from: 1991, to: 1991, id: 4505 }],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 4505 }],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: 4133 }],
    'campagnolo c record syncro gold plated': [{ from: 1991, to: 1991, id: 4133 }],
    'campagnolo chorus 8v syncro': [{ from: 1991, to: 1991, id: 4108 }],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: 4128 }],
    'campagnolo centaur 8v': [{ from: 1991, to: 1991, id: 4104 }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: 4480 }],
    'shimano deore xt sti': [
      { bike: 'Master Ibex Smeraldo 91', from: 1991, to: 1991, id: null },
      { bike: 'Superlativ 91 Oversize', from: 1991, to: 1991, id: null },
      { from: 1991, to: 1991, id: 4493 },
    ],
    // 1992 Colnago: contemporary triple-chainset group versions.
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 4493 }],
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 4480 }],
    'shimano deore lx sti': [{ bike: 'De Luxe', from: 1992, to: 1992, id: 4484 }],
    'shimano 400 sti': [{ bike: 'Maxim', from: 1992, to: 1992, id: 7588 }], // RD-M400
    'shimano light action l512sgs': [{ from: 1985, to: 1985, id: 10970 }], // 1985 Raleigh Kodiak: RD-L512-SGS, explicitly confirmed by Shimano E693A (August 1985)
    'shimano l 513 gs': [{ bike: '210', from: 1985, to: 1985, id: 12745 }], // Miyata: Shimano E692A identifies RD-L513-GS.
    'shimano l 513 ss': [{ bike: '110', from: 1985, to: 1985, id: 12745 }], // Shimano E692A identifies RD-L513-SS.
    'shimano l 514 sgs': [{ bike: '610', from: 1985, to: 1985, id: 12746 }], // Shimano U694A identifies RD-L514-SGS.
    'gipiemme cronosprint': [{ from: 1982, to: 1982, id: 4260 }], // 1982 Battaglin Alessandro: Crono Sprint 801 CC (1982-86), rear of the 800CC set with the 802 DD front (2369) that Marostica links; not 4261 800DS (Economy set)
    'gipiemme sprint 610': [{ bike: 'Marostica', from: 1982, to: 1982, id: 4261 }], // 1982 Battaglin Marostica: portrait matches the 1984 G5 800DS rear; printed 610 pairs with the SX610-stamped specimen
    'campagnolo athena': [{ to: 1991, id: 4092 }, { from: 1992, to: 1992, id: 4091 }], // Athena (1988-91) / Athena RS RD-01AT;/ 1992 Bianchi (JP): 1992-range row
    'shimano 600 ultegra 8 speed': 4467, // 1992 Bianchi Virata: RD-6401 (8-speed generation, 1992-97)
    'shimano 105sc': [{ from: 1990, to: 1992, id: 4455 }, { from: 1993, id: 4456 }], // RD-1055 to 1992, RD-1056 from 1993
    'shimano rx100': [{ from: 1989, to: 1993, id: 4532 }], // Early RD-A550-GS / -SS fitments; RD-A551-GS is documented from 1996.
    // 1991 / 1992 Bianchi (JP) catalogues
    'shimano 105sc (1055)': 4455, // RD-1055
    'suntour xc ltd': 4784, // RD-XL00-GXB
    // 2026-11-02 rear derailleur pass.
    'simplex sx 440 gt': [{ from: 1987, to: 1987, id: 4622 }], // 1988 Peugeot (FR): SX440 GT (VeloBase v1-v3 merged into 4622, 2026-11-15)
    'sachs huret rider': [{ from: 1989, to: 1989, id: 8958 }], // 1989 Peugeot: AR 46.1 T Rider (1986-89), the only dated Rider rear, as 'huret rider' (judgement call)
    'shimano fd al 11': [{ from: 1986, to: 1986, id: 4446 }], // 1986 Colnago: RD column prints "FD. AL 11"; RD-AL11, as the 1986-87 'shimano al 11'
    'simplex spidel': [{ from: 1981, to: 1981, id: 7309 }], // 1981 Peugeot (CH) PY 10 S: SLJ5500 CP, as the 1981 PY 10 S "Spidel SLJ" (judgement call)
    'sun tour alloy vx': [{ from: 1981, to: 1981, id: 4774 }], // 1981 Raleigh: RD-2200, VX (front FD-1600 VX)
    'suntour "hr"': [{ from: 1985, to: 1985, id: 4702 }], // 1985 Raleigh: quoted spelling of 'suntour hr' (RD-1100 Honor)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 4504 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 4504 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 4503 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 4504 }, { bike: 'Team Miyata', from: 1985, to: 1985, id: 4503 }, { bike: '1200', from: 1979, to: 1979, id: 7427 }, { from: 1986, to: 1986, id: 4503 }], // RD-7401 on the seven-speed 1987 builds.
    'shimano deore xt sp': [{ bike: '1000', from: 1985, to: 1985, id: 4489 }, { from: 1986, to: 1986, id: 4489 }], // RD-M700-SP, Superplate (matcher picked the 1994 "Deore XT" row)
    'shimano l 522 sgs': [{ from: 1986, to: 1986, id: 7553 }], // RD-L522-SGS
    'shimano l 523 ss': [{ from: 1986, to: 1986, id: 4518 }], // RD-L523-SS
    'shimano l 523 sgs': [{ from: 1986, to: 1986, id: 4518 }], // RD-L523-SGS
    'shimano z 501': [{ bike: '90', from: 1985, to: 1985, id: 4544 }, { from: 1986, to: 1986, id: 4544 }], // RD-Z501
    'shimano z 501 gs': [{ bike: 'Street Runner', from: 1985, to: 1985, id: 4544 }, { from: 1986, to: 1986, id: 4544 }], // RD-Z501-GS
    'suntour new cyclone': [{ bike: '710', from: 1985, to: 1985, id: 4739 }, { from: 1986, to: 1986, id: 4739 }], // RD-6000 (S): 710 runs 13-26 on a double
    'suntour sprint': [{ from: 1986, to: 1986, id: 4758 }], // RD-7000, non-indexed Sprint (1985-87)
    'suntour xc sport': [{ from: 1986, to: 1986, id: 4788 }], // RD-XS00 (front already 2660 FD-XS00 via the 1986 Raleigh override)
    // 1986 Bianchi (DE catalogue pages): Specialissima X4 (C Record) and Rekord 920 (Victory).
    'campagnolo victory special': [{ to: 1986, id: 4168 }], // Rekord 920: G010-SM, Victory (1984-86)
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano santé sis indexed': [{ from: 1989, to: 1989, id: 4535 }], // 1989 Record Ace Moderne: RD-5001 (RD-5000 ends 1988; 1988 left unlinked, both rows cover it)
    'shimano santé': [
      { bike: 'Masterpiù Santé', from: 1988, to: 1988, id: 4535 }, // Shimano's 1988 Santé group uses RD-5001. Colnago does not give a part code.
      { id: undefined },
    ],
    'shimano 105 sis indexed colour': [{ from: 1989, to: 1989, id: 4450 }], // Delta (7-speed): RD-1051
    'shimano ultegra sis': [{ from: 1988, to: 1991, id: 4466 }], // Road Ace Select: RD-6400
    'shimano a452 sis indexed': 4536, // Elix: RD-A452, Sport LX
    'shimano a350 sis front and rear': 4514, // Strada: RD-A350, Exage Action
    'shimano deore xt ii': 4492, // Avanti: RD-M732-SGS, Deore XT-II (the matcher took the bare 1994-95 Deore XT row 4496)
    'shimano deore ii': 4482, // Appalachian: RD-MT62-SGS, Deore II
    'shimano m452 sis': 4524, // Ozark: RD-M452, Mountain LX
    'shimano m350 sis': 7183, // Chinook / Touriste: RD-M350, Exage Trail
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano ultegra sis indexed': 4466, // Road Ace Select: RD-6400, 600 Ultegra
    'shimano 105 sis indexed': [{ from: 1987, to: 1988, id: 4449 }, { from: 1989, to: 1989, id: 4450 }], // 1988 Team Competition / Quadra / Triathlon: RD-1050, 105 // 1989 Quadra II (7-speed): RD-1051
    'exage a450 front and rear sis indexed': 4516, // Corsa: RD-A450, Exage Sport
    'shimano deore sis indexed': [{ from: 1987, to: 1989, id: 4487 }], // Randonneur: RD-MT60, Deore
    'shimano deore sis indexed handlebar control': [{ from: 1987, to: 1989, id: 4487 }], // Avanti: as above
    'shimano 6400 ultegra': [{ from: 1989, to: 1989, id: 4466 }], // 1989 Peugeot (FR) Galibier: RD-6400, 600 Ultegra
    'shimano sport lx a 450': [{ from: 1989, to: 1989, id: 4516 }], // 1989 Peugeot (FR) Aspin: RD-A450, Exage Sport
    'sachs huret "new success"': [{ from: 1989, to: 1989, id: 4412 }], // 1989 Peugeot (FR) Savoie: ARIS New Success 1st Gen. (1987; 2nd Gen. is 1990)
    'sachs huret eco sp': [{ from: 1989, to: 1989, id: 4399 }], // 1989 Peugeot (FR) Avoriaz / Lautaret / Lavandou: Sachs Huret Eco 2490-01 (1980-90; the matcher hit Huret Eco 1980-86)
    'simplex foret': [{ from: 1989, to: 1989, id: 4565 }], // 1989 Peugeot (FR) Vanoise (18-speed) / Cyclo (21-speed): SX Foret GT (1989-90)
    'simplex "foret"': [{ from: 1989, to: 1989, id: 4565 }], // 1989 Peugeot (FR) Cyclo: as above
    'simplex so 01 t': [{ from: 1989, to: 1989, id: 4647 }], // 1989 Peugeot (FR) Dauphine: S001 T, as the 1988 PH 50 S "S00 IT"
    'shimano exage sport lx': [{ from: 1988, to: 1989, id: 4536 }], // 1989 Peugeot (NL) Aspin / Chamonix: RD-A452, Sport LX (seven sprockets; was 4516 RD-A450)
    'shimano exage mountain': [{ from: 1988, to: 1989, id: 7182 }], // 1989 Peugeot (NL) Alpine Express: RD-M450-GS / SGS
    'sachs rival': [{ from: 1989, to: 1990, id: 4417 }], // 1989 Peugeot (NL) Mont Blanc: Sachs Huret ARIS Rival (1989-90)
    'shimano r 552 0s': [{ from: 1989, to: 1990, id: 7605 }], // 1989 Peugeot (NL) Hudson, printed "R-552-0s": RD-R552-GS / SS
    'suntour xcm': [{ bike: 'Nyala', from: 1991, to: 1991, id: 4794 }, { from: 1989, to: 1989, id: 4795 }, { from: 1990, to: 1992, id: 4793 }], // 1989 Peugeot (NL) VTT Express "Suntour XCM Index": RD-XM34-GXB, XCM 3040 (Edition No. 89); RD-XM00 / XM02 from 1990
    // 1987 Peugeot (FR), no-suffix edition: "Shimano 105 NEW" = the 1050 series, "Shimano New 600" = New 600EX SIS.
    'huret rival 41 1 d white': 8957, // PHE 20 Mont-Blanc: Sachs Huret AR 41.1 D, Rival (part number printed)
    'simplex slj 66': 4655, // PY 10 FC: printed truncated "SLJ 66", the SLJ 6600 as the 1984-85 PY 10 FC
    'shimano 105 new': [{ bike: 'C153S Jubilé Sport', from: 1986, to: 1986, id: 4449 }, { from: 1987, to: 1989, id: 4449 }], // German 1986 p.13 / Shimano Aug 1986 scan 16: RD-1050; later A 500 Galaxie unchanged.
    'shimano new 600': [{ from: 1987, to: 1987, id: 4471 }], // PX SIS Puymorens: RD-6208, New 600EX SIS (as the 1987 Miyata)
    'shimano new 600 sis': [{ from: 1987, to: 1987, id: 4471 }], // PG SIS: RD-6208, New 600EX SIS
    'huret duopar': [{"bike":"TT21","from":1985,"to":1985,"id":null},{ from: 1986, to: 1986, id: 8959 }], // 1986 Falcon Cotswold: Sachs Huret AR 40.1 T, Duopar (1986)
    'sun tour 7gt': 7788, // 1980 Raleigh: SunTour RD-2000, Seven GT (SunTour linking pass 2026-10-30)
    'raleigh sun tour 7gt': 7788, // 1980 Raleigh: RD-2000, Seven GT
    'suntour xc': 4778, // 1986 Raleigh: SunTour RD-6300, XC
    'sun tour superbe': null, // 1980 Raleigh Superbe: RD-2100 4760 and RD-3100 Superbe Pro 4766 were both sold with the same capacity; no catalogue, advert or test resolves it. Review in raleigh.md (2026-12-04)
    'sun tour gt': 7789, // 1981 Raleigh: SunTour RD-1200, GT
    'suntour lepree': 7827, // 1986 Raleigh Technium: SunTour RD-6700, Le Pree (GT), the only 1980s LePree rear
    'suntour xc sport rear': 4788, // 1986 Peugeot (US): SunTour RD-XS00, XC Sport 7000
    'simplex sx 660': 4649, // 1982 Peugeot: Simplex SLJ SX660, Super LJ (dated 1982-84 from this fitment, 2026-11-15)
    'simplex sx660': 4649, // 1984 Peugeot
    'simplex s 001 t p': 4647, // 1983 Peugeot: Simplex S001 T, Prestige (1975-89)
    'shimano light action l522gs': 7553, // 1986 Raleigh: Shimano RD-L522, Light Action (Shimano exact-model links 2026-10-30)
    'shimano light action l523': 4518, // 1986 Raleigh: Shimano RD-L523, Light Action
    'huret rider': 8958, // 1986 Raleigh Teton: Sachs Huret AR 46.1 T, Rider, the only dated Rider rear (// linkCoverage pass 2026-10-30)
    'huret rider gt sp': 8958, // 1988 Peugeot (FR) Saint-Bernard
    'shimano z501': 4544, // 1986 Raleigh Pursuit: Shimano RD-Z501, Z-Series
    'huret rival ar: 41 1d': 8957, // 1988 Peugeot (FR) table: Sachs Huret AR 41.1 D, Rival (part number printed)
    'huret rival white ar: 41 1d': 8957, // 1988 Peugeot (FR) table Triathlon: as above
    'huret rival white': [
      { bike: 'PH 501 Ventoux', from: 1987, to: 1987, id: 8957 }, // US p.11 derailleur close-up: lower limit screws, revised AR 41.1 D body; spec 15762.
      { id: undefined }, // Other generic/finish-only Rival fits remain unresolved.
    ],
    'huret rival': [{"bike":"C441","from":1985,"to":1985,"id":null},{"bike":"C331","from":1985,"to":1985,"id":null},
      { bike: 'PXR 80', from: 1987, to: 1987, id: null }, // Spec 16963 (no-suffix edition, 1987): 50/40/30 + 14-28 needs 34T; 4401 and short-cage 8957 are rated 28T. Cage/generation unresolved (huret.md, 2026-11-15).
      { bike: 'Comete', from: 1987, to: 1987, id: null }, // US p. 9 names Rival without showing the limit screws.
      { id: undefined }, // Preserve normal matching for other bikes/years; an unmatched override range would instead force NULL.
    ],
    'shimano rd 105': [{ from: 1987, to: 1989, id: 4449 }], // 1988 Peugeot (FR) Aspin: RD-1050, 105 SIS
    'shimano deore rd mt60sp sis gt': 4487, // 1988 Peugeot (FR) Normandie: RD-MT60, Deore
    'simplex sx 440 gt sp': 4622, // 1988 Peugeot (FR) table: as 'sx440 gt sp'
    'simplex sx 440 gr sp': 4622, // 1988 Peugeot (FR) table: GR/SP misprint of GT/SP; 1989 Peugeot (FR) Anjou prints it again
    'shimano 6400': [{ from: 1988, to: 1991, id: 4466 }], // 1988 Peugeot (FR) Puymorens: RD-6400, 600 Ultegra
    'campagnolo victory indexed': 4169, // 1988 Peugeot (FR) Dolomites: Victory S3 (the indexed 1987-88 version)
    'huret eco': 4399, // Sachs Huret Eco 2490-01 (1980-90); Huret-badged Eco 4301 merged into it 2026-11-02
    'shimano sis 105 rd1050': 4449, // 1987 Peugeot (US) Galaxie / Comete: RD-1050, 105
    'shimano new deore xt sis rd m730': 4491, // 1987 Peugeot (US) Cannon Ball Express: RD-M730, Deore XT
    'huret eco 5': 8485, // 1987 Peugeot (US) Corbier: as 'huret eco s' (Sachs Huret Eco S 2830-00)
    'shimano z 501 stem shifters': 4544, // 1987 Peugeot (US) Avoriaz / Iseran: RD-Z501, as 1986
    'shimano z501 stem shifters': 4544, // 1987 Peugeot (US): as above
    // Judgement call 2026-10-30: 1981 PRO 10 / PY 10 S and 1982 PRO 10 bare "Spidel SLJ"; the same models print
    // "Spidel SLJ 5500 CP" in 1980 and 1982 (PY 10 S).
    'spidel slj': [{ from: 1979, to: 1984, id: 7309 }], // Simplex SLJ5500 CP
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    "campagnolo croce d'aune": [{ from: 1988, to: 1992, id: 4112 }], // short cage on road racing bikes; + 1992 Bianchi Mondiale (4112 year_to 1991 -> 1992, 2026-11-15)
    'shimano deore xt sis': [{ from: 1987, to: 1989, id: 4491 }], // RD-M730 (the matcher hit the bare undated Deore XT row 4496)
    'simplex s 061': 4616, // 1981 Peugeot PSV / PK / PF / PFN 10: Simplex S061 T (1981-90)
    'simplex s061 tsp': 4616, // 1982 Peugeot: no TSP row, S061 T is the same gear
    'simplex s061tsp': 4616,
    // 1984 Peugeot (FR table / GB spec)
    'simplex sx061tsp': 4616, // PH 11: "SX 061 TSP" is the S061 T
    'simplex sx610tsp': 4631, // SX610 T (1981-85)
    'simplex sx810tsp': 4617, // SX810 T
    'simplex sx810 tsp': 4617, // 1986 Peugeot (FR) table PH 13
    'simplex s 061 tsp': 4616, // 1986 Peugeot (FR) table PH 11: S061 T
    'simplex s061t tsp': 4616, // 1986 Peugeot (FR) table PH 15 T
    'simplex sx1t sp': 7308, // 1986 Peugeot (FR) table P 10 L / PH 20 M: SX1 T
    'simplex sx440 gt sp': 4622, // 1986 Peugeot (FR) table PH 153 T: SX440 GT (1985-89)
    'simplex sx410 gtsp': 4620, // SX410 GT
    'simplex slj5500cp': 7309, // SLJ5500 CP
    'simplex slga550cp': 7309, // GB table misprint of SLJA 5500 CP
    'simplex slj6600tsp': 4655, // PY 10 FC: SLJ6600 T (1981-88)
    'simplex slj660tsp': 4655, // GB table PX 10 DU: misprint of SLJ 6600 TSP
    'simplex slj 6600 tsp': 4655, // 1985 Peugeot PY 10 FC (p. 3 caption)
    'shimano rd 6207': 4470, // 1985 Peugeot PX 10 SH: RD-6207, 600EX
    'mavic 801 rear': 4338, // 1986 Peugeot (US) table PX: Mavic 801 (1986)
    'shimano rd z501 gs rear': 4544, // 1986 Peugeot (US) Avoriaz / Iseran / City Express: RD-Z501-GS, Z-Series (1984-89)
    'shimano z 501 rear': 4544, // 1986 Peugeot (US) U.S. Express
    'huret eco s satin finish': 8485, // 1986 Peugeot (US) Corbier: Sachs Huret Eco S 2830-00 (1984), not the 1960-80 Eco
    'shimano deore xt superplate rear': 4489, // 1986 Peugeot (US) table Canyon Express: RD-M700-SP, Deore XT (Superplate)
    'huret new success rear': 4402,
    'campagnolo 1020/a': [{ from: 1982, to: 1984, id: 4126 }], // 1984 Peugeot PZ 10: Nuovo Record v4 (1982-84)
    'campagnolo 1020 a': [{ from: 1982, to: 1984, id: 4126 }],
    'simplex sx 610 tsp': 4631, // 1982 Peugeot PX 10 DU / PX 10 S: Simplex SX610 T (1981-85)
    'simplex sx 610 t': 4631,
    'simplex sx 810 tsp': 4617, // 1982 Peugeot PBN 10 S
    // 1983 Peugeot (CA, Velo Sport): "/SP" and "T/P" are the Canadian suffixes for the same gears
    'simplex sx 810 t p': 4617, // SX810 T (row dated 1977-81)
    'simplex sx 410 gt p': 4620, // SX410 GT
    'simplex slj 5500 cp sp': 7309, // SLJ5500 CP
    'simplex lj 4000 cp sp': 4603, // LJ4000 CP version 2 (1978-84)
    'simplex lj 1000 cp sp': 4646, // LJ1000 CP (row dated 1975-81)
    'simplex 810t': 4617, // 1982 Peugeot (NL) lugless PH 10 / PH 10 S
    'simplex s001t': 4647, // 1982 Peugeot (NL) H 10: Simplex S001 T, Prestige
    'spidel slj 550 cp': 7309, // 1982 Peugeot PY 10 S: table prints "SLJ 550 CP", the SLJ5500 CP
    'spidel slj 5500 cp': 7309, // 1980 Peugeot PRO 10 / PY 10 S: Simplex SLJ5500 CP, Spidel-badged
    'simplex sx410t': 4621, // 1980 Peugeot (NL): Simplex SX410 T
    'simplex sx810t': 4617, // Simplex SX810 T
    'simplex sx 410 gt sp': 4620, // 1980 Peugeot PF 60: SX410 GT (no GT SP row)
    'simplex lj 4000 cp': [{ from: 1975, to: 1977, id: 4602 }, { from: 1978, to: 1984, id: 4603 }], // 1977 Peugeot (DE) PY 10/CP: LJ4000 CP version 1 (1975-77)
    'simplex lj 1000 t': [{ from: 1970, to: 1981, id: 4600 }], // 1977 Peugeot (DE) PX 10/LE, PXN 10/E: LJ1000 T (1970-81)
    // 1983 Peugeot PB 12 / PBL 12 Course: bare "LJ 1000"; the same catalogue prints "LJ 1000 CP/SP" on PH 9 / PK 12 and
    // the PB 12 freewheel is 13-24 (CP max 24t). LJ1000 CP (1975-83 since 2026-11-01).
    'simplex lj 1000': [{ from: 1983, to: 1983, id: 4646 }],
    'simplex sx 810 t': [{ from: 1977, to: 1986, id: 4617 }], // 1977 Peugeot (DE) PA 10/LE, 1982 Peugeot: SX810 T (1977-86; the DB title has no space, so the matcher misses it)
    // 1986-89 Peugeot: Simplex 640 range (Cycling 21 Nov 1985: standard or long-arm GT). Peugeot prints GT only on triples
    // and T / TSP on doubles; the plain "SX 640" bikes are all doubles with 21-28t freewheels, so the T.
    'simplex sx 640 tsp': [{ from: 1986, to: 1989, id: 10052 }],
    'simplex sx 640 t': [{ from: 1986, to: 1989, id: 10052 }],
    'simplex sx 640 t white': [{ from: 1986, to: 1989, id: 10052 }],
    'simplex sx 640': [{ from: 1986, to: 1989, id: 10052 }],
    'simplex white sx 640': [{ from: 1986, to: 1989, id: 10052 }],
    'simplex sx 640 triathlon white': [{ from: 1986, to: 1989, id: 10052 }],
    'simplex sx 640 gt': [{ from: 1986, to: 1989, id: 10053 }],
    'simplex sx 640 gt sp': [{ from: 1986, to: 1989, id: 10053 }],
    'sun tour vx gt': [{ from: 1979, to: 1980, id: 4707 }], // 1979-80 Raleigh Super Course / Touring 14: SunTour RD-2400, VX (GT) (1977-84)
    'suntour hero': [{ from: 1986, to: 1986, id: 4746 }], // 1986 Raleigh Record / Sportif / Capri / Grand Mesa: SunTour Hero (Version 1), now 1986-87 from this fitment (Version 2 is undated)
    // 1987 Raleigh Randonneur: p.13's long-cage close-up matches AR47.1T
    // (4403), with the straight parallelogram and loop around the lower pulley.
    // Keep the approved Peugeot ARIS mapping; year alone does not identify it.
    'huret new success': [{"bike":"C502 Le Champion","from":1986,"to":1986,"id":null},
      { bike: 'Randonneur 18', from: 1987, to: 1987, id: 4403 },
      { from: 1985, to: 1986, id: 4402 }, // 1986 Peugeot (US) Triathlon / Galibier: AR47.1D
      { from: 1987, to: 1988, id: 4412 }, // Peugeot Savoie / Mont Cenis: prior ARIS decision
    ],
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano new 105 sis': [{ from: 1987, to: 1987, id: 4449 }], // Competition / Triathlon: RD-1050 105
    'shimano 600 ex': [{"bike":"Grand Record","from":1979,"to":1979,"id":4468}, { from: 1981, to: 1981, id: 4468 }, { from: 1987, to: 1987, id: 4471 }], // 1981 Criterium: RD-6200 Arabesque short cage, 13/28T (1978-84; RD-6207 is 1984-86) // Road Ace: RD-6208 600EX SIS (1986-87)
    'shimano 600ex': [{"bike":"Grand Record","from":1981,"to":1981,"id":4468},{ bike: '912', from: 1983, to: 1983, id: 4468 }, { bike: '912', from: 1982, to: 1982, id: 4468 }, { bike: '912', from: 1980, to: 1980, id: 4468 }, { bike: '912', from: 1979, to: 1979, id: 4468 }, { bike: 'Record Ace 12', from: 1987, to: 1987, id: 4470 }], // Record Ace: friction 600EX levers, so RD-6207 (row ends 1986) rather than the SIS-only RD-6208
    // 1985 Raleigh (Marathon, Pursuit, Record, Teton): "SunTour HR", on 14-30 5/6-speed freewheels. Only the Honor
    // RD-1100 (1973-85, 28T / 14-30) fits by capacity and tier; no DB row is titled HR, so this is by abbreviation.
    'suntour hr': [{ from: 1985, to: 1985, id: 4702 }], // SunTour 2600 / RD-1100, Honor
    // Peugeot 1970-72 (Dutch catalogues): two velobase rows share the title.
    'simplex criterium': [{ from: 1965, to: 1970, id: 4644 }, { from: 1971, to: 1976, id: 4645 }], // Simplex Criterium 1965-70 / AR 637 NI Criterium 1971-76 (row dated 1971-74; the 1975-76 Dutch catalogues still list it)
    // 1974 Peugeot (Dutch catalogue): PX 10 LE / PX 60, captioned "Achterderailleur Simplex Super LJ".
    'simplex super lj': [{ from: 1971, to: 1978, id: 4650 }], // Simplex SLJ5000 (1971-78), the Super LJ rear; 4649 SX660 is 1982-84
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano dura ace': [{ from: 1990, to: 1996, id: 4505 }], // RD-7402 (8sp); matcher took Dura-Ace EX
    'shimano ultegra': [{ from: 1988, to: 1991, id: 4466 }], // RD-6400, 600 Ultegra (1989-90 Bianchi); matcher took 1997 RD-6500
    'shimano deore dx': [{ from: 1990, to: 1993, id: 4480 }], // RD-M650-SGS (13-30 triple)
    'shimano deore lx': [{ from: 1990, to: 1992, id: 4484 }], // RD-M550-SGS
    'shimano deore lx sis hyperglide': [{ bike: 'Eros', from: 1991, to: 1991, id: 4483 }], // 1991 Bianchi US: user-selected RD-M550-GS.
    'shimano m200gs': [{ from: 1990, to: 1992, id: 7594 }], // RD-M200, 200GS
    'shimano exage 500ex': [{ from: 1990, to: 1994, id: 4513 }], // RD-A500
    'suntour xc pro': [{ from: 1990, to: 1992, id: 4786 }], // RD-XP00-GXB (GX cage, 12-30)
    'suntour xc comp': [{ from: 1990, to: 1992, id: 4783 }], // RD-XC20-GXB
    'suntour xcd': [{ from: 1990, to: 1990, id: 4789 }], // XCD 6000 (1990)
    'suntour xce': [{ from: 1990, to: 1992, id: 4791 }], // RD-XE01-GXB
    'suntour xce 4050': [{ from: 1989, to: 1989, id: 11395 }], // 1989 Bianchi Forte / Volpe: RD-XE45-GXB, XCE 4050 (SunTour Edition No. 89, the 1989 line; relinked 2026-11-16)
    'suntour xcu': [{ bike: 'Ocelot', from: 1991, to: 1991, id: 12284 }], // 1991 Bianchi: inferred from SunTour group; Bianchi does not specify code.
    'shimano al 11': [{ from: 1986, to: 1987, id: 4446 }], // 1986-87 Colnago Super Mountain Bike: RD-AL11 (1984-87 since 2026-11-01)
    'suntour xct': [{ from: 1990, to: 1990, id: null }, { from: 1991, to: 1992, id: 7952 }], // 1990 Bianchi Nyala: unlinked 2026-11-14, SunTour 1990 p.17 lists RD-XT00 (11070) and RD-XT10 (11071) without a distinguishing spec; RD-XT02 (1992)
    'suntour cyclone': [{ from: 1986, to: 1986, id: null }], // 1986 Raleigh Supercourse: existing null (several Cyclone rears fit); was held only by matcher ambiguity until 4733 merged into 4735 (2026-11-14)
    'suntour mountech': [{ from: 1987, to: 1987, id: null }], // 1987 Raleigh Maverick 18 Pro: unlinked 2026-11-14; RD-4900 7785, RD-5500 4711 and RD-5500 v2 4712 all fit (as 1986 Falcon "MT Tech"); the matcher hit 4712 by title shape
    'suntour svx': [{ from: 1986, to: 1986, id: null }], // 1986 Raleigh Technium 460: unlinked 2026-11-14 (user decision); only SVX rear is 4770 SVX GT (RD-7400) and the bike does not print GT
    'suntour x 1': [{ from: 1990, to: 1992, id: 4776 }], // RD-X101-GXB; matcher took the 1989 X-1 Chroma
    'suntour radius': [{ from: 1990, to: 1992, id: 4753 }], // RD-RA00-SSB
    // 1988 Bianchi US catalogue (saarf.london, dated 1986 there; Chorus / 600 Ultegra / Victory S3 date it 1988).
    'campagnolo chorus': [
      { bike: 'Supercorsa', from: 1994, to: 1994, id: 12890 }, // RD-21CH in the 1994 parts book.
      { from: 1994, to: 1994, id: 7055 },
      { to: 1991, id: 4108 }, // Chorus (short cage), 1988-91.
      { from: 1992, to: 1992, id: 4109 }, // RD-01CH (1992 Bianchi JP).
    ],
    'shimano 600 ultegra': 4466, // Shimano RD-6400, 600 Ultegra
    // 1982 Bianchi US racing brochure (saarf.london).
    'shimano 600 gs': 7110, // Shimano DC-210 / RD-6101, 600 GS (1975-82)
    // 1981 Bianchi Super Turismo: "Nuovo Gran Sport" = the 1974-85 3500 rear and its 3600/NT front (as 1983 Bianchi Gran Sport).
    'campagnolo nuovo gran sport': 4085, // Campagnolo 3500, Nuovo Gran Sport
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'shimano 105': [{ bike: "A 500A W 'Galaxie'", from: 1988, to: 1988, id: 4449 }, { bike: 'Junior 105', from: 1987, to: 1987, id: 4449 }, { bike: 'Sirocco 12', from: 1987, to: 1987, id: 4449 }, { bike: 'Ventura 12', from: 1987, to: 1987, id: 4449 }, { to: 1988, id: 4452 }, { from: 1989, to: 1989, id: 4449 }, { from: 1990, to: 1992, id: 4455 }], // Corsa / Record Sprint: RD-A105, 105 Golden Arrow (1983-85) / 1989 Bianchi Krono: RD-1050 / 1990 Bianchi: RD-1055 105SC / 1988 Peugeot (FR) Galaxie: RD-1050 (SIS)
    'suntour cyclone ii': 4742, // Competition: SunTour RD-3500, Cyclone Mark-II (1981-85)
    'sun tour cyclone ii gt wide ratio': 4743, // Royal: SunTour RD-3700, Cyclone Mark-II (GT)
    'suntour ar': 4725, // Sirocco: SunTour RD-4200, AR (aR II) (1982-86)
    'sun tour ar': [{ bike: 'Mirage', from: 1984, to: 1984, id: 4723 }, { id: 4725 }], // 1984 Motobecane's 32T requires AR-GT; Quasar / Zenith retain RD-4200.
    'sun tour arx': [{ bike: 'Jubilee Sport', from: 1984, to: 1984, id: 4729 }, { id: 4727 }], // 1984 Motobecane's 28T exceeds RD-4300's 26T limit; Clubman retains RD-4300.
    'huret eco duopar': 4276, // Weekender: Huret Duopar Eco 2690-01 (VeloBase 4277 "Version 1" merged in, 2026-11-15); the matcher hit the plain Eco
    'huret eco s': 8485, // Pulsar / Team Cadet / Stratos / Medale: Sachs Huret Eco S 2830-00 (June 1984 catalogue); was the plain Eco 4301
    // Classic: the DB's titanium Duopar rows are the 1976 2600 series and the 1980 Sachs Huret DuoPar; the 1984 touring
    // Duopar is the Sachs-era part.
    'huret titanium bodied duopar': 8173, // Huret Duopar 2648 / 2654 (titanium, long cage); Sachs Huret DuoPar (titanium) 4398 merged into it 2026-11-02
    // 1978 Raleigh (US, ebykr scan).
    'sun tour cyclone gt': [{ bike: '1000', from: 1979, to: 1979, id: 4738 }, { bike: '800', from: 1979, to: 1979, id: 4738 }, { id: 4738 }], // Super Course: SunTour 2812 99 01 / RD-1800, Cyclone GT (1976-82)
    // 1978 left unlinked: SunTour's 1978 catalogue omits the V range, so neither 4704 (to 1976) nor 4705 (from April 1979) is maker-dated for 1978; review in motobecane.md (2026-12-04).
    'raleigh sun tour vgt': [{ from: 1978, to: 1978, id: null }, { id: 4705 }], // Super Grand Prix / Grand Prix: RD-1500 V-GT Luxe version 2 (1979-83); v1 ended 1976
    'raleigh sun tour seven gt': 7788, // Record Ace: SunTour RD-2000, Seven GT (1978-85)
    // "Positron" alone does not identify a model: leave the 1978 Record FFS/PPS and 1989 Monaco unlinked.
    // The 1983 Silhouette also stays unlinked: its standard five-speed freewheel does not establish Positron-FH.
    // Bare row 4525 was an RD-PF10, merged into 7156; do not transfer the old generic match to the FH family.
    'shimano positron': null,
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    // 1979 Colnago (Yes advertising catalogue): "Gruppo e freni Campagnolo Record" fan-out.
    'campagnolo record': [{ bike: 'Team Champion', from: 1979, to: 1979, id: null }, { bike: 'Genius Strada', from: 1994, to: 1994, id: 4136 }, { from: 1994, to: 1994, id: null }, { from: 1970, to: 1981, id: 4125 }, { from: 1982, to: 1984, id: 4126 }, { from: 1985, to: 1987, id: 4127 }], // RD-21RE on Genius Strada, otherwise 1020/A Nuovo Record v3 / v4 / v5 (DB dates)
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo c record 180': 4096, // 0102050, C-Record first generation (1985-86), as 1986 Cinelli Record Corsa
    'campagnolo triomphe': 4155, // Triomphe (1st version, 1984-86); 0102057 leisure long cage is 1986-only and the Gentleman Sport runs a double
    'campagnolo super record 30nnale': 4152, // 4001 2nd gen ver. 2
    // 1986 Master Mountain Bike: the matcher hits an undated bare "Shimano Deore XT" row. In 1986 "Deore" is undecidable between the
    // discontinued DE-series Deore (to 1984) and Deore XT M700 (1983-86); the MT60 "Deore" group only arrives in 1987.
    'shimano deore': null,
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    // 'sun tour vgt' is the 1973 4900; by 1983 the VGT is the RD-1500 V-GT Luxe.
    'sun tour vgt large capacity': 4705, // Royale / Royal: SunTour RD-1500, VGT (V-GT Luxe version 2)
    'sun tour honor': 4702, // 1981 Royale: SunTour 2600 / RD-1100 Honor (1973-85)
    'sun tour volante alloy': 4708, // Stratos / Europa: SunTour RD-2600, Volante
    'shimano at10 x sis': 7720, // 1993 Bianchi "AT10-X" spelling of the AT10 SIS entry below
    // 1987 Bianchi. Part-number retitle broke the bare-name substring hit; keeps the existing link.
    // Ranged on the DB rows (2026-10-09, 1989 De Rosa): first gen 1985-86, A010 2nd gen 1987-89, R010 1990-91. The 1987 Bianchi
    // Mondiale / X4 rows had been left on the first gen; fixed by one-off UPDATE.
    'campagnolo c record': [{ to: 1987, id: 4096 }, { from: 1988, to: 1989, id: 4098 }, { from: 1990, to: 1991, id: 4133 }, { from: 1992, to: 1992, id: 4134 }], // 1992: RD-01RE, Record (1992 Bianchi JP); 1987 season = 0102050 first gen (Feb 1987 Record brochure; A010 from the Nov 1987 brochure, 1988 season)
    // SunTour AccuShift leaflets (c. 1987): pin retitled 1987 Bianchi links
    'suntour cyclone 7000': 4740, // SunTour RD-CL10-SS, Cyclone 7000
    'suntour alpha 5000': 4721, // SunTour RD-5000-SS, alpha-5000
    'suntour alpha 3000 gx': [{ bike: 'Triton', from: 1987, to: 1987, id: 7865 }], // 1987 Miyata, scan p. 27: RD-3000-GX; the SS text in the front spec remains unresolved.
    'suntour vx': 4774, // SunTour RD-2200, VX (1981 Kalkhoff)
    'suntour ag tech': 4710, // SunTour RD-5000, AG-Tech (1985 Raleigh)
    'suntour ar gt': 4723, // SunTour RD-4400, AR (aR II GT), 1984 (1985 Raleigh)
    'shimano at10 sis': 7720, // 1993 Bianchi, from the Jul 1992 manual: Shimano RD-AT10, Altus A10
    'shimano ct10 dual sis': 7731, // Shimano RD-CT10, Altus C10
    'shimano ct10 15': 7731,
    'shimano ct20': 7738, // Shimano RD-CT20-GS, Altus C20
    'shimano exage lt top pull dual sis': 7714, // Shimano RD-M320, Exage LT
    'shimano exage es top pull dual sis': 7711, // Shimano RD-M520, Exage ES
    // Bare "Simplex" (catalog names only the brand, no model) was exact-
    // matching component_id 4549, a bare-brand placeholder row wrongly dated
    // 1920-1920 — linking e.g. 1979 Peugeots to a "1920 Simplex" derailleur.
    // Every current use of the bare value is 1979 Peugeot; block it outright
    // rather than year-range it, since there's no real row to point at.
    'simplex': null,
    // Bare "Shimano 600" substring-hit 4461 (since deleted), a velobase "Shimano 600" row
    // that is really the 1975-78 DC-200. Catalogs to 1978 get DC-200; from
    // 1978 the name may also mean RD-6200 600EX. Kalkhoff's three plain 600
    // listings are provisionally RD-6100, supported by the short cages pictured.
    // 1986: RD-6207 600EX (as the 1986 Raleigh Competition FD-6207 / FC-6207; road bike, so the short cage; 2026-11-02).
    'shimano 600': [
      { bike: 'Amateur 05 S', from: 1981, to: 1981, id: 4462 },
      { bike: 'Touring 05 S', from: 1981, to: 1981, id: 4462 },
      { bike: 'Touring 55 S', from: 1981, to: 1981, id: 4462 },
      { bike: 'Sprintour', from: 1978, to: 1978, id: null },
      { to: 1978, id: 4462 }, { from: 1986, to: 1986, id: 4470 }, { from: 1979, id: null },
    ],
    'shimano 600 sis': 4471, // Shimano RD-6208, 600EX (SIS), 1986-87 (1987 Bianchi)
    // 1987 Bianchi Strada: friction Tourney TY10 (7607), whose start is
    // 1986 per Shimano's official Tourney history (previously dated 1990).
    // TY20 SIS launched in 1990; the earlier DB-series is a different era.
    'shimano tourney': [{ from: 1987, to: 1987, bike: 'Strada', id: 7607 }, ...mbk1991Links(['C117 Sprint'], 7606)],
    'simplex prestige': [{ bike: 'Mirage', from: 1973, to: 1973, id: null }, { from: 1900, to: 1979, id: 4583 }, { from: 1980, to: 1987, id: 4647 }], // Simplex Prestige (AR 637 P / AR 637 NI), 1971-1976; 1982 Peugeot (NL) PL 8 M: S001 T Prestige (1975-89)
    // 1973-76 Raleigh Gran Sport DL 160 "Simplex Maxi": the AR 642 Maxi-Prestige,
    // Simplex's only Maxi rear (long cage, wide range; 14-28 freewheel on the bike).
    'new simplex maxi': [{ from: 1973, to: 1976, id: 9692 }], // Simplex AR 642 P, Maxi-Prestige
    'simplex maxi 10 speed': [{ from: 1973, to: 1976, id: 9692 }],
    'simplex maxi wide ratio 10 speed': [{ from: 1973, to: 1976, id: 9692 }],
    // DB title is `Zeus "Especial Alfa 72"` — the quotes and brand prefix
    // defeat substring matching.
    'alfa 72': 4863,
    // Five 1020/A versions in the DB; ranges follow the DB's own year_from/
    // year_to for each row: v3 1970-1981, v4 1982-1984, v5 1985-1987.
    'campagnolo nuovo record': [
      { bike: 'Rekord 748', from: 1981, to: 1981, id: null },
      { to: 1981, id: 4125 }, // Nuovo Record v3 (w/ spring, solid rivets)
      { from: 1982, to: 1984, id: 4126 }, // Nuovo Record v4 (w/ spring, hollow rivets)
      { from: 1985, id: 4127 }, // Nuovo Record v5 (w/hollow rivets, w/o spring fixing bolt)
    ],
    'new huret jubilee': 4303, // Huret Jubilee 2200 / 2252 / 2240 (first version)
    // 1974 Raleigh (US) spec table.
    'campagnolo nuovo record 10 speed': [{ to: 1981, id: 4125 }], // Nuovo Record v3
    'campagnolo nuovo record 12 speed': [{ to: 1981, id: 4125 }],
    'campagnolo super nuovo record 12 speed': 4148, // Campagnolo 4001, Super Record (1st Generation, 1974-79) — Team Professional
    'huret jubilee super light 10 speed': 4303,
    'huret jubilee 5 or 10 speed': 4303,
    'new huret challenger alloy 10 speed': 4273, // Huret Challenger 2400 / 2440 / 2448 / 2454
    'simplex prestige 10 speed': 4583, // Simplex Prestige (AR 637 P / AR 637 NI), 1971-1976
    // 1975 Raleigh (US) spec table.
    'campagnolo super record 12 speed': 4148, // Campagnolo 4001, Super Record (1st Generation) — Team Professional
    'huret jubilee 10 speed': 4303,
    'huret challenger 10 speed': 4273, // Huret Challenger 2400 / 2440 / 2448 / 2454
    'huret challenger deluxe 10 speed': 4273,
    // 1977 Raleigh (US).
    'campagnolo gran sport alloy': [{ from: 1974, to: 1985, id: 4085 }], // Competition GS: Campagnolo 3500, Nuovo Gran Sport
    'sun tour cyclone alloy rear': 4735, // Super Course: SunTour 5902 / RD-1700, Cyclone (1975-82)
    'challenger derailleur 10 speed': 4273, // Record 24: Huret Challenger 2400 series
    // 1974 Motobecane.
    'huret jubilee': 4303,
    // Shifter halves now live in the Shifters column (compound-cell split).
    // Plain "V.G.T." in the 1974 catalogue alongside a "V.G.T. LUX": the
    // pre-Luxe 4900 VGT (SunTour '73 Products), not the 1974 4902.
    // 1978 Mirage, Super Mirage, Grand Touring: unlinked (no maker-dated V-GT for 1978); review in motobecane.md (2026-12-04).
    'sun tour vgt': [{ bike: 'Mirage', from: 1978, to: 1978, id: null }, { bike: 'Super Mirage', from: 1978, to: 1978, id: null }, { bike: 'Grand Touring', from: 1978, to: 1978, id: null }, { bike: '610', from: 1982, to: 1982, id: 4705 }, { bike: '610', from: 1981, to: 1981, id: 4705 }, { bike: '710', from: 1980, to: 1980, id: 4705 }, { bike: '610', from: 1980, to: 1980, id: 4705 }, { bike: 'Mirage', from: 1974, to: 1974, id: 4704 }, { id: 4695 }], // SunTour 4900, VGT (type 2C / 2D); 1974 Mirage -> 4902 V-GT Luxe (replaced the 4900 in 1974, 2026-11-15)
    'sun tour vgt lux': 4704, // SunTour 4902, V-GT Luxe (version 1)
    // 1975 Motobecane.
    'huret jubilee wide ratio': 4303,
    'huret challenger': 4273, // Huret Challenger 2400 / 2440 / 2448 / 2454 (1975 Motobecane; pinned after 1975 catalogue retitle)
    'sun tour vgt luxe': [{ bike: '710', from: 1979, to: 1979, id: 4705 }, { bike: '600', from: 1979, to: 1979, id: 4705 }, { bike: '400', from: 1979, to: 1979, id: 4705 }, { id: 4704 }],
    // 1981 Kalkhoff. "600 AX" otherwise substring-matches plain "Shimano 600".
    // 4149 is a late first-generation PAT. 80 specimen, not the generic 1980-83 design.
    // Without fitment markings/photos, plain Super Record cannot choose it over second-gen 4151.
    'campagnolo super record': [{ bike: 'Campagnolo', from: 1982, to: 1982, id: 4151 }, { bike: 'Super Corsa', from: 1981, to: 1982, id: 4151 }, { bike: 'Super Leggera', from: 1983, to: 1983, id: 4151 }, { bike: 'Prestige', from: 1979, to: 1979, id: null }, { bike: 'Super Record', from: 1979, to: 1979, id: null }, { to: 1979, id: 4148 }, { from: 1980, to: 1983, id: null }, { from: 1984, id: 4152 }], // Scoped selections are judgment calls; catalogue wording does not distinguish generations.
    'dura ace ex': 4509, // Shimano RD-7200, Dura-Ace EX
    'shimano 600 ax': 4465, // Shimano RD-6300, 600 AX
    // 1983 Bianchi (3500 Nuovo Gran Sport); 1973 Bianchi Special -> the
    // 1012/4 Gran Sport, which the DB dates to 1973.
    'campagnolo gran sport': [{ to: 1977, id: 4118 }, { from: 1978, id: 4085 }], // 1012/4 Gran Sport / 3500 Nuovo Gran Sport
    // 1973 Bianchi junior Rekord.
    'campagnolo valentino': 4162, // Campagnolo 2170, Valentino Extra (1968-85); the unnumbered velobase 4079 "Nuovo Valentino" was merged into it
    // 1987 Bianchi.
    'campagnolo new victory': 4169, // Campagnolo Victory S3
    'shimano 105 sis': 4449, // Shimano RD-1050, 105
    'shimano dura ace sis 7': 4504, // Shimano RD-7401, Dura-Ace (6/7sp)
    'shimano 525 sis': 4519, // Shimano RD-L525, Light Action
    'shimano 532 sis': 4521, // Shimano RD-L532, Light Action
    // 1993 Bianchi.
    'campagnolo record 8 speed ergopower': [{ to: 1992, id: 4134 }, { from: 1993, id: 4135 }], // 1993 Bianchi era fix: RD-11RE (was 4134 for every year)
    'campagnolo chorus 8 speed ergopower': [{ to: 1992, id: 4109 }, { from: 1993, id: 7055 }], // 1993 Bianchi era fix: RD-11CH (was 4109 for every year)
    'campagnolo chorus 8 speed downtube shift levers': [{ to: 1992, id: 4109 }, { from: 1993, id: 7055 }], // 1993 Bianchi era fix: RD-11CH (was 4109 for every year)
    'campagnolo veloce': 4164, // Campagnolo RD-01VL, Veloce
    'shimano dura ace sti': 4505, // Shimano RD-7402, Dura-Ace (8sp)
    'shimano ultegra sti': 4467, // Shimano RD-6401, 600 Ultegra
    'shimano 105 sti': [{ to: 1992, id: 4455 }, { from: 1993, id: 4456 }], // 1993 Bianchi era fix: RD-1056 (was 4455 for every year)
    'shimano rx100 gs sis': 4532, // 1993 Bianchi Eros. The printed RX100-GS fitment maps to the contemporary A550 family.
    'shimano xtr': 4542, // Shimano RD-M900, XTR M900
    'shimano xtr top pull dual sis': 4542,
    'shimano deore dx top pull dual sis': 4480, // Shimano RD-M650, Deore DX (SGS)
    'shimano deore xt top pull dual sis': 4493, // Shimano RD-M735 SGS, Deore XT
    'shimano deore lx top pull dual sis': [{ to: 1992, id: 4484 }, { from: 1993, id: 4485 }], // 1993 Bianchi era fix: RD-M560 (was 4484 for every year)
    'suntour xc comp top pull powerflo': [{ to: 1992, id: 4783 }, { from: 1993, id: 9717 }], // 1993 Bianchi era fix: RD-XC01-GXB (was 4783 for every year)
    'suntour fs e top pull': 7951, // SunTour RD-FE00-GXB, FS-E ("Top Pull" describes the front only)
    // 1985 Raleigh (Sheldon Brown scan).
    'shimano model 105': 4452, // Shimano RD-A105, 105 Golden Arrow (1983-86)
    'shimano z503': 4545, // Shimano RD-Z503, Z-Series
    'shimano z503 gs': 4545, // Shimano RD-Z503, Z-Series
    'shimano z505gs': 4546, // Shimano RD-Z505, Z-Series
    'shimano deore xt': [{ from: 1994, to: 1994, id: 8668 }, { bike: "VTT 4 L 'Alpine Express'", id: 4491 }, { bike: "Europe Express", from: 1989, to: 1989, id: 4491 }, { to: 1989, id: 4490 }, { from: 1990, to: 1993, id: 4493 }], // RD-M700 (Version 2, 1985-86) / 1990 Bianchi: RD-M735-SGS
    'suntour cyclone mkiii': 4739, // SunTour RD-6000, Cyclone (S), No. 62 (Dec 1984)
    'suntour superbe pro': [{ to: 1983, id: 4766 }, { from: 1984, id: 4768 }], // 1979-83 row keeps the 1983 Bianchi pick; friction row 1983-86 for 1985 Raleigh
    // 1985 Raleigh Grand Prix: short-cage RD-4300. 1985 Bianchi Randonneur 700 runs a 50/45/34 triple with a 14-28 block, so the long-cage GT.
    'suntour arx': [{ bike: 'Randonneur 700', from: 1985, to: 1985, id: 4729 }, { id: 4727 }], // SunTour RD-4500 ARX (GT) / RD-4300 ARX
    // 1986 Cinelli groupset fan-out.
    'campagnolo victory': [{ to: 1986, id: 4168 }, { from: 1987, id: 4169 }], // G010-SM, Victory (1984-86) / Victory S3 (1987-88; 1988 Bianchi Giro)
    'campagnolo record corsa': 4096, // 0102050, C-Record first generation (1985-86)
    // 1974 Falcon (loaded as 1975 until 2026-10-08).
    'campagnolo velox': 4167, // 2250 Velox (1971-76)
    'campagnolo velox rear': 4167, // 1973 Falcon Olympic 78 (5-speed, no front mech)
    'campagnolo gran sport rear': 4118, // 1970 Falcon 78 / 80 (5-speed, no front mech): 1012/4 Gran Sport (1955-73)
    'campagnolo valentino rear': 4162, // 1970 Falcon E.C.74 (5-speed): 2170 Valentino Extra, as bare 'campagnolo valentino'
    // 1979 Peugeot (French catalogue).
    'simplex slj 5500 cp': 7309, // Simplex SLJ5500 CP (1979-86)
    'simplex sx 410 t': 4621, // Simplex SX410 T (1977-85)
    'simplex sx 410 tsp': 4621, // TSP variant not in DB; SX410 T is the same gear
    'simplex 410 tsp': 4621, // as above (PK 60 wording)
    'simplex sx 100 t': 4657, // Simplex SX100 T (1975-80)
    'shimano deore sis': [{ from: 1987, to: 1989, id: 4487 }], // 1987 Colnago Master Mountain Bike: RD-MT60, Deore
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano deore xt 2': [{ from: 1989, to: 1989, id: 4492 }], // RD-M732-SGS (matcher took the 1994 "Deore XT" row)
    'shimano deore 2': [{ from: 1989, to: 1989, id: 4482 }], // RD-MT62-SGS
    'shimano mountain lx': [{ from: 1989, to: 1989, id: 4524 }], // RD-M452
    'shimano exage country': [{ from: 1989, to: 1989, id: 7634 }], // RD-M250
    'shimano exage action': [{ from: 1989, to: 1989, id: 4514 }], // RD-A350
    'shimano sport lx': [{ from: 1989, to: 1989, id: 4536 }], // RD-A452
    'suntour edge': [{ from: 1989, to: 1989, id: 4744 }], // Accushift Edge (4050)
    'suntour gpx': [{ from: 1989, to: 1989, id: 4745 }], // RD-GP00-SSB
    'suntour xc 9010': [{ from: 1989, to: 1989, id: 4781 }], // RD-XC10-GXB (triple, long cage)
    'suntour xcd 6000': [{ from: 1989, to: 1989, id: 4790 }], // RD-XD00-GX (matcher took the "(1990)" row)
  },
  Hubs: {
    'sunshine alloy low flange with front & rear quick release': [{ bike: '710', from: 1980, to: 1980, id: 3602 }, { id: undefined }], // 1980 Miyata: provisional low-flange family.
    // c. 1984 De Rosa Professional: Campagnolo's 4000/F list specifies Record 1034 hubs.
    'campagnolo super record': [{ bike: 'Professional', from: 1984, to: 1984, id: 3259 }, { id: undefined }],
    'shimano stx se': [{ bike: 'Argento Vivo', from: 1994, to: 1994, id: 12312 }, { id: undefined }], // FH-MC30-CH is the group's rear freehub.
    'shimano alivio': [{ bike: 'Velociraptor', from: 1994, to: 1994, id: 12330 }, { id: undefined }], // FH-MC10 rear freehub.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'shimano 105 sc 32h': [{ bike: 'Alfana', from: 1991, to: 1991, id: 3527 }],
    'sansin ae 60 36h': [{ bike: 'Volpe', from: 1991, to: 1991, id: 9016 }],
    // Raleigh US 1985/86 original tables: explicit SR model codes only.
    // Source/identity ledger: known-catalogs/sakae-ringyo.md, Raleigh coded hubs.
    'sr crh 310 alloy (front); sr crh 310 alloy qr 36° (rear)': [{ bike: 'Supercourse', from: 1986, to: 1986, id: null }],
    'sr crh 310 small flange qr sealed alloy 36°': [
      { bike: 'Technium 480 USA', from: 1986, to: 1986, id: null },
      { bike: 'Technium 460 USA', from: 1986, to: 1986, id: null },
      { bike: 'Technium 440 USA', from: 1986, to: 1986, id: null },
    ],
    'sr crh 310 alloy sealed qr 36°': [{ bike: 'Olympian', from: 1986, to: 1986, id: null }],
    'sr crh 301 alloy': [{ bike: 'Grand Prix', from: 1986, to: 1986, id: null }],
    'sr mth 100 large flange alloy qr 36 hole front 40 hole rear precision sealed bearings': [{ bike: 'Portage', from: 1985, to: 1985, id: null }],
    'sr mth 100 precision sealed 36°': [{ bike: 'Crested Butte', from: 1986, to: 1986, id: null }],
    'sakae ringyo mth 100sd precision sealed bearing large flange alloy bolt on': [{ bike: 'Crested Butte', from: 1985, to: 1985, id: null }],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "shimano 1055 quick release": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: 3527 }],
    "shimano rx 100 quick release": [{ bike: "C227 Mirage", from: 1991, to: 1991, id: 3579 }],
    "campagnolo athena quick release": [{ bike: "C477 Super Record", from: 1991, to: 1991, id: null }], // Both standard and cassette hubs accept seven speeds.
    "campagnolo croce d'aune quick release": [{ bike: "C977 Record Max", from: 1991, to: 1991, id: 3251 }],
    'shimano new 105': [{ from: 1988, to: 1988, id: 3524 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. HB-1050 freewheel hubs (table lists a 6-speed freewheel).
    'aris new success': [{ from: 1988, to: 1988, id: 3509 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Sachs-Maillard New Success, as the 1987/1989 Peugeot Savoie.
    'sealed helico sport': [{ bike: 'JO392 Triathlon Olympique', from: 1986, to: 1987, id: null }], // MBK 1986/87 spread2: sealing alone does not establish 3387's QR/36-hole/5-6-speed version.
    'campagnolo triumph front and rear': [{ bike: 'C662E Super Record', from: 1986, to: 1986, id: 3277 }], // German 1986 pp.10-11: named Triomphe, pictured low flanges; not 921/000 high flange.
    "front atom; rear helicosport": [{"bike":"D21","from":1985,"to":1985,"id":3387},{"bike":"DM21","from":1985,"to":1985,"id":3387},{"bike":"CT2","from":1985,"to":1985,"id":3387},{"bike":"CTM2","from":1985,"to":1985,"id":3387}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "hélicosport": [{"bike":"C441","from":1985,"to":1985,"id":3387},{"bike":"C331","from":1985,"to":1985,"id":3387},{"bike":"C231","from":1985,"to":1985,"id":3387},{"bike":"C221","from":1985,"to":1985,"id":3387}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "campagnolo triomphe small flange alloy with quick release stainless steel spokes": [{"bike":"Grand Record","from":1985,"to":1985,"id":3277}], // 1985 Motobecane general catalogue p.6; brand notes.
    "maillard helicomatic cassette type with quick release front and rear": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":3387}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "ofmega cx with quick release front and rear": [{"bike":"Prolight","from":1983,"to":1983,"id":null},{"bike":"Prolight","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "maillard helico sport with quick release front and rear": [{"bike":"Grand Record","from":1983,"to":1983,"id":3387},{"bike":"Grand Record","from":1982,"to":1982,"id":3387}], // 1982 Motobecane US, pp.14-15; brand notes.
    "maillard 700 professional with quick release front and rear": [{"bike":"Team Champion","from":1983,"to":1983,"id":null},{"bike":"Team Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo record with quick release front and rear": [{"bike":"Le Champion","from":1983,"to":1983,"id":null},{"bike":"Le Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "adamas ax with quick release front and rear": [{"bike":"Profil","from":1982,"to":1982,"id":3541}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo record 1034 front and rear small flange quick release ss spokes": [{"bike":"Team Champion","from":1981,"to":1981,"id":3259}], // 1981 Motobecane US, pp.14-15; brand notes.
    "campagnolo grand sport 1251 front and rear small flange quick release": [{"bike":"Le Champion","from":1981,"to":1981,"id":3230}], // US catalogue p. 15 names the 1251 pair.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "campagnolo grand sport small flange front and rear": [{"bike":"Le Champion","from":1980,"to":1980,"id":9212}],
    "campagnolo record1034 small flange": [{"bike":"Team Champion","from":1980,"to":1980,"id":3259}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "front and rear campagnolo gran sport low flange with quick release": [{"bike":"Le Champion","from":1979,"to":1979,"id":9212}],
    "front and rear campagnolo 1034 record low flange": [{"bike":"Team Champion","from":1979,"to":1979,"id":3259}],
    // Bottecchia US III names the group; the February 1972 photo supports high flanges.
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 3260 }],
    // Nuovo Tipo wording leaves the flange cutouts unspecified (3232/3233).
    'campagnolo nuovo tipo large flange with quick release': [{ bike: "Giro d'Italia", from: 1972, to: 1972, id: 3233 }], // User selected the standard 1253 round-hole pair.
    'campagnolo nuovo tipo large flange quick release': [
      { bike: 'Gran Turismo', from: 1972, to: 1972, id: 3233 }, // User selected the standard 1253 round-hole pair.
      { bike: 'Special', from: 1972, to: 1972, id: 3233 },
      { bike: 'Lady Special', from: 1972, to: 1972, id: 3233 }, // Standard Nuovo Tipo 1253 round-hole pair.
    ],
    'q r l f campagnolo hubs': [
      { bike: 'Eddy Merckx Competition Model 100', from: 1973, to: 1973, id: 3260 },
      { bike: 'Eddy Merckx Super Competition Model 102', from: 1973, to: 1973, id: 3260 },
    ], // Falcon-Merckx brochure: explicit large-flange quick-release road hubs.
    'suntour xc pro': [
      { bike: 'Grizzly', from: 1991, to: 1991, id: null }, // Spec 19546: generic group name cannot identify rear threaded HB-XP00-R; Bianchi p.9 prints no hub code.
      { id: undefined }, // Preserve normal matching outside this reviewed bike/year.
    ],
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'maillard 700 low flange quick release': [{ from: 1978, to: 1978, id: 3394 }],
    'suntour xce 4050': [{ from: 1989, to: 1989, id: 11403 }], // 1989 Bianchi Volpe: HB-AT45, the XCE 4050 hubs on the Edition No. 89 ATB chart
    // Peugeot USA fitment; Mavic 1986-87 p.16 names the 506 RD rear.
    'mavic 506 rd': [
      { bike: 'PX', from: 1986, to: 1986, id: 12933 },
      { bike: 'PX 10', from: 1987, to: 1987, id: 12933 },
    ],
    'shimano new deore xt qr': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 3550 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sansin re 60 sealed qr': [{ bike: '615 GT', from: 1987, to: 1987, id: 9003 }, { bike: '215 ST', from: 1987, to: 1987, id: 9003 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sansin ce 60 sealed retention snap (f) qr (r) nut': [{ bike: 'Valley Runner', from: 1987, to: 1987, id: 9007 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sansin ce 60 qr retention snap': [{ bike: '100', from: 1987, to: 1987, id: 9007 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sansin ce 60 qr': [{ bike: '112', from: 1987, to: 1987, id: 9007 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sansin ce 60 sealed': [{ bike: '312', from: 1987, to: 1987, id: 9007 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 105 sealed': [{ bike: '712', from: 1987, to: 1987, id: 3524 }], // 1987 Miyata 712: HB-1050-R / HB-1050-F pair; the chart prints a threaded Z-012 freewheel.
    'shimano new 600ex': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: null }, { bike: 'Omnium', from: 1987, to: 1987, id: null }, { bike: '912', from: 1987, to: 1987, id: null }], // The 600EX cluster and hub entries do not identify the rear mount.
    'suntour superbe pro': [{ bike: 'Aero Miyata', from: 1987, to: 1987, id: 3617 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex': [{ bike: '912', from: 1983, to: 1983, id: null }], // Shimano offered both small- and large-flange 600 EX freehubs.
    'sunshine pro am': [{ bike: '1200', from: 1983, to: 1983, id: 8983 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour superbe': [{ bike: 'Pro Miyata', from: 1983, to: 1983, id: null }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dura ace ex freehub': [{ bike: 'Team Miyata', from: 1983, to: 1983, id: null }], // Both FH-7260 and Direction FH-7261 fit the printed specification.
    'dura ace ax freehub': [{ bike: 'Aero Miyata', from: 1983, to: 1983, id: 3567 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex sealed w qr': [{ bike: '912', from: 1985, to: 1985, id: 7551 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour new cyclone sealed w qr': [{ bike: 'Pro Miyata', from: 1985, to: 1985, id: 3606 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace w qr': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 3560 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour sprint': [{ bike: 'Pro Miyata', from: 1984, to: 1984, id: 7808 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex freehub': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 3569 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 small flange with quick release': [{ bike: '912', from: 1982, to: 1982, id: null }], // The catalogue omits the rear sprocket attachment.
    'sunshine pro am small flange with quick release': [{ bike: '1200', from: 1982, to: 1982, id: 8983 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour superbe small flange with quick release': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 8262 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax freehub': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 3567 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sunshine gyro master small flange alloy with quick release 36h (front) 40h (rear)': [{ bike: '1000', from: 1982, to: 1982, id: 8985 }, { bike: '1000', from: 1981, to: 1981, id: 8985 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex small flange with quick release': [{ bike: 'Pro Miyata', from: 1981, to: 1981, id: 3540 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex freehub small flange with quick release': [{ bike: '912', from: 1981, to: 1981, id: 3540 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600ex freehub low flange with front & rear quick release': [{ bike: '912', from: 1980, to: 1980, id: 3540 }, { bike: '912', from: 1979, to: 1979, id: 3540 }], // 1979 Miyata: printed component; see catalogue review notes.
    'shimano dura ace low flanged with front & rear quick release': [{ bike: '1200', from: 1979, to: 1979, id: 3556 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sunshine low flange alloy with front & rear quick release': [
      { bike: '800', from: 1979, to: 1979, id: 3602 },
      { bike: '710', from: 1979, to: 1979, id: 3602 },
      { id: undefined },
    ], // 1979 Miyata: provisional low-flange family.
    // 2026-11-06 hub pass: as the same model / wording in neighbouring years.
    'maillard normandy dural low flange simplex sx quick release': [{ from: 1980, to: 1980, id: 8137 }], // 1980 Peugeot (NL) PK 65 lady: Normandy small flange Q/R, as the PKN / PFN / PBN 10
    'maillard competition qr': [{ from: 1984, to: 1984, id: 8136 }], // 1984 Raleigh Classic 15 / Record Ace 12: Normandy small flange de-luxe competition, as the 1984 Competition 12
    'maillard competition ground axle cones': [{ from: 1983, to: 1983, id: 3389 }], // 1983 Peugeot (NL) PVN 10: Luxe Competition (red, low flange), as the 1980 / 1982 PVN 10
    'maillard competition': [
      // 1983 Dutch PSVN 10: the combined hub spec includes a Helicomatic rear.
      { from: 1983, to: 1983, bike: 'PSVN 10', id: null },
      { from: 1983, to: 1983, id: 3389 },
    ],
    'atom alloy small flange front and rear qr': [{ from: 1986, to: 1986, id: 3183 }], // 1986 Peugeot (US) Avoriaz / Iseran: Atom low flange, as the 1986 Falcons (3183 year_to 1983 -> 1987)
    'atom alloy': [{ from: 1986, to: 1986, id: 3183 }], // 1986 Peugeot (US) Corbier, as the 1987 Corbier "Atom alloy, small flange"
    'sansin gyro master sealed qr': [{ from: 1986, to: 1986, id: 3601 }], // 1986 Miyata 710: Sunshine Gyro-Master, as the 1985 Raleigh Prestige
    'sansin gyro master sealed qr 36x40': [{ from: 1986, to: 1986, id: 3601 }], // 1986 Miyata 610 / 1000
    'shimano deore xt sealed qr (f)': [{ from: 1986, to: 1986, id: 3548 }], // 1986 Miyata Ridge Runner (RD-M700): HB-MN72, Deore XT M700 front hub
    'shimano new deore xt q r front and rear': [{ from: 1987, to: 1987, id: 3550 }], // 1987 Peugeot (US) Cannon Ball Express (M730): HB-M730, as the 1989 Europe Express
    'shimano m450 452 q r': [{ from: 1989, to: 1989, id: 7629 }], // 1989 Raleigh Ozark (M452): FH-M452 / HB-M451-F Mountain LX, as the 1989 Bianchi Incline
    // 1989 Raleigh Exage Action / Trail bikes (6-speed cassettes): FH-RM50, the Aug 1988 Exage manual's freehub for Action, Motion, Trail and Country.
    'shimano alloy q r': null, // FH-RM50 was a group guess for a front hub (2026-11-30)
    'shimano alloy front q r': null,
    'shimano q r front': null,
    'campagnolo nuovo tipo quick release': [{ from: 1982, to: 1982, id: 3230 }], // 1982 Raleigh Gran Sport 12: 1251 Nuovo Tipo small flange, as the 1983 Gran Sport 12
    // Judgement calls (2026-11-06, user-approved).
    'normandy large flange qr': [{ from: 1978, to: 1978, id: 8138 }], // 1978 Raleigh Super Grand Prix: Normandy (large flange, Q/R) (8138 1979 -> 1978-1980)
    'normandy large flange qr front and rear': [{ from: 1978, to: 1978, id: 8138 }], // 1978 Raleigh Grand Prix
    'normandy large flange alloy qr': [{ from: 1979, to: 1979, id: 8138 }], // 1979 Raleigh Grand Prix / Super Grand Prix
    'normandy large flange alloy front hub qr': [{ from: 1979, to: 1979, id: 8138 }], // 1979 Raleigh Record Ace
    'normandy large flange alloy qr 36 hole': [{ from: 1980, to: 1980, id: 8138 }], // 1980 Raleigh Grand Prix / Super Grand Prix
    'normandy large flange q r alloy': [{ from: 1975, to: 1976, id: 3390 }], // 1975-76 Raleigh Gran Sport DL 160: Normandy Sport, as the 1974 Gran Sport "Normandy Sport Large Flange"
    'normandy wide flange': [{ from: 1970, to: 1972, id: 3390 }], // 1970-72 Raleigh Grand Prix DL 115: Normandy Sport, as the 1973 "Normandy Sport Q/R Wide Flange"
    'normandy with quick release': [{ from: 1970, to: 1972, id: 3390 }], // 1970-72 Raleigh Super Course DL 100: Normandy Sport, as the 1973 Super Course
    'gipiemme normal flange 32 holes': null, // several 1981 Gipiemme low-flange hubs fit (2026-11-30)
    'gipiemme bianchi special alloy normal flange 32 hole': [{ from: 1978, to: 1978, id: 3352 }], // 1978 Bianchi Rekord/748: Gipiemme Special 600160
    // Retain the early 126 mm specimen (3509); later 1996 front/rear hubs
    // 11426/11427 are separate configurations. See huret.md's hub review.
    'huret new success': [{ from: 1988, to: 1988, id: 3509 }], // 1988 Peugeot (FR, W edition) Savoie: Sachs-Maillard New Success
    'sachs huret "new success"': [{ from: 1989, to: 1989, id: 3509 }], // 1989 Peugeot (FR) Savoie
    'sanshin ax 20 sealed alloy small flange': [{ from: 1986, to: 1986, id: 9015 }], // 1986 Peugeot (US) Canyon Express: Sansin AX-20 Off-Roader nut type (9015 year_from 1987 -> 1986)
    'suntour ce 60': [{ from: 1989, to: 1989, id: 9007 }], // 1989 Bianchi Brava: Sansin CE-60 C Series, SunTour-sold (9007 year_to 1987 -> 1989)
    'suntour alpha 5000': [{ from: 1987, to: 1987, id: 9010 }], // 1987 Bianchi Sport SX (alpha-5000 road RD): Sansin RE-60a, alpha-5000 road
    'suntour xcd 6010': [{ from: 1989, to: 1989, id: 3630 }], // 1989 Bianchi Axis: XCD 6000 freehub (its cassette is 1224 CS-AP00-K7U, so not the 3631 HB-XD00 freewheel hub; corrected 2026-11-06)
    // 1991 / 1992 Bianchi (JP) catalogues
    'shimano 105sc (1055)': 3527, // FH-1055-HG / HB-1055-F
    'shimano deore dx': 3542, // FH-M650 / HB-M650-F
    'shimano deore lx': 3544, // FH-M550
    'shimano deore xt': [{ bike: 'MT50 Tracker Hi-Tech', from: 1988, to: 1988, id: null }, { from: 1994, to: 1994, id: 3552 }, { id: 3551 }], // FH-M732 / HB-M730-F
    // 1978 Falcon San Remo Equipe 76: "Campagnolo L/F Q.R. Hubs" = Record high flange 1035.
    'campagnolo large flange quick release': [{ from: 1960, to: 1988, id: 3260 }],
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace qr': [{ from: 1986, to: 1986, id: 3560 }], // HB-7400 freewheel hub (Team Miyata runs an MF-7400 freewheel)
    'shimano new 600 ex sealed qr': [{ bike: '912', from: 1986, to: 1986, id: null }, { from: 1986, to: 1986, id: 7551 }], // HB-6207F / R
    'suntour sprint sealed qr': [{ from: 1986, to: 1986, id: 7808 }], // BH-2000, Sprint road
    'suntour sprint track': [{ bike: 'Pista', from: 1985, to: 1985, id: 3612 }, { from: 1986, to: 1986, id: 3612 }], // RH-4400, Sprint track
    'sansin re 60 36x40 sealed qr': [{ from: 1986, to: 1986, id: 9003 }], // RE-60, Sportif small flange
    'shimano hb aq11 sealed qr': [{ from: 1986, to: 1986, id: 7137 }], // HC-210 / HB-AQ11
    // 1986 Bianchi (DE catalogue pages): Specialissima X4 (C Record) and Rekord 920 (Victory).
    'campagnolo victory': [{ from: 1984, to: 1987, id: 3281 }], // Rekord 920: Victory 422 (low flange), as 'campagnolo new victory'
    'maillard 600 sealed bearing 36h': [{ bike: 'Randonneur 18', from: 1987, to: 1987, id: 3392 }], // Raleigh pp. 13 and 15 identify the 36-hole 600 CX.
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano 105 q r': [{ from: 1989, to: 1989, id: 12950 }], // Quadra II / Royal: FH-1051-6/7 / HB-1050-F (cassette)
    'shimano 105 q r colour': [{ from: 1989, to: 1989, id: 12950 }], // Delta: as above
    'shimano ultegra q r': [{ from: 1988, to: 1991, id: 3534 }], // Road Ace Select: FH-6400 / HB-6400-F
    'shimano a450 alloy q r': 3573, // Elix (cassette): FH-A450
    'shimano deore xt ii q r': 3551, // Avanti: FH-M732 / HB-M730-F, Deore XT-II
    'shimano deore ii q r': 3543, // Appalachian: FH-MT62 / HB-MT62-F, Deore II
    'maillard 600cx sealed qr': 3392, // 1989 Randonneur: Maillard 600 CX (only row, dated 1980)
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano santé': [{ from: 1988, to: 1989, id: 3580 }], // Record Ace Moderne: FH-5000 / HB-5000
    'shimano ultegra quick release': [{ from: 1988, to: 1991, id: 3534 }], // Road Ace Select: FH-6400 / HB-6400-F
    'shimano 105 quick release': [{ from: 1987, to: 1989, id: 12949 }], // FH-1050 / HB-1050-F (every 1988 105 bike has a cassette; HB-1050 3524 is the screw-on pair)
    'exage a450 quick release': 3573, // Corsa (cassette): FH-A450, Exage Sport
    'maillard 600cx sealed bearing quick release': 3392, // Randonneur: Maillard 600 CX (only row, dated 1980)
    'shimano 6400 ultegra': [{ from: 1989, to: 1989, id: 3534 }], // 1989 Peugeot (FR) Galibier: FH-6400 / HB-6400-F
    'shimano sport lx a 450': [{ from: 1989, to: 1989, id: 3573 }], // 1989 Peugeot (FR) Aspin: FH-A450, Exage Sport / Sport LX
    'campagnolo athena rl': [{ from: 1989, to: 1989, id: 3236 }], // 1989 Peugeot (FR) Dolomites: D300, Athena
    'shimano exage sport': [{ from: 1988, to: 1989, id: 3573 }], // 1989 Peugeot (NL) Aspin / Chamonix: FH-A450-6/7, Exage Sport / Sport LX (seven sprockets; was 3575 HB-A450-R / F)
    'shimano deore xt quick release': [{ from: 1987, to: 1989, id: 3550 }], // 1989 Peugeot (NL) Europe Express: HB-M730, Deore XT M730
    'helicomatic quick release': [
      { bike: 'Anjou', from: 1989, to: 1989, id: null }, // Dutch p. 8 supports 36 rear spokes. Neither hub model is identified.
      { from: 1980, to: 1989, id: 3387 },
    ],
    'campagnolo': null,
    'shimano new 600': [{ from: 1987, to: 1987, id: null }], // 1988 Peugeot (FR) PX SIS: New 600EX; FH-6208 freehub versus threaded rear not stated (unlinked 2026-12-07)
    'atom alloy small flange': 3183, // 1986 Falcon: Atom (low flange aluminum), as the Raleigh Atom small-flange keys
    'atom alloy small flange quick release': [
      { bike: 'Challenger 12', from: 1986, to: 1986, id: 7243 },
      { bike: 'Strada 12', from: 1986, to: 1986, id: 7243 },
      { id: 3183 },
    ], // Maillard Atom Sport for the explicitly Q/R Falcon hubs.
    'atom alloy small flange qr': [
      { bike: 'Cotswold', from: 1986, to: 1986, id: 7243 },
      { id: 3183 },
    ],
    'maillard 600 alloy small flange quick release': [
      { bike: 'Triathlon Competitor 12', from: 1986, to: 1986, id: 3392 },
      { id: undefined },
    ], // Provisional 600 CX fitment.
    'th 300 sd small flange alloy cr mo sealed': [
      { bike: 'K2', from: 1986, to: 1986, id: null },
      { id: undefined },
    ], // Schwinn prints the full MTH-300SD code.
    'campagnolo triomphe small flange quick release': 3277, // 1986 Falcon Triomphe 12: 922/000, Triomphe (low flange; 921/000 is the high flange)
    'sun tour road vx large flange qr 36 hole': 8263, // 1980 Raleigh: SunTour RH-2500, VX (large flange) (SunTour linking pass 2026-10-30)
    'sun tour superbe small flange qr 36 hole': 8262, // 1980 Raleigh: SunTour RH-1000, Superbe (small flange)
    'shimano 6400': [{ from: 1988, to: 1991, id: 3534 }], // 1988 Peugeot (FR) Puymorens: FH-6400 / HB-6400-F, 600 Ultegra
    'shimano 5000': 3580, // 1988 Peugeot (FR) Santé: FH-5000 / HB-5000
    'shimano new 600 ex': [...mbk1988Links(mbkNew600ExBikes, null), { id: 7551 }], // MBK hub interface unresolved; 1986 Peugeot PG 10 SH retains HB-6207F/R
    'shimano new 600 ex; quick release': 7551, // 1986 Peugeot (FR) table PX 10 SH
    // 1982 Battaglin: Gipiemme Pista Special hub = Special Pista (1985 row; the 1982 sheet is earlier).
    'gipiemme pista special': [{ from: 1982, to: 1988, id: 3351 }],
    'gipiemme cronospecial': [{ bike: 'Arena', from: 1982, to: 1982, id: null }, { id: undefined }], // Arena shares the low-flange design of 600160 and 400BB; the catalogue does not identify the code.
    'luxe competition': 3389, // 1982 Peugeot PSV 10 S / PF 10 S: Maillard Normandy Luxe Competition (red label, low flange, 1970-80); flange and label not stated
    'dura ace ex': 3571, // 1981 Kalkhoff Professional 11 S: six-speed cassette confirmed, FH-7261 remains provisional.
    'sturmey archer 3 speed': null, // 1973 Falcon Super Tourist 82 / 83: brand + speed count; the hit is the bare 1950 Sturmey Archer row 3593
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    // "flange normali" is the low-flange 1034, not the high-flange bare 'campagnolo record' pick.
    'campagnolo record strada normal flange 32 hole': [{ from: 1960, to: 1988, id: 3259 }], // Super-Leggera
    'campagnolo record normal flange 32 hole': [{ from: 1960, to: 1988, id: 3259 }], // Barcellona
    // 1980 Peugeot (NL) PBN / PFN / PKN 10: flange not stated; the photos show small flange hubs on
    // the racing range, so the 1979 small flange Q/R row (a judgement)
    'maillard normandy dural simplex sx quick release': 8137,
    'maillard normandy competition dural ground cones simplex sx quick release': 3389, // PVN 10: Luxe Competition (red label), as 1974
    'large flange quick release': null, // 1974 Falcon: bare "Large flange quick release" substring-matched the SunShine Regular 73-5 row (8986), a different maker; the DB never had that link
    'maillard 700 special forged light alloy quick release': [{ from: 1970, to: 1980, id: 3393 }], // 1975 Peugeot P 10: Maillard 700 Professional, large flange
    'high flange maillard 700 dural quick release (simplex or maillard)': [{ from: 1970, to: 1980, id: 3393 }],
    'normal flange maillard 700 forged dural quick release (simplex or maillard)': [{ from: 1970, to: 1980, id: 3394 }], // 1977 Peugeot (DE): normal = low flange
    'high flange maillard normandy sport dural quick release (simplex or maillard)': [{ from: 1970, to: 1980, id: 3390 }], // 1977 Peugeot (DE): Normandy Sport (high flange)
    'normandy competition high flange simplex quick release': [{ from: 1970, to: 1980, id: 3384 }], // 1978 Peugeot (NL): Luxe Competition (red label, high flange); the row has no years
    // 1978 Peugeot (NL): Maillard 700 Professional (1970-80), flange wording as the catalogue.
    'maillard 700 dural high flange simplex quick release': [{ from: 1970, to: 1980, id: 3393 }], // PX 10 LE: large (high) flange
    'maillard 700 dural low flange simplex quick release': [{ from: 1970, to: 1980, id: 3394 }], // PY 10 EC / PY 10 CP: low flange
    // 1985-86 Raleigh (US) Sansin hubs, from the Sansin Catalog No. 11 (Dec 1987), rows 9000-9013.
    'sansin re 50 qr large flange sealed 36 hole front 40 hole rear': [{ from: 1985, to: 1985, id: 9002 }], // 1985 Kodiak: Sansin RE-50 (the catalogue lists 32 / 36h only; the 40h rear is Raleigh's)
    'sansin re 50 large flange alloy qr sealed 36 hole front 40 hole rear': [{ from: 1985, to: 1985, id: 9002 }], // 1985 Alyeska
    'sansin re 50 lf w qr 36° sealed rear: 40°': [{ from: 1986, to: 1986, id: 9002 }], // 1986 Kodiak
    'sansin "sportif" re 60 small flange alloy sealed qr 36 hole': [{ from: 1985, to: 1985, id: 9003 }], // 1985 Competition: Sansin RE-60 (RE-60S sealed-bearing option)
    'sansin "sportif" re 60 small flange alloy qr 36 hole sealed': [{ from: 1985, to: 1985, id: 9003 }], // 1985 Grand Prix
    'sansin ax 10a 36 hole sealed': [{ from: 1985, to: 1985, id: 9013 }], // 1985 Elkhorn: Sansin AX-10A (large flange, nut type, sealed system)
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano new 105 small flange light alloy qr': [{ from: 1987, to: 1987, id: 3524 }], // Competition: HB-1050 105
    'shimano new 105 qr': [{ from: 1987, to: 1987, id: 3524 }], // Triathlon: HB-1050 105
    // 1987 Peugeot (US) Galaxie / Triathlon: the cell swaps the codes; both bikes run an MF-Z012 screw-on freewheel, so
    // the rear is the threaded HB-1050-R, not the FH-1050 freehub.
    // 1987 Peugeot US Triathlon / Galaxie: the printed front "FH1050" is a misprint; the MF-Z012 threaded freewheel needs HB-1050-R, and HB-1050-F is the only 105 front. Verified in peugeot.md (2026-12-04).
    'shimano frt: fh1050 rer: hb1050': [{ from: 1987, to: 1987, id: 3524 }],
    'shimano 600ex small flange qr light alloy': [{ from: 1987, to: 1987, id: 3539 }], // Road Ace: FH-6208 / HB-6207-F 600EX SIS freehub (bike has the 600EX cassette)
    // 1986 Raleigh (US) Prestige: only the front hub is named; BH-1500 (1980-85), BH-1600 (1984-85) and the 1988+ HB-SB00 all fit, none dated 1986.
    'suntour superbe pro (front hub)': null,
    // Peugeot high-flange quick releases. 3391 has solid axles, and these
    // values lack the shell identification needed to choose a QR record.
    'normandy high flange simplex quick release': null,
    'normandy high flange quick release': null,
    'maillard normandy dural high flange simplex sx quick release': null,
    'maillard normandy dural high flange quick release': null,
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano dura ace 32h': [{ from: 1990, to: 1996, id: 3562 }], // FH-7403-HG / HB-7400-F
    'shimano ultegra 32h': [{ from: 1990, to: 1992, id: 7565 }], // FH-6401-HG (7sp HG cassette on the Virata)
    'shimano 105 32h': [{ from: 1990, to: 1993, id: 3527 }], // FH-1055-HG / HB-1055-F, 105SC
    'shimano deore xt 32h': [{ from: 1990, to: 1993, id: 3551 }], // FH-M732 / HB-M730-F
    'shimano deore dx 32h': [{ from: 1990, to: 1993, id: 3542 }], // FH-M650 / HB-M650-F
    'shimano deore lx 32h': [{ from: 1990, to: 1992, id: 3544 }], // FH-M550
    'shimano deore lx 36h': [{ from: 1990, to: 1992, id: 3544 }], // FH-M550
    'shimano freehub quick release 36h': [{ from: 1990, to: 1992, id: 3528 }], // FH-HG20, 200GS (Boardwalk)
    'shimano cs hg50 36h': [{ from: 1990, to: 1993, id: 3572 }], // FH-HG50, Exage (catalogue prints the cassette code)
    'shimano hyperglide 50 36h': [{ bike: 'Forza', from: 1991, to: 1991, id: 3572 }], // Exage FH-HG50 rear freehub.
    'suntour xc ltd 36h': [{ bike: 'Sika', from: 1991, to: 1991, id: 12274 }], // US cassette build: FH-XL00-7 rear freehub.
    'suntour xc ltd': [{ bike: 'Sika', from: 1991, to: 1991, id: 12273 }], // Japanese 13–28T build: inferred HB-XL00-R threaded rear hub.
    'suntour xc pro 36h grease guard': [{ from: 1990, to: 1990, id: 3628 }], // XC Pro rear freewheel hub (these bikes have freewheels)
    'suntour xc pro 32h grease guard': [{ from: 1990, to: 1990, id: 3628 }], // XC Pro rear freewheel hub
    'suntour xc comp 36h': [
      { bike: 'Axis', from: 1991, to: 1991, id: 12229 }, // FH-XC00-7, SunTour 1991 p. 9 and Bianchi US p. 14.
      { from: 1990, to: 1992, id: 7982 }, // FH-XC02-7 freehub (Tangent has a cassette; row dated 1992)
    ],
    'campagnolo chorus 36h': [{ from: 1987, to: 1991, id: 3249 }], // 722/101 Chorus freewheel hub (Regina freewheel)
    'campagnolo athena 36h': [{ from: 1988, to: 1991, id: 3236 }], // D300, Athena
    'ofmega super corsa 36 holes': [{ from: 1981, to: 1985, id: 11003 }], // 1981 Bianchi Sprint/81: Ofmega Super Corsa hubs (Guida '85/86; row dated 1981 from this spec)
    // 1982 Bianchi US racing brochure (saarf.london).
    'campagnolo record pista': 3270, // Campagnolo 1036, Record Pista (high flange), as the 1983 Super Pista
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'campagnolo record strada 32 holes': 3259, // Campagnolo 1034, Record (Low Flange), as the 1983 Bianchi Nuovo Record hubs
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'shimano 600 ax small flange qr': 3532, // Road Ace: Shimano FH-6361, 600 AX
    'shimano 105 small flange alloy qr': 3526, // Corsa: Shimano HB-F105 / HB-R105, 105 Golden Arrow (small flange)
    'maillard competition small flange alloy qr': 8136, // Competition: Maillard Normandy (small flange, de-luxe competition, Q/R), Maillard 1979 catalogue row
    'maillard atom helicomatic qr black': 3387, // Quasar: Maillard Helicomatic (the matcher hit the plain Atom)
    'maillard alloy': null, // Pulsar: generic; the matcher hit a Roval by Maillard rear hub
    // 1978 Raleigh (US, ebykr scan).
    'campagnolo nuovo record small flange qr': 3259, // Professional Mk V: 1034 Record (Low Flange)
    'campagnolo nuovo record small flange qr 36 hole': 3259, // 1980 Professional Mk V, as 1979
    // Gran Sport hubs from the 1970s-80s group: 9212 Gran Sport (1980s), added with La Bicicletta Guida '85/86;
    // until then these used 3256, the 1950-55 1006 row (2026-10-24).
    'campagnolo gran sport small flange qr': 9212, // Competition GS
    'campagnolo gran sport small flange qr 36 hole': 9212, // 1980 Competition GS, as 1979
    'campagnolo gran sport small flange quick release': 9212, // 1981 Raleigh Canada Competition GS
    'atom small flange qr': 3183, // Super Course: Atom (low flange aluminum), as 1977
    'atom small flange light alloy qr 36 hole': 3183, // 1980 Super Course, as 1979
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'campagnolo nuovo record 36h': 3259, // Centenario: 1034 Record (Low Flange), as the bare Nuovo Record entry
    'campagnolo record 32h': 3260, // Super Leggera: 1035 Record (high flange), as the bare 'campagnolo record' range
    'campagnolo record 36h': 3260, // Campionissimo
    'campagnolo gran sport 36h': 9212, // 1985 Bianchi Squadra: Gran Sport (1980s)
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'shimano 600 ax small flange quick release': 3532, // Road Ace: Shimano FH-6361, 600 AX
    'campagnolo nuovo tipo small flange qr': 3230, // Gran Sport: Campagnolo 1251, Nuovo Tipo (small flange)
    'atom small flange alloy quick release': 3183, // Royale / Royal: Atom (low flange aluminum), as 1977 Super Course
    'atom small flange quick release': 3183, // Clubman / Rapide
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'campagnolo nuovo record small flange quick release': 3259, // Team Replica: Campagnolo 1034, Record (Low Flange)
    // 1983 Bianchi. 1251 small flange is the only Nuovo Tipo row in range for 1983.
    'campagnolo tipo': 3230, // Campagnolo 1251, Nuovo Tipo (small flange)
    'shimano 600': [{ bike: 'Limited', from: 1987, to: 1987, id: null }, { from: 1984, to: 1987, id: 7551 }], // 1987 Bianchi Limited: N600 does not distinguish threaded hubs from a freehub.
    // Ambiguous between "Zeus Gigante road" and "Zeus Gigante Pista"; the
    // 1973 Zeus catalog lists bare "Zeus Gigante" only on road models.
    'zeus gigante': 3651, // Zeus Gigante road
    // The catalog's track hub; the only Zeus pista hub in the DB is the
    // Gigante Pista.
    'zeus pista': 3652, // Zeus Gigante Pista
    // 1973 Raleigh ("wide flange" = high flange).
    'campagnolo record wide flange q r': 3260, // Campagnolo 1035, Record (high flange)
    'campagnolo record wide flange': 3270, // Campagnolo 1036, Record Pista (high flange) — track model
    // 1974 Raleigh says "Large Flange" where 1973 said "Wide Flange".
    'campagnolo record large flange q r': 3260, // Campagnolo 1035, Record (high flange)
    // Red label, high flange: the gold-label row ends 1970 and 3389 is the low-flange red label (version-range check 2026-10-26).
    'normandy competition large flange q r alloy': 3384, // Maillard Normandy Luxe Competition (red label, high flange)
    'normandy sport large flange q r alloy': 3390, // Normandy Sport (high flange, oblong holes)
    'normandy luxe q r competition wide flange': 3384, // Maillard Normandy Luxe Competition (red label, high flange)
    'normandy sport q r wide flange alloy': 3390, // Normandy Sport (high flange, oblong holes)
    'normandy sport alloy wide flange q r': 3390,
    // 1975 Raleigh. Gran Sport's bare "Normandy Large Flange Q/R Alloy" left
    // unlinked (Sport vs Luxe Competition; 1974 Gran Sport had Competition).
    'campagnolo record pista large flange': 3270, // Campagnolo 1036, Record Pista (high flange) — Professional Track
    'campagnolo record strada large flange q r': 3260, // Campagnolo 1035, Record (high flange)
    'normandy competition large flange alloy q r': 3384, // Maillard Normandy Luxe Competition (red label, high flange), as 1974
    // 1977 Raleigh (US). Professional Mk V's bare "Campagnolo Record quick
    // release" left unlinked (high vs low flange not stated).
    'campagnolo nuovo tipo small flange quick release': 3230, // Competition GS: Campagnolo 1251, Nuovo Tipo (small flange)
    'atom small flanged forged light alloy quick release': 3183, // Super Course: Atom (low flange aluminum)
    'normandy sport forged large flange light alloy quick release': 3390, // Grand Prix: Normandy Sport (high flange)
    'normandy sport forged large flange light alloy': 3390, // Record Limited
    // 1974 Motobecane. Bare "Normandy Luxe Competition" is ambiguous between
    // the gold- and red-label rows; the road bikes took the high-flange gold.
    // 1982 Peugeot PFN 10 S: the red label (3389, 1970-80) is the later hub.
    // c.1976 Motobecane names the family without identifying the gold/red-label variant.
    // 1974-76 Motobecane Grand Record: the bare name does not identify gold vs red label (user's call 2026-11-30).
    'normandy luxe competition': [{ bike: 'Grand Record', from: 1974, to: 1976, id: null }, { to: 1979, id: 3388 }, { from: 1980, id: 3389 }],
    'normandy sport with quick release': 3390,
    'campagnolo record': [
      { bike: 'Professional 13 S', from: 1981, to: 1981, id: 3259 }, // Low-flange front pictured. The rear is inferred.
      { bike: 'Team Miyata-SL', from: 1984, to: 1984, id: null },
      { bike: 'Genius Strada', from: 1994, to: 1994, id: null }, // Shamal wheelset includes its own 16-spoke hubs.
      { to: 1987, id: 3260 }, // 1035 high flange, including 1986 Cinelli.
      { from: 1990, id: 3265 }, // Record 8sp hubset.
    ],
    // Same text on a track bike (1974 Raleigh Professional Track, no Q/R ->
    // 1036 Record Pista) and a road bike (1975 Motobecane -> 1035). The only two
    // catalogs using it, so the year split is exact.
    'campagnolo record large flange': [{ to: 1974, id: 3270 }, { from: 1975, id: 3260 }],
    'campagnolo record low flange': 3259, // Campagnolo 1034, Record (Low Flange)
    // 1981 Kalkhoff.
    'shimano 600 ax': 3532, // Shimano FH-6361, 600 AX
    // 1983 Bianchi. Bare "Nuovo Record" substring-hits an oddly titled
    // "(low flange, non-drilled, disk?)" row; the NR hubs are the 1034/1035.
    'campagnolo nuovo record': 3259, // Campagnolo 1034, Record (Low Flange)
    'campagnolo gran sport': [{ to: 1960, id: 3256 }, { from: 1970, id: 9212 }], // 1006 Gran Sport (1950-55) / Gran Sport (1980s)
    'campagnolo record pista (32 spoke tied soldered)': 3270, // Campagnolo 1036, Record Pista (high flange)
    'gipiemme pista': 3351, // Gipiemme Special Pista
    // 1987 Bianchi. "Shimano 105" otherwise hits the 1985-86 Golden Arrow;
    // N105 is the 1050 series.
    'campagnolo c record': 3241, // Campagnolo 322/101, C-Record
    'campagnolo new victory': 3281, // Campagnolo Victory 422 (low flange)
    'shimano dura ace': [{ bike: 'Team Pista', from: 1985, to: 1985, id: null }, { from: 1984, to: 1989, id: 3560 }, { from: 1990, id: 3562 }], // HB-7400-R/F freewheel hub / FH-7403-HG Hyperglide
    'shimano 105': [{ to: 1989, id: 3524 }, { from: 1990, to: 1992, id: 3527 }, { from: 1993, id: 7761 }], // HB-1050 / FH-1055-HG 105SC / FH-1056-HG 8-speed (1993 Bianchi Virata)
    // 1993 Bianchi (spoke counts stripped from the CSV).
    'campagnolo chorus': [{ bike: 'C910 Kevlight', from: 1988, to: 1988, id: 3249 }, { bike: "PY CA W 'Chorus'", from: 1988, to: 1988, id: 3249 }, { id: 3250 }], // Campagnolo FH-00CH / HB-00CH, Chorus; 1988 Peugeot W-edition Chorus: 722/101
    'campagnolo veloce': 3279, // Campagnolo HB-00VL / HF-00VL, Veloce
    'shimano ultegra': [{ to: 1991, id: 3534 }, { from: 1992, id: 3535 }], // FH-6400-6/7 / FH-6402-HG 8-speed, 600 Ultegra
    'shimano rx100': 3579, // Shimano FH-A550 / HB-A550-F, RX100
    'shimano rx100 32h': [{ bike: 'Eros', from: 1991, to: 1991, id: 3579 }], // RX100 hubset for the seven-speed Hyperglide build.
    'shimano xtr': 3581, // Shimano FH-M900, XTR M900
    'shimano dx': 3542, // Shimano FH-M650 / HB-M650-F, Deore DX
    'shimano xt': [{ to: 1992, id: 3552 }, { from: 1993, id: 3551 }], // 1993 Bianchi era fix: FH-M732 / HB-M730; M737 hubs start 1994 (was 3552 for every year)
    'shimano lx': [{ to: 1992, id: 3544 }, { from: 1993, id: 3546 }], // 1993 Bianchi era fix: FH-M560 (was 3544 for every year)
    alloy: null, // generic word; substring-hits "Roval by Maillard alloy rear hub"
    // 1985 Raleigh (Sheldon Brown scan).
    'sansin "gyro" precision sealed bearing alloy small flange qr': 3601, // Sunshine Gyro-Master
    'shimano 105 small flange alloy qr 36 hole sealed': 3526, // Shimano HB-F105 / HB-R105, 105 Golden Arrow (small flange)
    // 1986 Cinelli (Ten Speed Drive Imports).
    'campagnolo record sf': 3241, // 322/101 C-Record small flange, fitted with the 1986 Record Corsa group
    'campagnolo victory sf': 3281, // Victory 422 (low flange)
    // 1974 Falcon (loaded as 1975 until 2026-10-08).
    'campagnolo quick release': [{ to: 1985, id: 3260 }], // 1035 Record high flange, matches the Hubs "campagnolo record" range
    'campagnolo single sided track': 3270, // 1036 Record Pista (high flange)
    // 1974 Peugeot (Dutch catalogue): PA 60 / PX 60 "Normandy Luxe Competition met uitvalassen".
    'normandy luxe competition quick release': 3389, // Normandy Luxe Competition (red label, low flange) 1970-80; the gold-label row ends 1970
    // 1979 Peugeot (French catalogue).
    'spidel 700 small flange quick release': 3591, // Spidel/Maillard 700
    'normandy quick release': 3389, // Normandy Luxe Competition (red label, low flange) 1970-80
    'normandy dural small flange quick release': [
      ...['PK 10 Competition', 'PKN 10', 'PKN 13'].map(bike => ({ bike, from: 1979, to: 1979, id: null })),
      { id: 3389 },
    ], // 1979 Peugeot, p. 6: small-flange Q/R covers standard and De-Luxe hubs.
    'normandy dural quick release': 3389, // Normandy Luxe Competition low flange
    'maillard dural large flange quick release': null, // 3391 / 8138 / 3393 all fit (2026-11-30)
    'maillard large flange quick release': null,
    'maillard large flange': null, // 3391 / 8138 / 3393 all fit (2026-11-30)
    // 1989 Bianchi US catalogue (gringineer scans).
    'campagnolo athena': [{ from: 1989, to: 1989, id: 3236 }, { from: 1991, to: 1992, id: 3237 }], // D300, Athena; 1991-92 Bianchi JP: FH-00AT 8 speed (1990-96)
    'shimano deore xt 2': [{ from: 1989, to: 1989, id: 3551 }], // FH-M732 / HB-M730-F
    'shimano deore 2': [{ from: 1989, to: 1989, id: 3543 }], // FH-MT62 / HB-MT62-F
    'shimano mountain lx': [{ from: 1989, to: 1989, id: 7629 }], // FH-M452 / HB-M451-F
    'shimano rm 50': [{ from: 1989, to: 1989, id: 7624 }], // FH-RM50
    'suntour xc 9010': [{ from: 1989, to: 1989, id: 3626 }], // HB-XC10
  },
  'Geared Hubs': {
    // 1971 Peugeot (Dutch-market catalogue).
    'fichtel & sachs 3 speed': [{ from: 1962, to: 1984, id: 2694 }], // F&S 415 (PE 40 / PE 45; caliper-braked, so not the 515 coaster)
    'fichtel & sachs torpedo duomatic': [{ from: 1964, to: 1973, id: 2700 }], // Torpedo Duomatic Model 102 & 101 (DA / RA 40 E)
  },
  Brakes: {
    'shimano new 600 ex': [
      { bike: '912', from: 1984, to: 1985, id: 970 }, // BR-6207, provisional for 1985.
      { bike: '912', from: 1986, to: 1986, id: null }, // The catalogue leaves BR-6207 and BR-6208 possible.
      { id: undefined },
    ],
    'dia compe #610 center pull': [
      { bike: '610', from: 1980, to: 1980, id: 656 },
      { bike: '210', from: 1980, to: 1980, id: 656 },
      { id: undefined },
    ], // 1980 Miyata specifies the standard 610.
    'shimano new 105': [...mbk1988Links(['C455 Le Champion', 'C355T Triathlon'], 953), { id: undefined }], // BR-1050 family covers both reaches
    'weinmann 570 prestige': [...mbk1988Links(['C757 Prolight', 'C658 Pro Racer', 'C659 Super Record'], 1101), { id: undefined }],
    // 1978 Falcon: Black Diamond fitment is corroborated by dated calipers.
    // The Olympic shares the hooded quick-release description and is provisional.
    'alloy centre pull with dual safety levers': [
      { bike: 'Black Diamond Model 70', from: 1978, to: 1978, id: 7929 },
      { bike: 'Black Diamond Model 71', from: 1978, to: 1978, id: 7929 },
      { id: undefined },
    ],
    'centre pull with q r lever and rubber hoods': [
      { bike: 'Olympic Model 78', from: 1978, to: 1978, id: 7929 },
      { bike: 'Olympic Model 79', from: 1978, to: 1978, id: 7929 },
      { id: undefined },
    ],
    // 1970 Falcon Model 76 photo and period 999 quick-release listing identify the brake family.
    'weinmann q r': [{ bike: 'San Remo Model 76', from: 1970, to: 1970, id: 7929 }, { id: undefined }],
    'shimano stx se': [{ bike: 'Argento Vivo', from: 1994, to: 1994, id: 12310 }, { id: undefined }], // Shimano's 1994 Special Edition Chromica cantilevers.
    'shimano alivio': [{ bike: 'Velociraptor', from: 1994, to: 1994, id: 12327 }, { id: undefined }], // 1994 Alivio cantilever family.
    'suntour xce balance response system': [{ bike: 'Ibex', from: 1991, to: 1991, id: 8035 }],
    'suntour xc ltd': [{ bike: 'Sika', from: 1991, to: 1991, id: 8031 }], // Japanese Sika: CT-XL00.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'campagnolo delta record century finish': [{ bike: 'Proto', from: 1991, to: 1991, id: 11813 }],
    'dia compe 986 titanium finish balance response system': [{ bike: 'Equinox', from: 1991, to: 1991, id: 663 }, { bike: 'Grizzly', from: 1991, to: 1991, id: 663 }],
    'suntour x 1 balance response system': [{ bike: 'Volpe', from: 1991, to: 1991, id: 8032 }],
    'suntour xc ltd balance response system': [{ bike: 'Sika', from: 1991, to: 1991, id: 8031 }], // CT-XL00.
    'shimano ultegra super shimano linear response': [{ bike: 'Virata', from: 1991, to: 1991, id: 966 }],
    'shimano rx100 super shimano linear response': [{ bike: 'Eros', from: 1991, to: 1991, id: 1007 }],
    'shimano exage 400ex shimano linear response': [{ bike: 'Forza', from: 1991, to: 1991, id: 1000 }],
    'shimano exage 300ex shimano linear response': [{ bike: 'Premio', from: 1991, to: 1991, id: 1001 }],
    'shimano deore dx low profile shimano linear response': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 7660 }],
    'shimano deore lx low profile': [{ bike: 'Osprey', from: 1991, to: 1991, id: 7582 }],
    'shimano ex300 aero levers': [{ bike: 'Europa', from: 1993, to: 1993, id: 1001 }], // Exage 300EX BR-A250 caliper family.
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "300 ex alloy side pull": [{ bike: "C207 Trainer", from: 1991, to: 1991, id: 1001 }, { bike: "C207D Trainer", from: 1991, to: 1991, id: 1001 }],
    "rx 100 alloy side pull": [{ bike: "C227 Mirage", from: 1991, to: 1991, id: 1007 }],
    'shimano ultegra 7v': [{ bike: 'Asolo Ultegra', from: 1990, to: 1990, id: 966 }], // c.1990 Pinarello: 6400-series 7-speed; other group variants stay unresolved.
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 583 }], // Super Record brake family; group wording does not establish caliper decoration.
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: 582 }], // Group identification; circa-1982 generation is provisional.
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: 582 }], // Group identification; x3 describes the drivetrain.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "campagnolo triumph": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":585}],
    "weinmann super carrera 400": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":1168}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "campagnolo triomphe alloy side pull with quick release tire guides recessed allen bolts": [{"bike":"Grand Record","from":1985,"to":1985,"id":585}], // 1985 Motobecane general catalogue p.6; brand notes.
    "adamas ax aerodynamic powerful brakes": [{"bike":"Profil","from":1982,"to":1982,"id":974}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann super carrera 400 side pull recessed nut front and rear": [{"bike":"Team Champion","from":1983,"to":1983,"id":1168},{"bike":"Team Champion","from":1982,"to":1982,"id":1168}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann 506 side pull recessed front nut": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":7764},{"bike":"Jubilee Sport","from":1982,"to":1982,"id":7764}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann 405 side pull recessed nut front and rear": [{"bike":"Prolight","from":1983,"to":1983,"id":1117},{"bike":"Prolight","from":1982,"to":1982,"id":1117}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann 405 side pull with wheel guide recessed nut front and rear": [{"bike":"Grand Record","from":1983,"to":1983,"id":1117},{"bike":"Grand Record","from":1982,"to":1982,"id":1117}], // 1982 Motobecane US, pp.14-15; brand notes.
    "mafac competition center pull with wheel guide recessed front nut": [{"bike":"Grand Jubilee","from":1983,"to":1983,"id":825},{"bike":"Grand Jubilee","from":1982,"to":1982,"id":825}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann 610 and atom drum": [{"bike":"Interclub","from":1983,"to":1983,"id":null},{"bike":"Interclub","from":1982,"to":1982,"id":null},{"bike":"Interclub","from":1981,"to":1981,"id":null}], // Compound rear brakes; no single identity.


    "shimano 600ex front recessed nut": [{"bike":"Grand Record","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    "campagnolo super record 4061 recessed nuts front and rear": [{"bike":"Team Champion","from":1981,"to":1981,"id":582}], // 1981 Motobecane US, pp.14-15; brand notes.
    "weinmann 405 recessed nuts front and rear": [{"bike":"Prolight","from":1981,"to":1981,"id":1117}], // 1981 Motobecane US, pp.14-15; brand notes.
    "weinmann 506 with recessed front nut": [{"bike":"Jubile Sport","from":1981,"to":1981,"id":7764}], // 1981 Motobecane US, pp.14-15; brand notes.
    "mafac competition with front recessed nut and self adjusting cable stop": [{"bike":"Grand Jubile","from":1981,"to":1981,"id":825}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "weinmann501 side pull with quick release": [
      { bike: "Mirage", from: 1980, to: 1980, id: 12977 },
      { bike: "Grand Sprint", from: 1980, to: 1980, id: 12977 },
    ], // The 1980 US tables name the 501 on both bikes.
    "weinmann vainqueur with quick release": [{"bike":"Super Mirage","from":1980,"to":1980,"id":null},{"bike":"Grand Touring","from":1980,"to":1980,"id":null},{"bike":"Super Touring","from":1980,"to":1980,"id":null},{"bike":"Grand Jubile","from":1980,"to":1980,"id":null}],
    "shimano600ex": [{"bike":"Grand Record","from":1980,"to":1980,"id":null}],
    "campagnolo grand sport": [{"bike":"Le Champion","from":1980,"to":1980,"id":null}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "weinmann 730 side pull": [{"bike":"Nomade Sprint","from":1979,"to":1979,"id":8637}],
    "weinmann vainqueur 999 center pull with quick release": [{"bike":"Grand Touring","from":1979,"to":1979,"id":7929},{"bike":"Grand Jubile","from":1979,"to":1979,"id":7929}],
    "weinmann 506 side pull with quick release": [{"bike":"Grand Sprint","from":1979,"to":1979,"id":7764}],
    "shimano 600 x side pull with quick release": [{"bike":"Grand Record","from":1979,"to":1979,"id":null}],
    "campagnolo gran sport with quick release": [{"bike":"Le Champion","from":1979,"to":1979,"id":null}],
    "campagnolo 4051 super record with quick release": [{"bike":"Team Champion","from":1979,"to":1979,"id":null}],
    "motobecane center pull": [{"bike":"Nomade","from":1979,"to":1979,"id":null}],
    "weinmann vainqueur 993 center pull with quick release": [{"bike":"Mirage","from":1979,"to":1979,"id":null}],
    "weinmann vainqueur 925 center pull with quick release": [{"bike":"Super Mirage","from":1979,"to":1979,"id":null}],
    "center pull": [{"bike":"Inter Club","from":1979,"to":1979,"id":null}],
    "center pull with maillard drum brake": [{"bike":"Inter Club","from":1979,"to":1979,"id":null}],
    "campagnolo record side pull racing": [{"bike":"Le Champion","from":1977,"to":1977,"id":null}], // Reach / CPSC version not established by c.1977 Motobecane text.
    "weinmann 999 center pull de luxe quick release fittings": [{"bike":"Grand Record","from":1977,"to":1977,"id":7929}], // c.1977 Motobecane US, specifications pp.10-11.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'weinmann vainqueur 999 center pull quick release': [{ from: 1978, to: 1978, id: 7929 }],
    'weinmann carrera side pull': [{ from: 1978, to: 1978, id: 1167 }],
    'campagnolo 4061 super record with gum hood': [{ from: 1978, to: 1978, id: 582 }],
    // c.1976 Motobecane Grand Record, specification p.15: explicitly Model 999.
    'weinmann 999 center pull quick release de luxe fitting': [{ bike: 'Grand Record', from: 1976, to: 1976, id: 7929 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    // Interclub p.8: "Front brake is a CLB Cantilever"; inset 4 shows the trunnion arm on a brazed fork boss.
    // 603 is the attributed-1984 CLB catalogue cantilever (pp. 14-15), not the 1951 Cyclotouriste 604.
    'clb cantilever': [{ bike: 'Interclub', from: 1984, to: 1984, id: 603 }],
    // 1984 Peugeot (FR) p.10: "Freins CLB Cantilever sur tasseaux brasés" on PCA 10 / PCA 15 -> 603 (clb.md).
    'clb cantilever on brazed bosses': [{ bike: 'PCA 10', from: 1984, to: 1984, id: 603 }, { bike: 'PCA 15', from: 1984, to: 1984, id: 603 }],
    "weinmann super carrera 400 recessed nuts front and rear": [{ bike: "Team Champion", from: 1984, to: 1984, id: 1168 }],
    "weinmann 506 w wheel guides and quick release": [{ bike: "Grand Jubilee", from: 1984, to: 1984, id: 7764 }],
    "weinmann 506 quick release front and rear recessed front nut": [{ bike: "Jubilee Sport", from: 1984, to: 1984, id: 7764 }],
    "weinmann vainqueur 999 centerpull w quick release recessed front nut": [{ bike: "Grand Touring", from: 1984, to: 1984, id: 7929 }],
    // 1984-85 Miyata "DC-" spellings (2026-11-16): 980 = 660 (plain 980 cantilever, as the 1983 / 1986-87 links; 691 is the buffed GC980), 981 = 661.
    'dia compe dc 980': [{ from: 1984, to: 1984, id: 660 }],
    'dia compe dc 981': [{ from: 1984, to: 1985, id: 661 }],
    'dia compe dc 981 cantilever': [{ from: 1984, to: 1985, id: 661 }],
    'suntour xc cunningham front and rear rear is a chainstay mount and xc power mtn levers': [{ bike: 'Canyon Express', from: 1986, to: 1986, id: 1052 }], // Peugeot US pp. 9, 17: three holes between roller and pivot, SunTour No. 63 p. 9.
    // Selective front/rear CSV columns, 2026-11-15. Keep printed codes and
    // wording; explicit NULLs preserve unresolved identities after the split.
    'shimano at 50 front with at 50 levers': [{ bike: 'Orient Express', from: 1986, to: 1986, id: 1003 }],
    'suntour xc sport chainstay mount rear': [{ bike: 'Orient Express', from: 1986, to: 1986, id: 1058 }], // XC Sport CB-6600: SunTour Inside Line, Fall 1985 p.3; Peugeot US 1986 fitment.
    'shimano "new" deore xt frt: br m730 cantilevers': [{ bike: 'Cannon Ball Express', from: 1987, to: 1987, id: 981 }],
    'shimano "new" deore xt rer: br m731 u brake': [{ bike: 'Cannon Ball Express', from: 1987, to: 1987, id: 982 }],
    'shimano deore frt: br m60 cantilevers': [{ bike: 'Alpine Express', from: 1987, to: 1987, id: 978 }], // Printed M60 / M61; Deore models BR-MT60 / MT61.
    'shimano deore rer: br m61 u brake': [{ bike: 'Alpine Express', from: 1987, to: 1987, id: 979 }],
    'shimano exage mountain': [{ bike: 'Alpine Express', from: 1989, to: 1989, id: 7212 }], // BR-M450 cantilever; Aug 1988 Exage manual pp.11-12.
    'shimano exage mountain; rear u brake': [{ bike: 'Alpine Express', from: 1989, to: 1989, id: null }], // 1989 chart offers BR-M452 / M453; no model in bike text.
    'shimano deore xt; rear deore xt u brake': [{ bike: 'Europe Express', from: 1989, to: 1989, id: null }], // BR-M731 / M733 generation not identified.
    'shimano m454 cantilever front': [{ bike: 'Ozark', from: 1989, to: 1989, id: 999 }],
    "shimano m451 'u' brake rear": [{ bike: 'Ozark', from: 1989, to: 1989, id: 7213 }], // Exact Raleigh code attests BR-M451 through 1989.
    'shimano m350 cantilever front': [{ bike: 'Chinook', from: 1989, to: 1989, id: 7214 }],
    "shimano m450 'u' brake rear": [{ bike: 'Chinook', from: 1989, to: 1989, id: 7213 }], // Raleigh p. 8 groups the Chinook and Ozark rear brake; p. 14 names the Ozark's M451.
    'dia compe ngc 982 front': [{ bike: 'Ridge Runner', from: 1986, to: 1986, id: 697 }],
    'suntour xc rear': [{ bike: 'Ridge Runner', from: 1986, to: 1986, id: null }],
    'shimano at 50': [{ bike: '615 GT', from: 1987, to: 1987, id: 1003 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano at 50 alloy cantilever brakes': [{ bike: 'Path Winder', from: 1987, to: 1987, id: 1003 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe dc 983d': [{ bike: 'Valley Runner', from: 1987, to: 1987, id: null }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano br z570': [{ bike: '100', from: 1987, to: 1987, id: 959 }, { bike: '312', from: 1987, to: 1987, id: 959 }, { bike: '112', from: 1987, to: 1987, id: 959 }], // 1987 Miyata: BR-Z570 Z-Series row, still in the Aug 1986 (1987 model year) Complete Line.
    'shimano l490': [{ bike: '512', from: 1987, to: 1987, id: 1004 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex gmg': [{ bike: 'Omnium', from: 1987, to: 1987, id: 972 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 972 }, { bike: '912', from: 1987, to: 1987, id: 972 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 980 canti lever': [{ bike: 'Ridge Runner', from: 1983, to: 1983, id: 660 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 610': [{ bike: '210', from: 1983, to: 1983, id: null }, { bike: '100', from: 1983, to: 1983, id: null }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 960 canti lever': [{ bike: '610', from: 1983, to: 1983, id: 8096 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe ngc 960': [{ bike: '1000', from: 1983, to: 1983, id: 8096 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe ac 500': [{ bike: '310', from: 1983, to: 1983, id: 8087 }, { bike: '110', from: 1983, to: 1983, id: 8087 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 500g': [{ bike: '710', from: 1983, to: 1983, id: 9106 }, { id: 9106 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe agc 300': [{ bike: 'Pro Miyata', from: 1983, to: 1983, id: 686 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe ngc 982 mountain cantilever': [{ bike: 'Ridge Runner', from: 1985, to: 1985, id: 697 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe cantilever': [{ bike: '210', from: 1985, to: 1985, id: null }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano br z 570': [{ bike: '110', from: 1985, to: 1985, id: 959 }, { bike: '90', from: 1985, to: 1985, id: 959 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano br z 570 qr tire guides': [{ bike: '310', from: 1985, to: 1985, id: 959 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano brz 570': [{ bike: '110', from: 1984, to: 1984, id: 959 }, { bike: '90', from: 1984, to: 1984, id: 959 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe dc 500n': [{ bike: 'Triton', from: 1987, to: 1987, id: 681 }, { bike: '210', from: 1984, to: 1984, id: 681 }, { bike: '100', from: 1984, to: 1984, id: 681 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 997 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe ngc 960 center pull cantilever type': [{ bike: '1000', from: 1982, to: 1982, id: 8096 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe ngc 400 side pull': [{ bike: '912', from: 1982, to: 1982, id: 694 }, { bike: '1200', from: 1982, to: 1982, id: 694 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe agc300 side pull': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 686 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex side pull': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 997 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax parapul': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 995 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe #960 center pull cantilever type with quick release': [{ bike: '1000', from: 1981, to: 1981, id: 8096 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex side pull': [{ bike: '912', from: 1981, to: 1981, id: 969 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe ngc 400': [{ bike: '1200', from: 1983, to: 1983, id: 694 }, { bike: '912', from: 1983, to: 1983, id: 694 }, { bike: 'Pro Miyata', from: 1985, to: 1985, id: 694 }, { bike: 'Pro Miyata', from: 1984, to: 1984, id: 694 }, { bike: 'Pro Miyata', from: 1981, to: 1981, id: 694 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex side pull with quick release': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 997 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    // 1982 Battaglin Arena: preserve the catalogue alias after the 1986
    // factory list identifies the complete Kronos brake as R0010.
    'gipiemme modolo kronos': [{ bike: 'Arena', from: 1982, to: 1982, id: 870 }],
    'gipiemme modolo spidi': [{ bike: 'Alessandro', from: 1982, to: 1982, id: 886 }, { bike: 'Vuelta', from: 1982, to: 1982, id: 886 }], // User-selected Speedy inference; catalogue prints Spidi.
    'dia compe #500g side pull': [{ bike: '710', from: 1982, to: 1982, id: 9106 }, { bike: '610', from: 1982, to: 1982, id: 9106 }, { bike: '710', from: 1981, to: 1981, id: 9106 }, { bike: '710', from: 1980, to: 1980, id: 9106 }, { bike: '800', from: 1979, to: 1979, id: 9106 }, { bike: '710', from: 1979, to: 1979, id: 9106 }], // 1979 Miyata: printed component; see catalogue review notes.
    'shimano 600ex side pull': [{ bike: '912', from: 1980, to: 1980, id: 969 }, { bike: '912', from: 1979, to: 1979, id: 969 }], // 1979 Miyata: printed component; see catalogue review notes.
    'dia compe #960 center pull cantilever type': [{ bike: '1000', from: 1980, to: 1980, id: 8096 }, { bike: '1000', from: 1979, to: 1979, id: 8096 }], // 1979 Miyata: printed component; see catalogue review notes.
    'shimano dura ace side pull': [{ bike: '1200', from: 1979, to: 1979, id: 989 }], // 1979 Miyata: printed component; see catalogue review notes.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'campagnolo stratos': [{ from: 1994, to: 1994, id: 581 }],
    'shimano deore xt': [
      { bike: 'Europe Express', from: 1989, to: 1989, id: null }, // BR-M730 / M732 generation unresolved.
      { bike: 'Aranessa', from: 1991, to: 1991, id: 985 }, // Bianchi JP p. 8 reads LP, the BR-M734 low-profile option.
      { from: 1994, to: 1994, id: 986 },
    ],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [{ from: 1991, to: 1991, id: 993 }],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 993 }],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: 560 }],
    'campagnolo c record syncro gold plated': [
      { bike: C35_COLLECTION_GOLD, from: 1991, to: 1991, id: null }, // Gold Cobalto from the covers and the museum comparison.
      { bike: C35_COMPETITION_GOLD, from: 1991, to: 1991, id: null }, // The adjacent photo illustrates the Shimano build.
      { from: 1991, to: 1991, id: 579 },
    ],
    'campagnolo chorus 8v syncro': [{ from: 1991, to: 1991, id: 565 }],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: 577 }],
    'campagnolo centaur 8v': [{ from: 1991, to: 1991, id: 564 }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: 7660 }],
    'shimano deore xt sti': [
      { bike: 'Master Ibex Smeraldo 91', from: 1991, to: 1991, id: null },
      { bike: 'Superlativ 91 Oversize', from: 1991, to: 1991, id: null },
      { from: 1991, to: 1991, id: 985 },
    ],
    // 1974-76 Raleigh Super Tourer: the model-level Symetric family, rather
    // than either colour-label variant. The bike catalogues attest it in 1974.
    'weinmann symetric side pull alloy': [{ from: 1974, to: 1976, id: 8339 }],
    'weinmann symmetric': [{ from: 1974, to: 1976, id: 8339 }],
    // 1986 Motobecane (DE) EXD102 Super-Tour names "WEINMANN Symetric" -> family row 8339
    // (label rows 1103/1104 merged into it 2026-12-15; weinmann.md).
    'weinmann symetric; teflon coated aluminium cable housing': [{ bike: 'EXD102 Super-Tour', from: 1986, to: 1986, id: 8339 }],
    'shimano 600 ultegra 8 speed': 966, // 1992 Bianchi Virata: BR-6400 (user call 2026-11-04, as the 1990-91 Viratas; BR-6403 967 also fits)
    'shimano 105sc': [{ from: 1990, to: 1992, id: 960 }], // BR-1055 49/57 family; 1992 Bianchi Alfana.
    'shimano 105 sc super shimano linear response': [{ bike: 'Alfana', from: 1991, to: 1991, id: 960 }], // US Bianchi Alfana, same BR-1055 family as JP.
    'shimano rx100': [{ from: 1989, to: 1993, id: 1007 }], // BR-A550-49 / -57; conflicting BR-A551 catalogue designation merged into this row (2026-11-12)
    // 1991 / 1992 Bianchi (JP) catalogues
    'campagnolo c record aero levers': 560, // Delta C-Record
    'campagnolo chorus aero levers': 565, // BR-02CH Monoplaner
    'campagnolo athena aero levers': 558, // D500 Athena
    'campagnolo croce d\'aune aero levers': 567, // Delta, Croce d'Aune
    'shimano 105sc (1055)': 960, // BR-1055 49/57 family
    'shimano deore dx': 7660, // BR-M650 cantilever
    'shimano deore lx': 7582, // BR-M550 cantilever
    // 1992 Colnago: printed group defaults. Shimano's 1992 manual lists
    // BR-C510-B for Deore LX and BR-M734 for the XT cantilever option.
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 7660 }],
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 985 }], // BR-M734 cantilever group default, not the BR-M733 U-II option
    'shimano deore lx sti': [{ bike: 'De Luxe', from: 1992, to: 1992, id: 7695 }], // BR-C510 / C510-B; 1992 LX uses -B
    'shimano 400 sti': [{ bike: 'Maxim', from: 1992, to: 1992, id: 7590 }], // BR-M351 / M352, Exage 400LX
    'shimano deore xt u 2': 984, // BR-M733 U-II brake
    'suntour xc pro': 1056, // CT-XP00 / CT-XP20 cantilever
    // 2026-11-02 brake pass. Weinmann 500 / 570 on 1986-88 Peugeots, as the other years (8636 dated 1963-89, 1129 1985-89 from this pass).
    'weinmann 500 dural side pull': [{ from: 1986, to: 1986, id: 8636 }],
    'alu weinmann 500': [{ from: 1987, to: 1987, id: 8636 }],
    'alu weinmann 500 side pull': [{ from: 1987, to: 1987, id: 8636 }],
    'weinmann 500 alu': [{ from: 1987, to: 1987, id: 8636 }],
    'dural weinmann 570 side pull': [{ from: 1987, to: 1987, id: 1129 }],
    'weinmann 570 with qr gumhoods': [{ from: 1986, to: 1986, id: 1129 }], // 1986 Raleigh
    'weinmann 570 qr with wheel guides adamas aero levers concealed brake cables': [{ from: 1987, to: 1987, id: 1129 }], // 1987 Peugeot (US)
    'weinmann 570 top quick release hooded levers': [{ from: 1988, to: 1988, id: 1130 }], // 1988 Raleigh: AG 570 TOP (year_to 1985 -> 1988)
    'weinmann vainqueur centre pull forged dural': [{ from: 1982, to: 1982, id: 7929 }], // 1982 Peugeot: Vainqueur 999 (610 / 750)
    'weinmann center pull no 144': [{ from: 1971, to: 1971, id: 7929 }], // 1971 Raleigh: No. 144 is the lever number; caliper read as the Vainqueur 999 centre-pull (judgement call)
    'dia compe 500 n': [{ bike: '100', from: 1985, to: 1985, id: 681 }, { from: 1986, to: 1986, id: 681 }], // 1986 Miyata: DC500N, N-brakes
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 991 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 991 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 991 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 991 }, { bike: 'Team Miyata', from: 1985, to: 1985, id: 991 }, { from: 1986, to: 1986, id: 991 }], // BR-7400
    'suntour sprint': [{ from: 1986, to: 1986, id: 1042 }], // CB-7600 / CB-8600 family; model identification period-based, reach unspecified.
    'dia compe gx 400': [{ from: 1986, to: 1986, id: 8082 }], // GX-N series
    'shimano z 570': [{ from: 1986, to: 1986, id: 959 }], // BR-Z570 Z-Series row
    'shimano z 720': [{ from: 1986, to: 1986, id: 959 }], // BR-Z720 Z-Series row
    'shimano br z570 with qr and tire guides': [{ from: 1986, to: 1986, id: 959 }], // BR-Z570 Z-Series row
    // Type only: the matcher found it inside 'Huret 343 centre-pull' (Peugeot / Bianchi / Falcon 1973-84).
    'centre pull': [{ bike: 'San Remo Model 94', from: 1973, to: 1973, id: 7929 }, { id: null }], // Falcon's companion range names Weinmann on the same Model 94 photo.
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano santé aero levers with q r': 1008, // Record Ace Moderne: BR-5000-49
    'shimano 105 slr aero levers colour': [{ from: 1987, to: 1989, id: 953 }], // BR-1050 family; reach not printed
    'shimano 105 slr aero levers': [{ from: 1989, to: 1989, id: 953 }], // BR-1050 family; reach not printed
    'shimano a450 slr aero levers': 7211, // Elix: BR-A450
    'shimano a350 slr aero levers': 1000, // Strada: BR-A350, Exage Action
    'shimano deore xt ii cantilever front and rear': 983, // Avanti: BR-M732 cantilever, Deore XT-II
    'shimano deore ii cantilever': 975, // Appalachian: BR-MT62, Deore II
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano santé aero levers with quick release': 1008, // Record Ace Moderne: BR-5000-49
    'shimano ultegra aero levers': [{ from: 1988, to: 1993, id: 966 }], // Road Ace Select: BR-6400, 600 Ultegra
    'shimano 105 hooded levers': [{ from: 1987, to: 1989, id: 953 }], // BR-1050 family; reach not printed
    'shimano 105 quick release aero levers': [{ from: 1988, to: 1988, id: 953 }], // BR-1050 family; reach not printed
    'exage a450 aero levers with quick release': 7211, // Corsa: BR-A450, Exage Sport
    'shimano 6400 ultegra': [{ from: 1989, to: 1989, id: 966 }], // 1989 Peugeot (FR) Galibier: BR-6400
    'shimano sport lx 450': [{ from: 1989, to: 1989, id: 7211 }], // 1989 Peugeot (FR) Aspin: BR-A450, Exage Sport / Sport LX
    'modolo mach i': [{ from: 1989, to: 1989, id: 877 }], // 1989 Peugeot (FR) Savoie: Modolo Mach 1 (1988-90)
    'gipiemme modolo professional': null, // 1982 Battaglin Giro d'Italia: v1 880 (INTERN. PAT., 1976-) or v2 892 (printed "Professional", -1985); no changeover date, the photo can't show the arm markings
    'shimano exage sport lx': [{ from: 1988, to: 1989, id: 7211 }], // 1989 Peugeot (NL) Aspin / Chamonix: BR-A450, Exage Sport / Sport LX
    'shimano exage mountain rear u brake': [{ from: 1988, to: 1989, id: 7212 }], // 1989 Peugeot (NL) Alpine Express: BR-M450 cantilever (front; the rear U-brake has no separate row)
    'shimano deore xt rear deore xt u brake': [{ from: 1987, to: 1989, id: 981 }], // 1989 Peugeot (NL) Europe Express: BR-M730, as the M730 derailleurs
    // 1987 Peugeot (FR), no-suffix edition.
    'shimano new 600': [{ from: 1987, to: 1987, id: 972 }], // PX SIS / PG SIS: BR-6208, New 600EX (as the 1987 Miyata)
    'shimano 105 new': [{ bike: 'C153S Jubilé Sport', from: 1986, to: 1986, id: 953 }, { from: 1987, to: 1989, id: 953 }], // BR-1050 family; reach need not be inferred
    'shimano deore cantilever front rear': [{ from: 1987, to: 1989, id: 978 }], // VTT 4 L Alpine Express: BR-MT60, Deore (as the 1987 Canyon Express)
    'dia compe alloy 981 cantilever': 661, // 1986 Falcon Everest: Dia-Compe 981 (1980-86)
    'shimano br at50 cantilever alloy': 1003, // 1986 Falcon K2: BR-AT50, Exage Trail (1985-93); catalogue misprints "BRATSO"
    'shimano at 50 cantilever front and rear': 1003, // 1987 Peugeot (US): Shimano BR-AT50, Exage Trail (Shimano exact-model links 2026-10-30)
    'mafac special tandem cantilevers front and rear maillard 80 mm rear drum': 845, // 1982 Peugeot TH 8 / TM 8: MAFAC Cyclo-Tandem (// linkCoverage pass 2026-10-30)
    'mafac "special cyclo tandem" cantilevers front and rear maillard rear drum brake': 845, // 1980 Peugeot TH 8 / TM 8
    // 1981 Peugeot names front Mafac cantilevers; the same tandems explicitly
    // specify Cyclo-Tandem in 1980 and 1982. The rear Maillard drum stays in the text.
    'mafac cantilevers front maillard drum rear': [
      { from: 1981, to: 1981, bike: 'TH 8', id: 845 },
      { from: 1981, to: 1981, bike: 'TM 8', id: 845 },
    ],
    'modelo speedy black side pull': 886, // 1987 Peugeot (US) Mont Cenis: Modolo Speedy (misprinted Modelo; black is a finish)
    'shimano at50 cantilever': 1003, // 1986 Raleigh Elkhorn: Shimano BR-AT50, Exage Trail
    'weinmann 570': 1129, // 1988 Peugeot (FR) table: Weinmann AG 570
    'weinmann 570 side pull': 1129, // 1988 Peugeot (FR) table
    'weinmann 570 white': 1129, // 1988 Peugeot (FR) table
    'shimano br 105': 953, // 1988 Peugeot (FR) Aspin: BR-1050 family
    'shimano 6400': [{ from: 1988, to: 1990, id: 966 }], // 1988 Peugeot (FR) Puymorens: BR-6400, 600 Ultegra
    'shimano linear system br 1050': 953, // 1987 Peugeot (US): BR-1050 family; reach not printed
    'weinmann 570 alloy side pull': 1129, // 1987 Peugeot (US) Mont Cenis: Weinmann AG 570
    'weinmann 570 primo': 1129, // 1987 Peugeot (US) PX 10: Weinmann AG 570
    'weinmann 610 alloy center pull qr double levers': 1136, // 1986 Peugeot (US) Avoriaz: Weinmann AG 610 Vainqueur 999
    'weinmann 500 alloy side pull with qr': 1125,
    // 1979-80 Raleigh Super Course: the quick-release AG 500 row (1979-86 since 2026-11-01).
    'weinmann 500 short reach side pull with qr': [{ from: 1979, to: 1980, id: 1125 }], // 1986 Peugeot (US) Tourmalet: Weinmann AG 500 (hex socket, quick release)
    'shimano br 6207': 970, // 1986 Peugeot (FR) PG / PX 10 SH: BR-6207 family; reach not printed
    'weinmann 506 alloy side pull': 7764, // 1986 Peugeot (US) table Ventoux: Weinmann AG 506
    'weinmann 405 alloy side pull with racing levers': 1117, // 1986 Peugeot (US) PGN 10 Galibier: Weinmann AG 405 caliper (491 is the lever)
    'weinmann 405 side pull': 1117, // 1985 Peugeot PGN 10 M: Weinmann AG 405 caliper
    // 1987 Colnago Junior SIS 600 (Catalogo generale 1987).
    'shimano 600 sis': [{ bike: 'Junior SIS 600', from: 1987, to: 1987, id: 972 }], // BR-6208, 600EX (1986-87)
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    'shimano santé': [{ from: 1988, to: 1989, id: 1008 }], // BR-5000
    "campagnolo croce d'aune": [
      { from: 1988, to: 1991, id: 567 }, // Delta, Croce d'Aune
      { from: 1992, to: 1992, bike: 'Mondiale', id: 567 }, // 1992 Bianchi JP: group named and Delta-style calipers pictured
    ],
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'campagnolo super record short reach with special bianchi lightening': [{ from: 1975, to: 1982, id: 582 }, { from: 1983, to: 1985, id: 583 }], // "bassi": 4061/1 short reach within the generation families
    'universal competizione 77': [{ from: 1977, to: 1988, id: 1083 }], // Rekord/748: Universal Mod. 77
    'universal competizione cx': [{ from: 1970, to: 1985, id: 1086 }], // Campione del Mondo CX: Universal CX
    'spidel lsx': 823, // 1982 Peugeot PRO 10 / PY 10 S: MAFAC LSX (1982), Spidel-badged
    'spidel lsx professional': 823,
    'weinmann 506 alloy side pull quick release': 7764, // 1983 Peugeot (CA) PH 9: Weinmann AG 506 (1979-83)
    'weinmann 605 quick release': 8642, // 1983 Peugeot (CA) PK 12
    'weinmann 500': 8636, // 1982 Peugeot: Weinmann AG 500 base row (1963-84); the 1980 variants differ by bolt colour, not stated
    'weinmann 500 side pull forged dural': 8636,
    'weinmann 605': 8642, // 1982 Peugeot PX 10 S / PSV 10 S: Weinmann AG 605 (1978-84)
    'weinmann carrera 400': 1168, // 1982 Peugeot PX 10 DU: Weinmann AG Carrera 400 (1980-83)
    'spidel ls2 side pull': 834, // 1980 Peugeot PRO 10 / PY 10 S / PY 10 LC: MAFAC LS2 (1979); Spidel brakes were Mafac-made
    'weinmann 605 side pull with quick release and centring bolt': 8642, // 1980 Peugeot (NL) PVN 10 (text says "Mafac 605"; photo is Weinmann)
    'weinmann 506 side pull with quick release and centring bolt': 7764, // Weinmann AG 506
    'mafac competition centre pull anodised': 825, // MAFAC Competition (later version)
    'mafac competition': [{ from: 1971, to: 1982, id: 825 }], // 1975 Peugeot P 10: bare Competition, later version (the 1970 early row is 827)
    'mafac competition peugeot special with course gt levers (silver anodised)': [{ from: 1971, to: 1982, id: 825 }],
    'mafac competition with course gt levers (black hand guard)': [{ from: 1971, to: 1982, id: 825 }],
    'mafac competition with course 2000 levers': [{ from: 1971, to: 1982, id: 825 }],
    'mafac racer with course levers': [{ from: 1970, to: 1982, id: 838 }], // 1977 Peugeot (DE): MAFAC Racer (1970-82), as the other bare Mafac Racer picks
    'mafac 2000 anodised': [{ from: 1976, to: 1976, id: 836 }], // 1976 PY 10: MAFAC 2000 later version (1970-79; 835 and 837 are 1970-only variants)
    'new altenburger alloy center pull': 510, // 1973 Raleigh Record: Altenburger Centrepull (generic; 513 Concorde is a named model the text doesn't give)
    'altenburger synchron': [{ from: 1970, to: 1976, id: 511 }], // 1970-76 Peugeot (Dutch / French wholesale) P 8 E / P 10: Altenburger Synchron (512, the other logo variant, merged into 511 on 2026-10-26) match (a judgement)
    // Same part as an already-linked sibling, with a qualifier only (2026-10-20 near-match audit).
    'shimano deore xt cantilever with gumhoods': [{ from: 1983, to: 1986, id: 980 }], // 1986 Raleigh Portage; as "Shimano Deore XT, cantilever" (BR-MC70)
    'dia compe dc630n alloy': [{ from: 1986, id: 681 }], // DC500N / DC630N reach family
    'dia compe dc 630n alloy': [{ from: 1986, id: 681 }], // 1986 Raleigh Pursuit (levers are separate)
    'dia compe 630n alloy': [{ from: 1986, id: 681 }], // 1986 Raleigh Record
    'mafac racer professional': [{ from: 1970, to: 1982, id: 838 }], // 1973 Peugeot PX 10; as bare "Mafac Racer" (lettered MAFAC RACER, 1970-82, the only period Racer row)
    'mafac racer forged': [{ from: 1970, to: 1982, id: 838 }], // 1974 Peugeot PX 60
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano 600ex qr; recessed fitting calipers and hooded alloy levers': [{ from: 1987, to: 1987, id: 972 }], // Road Ace: BR-6208 600EX (1986-87)
    'calipers: shimano new 105 type 57 long bolt': [{ from: 1987, to: 1987, id: 953 }], // Triathlon: explicit type 57 retained in text; BR-1050 family
    // 1970 Peugeot (Dutch-market catalogue).
    'mafac racer': [{ from: 1970, to: 1982, id: 838 }], // MAFAC Racer (lettered MAFAC RACER); ranges to 1982 with the rows (c. 1982 MAFAC catalogue, source 299)
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'campagnolo athena': [{ from: 1988, to: 1992, id: 558 }], // D500, Athena
    'shimano ultegra linear response': [{ from: 1988, to: 1990, id: 966 }], // BR-6400, 600 Ultegra
    'shimano 105 super linear response': [{ from: 1990, to: 1993, id: 960 }], // BR-1055 49/57 family, 105SC (dual pivot)
    '1055 alloy side pull': [{ bike: 'C387 Mirage Pro', from: 1991, to: 1991, id: 960 }], // c.1991 MBK, table: BR-1055; reach unspecified.
    'shimano exage 400ex linear response': [{ from: 1989, to: 1992, id: 1000 }], // BR-A350, Exage Action / 400EX
    'shimano deore xt linear response': [{ from: 1989, to: 1991, id: 983 }], // BR-M732 cantilever
    'shimano deore dx linear response': [{ from: 1989, to: 1991, id: 975 }], // BR-MT62, Deore II / DX
    'shimano deore lx linear response': [{ from: 1990, to: 1991, id: 7582 }], // BR-M550 cantilever
    'shimano m200gs linear response': [{ from: 1990, to: 1992, id: 7598 }], // BR-M200 cantilever
    'suntour xc pro balance response system': [{ from: 1990, to: 1992, id: 1056 }], // CT-XP00 cantilever
    'suntour xcu balance response system': [{ bike: 'Ocelot', from: 1991, to: 1991, id: 8039 }], // 1991 Bianchi: inferred from SunTour group.
    'suntour xct balance response system': [
      { bike: 'Nyala', from: 1991, to: 1991, id: 8038 }, // Inferred from SunTour 1991 group; Bianchi does not give the code.
      { from: 1990, to: 1990, id: 11074 },
      { from: 1991, to: 1992, id: 8038 },
    ],
    'dia compe x 1 balance response system': [{ from: 1990, to: 1992, id: 8032 }], // SunTour CT-X101, X-1 (Dia-Compe; row dated 1992)
    'dia compe 986 balance response system': [{ from: 1980, to: 1991, id: 663 }], // Dia-Compe 986 cantilever
    'dia compe radius balance response system': [{ from: 1980, to: 1992, id: 1040 }], // SunTour BA-RA01-S, Radius (Dia-Compe)
    // 1988 Bianchi US catalogue (saarf.london, dated 1986 there; Chorus / 600 Ultegra / Victory S3 date it 1988).
    'shimano 600 ultegra': 966, // Shimano BR-6400, 600 Ultegra
    // 1982 Bianchi US racing brochure (saarf.london).
    'universal 77': 1083, // Universal Mod. 77
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'universal model 77 with lightened levers': 1083, // Universal Mod. 77
    'universal art 125': 1075, // Universal Mod. 125
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'weinmann 405 qr recessed fitting calipers and hooded levers': 1117, // Competition: Weinmann AG 405, as 1983
    'shimano 105 qr recessed fitting calipers & hooded alloy levers': 958, // Corsa: Shimano BR-S105, 105 Golden Arrow (1983-85)
    'shimano 600 ax recessed fitting calipers and hooded levers': 965, // Road Ace: Shimano BR-6300, 600 AX Parapull
    // 1989 De Rosa 35° Anniversario ("Record-C Delta").
    'campagnolo c record delta': 560, // Campagnolo Delta C-Record (1986-93)
    // c. 1984 De Rosa (ebykr scan).
    // C-Record groups shipped with Super Record brakes until the Delta arrived (Cat. 18 bis, Dec 1986: "not yet
    // available"; first shown in the Nov 1987 Record brochure), so pre-1988 catalogues get the 4061 Super Record
    // v2 of the time and 1988+ the Delta. Decided 2026-10-28 (was an explicit null).
    'campagnolo c record': [{ to: 1987, id: 583 }, { from: 1988, to: 1993, id: 560 }], // c. 1984 De Rosa; 1988 Colnago
    // 1978 Raleigh (US, ebykr scan).
    'weinmann 605 alloy side pull with wheel guides': 8642, // Competition GS: Weinmann AG 605 (lettering variants merged into 8642 on 2026-10-26)
    'raleigh weinmann short reach alloy center pull': 1138, // Super Course: Weinmann AG Raleigh 610, the short-reach Raleigh centre-pull the 1977 Super Course names as 610
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'campagnolo nuovo record bianchi engraved': [{ from: 1978, id: 572 }], // Centenario: 2040 Record post-CPSC, as the plain Nuovo Record range
    'campagnolo super record bianchi engraved': 583, // Super Leggera: 4061 v2 (1983-87)
    'modolo flash': 874, // Speciale-II: Modolo Flash (1st version, 1979-88), as 1984 Bianchi
    // 1979 Colnago (Yes advertising catalogue): "Gruppo e freni Campagnolo Record" fan-out.
    'campagnolo gran sport': [{ to: 1980, id: 553 }, { from: 1981, id: 554 }], // first gen for the group's first years (Export); second gen as the 1983 Raleigh 'gran sport brakes' entry
    'campagnolo gran sport with recessed bolts': [{ from: 1981, id: 554 }], // 1983 Raleigh Gran Sport 12: second gen, as above
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo c record 180': [{ to: 1987, id: 583 }], // 1986-87 Colnago: the Super Record brakes the group shipped with, as 'campagnolo c record'
    'campagnolo super record 30nnale': 583, // 4061 v2
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'shimano 600 ax with recessed bolts': 965, // Road Ace: Shimano BR-6300, 600 AX
    'weinmann 405 alloy side pull quick release recessed bolts': 1117, // Competition: Weinmann AG 405
    'weinmann 610 alloy centre pull quick release levers': 1138, // Royal: Weinmann AG Raleigh 610 (as 1982)
    'weinmann 610 alloy centre pull quick release brake levers': 1138, // Clubman
    // 1983 Royale 10 / 1984 Royal 10 name both calipers, so the generic 999 row, not Raleigh's own 610.
    'weinmann 610 750 alloy centre pull quick release levers': [{ from: 1983, to: 1984, id: 7929 }], // Weinmann AG Vainqueur 999 (610 / 750)
    'weinmann 610 750 alloy centrepull with quick release levers': [{ from: 1983, to: 1984, id: 7929 }],
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'weinmann 610 alloy centre pull with quick release levers': [{ to: 1982, id: 1138 }], // Weinmann AG Raleigh 610 (row dated 1970-80; Raleigh's own 610)
    // 1974 Raleigh (US): the table drops the "999" the 1973 table carried, but the
    // International copy (p. 6) still says "Weinmann 999 center pull quick release".
    'weinmann center pull with lightened q r levers': [{ to: 1975, id: 7929 }], // Weinmann AG Vainqueur 999 (610 / 750)
    'weinmann center pull with q r levers': [{ to: 1975, id: 7929 }],
    'weinmann center pull with extension levers': [{ to: 1975, id: 7929 }],
    'campagnolo record with lightened levers': [{ to: 1977, id: 573 }], // 1974 Raleigh Team Professional: Campagnolo 2040, Record (pre-CPSC)
    // 1970 / 1972 Raleigh (US): the table names the 999 outright, as 1973. Ranged to 1970-72 because the
    // bare 'weinmann 999' is Grand Prix-only wording.
    'weinmann 999 with quick release hand lever': [{ to: 1972, id: 7929 }], // Weinmann AG Vainqueur 999 (610 / 750)
    'weinmann 999 with quick release hand-lever': [{ to: 1972, id: 7929 }],
    'weinmann 999': [{ to: 1972, id: 7929 }],
    // 1975 Raleigh (US): the "999" is back in the table.
    'weinmann 999 centerpull with lightened q r levers': [{ to: 1976, id: 7929 }], // Weinmann AG Vainqueur 999 (610 / 750)
    'weinmann 999 centerpull with q r levers': [{ to: 1976, id: 7929 }],
    'weinmann 999 centerpull with extension levers': [{ to: 1976, id: 7929 }],
    'campagnolo super record with lightened levers': 582, // 1975 Team Professional: Campagnolo 4061, Super Record v1 (1974-82)
    // Raleigh US centre-pulls, reviewed 2026-11-07: use the Vainqueur 999
    // family without guessing reach or badge. Scope to the reviewed bikes/years.
    'weinmann center pull': [{ from: 1972, to: 1972, bike: 'Record DL 130', id: 7929 }],
    'raleigh weinmann forged alloy centerpull with quick release levers': [{ from: 1977, to: 1977, bike: 'Grand Prix', id: 7929 }],
    'raleigh weinmann forged alloy centerpull with extension levers': [{ from: 1977, to: 1977, bike: 'Record Limited', id: 7929 }],
    'raleigh weinmann alloy center pull with qr and extension levers': [
      { from: 1978, to: 1978, bike: 'Grand Prix', id: 7929 },
      { from: 1978, to: 1978, bike: 'Super Grand Prix', id: 7929 },
    ],
    'raleigh weinmann alloy centerpull with extension levers': [
      { from: 1978, to: 1979, bike: 'Record Ace', id: 7929 },
      { from: 1978, to: 1978, bike: 'Record FFS/PPS', id: 7929 },
    ],
    'raleigh weinmann alloy centerpull with qr and extension levers': [
      { from: 1979, to: 1980, bike: 'Grand Prix', id: 7929 },
      { from: 1980, to: 1980, bike: 'Super Grand Prix', id: 7929 },
    ],
    // Short-reach 610 inference, as the already-linked 1977-78 Super Course;
    // the catalogue does not establish the black-label detail of row 1138.
    'raleigh weinmann short reach alloy centerpull with qr and extension levers': [{ from: 1979, to: 1979, bike: 'Super Grand Prix', id: 1138 }],
    'campagnolo record side pull': [{ to: 1978, id: 573 }], // Professional Mk V: Campagnolo 2040, Record (pre-CPSC)
    'campagnolo record short reach': [{ from: 1979, to: 1979, id: 572 }], // 2040/2040-1 post-CPSC family; explicit short reach remains in text
    'campagnolo record short reach 47mm': [{ from: 1980, to: 1980, id: 572 }], // 2040/2040-1 post-CPSC family; explicit 47 mm remains in text
    'campagnolo record with campagnolo levers': [{ from: 1981, to: 1981, id: 572 }], // 2040/2040-1 post-CPSC family; reach unstated
    'weinmann carrera sidepull with wheel guides': 1167, // Competition GS: Weinmann AG Carrera (earlier, 1970-80)
    'raleigh weinmann 610 centerpull with lightened quick release levers': 1138, // Super Course: Weinmann AG Raleigh 610
    // 1993 Bianchi. Part-number retitle broke the bare-name substring hit; keeps the existing link.
    'campagnolo veloce': 587, // Campagnolo BR-02VL, Veloce Monoplaner
    'shimano deore xt alloy cantilever': 980, // 1985 Raleigh: Shimano BR-MC70, Deore XT M700 (1983-86, first-gen XT)
    // 1974 Motobecane. 1122 is the only Weinmann 500 variant dated before 1980.
    'weinmann 500 side pull': [{ bike: 'Sprintour', from: 1978, to: 1978, id: 8636 }, { from: 1988, to: 1988, id: 8636 }, { id: 1122 }], // Weinmann AG 500 (earlier, red center bolt washer, cap nut); 1988 Peugeot (FR) table: the 8636 base row, as the 1982-89 "Weinmann 500" (was do-not-link until 2026-11-02)
    // Weinmann UK leaflet c. 1970: model-level Vainqueur 999 (610 / 750) row, 1970-75 (1973-75 bikes).
    // The 999 was Weinmann's only centre-pull then, so bare "Weinmann centre pull" links too (user decision 4A).
    // "999 De LUXE or UNIVERSAL 61" left unlinked (two makes).
    'weinmann 999 with q r feature light levers': 7929, // Weinmann AG Vainqueur 999 (610 / 750)
    'weinmann 999 with black lever hoods': 7929,
    'weinmann 999 short reach centre pull': 7929,
    'weinmann 999 centre pull': 7929,
    'weinmann 999 center pull quick release extension levers': 7929,
    'weinmann 999 de luxe center pull quick release extension levers': 7929,
    'weinmann 999 de luxe center pull with quick release levers': 7929,
    'weinmann 999 center pull with extension levers': 7929,
    'weinmann 999 center pull with quick release de luxe fitting': 7929,
    // 1974 / 75 Motobecane after the lever halves moved to Brake Levers.
    'weinmann 999 center pull quick release': 7929,
    'weinmann 999 de luxe center pull quick release': 7929,
    'weinmann 999 de luxe center pull': 7929,
    'weinmann 999 center pull': 7929,
    // 2026-11-13 Brakes sweep (user approved).
    'weinmann 999 de luxe or universal 61 center pull quick release': [{ bike: 'Grand Record', from: 1974, to: 1974, id: 7929 }], // 1974 Motobecane: first-listed option, as the other 1974-75 Motobecanes
    // 1982 Peugeot (NL) PVN 10 / PXN 10, printed "Mafac 605": Mafac made no 605; the 1980 photo shows a Weinmann 605.
    '605 side pull': [{ from: 1982, to: 1982, id: 8642 }],
    '605 side pull with quick release and centring bolt forged dural anodised': [{ from: 1982, to: 1982, id: 8642 }],
    'weinmann centre pull': 7929,
    'weinmann centre pull 999': 7929,
    'weinmann centre pull with hooded levers': 7929,
    'weinmann centre pull with lever 144': 7929, // 1973 Falcon Olympic 78 (lever 144 = the 999 set lever)
    'weinmann 999 centre pull quick release': 7929, // 1970 Falcon San Remo 80
    'weinmann centre pull quick release': 7929, // 1970 Falcon Olympic 78, as bare 'weinmann centre pull'
    // May 1983 Weinmann catalogue (506 dated 1979-83 from the 1979 Peugeot / 1981 Kalkhoff bikes)
    'weinmann 506 side pull': 7764, // Weinmann AG 506
    'weinmann 506 side pull with safety levers': 7764,
    'weinmann 506': 7764,
    'clb gl 47 60': [{ bike: 'Cosmic', from: 1989, to: 1989, id: 612 }], // Peugeot names the GL family; badge and release variant unknown.
    'clb 47 60 white': [{ bike: 'Mont Blanc', from: 1989, to: 1989, id: 612 }], // Dutch catalogue and white 47–60 specimen support an inferred GL-family fitment.
    'clb weinmann 506': [
      { bike: 'Touring 05 S', from: 1981, to: 1981, id: null },
      { bike: 'Touring 55 S', from: 1981, to: 1981, id: null },
      { id: 7764 },
    ], // Kalkhoff prints both makers and leaves the allocation open.
    // 608 CLB Competition is the 1950-70 brake; the 1982-84 Peugeot PH 12 "CLB Competition (aerodynamic)" is the
    // 1980s aero brake, which has no row (drift check 2026-10-28: exact / substring matches linked the wrong era).
    'clb competition': [{ to: 1979, id: 608 }],
    'clb competition aerodynamic': null,
    // 1982-84 Raleigh: the model-level 500 row (Weinmann c. 1971 leaflet); the
    // finish / bolt variant rows can't be told apart from the spec text.
    'weinmann 500 alloy quick release side pull': 8636, // Weinmann AG 500
    'gold anodised weinmann 500 alloy side pull with extension levers and black cutaway hoods': 8636,
    'weinmann 500 alloy side pull quick release recessed bolts': 8636,
    'weinmann 500 alloy with extension levers and black cutaway hoods': 8636,
    'weinmann 500 alloy qr levers': 8636,
    'weinmann 500 alloy shimano adamas levers': 8636,
    'weinmann 500 qr alloy black shimano adamas levers': 8636,
    'weinmann 500 qr calipers with recessed fittings hooded alloy levers': 8636,
    'weinmann 500 qr levers alloy golden': 8636,
    // 1982-84 Raleigh: the model-level 605 row (Weinmann Oct 1981 parts catalog).
    'weinmann 605 alloy quick release side pull': 8642, // Weinmann AG 605
    'weinmann 605 alloy side pull quick release with wheel guides': 8642,
    'weinmann 605 alloy side pull quick release calipers & hooded levers': 8642,
    'shimano at10 m system': 7723, // 1993 Bianchi, from the Jul 1992 manual: Shimano BR-AT10 / BR-AT11, Altus A10
    'shimano ct10 m system': 7735, // Shimano BR-CT10 / BR-CT11, Altus C10
    'shimano ct20 m system': 7742, // Shimano BR-CT20 / BR-CT21, Altus C20
    'shimano deore dx m system': 7660, // Shimano BR-M650 / BR-M650-M, Deore DX
    'shimano exage lt m system': 7717, // Shimano BR-M320 / BR-M321, Exage LT
    // Ambiguous between "Zeus Super Alfa" and "Zeus Super Alfa 71"; the 1973
    // catalog is the later, 71-era version.
    'super alfa': 1181, // Zeus Super Alfa 71
    // Without an override the only substring hit is the 1980s Record O.R.
    // 1973 Raleigh -> pre-CPSC 2040; 1990s (Bianchi 1993) -> BR-14RE dual pivot.
    'campagnolo record': [{ bike: 'Record', from: 1979, to: 1979, id: null }, { from: 1994, to: 1994, id: 7076 }, { to: 1977, id: 573 }, { from: 1978, to: 1986, id: 572 }, { from: 1990, to: 1993, id: 7038 }, { from: 1994, id: 578 }],
    // 1974 Motobecane.
    'universal 61 center pull with quick release': [{ bike: 'Le Champion', from: 1973, to: 1973, id: 1081 }], // c.1973 Motobecane, table p.8: named model.
    'universal 61 center pull': 1081, // Universal Mod. 61
    // 1975 Motobecane.
    'universal mod 68 side pull racing': 1082, // Universal Super 68
    'mafac racer center pull (1 front 2 rear)': 838, // MAFAC Racer (lettered MAFAC RACER)
    // 1981 Kalkhoff.
    'campagnolo super record': [{ to: 1982, id: 582 }, { from: 1983, id: 583 }], // 4061/4061-1 families; generation and circa-1982 assignment provisional.
    'dura ace ex': 997, // Shimano BR-7200, Dura-Ace EX
    'shimano 600 ax': 965, // Shimano BR-6300, 600 AX
    'weinmann 405': 1117, // Weinmann AG 405
    'weinmann 405 (specification table) rear centre pull (photo caption)': null, // Kalkhoff Amateur 56 S, conflicting sources in the same brochure.
    // 1983 Bianchi.
    'campagnolo nuovo record': [{ bike: 'Treviso N.R.', from: 1985, to: 1985, id: null }, { from: 1978, id: 572 }], // 2040/2040-1 Record post-CPSC family
    'campagnolo gran sport brakes': 554, // Campagnolo Gran Sport (second gen)
    // 1984 Bianchi (ambiguous between two Flash versions).
    'modolo flash (anatomic hoods)': 874, // Modolo Flash (1st version)
    // 1987 Bianchi. Bare "Shimano 600"/"Dura-Ace" substring-hit 1970s
    // centre-pulls; the 1987 600 (6207) has no DB row, so it is blocked.
    'campagnolo new victory': 590, // Campagnolo Victory 415/102
    'shimano 105': [{ bike: '310', from: 1984, to: 1984, id: 958 }, { to: 1989, id: 953 }, { from: 1990, id: 960 }], // BR-1050 / BR-1055 105SC
    // First-gen Dura-Ace brake is the B-210/BA-100 side-pull (Dec 1972 and
    // Dec 1975 catalogues); no Shimano centre-pull is sold as Dura-Ace.
    'shimano dura ace': [{ to: 1983, id: 989 }, { from: 1984, to: 1989, id: 991 }, { from: 1990, to: 1990, id: 992 }, { from: 1991, id: 993 }], // B-210/BA-100 side-pull / BR-7400 / BR-7402-49 (1990 Bianchi Proto; BR-7403 dual pivot starts 1991) / BR-7403-49 dual pivot
    // 1973 Bianchi (Italian catalog). "Corsa Mod. 68" is the Super 68; the
    // Mod. 51 is still fitted to the Rekord 74 despite the DB's 1951-61 dating.
    'universal corsa mod 68': 1082, // Universal Super 68
    'universal mod 51': 1080, // Universal Extra Mod. 51 (Brev 453949)
    'shimano 600': [{ to: 1983, id: 963 }, { from: 1984, id: null }], // 1986-87: BR-6207 and BR-6208 both fit (2026-11-30)
    'shimano at 50 cantilever': [{ from: 1985, id: 1003 }], // Shimano BR-AT50 (1987 Bianchi Volpe); from 1985 for the 1985 Raleigh (row widened 2026-10-30)
    // 1993 Bianchi. Bare "Chorus" substring-hits a 2000s 10-speed row.
    'campagnolo chorus': [{ from: 1994, to: 1994, id: 7077 }, { from: 1988, to: 1999, id: 565 }], // Campagnolo BR-02CH, Chorus Monoplaner (1988-93; from 1988 for the 1988 Bianchi and the 1988 Peugeot (FR) W-edition Chorus)
    'shimano ultegra': 966, // Shimano BR-6400, 600 Ultegra
    'shimano rx100 aero levers': 1007, // Shimano BR-A550, RX100
    'shimano xtr': 1018, // Shimano BR-M900, XTR M900
    'shimano deore lx m system': 977, // Shimano BR-M560 / BR-M561, Deore LX (M-System)
    'shimano exage es m system': 1002, // Shimano BR-M520 / BR-M521, Exage ES (M-System)
    'dia compe xce cantilevers 287 levers': 703, // Dia-Compe XCE
    'dia compe 984': [{ from: 1989, to: 1989, id: 11549 }], // 1989 Bianchi Axis; source448, 984 panel. March1989 guide p18 separately identifies 984D; do not alias its D suffix to this row.
    'dia compe 987 ss 7 brs': 652, // Dia-Compe 987
    // 1985 Raleigh (Sheldon Brown scan).
    // 1985 Raleigh: the CSV "Brakes" cells were split into caliper (here) and
    // lever (Brake Levers) halves, so the keys carry the caliper only.
    'dia compe agc 300 cold forged alloy': 686, // Dia-Compe Aero Gran Compe (AGC 300 caliper)
    'dia compe ac 500g aerodynamic': 665, // Dia-Compe AC 500 (G)
    'dia compe dc500n alloy sp': 681, // Dia-Compe N500
    // Products 1986 p.4: 400N is 38-48mm, separate from the 43-57mm 500N rows.
    'dia compe dc400n': [{ from: 1985, to: 1987, id: 10977 }], // 1985 Bianchi Rekord 26; 1987 Fuji Tiara
    'dia compe qs 400n': [{ from: 1985, to: 1988, id: 10978 }], // 1985 Fuji League Fuji, 1986 Raleigh Grand Prix, 1988 Mongoose and Fuji
    'dia compe 500qs cold forged alloy sp': 682, // Dia-Compe N500 (quick release)
    'dia compe qs 500n': 682, // Dia-Compe N500 (quick release)
    'dia compe 960 alloy cantilever': 690, // Dia-Compe Gran Compe GC960
    'dia compe royal gran comp 400': [{ from: 1986, to: 1986, id: 700 }], // 1986 Raleigh Prestige: Dia-Compe RGC400, Royal Gran Compe
    'dia compe dc630n alloy sp': 681, // Dia-Compe DC500N / DC630N family
    'dia compe qs500n balance response system': 682, // 1987 Bianchi: Dia-Compe QS500N (quick release)
    'shimano deore xt cantilever': 980, // Shimano BR-MC70, Deore XT M700 (1983-86)
    'shimano deore xt alloy cantilever shimano z levers with gum hoods': 980, // Shimano BR-MC70, Deore XT M700 (1983-86)
    // 1986 Cinelli groupset fan-out.
    'campagnolo victory': 590, // Victory 415/102
    // 18 bis supplies Record Corsa with Super Record-family brakes while
    // 315/101 is unavailable. User-approved inference, as the early C-Record mappings.
    'campagnolo record corsa': [{ from: 1986, to: 1986, bike: '860 Record Corsa', id: 583 }],
    'campagnolo': null,
    // 1979 Peugeot (French catalogue).
    'side pull': null, // generic; matcher hit Phillips Side-Pull
    'spidel competition centre pull': 1029, // Spidel (made by Mafac); the Mafac Competition rebadged
    'weinmann 605 side pull': 8642, // Weinmann AG 605 (lettering variants merged into 8642 on 2026-10-26)
    'mafac competition simplified centre pull': 825, // MAFAC Competition (later version)
    'mafac competition centre pull': 825, // MAFAC Competition (later version)
    'mafac racer centre pull': 838, // MAFAC Racer (lettered MAFAC RACER) 1970-80
    'mafac special cyclo tandem cantilever front and rear maillard drum rear': 845, // MAFAC Tandem
    'shimano deore sis': [{ from: 1987, to: 1989, id: 978 }], // 1987 Colnago Master Mountain Bike: BR-MT60 (the MT61 979 is the other Deore cantilever; MT60 as the base model)
    'shimano "new" deore': [{ from: 1987, to: 1989, id: 978 }], // 1987 Peugeot (US) Canyon Express: BR-MT60, as the Colnago Deore SIS
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano deore xt 2': [{ from: 1989, to: 1989, id: 983 }], // BR-M732 cantilever (Super Grizzly rear U-brake has its own row, not printed)
    'shimano deore 2': [{ from: 1989, to: 1989, id: 975 }], // BR-MT62 cantilever
    'shimano mountain lx': [{ from: 1989, to: 1989, id: 7628 }], // BR-M452, Mountain LX numbering
    'shimano exage country': [{ from: 1989, to: 1989, id: 7592 }], // BR-M250 cantilever
    'shimano exage motion': [{ from: 1989, to: 1989, id: 1001 }], // BR-A250
    'shimano sport lx': [{ from: 1989, to: 1989, id: 7211 }], // BR-A450, Exage Sport / Sport LX
    'suntour gpx': [{ from: 1989, to: 1989, id: 1039 }], // BA-GP00-S
    'suntour blaze': [{ from: 1989, to: 1989, id: 1035 }], // BA-BE34-S
    // Tangent's combined brakes cell names the group only. Edition No. 89
    // p.25 distinguishes standard CT-XC00 from rear-only SE CT-XC10; neither
    // identifies the whole cell. Preserve the catalogue text without a link.
    'suntour xc 9010': [{ bike: 'Tangent', from: 1989, to: 1989, id: null }],
  },
  Headsets: {
    'shimano new 600 ex': [...mbk1988Links(mbkNew600ExBikes, 3090), { id: undefined }], // HP-6207 shared by the friction and SIS builds
    'shimano 600 ax': [{ bike: 'Professional 10 S', from: 1981, to: 1981, id: 3089 }, { id: undefined }], // HP-6200 with AX fairing, Shimano SI L-79.
    // Falcon parts catalogue pp. 7 and 12 identify the road headset.
    'campagnolo head fittings': [{ bike: 'San Remo Model 76', from: 1970, to: 1970, id: 2963 }, { id: undefined }],
    // Printed as TH-305 sealed in the 1989 Bianchi US specifications, pp. 24–25.
    'th 305 sealed': [
      { bike: 'Grizzly', from: 1989, to: 1989, id: null },
      { bike: 'Incline', from: 1989, to: 1989, id: null },
      { bike: 'Forte', from: 1989, to: 1989, id: null },
      { bike: 'Tangent', from: 1989, to: 1989, id: null },
      { bike: 'Axis', from: 1989, to: 1989, id: null },
      { bike: 'Volpe', from: 1989, to: 1989, id: null },
    ],
    'tange aw 27': [{ bike: 'T50 Tracker', from: 1986, to: 1986, id: null }], // German Motobécane, p. 9.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'suntour xc pro grease guard': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 3138 }],
    'ofmega competition': [{ bike: 'Pista', from: 1991, to: 1991, id: 3060 }],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "shimano 1055": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: 3086 }],
    "shimano 105 new": [{ bike: "C153S Jubilé Sport", from: 1986, to: 1986, id: 3083 }], // German 1986 p.13 New 105; Shimano Aug 1986 scan 16: HP-1050.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "campagnolo triumph": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":2969}],
    "stronglight v4": [{"bike":"Grand Record","from":1983,"to":1983,"id":3125},{"bike":"Grand Record","from":1982,"to":1982,"id":3125}], // 1982 Motobecane US, pp.14-15; brand notes.
    "shimano 600 ex": [{"bike":"Grand Record","from":1981,"to":1981,"id":3089}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "shimano 600ex": [{"bike":"Grand Record","from":1980,"to":1980,"id":3089}],
    "campagnolo grand sport": [{"bike":"Le Champion","from":1981,"to":1981,"id":2951},{"bike":"Le Champion","from":1980,"to":1980,"id":2951}],
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 2963 }], // Bottecchia US III: Record Strada.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'campagnolo 1039': [{"bike":"Team Champion","from":1981,"to":1981,"id":2963},{"bike":"Team Champion","from":1980,"to":1980,"id":2963}, { from: 1978, to: 1978, id: 2963 }],
    'suntour xc pro': [{ from: 1990, to: 1990, id: 11020 }], // 1990 Bianchi Project 7 / Grizzly: HS-XP00, the 1990 catalogue XC-Pro headset (3138 is VeloBase HS-XP01)
    // Bike Nashbar Spring 1988 rows (source 422, 2026-11-16); see known-catalogs/cross-catalog-notes.md.
    // Unique X "Loose-Proof" and Unique FE are distinct from bare Unique.
    'tange unique x "loose proof"': null,
    'tange unique fe': null,
    'hatta vesta sealed black': [{ bike: '712', from: 1987, to: 1987, id: 3020 }, { bike: 'Sky Runner', from: 1987, to: 1987, id: 3020 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'hatta vesta sealed': [{ bike: '512', from: 1987, to: 1987, id: 3020 }, { bike: '312', from: 1987, to: 1987, id: 3020 }, { bike: '615 GT', from: 1987, to: 1987, id: 3020 }, { bike: '215 ST', from: 1987, to: 1987, id: 3020 }, { bike: 'Terra Runner', from: 1987, to: 1987, id: 3020 }, { bike: 'Trail Runner', from: 1987, to: 1987, id: 3020 }, { bike: 'Valley Runner', from: 1987, to: 1987, id: 3020 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 3090 }, { bike: 'Omnium', from: 1987, to: 1987, id: 3090 }, { bike: '912', from: 1987, to: 1987, id: 3090 }, { bike: '1000', from: 1987, to: 1987, id: 3090 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 3099 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 3099 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 3099 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 3099 }, { bike: 'Team Miyata', from: 1985, to: 1985, id: 3099 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 3105 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'tange ritzy italian size': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 3150 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex italian size w plastic cover': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 3105 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex italian size': [{ bike: '912', from: 1981, to: 1981, id: 3089 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex alloy italian size': [{ bike: 'Pro Miyata', from: 1981, to: 1981, id: 3089 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex italian size': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 3105 }, { bike: 'Team Miyata', from: 1981, to: 1981, id: 3105 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'tioga expert cr': [{ from: 1993, to: 1993, id: 10839 }], // 1993 Bianchi: Tioga MTB Expert CR (Tioga 1992 catalogue, 10839 year_to 1992 -> 1993)
    // 2026-11-02 headset pass (judgement calls).
    'shimano deore ii': [{ from: 1989, to: 1989, id: 7228 }], // 1989 Raleigh Appalachian: HP-MT60, Deore (no MT62 headset row; the Deore II brochure uses MT60 codes, as the pedals)
    'shimano b 10': [{ from: 1986, to: 1986, id: 3114 }], // 1986 Peugeot PSV 10 M: read as Stronglight B10 (1982-86), the Peugeot headset; "Shimano" taken as a misprint
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace sealed': [{ from: 1986, to: 1986, id: 3099 }], // HP-7400
    'shimano new 600 ex sealed': [{ from: 1986, to: 1986, id: 3090 }], // HP-6207
    'shimano new 600ex sealed': [{ from: 1986, to: 1986, id: 3090 }], // HP-6207
    'tange ma60 sealed': [{ from: 1986, to: 1986, id: 3144 }], // MA-60
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano a450': [{ from: 1988, to: 1989, id: 3106 }], // Elix / Strada: HP-A450, Exage Sport
    'shimano deore': [{ from: 1988, to: 1989, id: 7228 }], // 1989 Randonneur: HP-MT60, Deore
    'shimano deore xt ii': 7227, // Avanti: HP-M730 (the only XT headset dated 1989; no M732 row)
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano santé': [{ from: 1988, to: 1989, id: 3107 }], // Record Ace Moderne: HP-5000
    'shimano 600 ultegra alloy': 3087, // Road Ace Select: HP-6400
    'exage a450': 3106, // Corsa: HP-A450, Exage Sport
    'shimano 6400 ultegra': [{ from: 1989, to: 1989, id: 3087 }], // 1989 Peugeot (FR) Galibier: HP-6400
    'shimano sport lx a 452': [{ from: 1989, to: 1989, id: 3106 }], // 1989 Peugeot (FR) Aspin: HP-A450, Exage Sport (printed "A 452")
    'strong light a9h': [{ from: 1989, to: 1989, id: 3112 }], // 1989 Peugeot (FR) Savoie: as 'stronglight a9h' (1987 FR)
    'strong light a9': [{ from: 1989, to: 1989, id: 3112 }], // 1989 Peugeot (FR) Cyclo: as 'stronglight a9h'
    'shimano exage sport lx': [{ from: 1988, to: 1989, id: 3106 }], // 1989 Peugeot (NL): HP-A450, Exage Sport
    'shimano new 600': [{ from: 1987, to: 1987, id: 3090 }], // 1988 Peugeot (FR) PX SIS / PG SIS: HP-6207, New 600EX
    'a9 sealed stronglight': 3112, // 1987 Peugeot (US) Galaxie: Stronglight A9, as 'stronglight a9' (// linkCoverage pass 2026-10-30)
    'shimano 6400': [{ from: 1988, to: 1994, id: 3087 }], // 1988 Peugeot (FR) Puymorens: HP-6400
    'stronglight a9h': 3112, // 1988 Peugeot (FR) table: A9 H(eadset), as 'stronglight a9'
    // The Battaglin catalogue photos and tables do not distinguish 600180 from 500AA.
    'gipiemme cronospecial': [
      { bike: "Giro d'Italia", from: 1982, to: 1982, id: null },
      { bike: 'Arena', from: 1982, to: 1982, id: null },
      { bike: 'Alessandro', from: 1982, to: 1982, id: null },
      { bike: 'Vuelta', from: 1982, to: 1982, id: null },
      { from: 1982, to: 1988, id: 9137 },
    ],
    'gipiemme pista special': [{ from: 1980, to: 1988, id: 3008 }], // Special (Pista)
    'ofmega gran premio': 9160, // 1987 Bianchi Pista: Ofmega 8100, Gran Premio (row dated 1979-85)
    'spidel d8': 3117, // 1980 Peugeot PRO 10: Stronglight D8 Extra Leger (row dated 1981-83, as the 1979 S7 pick)
    'spidel d 8': 3117, // 1981 Peugeot PRO 10
    'stronglight a9 alloy': 3112, // 1986 Peugeot (US) table: as 'stronglight a9'
    'stronglight a9': [{"bike":"Spécial Pro","from":1985,"to":1985,"id":null}, {id: 3112}], // 1984 Peugeot: Stronglight A9 (France on locknut, 1984-85); the Spidel-locknut 3113 is the Spidel-badged one
    'stronglight b 10': 3114, // 1986 Peugeot (FR) table PGN 10 M / GOLD
    'stronglight a 9': 3112, // 1986 Peugeot (FR) table PY 10 M / PRO 10 / PY 10 FC
    'stronglight b10': 3114, // 1984 Peugeot PSV 10 L / PS 10 L: Stronglight B10 (1984-86)
    'spidel 57': 3123, // 1982 Peugeot PY 10 S: table prints "Spidel 57", read as the Stronglight S7.
    'stronglight d6 titanium': [{ from: 1977, to: 1980, id: 3116 }], // 1978 Peugeot (NL) PY 10 CP: D6 Extra Leger
    'stronglight v4 competition': [{ from: 1960, to: 1982, id: 3125 }], // 1978 Peugeot (NL) PX 10 LE: V4 later version
    'stronglight d 6 titanium': [{ from: 1977, to: 1977, id: 3116 }], // 1977 Peugeot (DE) PY 10/CP: D6 Extra Leger (1977-80)
    'tange cma60': [{ from: 1983, to: 1987, id: 3144 }], // 1983-87 Raleigh: Tange MA-60 (undated); a judgement by the user 2026-10-20, CMA60 taken as the MA-60 headset
    'tange cma 60': [{ from: 1983, to: 1987, id: 3144 }],
    // Same part as an already-linked sibling, with a qualifier only (2026-10-20 near-match audit).
    'tange mtb 225 fully sealed': 3154, // 1987 Raleigh Maverick 18 Pro; as "Tange MTB 225" on the Randonneur 18
    'tange fl 225 sealed headset': 3154, // 1985 Raleigh Crested Butte: FL-225 read as the MTB-225 Levin, as 1987
    // Judgement calls 2026-10-30: the sealed Levin on the same Raleigh MTB / ATB-touring range (LV-11 is the loose-ball road Levin).
    'tange levin sealed': [{ bike: '1000', from: 1985, to: 1985, id: null }, { from: 1985, to: 1987, id: 3154 }], // 1986 Raleigh Crested Butte / Portage
    'tange sealed headset': [{ from: 1985, to: 1987, id: 3154 }], // 1985 Raleigh Portage
    // 1981 Kalkhoff Amateur / 1983-84 Raleigh Competition 12: Tange Seiki LV-11, Levin (1980-2000).
    'tange new levin': [{ from: 1980, to: 2000, id: 3152 }],
    'tange nl': [{ from: 1980, to: 2000, id: 3152 }],
    'shimano 600 alloy': [{ from: 1983, to: 1987, id: 3090 }], // 1986 Raleigh Prestige / Competition; as the bare 'shimano 600' headset range (HP-6207 600EX)
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano new 105': [{ from: 1987, to: 1987, id: 3083 }, { from: 1988, to: 1988, id: 3083 }], // Competition / Triathlon headset: HP-1050 105
    'shimano 600ex light alloy sealed mechanism': [{ from: 1987, to: 1987, id: 3090 }], // Road Ace: HP-6207 600EX (1983-87)
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano deore xt': [{ bike: 'Signature 2', from: 1990, to: 1990, id: null }, { from: 1988, to: 1989, id: 7227 }, { from: 1990, to: 1993, id: 7579 }], // 1989 Peugeot (NL) Europe Express: HP-M730; HP-M735 / M737
    'shimano r500': [{ from: 1990, to: 1993, id: 7569 }], // HP-R500
    'ritchey logic': [{ from: 1990, to: 1992, id: 3078 }], // Ritchey Logic Headset
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'campagnolo record strada': 2963, // Campagnolo 1039, Record Strada
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'shimano 600 ex with aero cover': 3090, // Road Ace: Shimano HP-6207, 600EX (1983-87)
    // 1979 Colnago: "sterzo Colnago superleggero" = the alloy Colnago headset; the steel one is the "record" row.
    'colnago superlight': 2981, // Colnago ("super record", alu)
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'campagnolo strada': 2963, // Team Replica: Campagnolo 1039, Record Strada
    'tange ma60': 3144, // Record Sprint / Zenith: Tange MA-60
    // 1983 Bianchi. A later Campagnolo pass added the A0D0P (1987-91) row, making bare Record Pista ambiguous.
    'campagnolo record pista': [{ to: 1985, id: 2966 }, { from: 1987, id: 7024 }], // 1040 to 1985; A0D0P from 1987
    'campagnolo veloce': 2970, // 1993 Bianchi: Campagnolo HS-01VL, Veloce (part-number retitle)
    'shimano 600': [{ from: 1983, to: 1987, id: 3090 }], // 1987 Bianchi: Shimano HP-6207, 600EX
    campagnolo: null, // brand alone does not identify a headset model
    'stronglight competition': 3125, // Stronglight V4 Competition (later version, octagonal locknut), the only V4 in Stronglight catalogue no. 22 (c.1974); period maker evidence, 2026-12-04. Was the 1950-60 earlier version until the 1970 Peugeot pass
    // 1981 Kalkhoff (ambiguous with the Super Record Pista row).
    'campagnolo super record': 2968, // Campagnolo 4041, Super Record
    // 1983 Bianchi. Bare "Nuovo Record" substring-hits the Alleggerita
    // variant; the standard NR headset is the 1039.
    'campagnolo nuovo record': [{ bike: "PX CA W 'Dolomites'", from: 1988, to: 1988, id: 2963 }, { to: 1959, id: 2959 }, { from: 1960, to: 1987, id: 2963 }], // 1039 Record Strada from 1960 (1983 Bianchi Tipo Corsa); the 1988 Peugeot W-edition Dolomites keeps its reviewed link
    'campagnolo gran sport': 2951, // Campagnolo 1040/A, Gran Sport
    'gipiemme pista': 3008, // Gipiemme Special (Pista)
    // 1987 Bianchi. Bare "C Record" substring-hits the Century Finish variant.
    'campagnolo c record': 2954, // Campagnolo 304/104, C-Record
    'gipiemme cronosprint': 3007, // Gipiemme Crono Sprint
    'shimano 105': [{ to: 1989, id: 3083 }, { from: 1990, id: 3086 }], // HP-1050 / HP-1055 105SC
    'shimano dura ace': [{ bike: 'Team Pista', from: 1985, to: 1985, id: null }, { bike: '1200', from: 1979, to: 1979, id: 3098 }, { from: 1984, to: 1993, id: 3099 }, { from: 1994, id: 3100 }], // HP-7400 / HP-7410
    // 1993 Bianchi.
    // 1975 Motobecane / later catalogues. Without this the only substring hit is the Record Pista #1040 track headset.
    'campagnolo record': [{ to: 1959, id: 2959 }, { from: 1960, to: 1985, id: 2963 }, { from: 1990, id: 2964 }], // 1039 / 1039 Record Strada / HS-01RE
    'campagnolo chorus': 2956, // Campagnolo 704/101, Chorus
    'shimano ultegra': 3087, // Shimano HP-6400, 600 Ultegra
    'suntour xc comp': 8045, // SunTour HS-ST00-J / -I (XC-Comp headset per the 1992 system chart)
    'tange cd sealed': 3155, // Tange Levin CD
    // 1979 Peugeot (French catalogue).
    'spidel s7 competition': 3123, // 1979 Peugeot: model-name identification, date supported by prior transcription.
    // Headset link pass 2026-10-26 (from /linkCoverage).
    'tange cd': 3155, // 1990 Bianchi Alfana / Virata: Tange Levin CD, as the 1993 'tange cd sealed'
    'hatta "vesta" sealed steel cp': 3020, // 1986 Raleigh Elkhorn: Hatta Vesta, as the 1990 Bianchi "Hatta Vesta"
    'hatta steel cp sealed': null, // no model printed (2026-11-30)
    'campagnolo sport': [{ from: 1971, to: 1985, id: 2951 }], // 1978 Bianchi Campione del Mondo CX: 1040/A Gran Sport ("sold as the Sport head set")
    // 1989 Bianchi US catalogue (gringineer scans).
    "campagnolo croce d'aune": [{ from: 1989, to: 1989, id: 7028 }, { bike: "C977 Record Max", from: 1991, to: 1991, id: 7028 }], // C0D0, Croce d'Aune
    'hatta vesta alloy': [{ from: 1989, to: 1989, id: 3020 }], // as bare "Hatta Vesta"
  },
  'Bottom Brackets': {
    // Ofmega 7000 is shared by both groups; 94 consolidated into 88 (Performance 1985-86 review).
    'ofmega competizione': [{ from: 1979, to: 1986, id: 88 }],
    'ofmega super competizione': [{ from: 1979, to: 1986, id: 88 }],
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 30 }], // Bottecchia US III: Nuovo Record Strada.
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'campagnolo record': [{ from: 1967, to: 1988, id: 30 }], // Super-Leggera: 'movimento Record' -> 1046/a Nuovo Record (Strada)
    // 1973 Zeus. Bare 'Zeus Criterium' row 186 was merged into 188 (Zeus catalogue 102 dedupe, 2026-10-04).
    'zeus criterium (e)': 188, // Zeus Ref.33, Criterium
    // 1981 Kalkhoff. Bare substring hits the titanium 1st-gen row; the
    // period part is the second-gen 4031.
    'campagnolo super record': 43, // Campagnolo 4031, Super Record (Second Gen)
    'dura ace ex 42 53': 136, // Legacy combined wording. The 1981 Kalkhoff Dyna-Drive fitment below uses BB-7500.
    'dura ace ex': [{ bike: 'Professional 11 S', from: 1981, to: 1981, id: 134 }, { id: undefined }],
    // 2026-11-02 bottom bracket pass. 1981 Kalkhoff Professional 10 S: no BB-6300 exists; FC-6300 (1787) ran on BB-6200 parts.
    'shimano 600 ax': [{ from: 1981, to: 1984, id: 126 }], // Shimano GB-210 / BB-6200, 600EX
  },
  Cranksets: {
    'campagnolo c record road crankset concealed fifth chainring fixing': [{ bike: 'C-4 Project', from: 1988, to: 1988, id: null }], // The photo identifies the crank family; the arm logo is indistinct.
    // Miyata 912: Shimano lists FC-6200 as LD with both 39T and 42T inner rings.
    'shimano 600exld 52x42 teeth 170mm alloy cranks': [{ bike: '912', from: 1979, to: 1979, id: 1793 }, { id: undefined }],
    'shimano 600 ex ld type alloy 52 x 42 teeth 170mm cranks': [{ bike: '912', from: 1982, to: 1982, id: 1793 }, { id: undefined }],
    'shimano 600ex ld 52 x 42 teeth': [{ bike: '912', from: 1983, to: 1983, id: 1793 }, { id: undefined }],
    'shimano 600exld 52x42 teeth 170mm cranks alloy': [{ bike: '912', from: 1980, to: 1980, id: 1793 }, { id: undefined }], // 1980 Miyata: FC-6200 LD.
    'sakae silstar 5dxc 52x40 teeth 165mm cranks (for 19 1 2" 21") 170mm cranks (for 23" 25")': [{ bike: '110', from: 1980, to: 1980, id: 12920 }, { id: undefined }], // 1980 Miyata and Sakae P-5: SNS-5DXC.
    'sakae silstar 5dxc 52x40 teeth 165mm cranks': [{ bike: '110L', from: 1980, to: 1980, id: 12920 }, { id: undefined }],
    'alloy 42 52t 170 mm cranks': [...mbk1991Links(mbk1991SuperSprints, 8011), { id: undefined }], // SunTour RT catalogue and MBK portraits
    // MBK 1988 portrait and specification table; see known-catalogs/motobecane.md.
    'shimano new 600 ex biopace 42 52': [...mbk1988Links(['C656 Super Record II'], 1799), { id: undefined }],
    'aris new success 42 52': [...mbk1988Links(['C659 Super Record'], 12434), { id: undefined }],
    'aris rival 42 52 interchangeable bottom bracket cartridge': [...mbk1988Links(['C757 Prolight'], 1731), { id: undefined }],
    'bio strong 28 38 48': [...mbk1988Links(['MT40 Ranger Hi-Tech'], 8803), { id: undefined }],
    // 1986 Falcon models. Keep the wording from the bike catalogue.
    'sr sac 100 42 52t x 170 alloy cotterless': [
      { bike: 'Triathlon Competitor 12', from: 1986, to: 1986, id: null },
      { id: undefined },
    ],
    'sr sac t310 30 40 50t x 170 triple alloy': [
      { bike: 'Cotswold', from: 1986, to: 1986, id: null },
      { id: undefined },
    ],
    'sr fx t310 28 38 48t x 170 triple': [
      { bike: 'K2', from: 1986, to: 1986, id: 12907 },
      { id: undefined },
    ],
    'sugino al wb 40 50t x 170 alloy cotterless': [
      { bike: 'Oxford', from: 1986, to: 1986, id: null },
      { id: undefined },
    ],
    'sugino tvp 28 38 48t x 170 triple': [
      { bike: 'Everest', from: 1986, to: 1986, id: 1970 },
      { id: undefined },
    ], // Provisional VP triple identification.
    'shimano al 11': [
      { bike: 'Super Mountain Bike', from: 1986, to: 1986, id: 1797 }, // Colnago photo: FC-6206 Biopace triple.
      { bike: 'Super Mountain Bike', from: 1987, to: 1987, id: 1776 }, // Colnago photo: provisional FC-B124 Biopace triple.
      { id: undefined },
    ],
    'shimano al 11 sis': [
      { bike: 'Master Mountainbike AL 11 SIS', from: 1988, to: 1988, id: 1776 }, // Colnago p. 27 photo: provisional FC-B124.
      { id: undefined },
    ],
    'suntour xcu 48 38 28t powering': [{ bike: 'Ocelot', from: 1991, to: 1991, id: 8005 }], // 1991 Bianchi: CW-XU00 inferred from group and gearing.
    'suntour xce 48 38 28t powering': [{ bike: 'Ibex', from: 1991, to: 1991, id: 2002 }],
    'suntour xct 48 38 28t powering': [{ bike: 'Nyala', from: 1991, to: 1991, id: 8004 }],
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'campagnolo record 53 42t century finish': [{ bike: 'Proto', from: 1991, to: 1991, id: 1481 }],
    'suntour xc pro grease guard 46 36 24t powering ninja': [{ bike: 'Equinox', from: 1991, to: 1991, id: 1998 }, { bike: 'Grizzly', from: 1991, to: 1991, id: 1998 }],
    'suntour xc comp 46 36 24t powering ninja': [{ bike: 'Axis', from: 1991, to: 1991, id: 7999 }],
    'suntour x 1 48 38 28t powering': [{ bike: 'Volpe', from: 1991, to: 1991, id: 8000 }], // SunTour 1991 p. 12: CW-X101.
    'shimano ultegra 53 42t superglide': [{ bike: 'Virata', from: 1991, to: 1991, id: 1790 }],
    'shimano 105 sc 52 42t superglide': [{ bike: 'Alfana', from: 1991, to: 1991, id: 1782 }],
    'shimano deore lx 48 38 28t superglide': [{ bike: 'Eros', from: 1991, to: 1991, id: 1807 }],
    'shimano deore lx 46 36 24t superglide': [{ bike: 'Osprey', from: 1991, to: 1991, id: 1807 }],
    'shimano exage 400ex 52 42t': [{ bike: 'Forza', from: 1991, to: 1991, id: 7576 }],
    'shimano exage 300ex 52 42t': [{ bike: 'Premio', from: 1991, to: 1991, id: 1830 }],
    'shimano deore dx 46 36 24t superglide': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 1809 }],
    'suntour xc ltd 46 36 24t powering ninja': [{ bike: 'Sika', from: 1991, to: 1991, id: 1997 }],
    'sugino mighty 46 36 26t': [{ bike: 'Grizzly', from: 1993, to: 1993, id: 8912 }], // Mighty XP family inferred from period catalogue evidence.
    // Approved and applied, 2026-11-21: Peugeot 1988 p.20 names a 99 on TM 9 G.
    // Stronglight no.27 (Aug 1982), p.7, supplies the separate Serie Tandem 99
    // configuration (pedal threading / relay rings), not the ordinary 99 1906.
    'stronglight 99 dural 42x52': [{ bike: 'TM 9 G', from: 1987, to: 1987, id: 12225 }],
    // Peugeot original coded Solida fitments; 5171 and 5271 share BCD, not an established alias.
    // Evidence and specimen limits: known-catalogs/solida.md.
    'solida 5171 dural 42 x 52t': [{ bike: 'PH 11', from: 1984, to: 1984, id: 12207 }],
    'solida 5271 dural 40 x 50t': [{ bike: 'PH 10 LS', from: 1984, to: 1984, id: 12208 }],
    'solida 5271 40 x 52t': [
      { bike: 'PH 11 Avance', from: 1984, to: 1984, id: 12208 },
      { bike: 'PH 10 LS Competition', from: 1984, to: 1984, id: 12208 },
      { bike: 'PH 10 L Criterium', from: 1984, to: 1984, id: 12208 },
    ],
    'solida 5271 alloy 42 x 52t': [
      { bike: 'P 6 Iseran', from: 1986, to: 1986, id: 12208 },
      { bike: 'P 16 Iseran', from: 1986, to: 1986, id: 12208 },
    ],
    'solida 5271 42x52': [
      { bike: "PE 10D W 'Aubisque'", from: 1988, to: 1988, id: 12208 },
      { bike: "PE 10L W 'Aubisque'", from: 1988, to: 1988, id: 12208 },
    ],
    'solida 5271 dural 42x52': [{ bike: "PE 10 LS 'Aubisque'", from: 1987, to: 1987, id: 12208 }],
    'solida 5271 alloy cranks 42x52': [{ bike: 'Avoriaz', from: 1989, to: 1989, id: 12208 }],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "campagnolo croce d'aune alloy 42 52t 170 mm cranks": [{ bike: "C977 Record Max", from: 1991, to: 1991, id: 1489 }],
    "shimano 1055 alloy 42 52t 170 mm cranks": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: 1782 }],
    "shimano 300 ex 40 52t biopace 170 mm cranks": [{ bike: "C207 Trainer", from: 1991, to: 1991, id: 1830 }, { bike: "C207D Trainer", from: 1991, to: 1991, id: 1830 }],
    "shimano rx 100 42 52t alloy biopace 170 mm cranks": [{ bike: "C227 Mirage", from: 1991, to: 1991, id: 1838 }],
    'shimano 105 sis': [{ bike: 'Prologo', from: 1987, to: 1987, id: 1778 }, { bike: 'Dolomite', from: 1987, to: 1987, id: 1778 }, { bike: 'Piccolo', from: 1987, to: 1987, id: 1778 }], // c.1987 Pinarello: 1050-series group; existing period row
    'campagnolo nuovo record with super record chainrings': [{ bike: 'Treviso N.R.', from: 1985, to: 1985, id: 1496 }],
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 1509 }],
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: 1509 }],
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: null }],
    'campagnolo record con freni e particolari super record': null, // c.1979 Pinarello Record Special: unspecified mixed-group details.

    'shimano new 105 42 52': [{ from: 1988, to: 1988, id: 1778 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. FC-1050, 105 (1986-89).
    'shimano new 105 biopace 42 52': [{ from: 1988, to: 1988, id: 1778 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Le Champion: FC-1050 Biopace; no separate Biopace FC-1050 row.
    'nervar 3023 30 40 50': [{ from: 1988, to: 1988, id: 10983 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Mirage 18: Nervar 3023 triple.
    'shimano deore xt 28 38 48': [{ from: 1988, to: 1988, id: 1810 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Tracker: FC-M730 triple.
    "shimano 105 new double 42 x 52t": [{ bike: "C153S Jubilé Sport", from: 1986, to: 1986, id: 1778 }], // German 1986 p.13 New 105; Shimano Aug 1986 scan 17: FC-1050, 42/52T option.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "campagnolo triumph": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":1515}],
    'stronglight 200': [
      { bike: 'C502 Le Champion', from: 1986, to: 1986, id: 11312 },
      { bike: 'JO392 Triathlon Olympique', from: 1986, to: 1987, id: 11312 }, // Provisional standard ST200D, based on the plain 200 wording.
    ],
    "stronglight 100; lm 3 fach kettenblatt 30 40 50 zähne": [{"bike":"EGT40 Grand Touring","from":1986,"to":1986,"id":11311}],
    "stronglight 100; alloy triple chainrings 30 40 50t": [{"bike":"EGT40 Grand Touring","from":1986,"to":1986,"id":11311}], // English translation of the same reviewed fitment.
    "nervar 2010 chromed double 40 x 52t": [{"bike":"BC121 Nomade","from":1986,"to":1986,"id":10984}],
    "nervar 2010 40 52 dents; matte chrome (portrait)": [{"bike":"BC121","from":1985,"to":1985,"id":10984}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "nervar 2011 42 52 dents": [{"bike":"C221","from":1985,"to":1985,"id":10984}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "nervar 2023 triple plateaux 30 40 50 dents": [{"bike":"C231","from":1985,"to":1985,"id":10982}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "nervar 3020 40 52 dents": [{"bike":"C441","from":1985,"to":1985,"id":10981},{"bike":"C331","from":1985,"to":1985,"id":10981}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "stronglight 107 sp": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":1883}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "campagnolo triomphe 170mm forged alloy 42x53t chain ring": [{"bike":"Grand Record","from":1985,"to":1985,"id":1515}], // 1985 Motobecane general catalogue p.6; brand notes.
    "sn5dx alloy cotterless 42x52 alloy chainwheel with built in alloy chain guard (table); shimano marked crank in portrait": [{"bike":"Mirage","from":1983,"to":1983,"id":null}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "nervar 3020 forged alloy cotterless crank 42x52 alloy chainwheel": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":10981},{"bike":"Mirage Sport","from":1983,"to":1983,"id":10981}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "adamas ax aerodynamic cotterless alloy crank 42x52 alloy chainwheel": [{"bike":"Profil","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "stronglight 99 forged alloy cotterless crank 36x47x52 alloy chainwheel": [{"bike":"Grand Touring","from":1983,"to":1983,"id":1906},{"bike":"Grand Touring","from":1982,"to":1982,"id":1906}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo super record 42x53 chainwheel forged alloy": [{"bike":"Le Champion","from":1983,"to":1983,"id":1509},{"bike":"Le Champion","from":1982,"to":1982,"id":1509}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo super record 4030 42x53": [{"bike":"Team Champion","from":1981,"to":1981,"id":1509}], // 1981 Motobecane US, pp.14-15; brand notes.
    "shimano 600ex 40x52 cotterless": [{"bike":"Grand Record","from":1981,"to":1981,"id":1793}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "shimano600ex 40x52 alloy cotterless chainwheel": [{"bike":"Grand Record","from":1980,"to":1980,"id":1793}],
    "campagnolo super record4030 42x53 cotterless chainwheel": [{"bike":"Team Champion","from":1980,"to":1980,"id":1509}],
    "campagnolo grand sport 42x52 cotterless chainwheel": [{"bike":"Le Champion","from":1980,"to":1980,"id":null}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "shimano 400 selecta b 39x52 double chainwheel alloy chain guard": [{"bike":"Nomade Sprint","from":1979,"to":1979,"id":7500}],
    "shimano 600 ex 40x52 double chainwheel": [{"bike":"Grand Record","from":1979,"to":1979,"id":1793}],
    "campagnolo 4030 super record 42x53 double chainwheel": [{"bike":"Team Champion","from":1979,"to":1979,"id":1509}],
    "campagnolo gran sport 42x53 double chainwheel": [{"bike":"Le Champion","from":1979,"to":1979,"id":null}],
    "campagnolo record 42x53 with guard": [{"bike":"Le Champion","from":1977,"to":1977,"id":1496},{"bike":"Team Champion","from":1977,"to":1977,"id":1496}], // c.1977 Motobecane US, specifications pp.10-11.
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 1496 }], // Bottecchia US III: road Nuovo Record, contemporary 1049 v4.
    'campagnolo record cotterless chainwheel & cranks': [
      { bike: 'Eddy Merckx Competition Model 100', from: 1973, to: 1973, id: 1496 },
      { bike: 'Eddy Merckx Super Competition Model 102', from: 1973, to: 1973, id: 1496 },
    ], // Explicit Record road double with Nuovo Record gearing; not the unnamed cotterless sets.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'campagnolo 4030 42 x 53': [{ from: 1978, to: 1978, id: 1509 }],
    'stronglight 105b 42 x 53 interchangeable': [{ from: 1978, to: 1978, id: 1880 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "campagnolo super record 42x53": [{ bike: "Le Champion", from: 1984, to: 1984, id: 1509 }],
    "stronglight 99 34x47x52": [{ bike: "Grand Touring", from: 1984, to: 1984, id: null }],
    // Panasonic USA 1985-89 fitment rows (2026-11-16, sources 417-421); see known-catalogs/panasonic.md.
    'sugino tgt 50x40x28 teeth sealed bb chromoly axle': 1967, // GT (TGT) triple; 11336 consolidated into 1967, see known-catalogs/panasonic.md.
    'sugino tgt 52x44x28 teeth': 1967,
    'sugino tgt lp 52x44x28 teeth sealed bb': null, // 1985 Miyata 610 TGT-LP: LP/plain-TGT identity unproven; reviewed decision in known-catalogs/panasonic.md
    'sr sac 310 42 52t x 170 alloy cotterless': null,
    'sr sac 310 forged alloy outer ring 52 40': null,
    'sr sac 310 one piece alloy with alloy outer ring 170mm 52 40': null,
    'sr sac 310 one piece alloy with alloy rings 170mm 52 40': null,
    'sr sac 310 one piece forged': null,
    'sr sac 310 36 50t x 170 alloy cotterless': null,
    'sr sxc t310 48 38 28': null,
    'sr sxc t310 48 38 28t': null,
    'sr sxc 310 52 42': null,
    'sr ctc 532 52 42': null,
    'sr ctc 5sg 52x42 teeth': null,
    'sr cxc 300 50x36 teeth': null,
    'sr cxc 300 52x42 teeth': null,
    'sr ctc680 40x52t 170mm': null,
    'shimano fc b124 bio pace 48 38 28 tange fr s sealed': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 1776 }, { bike: 'Trail Runner', from: 1987, to: 1987, id: 1776 }, { bike: '615 GT', from: 1987, to: 1987, id: 1776 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore xt bio pace 48 38 28 new 600ex sealed': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 1810 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano fc b126 bio pace tange fr s sealed': [{ bike: '512', from: 1987, to: 1987, id: 7560 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 105 bio pace 52 42 tange fr s sealed': [{ bike: '712', from: 1987, to: 1987, id: 1778 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex bio pace gmg 52 42': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 1799 }, { bike: 'Omnium', from: 1987, to: 1987, id: 1799 }, { bike: '912', from: 1987, to: 1987, id: 1799 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace 53 42': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 1819 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 1819 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 1819 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 1819 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctc 5dx 52 x 42 teeth': [{ bike: '100', from: 1983, to: 1983, id: 8205 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctc 5drg2 52 x 42 teeth': [{ bike: '110', from: 1983, to: 1983, id: 8200 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctc 5drg2 52 x 47 x 36 teeth': [{ bike: '210', from: 1983, to: 1983, id: 8200 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ct 5tg 52 x 47 x 32 teeth': [{ bike: '610', from: 1983, to: 1983, id: 8252 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr super apex 5tg 52 x 47 x 34 teeth': [{ bike: '1000', from: 1983, to: 1983, id: 1757 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ct 5lael 52 x 42 teeth': [{ bike: '710', from: 1983, to: 1983, id: 8250 }, { bike: '310', from: 1983, to: 1983, id: 8250 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr aerox 5la 52 x 42 teeth': [{ bike: '1200', from: 1983, to: 1983, id: 1735 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino mighty aero 52 x 42 teeth': [{ bike: 'Pro Miyata', from: 1983, to: 1983, id: 1925 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dura ace ax 52 x 42 teeth': [{ bike: 'Aero Miyata', from: 1983, to: 1983, id: 1826 }, { bike: 'Team Miyata', from: 1983, to: 1983, id: 1826 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino vt 50x36 teeth sealed bb chromoly axle': [{ bike: 'Street Runner', from: 1985, to: 1985, id: null }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino astron track 50 teeth': [{ bike: 'Pista', from: 1985, to: 1985, id: 11151 }, { id: 11151 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino gs lp 52x42 teeth': [{ bike: '710', from: 1985, to: 1985, id: null }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex 52x42 teeth sealed bb': [{ bike: '912', from: 1985, to: 1985, id: 1798 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour superbe pro 53x42 teeth': [{ bike: 'Pro Miyata', from: 1985, to: 1985, id: 1991 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace 53x42 teeth': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 1819 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino gt 48x40x34 teeth sealed': [{ bike: 'Terra Runner', from: 1984, to: 1984, id: 1967 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex 52x42 teeth sealed': [{ bike: '912', from: 1984, to: 1984, id: 1798 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino mighty aero 52x42 teeth': [{ bike: 'Pro Miyata', from: 1984, to: 1984, id: 1925 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'campagnolo super record 53x42 teeth': [{ bike: 'Team Miyata-SL', from: 1984, to: 1984, id: 1509 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom 5tg alloy 52x47x34 teeth 165mm (19 1 2" 21" frames) & 170mm (23" 25") alloy cranks': [{ bike: '610', from: 1982, to: 1982, id: 8252 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr super apex 5tg 52x47x34 teeth with 170mm one piece forged alloy cranks & arms': [{ bike: '1000', from: 1982, to: 1982, id: 1757 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom 5rg alloy 52x42 teeth 165mm (19 1 2" 21" frames) & 170mm (22" 23" 25") alloy cranks': [{ bike: '310', from: 1982, to: 1982, id: 8251 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom 5la el alloy 52x42 teeth 165mm (19 1 2" 21" frames) & 170mm (23" 25") alloy cranks': [{ bike: '710', from: 1982, to: 1982, id: 8250 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr aerox 5la 52x42 teeth 170mm forged alloy cranks (165mm for 500 540mm frames)': [{ bike: '1200', from: 1982, to: 1982, id: 1735 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino mighty aero 52x42 teeth 170mm cranks': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 1925 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax anodized alloy 52x42 teeth 165mm (for 520 540mm frames) 170mm (for 560 630mm) cranks': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 1826 }, { bike: 'Aero Miyata', from: 1982, to: 1982, id: 1826 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr super apex 5tg 52 x 47 x 34 teeth with 170mm one piece forged alloy cranks & arms': [{ bike: '1000', from: 1981, to: 1981, id: 1757 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr si 5drg ah 165mm (19 1 2" 21" frames) & 170mm (23" 25") alloy cranks': [{ bike: '310', from: 1981, to: 1981, id: 7876 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom 5rg alloy 52 x 47 x 36 teeth 165mm (19 1 2" 21" frames) & 170mm (23" 25") alloy crank': [{ bike: '610', from: 1981, to: 1981, id: 8251 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom 5rg alloy 52 x 39 teeth 165mm (19 1 2" 21" frames) & 170mm (23" 25") alloy cranks': [{ bike: '710', from: 1981, to: 1981, id: 8251 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex ld type alloy 52 x 39 teeth 170mm cranks': [{ bike: '912', from: 1981, to: 1981, id: 1793 }], // 1981 Miyata: FC-6200 LD.
    'shimano 600 ax (dd) 53 x 42 teeth 170mm cranks': [{ bike: 'Pro Miyata', from: 1981, to: 1981, id: 1787 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax (dd) anodized alloy 53 x 42 teeth with 170mm cranks': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 1826 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sakae silstar 5sd ii ah 52x40 teeth with alloy chain guard 165mm cranks (for 19 1 2" 21") 170mm cranks (for 23" 25" 27")': [{ bike: '400', from: 1979, to: 1979, id: 7878 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae apex 5sd ii ah 52x40 teeth with alloy chain guard 165mm cranks (for 19 1 2" 21") 170mm cranks (for 23" 25" 27")': [{ bike: '600', from: 1979, to: 1979, id: 7875 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae silstar 5drg ah 52x42 teeth 165mm cranks (for 19 1 2" 21") 170mm cranks (for 23" 25")': [{ bike: '710', from: 1980, to: 1980, id: 7876 }, { bike: '310', from: 1980, to: 1980, id: 7876 }, { bike: '710', from: 1979, to: 1979, id: 7876 }, { bike: '310', from: 1979, to: 1979, id: 7876 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae apex 5rg ii 52x40 teeth 165mm cranks (for 19 1 2" 21") 170mm cranks (for 23" 25")': [{ bike: '800', from: 1979, to: 1979, id: 7874 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae super apex 5tg 52x47x34 teeth with 170mm forged alloy cranks': [{ bike: '1000', from: 1980, to: 1980, id: 1757 }, { bike: '1000', from: 1979, to: 1979, id: 1757 }], // 1979 Miyata: printed component; see catalogue review notes.
    'shimano dura ace extra 52x42 teeth 165mm cranks (for 54 56) 170mm cranks (for 58 60)': [
      { bike: '1200', from: 1979, to: 1979, id: 7466 },
      { id: undefined },
    ], // 1979 Miyata: provisional GA-210 with the lightened ring.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'campagnolo stratos': [{ bike: 'Proxima', from: 1994, to: 1994, id: 7073 }], // FC-01ST in the 1994 parts book.
    'campagnolo veloce': [{ from: 1994, to: 1994, id: 7062 }],
    'shimano deore xt': [{ from: 1994, to: 1994, id: 8669 }],
    'shimano stx se': [
      { bike: 'Argento Vivo', from: 1994, to: 1994, id: 12311 }, // 1994 Special Edition plate.
      { from: 1994, to: 1994, id: 1843 },
    ],
    'shimano ultegra': [{ bike: 'Superpiù Ultegra', from: 1991, to: 1991, id: 1789 }, { bike: 'Conic SLX 91 Ultegra', from: 1991, to: 1991, id: 1789 }],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [{ from: 1991, to: 1991, id: 1820 }],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 1820 }],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: 1482 }],
    'campagnolo c record syncro gold plated': [{ from: 1991, to: 1991, id: 1482 }],
    'campagnolo chorus 8v syncro': [{ from: 1991, to: 1991, id: 1487 }],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: 1499 }],
    'campagnolo centaur 8v': [{ from: 1991, to: 1991, id: 1486 }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: 1809 }],
    'shimano deore xt sti': [{ from: 1991, to: 1991, id: 7578 }],
    // 1992 Colnago groups; ring sizes are not printed. Rows cover the
    // contemporary group crank variants, without asserting tooth counts.
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 7578 }],
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 1809 }],
    'shimano deore lx sti': [{ bike: 'De Luxe', from: 1992, to: 1992, id: 1807 }],
    'shimano 400 sti': [{ bike: 'Maxim', from: 1992, to: 1992, id: 7591 }], // FC-M400-SG
    // 2026-11-05 SRC Group 1983 catalogue (data_source 361): 600100 Special road crankset (42/52, 170mm) and 600100/3 Special triple still listed in 1983, so 1595 / 1598 reach 1983.
    'gipiemme special': [{ from: 1982, to: 1983, id: 1595 }], // 1982 Battaglin Giro d'Italia: Special 600100 (Strada)
    'gipiemme triple': [{ from: 1982, to: 1983, id: 1598 }], // 1982 Bianchi Nuovo Touring: Special 600100/3 triple (judgement call: the only Gipiemme triple on sale in 1982-83)
    'gipiemme corsa 42 52 bianchi complete': null, // "Corsa" is not a Gipiemme name; no model identified (2026-11-30)
    'campagnolo chorus': [
      { bike: 'Supercorsa', from: 1994, to: 1994, id: 12891 }, // FC-11CH in the 1994 parts book.
      { to: 1991, id: 1487 }, // Chorus (1988-91).
      { from: 1992, to: 1996, id: 1488 }, // FC-01CH, including 1992 Bianchi (JP).
    ],
    'shimano 600 ultegra 8 speed': 1790, // 1992 Bianchi Virata: FC-6400 (1988-99)
    'shimano 105sc': [{ from: 1990, to: 1992, id: 1782 }, { from: 1993, id: 1783 }], // FC-1055-SG to 1992, FC-1056 from 1993
    'shimano rx100': [{ from: 1989, to: 1993, id: 1838 }], // FC-A550-SG / -BP; FC-A551 (8751) only from 1994
    // 1991 / 1992 Bianchi (JP) catalogues
    'campagnolo c record 53 42t 170 mm': 1482, // C-Record (1987-1994); 1483 is the 1985-86 crank
    'campagnolo croce d\'aune 52 42t 170 mm': 1489,
    'shimano 1055sg 53 42t 170 mm': 1782, // FC-1055-SG
    'shimano ultegra 53 42t 170 mm': 1790, // FC-6400
    'shimano deore lx 48 38 28t sg': 1807, // FC-M550-SG
    'shimano deore xt 46 36 24t sg': 7578, // FC-M730-SG (no FC-M735 row)
    'shimano deore xt 46 36 24t black sg': 7578, // FC-M730-SG, black finish
    'suntour xc ltd 46 36 24t powerring': 1997, // CW-XL00
    'suntour xc pro 46 36 24t powerring': 1998, // CW-XP01
    'ofmega quattro 52 42t 170 mm': 1705, // Ofmega Vantage, Bianchi Quattro version
    'campagnolo': null,
    'steel cottered': null, // 1978 Falcon Black Arrow 74: generic; matcher hit the Raleigh-made Triumph crank (2007)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace 53x42 teeth sealed': [{ from: 1986, to: 1986, id: 1819 }], // FC-7400
    'shimano new 600 ex 52x42 biopace ring': [{ from: 1986, to: 1986, id: 1799 }], // FC-6207-BP, Biopace double
    'shimano new 600 ex 52x42 teeth bio ring sealed': [{ from: 1986, to: 1986, id: 1799 }], // FC-6207-BP, Biopace double
    'shimano new 600ex 50x44x28 teeth bio ring sealed': [{ from: 1986, to: 1986, id: 1797 }], // FC-6206, Biopace triple
    'suntour sprint 53x42 teeth sealed': [{ from: 1986, to: 1986, id: 1987 }], // CW-7500, Sprint
    'sugino vp 50x44x28 teeth': [{ from: 1986, to: 1986, id: 1970 }], // VP (triple), not the plain VP row
    // 1986-88 Peugeot: Peugeot drops the "LX" of Stronglight's mid-80s LX range (c. 1985 brochure: 100 LX, 300 LX,
    // 400 LXT, 200 LX on the cover). "200" = 1889 200 LX; the triples' "100" = 1875 100 LX (ST 100 LXT).
    // The Sept 1986 Stronglight catalogue also lists standard ST200D (11312) / ST100D-T (11311). Only the 1986 US
    // catalogue contrasts wording ("200, deluxe" on the Triathlon vs plain "200, 42 x 52" on Galibier / Ventoux), so
    // that plain wording is the standard 200; the rest stay on LX as undecided (see stronglight.md).
    'stronglight 200 anodised': [{ from: 1986, to: 1988, id: 1889 }],
    'stronglight 200 42 x 52': [{ from: 1986, to: 1986, id: 11312 }],
    'stronglight 200 deluxe 42 x 52': [{ from: 1986, to: 1988, id: 1889 }],
    'stronglight 200 42x52': [{ from: 1986, to: 1988, id: 1889 }],
    'stronglight 200 white 42x52': [{ from: 1986, to: 1988, id: 1889 }],
    'stronglight 200 anodised 42x52': [{ from: 1986, to: 1988, id: 1889 }],
    'stronglight 200 polished 42x52': [{ from: 1986, to: 1988, id: 1889 }],
    'stronglight r 100 30x40x50': [{ from: 1986, to: 1988, id: 1875 }], // 1987 P 513 Vanoise: "R" unexplained
    'stronglight 100 alu 30x40x50': [{ from: 1986, to: 1988, id: 1875 }],
    'stronglight 100 triple 28x38x48': [{ from: 1986, to: 1988, id: 1875 }],
    // 1986 Bianchi (DE catalogue pages): Specialissima X4 (C Record) and Rekord 920 (Victory).
    'campagnolo victory 42 52t': 1516, // Rekord 920: 0355, Victory double
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano santé biopace 52 42t': 1841, // Record Ace Moderne: FC-5000
    'shimano 105 biopace 52 42t': [{ from: 1989, to: 1989, id: 7639 }], // Quadra II: FC-1051-BP
    'shimano 105 biopace 52 42t colour': [{ from: 1989, to: 1989, id: 7639 }], // Delta: as above
    'shimano a452 biopace 52 42t': 1842, // Elix: FC-A452, Sport LX
    'shimano a350 biopace 52 42t': 7622, // Strada: FC-A350, Exage Action
    'shimano m452 biopace 48 38 28': 1836, // Ozark: FC-M452, Mountain LX Biopace-HP triple
    'shimano m350 biopace 48 38 28t': 7195, // Chinook: FC-M350, Exage Trail
    // Touriste: FC-M350, as the Chinook (the bike's derailleurs are the M350 SIS group). 1988 Avanti: FC-MT60, the
    // model page says "Shimano New Deore group set" (as the 1989 Randonneur's Deore Biopace HP).
    // Approved and applied, 2026-11-21: Raleigh 1988 pp.8/11 and 1989 p.12 photographs support FC-B124
    // for Ozark II / Royal (narrow outlined Shimano arm and flat rectangular spider tips), rather
    // than the rounded Exage M450 / M350 arms. This is a visual fitment inference, not a printed code.
    // The 1989 Royal exceeds 1776's current end year; keep that review flag without moving dates.
    'shimano biopace 48 38 28': [{ bike: 'Touriste', from: 1989, to: 1989, id: 7195 }, { bike: 'Avanti', from: 1988, to: 1988, id: 1809 }, { bike: 'Ozark II', from: 1988, to: 1988, id: 1776 }, { bike: 'Royal', from: 1988, to: 1988, id: 1776 }],
    'shimano biopace 48 38 28t': [{ bike: 'Royal', from: 1989, to: 1989, id: 1776 }],
    // Avanti / Appalachian: the Aug 1988 Deore XT-II and Deore II brochures carry M730 / MT60 codes; there is no FC-M732
    // or FC-MT62 (the 1988 Randonneur prints "FC-M730 BIO-PACE ... 48-38-28t").
    'shimano deore xt ii biopace 48 38 28t': [{ from: 1989, to: 1989, id: 1810 }], // FC-M730, Deore XT
    'shimano deore ii biopace 48 38 28t': [{ from: 1989, to: 1989, id: 1809 }], // FC-MT60, Deore
    'shimano deore biopace hp 48 38 28t': [{ from: 1988, to: 1993, id: 1809 }], // Randonneur: FC-MT60, Deore
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano santé 52 42 biopace': 1841, // Record Ace Moderne: FC-5000
    'shimano ultegra 52 42': [{ from: 1988, to: 1994, id: 1790 }], // Road Ace Select: FC-6400 (round rings; 1789 is the BP / SG version)
    'shimano 105 52 42': [{ from: 1987, to: 1989, id: 1778 }], // Team Competition: FC-1050
    'shimano 105 52 42 biopace': [{ from: 1987, to: 1989, id: 1778 }], // Quadra / Triathlon: FC-1050 (as the 1987 Biopace cell)
    'exage a450 52 42 biopace': 1835, // Corsa: FC-A450
    'shimano fc m730 biopace ii 48 38 28': 1810, // Randonneur: FC-M730, Deore XT
    'shimano 6400 ultegra high performance 42x52': [{ from: 1989, to: 1989, id: 1790 }], // 1989 Peugeot (FR) Galibier: FC-6400, as the 1988 New 600 pick
    'shimano sport lx a 452 42x52': [{ from: 1989, to: 1989, id: 1842 }], // 1989 Peugeot (FR) Aspin: printed A 452 = FC-A452, Sport LX (Shimano Aug 1988 Exage manual)
    'mavic 630 42x52': [{ from: 1989, to: 1989, id: 1641 }], // 1989 Peugeot (FR) Racing Team: Mavic 630 (narrow font, 1984-89)
    'shimano exage sport lx biopace 42x52': [{ from: 1988, to: 1989, id: 1842 }], // 1989 Peugeot (NL): FC-A452, Sport LX (was 1835 FC-A450)
    'shimano exage mountain biopace sis 28x38x48': [{ from: 1987, to: 1989, id: 1833 }], // 1989 Peugeot (NL) Alpine Express: FC-M450
    'shimano deore xt biopace 28x38x48': [{ from: 1987, to: 1989, id: 1810 }], // 1989 Peugeot (NL) Europe Express: FC-M730
    // 1987 Peugeot (FR), no-suffix edition.
    'shimano new 600 42x52': [{ from: 1987, to: 1987, id: null }], // PX SIS / PG SIS: New 600EX; FC-6207 versus FC-6207-BP not stated (unlinked 2026-12-07)
    'shimano série 105 new 42x52': [{ from: 1987, to: 1989, id: 1778 }], // A 500 Galaxie: FC-1050, 105
    'thun aero coronado anodised gold 42x52': 1445, // GOLD S: Thun Aero Coronado (double)
    'campagnolo triomphe 42 52t x 170': 1515, // 1986 Falcon Triomphe 12: 0365, Triomphe (1985-88)
    'sun tour superbe cotterless 42 52t 170mm': 1988, // 1980 Raleigh: SunTour CW-1000, Superbe (SunTour linking pass 2026-10-30)
    'sun tour vx cotterless 39 52t 170mm': 1995, // 1980 Raleigh: SunTour CW-1500, VX
    'shimano 105 42x52': 1778, // 1988 Peugeot (FR) Aspin: FC-1050
    'shimano 105 biopace 42x52': 1778, // 1988 Peugeot (FR) Galaxie: FC-1050 (Biopace rings)
    'shimano 6400 biopace 42x52': 1789, // 1988 Peugeot (FR) Puymorens: FC-6400-BP
    'shimano fc 5000 biopace 42x52': 1841, // 1988 Peugeot (FR) Santé: FC-5000
    'shimano deore biopace triple chainring 28x38x48': 1809, // 1988 Peugeot (FR) Normandie: FC-MT60, Deore
    'shimano deore': [{ bike: 'Master Mountain Bike', from: 1986, to: 1986, id: 1797 }, { id: undefined }], // FC-6206 from the Colnago catalogue photo.
    'shimano deore sis': [{ from: 1987, to: 1989, id: 1809 }], // 1987 Colnago Master Mountain Bike: FC-MT60 (row dated 1988; the Normandie shows it in 1987)
    'campagnolo triomphe 42x52': 1515, // 1988 Peugeot (FR) Dolomites: 0365 Triomphe
    'shimano fc m730 bio space 28x38x48t shimano sealed bb set with cro moly spindle': 1810, // 1987 Peugeot (US) Cannon Ball Express: FC-M730, Deore XT
    // 1973 Falcon San Remo 76 / 94: bare "Cotterless" (unbranded, left unlinked at load); the 1974 SR Silver Cotterless
    // row 9528 added later would otherwise catch it by substring (drift check 2026-10-28).
    cotterless: [{ bike: 'San Remo Model 76', from: 1973, to: 1973, id: 1496 }, { id: null }], // Model 76 Nuovo Record build and companion photo.
    'cotterless single type': [
      { bike: 'San Remo Model 96', from: 1973, to: 1974, id: 1505 },
      { bike: 'San Remo Model 98', from: 1973, to: 1974, id: 1505 },
      { id: undefined },
    ], // The Model 98 photo matches Record Pista 1051 and the 96 shares its equipment.
    'shimano 600 ex alloy 42 x 52t': 1798, // 1985 Peugeot PX 10 SH: FC-6207, 600EX
    'shimano 600 ex 42 x 52 dural': 1798, // 1986 Peugeot (FR) table PG / PX 10 SH: FC-6207
    'mavic 630 42 x 53': 1641, // 1986 Peugeot (US) table PX: Mavic 630 (narrow font, 1984-89)
    'campagnolo super record 42 x 53t': 1509, // 1986 Peugeot (US) table PZ 10: 1049/A Strada Super Record
    'campagnolo victory 42 x 52': 1516, // 1986 Peugeot (US) table Mont Cenis: 0355 Victory
    // 1984 Raleigh: Sugino DGT is the double GT crank (the triple is the TGT); the Sugino Vol. 56 spread lists DGT among the cranks (row 1937 ends 1982, the model was still listed c. 1982-83).
    'sugino dgt 52 42t steel rings': 1937, // Sugino GT
    'sugino dgt alloy cotterless 50 36t': 1937,
    'sugino dgt alloy cotterless with alloy 50 36t chainwheels': 1937,
    // 1987 Raleigh: TPX is the triple PX (row 1957, "PX (TPX)").
    'sugino tpx 46 36t 26t alloy 170mm cranks with suntour sealed cassette bottom bracket': 1957, // Sugino PX
    // 1987 Colnago Junior 105 / Junior SIS 600 (Catalogo generale 1987): 1050-series 105.
    'shimano 105': [{ bike: 'Junior 105', from: 1987, to: 1987, id: 1778 }], // FC-1050, 105 (1987-89)
    // 1982 Battaglin (Italian sheets): Gipiemme prints "Cronospecial" / "Cronosprint" as one word.
    // Arena: the portrait shows a fluted arm and slotted spider and rings, the pantographed 600100/M (1596, sold as
    // Special and later Cronospecial), not the plain-arm 100 AA (1587) of the October 1984 catalogue. The Cronosprint row is the 100 CC.
    'gipiemme cronospecial': [{ bike: 'Arena', from: 1982, to: 1982, id: 1596 }],
    'gipiemme cronosprint': [{ from: 1982, to: 1982, id: 1589 }], // Crono Sprint 100 CC
    'gipiemme minisprint': 9126, // 1982 Alessandro names Minisprint and pictures the slotted chainring and recessed arm of 100DM.
    'gipiemme pista special': [{ from: 1982, to: 1982, id: 1588 }], // Crono Special 100A1 (Pista), 1982-88
    // 1977 Raleigh Competition GS: the only Gran Sport crank row dated before the 1980-85 ones (row dated 1970-75).
    'campagnolo gran sport alloy cotterless with alloy disc chainguard': 1476, // Campagnolo 3320, Gran Sport / Sport
    // 1977-78 Peugeot: Stronglight TS (Touring Sport, 3-arm, 170mm, plain rings; the perforated one is the TS Bis, 1915).
    'stronglight ts three arm cranks 170mm double chainring 42 52t': [{ from: 1977, to: 1980, id: 1914 }],
    'stronglight ts 42 52t': [{ from: 1977, to: 1980, id: 1914 }],
    'stronglight ts 40 50t': [{ from: 1977, to: 1980, id: 1914 }],
    'stronglight ts three arm cranks 170mm double chainring 38 48t': [{ from: 1977, to: 1980, id: 1914 }], // 38/48 versions added 2026-11-02
    'stronglight ts 38 48t': [{ from: 1977, to: 1980, id: 1914 }],
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    'shimano santé': [{ from: 1988, to: 1989, id: 1841 }], // FC-5000
    "campagnolo croce d'aune": [{ from: 1988, to: 1992, id: 1489 }], // + 1992 Bianchi Mondiale (1489 year_to 1991 -> 1992, 2026-11-06)
    'shimano deore dx 46 36 24t sg': [{ from: 1991, to: 1991, id: 1809 }], // 1991 Bianchi Peregrine (RD-M650 Deore DX): FC-MT60-SG, Deore / Deore DX
    'shimano deore xt sis': [{ from: 1987, to: 1993, id: 1810 }], // FC-M730
    'ofmega super competizione': [{ from: 1980, to: 1990, id: 1703 }], // road, 2nd version
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'campagnolo super record 42 53t 170mm': [{ from: 1974, to: 1988, id: 1509 }], // Super-Leggera: 1049/A Strada Super Record
    'campagnolo super record strada 42 53t 170mm': [{ from: 1974, to: 1988, id: 1509 }], // Barcellona
    'campagnolo record strada 42 53t 170mm': [{ from: 1967, to: 1988, id: 1496 }], // Campione del Mondo CX: 1049 Nuovo Record Strada v4
    // 1980 Peugeot (NL): Stronglight 104 (Peugeot logo, 1980); 1982 Peugeot (NL) PKN 10: the 1982 row
    'stronglight 104 anodised 45 x 52t 170 mm': [{ from: 1980, to: 1981, id: 1878 }, { from: 1982, to: 1982, id: 8811 }],
    'spidel 107 aerodynamic': 1883, // 1982 Peugeot PRO 10: Stronglight 107 (1980-85), Spidel-badged
    'stronglight 104 bis 42 x 52t': 1879, // 1980 Peugeot PV 10
    'stronglight 104 bis 52 x 42t': 1879, // 1981 Peugeot PSV 10
    'stronglight 104 bis 42 x 52t 170 mm': 1879, // 1983 Peugeot (CA) PK 12
    'stronglight 104 bis drilled 45 x 52t': 1879, // 1983 Peugeot (NL) PVN 10
    'stronglight 104 bis anodised and drilled 45 x 52t': 1879, // 1982 Peugeot (NL) PVN 10
    'stronglight 105 bis anodised and drilled 45 x 52t 170 mm': 1880, // 1980 Peugeot (NL) PVN 10
    'stronglight 105 mod 65 axle five arm cranks 170mm double chainring 42 52t': [{ from: 1970, to: 1982, id: 1880 }], // 1977/78 Peugeot: Stronglight 105 Bis
    'stronglight 105 42 52t': [{ from: 1970, to: 1982, id: 1880 }],
    // 1977-79 Peugeot: "Stronglight 105 Bis ..." also hits 9079 Stronglight 105 (the 1976 model 93
    // successor, added from the Palo Alto 1976 catalogue), so the matcher sees two candidates.
    'stronglight 105 bis anodised drilled 42 x 52': [{ from: 1970, to: 1982, id: 1880 }], // 1979 PY 10 CP Prestige / PY 10 LC
    'stronglight 105 bis double 42 x 52': [{ from: 1970, to: 1982, id: 1880 }], // 1979 PV 10 Super Competition
    'stronglight 105 bis titanium axle five arm cranks 170mm double chainring 42 53t drilled silver anodised': [{ from: 1970, to: 1982, id: 1880 }], // 1977 PY 10/CP
    'stronglight 105 bis 42 52t': [{ from: 1970, to: 1982, id: 1880 }], // 1978 PY 10 EC
    'stronglight 105 bis drilled anodised chainring sizes to choice': [{ from: 1970, to: 1982, id: 1880 }], // 1978 PY 10 CP
    'stronglight 49 five hole cranks 170mm double chainring 42 52t': [{ from: 1970, to: 1982, id: 1894 }], // 1977 Peugeot (DE): Stronglight 49A
    'stronglight 49 five hole cranks 170mm triple chainring 32 42 52t': [{ from: 1970, to: 1982, id: 1893 }], // Stronglight 49 Tri
    'stronglight 49d 40 50t': [{ from: 1970, to: 1982, id: 1895 }], // 1978 Peugeot (NL): as the 42/52T pick
    'stronglight 49d 42 52t': [{ from: 1970, to: 1982, id: 1895 }], // 1978 Peugeot (NL) PS 10 / TM 8: Stronglight 49D, as the 1973-77 picks (the DB has no 1970s 49D row)
    // 1970 / 1972 Raleigh (US) Professional Mk IV and International (1972): Campagnolo 44/52T with the Nuovo Record
    // derailleurs -> 1049 Nuovo Record Strada v4 (1967-87), as the 1973 International 'campagnolo cotterless alloy'.
    'campagnolo 44 52t': [{ from: 1970, to: 1973, id: 1496 }], // 1970-73 Raleigh Professional / International (1973 added 2026-11-06)
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano 105 52 42t alloy rings & cold forged 170mm alloy cranks': [{ from: 1987, to: 1987, id: 1778 }], // Sirocco: FC-1050 105
    'shimano new 105 52 42t light alloy with 170 mm cranks': [{ from: 1987, to: 1987, id: 1778 }], // Competition: FC-1050 105
    'shimano 105 biopace 52 42t 170 mm cranks': [{ from: 1987, to: 1987, id: 1778 }], // Triathlon: FC-1050 105 (the DB has no separate Biopace 105 row)
    'shimano 600ex 52 42t light alloy with 170 mm alloy cranks and sealed mechanism bottom bracket': [{ from: 1987, to: 1987, id: 1798 }], // Road Ace / Record Ace: FC-6207 600EX (1984-87)
    'shimano 600 sis': [{ bike: 'Junior SIS 600', from: 1987, to: 1987, id: 1798 }], // 1987 Colnago: FC-6207, 600EX
    // 1986 Raleigh (US).
    'suntour superbe pro 52 42 170mm': [{ from: 1984, to: 1986, id: 1991 }], // Prestige: SunTour CW-5000 Superbe Pro (1984-86); the matcher took the 1993-94 Superbe
    // 1974 Peugeot (Dutch catalogue). No Stronglight Competition 53 row exists, left unlinked.
    'stronglight 49 d light alloy 45 53t': 1895, // Stronglight 49D (Depose), as 1973
    'stronglight dural 49d 50 40t': 1895, // PA 60 touring double
    'stronglight competition no 99 59 40t': 1906, // Stronglight 99 ("nieuwste model"; drilled vs plain not stated, so the base row)
    // 1973 Peugeot (Dutch catalogue).
    'stronglight 49 d 45 53t': 1895, // Stronglight 49D (Depose), as the 1975 Motobecane / 1979 Peugeot 49 D picks
    // 1975 Peugeot (Dutch catalogue): the same Stronglight cranks as 1973-74.
    'stronglight 49 d light alloy 45 52t': 1895, // PR 10, as the 1974 45/53T pick
    'stronglight 49 d light alloy 42 52t': 1895, // 1976 PR 10 (42/52T), as the 1975 45/52T pick
    'stronglight dural 49d 40 50t': 1895, // PA 60, as the 1974 50/40T pick
    'stronglight competition 93 light alloy 45 52t': 1904, // PX 10 LE: Stronglight 93 (1967-80), as the 1973 PX 10 pick
    'stronglight competition 99 40 50t': 1906, // PX 60: Stronglight 99 base row (1970-82), as the 1974 pick
    'stronglight 45 52t': null, // 1971 Peugeot PA 10 S: 45/52 tooth chainset, not the 1950 Stronglight 45 model
    // 1970 Peugeot (Dutch-market catalogue).
    'stronglight competition 45 52t': [{ from: 1963, to: 1972, id: 1902 }], // Stronglight 63 Super Competition (PX 10; the 1971 and 1972 Dutch catalogues repeat the 1970 wording)
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano ultegra 53 42t': [{ from: 1988, to: 1999, id: 1790 }], // FC-6400, 600 Ultegra
    'shimano 105 52 42t': [{ from: 1987, to: 1989, id: 1778 }, { from: 1990, to: 1992, id: 1782 }], // FC-1050 (1989 Bianchi Krono) / FC-1055-SG, 105SC
    'shimano exage 400e 52 42t': [{ from: 1990, to: 1992, id: 7576 }], // FC-A400, Exage 400EX
    'shimano deore xt 48 38 26t': [{ from: 1990, to: 1993, id: 7578 }], // FC-M730-SG (crank of the M735 group)
    'shimano deore dx 48 38 26t': [{ from: 1988, to: 1993, id: 1809 }], // FC-MT60, Deore / Deore DX
    'shimano deore lx 48 38 28t': [{ from: 1990, to: 1993, id: 1807 }], // FC-M550-SG
    'shimano deore lx 46 36 24t': [{ from: 1990, to: 1993, id: 1807 }], // FC-M550-SG
    'shimano m201 alloy 48 38 28t': [{ from: 1990, to: 1991, id: 7600 }], // FC-M200 / M201, 200GS
    'suntour xc pro grease guard 48 38 26t': [{ from: 1990, to: 1992, id: 1998 }], // CW-XP01
    'suntour xc comp 48 38 26t': [{ from: 1990, to: 1992, id: 7999 }], // CW-XC01 (row dated 1992)
    'sr xct 48 38 28t': [{ from: 1990, to: 1990, id: 11076 }, { from: 1991, to: 1992, id: 8004 }], // 1990 Nyala: CW-XT00 48-38-28T (SunTour 1990 p.17); CW-XT01 (Sakae Ringyo; 1992)
    'sr x 1 48 38 26t': [{ from: 1990, to: 1992, id: 8000 }], // SunTour CW-X101 (row dated 1992)
    'sr radius 52 42t': [{ from: 1990, to: 1992, id: 8007 }], // SunTour CW-RA01, Radius (row 1990-92)
    'ofmega pista super competizione 48t': [{ from: 1980, to: 1991, id: 1702 }], // Super Competizione (pista)
    'ofmega quattro 52 42t': [{ from: 1980, to: 1990, id: 1705 }], // Ofmega Vantage (Bianchi Quattro version)
    // 1988 Bianchi US catalogue (saarf.london, dated 1986 there; Chorus / 600 Ultegra / Victory S3 date it 1988).
    'shimano 600 ultegra': 1790, // Shimano FC-6400, 600 Ultegra
    'ofmega super competizione pista': 1702, // Ofmega Super Competizione (pista)
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'campagnolo super record 42 53 special engraving': 1509, // Campagnolo 1049/A, Strada Super Record
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'campagnolo nuovo record with 52 42t super record rings': 1496, // Team Replica: 1049 Nuovo Record Strada v4 (1983 key carried "170mm cranks")
    'shimano 600 ax fully detachable 52 42t': 1787, // Road Ace: Shimano FC-6300, 600 AX
    // Retain existing year-based decisions outside the reviewed Bianchi exceptions below.
    // 1483 is attested in February 1987 too: year alone does not establish that generation boundary.
    'campagnolo c record': [{ to: 1986, id: 1483 }, { from: 1987, id: 1482 }],
    'campagnolo c record 53 42t': [
      // Source 46, 1987 Bianchi PDF pp.4/15: no distinguishing shield marking or parts code.
      { bike: 'X4', from: 1987, to: 1987, id: null },
      { bike: 'Mondiale', from: 1987, to: 1987, id: null },
      { to: 1986, id: 1483 }, { from: 1987, id: 1482 },
    ],
    // 1978 Raleigh (US, ebykr scan).
    'campagnolo nuovo record cotterless 42 51t': [{ to: 1987, id: 1496 }], // Professional Mk V: 1049 Nuovo Record Strada v4
    'campagnolo nuovo record cotterless 42 52t 170mm': [{ to: 1979, id: 1496 }], // 1979 Raleigh Professional Mk V: 1049 Nuovo Record Strada v4, as 1978's 42/51T
    'campagnolo nuovo record cotterless 42 51t 170mm': [{ to: 1987, id: 1496 }], // 1980 Raleigh Professional Mk V, as 1978's 42/51T
    'campagnolo strada record alloy 51 42': 1496, // 1981 Raleigh Canada Professional: 1049 Nuovo Record Strada v4
    'campagnolo gran sport set 52 42': 1472, // 1981 Raleigh Canada Competition GS: 0304 (Nuovo) Gran Sport
    'campagnolo gran sport cotterless 42 52t 170mm': [{ bike: 'Competition GS', from: 1978, to: 1979, id: 1476 }, { from: 1978, id: 1472 }], // Raleigh's 1978-79 catalogue photos show the three-pin Sport crank.
    'shimano ffs 40 52t 165mm': 1777, // Record FFS/PPS: Shimano FFS (Front Freewheel System); FC-FF33 row starts 1980
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'campagnolo gran sport 170 mm 52x42t': 1472, // Squadra: 0304 (Nuovo) Gran Sport 144 BCD
    'campagnolo nuovo record bianchi engraved 170 mm 53x42t': 1496, // Centenario: 1049 Nuovo Record Strada v4
    // "Record with SL chainrings" = the 1049 Record crank with Super Leggero rings.
    'campagnolo record with sl chainrings bianchi engraved 170 mm 53x42t': 1496, // Super Leggera
    'campagnolo record with sl chainrings 170 mm 53x42t': 1496, // Campione
    'campagnolo record with sl chainrings 170 mm 52x42t': 1496, // Campionissimo
    'ofmega competizione 170 mm 52x42t': 1687, // Speciale-II: Ofmega Competizione BIANCHI, as 1983/84 Bianchi
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo triomphe': 1515, // 0365, Triomphe (1985-88)
    'campagnolo super record 30nnale': 1509, // 1049/A Strada Super Record
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'campagnolo nuovo record with 52 42t super record rings 170mm cranks': 1496, // Team Replica: 1049 (Nuovo) Record Strada v4
    // The 1983+ bare Gran Sport range is the Bianchi-labelled 0304; a Raleigh takes the plain one.
    'campagnolo gran sport 5 arm 52 42t 170mm cranks': 1472, // Gran Sport: Campagnolo 0304, (Nuovo) Gran Sport (144 BCD)
    'shimano 600 ax with 52 42t 170mm cranks': 1787, // Road Ace: Shimano FC-6300, 600 AX
    'campagnolo pista 48t': 1505, // 1973 Raleigh Professional Track: Campagnolo 1051, Record Pista (144bcd, 1967-85)
    'campagnolo pista with 165mm cranks': 1505, // 1974 Raleigh Professional Track
    'campagnolo cotterless alloy': [{ to: 1977, id: 1496 }], // 1974 Raleigh International: 1049 Nuovo Record Strada v4
    'campagnolo super nuovo record titanium axle and chainrings 42 52t': 1509, // 1974 Raleigh Team Professional: 1049/A Strada Super Record
    'campagnolo pista with 165 mm cranks': 1505, // 1975 Raleigh Professional Track
    'campagnolo nuovo record cotterless': [{ to: 1977, id: 1496 }], // 1975 Raleigh Mk IV / International: 1049 Nuovo Record Strada v4
    'campagnolo nuovo record cotterless with alloy disc chainguard': [{ to: 1977, id: 1496 }], // 1977 Raleigh Professional Mk V
    'campagnolo super nuovo record with titanium axle & cups 53 42 chainrings 1725 mm cranks': 1509, // 1975 Raleigh Team Professional: 1049/A
    'campagnolo super record with titanium axle & cups 53 42 chainrings 1725 mm cranks': 1509, // 1976 Raleigh Team Professional: same crank, 1049/A
    'campagnolo veloce 53 39t': 7062, // 1993 Bianchi: Campagnolo FC-01VL, Veloce
    'shimano at10 x 50 40 28t': 7724, // 1993 Bianchi: Shimano FC-AT10, Altus A10 (SG-X triple)
    'shimano at10 x 50 40 30t': 7724, // 1993 Bianchi: Shimano FC-AT10, Altus A10 (SG-X triple)
    'shimano 600 52 42t': [{ from: 1984, to: 1987, id: 1798 }], // 1987 Bianchi: Shimano FC-6207, 600EX
    // 2026-11-02 crankset pass.
    'shimano 600 52 42 170mm': [{ from: 1986, to: 1986, id: 1798 }], // 1986 Raleigh: FC-6207, 600EX (plain double; judgement call)
    'shimano deore 2 48 38 28t': [{ from: 1989, to: 1989, id: 1809 }], // 1989 Bianchi: FC-MT60, as the 1989 Raleigh Appalachian 'Deore II Biopace'
    'suntour xce 4050 48 38 28t': [{ from: 1989, to: 1989, id: 11401 }], // 1989 Bianchi Forte: CW-XE45 48T round / 38T / 28T oval (SunTour Edition No. 89)
    'ofmega super competizione colnago signed': [{ from: 1987, to: 1987, id: 1703 }], // 1987 Colnago: Super Competizione road, 2nd version
    'shimano tourney xt 50 45 28 175mm': [{ from: 1985, to: 1985, id: 2004 }], // 1985 Raleigh: Tourney XT (2004 year_to 1980 -> 1985; judgement call)
    // 1985 Raleigh Crested Butte (user's call 2026-11-20): FC-6206's 50/48-44/38-28 rings exclude the printed 46/36/26;
    // an owner Crested Butte (matching colour, XC-II pedals, XT group) carries a Tourney XT 46-36-26. See raleigh.md.
    'shimano xt cold forged alloy 46 36 26 175mm': [{ bike: 'Crested Butte', from: 1985, to: 1985, id: 2004 }],
    'sr ctc 5dxc 52x42 teeth': [{ bike: '90', from: 1985, to: 1985, id: 8205 }, { from: 1986, to: 1986, id: 8205 }], // 1986 Miyata: SR CTC-5DXC2, Custom DX double (8205 year_to 1982 -> 1986; judgement call)
    // 2026-11-06 crankset pass.
    'tourney alloy cotterless 40 52 chainwheel with alloy guard': [{ from: 1974, to: 1975, id: 9562 }], // 1975 Motobecane: Takagi Tourney (forged alloy cotterless double, alloy guards, 39-49T inner; 9562 year_to 1974 -> 1975)
    'ta alloy cyclotouriste model 32x42x52': [{ from: 1989, to: 1989, id: 1856 }], // 1989 Peugeot (FR): Spécialités TA Cyclotouriste (1856 year_to 1983 -> 1989)
    'shimano ct10 48 38 28t': 7736, // 1993 Bianchi, from the Jul 1992 manual: Shimano FC-CT10, Altus C10
    'suntour fs e 52 42 32t': 8002, // 1993 Bianchi: SunTour CW-FS00-N, FS-E (52-42-32)
    'suntour xc comp md 42 32 20t': 7998, // 1993 Bianchi: SunTour CW-XC11, XC-Comp MD
    'shimano ct20 48 38 28t': 7743, // Shimano FC-CT20, Altus C20
    'shimano deore dx 46 36 26t': 1809, // Shimano FC-MT60 / -SG / -A, Deore DX
    'shimano exage lt 46 36 26t': 7718, // Shimano FC-M320, Exage LT
    'shimano exage es 46 36 26t': 1834, // Shimano FC-M520, Exage ES
    // 1974 Motobecane.
    'campagnolo record': [
      { bike: 'Genius Strada', from: 1994, to: 1994, id: 12882 }, // FC-11RE, 1994 Record.
      { from: 1994, to: 1994, id: null },
      { id: 1496 }, // Campagnolo 1049, (Nuovo) Record Strada v4 (BCD 144).
    ],
    'stronglight 49 cotterless 42 52 alloy': 1895, // Stronglight 49D (Depose)
    // 1975 Motobecane.
    'campagnolo record 42 53': 1496,
    'stronglight 49 d cotterless 42 52': 1895,
    // 1981 Kalkhoff. The three Professionals have printed 42/53T doubles.
    'campagnolo super record': 1509, // Campagnolo 1049/A, Strada Super Record (bare 1513 row merged 2026-09-28)
    'campagnolo super record 42 53': [{ bike: 'Professional 13 S', from: 1981, to: 1981, id: 1509 }, { id: undefined }],
    'dura ace ex 42 53': 1828, // Shimano FC-7200, Dura-Ace EX
    'shimano 600 ax': 1787, // Shimano FC-6300, 600 AX
    'shimano 600 ax 42 53': [{ bike: 'Professional 10 S', from: 1981, to: 1981, id: 1787 }, { id: undefined }],
    'sakae 42 52': null, // bare-brand row 1732 deleted 2026-10-02 (SR No. 18 pass); no model named
    'sakae 40 52': null,
    // 1983 Bianchi. The DB has a Bianchi-labelled Competizione crank.
    'ofmega competizione': 1687, // Ofmega Competizione BIANCHI
    'campagnolo gran sport triple': 1475, // Campagnolo 0306, (Nuovo) Gran Sport (116 BCD Triple)
    'campagnolo record pista gruppo': 1505, // Campagnolo 1051, Record Pista (144bcd)
    'gipiemme pista gruppo': 1593, // Gipiemme Special 600101 (Pista)
    'sugino supermighty': [
      { bike: 'Professional', from: 1983, to: 1983, id: null }, // Bianchi gives no Compe or Custom identifier.
      { id: 1963 },
    ],
    // 1984 Bianchi. Bare "Record Pista" substring-hits the "non-fluted" row;
    // align with the 1983 pick. Gran Sport crank: DB has a Bianchi-labelled row.
    'campagnolo record pista': 1505, // Campagnolo 1051, Record Pista (144bcd)
    'gipiemme pista': 1593,
    // Plain and Bianchi-marked 0304 cranksets share the consolidated family row.
    'campagnolo gran sport': [{ bike: 'Italia', from: 1982, to: 1982, id: null }, { from: 1978, id: 1472 }], // 0304 Gran Sport, including Bianchi-marked chainring variant merged from 1473
    'campagnolo nuovo record': [{ from: 1967, to: 1987, id: 1496 }], // 1982 Raleigh Team Replica: Campagnolo 1049, (Nuovo) Record Strada v4
    // 1987 Bianchi Squadra: Master crankset; Gran Premio is the adjacent pedal cell.
    'ofmega master 52 42t anodized chainrings': [{ bike: 'Squadra', from: 1987, to: 1987, id: 1698 }],
    'ofmega super competizione 52 42t': 1703, // Ofmega Super Competizione (road, 2nd version)
    'ofmega super competizione pista 48t': 1702, // Ofmega Super Competizione (pista)
    'campagnolo victory 52 42t': 1516, // Campagnolo 0355, Victory
    'shimano 105 52 42t biopace': 1778, // Shimano FC-1050, 105
    'shimano dura ace 53 42t': [{ to: 1988, id: 1819 }, { from: 1989, to: 1993, id: 1820 }], // FC-7400 / FC-7402 (1990 Bianchi Proto)
    // 1993 Bianchi (SG-X/Powering stripped from the CSV). "Record" in 1993
    // is the C-Record generation crank.
    'campagnolo record 53 39t': 1482, // Campagnolo C-Record (1987-1994)
    'campagnolo chorus 53 39t': 1488, // Campagnolo FC-01CH, Chorus
    'campagnolo chorus 53 44t': 1488,
    'shimano 105 53 39t': [{ to: 1992, id: 1782 }, { from: 1993, id: 1783 }], // 1993 Bianchi era fix: FC-1056 (was 1782 for every year)
    'shimano dura ace 53 39t': 1820, // Shimano FC-7402, Dura-Ace
    'shimano ultegra 53 39t': 1790, // Shimano FC-6400, 600 Ultegra
    'shimano rx100 52 42 30t': 1840, // Shimano FC-A550-T, RX100 (triple)
    'shimano xtr 48 36 26t': 1848, // Shimano FC-M900, XTR M900
    'shimano xtr 46 36 26t': 1848,
    'shimano deore lx 46 36 26t': 1807, // Shimano FC-M550-SG, Deore LX
    // 1985 Raleigh (Sheldon Brown scan).
    'ofmega "mistral" 52 42 170mm': 1699, // Ofmega Mistral
    // 1986 Cinelli groupset fan-out.
    'campagnolo victory': 1516, // 0355, Victory double; matcher picked the triple
    'campagnolo record corsa': 1483, // C-Record 306/101 (1985-86)
    // 1974 Falcon (loaded as 1975 until 2026-10-08).
    'campagnolo sport': 1476, // 3320 Gran Sport / Sport (1970-75)
    'campagnolo sport cotterless': 1476, // 3320 Gran Sport / Sport (1970-75)
    'campagnolo cotterless': [{ to: 1977, id: 1496 }], // 1049 Nuovo Record Strada v4 on the Nuovo Record Model 76
    // 1979 Peugeot (French catalogue).
    'stronglight 49 d anodised square taper double 42 x 52': 1895, // Stronglight 49D (Depose), as the 1975 Motobecane pick; DB has no 1970s 49D row
    'stronglight 49 d dural triple 32 x 42 x 52': 1893, // Stronglight 49 Tri
    // 1974 Motobecane (Grand Touring). The steel cottered Nervar has no DB row.
    'nervar cotterless 40 52 alloy chainwheel rings with alloy guard': 1653, // Nervar (3-pin, alloy/cotterless)
    // 2026-11-12: Nervar 2020 (10980) / 3020 (10981), from the Motobecane May 1985 spares catalogue (data_source 381).
    'nervar 2020 forged alloy 42x52t': [{ from: 1987, to: 1987, id: 10980 }], // 1987 Peugeot P6 / P16 Iseran
    'nervar 2020 42 x 52t alloy': [{ from: 1986, to: 1986, id: 10980 }], // 1986 Peugeot P 8 / P 18 C Avoriaz
    'nervar 3020 42 x 52t': [{ from: 1984, to: 1984, id: 10981 }], // 1984 Peugeot PS 10 L / PGN 10
    'nervar 3020 42 x 52t forged type': [{ from: 1986, to: 1986, id: 10981 }], // 1986 Peugeot PH 10 LE
    'nervar 3020 forged alloy 42x52t': [{ from: 1987, to: 1987, id: 10981 }], // 1987 Peugeot PH 10 LE
    'nervar 3020 42x52': [{ bike: 'Grand Jubilee', from: 1984, to: 1984, id: 10981 }, { bike: 'Jubilee Sport', from: 1984, to: 1984, id: 10981 }, { bike: 'Mirage Sport', from: 1984, to: 1984, id: 10981 }, { from: 1987, to: 1989, id: 10981 }], // 1984 Motobecane table; 1987 Peugeot Comete, 1989 Cosmic.
    'nervar 2020 s sealed bb': [{ from: 1987, to: 1987, id: 10980 }], // 1987 Peugeot P8 Avoriaz: Nervar 2020 family, as the 1986 Avoriaz; "S" read as the sealed BB (user's call 2026-11-30)
    // 1982-83 Raleigh (Record Ace / Competition / Royal / Clubman / Rapide):
    // "SR Custom" 52/42 five-arm is the CTC-5DLA2 (SR No. 18; the other Custom
    // codes are 52x40 or riveted DX).
    'sr custom alloy cotterless': 8199, // Sakae/Ringyo (SR) CTC-5DLA2, Custom
    'sr custom alloy cotterless 52 42t 170mm cranks': 8199,
    'sr custom alloy cotterless 5 pin detachable 52 42t 170mm cranks': 8199,
    // 1989 Bianchi US catalogue (gringineer scans).
    "campagnolo croce d'aune 53 42t": [{ from: 1989, to: 1989, id: 1489 }], // Croce d'Aune (the bare key misses the chainring suffix)
    'shimano ultegra 52 42t': [{ from: 1989, to: 1989, id: 1790 }], // FC-6400
    'shimano sport lx 52 42t': [{ from: 1989, to: 1989, id: 1842 }], // FC-A452
    'shimano exage motion 52 42t': [{ from: 1989, to: 1989, id: 7623 }], // FC-A250
    'shimano exage country 48 38 28t': [{ from: 1989, to: 1989, id: 7638 }], // FC-M250
    'shimano mountain lx 48 38 28t': [{ from: 1989, to: 1989, id: 1836 }], // FC-M452
    'shimano deore xt 2 48 38 28t': [{ from: 1989, to: 1989, id: 1810 }], // FC-M730
    'suntour gpx 52 42t': [{ from: 1989, to: 1989, id: 1984 }], // CW-GP00
    'suntour blaze 52 42t': [{ from: 1989, to: 1989, id: 1981 }], // CW-BE34
    'suntour xc 9000 48 38 28t': [{ from: 1989, to: 1989, id: 1996 }], // CW-XC00
  },
  Saddles: {
    'turbogel astral': [...mbk1991Links(['C977 Record Max'], 5514), { id: undefined }],
    'viscount terra anatomic': [
      { bike: 'MB 1 Urban Express', from: 1984, to: 1984, id: null },
      { bike: 'MB 2 Canyon Express', from: 1984, to: 1984, id: null },
      { id: undefined },
    ], // Preserve the Peugeot mappings pending review of the earlier fitment.
    'isca aero airline': [
      { bike: 'Team Equipe', from: 1986, to: 1986, id: null },
      { bike: 'Challenger 12', from: 1986, to: 1986, id: null },
      { bike: 'Strada 12', from: 1986, to: 1986, id: null },
      { id: undefined },
    ], // 1986 Falcon p. 18.
    // Falcon parts catalogue pp. 2 and 11 identify the W.P.B. S.57 saddle and pillar assembly.
    'butt leather on qr seat pillar': [{ bike: 'San Remo Model 76', from: 1970, to: 1970, id: 12904 }, { id: undefined }],
    'wpb on qr seat post': [{ bike: 'San Remo Model 92', from: 1970, to: 1970, id: 12904 }, { id: undefined }],
    'wpb on qr seat pin': [{ bike: 'San Remo Model 80', from: 1970, to: 1970, id: 12904 }, { id: undefined }],
    // The 1986 Colnago Master and Super pages name the same saddle in MODA finish.
    'concor mountain pro in moda grid colours': [
      { bike: 'Master Mountain Bike', from: 1986, to: 1986, id: 12895 },
      { bike: 'Super Mountain Bike', from: 1986, to: 1986, id: 12895 },
      { id: undefined },
    ],
    'concor mountain pro': [
      { bike: 'Super Mountain Bike', from: 1987, to: 1987, id: 12895 }, // Colnago names the saddle on catalogue scan 18.
      { bike: 'Master Mountain Bike', from: 1987, to: 1987, id: 12895 }, // Colnago scan 19: Concor Mountain-Pro.
      { id: undefined },
    ],
    'mountain pro': [
      { bike: 'Master Mountainbike AL 11 SIS', from: 1988, to: 1988, id: 12895 }, // Colnago p. 27: Mountain-Pro saddle.
      { bike: 'Master Mountainbike Deore XT SIS', from: 1988, to: 1988, id: 12895 }, // Colnago p. 28: Mountain-Pro saddle.
      { id: undefined },
    ],
    // Cinelli c. 1994 model table names Tuono for both bikes.
    'san marco tuono': [
      { bike: 'Proxima', from: 1994, to: 1994, id: null },
      { bike: 'Unica', from: 1994, to: 1994, id: null },
    ],
    rolls: [
      ...colnago1991Links(['Conic SLX 91 Ultegra', 'Conic SLX 91 Dura-Ace 8V STI', 'Conic SLX 91 Chorus 8V', 'Conic SLX 91 C-Record 8V'], 5563),
      { id: undefined },
    ],
    'san marco rolls': [{ bike: 'Supercorsa', from: 1994, to: 1994, id: 5563 }],
    'san marco rolls tit': [{ bike: 'Genius Strada', from: 1994, to: 1994, id: 12884 }],
    'selle italia aero ii': [{ bike: 'Professional', from: 1983, to: 1983, id: null }, { bike: 'Speciale-II', from: 1985, to: 1985, id: null }, { bike: 'Rekord 26', from: 1985, to: 1985, id: null }], // Bianchi catalogues explicitly name Aero II.
    // c.1979 Pinarello Prestige / Super Record: no maker printed; not Iscaselle.
    'super leggera': null,
    'mundialita': [{ from: 1988, to: 1988, id: 5497 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Selle Italia Mundialita (1985-90); 5436 is the Bianchi celeste version.
    'sport saddle': [{ bike: 'EXD102 Super-Tour', from: 1986, to: 1986, id: null }], // Generic translation of Sportsattel; no maker/model identity.
    "italia turbo": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "turbo white skin top": [{"bike":"Team Champion","from":1983,"to":1983,"id":null},{"bike":"Team Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "italia criterium suede": [{"bike":"Le Champion","from":1980,"to":1980,"id":5485}],
    "super leggera suede top": [{"bike":"Team Champion","from":1980,"to":1980,"id":null}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "italia super leggera suede top": [{"bike":"Team Champion","from":1979,"to":1979,"id":null}],
    // c.1973 Motobecane: conflicting saddle descriptions, not optional equipment.
    'racing padded delux (table); ideal 80 leather racing saddle (portrait)': [{ bike: 'Grand Touring', from: 1973, to: 1973, id: null }],
    // Miyata 1979-80: full 77-17-IS code distinguishes it from 77-17; see miyata.md.
    'ariake 77 17 is padded': [{ bike: '912', from: 1979, to: 1979, id: null }, { bike: '710', from: 1979, to: 1980, id: null }, { bike: '600', from: 1979, to: 1979, id: null }, { bike: '610', from: 1980, to: 1980, id: null }],
    // Miyata frame-dependent alternatives: one component link cannot represent both saddles.
    'ariake 77 17 quilted vinyl top padded; 81 l for ladies': null, // 1982 110, p.15
    'ariake 77 17 (81l for mixte)': null, // 1983 90, p.17
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'italia super legeria skin leather top': [{ from: 1978, to: 1978, id: 5504 }],
    // c.1976 Motobecane p.15: treated Special, not the basic 80 with built-in adjustment.
    'ideale 80 special (treated)': [{ bike: 'Grand Jubile', from: 1976, to: 1977, id: 5652 }],
    // Bike Nashbar Spring 1988 rows (source 422, 2026-11-16); see known-catalogs/cross-catalog-notes.md.
    'vetta maxi anatomic': 11337, // 1987 Peugeot Alpine Express
    'vetta maxi crosta': null, // 1986-87 Miyata 1000 / Ridge Runner: split leather, exact Vetta series unresolved.
    'selle italia mundialita suede': [{ bike: '710', from: 1985, to: 1985, id: 5497 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'ariake jaguar ii 77 is padded': [{ bike: '1000', from: 1980, to: 1980, id: 5234 }], // 1980 Miyata: printed component; see known-catalogs/miyata.md.
    'ariake jaguar ii 77cdx padded': [{ bike: '912', from: 1980, to: 1980, id: 5234 }, { bike: '800', from: 1979, to: 1979, id: 5234 }], // 1979 Miyata: printed component; see catalogue review notes.
    'ariake jaguar ii 77is padded': [{ bike: '1000', from: 1979, to: 1979, id: 5234 }], // 1979 Miyata: printed component; see catalogue review notes.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'bontrager': [{ from: 1994, to: 1994, id: null }],
    'bontrager titanio': [{ from: 1994, to: 1994, id: null }],
    // 2026-11-06 Avocet on 1991-92 Bianchi, as the 1990 models (5258 year_to 1990 -> 1992, 5250 1990 -> 1991).
    'bianchi avocet leather racing i': [{ from: 1991, to: 1991, id: 5258 }], // 1991 Grizzly: Avocet Racing I, as the 1990 Grizzly "Avocet Leather Racing-1"
    'avocet racing i leather black': [{ from: 1992, to: 1992, id: 5258 }], // 1992 Virata / Alfana
    'bianchi avocet leather racing': [{ from: 1991, to: 1991, id: 5258 }], // 1991 Virata (judgement call: the 1992 Virata names it Racing-I)
    'bianchi avocet': [{ bike: 'Osprey', from: 1991, to: 1991, id: 5250 }], // 1991 Osprey (judgement call: the 1990 Osprey "Avocet Racing" is 5250)
    // 1986 Bianchi (DE catalogue pages): Specialissima X4 (C Record) and Rekord 920 (Victory).
    'italia s turbo': 5503, // Specialissima X4: Selle Italia Super Turbo (as on the 1987 US X4)
    'leather s mundialita': 5497, // Rekord 920: Selle Italia Mundialita (1985-88)
    // 1985-89 Peugeot: Selle Italia Mundialita, printed "Mondialita" / "Mondia-Lita" with cover and colour text
    // (2026-11-02; 5497 widened to 1985-90 to cover the 1989-90 Bianchi links too). Overrides, not a word alias:
    // the separate "Mundialita" brand rows 5434-5436 would make a substring match ambiguous.
    'mondialita sella italia': 5497,
    'mondialita': 5497,
    'mondialita leather top': 5497,
    'mondialita racing white': 5497,
    'mondialita racing ': 5497, // printed with a trailing comma
    'mondialita leather': 5497,
    'mondialita white leather': 5497,
    'mondialita white skai': 5497,
    'mondialita black skai': 5497,
    'mondialita black vinyl': 5497,
    'mondia lita': 5497,
    'mondia lita leather': 5497,
    'mondia lita white leather': 5497,
    'mondia lita black leather': 5497,
    'mondia lita white': 5497,
    'mondia lita skai': 5497,
    'mondia lita black skai': 5497,
    'mondia italia': [
      { bike: 'Comete', from: 1987, to: 1987, id: null }, // US p. 9 prints Mondia Italia; the saddle label is indistinct.
      { from: 1987, to: 1987, id: 5497 },
    ],
    'leather super turbo': [{ from: 1987, to: 1987, id: 5503 }], // 1987 Peugeot Triathlon: Selle Italia Super Turbo (maker not printed)
    'gti white leather': [{ from: 1987, to: 1989, id: 5461 }], // 1987 / 1989 Peugeot: Reydel GTi (5461 year_to 1980 -> 1989; judgement call 2026-11-02)
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'brooks professional leather pre softened honey finish': 5295, // Randonneur: Brooks Professional pre-softened (1987-2000)
    'selle italia turbo special lycra': 5519, // Record Ace Moderne: Turbo Special (row dated 1990; the only Turbo Special)
    'turbo white leather': [{ from: 1980, to: 1990, id: 5508 }], // 1989 Peugeot (FR) Dolomites / Galibier: Selle Italia Turbo, as bare "Turbo"
    'turbo white': [{ from: 1980, to: 1990, id: 5508 }], // 1989 Peugeot (NL) Galibier: Selle Italia Turbo, as bare "Turbo"
    'isca suede tornado': 5382, // 1986 Falcon Triomphe 12: Iscaselle Tornado (suede cover)
    'italia turbo white leather': 5508, // 1988 Peugeot (FR) table: Selle Italia Turbo
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    'regal': [{ from: 1970, to: 2000, id: 5561 }], // Selle San Marco Regal
    'turbo': [{ from: 1980, to: 1990, id: 5508 }, ...mbk1991Links(['C477 Super Record'], 5508)], // Peugeot catalogue and MBK portrait
    'sella italia turbo': [{ from: 1980, to: 1990, id: 5508 }], // 1985 Peugeot PY 10 FC (p. 3 caption)
    'selle italia turbo': [{ bike: 'C662CA Super Record', from: 1986, to: 1987, id: 5508 }, { id: undefined }],
    'selle royal': null,
    'ideale 2002 or treated leather': null, // 1976 PY 10: either / or, as the 1973 PX 10 either/or saddle (left unlinked)
    'brooks professional or ideale 90': null, // 1973 PX 10: two alternatives, not a Brooks Professional identification (spec 7624).
    // 1987 Raleigh Randonneur 18: "Brooks Professional, honey finish, pre-softened" -> 5295 Brooks Professional pre-softened (velobase dates the row 2000, treated as a misdate; the catalogue itself shows the saddle in 1987).
    'brooks professional honey finish pre softened': [{ from: 1987, to: 1990, id: 5295 }],
    // 1987 Raleigh (UK): brand + descriptor only; the matcher falls back to the bare Selle Royal brand row (5521).
    'selle royal aero pearl white': null,
    'selle royal triathlon': null,
    // 1986 Raleigh (US): brand + descriptor only; the matcher falls back to the bare Selle Royal brand row (5521), as the 1984 Aero values were nulled.
    'selle royal anatomical': null,
    'selle royal leather': null,
    'selle royal leather racing': null,
    'selle royal racing': null,
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'avocet leather racing 1': [{ from: 1980, to: 1991, id: 5258 }], // Avocet Racing I
    // 1993 Bianchi MTBs: "Ritchey Comp leather" is the Logic Comp, new for
    // 1992 (Italian-made leather, spring-steel rails); the Virata adds "Cro-mo
    // rails". The Logic Pro WCS (titanium rails) is the only other Comp-era row.
    'ritchey comp leather': 8410, // Ritchey Logic Comp Saddle
    'ritchey comp leather cro mo rails': 8410, // Virata
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'isca tornado black suede': 5382, // Team Replica: Iscaselle Tornado (suede cover)
    'isca tornado blue suede': 5382, // Road Ace
    // Selle Royal Aero: no Aero model row (the bare brand row 5521 was deleted 2026-10-23).
    'selle royal aero black': null,
    'selle royal aero black imitation suede': null,
    'selle royal aero silver': null,
    // c. 1984 De Rosa (ebykr scan).
    'selle italia super turbo or turbo': null, // C Record: either/or; the matcher hit the 1992 Super Turbo row
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'selle italia turbo junior': null, // Bambina: a smaller junior model; the matcher hits the adult Turbo
    'concor or rolls': null, // 1986 Colnago either/or spec; don't pick one
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'isca tornado suede': 5382, // Iscaselle Tornado (suede cover)
    // The catalog's "Zeus Leather" saddle is the DB's black suede Zeus.
    'zeus leather': 5708, // Zeus (black suede)
    // 1973 Raleigh. "B17N" is the B17 Narrow.
    'brooks b17n leather': 5310, // Brooks B17 Champion Narrow
    'brooks b17n': 5310,
    'brooks b17 leather': 5315, // Brooks B17 Champion Standard
    // Brooks c. 1991-95 brochure: the plain Professional (normal rivets, 10057) and the large-rivet
    // Team Professional (5303) are separate; the 1981 Bikecology sheet already has both rivet sizes.
    'brooks professional': [
      { bike: 'Grand Record', from: 1975, to: 1975, id: null }, // Saddle rivet size unresolved in the catalogue portrait.
      { bike: 'Grand Record', from: 1977, to: 1977, id: null },
      { bike: 'Le Champion', from: 1973, to: 1973, id: null },
      { to: 1980, id: 5303 }, // Team Professional
      { from: 1981, id: 10057 }, // Professional
    ],
    'brooks professional team special leather': 5304, // Brooks Team Professional "Team Special"
    'brooks professional leather team special': 5304, // 1974 Raleigh word order
    'brooks professional team special': 5304, // 1975 Raleigh
    'brooks professional best butt leather with copper rivets': 5303, // 1977 Raleigh Professional Mk V: copper rivets = standard Team Professional, not the polished-rivet Team Special
    'brooks professional best butt leather': 5303, // 1977 Raleigh Competition GS: Brooks Team Professional
    'brooks professional leather': [{ bike: 'Grand Record', from: 1973, to: 1973, id: null }, { to: 1980, id: 5303 }, { from: 1981, id: 10057 }], // 1974 Raleigh International / 1989 Randonneur
    'brooks b17 narrow leather': 5310, // 1974 Raleigh: Brooks B17 Champion Narrow
    // 1974 Motobecane (the seat post aside is not part of the saddle).
    'brooks professional with alloy seat post': 5303,
    'brooks professional with campagnolo seat post': 5303,
    // 1983 Bianchi.
    'cinelli #2': 5332, // Cinelli Unicanitor #2 suede
    // 1987 Bianchi.
    'selle italia special mundialita': 5497, // Selle Italia Mundialita
    'selle italia super mundialita': [{ from: 1985, to: 1990, id: 5497 }], // 1990 Bianchi Super Leggera, as above
    // 1985 Bianchi Strada / Randonneur 700: "ANA" read as the Selle Italia Anatomic (1979-85). The 1987
    // Raleigh "padded black anatomic" is past the row and stays unlinked.
    'selle italia ana': [{ from: 1979, to: 1985, id: 8759 }],
    'selle italia ana camoscio': [{ from: 1979, to: 1985, id: 8759 }],
    // 1991 Bianchi: “Bianchi / Avocet Gelflex AR-20” is the Avocet R20 GelFlex.
    'bianchi avocet gelflex ar 20': [{ from: 1991, to: 1991, id: 5249 }],
    // 1993 Bianchi. "Turbo-Matic" in 1993 is the Turbo Matic 2; bare "Flite"
    // is ambiguous across six variants, the original is the Titanium.
    'selle italia turbo matic': 5516, // Selle Italia Turbo Matic 2
    'selle italia flite': 5489, // Selle Italia Flite Titanium
    'avocet gelflex r20': 5249, // Avocet R20 GelFlex
    // 1986 Cinelli (Ten Speed Drive Imports).
    'concor rolls': 5563, // Selle San Marco Rolls
    'concor sc': 5547, // Selle San Marco Concor Supercorsa
    // 1982 Battaglin (catalogue spells it "Profil", as the DB row does).
    'san marco concor profil': 5544, // Selle San Marco Concor Profil
    'san marco concor super corsa': 5547, // Selle San Marco Concor Supercorsa
    // 1982 Peugeot (NL): Selle San Marco Corsaire 313 (1970-85); the DB has one row for the /1 and /2.
    'san marco 313 1': [{ from: 1970, to: 1985, id: 5553 }],
    'san marco 313 1 luxe race': [{ from: 1970, to: 1985, id: 5553 }],
    'san marco 313 2': [{ from: 1970, to: 1985, id: 5553 }],
    // 1982 Battaglin Marostica: GI-LUX 312 (1980-84). The 1978 Peugeot "Gilux race" predates it and 311 is
    // undated, so those stay unlinked.
    'san marco gi lux': [{ from: 1980, to: 1984, id: 5556 }],
    // 1970 Raleigh Grand Prix / Record: Wrights W3N, as the 1972 Raleighs print it.
    'wrights w3': [{ from: 1970, to: 1970, id: 5703 }],
    // 1981 Bianchi Super Corsa / Super Leggera: 3ttt 50/9 Criterium Competizione (row 1970-80, a year short).
    '3ttt competition': [{ from: 1970, to: 1981, id: 5230 }],
    unicanitor: [{ from: 1950, to: 1978, id: 5326 }], // 1975 Motobecane Team Champion, 1978 Falcon San Remo Equipe 76: the base Unicanitor Mod. 50 (1950-84)
    // 1974 Falcon (loaded as 1975 until 2026-10-08).
    'mattress': null, // generic; matcher hit a Brooks mattress saddle
    // Saddle link pass 2026-10-26 (from /linkCoverage).
    'brooks leather b17n': 5310, // 1981 Raleigh Super Course: Brooks B17 Champion Narrow, as 'brooks b17n'
    'brooks professional large head rivets': 5303, // 1981 Raleigh Professional: Team Professional ("large copper rivets")
    'isca tornado black': 5382, // 1983 Raleigh Team Replica: Tornado (suede cover), as the 1984 "ISCA Tornado Black Suede"
    'isca tornado blue': 5382, // 1983 Raleigh Road Ace, as the 1984 "ISCA Tornado Blue Suede"
    'isca tornado blue nabuk suede leather cover': 5382, // 1987 Raleigh Road Ace
    // Iscaselle numbered saddles, La Bicicletta Guida '88 scan 40 (2026-12-11).
    'isca 406 beige suede': [{ from: 1984, to: 1984, id: 13142 }], // 1984 Raleigh Competition 12
    'isca 406 black suede': [{ from: 1984, to: 1984, id: 13142 }], // 1984 Raleigh Corsa 12 / Sirocco 12
    'isca 407 stone suede': [{ from: 1983, to: 1983, id: 13143 }], // 1983 Raleigh Competition 12
    'isca 407 beige nabuk suede leather cover': [{ from: 1987, to: 1987, id: 13143 }], // 1987 Raleigh Competition 12 / Record Ace 12
    'sella italia anatomic': 8759, // 1984 Peugeot PCA 10: Selle Italia Anatomic (1979-85)
    // Judgement calls 2026-10-30.
    'selle italia padded black anatomic': [{ from: 1979, to: 1987, id: 8759 }], // 1987 Raleigh Maverick 18 Pro (row extended 1985 -> 1987)
    'cinelli suede slx': [{ from: 1985, to: 1988, id: 5338 }], // 1986 Raleigh Prestige: Volare SLX (frame is 531, so SLX is the saddle)
    // 1979 Peugeot (French catalogue).
    'course': null, // generic; hit Selle San Marco Mercier Course
  },
  Handlebars: {
    'cinelli eubios 26': [{ bike: 'Genius Strada', from: 1994, to: 1994, id: 10707 }], // Eúbios 26.0 in Guida '96, p. 128.
    // Exact fitments from the 1990 Bianchi US and 1991 Bianchi Japan tables.
    'sr mtb 224 power bulge': [{ from: 1990, to: 1990, id: 12826 }],
    'sakae mtb 227': [{ from: 1991, to: 1991, id: 12827 }],
    'sakae mtb 220': [{ from: 1991, to: 1991, id: 12825 }],
    '3ttt aero bars': [{ bike: 'Prologo', from: 1987, to: 1987, id: null }], // c.1987 Pinarello: 2745 only attested 1982; no bend/version established
    "cinelli 66 cotton tape rubber hoods": [{"bike":"Team Champion","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "philippe professional mb soft sleeves with turbor hoods": [{"bike":"Le Champion","from":1980,"to":1980,"id":2895}],
    // 1979 and 1981-84 Motobecane Le Champion: Philippe Professionnel 351; review in motobecane.md (2026-12-04).
    "philippe 8 professional anodized cotton tape and plugs": [{"bike":"Le Champion","from":1979,"to":1979,"id":2895}],
    "philippe professionnel mb soft sleeves with lever hoods": [{"bike":"Le Champion","from":1981,"to":1981,"id":2895}],
    "philippe professional anodized leather tape campagnolo lever hoods": [{"bike":"Le Champion","from":1982,"to":1983,"id":2895}],
    "philippe professional anodized motobecane sleeves": [{"bike":"Le Champion","from":1984,"to":1984,"id":2895}],
    "cinelli66 cotton tape rubber hoods": [{"bike":"Team Champion","from":1980,"to":1980,"id":null}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "cinelli 66 cotton tape and plugs": [{"bike":"Team Champion","from":1979,"to":1979,"id":2809}],
    "philippe professional cotton tape": [{"bike":"Grand Record","from":1977,"to":1977,"id":2895},{"bike":"Le Champion","from":1977,"to":1977,"id":2895}], // c.1977 Motobecane US, specifications pp.10-11.
    "pivo professional cotton tape": [{"bike":"Grand Jubile","from":1977,"to":1977,"id":11169}], // c.1977 Motobecane US, specifications pp.10-11.
    "pivo professional randonneur bend cotton tape": [{"bike":"Grand Touring","from":1977,"to":1977,"id":11169}], // c.1977 Motobecane US, specifications pp.10-11.
    // Koga-Miyata 1986 / Trek 1987 reviewed fitments; separate SR and H.L. MTB-210.
    'sr mtb 204 alloy': [{ bike: 'Terra Runner OR', from: 1985, to: 1985, id: null }],
    'sr mtb 204': [{ bike: 'K2', from: 1986, to: 1986, id: null }],
    'kusuki bmt 3 26 alloy': [{ bike: 'Trail Runner', from: 1986, to: 1986, id: null }],
    'hl mtb 210': null, // H.L. and SR share a number, not a proven identity
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'pivo professional soft stitched sleeves': [{ from: 1978, to: 1978, id: 11169 }],
    'philippe professional soft stitched sleeves': [{ from: 1978, to: 1978, id: 2895 }],
    'cinelli 66 cotton tape': [{ from: 1978, to: 1978, id: 2809 }],
    // Panasonic USA 1985-89 fitment rows (2026-11-16, sources 417-421); see known-catalogs/panasonic.md.
    'sr ctb alloy with alloy sleeve': 11325,
    'sr mtb 301': null,
    'sr mtb 301 chrome plated': null,
    'sr mtb 301 steel': null,
    'sr mtb 200 alloy': null,
    'kusuki light alloy wp b': null,
    'kusuki wp b alloy': null,
    'kusuki wp b light alloy': null,
    'kusuki wpr b randonneur style': null,
    'kusuki kd lb': null,
    'kusuki bmt ii 26b steel': null,
    'sr rnd': [{ bike: '1000', from: 1983, to: 1983, id: 2910 }, { bike: '610', from: 1983, to: 1983, id: 2910 }, { bike: '210', from: 1983, to: 1983, id: 2910 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr rnd randonneur alloy with cushion rubber grips': [{ bike: '1000', from: 1982, to: 1982, id: 2910 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctd alloy with cloth tape width: 390mm': [{ bike: '1200', from: 1982, to: 1982, id: 7888 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax with ogk plastic tape width: 400mm (for 520 560mm frames) 420mm (for 580 630mm)': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 2917 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr rnd randonneur alloy with cloth tape': [{ bike: '610', from: 1982, to: 1982, id: 2910 }, { bike: '610', from: 1981, to: 1981, id: 2910 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr rnd randonneur alloy': [{ bike: '1000', from: 1981, to: 1981, id: 2910 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctd alloy with yfc cloth tape width: 390mm (520mm 540mm) 420mm (560mm 580mm 600mm)': [{ bike: 'Pro Miyata', from: 1981, to: 1981, id: 7888 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctd alloy with artificial suede tape': [{ bike: '210', from: 1982, to: 1982, id: 7888 }, { bike: '310', from: 1982, to: 1982, id: 7888 }, { bike: '310', from: 1981, to: 1981, id: 7888 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctd alloy with cloth tape': [{ bike: '710', from: 1982, to: 1982, id: 7888 }, { bike: '912', from: 1982, to: 1982, id: 7888 }, { bike: '710', from: 1981, to: 1981, id: 7888 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ctd alloy': [{ bike: '912', from: 1981, to: 1981, id: 7888 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sakae rnd alloy': [{ bike: '610', from: 1980, to: 1980, id: 2910 }], // 1980 Miyata: printed component; see known-catalogs/miyata.md.
    // 1975 Motobecane Grand Jubile: named PIVO Professional; Brügelmann
    // 1973 p. 22 Pivo Profi, component 11169 (1973-78). Other Pivo cells
    // specify a randonneur bend or combine front/rear bars; leave unresolved.
    'pivo professional': [{ bike: 'Grand Jubile', from: 1975, to: 1976, id: 11169 }],
    'sakae ctd alloy': [{ bike: '912', from: 1980, to: 1980, id: 7888 }, { bike: '710', from: 1980, to: 1980, id: 7888 }, { bike: '310', from: 1980, to: 1980, id: 7888 }, { bike: '912', from: 1979, to: 1979, id: 7888 }, { bike: '800', from: 1979, to: 1979, id: 7888 }, { bike: '710', from: 1979, to: 1979, id: 7888 }, { bike: '600', from: 1979, to: 1979, id: 7888 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae rnd alloy randonneur': [{ bike: '1000', from: 1980, to: 1980, id: 2910 }, { bike: '1000', from: 1979, to: 1979, id: 2910 }, { bike: '400', from: 1979, to: 1979, id: 2910 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae world custom ws 410 alloy': [{ bike: '1200', from: 1979, to: 1979, id: 7887 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae special': [{ bike: '310', from: 1979, to: 1979, id: 7893 }, { id: undefined }], // 1979 Miyata: provisional SC bend.
    "men's: sakae special": [{ bike: '200', from: 1979, to: 1979, id: 7893 }, { id: undefined }], // 1979 Miyata: men's SC bend, provisional.
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    // Miyata Mod. 55 fitments, 1981–87: extend the reviewed 1986 55F mapping.
    // Scoped named-model judgement; F is not decoded. See known-catalogs/nitto.md.
    'nitto mdl 55 alloy with fujita leather grips width: 390mm (520mm 540mm frames) 410mm (560mm 580mm 610mm)': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 2878 }],
    'nitto mdl 55f alloy with fujita leather grips width: 390mm (520mm 540mm frames) 410mm (560 630mm)': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 2878 }],
    'nitto 55f alloy with cloth tape width: 390mm (500 540mm frames) 410mm (570mm 630mm)': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 2878 }],
    'nitto model 55f': [{ bike: 'Team Miyata-SL', from: 1984, to: 1984, id: 2878 }, { bike: 'Team Miyata', from: 1984, to: 1984, id: 2878 }, { bike: 'Pro Miyata', from: 1984, to: 1984, id: 2878 }],
    'nitto 55f alloy': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 2878 }, { bike: 'Pro Miyata', from: 1985, to: 1985, id: 2878 }, { bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 2878 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 2878 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 2878 }, { bike: 'Team Miyata', from: 1986, to: 1986, id: 2878 }, { bike: 'Pro Miyata', from: 1986, to: 1986, id: 2878 }],
    'nitto 55f': [{ bike: 'Team Miyata', from: 1983, to: 1983, id: 2878 }, { bike: 'Pro Miyata', from: 1983, to: 1983, id: 2878 }],
    'nitto olympiad b115 alloy': [{ bike: 'Pista', from: 1985, to: 1985, id: 2876 }, { from: 1986, to: 1986, id: 2876 }], // B115, Olympiade
    'nitto 804 aa alloy': [{ from: 1986, to: 1986, id: null }], // Ridge Runner / Terra Runner: B-804 AA, aluminium ATB bar
    // Judgement calls 2026-11-02: Sport 10 "SR 7D-701" -> SR 7D, 7/8 Drop (7894 year_to moved 1982 -> 1986; 701 read as a later code in the 7D range);
    // Omnium "NITTO Triathlon" -> Nitto NTR55, Triathlon Bar (8623 year_from moved 1989 -> 1986; the only Nitto triathlon bar row).
    'sr 7d 701': [{ from: 1986, to: 1986, id: 7894 }],
    'nitto triathlon': [{ from: 1986, to: 1986, id: 8623 }],
    'nitto heat treated dirtdrop': [{ from: 1989, to: 1989, id: 8607 }], // Bianchi Equinox: Nitto RM-013-14S, heat-treated MTB drop bar
    // 1986 Bianchi (DE) Specialissima X4: "3ttt Aero CCA" read as the Aero Dynamic Competizione (1984-89). Judgement call 2026-11-02.
    '3ttt aero cca leather wrap': [{ from: 1986, to: 1986, id: 8302 }],
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    '3ttt grand prix cushion tape': [{ from: 1986, to: 1991, id: 2768 }], // 1989 Record Ace Moderne / Road Ace Select: 3ttt CGP, Curva Record Grand Prix
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'cinelli type 64 cushion tape': 2802, // Cinelli 64 Giro d'Italia, 80's model (1980-88)
    'atax philippe tour de france cable groove': [{ from: 1982, to: 1989, id: 2902 }], // 1989 Peugeot (NL) Galibier: Philippe Tour de France 357 (Atax-Philippe)
    'cta alloy bike ribbon': 2782, // 1986 Peugeot (US) Galibier / Ventoux: ATAX CTA, as the 1984 GB "CTA"
    // 1989 Peugeot Aubisque / P SIS B Z 'Aspin': ATAX CTA racing bar (2782 year_to 1984 -> 1989; 2026-11-02). The Anjou's
    // "CTA alloy randonneur bars" stay unlinked: 2782 is a racing bend.
    'cta alloy racing bars': [{ from: 1989, to: 1989, id: 2782 }],
    'alloy racing bars aero cta bike ribbon white tape': [{ from: 1989, to: 1989, id: 2782 }],
    'cinelli 65 benotto tape': 2804, // 1986 Peugeot (US) table PZ 10: Cinelli 65 Criterium
    // Judgement calls 2026-10-30. 1984 Peugeot (GB) PGN 10 US Routier / Paris-Nice: plain CTA (Weinmann 506 with
    // standard levers rules out the aero-cable CTA; steel would be named). 2782 dated 1984 on this catalogue.
    cta: [{ from: 1984, to: 1984, id: 2782 }], // ATAX CTA
    // 1980 Raleigh Touring 14: an engraved ferrule is a double-tube centre, so not the RN-L bulge bar;
    // the RND is the "Road Champion" marked one.
    'sr light alloy randonneur with engraved ferrule': 2913, // Sakae/Ringyo (SR) WR, World Randonneur
    'atax franco italia thickened race bend 420 mm': 2897, // 1980 Peugeot (NL): Franco-Italia 352 (Atax branding), as 1978
    'atax race bend 420 mm': 2901, // 1980 Peugeot (NL) PL 8 M: course bend -> Franco Belge 354, as 1979
    steel: null, // 1981 Peugeot PL 50 M: bare material; matched Nitto B125, Steel by substring
    race: null, // 1982 Peugeot (NL) PH 8 M: bare bend type; matched Modolo Q-Race
    'philippe professionnel dural': 2895, // 1977 Peugeot (DE): Philippe Professionnel 351
    'philippe professionnel dural silver anodised': 2895,
    'philippe professionnel': 2895,
    'philippe professionnel to choice': 2895,
    'thickened franco italia': 2897, // 1978 Peugeot (NL): Franco-Italia 352 (Atax branding)
    'atax thickened chromed franco italia 420mm light alloy': 2897,
    'atax thickened franco italia racing bar 420mm light alloy countersunk bolt': 2897,
    'touring bend': null, // 1971 Peugeot children's bikes: generic bend, not the GB Touring Bend
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    '3ttt record competition superlight covered with black leather': 2767, // 3ttt Record Competizione Superleggero
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'shimano dura ace alloy engraved bend': 2917, // Road Ace: Shimano HD-7300, Dura-Ace AX
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'sakae ctd 390 mm': 7888, // Speciale-II / Strada: SR CTD, Custom Double Tube
    'sakae ctd 370 mm': 7888, // Rekord 26
    'nitto 105 390 mm': 2889, // Squadra: Nitto Universiade 105
    // 1987 Bianchi X4.
    '3ttt competizione aero': 8302, // 3ttt Aero Dynamic Competizione
    // 1987 Bianchi Mondiale / Giro: no bend named, and the only substring hit
    // is the early-model Merckx row.
    '3ttt competizione': null,
    // 1986 Colnago: the catalogue says "manubrio ed attacco 3TTT mod. 84
    // nero, pantografato" for bars and stem alike, but Mod. 84 is the AR84
    // stem (linked under Stems); the bar model is unidentified, so these
    // must never link to a stem row or a guessed bar.
    '3ttt black pantographed': null,
    '3ttt sport bend black pantographed': null, // Gentleman / Lady Sport
    '3ttt special aerodynamic ox horn bend': null, // Master Krono
    // 1973-75 Raleigh Professional / Team Professional: the GB alloy Maes with
    // engraved reinforcing ferrule (GB leaflet c. 1962); bare title match is
    // ambiguous across the four GB Maes rows.
    'gb maes alloy embossed': 2843, // GB Maes (alloy, with ferrule)
    'gb maes': 2843, // 1970 Falcon San Remo 92: alloy with ferrule is the only alloy Maes row in range for 1970
    'gb maes alloy engraved': 2843,
    '613 maes embossed': [{ from: 1962, to: 1975, id: 2843 }], // 1970 Professional Mk II, as the 1971-73 "G.B. Maes Alloy Embossed"
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'cinelli no 65 alloy bend': 2804, // Team Replica: Cinelli 65 Criterium
    'cinelli no 65 engraved alloy bend': 2804, // Gran Sport
    // 1982 Raleigh (UK "Racing Formula" brochure): the same two models print "Cinelli No. 65" in 1983-84.
    'cinelli alloy bend': [{ from: 1982, to: 1982, id: 2804 }], // Team Replica 12 / Gran Sport 12: Cinelli 65 Criterium
    'shimano dura ace alloy engraved': 2917, // Road Ace (600 AX bike): Shimano HD-7300, Dura-Ace AX
    'sr ctsd': [{ bike: '100', from: 1986, to: 1986, id: null }, { bike: '112', from: 1987, to: 1987, id: null }], // Miyata specifications; CTSD is distinct from CTD.
    // Miyata lists the SR Special by code. The 1983 90 specifies a different bend for the mixte.
    'sr sc 713': [{ from: 1983, to: 1983, id: 7893 }],
    'sr sc 713 steel': [{ from: 1984, to: 1984, id: 7893 }],
    'sr sc 713 northroad for mixte': [{ bike: '90', from: 1983, to: 1983, id: null }],
    'sr ctd': 7888, // Sakae/Ringyo (SR) CTD, Custom Double Tube (SR No. 18; 1987 Bianchi)
    // Ambiguous between "Cinelli 67 Pista" and "Cinelli 67 Pista (old
    // logo)"; a 1973 catalog predates the logo change.
    'cinelli pista handlebars': 2811, // Cinelli 67 Pista (old logo)
    // 1975 Motobecane.
    'philippe professional': 2895, // Philippe Professionnel
    // 1974-76 Peugeot PX 10 LE / PX 60: bare "Philippe" / "Philippe Dural", as the 1977-78 PX 10s'
    // Professionnel. Ranged so the 1982 PX 10 DU's bare "Philippe" stays unlinked.
    'philippe dural': null, // no edition names the Philippe model (2026-11-30)
    'aluminium race bend': null, // unbranded; named sister bars go through PEUGEOT_NAMED_FITMENTS
    'aluminium race bend cables routed through the bar': null,
    'aluminium race bike ribbon tape': null,
    "cinelli giro d'italia": 2801, // Cinelli 64 Giro D'Italia (70's model)
    // c.1994 Cinelli prints 25 without identifying the clamp diameter.
    'giro d’italia 25': null,
    // c. 1994 Cinelli MTBs (source 378): exact 3ttt ATB bar names, rows extended to 1994.
    '3t extreme': [{ bike: 'Velociraptor', from: 1994, to: 1994, id: 8307 }], // 3ttt CEXT, Extreme
    '3t procompe': [{ bike: 'Argento Vivo', from: 1994, to: 1994, id: 8331 }], // 3ttt CPRO, MTB Procompe
    // Cinelli prints the butted Prolight MTB bar as Pro Light.
    '3t pro light': [{ bike: 'Genius Soft Machine', from: 1994, to: 1994, id: 13174 }, { bike: 'Genius Machine', from: 1994, to: 1994, id: 13174 }], // 3ttt Prolight
    // 1990 Bianchi Signature 2 is a mountain bike: 'ITM Pro' is not the road ITALIA-Pro 2854 (cleared 2026-12-05).
    'itm pro': null,
    'itm pista': [{ from: 1985, to: 1990, id: 9194 }], // 1990 Bianchi Pista: the only ITM track bar (1985-88)
    // 1984 Raleigh Corsa 12: Cinelli 65 Criterium, as the 1983 Gran Sport "Cinelli No. 65 engraved alloy bend".
    'cinelli engraved alloy bend': [{ from: 1975, to: 1988, id: 2804 }],
    // 2026-10-08 link-gap pass (weakest categories).
    // 1974 Motobecane Le Champion: the only plain "Record" bar; the Record
    // Competizione rows are a different (named) model.
    // Ranged 2026-10-10: the 1981 Bianchi's plain "T.T.T. Rekord" is not the
    // 1st version and the DB has no later plain Record bar.
    '3ttt record': [{ to: 1975, id: 2771 }], // 3ttt Record (1st Version)
    // 1975 Raleigh Professional Track: the Racing Team Service PISTA row is
    // undated and the later line; this one covers 1975.
    '3ttt track bend': 2753, // 3ttt Record Competizione Track (Pista)
    // 1983 Bianchi Eco Pista: maker-only TTT does not identify a handlebar model.
    '3ttt': [{ bike: 'Eco Pista', from: 1983, to: 1983, id: null }],
    // 1985 Raleigh Prestige (road): RY-RC Royal-Racer is the track bar.
    'sr royal special racing bend alloy': 7884, // Sakae/Ringyo (SR) RY-978, Royal-978
    // 1979 Peugeot: French bend names from the ATAX / Guidons Philippe 1982
    // catalogue, whose only "Course" bend is the Franco-Belge 354 (steel A 354,
    // dural D/DG 354). Only PX 10 C names ATAX; the rest are inferred from the
    // bend name. "Course front, Tessinois rear" (tandems) is two bars, unlinked.
    'atax course dural': 2901, // Philippe Franco Belge 354
    'course': null, // unbranded bend names stay text (2026-11-30)
    'course type': null,
    'course type dural': null,
    'course dural': null,
    'dural course': null,
    'steel course': null,
    'helvetia type': 8502,
    'sport helvetia type': 8502,
    'sport dural helvetia type': 8502,
    // 1980 Peugeot (NL) PX 18 M: the 430 mm Helvetia bend is the row's own width.
    'atax helvetia demi course 430 mm': [{ from: 1979, to: 1982, id: 8502 }],
    helvetia: [{ from: 1979, to: 1982, id: 8502 }],
    'dural helvetia type': [{ from: 1979, to: 1982, id: 8502 }], // 1982 Peugeot (FR) PX 18 S
    'randonneur bend': 8500, // Philippe Randonneur 355
    // 1983-84 Raleigh Competition / Rapide: the alloy SR Custom bar is CT-L
    // (CT-S is the steel one).
    'sr custom engraved italienne alloy bend': 7889, // Sakae/Ringyo (SR) CT-L, Custom-L
    'sr custom engraved alloy bend': 7889,
    // 1985 Bianchi Campionissimo: retitled "Nitto Mod. 165" (Nitto No. 6, 1980).
    'nitto 165 400 mm': 2877,
    // 1985 Bianchi Bambina: the only 340mm junior bar in Nitto No. 11 (1989).
    'nitto junior 340 mm': 8622, // Nitto B110AA
    // Handlebar link pass 2026-10-26 (from /linkCoverage).
    'philippe professionnel thickened 420 mm': 2895, // 1982 Peugeot PXN 10: Philippe Professionnel 351
    '3ttt record competizione super leggero leather covered': 2767, // 1978 Bianchi Specialissima: 3ttt Record Competizione Superleggero
    '3ttt tourist 75': 8844, // 1978 Bianchi Rekord/745: 3ttt 400/3/4, Touriste Mod. 75
    '3ttt duralumin english model': 8845, // 1981 Bianchi Super Turismo: 3ttt 300/5, Inglese (Viaggio)
    'vantoux gb': 2848, // 1972 Raleigh Professional Track: GB Ventoux, as 1973-74
    'gb maes engraved anodized silver': 2843, // 1976 Raleigh Team Professional: GB Maes (alloy, with ferrule), as 1974-75
    "cinelli 64's": 2802, // 1986 Raleigh Prestige: Cinelli 64 Giro d'Italia (80's model)
    'atax franco italia': 2897, // 1983 Peugeot UO 12 Sprint: Franco-Italia 352 (Atax branding), as 1978 / 1980
    'aluminium franco italia inscription': 2897, // 1982 Peugeot PH 10 S
    'course steel bend': null, // unbranded (2026-11-30)
  },
  Stems: {
    'sr royal km forged alloy extension: 70mm (500mm frame) 80mm (550mm) 100mm (570mm 600mm) 120mm (630mm)': [{ bike: '912', from: 1982, to: 1982, id: null }, { id: undefined }],
    'sr aerox anodized': [{ bike: '912', from: 1986, to: 1986, id: 12923 }, { id: undefined }], // Sakae P-7 names the Aerox stem AE.
    'sakae ry km forged alloy': [{ bike: '912', from: 1980, to: 1980, id: null }, { id: undefined }], // 1980 Miyata: Royal KM.
    // 1989 De Rosa p. 5 shows the 2002 marking on the signed stem.
    '3ttt pantographed': [{ bike: '35° Anniversario', from: 1989, to: 1989, id: 8309 }, { id: undefined }],
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'nitto dynamic ii 90 degree': [{ bike: 'Virata', from: 1991, to: 1991, id: 6614 }],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "3ttt criterium": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: null }, { bike: "C477 Super Record", from: 1991, to: 1991, id: null }, { bike: "C977 Record Max", from: 1991, to: 1991, id: null }],
    'cinelli i r pantograph': [{ from: 1985, to: 1985, id: 6491 }],
    '3ttt mod "84" pantograph': [{ from: 1985, to: 1985, id: 6424 }],
    '3ttt record pantograph': [{ from: 1985, to: 1985, id: 6404 }],
    "cosmos alloy; stem lengths vary with frame sizes": [{"bike":"Mirage","from":1985,"to":1985,"id":9204},{"bike":"Nomade","from":1985,"to":1985,"id":9204}], // 1985 Motobecane general catalogue p.6; brand notes.
    // 1986 Miyata / Koga: named Kusuki Rocky 2; maker-free Rocky II remains unresolved.
    'kusuki rocky 2 alloy black': [{ bike: 'Trail Runner', from: 1986, to: 1986, id: null }],
    'rocky ii alloy': null,
    // Panasonic USA 1985-89 fitment rows (2026-11-16, sources 417-421); see known-catalogs/panasonic.md.
    'kusuki s win alloy': null,
    'kusuki win σ': null,
    'nitto triathlon': [{ bike: 'Omnium', from: 1987, to: 1987, id: 8592 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto young ii black': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 8590 }, { bike: '912', from: 1987, to: 1987, id: 8590 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto ntc a gmg': [{ bike: 'Aero Miyata', from: 1987, to: 1987, id: 8589 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto ntc a black': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 8589 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 8589 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 8589 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto mt 6': [{ bike: 'Terra Runner', from: 1987, to: 1987, id: 8587 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto mt 6 black': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 8587 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto mt 5 black': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 8586 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'royal ii alloy stem': [{ bike: '912', from: 1983, to: 1983, id: 8230 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dura ace ax stem': [{ bike: 'Team Miyata', from: 1983, to: 1983, id: 6678 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr mts 100 black anodized': [{ bike: 'Terra Runner OR', from: 1985, to: 1985, id: 10846 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'nitto pro aa': [{ bike: 'Team Pista', from: 1985, to: 1985, id: 8560 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'sr mts 110 alloy': [{ bike: 'Street Runner', from: 1985, to: 1985, id: 6666 }, { bike: 'Street Runner', from: 1984, to: 1984, id: 6666 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sr mts 100 alloy': [{ bike: 'Terra Runner', from: 1984, to: 1984, id: 10846 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sr royal 2': [{ bike: '912', from: 1984, to: 1984, id: 8230 }, { bike: '1000', from: 1984, to: 1984, id: 8230 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ah alloy extension: 60mm (19 1 2" frame) 80mm (21" 22") 100mm (23" 25" 27")': [{ bike: '210', from: 1982, to: 1982, id: 7902 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr royal ii forged alloy extension: 70mm (19 1 2" frame) 80mm (21") 100mm (23") 120mm (25")': [{ bike: '1000', from: 1982, to: 1982, id: 8230 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sugino hp gl extension: 80mm (500 540mm frames) 105mm (570mm) 120mm (600 630mm)': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 6690 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax extension: 80mm (520mm frame) 100mm (540 560mm) 120mm (580 630mm)': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 6678 }, { bike: 'Team Miyata', from: 1982, to: 1982, id: 6678 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ah alloy extension: 60mm (19 1 2" frame) 80mm (21") 100mm (23" 25")': [{ bike: '610', from: 1981, to: 1981, id: 7902 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ah alloy extension: 60mm (19 1 2" frame) 80mm (21" 22") 100mm (23" 25")': [{ bike: '310', from: 1982, to: 1982, id: 7902 }, { bike: '310', from: 1981, to: 1981, id: 7902 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr royal ii forged alloy extension: 60mm (19 1 2" frame) 80mm (21") 100mm (23") 120mm (25")': [{ bike: '912', from: 1981, to: 1981, id: 8230 }, { bike: '1000', from: 1981, to: 1981, id: 8230 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax extension 80mm (520mm frame) 100mm (540mm 560mm) 120mm (580mm 610mm)': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 6678 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sakae sr ah alloy': [{ bike: '710', from: 1980, to: 1980, id: 7902 }, { bike: '610', from: 1980, to: 1980, id: 7902 }, { bike: '310', from: 1980, to: 1980, id: 7902 }, { bike: '912', from: 1979, to: 1979, id: 7902 }, { bike: '800', from: 1979, to: 1979, id: 7902 }, { bike: '710', from: 1979, to: 1979, id: 7902 }, { bike: '600', from: 1979, to: 1979, id: 7902 }, { bike: '400', from: 1979, to: 1979, id: 7902 }, { bike: '310', from: 1979, to: 1979, id: 7902 }, { bike: '200', from: 1979, to: 1979, id: 7902 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae apex ah forged alloy': [{ bike: '1000', from: 1980, to: 1980, id: 7901 }, { bike: '1000', from: 1979, to: 1979, id: 7901 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae new royal esl forged alloy with titanium bolt': [{ bike: '1200', from: 1979, to: 1979, id: 6662 }], // 1979 Miyata: printed component; see catalogue review notes.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'cinelli titanio grammo': [{ from: 1994, to: 1994, id: 6497 }],
    'cinelli grammo titanio ahead': [{ from: 1994, to: 1994, id: null }],
    'cinelli x a': [{ from: 1994, to: 1994, id: 6503 }],
    'cinelli oyster': [{ from: 1994, to: 1994, id: null }],
    'nitto dynamic iii 90 degree': null, // 1991 Bianchi Virata / Alfana: no Dynamic III row (8562 is the 1980 Dynamic, 6614 the 1989 Dynamic-2)
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'cinelli type 1e alloy': 6490, // Cinelli 1E (the only 1E row, dated 1980-86)
    'suntour xc stem': 6695, // 1986 Peugeot (US) Canyon Express: SunTour MS-1400, XC (1984-88) (// linkCoverage pass 2026-10-30)
    'cta dural': 6452, // 1988 Peugeot (FR) Comète: ATAX CTA (XA style)
    // 1988-89 Peugeot road bikes (2026-11-02): ATAX CTA, as the 1986-87 "CTA" stems above (6452 year_to 1987 -> 1989).
    // Bike-keyed for bare "CTA": the 1989 Alpine Express / VTT Express MTBs also print "CTA", and 6452 is an aero road stem.
    'cta': [{ bike: 'PG SIS', from: 1987, to: 1987, id: 6452 }, { bike: 'Aspin', from: 1989, to: 1989, id: 6452 }, { bike: 'Chamonix', from: 1989, to: 1989, id: 6452 }],
    'cta alloy': [{ from: 1989, to: 1989, id: 6452 }], // Mont Blanc / Aubisque / Anjou
    'dural cta': [{ from: 1987, to: 1987, id: 6452 }], // 1988 A 400 'Comète'
    'alloy racing aero cta': [{ from: 1989, to: 1989, id: 6452 }], // 1989 P SIS B Z 'Aspin'
    // ATAX PSC Course stem (8508, 60-120 mm; year_to 1982 -> 1987). "BF" on the 1987 Tourmalet / Saint-Bernard is unexplained (judgement call 2026-11-02).
    'atax psc 90': [{ from: 1987, to: 1987, id: 8508 }], // 1987 Peugeot Comète
    'atax psc bf': [{ from: 1987, to: 1987, id: 8508 }],
    // 1986 Falcon K2: SR MTS-101 (1980-90), as the 1986 Raleigh Elkhorn below.
    'sr mts 101': [{ from: 1986, to: 1986, id: 6661 }],
    'atax asc dural': 8507, // 1988 Peugeot (FR) Santé: ATAX ASC, Aerodynamic (row ends 1988)
    'atax asc h dural': 8507, // 1988 Peugeot (FR) Chorus / Perthus: ASC H, taken as an ASC version
    'alloy ah': null, // 1985 Raleigh Pursuit: no maker printed
    'atax asc anodised': 8507, // 1986 Peugeot (FR) PY 10 FC: ATAX ASC, Aerodynamic
    'dural atax asc': 8507, // 1986 Peugeot (FR) PRO 10
    'cta alloy aero': 6452, // 1986 Peugeot (US) Galibier / Ventoux / Tourmalet / Avoriaz: ATAX CTA (XA style, aero)
    'atax alloy aero': 6449, // 1986 Peugeot (US) Mont Cenis / Triathlon: ATAX (aero, XA style)
    'cinelli ir': 6491, // 1986 Peugeot (US) table PZ 10: "IR" is the Cinelli 1R
    // Judgement calls 2026-10-30. Unqualified "Royal" = the base NRY (SL / ESL would be named); 7899 redated 1980 -> 1979.
    'sr royal': [{ from: 1979, to: 1982, id: 7899 }], // 1979 Raleigh Professional Mk V / Competition GS: SR NRY, New Royal
    // Branded AH stem = SR's base SR-AH (7902 redated to 1986 on these); bare "Alloy AH" (1985 Raleigh Pursuit) stays unlinked.
    'sakae ah': [{ from: 1980, to: 1986, id: 7902 }], // 1985 Bianchi Strada
    'sr ah alloy': [{ from: 1980, to: 1986, id: 7902 }], // 1986 Raleigh Technium 440 USA
    // 1982 Battaglin: Cinelli 1/R is the 1R (1/Record); the early version ends 1979.
    'cinelli 1 r': [{ from: 1973, to: 1979, id: 6492 }, { from: 1980, to: 1985, id: 6491 }], // 1973 Cinelli catalogue attests the early 1/Record
    // c. 1994 Cinelli model table: Proxima PIANTONE is 1/E, the existing 1E stem.
    'cinelli 1 e': [{ bike: 'Proxima', from: 1994, to: 1994, id: 6490 }],
    'cinelli oyster': [{ bike: 'Supercorsa', from: 1994, to: 1994, id: 6499 }],
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'ritchey force': [{ from: 1988, to: 1992, id: 8400 }], // Force Directional (Mountain)
    'ritchey force comp': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 8399 }], // 1991 Bianchi Grizzly (MTB): Force Comp (Mountain); bike-keyed so a road bike's bare "Force Comp" doesn't take the Mountain row (8401 is Road)
    'ritchey force comp ht butted': [{ from: 1989, to: 1992, id: 8399 }], // Force Comp (Mountain)
    'nitto mt 80aa': [{ from: 1989, to: 1990, id: 8579 }], // Nitto MT-80
    // 1985 Bianchi Squadra: the Technomic Aero is a later model than the plain
    // Technomic (Nitto No. 6, 1980) and has no DB row; don't let the matcher take it.
    'nitto technomic aero 80 mm (510) 90 mm (530 550)': null,
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'cinelli 1a': 6489, // Team Replica: Cinelli 1A (winged "C" logo), as the 1983 'cinelli no 1a'
    cinelli: null,
    // 1986 Colnago: "attacco 3TTT mod. 84 nero" = the black AR84N (1986-91), not the silver AR84.
    '3ttt mod 84': 8296, // 3ttt AR84N, Mod. 84 (black)
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'cinelli no 1a': 6489, // Team Replica / Gran Sport: Cinelli 1A (winged "C" logo), latest 1A row
    'sr apex forged alloy': 7901, // Competition / Record Ace: SR AX-AH, Apex
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'forged alloy': null, // generic; substring-hits the 1950s GB Hiduminium spearpoint
    'sr ax; ah': 7901, // Sakae/Ringyo (SR) AX-AH, Apex (SR No. 18; 1981 Kalkhoff)
    // 1975 Motobecane: the Giro d'Italia bar was paired with the 1A stem; the winged-"C" 1A starts 1978.
    "cinelli giro d'italia": null, // the bar name does not identify the stem (1A or 1R), 2026-11-30
    // 1981 Kalkhoff. Cinelli's "Super Record" stem is the 1R (1/Record).
    'cinelli super record': 6491, // Cinelli 1R (1/Record)
    'shimano 600 ax': 6674, // Shimano HS-6300, 600 AX
    // 1987 Bianchi.
    '3ttt ar84': 6424, // 3ttt AR84, Mod. 84 (Record 84)
    // c. 1994 Cinelli Velociraptor: Cinelli spells the mountain-bike Pro Chrome as Procrome.
    '3ttt procrome': 12892, // 3ttt Pro Chrome MTB
    // 1983-84 Bianchi: a maker-only TTT stem does not identify a particular model.
    '3ttt': [
      { bike: "Campione d'Italia", from: 1983, to: 1983, id: null },
      { bike: 'Campione del Mondo', from: 1983, to: 1983, id: null },
      { bike: 'Nuovo Racing', from: 1983, to: 1983, id: null },
      { bike: 'Super Leggera', from: 1983, to: 1983, id: null },
      { bike: 'Tipo Corsa', from: 1983, to: 1983, id: null },
      { bike: 'Eco Pista', from: 1983, to: 1983, id: null },
      { bike: 'Super Leggera', from: 1984, to: 1984, id: null },
      { bike: 'Tipo Corsa', from: 1984, to: 1984, id: null },
      { from: 1983, to: 1984, id: 6404 }, // 3ttt AR, Record
    ],
    // 1973-75 Raleigh / 1974 Motobecane "T.T.T. Record": the 1970s Mod. 1
    // Record Strada; 1975 Raleighs say "New ...", taken as the 2nd version.
    // The Professional Track DL 175 gets the Mod. 2 Record Pista instead.
    '3ttt record alloy': [
      { bike: 'Professional Track DL 175', id: 6420 }, // 3ttt Mod. 2, Record Pista (64 degree)
      { to: 1974, id: 6417 }, // 3ttt Mod. 1 Record Strada (first version)
    ],
    // 1981 Bianchi Super Turismo "T.T.T. Rekord": the AR Record (1980-91), as the 1983-84
    // bare-"TTT" rule; the same catalogue names the Mod. 78 separately.
    '3ttt record': [{ to: 1974, id: 6417 }, { from: 1980, to: 1991, id: 6404 }],
    '3ttt record specific sizes': [
      { bike: 'Rekord 748', from: 1981, to: 1981, id: null },
      { from: 1980, to: 1991, id: 6404 },
    ],
    '3ttt record lightweight alloy': [{ to: 1974, id: 6417 }],
    'new 3ttt record': [{ bike: 'Professional Track DL 175', id: 6420 }],
    // 1972-73 Raleigh Professional Track DL 175: the 1974-76 specs on the same model link the Mod. 2 Record Pista.
    'alloy 3ttt': [{ bike: 'Professional Track DL 175', id: 6420 }],
    '3ttt 110 mm': [{ bike: 'Professional Track DL 175', id: 6420 }],
    // 1982 Bianchi Super Pista: the Mod. 2 Record Pista; explicit track designation.
    '3ttt track': null, // maker plus "track" does not identify the stem (2026-11-30)
    // 1982 Raleigh Team Replica 12 / Gran Sport 12: the same models print "Cinelli No. 1A" in 1983.
    'cinelli alloy': [{ from: 1982, to: 1982, id: 6489 }], // Cinelli 1A (winged "C" logo)
    'new 3ttt record alloy': [{ from: 1975, to: 1976, id: 6416 }], // 3ttt Mod. 1 Record Strada (2nd version); the 1976 Professional Mk IV repeats the 1975 text
    'itm 400': 6564, // ITM 400 Racing
    'sr custom': 8234, // Sakae/Ringyo (SR) CT, Custom (6659 "SR CUSTOM" merged into it 2026-10-28)
    // 1983-89 Raleigh "SR / Sakae Custom light alloy", as `sr custom` above: SR CT, Custom (1978-89; widened from
    // 1987 to the 1988-89 Raleigh and 1989 Bianchi catalogues 2026-11-01). The 1984 "Custom Alloy" names no maker;
    // the other 1984 Raleighs print SR Custom.
    'sr custom light alloy': [{ from: 1978, to: 1989, id: 8234 }],
    'sakae custom light alloy': [{ from: 1978, to: 1989, id: 8234 }],
    'sr custom alloy': [{ from: 1978, to: 1989, id: 8234 }], // 1989 Raleigh Delta / Elix / Quadra II / Strada
    'sr ct': [{ from: 1978, to: 1989, id: 8234 }], // 1989 Bianchi Brava / Limited / Sport SX
    'custom alloy': [{ from: 1984, to: 1984, id: 8234 }],
    // 1986 Raleigh "SR CT (forged) alloy": SR CT, Custom (1978-87).
    'sr ct alloy': [{ from: 1978, to: 1987, id: 8234 }],
    'sr ct forged alloy': [{ from: 1978, to: 1987, id: 8234 }],
    // 1982 Peugeot (FR) PY 10 S: the catalogue table put "CFC 80" on the bar line; CFC is the ATAX stem.
    'atax cfc 80 anodised silver': [{ from: 1982, to: 1984, id: 8512 }],
    // 1985 Raleigh (Sheldon Brown scan).
    'sr ae alloy aero black': 6657, // Sakae/Ringyo (SR) Aero
    // 1986 Cinelli (Ten Speed Drive Imports).
    'cinelli mod 1 r': 6491, // Cinelli 1R (1/Record)
    'cinelli 1 a': 6489, // Cinelli 1A (winged "C" logo, 1978-82)
    'cinelli mod 1 a': 6489, // Cinelli 1A (winged "C" logo, 1978-82)
    // 1979 Peugeot (French catalogue).
    'atax forged dural anodised hidden expander': 6447, // ATAX (1A style)
    // 1973 Raleigh. Also substring-hits the 1950s Hiduminium spearpoint.
    'gb forged alloy': 6533, // GB Forged
    // The 1974–76 US Raleigh specification tables name Neta on the International.
    'gb forged alloy neta': [{ bike: 'International DL 170', from: 1974, to: 1976, id: 6541 }],
    // 1977 US Raleigh p. 4 names BiBa on the Competition GS.
    'gb forged alloy biba with allen expander & binder bolts': [{ bike: 'Competition GS', from: 1977, to: 1977, id: 6537 }],
    // Stem link pass 2026-10-26 (from /linkCoverage).
    // 1987 Bianchi Limited / Squadra / Pista and 1990 Campione d'Italia: ITM Mod. 200 (row 1985-88).
    'itm 200': [{ from: 1985, to: 1990, id: 9202 }],
    'itm 100': [{ from: 1985, to: 1988, id: 9203 }], // 1987 Bianchi Campione d'Italia: ITM Mod. 100
    'itm 100 black': [{ from: 1987, to: 1987, id: 9203 }], // 1987 Bianchi Campione d'Italia: catalogue specifies black finish
    'itm 300': [{ from: 1985, to: 1988, id: 9201 }], // 1987 Bianchi Trofeo: ITM Mod. 300
    'atax asc anodized': 8507, // 1984 Peugeot PRO 10 / PY 10: ATAX ASC Aerodynamic (1982-84)
    'atax cfc 80 aluminium': 8512, // 1982 Peugeot PX 10 DU: ATAX CFC Forged Race
    'atax cfc alloy': 8512, // 1984 Peugeot PX 10 DU '979', as the 1982 PX 10 DU
    'atax cfc aluminium': 8512, // 1984 Peugeot PX 10 DU
    '3ttt model 78 specific sizes': 8849, // 1981 Bianchi Super Corsa / Super Leggera: 3ttt 200/6, Record Strada Mod. 78
    'sun tour superbe forged light alloy fluted': 6694, // 1980 Raleigh Superbe: SunTour RS-1000 Superbe (1979-84)
    'sr mts 101 adjustable alloy': 6661, // 1986 Raleigh Elkhorn: SR MTS-101 (1980-90)
    'nitto mt1 4 bolt alloy clamp': 9412, // 1987 Raleigh Maverick 18 Pro: Nitto MT-1 (two-piece clamp MTB stem)
    // 1989 Bianchi US catalogue (gringineer scans).
    'itm 400 laser etched anodized': [{ from: 1989, to: 1989, id: 6564 }], // ITM 400 Racing
    'itm 200 laser etched': [{ from: 1989, to: 1989, id: 9202 }], // ITM Mod. 200
  },
  Shifters: {
    'campagnolo 1013 5 1013 6 record braze on': [{ bike: 'Professional 13 S', from: 1981, to: 1981, id: 5989 }, { id: undefined }],
    'campagnolo triomphe 0118042 0118043': [
      { bike: 'Triomphe 12', from: 1986, to: 1986, id: 6002 },
      { id: undefined },
    ], // Individually mounted braze-on levers pictured on Falcon p. 3.
    'accushift plus express': [{ bike: 'Ocelot', from: 1991, to: 1991, id: 7972 }, { bike: 'Nyala', from: 1991, to: 1991, id: 7972 }, { bike: 'Ibex', from: 1991, to: 1991, id: 7970 }], // Seven-speed X-Press pairs; user-approved group and gearing inferences.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'shimano ultegra sis hyperglide': [{ bike: 'Virata', from: 1991, to: 1991, id: 6144 }],
    'shimano 105 sc sis hyperglide': [{ bike: 'Alfana', from: 1991, to: 1991, id: 6133 }],
    'shimano exage 500ex sis hyperglide': [{ bike: 'Forza', from: 1991, to: 1991, id: 6176 }],
    'shimano exage 300ex sis hyperglide': [{ bike: 'Premio', from: 1991, to: 1991, id: 6175 }], // SL-A400 seven-speed SIS family.
    'accushift plus multimount thumb shifters': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 6311 }, { bike: 'Sika', from: 1991, to: 1991, id: 6310 }],
    'shimano deore dx hyperglide thumb shifters': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 6156 }],
    'campagnolo syncro': [{ bike: 'Tre Cime', from: 1987, to: 1987, id: null }], // c.1987 Pinarello: first Syncro / C-Record / Syncro II not distinguished
    "campagnolo shift levers": [{"bike":"Grand Record","from":1985,"to":1985,"id":null}], // 1985 Motobecane general catalogue p.6; brand notes.
    "pub10 stem ratchet gears": [{"bike":"Nomade 2","from":1981,"to":1981,"id":7796}], // 1981 Motobecane US, pp.14-15; brand notes.
    "pub10 stem shifters": [{"bike":"Nomade 1","from":1981,"to":1981,"id":7796}], // 1981 Motobecane US, pp.14-15; brand notes.
    "vx (ld1900) downtube shifters": [{"bike":"Super Mirage","from":1983,"to":1983,"id":6265},{"bike":"Super Mirage","from":1982,"to":1982,"id":6265},{"bike":"Super Mirage","from":1981,"to":1981,"id":6265}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "pub10 stem ratchet shifters": [{"bike":"Super Mirage","from":1980,"to":1980,"id":7796},{"bike":"Grand Touring","from":1980,"to":1980,"id":7796}],
    "suntour vx (ld1900) downtube shifters": [{"bike":"Super Touring","from":1980,"to":1980,"id":6265},{"bike":"Grand Jubile","from":1980,"to":1980,"id":6265}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "shimano lb 180 downtube shifters": [{"bike":"Grand Sprint","from":1979,"to":1979,"id":7114}],
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'sun tour stem power shifters': [
      { bike: 'Mirage', from: 1978, to: 1978, id: 7796 },
      { from: 1978, to: 1978, id: 6263 },
    ],
    'sun tour down tube power shifters': [{ from: 1978, to: 1978, id: 8056 }],
    'shimano slz 401': [{ bike: 'Nimbus', from: 1987, to: 1987, id: 6194 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano sl z 401 stem shifter': [{ bike: '100', from: 1987, to: 1987, id: 6194 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour ld 5100plg': [{ bike: 'Street Winder', from: 1987, to: 1987, id: 6290 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano sl mt 50': [{ bike: 'Path Winder', from: 1987, to: 1987, id: 7164 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano ms40 sis shifter': [{ bike: 'Valley Runner', from: 1987, to: 1987, id: 6126 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano ms 55 sis shifter': [{ bike: 'Trail Runner', from: 1987, to: 1987, id: 6127 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour xc sport 7000 ic': [{ bike: 'Terra Runner', from: 1987, to: 1987, id: null }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore sis shifter': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 6157 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore xt sis shifter': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 6159 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano sl s434 sis shifter': [{ bike: '512', from: 1987, to: 1987, id: 6128 }, { bike: '312', from: 1987, to: 1987, id: 6128 }, { bike: '615 GT', from: 1987, to: 1987, id: 6128 }, { bike: '215 ST', from: 1987, to: 1987, id: 6128 }, { bike: '112', from: 1987, to: 1987, id: 6128 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 105 sis shifter': [{ bike: '712', from: 1987, to: 1987, id: 6130 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex sis shifter': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 6149 }, { bike: 'Omnium', from: 1987, to: 1987, id: 6149 }, { bike: '912', from: 1987, to: 1987, id: 6149 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace 6 speed sis shifter': [{ bike: 'Aero Miyata', from: 1987, to: 1987, id: 6164 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace 7 speed sis shifter': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 6165 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 6165 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 6165 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour thumb shifter': [{ bike: 'Ridge Runner', from: 1983, to: 1983, id: 6307 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour ld 1000 shifter': [{ bike: '90', from: 1983, to: 1983, id: 6283 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour pdl m shifter': [{ bike: '610', from: 1983, to: 1983, id: 6264 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'a 105 top mount shifter': [{ bike: '310', from: 1983, to: 1983, id: 6132 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano at 50 shifter': [{ bike: 'Terra Runner OR', from: 1985, to: 1985, id: 7192 }, { bike: 'Street Runner', from: 1985, to: 1985, id: 7192 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex top mount shifter': [{ bike: '912', from: 1985, to: 1985, id: 6148 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano gmg side mount shifter': [{ bike: '912', from: 1986, to: 1986, id: null }, { id: undefined }], // GMG side mount does not identify the selector.
    'shimano new dura ace shifter': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 6164 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour ub 10 shifter': [{ bike: '100', from: 1984, to: 1984, id: 6288 }, { bike: '90', from: 1984, to: 1984, id: 6288 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano slz 401 top mount shifter': [{ bike: '110', from: 1984, to: 1984, id: 6194 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour msm shifter': [{ bike: 'Terra Runner', from: 1984, to: 1984, id: 7800 }, { bike: 'Street Runner', from: 1984, to: 1984, id: 7800 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour power thumb shifter': [{ bike: 'Ridge Runner', from: 1985, to: 1985, id: 6307 }, { bike: 'Ridge Runner', from: 1984, to: 1984, id: 6307 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour arx shifter': [{ bike: '610', from: 1984, to: 1984, id: 6272 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 105 top mount shifter': [{ bike: '310', from: 1985, to: 1985, id: 6132 }, { bike: '310', from: 1984, to: 1984, id: 6132 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex top mount shifter': [{ bike: '912', from: 1984, to: 1984, id: 6148 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex': [{ bike: '912', from: 1981, to: 1981, id: 6147 }, { bike: 'Pro Miyata', from: 1981, to: 1981, id: 6150 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour ub 10': [{ bike: '110SP', from: 1982, to: 1982, id: 8057 }, { bike: '110', from: 1982, to: 1982, id: 8057 }, { bike: '110', from: 1980, to: 1980, id: 8057 }, { bike: '110L', from: 1980, to: 1980, id: 8057 }, { bike: '200', from: 1979, to: 1979, id: 8057 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sun tour dlw': [{ bike: '310', from: 1979, to: 1979, id: 6283 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sun tour pub 10': [{ bike: '210', from: 1982, to: 1982, id: 7796 }, { bike: '610', from: 1981, to: 1981, id: 7796 }, { bike: '210', from: 1981, to: 1981, id: 7796 }, { bike: '110', from: 1981, to: 1981, id: 7796 }, { bike: '610', from: 1980, to: 1980, id: 7796 }, { bike: '210', from: 1980, to: 1980, id: 7796 }, { bike: '400', from: 1979, to: 1979, id: 7796 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sun tour bar con': [{ bike: '600', from: 1979, to: 1979, id: 7792 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sun tour pdl m': [{ bike: '310', from: 1982, to: 1982, id: 6264 }, { bike: '610', from: 1982, to: 1982, id: 6264 }, { bike: '710', from: 1981, to: 1981, id: 6264 }, { bike: '310', from: 1981, to: 1981, id: 6264 }, { bike: '710', from: 1980, to: 1980, id: 6264 }, { bike: '310', from: 1980, to: 1980, id: 6264 }, { bike: '710', from: 1979, to: 1979, id: 6264 }], // 1979 Miyata: printed component; see catalogue review notes.
    'shimano 600ex': [{ bike: '912', from: 1982, to: 1982, id: 6147 }, { bike: '912', from: 1980, to: 1980, id: 6147 }, { bike: '912', from: 1979, to: 1979, id: 6147 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sun tour pdl s': [{ bike: '1000', from: 1981, to: 1981, id: 8055 }, { bike: '1000', from: 1980, to: 1980, id: 8055 }, { bike: '1000', from: 1979, to: 1979, id: 8055 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sun tour vx': [{ bike: '800', from: 1979, to: 1979, id: 6265 }, { id: undefined }], // 1979 Miyata p. 4 shows the down-tube band.
    'shimano ultegra': [{ bike: 'Superpiù Ultegra', from: 1991, to: 1991, id: 6144 }, { bike: 'Conic SLX 91 Ultegra', from: 1991, to: 1991, id: 6144 }],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [
      { bike: C35_COMPETITION_DURA_ACE, from: 1991, to: 1991, id: 6365 }, // The photo shows STI controls.
      { from: 1991, to: 1991, id: 6166 },
    ],
    'campagnolo c record 8v syncro': colnago1991Links([
      'Master Krono 26"-28" C-Record 8V', 'Carbitubo 91 Krono 26"-28" Decor C-Record 8V',
      'Carbitubo 91 Decor C-Record 8V', 'Conic SLX 91 C-Record 8V',
    ], 12900),
    'campagnolo c record syncro gold plated': [{ from: 1991, to: 1991, id: null }],
    'campagnolo chorus 8v syncro': colnago1991Links(['Superpiù Chorus 8V', 'Conic SLX 91 Chorus 8V'], 12900),
    'campagnolo olympus 8v': [{ bike: 'Olympus 91', from: 1991, to: 1991, id: 12902 }],
    'campagnolo centaur 8v': [{ bike: 'Master Ibex Topazio 91', from: 1991, to: 1991, id: 12902 }],
    'shimano 105sc (1055) sis': 6133, // 1991 Bianchi Alfana: SL-1055 105SC (6134 BCAI merged into 6133 2026-11-06), as the 1990 'shimano 105 sis'
    // 1991 / 1992 Bianchi (JP) catalogues
    'suntour xc ltd accushift plus top pull multimount': 6310, // SL-XL00 thumb
    'suntour xc pro accushift plus top pull multimount': 6311, // SL-XP00 thumb
    // 1991 Bianchi: Shimano Deore XT-II M732 and Deore LX M453 shifters.
    'shimano deore xt hg rapidfire': [{ bike: 'Aranessa', from: 1991, to: 1991, id: 6160 }],
    'shimano deore xt hg': [{ bike: 'Signature', from: 1991, to: 1991, id: 6160 }],
    'shimano deore dx hg thumbshifters top pull': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 6156 }], // Shimano's 1991 Deore DX chart lists SL-MT62.
    'shimano deore lx hg thumbshifters top pull': [{ bike: 'Osprey', from: 1991, to: 1991, id: 6183 }],
    // 2026-11-02 shifter pass.
    'shimano slz 408 shifter': [{ bike: '1000', from: 1985, to: 1985, id: 6195 }, { from: 1986, to: 1986, id: 6195 }], // 1986 Miyata: SL-Z408 (1980-86)
    'shimano sport lx a 453 indexed': [{ from: 1989, to: 1989, id: 6191 }], // 1989 Peugeot: SL-A453 Sport LX
    'shimano 401': [{ from: 1986, to: 1986, id: 6194 }], // 1986 Raleigh: SL-Z401, Z-Series
    'sachs huret rival white indexed': [{ from: 1989, to: 1989, id: 6108 }], // 1989 Peugeot: Rival Aris Classic 3000 (indexed = Aris; judgement call)
    'mt 50 thumb shifters': [{ from: 1986, to: 1986, id: 7164 }], // 1986 Peugeot (US): SL-MT50 (year_to 1984 -> 1986; judgement call)
    'suntour mountech front and rear with suntour xc handlebar mounted ratchet levers': [{ from: 1987, to: 1987, id: 6308 }], // 1987 Raleigh: LD-3600 XC thumb levers (1984-87; judgement call)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace 515 shifter': [{ from: 1986, to: 1986, id: 6164 }], // SL-7400: printed "515", a typesetting of "SIS"
    'shimano l 422 shifter': [{ from: 1986, to: 1986, id: 7555 }], // SL-L422 Light Action, not the 1972 G.T. console 6181
    'shimano z 401 stem shifter': [{ bike: '90', from: 1985, to: 1985, id: 6194 }, { from: 1986, to: 1986, id: 6194 }], // SL-Z401
    'suntour ubn 10 stem shifter': [{ bike: '100', from: 1985, to: 1985, id: 6288 }, { from: 1986, to: 1986, id: 6288 }], // LD-3000, UB-10 / UBN-10
    'suntour ub 10 stem shifter': [{ bike: 'Sport-10', from: 1985, to: 1985, id: 6288 }, { from: 1986, to: 1986, id: 6288 }], // LD-3000, UB-10 / UBN-10
    'shimano 6400 ultegra sis indexed': [{ from: 1989, to: 1989, id: 6144 }], // 1989 Peugeot (FR) Galibier: SL-6400, 600 Ultegra SIS
    'sachs huret "new success" indexed': [{ from: 1989, to: 1989, id: 6110 }], // 1989 Peugeot (FR) Savoie: ARIS New Success (type 1, 1987-90)
    'suntour xc sport': 6315, // 1986 Raleigh: SunTour LD-4700, Power Thumb Shifter, XC-Sport (SunTour linking pass 2026-10-30)
    'suntour pub 10 stem shifter': 7837, // 1986 Raleigh: SunTour LD-4300, PUB-10 (stem)
    'simplex sx p 4190': 7301, // 1983 Peugeot: Simplex SXP 4190 (1978-81) (Simplex spacing links 2026-10-30)
    'shimano sis 105 sl1050': 6130, // 1987 Peugeot (US) Galaxie / Comete: SL-1050, 105 SIS
    'shimano new deore xt sis sl m730': 6159, // 1987 Peugeot (US) Cannon Ball Express: SL-M730
    'shimano sis new deore sl mt60': 6157, // 1987 Peugeot (US) Alpine Express: SL-MT60, Deore
    'shimano sl mt60 thumb shifters': 6157, // 1987 Peugeot (US) Canyon Express
    'shimano sl l422fa': 7555, // 1987 Peugeot (US) Tourmalet: SL-L422 FA, Light Action (blurry print; part number matches the row)
    'xt shift levers': 6158, // 1986 Peugeot (US) table Canyon Express: SL-M700, Deore XT
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    'shimano santé': [{ from: 1987, to: 1989, id: 6190 }], // SL-5000
    'shimano deore xt sis': [{ from: 1987, to: 1989, id: 6159 }], // SL-M730
    'campagnolo chorus': [{ from: 1988, to: 1991, id: 7027 }], // A281, the only Chorus lever of the period
    // 1994 Cinelli Genius Machine / Soft Machine: 8-speed M737 group (crank 8669, rear 8668), so the 8-speed
    // 2-finger ST-M738 shift / brake set (user's call 2026-11-13; was null). Brake Levers follow via integratedBrakeLeverLink.
    // 1986 Raleigh Portage (drop bars): down-tube SL-Z408, as the 1985 Portage's printed "Shimano Z408 down tube"
    // and the restored specimen's braze-on levers (user's call 2026-12-11); SL-M700 is a thumb shifter.
    'shimano deore xt': [{ from: 1994, to: 1994, id: 6364 }, { bike: 'Portage', from: 1986, to: 1986, id: 6195 }, { from: 1986, to: 1986, id: 6158 }], // 1986 Raleigh Crested Butte: SL-M700, Deore XT (1983-86)
    // 2026-11-13 Shifters sweep (user approved): bare control names resolved from the same bike's linked rear derailleur.
    // 1993 Bianchi "Rapidfire Plus": the 1993 pass had no Rapidfire Plus rows; each is that group's 1993 shift / brake set.
    'rapidfire plus': [
      { bike: 'Denali', from: 1993, to: 1993, id: 6360 }, // RD-M650 DX -> ST-M075
      { bike: 'Peregrine', from: 1993, to: 1993, id: 7708 }, // RD-M560 LX -> ST-M560
      { bike: 'Ibex', from: 1993, to: 1993, id: 7716 }, // RD-M320 Exage LT -> ST-M320
      { bike: 'Osprey', from: 1993, to: 1993, id: 7716 },
      { bike: 'Project 3', from: 1993, to: 1993, id: 7716 },
      { bike: 'Project 5', from: 1993, to: 1993, id: 7713 }, // RD-M520 Exage ES -> ST-M520
      { bike: 'Super Grizzly', from: 1993, to: 1993, id: 7667 }, // RD-M900 XTR -> ST-M900-8
      { bike: 'Nth FS', from: 1993, to: 1993, id: 7667 },
    ],
    'campagnolo ergopower': [{ bike: 'SBX / Veloce', from: 1993, to: 1993, id: 6349 }], // 1993 Bianchi, RD-01VL Veloce: EC-02VL Veloce Ergopower
    'aris indexing': [{ bike: "PS 10B W 'Savoie'", from: 1988, to: 1988, id: 6110 }], // 1988 Peugeot (FR, W edition), ARIS New Success RD: ARIS New Success (type 1)
    'aris index': [{ bike: 'Mont Blanc', from: 1989, to: 1989, id: 6108 }], // 1989 Peugeot, Sachs ARIS Rival RD: Rival Aris Classic 3000
    // 1987 Raleigh Randonneur 18 "Huret New Success": the 1987 ARIS-era rows (several New Success rows span 1980-96, so the matcher nulls the bare name).
    'huret new success alloy front and rear with ratchet levers': [{ from: 1987, to: 1990, id: 6110 }], // ARIS New Success (type 1) 1987-90; 6111 is a duplicate title
    // Same part as an already-linked sibling, with a qualifier only (2026-10-20 near-match audit).
    'shimano z401': [{ from: 1984, to: 1986, id: 6194 }], // 1986 Raleigh Pursuit; as "Shimano Z401 down tube" (SL-Z401)
    'shimano z401 stem mount': [{ from: 1984, to: 1986, id: 6194 }], // 1986 Raleigh Olympian (stem-mount variant of the same SL-Z401)
    'shimano z408 dt': [{ from: 1980, to: 1986, id: 6195 }], // 1986 Raleigh Alyeska; as "Shimano Z408 down tube" (SL-Z408)
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano new 105 sis index gear change': [{ from: 1987, to: 1987, id: 6130 }], // Competition / Triathlon: SL-1050 105 SIS (6sp)
    'shimano 600 ex with sis index system levers': [{ from: 1987, to: 1987, id: 6149 }], // Road Ace: SL-6208 600EX SIS; the matcher took the 1970-80 Shimano 600
    // 1986 Raleigh (US).
    'suntour cyclone': null, // Supercourse: LD-3700 / LD-3750 / LD-3800 (1985-87) all fit; the matcher took the 1988-89 Cyclone 5000/7000/9000
    'suntour superbe pro': [{ from: 1983, to: 1986, id: 6301 }], // Prestige: LD-4650 Superbe Pro (1983-86), as the 1985 pick; matcher took the 1991 row
    // Technium 460 / 480: the catalogue (p. 10) prints "LePree down tube shifters" on the 460; the 480 photo shows the
    // same side-mounted lever. LD-3900 / LD-3950 (1985-86 since 2026-11-01), not the top-of-down-tube LD-4000.
    'suntour lepree': [{ from: 1986, to: 1986, id: 7828 }],
    'shimano 600': [{ to: 1985, id: null }, { from: 1986, to: 1987, id: 6148 }], // Competition: SL-6207 600EX (1984-87); bare "Shimano 600" before 1986 names no lever (6138, the old exact-title row, merged into 7114 LB-180 2026-11-06)
    'thumb shifters': null, // Teton / Grand Mesa: generic text, hit the SunTour XM01 thumb shifter
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano dura ace sis': [{ from: 1989, to: 1998, id: 6166 }], // SL-7402 (8sp)
    'shimano ultegra sis': [{ from: 1988, to: 1992, id: 6144 }], // SL-6400, 600 Ultegra SIS
    'shimano exage 500ex sis': [{ from: 1990, to: 1994, id: 6176 }], // SL-A500
    'shimano m200gs rapidfire': [{ from: 1990, to: 1992, id: 7597 }], // SL-M200, 200GS
    'campagnolo chorus syncro 2': [{ from: 1988, to: 1991, id: 7027 }], // A281 Chorus levers with dual-mode Syncro, as 1988 Bianchi
    // Athena / Croce d'Aune down-tube Syncro 2: 5971 Syncro II 0221-0223 (5968 "Syncro II Athena" merged into it 2026-09-28;
    // the Apr 1988 Athena and Mar 1988 Croce brochures list 0221-23 Syncro 2). Croce's standard lever is 0271 Doppler (5970).
    'campagnolo athena syncro 2': [{ from: 1988, to: 1991, id: 5971 }], // 1990 Bianchi Giro
    "campagnolo croce d'aune synchro 2": [{ from: 1988, to: 1991, id: 5971 }], // 1989 Bianchi Mondiale
    "campagnolo croce d'aune": [{ from: 1988, to: 1988, id: 5970 }], // 1988 Colnago Masterpiù Croce d'Aune: Doppler 0271
    'campagnolo athena synchro': [{ from: 1989, to: 1989, id: 5971 }], // 1989 Peugeot (FR) Dolomites down-tube Synchro levers
    'suntour accushift plus command shifter': [{ from: 1990, to: 1990, id: 6268 }], // SunTour Command (6 & 7 speed)
    // SunTour 1991 p. 24, seven-speed SL-CD00.
    'suntour accushift plus command lever': [
      { bike: 'Axis', from: 1991, to: 1991, id: 6268 },
      { bike: 'Equinox', from: 1991, to: 1991, id: 6268 },
      { bike: 'Volpe', from: 1991, to: 1991, id: 6268 },
    ],
    // 1990 X-Press by group (SunTour 1990 catalogue, 2026-11-14, user approved): Project 7 /
    // Grizzly (XC-Pro) -> 6316 SL-PP10, the p.10 XC-Pro X-Press (stock 33119571, as p.12);
    // the earlier matcher link was 6312 SL-XP10, a 1992 code. Nyala (XCT) / Osprey (X-1) ->
    // 6305 SL-PP00, the p.15 X-Press for X-1 / XCE / XCM / XCT. One key: a second, unscoped
    // entry further up this object was silently overridden by this one.
    'suntour accushift plus x press': [
      { bike: 'Project 7', from: 1990, to: 1990, id: 6316 },
      { bike: 'Grizzly', from: 1990, to: 1990, id: 6316 },
      { bike: 'Nyala', from: 1990, to: 1990, id: 6305 },
      { bike: 'Osprey', from: 1990, to: 1990, id: 6305 },
    ],
    'suntour radius accushift plus': [{ from: 1990, to: 1992, id: 6291 }], // SL-RA00, Radius
    // 1988 Bianchi US catalogue (saarf.london, dated 1986 there; Chorus / 600 Ultegra / Victory S3 date it 1988).
    'shimano 600 ultegra sis': 6144, // Shimano SL-6400, 600 Ultegra SIS
    'campagnolo chorus syncro': 7027, // Campagnolo Chorus levers (Dual-Mode Syncro inserts)
    // 1978 Raleigh (US, ebykr scan).
    'positron stem shifters': 7436, // Record FFS/PPS: Shimano LC-410 / SL-P211, Positron Stem (1977-81)
    // 1980 Peugeot (NL) PY 10 LC: bare "Simplex SLJ" down-tube levers, read as the twin lever (a judgement:
    // the PY 10 had a pair; single SLJ5005 is the other choice).
    'simplex slj': null, // SLJ 5005-5008 all fit (2026-11-30)
    // 1981 Peugeot PX 10 S / PSV 10: bare "Simplex SJ" levers by year (version-range check 2026-10-26).
    'simplex sj': [{ from: 1979, to: 1982, id: 6210 }, { from: 1984, to: 1990, id: 6211 }], // Simplex SJ (1st type) / (3rd type)
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    // Substring-hits the generic "Shimano 600" row; the AX lever is one of
    // four SL-63xx variants (clamp / braze-on A / B / oval) and the table doesn't say.
    'shimano 600 ax top mounted direct fit levers': null, // Road Ace
    'suntour alpha 5000 accushift': 7859, // SunTour SL-5000-BS / CS / CP, alpha-5000 (AccuShift leaflet c. 1987)
    'suntour accushift (alpha 5000 front derailleur)': 7859,
    // 1974 / 75 Motobecane: shifter halves split out of the Derailleur cells;
    // the SunTour levers are dated by the '73-'75 Products catalogues. The
    // Simplex Prestige stem lever has no 1970s row, so it stays unlinked.
    'sun tour stem power shifter': 6263, // SunTour 3080, PUB-10
    'sun tour down tube ratchet shifter': null, // PDL-M or hooded PDL-S (2026-11-30)
    'sun tour down tube ratchet shifters': null,
    'huret challenger stem shifter': 6073, // Huret Challenger levers 1725-1782 (down tube / stem), 1975
    // SunTour No. 61 (Sep 1983): UB-10 is the UBN-10 stem lever LD-3000 (1985 Raleigh)
    'suntour ub 10 stem mount': 6288, // SunTour LD-3000, UB-10 / UBN-10 (stem)
    'suntour ub 10': 6288,
    'shimano 600 sis': [{ from: 1986, to: 1987, id: 6149 }], // 1987 Bianchi: Shimano SL-6208, 600EX SIS
    // 1987 Raleigh: 105 levers are SL-1050 (SIS / friction); Record Ace's 600EX levers are friction, so SL-6207.
    'shimano 105 front & rear light alloy levers': [{ from: 1987, to: 1987, id: 6130 }], // Sirocco 12
    'shimano 105 with friction type light alloy levers': [{ from: 1987, to: 1987, id: 6130 }], // Ventura 12
    'shimano 600ex front & rear with sealed non loosening mechanism levers': [{ from: 1987, to: 1987, id: 6148 }], // Record Ace 12
    'shimano dura ace sis 7': [{ from: 1987, id: 6165 }], // Shimano SL-7401, Dura-Ace SIS (7sp)
    'rapidfire plus ct15': 7733, // 1993 Bianchi, from the Jul 1992 manual: Shimano ST-CT10 / ST-CT15, Altus C10
    // 1987 Bianchi Limited/Squadra "600 SIS": SL-6208 is now catalogue-dated
    // 1986-87 as the 600EX SIS lever (was a 1980 velobase date, so unlinked).
    // 1987 Bianchi. The catalog's "levers" are the down-tube shifters.
    'campagnolo c record': [{ to: 1986, id: 5969 }, { from: 1987, id: 5970 }], // C-Record Friction (1985-91) / Retro-Friction 2nd gen (1987-91); 1984 De Rosa row fixed by one-off UPDATE
    // c. 1984 De Rosa Professional: 4000/F specifies the 1013/5N and 1013/6N pair.
    'campagnolo super record': [{ bike: 'Professional', from: 1984, to: 1984, id: 6000 }, { id: undefined }],
    'c record levers': 5970,
    'campagnolo c record syncro': 5973, // 1988 Mondiale: was an exact-title match until 5973 got its 0211-0213 numbers (2026-11-06)
    'shimano 105 sis': [{ to: 1989, id: 6130 }, { from: 1990, to: 1993, id: 6133 }], // SL-1050 105 (6sp) / SL-1055 105SC (1990 Bianchi Alfana)
    'suntour cyclone 7000 barcon': null, // 1987 Volpe (non-road skip): no Cyclone 7000 bar-con row; 6280 was a down-tube SL-CL10-B, merged into 7851
    'suntour sprint down tube': [{ from: 1985, to: 1985, id: 7849 }], // 1985 Raleigh Competition: LD-4850 (VeloBase 6294 merged into 7849)
    // 1993 Bianchi (down-tube and thumb shifters).
    'campagnolo chorus 8 speed downtube shift levers': [{ bike: 'Krono / Chorus', from: 1993, to: 1993, id: null }, { id: undefined }],
    'shimano rx100 gs sis': 6189, // Shimano SL-A550, RX100
    'deore xt thumb shifters': 6160, // Shimano SL-M732, Deore XT M730
    // 1993 Bianchi Volpe: SunTour's only AccuShift Plus bar-end lever in the 1992 catalogue; year_to extended to 1993 on this bike.
    'barcon lever accushift plus': 7976, // SunTour SL-BC01-R7 / SL-BC01-L, Bar-End Control (Superbe Pro)
    // 1985 Raleigh (Sheldon Brown scan).
    'shimano model 105': 6132, // Shimano SL-A105, 105 Golden Arrow
    'shimano z401 down tube': 6194, // Shimano SL-Z401, Z-Series
    'shimano z408': 6195, // Shimano SL-Z408, Z-Series
    'shimano z408 down tube': 6195, // Shimano SL-Z408, Z-Series
    'shimano z408 down tube braze on': 6195, // Shimano SL-Z408, Z-Series
    'shimano xt fingertip shifters': 6158, // Shimano SL-M700, Deore XT (1983-86)
    'suntour fingertip ld 2800': 6307, // SunTour LD-2800 Power Thumb Shifter
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano deore xt 2 sis': [{ from: 1989, to: 1989, id: 6160 }], // SL-M732
    'shimano deore 2 sis': [{ from: 1989, to: 1989, id: 6156 }], // SL-MT62
    'shimano mountain lx sis': [{ from: 1989, to: 1989, id: 6183 }], // SL-M453
    'shimano exage country sis': [{ from: 1989, to: 1989, id: 7636 }], // SL-M250
    'shimano exage action sis': [{ from: 1989, to: 1989, id: 6177 }], // SL-A351
    'shimano sport lx sis': [{ from: 1989, to: 1989, id: 6191 }], // SL-A453, 7-speed (Sport SX has a 7sp cassette)
    'suntour edge accushift': [{ from: 1989, to: 1989, id: 6285 }], // SL-4050
    'campagnolo chorus synchro 2': [{ from: 1989, to: 1991, id: 7027 }], // A281 with Syncro inserts (1991 Bianchi JP too)
    'campagnolo athena synchro 2': [{ from: 1988, to: 1991, id: 5971 }], // 1989 Bianchi Giro: Syncro II 0221-0223, as above
    // 1989 Tangent / Axis / Volpe (drop bars): the catalogue puts the group name on the
    // shifter line, but XC 9010 / XCD 6000 / XCE had no bar-end lever. SL-BC00 is SunTour's
    // only AccuShift bar-con in 1989.
    'suntour xc 9010 barcon accushift': [{ from: 1989, to: 1989, id: 6262 }], // SL-BC00, Superbe Pro (bar-con)
    'suntour xcd 6000 barcon accushift': [{ from: 1989, to: 1989, id: 6262 }],
    'suntour xce 4050 barcon accushift': [{ from: 1989, to: 1989, id: 6262 }],
    'suntour xce 4050 accushift': [{ from: 1989, to: 1989, id: 11397 }], // 1989 Bianchi Forte: SL-XE45 thumb shifters (Edition No. 89)
    'suntour gpx accushift': [{ bike: 'Brava', from: 1989, to: 1989, id: 6286 }], // GP00 B/C family; mount unspecified and generation inferred from period.
    // 1989 Peugeot (FR): indexed Simplex levers match the SX Index; scope to these bikes so generic Simplex specs stay unlinked.
    'simplex indexed': [
      { bike: "P 501 B Z 'Ventoux'", from: 1989, to: 1989, id: 7361 },
      { bike: "P 513 B Z 'Vanoise'", from: 1989, to: 1989, id: 7361 },
      { bike: "PE 15 B Z 'Cannes'", from: 1989, to: 1989, id: 7361 },
      { bike: "PE 15 Z 'Cassis'", from: 1989, to: 1989, id: 7361 },
    ],
    'simplex white indexed': [
      { bike: "PE 10 D Z 'Aubisque'", from: 1989, to: 1989, id: 7361 },
      { bike: "PE 13 D Z 'Saint-Bernard'", from: 1989, to: 1989, id: 7361 },
      { bike: "PE 153 Z 'Monaco'", from: 1989, to: 1989, id: 7361 },
    ],
  },
  'Shifting Brake Levers': {
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'campagnolo record ergopower': [{ bike: 'Genius Strada', from: 1994, to: 1994, id: 6346 }, { from: 1994, to: 1994, id: null }],
    'campagnolo chorus ergopower': [
      { bike: 'Supercorsa', from: 1994, to: 1994, id: 12889 }, // EC-02CH in the 1994 parts book.
      { from: 1994, to: 1994, id: 6345 },
    ],
    'campagnolo veloce ergopower': [{ from: 1994, to: 1994, id: 6349 }],
    'campagnolo stratos ergopower': [{ bike: 'Proxima', from: 1994, to: 1994, id: 7072 }], // EC-02ST.
    'shimano stx se': [
      { bike: 'Argento Vivo', from: 1994, to: 1994, id: 12309 }, // 1994 Special Edition plate.
      { from: 1994, to: 1994, id: 6369 },
    ],
    'shimano alivio': [{ bike: 'Velociraptor', from: 1994, to: 1994, id: null }, { id: undefined }], // ST-MC10 and ST-MC11 are both possible.
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 6365 }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: 6359 }],
    'shimano deore xt sti': [{ from: 1991, to: 1991, id: 7577 }],
    // 1992 Colnago: STI denotes the integrated Rapidfire controls;
    // component rows cover their ST-M09x / M07x / M060 variants.
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 7577 }],
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 6359 }],
    'shimano deore lx sti': [{ bike: 'De Luxe', from: 1992, to: 1992, id: 7581 }],
    'shimano 400 sti': [{ bike: 'Maxim', from: 1992, to: 1992, id: 7585 }], // ST-M050 / M050-S, Exage LX STI; integrated controls on Shifters
    // 1990 Bianchi Rapidfire shifters (the 1990 groups are M650 DX / M550 LX / M735 XT)
    'shimano deore dx rapidfire': [{ from: 1990, to: 1993, id: 6359 }], // ST-M070 / ST-M071
    'shimano deore lx rapidfire': [{ from: 1990, to: 1992, id: 7581 }], // ST-M060
    'shimano deore xt rapidfire': [{ from: 1990, to: 1993, id: 7577 }], // ST-M090 / ST-M091 / ST-M092
    'shimano at10 sis': 7722, // 1993 Bianchi, from the Jul 1992 manual: Shimano ST-AT10, Altus A10
    // 1993 Bianchi (integrated levers; the Shifters label maps to both
    // categories). EC-12RE CG was fitted to both Record and Chorus in the 1993 range (row 6345 description).
    'campagnolo record 8 speed ergopower': 6345, // Campagnolo EC-12RE CG, Record
    'campagnolo chorus 8 speed ergopower': 6345, // Campagnolo EC-12RE CG, Record (Chorus used the same lever)
    'shimano dura ace sti': 6365, // Shimano ST-7400, Dura-Ace (Dual Control)
    'shimano ultegra sti': 6358, // Shimano ST-6400, 600 Ultegra (Dual Control)
    'shimano 105 sti': 6357, // Shimano ST-1055, 105SC (Dual Control)
  },
  'Brake Levers': {
    'campagnolo 4062 super record': [{ bike: 'Professional 13 S', from: 1981, to: 1981, id: 231 }, { id: undefined }],
    'shimano bl 7200 dura ace ex': [{ bike: 'Professional 11 S', from: 1981, to: 1981, id: 439 }, { id: undefined }],
    'shimano bl 6300 600 ax': [{ bike: 'Professional 10 S', from: 1981, to: 1981, id: 415 }, { id: undefined }],
    'campagnolo triomphe 0118066': [
      { bike: 'Triomphe 12', from: 1986, to: 1986, id: 233 },
      { id: undefined },
    ], // Campagnolo 18 bis identifies the levers supplied with the Triomphe brakes.
    'universal aer colnago signed': [
      { bike: 'International', from: 1986, to: 1986, id: 474 },
      { bike: 'Classic International', from: 1987, to: 1987, id: 474 },
      { id: undefined },
    ], // Both catalogue photos show the LR1 blade profile and exposed cable.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'dia compe 287 aero levers': [{ bike: 'Equinox', from: 1991, to: 1991, id: 8951 }],
    'dia compe 287 levers': [{ bike: 'Axis', from: 1991, to: 1991, id: 8951 }],
    'brs300 aero levers': [{ bike: 'Volpe', from: 1991, to: 1991, id: 275 }],
    'shimano ultegra aero levers': [{ bike: 'Virata', from: 1991, to: 1991, id: 416 }],
    'shimano 105 sc aero levers': [{ bike: 'Alfana', from: 1991, to: 1991, id: 411 }],
    'shimano rx100 aero levers': [{ bike: 'Eros', from: 1991, to: 1991, id: 446 }],
    'shimano exage 400ex aero levers': [{ bike: 'Forza', from: 1991, to: 1991, id: 441 }],
    'shimano exage 300ex aero levers': [{ bike: 'Premio', from: 1991, to: 1991, id: 442 }],
    'xc pro 2 finger lever balance response system': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 469 }],
    'shimano deore dx 2 finger lever shimano linear response': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 425 }], // BL-MT63 with separate thumb shifters.
    'shimano 105 sis': [{ bike: 'Prologo', from: 1987, to: 1987, id: 406 }, { bike: 'Dolomite', from: 1987, to: 1987, id: 406 }, { bike: 'Piccolo', from: 1987, to: 1987, id: 406 }], // c.1987 Pinarello: 1050-series group; existing period row
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 231 }],
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: 231 }],
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: 231 }],
    'campagnolo nuovo gran sport': [{ bike: 'Treviso', from: 1982, to: 1982, id: 209 }, { bike: 'Treviso', from: 1979, to: 1979, id: 209 }],

    'campagnolo record con freni e particolari super record': null, // c.1979 Pinarello Record Special: unspecified mixed-group details.

    "forged alloy levers": [{"bike":"Grand Record","from":1985,"to":1985,"id":233}], // 1985 Motobecane general catalogue p.6; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "safety levers": [{"bike":"Mirage","from":1980,"to":1980,"id":null},{"bike":"Super Mirage","from":1980,"to":1980,"id":null},{"bike":"Grand Touring","from":1980,"to":1980,"id":null}, {"bike":"Nomade","from":1979,"to":1979,"id":null},{"bike":"Mirage","from":1979,"to":1979,"id":null},{"bike":"Super Mirage","from":1979,"to":1979,"id":null},{"bike":"Grand Touring","from":1979,"to":1979,"id":null}],
    'dia compe 250s aero': [{ from: 1989, to: 1989, id: 275 }], // 1989 Bianchi Axis; Dia-Compe March 1989 guide p.1, AC250S/BRS300
    'dia compe bl 08 aero': [{ from: 1989, to: 1989, id: 11536 }], // 1989 Bianchi Volpe; Dia-Compe March 1989 guide p.2, BL08/BRS Blaze
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'campagnolo drilled levers with gum hoods': [{ from: 1978, to: 1978, id: 231 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "campagnolo record drilled levers": [{ bike: "Le Champion", from: 1984, to: 1984, id: 226 }],
    'suntour xce 4050': [{ from: 1989, to: 1989, id: 11398 }], // 1989 Bianchi Forte: BL-XE45, XCE 4050 (Edition No. 89)
    // 1982-84 Miyata plain NGC-200 levers -> 8861 (widened to 1982 from this fitment, 2026-11-16). NGC 200H stays unlinked (not among 8861's codes).
    'dia compe ngc 200 levers': [{ from: 1983, to: 1984, id: 8861 }],
    'dia compe ngc 200 hooded levers w rubber pads': [{ from: 1982, to: 1982, id: 8861 }],
    'dia compe ngc 200 hooded levers quick release w rubber pads': [{ from: 1982, to: 1982, id: 8861 }],
    'dia compe 204qc levers': [{ bike: '215 ST', from: 1987, to: 1987, id: 8868 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 284 ii levers': [{ bike: 'Valley Runner', from: 1987, to: 1987, id: 8114 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano at 50 levers': [{ bike: 'Trail Runner', from: 1987, to: 1987, id: 448 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour xc sport levers': [{ bike: 'Terra Runner', from: 1987, to: 1987, id: 470 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano deore levers': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 427 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano deore xt levers': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 429 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano bl z325 bq levers': [{ bike: '615 GT', from: 1987, to: 1987, id: 7225 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano bl z325 dual levers': [{ bike: '100', from: 1987, to: 1987, id: 7225 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano bl z325bq': [{ bike: '112', from: 1987, to: 1987, id: 7225 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano bl z325b': [{ bike: '312', from: 1987, to: 1987, id: 7225 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex aero levers': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 421 }, { bike: '912', from: 1987, to: 1987, id: 422 }], // 1987 Miyata 912: BL-6209, Shimano P-23A.
    'shimano new dura ace aero levers': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 434 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 434 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 434 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 164 hooded lever': [{ bike: '90', from: 1983, to: 1983, id: null }], // The shared 90/90M table does not identify the 164G main blade.
    'dia compe agc250 levers': [{ bike: 'Pro Miyata', from: 1983, to: 1983, id: 279 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe 164 levers': [{ bike: '100', from: 1985, to: 1985, id: 8873 }, { bike: '100', from: 1984, to: 1984, id: 8873 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano blz 304 levers': [{ bike: '110', from: 1984, to: 1984, id: 7181 }, { bike: '90', from: 1984, to: 1984, id: 7181 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'dia compe agc250 aero style lever w rubber pads': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 279 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex levers w rubber pads': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 439 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax levers w rubber pads': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 438 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ex hooded levers w rubber pads': [{ bike: '912', from: 1981, to: 1981, id: 419 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600ex hooded levers w rubber pad': [{ bike: '912', from: 1980, to: 1980, id: 419 }, { id: undefined }], // 1980 Miyata p. 3 shows the drilled 600EX levers.
    'shimano dura ace ex alloy hooded levers w rubber pads': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 439 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'campagnolo chorus': [{ from: 1994, to: 1994, id: null }, { id: 220 }],
    'campagnolo veloce': [{ from: 1994, to: 1994, id: null }],
    'shimano ultegra': [{ bike: 'Superpiù Ultegra', from: 1991, to: 1991, id: 418 }, { bike: 'Conic SLX 91 Ultegra', from: 1991, to: 1991, id: 418 }],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [
      { bike: C35_COMPETITION_DURA_ACE, from: 1991, to: 1991, id: null }, // Reuse the ST-7400 shifter link.
      { from: 1991, to: 1991, id: 436 },
    ],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: null }],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: 214 }],
    'campagnolo c record syncro gold plated': [{ from: 1991, to: 1991, id: 214 }],
    'campagnolo chorus 8v syncro': [{ from: 1991, to: 1991, id: 220 }],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: 227 }],
    'campagnolo centaur 8v': [{ bike: 'Master Ibex Topazio 91', from: 1991, to: 1991, id: 219 }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: null }],
    'shimano deore xt sti': [{ from: 1991, to: 1991, id: null }],
    // 1992 Colnago STI controls are represented by the integrated Shifters
    // links; do not invent a separate BL model from the group name.
    'shimano xt sti': null,
    'shimano dx sti': null,
    'shimano deore lx sti': null,
    'shimano 400 sti': null,
    // 2026-11-06 brake lever pass: levers matched to the bike's linked brakes.
    'universal lightened': [{ from: 1978, to: 1978, id: 480 }], // 1978 Bianchi Rekord/748: Universal Mod.77 lever (706 extra light), brakes Mod. 77
    'shimano santé': [
      // The 1988 Colnago Super Krono catalogue gives the group without a lever reach.
      { bike: 'Super Krono 26"-28" Santé', from: 1988, to: 1988, id: null },
      { from: 1988, to: 1989, id: 447 }, // Provisional standard-reach BL-5001 mapping.
    ],
    'extension levers': null, // 1985 Raleigh Record / Sportif: generic text; the matcher hit 8871 Dia-Compe 166A / 196 by title substring, brakes are plain "Alloy S.P." (unlinked 2026-11-06)
    'weinmann quick release levers': [{ from: 1974, to: 1975, id: 487 }], // 1974-75 Motobecane Grand Jubilé, Weinmann 999 brakes: Weinmann AG (with quick releases) (487 year_to 1971 -> 1975; judgement call)
    // 2026-11-02 brake lever pass.
    'mafac professional': [{ from: 1982, to: 1982, id: 9968 }], // 1982 Peugeot: MAFAC PRO (1982)
    'weinmann pro': [{ from: 1984, to: 1984, id: 7769 }], // 1984 Peugeot: Weinmann AG No. 144, Professional (year_to 1983 -> 1984)
    'mafac course 2000': [{ from: 1980, to: 1980, id: 8376 }], // 1980 Peugeot (NL): MAFAC 2000 racing lever (year_to 1978 -> 1980)
    'suntour sprint aero': [{ from: 1986, to: 1986, id: 459 }], // 1986 Miyata: SunTour CB-7700, Sprint 9000 aero (year_from 1987 -> 1986; judgement call)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano z 304b': [{ from: 1986, to: 1986, id: 7181 }], // BL-Z304
    'dia compe 164 dual levers': [{ from: 1986, to: 1986, id: 8873 }], // 164G extension lever set
    'aero levers': [{ from: 1989, to: 1989, id: null }], // 1989 Peugeot (NL): lever maker unstated; the matcher hit Gipiemme
    // 1987 Colnago Junior 105 / Junior SIS 600 (Catalogo generale 1987).
    'shimano 105': [{ bike: 'Junior 105', from: 1987, to: 1987, id: 406 }], // BL-1050, SLR 105 (1987-89)
    'shimano 600 sis': [{ bike: 'Junior SIS 600', from: 1987, to: 1987, id: 421 }], // BL-6208, 600EX (1986-88)
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    "campagnolo croce d'aune": [{ from: 1987, to: 1991, id: 223 }],
    "campagnolo croce d'aune aero": [{ from: 1987, to: 1991, id: 223 }], // 1989 Bianchi Mondiale
    'shimano deore xt sis': [{ from: 1987, to: 1990, id: 429 }], // BL-M730
    'weinmann 144 1': 7769, // 1982 Peugeot: Weinmann AG No. 144 / 144-1 Professional
    'weinmann 144': [{ bike: 'Olympic Model 78', from: 1973, to: 1973, id: 7769 }, { id: undefined }],
    'weinmann carrera 400': 493, // 1982 Peugeot PX 10 DU: Weinmann No. 185 (Carrera) levers, 1980-83
    'mafac dural promotion drilled': 347, // 1980 Peugeot (NL) PFN 10: "geperforeerde" Promotion = Perfo
    'mafac dural promotion': 355, // 1980 / 1982 Peugeot (NL) PBN 10: undrilled alloy lever on the promotion bracket = lever code 13x, Course 130 (the only one in the 1980 and c. 1982 catalogues)
    'mafac dural course drilled rubber hoods and adjusters': null, // Peugeot: description does not identify lever code 419 or 429
    'dia compe 165': [{ from: 1986, to: 1986, id: 8872 }], // 1986 Raleigh Technium 440 USA: Dia-Compe 163 / 165 / 169 / 195 extension lever sets
    'dia compe dc 630 165 (racing); dia compe dc 630 135 (touring)': [{ from: 1986, to: 1986, id: 8872 }], // 1986 Raleigh Pursuit: first-listed racing option (user's call 2026-11-13); 135 touring = 8105
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano ultegra aero': [{ from: 1988, to: 1990, id: 416 }], // BL-6401, 600 Ultegra (aero)
    'shimano 105 aero': [{ from: 1987, to: 1989, id: 406 }, { from: 1990, to: 1993, id: 411 }], // BL-1050 SLR 105 (1989 Bianchi Krono) / BL-1055, 105SC
    'shimano exage 400ex aero': [{ from: 1989, to: 1994, id: 441 }], // BL-A351, Exage Action / 400EX (aero)
    // 1990 Bianchi Signature 2 / Peregrine print "2 finger" levers beside Rapidfire shifters: the
    // ST-M091 / ST-M071 2-finger shift / brake pair is the lever, not a separate thumbshifter-era BL.
    'shimano deore xt 2 finger': [{ bike: 'Signature 2', from: 1990, to: 1990, id: 7577 }, { from: 1989, to: 1993, id: 430 }], // BL-M732 / M733
    'shimano deore dx 2 finger': [{ bike: 'Peregrine', from: 1990, to: 1990, id: 6359 }, { from: 1989, to: 1993, id: 425 }], // BL-MT63 (2-finger)
    'suntour xc pro 2 finger': [{ from: 1990, to: 1992, id: 469 }], // BL-XP00
    'suntour gpx aero': [{ from: 1989, to: 1991, id: 456 }], // BL-GP00, GPX (aero)
    'gpx aero': [{ from: 1989, to: 1991, id: 456 }], // BL-GP00, GPX (aero) — Axis
    'campagnolo athena aero': [{ from: 1988, to: 1994, id: 211 }], // BL-02AT, Athena
    'dia compe radius aero': [{ from: 1990, to: 1992, id: 457 }], // SunTour BL-RA00, Radius (Dia-Compe)
    // 1985 Raleigh (Alyeska, Kodiak, Olympian, Marathon, Pursuit) and 1985 Bianchi (Strada, Rekord 26, Randonneur 700):
    // the 1986 Dia-Compe catalogue (complete edition, data_source 209) names these levers in grouped rows, so the
    // matcher cannot reach them by substring.
    'dia compe 161 gum hoods': [{ from: 1984, to: 1986, id: 8866 }], // 161 in the standard (no hood) row; the hoods are separate rubber covers
    'dia compe 161 levers with gum hoods': [{ from: 1984, to: 1986, id: 8866 }],
    // 164 = 161 + 166 extension lever; the catalogue lists only the Compe-G version 164G (161G + 166, 140 g). A judgement.
    'dia compe 164 with extension levers': [{ from: 1984, to: 1986, id: 8873 }], // Dia-Compe 164G, extension lever set
    'dia compe ngc200': [{ from: 1984, to: 1986, id: 8861 }], // Dia-Compe NGC200 / NGC210 / NGC212, New Gran Compe
    // "GC200" is not a 1986 model name; NGC200 is the 24.0mm lever (105g) that goes with the GC500 / NGC brakes. A judgement.
    'dia compe gc200': [{ from: 1984, to: 1986, id: 8861 }],
    // 1988 Bianchi US catalogue (saarf.london, dated 1986 there; Chorus / 600 Ultegra / Victory S3 date it 1988).
    'shimano 600 ultegra': 7217, // Shimano BL-6400, 600 Ultegra (base model; the aero BL-6401 is not named)
    // 1982 Bianchi US racing brochure (saarf.london).
    'campagnolo gran sport drilled': 209, // 1040/1A, Nuovo Gran Sport ("Gran Sport brakes with drilled-out levers")
    'campagnolo c record': [
      { bike: 'C Record', from: 1984, to: 1984, id: 231 }, // De Rosa p. 4 shows drilled external-cable levers with Super Record side-pulls.
      { to: 1986, id: 212 }, // 0118065 first generation.
      { from: 1987, id: 214 }, // Corsa Record with Power Grade.
    ],
    // Peugeot Course descriptions do not distinguish the coded lever; the tandem cell includes a double-cable lever.
    'mafac course': null,
    'mafac course (double cable on the right)': [{ from: 1982, to: 1982, id: null }],
    // 1979 Colnago (Yes advertising catalogue): "Gruppo e freni Campagnolo Record" fan-out.
    'campagnolo record': [{ to: 1984, id: 226 }], // 2030, Nuovo Record (1967-84); the bare "Campagnolo Record" row the matcher hits is 1994
    'campagnolo gran sport': 209, // 1040/1A, Nuovo Gran Sport (1970-84)
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo c record 180': 212, // 0118065, C-Record first generation (1984-87; the 1987 Colnago C-Record 180 bikes keep first-gen parts throughout)
    'campagnolo super record 30nnale': 231, // 4062 family; special decoration not established by the group text
    // 1986 Cinelli groupset fan-out.
    'campagnolo super record': [{ from: 1974, to: 1988, id: 231 }], // 4062 family; hood logo alone does not distinguish the levers
    'campagnolo super record brake levers': [{ bike: 'Campione del Mondo', from: 1983, to: 1983, id: 231 }],
    'campagnolo super record engraved brake levers': [{ bike: 'Super Leggera', from: 1983, to: 1983, id: 231 }], // 1983 Bianchi p. 8 and Campagnolo No. 17 identify the 4062 family.
    'campagnolo victory': 235, // Victory levers (1984-87)
    'campagnolo record corsa': 212, // 0118065, C-Record first generation (1984-87)
    // 1985 Raleigh lever halves (split out of the Brakes cells). 161 / 164 /
    // 281 have no DB row yet.
    'dia compe agc 250': 279, // Dia-Compe AGC250, Aero Compe
    'dia compe 152 gum hoods': 271, // Dia-Compe 152 (Double Slot Drilled)
    'dia compe 281 levers': 8113, // Dia-Compe 281 / 281M, mountain bike levers (1986 catalogue)
    'dia compe dc 280 levers': 8112, // 1985 Miyata Ridge Runner; Panasonic 1985 "DC-280" = 1986 "No.280"
    'dia compe dc 281 levers': 8113, // 1985 Miyata Street Runner; Panasonic 1985 "DC-281" = 1986-87 "No.281"
    'shimano z levers with gum hoods': 410, // Shimano BL-Z306-105, 105 Golden Arrow
    'shimano deore sis': [{ from: 1987, to: 1989, id: 427 }], // 1987 Colnago Master Mountain Bike: BL-MT60, Deore MT60 Series
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano deore xt 2 m733': [{ from: 1989, to: 1989, id: 430 }], // BL-M732 / BL-M733
    'shimano deore 2 mt63': [{ from: 1989, to: 1989, id: 425 }], // BL-MT63 (2-finger)
    'shimano mountain lx m451': [{ from: 1989, to: 1989, id: 7632 }], // BL-M451-A
    'shimano exage motion aero': [{ from: 1989, to: 1989, id: 442 }], // BL-A251
    'suntour blaze aero': [{ from: 1989, to: 1989, id: 453 }], // BL-BE34
  },
  Pedals: {
    'kkt tp alloy': [{ bike: '912', from: 1980, to: 1980, id: 3775 }, { id: undefined }], // 1980 Miyata: KKT T.P. Top Run.
    '300 ex with toe clips': [...mbk1991Links(mbk1991Trainers, 3977), { id: undefined }],
    "campagnolo croce d'aune with toe clips": [...mbk1991Links(['C977 Record Max'], 3703), { id: undefined }],
    'maillard ra 500': [...mbk1988Links(['MGT41 Grand Touring'], 10985), { id: undefined }],
    'sr sp513c': [
      { bike: 'Everest', from: 1986, to: 1986, id: null },
      { id: undefined },
    ],
    'ht aid cr mo': [
      { bike: 'K2', from: 1986, to: 1986, id: null },
      { id: undefined },
    ], // Schwinn prints Victor HT-A-10.
    // Falcon parts catalogue pp. 2 and 7 specify Campagnolo road pedals (1037).
    'quill pattern': [{ bike: 'San Remo Model 76', from: 1970, to: 1970, id: 3708 }, { id: undefined }],
    'spidel 700 ra': [
      { bike: 'PRO 10', from: 1982, to: 1982, id: 12238 },
      { bike: 'PY 10 S', from: 1982, to: 1982, id: 12238 },
    ], // 1982 Peugeot (FR), p. 22; Maillard specifies the natural-finish aluminium cage.
    'sakae ctp 170': [{ bike: 'Osprey', from: 1990, to: 1990, id: 12852 }], // Exact pedal code in the US Bianchi specification table.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'suntour xc pro grease guard': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 4019 }],
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "1055 with toe clips": [{ bike: "C387 Mirage Pro", from: 1991, to: 1991, id: 3955 }],
    "rx 100 with toe clips": [{ bike: "C227 Mirage", from: 1991, to: 1991, id: 3977 }],
    'maillard cx 500 with toe clips': [{ bike: 'EC185 Mirage 8', from: 1989, to: 1989, id: 10986 }], // Printed MILLARD CX500; established CX500/CXC500 mapping, toe clips explicit.
    'shimano 105 sis': [{ bike: 'Prologo', from: 1987, to: 1987, id: 3953 }, { bike: 'Dolomite', from: 1987, to: 1987, id: 3953 }, { bike: 'Piccolo', from: 1987, to: 1987, id: 3953 }], // c.1987 Pinarello: 1050-series group; existing period row
    // 1993 Bianchi Project models print the alloy qualifier before the model.
    'tioga alloy surefoot 6': [
      { bike: 'Project 7', from: 1993, to: 1993, id: null },
      { bike: 'Project 5', from: 1993, to: 1993, id: null },
    ],
    'campagnolo record sl': [{ bike: 'Treviso N.R.', from: 1985, to: 1985, id: 3709 }],
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 3716 }],
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: 3716 }],
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: 3716 }],
    'campagnolo nuovo gran sport': [{ bike: 'Treviso', from: 1982, to: 1982, id: 3688 }, { bike: 'Treviso', from: 1979, to: 1979, id: 3688 }],

    'campagnolo record con freni e particolari super record': null, // c.1979 Pinarello Record Special: unspecified mixed-group details.

    'shimano new 105': [{ from: 1988, to: 1988, id: 3953 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. PD-1050, 105.
    'maillard cx 700 d': [{ from: 1988, to: 1988, id: 10989 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Pro Racer table cell (portrait prose says Mavic; table kept).
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "campagnolo triumph": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":3719}],
    "maillard cx 650 with toe clips and straps": [{"bike":"C502 Le Champion","from":1986,"to":1986,"id":3829}],
    "maillard cx 500 with toe clips and straps": [{"bike":"C153S Jubilé Sport","from":1986,"to":1986,"id":10986},{"bike":"C352E Super-Mirage","from":1986,"to":1986,"id":10986}],
    "sealed bearing mtp 100 9 16": [{"bike":"T50 Tracker","from":1986,"to":1986,"id":10472}],
    "maillard ra500": [{"bike":"C441","from":1985,"to":1985,"id":10985},{"bike":"C331","from":1985,"to":1985,"id":10985},{"bike":"C231","from":1985,"to":1985,"id":10985}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "sr100bl": [{"bike":"C551","from":1985,"to":1985,"id":3922}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "maillard cx500 alloy platform type with reflectors toe clips and straps": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":10986}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "campagnolo record with reflectors christophe toe clips and straps": [{"bike":"Le Champion","from":1983,"to":1983,"id":null},{"bike":"Le Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "adamas ax aerodynamic with reflectors toe clips and straps": [{"bike":"Profil","from":1982,"to":1982,"id":3962}], // 1982 Motobecane US, pp.14-15; brand notes.
    "sr sp150 alloy racing type with reflectors toe clips and straps": [{"bike":"Jubilee Sport","from":1982,"to":1982,"id":3925}], // 1982 Motobecane US, pp.14-15; brand notes.
    "maillard ra500 alloy racing type with reflectors toe clips and straps": [{"bike":"Grand Record","from":1983,"to":1983,"id":10985},{"bike":"Grand Record","from":1982,"to":1982,"id":10985}], // 1982 Motobecane US, pp.14-15; brand notes.
    "maillard ra500 alloy racing type with reflectors": [{"bike":"Grand Touring","from":1983,"to":1983,"id":10985},{"bike":"Mirage Sport","from":1983,"to":1983,"id":10985},{"bike":"Grand Touring","from":1982,"to":1982,"id":10985},{"bike":"Mirage Sport","from":1982,"to":1982,"id":10985}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo 1037 a with reflectors; christophe z toe clips and straps": [{"bike":"Team Champion","from":1981,"to":1981,"id":3709}], // 1981 Motobecane US, pp.14-15; brand notes.
    "campagnolo grand sport with reflectors; christophe toe clips and straps": [{"bike":"Le Champion","from":1981,"to":1981,"id":3688}], // 1981 Motobecane US, pp.14-15; brand notes.
    "sr sp150 with reflectors toe clips and straps": [{"bike":"Grand Jubile","from":1981,"to":1981,"id":3925},{"bike":"Jubile Sport","from":1981,"to":1981,"id":3925}], // 1981 Motobecane US, pp.14-15; brand notes.
    "sr sp100al with reflectors toe clips and straps": [{"bike":"Grand Jubilee","from":1983,"to":1983,"id":3922},{"bike":"Grand Jubilee","from":1982,"to":1982,"id":3922},{"bike":"Grand Record","from":1981,"to":1981,"id":3922}], // 1981 Motobecane US, pp.14-15; brand notes.
    "sr sp100al with reflectors": [{"bike":"Grand Touring","from":1981,"to":1981,"id":3922}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "atom440 with reflectors": [{"bike":"Super Touring","from":1980,"to":1980,"id":3662}],
    "sr sp100bl alloy cage with reflectors toe clips and straps": [{"bike":"Grand Jubile","from":1980,"to":1980,"id":3922}],
    "sr sp100bl alloy body with reflectors toe clips and straps": [{"bike":"Grand Record","from":1980,"to":1980,"id":3922}],
    "campagnolo grand sport with reflectors christophe toe clips lapize straps": [{"bike":"Le Champion","from":1980,"to":1980,"id":3688}],
    "campagnolo1037 a with reflectors christophe z toe clips and straps": [{"bike":"Team Champion","from":1980,"to":1980,"id":3709}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "sr sp100bl alloy barrel and black cage with toe clips and reflectors": [{"bike":"Grand Jubile","from":1979,"to":1979,"id":3922},{"bike":"Grand Record","from":1979,"to":1979,"id":3922}],
    "campagnolo gran sport alloy christophe toe clips and reflectors": [{"bike":"Le Champion","from":1979,"to":1979,"id":3688}],
    "campagnolo 1037 a record alloy barrel and black cage christophe z toe clips and straps": [{"bike":"Team Champion","from":1979,"to":1979,"id":3709}],
    "campagnolo record with reflectors": [{"bike":"Team Champion","from":1977,"to":1977,"id":3708}], // c.1977 Motobecane US, specifications pp.10-11.
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 3708 }], // Bottecchia US III: Record Strada.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'campagnolo 1037a with reflectors christophe toe clips and straps': [{ from: 1978, to: 1978, id: 3709 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "maillard platform cx 500": [{ bike: "Prolight", from: 1984, to: 1984, id: 10986 }],
    "platform maillard cx 500": [{ bike: "Grand Jubilee", from: 1984, to: 1984, id: 10986 }],
    "alloy platform maillard cx 500": [{ bike: "Jubilee Sport", from: 1984, to: 1984, id: 10986 }],
    "sr mtp 110 alloy": [{ bike: "Mt. Becane", from: 1984, to: 1984, id: 10473 }],
    // Bike Nashbar Spring 1988 rows (source 422, 2026-11-16); see known-catalogs/cross-catalog-notes.md.
    'alloy bear trap sr sp 452': null, // 1985 Raleigh Seneca
    'sr sp 452': null, // 1987 Miyata Terra Runner
    'sr sp 452 cr mo spindle': null, // 1986 Miyata Terra Runner
    'mks ar3 alloy touring platform': null, // 1987 Raleigh Zenith / Granada / Royal 18
    // Panasonic USA 1985-89 fitment rows (2026-11-16, sources 417-421); see known-catalogs/panasonic.md.
    'mks pb 20': null,
    'sr sp 518fb cr mo spindle': null,
    'shimano mx 15': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 3966 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new deore xt': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 3967 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 105 w toe clips': [{ bike: '712', from: 1987, to: 1987, id: 3953 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex w toe clips': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 3961 }, { bike: 'Omnium', from: 1987, to: 1987, id: 3961 }, { bike: '912', from: 1987, to: 1987, id: 3961 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace w toe clips': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 3970 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 3970 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 3970 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 3970 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'sr sp 152': [{ bike: '310', from: 1983, to: 1983, id: 3926 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dura ace ax (dd)': [{ bike: 'Aero Miyata', from: 1983, to: 1983, id: 3973 }, { bike: 'Team Miyata', from: 1983, to: 1983, id: 3973 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr sp 154 alloy': [{ bike: '110', from: 1985, to: 1985, id: 3927 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour xc ii mountain oval cr mo spindle': [{ bike: 'Ridge Runner', from: 1985, to: 1985, id: 4015 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'sr sp 155': [{ bike: '610', from: 1985, to: 1985, id: 3928 }, { bike: '210', from: 1985, to: 1985, id: 3928 }, { bike: '1000', from: 1987, to: 1987, id: 3928 }, { bike: '215 ST', from: 1987, to: 1987, id: 3928 }, { bike: '615 GT', from: 1987, to: 1987, id: 3928 }], // 1985 / 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'mks esquartz 107': [{ bike: '1000', from: 1985, to: 1985, id: 3860 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex': [...mbk1988Links(mbkNew600ExBikes, 3961), { bike: '912', from: 1985, to: 1985, id: 3961 }],
    'mks unique custom track w cr mo axle': [{ bike: 'Team Pista', from: 1985, to: 1985, id: 10042 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour superbe pro pl 2000': [{ bike: 'Pro Miyata', from: 1985, to: 1985, id: 4010 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 3970 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour xc 2': [{ bike: 'Ridge Runner', from: 1984, to: 1984, id: 4015 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'mks silvan road': [{ bike: '1000', from: 1984, to: 1984, id: 3865 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'mks esquartz': [{ bike: 'Pro Miyata', from: 1983, to: 1983, id: 3858 }, { bike: 'Pro Miyata', from: 1984, to: 1984, id: 3858 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'kkt pro ace': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 3769 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'mks silvan road alloy': [{ bike: '912', from: 1981, to: 1981, id: 3865 }, { bike: '1000', from: 1981, to: 1981, id: 3865 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'mks sylvan road alloy': [{ bike: '912', from: 1982, to: 1982, id: 3865 }, { bike: '1000', from: 1982, to: 1982, id: 3865 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'mks esquarts 102 with toe clips': [{ bike: '1200', from: 1982, to: 1982, id: 3859 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'mks esquarts with toe clips': [{ bike: 'Pro Miyata', from: 1982, to: 1982, id: 3858 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax (dd) alloy pedals with alloy toe clips': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: 3973 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr sp 450 alloy': [{ bike: '310', from: 1981, to: 1981, id: 8243 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sr sp 150 alloy': [{ bike: '710', from: 1981, to: 1981, id: 3925 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ax (dd) with toe clips': [{ bike: 'Pro Miyata', from: 1981, to: 1981, id: 3957 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ax (dd) alloy with alloy toe clips': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 3973 }, { bike: 'Team Miyata', from: 1981, to: 1981, id: 3973 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sakae sp 300': [{ bike: '610', from: 1980, to: 1980, id: 3931 }], // 1980 Miyata: printed component; see known-catalogs/miyata.md.
    'sakae sp300 alloy': [{ bike: '912', from: 1979, to: 1979, id: 3931 }, { bike: '710', from: 1979, to: 1979, id: 3931 }], // 1979 Miyata: printed component; see catalogue review notes.
    'mks quill 2k alloy': [{ bike: '1000', from: 1980, to: 1980, id: 3863 }, { bike: '1000', from: 1979, to: 1979, id: 3863 }, { bike: '800', from: 1979, to: 1979, id: 3863 }], // 1979 Miyata: printed component; see catalogue review notes.
    'mks unique custom road forged alloy with cr mo steel spindle': [{ bike: '1200', from: 1979, to: 1979, id: 3869 }], // 1979 Miyata: printed component; see catalogue review notes.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'campagnolo chorus': [{ from: 1994, to: 1994, id: null }, { id: 3700 }],
    'campagnolo veloce': [{ from: 1994, to: 1994, id: 7069 }],
    'shimano spd 737': [{ from: 1994, to: 1994, id: 7666 }],
    'shimano spd m323': [{ bike: 'Argento Vivo', from: 1994, to: 1994, id: 8689 }, { from: 1994, to: 1994, id: null }], // PD-M323 appears in Shimano's 1994 catalogue.
    // 1982 Battaglin Vuelta: 3752 ends 1980; 10966 Special 300BB starts 1984, with no part code printed.
    // The final entry preserves the existing matcher result for other bikes.
    'gipiemme special': [{ bike: 'Vuelta', from: 1982, to: 1982, id: null }, { id: 3752 }],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [{ from: 1991, to: 1991, id: 3971 }],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 3971 }],
    'look type quick release pedals': [
      ...colnago1991Links([
        C35_COLLECTION_DURA_ACE, C35_COMPETITION_DURA_ACE, 'Master Krono 26"-28" Dura-Ace 8V STI',
        'Carbitubo 91 Krono 26"-28" Decor Dura-Ace 8V STI', 'Carbitubo 91 Decor Dura-Ace 8V STI', 'Conic SLX 91 Dura-Ace 8V STI',
      ], 3971),
      ...colnago1991Links(['Superpiù Ultegra', 'Conic SLX 91 Ultegra'], 3959),
      { id: undefined },
    ],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: null }], // 1991 Colnago 8V: no pedal wording or identifiable photo.
    'campagnolo c record syncro gold plated': [
      { bike: C35_COLLECTION_GOLD, from: 1991, to: 1991, id: 3694 }, // Pictured SGR-1 clipless pedal, provisionally identified.
      { bike: C35_COMPETITION_GOLD, from: 1991, to: 1991, id: null }, // Only the Shimano Competition is pictured.
      { from: 1991, to: 1991, id: 3693 },
    ],
    'campagnolo chorus 8v syncro': [{ from: 1991, to: 1991, id: 3700 }],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: null }],
    'campagnolo centaur 8v': [{ from: 1991, to: 1991, id: null }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: 3964 }],
    'shimano deore xt sti': [
      { bike: 'Master Ibex Smeraldo 91', from: 1991, to: 1991, id: null },
      { bike: 'Superlativ 91 Oversize', from: 1991, to: 1991, id: null },
      { from: 1991, to: 1991, id: 3968 },
    ],
    // 1992 Colnago: same group defaults as the contemporary Bianchi
    // entries; the brochure gives no pedal code or SPD claim.
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 3968 }],
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 3964 }],
    'shimano deore lx sti': [{ bike: 'De Luxe', from: 1992, to: 1992, id: 7584 }],
    'shimano 400 sti': [{ bike: 'Maxim', from: 1992, to: 1992, id: 7200 }], // PD-M350, shared Exage Trail / 400LX / 300LX
    // 2026-11-06 pedal pass: as the same model / group elsewhere.
    'campagnolo alloy with reflector': [{ bike: 'Competition GS', from: 1977, to: 1977, id: 3688 }], // 1977 Raleigh Competition GS: Gran Sport 3700, as the 1978-81 Competition GS
    'shimano deore xt sis': [{ from: 1988, to: 1988, id: 3967 }], // 1988 Colnago (FC-M730 crank): PD-M730, as the 1988 Raleigh Avanti
    'shimano deore xt competition': [{ from: 1991, to: 1991, id: 3968 }], // 1991 Bianchi Signature: PD-M735, as the 1990 Signature 2 / 1991 Aranessa
    'shimano sport lx': [{ from: 1989, to: 1989, id: 3976 }], // 1989 Bianchi Sport SX: PD-A450, as the 1989 Peugeot "Sport LX A 450"
    'shimano spd': [{ from: 1993, to: 1993, id: 7666 }], // 1993 Bianchi Nth FS (XTR): PD-M737 SPD, as the 1993 Super Grizzly "SPD-737"
    'ofmega competizione': [{ bike: 'Speciale-II', from: 1985, to: 1985, id: 8783 }, { bike: 'Rekord 26', from: 1985, to: 1985, id: 8783 }], // La Bicicletta Guida '85/86 scan 25 identifies the Competizione pedal as model 9600.
    'ofmega quattro': [{ from: 1989, to: 1991, id: 3885 }], // 1989-91 Bianchi Campione d'Italia / Trofeo: Ofmega Vantage pedal; crank 1705 is "Vantage (Bianchi Quattro version)" (3885 year_to 1988 -> 1991; judgement call)
    'mks rt 7 chrome plated': [{ from: 1985, to: 1986, id: 10832 }], // Miyata 90 / Sport-10; MKS 9004, RT-7 (Edition 11 p.4).
    'mks 33': [{ from: 1983, to: 1983, id: 10831 }, { from: 1986, to: 1986, id: 10831 }], // 1983 / 1986 Miyata 100 / 90: MKS 6001, 33 (Edition 11 p. 4, added 2026-11-06)
    'mks model 33': [{ from: 1984, to: 1984, id: 10831 }], // 1984 Miyata 100 / 90: MKS 6001, 33 (row widened to 1983 from Miyata fitment, 2026-11-16)
    'mks m 33 chrome plated': [{ from: 1985, to: 1985, id: 10831 }], // 1985 Miyata 100: MKS 6001, 33
    'mks cr 2': [{ from: 1982, to: 1984, id: 10046 }], // 1982-84 Miyata: MKS 2024, CR-2 (row widened to 1982 from Miyata fitment, 2026-11-16)
    'mks cr 2 alloy': [{ from: 1982, to: 1982, id: 10046 }], // 1982 Miyata 210: MKS 2024, CR-2
    // 1991 / 1992 Bianchi (JP) catalogues
    'campagnolo croce d\'aune': 3703, // B620-A
    'shimano 1055': 3955, // PD-1055
    'shimano pd 1056 clipless': 3956, // PD-1056
    'sakae mtp 126': 9755, // SR PL-MTP-126BL
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace sealed': [{ from: 1986, to: 1986, id: 3970 }], // PD-7400
    'shimano new 600 ex sealed': [{ from: 1986, to: 1986, id: 3961 }], // PD-6207
    'mks esquartz 102': [{ bike: '1200', from: 1983, to: 1983, id: 3859 }, { bike: '710', from: 1985, to: 1985, id: 3859 }, { bike: '912', from: 1984, to: 1984, id: 3859 }, { from: 1986, to: 1986, id: 3859 }], // MKS 2025, Esquartz 102
    'mks sylvan track': [{ bike: 'Pista', from: 1985, to: 1985, id: 10043 }, { from: 1986, to: 1986, id: 10043 }], // MKS 2031, Sylvan Track
    'sr sp 155 sealed': [{ from: 1986, to: 1986, id: 3928 }], // SR SP-155
    'suntour xc ii sealed cr mo spindle': [{ from: 1986, to: 1986, id: 4015 }], // PL-5100, XC-II
    // STC p.18 separates RC chrome steel from RN black aluminium. Restored 3830 holds RN;
    // 3827 is the silver-cage specimen. Plain 700 and "super light" do not choose a cage.
    'maillard 700 dural with christophe toe clips and lapize toe straps': 3833, // 1977 Peugeot (DE) PY 10/CP: dural = the alloy-cage row, as 'spidel 700 dural course'
    'maillard 700 with toe clips and straps': null, // Cage material/code unspecified
    'maillard 700 super light precision bearings christophe toe clips and straps': null, // Cage material/code unspecified
    'maillard 700 super light strap length to choice': null, // Cage material/code unspecified
    'maillard 700 with zycral toe clips': null, // Cage material/code unspecified
    'maillard 700': null, // Cage material/code unspecified
    'maillard 700 toe clips and straps': null, // Cage material/code unspecified
    'maillard 700 christophe toe clips and straps': null, // Cage material/code unspecified
    'maillard 700rn': [{ from: 1983, to: 1983, id: 3830 }], // STC p.18: RN = black anodised aluminium cage; 1983 Peugeot PY 14 / PX 14
    'maillard 700; toe clips and straps': null, // Cage material/code unspecified
    'maillard 700; toe clips; straps': null, // Cage material/code unspecified
    'maillard 700c with christophe toe clips': null, // 1984 Peugeot PY 10 FC: "700C" may be Course or a CX misprint
    'maillard 700 ss toe clips and straps': null, // 1989 Peugeot C 653 MAB Z: no SS row
    // Maillard CXC brochure recovered 2026-11-13: source 382; exact named CX/CXC model values.
    // Integral-cage 550 is 3828; separate-cage 650 restored as 3829 after correcting their earlier merge.
    'maillard cx 550': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard atom cx700 aero toe clips and straps': [{ from: 1984, to: 1988, id: 10988 }],
    'maillard cx650 aero toe clips and straps': [{ from: 1984, to: 1988, id: 3829 }],
    'maillard palette cx 550 toe clips and straps': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard palette cx 500 toe clips and straps': [{ from: 1984, to: 1989, id: 10986 }],
    'maillard cx650 christophe toe clips': [{ from: 1984, to: 1988, id: 3829 }],
    'maillard cx550 christophe toe clips': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard cx 500 pallets; christophe toe clips and straps': [{ from: 1984, to: 1989, id: 10986 }],
    'maillard cx 500 black pallets; toe clips and straps': [{ from: 1984, to: 1989, id: 10986 }],
    'maillard cx 550 pallets; toe clips and straps': [{ from: 1984, to: 1989, id: 3828 }],
    'atom cx 550; toe clips and straps': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard atom cx 700 pallets; toe clips and straps': [{ from: 1984, to: 1988, id: 10988 }],
    'maillard cx 650 aero': [{ from: 1984, to: 1988, id: 3829 }],
    'maillard cx 650': [{ from: 1984, to: 1988, id: 3829 }],
    'maillard cx 550 aero': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard cx 550; toe clips; straps': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard cx 500; toe clips; straps': [{ from: 1984, to: 1989, id: 10986 }],
    'maillard cx550': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard cx 500': [{ from: 1984, to: 1989, id: 10986 }],
    'maillard cx 550 toe clips and straps': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard cx 700 toe clips and straps': [{ from: 1984, to: 1988, id: 10988 }],
    'maillard cx 650 toe clips and straps': [{ from: 1984, to: 1988, id: 3829 }],
    'maillard cx 550 platform toe clips and straps': [{ from: 1984, to: 1989, id: 3828 }],
    'maillard cx 500 toe clips and straps': [{ from: 1984, to: 1989, id: 10986 }],
    // MKS Pedal Catalogue Edition 11 (c. 1985) retitled the MKS rows to "MKS <no.>, <name>", so the plain names no longer substring-match.
    'mks esquartz #2025': 3859, // 1985 Raleigh Prestige / Competition: No. 2025 is the Esquartz 102, not the 2023 Esquartz
    'mks sylvan road': 3865, // 1985 Bianchi Strada / Randonneur 700: MKS 2021, Sylvan Road
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano a450': 3976, // Elix / Strada: PD-A450
    'shimano m450': 7199, // Ozark: PD-M450, Exage Mountain
    'shimano m350': 7200, // Chinook: PD-M350, Exage Trail
    'shimano deore xt ii': [{ from: 1989, to: 1989, id: 3967 }], // Avanti: PD-M730 (Deore XT-II brochure M730 codes), as the HP-M730 / SP-M730 picks
    'shimano deore ii': [{ from: 1989, to: 1989, id: 3965 }], // Appalachian: PD-MT60 / PD-MT61 (Deore II brochure MT60 codes)
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'shimano ultegra platform': [{ from: 1988, to: 1993, id: 3958 }], // Record Ace Moderne / Road Ace Select: PD-6400 (catalogue prints 'Ultagra')
    'shimano 105 alloy platform': [{ from: 1987, to: 1988, id: 3953 }], // Team Competition: PD-1050
    'exage a450 platform style': 3976, // Corsa: PD-A450
    'shimano pdt 100 dual format alloy': 3952, // Quadra / Triathlon / Randonneur: PD-T100 (printed 'PDT-100')
    'shimano 6400 ultegra toe clips and straps': [{ from: 1989, to: 1989, id: 3958 }], // 1989 Peugeot (FR) Galibier: PD-6400
    'shimano sport lx a 450 toe clips and straps': [{ from: 1989, to: 1989, id: 3976 }], // 1989 Peugeot (FR) Aspin: PD-A450
    'shimano exage sport lx': [{ from: 1988, to: 1989, id: 3976 }], // 1989 Peugeot (NL): PD-A450, Exage Sport
    'shimano exage mountain': [{ from: 1988, to: 1989, id: 7199 }], // 1989 Peugeot (NL) Alpine Express: PD-M450
    'shimano new 600 toe clips and straps': [{ from: 1987, to: 1987, id: 3961 }], // 1988 Peugeot (FR) PX SIS / PG SIS: PD-6207, New 600EX
    'lyotard no 82 alloy quill': 3820, // 1986 Falcon Challenger / Strada / Cotswold: Lyotard 82 (1970-87)
    'lyotard alloy no 460d': 3815, // Falcon Oxford / Westminster: named Lyotard 460D; 1986 is an attributed catalogue year
    'suntour cyclone': 4002, // 1986 Raleigh: SunTour PL-5300, Cyclone (SunTour linking pass 2026-10-30)
    'suntour xc 11 alloy bear trap': 4015, // 1986 Peugeot (US): SunTour PL-5100, XC-II
    'suntour xcii alloy': 4015, // 1986 Raleigh: PL-5100, XC-II
    'suntour xc ii light alloy beartrap with cr mo axle': 4015, // 1987 Raleigh: PL-5100, XC-II
    'sun tour road vx alloy': 4014, // 1980 Raleigh: SunTour PL-1500, VX
    'shimano pd 6207; toe clips and straps': 3961, // 1986 Peugeot (FR): Shimano PD-6207, 600EX (Shimano exact-model links 2026-10-30)
    'shimano dural pd 6207; toe clips and straps': 3961, // 1986 Peugeot (FR)
    'shimano 600ex sealed mechanism light alloy': 3961, // 1987 Raleigh: PD-6207, 600EX (row 1984-86)
    'shimano 600 sis': [{ bike: 'Junior SIS 600', from: 1987, to: 1987, id: 3961 }], // 1987 Colnago: PD-6207, 600EX (as the 1987 Bianchi Limited)
    'campagnolo gran sport reflector with toe clips and straps': 3688, // 1981 Raleigh Competition GS: Campagnolo 3700, (Nuovo) Gran Sport (// linkCoverage pass 2026-10-30)
    'campagnolo chorus; toe clips; straps': 3700, // 1988 Peugeot (FR) Chorus
    'campagnolo victory; toe clips; straps': 3720, // 1988 Peugeot (FR) Dolomites: 405/000 Victory
    'shimano 105; toe clips; straps': 3953, // 1988 Peugeot (FR) Galaxie / Aspin: PD-1050
    'shimano 6400; toe clips; straps': [{ from: 1988, to: 1993, id: 3958 }], // 1988 Peugeot (FR) Santé (sic) / Puymorens: PD-6400
    'shimano "pd m730" new deore xt': 3967, // 1987 Peugeot (US) Cannon Ball Express: PD-M730
    'shimano pd 6207 toe clips and straps': 3961, // 1986 Peugeot (FR) table PG 10 SH
    'shimano dural pd 6207 toe clips and straps': 3961, // 1986 Peugeot (FR) table PX 10 SH
    'campagnolo super light': 3716, // 1986 Peugeot (US) table PZ 10: the Super Record ("Super Leggero") road pedal, 4021
    // 2026-11-02 pedal pass.
    'campagnolo super light record': [{ from: 1981, to: 1981, id: 3709 }], // 1981 Bianchi: 1037/a Record Strada Superleggeri (the text says Rekord, so not the 4021 Super Record above)
    'campagnolo record toe clips and straps': [{ from: 1984, to: 1984, id: 3708 }], // 1984 Peugeot: 1037 Record Strada (1960-85)
    // Dutch Peugeot specifies the reflector-equipped 136R without distinguishing either specimen type.
    'lyotard 136 race with reflectors': [{ from: 1980, to: 1982, id: 12956 }],
    'lyotard 136 with reflectors': [{ from: 1982, to: 1982, id: 12956 }],
    'lyotard 136 race with reflectors toe clips and straps': [{ from: 1980, to: 1982, id: 12956 }],
    'lyotard 136': [ // The 1989 Dutch table omits the suffix. Both model portraits show pedal reflectors.
      { bike: 'Avoriaz', from: 1989, to: 1989, id: 12956 },
      { bike: 'Monaco', from: 1989, to: 1989, id: 12956 },
    ],
    'lyotard 136 r chrome plated with reflectors': [{ from: 1979, to: 1979, id: 12956 }],
    'lyotard 79r lightweight with reflector christophe toe clips and straps': [{ from: 1982, to: 1982, id: 3819 }], // 1982 Peugeot: Lyotard 79 (1970-84); "R" unexplained (judgement call)
    // 2026-11-12: Lyotard 77R (10979), from the Tonton Velo Lyotard catalogue (data_source 380).
    'lyotard 77 r': [{ from: 1982, to: 1983, id: 10979 }], // 1982 Peugeot
    'lyotard 77r with reflector toe clips and straps': [{ from: 1982, to: 1983, id: 10979 }], // 1982 Peugeot
    'lyotard 77r with reflectors': [{ from: 1982, to: 1983, id: 10979 }], // 1983 Peugeot (CA)
    'maillard atom 500 ra': [{ from: 1982, to: 1982, id: 10985 }], // 1982 Peugeot PF / PFN 10 (S), PFN 13: Atom 500RA, from the Motobecane May 1985 spares catalogue (data_source 381)
    'sr sampson fxp 100 clipless': [{ from: 1989, to: 1989, id: 3934 }], // 1989 Bianchi: SR SP-Comp / FXP-100 (year_to 1988 -> 1989)
    'sr mtp 126': [{ from: 1989, to: 1989, id: 9755 }], // 1989 Bianchi: SR PL-MTP-126BL, Low Fat (year_from 1993 -> 1989; judgement call)
    'sakae sp 362 alloy platform': [{ from: 1984, to: 1984, id: 3932 }], // 1984 Raleigh: SR SP-362 (year_to 1980 -> 1984; judgement call)
    // 1982 Battaglin: either/or cell (Cronospecial or Special) names two parts, so no link; Pista Special is the Special (Pista) pedal.
    'gipiemme cronospecial special': [{ bike: 'Arena', from: 1982, to: 1982, id: 3747 }, { bike: "Giro d'Italia", from: 1982, to: 1982, id: 3747 }, { bike: 'Super Pista', from: 1982, to: 1982, id: 3747 }, { id: null }], // User-selected Cronospecial 300AA for the three Battaglin bikes.
    'gipiemme pista special': [{ bike: 'Pista Amatore', from: 1985, to: 1985, id: null }, { id: 3751 }], // Gipiemme Special (Pista)
    'gipiemme bianchi special alloy': [{ from: 1978, to: 1978, id: 3752 }], // 1978 Bianchi Rekord/748: Gipiemme Special 600154 (as its hub cell -> 3352 600160; judgement call)
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    "campagnolo croce d'aune": [{ from: 1987, to: 1991, id: 3703 }], // B620-A (1991 Bianchi Mondiale added 2026-11-06; 3703 year_to 1990 -> 1991)
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'campagnolo super record strada': [{ from: 1974, to: 1988, id: 3716 }], // Barcellona: 4021
    'campagnolo record super leggeri': [{ from: 1971, to: 1988, id: 3709 }], // Super-Leggera: 1037/a Record Strada Superleggeri
    'union': null, // 1981 Kalkhoff: brand only; Union U40 is a model the catalogue doesn't name
    // SR pedals named by model number (rows from the SR Catalog No. 18 pass, data_source 92)
    'sr sp100al alloy': 3922, // 1979 Raleigh Super Course: SP-100AL Silstar quill (1970-82)
    'sr sp100 alloy quill': 3922, // 1986 Raleigh Portage: same quill, row ends 1982 (a judgement)
    'sakae sp 150': 3925, // 1982 Peugeot PX 10 DU / PX 10 S / PSV 10 S: SP-150 (row 1970-80, the only SP-150 row)
    'lyotard 36 rcm with reflector christophe toe clips and straps': [{ from: 1980, to: 1980, id: 3808 }], // 1980 Peugeot (NL) PBN 10: Lyotard 36 (1950-87), as the 1986-87 "Lyotard 36, RCM type" (null reversed 2026-11-06, user's call)
    'lyotard 136r with reflectors': [{ from: 1983, to: 1983, id: 12956 }], // Canadian Peugeot models 405, 408 and 474.
    'spidel 700 dural cage christophe toe clips and lapize straps': 3833, // 1980 Peugeot PRO 10 / PY 10 S: dural cage, as the 1979 'spidel 700 dural course'
    'lyotard 45 ca or atom 600 dural steel cage with christophe toe clips and lapize toe straps': null, // 1977 Peugeot (DE) PS 10/E, PSN 10/E: either / or; the matcher finds 9085 Lyotard 45, but the 45 CA is a different row (3811)
    'lyotard 136 race with reflector and christophe toe clips and straps': [{ from: 1978, to: 1978, id: 12956 }],
    'lyotard 36 rcm with christophe toe clips and lapize toe straps': [{ from: 1977, to: 1977, id: 3808 }], // 1977 Peugeot (DE): Lyotard 36 (1950-87), as the 1986-87 "Lyotard 36, RCM type" (null reversed 2026-11-06, user's call)
    'lyotard 45 ca dural with christophe toe clips and lapize toe straps': 3811, // 1977 Peugeot (DE) PX 10/LE, PXN 10/E: Lyotard 45CA, as 1974
    'sr sp 250': [{ from: 1986, to: 1986, id: 3930 }], // 1986 Raleigh Grand Prix / Supercourse / Technium 480: Sakae/Ringyo SP-250 (undated)
    'sr sp 154 alloy quill': [{ from: 1986, to: 1986, id: 3927 }], // 1986 Raleigh Alyeska / Kodiak: Sakae/Ringyo SP-154 (row dated 1980)
    'chrome plated steel': null, // 1980 Reliant: generic steel cages, not the Spidel/Maillard 700 substring hit
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano new 105 alloy platform': [{ from: 1987, to: 1987, id: 3953 }], // Competition: PD-1050 105
    'lyotard 45 ca with toe clips and straps': 3811, // 1974 Peugeot PX 10 LE / PX 60: Lyotard 45CA (1930-80)
    'rubber block': null, // 1971 Peugeot sports bikes: generic, not the Roger Piel row
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano dura ace clipless': [{ from: 1987, to: 1993, id: 3971 }], // PD-7401; Dec 1987 introduction and Branford 1987 availability
    'shimano 105 clipless': [{ from: 1990, to: 1995, id: 3955 }], // PD-1055, 105SC
    'shimano deore xt': [{ bike: 'Signature 2', from: 1990, to: 1990, id: null }, { from: 1987, to: 1989, id: 3967 }, { from: 1990, to: 1995, id: 3968 }], // 1989 Peugeot (NL) Europe Express: PD-M730; PD-M735
    'shimano deore dx': [{ from: 1990, to: 1993, id: 3964 }], // PD-M650
    'shimano deore lx': [{ from: 1990, to: 1993, id: 7584 }], // PD-M550
    'suntour xc pro': [{ from: 1990, to: 1992, id: 4019 }], // PL-XP01 / XP02 (Grease Guard)
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'sr sp12 platform alloy': 3924, // Competition: Sakae/Ringyo (SR) SP-12AL
    // 1978 Raleigh (US, ebykr scan).
    // The Maillard 1978/79 catalogue row 7246 was merged into 3662 on 2026-10-26.
    'atom 440': 3662, // Super Course: Atom 440
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'campagnolo superleggero': 3709, // Super Leggera / Campionissimo: 1037/a Record Strada Superleggeri (SL)
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo c record 180': 3693, // 305/501, C-Record
    'campagnolo triomphe': 3719, // 905/000, Triomphe (1984-86)
    'campagnolo super record 30nnale': 3716, // 4021 Super Record Strada
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'suntour xc ii chrome moly shafts': 4015, // SunTour PL-5100, XC-II (1985 Raleigh; dup 4000 merged)
    'shimano 600': [{ from: 1984, to: 1987, id: 3961 }], // 1987 Bianchi: Shimano PD-6207, 600EX
    'shimano spd 737 clipless': 7666, // 1993 Bianchi, from the Jul 1992 manual: Shimano PD-M737, Deore XT (SPD)
    'shimano rx100': 3977, // Shimano PD-A550, RX100
    // 1973 Raleigh.
    'campagnolo strada': 3708, // Campagnolo 1037, Record Strada
    'campagnolo nuovo record strada': 3708, // 1974 Raleigh International: Campagnolo 1037, Record Strada
    'campagnolo super record titanium spindles light alloy rail': 3716, // 1975 Raleigh Team Professional: Campagnolo 4021, Super Record Strada
    'campagnolo super nuovo record': [{ from: 1974, to: 1985, id: 3716 }], // 1974 Raleigh Team Professional: Campagnolo 4021, Super Record Strada
    'campagnolo super leggera strada': 3709, // Campagnolo 1037/a, Record Strada Superleggeri (SL)
    'campagnolo super leggera pista': 3715, // Campagnolo 1038/a, Record Pista Superleggari (SL)
    // 1974 Motobecane. Without this the only substring hit is the 1983 50th
    // Anniversary pedal.
    'campagnolo record': [{ from: 1994, to: 1994, id: null }, { id: 3708 }], // Campagnolo 1037, Record Strada
    // 1981 Kalkhoff.
    'campagnolo super record': [
      { bike: 'Professional', from: 1984, to: 1984, id: 3709 }, // De Rosa 4000/F standard 1037/A pedals. The titanium 4021 is optional.
      { id: 3716 }, // Campagnolo 4021, Super Record Strada.
    ],
    'dura ace ex': 3974, // Shimano PD-7200, Dura-Ace EX
    'shimano 600 ax': 3957, // Shimano PD-6300, 600 AX
    // 1984 Bianchi. Bare "Nuovo Record" substring-hits the rare orthopedic
    // variant; the standard NR pedal is the 1037.
    'campagnolo nuovo record': 3708, // Campagnolo 1037, Record Strada
    'campagnolo gran sport': [{ from: 1978, id: 3688 }], // Campagnolo 3700, (Nuovo) Gran Sport
    // 1987 Bianchi. Bare "C Record" substring-hits the Pista pedal.
    'campagnolo c record': [
      { bike: '35° Anniversario', from: 1989, to: 1989, id: 7023 }, // A620-LM is basic equipment in Campagnolo's c. 1988 dealer book.
      { id: 3693 }, // Campagnolo 305/501, C-Record.
    ],
    'campagnolo victory': 3720, // Campagnolo 405/000, Victory
    'ofmega master': [{ bike: 'Pista', id: 3880 }, { id: 3879 }], // 1990 Bianchi Pista: Ofmega Master Pista / else Master Strada (Road)
    'shimano 105': [{ bike: 'Delta', from: 1989, to: 1989, id: 3954 }, { to: 1989, id: 3953 }, { from: 1990, id: 3955 }], // PD-1050 / PD-1055 105SC // 1989 Raleigh Delta: PD-1051
    'shimano dura ace': [{ from: 1984, to: 1989, id: 3970 }, { from: 1990, id: 3971 }], // PD-7400 / PD-7401
    // 1993 Bianchi ("PM" in the catalog is LOOK's PP series).
    'look pp76': 3791, // LOOK PP76
    'look pp56': 3787, // LOOK "Touring" PP56
    'shimano 1056 clipless': 3956, // Shimano PD-1056, 105SC
    // 1985 Raleigh (Sheldon Brown scan).
    'sr sp 154': 3927, // Sakae/Ringyo (SR) SP-154
    'sr sp154 alloy quill type': 3927, // Sakae/Ringyo (SR) SP-154
    'suntour road vx quill': 4014, // SunTour PL-1500, Vx
    // 1986 Cinelli (Ten Speed Drive Imports).
    'campagnolo sl': null, // 1037/A Record SL or 4021 Super Record (2026-11-30)
    // 1986 Cinelli groupset fan-out.
    'campagnolo record corsa': 3693, // 305/501, C-Record
    'campagnolo': null,
    'campagnolo track pattern': 3711, // 1038 Record Pista (silver finish, 1971-85)
    // 1979 Peugeot (French catalogue).
    'lyotard dural course with toe clips and straps': null, // 1979 Peugeot: material and use do not identify a Lyotard model
    'lyotard with toe clips and straps': null, // 1979 Peugeot: maker alone does not identify a pedal model
    'spidel 700 dural course': 3833, // Spidel/Maillard 700 Black Alloy Cages; "dural" rules out the steel-cage row
    'shimano deore sis': [{ from: 1987, to: 1993, id: 3965 }], // 1987 Colnago Master Mountain Bike: PD-MT60 / PD-MT61, Deore
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano pd 731': [{ from: 1989, to: 1989, id: 7198 }], // PD-M731
  },
  'Seat Posts': {
    'sr ct p5 pillar': [{ bike: '912', from: 1983, to: 1983, id: 5857 }, { id: undefined }],
    'sr custom p5': [{ bike: '912', from: 1984, to: 1984, id: 5857 }, { id: undefined }],
    'alloy sre 105': [...mbk1988Links(['MGT41 Grand Touring'], null), { id: undefined }],
    // Explicit NS-3 fitments: Miyata 1987 and Bianchi 1990/91/92.
    // NS-1, NS-3C and unnamed Strong posts have no established alias here.
    'strong ns 3': [
      { bike: 'Sky Runner', from: 1987, to: 1987, id: null },
      { bike: 'Terra Runner', from: 1987, to: 1987, id: null },
      { bike: 'Peregrine', from: 1990, to: 1990, id: null },
      { bike: 'Sika', from: 1990, to: 1990, id: null },
      { bike: 'Osprey', from: 1990, to: 1990, id: null },
      { bike: 'Virata', from: 1991, to: 1991, id: null },
      { bike: 'Alfana', from: 1991, to: 1991, id: null },
      { bike: 'Peregrine', from: 1991, to: 1991, id: null },
    ],
    'strong ns 3 silver': [
      { bike: 'Alfana', from: 1992, to: 1992, id: null },
      { bike: 'Premio', from: 1992, to: 1992, id: null },
    ],
    'atax alloy': [{ bike: 'Cosmic', from: 1989, to: 1989, id: null }], // 1989 Peugeot (NL): maker and material only; 8528 is a specific 1982 pillar. See cross-catalog notes 2026-11-20.
    // c.1991 MBK Course: explicit table identities; no date expansion.
    "campagnolo athena alloy with saddle clamp": [{ bike: "C477 Super Record", from: 1991, to: 1991, id: null }], // The C477 table gives no seatpost revision.
    // 1985 Pinarello: printed 4000F group; Montello offers two alternative groups.
    'campagnolo super record 4000f pantograph': [{ bike: 'Super Record Special', from: 1985, to: 1985, id: 5761 }],
    'campagnolo super record 4000f or record pantograph': null,
    // Pinarello c.1982 printed group qualifiers; x3 does not identify double drivetrain parts.
    'campagnolo super record titanio': [{ bike: 'Prestige S', from: 1982, to: 1982, id: 5761 }],
    'campagnolo super record x 3': [{ bike: 'Tre Cime', from: 1982, to: 1982, id: 5761 }],
    'campagnolo nuovo gran sport': [{ bike: 'Treviso', from: 1982, to: 1982, id: 5734 }, { bike: 'Treviso', from: 1979, to: 1979, id: 5734 }],

    'campagnolo record con freni e particolari super record': null, // c.1979 Pinarello Record Special: unspecified mixed-group details.

    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "laprade ctp 5 e dural 254 x 200": [{"bike":"C352E Super-Mirage","from":1986,"to":1986,"id":null}],
    "sakae ctp 5 e mit schnellverschluß": [{"bike":"T50 Tracker","from":1986,"to":1986,"id":null}],
    "sakae ctp 5 e with quick release": [{"bike":"T50 Tracker","from":1986,"to":1986,"id":null}], // English translation of the same reviewed fitment.
    "laprade ctp 6": [{"bike":"EGT40 Grand Touring","from":1986,"to":1986,"id":5861}],
    "laprade sr ctp5e; diameter 266x180 integral clamp (portrait)": [{"bike":"C441","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "laprade sr ctp5": [{"bike":"C551","from":1985,"to":1985,"id":5857}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "simplex slj": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "ctp6 alloy": [{"bike":"Mirage","from":1985,"to":1985,"id":5861}], // 1985 Motobecane general catalogue p.6; brand notes.
    "campagnolo triomphe aero look micro adjust with single adjusting bolt": [{"bike":"Grand Record","from":1985,"to":1985,"id":5764}], // 1985 Motobecane general catalogue p.6; brand notes.
    "ctp5 alloy seat post simplex binder bolt": [{"bike":"Prolight","from":1983,"to":1983,"id":null},{"bike":"Prolight","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "ctp5 alloy seat post recessed allen binder bolt": [{"bike":"Grand Record","from":1983,"to":1983,"id":null},{"bike":"Grand Record","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "ctp5 alloy seat post allen binder bolt": [{"bike":"Grand Jubilee","from":1983,"to":1983,"id":null},{"bike":"Le Champion","from":1983,"to":1983,"id":null},{"bike":"Grand Jubilee","from":1982,"to":1982,"id":null},{"bike":"Le Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "ctp6 alloy seat post allen binder bolt": [{"bike":"Super Mirage","from":1983,"to":1983,"id":5861},{"bike":"Grand Touring","from":1983,"to":1983,"id":5861},{"bike":"Super Mirage","from":1982,"to":1982,"id":5861},{"bike":"Grand Touring","from":1982,"to":1982,"id":5861},{"bike":"Jubilee Sport","from":1982,"to":1982,"id":5861}], // 1982 Motobecane US, pp.14-15; brand notes.
    "campagnolo super record seat post allen recessed binder bolt": [{"bike":"Team Champion","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "ctp6 seat post recessed binder bolt": [{"bike":"Grand Touring","from":1980,"to":1980,"id":5861},{"bike":"Super Touring","from":1980,"to":1980,"id":5861},{"bike":"Grand Sprint","from":1980,"to":1980,"id":5861}],
    "laprade ctp5 seat post simplex binder bolt": [{"bike":"Grand Jubile","from":1980,"to":1980,"id":5857},{"bike":"Grand Record","from":1980,"to":1980,"id":5857}],
    "laprade ctp5 seat post recessed hidden binder bolt": [{"bike":"Le Champion","from":1980,"to":1980,"id":5857}],
    "campagnolo super record seat post recessed hidden binder bolt": [{"bike":"Team Champion","from":1980,"to":1980,"id":null}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "sr ctp6 alloy built in carrier with recessed bolt": [{"bike":"Grand Touring","from":1979,"to":1979,"id":5861}],
    "sr ctp6 alloy 262x150 built in carrier": [{"bike":"Grand Sprint","from":1979,"to":1979,"id":5861}],
    "campagnolo 4051 super record 255x180 built in carrier with recessed bolt": [{"bike":"Team Champion","from":1979,"to":1979,"id":5759}],
    'gruppo campagnolo nuovo record': [{ bike: 'Professionale', from: 1972, to: 1972, id: 5749 }], // User selected the standard Record 1044.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'campagnolo alloy seat post': [{ from: 1978, to: 1978, id: null }], // No code to distinguish Record 1044 from Super Record 4051.
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "ctp5 seat post": [{ bike: "Prolight", from: 1984, to: 1984, id: 5857 }],
    "sr ctp5e seat post w quick release": [{ bike: "Mt. Becane", from: 1984, to: 1984, id: null }, { bike: "City-Becane", from: 1984, to: 1984, id: null }],
    "ctp 6 seat post": [{ bike: "Grand Touring", from: 1984, to: 1984, id: 5861 }],
    "alloy ctp 6 seat post": [{ bike: "Super Mirage", from: 1984, to: 1984, id: 5861 }],
    // Bike Nashbar Spring 1988 rows (source 422, 2026-11-16); see known-catalogs/cross-catalog-notes.md.
    'sr sre 105': null, // 1987 Miyata 215 ST / 112; SRE-100 stays a gap
    // Panasonic USA 1985-89 fitment rows (2026-11-16, sources 417-421); see known-catalogs/panasonic.md.
    'sr cre 100 micro adjust': null,
    // Exact SR codes: Fuji 1989 pp.33/35, Miyata 1986 p.23, Bianchi 1989/90 tables.
    'sr mte 300': [{ from: 1986, to: 1992, id: 11307 }], // 1992 Bridgestone US p.48, MB-2.
    'sr cle 100': [{ from: 1989, to: 1994, id: 11308 }], // SR SunTour 1994 Sales Manual p.30.
    'sr ct p6c pillar': [{ bike: '210', from: 1983, to: 1983, id: 5861 }, { bike: '110', from: 1983, to: 1983, id: 5861 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ct p6 pillar': [{ bike: '710', from: 1983, to: 1983, id: 5861 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ct p6': [{ bike: '210', from: 1985, to: 1985, id: 5861 }, { bike: '110', from: 1985, to: 1985, id: 5861 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'sr ct p5e 220mm': null, // 1985 Miyata: SR CT-P5E, Custom-P5E (separate code from CT-P5; Panasonic USA 1985-87, source 417)
    'sr custom p5e': null, // 1984 Miyata Street Runner: SR CT-P5E, Custom-P5E
    'sr custom p6': [{ bike: '210', from: 1984, to: 1984, id: 5861 }, { bike: 'Terra Runner', from: 1984, to: 1984, id: 5861 }, { bike: '110', from: 1984, to: 1984, id: 5861 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ex': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 5899 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 5899 }, { bike: 'Team Miyata', from: 1986, to: 1987, id: 5899 }, { bike: 'Team Miyata', from: 1985, to: 1985, id: 5899 }, { bike: 'Team Pista', from: 1985, to: 1985, id: 5899 }, { bike: 'Team Miyata', from: 1984, to: 1984, id: 5899 }], // Restore the reviewed 1986 Team Miyata SP-7200 pick (spec 18750); see known-catalogs/miyata.md.
    'sr custom p6 alloy 268 dia x 180mm': [{ bike: '610', from: 1982, to: 1982, id: 5861 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom p6 268 dia x 180mm anodized alloy milled part black': [{ bike: '710', from: 1982, to: 1982, id: 5861 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'sr custom p6 length: 180mm anodized alloy black': [{ bike: '710', from: 1981, to: 1981, id: 5861 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sakae ct p3 alloy': [{ bike: '800', from: 1979, to: 1979, id: 5855 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae ct p6 alloy': [{ bike: '912', from: 1979, to: 1979, id: 5861 }], // 1979 Miyata: printed component; see catalogue review notes.
    'sakae ct p5 alloy': [{ bike: '1000', from: 1979, to: 1980, id: 5858 }], // Miyata 1000: 1980 carries the 1979 early CT-P5 provisionally.
    'sakae new royal piesl ii with titanium bolt': [{ bike: '1200', from: 1979, to: 1979, id: 7907 }], // 1979 Miyata: printed component; see catalogue review notes.
    'shimano ultegra': [{ bike: 'Superpiù Ultegra', from: 1991, to: 1991, id: 5889 }, { bike: 'Conic SLX 91 Ultegra', from: 1991, to: 1991, id: 5889 }],
    // 1991 Colnago group defaults; unnumbered/ambiguous controls stay unlinked.
    'shimano dura ace 8v': [{ from: 1991, to: 1991, id: 5893 }],
    'shimano dura ace 8v sti': [{ from: 1991, to: 1991, id: 5893 }],
    'campagnolo c record 8v syncro': [{ from: 1991, to: 1991, id: 5738 }], // 180 mm standard, Campagnolo Jan 1991 p. 6.
    'campagnolo c record syncro gold plated': [{ from: 1991, to: 1991, id: 5738 }],
    'campagnolo chorus 8v syncro': [{ from: 1991, to: 1991, id: 5742 }],
    'campagnolo olympus 8v': [{ from: 1991, to: 1991, id: 5750 }],
    'campagnolo centaur 8v': [{ from: 1991, to: 1991, id: 5740 }],
    'shimano deore dx sti': [{ from: 1991, to: 1991, id: null }],
    'shimano deore xt sti': [{ from: 1991, to: 1991, id: 5892 }],
    // 1992 Colnago: XT and DX have contemporary group posts (SP-M650 new for 1992, Shimano Aug 1991).
    'shimano xt sti': [{ bike: 'Superlativ', from: 1992, to: 1992, id: 5892 }],
    'shimano dx sti': [{ bike: 'Fantastic', from: 1992, to: 1992, id: 7673 }],
    'shimano deore lx sti': null,
    'shimano 400 sti': null,
    // Shimano Dura-Ace EX seatpost row 10019 was merged into coded SP-7200 row 5899 on 2026-11-05;
    // 1986 Team Miyata catalog also lists Dura-Ace EX for the seatpost.
    'dura ace ex': [{ from: 1981, to: 1986, id: 5899 }], // Shimano SP-7200, Dura-Ace EX
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'sr ct p5e': null, // 1985-87 Miyata, 1987 Bianchi, "SR CT P5E": SR CT-P5E, Custom-P5E (not CT-P5 5857)
    'sugino spk': [{ bike: 'Pro Miyata', from: 1984, to: 1984, id: 5927 }, { from: 1986, to: 1986, id: 5927 }], // SP-K
    // Finish only: the matcher found it inside 'Cinelli chrome seat pillar' (Raleigh 1970-76).
    chrome: null,
    'shimano 600 sis': [{ bike: 'Junior SIS 600', from: 1987, to: 1987, id: 5891 }], // 1987 Colnago: SP-6207, 600EX
    // 1989 Raleigh (UK Lightweights catalogue, issue Jan 89): Santé 5000, 600 Ultegra 6400, 105 = 1050 / 1051 (7-speed) parts, Sport LX A452, Exage Action A350,
    // Deore XT II M732, Deore II MT62, Mountain LX M452, Exage Trail M350, Deore MT60.
    'shimano deore xt ii': 5892, // 1989 Avanti: SP-M730, Deore XT
    'suntour xc alloy 300mm': 5936, // 1987 Peugeot (US) Cannon Ball Express: SP-XC00, XC 9000 (300mm), the 1987 SunTour post; SP-2000 is listed 1984-85 (user's call 2026-11-30)
    // Judgement calls, 2026-10-30 (user's go-ahead).
    'sakae super light alloy with adjusting clamp': 5852, // 1981 Raleigh Super Course: SR RY-P1SL III, Royal-P1 Super Light (1970-82, SR catalogue), not the 1970 velobase 5854
    'suntour alloy pillar and clamp': [{ bike: 'MB 2 Canyon Express', id: 5935 }], // 1984 Peugeot MB 2: SunTour SP-2000, XC (1984-85 ATB post)
    // 1982 Battaglin: bare Sprint names both 600DD (5788) and 600BA (5789); the Alessandro, Marostica and Vuelta portraits show
    // the deep-fluted shaft and short black neck of 600DD (1984 G5, 1988 p. 11). Other uses stay unlinked.
    'gipiemme sprint': [{ bike: 'Alessandro', from: 1982, to: 1982, id: 5788 }, { bike: 'Marostica', from: 1982, to: 1982, id: 5788 }, { bike: 'Vuelta', from: 1982, to: 1982, id: 5788 }, { id: null }],
    'royal alloy': null, // 1983 Peugeot UO 9: SR Royal smooth (5850) or fluted (5851), finish not printed
    'simplex 6164 dural': 5904, // 1988 Peugeot (FR) Perthus / Santé: Simplex SLJ6164
    'campagnolo chorus aero': 5742, // 1988 Peugeot (FR) Chorus: C0R2 Chorus (styled)
    'shimano sp 6207': 5891, // 1987 Peugeot (US) Triathlon: SP-6207, 600EX
    dural: null, // 1986 Peugeot (FR) table: bare material (8 bikes), not the 9962 Strata dural seat pillar
    // 1988 Colnago (Colnago Concept catalogue): Santé, Croce d'Aune, Deore XT SIS and Ofmega groups.
    "campagnolo croce d'aune": [{ from: 1987, to: 1991, id: 5742 }], // C0R2 (fitted to Athena and Croce d'Aune)
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'campagnolo record strada': [{ from: 1969, to: 1985, id: 5749 }], // Super-Leggera: 1044 Record
    // 1986 Raleigh: SR CT-P5 (Sakae Laprade). 5857 is the later version (1980-82) vs 5858 early;
    // The Technium 440 prints "CPT5E", a transposition of CT-P5E.
    'sr cpt5e alloy micro adjust': null,
    'sr ctp5e alloy micro adjust': null,
    'sr ctp 5e alloy micro adjust': null,
    'sr ctp 5 laprade alloy micro adjust': 5857,
    'sr cpt 5 laprade micro adjust': 5857,
    'sr laprade ctp5 alloy micro adjust': 5857,
    // 1988-89 Raleigh "Sakae CTP-5" (2026-11-02): 5857 CT-P5 year_to 1986 -> 1989.
    'sakae ctp 5 alloy': [{ from: 1988, to: 1988, id: 5857 }],
    'sakae ctp 5 alloy micro adjust': [{ from: 1989, to: 1989, id: 5857 }],
    'sakae ctp 5e alloy': null, // 1988 Raleigh: SR CT-P5E, Custom-P5E
    // 1986 Miyata: SR CT-P6 / CT-P6C (5861 year_to 1982 -> 1986; judgement call 2026-11-02).
    'sr ct p 6': [{ from: 1986, to: 1986, id: 5861 }],
    'sp laprade alloy micro adjust': 5857, // Grand Prix, by the same catalogue's rule
    'sr laprade micro adjust': 5857, // Alyeska / Kodiak (MTBs; may be the longer post, no row for it)
    // 1988 Colnago Master Mountainbike: SP-M730 (row 1989-97; the M730 group dates from 1987).
    'shimano deore xt sis': [{ from: 1987, to: 1997, id: 5892 }],
    'simplex sj4164': 5905, // 1980 Peugeot (NL) PY 10 LC ("all parts Spidel"): Spidel SLJ 4164
    // 1980-81 Peugeot PRO 10 / PY 10 S: the only Spidel post row, and SLJ 4164 is the fluted anodised one
    // (as the 1980 PY 10 LC above).
    'spidel fluted': [{ from: 1980, to: 1981, id: 5905 }],
    'spidel fluted dural': [{ from: 1980, to: 1981, id: 5905 }],
    // 1980 / 1982 Peugeot (NL) PFN / PKN / PVN 10: SR CT-P5 (Sakae Laprade), row 1980-82.
    'laprade sr': [{ from: 1980, to: 1982, id: 5857 }],
    // 1978-80 Raleigh Super Course: the only Raleigh-branded SR post row, Custom-P3 (1970-80).
    'raleigh sr 268mm': [{ from: 1970, to: 1980, id: 5856 }],
    'raleigh sr light alloy 272mm': [{ from: 1970, to: 1980, id: 5856 }],
    // 1978 Peugeot (NL).
    'laprade 505': [{ from: 1970, to: 1979, id: 5815 }], // PY 10 EC: Laprade Brevete 505 (1970-79)
    'laprade 606': [{ from: 1970, to: 1979, id: 5816 }], // PY 10 CP: Laprade Brevete 606 (1970-79)
    'simplex slj 4160': [{ from: 1978, to: 1978, id: 7340 }], // PX 10 LE: Simplex 4160 (1978)
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'campagnolo chorus': [{ from: 1994, to: 1994, id: 7041 }, { from: 1987, to: 1991, id: 5742 }, { from: 1992, to: 1992, id: 7041 }], // C0R2 / SP-CH Chorus RS (1992 Bianchi Super Leggera; 1992 Road Range)
    'campagnolo athena alloy': [{ from: 1988, to: 1989, id: 5742 }], // 1989 Peugeot (FR) Dolomites: C0R2, as below
    'campagnolo athena': [{ from: 1988, to: 1989, id: 5742 }, { from: 1990, to: 1991, id: 5736 }, { from: 1992, to: 1992, id: 7049 }], // C0R2 / SP-10AT (v2) / SP-AT Athena RS (1992 Bianchi Giro; 1992 Road Range)
    'shimano deore xt': [{ from: 1989, to: 1993, id: 5892 }], // SP-M730
    'suntour xc pro': [{ from: 1990, to: 1992, id: 8046 }], // SP-XP00 (row dated 1992)
    'ritchey force directional': [{ from: 1990, to: 1993, id: 8407 }], // Force Directional Seatpost (Mountain)
    'nitto crystal': [{ from: 1989, to: 1990, id: 5827 }], // Nitto S65, Crystal Pillar
    'nitto crystal 65 micro adjust': [{ bike: 'Equinox', from: 1991, to: 1991, id: 5827 }], // 1991 Bianchi US, PDF p. 14.
    // 1993 Bianchi Super Grizzly: Ritchey's Force Directional (FD) butted
    // post, mountain length (Ritchey 1992 catalogue).
    'ritchey fd': 8407, // Ritchey Force Directional Seatpost (Mountain)
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'sr ctp5 aero single allen bolt adjustment': 5857, // Competition: SR CT-P5, Custom-P5 (Sakae Laprade)
    'sr ctp5 fluted alloy single allen bolt adjustment': 5857, // Corsa
    'sr ctp5 alloy single allen key adjustment': 5857, // Royal
    'sr ctp6 alloy fluted': 5861, // Sirocco: SR CT-P6 / CT-P6C, Custom-P6
    'sakae ctp3 alloy micro adjust': 5855, // Classic / Record Ace: SR CT-P3, Custom-P3
    'shimano 600 ax aero': 5886, // Road Ace: Shimano SP-6300, 600 AX
    // 1978 Raleigh (US, ebykr scan).
    'campagnolo record 272mm': [{ to: 1985, id: 5749 }], // Professional Mk V: 1044 Record
    'campagnolo gran sport 272mm': 5734, // Competition GS: 3800 Gran Sport
    'campagnolo gran sport with clip': 5734, // 1981 Raleigh Canada Competition GS: 3800 Gran Sport
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'sakae p 5': 5857, // Speciale-II / Randonneur 700 / Rekord 26 / Bambina: SR CT-P5, Custom-P5 (Sakae Laprade)
    'sakae p 3': 5855, // Strada: SR CT-P3, Custom-P3 (melt forging)
    // 1979 Colnago (Yes advertising catalogue): "Gruppo e freni Campagnolo Record" fan-out.
    'campagnolo record': [{ to: 1985, id: 5749 }, { from: 1992, to: 1995, id: 7037 }], // 1044, Record (1969-85); 1993 Bianchi MG Team: SP-RE, Record
    // 1986 Colnago Catalogo generale group fan-outs.
    'campagnolo c record 180': 5738, // A0R2, C-Record aero (as 1986 Cinelli Record Corsa)
    'campagnolo triomphe': 5764, // Victory / Triomphe
    'campagnolo super record 30nnale': 5761, // 4051/1 Nuovo Super Record
    // 1987 Bianchi Trofeo / Limited / Squadra.
    '3ttt rsr': 5717, // 3ttt RSR, Record
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'shimano 600 ax oval': 5886, // Road Ace: Shimano SP-6300, 600 AX (the 1981 Kalkhoff pick)
    'campagnolo strada': 5749, // Team Replica: Campagnolo 1044, Record (as 1982 Nuovo Record pin)
    'sr ctp5 fluted alloy with single allen bolt adjustment': 5857, // Record Ace / Royal / Clubman / Rapide: SR CT-P5, Custom-P5 (Laprade)
    'sr ctp5 aerodynamic alloy with single allen bolt adjustment': 5857, // Competition
    'sr ctp6': 5861, // Royale: SR CT-P6 / CT-P6C, Custom-P6
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'campagnolo nuovo record': [{ to: 1985, id: 5749 }], // Campagnolo 1044, Record
    'campagnolo gran sport': 5734, // Campagnolo 3800, Gran Sport
    'campagnolo': null,
    'campagnolo seat pillar': [
      { bike: 'San Remo Equipe Model 76', from: 1978, to: 1978, id: 5749 },
      { id: undefined },
    ], // Provisional standard 1044 for the Record road build.
    'campagnolo seat post': [{ bike: 'Le Champion', from: 1977, to: 1977, id: null }, { bike: 'Team Champion', from: 1977, to: 1977, id: null }, { to: 1985, id: 5749 }], // c.1977 does not distinguish Record / Super Record; retain earlier catalogue decisions.
    'campagnolo alloy': [{ to: 1985, id: 5749 }], // 1974 Raleigh: Campagnolo 1044, Record
    'campagnolo super nuovo record': [{ from: 1974, to: 1980, id: 5759 }], // 1974 Raleigh Team Professional: Campagnolo 4051, Super Record
    'shimano dura ace': [{ from: 1990, to: 1993, id: 5893 }, { from: 1994, id: 5895 }], // SP-7400-A / SP-7410 — 1993 Bianchi
    alloy: null, // generic word; substring-hits "Titan alloy"
    aluminium: null, // material alone does not identify a Titec or other seatpost
    // 1981 Kalkhoff.
    'campagnolo super record': [{ to: 1980, id: 5759 }, { from: 1981, id: 5761 }], // 4051 two-bolt to 1980; 4051/1 single-bolt 1980-85 (1981 Kalkhoff row 780 re-pointed 2026-09-28, 1986 Cinelli)
    'shimano 600 ax': 5886, // Shimano SP-6300, 600 AX
    // 1983 Bianchi. "fluted" Campagnolo post of the period is the 1044 NR.
    'campagnolo nuovo record fluted': 5748, // Campagnolo 1044, Nuovo Record (Superlegerro)
    'campagnolo fluted': 5748,
    // Group-only C-Record posts: the styled 180 mm A0R2 is standard in Campagnolo's 1986-91 group listings; 130 mm is optional.
    'campagnolo c record': [
      { bike: 'C Record', from: 1984, to: 1984, id: 5738 }, // De Rosa p. 4 styled profile, Campagnolo No. 18 bis standard 316/101.
      { bike: '35° Anniversario', from: 1989, to: 1989, id: 5738 }, // A0R2 is the basic styled post in Campagnolo's c. 1988 dealer book.
      { to: 1991, id: 5738 }, // A0R2 C-Record aero, 180 mm standard.
      { from: 1992, to: 1995, id: 7037 }, // SP-RE Record (1992 Bianchi JP).
    ],
    // 1985 Raleigh (Sheldon Brown scan).
    'sugino sp kc alloy micro adjust': 5928, // Sugino SP-KC
    'sugino sp kc 230mm alloy micro adjust': 5928, // Sugino SP-KC
    'sugino micro adjust model sp ck': 5928, // catalog prints SP-CK for the Sugino SP-KC
    'sugino micro adjust sp ck': 5928, // catalog prints SP-CK for the Sugino SP-KC
    // Seatpost link pass 2026-10-26 (from /linkCoverage).
    'campagnolo 272mm': [{ to: 1985, id: 5749 }], // 1971 Raleigh Professional Mk III / International: 1044 Record
    'sun tour superbe fluted 270mm': 5933, // 1980 Raleigh Superbe: SunTour SP-1000, Superbe (Fluted)
    'sugino spkc': 5928, // 1986 Raleigh Crested Butte: Sugino SP-KC
    'sugino spk c w scale': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 5928 }, { bike: '912', from: 1987, to: 1987, id: 5928 }], // Miyata p.26: SP-KC measurement scale; Panasonic 1987 p.28 prints SP-KC separately from SP-KCL.
    'sugino sp kvc 230mm': 5928, // 1986 Raleigh Elkhorn: "KVC" a typo of the 1985 "SP KC 230mm"
    'simplex slj 4164 dural silver anodised 266mm': 7305, // 1977 Peugeot (DE) PY 10/CP: Simplex SLJ4164, row 1978-81, a year early
    // 1987 Bianchi Mondiale table names no code; 600BA / 600CA Aero / 600DD remain distinct.
    'gipiemme cronosprint anodized': [{ bike: 'Mondiale', from: 1987, to: 1987, id: null }],
    // Judgement call 2026-10-30: bare Cronosprint uses the main group; distinct from the qualified Mondiale value.
    'gipiemme cronosprint': [{ from: 1980, to: 1991, id: 5789 }], // 1987 Bianchi Giro / Super Leggera: Crono Sprint 600BA (fluted)
    // Peugeot Simplex material-only posts, picked by the bike's Simplex tier: SX group -> SX 1500, SLJ group -> SLJ6164.
    // 1982 PH 12 "Simplex Dural, 24 mm" and 1976 PY 10 "dural, anodised" stay unlinked.
    'simplex aluminium': [
      { bike: 'PX 10 DU', from: 1979, to: 1984, id: 5901 }, // 1982 / 1984 PX 10 DU (SX 610): Simplex SX 1500
      { from: 1984, to: 1989, id: 5904 }, // 1984 PY 10 LS / PRO 10 (SLJ 5500): Simplex SLJ6164
    ],
    'simplex dural': [{ from: 1984, to: 1989, id: 5904 }], // 1984 PY 10 FC (SLJ 6600): Simplex SLJ6164
    'simplex alloy expander binder': [{ from: 1984, to: 1989, id: 5904 }], // 1985 PY 10 FC (SLJ 6600) / PRO 10 (SLJ group): Simplex SLJ6164
    // Unnamed San Marco posts as the plain G.S. (the fluted G.S. Special would be named).
    'san marco dural 266mm': null, // San Marco post model not named (2026-11-30)
    'san marco lightweight': null,
    // 1978 Bianchi Rekord/746 "T.T.T. Record": the 70s Mod. Record pillar (5716 extended 1975 -> 1978 on this catalogue; RSR from 1980).
    '3ttt record': [{ from: 1970, to: 1978, id: 5716 }],
    // 1986 Cinelli (Ten Speed Drive Imports).
    // 1986 Cinelli groupset fan-out.
    'campagnolo victory': 5764, // Victory / Triomphe
    'campagnolo record corsa': 5738, // A0R2, C-Record aero
  },
  // Brand-level rows the single-word-title rule now refuses by substring,
  // but where the DB's brand entry genuinely is the product being described.
  Chains: {
    'shimano 600 ax': [{ bike: 'Professional 10 S', from: 1981, to: 1981, id: 7451 }, { id: undefined }], // Gold outer plates match CN-6110.
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'shimano uniglide 50': [{ bike: 'Alfana', from: 1991, to: 1991, id: 7614 }, { bike: 'Eros', from: 1991, to: 1991, id: 7614 }, { bike: 'Forza', from: 1991, to: 1991, id: 7614 }, { bike: 'Premio', from: 1991, to: 1991, id: 7614 }],
    'suntour accushift plus 10': [{ bike: 'Axis', from: 1991, to: 1991, id: 1419 }],
    'suntour accushift plus 20': [{ bike: 'Volpe', from: 1991, to: 1991, id: 1421 }, { bike: 'Sika', from: 1991, to: 1991, id: 1421 }, { bike: 'Ibex', from: 1991, to: 1991, id: 1421 }],
    'shimano hyperglide 70': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 7568 }, { bike: 'Osprey', from: 1991, to: 1991, id: 7568 }],
    'suntour accushift plus 50': [{ bike: 'Nyala', from: 1991, to: 1991, id: 11069 }, { bike: 'Ocelot', from: 1991, to: 1991, id: 11069 }],
    // Pinarello c.1982, named CX chain (not the ambiguous freewheel).
    'regina extra cx': [{ from: 1982, to: 1982, id: 1384 }],
    // c.1979 Pinarello: explicit named chains, not inferred from the gruppo.
    'regina extra record s': [{ from: 1979, to: 1979, id: 8334 }],
    'regina extra titanio': [{ from: 1979, to: 1979, id: 1391 }],
    'nickel plated sedisport': [{ bike: 'C662CA Super Record', from: 1986, to: 1987, id: 8765 }], // MBK 1986/87 spread2: named nickel-plated Sedisport; finish alone does not imply Pro.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "nickel plated sedisport racing chain": [{"bike":"C502 Le Champion","from":1986,"to":1986,"id":8765}],
    "sedisport nk": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":8765},{"bike":"Spécial Pro","from":1985,"to":1985,"id":8765},{"bike":"C551","from":1985,"to":1985,"id":8765}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "sedisport or uniglide": [{"bike":"Jubilee Sport","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "sedisport standard": [{"bike":"Grand Touring","from":1980,"to":1980,"id":8765},{"bike":"Super Touring","from":1980,"to":1980,"id":8765},{"bike":"Grand Jubile","from":1980,"to":1980,"id":8765}],
    "sedicolor gold and black": [{"bike":"Grand Record","from":1977,"to":1977,"id":8764}], // c.1977 Motobecane US, specifications pp.10-11.
    'black': null, // Colour alone names no maker/model; 1986 Falcon specs 16332/16352 must not inherit 1996 Sachs SC 40 Black.
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "sedisport chain": [{"bike":"Grand Record","from":1985,"to":1985,"id":8765},{"bike":"Mirage","from":1985,"to":1985,"id":8765},{"bike":"Nomade","from":1985,"to":1985,"id":8765},{"bike":"Le Velo","from":1985,"to":1985,"id":8765},{ from: 1984, to: 1984, id: 8765 }],
    "sedisport silver chain": [{ from: 1984, to: 1984, id: 8765 }],
    "sedisport black chain": [{ from: 1984, to: 1984, id: 8765 }],
    // 1980-85 Miyata 600 UG chains (2026-11-16 rows-already-exist pass): pin-plate colour picks the row.
    // Gold = 7451 CN-6110 (golden pin plates); silver = 7473 CN-6120 (satin nickel pin plates).
    'shimano 1 2\" x 3 32\" 600ug gold black': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 1 2" x 3 32" ug gold black': [{ bike: '912', from: 1979, to: 1979, id: 7451 }, { id: undefined }], // 1979 Miyata: QA-400 gold pin-link plates with black roller-link plates.
    'shimano 600 ug gold 1 2\" x 3 32\"': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 600 ug gold black 1 2\" x 3 32\"': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 600 ug gold': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 600ug gold': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 600ug gold black': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 600ug gold 1 2\" x 3 32\"': [{ from: 1980, to: 1985, id: 7451 }],
    'shimano 600 ug silver 1 2\" x 3 32\"': [{ from: 1980, to: 1985, id: 7473 }],
    'shimano 600 ug silver': [{ from: 1980, to: 1985, id: 7473 }],
    'shimano 600ug silver': [{ from: 1980, to: 1985, id: 7473 }],
    'shimano dura ace narrow type': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: 7231 }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: 7231 }, { bike: 'Aero Miyata', from: 1987, to: 1987, id: 7231 }, { bike: 'Team Miyata', from: 1987, to: 1987, id: 7231 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'dura ace ug nickel finished': [{ bike: 'Aero Miyata', from: 1983, to: 1983, id: 7472 }, { bike: 'Team Miyata', from: 1983, to: 1983, id: 7472 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'did track silver': [{ bike: 'Team Pista', from: 1985, to: 1985, id: 1355 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour z gold black': [{ bike: '710', from: 1985, to: 1985, id: 7821 }, { bike: 'Ridge Runner', from: 1985, to: 1985, id: 7821 }, { bike: 'Pro Miyata', from: 1985, to: 1985, id: 7821 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano dura ace ug nickel finished': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 7472 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    // 1982 Battaglin Vuelta: user selected Extra 50 Record; the catalogue does not specify the variant.
    // The Campagnolo and Super Pista sheets identify only the Record family.
    'regina record': [
      { bike: 'Campagnolo', from: 1982, to: 1982, id: null },
      { bike: 'Super Pista', from: 1982, to: 1982, id: null },
      { bike: 'Vuelta', from: 1982, to: 1982, id: 1381 },
      { id: 1383 },
    ],
    // 1987 Bianchi, original table PDF p.15: X4 = CX silver; Mondiale / Super Leggera /
    // Trofeo / Nuovo Alloro = Corsa silver. Supersedes the inferred "Regina C Record" transcription.
    'regina cx silver': [{ bike: 'X4', from: 1987, to: 1987, id: 1384 }],
    'regina corsa silver': [
      { bike: 'Mondiale', from: 1987, to: 1987, id: 1376 },
      { bike: 'Super Leggera', from: 1987, to: 1987, id: 1376 },
      { bike: 'Trofeo', from: 1987, to: 1987, id: 1376 },
      { bike: 'Nuovo Alloro', from: 1987, to: 1987, id: 1376 },
    ],
    // 1991 / 1992 Bianchi (JP) catalogues
    'shimano cn hg70 grey black': 7568,
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano dura ace ug nickel finish': [{ from: 1986, to: 1986, id: 7231 }], // CN-7400
    'shimano 600 ug silver black': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 7232 }, { bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: 7232 }, { bike: 'Omnium', from: 1987, to: 1987, id: 7232 }, { bike: '912', from: 1987, to: 1987, id: 7232 }, { bike: '712', from: 1987, to: 1987, id: 7232 }, { bike: 'Sky Runner', from: 1987, to: 1987, id: 7232 }, { bike: '615 GT', from: 1987, to: 1987, id: 7232 }, { bike: '1000', from: 1987, to: 1987, id: 7232 }, { from: 1986, to: 1986, id: 7232 }, { from: 1980, to: 1985, id: 7473 }], // CN-6208 (UG); 1980-85 = CN-6120 (silver pin plates)
    'shimano 600 ug gold black': [{ from: 1986, to: 1986, id: 7232 }, { from: 1980, to: 1985, id: 7451 }], // CN-6208 (UG); 1980-85 = CN-6110 (gold pin plates)
    'did track': [{ bike: 'Pista', from: 1985, to: 1985, id: 1355 }, { from: 1986, to: 1986, id: 1355 }], // D.I.D maker row; no model rows
    // The German Rekord 920 sheet specifies BX only for the freewheel.
    'regina silver': [
      { bike: 'Rekord 920', from: 1986, to: 1986, id: null },
      { from: 1985, to: 1987, id: 1386 },
    ],
    'suntour ap 12 chain': 9727, // 1993 Bianchi: SunTour CH-AP12 (SunTour linking pass 2026-10-30)
    // 1993 Bianchi Ocelot: no CN-HG20 in any Shimano manual; the Jul 1992 '93 manual (p. 73 Dual SIS chart) specs
    // CN-HG50 for every Exage / Altus group, even with MF-HG20. Likely an OEM chain or a misprint.
    'shimano cn hg20': [{ from: 1993, to: 1993, id: 7574 }], // Shimano CN-HG50, Hyperglide chain
    'sedis 110 links delta treated': null, // Peugeot1980 NL: treatment and fitted length do not identify a chain model.
    'sedisport black 1 2 x 3 32': [{ from: 1980, id: 8765 }], // 1987 Peugeot (US): as 'sedisport black'
    'sedisport silver 1 2 x 3 32': [{ from: 1980, id: 8765 }], // 1987 Peugeot (US): as 'sedisport silver'
    'sedisport nickel plated': [{ from: 1980, id: 8765 }], // 1986-87 Peugeot: finish variant of 'sedisport'
    'regina extra super corsa': 1376, // 1978 Bianchi Rekord 745: Regina Extra 50 Corsa, the Extra race-grade chain (a judgement, 2026-10-30)
    'regina extra super corsa 1 2" x 3 32"': 1376, // 1981 Bianchi Sprint / Rekord Strada
    'shimano deore': null, // 1988 Peugeot (FR) Normandie: the hit is the 1990s Deore LX chain
    'shimano cn 6120 1 2 x 3 32': [{ from: 1978, to: 1987, id: 7473 }], // 1987 Peugeot (US) Triathlon: QA-410 / CN-6120, 600 UG
    'did': null, // 1987 Bianchi Sport SX: brand only; the hit is the bare D.I.D brand row 1355
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'regina extra oro': [{ bike: 'Treviso', from: 1982, to: 1982, id: 1382 }, { bike: 'Italia', from: 1982, to: 1982, id: 1382 }, { from: 1970, to: 1980, id: 1382 }], // Rekord/748, /746: Regina Extra 50 Oro (1385 "Extra Oro (center drilled)" merged into it 2026-10-26)
    // 1978 Bianchi: maker C-78 p.5 and Palo Alto 1976 p.13 distinguish gold drilled Record from undrilled Oro.
    'regina extra oro 50 record lightened': [{ from: 1978, to: 1978, id: 1381 }],
    'regina extra super corsa oro': [{ from: 1978, to: 1978, id: 1382 }],
    'union': null, // 1981 Kalkhoff: brand only; Union 486 is a model the catalogue doesn't name
    'sedissport 108 links delta treated': 8765, // 1980 Peugeot (NL): Sedis Sedisport; Delta denotes treatment
    'sedisport 114 links delta treated': 8765, // 1982 Peugeot PBN / PFN / PKN / PVN / PXN 10: as the 108-link Delta
    '112 links delta treated': null, // Peugeot1980 NL PL8M: no model supplied.
    'sedisport delta treated': 8765, // 1982 Peugeot PL 8 M: as above
    'sedisport 112 links': 8765, // 1982 Peugeot PX 8 M: as bare 'sedisport' (8765 from 1980)
    'shimano cn 6208 silver': 7232, // 1990 Bianchi Virata: CN-6208 600EX (row 1986-90, the model is exact)
    'sedis sedi color ½" x 3 32"': 8764, // 1979-80 Raleigh Professional Mk V: Sedis Sedicolor (catalogue splits the name)
    'sedisport narrow': [{ from: 1980, id: 8765 }], // 1983 Raleigh Europa / Record Sprint / Supersport 12: as bare 'sedisport' (8765 from 1980)
    // Same part as an already-linked sibling, with a qualifier only (2026-10-20 near-match audit).
    'suntour z': [{ from: 1982, to: 1989, id: 7821 }], // 1987 Raleigh Maverick 18 Pro; as "Suntour Z Silver/Black" and "Gold" (TZ-6000)
    'sedisport black': [{ from: 1980, id: 8765 }], // 1987 Raleigh tourers; colour variant of 'sedisport' (8765 from 1980)
    'sedisport gold': [{ from: 1980, id: 8765 }], // 1983 Raleigh Team Replica 12
    'sedisport silver': [{ from: 1980, id: 8765 }], // 1986 Peugeot (US) table: colour variant of 'sedisport', as 'sedisport black'
    // Named ordinary Sedisport is one model family; Delta is a pin treatment, not a successor model.
    // 1402 merged into existing8765; Pro and numbered models remain separate. See known-catalogs/sedis.md.
    'sedisport': [{ from: 1980, id: 8765 }],
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano cn 6400 silver': [{ from: 1988, to: 1993, id: 1406 }], // CN-6400
    'shimano cn hg90 silver': [{ from: 1990, to: 1993, id: 7566 }], // CN-HG90
    'shimano cn hg70 black': [{ from: 1990, to: 1993, id: 7568 }], // CN-HG70
    'shimano cn hg70 silver black': [{ from: 1990, to: 1993, id: 7568 }], // CN-HG70
    'shimano cn ug50 black': [{ from: 1989, to: 1993, id: 7614 }], // CN-UG50
    'suntour ap00 silver': [{ from: 1980, to: 1990, id: 1418 }], // CH-AP00 (Silver)
    'suntour ap10 black': [{ from: 1990, to: 1990, id: 1419 }], // CH-AP10 Accushift Plus
    'suntour gpx': [{ from: 1989, to: 1990, id: 7783 }], // CH-GP00, GPX
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'everest special oro 1 2" x 3 32"': 1365, // Everest Serie Special Oro
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'suntour z silver black': 7821, // SunTour TZ-6000, Z chain (as 1983)
    'suntour z silver': 7821,
    'suntour z gold': 7821,
    'sun tour z silver': 7821,
    'suntour ultra 6 narrow': 7820, // Record Ace: SunTour UC-6000, Ultra-6 chain
    'shimano uniglide silver black': null, // 1984 Road Ace: silver/black fits CN-6120 7473 or CN-6200 1407, not the black/brown CN-UG20 7450
    // c. 1984 De Rosa (ebykr scan).
    'regina cx s': 1384, // Regina CX / CX-S (1980-90), as the 1986 Cinelli CXS
    // 1978 Raleigh (US, ebykr scan).
    // Extra 50 Oro (1970-80) for the 1978 Professional Mk V, as the 1973-75 Raleighs; the undated Oro BX from 1981 keeps the 1986 Cinelli pick.
    'regina oro': [{ bike: 'Catena Lusso', from: 1985, to: 1985, id: null }, { bike: 'Treviso Victory', from: 1985, to: 1985, id: null }, { bike: 'Triathalon Victory', from: 1985, to: 1985, id: null }, { to: 1984, id: 1382 }, { from: 1985, id: null }], // Regina Extra 50 Oro (1970-92) to 1984; from 1985 plain Oro could be the 50 Oro or the Oro BX 1380 (Pinarello / Cinelli 2026-11-30)
    'shimano uniglide': 7450, // Record FFS/PPS: Shimano QA-200 / CN-UG20, Uniglide-II (1977-89)
    // 1979 Colnago.
    'regina extra record': 1381, // Regina Extra 50 Record (1970-80)
    // 1986 Colnago. Everest chains were made by Fossati & C., so the catalogue's "Fossati Racing Cromo" is the Everest Racing Cromo row.
    'fossati racing cromo': 1361, // Everest Modello Racing Cromo
    'everest cromo': [{ from: 1985, to: 1988, id: 1361 }], // 1988 Colnago: Everest Modello Racing Cromo
    'everest special cromo': 1364, // Everest Serie Special (silver); the Oro variant is gold, not chrome
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'sun tour ultra 6 narrow': 7820, // Record Ace / Clubman: SunTour UC-6000, Ultra-6 chain
    'sun tour ultra 6 ½" x 3 32" narrow': 7820, // 1980 Superbe / Touring 14 / Super Course: Ultra-6 chain, as 1979
    'sun tour z silver black': 7821, // Gran Sport / Competition: SunTour TZ-6000, Z chain
    'sun tour z gold': 7821, // Rapide
    'shimano uniglide black silver': [
      { from: 1987, to: 1987, id: null }, // 1987 Road Ace: black/silver fits CN-6208 7232 or CN-6120 7473, not the black/brown CN-UG20 7450
      { from: 1983, to: 1983, id: null }, // 1983 Road Ace: black/silver fits CN-6120 7473 or CN-6200 1407, not the black/brown CN-UG20 7450
    ],
    'uniglide 1 2" x 3 32"': 7450, // Silhouette
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'sun tour ultra 6': 7820, // SunTour UC-6000, Ultra-6 chain (1978-85)
    'shimano ug 2': 7450, // 1987 Bianchi: Shimano QA-200 / CN-UG20, Uniglide-II
    // Bare "Shimano" was exact-matching component_id 1403, a bare-brand
    // placeholder wrongly dated 1980-1980 — linking 1987 Bianchis to a
    // "1980 Shimano" chain with no real model behind it. Block it.
    shimano: null,
    'iris 1 2 x 3 32': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    // 1981 Kalkhoff: no chain row is titled EX; the CN-7100 Uniglide is the
    // Dura-Ace chain of the EX era.
    'dura ace ex': 7472, // Shimano QA-110 / CN-7100, Dura-Ace UG (was 1411, merged 1981 catalogue)
    // 1993 Bianchi.
    'shimano dura ace chain': 1414, // Shimano CN-7401, Dura-Ace 7400
    // 1986 Cinelli (Ten Speed Drive Imports).
    'regina cxs': 1384, // Regina CX / CX-S
    // 1973 Raleigh. The Regina Extra C/7 109/E catalogue's only 1/2 x 3/32
    // «oro quality» chain is the 50 oro; four oro rows otherwise compete.
    '1 2" x 3 32" regina oro': 1382, // Regina Extra 50 Oro
    '1 2" x 3 32" regina d\'oro gold': 1382, // 1974 Raleigh Professional Mk IV: Regina Extra 50 Oro
    '1 2" x 3 32" regina d\'oro': 1382, // 1975 Raleigh Team Professional / Professional Mk IV
    'regina d\'oro ½" x 3 32"': [{ bike: 'Professional', from: 1981, to: 1981, id: 1382 }], // Canadian Raleigh original specs: ordinary pre-BX Oro, not drilled Record.
    // 1974 Falcon (loaded as 1975 until 2026-10-08).
    'renolds': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano ultegra silver': [{ from: 1989, to: 1989, id: 1406 }], // CN-6400
    'shimano ug50': [{ from: 1989, to: 1989, id: 7614 }], // CN-UG50
    'shimano m732': [{ from: 1989, to: 1989, id: 7642 }], // CN-M732
    'shimano mt62': [{ from: 1989, to: 1989, id: 7631 }], // CN-MT62
    'suntour gpx silver': [{ from: 1989, to: 1989, id: 7783 }], // CH-GP00
  },
  Cassettes: {
    '7 speed 13 23t': [...mbk1991Cassettes, { id: undefined }],
    '6 speed for shimano 600ex freehub 13 28 teeth': [{ bike: '912', from: 1979, to: 1979, id: 1200 }, { id: undefined }],
    'shimano 6 speed for 600ex freehub 13 28 teeth': [{ bike: '912', from: 1980, to: 1980, id: 1200 }, { id: undefined }],
    'shimano 600 ex freehub silver 13 15 17 19 21 24 teeth': [{ bike: '912', from: 1981, to: 1981, id: 1200 }, { id: undefined }],
    'shimano 600ug silver 13 24 teeth': [{ bike: '912', from: 1983, to: 1983, id: 1200 }, { id: undefined }], // Miyata specifies the first-generation 600 EX hubs.
    // The Team Miyata catalogues identify a Dura-Ace EX Freehub or cassette.
    'shimano dura ace ex freehub gold 13 14 16 18 20 22 teeth': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 1210 }],
    'shimano dura ace ex ug freehub gold 13 14 16 18 20 22 teeth': [{ bike: 'Team Miyata', from: 1982, to: 1982, id: 1210 }],
    'dura ace ex ug gold 13 22 teeth': [{ bike: 'Team Miyata', from: 1983, to: 1983, id: 1210 }],
    'shimano dura ace ex cassette ug 6 speed 13 22 teeth': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 1210 }],
    'shimano 600 ax cassette six speed 14 21t': [{ bike: 'Professional 10 S', from: 1981, to: 1981, id: 1197 }, { id: undefined }], // 600 AX family. Only the endpoints and sprocket count are printed.
    'dura ace ex cassette six speed 14 21t': null, // Existing Dura-Ace EX specimen is 13–23T.
    'shimano 11 28 7 speed': [{ bike: 'Velociraptor', from: 1994, to: 1994, id: 8714 }, { id: undefined }], // SI-R110B specifies CS-HG50-C for Alivio.
    'campagnolo 13 23 8 speed': [
      { bike: 'Genius Strada', from: 1994, to: 1994, id: 1186 }, // CS-18RE, Record / Chorus / Athena Exa-Drive.
      { bike: 'Supercorsa', from: 1994, to: 1994, id: 1186 },
      { bike: 'Proxima', from: 1994, to: 1994, id: 12885 }, // CS-8VL, Veloce / Stratos, 13–23T.
      { bike: 'Unica', from: 1994, to: 1994, id: 12885 }, // Veloce uses the same CS-8VL combination.
    ],
    // 1991 US Bianchi builds; see the Bianchi catalogue notes for fitment evidence.
    'suntour accushift plus 12 28t 7 speed cassette': [
      { bike: 'Axis', from: 1991, to: 1991, id: 1222 }, // Silver CS-AP00-S7, SunTour 1991 p. 9.
      { bike: 'Sika', from: 1991, to: 1991, id: 12888 }, // Black CS-AP00-K7, SunTour 1991 pp. 10 and 12.
    ],
    'shimano hyperglide 13 23t 7 speed cassette': [
      { bike: 'Virata', from: 1991, to: 1991, id: 1202 },
      { bike: 'Alfana', from: 1991, to: 1991, id: 7567 },
      { bike: 'Forza', from: 1991, to: 1991, id: 1195 }, // CS-HG50, inferred from the Exage 500EX shift equipment and gearing.
      { bike: 'Premio', from: 1991, to: 1991, id: 1195 }, // CS-HG50, inferred from Exage 300EX and the 13–23T gearing.
    ],
    'shimano hyperglide 12 28t 7 speed cassette': [
      { bike: 'Peregrine', from: 1991, to: 1991, id: 7567 },
      { bike: 'Osprey', from: 1991, to: 1991, id: 7567 }, // User-approved inference from the Deore LX group and gearing.
      { bike: 'Eros', from: 1991, to: 1991, id: 7567 }, // CS-HG70, inferred from the Deore LX group and gearing.
    ],
    // The 1989 Club Fuji names CS-1000-7 (12237) with this gearing. Bianchi omits the cassette code.
    'shimano silver 13 24t 7 speed': [{ bike: 'Sport SX', from: 1989, to: 1989, id: null }],
    "shimano 105 new cassette 6 speed 14 15 17 19 21 24t": [{ bike: "C153S Jubilé Sport", from: 1986, to: 1986, id: null }], // 1050 family known; cassette text does not identify a separate loaded cassette model. German 1986 p.13.
    'shimano new deore xt 6 speed 13 30t': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 1201 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace 7 speed 13 21t': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: null }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: null }, { bike: 'Team Miyata', from: 1987, to: 1987, id: null }], // Miyata specifies the gearing only. Both mounting systems fit.
    // 2026-11-06 group-matched cassettes: bike-keyed by the rear-derailleur group.
    'shimano hg 12 28t 7 speed': [{ bike: 'Peregrine', from: 1991, to: 1991, id: 7567 }], // 1991 Bianchi Peregrine, Deore DX: CS-HG70, as the 1990 / 1993 Peregrine
    'suntour 13 28t 7 speed': [{ bike: 'Axis', from: 1989, to: 1989, id: 1224 }, { bike: 'Tangent', from: 1989, to: 1989, id: 11414 }], // Tangent: printed cassette/XC-9010 hub, Edition No.89 p.25 FH-HC10-U7, 13-28T; Axis keeps its existing decision.
    'shimano cs 6400sg 13 23t 7 speed': 1202, // 1991 Bianchi Virata: 7-speed HG, as the 1990 Virata (CS-HG90 / 600 Ultegra)
    // 1991 / 1992 Bianchi (JP) catalogues
    'shimano cs hg70 12 28t 7 speed': 7567, // CS-HG70 7-speed
    'shimano cs hg70 13 23t 7 speed': 7567, // CS-HG70 7-speed
    'shimano cs m732 12 28t 7 speed hg': 7641,
    'shimano cs m732 13 30t 7 speed hg': 7641,
    // 1990 Bianchi US catalogue: SunTour AccuShift Plus 7-speed cassettes.
    'suntour accushift plus black 12 30t 7 speed': [
      { bike: 'Osprey', from: 1990, to: 1990, id: 1224 }, // Black CS-AP00-K7U with X-1, SunTour 1990 p. 15.
      { from: 1990, to: 1992, id: 1216 }, // CS-AP00-S7 / K7, 7-speed.
    ],
    'suntour accushift plus black 13 23t 7 speed': [{ from: 1990, to: 1992, id: 1216 }],
    'suntour accushift plus black 14 28t 7 speed': [{ from: 1990, to: 1992, id: 1216 }],
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano hyperglide silver 13 23t 8 speed': [{ from: 1990, to: 1996, id: 1208 }], // CS-7401, Dura-Ace 8sp HG
    'shimano hyperglide silver 12 28t 7 speed': [{ from: 1989, to: 1989, id: 7641 }, { from: 1990, to: 1994, id: 1202 }], // CS-M732 Deore XT-II (1989 Bianchi Equinox) / CS-HG90 (Deore XT)
    'shimano hyperglide silver 13 30t 7 speed': [{ from: 1990, to: 1993, id: 7567 }], // CS-HG70 (LX / DX bikes)
    'shimano hyperglide black 14 28t 7 speed': [{ from: 1990, to: 1990, id: 7601 }], // CS-HG20, 200GS
    'shimano hyperglide black 13 23t 7 speed': [{ from: 1990, to: 1993, id: 1195 }], // CS-HG50, Exage
    'shimano hyperglide silver 13 23t 7 speed': [
      { bike: 'Virata', from: 1990, to: 1990, id: 1202 }, // CS-HG90 (Deore XT / 600 Ultegra)
      { from: 1990, to: 1990, id: 7567 }, // Alfana (105): CS-HG70, silver and listed for 105SC (HG50 is brown); judgement call 2026-10-30
    ],
    'shimano xtr 12 28t 8 speed': 7668, // 1993 Bianchi, from the Jul 1992 manual: Shimano CS-M900-8, XTR (Q 12-28T)
    // 1993 Bianchi ("cassette" noun stripped from the CSV).
    'campagnolo 12 23t 8 speed': [{ to: 1992, id: 1186 }, { from: 1993, id: 1185 }], // 1993 Bianchi era fix: CS-8S Record steel; Exa-Drive starts 1994 (was 1186 for every year)
    'campagnolo 12 23 8 speed': [{ to: 1992, id: 1186 }, { from: 1993, id: 1185 }], // 1993 Bianchi era fix: CS-8S Record steel; Exa-Drive starts 1994 (was 1186 for every year)
    'shimano dura ace 12 23t 8 speed': [{ to: 1992, id: 1205 }, { from: 1993, id: 1208 }], // 1993 Bianchi era fix: CS-7401 8-speed HG (was 1205 for every year)
    'suntour powerflo 11 28t 8 speed': 1220, // SunTour CS-AP20-S8, XC Comp
    'suntour powerflo 12 30t 7 speed': 1221, // SunTour CS-AP10-S7 / -K7, PowerFlo 7-speed (1992 catalogue)
    // 1993 Bianchi bare "Hyperglide" 8-speed values: each is on one bike only, and the
    // bike's group plus the catalogued sprocket range pick the cassette. The 6 / 7-speed
    // values are shared across bikes of different groups, so they link per bike by group
    // (the 1990 rule: XT -> HG90, LX / DX / RX100 -> HG70, Exage -> HG50).
    'shimano hyperglide 12 23t 8 speed': 7671, // SBX / Ultegra-STI: Shimano CS-HG90-8, 600 Ultegra (U 12-23T)
    'shimano hyperglide 13 23t 8 speed': 7762, // Virata (105 STI): Shimano CS-HG70-8, 105SC (T 13-23T)
    'shimano hyperglide 12 28t 8 speed': 7668, // Super Grizzly (XTR): Shimano CS-M900-8, XTR (Q 12-28T)
    'shimano hyperglide 12 28t 7 speed': [
      { bike: 'Grizzly', from: 1993, to: 1993, id: 1202 }, // Deore XT: CS-HG90
      { bike: 'Peregrine', from: 1993, to: 1993, id: 7567 }, // Deore LX: CS-HG70
      { bike: 'Denali', from: 1993, to: 1993, id: 7567 }, // Deore DX: CS-HG70
    ],
    'shimano hyperglide 13 28t 7 speed': [{ bike: 'Eros', from: 1993, to: 1993, id: 7567 }, { bike: 'Europa', from: 1993, to: 1993, id: 1195 }], // RX100: CS-HG70; Altus A10: CS-HG50 per Shimano 1993 p.73 (group-based fitment)
    'shimano hyperglide black 13 30t 7 speed': [{ bike: 'Nyala', from: 1993, to: 1993, id: 1195 }], // Altus C10: CS-HG50 per Shimano 1993 p.73; C20 Ocelot remains unresolved (MF-HG20 freewheel)
    'shimano hyperglide 13 30t 7 speed': [{ from: 1993, to: 1993, id: 1195 }], // Ibex / Osprey / Project 5 / Project 3, all Exage LT / ES: CS-HG50
    // 1989 Bianchi US catalogue (gringineer scans).
    'shimano hyperglide silver 13 28t 7 speed': [{ bike: 'Super Grizzly', from: 1989, to: 1989, id: 7641 }, { bike: 'Grizzly', from: 1989, to: 1989, id: 7630 }, { bike: 'Incline', from: 1989, to: 1989, id: 7630 }], // CS-M732 on the XT-II bike, CS-MT62 on Deore II / Mountain LX
    'shimano silver 13 23t 7 speed': [{ bike: 'Limited', from: 1989, to: 1989, id: 1199 }], // CS-6400-7, Ultegra bike
  },
  Freewheels: {
    '6 speed 14 24t': [...mbk1991Links(['C117 Sprint'], 7209), { id: undefined }], // Tourney chart lists MF-Z012 at these endpoints
    'atom 13 21 six speed silver': [
      { bike: 'Strada 12', from: 1986, to: 1986, id: 2051 },
      { bike: 'Triathlon Competitor 12', from: 1986, to: 1986, id: 2051 },
      { bike: 'Triomphe 12', from: 1986, to: 1986, id: 2051 },
      { id: undefined },
    ], // Provisional Atom 77 silver. The catalogue does not establish spacing.
    'everest special cromo': [
      { bike: 'International', from: 1986, to: 1986, id: null },
      { bike: 'Victory', from: 1986, to: 1986, id: null },
      { bike: 'Gentleman Sport', from: 1986, to: 1986, id: null },
      { bike: 'Lady Sport', from: 1986, to: 1986, id: null },
      { bike: 'Classic International', from: 1987, to: 1987, id: null },
    ], // Colnago names this freewheel separately from Nova Cromo.
    'everest nova cromo': [{ from: 1985, to: 1988, id: 9145 }], // Everest Cromo Nova, chromed steel (Guida '85/86); 2060 is the undated Nova family row
    'regina extra tital 7 rap': [{ bike: 'Prestige', from: 1979, to: 1979, id: 2201 }], // Pinarello Prestige panel: seven-speed Titall.
    'regina cx 13 21t 7 speed': [{ bike: 'Proto', from: 1991, to: 1991, id: 12881 }], // 1991 Bianchi Japan p.9: seven-speed CX-S family.
    'regina cx 13 23t 7 speed': [{ bike: 'X-4', from: 1991, to: 1991, id: 12881 }], // 1991 Bianchi Japan p.9: same seven-speed family as Proto.
    'suntour 13 28t 7 speed': [{ bike: 'Sika', from: 1991, to: 1991, id: 7994 }], // Japanese Sika: SunTour 1991 XC-LTD chart lists FW-AL10-K7 in this ratio.
    'regina cxs 7 speed': [
      { bike: 'Montello 85 SLX', from: 1985, to: 1985, id: 12881 },
      { bike: '860 Record Corsa', from: 1986, to: 1986, id: 12881 },
    ],
    'suntour accushift plus 13 30t 7 speed': [
      { bike: 'Ocelot', from: 1991, to: 1991, id: 7994 },
      { bike: 'Nyala', from: 1991, to: 1991, id: 7994 },
      { bike: 'Ibex', from: 1991, to: 1991, id: 7994 },
      { bike: 'Volpe', from: 1991, to: 1991, id: 7994 }, // X-1 and a threaded Sansin AE-60 rear hub.
    ],
    'maillard 700': [{ bike: 'C662CA Super Record', from: 1986, to: 1987, id: 2114 }, { id: undefined }], // Provisional 6-speed Course, German C662E and earlier French catalogue.
    'maillard 700 sh 7 speeds 13 23': [{ from: 1988, to: 1988, id: 8133 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Pro Racer: 700 SH 7-speed compact (Helicomatic).
    "maillard helicomatic 700sh 6 cogs 13 14 16 18 20 22": [{"bike":"Jubilee Sport","from":1983,"to":1983,"id":8132}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "suntour perfect 5 cogs 14 17 22 27 32": [{"bike":"Interclub","from":1983,"to":1983,"id":2245},{"bike":"Interclub","from":1982,"to":1982,"id":2245}], // 1982 Motobecane US, pp.14-15; brand notes.
    "suntour perfect 6 cogs 14 17 20 23 28 32": [{"bike":"Super Mirage","from":1982,"to":1982,"id":7813}], // 1982 Motobecane US, pp.14-15; fifth sprocket re-read as 28 on the 1982 table, brand notes.
    "suntour perfect 6 cogs 14 17 20 23 26 32": [{"bike":"Super Mirage","from":1983,"to":1983,"id":7813}], // 1983 Motobecane US, pp.14-15; the 1983 table reads 26, brand notes.
    "maillard 700 course racing 6 cogs 13 14 15 16 17 18": [{"bike":"Team Champion","from":1983,"to":1983,"id":2114},{"bike":"Team Champion","from":1982,"to":1982,"id":2114}], // 1982 Motobecane US, pp.14-15; brand notes.
    "suntour perfect": [{"bike":"Interclub","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    "atom 14x26": [{"bike":"Le Champion","from":1977,"to":1977,"id":2044}], // c.1977 Motobecane US, specifications pp.10-11.
    'quintuple regina oro': [{ bike: 'Professionale', from: 1972, to: 1972, id: 2182 }], // Bottecchia US III: five-speed Extra Oro, not six-speed 2194.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'maillard atom 700 14 x 24 black': [{ from: 1978, to: 1978, id: null }],
    'maillard atom racing alloy 14 x 21': [{ from: 1978, to: 1978, id: null }],
    'uniglide 14 x 28 black': [{ from: 1978, to: 1978, id: 7475 }],
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "maillard atom 77 (6) 13x22": [{ bike: "Le Champion", from: 1984, to: 1984, id: null }],
    "helicomatic (6) 13x22": [{ bike: "Prolight", from: 1984, to: 1984, id: 8131 }],
    "helicomatic (6) 13x26": [{ bike: "Grand Jubilee", from: 1984, to: 1984, id: 8131 }],
    "maillard helicomatic (6) 13x28": [{ bike: "Jubilee Sport", from: 1984, to: 1984, id: 8131 }],
    "maillard helicomatic (6) 13x32": [{ bike: "Mt. Becane", from: 1984, to: 1984, id: 8131 }, { bike: "City-Becane", from: 1984, to: 1984, id: 8131 }],
    'suntour pn 6000 brown 6 speed 14 28t': [{ bike: 'Street Winder', from: 1987, to: 1987, id: 7813 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour pn 6000 brown 6 speed 14 30t': [{ bike: 'Triton', from: 1987, to: 1987, id: 7813 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour pt 6000 brown 6 speed 14 30t': null, // 1987 Miyata Terra Runner: PT-series code, not PN-6000 / PS-6000 7813 (SunTour No. 61 lists PT-5000 Perfect 5-speed and PT-6100/6200/6300 as separate models; no PT-6000). Unlinked 2026-12-04; see known-catalogs/miyata.md.
    'shimano new deore xt 6 speed 13 30t': [{ bike: 'Ridge Runner', from: 1987, to: 1987, id: 1201 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 012 brown 5 speed 14 28t': [{ bike: 'Victor', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 012 black 6 speed 14 28t': [{ bike: 'Path Winder', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 012 silver 6 speed 13 28t': [{ bike: '615 GT', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z012 silver 6 speed 14 30t': [{ bike: 'Sky Runner', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 012 brown 6 speed 14 30t': [{ bike: 'Trail Runner', from: 1987, to: 1987, id: 7209 }, { bike: 'Valley Runner', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 012 brown 6 speed 14 28t': [{ bike: '512', from: 1987, to: 1987, id: 7209 }, { bike: '312', from: 1987, to: 1987, id: 7209 }, { bike: '215 ST', from: 1987, to: 1987, id: 7209 }, { bike: '112', from: 1987, to: 1987, id: 7209 }, { bike: '100', from: 1987, to: 1987, id: 7209 }, { bike: 'Nimbus', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano z 012 silver 6 speed 13 24t': [{ bike: '712', from: 1987, to: 1987, id: 7209 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex 6 speed 13 24t': [{ bike: 'Carbon Tech 1000', from: 1987, to: 1987, id: null }, { bike: 'Omnium', from: 1987, to: 1987, id: null }, { bike: '912', from: 1987, to: 1987, id: null }], // The 600EX cluster and hub entries do not identify the rear mount.
    'shimano new dura ace 6 speed 13 21t': [{ bike: 'Aero Miyata', from: 1987, to: 1987, id: 2221 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new dura ace 7 speed 13 21t': [{ bike: 'Carbon Tech 5000', from: 1987, to: 1987, id: null }, { bike: 'Carbon Tech 3000', from: 1987, to: 1987, id: null }, { bike: 'Team Miyata', from: 1987, to: 1987, id: null }], // Miyata specifies the gearing only. Both mounting systems fit.
    'suntour pt6s 14 32 teeth': null, // 1983 Miyata 100: PT-series code, not PN-6000 / PS-6000 7813 (SunTour No. 61 lists PT-5000 Perfect 5-speed and PT-6100/6200/6300 as separate models; no PT-6000). Unlinked 2026-12-04; see known-catalogs/miyata.md.
    'suntour pt6s 14 28 teeth': null, // 1983 Miyata 110 and 90: PT-series code, not PN-6000 / PS-6000 7813 (SunTour No. 61 lists PT-5000 Perfect 5-speed and PT-6100/6200/6300 as separate models; no PT-6000). Unlinked 2026-12-04; see known-catalogs/miyata.md.
    'suntour pt5s 14 32 teeth': [{ bike: '210', from: 1983, to: 1983, id: 2245 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'dura ace ex ug gold 13 20 teeth': [{ bike: 'Aero Miyata', from: 1983, to: 1983, id: 1210 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600 ex 6 speed 14 32 teeth': [{ bike: 'Terra Runner OR', from: 1985, to: 1985, id: 2217 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano new 600ex 5 speed 14 28 teeth sealed': [{ bike: '1000', from: 1985, to: 1985, id: 2217 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'new winner 6 speed': [{ bike: 'Professional', from: 1983, to: 1983, id: null }], // Standard or Ultra spacing.
    'suntour new winner 6 speed 13 21 teeth': [{ bike: 'Pro Miyata', from: 1985, to: 1985, id: 2238 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour perfect 5 speed 14 28 teeth': [{ bike: 'Sport-10', from: 1984, to: 1984, id: 2245 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour new winner 6 speed 14 32 teeth': [{ bike: 'Ridge Runner', from: 1984, to: 1984, id: 2238 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour perfect 5 speed 14 32 teeth': [{ bike: '210', from: 1984, to: 1984, id: 2245 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour new winner gold 6 speed 13 28 teeth': [{ bike: '710', from: 1984, to: 1984, id: 2238 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ug 6 speed 13 24 teeth': [{ bike: '912', from: 1984, to: 1984, id: 2217 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'suntour new winner 6 speed 13 22 teeth': [{ bike: 'Team Miyata-SL', from: 1984, to: 1984, id: 2238 }, { bike: 'Pro Miyata', from: 1984, to: 1984, id: 2238 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour new winner gold 13 15 18 21 24 28 teeth': [{ bike: '710', from: 1982, to: 1982, id: 2238 }], // 1982 Miyata: printed component; see known-catalogs/miyata.md.
    'shimano 600 ug silver 13 15 17 19 21 24 teeth': [{ bike: '912', from: 1982, to: 1982, id: null }], // Tooth counts alone do not identify the mounting.
    'shimano dura ace ex ug gold 13 14 15 16 17 18 20 teeth': [{ bike: 'Aero Miyata', from: 1982, to: 1982, id: null }], // The 1982 Miyata catalogue lists all seven sprockets and the AX Freehub pairing.
    'shimano 600 ex freehub silver 13 14 16 18 20 22 teeth': [{ bike: 'Pro Miyata', from: 1981, to: 1981, id: 1200 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    'sun tour pro compe 14 28 teeth gold': [{ bike: '1000', from: 1979, to: 1980, id: 2242 }], // Miyata 1000: five-speed rear cluster in both model pages.
    'shimano dura ace 14 18 teeth gold': [{ bike: '1200', from: 1979, to: 1979, id: 2219 }, { id: undefined }], // 1979 Miyata: provisional FA-100 gold family.
    // Six-speed Ultegra cassette, attested in Shimano R-3 (Nov 1987) and S-1 (Sep 1988); Peugeot retains its Freewheel spec label.
    '6 speed shimano 6400 cassette 13x24': [{ bike: "PX SIS W 'Puymorens'", from: 1988, to: 1988, id: 10971 }],
    '6 speed shimano new 600 sis': [{ bike: "PX SIS 'Puymorens'", from: 1987, to: 1987, id: null }], // 1987 New 600EX SIS: CS-6208-6 cassette versus MF-6208-6 freewheel not stated (unlinked 2026-12-07)
    // 2026-11-06 group-matched cassettes (Freewheel label): bike-keyed, the cassette follows the bike's rear-derailleur group, as the 1989-93 Bianchi overrides in Cassettes.
    'cassette 7 speed hyperglide 13 30t': [
      { bike: 'Avanti', from: 1989, to: 1989, id: 7641 }, // 1989 Raleigh, Deore XT-II M732: CS-M732
      { bike: 'Appalachian', from: 1989, to: 1989, id: 7630 }, // Deore II MT62: CS-MT62, as the 1989 Bianchi Grizzly
      { bike: 'Ozark', from: 1989, to: 1989, id: 7630 }, // Mountain LX M452: CS-MT62, as the 1989 Bianchi Incline
    ],
    'cassette 7 speed 12 21t': [{ bike: 'Road Ace Select', from: 1989, to: 1989, id: 1199 }], // 1989 Raleigh, 600 Ultegra RD-6400: CS-6400-7
    '7 speed 12 21 cassette': [{ bike: 'Road Ace Select', from: 1988, to: 1988, id: 1199 }], // 1988 Raleigh, 600 Ultegra RD-6400: CS-6400-7
    'cassette 7 speed 13 24t': [{ bike: 'Record Ace Moderne', from: 1989, to: 1989, id: 7562 }], // 1989 Raleigh, Santé RD-5001: CS-5000; the 105 (Quadra II, Delta) and Sport LX (Elix) bikes have no cassette row
    'regina 13 23t 7 speed': [{ from: 1991, to: 1991, id: 2205 }], // 1991 Bianchi Giro / Super Leggera / Mondiale: Regina Synchro 90-S, as the same models' "RL.SY90" in 1989-90
    'suntour 12 28t 7 speed': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 1222 }], // 1991 Bianchi Grizzly, XC-Pro: CS-AP00-S7U, as the 1990 Grizzly (1222 year_to 1990 -> 1991; judgement call)
    'suntour accushift plus 12 28t 7 speed': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 1222 }], // US Grizzly: XC-Pro 12–28T CS-AP00-S7, SunTour 1991 p. 6.
    // 2026-11-02 freewheel pass.
    'shimano new 600 ex 6 speed 13 24 teeth': [{ from: 1986, to: 1986, id: 2217 }], // 1986 Miyata: MF-6207-6, 600EX (New 600 EX = 6207, as below)
    'shimano new 600 ex 6 speed 13 24 teeth sealed': [{ bike: '912', from: 1985, to: 1985, id: 2217 }, { bike: '912', from: 1986, to: 1986, id: null }, { from: 1986, to: 1986, id: 2217 }],
    'shimano new 600 ex 6 speed 14 28 teeth sealed': [{ from: 1986, to: 1986, id: 2217 }],
    'shimano new 600 ex 6 speed 14 32 teeth sealed': [{ from: 1986, to: 1986, id: 2217 }],
    '7 speed 13x24 shimano 5000': [{ from: 1988, to: 1988, id: 7562 }], // 1988 Peugeot (FR, W edition) Santé: CS-5000 cassette (hub is the FH-5000 freehub; 7562 starts 1988)
    'suntour winner pro 7 speed 13 21 teeth': [{ from: 1986, to: 1986, id: 7867 }], // 1986 Pro Miyata: WP-7000, Winner Pro Ultra 7 (year_from 1987 -> 1986; judgement call)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'shimano new dura ace 6 speed 13 18 teeth': [{ bike: 'Team Miyata', from: 1985, to: 1985, id: 2221 }, { from: 1986, to: 1986, id: 2221 }], // MF-7400-6
    'suntour perfect 6 speed 14 28 teeth': [{ bike: '90', from: 1984, to: 1984, id: 7813 }, { from: 1986, to: 1986, id: 7813 }], // PN-6000 / PS-6000, Perfect 6-speed
    'suntour perfect 6 speed 14 32 teeth': [{ bike: '100', from: 1985, to: 1985, id: 7813 }, { bike: 'Terra Runner', from: 1984, to: 1984, id: 7813 }, { bike: 'Street Runner', from: 1984, to: 1984, id: 7813 }, { bike: '100', from: 1984, to: 1984, id: 7813 }, { from: 1986, to: 1986, id: 7813 }], // PN-6000 / PS-6000, Perfect 6-speed
    // 1986 Bianchi (DE catalogue pages): Specialissima X4 (C Record) and Rekord 920 (Victory).
    'regina cx 6 speed 13 23t': 2168, // Specialissima X4: Regina CX (6 speed); the CX/CX-S row ends 1985
    'shimano 7 speed cassette 13x24': [{ bike: "C 531 SB Z 'Galibier'", from: 1989, to: 1989, id: 1199 }], // 1989 Peugeot (FR) Galibier: CS-6400-7 (Cassettes row; the Freewheel label resolves in Freewheels); the Aspin (Sport LX) cassette has no row
    'sachs huret aris rival 6 speed 13x24': [{ from: 1989, to: 1989, id: null }], // 1989 Peugeot (FR) Mont-Blanc: exact six-speed variant unverified.
    'campagnolo 13 14 15 17 19 21 24': [{ from: 1988, to: 1991, id: 2075 }], // 1989 Peugeot (NL) Galibier (14-speed): Campagnolo 7 speed narrow
    'sachs aris 14 15 17 19 21 24': [{ from: 1989, to: 1989, id: null }], // 1989 Peugeot (NL) Mont Blanc / Champagne: exact six-speed variant unverified.
    'helicomatic 13 14 15 17 19 21 24': [{ bike: 'Cosmic', from: 1989, to: 1989, id: null }], // 1989 Peugeot (NL): seven listed sprockets conflict with the stated 12 speeds and double crank
    'helicomatic 14 15 17 19 21 24': [{ from: 1989, to: 1989, id: 8131 }], // 1989 Peugeot (NL) Aubisque
    'helicomatic 13 15 17 21 24 28': [
      { bike: 'Anjou', from: 1989, to: 1989, id: null }, // Six-speed Helicomatic; 600 SH and 700 SH are not distinguished.
      { from: 1989, to: 1989, id: 8131 },
    ],
    // 1987 Peugeot (FR): "RL Hélicomatic" with the speed count taken from the printed 12 / 15 V. = 600 SH, as 1986-87.
    '6 speed helicomatic 13x21': [{ from: 1987, to: 1987, id: 8131 }],
    '6 speed helicomatic 13x24': [{ from: 1987, to: 1987, id: 8131 }],
    '6 speed helicomatic 13x28': [{ from: 1987, to: 1987, id: 8131 }],
    '6 speed helicomatic 14x24': [{ from: 1987, to: 1987, id: 8131 }],
    '6 speed helicomatic 14x28': [{ from: 1987, to: 1987, id: 8131 }],
    '6 speed helicomatic zinc plated': [{ from: 1987, to: 1987, id: 8131 }],
    '5 speed helicomatic 14x21': [{ from: 1987, to: 1987, id: 8130 }],
    '5 speed helicomatic 14x24': [{ from: 1987, to: 1987, id: 8130 }],
    '5 speed helicomatic 14x28': [{ from: 1987, to: 1987, id: 8130 }],
    'suntour pn 6s 6 speed 14 x 17 x 21 x 24 x 28 x 32t silver': 7813, // 1986 Peugeot (US) Canyon Express: SunTour PN-6000 / PS-6000, Perfect (6-speed) (// linkCoverage pass 2026-10-30)
    '6 speed 13x21 helicomatic': [{ from: 1980, to: 1988, id: 8131 }], // 1988 Peugeot (FR) table: bare Helicomatic = 600 SH, as 1986
    '6 speed 13x24 helicomatic': [{ from: 1980, to: 1988, id: 8131 }], // 1988 Peugeot (FR) table
    '6 speed 14x24 helicomatic': [{ from: 1980, to: 1988, id: 8131 }], // 1988 Peugeot (FR) table
    '6 speed 14x28 helicomatic': [{ from: 1980, to: 1988, id: 8131 }], // 1988 Peugeot (FR) table
    '5 speed 14x24 helicomatic': [{ from: 1980, to: 1988, id: 8130 }], // 1988 Peugeot (FR) table: 600 SH 5-speed
    '5 speed 14x28 helicomatic': [{ from: 1980, to: 1988, id: 8130 }], // 1988 Peugeot (FR) table
    '6 speed maillard 700 13x21': [{ from: 1987, to: 1988, id: 2114 }], // 1988 Peugeot (FR) Chorus: straight 6-speed 700 Course, as the 1984 GB pick
    '6 speed maillard 700 13x18': [{ from: 1987, to: 1988, id: 2114 }], // 1988 Peugeot (FR) Perthus: as above
    '6 speed helicomatic 13 x 15 x 17 x 19 x 21 x 24t': [{ from: 1980, to: 1987, id: 8131 }], // 1987 Peugeot (US): bare Helicomatic = 600 SH, as 1986
    '6 speed helico maillard': [
      { bike: 'Comete', from: 1987, to: 1987, id: null }, // US p. 9 specifies six speeds without a 600 SH or 700 SH identifier.
      { from: 1980, to: 1987, id: 8131 },
    ],
    'helicomatic 5 speed 13 x 14 x 15 x 17 x 19 x 21t silver': [{ from: 1980, to: 1987, id: 8130 }], // 1987 Peugeot (US) Mont Cenis: 600 SH 5-speed
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'regina extra oro 5 speed': [{ from: 1970, to: 1978, id: 2182 }], // Rekord/748
    'regina extra 5 speed': [{ from: 1970, to: 1978, id: 8171 }], // Rekord/746: Regina Extra (5 speed)
    // 1980 Peugeot (NL): Normandy 5-speed (1979-82 row); the 6-speed 14-24 Normandy has no row before 1982
    'maillard normandy 14 17 19 21 24': [{ from: 1979, to: 1982, id: 8125 }],
    'maillard normandy 14 16 18 20 23': [{ from: 1979, to: 1982, id: 8125 }],
    'maillard 700 13 14 15 17 19 21': 2123, // PY 10 LC: Maillard 700 (6 speed)
    '5 speed': null, // 1982 Peugeot: bare speed count; matched a Shimano F200-F512 row
    '600 sh 13 21': 8131, // 1982 Peugeot: Maillard 600 SH 6-speed compact (1982)
    // Peugeot 1982-84 catalogues print the freewheel as "Maillard Helicomatic". The 1982 Maillard
    // "Freewheels" catalogue (data_source 103) has the 600 SH as the "original equipment model" and
    // the 700 SH as the "racing model", so a plain Helicomatic on a complete bike is the 600 SH. Rows
    // are dated 1982 only; ranged 1980-84 so the 1983 / 1984 bikes link (a year or two off, as before).
    // The 1985 and 1986 Peugeot catalogues print the same wordings, so these run to 1986.
    'maillard helicomatic 6 speed 13 21': [{ from: 1980, to: 1986, id: 8131 }],
    'maillard helicomatic 6 speed 13 24': [{ from: 1980, to: 1984, id: 8131 }],
    'maillard helicomatic 6 speed 14 24': [{ from: 1980, to: 1986, id: 8131 }],
    'maillard helicomatic 6 speed 13 21 zinc plated': [{ from: 1980, to: 1986, id: 8131 }], // 1986 Peugeot (FR) table
    'maillard helicomatic 5 speed 14 21 zinc plated': [{ from: 1980, to: 1986, id: 8130 }], // 1986 Peugeot (FR) table PH 513
    'maillard 700 super plus 13 x 14 x 15 x 17 x 19 x 21t': 2127, // 1986 Peugeot (US) PX: Maillard 700 Course Super Plus
    'maillard 700 13 x 14 x 17 x 19 x 21t silver': 2113, // 1986 Peugeot (US) PZ 10: 700 Course, 5 speed
    // 1986 Peugeot (US) table: bare "Helicomatic" with its sprockets, the same 600 SH
    'helicomatic 6 speed 13 x 14 x 15 x 17 x 19 x 21t silver': [{ from: 1980, to: 1986, id: 8131 }],
    'helicomatic 6 speed 13 x 15 x 17 x 19 x 21 x 24t silver': [{ from: 1980, to: 1986, id: 8131 }],
    'helicomatic 6 speed 13 x 15 x 17 x 19 x 22 x 26t silver': [{ from: 1980, to: 1986, id: 8131 }],
    'helicomatic 6 speed 13 x 15 x 17 x 20 x 24 x 28t': [{ from: 1980, to: 1986, id: 8131 }],
    'helicomatic 6 speed 14 x 15 x 17 x 19 x 21 x 24t': [{ from: 1980, to: 1986, id: 8131 }],
    'atom 6 speed helicomatic 13 x 15 x 17 x 20 x 24 x 28t': [{ from: 1980, to: 1986, id: 8131 }],
    'maillard helicomatic 13 14 15 17 19 21': [{ from: 1980, to: 1984, id: 8131 }],
    'maillard helicomatic 13 15 17 20 24 28': [{ from: 1980, to: 1984, id: 8131 }],
    'maillard helicomatic 14 16 18 20 23 26': [{ from: 1980, to: 1984, id: 8131 }],
    'maillard helicomatic cassette 14 15 17 19 21 24': [{ from: 1980, to: 1984, id: 8131 }],
    'maillard helicomatic gold 14 15 17 19 21 24t': [{ from: 1980, to: 1984, id: 8131 }], // 1984 Raleigh Record Sprint 12
    'maillard helicomatic silver 14 15 17 19 21 24t': [{ from: 1980, to: 1984, id: 8131 }], // 1984 Raleigh Quasar 12
    '6 speed sh 13 21': [{ from: 1980, to: 1984, id: 8131 }], // 1984 Peugeot (GB) PX 10 DU
    'maillard helicomatic 5 speed 14 24': [{ from: 1980, to: 1986, id: 8130 }], // 600 SH 5-speed
    'maillard helicomatic 5 speed 14 28': [{ from: 1980, to: 1984, id: 8130 }],
    'maillard 700 sh 13 14 15 17 19 21': [{ from: 1980, to: 1984, id: 8132 }], // 1983 Peugeot (NL) PX 10 Du: 700 SH 6-speed compact
    '600 sh 14 24': 8131,
    'maillard normandy 5 speed 14 17 19 21 24t': [{ from: 1977, to: 1978, id: 7240 }], // 1977/78 Peugeot: Normandy 5-speed (row dated 1978, sealed bearings); 1979-82 row is 8125
    'maillard normandy 14 17 19 21 24t': [{ from: 1977, to: 1978, id: 7240 }],
    'maillard normandy 14 16 19 22 26t': [{ from: 1977, to: 1978, id: 7240 }],
    'maillard normandy 14 16 18 19 21t': [{ from: 1977, to: 1978, id: 7240 }],
    'maillard normandy 14 16 18 20 23t': [{ from: 1977, to: 1978, id: 7240 }],
    'maillard normandy 14 17 20 24 28t': [{ from: 1977, to: 1978, id: 7240 }],
    // 1987 Raleigh (UK Lightweights catalogue): period rows for the 1987 range (105 = the 1987 "105" 1050 series, 600EX = the 1986-87 6208 SIS series).
    'shimano 600ex cassette 13 14 15 17 19 21t silver': [{ from: 1987, to: 1987, id: 7563 }], // Road Ace: CS-6208-6 600EX cassette for FH-6208 (the Aug 1986 FH-6208-R entry lists this set); printed as a cassette, so not the threaded MF-6208-6 2218
    'sun tour ultra 6 13 24t': [
      { bike: 'Superbe', from: 1980, to: 1980, id: null }, // The US table does not distinguish NW-6500 from US-6000.
      { from: 1979, to: 1985, id: 2240 },
    ],
    'sun tour ultra 6 14 28t': [{ bike: 'Super Course', from: 1980, to: 1980, id: null }], // Both US-6500 and NW-6500 allow these endpoints.
    'sun tour ultra 6': [{ from: 1979, to: 1985, id: 2240 }], // 1982 Raleigh's prose is resolved by the technical table in RALEIGH_NAMED_FITMENTS.
    // 1970 Peugeot (Dutch-market catalogue).
    'cyclo competition 5 speed 14 21t': 2088, // Cyclo Competition 64 (5 speed)
    // 1990 Bianchi US catalogue (retrobike archive 1676).
    'shimano hyperglide black 14 28t 6 speed': [{ from: 1990, to: 1993, id: 7603 }], // MF-HG20, 200GS (6sp HG)
    'shimano hyperglide 14 28t 6 speed': [{ bike: 'Ocelot', from: 1993, to: 1993, id: 7603 }], // Original Bianchi PDF p.26 explicitly says freewheel; Shimano 1993 p.73 maps C20 to MF-HG20.
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'regina extra oro 14 22 5 speed': 2182, // Regina Extra Oro (5 speed)
    'regina extra oro 14 28 5 speed': 2182,
    'regina extra 14 28 5 speed': null, // 1981 Bianchi US p. 4: wide ratio rules out Scalare. Standard Extra/Corsa versus BX remains open.
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'suntour nw6000 silver 13 14 15 16 17 19 21t': 2238, // Competition: SunTour NW-6000, New Winner (6-speed)
    'suntour pn6000 14 15 17 19 21 24t': 7813, // Sirocco: SunTour PN-6000 / PS-6000, Perfect (6-speed); ebykr's transcription reads "Pro6000", the scan "PN6000"
    'suntour pn5000 14 17 20 24 28t': 2245, // Classic: SunTour 1100-1106 / PT-5000, Perfect (5-speed)
    'sun tour ultra 6 13 14 15 18 21 24t': 2240, // Clubman: SunTour NW-6500, New Winner Ultra 6 (same block as 1983)
    'suntour ultra 6 silver 14 16 18 21 24 28t': 7812, // Record Ace: SunTour US-6500, Perfect Ultra-6 (matches SunTour's April 1979 standard six-sprocket set)
    'regina oro 13 14 15 16 17 18t': 2194, // Team Replica: Regina Oro (6 speed)
    'shimano 600 ax cassette 13 14 15 16 17 19 21t': 1197, // 1984 Road Ace: preserve printed text; p.5 gives six ratios matching 13-14-15-17-19-21T (extra 16T likely print error). Retain AX family link; reviewed 2026-11-15, raleigh.md.
    // 1978 Raleigh (US, ebykr scan).
    'raleigh sun tour perfect 14 28t': 2245, // Super Course: SunTour 1100-1106 / PT-5000, Perfect (5-speed)
    'raleigh sun tour perfect 14 34t': 2245, // Super Grand Prix / Grand Prix / Record Ace, as the 1983 Royal
    'raleigh sun tour perfect 5 speed 14 28t': 2245, // 1980 Super Grand Prix: Perfect (5-speed), as 1979
    'raleigh sun tour perfect 5 speed 14 34t': 2245, // 1980 Gran Sport / Grand Prix / Super Record, as 1979
    'sun tour perfect 5 speed 14 32t': 2245, // 1980 Reliant
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'regina cx 13 21t 6 speed': 2168, // Centenario explicitly specifies six speeds.
    'regina cx 13 23t 6 speed': 2168, // Super Leggera
    'suntour nw 13 21t 6 speed': 2238, // Campionissimo / Squadra: SunTour NW-6000, New Winner (6-speed)
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    'regina oro 13 14 15 16 17 18 teeth': 2194, // Team Replica: Regina Oro (6 speed)
    'sun tour nw 6000 silver 13 14 15 17 19 21 teeth': 2238, // Gran Sport: SunTour NW-6000, New Winner (6-speed)
    'sun tour nw 6000 13 14 15 17 19 21 teeth': 2238, // Competition
    'sun tour pn 6000 gold 14 15 17 19 21 24t': 7813, // Rapide: SunTour PN-6000 / PS-6000, Perfect (6-speed)
    'sun tour perfect 6 speed gold 14 15 17 19 21 24t': 7813, // Record Sprint
    'sun tour perfect 6 speed 14 15 17 19 21 24t': 7813, // Europa / Supersport
    'uniglide 14 28t 5 speed with spoke protector disc': 7475, // Silhouette: Shimano MF-1500, Uniglide freewheel
    'sun tour ultra 6 silver 13 14 15 17 19 21 teeth': [{ from: 1982, to: 1982, id: 2240 }], // Raleigh Gran Sport / Competition: SunTour's standard NW-6500 set.
    'sun tour ultra 6 silver 13 14 15 18 21 24 teeth': [{ from: 1982, to: 1982, id: 2240 }], // Raleigh Clubman / Rapide: same set as the 1983 Clubman.
    'sun tour ultra 6 silver 13 14 15 18 21 24t': 2240, // Clubman: SunTour NW-6500, New Winner Ultra 6 (13T top rules out Perfect US-6500; US-6000 row is 1978 only)
    'sun tour ultra 6 silver 14 16 18 21 24 28 teeth': 7812, // Record Ace: SunTour US-6500, Perfect Ultra-6 (same block as 1984)
    'shimano 600 ax cassette 13 14 15 17 19 21 teeth': 1197, // Road Ace: Shimano AX, 600 AX (row is under Cassettes; the CSV label is Freewheel)
    '13 24t regina oro 6 speed': 2194, // 1973 Raleigh: Regina Oro (6 speed)
    "13 24t regina d'oro 6 speed": 2194, // 1974 Raleigh Team Professional: Regina Oro (6 speed)
    'suntour alpha 5000 14 28t': 7866, // SunTour FW-AL00-R6, Alpha freewheel (AccuShift leaflet c. 1987)
    'shimano 600 14 24t': [{ bike: 'Limited', from: 1987, to: 1987, id: null }, { from: 1986, to: 1989, id: 2218 }], // Bianchi Limited 1987: N600 does not specify the model or sprocket count.
    'shimano n600 silver 24 24t (as printed)': [{ bike: 'Squadra', from: 1987, to: 1987, id: null }], // 1987 Bianchi Squadra: printed range is likely a typo; component model is unknown.
    'simplex 14 24t': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    // c.1976 Motobecane does not state six speeds: do not inherit the older catalogue's pick.
    'regina oro 13 21': [{ bike: 'Team Champion', from: 1976, to: 1976, id: null }, { id: 2194 }], // Regina Oro (6 speed) — 1975 Motobecane
    // 1987 Bianchi.
    // US table pp. 14-15 specifies finish and range but omits sprocket count.
    'regina cx silver 13 23t': [{ bike: 'X4', from: 1987, to: 1987, id: null }],
    'regina bx silver 13 23t synchro': ['Mondiale', 'Super Leggera', 'Trofeo', 'Nuovo Alloro']
      .map(bike => ({ bike, from: 1987, to: 1987, id: null })),
    'shimano dura ace 13 23t': 2222, // Shimano MF-7400, Dura-Ace (7sp) — paired with SIS-7
    // 1985 Raleigh (Sheldon Brown scan).
    'suntour 13 24 7 speed new winner': 2239, // SunTour New Winner 7 speed (DB row dated 1990; only 7-sp New Winner row)
    // 1986 Cinelli (Ten Speed Drive Imports).
    'regina bx oro': 2195, // Regina Oro BX (6 speed)
    'regina cx 6 speed': 2169, // Regina CX/CX-S (6 speed)
    'regina oro 6 speed': 2194, // Regina Oro (6 speed)
    // 1979 Peugeot (French catalogue).
    'spidel 700 6 speed 13 14 15 17 19 21': 2123, // Maillard 700 (6 speed); Spidel-badged
    'maillard 6 speed 13 14 15 17 19 21': 2123, // Maillard 700 (6 speed), the 13-21 racing block
    'maillard 14 15 17 19 21 24': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    'maillard 14 17 19 21 24': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    'maillard 14 16 18 21 24': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    'maillard 14 17 20 24 28': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    'maillard 14 16 20 24 28': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    'maillard 14 16 18 20 23': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    // Fixed track cogs sit under Single Sprockets, not Freewheels; the CSV
    // label is Freewheel. 1/8" chain and no "alloy" means the steel 763
    // rather than 763/a Superleggero or the 3/16" 764 Record Pista.
    'campagnolo 15t': 6380, // 1973 Raleigh Professional Track: Campagnolo 763 Sprocket (steel)
    'campagnolo 15t x 1 8" fixed': 6380, // 1974 Raleigh Professional Track
    'campagnolo 15 tooth fixed': 6380, // 1975 Raleigh Professional Track
    'campagnolo 16t fixed cog': [{ to: 1985, id: 6380 }, { from: 1986, id: null }], // 1987 Bianchi PISTA: 763 row ends 1985, no later row
    // 1983 Raleigh Royal / Royale 10: a 5-speed 14-34 wide-ratio block;
    // Perfect was SunTour's touring line (New Winner was the racing block).
    'sun tour wide ratio 14 18 23 30 34t': 2245, // SunTour 1100-1106 / PT-5000, Perfect (5-speed)
    // Freewheel link pass 2026-10-26 (from /linkCoverage).
    'regina oro': null, // 1982 Battaglin (six bikes): no sprocket count on the sheets, portraits or price list; five-speed 2182 and six-speed 2194 both fit.
    // 2194's description is "the Extra 6-speed in Oro quality"; 2182 is the 5-speed Extra Oro.
    'regina extra oro 6 speed': 2194, // 1978 Bianchi Specialissima Super-Leggera / Campione del Mondo CX
    'regina extra oro 6 speed or alloy 6 speed on request': 2194, // 1978 Bianchi Specialissima Barcellona: the standard fit
    'regina extra oro 13 21 6 speed': 2194, // 1981 Bianchi Super Leggera
    'maillard 700 6 speed dural 13 14 15 16 17 18t or 13 14 15 17 19 21t': 2123, // 1977 Peugeot (DE) PY 10/CP: Maillard 700 (6 speed)
    'maillard 700 13 14 15 17 19 21t': 2123, // 1978 Peugeot PY 10 EC
    // Judgement calls 2026-10-30.
    'maillard 700 13 14 15 16 17 18': [{ from: 1984, to: 1984, id: 2114 }], // 1984 Peugeot (GB) PY 10 LS: straight block = 700 Course (row extended 1982 -> 1984)
    'suntour ultra 6 14 16 18 21 24 28t': [{ from: 1987, to: 1987, id: 7870 }], // 1987 Raleigh Maverick 18 Pro: Mountech bike, so the Winner WT-6500 not the Winner Pro
    'maillard 700 6 speed light alloy hard steel core to choice': 2123, // 1978 Peugeot PY 10 CP
    // 1983 Peugeot PX 14 / PY 14: 7-speed 700; hubs are 700 racer, not Helicomatic, so not the 700 SH 8133.
    'maillard 700 13 14 15 16 17 18 19': [{ from: 1980, to: 1984, id: 2124 }], // 1983 Peugeot PY 14 Professionnel and PX 14 Super Competition.
    'normandy 14 17 20 24 28': [{ from: 1979, to: 1983, id: 8125 }], // 1983 Peugeot UO 9: Normandy (5-speed), row 1979-82, a year early
    'atom 14 24': [{ from: 1978, to: 1982, id: 7239 }], // 1982 Peugeot PH 10 S: Maillard Atom (5-speed); the 1982 catalogue lists 13-24T
    // The Maillard-brand 7239 starts in 1978. Preserve the earlier silver-cog mapping outside the reviewed Grand Record.
    'atom 14 26': [
      { bike: 'Grand Record', from: 1975, to: 1975, id: null },
      { from: 1960, to: 1977, id: 2044 },
    ], // 1975 Grand Record: dark cogs in p. 9 portrait, variant unresolved.
    'atom 14 28 with huret spoke protector': [{ from: 1960, to: 1977, id: 2044 }], // Grand Jubile
    'atom 14 32 with huret spoke protector': [{ from: 1960, to: 1977, id: 2044 }], // Tandem
    // 1981-82 Peugeot: Normandy Sport, the only 6-speed Normandy in the 1982 catalogue (row 1982). The 1980
    // PKN / PVN 10 print the same cluster but predate it, so they stay unlinked.
    'maillard normandy 14 15 17 19 21 24': [{ from: 1980, to: 1982, id: 8129 }], // 1980 (NL) PKN / PVN 10 print the same as 1982; 8129 redated 1982 -> 1980 (2026-10-30)
    'maillard normandy 13 14 15 17 19 21': [{ from: 1981, to: 1982, id: 8129 }],
    'everest alloy 13 21 6 speed': [{ from: 1976, to: 1981, id: 9072 }], // 1981 Bianchi Super Corsa: Everest Dural (5 / 6 speed)
    'regina rlsy90 silver 13 23t 7 speed': 2205, // 1990 Bianchi Super Leggera / Giro: Regina Synchro 90-S (7 speed); its 1992 Strada block is 13-23
    'sun tour ultra 7 13 32t': 2237, // 1980 Raleigh Touring 14: SunTour NW-7000, New Winner Ultra 7 (the only Ultra-7 row in range)
    // 1990 Bianchi Grizzly / Project 7 (XC-Pro groups); the row is under Cassettes, the CSV label is Freewheel.
    'suntour accushift plus silver 12 30t 7 speed': [{ from: 1990, to: 1990, id: 1222 }], // SunTour CS-AP00-S7U, XC Pro
    // 1989 Bianchi US catalogue (gringineer scans).
    'regina rlsy90 silver 13 21t 7 speed': [{ from: 1989, to: 1989, id: 2205 }], // Synchro 90-S (as the 13-23T)
  },
  Tyres: {
    '700c x 22 hutchinson white wall': [
      { bike: 'Laser', from: 1986, to: 1986, id: null },
      { bike: 'Team Equipe', from: 1986, to: 1986, id: null },
      { bike: 'Challenger 12', from: 1986, to: 1986, id: null },
      { bike: 'Strada 12', from: 1986, to: 1986, id: null },
      { bike: 'Triathlon Competitor 12', from: 1986, to: 1986, id: null },
      { bike: 'Triomphe 12', from: 1986, to: 1986, id: null },
      { id: undefined },
    ], // Provisional HP22 identification by size and contemporary catalogues.
    // Falcon parts catalogue pp. 2 and 8–9 identify the Model 76 Criterium cotton tubular.
    'clement tubular': [{ bike: 'San Remo Model 76', from: 1970, to: 1970, id: 8972 }, { id: undefined }],
    'vittoria sport': [{ bike: 'Catena Lusso', from: 1985, to: 1985, id: null }, { bike: 'Triathalon Victory', from: 1985, to: 1985, id: null }],
    'clement crit seta': [{ from: 1985, to: 1985, id: 6748 }],
    'hutchinson hp 22 "u"': [{ from: 1988, to: 1988, id: null }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. HP22 profil U, 700C (portraits).
    'hutchinson hp 22 "u" 700c': [{ from: 1988, to: 1988, id: null }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. as above.
    'michelin hi lite competition': [{ from: 1988, to: 1988, id: 6835 }, { bike: 'C662CA Super Record', from: 1986, to: 1987, id: 6835 }, { bike: 'JO392 Triathlon Olympique', from: 1986, to: 1987, id: 6835 }], // MBK 1986/87 spread2 names Competition; suppress the 1996 Hi Lite 10530 substring match.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "michelin hi lite competition slicks 700 x 23 c": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":6835}],
    "michelin hi lite 700 x 20": [{"bike":"C502 Le Champion","from":1986,"to":1986,"id":null}],
    "michelin elan 700 x 23 c": [{"bike":"C352E Super-Mirage","from":1986,"to":1986,"id":6834}],
    "tubular wolber corsa 265gm": [{"bike":"Grand Record","from":1985,"to":1985,"id":6911}], // 1985 Motobecane general catalogue p.6; brand notes.
    "michelin bib sport 27x1 hp gumwall": [{"bike":"Mirage Sport","from":1983,"to":1983,"id":null}], // 1983 Motobecane US Volume2, pp.14-15; brand notes.
    "michelin 27x1 bib sport hp gumwall": [{"bike":"Mirage Sport","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "michelin bib 25 27x1": [{"bike":"Super Mirage","from":1983,"to":1983,"id":null},{"bike":"Super Mirage","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "clement super gentleman": [{"bike":"Prolight","from":1983,"to":1983,"id":null},{"bike":"Prolight","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "michelin bib ts20 700c": [{"bike":"Grand Record","from":1983,"to":1983,"id":6830},{"bike":"Grand Record","from":1982,"to":1982,"id":6830}], // 1982 Motobecane US, pp.14-15; brand notes.
    "michelin bib ts20": [{"bike":"Le Champion","from":1983,"to":1983,"id":6830},{"bike":"Le Champion","from":1982,"to":1982,"id":6830}], // 1982 Motobecane US, pp.14-15; brand notes.
    "puncture free paris roubaix tubulars": [{"bike":"Team Champion","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    "clement super gentlemen": [{"bike":"Le Champion","from":1981,"to":1981,"id":null},{"bike":"Prolight","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    "clement gentlemen": [{"bike":"Grand Record","from":1981,"to":1981,"id":8973}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Team Champion names Paris-Roubaix without the cotton/silk construction.
    'puncture free clement paris roubaix tubulars': [{ bike: 'Team Champion', from: 1980, to: 1980, id: null }],
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "elan 27x7 8 tires": [{"bike":"Grand Jubile","from":1980,"to":1980,"id":6834}],
    "clement gentlemen 700c tires": [{"bike":"Grand Record","from":1980,"to":1980,"id":8973}],
    "700c clement super gentlemen tires": [{"bike":"Le Champion","from":1980,"to":1980,"id":null}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "700c clement super gentleman 90 lbs high pressure presta valve": [{"bike":"Le Champion","from":1979,"to":1979,"id":null}],
    "d'alessandro super cross tubulars": null, // 1973 Zeus Z 66: Super-Cross is not established as plain Super (11138); spec 44 stays unidentified.
    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "lc 40: hutchinson corsa senior tubulars; lc 41: michelin bib ts 20": [{ bike: "Le Champion", from: 1984, to: 1984, id: null }],
    "pl 40: hutchinson corsa senior tubulars; pl 41: michelin bib ts 20": [{ bike: "Prolight", from: 1984, to: 1984, id: null }],
    "clement criterium 12 bis tubulars": [{"bike":"Team Champion","from":1983,"to":1983,"id":8972},{"bike":"Team Champion","from":1982,"to":1982,"id":8972},{ bike: "Team Champion", from: 1984, to: 1984, id: 8972 }],
    "michelin bib ts 23 27x1": [{ bike: "Grand Jubilee", from: 1984, to: 1984, id: null }, { bike: "Jubilee Sport", from: 1984, to: 1984, id: null }],
    // 1982 Battaglin Vuelta: 9255 Trofeo 250 starts 1984; the sheet prints neither model number nor casing.
    // The final entry preserves the existing matcher result for other bikes.
    'vittoria trofeo': [{ bike: 'Vuelta', from: 1982, to: 1982, id: null }, { id: 9255 }],
    // 2026-11-09 tyre pass: original Peugeot 1986/1989, Raleigh 1989 and Bianchi 1992 tables.
    // HP22 also existed in 27-inch: keep these 700C identifications scoped to the reviewed bikes.
    'hutchinson hp 22 700 x 22': [
      { from: 1986, to: 1986, bike: 'P 10 LS', id: null },
      { from: 1986, to: 1986, bike: 'PH 10 LS', id: null },
    ],
    'hutchinson hp 22': [{ from: 1986, to: 1986, bike: 'PH 13', id: null }, { from: 1989, to: 1989, bike: 'EC185 Mirage 8', id: null }],
    'hp 22': [{ from: 1986, to: 1986, bike: "PH 20 M 'Jubilé'", id: null }], // maker omitted, same HP22 code
    'two tone reflective sidewalls hp 22 700 x 22c': [{ from: 1989, to: 1989, bike: 'Mont Blanc', id: null }],
    'panaracer timbuk ii 26 x 2': [
      { from: 1989, to: 1989, bike: 'Avanti', id: null },
      { from: 1989, to: 1989, bike: 'Appalachian', id: null },
      { from: 1989, to: 1989, bike: 'Ozark', id: null },
    ],
    'vittoria formula 1 tubular': [
      { from: 1992, to: 1992, bike: 'Virata', id: 6875 },
      { from: 1992, to: 1992, bike: 'Alfana', id: 6875 },
    ],
    'panaracer record': null, // 1991 Bianchi Virata / Alfana: the only row is the 27" P-27RD (6841, 1980)
    // Panaracer rows from Panasonic catalogues (2026-11-16, sources 417 / 424-426); see known-catalogs/panasonic.md.
    'panaracer 270g tubular': [{ bike: 'Professional', from: 1983, to: 1983, id: 11371 }], // 1983 Bianchi: Record, the only 270 g Panaracer tubular
    // The unsized wording identifies the 26-inch Smoke on the 1994 Cinelli.
    'panaracer smoke': [{ bike: 'Argento Vivo', from: 1994, to: 1994, id: 11368 }],
    'panaracer smoke 700×45c': 13183, // 1993 Bianchi Project 5 / 7: the 700 x 45C Smoke, not the 26-inch 11368
    // Panasonic prints only "Dart/Smoke" for the combined fitment.
    // 1993 Bianchi: no Hardcore suffix or front/rear assignment printed, so not linked to the plain 26 x 2.1 rows.
    'panaracer smoke dart comp 26×21 in kevlar bead': null,
    'panaracer smoke dart comp 26×21 in': null,
    // 1991 Bianchi Grizzly, Japan and US: standard Smoke Compe 26 x 2.1 in the BikePro guide.
    'panaracer smoke comp k 26 x 21': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 11368 }],
    'panaracer smoke comp 26×21 in kevlar bead': [{ bike: 'Grizzly', from: 1991, to: 1991, id: 11368 }],
    // 1989-90 Bianchi Vittoria Zefir: the only Zefir rows are 1996-99 (10242, 10241, 10558, La Bicicletta Guida '96 / '99); nothing shows the 1989 tyre is the same, so no link before 1996 (user's call 2026-11-06).
    'vittoria zefir "22"': [{ to: 1995, id: null }], // 1989 Super Leggera / Giro
    'vittoria zefir 700 x 20c': [{ to: 1995, id: null }], // 1989 Campione D'Italia
    'vittoria zefir 700x20c': [{ to: 1995, id: null }], // 1990 Super Leggera / Giro / Campione d'Italia
    // 1991 / 1992 Bianchi (JP) catalogues
    'vittoria super criterium': 6884, // Criterium Super
    'vittoria criterium': [{ from: 1992, to: 1992, id: 6884 }], // 1992 Bianchi JP: the same Mondiale tyre the 1991 table calls Super Criterium; 9061 Criterium ends 1981
    // 1988 Raleigh (UK Lightweights catalogue, issue Jan 88): 1988 group rows (Santé 5000, 600 Ultegra 6400, Exage Sport A450, 105 = the 1050 SIS series, Deore = MT60).
    'specialized crossroads ii 26 x 15': 11347, // 1988 Raleigh Ozark II: Crossroads II (Nashbar 1988, source 422); not the 1983-84 original 9910
    '700 x 20c': null, // 1989 Peugeot FR and c.1991 MBK give only the size.
    '700 x 25c': null, // bare size (1984 Peugeot FR / GB, 1989 Peugeot FR): the matcher hit the Wolber 700 x 25C Tandem row
    'michelin hi lite competition 700 x 20c': 6835, // 1989 Peugeot (NL) Galibier: Hi-Lite Comp
    'michelin hilite road': 9498, // 1987 Peugeot (FR): Michelin Hi-Lite Road
    'michelin hilite road 700x20': 9498, // 1987 Peugeot (FR) PH 513 / PH 501
    'michelin hilite pro': 6836, // 1987 Peugeot (FR) PG SIS: Michelin Hi-Lite Pro
    'michelin "hi lite pro" 700x20c': [{ bike: 'PSN 10 Mont Cenis', from: 1987, to: 1987, id: 6836 }], // Original US p.5 confirms 700x20C; replaces the 700x70C [?] transcription (2026-11-14).
    'michelin hi lite comp 700 x 20c': 6835, // 1986 Peugeot (US) table Galibier
    'michelin hi lite pro 700 x 20c': 6836, // 1986 Peugeot (US) table Mont Cenis; earlier fitment confirmed 2026-11-14.
    // Preserve reviewed 1987 Peugeot matches when the broader Michelin Hi Lite (10530) also substring-matches.
    'michelin hi lite road 700 x 20 c': [{ from: 1988, to: 1988, id: 9498 }],
    '700x19 michelin hi lite pro': [{ bike: 'Triathlon', from: 1987, to: 1987, id: 6836 }],
    '700x20c michelin hi lite comp': [{ bike: 'Galaxie', from: 1987, to: 1987, id: 6835 }],
    'michelin hi lite road 700 x 23c': 9498, // 1986 Peugeot (US) table Triathlon / Ventoux; earlier fitment confirmed 2026-11-14.
    'michelin hi lite road 27 x 1 1 8"': 9498, // 1986 Peugeot (US) Tourmalet
    // 1975 Motobecane Le Champion: the only Gran Turismo tubular row (judgement call 2026-10-30; maker not printed).
    'gran turismo tubulars': [{ from: 1974, to: 1978, id: 9056 }], // Vittoria Granturismo
    // 1970 Raleigh Professional Mk II: Clement's standard road silk of 1970 (6769 "Clement Seta" is a 1974-85 stub).
    "clement 'seta' silk": [{ from: 1970, to: 1988, id: 6748 }], // Clement Criterium Seta
    '650': null, // 1980 Peugeot PH 50 M: bare wheel size; matched Wolber 22 Racing Team 650 by substring
    'michelin elan ts 1 1 16 folding': 8789, // 1980 Peugeot (NL) PVN 10: Elan TS (row dated 1977-79, a year early, as 1978)
    'michelin elan ts 700 x 25 extra narrow training tyres with inner tube': [{ from: 1977, to: 1979, id: 8789 }], // 1977 Peugeot (DE) PRN / PSN / PXN 10/E, PRN 13/E: Michelin Elan TS (8789 year_from moved to 1977 on this catalogue)
    'michelin 27" x 1 1 8" club tourist': [{ from: 1980, to: 1984, id: 8788 }], // 1984 Raleigh Classic 15 / Record Ace 12 / Royal 10: Michelin Club Tourist (8788 year_to extended to 1984 on this catalogue); the size text in the middle defeats the substring match
    'high pressure gumwall': null, // 1975-76 Raleigh Super Course / Grand Prix: bare description; the substring matcher finds 9101 IRC High Pressure Gumwall (1978), a different maker's tyre
    'michelin elan ts 28 x 1 1 16': [{ from: 1978, to: 1979, id: 8789 }], // 1978 Peugeot (NL) PSN 10 / PRN 10 E: Michelin Elan TS (row dated 1979, one year after this catalogue; a judgement)
    'peugeot professionnel or clement criterium tubulars': null, // 1977 Peugeot (DE) PY 10/CP: either / or, left unlinked
    '27 x 1 1 4': null, // bare size (1975 Peugeot UO 8), not the Continental Cyclocross 27 x 1 1/4 the substring matcher finds
    'clement no 3 silk tubular': [{ from: 1973, to: 1974, id: 8970 }], // 1973-74 Raleigh Professional Track: Clement Seta, Tipo 3 (track silk, 175 g; Clement 1977 leaflet)
    'clement gentleman wired on 27"': [{ from: 1981, to: 1981, id: 8973 }], // 1981 Bianchi Sprint/81: Clement Gentleman (new in the 1977 leaflet)
    'clement gentleman wired on 28"': [{ from: 1981, to: 1981, id: 8973 }], // 1981 Bianchi Super Turismo
    'clement criterium cotton tubular 28"': [{ from: 1981, to: 1981, id: 8972 }], // 1981 Bianchi Super Leggera: Clement Criterium Cotone, Tipo 12 bis (was the 180 g Criterium row 6745)
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'clement campionissimo tubular 28"': 6738, // Clement Campionissimo Seta Extra (the only dated Campionissimo row)
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'vittoria nuovo pro tubular': [{ from: 1984, to: 1984, id: 6893 }], // 1984 Raleigh Team Replica / Road Ace: the only Nuovo Pro row, Nuovo Pro 260 (6893 year_from moved 1988 -> 1984 on this catalogue; judgement call 2026-11-02, reversing the 2026-10-30 leave-unlinked)
    'vittoria nuovo pro': [{ from: 1985, to: 1985, id: 6893 }, { from: 1991, to: 1992, id: 6893 }], // 1991-92 Bianchi Super Leggera / Giro: Nuovo Pro 260, the only period Nuovo Pro row (6893 year_to 1988 -> 1992 for these; user's call 2026-11-13)
    // 1988 Peugeot (FR) PX CA W 'Dolomites': maker not printed; Neo Pro is Wolber's model (the 1987 US PX / PX 10 print "Wolber Neo Pro"). Judgement call 2026-11-02.
    'tubulars 700 neo pro': [{ from: 1978, to: 1990, id: 6923 }], // Wolber Neo Pro
    'clement tubulars mod colnago': 6743, // Clement Colnago (1979 Colnago Mexico / Mexico Oro)
    'coloured gommaitalia tubulars special for colnago': colnago1991Links([...C35_COLLECTIONS, C35_COMPETITION_GOLD, C35_COMPETITION_DURA_ACE], null),
    'clement cotton tubulars': [{ from: 1975, to: 1983, id: 8972 }], // 1978 Bianchi: Criterium Cotone, as the 1981 Bianchi
    // 1982 Battaglin: Cronometro CS (1980-88; Pista CS starts 1983) and Corsa CX Servizio Corse (1980-83).
    'vittoria cs satinato': [{ from: 1980, to: 1988, id: 6885 }],
    'vittoria cx': [{ from: 1980, to: 1983, id: 6880 }],
    'vittoria cx tubular': [
      { bike: 'Genius Strada', from: 1994, to: 1994, id: 6880 },
      { bike: 'Supercorsa', from: 1994, to: 1994, id: 6880 },
    ],
    'clement strada 66 lightweight cotton tubular': 6775, // 1974 Raleigh International: Clement Strada 66 (red label)
    'clement criterium silk tubular': 6748, // Clement Criterium Seta (seta = silk)
    // 1975 Motobecane "Wheel Rims & Tires" cells, split by splitCellValue
    // ("SUPER CHAMPION rims, ELVEZIA tubulars" -> Rims / Tyres); the Super
    // Champion rim model isn't named, so no Rims override, and the DB has no
    // Clement Gran Turismo.
    'elvezia tubulars': 6752, // Clement Elvezia
    'paris roubaix tubulars': 6762, // Clement Paris - Roubaix
    // 1987 Bianchi. The DB spells Giro del Mondo "Mundo".
    'vittoria cg': 6877, // Vittoria Corsa CG Seta
    'vittoria giro del mondo': 6889, // Vittoria Giro del Mundo
    // 1993 Bianchi (ambiguous between Servizio Corse and Squadre Prof).
    'vittoria corsa cc tubulars': [{ bike: 'Specialissima X4', from: 1986, to: 1986, id: null }], // German p. 3 prints CC. Generic Corsa 9247 has no CC identification.
    'vittoria corsa cx': 6880, // Vittoria Corsa CX Servizio Corse
    // FET Kyokuto 1985/1987 Vittoria reconciliation: explicit model and weight;
    // "Modiale" is the 1984 Miyata spelling of Mondiale. See known-catalogs/vittoria.md.
    'vittoria corsa cg tubular 240g': [
      { bike: 'Team Miyata-SL', from: 1984, to: 1984, id: 9428 },
      { bike: 'Team Miyata', from: 1985, to: 1985, id: 9428 },
    ],
    'vittoria modiale tubular 290g': [{ bike: 'Team Miyata', from: 1984, to: 1984, id: 6891 }],
    'vittoria pista cs tubular 150g': [{ bike: 'Team Pista', from: 1985, to: 1985, id: 9433 }],
    // 1986 Cinelli (Ten Speed Drive Imports).
    'clement 2001cf': 6740, // Clement CF 2001
    'clement 2001 cf': 6740, // Clement CF 2001
    // 1982/83 Raleigh names plain Ritmo; no evidence identifies LTX 55.
    // Preserve the photographed variant; leave fitment unidentified (2026-11-14).
    'clement ritmo tubular': null,
    // 1983 Bianchi Super Pista: no model number/weight; the 1985/88 guides
    // distinguish Pistard from numbered Pista tyres. Leave unidentified (2026-11-14).
    'clement pista tubular': null,
    // 1993 Bianchi MTBs, rows from the Ritchey 1992 catalogue. The CSV
    // spells HardDrive "Hardrive", so the substring match can't see it.
    'ritchey z max': 8382, // Nth FS: Ritchey MegaBite Z-Max
    'ritchey megabite hardrive': 8383, // Ibex / Osprey: Ritchey MegaBite HardDrive
    // Tyre link pass 2026-10-26 (from /linkCoverage).
    'peugeot route tubulars': null, // 1977-78 Peugeot house tubular: stays unlinked (house-tyre rule; user 2026-11-30)
    'michelin bib 20 ts 28 x 1 1 16': 6830, // 1982 Peugeot PH 12: Michelin BIB TS-20, as the 1983-84 PH 12
    'vittoria formula 1 tubulars': 6875, // 1990 Bianchi Pista: Vittoria Competition Formula Uno
    'challenge skinwall 27 x 1 1 8': null, // 1983 Peugeot UO 9 Super Sport house tyre: stays unlinked (user 2026-11-30)
  },
  'Wheel(sets)': {
    'campagnolo shamal': [{ bike: 'Genius Strada', from: 1994, to: 1994, id: 6962 }], // Tubular tyres in the same spec table.
    'five spoke carbon fibre wheels': colnago1991Links(C35_COLLECTIONS, 12897),
  },
  Rims: {
    'wolber alpina 700c sha urethane rim tape': [
      { bike: '912', from: 1987, to: 1987, id: 12926 }, // Original decal matches the independently advertised rim.
      { from: 1987, to: 1987, id: null }, // Other models lack a reviewed decal match.
      { id: undefined },
    ],
    '700c model 20a alloy': [{ bike: '912', from: 1980, to: 1980, id: 4922 }, { id: undefined }], // 1980 Miyata p. 3 names Araya and shows its decal.
    'weinmann 913 polished double eyeletted': [...mbk1988Links(['C757 Prolight'], 4879), { id: undefined }],
    mavic: [{ bike: 'Pro Race', from: 1986, to: 1987, id: null }, { id: undefined }], // MBK shows a folding tyre and names no rim model.
    'rigida saphir': [
      { bike: 'Professional 13 S', from: 1981, to: 1981, id: 4939 },
      { bike: 'Professional 11 S', from: 1981, to: 1981, id: 4939 },
      { id: undefined },
    ], // AVA Saphir as marketed by Rigida.
    'rigida jade': [
      { bike: 'Professional 10 S', from: 1981, to: 1981, id: 12914 },
      { bike: 'Amateur 06 S', from: 1981, to: 1981, id: 12914 },
      { bike: 'Amateur 56 S', from: 1981, to: 1981, id: 12914 },
      { id: undefined },
    ], // Tubular rim named on Kalkhoff p. 3 and marked on AVA specimens.
    // c.1991 MBK Course: explicit table identities; no date expansion.
    '700 mavic 190 be anodised eyelets': mbk1991Links(['C387 Mirage Pro'], 5049), // Printed 190 BE, provisional maker crosswalk to 190FB
    "700 mavic open 4cd anodised eyelets": [{ bike: "C477 Super Record", from: 1991, to: 1991, id: 5097 }],
    'mavic monthlery pro': [{ bike: 'Pista Amatore', from: 1985, to: 1985, id: 5092 }],
    'campagnolo omega strada hardox anodised': [{ from: 1988, to: 1988, id: 4957 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. Kevlight: Omega 20 / Omega Strada Hardox.
    'mavic ma2': [{ bike: 'C455 Le Champion', from: 1988, to: 1988, id: 8177 }], // MBK 1988 (FR) catalogue, spec table photo 9; see known-catalogs/motobecane.md. portrait: silver-anodised Mavic rims = MA 2 Argent.
    // German Motobecane 1986, printed panels pp.3-15; reviewed identities in brand notes.
    "mavic ma 40 black anodised": [{"bike":"C662E Super Record","from":1986,"to":1986,"id":5077}],
    "mavic mod e alloy racing rims": [{"bike":"C502 Le Champion","from":1986,"to":1986,"id":5087}],
    // C221 prints no wheel size (table and portrait caption say only Michelin Elan), so it stays off the 700C row (user decision 2026-12-03).
    "rigida alliage 13x20": [{"bike":"C221","from":1985,"to":1985,"id":null},{"bike":"C150","from":1985,"to":1985,"id":9895},{"bike":"C150DA","from":1985,"to":1985,"id":9895}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "rigida 13 20 700c": [{"bike":"EC185 Mirage 8","from":1989,"to":1989,"id":9895}], // 1989 Programm 89 Mirage 8 sheet: RIGIDA-Felgen 13/20 700c (9895 extended to 1989, user decision 2026-12-03).
    "mavic ssc": [{"bike":"Spécial Pro","from":1985,"to":1985,"id":null}], // Motobecane FR c.1984-85, pp.10-11; provisional DB year1985; brand notes.
    "rigida 27 inch alloy (15 21)": [{"bike":"Mirage","from":1985,"to":1985,"id":5154}], // 1985 Motobecane general catalogue p.6; brand notes.
    "wolber 700c arc en ciel anodized 345gm": [{"bike":"Grand Record","from":1985,"to":1985,"id":5180}], // 1985 Motobecane general catalogue p.6; brand notes.
    "mavic module e2 700c rims small spoke protector": [{"bike":"Prolight","from":1983,"to":1983,"id":null},{"bike":"Prolight","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "mavic ssc black anodized heat treated rims stainless steel aci spokes chromed nipples": [{"bike":"Team Champion","from":1983,"to":1983,"id":null},{"bike":"Team Champion","from":1982,"to":1982,"id":null}], // 1982 Motobecane US, pp.14-15; brand notes.
    "rigida 13 20 alloy rims huret spoke protector": [{"bike":"Grand Record","from":1983,"to":1983,"id":9895},{"bike":"Jubilee Sport","from":1982,"to":1982,"id":9894},{"bike":"Grand Record","from":1982,"to":1982,"id":9895}], // 1982 Motobecane US, pp.14-15; brand notes.
    "rigida 13 20 alloy rims spoke protector": [{"bike":"Grand Jubilee","from":1983,"to":1983,"id":9894},{"bike":"Mirage Sport","from":1983,"to":1983,"id":9894},{"bike":"Grand Jubilee","from":1982,"to":1982,"id":9894}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann a124 concave alloy 27x1 1 4 rims": [{"bike":"Interclub","from":1983,"to":1983,"id":7776},{"bike":"Interclub","from":1982,"to":1982,"id":7776}], // 1982 Motobecane US, pp.14-15; brand notes.
    "weinmann a124 concave alloy rims spoke protector": [{"bike":"Grand Touring","from":1983,"to":1983,"id":7776},{"bike":"Grand Touring","from":1982,"to":1982,"id":7776}], // 1982 Motobecane US, pp.14-15; brand notes.
    "arc en ciel small spoke protector": [{"bike":"Team Champion","from":1981,"to":1981,"id":5180}], // 1981 Motobecane US, pp.14-15; brand notes.
    "rigida 13 20 plastic spoke protector": [{"bike":"Grand Record","from":1981,"to":1981,"id":null}], // 1981 Motobecane US, pp.14-15; brand notes.
    "rigida 13 20 spoke protector": [{"bike":"Jubile Sport","from":1981,"to":1981,"id":9894}], // 1981 Motobecane US, pp.14-15; brand notes.
    "rigida 13 20 alloy spoke protector": [{"bike":"Grand Jubile","from":1981,"to":1981,"id":9894}], // 1981 Motobecane US, pp.14-15; brand notes.
    "weinmann a124 alloy spoke protector": [{"bike":"Grand Touring","from":1981,"to":1981,"id":7776}], // 1981 Motobecane US, pp.14-15; brand notes.
    // 1980 Motobecane US, tables pp.6-7; scoped decisions and Criterium date evidence in brand notes.
    "weinmann a124 alloy": [{"bike":"Interclub","from":1981,"to":1981,"id":7776},{"bike":"Grand Touring","from":1980,"to":1980,"id":7776},{"bike":"Super Touring","from":1980,"to":1980,"id":7776}],
    "rigida13:20 alloy": [{"bike":"Grand Jubile","from":1980,"to":1980,"id":9894},{"bike":"Grand Record","from":1980,"to":1980,"id":9895}],
    "rigida13 20 alloy": [{"bike":"Grand Sprint","from":1980,"to":1980,"id":9894}],
    // 1979 Motobecane US, tables pp.13-14; scoped decisions in brand notes.
    "27 x 1 1 8 inch weinmann a124 alloy with eyelets and spoke protector": [{"bike":"Super Mirage","from":1979,"to":1979,"id":7776}],
    "27 x 1 1 4 inch rigida 13 20 alloy with spoke protector": [{"bike":"Grand Jubile","from":1979,"to":1979,"id":9894}],
    "700c rigida 13 20 alloy with spoke protector": [{"bike":"Grand Record","from":1979,"to":1979,"id":9895},{"bike":"Le Champion","from":1979,"to":1979,"id":9895}],
    "700c pellet arc en ciel alloy chrome plated spokes with spoke protectors": [{"bike":"Team Champion","from":1979,"to":1979,"id":5180}],
    "27 x 1 1 4 inch pellet competition alloy with spoke protector": [{"bike":"Grand Sprint","from":1979,"to":1979,"id":5176}],
    'nisi corsa': [
      { bike: 'Alessandro', from: 1982, to: 1982, id: null }, // Spec 12943: original sheet prints no Toro/code/eyelet configuration; do not select 5131 by substring.
      { id: undefined },
    ],
    'ambrosio montreal durex tubular': [{ bike: '840 SLX Competition', from: 1986, to: 1986, id: 4913 }], // Reviewed Cinelli pick; broad Montreal 10606 does not identify the Durex version.
    // 1978 Motobecane US tables and model captions; reviewed crosswalks in motobecane.md.
    'rigida 13 20 alloy': [{"bike":"C153S Jubilé Sport","from":1986,"to":1986,"id":9895},{"bike":"C352E Super-Mirage","from":1986,"to":1986,"id":9895},{ from: 1978, to: 1978, id: 9894 }],
    'weinmann 124 a': [{ from: 1978, to: 1978, id: 7776 }],
    'weinmann 256 alloy': [{ from: 1978, to: 1978, id: 7928 }],
    // 1980-82 Motobecane US tables print the 571 S letter-first, as they do A 124
    // (1980 p.6 `S 571`, 1981 and 1982 p.15 `S571`); reviewed in weinmann.md.
    'weinmann s571 alloy': [{ from: 1980, to: 1980, id: 7777 }],
    'weinmann s571 alloy spoke protector': [{ from: 1981, to: 1981, id: 7777 }],
    'weinmann s571 alloy 27x1 1 4 rims': [{ from: 1982, to: 1982, id: 7777 }],
    'weinmann s571': null, // Undated French Course-Training C231, loaded as 1985: outside 7777's attested years.
    // 1981-83 Motobecane US Super Mirage `A256` / `A 256`: the 256 with Motobecane's
    // alloy prefix; the 1978 Super Mirage prints `256 alloy`.
    'weinmann a256 alloy spoke protector': [{ from: 1981, to: 1981, id: 7928 }],
    'weinmann a256 alloy rims spoke protector': [{ from: 1982, to: 1983, id: 7928 }],
    // 1987 Raleigh p.14 and 1989 Peugeot (NL) p.30; rows identified by Sutherland's 6th ed.
    'weinmann 716e 700c alloy eyeletted': [{ from: 1987, to: 1987, id: 12947 }],
    'weinmann 425 x alloy sealed': [{ from: 1989, to: 1989, id: 12948 }],
    'bianchi speciale': [{ bike: 'X4', from: 1987, to: 1987, id: null }], // 1987 table: house rim; no maker/model identified

    // 1984 Motobecane UK distributor catalogue, PDF p.10; decisions in motobecane.md.
    "lc 40: wolber super champion 27x1; lc 41: mavic module e 700 c": [{ bike: "Le Champion", from: 1984, to: 1984, id: null }],
    "pl 40: wolber super champion 27x1; pl 41: mavic module e anodized 700 c": [{ bike: "Prolight", from: 1984, to: 1984, id: null }],
    "mavic ssc black": [{ bike: "Team Champion", from: 1984, to: 1984, id: null }],
    "weinmann a 124 concave": [{ bike: "Grand Touring", from: 1984, to: 1984, id: 7776 }],
    "weinmann a 129 concave 700 c": [{ bike: "Interclub", from: 1984, to: 1984, id: 5208 }],
    "alloy rigida 1320 27x1": [{ bike: "Mirage Sport", from: 1984, to: 1984, id: 9894 }],
    'araya mod 18 27x1 1 4 36 40h anodized': [{ bike: '215 ST', from: 1987, to: 1987, id: 4921 }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'araya model 18': [{ bike: '110', from: 1984, to: 1984, id: 4921 }, { bike: '100', from: 1984, to: 1984, id: 4921 }], // Miyata p.25; Model 18 is Araya 18, not a different model.
    'araya model 18 anodized': [{ bike: '310', from: 1985, to: 1985, id: 4921 }], // Miyata p.17.
    'araya model 18 27x1 1 4': [{ bike: '110', from: 1985, to: 1985, id: 4921 }, { bike: '100', from: 1985, to: 1985, id: 4921 }], // Miyata p.18.
    '(r) araya alloy disk wheel (f) adx 4 26" sha': [{ bike: 'Aero Miyata', from: 1987, to: 1987, id: null }], // 1987 Miyata: printed component; see known-catalogs/miyata.md.
    'araya 5 27" x 1 1 4"': [{ bike: '90', from: 1983, to: 1983, id: 9543 }], // 1983 Miyata: printed component; see known-catalogs/miyata.md.
    'ukai 7c 26x175 anodized': [{ bike: 'Ridge Runner', from: 1985, to: 1985, id: 10470 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'ukai model 20 a 700c black anodized': [{ bike: '710', from: 1985, to: 1985, id: 5192 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'ukai model 20 a 700c black anodized polished side': [{ bike: '912', from: 1985, to: 1985, id: 5192 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'ukai model 20 a 700c black hard anodized': [{ bike: 'Pro Miyata', from: 1985, to: 1985, id: 5192 }], // 1985 Miyata: printed component; see known-catalogs/miyata.md.
    'araya model 7xn': [{ bike: 'Street Runner', from: 1984, to: 1984, id: 8461 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'araya model 7x': [{ bike: 'Ridge Runner', from: 1984, to: 1984, id: 4923 }, { bike: 'Terra Runner', from: 1984, to: 1984, id: 4923 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'araya model 20a': [{ bike: '912', from: 1984, to: 1984, id: 4922 }, { bike: '710', from: 1984, to: 1984, id: 4922 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'araya model 20a super hard anodized': [{ bike: 'Pro Miyata', from: 1984, to: 1984, id: 4922 }], // 1984 Miyata: printed component; see known-catalogs/miyata.md.
    'araya 16b 32 hole tubular alloy 350g': [{ bike: 'Team Miyata', from: 1981, to: 1981, id: 4917 }], // 1981 Miyata: printed component; see known-catalogs/miyata.md.
    // c. 1994 Cinelli: named table components; null blocks ambiguous or wrong-era matches.
    'campagnolo shamal': [{ from: 1994, to: 1994, id: null }],
    'mavic ceramic': [{ from: 1994, to: 1994, id: null }],
    // The 1986–88 Colnago Krono's 26/28-inch tubular option matches Ambrosio Aerodynamic.
    'ambrosio aero aerodynamic black anodized 26" front 28" rear': [
      { bike: 'Master Krono S.R.', from: 1986, to: 1987, id: 9481 },
      { bike: 'Master Krono C-Record 180', from: 1986, to: 1987, id: 9481 },
      { id: undefined },
    ],
    'ambrosio aero black anodized 26" front 28" rear': [
      { bike: 'Super Krono 26"-28" Santé', from: 1988, to: 1988, id: 9481 },
      { bike: 'Super Krono 26"-28" Chorus', from: 1988, to: 1988, id: 9481 },
      { bike: 'Master Krono 26"-28" C-Record', from: 1988, to: 1988, id: 9481 },
      { id: undefined },
    ],
    // The Krono spoked option specifies tubulars in 26 and 28 inches.
    'ambrosio aero (spoked wheel option)': colnago1991Links([
      'Master Krono 26"-28" Dura-Ace 8V STI', 'Master Krono 26"-28" C-Record 8V',
      'Carbitubo 91 Krono 26"-28" Decor C-Record 8V', 'Carbitubo 91 Krono 26"-28" Decor Dura-Ace 8V STI',
    ], 9481),
    'ambrosio colnago': [
      ...colnago1991Links([
        'Olympus 91', 'Master Ibex Zaffiro 91', 'Master Ibex Smeraldo 91', 'Master Ibex Topazio 91',
        'Fantastic 91 Oversize', 'Superlativ 91 Oversize',
      ], null),
      { id: undefined },
    ],
    // 2026-11-06: Ukai 1980 catalogue rows (source 354), year_to 1980 -> 1986 from the 1986 Raleigh / Miyata catalogues.
    'ukai 20a 700c': [{ from: 1986, to: 1986, id: 5192 }], // 1986 Raleigh Competition / Supercourse / Grand Prix: Ukai Model 20A (No. 4094, 700x25C)
    'ukai model 20 a 700c hard anodized': [{ from: 1986, to: 1986, id: 5192 }], // 1986 Miyata 912
    'ukai model 20 a 700c gmg hard anodized': [{ from: 1986, to: 1986, id: 5192 }], // 1986 Miyata 710
    'ukai model 20 a 700c gmg silver': [{ from: 1986, to: 1986, id: 5192 }], // 1986 Miyata 310
    'ukai 7c 26x175': [{ from: 1986, to: 1986, id: 10470 }], // 1986 Miyata City Runner: Ukai Model 7C (judgement call: the 1980 catalogue lists the 7C in 24 / 20 / 16 in only)
    // Judgement calls 2026-11-02 (rim years widened in the DB to fit):
    'rigida 1622 alloy 27 x 1 1 4" stainless steel spokes': [{ from: 1986, to: 1986, id: 5155 }], // 1986 Peugeot (US): Rigida AL 1622 (year_to 1980 -> 1986)
    // Bike Warehouse catalog No. 16 (1980) identifies the narrow double-wall 13 mm clincher as Rigida 1320;
    // 1986 Falcon / Peugeot and 1987 Peugeot list the 700C version, matching row 9895.
    'rigida 1320 black heat treated w stainless steel spokes': [{ from: 1986, to: 1986, id: 9895 }],
    'rigida 1320 700c black varnished spokes': [{ from: 1987, to: 1987, id: 9895 }],
    'rigida 700c 1320 alloy': [{ from: 1986, to: 1986, id: 9895 }],
    'rigida 700c alloy 1320': [{ from: 1986, to: 1986, id: 9895 }],
    // 1991-92 Bianchi: Campagnolo Omega XL, P0161 tubular / P0162 clincher.
    'campagnolo omega xl': [{ from: 1991, to: 1992, id: 4958 }],
    'mavic e alloy 700c stainless steel spokes': [{ from: 1986, to: 1986, id: 5087 }], // 1986 Peugeot (US): "Mavic E" read as Module E (year_to 1984 -> 1986)
    'weinmann 116 alloy': [{ from: 1986, to: 1986, id: 4877 }], // 1986 Raleigh: Alesa 116 (Alesa is Weinmann's rim brand; row was undated, set 1986)
    'ukai 21a super hard anodized': [{ from: 1989, to: 1989, id: 5196 }], // 1989 Bianchi Equinox: Ukai 21A (row was undated, set 1989; retitled from "Ukai 21A (27 x 1)", the Equinox runs 700 x 35C)
    'endrick': null, // 1978 Falcon: Endrick is a rim section many makers rolled; matcher hit the Dutch Van Schothorst Endrick (9339, 1975)
    // 1986 Miyata (US catalogue): New Dura-Ace = 7400, New 600 EX = 6207, Deore XT = M700, Z-series / Light Action L-52x, New Cyclone = 1985 RD-6000 / FD-3300.
    'araya model 20 a 700c grey hard anodized': [{ from: 1986, to: 1986, id: 4922 }], // Araya 20A
    // 1986 Bianchi (DE catalogue pages): Specialissima X4 (C Record) and Rekord 920 (Victory).
    'mavic gl 330': 5067, // Specialissima X4: Mavic GL330 (1984-91)
    'mavic ma 40 hard anodised': [{ from: 1980, to: 1999, id: 5077 }], // 1989 Peugeot (FR) Cyclo: Mavic MA 40
    'mavic oxygen alloy': [{ from: 1988, to: 1991, id: 8150 }], // 1989 Peugeot (NL) Alpine Express: Oxygen M6 (the CD row is 1990-91)
    alu: null, // 1987 Peugeot (FR): bare material, not the Rigida Rigi-Alu the substring match found
    'araya 26 x 175 alloy 7x': 4923, // 1986 Falcon K2: Araya 7X (1980-95)
    'rigida 1521 black varnished spokes': 5154, // 1987 Peugeot (US): Rigida AL 1521
    // 1985 Peugeot: bare wheel size, not the 1970 Femco 700 c rim the substring match found.
    '700 c': null,
    'mavic gp4 anodized grey': 5069, // 1986 Peugeot (US) table PZ 10
    'mavic gp4 tubular': 5069, // 1986 Peugeot (US) table PX
    'mavic ma 40 w stainless spokes': 5077, // 1986 Peugeot (US) table Mont Cenis
    // 1987 Colnago Master America: either / or, don't pick one.
    'campagnolo victory or ambrosio metamorphosis servizio corse black anodized': null,
    // 1982 Battaglin: Nisi rims printed without their five-digit codes (rows 00250 and 00218).
    'nisi corsa stretto': [{ from: 1982, to: 1988, id: 9228 }],
    'nisi ekip': [{ from: 1982, to: 1985, id: 9227 }],
    // 1982 Battaglin Super Pista: retain the established 00110 Pista Speciale (230g) choice,
    // distinct from the maker's 00120 Pista Speciale (280g) and 00130 Pista m.20 (350g).
    'nisi pista special': [{ from: 1982, to: 1988, id: 9225 }],
    // 1987 Bianchi: Ambrosio Super Elite (1985-88), which the other 1987 Bianchis print in full.
    'ambrosio elite': [{ from: 1985, to: 1988, id: 4909 }],
    'ambrosio elite anodised': [{ bike: 'Trofeo', from: 1991, to: 1991, id: 4909 }], // Inferred from the 1987 Trofeo and 1990 Cromor/Quattro catalogue specs.
    // 1987 Bianchi Pista: Nuovo Montreal Crono (1985-88) by date. The 1990 "Montreal black" is a different
    // key and past the row, so it stays unlinked.
    'ambrosio montreal': [{ bike: 'Treviso Victory', from: 1985, to: 1985, id: null }, { from: 1985, to: 1988, id: 9175 }],
    // Judgement calls 2026-10-30.
    'ambrosio montreal black': [{ from: 1985, to: 1990, id: 9175 }], // 1990 Bianchi Pista, as the 1987 Pista (9175 extended 1988 -> 1990)
    'record du monde drilled for tubulars': [{ from: 1970, to: 1981, id: 5189 }], // 1978 Peugeot PA 10 LE: Super Champion Record du Monde (Mavic's is "de l'Heure")
    'mavic professional with reinforcing ferrules': 5092, // 1980 Raleigh Professional Mk V: Montlhery Pro (double eyelet; 5055 is a 1970 row)
    // 1984 Raleigh Competition 12 / Corsa 12: Weinmann A124 Super X (1978-83), as the 1983 Competition.
    'weinmann high strength narrow section eyeletted alloy': null, // rim model not named (2026-11-30)
    // 1978 Bianchi (Italian catalogue, labibleduvelocataloguesbianchi).
    'mavic special': null, // "speciale MAVIC": a special Mavic rim, not the Service des Courses row the substring hits
    'mavic special sport': [{ from: 1980, to: 1991, id: 5109 }], // 1981 Bianchi: Mavic Spéciale Sport tubular (c. 1980 catalogue, 400 g)
    'mavic ma 40 hard anodized': 5077, // 1986 Raleigh: Mavic MA 40, as the 1987 Bianchi "Mavic MA40"
    'mavic m3cd hard anodised 36h eyeleted': 5048, // 1987 Raleigh: Module 3 CD (M3 CD)
    'mavic m3cd hard anodised': 5048, // 1988 / 1989 Raleigh Randonneur: Module 3 CD (M3 CD)
    'mavic monthlery drilled for tubulars': [{ from: 1970, to: 1980, id: 5093 }], // 1978 Peugeot (NL): Montlhéry Route, as the 1973-75 "Mavic Monthlery" picks (Route / Pro / Légère all listed, text does not say which)
    // The Bianchi catalogues name Module E2 without distinguishing polished from Argent.
    'mavic module e2': [
      { bike: 'Nuovo Racing', from: 1983, to: 1983, id: null },
      { bike: 'Rallye', from: 1983, to: 1983, id: null },
    ],
    'mavic mod e2 rim': [
      { bike: 'Veloce', from: 1985, to: 1985, id: null },
      { bike: 'Nuovo Alloro', from: 1985, to: 1985, id: null },
      { bike: 'Alloro', from: 1985, to: 1985, id: null },
      { bike: 'Limited', from: 1985, to: 1985, id: null },
      { bike: 'Stelvio', from: 1985, to: 1985, id: null },
    ],
    'mavic module e': [{ from: 1975, to: 1984, id: 5087 }], // 1978 Peugeot (NL): Module E (Red Label); the row is now dated 1975-84, so 1980 Peugeot PKN 10 / 13 too
    'mavic module e drilled': [{ from: 1975, to: 1984, id: 5087 }], // 1980 Peugeot (NL) PVN 10
    'super champion model 58 23 mm': 5178, // 1984 Peugeot (GB) PH 10 L: Super Champion Mod. 58 (1960-80)
    'super champion dural 700c tubular': null, // rim model not named (2026-11-30)
    'super champion dural 32 hole stainless spokes': null,
    // 1986 Raleigh Technium 480: Rigida AL 1521 (title match; 5151 "Rigida 15/21" is an undated duplicate).
    'rigida 1521 alloy 36°': 5154,
    'rigida chrolux': [{ from: 1960, to: 1970, id: 5158 }], // 1978 Peugeot (NL) TM 8 would otherwise inherit the 1960-70 chrome rim; no 1978 Chrolux row
    'mavic sport or pellet record light alloy': null, // 1977 Peugeot (DE): either / or, left unlinked
    'araya sp30 alloy': [{ from: 1986, to: 1986, id: 8424 }], // 1986 Raleigh Pursuit / Technium 440 / 460: Araya SP-30 (1985-92)
    'araya sp30 27 x 1 1 4 alloy': [{ from: 1986, to: 1986, id: 8424 }], // 1986 Raleigh Alyeska
    'weinmann type 293': [{ from: 1972, to: 1972, id: 7938 }], // 1972 Raleigh Professional Mk IV / Track: Weinmann 293 (1970-81)
    // 1981 Bianchi (Vespa of America, US spec table; values spelled "Rekord").
    'mavic or10 light': 5103, // Mavic OR 10
    'mavic or7 extra light': 5104, // Mavic OR 7
    // Araya rows from the 1980-95 catalogue excerpts (bmxmuseum.com). The CSVs
    // drop the hyphen ("AP21", "VP20", "VX300"), which the title match can't see.
    'araya sp 30 27 x 1 1 4 alloy 36 hole front 40 hole rear': 8424, // 1985 Raleigh Alyeska
    'araya sp 30 alloy 700 x 25c': 8424, // 1985 Raleigh Grand Prix
    'araya px 35': 8430, // 1993 Bianchi Advantage
    'araya px 45': 8429, // 1993 Bianchi Boardwalk
    'araya ap21': 8451, // 1993 Bianchi Nyala / Ocelot: Araya AP-21
    'araya vp20': 8450, // 1993 Bianchi Osprey: Araya VP-20
    'araya vx300': 8428, // 1993 Bianchi Project 3 / Volpe: Araya VX-300
    // 1993 Bianchi Ibex "RM-18T": no such Araya model in any catalogue; TM-18
    // (1992) is the nearest but the match is a guess, so leave it unlinked.
    'araya rm 18t': null,
    // 1984 Raleigh (UK "Racers" catalogue, ebykr scan).
    'weinmann a124 eyeletted black': 7776, // Record Sprint / Quasar: Weinmann A124 Super X
    // 1978 Raleigh (US, ebykr scan).
    'weinmann 700c alloy concave a124 narrow section': 7776, // Competition GS / Super Course: A124 Super X, as 1977
    'weinmann 700c light alloy concave a124 narrow section': 7776, // 1980 Competition GS / Super Course, as 1979
    // 1985 Bianchi Japan range sheet (Piaggio Japan).
    'martano strada (tubular) araya 20a smoked (700c)': null, // Speciale-II either/or build spec; don't pick one
    // The 1986 Raid lists black Elite Aero rims and tubulars. Row 4890 is a grey clincher.
    'ambrosio elite aero black anodized': [{ bike: 'Raid', from: 1986, to: 1986, id: null }, { id: 4890 }],
    // These 1986 Colnago models also specify tubular tyres.
    'ambrosio elite aero white': [
      { bike: 'Gentleman Sport', from: 1986, to: 1986, id: null },
      { bike: 'Lady Sport', from: 1986, to: 1986, id: null },
      { id: 4890 },
    ],
    // 1983 Raleigh (UK "Racers" catalogue, Spring 1983).
    // Only A124 row in the DB, dated 1983 (Weinmann's concave A124).
    'weinmann a124 concave section alloy': 7776, // Gran Sport: Weinmann A124 Super X
    'weinmann a124 concave section': 7776, // Competition
    // 1984 Raleigh: the A-124 is the anodized concave rim with reinforced
    // eyelets (Weinmann Oct 1981 parts catalog).
    'weinmann concave section eyeletted alloy': 7776, // Weinmann A124 Super X
    // Weinmann / Delmerco c. 1975 catalogue rims. 1975 Motobecane: the 210
    // H.P. is the one rim listed with knurled sides.
    'weinmann h p alloy knurled sides': 5204, // Weinmann AG 210 H.P.
    // 1973-75 Raleigh: the 256 Alesa H.P. (17mm) is the narrow-section HP
    // rim; the 210 H.P. is 18mm.
    'weinmann narrow alesa high pressure alloy': 7928, // Weinmann 256 Alesa H.P.
    'weinmann narrow section alesa high pressure alloy': 7928,
    'weinmann narrow alloy high pressure': null, // Alesa not named (2026-11-30)
    // 1982 Raleigh (UK "Racing Formula" lightweights).
    'mavic gp4 alloy sprint': 5069, // Team Replica: Mavic GP 4 (1980-91)
    // CSV cell carries a stray backslash ("27x1.25\  MICHELIN"), MySQL drops it on insert
    'weinmann sprint alloy 27x125"': 7778, // Weinmann A125 Sprint (1974 Motobecane, rims half of the split Wheel Rims & Tires cell)
    // Both bare "Nisi" rows (5123, 5124) and bare "AVA" (4937) were deleted;
    // the catalog never names a Nisi / AVA model, so these stay unlinked.
    'nisi ava sprint alloy': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    'ava sprint alloy': null, // bare-brand row deleted 2026-09-30 (f9b86f2); generic value, no model row
    // 1984 Bianchi. GP 4 is ambiguous with its red-label variant; the OR 10
    // value carries a spoke aside.
    'mavic gp4': 5069, // Mavic GP 4
    'mavic or 10 (tied and soldered spokes)': 5103, // Mavic OR 10
    // 1983 Bianchi Campione d'Italia. Bare "Monthlery" spans Route/Pro/Légère;
    // the 84-85 Mavic catalogue names the Route as the OEM (première monte) one.
    'mavic monthlery': 5093, // Mavic Montlhéry Route
    // 1987 Bianchi (three identically titled MA 40 rows).
    'mavic ma40': 5077, // Mavic MA 40
    // 1993 Bianchi.
    'campagnolo omicron': 4962, // Campagnolo Omicron Strada Polished (three finishes)
    // 1993 USA catalogue PDF pp.24-25: Nth FS hard anodized; the two
    // Grizzlies silver anodized. Preserve the finish when normalizing CSVs.
    'mavic 231': null, // Standard, CD and Ceramic cannot be distinguished by the bare model.
    'mavic 231 hard anodized': [{ from: 1993, to: 1993, bike: 'Nth FS', id: 5071 }],
    'mavic 231 silver anodized': [
      { from: 1993, to: 1993, bike: 'Super Grizzly', id: 8191 },
      { from: 1993, to: 1993, bike: 'Grizzly', id: 8191 },
    ],
    "fir tour or ambrosio giro d'italia": null, // either/or spec; don't pick one
    // 1985 Raleigh (Sheldon Brown scan).
    'araya 16a 5 alloy 27 x 1 3 8 36 hole front 40 hole rear': 4916, // Araya 16A (box style alloy clincher)
    // 1974 Falcon (loaded as 1975 until 2026-10-08).
    'sprint': null, // generic term for a tubular rim; matcher hit Fiamme Sprint
    'lightweight sprint': null, // generic
    // 1979 Peugeot (French catalogue).
    '700c': null, // wheel size, not a rim; hit Diamant 700C
    '350': null, // wheel size; hit Araya TX-350
    'super champion 700c dural': null,
    // 1977 Raleigh Competition GS / Super Course; same A124 as the 1982/83
    // entries above (the row is dated 1983 but is the only A124).
    '27 x 1 1 4"': null, // 1976 Raleigh Record: bare tyre size, hit the Rigida 27 x 1 1/4" brand row
    '700 c weinmann a 124 narrow concave section alloy': 7776, // Weinmann A124 Super X
    '700 c weinmann a124 narrow concave section alloy': 7776,
    // Rim link pass 2026-10-26 (from /linkCoverage).
    'weinmann type 294': 7926, // 1972 Raleigh International: Weinmann 294 (1963-75), as 'weinmann type 293'
    'araya rm25': 8442, // 1986 Raleigh Crested Butte: Araya RM-25 (1985-88)
    'campagnolo sigma crono hard anodized': 4969, // 1990 Bianchi Proto: Sigma Crono Oxide (1988-91)
    'mavic module e anodised': [{ bike: 'PFN 10 S', from: 1982, to: 1982, id: null }], // 1982 Peugeot FR p. 23 specifies anodised Module E.
    'mavic module e grey satin stainless spokes': [{ bike: 'PSVN 10', from: 1983, to: 1983, id: null }], // 1983 Peugeot NL p. 18 specifies grey satin Module E.
    'weinmann 700c narrow section': null, // rim model not named (2026-11-30)
    'weinmann concave section alloy': 7776, // 1982 Raleigh Gran Sport: A124, as the 1983 Gran Sport
    '7x type alloy 36°': 4923, // 1986 Raleigh Teton: Araya 7X, as the other 1986 Raleigh MTBs
    'pellet record du monde light alloy': 5189, // 1977 Peugeot (DE) PY 10/CP: Super Champion Record du Monde ("Pellet Super Champion" in the same catalogue)
    // 1989 Bianchi US catalogue (gringineer scans).
    'araya rm20 super hard anodized': [{ from: 1989, to: 1989, id: 4930 }], // RM-20
    'araya rm20 black anodized': [{ from: 1989, to: 1989, id: 4930 }], // RM-20
    'araya rx7 silver anodized': [{ from: 1989, to: 1989, id: 8443 }], // RX-7
  },
};

// Tries exact match first, then a whole-word substring match, checked in
// BOTH directions, against candidate titles restricted to the label's
// component category (see LABEL_TO_CATEGORY). Checking only "title found in
// value" would let a bare brand-only catch-all row (e.g. a component
// literally titled "Simplex") win by default over a more specific, correct
// title that's longer than the value (e.g. value "Simplex Prestige" vs. the
// real title "Simplex Prestige Criterium AV 223") — the catch-all fits
// inside the value, but the specific title doesn't, so it'd never even be
// considered without also checking "value found in title". Labels with no
// category mapping are never matched — searching every component regardless
// of category is how free-text fields like "Color" end up linking to
// unrelated components (e.g. "fiamme bianche" — Italian for "white flames",
// a paint description — matching a Rims component literally titled
// "Fiamme"). Returns the matched title (for a lookup subquery), or null if
// no match / the match is ambiguous / the title is too short to trust / the
// only candidate is the bike's own brand name (these Italian-era catalogs
// say things like "Sella Bianchi" — "Bianchi" alone is flavor text, not a
// reference to a component literally titled "Bianchi").
// Resolves a COMPONENT_OVERRIDES entry for a catalog year. Returns an id, or
// null when the entry (or the matching range) is an explicit `null` — which
// means "do not link": used when the only substring hit is a wrong-era row
// and the DB has no right one (e.g. 1987 "Shimano 600" brakes vs the 1970s
// centre-pull). Returns undefined when there is no entry at all.
function resolveOverride(entry, year, bikeTitle) {
  if (entry === undefined) return undefined;
  if (entry === null || typeof entry === 'number') return entry;
  const y = Number(year);
  const hit = entry.find(
    (r) =>
      (r.bike == null || r.bike === bikeTitle) && (r.from == null || y >= r.from) && (r.to == null || y <= r.to)
  );
  // No matching range means no link (as documented on COMPONENT_OVERRIDES),
  // not a fall-through to the substring matcher, which would pick whatever
  // wrong-era row shares the name.
  return hit ? hit.id : null;
}

// Reports the COMPONENT_OVERRIDES entry that explicitly refuses a link for
// this spec: the entry itself is null, or the range matching this year/bike
// carries `id: null`. Mirrors matchComponent's override loop (categories in
// LABEL_TO_CATEGORY order, first entry found decides). An out-of-range miss
// also stops linking, but it means "no right-era row yet" — still a gap — so
// it is not reported. Returns { category, key } or null. Used by
// link-decisions.js so /linkCoverage can tell reviewed values from open ones.
function explicitUnlinkOverride(valueText, label, year, bikeTitle) {
  if (!valueText || !label) return null;
  const categories = LABEL_TO_CATEGORY[label.trim().toLowerCase()];
  if (!categories) return null;
  const key = normalizeForMatch(valueText);
  for (const category of categories) {
    const entry = COMPONENT_OVERRIDES[category]?.[key];
    if (entry === undefined) continue;
    if (entry === null) return { category, key };
    if (typeof entry === 'number') return null;
    const y = Number(year);
    const hit = entry.find(
      (r) =>
        (r.bike == null || r.bike === bikeTitle) && (r.from == null || y >= r.from) && (r.to == null || y <= r.to)
    );
    return hit && hit.id === null ? { category, key } : null;
  }
  return null;
}

function matchComponent(valueText, componentRecords, excludeTitle, label, year, bikeTitle, brandNames) {
  if (!valueText) return null;
  const normalizedLabel = label.trim().toLowerCase();
  const normalizedValue = normalizeForMatch(valueText);

  const categories = LABEL_TO_CATEGORY[normalizedLabel];
  if (!categories) return null;
  if (isMakerOnlyValue(valueText, normalizedLabel, year, excludeTitle, brandNames)) return null;

  for (const category of categories) {
    const overrideId = resolveOverride(COMPONENT_OVERRIDES[category]?.[normalizedValue], year, bikeTitle);
    if (overrideId === null) return null; // explicit "do not link"
    if (overrideId) return { component_id: overrideId };
  }

  const exclude = excludeTitle ? normalizeForMatch(excludeTitle) : null;

  // Multiple component_detail rows can legitimately share a title (the same
  // named component recurs across categories/variants), so dedupe candidates
  // by normalized title for ambiguity-counting purposes, but keep one record
  // per distinct title to report back a component_id.
  const byNormalizedTitle = new Map();
  for (const r of componentRecords) {
    if (!categories.includes(r.category)) continue;
    const norm = normalizeForMatch(r.title);
    if (norm === exclude) continue;
    if (!byNormalizedTitle.has(norm)) byNormalizedTitle.set(norm, r);
  }

  if (byNormalizedTitle.has(normalizedValue)) return byNormalizedTitle.get(normalizedValue);

  const paddedValue = ` ${normalizedValue} `;
  const valueIsMultiWord = normalizedValue.includes(' ');
  const substringMatches = [...byNormalizedTitle.entries()].filter(([norm]) => {
    if (norm.length < MIN_COMPONENT_MATCH_LENGTH) return false;
    const paddedTitle = ` ${norm} `;
    // A single-word title found inside a multi-word value is almost always a
    // brand-only catch-all row ("Brooks", "Simplex", "Nisi") swallowing a
    // specific model ("Brooks B17N Leather") whose real row just isn't a
    // substring. Those only link by exact match or COMPONENT_OVERRIDES.
    if (!norm.includes(' ') && valueIsMultiWord && paddedValue.includes(paddedTitle)) return false;
    return paddedValue.includes(paddedTitle) || paddedTitle.includes(paddedValue);
  });
  if (substringMatches.length === 1) return substringMatches[0][1];
  return null;
}

// An integrated brake/shift control (STI, Ergopower) is one part that fills
// both the Shifters and Brake Levers specs, and catalogues often print both.
// The shifter links to its Shifting Brake Levers row; the brake-lever value
// can't, because 'brake levers' maps only to Brake Levers (widening it would
// let a plain "Shimano 105" lever substring-hit an STI row). So: a Brake
// Levers spec still unlinked after matching takes the same bike's shifter
// component when that is a Shifting Brake Levers row and the brake-lever
// text names it (equal to, or a whole-word part of, the shifter text: "Campagnolo
// Chorus" / "Campagnolo Chorus Ergopower"). This also applies over a Brake
// Levers explicit null, which exists to block a standalone lever where an
// integrated control is meant. Lever text that doesn't name the shifter is
// left alone; when it is still the integrated part (1990 Bianchi "Deore XT
// 2 finger" beside "Deore XT Rapidfire"), use COMPONENT_OVERRIDES.
// Inputs are normalizeForMatch() values; returns the component_id or null.
function integratedBrakeLeverLink(brakeValue, shifterValue, shifterComponentId, shifterCategory) {
  if (!brakeValue || !shifterValue || !shifterComponentId) return null;
  if (shifterCategory !== 'Shifting Brake Levers') return null;
  if (brakeValue === shifterValue || ` ${shifterValue} `.includes(` ${brakeValue} `)) return shifterComponentId;
  return null;
}

function listInputFiles(argFiles) {
  if (argFiles.length) return argFiles;
  return fs
    .readdirSync(BIKE_SPECS_DIR)
    .filter((f) => f.endsWith('.csv'))
    .map((f) => path.join(BIKE_SPECS_DIR, f));
}

function isGeniusStrada(catalogue, bikeTitle) {
  return catalogue === '1994 Cinelli catalogue' && bikeTitle === 'Genius Strada';
}

// The CSV retains the catalogue cell. These scoped identifications add the
// documented model to the stored spec without changing the printed source.
const MAKER_SPEC_IDENTIFICATIONS = {
  '1983 Raleigh catalogue': [
    // Accept both CSV transcriptions and guard the original live row on import.
    { bikeTitle: 'Winner 5 & 10', label: 'Front Derailleur', printed: 'Huret Eco', value: 'Huret Eco (10-speed only)', id: null, acceptQualifiedValue: true },
  ],
  '1988 Bianchi catalogue': [
    // Both C-4 discs bear the marking. The specimen for 6951 documents the front wheel.
    { bikeTitle: 'C-4 Project', label: 'Wheelset', printed: 'Ambrosio disc wheels', value: 'Ambrosio by Logos front disc wheel with matching rear disc', id: 6951 },
  ],
  '1971 Schwinn (US) catalogue': [
    // The lightweight sheets distinguish the standard road hubs and gearing.
    ...['Professional Road Racing Paramount (P13-9)', 'Deluxe Paramount (P15-9)'].flatMap(bikeTitle => [
      { bikeTitle, label: 'Hubs', printed: 'Campagnolo Record large-flange road hubs, quick release', value: 'Campagnolo Record 1035 large-flange road hubs, quick release', id: 3260 },
      { bikeTitle, label: 'Saddle', printed: 'Brooks Professional leather, factory broken-in (Unica-Nitor nylon optional)', value: 'Brooks Professional leather, factory broken-in (Unica-Nitor nylon optional)', id: null },
      { bikeTitle, label: 'Front Derailleur', printed: 'Campagnolo Record', value: 'Campagnolo Record', id: null },
    ]),
    { bikeTitle: 'Deluxe Paramount (P15-9)', label: 'Rear Derailleur', printed: 'Campagnolo Gran Turismo', value: 'Campagnolo Gran Turismo 2270', id: 4120 },
    { bikeTitle: 'Sports Tourer', label: 'Rear Derailleur', printed: 'Campagnolo Gran Turismo (Schwinn 23 175, mfg. 3878)', value: 'Campagnolo Gran Turismo 2270 (Schwinn 23 175, mfg. 3878)', id: 4120 },
    { bikeTitle: 'Professional Road Racing Paramount (P13-9)', label: 'Rear Derailleur', printed: 'Campagnolo Nuovo Record', value: 'Campagnolo Nuovo Record', id: null },
    { bikeTitle: 'Professional Road Racing Paramount (P13-9)', label: 'Crankset', printed: 'Campagnolo Nuovo Record double, 170 mm alloy arms, 49/52T (42/52T or 45/52T optional)', value: 'Campagnolo Nuovo Record 1049 double, 170 mm alloy arms, 49/52T (42/52T or 45/52T optional)', id: 1496 },
    { bikeTitle: 'Professional Road Racing Paramount (P13-9)', label: 'Tyres', printed: 'Clément No. 50 sew-up, 27 × 1 in. (Schwinn 68 020)', value: 'Clément No. 50 sew-up, 27 × 1 in. (Schwinn 68 020)', id: 6731 },
  ],
  '1970 Falcon catalogue': [
    // Falcon's parts catalogue p. 10 pairs the 1A with the pictured Giro d'Italia bar.
    { bikeTitle: 'San Remo Model 76', label: 'Stem', printed: 'Cinelli', value: 'Cinelli 1A (early version)', id: 6488 },
  ],
  '1973 Falcon catalogue': [
    { bikeTitle: 'San Remo Model 76', label: 'Brakes', printed: 'Campagnolo', value: 'Campagnolo Record 2040 / 2040/1', id: 573 },
  ],
  '1974 Falcon catalogue': [
    { bikeTitle: 'San Remo Model 76', label: 'Brakes', printed: 'Campagnolo', value: 'Campagnolo Record 2040 / 2040/1', id: 573 },
  ],
  // The catalogue photo caption names the brake; the spec text says CLB.
  '1985 Peugeot catalogue': [
    { bikeTitle: 'PH 10 LS', label: 'Brakes', printed: 'CLB alloy side-pull', value: 'Weinmann 500 side-pull', id: 8636 },
  ],
  // Spread 1 shows the bracketed STRONGLIGHT ring with a star cut-out over the 107 spider.
  'MBK Course et Loisir (1986/87, partial)': [
    { bikeTitle: 'Tri-Delta', label: 'Chainring', printed: 'Stronglight Aero Delta solid outer chainring', value: 'Stronglight Aero Delta solid outer chainring', id: 1319 },
  ],
  '1981 Kalkhoff catalogue': ['Touring 05 S', 'Touring 55 S'].map((bikeTitle) => ({
    bikeTitle, label: 'Saddle', printed: 'Selle Royal', value: 'Selle Royal Sprint', id: null,
  })),
  '1989 De Rosa catalogue': [
    // Both markings are visible on the tyre in the catalogue close-up, p. 5.
    { bikeTitle: '35° Anniversario', label: 'Tyres', printed: 'Vittoria', value: 'Vittoria Corsa CX Squadre Prof', id: 6881 },
  ],
};

// Falcon generic catalogue wording named from the evidence in
// known-catalogs/falcon.md (sister-model text, parts lists and photographs).
const FALCON_NAMED_FITMENTS = [
  ['1973 Falcon catalogue', 'Rear Derailleur', 'Campagnolo Velox rear', 'Campagnolo Velox 2250 rear', 4167, ['Olympic Model 78']],
  ['1973 Falcon catalogue', 'Rear Derailleur', 'Campagnolo Valentino rear', 'Campagnolo Valentino Extra 2170 rear', 4162, ['Model E.C.74']],
  ['1970 Falcon catalogue', 'Brakes', 'Weinmann centre pull', 'Weinmann Vainqueur 999 centre pull', 7929, ['Paragon Sports Model 60', 'Paragon Sports Model 61', 'Black Diamond Model 70', 'Black Diamond Model 71', 'Model 66']],
  ['1970 Falcon catalogue', 'Brakes', 'Weinmann centre pull, quick release', 'Weinmann Vainqueur 999 centre pull, quick release', 7929, ['Olympic Model 78']],
  ['1970 Falcon catalogue', 'Brakes', 'Weinmann Q/R', 'Weinmann Vainqueur 999 centre pull, Q/R', 7929, ['San Remo Model 76']],
  ['1970 Falcon catalogue', 'Crankset', 'Campagnolo cotterless', 'Campagnolo Record Strada 1049 cotterless', 1496, ['San Remo Model 76']],
  ['1970 Falcon catalogue', 'Headset', 'Campagnolo Head Fittings', 'Campagnolo Record Strada 1039 head fittings', 2963, ['San Remo Model 76']],
  ['1970 Falcon catalogue', 'Hubs', 'Campagnolo quick release', 'Campagnolo Record 1035 high flange quick release', 3260, ['San Remo Model 76']],
  ['1970 Falcon catalogue', 'Pedals', 'Quill pattern', 'Campagnolo Record Strada 1037 quill pattern', 3708, ['San Remo Model 76']],
  ['1970 Falcon catalogue', 'Saddle', 'Butt leather on Q.R. seat pillar', 'W.P.B. S.57 butt leather saddle on Q.R. seat pillar', 12904, ['San Remo Model 76']],
  ['1970 Falcon catalogue', 'Tyres', 'Clement tubular', 'Clément Criterium Cotone 12 bis tubular', 8972, ['San Remo Model 76']],
  ['1973 Falcon catalogue', 'Brakes', 'Centre pull', 'Weinmann Vainqueur 999 centre pull', 7929, ['San Remo Model 94']],
  ['1973 Falcon catalogue', 'Brakes', 'Weinmann centre pull', 'Weinmann Vainqueur 999 centre pull', 7929, ['San Remo Model 80', 'Black Diamond Model 70', 'Black Diamond Model 71']],
  ['1973 Falcon catalogue', 'Crankset', 'Cotterless single type', 'Campagnolo Record Pista 1051 cotterless single', 1505, ['San Remo Model 96', 'San Remo Model 98']],
  ['1973 Falcon catalogue', 'Hubs', 'Campagnolo quick release', 'Campagnolo Record 1035 high flange quick release', 3260, ['San Remo Model 76']],
  ['1973 Falcon catalogue', 'Hubs', 'Campagnolo single sided track', 'Campagnolo Record Pista 1036 high flange single sided track', 3270, ['San Remo Model 96', 'San Remo Model 98']],
  ['1973 Falcon catalogue', 'Pedals', 'Campagnolo track pattern', 'Campagnolo Record Pista 1038 track pattern', 3711, ['San Remo Model 96', 'San Remo Model 98']],
  ['1974 Falcon catalogue', 'Brakes', 'Weinmann centre pull', 'Weinmann Vainqueur 999 centre pull', 7929, ['San Remo Model 80', 'Black Diamond Model 70', 'Black Diamond Model 71', 'San Remo Model 94', 'Model 84']],
  ['1974 Falcon catalogue', 'Crankset', 'Cotterless single type', 'Campagnolo Record Pista 1051 cotterless single', 1505, ['San Remo Model 96', 'San Remo Model 98']],
  ['1974 Falcon catalogue', 'Hubs', 'Campagnolo quick release', 'Campagnolo Record 1035 high flange quick release', 3260, ['San Remo Model 76']],
  ['1974 Falcon catalogue', 'Hubs', 'Campagnolo single sided track', 'Campagnolo Record Pista 1036 high flange single sided track', 3270, ['San Remo Model 96', 'San Remo Model 98']],
  ['1974 Falcon catalogue', 'Pedals', 'Campagnolo track pattern', 'Campagnolo Record Pista 1038 track pattern', 3711, ['San Remo Model 96', 'San Remo Model 98']],
  ['1973 Falcon catalogue', 'Brakes', 'Weinmann centre pull with lever 144', 'Weinmann Vainqueur 999 centre pull with lever 144', 7929, ['Olympic Model 78']],
  ['1973 Falcon catalogue', 'Crankset', 'Cotterless', 'Campagnolo Record Strada 1049 cotterless', 1496, ['San Remo Model 76']],
  ['1974 Falcon catalogue', 'Brakes', 'Weinmann centre pull with hooded levers', 'Weinmann Vainqueur 999 centre pull with hooded levers', 7929, ['Model E.C.72']],
  ['1974 Falcon catalogue', 'Crankset', 'Campagnolo cotterless', 'Campagnolo Record Strada 1049 cotterless', 1496, ['San Remo Model 76']],
  ['1978 Falcon catalogue', 'Brakes', 'Alloy centre pull with dual safety levers', 'Weinmann Vainqueur 999 alloy centre pull with dual safety levers', 7929, ['Black Diamond Model 70', 'Black Diamond Model 71']],
  ['1978 Falcon catalogue', 'Brakes', 'Centre pull with Q/R lever and rubber hoods', 'Weinmann Vainqueur 999 centre pull with Q/R lever and rubber hoods', 7929, ['Olympic Model 78', 'Olympic Model 79']],
  ['1978 Falcon catalogue', 'Seatpost', 'Campagnolo seat pillar', 'Campagnolo Record 1044 seat pillar', 5749, ['San Remo Equipe Model 76']],
  ['1986 Falcon catalogue', 'Freewheel', 'Atom 13/21 six speed silver', 'Atom 77 13/21 six speed silver', 2051, ['Strada 12', 'Triathlon Competitor 12', 'Triomphe 12']],
  ['1986 Falcon catalogue', 'Tyres', '700C x 22 Hutchinson white wall', 'Hutchinson HP22 700C x 22 white wall', null, ['Laser', 'Team Equipe', 'Challenger 12', 'Strada 12', 'Triathlon Competitor 12', 'Triomphe 12']],
  ['Falcon Eddy Merckx brochure (c. 1973)', 'Brakes', 'Weinmann centre-pull.', 'Weinmann Vainqueur 999 centre-pull', 7929, ['Eddy Merckx Club Special Model 108', 'Eddy Merckx Club Special Ladies Model 109', 'Eddy Merckx Special Model 110', 'Eddy Merckx Special Ladies Model 111']],
];
for (const [catalogue, label, printed, value, id, bikes] of FALCON_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Peugeot generic catalogue wording: named from recorded evidence (sister
// editions, group tier, maker leaflets, misprints) or unlinked (id null) where
// only a matcher assumption supported the link. See known-catalogs/peugeot.md.
const PEUGEOT_NAMED_FITMENTS = [
  ['1987 Peugeot catalogue', 'Pedals', 'Sakae SP 452, alu, serrated', 'Sakae SP 452, alu, serrated', null, ['VTT 4 L \'Alpine Express\'']],
  ['1974 Peugeot catalogue', 'Front Derailleur', 'Simplex Super LJ', 'Simplex Super LJ A500', 2587, ['PX 10 LE', 'PX 60']],
  ['1974 Peugeot catalogue', 'Handlebars', 'Philippe Dural', 'Philippe Dural', null, ['PX 60']],
  ['1974 Peugeot catalogue', 'Rear Derailleur', 'Simplex Super LJ', 'Simplex Super LJ 5000', 4650, ['PX 10 LE', 'PX 60']],
  // 1974 Dutch p. 14 prints "Competition 53, lichtmetaal ... spieloos"; the 1973 and 1975 PX 10 LE print
  // Competition 93, and Stronglight's No. 53 (9501) is a cottered steel 3-arm crank. Misprint for the 93.
  ['1974 Peugeot catalogue', 'Crankset', 'Stronglight Competition 53, light alloy, 45/52T', 'Stronglight Competition 93, light alloy, 45/52T', 1904, ['PX 10 LE']],
  // Flange not printed and not legible in the p. 14 photo: 3393 large vs 3394 low flange both fit.
  ['1974 Peugeot catalogue', 'Hubs', 'Maillard 700, special forged light alloy, quick release', 'Maillard 700, special forged light alloy, quick release', null, ['PX 10 LE']],
  // No label colour printed (as the 1974-77 Motobecane Grand Record); the PA 60 p. 18 rear-hub close-up
  // shows a large flange with oblong cut-outs, contradicting low-flange 3389.
  ['1974 Peugeot catalogue', 'Hubs', 'Normandy Luxe Competition, quick release', 'Normandy Luxe Competition, quick release', null, ['PA 60', 'PX 60']],
  // Dutch pp. 12–13 specify Simplex quick releases. The 3391 source shows solid axles.
  ['1974 Peugeot catalogue', 'Hubs', 'Normandy high flange, Simplex quick release', 'Normandy high flange, Simplex quick release', null, ['P 10', 'PA 10 E', 'PR 10']],
  ['1975 Peugeot catalogue', 'Front Derailleur', 'Simplex Super LJ', 'Simplex Super LJ A500', 2587, ['PX 10 LE', 'PX 60']],
  ['1975 Peugeot catalogue', 'Handlebars', 'Philippe Dural', 'Philippe Dural', null, ['PX 60']],
  ['1975 Peugeot catalogue', 'Rear Derailleur', 'Simplex Super LJ', 'Simplex Super LJ 5000', 4650, ['PX 10 LE', 'PX 60']],
  // Dutch 1975 pp. 13, 15 and cover; Dutch 1976 p. 3. The 1975 PX 60 cover rules out
  // the low-flange hub, and the pages do not establish the exact hub variants.
  ['1975 Peugeot catalogue', 'Hubs', 'Maillard 700, special forged light alloy, quick release', 'Maillard 700, special forged light alloy, quick release', null, ['PX 10 LE']],
  ['1975 Peugeot catalogue', 'Hubs', 'Normandy Luxe Competition, quick release', 'Normandy Luxe Competition, quick release', null, ['PA 60', 'PX 60']],
  ['1976 Peugeot catalogue', 'Front Derailleur', 'Simplex Super LJ', 'Simplex Super LJ A500', 2587, ['PY 10']],
  ['1976 Peugeot catalogue', 'Handlebars', 'Philippe Dural', 'Philippe Dural', null, ['PX 60']],
  ['1976 Peugeot catalogue', 'Rear Derailleur', 'Simplex Super LJ', 'Simplex Super LJ 5000', 4650, ['PY 10']],
  ['1976 Peugeot catalogue', 'Hubs', 'Normandy Luxe Competition, quick release', 'Normandy Luxe Competition, quick release', null, ['PA 60', 'PX 60']],
  // Rennräder scan 5 specifies Maillard Competition hubs and a Normandy freewheel.
  // The high-flange hub's label colour cannot be read.
  ['1977 Peugeot (DE) catalogue', 'Hubs', 'High flange, Maillard Normandy, dural, quick release (Simplex or Maillard)', 'High flange, Maillard Competition, dural, quick release (Simplex or Maillard)', null, ['PS 10/E', 'PSN 10/E']],
  ['1977 Peugeot (DE) catalogue', 'Hubs', 'High flange, Maillard Competition, dural, quick release (Simplex or Maillard)', 'High flange, Maillard Competition, dural, quick release (Simplex or Maillard)', null, ['PS 10/E', 'PSN 10/E']],
  ['1977 Peugeot (DE) catalogue', 'Seatpost', 'San Marco, dural, 26.6mm', 'San Marco, dural, 26.6mm', null, ['PS 10/E', 'PSN 10/E']],
  ['1977 Peugeot (DE) catalogue', 'Freewheel', 'Maillard Normandy 5-speed, 14-17-19-21-24T', 'Maillard Normandy 5-speed, 14-17-19-21-24T', null, ['PR 60/L']],
  ['1978 Peugeot catalogue', 'Seatpost', 'San Marco, lightweight', 'San Marco, lightweight', null, ['PS 10', 'PSN 10']],
  ['1978 Peugeot catalogue', 'Pedals', 'Lyotard 136 Race with toe clips and straps', 'Lyotard 136 Race with reflector and Christophe toe clips and straps', 12956, ['PA 10 LE', 'PAN 10 LE', 'PA 60', 'PR 60 Gentleman']],
  ['1979 Peugeot catalogue', 'Freewheel', 'Maillard 6-speed 13-14-15-17-19-21', 'Maillard 700 6-speed 13-14-15-17-19-21', 2123, ['PX 10 C']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Atax course, dural', 'Atax Philippe Franco Belge 354 course, dural', 2901, ['PX 10 C']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Course', 'Course', null, ['PBN 10 Course']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Course type', 'Course type', null, ['P 60 M', 'PX 8 M Sport Hommes', 'PL 8 M 5 V', 'PL 8 M 10 V', 'PH 8 M 5 V', 'PH 8 M 10 V']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Course type, dural', 'Course type, dural', null, ['PK 60 Gentlemen']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Course, dural', 'Course, dural', null, ['PK 10 Competition', 'PKN 10', 'PKN 13', 'PF 10 Competition']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Course, dural', 'Atax Franco Italia 352 course, dural', 2897, ['PFN 10']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Dural course', 'Dural course', null, ['PY 10 CP Prestige Peugeot', 'PY 10 LC Super Competition', 'PV 10 Super Competition', 'PS 10 L Competition']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Dural course', 'Atax Franco Italia 352 dural course', 2897, ['PSN 10']],
  ['1979 Peugeot catalogue', 'Handlebars', 'Steel course', 'Steel course', null, ['H 10']],
  ['1979 Peugeot catalogue', 'Hubs', 'Maillard dural large flange quick release', 'Maillard dural large flange quick release', null, ['PK 60 Gentlemen']],
  ['1979 Peugeot catalogue', 'Hubs', 'Maillard large flange quick release', 'Maillard large flange quick release', null, ['P 60 M', 'P 65 M', 'PX 8 M Sport Hommes', 'PX 50 M Randonneurs']],
  ['1979 Peugeot catalogue', 'Rims', 'Super Champion 700C dural', 'Super Champion 700C dural', null, ['PY 10 CP Prestige Peugeot', 'PY 10 LC Super Competition']],
  ['1980 Peugeot (NL) catalogue', 'Brake Levers', 'Mafac Dural Promotion', 'Mafac Course 130, dural Promotion', 355, ['PBN 10']],
  ['1980 Peugeot (NL) catalogue', 'Handlebars', 'Atax race bend, 420 mm', 'Atax Philippe Franco Belge 354 race bend, 420 mm', 2901, ['PX 18 MC']],
  ['1980 Peugeot (NL) catalogue', 'Handlebars', 'Atax race bend, 420 mm', 'Atax race bend, 420 mm', null, ['PL 8 M']],
  ['1980 Peugeot (NL) catalogue', 'Shifters', 'Simplex SLJ', 'Simplex SLJ', null, ['PY 10 LC']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Atax course dural', 'Atax course dural', null, ['PX 10 S']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course', 'Course', null, ['PV 10', 'PK 10', 'PKN 13', 'PF 10', 'PBN 10']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course', 'Atax Franco Italia 352 course', 2897, ['PKN 10', 'PFN 10']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course dural', 'Course dural', null, ['P60M']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course type', 'Course type', null, ['PF 60', 'PL 8 M-5v', 'PH 8 M-5v', 'PH 8 M', 'H 8 Helium']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course type', 'Atax Philippe Franco Belge 354 course type', 2901, ['PX 8 M', 'PL 8 M']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course type, dural', 'Course type, dural', null, ['PF 65']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Course, steel bend', 'Course, steel bend', null, ['PH 10']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Helvetia type', 'Helvetia type', null, ['PL 18 M', 'PH 18 M']],
  ['1980 Peugeot catalogue', 'Handlebars', 'Sport, Helvetia type', 'Sport, Helvetia type', null, ['PX 18 M']],
  ['1980 Peugeot catalogue', 'Rims', 'Super Champion dural 700C tubular', 'Super Champion dural 700C tubular', null, ['PY 10 S']],
  ['1980 Peugeot catalogue', 'Rims', 'Super Champion dural, 32 hole, stainless spokes', 'Super Champion dural, 32 hole, stainless spokes', null, ['PRO 10']],
  ['1980 Peugeot catalogue', 'Seatpost', 'Spidel fluted dural', 'Spidel SLJ 4164 fluted dural', 5905, ['PRO 10']],
  ['1981 Peugeot (CH) catalogue', 'Front Derailleur', 'Simplex Spidel', 'Spidel SLJ A522', 7283, ['PY 10 S']],
  ['1981 Peugeot (CH) catalogue', 'Rear Derailleur', 'Simplex Spidel', 'Spidel SLJ 5500 CP', 7309, ['PY 10 S']],
  ['1981 Peugeot catalogue', 'Brakes', 'Mafac cantilevers front, Maillard drum rear', 'MAFAC Cyclo-Tandem cantilevers front, Maillard drum rear', 845, ['TH 8', 'TM 8']],
  ['1981 Peugeot catalogue', 'Handlebars', 'Course', 'Course', null, ['PH 10', 'PH 8 S', 'PH 8 M', 'PH 8 M 5V', 'PH 15']],
  ['1981 Peugeot catalogue', 'Handlebars', 'Course', 'Atax Philippe Franco Belge 354 course', 2901, ['PX 8 M', 'PL 8 M']],
  ['1981 Peugeot catalogue', 'Handlebars', 'Course dural', 'Course dural', null, ['PF 60', 'P 60 M', 'PF 65', 'P 65 M']],
  ['1981 Peugeot catalogue', 'Handlebars', 'Helvetia', 'Helvetia', null, ['PX 18 M', 'PL 18 M', 'PH 18 M']],
  ['1981 Peugeot catalogue', 'Pedals', 'Spidel 700', 'Spidel 700', null, ['PRO 10', 'PY 10 S']],
  ['1981 Peugeot catalogue', 'Rear Derailleur', 'Spidel SLJ', 'Spidel SLJ 5500 CP', 7309, ['PRO 10', 'PY 10 S']],
  ['1981 Peugeot catalogue', 'Seatpost', 'Spidel fluted', 'Spidel SLJ 4164 fluted', 5905, ['PRO 10', 'PY 10 S']],
  // Standard equipment on printed pp. 3–5 and 12–13. The priced upgrades on
  // pp. 3–6 distinguish Record from Nuovo Record and Prestige from Criterium.
  // The 1975 T3 price-list key gives the hub maker and gear count only.
  ['Gazelle general catalogue (NL, 1975)', 'Hubs', 'Sturmey-Archer three-speed rear hub', 'Sturmey-Archer three-speed rear hub', null, ['Tandem (T3)']],
  [GAZELLE_TRADE_1971, 'Brakes', 'Universal 51', 'Universal Extra Mod. 51', 1080, ['E.1', 'E.2', 'AE2 Campagnolo']],
  [GAZELLE_TRADE_1971, 'Rims', 'Super Champion Professional', 'Super Champion 302 Professional', 9581, ['E.1', 'E.2']],
  [GAZELLE_TRADE_1971, 'Crankset', 'Stronglight 49D', 'Stronglight 49D', 1895, ['E.2']],
  [GAZELLE_TRADE_1971, 'Crankset', 'Stronglight No. 55, steel', 'Stronglight Competition No. 55, steel', 1899, ['F.2']],
  [GAZELLE_TRADE_1971, 'Crankset', 'Stronglight 49 D crank arms', 'Stronglight 49D crank arms', 1895, ['Crossfiets M.2']],
  [GAZELLE_TRADE_1971, 'Pedals', 'Lyotard No. 36', 'Lyotard No. 36', 3808, ['F.1', 'F.2']],
  [GAZELLE_TRADE_1971, 'Hubs', 'Zeus high-flange track, 36-hole', 'Zeus Pista high-flange track, 36-hole', 3652, ['Baanfiets H']],
  [GAZELLE_TRADE_1971, 'Rear Derailleur', 'Campagnolo Record', 'Campagnolo Record', null, ['AE2 Campagnolo']],
  [GAZELLE_TRADE_1971, 'Front Derailleur', 'Simplex Prestige', 'Simplex Prestige', null, ['F.2']],
  [GAZELLE_TRADE_1971, 'Rear Derailleur', 'Simplex Prestige', 'Simplex Prestige', null, ['F.2']],
  [GAZELLE_TRADE_1971, 'Crankset', 'Zeus Pista', 'Zeus Pista', null, ['Baanfiets H']],
  // The same booklet lists the black 260 g Criterium separately from Seta (p. 7).
  [GAZELLE_TRADE_1971, 'Tyres', 'Clement Criterium tubulars', 'Clement Criterium Cotone tubulars, black, 260 g', 8972, ['AE2 Campagnolo']],
  [GAZELLE_TRADE_1971, 'Tyres', 'Clement Criterium tubulars; optional 28 × 1 5/8 × 1 1/8 in. sprint tyres', 'Clement Criterium Cotone tubulars, black, 260 g; optional 28 × 1 5/8 × 1 1/8 in. sprint tyres', 8972, ['AE2 Zeus']],
  // Retail pp. 2, 5 and 6. Both E models also have a separately priced steel build.
  [GAZELLE_RETAIL_1972, 'Brakes', 'Universal 51', 'Universal Extra Mod. 51', 1080, ['E.1', 'E.1 (steel crankset)', 'E.2', 'E.2 (steel crankset)', 'AE2 Campagnolo']],
  [GAZELLE_RETAIL_1972, 'Rims', 'Super Champion Professional', 'Super Champion 302 Professional', 9581, ['E.1', 'E.1 (steel crankset)', 'E.2', 'E.2 (steel crankset)']],
  [GAZELLE_RETAIL_1972, 'Crankset', 'Stronglight 49D', 'Stronglight 49D', 1895, ['E.2']],
  [GAZELLE_RETAIL_1972, 'Crankset', 'Stronglight 49 D crank arms', 'Stronglight 49D crank arms', 1895, ['Crossfiets M.2']],
  [GAZELLE_RETAIL_1972, 'Hubs', 'Zeus high-flange track, 36-hole', 'Zeus Pista high-flange track, 36-hole', 3652, ['Baanfiets H']],
  [GAZELLE_RETAIL_1972, 'Rear Derailleur', 'Campagnolo Record', 'Campagnolo Record', null, ['AE2 Campagnolo']],
  [GAZELLE_RETAIL_1972, 'Crankset', 'Zeus Pista', 'Zeus Pista', null, ['Baanfiets H']],
  // February 1973, printed p. 2. E.2 inherits the E.1 brakes and rims.
  [GAZELLE_RETAIL_1973, 'Brakes', 'Universal 51', 'Universal Extra Mod. 51', 1080, ['E.1', 'E.1 (steel crankset)', 'E.2', 'E.2 (steel crankset)', 'AE2 Campagnolo']],
  [GAZELLE_RETAIL_1973, 'Rims', 'Super Champion Professional', 'Super Champion 302 Professional', 9581, ['E.1', 'E.1 (steel crankset)', 'E.2', 'E.2 (steel crankset)']],
  [GAZELLE_RETAIL_1973, 'Crankset', 'Stronglight 49D', 'Stronglight 49D', 1895, ['E.2']],
  [GAZELLE_RETAIL_1973, 'Rear Derailleur', 'Campagnolo Record', 'Campagnolo Record', null, ['AE2 Campagnolo']],
  ['Gazelle general price list No. 59 (NL, April 1982)', 'Rear Derailleur', 'SunTour VX', 'SunTour Road VX RD-2200', 4774, ['Tour de l’Avenir', 'Sprinter Race']],
  ['Gazelle general price list No. 59 (NL, April 1982)', 'Rear Derailleur', 'SunTour Volante', 'SunTour Volante RD-2600', 4708, ['Tour Vitesse', 'Tour d’Italia', 'Tour de France Race']],
  ['1982 Peugeot (NL) catalogue', 'Brake Levers', 'Mafac Dural Promotion', 'Mafac Course 130, dural Promotion', 355, ['PBN 10']],
  ['1982 Peugeot (NL) catalogue', 'Hubs', 'Maillard Normandy dural high flange, quick release', 'Maillard Normandy dural high flange, quick release', null, ['PX 18 MC']],
  ['1982 Peugeot (NL) catalogue', 'Handlebars', 'Aluminium race bend, cables routed through the bar', 'Aluminium race bend, cables routed through the bar', null, ['PH 12']],
  ['1982 Peugeot (NL) catalogue', 'Handlebars', 'Atax race bend, 420 mm', 'Atax Philippe Franco Belge 354 race bend, 420 mm', 2901, ['PX 8 M', 'PL 8 M']],
  ['1982 Peugeot (NL) catalogue', 'Handlebars', 'Atax race bend, 420 mm', 'Atax race bend, 420 mm', null, ['PX 18 MC']],
  ['1982 Peugeot catalogue', 'Handlebars', 'Course dural', 'Course dural', null, ['PF 60', 'PF 65']],
  ['1982 Peugeot catalogue', 'Handlebars', 'Course type', 'Course type', null, ['PH 8 S', 'PH 8 M', 'PH 8M 5V', 'P 8', 'PH 15']],
  ['1982 Peugeot catalogue', 'Headset', 'Spidel 57', 'Spidel S7', 3123, ['PY 10 S']],
  ['1982 Peugeot catalogue', 'Rear Derailleur', 'Spidel SLJ', 'Spidel SLJ 5500 CP', 7309, ['PRO 10']],
  ['1982 Peugeot catalogue', 'Seatpost', 'Simplex aluminium', 'Simplex SX 1500 aluminium', 5901, ['PX 10 DU']],
  ['1983 Peugeot (NL) catalogue', 'Handlebars', 'Aluminium race bend', 'Atax Philippe Franco Belge 354 aluminium race bend', 2901, ['PX 8 M', 'PX 18 MC']],
  ['1983 Peugeot (NL) catalogue', 'Handlebars', 'Aluminium race, Bike Ribbon tape', 'Aluminium race, Bike Ribbon tape', null, ['PSVN 10']],
  ['1983 Peugeot catalogue', 'Brakes', 'Weinmann centre-pull, quick release', 'Weinmann centre-pull, quick release', null, ['UO 9 Super Sport']],
  ['1984 Peugeot (GB) catalogue', 'Seatpost', 'SunTour alloy pillar and clamp', 'SunTour SP-2000 XC alloy pillar and clamp', 5935, ['MB 2 Canyon Express']],
  ['1984 Peugeot catalogue', 'Handlebars', 'Course dural', 'Course dural', null, ['PX 50 S']],
  ['1984 Peugeot catalogue', 'Handlebars', 'Course type', 'Course type', null, ['PH 8 S', 'PH 8 M', 'P 8 L']],
  ['1984 Peugeot catalogue', 'Seatpost', 'Simplex aluminium', 'Simplex SLJ 6164 aluminium', 5904, ['PRO 10', 'PY 10 LS']],
  ['1984 Peugeot catalogue', 'Seatpost', 'Simplex aluminium', 'Simplex SX 1500 aluminium', 5901, ['PX 10 DU']],
  ['1984 Peugeot catalogue', 'Handlebars', 'Helvetia type', 'Helvetia type', null, ['PH 18 M']],
  ['1984 Peugeot catalogue', 'Seatpost', 'Simplex dural', 'Simplex SLJ 6164 dural', 5904, ['PY 10 FC']],
  ['1985 Peugeot catalogue', 'Handlebars', 'Course type', 'Course type', null, ['PH 8 M', 'P 8 L']],
  ['1985 Peugeot catalogue', 'Handlebars', 'Helvetia type', 'Helvetia type', null, ['PH 18 M']],
  ['1985 Peugeot catalogue', 'Seatpost', 'Simplex alloy, expander binder', 'Simplex SLJ 6164 alloy, expander binder', 5904, ['PY 10 FC', 'PRO 10']],
  // Galibier p. 6 names 200 Deluxe. The spec table supplies the gearing.
  ['1986 Peugeot (US) catalogue', 'Crankset', 'Stronglight 200, 42 x 52', 'Stronglight 200, 42 x 52', 1889, ['PGN 10 Galibier']],
  ['1986 Peugeot (US) catalogue', 'Front Derailleur', 'Huret Eco S, satin finish', 'Sachs Huret Club AS (Eco S set), satin finish', 8489, ['P 4 Corbier', 'P 14 Corbier']],
  ['1986 Peugeot catalogue', 'Headset', 'Shimano B 10', 'Stronglight B10', 3114, ['PSV 10 M']],
  ['1987 Peugeot (US) catalogue', 'Front Derailleur', 'Huret ECO 5', 'Sachs Huret Club AS (Eco S set)', 8489, ['P4 Corbier', 'P14 Corbier']],
  ['1987 Peugeot (US) catalogue', 'Front Derailleur', 'Shimano Z501, stem shifters', 'Shimano FD-Z202 Z-Series (Z501 group), stem shifters', 2542, ['P8 Avoriaz']],
  ['1989 Peugeot (FR) catalogue', 'Freewheel', 'Shimano 7-speed cassette 13x24', 'Shimano 600 Ultegra CS-6400-7 7-speed cassette 13x24', 1199, ['C 531 SB Z \'Galibier\'']],
  ['1989 Peugeot (FR) catalogue', 'Shifters', 'Campagnolo Athena synchro', 'Campagnolo Syncro II (Athena) down-tube levers', 5971, ['C SLX CB Z \'Dolomites\'']],
  ['1989 Peugeot (FR) catalogue', 'Shifters', 'Sachs-Huret Rival, white, indexed', 'Sachs Huret Rival ARIS Classic 3000, white, indexed', 6108, ['PHE 20 Z \'Mont-Blanc\'']],
  ['1989 Peugeot (FR) catalogue', 'Shifters', 'Simplex, indexed', 'Simplex SX Index', 7361, ['P 513 B Z \'Vanoise\'', 'P 501 B Z \'Ventoux\'', 'PE 15 B Z \'Cannes\'', 'PE 15 Z \'Cassis\'']],
  ['1989 Peugeot (FR) catalogue', 'Shifters', 'Simplex, white, indexed', 'Simplex SX Index, white', 7361, ['PE 13 D Z \'Saint-Bernard\'', 'PE 10 D Z \'Aubisque\'', 'PE 153 Z \'Monaco\'']],
  ['1989 Peugeot catalogue', 'Brakes', 'CLB 47-60, white', 'CLB GL 47-60, white', 612, ['Mont Blanc']],
];
for (const [catalogue, label, printed, value, id, bikes] of PEUGEOT_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Raleigh generic catalogue wording: named from recorded evidence (sister
// editions, group and year, track context) or unlinked (id null) where the
// part is ambiguous. See known-catalogs/raleigh.md.
const RALEIGH_NAMED_FITMENTS = [
  ['1970 Raleigh catalogue', 'Crankset', 'Campagnolo 44/52T', 'Campagnolo Record 1049 44/52T', 1496, ['Professional Mk II DL 180', 'International DL 170']],
  ['1971 Raleigh catalogue', 'Brakes', 'Weinmann Center pull No. 144', 'Weinmann Vainqueur 999 center pull No. 144', 7929, ['Record DL 130']],
  ['1971 Raleigh catalogue', 'Crankset', 'Campagnolo 44/52T', 'Campagnolo Record 1049 44/52T', 1496, ['Professional Mk III DL 180', 'International DL 170']],
  ['1971 Raleigh catalogue', 'Seatpost', 'Campagnolo 27.2mm', 'Campagnolo Record 1044 27.2mm', 5749, ['Professional Mk III DL 180']],
  ['1971 Raleigh catalogue', 'Seatpost', 'Campagnolo 27.2mm', 'Campagnolo 27.2mm', null, ['International DL 170']],
  ['1971 Raleigh catalogue', 'Saddle', 'Brooks Professional', 'Brooks Professional', null, ['International DL 170']],
  ['1972 Raleigh catalogue', 'Brakes', 'Weinmann Center Pull', 'Weinmann Vainqueur 999 center pull', 7929, ['Record DL 130']],
  ['1972 Raleigh catalogue', 'Crankset', 'Campagnolo 44/52T', 'Campagnolo Record 1049 44/52T', 1496, ['Professional Mk IV DL 180', 'International DL 170']],
  ['1972 Raleigh catalogue', 'Stem', 'Alloy TTT', '3ttt Record Pista (ARP2) alloy', 6420, ['Professional Track DL 175']],
  ['1973 Raleigh catalogue', 'Crankset', 'Campagnolo 44/52T', 'Campagnolo Record 1049 44/52T', 1496, ['Professional Mk IV DL 180', 'International DL 170']],
  ['1973 Raleigh catalogue', 'Freewheel', 'Campagnolo 15T', 'Campagnolo 763 steel sprocket 15T', 6380, ['Professional Track DL 175']],
  ['1973 Raleigh catalogue', 'Rims', 'Weinmann Narrow Alloy High Pressure', 'Weinmann Narrow Alloy High Pressure', null, ['Gran Sport DL 160']],
  ['1973 Raleigh catalogue', 'Stem', 'T.T.T. 110 M.M.', '3ttt Record Pista (ARP2) 110 mm', 6420, ['Professional Track DL 175']],
  ['1974 Raleigh catalogue', 'Brakes', 'Weinmann Center Pull with Extension Levers', 'Weinmann Vainqueur 999 center pull with Extension Levers', 7929, ['Grand Prix DL 115 & DL 115L', 'Record DL 130 & DL 130L']],
  ['1974 Raleigh catalogue', 'Brakes', 'Weinmann Center Pull with Lightened Q/R Levers', 'Weinmann Vainqueur 999 center pull with Lightened Q/R Levers', 7929, ['International DL 170', 'Competition Mk II DL 165']],
  ['1974 Raleigh catalogue', 'Brakes', 'Weinmann Center Pull with Q/R Levers', 'Weinmann Vainqueur 999 center pull with Q/R Levers', 7929, ['Gran Sport DL 160', 'Super Course Mk II DL 100 & DL 100L']],
  ['1974 Raleigh catalogue', 'Crankset', 'Campagnolo Cotterless', 'Campagnolo Record 1049 Cotterless', 1496, ['Professional Mk IV DL 180']],
  ['1974 Raleigh catalogue', 'Crankset', 'Campagnolo Cotterless Alloy', 'Campagnolo Record 1049 Cotterless Alloy', 1496, ['International DL 170']],
  ['1974 Raleigh catalogue', 'Freewheel', 'Campagnolo 15T x 1/8" Fixed', 'Campagnolo 763 steel sprocket 15T x 1/8" Fixed', 6380, ['Professional Track DL 175']],
  ['1974 Raleigh catalogue', 'Seatpost', 'Campagnolo Alloy', 'Campagnolo Record 1044 Alloy', 5749, ['Professional Track DL 175', 'Professional Mk IV DL 180', 'International DL 170']],
  ['1975 Raleigh catalogue', 'Freewheel', 'Campagnolo 15 Tooth Fixed', 'Campagnolo 763 steel sprocket 15 Tooth Fixed', 6380, ['Professional Track DL 175']],
  ['1975 Raleigh catalogue', 'Handlebars', 'TTT Track Bend', '3ttt Record Competizione Track Bend', 2753, ['Professional Track DL 175']],
  ['1975 Raleigh catalogue', 'Seatpost', 'Campagnolo Alloy', 'Campagnolo Record 1044 Alloy', 5749, ['Professional Track DL 175', 'Professional Mk IV DL 180', 'International DL 170']],
  ['1976 Raleigh catalogue', 'Freewheel', 'Campagnolo 15 Tooth Fixed', 'Campagnolo 763 steel sprocket 15 Tooth Fixed', 6380, ['Professional Track DL 175']],
  ['1976 Raleigh catalogue', 'Handlebars', 'TTT Track Bend', '3ttt Record Competizione Track Bend', 2753, ['Professional Track DL 175']],
  ['1976 Raleigh catalogue', 'Seatpost', 'Campagnolo Alloy', 'Campagnolo Record 1044 Alloy', 5749, ['Professional Track DL 175', 'Professional Mk IV DL 180', 'International DL 170']],
  ['1977 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann forged alloy centerpull with extension levers', 'Raleigh/Weinmann Vainqueur 999 forged alloy centerpull with extension levers', 7929, ['Record Limited']],
  ['1977 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann forged alloy centerpull with quick release levers', 'Raleigh/Weinmann Vainqueur 999 forged alloy centerpull with quick release levers', 7929, ['Grand Prix']],
  ['1977 Raleigh catalogue', 'Front Derailleur', 'Campagnolo Gran Sport alloy', 'Campagnolo Gran Sport 2050 alloy', 2316, ['Competition GS']],
  ['1977 Raleigh catalogue', 'Pedals', 'Campagnolo alloy with reflector', 'Campagnolo Gran Sport 3700 alloy with reflector', 3688, ['Competition GS']],
  ['1978 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann alloy center pull with Q.R. and extension levers', 'Raleigh/Weinmann Vainqueur 999 alloy center pull with Q.R. and extension levers', 7929, ['Super Grand Prix', 'Grand Prix']],
  ['1978 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann alloy centerpull with extension levers', 'Raleigh/Weinmann Vainqueur 999 alloy centerpull with extension levers', 7929, ['Record Ace', 'Record FFS/PPS']],
  ['1979 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann alloy centerpull with Q.R. and extension levers', 'Raleigh/Weinmann Vainqueur 999 alloy centerpull with Q.R. and extension levers', 7929, ['Grand Prix']],
  ['1979 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann alloy centerpull with extension levers', 'Raleigh/Weinmann Vainqueur 999 alloy centerpull with extension levers', 7929, ['Record Ace']],
  ['1980 Raleigh catalogue', 'Brakes', 'Raleigh/Weinmann alloy centerpull with Q.R. and extension levers', 'Raleigh/Weinmann Vainqueur 999 alloy centerpull with Q.R. and extension levers', 7929, ['Super Grand Prix', 'Grand Prix']],
  ['1980 Raleigh catalogue', 'Rims', 'Mavic Professional with reinforcing ferrules', 'Mavic Montlhéry Pro with reinforcing ferrules', 5092, ['Professional Mk V']],
  ['1981 Raleigh catalogue', 'Front Derailleur', 'Shimano 600 EX', 'Shimano 600EX Arabesque FD-6200', 2480, ['Criterium (12)']],
  ['1981 Raleigh catalogue', 'Rear Derailleur', 'Shimano 600 EX', 'Shimano 600EX Arabesque RD-6200 short cage', 4468, ['Criterium (12)']],
  ['1981 Raleigh catalogue', 'Rims', 'Weinmann 700C narrow section', 'Weinmann 700C narrow section', null, ['Super Course', 'Competition GS']],
  ['1981 Raleigh catalogue', 'Seatpost', 'Campagnolo Strada', 'Campagnolo Record 1044 Strada', 5749, ['Professional']],
  ['1982 Raleigh catalogue', 'Handlebars', 'Cinelli alloy bend', 'Cinelli 65 Criterium alloy bend', 2804, ['Team Replica 12', 'Gran Sport 12']],
  ['1982 Raleigh catalogue', 'Rims', 'Weinmann concave section alloy', 'Weinmann A124 concave section alloy', 7776, ['Gran Sport 12']],
  ['1982 Raleigh catalogue', 'Stem', 'Cinelli alloy', 'Cinelli 1A alloy', 6489, ['Team Replica 12', 'Gran Sport 12']],
  // The Spring 1982 technical table supplies the ratios omitted by the prose.
  ['1982 Raleigh catalogue', 'Freewheel', 'Sun Tour Ultra 6', 'Sun Tour Ultra 6 Silver 14-16-18-21-24-28 Teeth', 7812, ['Record Ace 12']],
  ['1982 Raleigh catalogue', 'Freewheel', 'Sun Tour Ultra 6', 'Sun Tour Ultra 6 Silver 13-14-15-17-19-21 Teeth', 2240, ['Competition 12']],
  ['1982 Raleigh catalogue', 'Freewheel', 'Sun Tour Ultra 6', 'Sun Tour Ultra 6 Silver 13-14-15-18-21-24 Teeth', 2240, ['Clubman 12', 'Rapide 12']],
  ['1983 Raleigh catalogue', 'Freewheel', 'Sun Tour Wide Ratio 14-18-23-30-34T', 'SunTour Perfect wide ratio 14-18-23-30-34T', 2245, ['Royale 10', 'Royal 10']],
  ['1983 Raleigh catalogue', 'Seatpost', 'Campagnolo Strada', 'Campagnolo Record 1044 Strada', 5749, ['Team Replica 12']],
  ['1984 Raleigh catalogue', 'Front Derailleur', 'Huret ECO-S', 'Sachs Huret Club AS (Eco S set)', 8489, ['Stratos 10', 'Medale 5 & 10']],
  ['1984 Raleigh catalogue', 'Rims', 'Weinmann Concave Section Eyeletted Alloy', 'Weinmann A124 Concave Section Eyeletted Alloy', 7776, ['Sirocco 12', 'Classic 15', 'Record Ace 12']],
  ['1984 Raleigh catalogue', 'Rims', 'Weinmann High Strength Narrow Section Eyeletted Alloy', 'Weinmann High Strength Narrow Section Eyeletted Alloy', null, ['Competition 12', 'Corsa 12']],
  ['1984 Raleigh catalogue', 'Seatpost', 'Campagnolo Strada', 'Campagnolo Record 1044 Strada', 5749, ['Team Replica 12']],
  // Raleigh prints HR. The Teton needs 34T capacity, above the Honor's 30T rating (SunTour No. 62, p. 29).
  ['1985 Raleigh catalogue', 'Rear Derailleur', 'SunTour HR', 'SunTour HR', null, ['Teton']],
  ['1985 Raleigh catalogue', 'Pedals', 'Nylon blend bear trap SR SP-518', 'Nylon blend bear trap SR SP-518', 13144, ['Teton']],
  ['1985 Raleigh catalogue', 'Brake Levers', 'Shimano Z-levers with gum hoods', 'Shimano BL-Z306 Z-levers with gum hoods', 410, ['Portage']],
  ['1985 Raleigh catalogue', 'Headset', 'Tange sealed headset', 'Tange Levin MTB-225 sealed headset', 3154, ['Portage']],
  ['1986 Raleigh catalogue', 'Brakes', 'Shimano 600', 'Shimano 600', null, ['Competition']],
  // 1986 SR codes attested in bike catalogues (known-catalogs/raleigh.md).
  ['1986 Raleigh catalogue', 'Crankset', 'SR SAC 100 forged alloy 52/40 x 170mm', 'SR SAC 100 forged alloy 52/40 x 170mm', null, ['Supercourse']],
  ['1986 Raleigh catalogue', 'Crankset', 'SR SAC 100 one piece alloy, alloy rings, 170mm, 52/40', 'SR SAC 100 one piece alloy, alloy rings, 170mm, 52/40', null, ['Technium 480 USA']],
  ['1986 Raleigh catalogue', 'Crankset', 'SR SAC T310, 48/38/28, 170mm', 'SR SAC T310, 48/38/28, 170mm', null, ['Teton']],
  ['1986 Raleigh catalogue', 'Crankset', 'SR FXC T310 forged alloy', 'SR FXC T310 forged alloy', 12907, ['Kodiak']],
  ['1986 Raleigh catalogue', 'Pedals', 'SR SP 518, bear trap', 'SR SP 518, bear trap', 13144, ['Teton']],
  ['1986 Raleigh catalogue', 'Pedals', 'SR SP 452 alloy bear trap', 'SR SP 452 alloy bear trap', null, ['Seneca']],
  ['1986 Raleigh catalogue', 'Crankset', 'Shimano 600 52/42 170mm', 'Shimano 600EX FC-6207 52/42 170mm', 1798, ['Competition']],
  ['1986 Raleigh catalogue', 'Front Derailleur', 'Shimano 600', 'Shimano 600EX FD-6207', 2481, ['Competition']],
  ['1986 Raleigh catalogue', 'Headset', 'Hatta steel CP sealed', 'Hatta steel CP sealed', null, ['Seneca', 'Teton']],
  ['1986 Raleigh catalogue', 'Headset', 'Shimano 600 alloy', 'Shimano 600EX HP-6207 alloy', 3090, ['Prestige', 'Competition']],
  ['1986 Raleigh catalogue', 'Hubs', 'Shimano 600', 'Shimano 600EX HB-6207', 7551, ['Competition']],
  ['1986 Raleigh catalogue', 'Pedals', 'Shimano 600', 'Shimano 600EX PD-6207', 3961, ['Competition']],
  ['1986 Raleigh catalogue', 'Rear Derailleur', 'Shimano 600', 'Shimano 600EX RD-6207', 4470, ['Competition']],
  ['1986 Raleigh catalogue', 'Shifters', 'Shimano 600', 'Shimano 600EX SL-6207', 6148, ['Competition']],
  ['1987 Raleigh catalogue', 'Front Derailleur', 'Shimano 600 EX', 'Shimano 600EX FD-6207', 2481, ['Road Ace 12']],
  ['1987 Raleigh catalogue', 'Rear Derailleur', 'Shimano 600 EX', 'Shimano 600EX RD-6208 SIS', 4471, ['Road Ace 12']],
  ['1988 Raleigh catalogue', 'Crankset', 'Shimano Biopace 48/38/28', 'Shimano Deore FC-MT60 Biopace 48/38/28', 1809, ['Avanti']],
  // 1983 Racers pp. 12 and 15 specify single rings on the five-speed builds.
  ['1983 Raleigh catalogue', 'Front Derailleur', 'Huret Eco', 'Huret Eco (10-speed only)', null, ['Medale 5 & 10 Mens', 'Wisp 5 & 10']],
  ['1988 Raleigh catalogue', 'Freewheel', '7 speed, 12-21 Cassette', 'Shimano 600 Ultegra CS-6400-7 7 speed, 12-21 Cassette', 1199, ['Road Ace Select']],
  ['1989 Raleigh catalogue', 'Crankset', 'Shimano Biopace 48/38/28', 'Shimano Exage Trail FC-M350 Biopace 48/38/28', 7195, ['Touriste']],
  ['1989 Raleigh catalogue', 'Freewheel', 'Cassette 7 speed 12-21t', 'Shimano 600 Ultegra CS-6400-7 cassette 7 speed 12-21t', 1199, ['Road Ace Select']],
  ['1989 Raleigh catalogue', 'Freewheel', 'Cassette 7 speed 13-24t', 'Shimano Santé CS-5000 cassette 7 speed 13-24t', 7562, ['Record Ace Moderne']],
  ['1989 Raleigh catalogue', 'Freewheel', 'Cassette 7 speed Hyperglide 13-30t', 'Shimano Deore XT-II CS-M732 cassette 7 speed Hyperglide 13-30t', 7641, ['Avanti']],
  ['1989 Raleigh catalogue', 'Freewheel', 'Cassette 7 speed Hyperglide 13-30t', 'Shimano Mountain LX CS-MT62 cassette 7 speed Hyperglide 13-30t', 7630, ['Appalachian', 'Ozark']],
  ['1989 Raleigh catalogue', 'Hubs', 'Shimano Q/R front', 'Shimano Q/R front', null, ['Touriste']],
  ['1989 Raleigh catalogue', 'Hubs', 'Shimano alloy Q/R', 'Shimano alloy Q/R', null, ['Strada']],
  ['1989 Raleigh catalogue', 'Hubs', 'Shimano alloy, front Q/R', 'Shimano alloy, front Q/R', null, ['Chinook']],
];
for (const [catalogue, label, printed, value, id, bikes] of RALEIGH_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Motobecane generic wording: named from group evidence or unlinked where
// the variant is ambiguous. See known-catalogs/motobecane.md.
const MOTOBECANE_NAMED_FITMENTS = [
  // US 1980 p. 7 identifies the brake set code and derailleur family.
  // The portrait leaves the caliper, cage and rivet versions unresolved.
  ['1980 Motobecane (US) catalogue', 'Brakes', 'Campagnolo Super Record4061, hidden nuts', 'Campagnolo Super Record4061, hidden nuts', null, ['Team Champion']],
  ['1980 Motobecane (US) catalogue', 'Front Derailleur', 'Campagnolo Nuovo Record', 'Campagnolo Nuovo Record', null, ['Team Champion']],
  ['1980 Motobecane (US) catalogue', 'Rear Derailleur', 'Campagnolo Nuovo Record', 'Campagnolo Nuovo Record', null, ['Team Champion']],
  ['1981 Motobecane (US) catalogue', 'Shifters', 'Brazed downtube shifters', 'Shimano SL-6210 600EX brazed downtube shifters', 6150, ['Grand Record']],
  ['1981 Motobecane (US) catalogue', 'Seatpost', 'CTP6 seat post, allen binder bolt', 'CTP6 seat post, allen binder bolt', 5861, ['Grand Touring']],
  ['1981 Motobecane (US) catalogue', 'Seatpost', 'CTP6 seat post, recessed bolt', 'CTP6 seat post, recessed bolt', 5861, ['Jubile Sport']],
  ['1978 Motobecane (US) catalogue', 'Brake Levers', 'CAMPAGNOLO drilled levers with gum hoods', 'Campagnolo Super Record 4062 drilled levers with gum hoods', 231, ['Team Champion']],
  ['1985 Motobecane catalogue', 'Brake Levers', 'Forged alloy levers', 'Campagnolo Triomphe forged alloy levers', 233, ['Grand Record']],
  ['1974 Motobecane catalogue', 'Seatpost', 'CAMPAGNOLO seat post', 'Campagnolo Record 1044 seat post', 5749, ['Le Champion']],
  ['1975 Motobecane catalogue', 'Seatpost', 'CAMPAGNOLO seat post', 'Campagnolo Record 1044 seat post', 5749, ['Le Champion', 'Team Champion']],
  ['1976 Motobecane (US) catalogue', 'Seatpost', 'CAMPAGNOLO seat post', 'Campagnolo Record 1044 seat post', 5749, ['Le Champion', 'Team Champion']],
  ['1975 Motobecane catalogue', 'Stem', 'CINELLI GIRO D\'ITALIA', 'CINELLI GIRO D\'ITALIA', null, ['Team Champion']],
  ['1976 Motobecane (US) catalogue', 'Stem', 'CINELLI GIRO D\'ITALIA', 'CINELLI GIRO D\'ITALIA', null, ['Team Champion']],
  ['1974 Motobecane catalogue', 'Shifters', 'SUN TOUR down tube ratchet shifter', 'SUN TOUR down tube ratchet shifter', null, ['Grand Touring']],
  ['1975 Motobecane catalogue', 'Shifters', 'SUN TOUR down tube ratchet shifters', 'SUN TOUR down tube ratchet shifters', null, ['Tandem']],
  ['1976 Motobecane (US) catalogue', 'Shifters', 'SUN TOUR down tube ratchet shifter', 'SUN TOUR down tube ratchet shifter', null, ['Grand Touring']],
];
for (const [catalogue, label, printed, value, id, bikes] of MOTOBECANE_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Bianchi generic catalogue wording: named from recorded evidence (group,
// sister editions, maker's only model) or unlinked (id null) where the
// part is ambiguous. See known-catalogs/bianchi.md.
const BIANCHI_NAMED_FITMENTS = [
  ['1973 Bianchi catalogue', 'Front Derailleur', 'Campagnolo Gran Sport', 'Campagnolo Gran Sport 2050 front', 2316, ['Special (00.5.66)']],
  ['1978 Bianchi catalogue', 'Brake Levers', 'Universal, lightened', 'Universal Mod. 77, lightened', 480, ['Rekord/748 (00.4.60)']],
  ['1978 Bianchi catalogue', 'Tyres', 'Clement cotton tubulars', 'Clément Criterium Cotone cotton tubulars', 8972, ['Specialissima Super-Leggera (00.4.30)', 'Campione del Mondo CX (00.4.31)']],
  ['1981 Bianchi catalogue', 'Crankset', 'Gipiemme Corsa 42/52, Bianchi complete', 'Gipiemme Corsa 42/52, Bianchi complete', null, ['Rekord 748']],
  ['1981 Bianchi catalogue', 'Hubs', 'Gipiemme Normal Flange, 32 holes', 'Gipiemme Normal Flange, 32 holes', null, ['Rekord 748']],
  ['1982 Bianchi catalogue', 'Crankset', 'Gipiemme triple', 'Gipiemme Special 600100/3 triple', 1598, ['Nuovo Touring']],
  ['1982 Bianchi catalogue', 'Stem', 'T.T.T. track', 'T.T.T. track', null, ['Super Pista']],
  ['1985 Bianchi catalogue', 'Pedals', 'Ofmega Competizione', 'Ofmega Competizione 9600 quill', 8783, ['Speciale-II', 'Rekord 26']],
  ['1987 Bianchi catalogue', 'Stem', 'SR Custom', 'SR Custom', null, ['Brava']],
  ['1987 Bianchi catalogue', 'Brakes', 'Shimano 600', 'Shimano 600', null, ['Limited']],
  ['1987 Bianchi catalogue', 'Hubs', 'Ofmega Competizione Pista', 'Ofmega Competizione Pista', null, ['Pista']],
  ['1989 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide silver 12-28T 7-speed', 'Shimano CS-M732 Hyperglide silver 12-28T 7-speed', 7641, ['Equinox']],
  ['1989 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide silver 13-28T 7-speed', 'Shimano CS-M732 Hyperglide silver 13-28T 7-speed', 7641, ['Super Grizzly']],
  ['1989 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide silver 13-28T 7-speed', 'Shimano CS-MT62 Hyperglide silver 13-28T 7-speed', 7630, ['Grizzly', 'Incline']],
  ['1989 Bianchi catalogue', 'Cassette', 'Shimano silver 13-23T 7-speed', 'Shimano CS-6400-7 silver 13-23T 7-speed', 1199, ['Limited']],
  ['1989 Bianchi catalogue', 'Cassette', 'SunTour 13-28T 7-speed', 'SunTour FH-HC10-U7 13-28T 7-speed', 11414, ['Tangent']],
  ['1989 Bianchi catalogue', 'Cassette', 'SunTour 13-28T 7-speed', 'SunTour CS-AP00-K7U 13-28T 7-speed', 1224, ['Axis']],
  ['1989 Bianchi catalogue', 'Pedals', 'Ofmega Quattro', 'Ofmega Vantage (Quattro)', 3885, ['Campione D\'Italia']],
  ['1990 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide black 13-23T 7-speed', 'Shimano CS-HG50 Hyperglide black 13-23T 7-speed', 1195, ['Forza']],
  ['1990 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide silver 12-28T 7-speed', 'Shimano CS-HG90 Hyperglide silver 12-28T 7-speed', 1202, ['Signature 2']],
  ['1990 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide silver 13-23T 7-speed', 'Shimano CS-HG90 Hyperglide silver 13-23T 7-speed', 1202, ['Virata']],
  ['1990 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide silver 13-23T 8-speed', 'Shimano CS-7401 Hyperglide silver 13-23T 8-speed', 1208, ['Proto']],
  ['1990 Bianchi catalogue', 'Cassette', 'SunTour AccuShift Plus black 13-23T 7-speed', 'SunTour CS-AP00-S7 AccuShift Plus black 13-23T 7-speed', 1216, ['Eros']],
  ['1990 Bianchi catalogue', 'Cassette', 'SunTour AccuShift Plus black 14-28T 7-speed', 'SunTour AccuShift Plus black 14-28T 7-speed', null, ['Nyala']],
  ['1990 Bianchi catalogue', 'Freewheel', 'Shimano Hyperglide black 14-28T 6-speed', 'Shimano MF-HG20 Hyperglide black 14-28T 6-speed', 7603, ['Ocelot']],
  ['1990 Bianchi catalogue', 'Pedals', 'Ofmega Quattro', 'Ofmega Vantage (Quattro)', 3885, ['Campione d\'Italia']],
  ['1991 Bianchi (US) catalogue', 'Cassette', 'Shimano Hyperglide 13–23T 7-speed cassette', 'Shimano CS-HG90 Hyperglide 13–23T 7-speed cassette', 1202, ['Virata']],
  ['1991 Bianchi (US) catalogue', 'Cassette', 'Shimano Hyperglide 13–23T 7-speed cassette', 'Shimano CS-HG50 Hyperglide 13–23T 7-speed cassette', 1195, ['Forza', 'Premio']],
  ['1990 Bianchi catalogue', 'Hubs', 'Ofmega Pista 36H', 'Ofmega Pista 36H', null, ['Pista']],
  ['1991 Bianchi (US) catalogue', 'Chain', 'SunTour Accushift Plus PRO', 'SunTour CH-AP10 Accushift Plus PRO', 1419, ['Equinox', 'Grizzly']],
  ['1991 Bianchi (US) catalogue', 'Freewheel', 'SunTour Accushift Plus 12-28T, 7-speed', 'SunTour CS-AP00-S7 Accushift Plus 12-28T, 7-speed', 1222, ['Equinox']],
  ['1991 Bianchi (US) catalogue', 'Freewheel', 'SunTour Accushift Plus 12–28T, 7-speed', 'SunTour CS-AP00-S7 Accushift Plus 12–28T, 7-speed', 1222, ['Grizzly']],
  ['1991 Bianchi (US) catalogue', 'Hubs', 'Ofmega Pista 36H', 'Ofmega Pista 36H', null, ['Pista']],
  ['1991 Bianchi (US) catalogue', 'Hubs', 'Shimano Hyperglide 20 36H', 'Shimano Hyperglide 20 36H', 3528, ['Premio']],
  ['1991 Bianchi (US) catalogue', 'Shifters', 'Campagnolo Record Syncro 2, Century finish', 'Campagnolo Record Syncro 2, Century finish', 12900, ['Proto']],
  ['1991 Bianchi (US) catalogue', 'Shifters', 'Hyperglide thumb shifters', 'Hyperglide thumb shifters', 6183, ['Osprey']],
  ['1991 Bianchi (US) catalogue', 'Brake Levers', 'Shimano Linear Response 2 finger lever', 'Shimano Linear Response 2 finger lever', null, ['Osprey']],
  ['1991 Bianchi (US) catalogue', 'Shifters', 'Accushift Plus Express', 'SunTour X-Press SL-XL10 Accushift Plus', 7970, ['Ibex']],
  ['1991 Bianchi (US) catalogue', 'Shifters', 'Accushift Plus Express', 'SunTour X-Press SL-XM10 Accushift Plus', 7972, ['Nyala', 'Ocelot']],
  ['1991 Bianchi catalogue', 'Cassette', 'Shimano HG 12-28T 7-speed', 'Shimano CS-HG70 HG 12-28T 7-speed', 7567, ['Peregrine']],
  ['1991 Bianchi catalogue', 'Freewheel', 'Regina 13-23T 7-speed', 'Regina Synchro 90-S 13-23T 7-speed', 2205, ['Mondiale', 'Super Leggera', 'Giro']],
  ['1991 Bianchi catalogue', 'Freewheel', 'SunTour 12-28T 7-speed', 'SunTour CS-AP00-S7U AccuShift Plus 12-28T 7-speed', 1222, ['Grizzly']],
  ['1991 Bianchi catalogue', 'Pedals', 'Ofmega Quattro', 'Ofmega Vantage (Quattro)', 3885, ['Trofeo']],
  // 1991 Bianchi Japan Proto / X-4: basic Record group equipment in Campagnolo Jan 1991 p. 6 (known-catalogs/bianchi.md).
  ['1991 Bianchi catalogue', 'Pedals', 'Campagnolo C-Record', 'Campagnolo C-Record Triple Bearing pedals', 7023, ['Proto', 'X-4']],
  ['1991 Bianchi catalogue', 'Seatpost', 'Campagnolo C-Record', 'Campagnolo C-Record A0R2 aero seatpost', 5738, ['Proto', 'X-4']],
  ['1991 Bianchi catalogue', 'Shifters', 'Campagnolo C-Record', 'Campagnolo C-Record', null, ['Proto', 'X-4']], // lever mechanism unresolved; seven-speed Regina freewheel
  ['1993 Bianchi catalogue', 'Cassette', 'Campagnolo 12-23 8-speed', 'Campagnolo CS-8S 12-23 8-speed', 1185, ['SBX / Veloce']],
  ['1993 Bianchi catalogue', 'Cassette', 'Campagnolo 12-23T 8-speed', 'Campagnolo CS-8S 12-23T 8-speed', 1185, ['MG/Bianchi Team', 'Krono / Chorus', 'Genius / Chorus']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide 12-23T 8-speed', 'Shimano CS-HG90-8 Hyperglide 12-23T 8-speed', 7671, ['SBX / Ultegra-STI']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide 12-28T 7-speed', 'Shimano CS-HG90 Hyperglide 12-28T 7-speed', 1202, ['Grizzly']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide 12-28T 8-speed', 'Shimano CS-M900-8 Hyperglide 12-28T 8-speed', 7668, ['Super Grizzly']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide 13-23T 8-speed', 'Shimano CS-HG70-8 Hyperglide 13-23T 8-speed', 7762, ['Virata']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide 13-28T 7-speed', 'Shimano CS-HG50 Hyperglide 13-28T 7-speed', 1195, ['Europa']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide 13-30T 7-speed', 'Shimano CS-HG50 Hyperglide 13-30T 7-speed', 1195, ['Ibex', 'Osprey', 'Project 5', 'Project 3']],
  ['1993 Bianchi catalogue', 'Cassette', 'Shimano Hyperglide black 13-30T 7-speed', 'Shimano CS-HG50 Hyperglide black 13-30T 7-speed', 1195, ['Nyala']],
  ['1993 Bianchi catalogue', 'Freewheel', 'Shimano Hyperglide 14-28T 6-speed', 'Shimano MF-HG20 Hyperglide 14-28T 6-speed', 7603, ['Ocelot']],
  ['1993 Bianchi catalogue', 'Shifters', 'Campagnolo Chorus 8-speed Ergopower', 'Campagnolo EC-12RE Chorus 8-speed Ergopower', 6345, ['Genius / Chorus']],
  ['1993 Bianchi catalogue', 'Shifters', 'Campagnolo Ergopower', 'Campagnolo Veloce EC-02VL Ergopower', 6349, ['SBX / Veloce']],
];
for (const [catalogue, label, printed, value, id, bikes] of BIANCHI_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// The US spread uses several of the same names as the Japanese range sheet.
// Apply its model identifications and variant holds only to the US edition.
const BIANCHI_1985_US_FITMENTS = [
  ['Brakes', 'Campagnolo Record', null, ['Centenario']],
  ['Crankset', 'Campagnolo Record', null, ['Centenario']],
  ['Front Derailleur', 'Campagnolo Record', null, ['Centenario']],
  ['Rear Derailleur', 'Campagnolo Record', null, ['Centenario']],
  ['Headset', 'Campagnolo Record', null, ['Centenario']],
  ['Hubs', 'Campagnolo Record', null, ['Centenario']],
  ['Pedals', 'Campagnolo Record', null, ['Centenario']],
  ['Shifters', 'Campagnolo Record', null, ['Centenario']],
  ['Hubs', 'Campagnolo Nuovo Record', null, ['Mondiale']],
  ['Hubs', 'Campagnolo Victory', null, ['Campione', 'Vittoria']],
  ['Front Derailleur', 'Campagnolo Nuovo Record', null, ['Campione', 'Nuovo Alloro']],
  ['Front Derailleur', 'Campagnolo Super Record', null, ['Mondiale']],
  ['Front Derailleur', 'Suntour Superbe Pro', null, ['Trofeo']],
  ['Rear Derailleur', 'Campagnolo Nuovo Record', null, ['Campione', 'Nuovo Alloro']],
  ['Rear Derailleur', 'Campagnolo Super Record', null, ['Mondiale']],
  ['Rear Derailleur', 'Campagnolo Victory', null, ['Vittoria']],
  ['Rear Derailleur', 'Campagnolo Triomphe', null, ['Veloce', 'Stelvio']],
  ['Pedals', 'Gipiemme Special', null, ['Trofeo']],
  ['Freewheel', 'Regina CX 13-23T', null, ['Trofeo']],
  ['Brake Levers', 'Modolo Stratos levers and anatomic hoods', 386, ['Trofeo']],
  ['Brakes', 'Modolo Black Speedy', 886, ['Trofeo']],
  ['Brakes', 'Modolo America with anatomic hoods', 866, ['Nuovo Alloro']],
  ['Crankset', 'Campagnolo Triomphe 52/42T', 1515, ['Veloce']],
  ['Headset', 'Campagnolo Victory', 2971, ['Campione', 'Vittoria']],
  ['Headset', 'Ofmega Competition', 3060, ['Nuovo Alloro']],
  ['Pedals', 'Campagnolo Super Leggera', 3709, ['Mondiale']],
  ['Pedals', 'Lyotard Mod. 82 alloy', 3820, ['Stelvio']],
  ['Rims', 'Mavic GP4 rims, hard anodized', 5069, ['Mondiale', 'Campione']],
  ['Rims', 'Mavic G40 rims, hard anodized', 5065, ['Vittoria', 'Trofeo']],
  ['Stem', 'ITM 200 black engraved stem', 9202, ['Trofeo']],
  ['Stem', 'ITM 200 forged alloy stem', 9202, ['Veloce', 'Nuovo Alloro', 'Limited', 'Stelvio']],
  ['Headset', 'Shimano 600 EX', 3090, ['Limited']],
  ['Shifters', 'Shimano 600 EX braze-on', 6148, ['Limited']],
];
for (const [label, printed, id, bikes] of BIANCHI_1985_US_FITMENTS) {
  for (const bikeTitle of bikes) {
    (MAKER_SPEC_IDENTIFICATIONS['1985 Bianchi (US) catalogue'] ||= []).push({ bikeTitle, label, printed, value: printed, id });
  }
}

// Colnago generic wording named from the approved fitment evidence in known-catalogs/colnago.md.
const COLNAGO_NAMED_FITMENTS = [
  // 1979: no maker printed; read as the Clement Colnago the Mexico sheet names.
  ['1979 Colnago catalogue', 'Tyres', 'Colnago tubulars', 'Clement Colnago tubulars', 6743, ['Export']],
  ['1979 Colnago catalogue', 'Tyres', 'Colnago Super Corsa tubulars', 'Clement Colnago Super Corsa tubulars', 6743, ['Saronni', 'International', 'Roger de Vlaeminck', 'Super']],
  ['1986 Colnago catalogue', 'Brake Levers', 'Universal AER, Colnago signed', 'Universal LR1 AER levers, Colnago signed', 474, ['International']],
  ['1986 Colnago catalogue', 'Crankset', 'Shimano AL 11', 'Shimano FC-6206 600EX Biopace triple (AL 11)', 1797, ['Super Mountain Bike']],
  ['1986 Colnago catalogue', 'Crankset', 'Shimano Deore', 'Shimano FC-6206 600EX Biopace triple', 1797, ['Master Mountain Bike']],
  // 1986-88 frameset pages specify a brazed-on front derailleur boss, so Super Record fronts are braze-on 0104011.
  ['1986 Colnago catalogue', 'Front Derailleur', 'Campagnolo Super Record', 'Campagnolo Super Record', 7012, ['Super S.R.', 'Superissimo SLX S.R.', 'Mexico S.R.', 'Regal S.R.', 'Master S.R.']],
  ['1986 Colnago catalogue', 'Front Derailleur', 'Campagnolo Super Record 30nnale', 'Campagnolo Super Record 30nnale', 7012, ['Regal S.R. 30nnale']],
  ['1987 Colnago catalogue', 'Front Derailleur', 'Campagnolo Super Record', 'Campagnolo Super Record', 7012, ['Super S.R.', 'Superissimo SLX S.R.', 'Esamexico S.R.', 'Master S.R.', 'Master Krono S.R.']],
  ['1988 Colnago catalogue', 'Front Derailleur', 'Campagnolo Super Record', 'Campagnolo Super Record', 7012, ['Conic SLX Total Spiral Super Record']],
  ['1987 Colnago catalogue', 'Brake Levers', 'Shimano 600 SIS', 'Shimano 600EX BL-6208 (600 SIS)', 421, ['Junior SIS 600']],
  ['1987 Colnago catalogue', 'Brake Levers', 'Universal AER, Colnago signed', 'Universal LR1 AER levers, Colnago signed', 474, ['Classic International']],
  ['1987 Colnago catalogue', 'Brakes', 'Shimano 600 SIS', 'Shimano 600EX BR-6208 (600 SIS)', 972, ['Junior SIS 600']],
  ['1987 Colnago catalogue', 'Crankset', 'Shimano 600 SIS', 'Shimano 600EX FC-6207 (600 SIS)', 1798, ['Junior SIS 600']],
  ['1987 Colnago catalogue', 'Crankset', 'Shimano AL 11', 'Shimano FC-B124 Biopace triple (AL 11)', 1776, ['Super Mountain Bike']],
  ['1987 Colnago catalogue', 'Front Derailleur', 'Shimano 600 SIS', 'Shimano 600EX FD-6207 (600 SIS)', 2481, ['Junior SIS 600']],
  ['1987 Colnago catalogue', 'Pedals', 'Shimano 600 SIS', 'Shimano 600EX PD-6207 (600 SIS)', 3961, ['Junior SIS 600']],
  // Campagnolo No. 18, p. 6 specifies 1037/A for the standard Super Record group.
  ['1987 Colnago catalogue', 'Pedals', 'Campagnolo Super Record', 'Campagnolo Super Record', 3709, ['Superissimo SLX S.R.']],
  ['1987 Colnago catalogue', 'Seatpost', 'Shimano 600 SIS', 'Shimano 600EX SP-6207 (600 SIS)', 5891, ['Junior SIS 600']],
  ['1988 Colnago catalogue', 'Crankset', 'Shimano AL 11 SIS', 'Shimano FC-B124 Biopace triple (AL 11 SIS)', 1776, ['Master Mountainbike AL 11 SIS']],
  ['1988 Colnago catalogue', 'Shifters', 'Campagnolo Croce d\'Aune', 'Campagnolo C-Record Doppler (Croce d\'Aune)', 5970, ['Masterpiù Croce d\'Aune']],
  ['1991 Colnago catalogue', 'Pedals', 'Look-type quick-release pedals', 'Shimano PD-7401 Look-type quick-release pedals', 3971, ['C35 Collection Dura-Ace 8V', 'C35 Competition Dura-Ace 8V', 'Master Krono 26"-28" Dura-Ace 8V STI', 'Carbitubo 91 Krono 26"-28" Decor Dura-Ace 8V STI', 'Carbitubo 91 Decor Dura-Ace 8V STI', 'Conic SLX 91 Dura-Ace 8V STI']],
  ['1991 Colnago catalogue', 'Pedals', 'Look-type quick-release pedals', 'Shimano PD-6401 Look-type quick-release pedals', 3959, ['Superpiù Ultegra', 'Conic SLX 91 Ultegra']],
  ['1991 Colnago catalogue', 'Shifters', 'Campagnolo Centaur 8V', 'Campagnolo Centaur Bullet ATB 8-speed twist shifters', 12902, ['Master Ibex Topazio 91']],
  ['1991 Colnago catalogue', 'Shifters', 'Campagnolo Olympus 8V', 'Campagnolo Bullet ATB 8-speed twist shifters (Olympus 8V)', 12902, ['Olympus 91']],
  ['1992 Colnago catalogue', 'Brake Levers', 'Shimano 400 STI', 'Shimano Exage 400LX ST-M050 (400 STI)', 7585, ['Maxim']],
  ['1992 Colnago catalogue', 'Brakes', 'Shimano 400 STI', 'Shimano Exage 400LX BR-M351 (400 STI)', 7590, ['Maxim']],
  ['1992 Colnago catalogue', 'Crankset', 'Shimano 400 STI', 'Shimano Exage 400LX FC-M400-SG (400 STI)', 7591, ['Maxim']],
  ['1992 Colnago catalogue', 'Front Derailleur', 'Shimano 400 STI', 'Shimano Exage 400LX FD-M400 (400 STI)', 7589, ['Maxim']],
  ['1992 Colnago catalogue', 'Pedals', 'Shimano 400 STI', 'Shimano Exage 400LX PD-M350 (400 STI)', 7200, ['Maxim']],
  ['1992 Colnago catalogue', 'Rear Derailleur', 'Shimano 400 STI', 'Shimano Exage 400LX RD-M400 (400 STI)', 7588, ['Maxim']],
  ['1992 Colnago catalogue', 'Shifters', 'Shimano 400 STI', 'Shimano Exage 400LX ST-M050 (400 STI)', 7585, ['Maxim']],
];
for (const [catalogue, label, printed, value, id, bikes] of COLNAGO_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// c.1991 MBK generic table wording named from the fitment evidence in known-catalogs/motobecane.md.
const MBK_NAMED_FITMENTS = [
  ['MBK Course catalogue (c.1991)', 'Crankset', 'Alloy 42/52T, 170 mm cranks', 'SunTour RT CW-RT00 alloy 42/52T, 170 mm cranks', 8011, ['C127 Super Sprint', 'C127D Super Sprint']],
  ['MBK Course catalogue (c.1991)', 'Freewheel', '6-speed 14-24T', 'Shimano Tourney MF-Z012 6-speed 14-24T', 7209, ['C117 Sprint']],
  ['MBK Course catalogue (c.1991)', 'Pedals', '300 EX with toe clips', 'Shimano 300 EX PD-A550 with toe clips', 3977, ['C207 Trainer', 'C207D Trainer']],
  ['MBK Course catalogue (c.1991)', 'Pedals', 'RX 100 with toe clips', 'Shimano RX 100 PD-A550 with toe clips', 3977, ['C227 Mirage']],
];
for (const [catalogue, label, printed, value, id, bikes] of MBK_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Cinelli generic wording: group-keyed cassettes named; the SL pedal is unlinked (1037/A SL vs 4021 Super Record).
const CINELLI_NAMED_FITMENTS = [
  // Accept older copies of the catalogue CSV that transcribed the suffix as 26.
  ['1994 Cinelli catalogue', 'Handlebars', 'Giro d’Italia 26', 'Giro d’Italia 25', null, ['Supercorsa', 'Unica']],
  ['1994 Cinelli catalogue', 'Rims', 'Campagnolo Omega', 'Campagnolo Omega', null, ['Supercorsa']], // Two Omega profiles accept the specified tubular tyre.
  ['1986 Cinelli catalogue', 'Pedals', 'Campagnolo SL', 'Campagnolo SL', null, ['840 SLX Competition']],
  ['1994 Cinelli catalogue', 'Cassette', 'Campagnolo 13/23 8-speed', 'Campagnolo Exa-Drive CS-18RE 13/23 8-speed', 1186, ['Genius Strada', 'Supercorsa']],
  ['1994 Cinelli catalogue', 'Cassette', 'Shimano 11/28 7-speed', 'Shimano Alivio CS-HG50-C 11/28 7-speed', 8714, ['Velociraptor']],
  ['1994 Cinelli catalogue', 'Cassette', 'Shimano 11/28 7-speed', 'Shimano STX S.E. CS-HG60-C 11/28 7-speed', 12314, ['Argento Vivo']],
  ['1994 Cinelli catalogue', 'Cassette', 'Shimano 11/28 8-speed', 'Shimano Deore XT CS-M737 11/28 8-speed', 1203, ['Genius Machine', 'Genius Soft Machine']],
];
for (const [catalogue, label, printed, value, id, bikes] of CINELLI_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// 1981 Kalkhoff: 600 AX headset/BB and Tange NL named from the fitment review in known-catalogs/kalkhoff.md.
const KALKHOFF_NAMED_FITMENTS = [
  ['1981 Kalkhoff catalogue', 'Bottom Bracket', 'Shimano 600 AX', 'Shimano 600 AX BB-6200 bottom bracket', 126, ['Professional 10 S']],
  ['1981 Kalkhoff catalogue', 'Headset', 'Shimano 600 AX', 'Shimano 600 AX HP-6200 headset', 3089, ['Professional 10 S']],
  ['1981 Kalkhoff catalogue', 'Headset', 'Tange NL', 'Tange Levin LV-11 (NL)', 3152, ['Amateur 06 S', 'Amateur 56 S']],
];
for (const [catalogue, label, printed, value, id, bikes] of KALKHOFF_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// 1989 De Rosa: the p. 5 close-up shows the 2002 marking on the pantographed stem.
const DE_ROSA_NAMED_FITMENTS = [
  // c. 1984: Campagnolo No. 18 / 18 bis group listings and the De Rosa photos (known-catalogs/derosa.md).
  ['1984 De Rosa catalogue', 'Brakes', 'Campagnolo C-Record', 'Campagnolo Super Record 4061 (C-Record group)', 583, ['C Record']],
  ['1984 De Rosa catalogue', 'Brake Levers', 'Campagnolo C-Record', 'Campagnolo Super Record 4062 drilled (C-Record group)', 231, ['C Record']],
  ['1984 De Rosa catalogue', 'Shifters', 'Campagnolo Super Record', 'Campagnolo Record 1013/5N-6N (Super Record 4000/F)', 6000, ['Professional']],
  ['1984 De Rosa catalogue', 'Pedals', 'Campagnolo Super Record', 'Campagnolo Record 1037/A (Super Record 4000/F)', 3709, ['Professional']],
  ['1984 De Rosa catalogue', 'Hubs', 'Campagnolo Super Record', 'Campagnolo Record 1034 (Super Record 4000/F)', 3259, ['Professional']],
  ['1989 De Rosa catalogue', 'Stem', '3ttt, pantographed', '3ttt Attacco 2002, pantographed', 8309, ['35° Anniversario']],
];
for (const [catalogue, label, printed, value, id, bikes] of DE_ROSA_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Pinarello group wording named from the approved fitment evidence in known-catalogs/pinarello.md.
const PINARELLO_NAMED_FITMENTS = [
  ['1985 Pinarello catalogue', 'Brakes', 'Campagnolo Victory', 'Campagnolo Victory', null, ['Triathalon Victory']],
  ['1985 Pinarello catalogue', 'Stem', 'TTT Record Pantograph', 'TTT Record Pantograph', null, ['Triathalon Victory']],
  // c. 1990: A0R2 180 mm is the standard C-Record post (Campagnolo Jan 1991 p. 6), as the 1989 De Rosa.
  ['Pinarello catalogue (c.1990)', 'Seatpost', 'Campagnolo C Record', 'Campagnolo C Record A0R2 aero seatpost', 5738, ['Montello Record', 'Montello Record Noir']],
];
for (const [catalogue, label, printed, value, id, bikes] of PINARELLO_NAMED_FITMENTS) {
  for (const bikeTitle of bikes) (MAKER_SPEC_IDENTIFICATIONS[catalogue] ||= []).push({ bikeTitle, label, printed, value, id });
}

// Complete-bike panels, Bottecchia 3/91. Group lines permit several builds;
// the photos and period group charts resolve only the entries named below.
const BOTTECCHIA_1991_FITMENTS = [
  ['Maximum', 'Front Derailleur', 'Campagnolo Record', 'Campagnolo C-Record Century, braze-on', 11814],
  ['Maximum', 'Rear Derailleur', 'Campagnolo Record', 'Campagnolo C-Record Century', 11815],
  ['Maximum', 'Shifters', 'Campagnolo Record', 'Campagnolo Record 8-speed Syncro', 12900],
  ['Maximum', 'Brakes', 'Campagnolo Record', 'Campagnolo C-Record Century Delta', 11813],
  ['Maximum', 'Crankset', 'Campagnolo Record', 'Campagnolo C-Record Century double', 1481],
  ['Maximum', 'Cassette', 'Campagnolo Record', 'Campagnolo Record 8-speed cassette', null],
  ['Maximum', 'Hubs', 'Campagnolo Record', 'Campagnolo Record 8-speed cassette hubset', 3265],
  ['Maximum', 'Pedals', 'Campagnolo Record', 'Campagnolo Record SGR-1 clipless', 3694],
  ['Maximum', 'Rims', 'Mavic Open CD 4', 'Mavic Open 4 CD (printed Open CD 4)', 5097],
  ['Team 92', 'Front Derailleur', 'Sachs New Success', 'Sachs New Success', null],
  ['Team 92', 'Rear Derailleur', 'Sachs New Success', 'Sachs Huret New Success RN500 / 54.01D', 4414],
  ['Team 92', 'Shifters', 'Sachs New Success', 'Sachs Huret New Success ARIS Plus, 8-speed', 6109],
  ['Team 92', 'Crankset', 'Sachs New Success', 'Sachs New Success ARIS double (Thun)', 12434],
  ['Tour', 'Front Derailleur', 'Campagnolo Chorus', 'Campagnolo Chorus', null],
  ['Tour', 'Shifters', 'Campagnolo Chorus', 'Campagnolo Chorus', null],
  ['Tour', 'Hubs', 'Campagnolo Chorus', 'Campagnolo Chorus 722/101, small-flange threaded hubset', 3249],
  ['Champion du Monde', 'Front Derailleur', 'Campagnolo Xenon', 'Campagnolo Xenon front derailleur', 12979],
  ['Champion du Monde', 'Rear Derailleur', 'Campagnolo Xenon', 'Campagnolo Xenon F010', 4173],
  ['Champion du Monde', 'Shifters', 'Campagnolo Xenon', 'Campagnolo Xenon F221 Syncro, 7-speed', 12980],
  ['Champion du Monde', 'Freewheel', 'Campagnolo Xenon', 'Campagnolo Xenon', null],
  ['Champion du Monde', 'Hubs', 'Campagnolo Xenon', 'Campagnolo Xenon', null],
  ['Champion du Monde', 'Rims', 'Campagnolo Lamda', 'Campagnolo Lambda Strada (printed Lamda)', 4951],
  ['Competizione', 'Front Derailleur', 'Shimano 105,5', 'Shimano 105SC FD-1055', 2467],
  ['Competizione', 'Rear Derailleur', 'Shimano 105,5', 'Shimano 105SC RD-1055', 4455],
  ['Competizione', 'Shifters', 'Shimano 105,5', 'Shimano 105SC SL-1055, 7-speed down-tube', 6133],
  ['Competizione', 'Brakes', 'Shimano 105,5', 'Shimano 105SC BR-1055', 960],
  ['Competizione', 'Crankset', 'Shimano 105,5', 'Shimano 105SC FC-1055-SG double', 1782],
  ['Competizione', 'Cassette', 'Shimano 105,5', 'Shimano 105SC CS-HG70, 7-speed Hyperglide', 7567],
  ['Competizione', 'Hubs', 'Shimano 105,5', 'Shimano 105SC HB-1055-F / FH-1055-HG, 7-speed', 3527],
  ['Competizione', 'Pedals', 'Shimano 105,5', 'Shimano 105SC PD-1055 with toe clips and straps', 3955],
  ['Europa 95', 'Front Derailleur', 'SunTour GPX', 'SunTour GPX FD-GP00', 2634],
  ['Europa 95', 'Rear Derailleur', 'SunTour GPX', 'SunTour GPX RD-GP00-SSB', 4745],
  ['Europa 95', 'Brakes', 'SunTour GPX', 'SunTour GPX BA-GP00-S', 1039],
  ['Europa 95', 'Pedals', 'SunTour GPX', 'SunTour GPX PL-GP00', 4004],
];
MAKER_SPEC_IDENTIFICATIONS['1991 Bottecchia (IT) catalogue'] = BOTTECCHIA_1991_FITMENTS.map(
  ([bikeTitle, label, printed, value, id]) => ({ bikeTitle, label, printed, value, id })
);

const GAZELLE_1982_FITMENTS = [
  // Gazelle p. 4 shows the silver low-flange six-speed setup and the short
  // silver Deore cage. Shimano's 1982 catalogue distinguishes them from the
  // black and five-speed hubs and the Deore long steel cage.
  ['Champion Mondial Race', 'Headset', 'Shimano 600 EX', 'Shimano 600 EX HP-6200', 3089],
  ['Champion Mondial Race', 'Handlebars', 'Sakae Custom', 'Sakae Custom', null],
  ['Champion Mondial Race', 'Brakes', 'Shimano 600 EX', 'Shimano 600 EX Arabesque side-pull', 969],
  ['Champion Mondial Race', 'Front Derailleur', 'Shimano Deore', 'Shimano Deore FD-DE10', 2486],
  ['Champion Mondial Race', 'Rear Derailleur', 'Shimano Deore', 'Shimano Deore RD-DE10, middle cage', 4478],
  ['Champion Mondial Race', 'Crankset', 'Shimano Deore, 52/44T', 'Shimano Deore FC-DE21 (LD), 52/44T', 1805],
  ['Champion Mondial Race', 'Cassette', 'Shimano cassette, 14-16-18-20-22-24T', 'Shimano 600 EX Uniglide, 14-16-18-20-22-24T', 1200],
  ['Champion Mondial Race', 'Hubs', 'Shimano 600 EX, low flange', 'Shimano 600 EX, silver low-flange six-speed freehub FH-6261', 3540],
  ['Champion Mondial Race', 'Rims', 'Mavic Module E clincher or Nisi tubular', 'Mavic Module E clincher or Nisi tubular', null],
  ['Champion Mondial Race', 'Pedals', 'Shimano Deore Dyna-Drive', 'Shimano Deore PD-DE10 Dyna-Drive', 3963],
  // The p. 5 engraving identifies the Competizione on the two TTT Gimondi builds.
  ['E2 Sport', 'Handlebars', 'TTT Gimondi', '3ttt Record Competizione, Gimondi bend', 2752],
  // Gazelle p. 5 and Campagnolo's 1982 Gran Sport road chart identify the pair.
  ['E2 Sport', 'Hubs', 'Campagnolo Sport, low flange', 'Campagnolo Nuovo Tipo 1251 small-flange quick-release hubs', 3230],
  // The five-pin double pictured on p. 5 matches the 1982 Gran Sport road chart.
  ['E2 Sport', 'Shifters', 'Campagnolo Sport', 'Campagnolo Gran Sport braze-on twin levers, 1207/1208', 7002],
  ['E2 Sport', 'Front Derailleur', 'Campagnolo Sport', 'Campagnolo Gran Sport 3600/NT', 2276],
  ['E2 Sport', 'Rear Derailleur', 'Campagnolo Sport', 'Campagnolo Nuovo Gran Sport 3500', 4085],
  ['E2 Sport', 'Crankset', 'Campagnolo Sport', 'Campagnolo Gran Sport 0304 five-pin double', 1472],
  ['E2 Sport', 'Pedals', 'Campagnolo Sport', 'Campagnolo Gran Sport 3700', 3688],
  ['E2 Sport', 'Seatpost', 'Campagnolo Sport', 'Campagnolo Gran Sport 3800', 5734],
  ['E2 Sport', 'Bottom Bracket', 'Campagnolo Sport', 'Campagnolo Sport 3331', 20],
  ['AE2 Record', 'Handlebars', 'TTT Gimondi', '3ttt Record Competizione, Gimondi bend', 2752],
  ['AE2 Record', 'Shifters', 'Campagnolo Record', 'Campagnolo Record 1013/5 and 1013/6, braze-on', 5989],
  ['AE2 Record', 'Brakes', 'Campagnolo Record side-pull', 'Campagnolo Record 2040 series side-pull', 572],
  ['AE2 Record', 'Front Derailleur', 'Campagnolo Record', 'Campagnolo Nuovo Record, clip-on, three-hole cage', null],
  ['AE2 Record', 'Rear Derailleur', 'Campagnolo Record', 'Campagnolo Record', null],
  ['AE2 Record', 'Crankset', 'Campagnolo Record, ring sizes by choice', 'Campagnolo Record 1049 double, ring sizes by choice', 1496],
  ['AE2 Record', 'Bottom Bracket', 'Campagnolo Record with dust sleeve', 'Campagnolo Nuovo Record 1046/A with dust sleeve', 30],
  ['AE2 Record', 'Freewheel', 'Maillard Sprint, 6-speed', 'Maillard 700 Sprint, 6-speed', 2120],
  ['AE2 Record', 'Pedals', 'Campagnolo Record', 'Campagnolo Record', null],
  // The 753's p. 7 close-ups show the band-mounted front changer and the
  // script-plate Super Record rear. The rim record currently ends in 1981.
  ['753 Super Record', 'Rear Derailleur', 'Campagnolo Super Record', 'Campagnolo Super Record 4001, script plate', 4151],
  ['753 Super Record', 'Freewheel', 'Maillard Sprint, 6-speed', 'Maillard 700 Sprint, 6-speed', 2120],
  ['753 Super Record', 'Rims', 'Super Champion Competition', 'Super Champion Competition', null],
  ['753 Super Record', 'Pedals', 'Campagnolo Super Record', 'Campagnolo Super Record', null],
  ['753 Super Record', 'Hubs', 'Campagnolo Super Record', 'Campagnolo Super Record group hubs; pictured front is the Record 1034/A, small flange', 12943],
  ['753 Super Record', 'Brake Levers', 'Campagnolo Super Record 4062 drilled levers', 'Campagnolo Super Record 4062 drilled levers', 231],
  ['Crossfiets', 'Shifters', 'Bar-end shifters', 'Bar-end shifters', null],
  ['Crossfiets', 'Brakes', 'Mafac cantilevers', 'MAFAC cantilevers on brazed bosses, with transverse cable and separate brake shoes', null],
  ['Crossfiets', 'Front Derailleur', 'Campagnolo', 'Campagnolo clip-on front derailleur, perforated outer cage (pictured double)', null],
  ['Crossfiets', 'Crankset', 'Sugino', 'Sugino five-arm double crankset on the pictured build', null],
  ['Crossfiets', 'Saddle', 'Arius cyclocross saddle', 'Arius perforated cyclocross saddle with oval side badge', null],
  ['Stayerfiets', 'Headset', 'Campagnolo Piste', 'Campagnolo Record Pista 1040', 2966],
  ['Stayerfiets', 'Seatpost', 'Titan steel', 'Titan steel', null],
  ['Stayerfiets', 'Hubs', 'Campagnolo Piste', 'Campagnolo Piste hubs; pictured front is Record Pista 1036/A, large flange, nutted axle', null],
  ['Baanfiets', 'Headset', 'Campagnolo Piste', 'Campagnolo Record Pista 1040', 2966],
  ['Baanfiets', 'Hubs', 'Campagnolo Piste', 'Campagnolo Piste hubs; pictured front is Record Pista 1036/A, large flange, nutted axle', null],
  ['Baanfiets', 'Crankset', 'Campagnolo Piste, 52T', 'Campagnolo Record Pista 1051, 52T', 1505],
];
MAKER_SPEC_IDENTIFICATIONS['Gazelle Champion Mondial catalogue (NL, c.1982)'] = GAZELLE_1982_FITMENTS.map(
  ([bikeTitle, label, printed, value, id]) => ({ bikeTitle, label, printed, value, id })
);

// The revised Dutch photo shows the front changer mount and drilled levers.
// The multi-speed road drivetrain identifies the Sedisport chain.
MAKER_SPEC_IDENTIFICATIONS['Gazelle Champion Mondial German-language insert (c.1982)'] = [
  ['Front Derailleur', 'Campagnolo Super Record', 'Campagnolo Super Record, braze-on front derailleur', 7012],
  ['Handlebars', 'Nitto with removable stem', 'Nitto aero handlebar with removable bar section', null],
  ['Hubs', 'Campagnolo Super Record', 'Campagnolo Super Record group hubs; pictured front is the Record 1034/A, small flange', 12943],
  ['Brake Levers', 'Campagnolo Super Record 4062 drilled levers', 'Campagnolo Super Record 4062 drilled levers', 231],
  ['Chain', 'Sedis Sport', 'Sedis Sedisport', 8765],
  ['Pedals', 'Campagnolo Super Record', 'Campagnolo Super Record', null],
  ['Seatpost', 'Campagnolo Super Record, 26.6 mm', 'Campagnolo Super Record 4051/1, 26.6 mm', 5761],
].map(([label, printed, value, id]) => ({ bikeTitle: 'Aerodynamische Rennfiets', label, printed, value, id }));

const GAZELLE_SUPPLEMENTARY_SOURCES = new Map([
  ['1982_gazelle_nl_spec.csv|Racetandem|Fork', CATALOGUE_EDITIONS.get('1982_gazelle_spec_aero_insert.csv')],
  ['1982_gazelle_nl_spec.csv|Racetandem|Gearing', {
    label: 'Gazelle racing price list No. 19 (October 1982)',
    citation: 'https://ebykr.com/library/gazelle-price-list-19-1982/#p2',
    country: 'NL',
  }],
  ['1982_gazelle_spec_aero_insert.csv|Aerodynamische Rennfiets|Brake Levers', {
    label: 'Gazelle Champion Mondial revised Dutch brochure (c.1982)',
    citation: 'https://ebykr.com/library/gazelle-racing-brochure-1982-revised/#p9',
    country: 'NL',
  }],
]);

// Bridge-cover general catalogue, pp. 7–8, photographed with price list 59.
// Keep the price-list CSV independently reproducible. Each entry gives the
// original price-list cell (null for absent), then the catalogue specification.
const GAZELLE_BRIDGE_CATALOGUE = {
  label: 'Gazelle Dutch general catalogue (bridge cover, c.1982)',
  country: 'NL',
  citation: 'Gazelle Rijwielfabriek, Dutch general catalogue, pp. 7–8. Bridge cover, paired with April 1982 price list No. 59. Marktplaats m2459023600, photos 2–4. https://link.marktplaats.nl/m2459023600',
};
const GAZELLE_BRIDGE_SPECS = new Map([
  ['Tour de l’Avenir', [
    ['Handlebars', 'Aluminium', 'Aluminium racing bars'],
    ['Crankset', 'SunTour', 'SunTour VX group, 44/52T'],
    ['Hubs', 'SunTour', 'SunTour VX group hubs'],
    ['Pedals', 'SunTour with toe clips', 'SunTour VX group pedals with toe clips'],
    ['Freewheel', null, '14-16-18-20-22T'],
  ]],
  ['Tour Vitesse', [
    ['Crankset', 'Aluminium', 'Aluminium, 45/52T'],
    ['Freewheel', null, '14-16-18-21-24T'],
    ['Brake Levers', null, 'Safety levers'],
  ]],
  ['Sprinter Race', [
    ['Crankset', 'Aluminium', 'Aluminium cotterless, 44/52T'],
    ['Freewheel', null, '14-16-18-21-24T'],
    ['Fenders', 'Plastic', 'Black plastic'],
  ]],
  ['Tour d’Italia', [
    ['Crankset', 'Aluminium', 'Aluminium cotterless, 45/52T'],
    ['Freewheel', null, '14-16-18-21-24T'],
  ]],
  ['Tour de France Race', [
    ['Crankset', 'Cotterless', 'Cotterless, 45/52T'],
    ['Freewheel', null, '14-16-18-21-24T'],
    ['Handlebars', null, 'Drop bars'],
  ]],
]);

// Shared by SQL generation and the read-only live-DB comparison.
function buildCataloguePlan(files, componentRecords, brandNames) {
  const brands = new Set();
  const labelSortOrder = new Map(); // label title -> first-seen sort order
  const catalogSources = new Map(); // catalogue label -> source filename (citation)
  const bikes = []; // { brand, title, year, searchText }
  const specs = []; // { brand, bikeTitle, year, label, valueText }

  let filesProcessed = 0;
  let bikeCount = 0;
  let specCount = 0;
  let skippedFiles = [];
  const nonRoadSkipped = [];

  for (const file of files) {
    const filename = path.basename(file);
    const parsed = parseFilename(filename);
    if (!parsed) {
      skippedFiles.push(filename);
      continue;
    }
    const { year, brand, fileCountry } = parsed;
    brands.add(brand);
    const edition = CATALOGUE_EDITIONS.get(filename);
    const catalogue = catalogueLabel(year, brand, fileCountry, filename);
    const country = edition ? edition.country : fileCountry || CATALOGUE_COUNTRY.get(`${year}|${brand.toLowerCase()}`) || null;
    catalogSources.set(catalogue, { filename, country, ...(edition && { citation: edition.citation }) });

    const rows = parseCsv(fs.readFileSync(file, 'utf8'));
    const [header, ...dataRows] = rows;
    const labels = header.slice(1).map((h) => h.trim());
    // Columns that map onto bike.category/sizes/colors/weight are bike-level
    // attributes, not component specs — they never get a bike_spec_label.
    // A "Derailleurs" column expands to two labels (see SPLIT_LABELS).
    for (const label of labels) {
      if (IGNORED_LABELS.has(label.toLowerCase())) continue;
      if (BIKE_FIELD_LABELS[label.toLowerCase()]) continue;
      for (const expanded of expandLabel(label)) {
        if (!labelSortOrder.has(expanded)) labelSortOrder.set(expanded, labelSortOrder.size);
      }
    }

    for (const row of dataRows) {
      const title = (row[0] || '').trim();
      if (!title) continue;
      if (isNonRoad(year, brand, title)) {
        nonRoadSkipped.push(`${year} ${brand} ${title}`);
        continue;
      }
      const bianchiTyreDetails = filename === '1993_bianchi_spec.csv'
        ? BIANCHI_1993_TYRE_PAIRS.get(title)
        : undefined;
      const bikeFields = { category: null, sizes: null, colors: null, weight: null };
      const rowSpecs = [];

      for (let i = 0; i < labels.length; i++) {
        const valueText = (row[i + 1] || '').trim();
        if (!valueText) continue; // source had no column value for this bike — not tracked, don't store
        if (IGNORED_LABELS.has(labels[i].toLowerCase())) continue;
        const bikeColumn = BIKE_FIELD_LABELS[labels[i].toLowerCase()];
        if (bikeColumn) {
          bikeFields[bikeColumn] = valueText;
        } else {
          for (const part of splitCellValue(expandLabel(labels[i]), valueText)) {
            let label = part.label;
            if (catalogue === '1988 Colnago catalogue' && title === 'Master Mountainbike Deore XT SIS' &&
              label === 'Brakes' && normalizeForMatch(part.valueText) === 'shimano deore xt sis') {
              // Colnago p. 28 shows a fork cantilever and a chainstay U-brake.
              // Keep the printed group wording and original label for both.
              const source = { rawLabel: labels[i], valueText: part.valueText };
              rowSpecs.push(
                { ...source, label: 'Front Brake', matched: { component_id: 981 } },
                { ...source, label: 'Rear Brake', matched: { component_id: 982 } }
              );
              continue;
            }
            if (catalogue === '1990 Bianchi catalogue' && title === 'Signature 2' &&
              label === 'Brakes' && normalizeForMatch(part.valueText) === 'shimano deore xt linear response') {
              // Bianchi p. 9 shows the front cantilever. The rear arm and pivot are indistinct.
              const source = { rawLabel: labels[i], valueText: part.valueText };
              rowSpecs.push(
                { ...source, label: 'Front Brake', matched: { component_id: 983 } },
                { ...source, label: 'Rear Brake', matched: null }
              );
              continue;
            }
            if (filename === '1987_miyata_spec.csv' && label === 'Hubs' &&
              ['Sky Runner', 'Terra Runner', 'Trail Runner'].includes(title) &&
              part.valueText === 'SANSIN RE-60 Sealed (F) Q.R. (R) NUT') {
              // Miyata p. 28 specifies a nutted rear. Sansin lists the RE-60 as QR.
              rowSpecs.push(
                { label: 'Front Hub', rawLabel: labels[i], valueText: 'SANSIN RE-60 Sealed (F) Q.R.', matched: { component_id: 9003 } },
                { label: 'Rear Hub', rawLabel: labels[i], valueText: 'SANSIN RE-60 Sealed (R) NUT', matched: null }
              );
              continue;
            }
            if (filename === '1987_miyata_spec.csv' && label === 'Hubs' &&
              ['Carbon Tech 5000', 'Carbon Tech 3000', 'Team Miyata'].includes(title) &&
              normalizeForMatch(part.valueText) === 'shimano new dura ace') {
              // Both seven-speed Dura-Ace rear assemblies share the HB-7400-F front.
              const source = { rawLabel: labels[i], valueText: part.valueText };
              rowSpecs.push(
                { ...source, label: 'Front Hub', matched: { component_id: 7208 } },
                { ...source, label: 'Rear Hub', matched: null }
              );
              continue;
            }
            if (filename === '1989_raleigh_spec.csv' && title === 'Royal' &&
              label === 'Hubs' && normalizeForMatch(part.valueText) === 'shimano 105 q r') {
              // Both six-speed 105 freehubs use the same HB-1050-F front.
              const source = { rawLabel: labels[i], valueText: part.valueText };
              rowSpecs.push(
                { ...source, label: 'Front Hub', matched: { component_id: 12935 } },
                { ...source, label: 'Rear Hub', matched: null }
              );
              continue;
            }
            if (filename === '1985_motobecane_fr_spec.csv' && label === 'Hubs' &&
              MOTOBECANE_COURSE_TRAINING_HUB_SPLIT.has(title) &&
              part.valueText === 'Front Atom; rear Helicosport') {
              // The catalogue names the rear model and gives only the front maker.
              const [front, rear] = part.valueText.split('; ');
              rowSpecs.push(
                { label: 'Front Hub', rawLabel: labels[i], valueText: front, matched: null },
                { label: 'Rear Hub', rawLabel: labels[i], valueText: rear, matched: { component_id: 3387 } }
              );
              continue;
            }
            if ([GAZELLE_TRADE_1971, GAZELLE_RETAIL_1972].includes(catalogue) && title === 'Crossfiets M.2' && label === 'Tyres' &&
              part.valueText === 'Front Cross Clement 48 tubular, glued; rear Cross Campestre tubular, glued') {
              const source = { label, rawLabel: labels[i], printedValueText: part.valueText };
              rowSpecs.push(
                { ...source, valueText: 'Front Clement 48 tubular, glued', matched: { component_id: 6730 } },
                { ...source, valueText: 'Rear Clement Campestre tubular, glued', matched: { component_id: 6736 } }
              );
              continue;
            }
            if (label === 'Tyres' && bianchiTyreDetails &&
              part.valueText === `Panaracer Smoke/Dart Comp ${bianchiTyreDetails}`) {
              // Bianchi lists both tyre models together, with the size and any bead qualifier shared.
              const printed = { label, rawLabel: labels[i], printedValueText: part.valueText };
              rowSpecs.push(
                { ...printed, valueText: `Panaracer Smoke Comp ${bianchiTyreDetails}`, matched: { component_id: 11368 } },
                { ...printed, valueText: `Panaracer Dart Comp ${bianchiTyreDetails}`, matched: { component_id: 11369 } }
              );
              continue;
            }
            if (label === 'Rims') {
              const rimValue = normalizeForMatch(part.valueText);
              if ((catalogue === '1988 Bianchi catalogue' && title === 'C-4 Project' && rimValue === 'ambrosio disc wheels') ||
                (isGeniusStrada(catalogue, title) && rimValue === 'campagnolo shamal') ||
                (catalogue === '1991 Colnago catalogue' && C35_COLLECTIONS.includes(title) && rimValue === 'five spoke carbon fibre wheels')) {
                // These catalogue entries describe complete wheelsets.
                label = 'Wheelset';
              }
            }
            const spec = { label, rawLabel: labels[i], valueText: part.valueText };
            if (filename === '1991_mbk_spec.csv' && label === 'Freewheel' &&
              normalizeForMatch(part.valueText) === '7 speed 13 23t' &&
              mbk1991Cassettes.some(({ bike }) => bike === title)) {
              spec.label = 'Cassette';
              spec.rawLabel = 'Roue libre';
            } else if (catalogue === '1991 Bottecchia (IT) catalogue' && label === 'Freewheel' &&
              ((title === 'Competizione' && part.valueText === 'Shimano 105,5') ||
                (title === 'Maximum' && part.valueText === 'Campagnolo Record'))) {
              // The 1991 group charts specify a cassette for these 2×7 and 2×8 builds.
              spec.label = 'Cassette';
              spec.rawLabel = 'Ruota libera';
            } else if (label === 'Freewheel' &&
              normalizeForMatch(part.valueText) === MIYATA_FREEHUB_CLUSTERS[filename]?.[title]) {
              spec.label = 'Cassette';
              spec.rawLabel = 'Cluster';
            } else if (filename === '1982_miyata_spec.csv' && title === '912' && label === 'Freewheel') {
              spec.rawLabel = 'Cluster';
            }
            const gazelleSource = GAZELLE_SUPPLEMENTARY_SOURCES.get(`${filename}|${title}|${label}`);
            if (gazelleSource) {
              catalogSources.set(gazelleSource.label, gazelleSource);
              spec.sourceCatalogue = gazelleSource.label;
            } else if (catalogue === '1970 Falcon catalogue' && (
              (title === 'San Remo Model 76' && label === 'Headset' && part.valueText === 'Campagnolo Head Fittings') ||
              (title === 'Model E.C.72' && label === 'Frame Material' && part.valueText === 'T.P. tubes (probably Tube Products Ltd)')
            )) {
              // The frameset equipment is documented in the parts catalogue, p. 12.
              spec.sourceCatalogue = '1970 Falcon parts catalogue';
            } else if (catalogue === '1973 Falcon catalogue' && title === 'Model E.C.74' &&
              label === 'Rear Derailleur' && part.valueText === 'Campagnolo Valentino rear') {
              // Falcon reused the 1970 E.C.74 photograph, which identifies its five-speed Valentino.
              spec.sourceCatalogue = '1970 Falcon catalogue';
            } else if (filename === '1986_mbk_spec_1986_87_partial.csv' && title === 'C662CA Super Record' &&
              label === 'Frame Material' && part.valueText.includes('eight Columbus tubes')) {
              catalogSources.set(LE_CYCLE_1985_MBK.label, LE_CYCLE_1985_MBK);
              spec.sourceCatalogue = LE_CYCLE_1985_MBK.label;
            }
            rowSpecs.push(spec);
          }
        }
      }

      if (filename === '1982_gazelle_nl_spec_price_list_59.csv') {
        for (const [label, original, valueText] of GAZELLE_BRIDGE_SPECS.get(title) || []) {
          const spec = rowSpecs.find(s => s.label === label);
          if ((spec?.valueText ?? null) !== original) continue;
          catalogSources.set(GAZELLE_BRIDGE_CATALOGUE.label, GAZELLE_BRIDGE_CATALOGUE);
          const fields = { valueText, sourceCatalogue: GAZELLE_BRIDGE_CATALOGUE.label, matched: null };
          if (spec) Object.assign(spec, fields, { printedValueText: original });
          else rowSpecs.push({ label, rawLabel: label, ...fields });
        }
      }

      const integratedControls = catalogue === '1994 Cinelli catalogue'
        ? CINELLI_1994_INTEGRATED_CONTROLS.get(title)
        : undefined;
      if (integratedControls) {
        // These approved catalogue entries describe the same shift and brake unit.
        const shifters = rowSpecs.find(spec =>
          spec.label === 'Shifters' && normalizeForMatch(spec.valueText) === integratedControls.shifters
        );
        const brakeLevers = rowSpecs.findIndex(spec =>
          spec.label === 'Brake Levers' && normalizeForMatch(spec.valueText) === integratedControls.brakeLevers
        );
        if (shifters && brakeLevers >= 0) {
          shifters.label = 'Shifting Brake Levers';
          rowSpecs.splice(brakeLevers, 1);
        }
      }

      bikes.push({ brand, title, year, ...(edition?.yearTo && { yearTo: edition.yearTo }), catalogue, searchText: buildSearchText(title, brand), ...bikeFields });
      bikeCount++;

      for (const spec of rowSpecs) {
        if (!labelSortOrder.has(spec.label)) labelSortOrder.set(spec.label, labelSortOrder.size);
        specs.push({ ...spec, brand, bikeTitle: title, year, catalogue });
        specCount++;
      }
    }
    filesProcessed++;
  }

  // Match every spec first so a Brake Levers spec can borrow its bike's
  // integrated shifter (see integratedBrakeLeverLink).
  const categoryById = new Map(componentRecords.map((r) => [r.component_id, r.category]));
  const specBikeKey = (spec) => `${spec.catalogue}|${spec.brand}|${spec.bikeTitle}|${spec.year}`;
  const isLabel = (spec, names) => names.includes(spec.label.trim().toLowerCase());
  for (const spec of specs) {
    const identification = MAKER_SPEC_IDENTIFICATIONS[spec.catalogue]?.find((entry) =>
      entry.bikeTitle === spec.bikeTitle && entry.label === spec.label &&
      (entry.printed === spec.valueText || (entry.acceptQualifiedValue && entry.value === spec.valueText)));
    if (identification) {
      spec.printedValueText = identification.printed;
      spec.valueText = identification.value;
      spec.matched = identification.id === null ? null : { component_id: identification.id };
      continue;
    }
    if (spec.matched === undefined) {
      spec.matched = matchComponent(spec.valueText, componentRecords, spec.brand, spec.label, spec.year, spec.bikeTitle, brandNames);
    }
  }
  const shiftersByBike = new Map();
  for (const spec of specs) {
    if (!isLabel(spec, ['shifter', 'shifters']) || !spec.matched) continue;
    if (!shiftersByBike.has(specBikeKey(spec))) shiftersByBike.set(specBikeKey(spec), []);
    shiftersByBike.get(specBikeKey(spec)).push(spec);
  }
  let integratedLeverCount = 0;
  for (const spec of specs) {
    if (spec.matched || !isLabel(spec, ['brake lever', 'brake levers'])) continue;
    if (isMakerOnlyValue(spec.valueText, spec.label.toLowerCase(), spec.year, spec.brand, brandNames)) continue;
    for (const shifter of shiftersByBike.get(specBikeKey(spec)) || []) {
      const id = integratedBrakeLeverLink(
        normalizeForMatch(spec.valueText),
        normalizeForMatch(shifter.valueText),
        shifter.matched.component_id,
        categoryById.get(shifter.matched.component_id)
      );
      if (id) {
        spec.matched = { component_id: id };
        integratedLeverCount++;
        break;
      }
    }
  }

  for (const spec of specs) {
    // bike_spec.value_text is varchar(255). MySQL truncates a longer value on
    // INSERT, but the NOT EXISTS check compares the untruncated string, so the
    // row is re-inserted on every run (1979 Peugeot PY 10 CP Extras). Truncate
    // here so the key the check uses is the value actually stored.
    if (spec.valueText.length > 255) {
      console.warn(`value_text over 255 chars, truncated: ${spec.bikeTitle} / ${spec.label}`);
      spec.valueText = spec.valueText.slice(0, 255);
    }
  }
  return { brands, labelSortOrder, catalogSources, bikes, specs, filesProcessed,
    bikeCount, specCount, skippedFiles, nonRoadSkipped, integratedLeverCount };
}

function renderCatalogueSql(plan) {
  const { brands, labelSortOrder, catalogSources, bikes, specs } = plan;
  const lines = [];
  lines.push('-- Generated by scripts/generate-bike-update-sql.js — safe to re-run, all statements are idempotent.');
  lines.push('');

  lines.push('-- Bike brands');
  for (const brand of brands) lines.push(lookupInsert('bike_brand', brand));
  lines.push('');

  lines.push('-- Data sources (one per source CSV)');
  for (const [label, { filename, country, citation = filename }] of catalogSources) lines.push(dataSourceLookupInsert(label, citation, country));
  lines.push('');

  lines.push('-- Bike spec labels (sort_order = first-seen order across processed files)');
  // sort_order comes from LABEL_ORDER (global display order); labels not in
  // it sort after, in first-seen order. The UPDATE realigns labels that an
  // earlier run inserted with a per-catalog first-seen order.
  for (const [label, seen] of labelSortOrder) {
    const idx = LABEL_ORDER.indexOf(SHARED_LABEL_POSITIONS.get(label) || label);
    const sortOrder = idx >= 0 ? idx : LABEL_ORDER.length + seen;
    lines.push(labelLookupInsert(label, sortOrder));
    lines.push(`UPDATE bike_spec_label SET sort_order = ${sortOrder} WHERE title = '${sqlEscape(label)}' AND sort_order <> ${sortOrder};`);
  }
  lines.push('');

  lines.push('-- Bikes');
  for (const bike of bikes) {
    const brandIdSelect = lookupSubquery('bike_brand', 'brand_id', bike.brand);
    const title = sqlString(bike.title);
    const yearFrom = sqlString(bike.year);
    const searchText = sqlString(bike.searchText);
    const category = sqlString(bike.category);
    const sizes = sqlString(bike.sizes);
    const colors = sqlString(bike.colors);
    const weight = sqlString(bike.weight);
    const yearToColumn = bike.yearTo ? 'year_to, ' : '';
    const yearToValue = bike.yearTo ? `${sqlString(bike.yearTo)}, ` : '';
    const sourceRefSelect = dataSourceSubquery(bike.catalogue);
    lines.push(
      `INSERT INTO bike (brand_id, title, category, year_from, sizes, colors, weight, search_text, ${yearToColumn}source_ref)\n` +
        `  SELECT ${brandIdSelect}, ${title}, ${category}, ${yearFrom}, ${sizes}, ${colors}, ${weight}, ${searchText}, ${yearToValue}${sourceRefSelect}\n` +
        `  FROM DUAL\n` +
        `  WHERE NOT EXISTS (\n` +
        `    SELECT 1 FROM bike WHERE brand_id = ${brandIdSelect} AND title = ${title} AND year_from = ${yearFrom} ${bikeSourceCond(sourceRefSelect)}\n` +
        `  );`
    );
    // Back-fill: a bike inserted before this script tracked provenance (or by
    // an older run of this same file) has source_ref NULL; never overwrite a
    // value another run already set.
    lines.push(
      `UPDATE bike SET source_ref = ${sourceRefSelect}\n` +
        `  WHERE brand_id = ${brandIdSelect} AND title = ${title} AND year_from = ${yearFrom} AND source_ref IS NULL;`
    );
  }
  lines.push('');

  lines.push('-- Bike specs');
  for (const spec of specs) {
    const brandIdSelect = lookupSubquery('bike_brand', 'brand_id', spec.brand);
    const bikeTitle = sqlString(spec.bikeTitle);
    const yearFrom = sqlString(spec.year);
    const bikeSourceRef = dataSourceSubquery(spec.catalogue);
    const bikeIdSelect =
      `(SELECT bike_id FROM bike WHERE brand_id = ${brandIdSelect} AND title = ${bikeTitle} AND year_from = ${yearFrom} ${bikeSourceCond(bikeSourceRef)})`;
    const labelIdSelect = lookupSubquery('bike_spec_label', 'label_id', spec.label);
    const valueText = sqlString(spec.valueText);
    // Existing rows are renamed by the reviewed correction SQL. A normal
    // import before that correction must not insert a second copy of the spec.
    const existingValue = spec.printedValueText
      ? `value_text IN (${valueText}, ${sqlString(spec.printedValueText)})`
      : `value_text = ${valueText}`;
    const rawLabel = sqlString(spec.rawLabel);

    const matched = spec.matched;
    const componentIdSelect = matched ? String(matched.component_id) : 'NULL';
    const sourceRefSelect = spec.sourceCatalogue ? dataSourceSubquery(spec.sourceCatalogue) : bikeSourceRef;

    lines.push(
      `INSERT INTO bike_spec (bike_id, label_id, raw_label, value_text, component_id, source_ref)\n` +
        `  SELECT ${bikeIdSelect}, ${labelIdSelect}, ${rawLabel}, ${valueText}, ${componentIdSelect}, ${sourceRefSelect}\n` +
        `  FROM DUAL\n` +
        `  WHERE NOT EXISTS (\n` +
        `    SELECT 1 FROM bike_spec WHERE bike_id = ${bikeIdSelect} AND label_id = ${labelIdSelect} AND ${existingValue}\n` +
        `  );`
    );
    lines.push(
      `UPDATE bike_spec SET source_ref = ${sourceRefSelect}\n` +
        `  WHERE bike_id = ${bikeIdSelect} AND label_id = ${labelIdSelect} AND value_text = ${valueText} AND source_ref IS NULL;`
    );
    // Rows inserted by an earlier run stay put (the INSERT above is a no-op
    // for them), so a match that only became resolvable later — a new
    // override or alias — is applied by back-filling still-unlinked rows.
    // Existing non-NULL links are never overwritten.
    if (matched) {
      lines.push(
        `UPDATE bike_spec SET component_id = ${componentIdSelect}\n` +
          `  WHERE bike_id = ${bikeIdSelect} AND label_id = ${labelIdSelect} AND value_text = ${valueText} AND component_id IS NULL;`
      );
    }
  }

  return lines.join('\n') + '\n';
}

async function main() {
  const config = require('../config');
  const files = listInputFiles(process.argv.slice(2));
  const conn = mysql.createConnection({
    host: config.db.host, user: config.db.user, password: config.db.password, ssl: config.db.ssl,
    database: config.db.name, connectTimeout: 15000,
  });
  let plan;
  try {
    const componentRecords = await readComponentRecords(conn);
    const brandNames = await readComponentBrandNames(conn);
    plan = buildCataloguePlan(files, componentRecords, brandNames);
  } finally {
    conn.end();
  }
  const { brands, labelSortOrder, filesProcessed, bikeCount, specCount,
    integratedLeverCount, skippedFiles, nonRoadSkipped, specs } = plan;
  const linkedCount = specs.filter(spec => spec.matched).length;
  fs.writeFileSync(OUTPUT_SQL, renderCatalogueSql(plan), 'utf8');
  console.log(
    `Wrote ${OUTPUT_SQL}: ${filesProcessed} file(s) processed, ${brands.size} brands, ` +
      `${labelSortOrder.size} spec labels, ${bikeCount} bikes, ${specCount} specs (${linkedCount} linked to a component)`
  );
  if (integratedLeverCount) {
    console.log(`Brake Levers linked to the bike's integrated shifter: ${integratedLeverCount}`);
  }
  if (skippedFiles.length) {
    console.log(`Skipped (filename doesn't match <year>_<brand>_spec*.csv): ${skippedFiles.join(', ')}`);
  }
  if (nonRoadSkipped.length) {
    console.log(`Skipped ${nonRoadSkipped.length} non-road model(s) (NON_ROAD_SKIP): ${nonRoadSkipped.join('; ')}`);
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message || err);
    process.exit(1);
  });
}

module.exports = { buildCataloguePlan, renderCatalogueSql, listInputFiles, parseFilename, catalogueLabel, readComponentRecords, readComponentBrandNames, integratedBrakeLeverLink, normalizeForMatch, expandLabel, splitCellValue, matchComponent, explicitUnlinkOverride };
