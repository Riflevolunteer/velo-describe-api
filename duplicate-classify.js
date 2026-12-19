// Groups component_detail rows that look like the same part and compares every
// pair, so scripts/duplicate-report.js can list merge candidates and variants.
// A candidate still needs review before merging. Rows share a group
// when brand, category and the title agree once parentheticals, accents,
// punctuation and spacing are ignored ("Weinmann AG 500 (hex socket center
// bolt, red)" and "Weinmann AG 500"). Each pair is then one of:
//
//   duplicate      same part: identical title and no year conflict
//   cosmetic       differs only by colour, lettering, label, washer or finish
//   configuration  double / triple, road / pista, size or fitting differences
//   generation     a different production run: year ranges that don't overlap
//                  or a "v2" / "later version" / "type 3" marker
//   review         the difference is none of the above; a person decides
//   variant        a cosmetic or duplicate row a person has reviewed and kept
//                  (REVIEWED_VARIANTS): a special edition, a finish sold as its own
//                  model, a marking that dates the part, or two runs under one title
//
// Only duplicate and cosmetic are merge candidates; the rest are real parts.

const { GENERIC_WORDS } = require('./link-classify')

const COSMETIC_WORDS = /\b(black|white|silver|gold|red|blue|green|grey|gray|yellow|orange|anodi[sz]ed|polished|painted|finish|lettering|lettered|incised|label|labelled|labeled|logo|washers?|cap nut|nut|hex socket|center ?bolt|centre ?bolt|decal|edition|font|engraved|stamped|color|colour|sticker|badge|printed|signature|on (the )?(levers?|body|barrel|backside)|in (a |an )?(circle|oval|ovals|indent|rectangle)|oblong rectangle|knurled)\b/i
// Fitting, construction and material differences: a different part, not a repaint.
// Drilling for lightness counts (Modolo Flash drilled / non-drilled, drilled cogs), and so do shape
// and machining: lever shape, plug, base, races, cup flats, bolt count, cable stops (cosmetic review
// 2026-10-28: Altenburger, Cyclo Benelux, Magistroni, STM, AVA, Way Assauto, SunTour Cyclone).
// The 2026-10-29 review pass added speed / cog counts, hub type, 700C, bends, eyelets, perforation, wood,
// stem and lever styles, knuckles, friction vs aero shifters, crank profile words and part codes (907AS).
const CONFIG_WORDS = /\b(double|triple|single|pista|strada|road|track|cross|tandem|mtb|touring|left|right|lh|rh|front|rear|quick release|qr|braze[- ]?on|clincher|tubular|\d+[ -]?(speed|mm|t|bcd)|bcd|short|long|cage|compact|(high|low|large|small)[ -]?flange|flange|pieces?|mount|clamps?|band|tab|spiders?|arms?|pins?|flutes?|fluted|rails?|springs?|wires?|taper|cottered|cotterless|expander|steel|alloy|alu(minum|minium)?|titanium|cro-?moly|chromoly|leather|suede|forged|smooth|slotted|holes|drilled|pulleys?|inner|outer|aero|sidepull|quill|girder|ferrule|sleeved|speed indicator|grooved|straight|(longer|shorter) lever|plastic body|plugs?|(squared|rounded) base|races|flats|milled|(one|two|single|twin)[ -]bolts?|stops?|(narrow|wide) (enlarged )?cent(er|re) section|\d+ ?(sp|cogs?)|cassette|freewheel|700c|quick releases|bends?|eyelets?|perforated|styles?|adjustable|wood(en)?|knuckles|porteur|drop|city|cent(er|re)pull|tips?|tension|(non)?covered|replac?e?able|swedged|relieved|round(ed)? base|vertical|parallelogram|underslung|depression|integrated|slot|friction|aerodynamic|(chain)?rings?|guard|narrow|\d+ ?g|no\. ?\d+|\d{3,4}[a-z]{1,2})\b/i
const GENERATION_WORDS = /\b(v\d|version|type \d|gen|generation|first|second|third|1st|2nd|3rd|early|earlier|later|late|new style|old style|mk ?\d|mark \d|prototype)\b/i
// Tyre casing density, wheel dimensions and fractional inch fittings describe
// construction or fitment, even when a qualifier contains only the measurement.
const CONFIG_DIMENSIONS = /\b\d+\s*tpi\b|\b(?:650|700)c?\b|\b\d{3}\s*x\s*\d+(?:\.\d+)?\b|\b\d+(?:-\d+\/\d+|\/\d+)?\s*(?:"|inch(?:es)?\b)/i

// Qualifiers in round or square brackets ("[black label]").
const parentheticals = (title) => (title.match(/\(([^)]*)\)|\[([^\]]*)\]/g) || []).map(s => s.slice(1, -1).trim()).filter(Boolean)
const dropParentheticals = (text) => text.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')

const fold = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// Title with parentheticals dropped, then reduced to letters and digits.
const groupKey = (title) => dropParentheticals(fold(title)).replace(/[^a-z0-9]+/g, '')

// Title kept whole (parentheticals included) but reduced the same way, except
// that "±" and "+" stay: "Mavic Comète ±" is a different wheel from "Mavic Comète".
const fullKey = (title) => fold(title).replace(/[^a-z0-9±+]+/g, '')

const yearOf = (value) => {
  const n = parseInt(value, 10)
  return Number.isNaN(n) ? null : n
}

// [from, to] or null when the row has no usable year. A missing end means the
// part is only known from one year.
function yearRange(row) {
  const from = yearOf(row.year_from)
  const to = yearOf(row.year_to)
  if (from === null && to === null) return null
  return [from ?? to, to ?? from]
}

// True only when both rows have years and the ranges don't overlap. With
// `touching`, ranges that share just an end year (1950-1965, 1965-1978) also
// count when both span more than one year: sequential runs when the titles
// differ, but under one title they are usually one part dated twice.
function yearsDisjoint(a, b, touching = false) {
  const ra = yearRange(a)
  const rb = yearRange(b)
  if (!ra || !rb) return false
  if (ra[1] < rb[0] || rb[1] < ra[0]) return true
  if (!touching) return false
  const spans = ra[0] < ra[1] && rb[0] < rb[1]
  return spans && (ra[1] === rb[0] || rb[1] === ra[0])
}

// Survivor: the row bike_specs already use most, then a catalogue-sourced row
// over a Velobase one (source_ref 1), then one with years, then the lowest id.
function pickSurvivor(rows) {
  const score = (r) => [
    r.used || 0,
    Number(r.source_ref) === 1 ? 0 : 1,
    yearRange(r) ? 1 : 0
  ]
  return [...rows].sort((a, b) => {
    const sa = score(a)
    const sb = score(b)
    for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return sb[i] - sa[i]
    return a.component_id - b.component_id
  })[0]
}

