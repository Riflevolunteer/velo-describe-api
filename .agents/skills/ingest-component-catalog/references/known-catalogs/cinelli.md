# Cinelli catalogs processed so far

## Guylaine 1995/96 and 1996/97 stem and handlebar lists — applied 2026-12-17

Both Guylaine catalogues (sources 675 and 676) list a forged alloy `Cinelli
Modell 1` stem in 70–110 mm at 258 g for 80 mm, and describe the X/A as its
reinforced version with a hidden clamp. This is read as the 1A, and 6489
`Cinelli 1A (winged "C" logo)` now ends in 1996 instead of 1990, on user
approval. The X/A entry (80–120 mm, 260 g at 80 mm) falls within 6502's
years. Both editions also list the Model 64 bar with a brake cable groove in
42 or 44 cm at 330 g, fitted only with the Cinelli stems because of its
diameter. That points away from the 26.0 mm specimen 2800, but no row was
changed: 2802 is titled as the 1980s model and the Guida '96 pass left the
64 unassigned among 2800–2802.
[Entries, decisions and previous values](cross-catalog-notes.md#guylaine-handlebar-and-stem-lists--applied-and-validated-2026-12-17).

## 1R stem date and fitment review — 2026-11-25 (applied and validated)

Before the update, live readback showed 6491 `Cinelli 1R (1/Record)` as 1980–1985, source 259, source_id `CD2D895C-E2AB-4947-89B8-6B53A646C8C9`, description `Cinelli 1R (1/Record), Italy, 277.5 grams (avg) 1982 Cinelli brochure: 22 and 22.2 mm, 9.5 to 14.5 cm.` The [VeloBase specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=CD2D895C-E2AB-4947-89B8-6B53A646C8C9) describes a winged-C front cover. 6492 is the early 1R, 1973–1979, source 549, with source_id `BD070DF6-9F75-4F81-98A7-F5420E1E49DF`. The two records are retained separately; generic model names alone do not establish which logo was fitted to each bike.

6491 has 11 bike-spec links. Four fall beyond 1985: Cinelli 850 SLX spec 2268 and 860 Record Corsa spec 2312, and Peugeot PZ 10 specs 14691 / 15652. The [Ten Speed Drive Imports Cinelli brochure](https://velobase.com/CatalogScans/Cinelli/Cinelli_10_Speed_Drive.pdf), PDF pp. 2–3, specifies Mod. 1/R on the 850 and 860. It has no printed year; source 45 is attributed to 1986 from the 38-year text and components, so that date is an inference. The [1987 Nishiki catalogue](https://bikalog.org/api/view/Nishiki/1987/nishiki-1987.pdf) explicitly prints 1987 on its cover and copyright and names `Cinelli 1R Alloy` on Carbon in the road specifications. This corroborates 1987 model availability independently of Peugeot, but it does not resolve the exact logo variant or prove an end of production. Nishiki's deferred bike catalogue is used as source evidence only; no bike ingestion is implied.

**Applied with user approval:** extended 6491 `year_to` from 1985 to 1987, treating the period 1R offering as the same later family represented by 6491. The 1987 model name establishes family availability, while assigning it to the winged-C specimen is an inference. Kept 6492, 6491's source, description and all links unchanged. The generator's `cinelli 1 r` override ends at 1985 for 6491 and was left unchanged; the date extension alone made no generator/live mapping changes. The `cinelli ir` and `cinelli mod 1 r` overrides already target 6491.

Validation: the exact-old-value guard selected one row, the approved update changed one row and the repeat changed zero. Readback confirmed 1980–1987, unchanged description, source 259 and all 11 bike links; 6492 remains 1973–1979. The generator/live comparison before and after matched over 24,829 specs: no gained or changed mappings and the same 15 pre-existing lost proposals. The quality report remained at zero errors; all four 6491 linked-date flags disappeared. Restore 1985 only after checking the current record and later evidence. Task-only SQL and snapshots removed after validation.

## Cinelli "Il Grande Ciclismo" brochure — 1982 (Cinelli_Accessories_2.pdf, 8 pp)

- First non-Campagnolo catalogue. Printer's imprint on the cover dates it
  1982 (Lito Mariani, Cislago). Component content is one spread (p 4):
  bar dimension table Mod. 63/64/65/66/67 (63 and 66 both named
  Campione del Mondo; 63 shallow 147/76, 66 deep 156/90), stems 1A / 1R /
  2A pista with length table, CMX and the openable "attacco apribile"
  stem, Unicanitor cutaway; p 3 photo of toe clips, Binda straps,
  Unicanitor variants and the M71 pedal. Pages 5-7 are lugs, shells,
  crowns, dropouts, clothing, helmets and bags (no category); p 8 tandem.
- Brand 227, 68 rows, no groups. Added (4, 1982, source_id
  MANUAL-CIN82-1982-*): Mod. 63 Campione del Mondo bar, 2A Pista alloy
  stem (6501 "Pista Steel" 1960-70 is the earlier one), CMX stem,
  openable handlebar stem.
- Years -> 1982: bars 2802 (64 80s), 2804 (65), 2806/2808/2810 (66 1980s
  logos), 2812 (67); stems 6489 1A winged C, 6491 1R; 3724 M71 (was 1971
  only); saddles 5331, 5335, 5332 (NULL -> 1970-82).
- Notes ("1982 Cinelli brochure"): bar dimensions on 64/65/66/67, stem
  lengths on 1A/1R, straps on M71, Unicanitor finishes. Guarded.
- Left: 2807 66 CdM 1950 and 2809 early logo 1960-70 (earlier versions);
  2800 26.0 clamp 1990; Cinelli_10_Speed_Drive.pdf in Downloads not yet
  processed.


## Cinelli catalogue (c. 1984) — cinellionly.blogspot.com "1980s Catalog" label, `data_source` 296

- Source: https://cinellionly.blogspot.com/search/label/1980s%20Catalog, three posts. Two
  documents: (A) Part I / II (2016, scans credited to Fabio), 20 page JPGs (s0 = 1454 x 2048),
  via Folli 45 Milano, five languages, no year printed; (B) 2011 post (Dale Brown scans, 8 pp,
  1024 x 768 max), a copy of the Il Grande Ciclismo brochure (source 23).
- Dating of A (user's call): c. 1984 from contents. TOUR saddle naming and Model C (Kitching
  1984 has Model C), no Volare and no Mod. L, CMX BMX line (CMX stem attested 1982).
- A, pages read: 03 bmx retro (CMX saddle, stem, seat pillar), 14 selle retro (saddle range).
  Skipped as out of scope: 01-02 accessories and shoes / cleats (mod. 1000, Uniblock), 05-06
  Laser frames, 07-08 gloves, 09-10 Ergal toe clips and Binda straps, 11-12 helmets, 15-18
  Supercorsa pista / strada frames, 19-20 bags; 04 and 13 are photo pages.
- Saddle range in A: Model A (Mod. 50 black plain, Mod. 55 black perforated, Mod. CMX blue /
  yellow / red perforated); Model 65 (65/N black buffalo, 65/C black chamois, 65/CM black
  calf); TOUR (steel frame, Rilsan shell, closed-cell foam padding: TOUR 2 chamois, TOUR 3
  buffalo in 13 colours, TOUR 4 calf); Model C (as TOUR, repeated-mark cover, black or brown).
- Added: 9922 Cinelli Mod. CMX (Model A) saddle, 9923 Cinelli CMX seat pillar (Seat Posts),
  both 1984.
- Years: 5326 Unicanitor Mod. 50 year_to 1976 -> 1984; 5335 Unicanitor #3 Buffalo Hide
  year_to 1983 -> 1984; 7098 CMX stem year_to 1982 -> 1984. No year_from moved.
- Descriptions rewritten (source_ref -> 296): 5326 (Model A); 5332 / 5335 / 5333 Unicanitor
  #2 / #3 / #4 = TOUR 2 / 3 / 4 (titles kept; the "1982 Cinelli brochure:" fragments dropped);
  9367 Model C; 7098 CMX stem: the old text said "two-bolt front clamp", the catalogue says
  four allen bolts in stainless threads (old text: "Short alloy stem with a two-bolt front
  clamp, pictured with the clamp halves separate. Il Grande Ciclismo brochure, 1982.").
- From B (source_ref -> 23, no year moves; user's call to treat it as an undated later copy,
  since the 1982 entry lists only Mod. 63-67): bar table adds Mod. 62 "Texas" (40 / 42 cm) ->
  2816 Cinelli 62 Los Angeles (description now names both), and Mod. 65/AIR "Criterium
  Ovalizzata" (40 cm, drop 147, reach 77) -> 9369 Cinelli Aero (kept 1984). Table columns:
  B = drop, C = reach.
- Left: Mod. 66 drop / reach reads ~154 / 88 on B against 156 / 90 in the 1982 entry (scan too
  small to overrule); 9083 Unicanitor 65 and 5337 Mod. 55 already match. The bike generator's
  bare 'unicanitor' override stays ranged 1950-76 on 5326.

## labibleduvelocataloguescinelli.blogspot.com "CINELLI 1985" (p/cinelli-198x.html) — checked 2026-10-30, no new source

- 19 images (s0 ~1500 x 2048): CINELLI 198X (4) = the Ten Speed Drive Imports bike brochure (850
  / 830 / 840 / 860, SLX Super Corsa framesets), already the 1986 Cinelli bike catalogue (source
  45); ACC (6) = workshop and truing stands Art. 60 / 61 / 62 / 70 / 76 / 77 / 82 / 84, out of
  scope; EQU (8) = Il Grande Ciclismo, the 1982 printing of source 23 (Merckx / Hinault cover,
  CMX stem on the component spread, bar table Mod. 63-67 only), plus lugs, shells, clothing,
  helmets, tandem; last image a 1985 "Progetto Laser" design article. Do not re-check.
- Settles the two printings of Il Grande Ciclismo: 1982 (this page; Hinault) and c. 1984 (the
  cinellionly Dale Brown copy; Fignon / Renault-Elf cover, Volare on the spread, adds Mod. 62
  Texas and 65/AIR, Mod. 64 / 65 gain 42 cm, Mod. 66 gains 44 cm). Column B of the bar table is
  drop, C is reach; the 2026 "1982 Cinelli brochure" notes had them swapped.
- Rewritten (source_ref 23, no year changes): 2802 Mod. 64, 2804 Mod. 65, 2806 Mod. 66 (widths
  per printing named inline, drop / reach corrected), 2808 Mod. 66 early logo 2 and 2812 Mod. 67
  (drop / reach corrected only).

## Ron Kitching catalogue (1960) — see cross-catalog-notes.md (`data_source` 297)

- The labibleduvelo "CINELLI 1960" page is Kitching 1960 excerpts; Cinelli rows from it (1960 bar
  numbers 11-18, stems No. 1 / 2 / 3, Super Corsa crank, Special BB and headset, chrome pillar) are
  recorded in cross-catalog-notes.md.

## Falcon parts catalogue (1970) — see cross-catalog-notes.md (`data_source` 352)

- 64 Giro d'Italia 38 / 40 cm (2801 confirmed); 6488 1A early version description adds Allen-key
  expander bolt and 8-13 cm sizes.


## Cinelli Catalogo Ufficiale (1973) — data_source 376; applied 2026-11-09

- Source: https://online.fliphtml5.com/eyudx/dkow/ (80 page images, original viewer resolution 1280 x 1600); official identification https://www.cinellivintage.it/copia-di-catalogues. PDF mirror https://bulgier.com/pics/bike/Catalogs/Cinelli/CinelliCat_1973.pdf timed out. Scan p 78 is a modern Cinelli Vintage Department colophon identifying the original as the official 1973 catalogue, digitised in 2019; not an original printer imprint.
- Scratchpad: /tmp/cinelli-1973/components.md and components.json (listing), db-rows.json (before snapshot), diff.json (proposed changes with old values), cinelli-1973.sql (applied, guarded/idempotent), after.json and applied.json (verified result). Three cheap transcription agents covered pp 1-27, 28-54, 55-80; main spot-checked stem mechanisms, tube/clamp diameters, saddle variants, Nitor sizes and colophon.
- Scope: 23 catalogue entries (7 handlebars, 5 stems, 8 saddles, 1 seatpost, M71 left/right counted separately). pp 8-29 bars/stems, pp 30-39 saddles/Nitor, pp 46-53 M71. Skipped/consolidated: pp 1-7 cover/company/Supercorsa frames; pp 16-17 stem diagrams; pp 40-45 straps, plugs, rollers, shoes; pp 48-49 shoes; exploded spare parts not standalone components; pp 54-55 helmets; p 56 blank; p 57 Columbus ad; pp 58-77 Columbus tubing/frame pieces; p 78 modern scan colophon; pp 79-80 blank.
- Added, all 1973-1973, brand 227 / group NULL / source_ref 376, UUID source_ids: 10974 Cinelli Nitor (Seat Posts, category 18), 10975 Cinelli Mod. 2, Pista (steel) and 10976 Cinelli Mod. 4, Stayer (Stems, category 22). Search text generated with scripts/search-text.js. Nitor: alloy post, 135/180 mm; diameters 26.2/26.4/26.6/26.8/27/27.2 mm in multilingual p 38 (Italian p 39 omits 26.6).
- User instructed Mod. 2 and Mod. 4 be kept as separate stems for now. 10975: chrome steel, 9-14 cm, 22.2 mm quill, about 65 degrees, plain/badged versions; retained 6501 Pista Steel (72 degrees, 7-13 cm). 10976: adjustable chrome steel Stayer, sliding extension, 22.2 mm quill, about 73 degrees; retained 6494 No. 2 Stayer (1960 nomenclature), no merge or retitle.
- Seven year_from values moved earlier to 1973 (old value): 7096 Mod. 63 (1975), 2804 Mod. 65 Criterium (1975), 9082 Mod. 19 Track (1976), 6492 early 1R/1Record (1976), 5333 Unicanitor 4 (1974), 9083 Unicanitor 65 range (1974), 5337 Mod. 55 (1974). All year_to values retained. No year_from moved later; presence establishes availability by 1973, not introduction.
- 6492 previously said "New for 1976", from Palo Alto 1976. Manufacturer catalogue overrides that introduction claim. Rewritten to retain actual 266.33 g average and distinguish 9-14 cm in 1973 from 10-14 cm in 1976. Generator override 'cinelli 1 r' lower bound changed 1976->1973, id 6492; later id 6491 unchanged.
- Descriptions rewritten/enriched on 14 rows: 9082,6492,5333,9083,5337,2798,2801,2809,2811,3724,5332,5335,6487,9320. Main points: 24 mm bar tube diameter is not the road stem's 26.4 mm clamp; early-logo bar rows used, later-logo dates retained; 1A sizes/quill/clamp and independent measured weights retained; Mod. 3 Sprint added to Sacchi 9320's description with historical length ranges; Tour de France 2/3/4 already present; 65/65C/65N map to aggregated 9083; M71 handed codes 71/S / 71/D, nylon plate 1000 and screws 1001 enrich 3724 rather than create handed duplicates. 2811 retains width 39 cm in 1973 versus 38 cm in 1978 explicitly.
- All 16 changed rows tagged source_ref 376; matched-but-unchanged rows keep provenance. No titles changed, no deletes/merges. Mod. 50 row 5326 unchanged (1950-1984); no inferred start-date correction from catalogue presence. Generic Unicanitor rows not assigned to photographed variants without further evidence. No immediately preceding complete edition compared, so no claims of new/dropped models.
- Load result: 16 updates, 3 component inserts, 1 catalogue source inserted. Verified all 19 rows, expected values/year bounds, titles/search_text, UUIDs, source_ref 376 and descriptions <=255 characters. Generator syntax and git diff whitespace checks passed.

## 1E stem attested on the c.1994 Proxima — 2026-11-13, user approved

- Cinelli c.1994 bicycle catalogue, source 378, spread 12 model table: Proxima PIANTONE is `CINELLI 1/E`. Existing row 6490 `Cinelli 1E` matched by model; no insert, retitle or description rewrite. Extended year_to 1986 -> 1994, source_ref 1 -> 378; retained year_from 1980. This is later bike-fitment evidence; the catalogue's working date is c.1994, not an original printed publication year.
- Linked bike stem spec 20245 -> 6490 with a Proxima/1994-scoped generator override for `cinelli 1 e`. Handlebar spec 20244 remains unlinked. Live before/after snapshots confirm the sole bike-link change; all 85 CSVs compared with only this mapping added (6330 -> 6331). SQL rerun zero changes. SQL/evidence: `/private/tmp/cinelli-proxima-1e/`.

## Giro d’Italia 26 later bike-fitment attestation — 2026-11-13, user approved

The December 4 review reads `25` in both cells by comparing the digits elsewhere on the same spread. Source 378 therefore leaves the clamp size unverified and its use as the 1994 attestation for 2800 needs review. The original approval and resulting records are documented below. [Bike-spec comparison and proposed correction](../../../ingest-bike-specs/references/known-catalogs/cinelli.md#giro-ditalia-printed-suffix-and-clamp-evidence--2026-12-04).

- Cinelli c.1994 bicycle catalogue, source 378, model table: the Unica and Supercorsa recorded `Giro d’Italia 26` handlebars identify existing row 2800 `Cinelli 64 Giro D'Italia (26.0 clamp)`. Extended year_to 1990 -> 1994, source_ref 1 -> 378; retained year_from 1990. This is later bike-fitment evidence, with the catalogue's c.1994 date a working attribution rather than a printed year. No new row or changes to earlier Giro variants.
- Linked bike specs 20226 (Unica) and 20208 (Supercorsa) -> 2800. Exact generator override ranged to 1994. All 85 CSVs compared: only these two mappings added, 6331 -> 6333 generated links. Live DB snapshots confirm those two NULL-link changes only; SQL rerun zero affected rows. Files: `/private/tmp/cinelli-giro26/`.

### Giro d’Italia 26.0 mm provenance review — 2026-12-05

VeloBase identifies the **2800** specimen by its 26.0 mm sleeve and records only a 1990s era. The circa-1994 bicycle table gives an unqualified `25`, and the December 1994 road test provides bar width on a separate build. The summer 1996 Rivendell catalogue still gives 26.4 mm as a general Cinelli specification. The original specimen therefore supplies firmer identity evidence for 2800 than the circa-1994 factory bicycle source. [VeloBase specimen](https://www.velobase.com/Pages/ViewComponent.aspx?Enum=112&ID=6C9D618E-7C4B-4466-8A0F-AC1505347FAD) · [Factory table and road-test evidence](../../../ingest-bike-specs/references/known-catalogs/cinelli.md#giro-ditalia-correction-and-road-test--2026-12-05).

**Applied and validated on approval, 2026-12-05.** The guarded transaction cleared the two links to **2800** before restoring `year_to` **1994 → 1990** and source **378 → 1**. This returns the historical database bucket for the 1990s specimen. It supplies no exact manufacturing dates. Database and public component API readback verified 1990–1990 and source 1, and the database count showed zero remaining links. The title, description, search text and `year_from` stayed as recorded. Replay affected zero rows. To reverse, match the restored fields before putting back the 1994 end and source 378 with the corresponding bike-spec changes. [Bike-spec validation](../../../ingest-bike-specs/references/known-catalogs/cinelli.md#giro-ditalia-correction-and-road-test--2026-12-05).

## Holdsworthy listings to 1966 and 1969 — 2026-12-20

Bends **9924** (11), **9925** (12), **9926** (13), **9929** (17) and **2799** (17D) now end in 1966, their last listing in the Holdsworthy 1966–67 edition (p. 63). Stem **6485** No. 1 Road now ends in 1969: the plain and badged steel stems run to the 1969–70 edition (p. 60). Evidence and validation: [Holdsworthy 1964–65, brackets to stems](cross-catalog-notes.md#holdsworth-bike-riders-aids-196465-brackets-to-stems-and-latest-introductions--applied-and-validated-2026-12-20).