// Compare qualifier clauses rather than whole parentheticals. Shared speed counts
// must not hide a finish difference: (6 speed, gold) / (6-speed, silver).
function qualifierParts(title) {
  return parentheticals(title).flatMap(p => fold(p)
    .replace(/\b(\d+)\s*[- ]?\s*(?:speeds?|sp)\b/g, ', $1 speed,')
    .split(/[,;]/).map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean))
}

// How `row` relates to `survivor`.
function relate(row, survivor) {
  if (fullKey(row.title) === fullKey(survivor.title)) {
    return yearsDisjoint(row, survivor) ? 'generation' : 'duplicate'
  }
  const mine = qualifierParts(row.title)
  const theirs = qualifierParts(survivor.title)
  const difference = [...mine.filter(p => !theirs.includes(p)), ...theirs.filter(p => !mine.includes(p))].join(' ')
  if (!difference && fullKey(dropParentheticals(row.title)) === fullKey(dropParentheticals(survivor.title))) {
    return yearsDisjoint(row, survivor) ? 'generation' : 'duplicate'
  }
  if (yearsDisjoint(row, survivor, true) || GENERATION_WORDS.test(difference)) return 'generation'
  if (CONFIG_WORDS.test(difference) || CONFIG_DIMENSIONS.test(difference)) return 'configuration'
  if (COSMETIC_WORDS.test(difference)) return 'cosmetic'
  // A bare title beside a qualified one ("Sugino GT" / "Sugino GT (triple)")
  // is not a spelling variant; leave it to a person.
  return 'review'
}

const MERGE_CANDIDATE = new Set(['duplicate', 'cosmetic'])

// Cosmetic or duplicate rows a person reviewed and kept as real variants (2026-10-28, user's call:
// case by case, none merged). buildGroups reports them as 'variant', so they stop showing as merge
// candidates.
const REVIEWED_VARIANTS = new Map([
  [6277, 'finish model: LD-1600 Cyclone Black Series, listed separately from silver 6276 in SunTour No. 60 (1982); recorded 2026-11-13'],
  [4789, 'later design: SunTour XCD (1990), revised body and cable clamp beside RD-XD00-GX 4790; exact later code unverified (kept 2026-11-08)'],
  [387, 'special edition: Modolo Speedy La Vie Claire (levers)'],
  [887, 'special edition: Modolo Speedy La Vie Claire (brakes)'],
  [5564, 'special edition: San Marco Rolls 1986 World Championship'],
  [7427, 'finish model: Dura-Ace DA-100 silver beside the Black Series 4501'],
  [4106, 'finish model: Campagnolo Chorus short cage, graphite finish (1990-91, estimated) beside 4108; recorded 2026-11-15'],
  [4880, 'finish model: Alesa 913 Hard Anodized'],
  [2118, 'dating marking: Maillard Normandy cog lettered Normandy'],
  [2119, 'dating marking: Maillard Normandy body lettered Normandy on backside'],
  [3036, 'dating marking: Magistroni L. MAGISTRONI lettered on upper race'],
  [2551, 'dating marking: Simplex Competition LE SIMPLEX Bte SGDG badge (1949-55)'],
  [2021, 'marking: Zeus New Racer crank with circle Z only beside circle Z & ZEUS (kept 2026-10-29)'],
  [2033, 'marking: Zeus Supercronos crank with circle Z only beside circle Z & ZEUS (kept 2026-10-29)'],
  [862, 'marking: Milremo caliper lettered Lge LAM DURAL FORGE (kept 2026-10-29)'],
  [2057, 'dating marking: Caimi CAIMI beside BREV CAIMI (patent marking, 1960; kept 2026-10-29)'],
  [3113, 'marking: Stronglight A9 with Spidel locknut, own source 282 (kept 2026-10-29)'],
  [1896, 'dating marking: Stronglight 49D Marque Deposee (1960) beside Depose (kept 2026-10-29)'],
  [5798, 'marking: Huret Licence Satri beside JPR (kept 2026-10-29)'],
  [6201, 'two runs under one title: Simplex double, 1950-55 80 g beside the 1955-56 70 g 6200 (kept 2026-10-24)'],
  [6973, 'distinct part: Mavic Comète ± weighted rear disc, listed apart from the Comète in the 90/91 catalogue (kept 2026-10-30)'],
  [8461, 'distinct part: Araya 7X(N) 28.0 mm BMX rim beside the 32.2 mm 7X, same Araya source (kept 2026-10-30)'],
  [716, 'distinct part: Favorit Special F2671/6-2 beside F-2048/6-2, different part numbers (kept 2026-10-30)'],
  [5044, 'two runs under one title: Mavic (1960\'s?) 410 g rim beside the Mavic (1950\'s) 5043 (kept 2026-10-30)'],
  // Freewheel review 2026-11-06 (user's call): Regina gold may be the separate Oro quality, so gold / silver rows stay;
  // markings kept as dating marks, as 2118 / 2119.
  [2163, 'finish model: Regina Corsa 6 speed gold beside silver 2164 (gold may be Oro; kept 2026-11-06)'],
  [2186, 'finish model: Regina Futura 6 speed silver beside gold 2206 (kept 2026-11-06)'],
  [2199, 'finish model: Regina Synchro 90 6 speed gold beside silver 2207 (kept 2026-11-06)'],
  [2180, 'finish model: Regina Extra BX 6 speed gold beside silver 2181 (kept 2026-11-06)'],
  [2190, 'finish model: Regina G. S. Corse 5 speed silver beside gold 2189 (kept 2026-11-06)'],
  [2176, 'finish model: Regina Extra 7 speed bronze beside silver 2177 (kept 2026-11-06)'],
  [2051, 'finish model: Atom 77 6 speed silver cogs beside black 2050, both in the 1982 catalogue range (user decision, kept 2026-11-06)'],
  [2043, 'finish model: Atom 5 speed black cogs beside silver 2044 (kept 2026-11-06)'],
  [2042, 'dating marking: Atom 5 speed S.I.C.C. Made in Italy beside 2044 (kept 2026-11-06)'],
  [2036, 'dating marking: Atom 1 speed, no numbers with Atom, 4 ovals beside 2035 (kept 2026-11-06)'],
  [2037, 'dating marking: Atom 1 speed, no numbers, no ovals beside 2035 (kept 2026-11-06)'],
  [2039, 'dating marking: Atom 3 speed lettered Atom on backside beside 2038 (kept 2026-11-06)'],
  [2040, 'dating marking: Atom 3 speed no ovals beside 2038 (kept 2026-11-06)'],
  [2139, 'dating marking: Moyne 3 speed Made In France beside Fabrication Francaise 2138 (kept 2026-11-06)'],
  [2141, 'dating marking: Moyne 4 speed Made in France beside Fabrication Francaise 2140 (kept 2026-11-06)'],
  [2144, 'dating marking: Moyne 5 speed wide body Fabrication Francaise beside 2143 (kept 2026-11-06)'],
  [2252, 'dating marking: Super Champion 4 speed MADE IN FRANCE beside BREVETE SGDG 2253 (kept 2026-11-06)'],
  [486, 'two runs: Weinmann AG red anodized early levers (1960) beside the plain early levers 484 (1950) (kept 2026-11-06)'],
  // Ukai 1980 catalogue (source 354) numbers its own sub-models, each with its own part numbers (kept 2026-11-06).
  [10464, 'distinct part: Ukai Model 17(2), Nos. 3996-3999, 2.125 only, beside 17(1) 3985-3988'],
  [10465, 'distinct part: Ukai Model 17(3), Nos. 4060-4063, dimpled spoke holes, beside 17(1)'],
  [10467, 'distinct part: Ukai Model 16A(2), Nos. 3949 / 3954 (26x1-1/4, 27x1-1/4), beside 16A(1)'],
  [10468, 'distinct part: Ukai Model 16A(5), 700x28C / 27x1-1/8, 22mm, beside 16A(1)'],
])

// --- Near pairs: the same part under another brand row or another name ---
//
// buildGroups only sees rows of one brand whose titles agree outside the
// parentheticals, so it misses "Atom (5 speed)" vs "Maillard Atom (5-speed)",
// "Rigida 15/21" vs "Rigida AL 1521" and "Gipiemme Crono Special (906AS)" vs
// "Gipiemme Crono Special 906 A". findNearPairs pairs rows of one category whose brands are
// the same or in one family below and whose years overlap (or are missing),
// on any of:
//
//   code    the same part number (3+ digits, "15/21" read as 1521), rare in
//           the category
//   name    the same model words once brand, family, generic words and
//           numbers are gone, and no other row of the category has them
//   brand   one row's model is the other row's brand ("Maillard Atom" beside
//           an Atom row), with the same numbers in the qualifiers
//
// A pair is a lead for a person, not a merge: it says only that two rows
// probably describe one part.

// Makers that sold one part under each other's names. Pairs are allowed
// within a family, never across two families, so Atom and Simplex don't meet
// through Maillard.
const BRAND_FAMILIES = [
  ['maillard', 'atom', 'normandy'],
  ['spidel', 'simplex', 'stronglight', 'maillard', 'mafac'], // Spidel-badged parts
  ['huret', 'sachs huret', 'sachs', 'fichtel sachs'],
  ['suntour', 'dia compe'], // Dia-Compe made SunTour's brakes
  ['tange', 'tange seiki'],
  ['unica nitor', 'cinelli'], // Cinelli Unicanitor
]

// Near pairs a person has looked at and kept apart (first review 2026-10-26),
// as [lower id, higher id]. findNearPairs leaves them out unless asked; drop a
// line here to see a pair again.
const REVIEWED_NOT_DUPLICATES = [
  [5607, 12965], // Idéale 303: the 1939 dealer lists the leather and Dunlop tops as 4537 and 4540.
  [12706, 12963], // Idéale 103: dealer stock 4532 has the Dunlop top and 4531 has leather.
  [5612, 12691], // Leather No. 41 and the Idéale-Dunlop 41 listed as dealer stock 4526.
  [5614, 12692], // Leather No. 42 specimen and the separate Dunlop-top racing model on maker p. 11.
  [5638, 12741], // Leather ladies' No. 6 specimen and the Idéale-Dunlop 6 advertised in 1953.
  [3406, 12129], // Mavic 1999 pp. 14, 23: MR 601 road front specimen and the MX 601 MTB hub family.
  [6975, 12957], // Ksyrium SSC SL: undated silver-spoked specimen and the 2002–03 black wheel with silver inter-spoke milling.
  [12624, 13131], // Speedcity: 2003 135 mm M25400/01 wheelset and the later 2009 edition.
  [12627, 13133], // Crossmax SL Disc: 2003 M25100/01 770/915 g and 2009 690/840 g wheelsets.
  [12660, 13140], // 580 g D3.1 Disc / 2004 EX 823 Disc and the redesigned 657 g EX 823 Disc introduced in 2005.
  [12960, 13139], // 2003 manual pp. 31–32 distinguishes rim-brake X139 and OEM X139 Disc.
  [13137, 13138], // 2003 manual p. 32 lists eyeleted CXP 22 S and uneyeleted OEM CXP 22 N.
  [9695, 12524], // Canetti Olympic: 111 has a 210–230 g cotton casing. The 180 g Olympic has a silk casing.
  [6752, 9903], // Ribbed Clément Elvezia and the redesigned Elvezia 75 both carry Tipo 24.
  [7640, 12950], // Shimano 105 rear-only FH-1051-6/7 versus the combined freehub-and-front row that carries the generic Hubs links.
  [12737, 12738], // Idéale Maxi-Mousse 03: maker lists plain and quilted Skai finishes separately.
  [5583, 5610], // Franceix and Idéale No. 4: separately badged specimens with the same loop-spring layout.
  // Sachs MTB brochure reconciliation. See known-catalogs/huret.md.
  [3512, 12440], // Rival 7000 and earlier Rival ATB front hubs have distinct maker markings.
  [3512, 12973], // Polished Rival 7000 with ground ball races vs painted FB-M 7000 with cartridge bearings.
  [12523, 12974], // The 1994 price list gives separate order numbers for the rear and front disc hubs.
  [12439, 12453], // Rival ATB oval rings versus Rival 7000 ATB round rings.
  [12441, 12455], // Earlier Rival ATB rear hub versus the separately specified Rival 7000 ATB rear hub.
  // Simplex 1949–50 parts-book reconciliation. See known-catalogs/simplex.md.
  [1294, 1295], // Integral five-arm ring versus six-bolt split couplers.
  [2551, 2581], // Pivoted 1949 front lever versus earlier long-rod mechanism.
  [4635, 4639], // LE SIMPLEX early cage versus SIMPLEX JUY markings and cage.
  [4635, 4640], // Early cage versus older pinned cage plates.
  [4558, 12403], // Simplex Sélection Standard, articulated tensioner versus 1939 rigid tensioner.
  // Regina Oro construction review 2026-11-22. See known-catalogs/regina.md.
  [2179, 2182], // Five-speed BX versus threaded-cog Oro
  [2180, 2194], // Six-speed Extra BX versus threaded-cog Oro
  [2194, 2195], // Six-speed threaded-cog Oro versus Oro BX
  [2169, 12881], // Six-speed CX/CX-S versus the seven-speed CX-S configuration.
  // Tioga maker1989/1991 reconciliation applied2026-11-21; known-catalogs/tioga.md.
  [10841, 12212], // MTB-I triple-sealed versus separately offered double-sealed option
  [10841, 12213], // MTB-I triple-sealed versus separately offered standard option
  [12212, 12213], // Maker1989 p2 offers double-sealed and standard MTB-I configurations concurrently
  [11685, 12220], // City Slicker: existing700x32C versus maker1989 26in tyre configuration
  // Paul variant review 2026-11-21; known-catalogs/paul.md.
  [4369, 4370], // Independently photographed long-cage Powerglides: PAUL/flag decals versus engraved PAUL/USA; chronology unproved
  [4369, 12261], // Powerglide long-cage decal specimen versus maker's medium-cage offering
  [4369, 12262], // Powerglide long-cage decal specimen versus maker's short-cage offering
  [4370, 12261], // Powerglide long-cage engraved specimen versus maker's medium-cage offering
  [4370, 12262], // Powerglide long-cage engraved specimen versus maker's short-cage offering
  [12261, 12262], // Maker catalogue offers distinct medium and short cages
  [12027, 12200], // Branford stainless-pivot Love Levers versus maker1996 adjustable brass Slop Adjust configuration
  [12200, 12201], // Unsuffixed1996 catalogue Love Levers versus separately offered23mm Love Levers LP
  // Maker catalogues reviewed/applied 2026-11-21; specialized.md / ringle.md.
  [12193, 12194], // Specialized Blob: separately offered men's and women's saddles, scan0006
  [12197, 12198], // Specialized Compact Sealed Headset: alloy versus steel, scan0007
  [12048, 12199], // Ringlé Zooka quill: 25.4mm mountain versus 26.0mm road configurations, scan2354
  // Cobra: lightweight nubuck/Ergal versus the separately sold foam-padded version.
  // Bruegelmann 1982 p34 (220-240g / 320g), 1985 p100 (about 220g / 280g); kept 2026-11-19.
  [12091, 12093],
  [11827, 11828], // Guida '99 scan 07: Sintesi Diagram / Diagram 2, separate headings and -16/-17 degree angles; cross-catalog-notes.md
  [11881, 11882], // Guida '99 scan 14: Connex 905 nickel-plated steel / 905 Inox stainless steel
  [4168, 11703], // Victory LX review 2026-11-18: existing short-cage Victory versus the brochure's long-cage LX; campagnolo.md
  [4169, 11703], // Victory S3 short-cage specimen versus shield-logo long-cage LX
  [4172, 11703], // Early Leisure plastic insert/slotted screws/plain bolts versus later LX Phillips screws/engraved bolts
  [4356, 4357], // Mistral specimen review 2026-11-18: fixed cable stop versus round barrel adjuster; ofmega.md
  [6092, 6093], // Mistral specimen review 2026-11-18: smooth versus raised cable-entry bosses, as well as embossed/printed lettering
  [6094, 6095], // Premier specimen review 2026-11-18: narrow silver solid blades/D-ring adjusters versus broad black ribbed solid blades; ofmega.md
  [6094, 11702], // Premier silver solid blades versus 5224/5325 long cut-out retro-friction blades
  [6095, 11702], // Premier black solid blades versus 5224/5325 long cut-out retro-friction blades
  [11652, 11655], // Guida '96: Poggipolini High Profile front hubs, carbon/ergal versus ergal construction
  [11669, 11670], // Guida '96: MF Cronoradiale 030 aluminium versus carbon wheelsets
  [10681, 10682], // OMAS 120 S / 120 D: separately named in Guida '96; identical printed specs do not establish equivalence
  // Manual specimen review, 2026-11-17; cross-catalog-notes.md.
  [1657, 1659], // Nervar: conflicting 122/128 mm BCD; bare-arm vs complete-set weights are not comparable
  [2556, 2557], // Simplex Competition: star vs wreath dating badges, retained as versions
  [4634, 4642], // Tour de France: star vs wreath badge, separate documented versions
  [4634, 4643], // Tour de France: star/JUY vs wreath/winged SIMPLEX arm
  [4641, 4643], // Tour de France: plain pivot vs wreath badge; possible replacement pulleys on 4641
  [4642, 4643], // Tour de France: JUY patent inscription vs winged SIMPLEX arm
  [2295, 2299], // Campagnolo Record: four-hole cage vs three-hole narrow-band specimen
  [2295, 2300], // Campagnolo Record: four-hole vs three-hole outer cage
  [2299, 2300], // Campagnolo Record: narrow vs standard clamp band
  [2297, 2305], // Campagnolo Record 1052/1: second body (1970-77) vs first body (1960-69), distinct documented runs
  [3457, 3458], // Pelissier: no oil port vs oil port and retaining clip
  [3458, 3459], // Pelissier: oil port/clip vs no oil port; not just CP/Pelissier lettering
  [2791, 2794], // Belleri: drop bar vs flat/riser bar
  [2792, 2794], // Belleri: drop bar vs flat/riser bar
  [2793, 2794], // Belleri: black drop bar vs flat/riser bar
  [11428, 11429], // Ariake 77-17 vs 77-17-IS: separate codes in 1979/80 Miyata tables; miyata.md, 2026-11-17
  // Decisions already recorded in TODO/catalogue notes, registered 2026-11-13.
  [16, 17], // Cambio Rino: photographed English-thread cups vs Italian-thread complete set
  [544, 545], // Bowden Touriste: different arm profiles and cable-anchor construction in source photos
  [2122, 2131], // Sachs-Maillard: five-speed Normandy vs six-speed 13-24 freewheel
  [2583, 2584], // Simplex AV 223: metal mounting clamp vs moulded mounting body; different constructions
  [2518, 7434], // Shimano EA-200 code reuse: Dura-Ace EX vs earlier Dura-Ace front
  [2641, 8253], // SunTour Seven: separate 1976 row kept by prior decision
  [2644, 7848], // Sprint 9000 front: band clamp vs braze-on
  [2436, 2443], // Huret Pilot 3080-00 vs Hi-Stepper 3080-00 S ATB cage
  [2367, 9516], // Gipiemme Cronospecial 800AS vs Selectron 802 AE
  [2365, 9854], // Gipiemme Azzurra (Simplex-made) vs Azzurro SB 802
  [2295, 2300], // Campagnolo 0104007: four-hole vs three-hole cage
  [2439, 8960], // ARIS New Success and AV 66.3 D: separately dated versions by prior decision
  [2484, 7721], // Shimano FD-AT11 code reuse: 1979 Altus vs 1993 Altus
  [6276, 6277], // Cyclone silver vs separately sold Black Series
  [5973, 8812], // Campagnolo Syncro: renumbered version retained by prior decision
  [6239, 6240], // Simplex SLJ5057 silver vs black, retained by prior decision
  [6268, 6269], // SunTour Command: 6/7-speed vs 7/8-speed
  [6302, 6303], // SunTour Superbe Pro friction vs indexed shifters
  [6107, 6108], // Aris Classic: retained by prior review
  [6161, 6162], // Dura-Ace Black Series vs L-284, retained by prior review
  [9142, 9517], // Gipiemme Crono Special vs Selectron 870 SE
  [6050, 9143], // Gipiemme Crono Sprint 870 DS vs Sprint, retained by prior review
  [6334, 8854], // Zeus Gran Sport vs Ref. 11, retained by prior review
  [6335, 8854], // Zeus Gran Sport 254g vs Ref. 11; 254g is not a single-lever weight
  [6245, 6248], // Sturmey shifters retained by prior review
  [10724, 10725], // OMAS 132 vs 132 ST: different seals, axle ranges and weights
  [10728, 10729], // OMAS 130 vs 130 ST: different seals, axle ranges and weights
  [10477, 13013], // Gipiemme M 724 MTB vs Tecno 724 road, different rim dimensions
  [10474, 10475], // Gipiemme Tecno 716 PRO alloy vs C 716 PRO carbon rim
  [10476, 10478], // Gipiemme Tecno 416 road vs M 416 MTB
  [10476, 10518], // Gipiemme Tecno 416 alloy vs C 416 carbon rim
  [33, 40], // different part: Campagnolo Record Pista / Campagnolo 1046, Record Pista
  [681, 10977], // Dia-Compe DC400N and the longer DC-N calipers have opposite cable-stop arms.
  [660, 691], // different part: Dia-Compe 980 / Dia-Compe Gran Compe GC980
  [692, 9107], // different part: Dia-Compe Gran-Compe / Dia-Compe Gran Compe 710
  [1098, 8652], // different part: Weinmann AG Delta 531 Pro / Weinmann AG Delta 531
  [1115, 8340], // different part: Weinmann AG 1020 / Weinmann W 1020 (BMX)
  [1129, 1130], // different part: Weinmann AG 570 / Weinmann AG 570 TOP
  [8085, 8086], // different part: Dia-Compe 890 / 1020 / 1080, long-reac / Dia-Compe 890 C/R III, long-reach side
  [1291, 1292], // different part: Shimano Dura-Ace 7500 A-Type track rin / Shimano Dura-Ace 7500 B-Type track rin
  [1298, 1321], // different part: Simplex Touriste / Stronglight Touriste
  [1592, 8826], // different part: Gipiemme Dual Sprint / Gipiemme Dual Sprint 700135 (Mini)
  [1869, 1882], // Spidel badge variant: Spidel 106 / Stronglight 106
  [1879, 8811], // different part: Stronglight 104 bis / Stronglight 104
  [2039, 7237], // Atom vs Maillard Atom era: Atom (3 speed, lettered Atom on backsi / Maillard Atom (3-speed)
  [2040, 7237], // Atom vs Maillard Atom era: Atom (3 speed, no ovals) / Maillard Atom (3-speed)
  [2041, 7238], // Atom vs Maillard Atom era: Atom (4 speed) / Maillard Atom (4-speed)
  [2042, 7239], // Atom vs Maillard Atom era: Atom (5 speed, 'S.I.C.C. Made in Italy / Maillard Atom (5-speed)
  [2042, 8127], // Atom vs Maillard Atom era: Atom (5 speed, 'S.I.C.C. Made in Italy / Maillard Atom 77 (5-speed)
  [2043, 7239], // Atom vs Maillard Atom era: Atom (5 speed, black cogs) / Maillard Atom (5-speed)
  [2043, 8127], // Atom vs Maillard Atom era: Atom (5 speed, black cogs) / Maillard Atom 77 (5-speed)
  [2044, 7239], // Atom vs Maillard Atom era: Atom (5 speed, silver cogs) / Maillard Atom (5-speed)
  [3827, 3990], // different pedals (kept 2026-11-06): Maillard 700 quill racing pedal / Spidel/Maillard 700 (platform), Spidel-badged
  [2574, 7313], // different part: Simplex SJ A103 / Simplex SJ A103 MB
  [2589, 2595], // Spidel badge variant: Simplex Super LJ / Spidel/Simplex Super LJ
  [2661, 2662], // different part: SunTour FD-XD00-GX, XCD 6000 / SunTour XCD 6000 (1990)
  [2682, 2683], // different part: Zeus Alfa 65 / Zeus Alfa (push rod style)
  [8531, 8618], // different part: Nitto Mod. 185 / Nitto Mod. 185-H
  [2953, 2954], // finish variant, kept (cosmetic review 2026-10-28): Campagnolo C-Record (Century Finish) / Campagnolo 304/104, C-Record
  [3004, 3006], // different part: Gipiemme Crono Sprint 500CE (Economy) / Gipiemme Crono Sprint 500 BP
  [3747, 10966], // different pedals (kept 2026-11-07): Gipiemme Cronospecial 300AA monoblock / Special 300BB cage (sold as Cronospecial 300BB c. 1986-87)
  [3749, 10967], // different pedals (kept 2026-11-07): Gipiemme Cronosprint 300DD cage / Cronosprint 300CA monoblock
  [3752, 10966], // renumbered part kept apart (2026-11-07): Gipiemme Special 600154 (1970s) / Special 300BB (1984-87)
  [3256, 3273], // different part: Campagnolo 1006, Gran Sport / Campagnolo 1006/A, Sport
  [3408, 8160], // different part: Mavic 580 CX / Mavic 580 CX Piste
  [12646, 12647], // Mavic 2009 p.16: XC 717 Disc and rim-brake XC 717
  [12648, 12649], // Mavic 2009 p.16: XM 819 Disc and rim-brake XM 819
  [12654, 12655], // Mavic 2009 p.17: XM 317 Disc and rim-brake XM 317
  [12682, 12683], // Holdsworth 1949 p.17: separate Reynolds chrome and H.M. seat pillars
  [3404, 12101], // Mavic 1994 p.23: 571/2 Mavic CB cassette interface / 571/2 HG Hyperglide interface.
  [12104, 12105], // Mavic 1994 p.17: AR 572/2 Mavic cassette cartridge / AR 572/2 HG Hyperglide cartridge.
  [3708, 3709], // different part: Campagnolo 1037, Record Strada / Campagnolo 1037/a, Record Strada Super
  [3989, 7247], // Spidel badge variant: Spidel/Atom/Maillard 600 / Maillard Atom 600 Sport
  [4281, 4299], // different part: Huret Super Success 2470 S / Huret Success 2460 / 2470
  [4396, 4397], // different systems (kept 2026-11-08): Elysee 5/6-speed with rear preselection box / seven-speed Elysee 7 Sport
  [4401, 8957], // different generations (kept 2026-11-08): Rival 2850-00 has upper limit screws; AR 41.1 D has lower screws and a revised body
  [4303, 4304], // finish variant, kept (cosmetic review 2026-10-28): Huret Jubilee 2200 / 2252 / 2240 (firs / Huret Jubilee 2200 / 2252 / 2240 (firs
  [4600, 4669], // Spidel badge variant: Simplex LJ1000 T / Spidel LJ1000 T (Simplex)
  [4650, 4670], // Spidel badge variant: Simplex SLJ5000 / Spidel SLJ5000 (Simplex)
  [4789, 4790], // different designs (kept 2026-11-08): later XCD with revised body/cable clamp vs earlier RD-XD00-GX; titles no longer group together
  [5071, 8191], // different part: Mavic M 231 CD / Mavic M 231
  [5071, 9972], // different part (kept 2026-11-06): M 231 CD (hard anodised) / M 231 Ceramic (ceramic-coated braking surface)
  [8191, 9972], // different part (kept 2026-11-06): M 231 (neutral anodised) / M 231 Ceramic
  [9970, 9971], // different part (kept 2026-11-06): M 281 / M 281 CD (hard anodised), sold under their own designations
  [9980, 9982], // different part (kept 2026-11-06): Mavic 238 (26in MTB, 450g) / T238 (700c trekking, 500g)
  [5072, 8192], // different part: Mavic M 261 / Mavic M 261 CD
  [5183, 5184], // different part: Super Champion Gentleman / Super Champion Gentleman 81
  [5748, 5749], // different part: Campagnolo 1044, Nuovo Record (Superle / Campagnolo 1044, Record
  [5753, 5754], // different part: Campagnolo 1045, Record (Narrow) / Campagnolo 1045/a, Record Superlegero 
  [5905, 7305], // Spidel badge variant: Spidel SLJ 4164, Serie Sport Ref 01 / Simplex SLJ4164
  [6047, 7295], // Gipiemme badge variant (kept 2026-11-06, VeloBase photo: gold GIPIEMME plates): Gipiemme 4012 (Simplex LJ4012) / Simplex LJ4012
  [5989, 5990], // different part: Campagnolo 1013/5 1013/6, Record / Campagnolo 1013/6 Porta Catena, Record
  [6565, 6566], // different part: ITM 700 Replica / Italmanubri (ITM) 700 Replica Open
  [9470, 9471], // different part: ITM 500 SL / ITM 500 ATB
  [8387, 8388], // different part: Ritchey Mod Quad / Ritchey Quad
  [8157, 8158], // different part: Mavic TTM 504 / Mavic TTM 504 CD
  [9098, 9904], // different size (2026-10-30): Cycle Pro National 27 x 1 / 700 x 25, 270 g / National 1 1/8, 300 g
  [1136, 7929], // model-level row (paren scan 2026-10-30): Weinmann AG 610 Vainqueur 999 / Vainqueur 999 (610 / 750), user decision 4A
  [1148, 7929], // model-level row (paren scan 2026-10-30): Weinmann AG 750 Vainqueur 999 / Vainqueur 999 (610 / 750)
  [2891, 9413], // rebrand kept apart (user decision 2026-11-02): Philippe Franco-Americain 358 (1982) / ATAX Franco-America (1984)
  [2902, 9414], // rebrand kept apart (user decision 2026-11-02): Philippe Tour de France 357 (1982) / ATAX Tour de France (1984)
  [4019, 4020], // SunTour PL-XP01: steel axle (305 g/pr) vs VeloBase titanium-axle specimen (256 g/pr), 2026-11-16
  [4778, 4779], // SunTour RD-6300 XC: standard vs VeloBase three-pulley cage, 2026-11-16
  [4751, 7827], // SunTour RD-6700 Le Pree: VeloBase three-pulley cage vs GT long cage, 2026-11-16
  [4149, 4151], // Super Record: textured first-generation PAT. 80 specimen vs signature-logo second generation, 2026-11-17
  [6028, 6029], // Favorit single levers: narrow lever with black grip vs broad dished bare alloy blade, 2026-11-17
  [3457, 3459], // Pélissier steel racing hubs: CP initials vs Pelissier name on the shell, kept as shell-stamp versions (user decision 2026-12-19)
]
const reviewedKey = (a, b) => `${Math.min(a, b)}|${Math.max(a, b)}`
const REVIEWED = new Set(REVIEWED_NOT_DUPLICATES.map(([a, b]) => reviewedKey(a, b)))

const REVIEWED_CONFIGURATIONS = new Set([
  // Powerglide cage lengths coexist in 1996 despite the legacy 1990 decade buckets.
  [4369, 12261], [4369, 12262], [4370, 12261], [4370, 12262], [12261, 12262],
  [10154, 13155], // Ritchey CompLite Road: 1-inch threadless (Guida '99 p. 94) and 22.2 mm quill (Guida '96 p. 107)
].map(([a, b]) => reviewedKey(a, b)))

const words = (text) => fold(text).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
const brandKey = (brand) => words(brand).join(' ')

function brandsCompatible(a, b) {
  const ka = brandKey(a)
  const kb = brandKey(b)
  if (ka === kb) return true
  return BRAND_FAMILIES.some((family) => family.includes(ka) && family.includes(kb))
}

// Title digits once "15/21" is joined up, without years, measurements or
// wheel sizes.
const numberText = (title) => fold(title)
  .replace(/(\d)\/(\d)/g, '$1$2') // "15/21", not "40 / 50 / 60"
  .replace(/\b\d+(\.\d+)?\s*(mm|cm|g|gr|grams|oz|in|t|teeth|holes?|h|psi|speeds?|v|bcd|deg|degrees?)\b/g, ' ')
  .replace(/(?<![a-z][-.]?)\b(19|20)\d\d\b/g, ' ') // not "MF-2000" or "LD-1900"
  .replace(/\b(700|650)\s*[abcx]\b/g, ' ')
  .replace(/\bx\s*\d+/g, ' ') // lengths: "AS-40E x190"

// Part numbers: tokens with a run of 3+ digits, hyphens and dots dropped and
// a Campagnolo-style "/G" suffix kept ("BB-A450" -> bba450, "1006/G" ->
// 1006g, "AL 1521" -> 1521). Two codes match when they are equal or one is
// bare digits equal to the other's digits, so "BB-A450" and "BB-M450" don't.
const codesOf = (title) => new Set(numberText(title)
  .replace(/(\d)\s*\/\s*([a-z]\b)/g, '$1$2')
  .split(/[\s,/()\[\]]+/)
  .map((t) => t.replace(/[-.]/g, ''))
  .filter((t) => /\d{3,}/.test(t)))
const codeDigits = (code) => code.replace(/\D/g, '')
const codesMatch = (x, y) => x === y || (codeDigits(x) === codeDigits(y) && (/^\d+$/.test(x) || /^\d+$/.test(y)))
// Every number, for telling two numbered parts apart ("No. 185" / "No. 187").
const numbersOf = (title) => new Set((numberText(title).match(/\d+/g) || []).map((n) => n.replace(/^0+(?=\d)/, '')))

// Catalogue words that number a part rather than name it.
const NUMBER_WORDS = new Set(['no', 'nr', 'ref', 'mod', 'art', 'cat', 'model'])

// Words outside the parentheticals, less the given brand words, numbering
// words and bare numbers; with `generic`, generic words go too.
function modelWords(title, dropWords, { generic = true } = {}) {
  const core = dropParentheticals(fold(title))
  return new Set(words(core).filter((w) => !dropWords.has(w) && !(generic && GENERIC_WORDS.has(w)) && !NUMBER_WORDS.has(w) && !/^\d+$/.test(w)))
}

const qualifierNumbers = (title) => new Set(parentheticals(title).flatMap((p) => fold(p).match(/\d+/g) || []))

const sameSet = (a, b) => a.size === b.size && [...a].every((x) => b.has(x))


function familyWords(brand) {
  const k = brandKey(brand)
  const out = new Set(words(brand))
  for (const family of BRAND_FAMILIES) if (family.includes(k)) family.forEach((name) => words(name).forEach((w) => out.add(w)))
  return out
}

// Cage and fitting codes that set two numbered parts apart (RD "T" / "GT",
// "GS" / "SGS"), on top of CONFIG_WORDS.
const VARIANT_CODES = /\b(t|gt|ss|gs|sgs|sp|lh|rh)\b/

// Words each title has and the other lacks, outside brand and numbers,
// parentheticals included: what tells the two rows apart.
function differingWords(a, b) {
  const drop = new Set([...familyWords(a.brand), ...familyWords(b.brand)])
  // A short prefix and its number are one word ("SLJ 4164" = "SLJ4164").
  const all = (r) => {
    const tokens = words(r.title).filter((w) => !drop.has(w))
    const merged = []
    for (const t of tokens) {
      const last = merged[merged.length - 1]
      if (/^\d/.test(t) && last && /^[a-z]{1,3}$/.test(last)) merged[merged.length - 1] = last + t
      else merged.push(t)
    }
    return new Set(merged.filter((w) => !/^\d+$/.test(w)))
  }
  const wa = all(a)
  const wb = all(b)
  return { onlyA: [...wa].filter((w) => !wb.has(w)), onlyB: [...wb].filter((w) => !wa.has(w)) }
}

// A real variant (double / triple, braze-on, v1 / v2), not the same part.
const isVariant = (a, b) => {
  const { onlyA, onlyB } = differingWords(a, b)
  const diff = [...onlyA, ...onlyB].join(' ')
  return CONFIG_WORDS.test(diff) || GENERATION_WORDS.test(diff) || VARIANT_CODES.test(diff)
}

// Each title names something the other doesn't ("Crono Special" / "Crono
// Sprint", "Uomo" / "Donna"): two models. One-letter and two-letter codes
// ("CN", "SL") don't count.
const twoModels = (a, b) => {
  const { onlyA, onlyB } = differingWords(a, b)
  const named = (list) => list.some((w) => w.length >= 3)
  return named(onlyA) && named(onlyB)
}

// Each row has a lettered part number the other lacks ("FD-XC00" / "FD-SP00",
// "FH-M900" / "HB-M900"), whatever else they share.
const lettered = (title) => numberText(title).split(/[\s,/()\[\]]+/)
  .map((t) => t.replace(/[-.]/g, ''))
  .filter((t) => /[a-z]/.test(t) && /\d/.test(t) && t.length >= 3)
const partNumbersDisagree = (a, b) => {
  const la = lettered(a.title)
  const lb = lettered(b.title)
  return la.some((x) => !lb.includes(x)) && lb.some((x) => !la.includes(x))
}

// How a and b are near, or null.
function nearReason(a, b) {
  if (a.category_id !== b.category_id || a.component_id === b.component_id) return null
  if (!brandsCompatible(a.brand, b.brand)) return null
  if (a.brand_id === b.brand_id && groupKey(a.title) === groupKey(b.title)) return null // buildGroups has it
  if (yearsDisjoint(a, b) || isVariant(a, b) || twoModels(a, b)) return null
  if (!partNumbersDisagree(a, b)) for (const x of a.codes) {
    if (!a.codeRare.has(codeDigits(x))) continue
    for (const y of b.codes) if (codesMatch(x, y)) return 'code'
  }
  // Two numbered titles are two parts unless they carry the same numbers,
  // whatever the words say ("BL-6207, 600EX" / "BL-6208, 600EX").
  const na = numbersOf(a.title)
  const nb = numbersOf(b.title)
  if (na.size && nb.size && !sameSet(na, nb)) return null
  // Every word must agree, generic ones included, or "Crono Sprint Triple"
  // would pair with "Crono Sprint".
  const drop = new Set([...familyWords(a.brand), ...familyWords(b.brand)])
  const wa = modelWords(a.title, drop, { generic: false })
  const wb = modelWords(b.title, drop, { generic: false })
  const rare = a.nameRare && b.nameRare
  if (rare && modelWords(a.title, drop).size && sameSet(wa, wb)) return 'name'
  if (brandKey(a.brand) !== brandKey(b.brand)) {
    // "Maillard Atom" beside "Atom": strip each row's own brand, then the
    // other's; what is left must agree, and so must the qualifier numbers.
    const own = (r) => modelWords(r.title, new Set(words(r.brand)))
    const minus = (set, brand) => new Set([...set].filter((w) => !words(brand).includes(w)))
    const ra = minus(own(a), b.brand)
    const rb = minus(own(b), a.brand)
    const named = own(a).size !== ra.size || own(b).size !== rb.size
    if (named && sameSet(ra, rb) && sameSet(qualifierNumbers(a.title), qualifierNumbers(b.title))) return 'brand'
  }
  return null
}

// rows as for buildGroups plus `brand` (the component_brand title). A code
// counts only when at most `maxCodeRows` rows of the category carry it, so
// "Shimano 600" doesn't pair every 600 part; likewise a set of model words
// only when at most `maxNameRows` rows share it, so "Vainqueur 999" or
// "Dura-Ace" doesn't pair every variant. Pairs in REVIEWED_NOT_DUPLICATES are
// left out unless `includeReviewed`. Returns { a, b, reason, reviewed } with
// a.component_id < b.component_id.
function findNearPairs(rows, { maxCodeRows = 3, maxNameRows = 2, includeReviewed = false } = {}) {
  const withCodes = rows.filter((r) => r.title).map((r) => ({ ...r, codes: codesOf(r.title) }))
  const codeCount = new Map()
  const digitsOf = (r) => new Set([...r.codes].map(codeDigits))
  for (const r of withCodes) for (const d of digitsOf(r)) {
    const k = `${r.category_id}|${d}`
    codeCount.set(k, (codeCount.get(k) || 0) + 1)
  }
  for (const r of withCodes) r.codeRare = new Set([...digitsOf(r)].filter((d) => codeCount.get(`${r.category_id}|${d}`) <= maxCodeRows))
  const nameKey = (r) => `${r.category_id}|${[...modelWords(r.title, familyWords(r.brand), { generic: false })].sort().join(' ')}`
  const nameCount = new Map()
  for (const r of withCodes) nameCount.set(nameKey(r), (nameCount.get(nameKey(r)) || 0) + 1)
  for (const r of withCodes) r.nameRare = nameCount.get(nameKey(r)) <= maxNameRows

  const byCategory = new Map()
  for (const r of withCodes) {
    if (!byCategory.has(r.category_id)) byCategory.set(r.category_id, [])
    byCategory.get(r.category_id).push(r)
  }
  const pairs = []
  for (const members of byCategory.values()) {
    members.sort((x, y) => x.component_id - y.component_id)
    for (let i = 0; i < members.length; i++) {
      for (let j = i + 1; j < members.length; j++) {
        const reviewed = REVIEWED.has(reviewedKey(members[i].component_id, members[j].component_id))
        if (reviewed && !includeReviewed) continue
        const reason = nearReason(members[i], members[j])
        if (reason) pairs.push({ a: members[i], b: members[j], reason, reviewed })
      }
    }
  }
  return pairs
}

// Words that only frame a parenthetical model name ("(type aereo)"), and
// words that negate the one after them ("(no Concor)").
const FRAME_WORDS = new Set(['type', 'model', 'mod', 'the', 'a', 'of', 'with', 'and', 'for', 'on', 'in'])
const NEGATIONS = new Set(['no', 'not', 'non', 'without'])

// Pairs of one brand and category where b's model name sits in its
// parentheticals and a carries it in the title ("Cambio Rino (type aereo)" /
// "Cambio Rino Aereo", "Gipiemme Special (?), Special (Strada)" / "Gipiemme
// 'Special' Strada"), which buildGroups misses. b's title words outside the
// brackets must all be in a's, and a's extra words all in b's brackets. A pair
// is dropped when a moved word is negated in b's brackets ("(no Concor)"), or
// when the bracket text left over (a's, and b's less the moved
// words) differs and names a configuration or generation, so "Normandy (small
// flange, de-luxe competition, Q/R)" doesn't pair with "Normandy Luxe
// Competition (red label, high flange)". Pairs in REVIEWED_NOT_DUPLICATES are
// left out unless `includeReviewed`. Returns { a, b, moved, reviewed }.
function findParenPairs(rows, { includeReviewed = false } = {}) {
  const outside = (title) => new Set(words(dropParentheticals(fold(title))))
  const inside = (title) => parentheticals(title).flatMap((p) => words(p).filter((w, i, ws) => !NEGATIONS.has(ws[i - 1])))
    .filter((w) => !FRAME_WORDS.has(w) && !NEGATIONS.has(w))
  const byKey = new Map()
  for (const r of rows) {
    if (!r.title) continue
    const k = `${r.brand_id}|${r.category_id}`
    if (!byKey.has(k)) byKey.set(k, [])
    byKey.get(k).push(r)
  }
  const pairs = []
  for (const members of byKey.values()) {
    for (const b of members) {
      const bIn = inside(b.title)
      if (!bIn.length) continue
      const bOut = outside(b.title)
      for (const a of members) {
        if (a === b || groupKey(a.title) === groupKey(b.title) || yearsDisjoint(a, b)) continue
        const aOut = outside(a.title)
        if (![...bOut].every((w) => aOut.has(w))) continue
        const moved = [...aOut].filter((w) => !bOut.has(w) && !FRAME_WORDS.has(w))
        if (!moved.length || !moved.every((w) => bIn.includes(w))) continue
        const aLeft = inside(a.title)
        const bLeft = bIn.filter((w) => !moved.includes(w))
        if (!sameSet(new Set(aLeft), new Set(bLeft))) {
          const text = [...aLeft, ...bLeft].join(' ')
          if (CONFIG_WORDS.test(text) || GENERATION_WORDS.test(text)) continue
        }
        const reviewed = REVIEWED.has(reviewedKey(a.component_id, b.component_id))
        if (reviewed && !includeReviewed) continue
        pairs.push({ a, b, moved, reviewed })
      }
    }
  }
  return pairs.sort((x, y) => x.a.component_id - y.a.component_id || x.b.component_id - y.b.component_id)
}

// rows: { component_id, brand_id, category_id, title, year_from, year_to,
// source_ref, used }. Returns groups of two or more, biggest first.
function buildGroups(rows) {
  const byKey = new Map()
  for (const row of rows) {
    if (!row.title) continue
    const key = `${row.brand_id}|${row.category_id}|${groupKey(row.title)}`
    if (!byKey.has(key)) byKey.set(key, [])
    byKey.get(key).push(row)
  }
  const groups = []
  for (const members of byKey.values()) {
    if (members.length < 2) continue
    const survivor = pickSurvivor(members)
    const pairs = []
    const sorted = [...members].sort((a, b) => a.component_id - b.component_id)
    for (let i = 0; i < sorted.length; i++) {
      for (let j = i + 1; j < sorted.length; j++) {
        const a = sorted[i]
        const b = sorted[j]
        const relation = relate(a, b)
        // Pair decisions and row-level kept variants survive any survivor change.
        // Protecting a reviewed row does not suppress other pairs in the group.
        const reviewed = REVIEWED.has(reviewedKey(a.component_id, b.component_id)) ||
          REVIEWED_VARIANTS.has(a.component_id) || REVIEWED_VARIANTS.has(b.component_id)
        const kept = ['cosmetic', 'duplicate', 'review'].includes(relation) && reviewed
        const configuration = REVIEWED_CONFIGURATIONS.has(reviewedKey(a.component_id, b.component_id))
        pairs.push({ a, b, relation: configuration ? 'configuration' : kept ? 'variant' : relation })
      }
    }
    // Retain the original survivor-relative view for callers; the report uses pairs.
    const others = pairs.filter(p => p.a === survivor || p.b === survivor)
      .map(p => ({ row: p.a === survivor ? p.b : p.a, relation: p.relation }))
      .sort((a, b) => a.row.component_id - b.row.component_id)
    groups.push({ survivor, others, pairs })
  }
  return groups.sort((a, b) => b.others.length - a.others.length || a.survivor.component_id - b.survivor.component_id)
}

module.exports = { groupKey, fullKey, yearRange, yearsDisjoint, pickSurvivor, relate, buildGroups, MERGE_CANDIDATE, REVIEWED_VARIANTS, codesOf, brandsCompatible, findNearPairs, findParenPairs }
