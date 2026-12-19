# Raleigh catalogs processed so far


## 1983 Winner front derailleur — 2026-12-19

The British *Racers* catalogue shows the Winner double on p. 14. The Winner column on p. 15 gives a 52/42T double for ten speeds, a 48T single for five speeds and a 46T single for the 47 cm five-speed. The photograph establishes a front changer on the double. The Custom A inset shows the outer cage from the drive side beside the chainring guard. Neither view identifies the inner spring push plate. Raleigh names the Eco gear family. Huret lists the regular Club II front (2379) and the S.P.P. version (8796). This qualifies the original audit finding for the ten-speed as well. [Raleigh, pp. 14–15](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf#page=14) · [Huret, 1978, pp. H7–H8](https://www.disraeligears.co.uk/site/huret_accessoires_cycles_cyclomoteurs_motos_-_1978.html).

**Applied and verified.** Spec **5008** on bike **263**, source **133**, changed from `Huret Eco` linked to **8796** to `Huret Eco (10-speed only)` with a NULL component ID. Readback found one front and one rear spec. Rear **5009** still links to **4399**, and both retain source **133**. The guarded update affected one row and zero on replay. The original and corrected CSVs generate the qualified front spec and guard both wordings against duplicate insertion. Across 25,944 compared specs, all 14 pre-existing generator differences matched the baseline. The integrity report returned zero errors and all 14 tests passed.

## 1987 Road Ace 12 cluster and chain — applied 2026-12-05

Cluster spec **8718** moved from MF-6208-6 2218 to CS-6208-6 **7563**: p. 14 prints `Shimano 600EX Cassette`. Chain spec **8717** was cleared from CN-UG20 7450: the page prints `Black/Silver`, which fits CN-6208 7232 or CN-6120 7473. This supersedes the 2218 and 7450 picks in the 1987 section below. The 1983 Road Ace 12 chain spec 4660 keeps 7450 pending the same review. [Evidence, validation and reversal](cross-catalog-notes.md#road-ace-and-signature-2-corrections--applied-2026-12-05).

## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited all live Raleigh specs (1970–89). Every link has the correct category.
The date and broad-freewheel flags are recorded calls. The maker/model
mismatches are aliases, such as Normandy for Maillard, G.B. for GB, ISCA for
Iscaselle and Alesa for Weinmann's rim line. The group-wording check found no
link that names a different part.

Linked five 1986 specs (source 223) whose printed SR codes match rows added
on 2026-11-29 from the 1986 Falcon catalogue, corroborated by Puch and
Maruishi ([Falcon notes](falcon.md)). The earlier Raleigh crank notes
predate those rows:
- Supercourse 8217 and Technium 480 USA 8317 `SR SAC 100 …` → 12905 SAC-100.
- Teton 8559 `SR SAC T310, 48/38/28, 170mm` → 12906 SAC-T310.
- Kodiak 8277 `SR FXC T310 forged alloy` → 12907 FXC-T310.
- Seneca 8549 `SR SP 452 alloy bear trap` → 11342 SP-452, which another
  Raleigh SP-452 spec already uses.

The values already name the code and are unchanged; the generator entries
are in `RALEIGH_NAMED_FITMENTS`. Still unlinked:
- Elkhorn `FXC T301` (not T310) and the AXC/CRC triples, CXC-624, CTC 612
  and 55G cranks, which have no exact rows.
- Teton `SP 518` stayed unlinked in this pass. The [2026-12-11 SR restoration](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#sr-restoration-review--2026-12-11) added bare SP-518 as 13144 and linked both the 1985 and 1986 Tetons (3629/8568). It also reinstated the 1986 Kodiak link to 12907 after the fitment-only removal.
- The Prestige Superbe Pro front hub, whose row starts in 1988.
- The Record Hero shifters, which have no shifter row.

Validation: the guarded SQL changed 5 rows and its rerun changed 0. The
regenerated 1986 SQL reloaded with 0 changes. The comparison matched
baseline, the integrity report had 0 errors with unchanged review findings,
and all 14 tests passed.

## Generic linked wording — named or unlinked, applied 2026-11-30

Rule: a linked spec must name its part. Where recorded evidence identifies the
part, the generic wording is replaced by the part name and the link stays;
otherwise the link is cleared and the catalogue text kept. 98 specs changed:
87 named and 11 unlinked. The generator reproduces both through
`RALEIGH_NAMED_FITMENTS`, and the generator/live comparison is unchanged from
its baseline.

- **Gran Sport front kept on 2050.** The 1977 Competition GS front
  `Campagnolo Gran Sport alloy` now reads `Campagnolo Gran Sport 2050 alloy`
  → **2316**. A relink to 3600/NT 2276 was applied the same day, then
  reverted: Campagnolo Catalogue 17 assigns the 2050 front to the 2240 Gran
  Sport group, and the 1978–84 fronts on the same model postdate the 3600.
  Row 2276's year_from is back at 1978.
- **Unlinked, ambiguous or unnamed:**
  - The 1986 Competition `Shimano 600` brakes: BR-6207 (970) and BR-6208 (972)
    both fit 1986.
  - The 1989 `Shimano … Q/R` front hubs (Strada, Chinook, Touriste) were
    linked to the FH-RM50 rear freehub by group guess.
  - The `Hatta steel CP sealed` headsets name no model.
  - Weinmann `700C narrow section` and `High Strength Narrow Section` rims and
    the 1973 `Narrow Alloy High Pressure` rim (Alesa not named).
- **Named from recorded evidence:**
  - Weinmann centre-pulls (1971–80, including the Raleigh/Weinmann wording)
    read `Weinmann Vainqueur 999 …`, the 610/750 family, as Falcon.
  - The 1970–74 Campagnolo cotterless cranks read `Campagnolo Record 1049 …`
    and the Campagnolo seat pillars `Campagnolo Record 1044 …`.
  - The 1986 Competition and Prestige `Shimano 600` parts read FD/RD/SL/HB/PD/
    FC/HP-6207. The catalogue does not say SIS. The 1981 and 1987 `Shimano 600
    EX` fronts and rears read Arabesque 6200, FD-6207 or RD-6208 SIS.
  - The bike-keyed 1988–89 cassettes and Biopace cranks are named by their
    groups.
  - 1982 Cinelli bar and stem: 65 Criterium and 1A, as the same models'
    1983–84 copies print.
  - Professional Track TTT stems → Record Pista (ARP2) and track bend; its
    Campagnolo 15T fixed sprocket → 763.
  - Others: Weinmann A124 for the concave-section wording, which the 1977
    A124 entry prints; Mavic Montlhéry Pro; SunTour Perfect wide ratio; Tange
    Levin MTB-225 (the 1986 copy names Levin); Shimano BL-Z306; Gran Sport
    3700 pedals; Sachs Huret Club AS (Eco S set).
- Values that already name the part, such as CTP5/CT-P5, AGC 250, MA60 and
  600AX, were left as printed.

## 1970 Raleigh — `1970_raleigh_spec.csv` (6 bikes, 114 specs, 23 linked)

- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1970.html
  (US edition, Raleigh Industries of America, Boston, form 170 20M; nine
  scans: cover, Carlton photo pages pp 5-7, back cover, a January 1969 dealer
  price list, and the Technical Specifications table, p. 9). Table
  transcribed by hand from crops; headers copied from the 1975 CSV.
- Models: Professional Mk II DL 180 (Limited Edition, 500 made), International
  DL 170, Gran Sport DL 160, Super Course DL 100, Grand Prix DL 115, Record
  DL 130. Not added: Competition DL 140 (price list only, no spec column),
  Superbe, Sports, Tourist, Sprite, Colt, Space Rider, Mountie, Mini, Chopper
  range, Fireball, Rodeo, Twenty, Folder (city / children's / hi-rise).
- Fixes: "Neuvo Record" -> Nuovo Record; Gears split into Derailleurs; Rear
  Cog -> Freewheels; sizes rewritten as `23.5"`.
- Override: Weinmann 999 (three wordings) -> 7929, ranged to 1970.
- Left unlinked: bare "Weinmann" (Record), Nervar / Zeus cranks, Atom pedals,
  Normandy hubs, Dunlop / Clement tyres, Wrights W3, Brooks B-15, TTT Grand
  Prix / AVA stems, Huret Luxe front. "Huret Allvit - Gents, Simplex - Ladies"
  front links to 2394 Huret Alvit (matcher pick, kept).
- Regression: the nine loaded Raleigh catalogues generate identical counts
  with and without the new override.

## 1971 Raleigh Carlton (US) — `1971_raleigh_spec.csv` (5 bikes, 95 specs, 22 linked)

- Source: https://theheadbadge.com/catalogs/1971-raleigh-carlton-catalog-usa/
  (four scans, `RaleighCarlton-1971-US-<n>.jpg` with the `-450xNNN` suffix
  dropped; cover, Grand Prix / Super Course page, Record page, and p. 4 with
  the spec table plus International / Professional blurbs). Raleigh Industries
  of America, Boston, FORM NO. 171 50M, so country US (stated; map entry
  `1971|raleigh`). The page says it is only the Carlton-built lightweights, not
  the full 1971 Raleigh catalogue.
- Models: Professional Mk III DL 180, International DL 170, Super Course DL
  100, Grand Prix DL 115, Record DL 130; titles and headers as the 1970 / 1972
  CSVs. Ladies DL-115L / DL-130L appear only in the blurbs, not as table
  columns. Nothing left out of scope.
- Fixes: Neuvo -> Nuovo Record, Huchinson -> Hutchinson, Stronglite ->
  Stronglight; footnoted West Coast only items kept in the size / colour cells.
- Overrides: none new. Weinmann 999 (7929), Campagnolo 44/52T crank (1496,
  1970-72), bare Campagnolo Record hubs (3260) and pedals (3708), Huret Luxe /
  Allvit and Simplex Prestige picks already cover 1971.
- Left unlinked, as 1970 / 1972: Brooks B-15, Nervar / Stronglight cranks,
  Atom pedals and hubs, Normandy hubs, Weinmann Tubular rims, Weinmann Center
  pull No. 144, tyres, Campagnolo 27.2mm seatpost, Huret Luxe as a front.

### 1971 US International DL 170 hubs, saddle and seatpost — 2026-12-19

Bike 524, source 231. The US Carlton folder (form 171 50M) names the three parts in the International column on p. 4. The archive identifies the cover pair as the Professional Mk III and International. The chartreuse bike on the right matches the International colour entry and shows its drivetrain side. [Cover photograph](https://www.kurtkaminer.com/1971raleighcarcat_us_01_lg.jpg) · [Archive caption](https://www.kurtkaminer.com/TH_raleigh_cat_us71carl.html) · [Model table](https://www.kurtkaminer.com/1971raleighcarcat_us_04_lg.jpg).

- **Hubs 9382 → 3260.** The table specifies Record hubs. On the cover, the front wheel shows a broad flange around the axle where the spokes attach. The freewheel partly obscures the rear hub. Raleigh’s US dealer plate gives the corresponding large-flange road pair as 1035A/P and shows the smaller 1034A/P alongside. Retain the existing high-flange Record link. [Enlarged cover](https://ebykr.com/wp-content/uploads/2026/12/ebykr-raleigh-1971-carlton-folder-usa-p01-scaled.webp) · [Dealer plate XVI-8](https://ebykr.com/wp-content/uploads/2026/12/ebykr-raleigh-1971-parts-and-accessories-campagnolo-usa-p09-scaled.webp).
- **Saddle 9384.** Retained `Brooks Professional` and cleared 5303 (Team Professional with large copper rivets). Raleigh gives the adjacent Professional Mk III a distinct Team Special designation. Rivet size is indistinct on the International cover photo. Reports of small rivets on surviving green and champagne bikes give a lead but cannot establish the factory specification. [Specimen accounts](https://www.sheldonbrown.com/retroraleighs/international.html).
- **Seatpost 9385.** Restored `Campagnolo 27.2mm` from `Campagnolo Record 1044 27.2mm` and cleared 5749. Raleigh’s dealer plate lists 1044 under IBM 145895, but its diameters jump from 27 to 27.4 mm. The plate does not identify a post for the DL 170, and the cover does not resolve the clamp. Campagnolo also published the 1044/a Superlight in its November 1971 supplement. Neither catalogue establishes the fitted version. [Dealer plate XVI-11](https://ebykr.com/wp-content/uploads/2026/12/ebykr-raleigh-1971-parts-and-accessories-campagnolo-usa-p12-scaled.webp) · [Campagnolo supplement](https://ebykr.com/library/campagnolo-catalogue-16-supplement-1971/).

The approved update affected two rows and zero on rerun. Live readback confirmed NULL links on 9384 and 9385 with the catalogue wording and the Record hub link on 9382. Across 25,944 specs in 127 catalogues, the post-application comparison reproduced the 14 pre-existing differences.

## 1972 Raleigh (US, inferred) — `1972_raleigh_spec.csv` (7 bikes, 133 specs, 35 linked)

- Source: https://www.sheldonbrown.com/retroraleighs/catalogs/Raleigh-Catalog-1972.pdf
  (7-page excerpt, 1659 KB, PDF metadata title "75a"; page 1 cover, pp. 2-6
  model photo pages for the Professional range, International, Gran Sport,
  Super Course and a ladies' mixte, p. 7 "Technical Specifications"). No year,
  printer or price on any page: the 1972 date is Sheldon Brown's filename,
  supported by the range (Professional Mk IV exists; no Competition Mk II
  DL 165 or Super Course TT DL 105, both in the 1973 catalogue). Country US is
  inferred (DL model numbers, weights in lbs, same line-up as the 1970 and 1973
  US editions); `data_source` country set through the generator map.
- Table transcribed by hand from a 260 dpi render, headers and titles as 1970 /
  1973. Models: Professional Mk IV DL 180, Professional Track DL 175,
  International DL 170, Gran Sport DL 160, Super Course DL 100, Grand Prix DL
  115, Record DL 130. Not added: Grand Prix 24 DL 114 (18" frame, 24" wheels,
  steel stem and rims: children's). Typos fixed: "Neuvo Record" -> Nuovo
  Record, "GB Raddoneur" -> GB Randonneur, "Stronglite" -> Stronglight. Track
  derailleur blank -> "None" (as 1973-75); Track rear cog "None" kept.
- Overrides: Weinmann 999 wordings (with quick release hand-lever, bare)
  ranged to 1972 (-> 7929, as 1970 / 1973-75); 'campagnolo 44 52t' ranged
  1970-72 -> 1496 (1049 Nuovo Record Strada v4, the 1973 International pick;
  judgment: the table does not name the crank). The latter also back-filled the
  1970 Professional Mk II and International (23 -> 25 linked).
- Left unlinked: Record Q.R. hubs (flange not stated), Normandy hubs, Weinmann
  Type 293 / 294 and Special Lightweight rims, Hutchinson tyres, Brooks B15 (the
  Standard / Narrow / Swallow rows are all dated 1950-60), Stronglight and Nervar
  cranks, the Track's Pista pedals and hubs, Rattrap pedals, Record "Weinmann
  Center Pull".
- Regression: the other 41 CSVs regenerate unchanged except 1970 (+2, above).

## 1973 Raleigh — `1973_raleigh_spec.csv` (9 bikes, 170 specs, 55 linked)

- Header "Weight." (trailing period) is mapped in BIKE_FIELD_LABELS.
- This catalog motivated the single-word-title rule: Brooks B17N, Simplex
  14/24T and Nisi/AVA rims were all linking to brand catch-all rows.
- Period choices (1973): Nuovo Record front → Record 1052/1 (1973-1977), rear
  → 1020/A v3; Campagnolo Record brakes → 2040 standard reach pre-CPSC;
  Record hubs → 1035 high flange, track → 1036 Record Pista; Huret Jubilee →
  4-hole front / first-version rear; Brooks B17N → B17 Champion Narrow, B17 →
  Champion Standard, Professional → Team Professional, Team Special → the
  "Team Special" row; Clement Criterium Silk → Criterium Seta.
- Brand rows kept deliberately: Simplex freewheel, Nisi, AVA.
- Left unlinked: Weinmann 999 (a dozen Vainqueur variants), New Simplex Maxi
  (no row), Raleigh-branded parts, G.B. Maes bars.
- 2026-10-05 re-link pass: "G.B. Forged Alloy" stem (International,
  Competition Mk II) -> 6533 GB Forged; it was ambiguous with the 1950s
  Hiduminium spearpoint row.
- 2026-10-05: Professional Mk IV `1/2" x 3/32" Regina ORO` chain -> 1382
  Regina Extra 50 Oro (the Regina Extra C/7 109/E catalogue's only
  1/2 x 3/32 oro chain; four oro rows had competed).
- 2026-10-06, checked against the scan the CSV came from:
  https://www.retrobike.co.uk/archive/1973-raleigh-catalogue.1211/ (73.pdf,
  11 pages, US edition — Raleigh Industries of America, Boston; covers pp
  2-9, the Technical Specifications table p. 22 cut off at the Grand Prix
  DL 115 column, and the back cover; the Record DL 130 column and pp 11-20
  are not in it, so Record is unverified). The download needs the archive
  page's cookies first (a bare GET returns 406). Fixes: Professional Track
  crank "Campagnolo Pista 49T" -> 48T (override re-keyed, still 1505);
  Professional Mk IV "Tee Clips" -> Toe Clips; Gran Sport tyres "Wired-on"
  -> "Wired-bead"; 5 blank Chain cells (Competition Mk II, Gran Sport,
  Super Course TT, Super Course, Grand Prix) -> 1/2" x 3/32"; bike rows:
  Gran Sport sizes gain 20.5", Super Course TT weight 26.5 -> 28-29 lbs.
  Rows 310 / 317 / 378 deleted and reloaded; data_source 36 citation now
  names the scan. 165 -> 170 specs, still 54 linked. Not added: the
  Super Course Ladies DL 100L (in the p. 9 text, no spec column).

## 1974 Raleigh — `1974_raleigh_spec.csv` (10 bikes, 187 specs, 68 linked)

- Source: https://www.retrobike.co.uk/archive/1974-raleigh-catalogue.1190/
  (r74.pdf, 25 pages, img2pdf scan, no text layer; US edition, Raleigh
  Industries of America; download needs the archive page's cookies first).
  CSV written by hand (scratchpad script) from the Technical Specifications
  table p. 23, read from 300-600 dpi crops; headers copied from the 1973 CSV
  so labels line up. `data_source` citation names the scan.
- Table models only (same scope as 1973): Professional Track DL175, Team
  Professional DL185 (new), Professional Mk IV DL180, International DL170,
  Competition Mk II DL165, Gran Sport DL160, Super Course Mk II DL100 / 100L,
  Grand Prix DL115 / 115L, Record DL130 / 130L, Super Tourer DL135 / 140
  (new). Lady's versions share their gents' column. Not added: Sprite 27,
  Superbe, Tourist, Sports, Ltd, Folder, Chopper, Record 24, Colt, Space
  Rider, Mountie (text + size/colour box only). Track brakes / derailleur
  blank in the table -> "None" (1973 convention). Super Tourer weight 26¼ lbs
  -> "26.25 lbs.".
- Overrides: the 1973 picks re-keyed for 1974 wording ("Large Flange" for
  "Wide Flange", ", 10 speed" suffixes, "Leather Team Special" word order,
  "D'Oro"); Team Professional Super Record parts -> RD 4148 (4001 1st gen),
  crank 1509 (1049/A), pedals 3716 (4021), seatpost 5759 (4051); New Huret
  Challenger -> 2388 / 4273; Clement Strada 66 -> 6775. Weinmann centre-pulls
  -> 7929 Vainqueur 999 (table drops "999", but the International text p. 6
  says "Weinmann 999 center pull"). "Campagnolo Record Large Flange" is the
  Track's hub here and a road hub on the 1975 Motobecane — override ranged
  to 1974 -> 3270 (1036 Pista) / 1975 -> 3260 (1035).
- Left unlinked: Super Record front mech and hubs (high / low flange
  ambiguous), Weinmann Alesa rims (only Alesa H.P. row dated 1963), G.B.
  Maes bars, Symetric side-pull, T.A. / Stronglight / Nervar cranks, Simplex
  Maxi, Nisi rims, Raleigh-branded parts, generic sizes.
- Exposed a splitter bug: "Campagnolo Nuovo Record, 12 speed" in the
  Derailleurs column would have split by position (front = groupset, rear =
  "12 speed"). splitCellValue now only splits by position when a part carries
  its own label's hint word and none carries another's; all 14 loaded
  catalogs regenerate to unchanged counts.

## 1975/76 Team Professional front review — 2026-11-20, applied and validated

Both US catalogues' printed p.3 drivetrain close-ups show a solid-cage,
silver-link **1052/1 Record**, existing 2297, despite the group-level
`Campagnolo Super Record 12 Speed` wording. Applied specs 4261/7878:
2313→2297, preserving sources 130/221 and raw wording, with an exact
bike/year-scoped generator exception. This supersedes using those bikes to
date the black-link 1052/SR to 1975. Readback and zero-change SQL rerun verified;
the full loaded-catalogue comparison preserves the baseline finding set.
See [evidence and validation](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#early-fitment-follow-up--2026-11-20-applied-and-validated).

## 1974–76 International stem review

The printed US tables name GB Neta for the International DL 170 in all three
years. The 1974 and 1975 specs 4120/4307 now link to 6541, matching 1976 spec
7924. The six other 1976 bikes listed with the standard GB forged alloy stem
retain their GB Forged links, now dated through 1976. [Scans and live validation](../../../ingest-component-catalog/references/known-catalogs/gb.md#197476-us-raleigh-stem-follow-up).

## 1975 Raleigh — `1975_raleigh_spec.csv` (10 bikes, 187 specs, 68 linked)

- Source: https://www.retrobike.co.uk/archive/1975-raleigh-catalogue.1191/
  (r75.pdf, 24 pages, 150 ppi JPEG scan, no text layer; US edition;
  download needs the archive page's cookies first). CSV written by hand
  (scratchpad script) from the Technical Specifications table p. 23, read
  from 400 dpi crops; headers copied from the 1974 CSV. `data_source` 130
  citation names the scan (UPDATE appended to the load file).
- Models: Team Professional DL-185, Professional Track DL-175, Professional
  Mk IV DL-180, International DL-170, Competition Mk II DL-165, Gran Sport
  DL-160, Super Course Mk II DL-100 & 100L, Grand Prix DL-115 & 115L, Record
  DL-130 & 130L, Super Tourer DL-140 (the DL-135 5-speed is gone).
- Source fixes in the CSV: Super Tourer chain printed `1/24" x 3/32"` ->
  `1/2" x 3/32"`; "Prugnet 62 A" / "Prugnant 62A" lugs -> Prugnat 62A (1974
  spelling); line-break hyphens rejoined ("Compe-tition"). Track brakes /
  derailleur blank -> "None"; Extras blank for Super Course, Grand Prix,
  Record. Weights 22½ / 26¼ -> "22.5 lbs." / "26.25 lbs.".
- Overrides: 1974 picks re-keyed for 1975 wording (Weinmann "999
  Centerpull" -> 7929; Huret Challenger / Challenger Deluxe -> 2388 / 4273;
  Huret Jubilee 10 Speed -> 2396 / 4303; Record Pista Large Flange -> 3270,
  Record Strada Large Flange Q/R -> 3260; Normandy Competition word order ->
  3388; Regina D'Oro chain -> 1382; Brooks Professional Team Special ->
  5304; Nuovo Record Cotterless -> 1496; Pista 165 mm -> 1505). Team
  Professional: brakes now "Campagnolo Super Record" -> 582 (4061 Super
  Record v1, 1974-82) instead of 1974's 2040 Record; RD 4148, crank 1509,
  pedals 3716, seatpost 5759 as 1974. Simplex Prestige rear stays 4583
  (dated 1971-74, closest row).
- Left unlinked: Super Record front (DB rows start 1979) and hubs (high /
  low flange ambiguous); Gran Sport "Normandy Large Flange Q/R Alloy" (Sport
  vs Competition); Weinmann Symmetric (1970 black / red label rows); T.A.
  Criterium, Nervar, Maillard 13-26, Simplex Maxi, TTT Franco Belge / Track
  bend, Raleigh-branded parts. All loaded catalogs regenerate unchanged.

## 1976 Raleigh (US) — `1976_raleigh_spec.csv` (10 bikes, 187 specs, 69 linked)

- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1966.html
  — the blog files it under 1966, but it is the US "Raleigh Lightweight
  Bicycles" catalogue of 1976 (25 pages; price lists on pp 23 and 25 dated
  "MAR. 26, 1976", Raleigh Industries of America; DL-185 Team Professional did
  not exist in 1966). Ingested as 1976 at the user's instruction. Distinct
  from the UK 1976 brochure that was transcribed and reversed (see above).
  Technical Specifications table p. 22, transcribed by hand from crops.
- The International DL 170 stem 7924 now links to GB Neta 6541, confirmed
  in the table's Stem row. [Scan, old link and validation](../../../ingest-component-catalog/references/known-catalogs/gb.md#raleigh-forged-stem-link-review--2026-11-22).
- Models: the 10 table columns (Team Professional through Super Tourer,
  titles as 1975). Not added: Record 24 / 26 (price list only), Sprite 27,
  Sports, Superbe, Tourist, Folder, LTD, MX, Colt, Space Rider, Mountie.
- Fixes: Super Tourer chain "1/24"" -> 1/2"; "Prugnet 62 A" -> Prugnat 62A;
  weights 22.5 / 26.25 lbs.; Track brakes / derailleur blank -> "None".
- Overrides: Weinmann 999 centerpull wordings ranged to 1976 -> 7929; Team
  Professional crank (1976 wording) -> 1509; bare `27 x 1-1/4"` rims -> null
  (hit the Rigida brand row 5153). Alesa rims link to 7928 unaided.
- Generator fix: COMPONENT_OVERRIDES defined `Freewheels` twice, the later
  block shadowing the earlier (dead since 3625d8f). Merged; every loaded
  catalogue regenerates equal or higher. `Cassettes` and `Shifters` are also
  duplicated and still shadowed; not yet merged.
- Left unlinked: Weinmann Symmetric, Nervar / T.A. / alloy-disc cranks,
  Normandy hubs with no flange stated, Simplex Maxi, tyres, bars and stems
  with no model row.

## 1977 Raleigh — `1977_raleigh_spec.csv` (6 bikes, 95 specs, 22 linked)

- Source: https://www.retrobike.co.uk/archive/1977-raleigh-catalogue.1345/
  (r.pdf, 24 pages, scan with no text layer; US edition, Raleigh / Rampar;
  download needs the archive page's cookies first). No combined table: one
  model per page with its own "Specifications" block. Transcribed by hand
  from 400 dpi crops of pp. 3-7 and 11; `data_source` 131 citation names
  the scan.
- The Competition GS stem 4453 now links to GB BiBa 6537, confirmed in
  the p. 4 Handlebar specification. [Scan, old link and validation](../../../ingest-component-catalog/references/known-catalogs/gb.md#raleigh-forged-stem-link-review--2026-11-22).
- Scope (user's choice): Raleigh derailleur lightweights only —
  Professional Mk V, Competition GS, Super Course, Grand Prix, Record
  Limited, Record 24. Not added: Rampar R-One / R-Two / R-Three / R-Four
  10-speeds (if wanted later, user said title them "Rampar R-One" etc.
  under Raleigh), Tourist, Sprite 27, Sports, LTD, and the kids / hi-rise /
  BMX models (Space Rider, Mountie, Grifter, MX, Rampar R-5 to R-16).
- The "Gears" line was split into Derailleurs / Freewheels / Shifters;
  "Wheels" into Rims / Hubs; Handlebar line into Handlebars / Stems. Kept
  as printed: Super Course 27" size, 14-34 freewheels (Grand Prix, Record
  Limited), Grand Prix 27 x 1-1/4" rims vs 27 x 1-1/8" tyres, "Cortone".
  No weights in the source.
- Overrides: Mk V brakes "Campagnolo Record side pull" -> 573 (2040
  pre-CPSC, ranged to 1978); Mk V crank -> 1496 (as 1975); Mk V Brooks
  Professional "with copper rivets" -> 5303 (copper = standard Team
  Professional; 5304 Team Special is the polished-rivet one); Competition
  GS: Gran Sport rear -> 4085 (3500 Nuovo Gran Sport), Weinmann Carrera ->
  1167 (earlier), Nuovo Tipo small flange -> 3230 (1251), Brooks
  Professional -> 5303; Super Course: SunTour Cyclone rear -> 4735
  (RD-1700), Raleigh/Weinmann 610 -> 1138, Atom small flange -> 3183;
  Normandy Sport forged large flange -> 3390; Record 24 "Challenger" ->
  Huret 2388 / 4273.
- At ingestion, left unlinked: Gran Sport front (rows start 1978) and crank (3320 ends
  1975, 0304 starts 1980); Compe V front (2602 vs 2603); Mk V bare
  "Campagnolo Record quick release" hubs (flange not stated); Raleigh/
  Weinmann forged centerpulls with no model; Weinmann A124 (only a 1983
  row); IRC Featherlight, SR 5RGII, SunTour bar-end / power shifters.
  All loaded catalogs regenerate unchanged.
- The 2026-11-28 crankset review confirmed the three-pin 3320 for the 1977
  Competition GS (4455) and corrected the 1978 and 1979 links (5854 and 8076).
  [Catalogue photos and validation](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#raleigh-competition-gs-gran-sport-cranksets--2026-11-28).

## 1978 Raleigh — `1978_raleigh_spec.csv` (7 bikes, 140 specs, 35 linked)

- Source: ebykr.com, "Ride With the Winner: Team Raleigh" US catalogue
  (https://ebykr.com/library/raleigh-1978-catalog-ride-with-the-winner-team-raleigh-united-states/),
  six scans: cover, contents, printed pp. 3-5 (Professional Mark V,
  Competition G.S., Super Course model pages) and p. 27 Technical
  Specifications grid; `data_source` 145. Model pages 6-12 are not
  scanned, so Super Grand Prix, Grand Prix, Record Ace and Record FFS/PPS
  come from the grid alone. Transcribed by hand (2026-10-08) from the
  grid, cross-checked with ebykr's transcription and the three model
  pages (they agree; the grid adds Atom 440 pedals for the Super Course).
- Scope as 1977: Raleigh derailleur lightweights only. Not added: Rampar
  R Four / R Two / R 1027 (grid columns 8-10). Titles kept identical to
  1977 ("Professional Mk V", "Competition GS") so the bikes key as the
  same models in a new year. Grid rows Wheel Base / Frame Angles folded
  into Extras; Derailleur row split into Front / Rear / Shifters.
- Overrides (1978 Raleigh block in the generator): Chains 'regina oro'
  ranged { to 1980: 1382 Extra 50 Oro, from 1981: 1380 Oro BX } — the
  matcher had hit the undated Oro BX (later revised: to 1984 → 1382, from
  1985 → null, as plain Oro does not identify BX; see cinelli.md 2026-11-30); 'shimano uniglide' -> 7450 CN-UG20; RD 'sun tour
  cyclone gt' -> 4738 RD-1800, 'raleigh sun tour vgt' -> 4705 RD-1500
  V-GT Luxe v2 (1978-82; the 1978 Super Grand Prix 5904 / Grand Prix 5924
  were unlinked on 2026-12-04, with a 1978 null in the override, as no
  maker-dated V-GT row covers 1978; see motobecane.md's Mirage VGT review), 'raleigh sun tour seven gt' -> 7788 RD-2000,
  'shimano positron' ranged { to 1979: null, from 1980: 4525 } (1978
  undecidable between Positron-II / EM / 400; the matcher exact-hit the
  bare 1980 velobase row, which the 1983 Silhouette keeps); Shifters
  'positron stem shifters' -> 7436 LC-410; Brakes 'weinmann 605 ... wheel
  guides' -> 1133 (the 605 variant dated 1978-80), 'raleigh weinmann
  short reach alloy center pull' -> 1138 Raleigh 610 (named as 610 on the
  1977 Super Course); Cranksets 'campagnolo nuovo record cotterless 42
  51t' -> 1496, 'campagnolo gran sport cotterless 42 52t 170mm' -> 1476
  3320 for the 1978–79 Competition GS after the crankset review above;
  'shimano ffs 40 52t 165mm' -> 1777 FFS; Freewheels Perfect
  14/28 and 14-34 -> 2245 PT-5000 (as 1983 Royal); Hubs Nuovo Record /
  Gran Sport / Atom small flange Q.R. -> 3259 / 3256 / 3183; Seat Posts
  Record / Gran Sport 27.2mm -> 5749 / 5734; Rims A124 -> 7776; Pedals
  'atom 440' -> 3662 (kept on the velobase row the 1973-77 Raleighs and
  1974/75 Motobecanes link; 7246 "Maillard Atom 440" from the Maillard
  catalogue is a duplicate to merge on the component side).
- Matcher picks checked: Record side pull 573 pre-CPSC (ranged to 1978),
  Nuovo Record FD 2299 1052/NT (1978-82), RD 4125 v3, Gran Sport 2276 /
  4085 / 3688, Super Leggera Strada pedals 3709, Brooks Professional 5303,
  Team Special 5304 (row dated from 1981, as the 1974/75 picks), G.B. Biba
  6537.
- Left unlinked: Compe V front x5 (2602 1974-79 and 2603 1970-84 both
  fit; same as 1977), "Campagnolo down tube controls" (1013/5-6, 1014
  later, 1014 milled all fit 1978), Raleigh/Shimano 400 front, Normandy
  large flange Q.R. (Sport vs Luxe Competition), Brooks CR3 (no row),
  Mavic Sprint, Raleigh/SR cranks / stems / posts, Raleigh tyres and
  pedals, bare tooth-count freewheels, Shimano 14-28T and small-flange
  hubs, handlebar-end / stem power shifters.
- Regression: all 23 loaded catalogues unchanged (1,526 links).

## 1976 Raleigh UK brochure — not loaded

- https://www.retrobike.co.uk/archive/1976-raleigh-catalogue.351/ is a
  12-page UK brochure excerpt with prose only (no spec table), covering
  Raleigh, Carlton and Sun. Transcribed into three CSVs, then reversed at
  the user's request before loading: not what they want in the DB.

## 1979 Raleigh (US) — `1979_raleigh_spec.csv` (6 bikes, 120 specs, 28 linked)

- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1979.html
  (18 scans: cover, photo pages, "Technical Specifications on 10 speeds"
  p. 10, model blurb pages, TI Raleigh (USA) Inc. confidential price list
  dated 1 January 1979, revised 12/7/78). US edition (`data_source.country`
  US). Table transcribed by hand from native-resolution crops; the Grand
  Prix / Record Ace hub, tyre, saddle and seat post cells were re-read at
  higher zoom because the first crop was ambiguous.
- Scope as 1977 / 1978 (user's earlier choice): Raleigh-branded derailleur
  lightweights only — Professional Mk V, Competition GS, Super Course, Super
  Grand Prix, Grand Prix, Record Ace; titles and CSV layout as 1978. Not
  added: the table's four Rampar columns (Superbe, Touring 14, R-1T, R-1027;
  would be titled "Rampar Superbe" etc.), Record FFS/PPS and Record Ace 24
  (price list and photos only, no table column), and the Tourist, Sports,
  Sprite, Rampar kids / BMX models.
- Fixes: "Weinman" -> Weinmann; derailleur cell split into Front / Rear /
  Shifters; "Haden" kept as printed (Hayden); the table's size / weight cells
  rewritten as `21½"` and `23 lbs (23½" frame)`.
- Overrides: Professional brakes "Campagnolo Record short reach" -> 572
  (post-CPSC 2040/2040-1 family, formerly short-reach 575; 1978's
  pre-CPSC family pick stays 573); Professional crank "Nuovo Record cotterless
  42/52T 170mm" -> 1496 (as 1978's 42/51T); Super Course "Sun Tour Ultra 6
  13-24T" freewheel -> 2240 NW-6500 (13T top sprocket rules out US-6500, as
  the 1983 Clubman). The rest are the 1978 picks (Gran Sport 2276 / 4085 /
  3688 / 5734, Nuovo Record RD 4125 and hubs 3259, Weinmann 605 1133, A124
  7776, VGT 4705, Atom 3183 / 3662, Brooks 5303 / 5304, Ultra-6 chain 7820,
  Perfect freewheel 2245).
- Left unlinked, as 1977 / 78: Compe V front (2602 / 2603), Weinmann 500 and
  the Raleigh/Weinmann centerpulls, Maillard 13-24T, Normandy hubs, Mavic
  Sprint, Brooks CR3, Sedis Sedi Color, Raleigh / SR cranks, stems, bars,
  pedals and tyres.
- Regression: all 39 other CSVs regenerate with unchanged counts.

## 1980 Raleigh (US) — `1980_raleigh_spec.csv` (10 bikes, 200 specs, 33 linked)

- Source: https://theheadbadge.com/catalogs/1980-raleigh-catalog-usa/ (28
  full-size page scans, no text layer; contributed by Neal Lerner, cleaned by
  Stephen P. Clark). "Technical Specifications on 10-speeds" table on p. 24,
  sizes / colours chart p. 26. Images are `Raleigh-1980-US-<n>.jpg` under
  `wp-content/uploads` with the `-450xNNN` suffix dropped (3400px originals).
  US edition (`data_source.country` US). Table transcribed by hand from
  quadrant crops of p. 24.
- Models: Professional Mk V, Superbe, Competition GS, Touring 14, Super
  Course, Super Grand Prix, Gran Sport, Grand Prix, Super Record, Reliant
  (drop-bar, 5-speed, so road). Not added: Rapide (blurb p. 10 only, no table
  column), Rapide 24 (24" wheels, children's), Tourist / Sports / Sprite /
  Roadster / Rambler (city), Juvenile and BMX ranges.
- Fixes: printed "Grant Sport" derailleur -> Campagnolo Gran Sport; the
  Derailleur row split into Front / Rear / Shifters; wording as the 1979 CSV.
- Overrides (all as 1979, wording or range extended): Record short reach 47mm
  -> 572 (formerly 575), Nuovo Record 42/51T 170mm crank -> 1496, Weinmann "light alloy"
  A124 -> 7776, hubs Nuovo Record 3259 / Gran Sport 3256 / Atom 3183 (with
  "36 hole"), Ultra-6 chain 7820, Perfect 5 speed freewheel 2245 (14-28T,
  14-34T, 14-32T). Reliant "Chrome plated steel" pedals set to null (the
  substring hit was Spidel/Maillard 700 cages).
- Left unlinked, as 1977-79: Sun Tour Superbe / VX / 7GT parts, Compe V
  front, Normandy and Sun Tour hubs, Raleigh / SR cranks, Weinmann 500,
  centerpulls, Maillard, Mavic, Araya, stems, bars, tyres, vinyl saddles.
- Regression: all 42 other CSVs regenerate with unchanged link counts.

## 1980 Superbe rear derailleur evidence — 2026-12-04

Spec **9057** prints `Sun Tour Superbe` and links to **4760** RD-2100. SunTour's April 1979 Japanese catalogue (source 128) lists both RD-2100 Superbe and the new RD-3100 Superbe Pro (**4766**, 1979–83). Both are slant-parallelogram, top-normal racing rears with the same published capacity: 22T with a 12T front difference and 13–23T in 1979, and 23T max in 1982. The bike's 13-24T Ultra-6 and 42/52T crank therefore do not separate them. Raleigh's catalogue calls the bike's calipers `Superbe`, although SunTour then sold only Superbe Pro calipers, so Raleigh's plain name does not exclude Pro parts.

- The catalogue's p. 5 studio photograph shows the derailleur too small to resolve the body or cage. Its blurb says only "Top-of-the-line Sun Tour Superbe components". The inset column shows the RS-1000 stem, a fork end with lever boss and a lug; none shows the rear derailleur. Pp. 2–3 and 22–25 have no Superbe component detail. [p. 5](https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-5.jpg).
- The [1980 Canada catalogue](https://theheadbadge.com/catalogs/1980-raleigh-catalog-canada-2/) (possibly 1979) has only the 3-speed Superbe roadster; its technical table stops at the Professional.
- Web searches found only owner and forum accounts, which conflict ("first-generation Superbe group", "Superbe Pro throughout"). The bike-spec evidence rule does not accept these. Bikeforums returns a bot check. The Internet Archive holds only the 1979 Bicycling index, and Google Books' API quota was exhausted.
- Same-bike checks: front **9056 → 2645** FD-1500 stays, because the April 1979 catalogue lists no Superbe Pro front, and FD-2000/2050 (2652/8268) start with No. 59 in 1982. The hub, crank, stem and seatpost links have no 1979–80 Superbe Pro counterpart.
- A trial null override for `sun tour superbe` in the rear-derailleur map changes only 9057 in the live comparison.
- **Applied 2026-12-04:** the generator now maps rear `sun tour superbe` to null. A guarded update (bike 507, component 4760, exact wording) changed 1 row, then 0 on replay. Readback shows 9057 NULL, and front 9056 still on 2645. The comparison is back to its baseline (24855 unchanged; the 15 lost rows are the known Huret Rival 4401 differences). The quality report showed 0 errors and tests passed. Relink only if a Raleigh parts list, advert or magazine test identifies the model.

## 1981 Raleigh (Canada) — `1981_raleigh_spec.csv` (7 bikes, 131 specs, 24 linked)

- Source: https://theheadbadge.com/catalogs/1981-raleigh-catalog-canada/ (15
  images of a folded brochure; no text layer; Neal Lerner / Stephen P. Clark).
  "Technical Specifications 1981" is the 6911px "Outside, Specs" panel
  (`1981-Raleigh-Canada-13.jpg`, size suffix dropped); transcribed from two
  native-resolution crops. TI Raleigh Industries of Canada edition, so
  `data_source.country` CA (`CATALOGUE_COUNTRY` `1981|raleigh`); a US 1981
  catalogue would need a `_us` filename token.
- Models: Royale, Record, Grand Prix, Criterium (12, new for 1981), Super
  Course, Competition GS, Professional. All drop-bar adult (Royale / Record /
  Grand Prix have hooded levers with extensions, like the 1980 Reliant). No
  other spec columns in the brochure.
- Fixes: weights printed without a unit, entered as lbs; "Weinman" ->
  Weinmann; Rear Cluster -> Freewheel; Derailleur split into Front / Rear /
  Shifters; "N.R." pedals -> Campagnolo Nuovo Record. Printed oddities kept
  ("Spirt", "Impere Seta Tubeless", Super Course "Sakae Apex").
- Overrides: Shimano 600 EX front / rear derailleur ranged to 1981 -> 2480
  (EC-630 / FD-6200 Arabesque) and 4468 (RD-6200 short cage, 13/28T); the
  FD-6207 / RD-6207 rows are 1984-87, so the 1987 picks stay. SunTour Spirt /
  Spirt P.U.B. front -> 2601, Honor rear -> 4702. Campagnolo: Record with
  Campagnolo levers brakes -> 572 (formerly 575; reach unstated, post-CPSC family assumed),
  Strada Record 51/42 crank -> 1496, Gran Sport 52/42 set -> 1472, Gran Sport
  hubs -> 3256, Gran Sport seatpost "with clip" -> 5734.
- Not linked on purpose: Shimano 600 EX crank (three Arabesque variants, no
  basis to choose) and brakes (brochure says centre pull, the Arabesque
  brake is a side pull); SunTour G.T. / V.T. / S.L. / V.X.
- Left unlinked, as 1977-80: Weinmann centre-pulls, Sakae / Silstar cranks,
  Shimano Gold and Sun Tour freewheels, rims, plain hubs, generic saddles.
- Regression: all 43 other CSVs regenerate with unchanged link counts.

## 1981 Professional Regina chain — applied and validated 2026-11-17

Regina follow-through from the Bikecology 1976 review found Canadian Professional
spec **9342** still NULL for `Regina D'Oro ½" x 3/32"`. Visually re-read the
[original Canadian specification panel](https://theheadbadge.com/wp-content/uploads/1981-Raleigh-Canada-13.jpg)
(Professional column, Chain row): ordinary D'Oro in 1981 is **1382 Extra 50 Oro**,
matching the earlier Raleigh D'Oro choices. No drilled Record, nickel Record S
or later Oro BX identity is specified. The Bikecology/maker construction
crosswalk is in [Regina notes](../../../ingest-component-catalog/references/known-catalogs/regina.md#bikecology-1976-chain-identities--applied-and-validated-2026-11-17).

Applied **9342 NULL→1382** on bike 522, preserving the exact value and source 230.
Added an exact-value, Professional/1981-only Chains override; no CSV rewrite or
general fraction-normalisation change. Guarded SQL rerun zero; live readback
correct. Across all 21,196 comparisons the only gain before application was this
link; final findings equal the pre-task baseline. All 13 test files pass.
Task-created original-panel download, SQL and comparison files removed.

## 1986 Raleigh (US) — `1986_raleigh_spec.csv` (21 bikes, 424 specs, 52 linked)

- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1986.html
  (32 scans, mostly 750 x 1000; Raleigh Cycle Company of America, Kent WA,
  "Copyright 1986", form 075RG; `data_source.country` US). The specs are the
  "1986 Raleigh - Speced for Performance" text blocks on pp. 30-31 (p. 30
  1141 x 1500, p. 31 1130 x 1500), one block per model like the 1985 sheet;
  transcribed by hand from zoomed crops. CSV on the 1985 header layout:
  Type from the range heading, weight from the model heading, Headset /
  Brake Levers / Spokes as their own columns; BRAZE-ONS folded into Special
  Features (-> Extras) rather than minting a label; "Dia-compe QS500N/152"-
  style cells split into Brakes + Brake Levers; no Gearing column (not in 1986).
- Ranges: Lightweight Racing (Prestige, Competition, Supercourse, Grand
  Prix), Lightweight Touring (Portage, Kodiak, Alyeska), Technium USA (480,
  460, 440; new), Sport Touring (Olympian, Marathon, Pursuit, Record, Sportif,
  Capri; Wyoming and Team U.S.A. gone, Capri new), Mountain Tour (Crested
  Butte, Elkhorn, Seneca, Teton, Grand Mesa). Not added: Teton 24" (24"
  wheels, single 17" frame, treated as children's). No Teton saddle line in
  the source.
- Overrides: Superbe Pro crank -> 1991 CW-5000 (1984-86); Superbe Pro
  shifters -> 6301 LD-4650 (1983-86); "Shimano 600" shifters ranged
  {to 1985: 6138, 1986-87: 6148 SL-6207}; nulled for no 1986 row or generic
  text: Superbe Pro front hub, bare "Suntour Cyclone" front derailleur and
  shifters, "Thumb shifters", and the Selle Royal brand + descriptor saddles
  (they fell back to the brand row 5521).
- Matcher picks kept: Deore XT M700 (2497 / 4490 / 980), Z-series (2543 /
  2544 / 4545 / 4546 / 6195), AR (2620 / 4725), Superbe Pro FD / RD (2652 /
  4768), SVX GT RD 4770, Dia-Compe 981 / GC960 / DC500N / QS500N and levers
  152 / AGC 250, Araya 7X / 16A / SP-30, Shimano 600EX hubs / pedals / brakes
  (7551 / 3961 / 972), SunTour Hero front 2636 (row dated 1987), SR SP-154.
- Generator fix: COMPONENT_OVERRIDES defined `Cassettes` and `Shifters` twice
  (as `Freewheels` before), the later small block shadowing the first;
  merged. Regenerated link counts rise for 1974 / 1975 Motobecane, 1978 and
  1985 Raleigh, 1984 and 1989 De Rosa and the 1987 / 1988 / 1990 / 1993
  Bianchi (restored overrides; not back-filled into the DB). 1983 and 1984
  Raleigh each drop by one: the restored 'shimano 600ax top mounted direct
  fit levers' null (those two DB rows are already NULL).
- Left unlinked: SR / Sansin / Maillard hubs and cranks, Selle Royal (above),
  Kusuki, Rigida, Weinmann 570 / 116, IRC and Raleigh tyres, Sedis / Daido
  chains, Dia-Compe RT 400 / QS 400N / Royal Gran Comp 400 / DC 630N, Shimano
  Z105 / Z202 / Z501 / Z513GS / L522GS / L523, SunTour Lepree / XC / Hero rear.

## 1987 Raleigh (UK) — `1987_raleigh_spec.csv` (13 bikes, 294 specs, 38 linked)

- **Randonneur rear correction applied, 2026-11-16 (user approved):** p.13's dedicated
  mechanism close-up identifies the straight-parallelogram long-cage
  AR47.1T Touring **4403**, rather than short-cage ARIS 4412. Repointed
  spec **8852 → 4403**, retaining source 224, plus a bike/year-specific
  override. All 94 CSVs compared: only that mapping changes. Live readback
  confirms the new link and all other specs unchanged; SQL rerun zero,
  integrity report zero errors. See the [identification and validation](../../../ingest-component-catalog/references/known-catalogs/huret.md#raleigh-randonneur-long-cage-identification--2026-11-16).
- **Earlier New Success review, 2026-11-16:** re-read p.15 Randonneur specifications
  and p.13 portrait/transmission text. The six-speed range is compatible
  with indexed MA85.5E, as the Sachs maker sheets establish, but Raleigh's
  ratchet wording does not distinguish it from earlier friction levers.
  Spec 8849 remains on 6110 pending exact lever evidence. P.13 explicitly
  specifies a long-cage New Success rear; the subsequent detail-photo review
  above resolves 4403 AR47.1T versus 4413 AR47.2T. This qualifies the prior
  ARIS-from-1987 decision; no links changed. See the
  [Huret compatibility review](../../../ingest-component-catalog/references/known-catalogs/huret.md#new-success-shifter-sixseven-speed-compatibility--2026-11-16-review).
- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1987_3.html
  (24 scans). Pp. 1-16 are the TI Raleigh Ltd, Nottingham "Handbuilt
  Lightweights" catalogue ("100 Years of Winning 1887-1987", UK edition ->
  `data_source.country` GB); the spec tables are p. 14 "Lightweights -
  Technical Specifications" (8 models) and p. 15 "Lightweight Tourers -
  Technical Specifications" (4 tourers + Maverick 18 Pro). Pp. 17-24 are a
  separate Raleigh Frame Sets catalogue (Types 8801-8804, SBDU; issue date
  Oct. 1987), not loaded. Transcribed by hand from zoomed crops; CSV on the
  1984 UK header layout (Wheels -> Rims / Hubs / Spokes).
- Models: Criterium 12, Record Sprint 12, Sirocco 12, Competition 12,
  Triathlon 12, Road Ace 12, Ventura 12 (Gents + Lady's), Record Ace 12;
  Zenith 10, Granada 10, Royal 18, Randonneur 18; Maverick 18 Pro (mountain).
  All drop-bar / rim-brake road, touring or mountain, so in scope; the
  other catalogues of the set (Racers, BMX, fun bikes) are not on the page.
- Overrides (1987 block per category): 105 = the 1987 "105" 1050 series
  (FD 2462, RD 4449, SL-1050 6130, FC-1050 1778 incl. the Biopace cell,
  HB-1050 3524, PD-1050 3953, HP-1050 3083, BR-1050 family 953 (formerly 954; the bike text specifies type 57)); 600EX = the
  1986-87 6208 SIS series (FD-6207 2481, RD-6208 4471, SL-6208 6149, FC-6207
  1798, FH-6208 3539, MF-6208-6 2218, BR-6208 972, HP-6207 3090). The
  existing 'shimano 105' FD / RD overrides keep the 1983-85 Golden Arrow
  picks for other bikes; Sirocco 12 and Ventura 12 are prepended with
  bike + 1987 entries because the 1984 Sirocco 12 shares the title. Selle
  Royal Aero Pearl White / Triathlon nulled (matcher took the bare brand
  row 5521).
- Matcher picks kept: Michelin Select 6826 (row dated 1990, but the model is
  in this 1987 catalogue and it is the only Select row), SunTour Mountech
  GTL v2 rear 4712 (dated 1985, only row), Dia-Compe 980 660 (dated 1986,
  only row), Tange MTB-225 3154, Shimano PD-T100 3952, Huret Rival rear 4279,
  Uniglide chain 7450.
- Left unlinked: friction 600EX pedals (PD-6207 ends 1986) and Record Ace
  rear (RD-6207 ends 1986, 6208 is SIS only), Competition "new 105 SLR
  calipers" (49 vs 57 not stated), the 105 / 600EX cassettes and 105
  friction shifters, Huret Rival / New Success fronts, Weinmann 570 / 610 /
  733, other Maillard hubs, Sakae stems and seat pins, Sedisport / Sedisport Black,
  MKS pedals, Brooks / ISCA / Selle Italia saddles, Sugino TPX, SunTour Z,
  Nitto MT1, tyres other than Select.
- Regression: all 40 other CSVs regenerate with unchanged link counts.

- **Randonneur 18 hub follow-up, 2026-12-06:** linked spec **8860** to Maillard 600 CX **3392**. The catalogue's p. 13 model description names 600 CX and p. 15 gives the matching 36-hole specification. The stored spec keeps the p. 15 wording. [Evidence and application](../../../ingest-component-catalog/references/known-catalogs/maillard.md#600-cx-drilling-and-raleigh-fitment--2026-12-06).

## 1988 Raleigh (UK) — `1988_raleigh_spec.csv` (11 bikes, 198 specs, 60 linked)

- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1988.html
  (7 scans, 1600 x 1125 spreads). Raleigh Ltd, Nottingham "Lightweights for
  the pursuit of excellence", one of a set of 5 catalogues, "Issue Date JAN'
  88" -> `data_source` 322, country GB. Specs are the "Lightweight Technical
  Specifications" panel on p. 11, transcribed by hand from 3x sips crops;
  sizes from the model pages (no colours or weights given). Type is the page's
  Racing / Training / Touring / Off-Road icon.
- CSV header: Model Name, Type, sizes, Frame Material, Fork, Headset, Rims,
  Hubs, Spokes, Tyres, Handlebars, Stems, Brakes, Derailleurs (split to front +
  rear), Cranksets, Freewheels, Pedals, Saddles, Seat Posts, Extras.
- Models: Record Ace Moderne, Road Ace Select, Team Competition (page heading
  "Competition"), Corsa, Quadra, Triathlon, Ritmo, Ozark II, Avanti, Royal,
  Randonneur. Not added: Gemini 6 / Gemini 18 (ATB flat bar, 700 x 35C, full
  mudguards and carrier, sold as a town bike: hybrid).
- Fix: Record Ace Moderne pedals "Shimano Ultagra Platform" -> Ultegra.
  "PDT-100" kept as printed (= PD-T100).
- Overrides (1988 Raleigh block per category): Santé = 5000 series (FD 2533,
  HP 3107, FH/HB 3580, BR 1008, FC 1841); Road Ace Select = 600 Ultegra 6400
  (FD 2478, RD 4466, HP 3087, FH 3534, BR 966, FC 1790 round rings, PD 3958,
  also the Santé bike's Ultegra pedals); Corsa = Exage Sport A450 (FD-A451-B
  2526 front SIS, RD 4516, HP 3106, FH 3573, BR 7211, FC 1835, PD 3976); 105 =
  the 1050 SIS series (FD 2462, RD 4449, FC 1778 incl. Biopace, PD 3953, hubs
  FH-1050 3523 since every 105 bike lists a cassette; the 1987 load used HB-1050
  3524; since 2026-12-05 the four 1988 `Hubs` links use combined row 12949,
  see [combined freehub rows](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#combined-freehub-rows-and-link-move--applied-2026-12-05)); Deore = MT60 (FD 2496, RD 4487); Randonneur FC-M730 1810, Maillard
  600 CX 3392 (only row, dated 1980), Brooks Professional pre-softened 5295;
  PD-T100 3952; Cinelli 64 80's 2802, Cinelli 1E 6490 (dated 1980-86, only
  row), Selle Italia Turbo Special 5519 (dated 1990, only row). Team
  Competition 105 brakes -> BR-1050 family 953 (formerly BR-1050-49; racing frame, no mudguard
  clearance). Specialized Crossroads II nulled (the only row is the 1983-84
  original).
- Matcher picks kept: HP-1050 3083, Tange MTB-225 3154, PD-M730 3967, Michelin
  Select 6826.
- Left unlinked: Santé rear (RD-5000 and RD-5001 both cover 1988), Quadra /
  Triathlon 105 brakes (reach not stated), Biopace 48/38/28 triples (the
  Ozark II / Royal links were subsequently applied in the 2026-11-21
  photograph comparison below), the
  cassettes, Sakae CTP-5 / CTP-5E / MTE-110 posts and Sakae stems, Weinmann
  rims and 570 TOP brake, Vredestein Racer II / CST Pro-Lite / Ground Control
  tyres, Maillard Diabolo, MKS AR-3, ISCA Nabuk, Selle Royal saddles, Tange
  Unique headsets, Nitto bars / stem.
- Regression: all other CSVs regenerate with unchanged link counts.

### *Radfahren* Randonneur comparison — 2026-12-06

The 1988 *Radfahren Extra* issue 1 touring survey, PDF p. 5, explicitly lists Shimano Deore SIS under both front (`v`) and rear (`h`) derailleurs for its grey-metallic Raleigh Randonneur. It lists a five-speed 14–28T cluster, gives the Biopace rings as 28/44/48 and names the hubs as Maillard 600. The January 1988 UK Raleigh table on printed p. 11 instead lists six speeds, 48/38/28 rings and 600 CX hubs. The German survey's front-derailleur marking is unreadable, and Shimano's FD-MT60 service sheet identifies the Deore family without connecting the German bike to the UK configuration. Live readback confirmed UK spec **18061** still reads `Shimano Deore SIS Indexed` and links to **2496**. The December link decision below supersedes that provisional mapping. [*Radfahren Extra*, PDF p. 5](https://www.rennrad-news.de/forum/attachments/1988-markt%C3%BCbersicht-radfahren-extra-1-88-pdf.1005728/#page=5) · [Raleigh UK pp. 10–11](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1988-raleigh-lightweights-catalog-p06-2100px.webp) · [Shimano FD-MT60 service sheet](https://si.shimano.com/en/pdfs/si/P-43/SI-P-43-000-00-ENG.pdf).

The separate *Randonneur & Royal* leaflet at IceniCAM describes Reynolds 708 frames, a Deore LX eight-speed Randonneur (PDF p. 2) and an Alivio seven-speed Royal with Parallax hubs (PDF p. 4). These specifications identify later builds. The subsequent split below preserves the front hub common to both configurations. [Raleigh leaflet](https://www.icenicam.org.uk/library/Raleigh/Randonneur_and_Royal_leaflet.pdf).

### UK touring hub and derailleur decisions — 2026-12-06

On the January 1988 UK Randonneur, the transmission paragraph and combined derailleur cell identify an indexed Deore derailleur. They give no separate front model. The six-speed cluster and 48/38/28 Biopace rings identify the UK version and are compatible with FD-MT60, but several front mechanisms could operate that triple. The German test above describes a different build. Front derailleur **18061** moved from **2496** to NULL, retaining `Shimano Deore SIS Indexed` and source **322**. [Raleigh UK catalogue, printed pp. 10–11](https://ebykr.com/library/raleigh-1988-lightweights-catalog/) · [Shimano service sheet](https://si.shimano.com/en/pdfs/si/P-43/SI-P-43-000-00-ENG.pdf)

For the 1989 Royal, Raleigh specifies quick-release 105 hubs and a six-speed 14–28T cassette. In Shimano's 1989-season catalogue both FH-1050-6 and FH-1051-6/7 take six speeds and share the **HB-1050-F** front. The original combined spec **18267 → 12950** is now the front hub **18267 → 12935**. Rear hub **26898** stays NULL. Both retain the original raw label `Hubs`, value `Shimano 105 Q/R` and source **323**. Live readback verified both positions and the two seven-speed examples on 12950 (Quadra II **18109** and Delta **18127**). [1989 UK Royal and specification table](https://ebykr.com/library/raleigh-1989-lightweight-catalog/) · [Shimano August 1988, 105 spread](https://ebykr.com/library/shimano-complete-line-catalog-1988/)

## 1989 Raleigh (UK) — `1989_raleigh_spec.csv` (13 bikes, 230 specs, 74 linked)

- Source: https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1989.html
  (15 scans, 1162 x 1600, `Raleigh+Lightweights+1989-page-0NN.jpg`). Raleigh
  Industries Ltd, Nottingham Lightweights brochure, "Issue Date JAN '89",
  dealer stamp Bakers Cycles, Ringwood -> `data_source` 323, country GB. Spec
  boxes on files p13 (road + Mountain Bikes) and p14 (Touring Bikes, Chinook,
  Gemini), read from 3x sips crops; colours / sizes from the model pages (a
  Sonnet subagent, colours.json in the scratchpad). Printed p. 11 (Ozark and
  Appalachian blurbs) is not among the scans, so those two have no sizes or
  colours. Road Ace Select sizes read as 54.5 / 57 / 59.5 / 63 cm. Header as
  1988 plus Colors and Weight (kgs).
- Models: Record Ace Moderne, Road Ace Select, Delta, Elix (racing geometry
  per the table), Quadra II, Strada (training), Avanti, Appalachian, Ozark,
  Chinook (Mountain Bikes), Randonneur, Royal, Touriste (Touring Bikes). Not
  added: Gemini 6 / Gemini 18 ("city bike styling", full mudguards and
  carrier: hybrid, as 1988) and the frame-only types 8901-8906 (framesets).
- Overrides (1989 Raleigh block per category): 105 moves to the 1051 parts
  for the 7-speed bikes (RD-1051 4450, FH-1051 7640, moved 2026-12-05 to
  combined row 12950 with the six-speed Royal, FC-1051-BP 7639; Delta
  pedals PD-1051 3954 via a bike-keyed 'shimano 105' entry); FD-1050 2462 and
  HP-1050 3083 stay (no 1051 rows). The 1988 'shimano 105 sis indexed' rear
  range was narrowed to 1987-88 + 1989 -> 4450. Santé rear -> RD-5001 4535 (the
  only Santé rear dated 1989). Elix A452 = Sport LX (FD 2534, RD 4536, FC
  1842), A450 = Exage Sport (HP 3106, FH 3573, BR 7211, PD 3976); Strada A350 =
  Exage Action (FD-A351-B 2524, RD 4514, BR 1000, FC 7622); Avanti Deore XT II
  = M732 (FD 2500, RD 4492, hubs 3551, BR-M732 983, HP-M730 7227 judgment, SP-
  M730 5892); Appalachian Deore II = MT62 (FD 2490, RD 4482, hubs 3543, BR
  975); Ozark M452 Mountain LX (FD 2528, RD 4524, FC 1836), PD-M450 7199;
  Chinook / Touriste M350 Exage Trail (FD 2527, RD 7183, FC 7195, PD 7200);
  Randonneur Deore = MT60 (HP 7228, FC 1809), Maillard 600 CX 3392. Delta
  brakes BR-1050 family 953 (formerly BR-1050-49, inferred from racing geometry). TTT Grand Prix bar -> 3ttt CGP 2768
  (keyed '3ttt grand prix ...': WORD_ALIASES rewrites ttt -> 3ttt).
- Matcher picks kept: TTT Record stem -> 3ttt AR Record 6404 (1980-91),
  Brooks Professional leather -> Team Professional 5303 (as 1974), Michelin
  Select 6826, Turbo Special 5519, PD-T100 3952, PD-6400 3958, Ultegra 6400
  rows.
- Left unlinked: Alesa rims, Quadra II 105 brakes (reach not stated), the XT
  II / Deore II / Royal / Touriste Biopace triples (Royal subsequently
  linked in the 2026-11-21 photograph comparison below), Ozark / Chinook split
  cantilever + U-brake cells, Ozark M450/452 hubs, Deore XT II / Deore II
  pedals, Deore II headset, Isca / Raleigh Lightweight / Anatomic saddles, SR /
  Sakae posts and stems, Skinside CST and generic tyres,
  Tange headsets, MKS AR-3.
- Tyre follow-up (2026-11-09, done): original printed p.14, [Ebykr scan p13](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1989-raleigh-lightweight-catalog-p13.webp), confirms Panaracer Timbuk II 26 x 2 for Avanti / Appalachian / Ozark. Added component 10973 (1989 attestation, source 323), linked specs 18183 / 18200 / 18217 with bike/year-scoped generator entries. Timbuk II is no longer an open source gap. No later reissue construction details imported.
- Regression: every other CSV regenerates with an identical linked-spec list
  (compared component ids, not just counts).

## 1982 Raleigh — `1982_raleigh_spec.csv` (6 bikes, 73 specs, 30 linked)

- Source: https://www.retrobike.co.uk/archive/1982-raleigh-lightweights-racing-catalogue.993/
  (r.pdf, 9 pages, scan with no text layer; UK "The Raleigh Racing Formula"
  lightweights brochure, Spring 1982). Each model has a short paragraph
  naming its parts plus a size / wheel list. The Retrobike scan omits the
  technical table available in the Ebykr scan below. Transcribed by hand
  from 400 dpi crops of pp. 3-5; `data_source` 132 citation names the scan.
  User approved this prose format (unlike the 1976 UK brochure) because the
  paragraphs name specific parts.
- Models: Team Replica 12 (Nuovo Record), Gran Sport 12 (Gran Sport),
  Record Ace 12 and Competition 12 (Gran Sport derailleurs), Clubman 12 and
  Rapide 12 (Campagnolo 980). Not added: the frameset page (p. 9),
  clothing, Reynolds advert. "Ensemble" parts were copied into each
  component column (gear, chainset, brakes, pedals, seat pin, headset);
  tyres taken from the wheel line (700 x 25 / 27"). No weights.
- Overrides: Gran Sport crank split by year — `{1978-1982: 1472, 1983+:
  1473}` — the Bianchi-labelled 0304 (1473) was a global pick from the
  1984 Bianchi, its only 1983+ user; Nuovo Record crank -> 1496, hubs
  "small flange quick-release" -> 3259 (1034), seatposts NR -> 5749 / GS
  -> 5734, Mavic GP4 -> 5069, ISCA Tornado suede -> 5382, SunTour Ultra 6
  chain -> 7820 (UC-6000), Weinmann 610 centre-pull -> 1138 (Raleigh 610,
  row dated 1970-80, ranged to 1982); "forged alloy" stem -> null (was
  hitting the 1950s GB Hiduminium).
- At initial load, left unlinked: Campagnolo Gran Sport brakes (553 / 554 share dates),
  Weinmann 605 / 500 (many variants), SunTour Ultra 6 freewheel (see review below),
  SR Custom (~15 1982 variants), Nuovo Tipo hubs (flange not
  stated), Cinelli bars / stem (no model), Clement Ritmo. All loaded
  catalogs regenerate unchanged.

### Ultra-6 freewheel fitment evidence — 2026-12-05

The [Spring 1982 Raleigh Racers technical table, scan p. 7](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1982-raleigh-racers-catalog-p07.webp) covers the same six UK builds as source 132 and prints the complete sprocket sequence for each. Before the correction, four prose entries read `Sun Tour Ultra 6` and linked to NW-6500 (**2240**). Team Replica and Gran Sport had no freewheel spec. The table supplies the ratios missing from the prose.

| 1982 model | Spec ID | Factory sequence | Component |
| --- | --- | --- | --- |
| Team Replica 12 | 26893 | Regina Oro 13–14–15–16–17–18 | Standard Oro six-speed **2194**, same sequence as the 1983/84 Team Replica |
| Gran Sport 12 | 26894 | Sun Tour Ultra 6 Silver 13–14–15–17–19–21 | New Winner **2240** |
| Record Ace 12 | 4560 | Sun Tour Ultra 6 Silver 14–16–18–21–24–28 | Perfect Ultra-6 **7812** |
| Competition 12 | 4569 | Sun Tour Ultra 6 Silver 13–14–15–17–19–21 | New Winner **2240** |
| Clubman 12 | 4578 | Sun Tour Ultra 6 Silver 13–14–15–18–21–24 | New Winner **2240**, same sequence as the 1983/84 Clubman |
| Rapide 12 | 4591 | Sun Tour Ultra 6 Silver 13–14–15–18–21–24 | New Winner **2240**, same as the 1982 Clubman |

- The [April 1979 SunTour catalogue, printed pp. 19 and 30](https://ebykr.com/library/suntour-1979-catalog/) gives the Record Ace's exact sequence as the standard US-6500 14–28T set at 498 g. The smallest sprocket for US-6500 in that table is 14T. Its NW-6500 table allows 13T or 14T first and lists 16–20T fourth. The exact Record Ace sequence recurs in Raleigh's 1983 and 1984 tables. [SunTour No. 59, printed p. 17](https://www.disraeligears.co.uk/site/suntour_catalog_no_59_-_page_17.html) confirms that both models were offered for 120 mm hubs for the 1982 model year. The [summer 1981 Bikecology table, printed p. 21](https://ebykr.com/library/bikecology-1981-catalog/) also lists a different NW-6500 combination with 21T fourth (13–15–18–21–26–32), so that tooth count alone cannot identify the body.
- SunTour's April 1979 13–21T standard NW-6500 sequence is exactly the Gran Sport and Competition sequence. Bikecology repeats it under New Winner Ultra 6 (41-112-4). The Clubman and Rapide sequence fits the published NW-6500 sprocket table and starts below the Perfect body's 14T minimum in that edition. The earlier 1978 Winner US-6000 range also allows the 13T-led sequences, but the model is absent from the October 1981 range. The [1981 Holdsworthy parts catalogue, printed p. 16](https://ebykr.com/library/holdsworth-1981-aids-catalog/) lists the Team Replica's exact Oro 13–18 sequence and distinguishes the standard body from the 12T-start six-speed Scalare.
- The [1980 Raleigh US table, printed p. 24](https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-24.jpg) gives Super Course spec **9108** as `Sun Tour Ultra 6 14-28T`. Both the Perfect US-6500 and New Winner NW-6500 allow those endpoints. The earlier Perfect override incorrectly excluded 14T starts on NW-6500. The same page gives the Superbe **9048** as 13–24T. An [undated US Raleigh/Rampar scan, p. 16](https://ebykr.com/library/raleigh-rampar-catalog-usa/) repeats the 13–24T Ultra 6 wording for the gold Tange Superbe. A build list or a published view of the body is still needed to distinguish NW-6500 from the 1978 US-6000. See the [period dealer comparison](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#winner-ultra-6-dealer-listings--2026-12-04).
- **Applied and validated on user approval, 2026-12-05.** Updated four prose specs and inserted two freewheel specs, as shown above. Cleared **9108 → 7812** while preserving the text and source. Readback confirms **9048 → 2240** remains provisional. Updated the source 132 citation to include the technical table and corrected 7812's previous 14–26T description to include the documented standard 14–28T configuration. The guarded transaction affected nine rows and replay affected zero.
- The maintained 1982 CSV changed in six freewheel cells. The generator recognizes the complete values and the four older prose entries, with insert guards for both forms. Live comparison covered 24,876 specs across 118 loaded catalogues. All 24,861 matches and the same 15 pre-existing Huret differences were accounted for. The quality report returned zero errors and the same 1,971 review findings. All 14 tests passed.

- **2026-12-06 follow-up.** The provisional Superbe link 9048 → 2240 was cleared with its text retained. [Catalogue evidence and validation](cross-catalog-notes.md#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06).

## 1983 Raleigh — `1983_raleigh_spec.csv` (21 bikes, 462 specs, 101 linked)

- Source: https://www.retrobike.co.uk/archive/1983-raleigh-racers-catalogue.1133/
  (16-page PDF, 100 ppi JPEG scan, no text layer; UK "Racers - The
  Race-Bred Raleighs", Spring 1983). Download needs the archive page's
  cookies and full browser headers (a curl with a bare UA gets 406 even
  on the archive page). Four Technical Specifications tables, pp. 5, 9,
  12, 15, transcribed by hand (scratchpad script) from 300 dpi crops;
  `data_source` 133 citation names the scan.
- Scope (user's choice): all 21 table columns — Team Replica 12, Gran
  Sport 12, Road Ace 12, Competition 12, Record Ace 12; Royale 10, Royal
  10, Clubman 12, Rapide 12, Record Sprint 12, Zenith 10; Stratos 10,
  Silhouette 5 & 10, Europa 12, Medale 5 & 10 Ladies / Mens (two table
  columns, two bikes); Supersport 12, Wisp 5 & 10, Winner 5 & 10, Ace 5 &
  10, Micron 5. Not added: frame sets (p. 16), accessories.
- CSV layout: Wheels split into Rims / Hubs / Spokes; Lugs out of Frame
  Material; Frame Angles appended to Frame Material; Derailleur cell into
  Front / Rear Derailleur + Shifters; toe clips out of Extras into Toe
  Clips; bar tape / grips / cables into Cable & Tape. Arrow-spanned cells
  copied into each spanned column. Fixes: "Regino Oro" -> Regina Oro; Wisp
  10-speed "60cm (23")" -> 23.5" (model page). Shifters for Medale Mens,
  Winner, Ace, Micron (blank in the table) taken from the model text.
- Generator: WORD_ALIASES `600ax` -> `600 ax` (table prints "600AX").
  Road Ace 600 AX: RD-6300, FD-6300 clamp, BR-6300, FC-6300, FH-6361,
  PD-6300, HS-6300, SP-6300 (Kalkhoff pick), bars HD-7300 Dura-Ace AX;
  shifter -> null (generic "Shimano 600" hit; four SL-63xx variants).
- Overrides: Gran Sport crank exact wording -> 1472 plain 0304 (the 1983+
  bare-key range is the Bianchi-labelled 1473); Nuovo Record crank 1496;
  SunTour VGT Large Capacity -> 4705 RD-1500 (bare "sun tour vgt" is the
  1973 4900); Seven front 2641; Volante 4708; Compe-V -> 2603 (only row
  past 1979); Weinmann 405 -> 1117, 610 -> 1138 (as 1982); Campagnolo
  Strada headset 2963 / seatpost 5749; Nuovo Tipo 3230; Atom 3183;
  Cinelli 65 -> 2804, 1A -> 6489; SR Apex 7901, CT-P5 5857, CT-P6 5861,
  SP-12 3924; Tange MA60 3144; SunTour Z 7821, Ultra-6 chain 7820;
  Uniglide chain 7450, freewheel 7475; NW-6000 2238, PN-6000 / Perfect 6
  7813; Regina Oro 2194; Weinmann A124 -> 7776 (only A124 row, "Super X").
- Left unlinked: Weinmann 500 / 605 / 610-750, Gran Sport brakes, Ultra-6
  freewheels, SR Custom cranks / stems / bars, Tange CMA60 / New Levin,
  600 EX headset, Huret Eco front, Positron front, ISCA Tornado (cover not
  stated) / Competition / 407, Sedisport chains, 600AX cassette (DB row
  is under Cassettes). All loaded catalogs regenerate byte-identical.
- 2026-10-08 link-gap pass: Road Ace "600AX Cassette" -> 1197 (Shimano AX,
  600 AX; an override can point across categories) and Clubman "Ultra 6
  Silver 13-...-24T" -> 2240 NW-6500 (13T top sprocket rules out the
  14T-start Perfect US-6500; US-6000 is dated 1978 only). Record Ace's
  14-28 Ultra 6 was initially held unlinked, as were the bare 1982 values.
  The [later maker-table comparison](#ultra-6-freewheel-fitment-evidence--2026-12-05)
  documents the Perfect Ultra-6 14–28T set.

- 2026-10-19 back-fill after the Freewheels / Cassettes / Shifters override
  merges: regenerated all 41 CSVs and diffed every generated link against the
  live DB. Only 6 NULL rows would change (the six 1983 "Huret Eco" front
  derailleurs on Medale Ladies / Mens, Supersport 12, Wisp, Winner, Ace ->
  8796 Huret Eco (front), a row added after the 1983 load; dated 1980, like
  the rear 4301 they already pair with); applied as a one-off guarded UPDATE.
  Every other catalogue's DB links already matched. Also fixed the
  1979 Peugeot PSN 10 "Michelin Elan TS" (spec 2641): 6834 Michelin Elan
  (1975-83) -> 8789 Michelin Elan TS (1979), the generator's pick; the other
  six 1979 Peugeot "Michelin Elan" specs stay on 6834. The 1979 Peugeot SQL
  also carries four Headset rows (PX 10 C, PV 10 Super Competition, PS 10 L
  Competition, PSN 10) the DB lacks, so that file must not be reloaded
  whole without deciding on them.

## 1984 Raleigh — `1984_raleigh_spec.csv` (19 bikes, 435 specs, 94 linked)

- Source: ebykr.com, "Raleigh 1984 Catalog — Racers: The Race-Bred
  Raleighs" (https://ebykr.com/library/raleigh-1984-catalog-racers-the-race-bred-raleighs/),
  16 scans, UK edition, TI Raleigh Ltd; `data_source` 148. Four Technical
  Specifications grids, pp. 5, 9, 12, 14, all legible at the "-scaled"
  (1782 x 2560) size. Transcribed by hand (2026-10-09) from ebykr's
  transcription checked grid by grid against the scans; one correction:
  Sirocco freewheel reads "PN6000" in the scan, not "Pro6000".
- Scope as 1983: every grid column. Team Replica 12, Road Ace 12,
  Competition 12, Corsa 12, Sirocco 12 (p. 5); Record Sprint 12, Quasar 12,
  Pulsar 10, Team Cadet 10, Winner 5 & 10, Sprint 5 & 10 (p. 9); Classic
  15, Record Ace 12, Royal 10, Clubman 12, Zenith 10 (p. 12); Stratos 10,
  Weekender 15, Medale 5 & 10 (p. 14). Not added: p. 15 framesets (Team
  Professional, Gran Course, Gran Tour, 753 Pro Super, Time Trials
  Special), gear-ratio rows, the ladies' versions (in the separate Raleigh
  Collection catalogue). Model titles match the 1983 file where the model
  carried over (Team Replica 12, Road Ace 12, Competition 12, Record Ace
  12, Royal 10, Clubman 12, Zenith 10, Stratos 10, Medale 5 & 10, Record
  Sprint 12, Winner 5 & 10).
- CSV layout as 1983 (Wheels -> Rims / Hubs / Spokes, Derailleur ->
  Front / Rear / Shifters, Mudguards -> Fenders, tape and cable colour ->
  Cable & Tape, Frame Angles appended to Frame Material, toe clips out of
  Extras). Gear ratios dropped.
- Matcher errors nulled: Pulsar "Maillard Alloy" (hit a Roval by Maillard
  rear hub), three "Selle Royal Aero ..." (hit the bare Selle Royal brand
  row 5521; no Aero model row), Weekender "Huret ECO Duopar" (hit the plain
  Eco 4301; now 4277 Duopar Eco Version 1).
- Overrides added (1984 Raleigh block): Headsets 'shimano 600 ex with aero
  cover' -> 3090 HP-6207; Brakes Weinmann 405 -> 1117, Shimano 105 ->
  958 BR-S105 Golden Arrow, 600 AX -> 965; FD Shimano 105 -> 2466, AR
  (both spellings) -> 2620 FD-2500, 'sun tour arx' -> 2621; RD Shimano 105
  -> 4452 RD-A105, Cyclone II -> 4742 RD-3500, Cyclone II GT -> 4743
  RD-3700, AR -> 4725 RD-4200, 'sun tour arx' -> 4727, Eco Duopar -> 4277,
  'huret titanium bodied duopar' -> 4398 Sachs Huret DuoPar (titanium)
  (judgment: the DB's other Ti Duopars are the 1976 2600 series); Cranks
  Nuovo Record 52/42 SR rings -> 1496, 600 AX -> 1787; Chains Z (four
  spellings) -> 7821, Ultra 6 Narrow -> 7820, Uniglide Silver/Black ->
  7450; Freewheels NW6000 -> 2238, PN6000 -> 7813, PN5000 -> 2245 PT-5000,
  Ultra 6 13-24 -> 2240, Regina Oro 13-18T -> 2194, 600 AX Cassette
  13-21 -> 1197; Hubs 600 AX -> 3532, 105 -> 3526, 'maillard competition
  small flange alloy qr' -> 8136 (Maillard 1979 de-luxe competition
  small-flange Q/R), 'maillard atom helicomatic qr black' -> 3387; Pedals
  SP12 -> 3924; Saddles ISCA Tornado suede -> 5382; Seat Posts CTP5
  (three wordings) -> 5857, CTP6 -> 5861, CTP3 -> 5855, 600 AX Aero ->
  5886; Stems 'cinelli 1a' -> 6489; Handlebars Dura Ace Engraved Bend ->
  2917; Rims A124 Eyeletted Black -> 7776; Tyres Vittoria Nuovo Pro ->
  6893 (only Nuovo Pro row).
- Matcher picks kept: Sedisport -> 1402 Sedisport Delta (1987 Bianchi
  precedent), Sugino GS 1934 / PX 1957, Maillard Atom Q.R. -> 3386,
  Helicomatic -> 3387, Brooks B17 -> 5315 Champion Standard, Huret ECO-S
  -> 4301 Huret Eco, Tange MA60 3144, SR Apex 7901, Mavic GP4 5069.
- Left unlinked: Weinmann 500 (three velobase variants), 605 (four), 610/750
  and bare centre-pulls, Tange CMA60 / New Levin, Sugino DGT, Thun Gamma,
  Shimano "Alloy" 105 crank and 105 cassette 13-24, Helicomatic freewheels
  (no row), Sakae SP 362, Union 632, Michelin Club Tourist, Vredestein
  Racer, Huret Club / Club AS front, Huret Eco-S front, Simplex, SR Custom
  bars / stems, Cyclone II front (FD-2300 and FD-2400 both fit), bare
  "Maillard Competition Q.R." (flange unknown), generic cells.
- Regression: all 26 loaded catalogues unchanged except the 1983 Road Ace
  "Shimano 600 EX with Aero Cover" headset, previously unlinked, now 3090
  via the new key; regenerated and back-filled, 1983: 100 -> 101.

### Road Ace 12 cassette discrepancy — reviewed 2026-11-15

- Live spec **6086**, bike **339**, source **148**, is linked to **1197**
  Shimano AX, 600 AX (Cassettes, 1981-84). Its stored text and the CSV both
  read `Shimano 600 AX Cassette 13-14-15-16-17-19-21T`.
- Re-read the original [printed p.5 scan](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1984-raleigh-catalog-p05-scaled.webp),
  Road Ace column. It really prints all seven tooth counts: this is not a CSV
  transcription error. The same column calls the model Road Ace **12**, gives
  a **52/42T** double and only six gear ratios per chainring:
  **42T: 87-81-76-67-60-54**, **52T: 108-100-94-83-74-67** gear inches.
- Those ratios agree with **13-14-15-17-19-21T**, using the table's nominal
  27-inch wheel convention. A 16T sprocket would add approximately **71 / 88**
  gear inches; neither appears in this column. The adjacent Competition 12
  column repeats the same seven-count/six-ratio inconsistency. This supports
  an extra **16T printed in error**, rather than seven-speed equipment.
  The physical tooth sequence remains an inference from internally consistent
  gearing evidence, not a directly verified original bicycle.
- **Decision:** retain the faithfully transcribed seven-count source text and
  existing **1197** family link; do not invent a seven-speed 600 AX row or
  silently remove 16T from the source text. The separately linked FH-6361
  freehub row **3532** describes the six-speed 600 AX system. The prior TODO
  suspicion of a wrong link is superseded by this source review.
- Validation: live spec/component readback, original scan, CSV and generator
  override checked; ratios recalculated for both rings. No DB values, CSV
  cells, component dates or matcher behaviour changed; only the existing
  override comment was clarified. The source/ratio question is closed.

## 1985 Raleigh — `1985_raleigh_spec.csv` (19 bikes, 371 specs, 92 linked)

- Source (added 2026-10-21): https://www.sheldonbrown.com/retroraleighs/catalogs/1985/ , titled "1985 Raleigh USA Bicycle Catalogue" (scans by Gary, HTML by Sheldon Brown, January 2007; cover, four range pages and a specifications page, no printer or form number). The title states the US market, so US is stated, not inferred.

- Source is a single scanned image on Sheldon Brown's Retro Raleighs site
  (catalogs/1985/pages/specifications.html), 19 per-model text blocks in
  four ranges, not a table. Transcribed by hand (2026-09-28) after cutting
  the 1071x1519 scan into 12 magnified cells; the CSV is the record of the
  transcription. Type column added from the range headings (Lightweight
  Racing / Lightweight Touring / Sport Touring / Mountain Tour); weight
  from each model heading ("-22 LBS").
- Headers kept as printed; new LABEL_ALIASES: shifting levers -> Shifters,
  seat pillar -> Seatpost, handlebar -> Handlebars, special features and
  accessories -> Extras. DROP-OUTS / FRAME/DROP-OUTS merged into the Frame
  cell rather than minting a label.
- Era fixes over the matcher: Shimano Deore XT auto-hit the 1994-95 rear;
  overrides send front/rear/shifters/brakes to the M700 series (FD-M700,
  RD-M700 v2 1985-86, SL-M700, BR-MC70; the 1986 Portage shifters were later
  corrected to SL-Z408, see cross-catalog-notes.md, 1986 Portage check, 2026-12-11). Shimano "Model 105" in 1985 is
  the Golden Arrow A105 series (FD/RD/SL-A105, 105 hubs 3526). SunTour
  Superbe Pro is year-ranged: rear to 1983 -> 4766, from 1984 -> 4768
  friction; front from 1984 -> 2652 FD2000 (1983 Bianchi keeps its old
  pick and unlinked front); levers -> 6301 LD-4650. Cyclone MKIII -> the
  1984 Cyclone rows (2629, 4739). ARX rear -> short cage 4727.
- Z-series: Z204/Z206 fronts, Z503/Z505 rears, Z401/Z408 levers all have
  numbered rows. Dia-Compe: AGC 300/250 (and the ACG typo) -> Aero Gran
  Compe 686; AC 500G -> 665; DC500N -> N500 681; 500QS and QS-500N -> N500
  QR 682; 960 -> GC960 690; 981 matched itself. Sugino "SP-CK" read as the
  SP-KC (5928). Sansin Gyro -> Sunshine Gyro-Master 3601. New Winner 7-sp
  -> 2239 (only 7-sp New Winner row, velobase dates it 1990). SR SP-154,
  SunTour VX pedals, Araya 16A, SR Aero stem, Ofmega Mistral linked.
- Left unlinked (no model row): SunTour HR, SU-2, UB-10, PUB-M, DLN, EM 30,
  Light Action L512, Shimano AT-50 brakes, Kusuki bars/stems, SR CXC/CRC/
  55G and Takagi cranks, Sugino LP, Sansin RE-50/RE-60/ET-QS/AX-10A, SR
  MTH-100, Araya SP-30, SR SP-153 and bear-trap pedals, Daido chains,
  Shimano XT/Tourney XT cranks (no FC-M700 row; superseded: Portage 3371 and,
  from 2026-11-20, Crested Butte 3564 link to Tourney XT 2004).
- 2026-10-09, after the Araya 1980-95 catalogue excerpts ingest
  (component skill, `known-catalogs/araya.md`, data_source 152): the two
  1985 "Araya SP-30" specs (Alyeska 27x1-1/4, Grand Prix 700C) link to the
  new 8424 Araya SP-30 (1985-1992) via Rims overrides. The Portage's
  "Araya 650 x 35c alloy" names no model and stays unlinked. Araya 7X
  (4923) and ADX-1W (4925) rows the 1985 bikes already linked to now run to
  1995 and 1988 respectively.
- Regression: recorded counts for 1975 Motobecane (46), 1983 Bianchi (47),
  1987 Bianchi (128) and 1993 Bianchi (118) were already stale against the
  DB (47, 48, 128, 118 loaded); regenerating today gives 47, 47, 126, 117,
  the differences coming from the 2026-09-28 Campagnolo dedupe reshaping
  the candidate set, not from this catalog's generator edits (verified
  by diffing pre- and post-edit generator output). Loaded rows unaffected.
- 2026-10-04 compound-cell split (CSV rewritten, old bike_spec rows deleted,
  reloaded; 344 -> 360 specs, 83 -> 88 linked). Brakes cells named caliper
  and lever ("Dia-Compe AGC 300/250", "981 cantilever, 161 levers", "DC500N
  /164 … extension levers", "Deore XT cantilever, Z-levers"): lever half
  moved to a new Brake Levers column. Links: "Dia-Compe AGC 250" x4 -> 279
  (AGC250 Aero Compe), "Dia-Compe 152 gum hoods" -> 271, "Shimano Z-levers
  with gum hoods" -> 410 (BL-Z306); unlinked, waiting for a Dia-Compe
  catalogue: 161 (x2), 164 (x3), 281; generic "Extension levers", "Raleigh
  / Mountain levers". Brakes overrides re-keyed to the caliper-only values
  ('dia compe agc 300 cold forged alloy' -> 686, 'dia compe ac 500g
  aerodynamic' -> 665, 'dia compe dc500n alloy sp' -> 681, 'dia compe qs
  500n' -> 682, 'dia compe 960 alloy cantilever' -> 690); the catalogue's
  "ACG" typo was corrected in the CSV. DC630N still unlinked (no row).
- 2026-10-04, after the Dia-Compe Products 1986 ingest: "Dia-Compe DC630N
  alloy S.P." -> 8083 DC630N and "Dia-Compe 281 levers" -> 8113 (281 /
  281M) via overrides; 88 -> 90 linked. 161 and 164 levers stay unlinked —
  they sit on the catalogue's racing / extension lever pages (12-16),
  which the bmxmuseum scan set does not include.
- 2026-10-06: Special Features parts moved to their own columns (CSV
  rewritten by script, every other cell verified unchanged): Headset
  ("Tange sealed headset" Portage, "Tange FL-225 sealed headset" Crested
  Butte — no FL-225 row, so unlinked), Toe Clips (7 bikes), Spokes
  ("Stainless steel spokes", Prestige / Team U.S.A.). Old Special Features
  rows 3306 / 3325 / 3344 / 3363 / 3382 / 3401 / 3421 / 3458 / 3575 deleted
  and reloaded; 360 -> 371 specs, still 91 linked. Pursuit Gearing "14-36 -
  6 speed" vs Freewheel "14-30 - 6 speed" looks like a transcription slip;
  left, needs the scan.

### 1985 US Teton rear derailleur — 2026-12-19

The Teton (bike 157, source 44) has a 48/42/30 triple and a 14–30 five-speed freewheel. Raleigh calls the rear derailleur “SunTour HR”. The Teton is the third small bike down the right side of the Mountain Tour page. Its portrait shows too little detail to read the derailleur badge or distinguish its cage. [Teton specification](https://www.sheldonbrown.com/retroraleighs/catalogs/1985/images/18raleigh-teton.jpg) · [Mountain Tour portraits](https://www.sheldonbrown.com/retroraleighs/catalogs/1985/images/4.jpg).

SunTour’s February 1985 catalogue names the Honor RD-1100 on printed p. 17. On p. 29 its total capacity is 30T in all three mounting columns, including those that allow a 30T rear sprocket. The Teton requires (48 − 30) + (30 − 14) = **34T** across its published ratios. The Seven-GT RD-2000 meets the 30T sprocket, 18T chainring difference and 34T capacity in the middle column, but Raleigh identifies only the **front** changer as Seven. Neither the gearing nor the portrait identifies the rear model. [SunTour No. 62, p. 17](https://sscycleworks.com/galleries/bike-museum/SunTour-1985-catalog.pdf#page=18) · [Capacity chart, p. 29](https://sscycleworks.com/galleries/bike-museum/SunTour-1985-catalog.pdf#page=30).

Cleared the inferred Honor link (4702) from spec 3625 and retained `SunTour HR`. The Teton-specific matcher produces that result. A before/after comparison of 25,944 specs across 127 catalogues found 3625 was the only changed mapping. The other 1985 Raleigh HR links are Marathon 3491, Pursuit 3511, Record 3531 and Grand Mesa 3642. Live readback verified the Teton link was NULL and all four other links still pointed to 4702. The guarded update affected one row on application and zero on rerun. After application the full catalogue comparison reproduced the 14 pre-existing differences.

## Link-gap pass on the weakest categories — 2026-10-08

Driven by the new `/linkCoverage` endpoint (Handlebars 9.5%, Tyres 12.8%,
Rims 18.9%, Brake Levers 20.8%, Freewheel 21.5% before this pass). Raleigh
gained 12 links, all via `COMPONENT_OVERRIDES`; no CSV or row changes.

- Freewheel "Campagnolo 15T" / "15T x 1/8\" Fixed" / "15 Tooth Fixed" on the
  1973 / 1974 / 1975 Professional Track DL 175 -> 6380 Campagnolo 763
  Sprocket (steel). The row is under Single Sprockets (same category
  crossing as the Road Ace 600AX cassette); steel rather than 763/a
  Superleggero because the spec says 1/8" and never says alloy, and 764
  Record Pista is the 3/16" cog.
- Handlebars "TTT Track Bend" (1975 Professional Track) -> 2753 3ttt Record
  Competizione Track (Pista), dated to cover 1975; the only other 3ttt
  track bar, Racing Team Service PISTA, is undated and the later line.
- Rims "700 C Weinmann A 124 narrow, concave section alloy" (Competition
  GS) and "...A124..." (Super Course), 1977 -> 7776 Weinmann A124 Super X,
  the same row the 1982/83 entries use (it is the only A124, dated 1983).
- Tyres "Clement Ritmo Tubular" (1982 Team Replica, 1983 Team Replica and
  Road Ace) -> 6767 Clement Ritmo LTX 55, the only Ritmo row.
  **Superseded 2026-11-14, user-approved correction applied.** Original 1982
  brochure scan 3 and 1983 printed p.5 name plain Ritmo only. The physical LTX 55
  label is real, but Ten Speed Drive 1983 printed p.13 (mirror PDF p.12)
  does not identify that marking. Cleared specs 4536 / 4621 / 4669 and set
  the override to explicit null, preserving CSV/spec text/source. Removed the
  marked variant's unsupported catalogue dates/construction; restored source 1.
  All 86 CSVs checked: only these three generated links removed; all live specs
  compared: only their component_id fields changed. SQL rerun zero.
  [Evidence and validation](../../../ingest-component-catalog/references/known-catalogs/clement.md).
- Freewheel "Sun Tour Wide Ratio 14-18-23-30-34T" (1983 Royal 10 / Royale
  10) -> 2245 SunTour PT-5000 Perfect (5-speed). Judgment call: Perfect
  was the touring line and the 1983 Rapide already links to Perfect; New
  Winner was the racing block.
- Handlebars "SR Royal special racing bend, alloy" (1985 Prestige, a road
  bike) -> 7884 SR RY-978 Royal-978; the other Royal row (RY-RC) is the
  track bar.
- Also loaded in the same run: the 1983 Clubman "Sun Tour Ultra 6 Silver
  13-...-24T" -> 2240 and Road Ace "Shimano 600AX Cassette" -> 1197
  overrides committed earlier that day (38d64d9) but never loaded.
- Initially held on prose wording: 1982 "Sun Tour Ultra 6" (Clubman / Competition
  / Rapide / Record Ace 12). The [1982 technical table](#ultra-6-freewheel-fitment-evidence--2026-12-05)
  supplies the missing sprocket sequences. Also held: "G.B. Maes Alloy Engraved/Embossed" (1973-75
  Professional / Team Professional) — the two with-ferrule GB Maes rows
  differ only by ferrule shape (**superseded 2026-10-10**: linked to 2843
  "GB Maes (alloy, with ferrule)" via Handlebars overrides after the GB
  c. 1962 leaflet, data_source 154, described the alloy Maes as sold with an
  "engraved reinforcing ferrule" or a plain bulged centre; 2843 now 1962-1975.
  2844 "scalloped ferrule" remains the unproven alternative — revert the two
  overrides if a source ties the engraved bar to it); "13/26T Maillard 6 speed" (1974/75
  Professional Mk IV) — every Maillard 6-speed row is dated 1980+; "Dia-Compe
  161 / 164", "Kusuki WP-B / WPR-B", "Araya SP-30", "Vredestein 700 x 20C
  Racer", "Raleigh Maes Alloy" (18 bikes; only a bare 1980 Raleigh bar row)
  — no DB row.
- 2026-10-08 (Colnago ingest): Brakes 'campagnolo gran sport' override added for the 1979 Colnago Export (553 to 1980, 554 from 1981) also linked the 1982 Clubman/Competition "Campagnolo Gran Sport" brakes -> 554 second gen, consistent with the 1983 'gran sport brakes' entry; regenerated and back-filled, 29 -> 30.
- 2026-10-10 (SR link pass): 11 specs linked via overrides.
  - Cranksets "SR Custom alloy cotterless" (1982 Record Ace / Competition
    12) and "SR Custom Alloy Cotterless (5 Pin Detachable) 52/42T, 170mm
    Cranks" (1983 Competition / Record Ace / Royale / Royal / Clubman /
    Rapide), 8 in all -> 8199 SR CTC-5DLA2 Custom. It is the five-arm Custom
    with 52x42 standard rings in SR No. 18; the other Custom codes are 52x40
    or riveted DX. 8199 year_to moved 1982 -> 1983, source_ref 133.
  - Handlebars "SR Custom Engraved (Italienne) Alloy Bend" (1983 Competition
    / Rapide, 1984 Competition), 3 in all -> 7889 SR CT-L Custom-L, the alloy
    Custom bar (CT-S is steel). 7889 year_to moved 1982 -> 1984, source_ref 148.
  - Left unlinked: "Raleigh/SR alloy (5 pin) cotterless" 1977-78 (7 specs:
    Raleigh-branded, no model; the one "5RGII" hint would be AX-5RG II 7874,
    dated 1982 only, 52x40 standard); "SR alloy cotterless 5-pin detachable"
    1982 Clubman / Rapide (no model); 1985 SR CXC-624 / CRC-T301 / CXC-331 /
    55G (no DB rows; needs a mid-80s SR catalogue); plain "Raleigh Italienne"
    and "Raleigh Maes" bars (Raleigh's own names, no SR evidence).

## Link pass from /linkCoverage — 2026-10-24

- 1979 and 1980 Professional Mk V "Sedis Sedi Color" chain -> 8764 Sedis Sedicolor (the catalogue splits the name). +2 links.
- 1975 and 1976 Gran Sport DL 160: Front Derailleur "Simplex Maxi wide Ratio 10 Speed" deleted (the Derailleurs cell was copied to both; Maxi is the rear). CSVs (untracked) gained a "Rear Derailleur" column holding that value, with Derailleurs blanked for that row.
- 1973 "New Simplex Maxi" and 1974 "Simplex Maxi 10 speed" Gran Sport DL 160: same front copy deleted the same way (2026-10-24).
- 2026-10-30: 1973-76 Gran Sport DL 160 rear "New Simplex Maxi" / "Simplex Maxi 10 speed" / "Simplex Maxi wide Ratio 10 Speed" -> 9692 Simplex AR 642 P, Maxi-Prestige (Simplex's only Maxi rear: long cage, wide range; the bike has a 14-28 freewheel), ranged 1973-76. 9692 redated 1974-74 -> 1973-76 from these catalogues and its description extended. +4 links (bikes 32 218 228 454). No front derailleur is printed for these bikes, so the 2026-10-24 deletions stand.
- 2026-10-30 judgement calls: 1970 Professional Mk II "Clement 'Seta' Silk" -> 6748 Criterium Seta (+1). Left unlinked by decision: 1970-72 Super Course / Gran Sport "Brooks B15 / B-15" (all B15 rows 1950s-dated), 1971-72 "Hutchinson Silk" (no row fits).
- 2026-10-30 stems and headsets: 1979 Professional Mk V / Competition GS "SR Royal" -> 7899 NRY New Royal (unqualified Royal = base model; row redated 1980 -> 1979); 1986 Technium 440 "SR AH alloy" -> 7902 SR-AH (redated to 1986); 1986 Crested Butte / Portage "Tange Levin sealed" and 1985 Portage "Tange sealed headset" -> 3154 MTB-225 Levin, as the 1985 FL-225. +6. Left: 1985 Pursuit "Alloy AH" (no maker), 1987 Randonneur 18 "Sakae Royal forged alloy", 1970-71 "TTT Grand Prix" (only Gran Prix Special rows, 1960s-dated).
- 2026-10-30 handlebars: 1980 Touring 14 "SR light alloy Randonneur with engraved ferrule" -> 2913 SR WR World Randonneur (ferrule = double-tube centre, so not the RN-L; RND is the Road Champion-marked one). +1.
- 2026-10-30 freewheels and rims: 1987 Maverick 18 Pro "Suntour Ultra 6 14-28T" -> 7870 WT-6500 Winner (Mountech bike); 1980 Professional Mk V "Mavic Professional with reinforcing ferrules" -> 5092 Montlhery Pro. +2. Left unlinked by decision: 1981 Professional "Atom 13/26 6 speed" (cog colour not printed), 1981 Criterium "Shimano Gold 13/28" (no row).
- 2026-10-30 saddles: 1986 Prestige "Cinelli, suede SLX" -> 5338 Volare SLX (frame is 531, so SLX is the saddle); 1987 Maverick 18 Pro "Selle Italia padded black anatomic" -> 8759 Anatomic (row to 1987). +2. Left unlinked by decision: 1970 Gran Sport "Dunlop High Pressure Road Racing", 1986 IRC Roadlite tyres.
- 2026-10-30: 1984 "Huret Club brazed-on" front (Pulsar 10, Quasar 12, Record Sprint 12, Team Cadet 10) left unlinked by decision: only the clamp-on 8489 Club AS row for 1984.


## Weinmann centre-pull link pass — 2026-11-07

- User-approved: 11 specs -> 7929 Vainqueur 999 (610 / 750), using the
  family row without choosing an unspecified reach or Raleigh badge:
  1972 Record DL 130 [9007]; 1977 Grand Prix / Record Limited [4487, 4503];
  1978 Grand Prix / Record Ace / Record FFS/PPS / Super Grand Prix
  [5913, 5933, 5953, 5893]; 1979 Grand Prix / Record Ace [8135, 8155];
  1980 Grand Prix / Super Grand Prix [9166, 9126]. Supersedes the relevant
  "left unlinked" notes in the catalogue sections above.
- 1979 Super Grand Prix [8115] explicitly says short reach -> 1138 Raleigh
  610, consistent with the existing 1977-78 Super Course mapping. The 610
  identification is inferred; the catalogue does not establish the black
  label in the component title. No component date or description changes.
- Evidence re-read: original 1972 PDF table (p. 7); 1977 Record Limited
  page/brake close-up; 1978 specification grid p. 27; 1979 grid reproduced
  at Ebykr; original 1980 table p. 24. Relevant source URLs are in the
  catalogue sections above; additional accessible reproductions:
  https://ebykr.com/library/raleigh-1977-catalog-usa/
  https://ebykr.com/library/raleigh-rampar-catalog-usa/
  https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-24.jpg
- Added seven exact-value generator overrides scoped by year and bike.
  Compared all 81 CSVs: exactly these 12 links changed (6078 -> 6090 generated
  linked specs). Applied `/tmp/raleigh-weinmann-centrepull-links.sql` in
  a transaction: 12 rows affected. Read-back confirmed every target;
  rerun affected zero rows. Live brake coverage 627 -> 639 of 1013.

- **2026-11-15 read-only follow-up:** live specs 4727 (1983 Royale 10) and
  6357 (1984 Royal 10) already link to 7929 via their 610/750 wordings; this
  supersedes the older catalogue sections' unlinked statements. Re-read original
  1987 UK table p.15: Zenith 10 / Granada 10 specify 610/610 for Gents and 610
  front / 733 Symmetric rear for Lady's. Specs 8781 / 8804 transcribe that
  correctly and remain NULL. Decision 2026-11-18: retain each combined Brakes
  spec as the representation of the catalogue's shared model column. Its text
  explicitly assigns the 610/610 pair to Gents and 610/733 to Lady's. A single
  component link cannot express the conditional rear brake, and a front/rear
  split alone still cannot attach the rear component to the right frame. Do not
  create separate bikes without a representation for the frame variants and
  evidence for their other differences. Revisit linking if the data model can
  qualify specifications by frame variant; retain source 224 and the original
  text. Live readback confirmed both original values and NULL links.
  A merge of the generic 999 family and specific 610 rows does not resolve this.
  Full component evidence is in the Weinmann catalogue notes. No DB or generator
  changes in this review.

## 1983 Silhouette Positron correction — 2026-11-07

- User-approved: rear spec **4884**, Silhouette 5 & 10, value
  **Shimano Positron**, component_id **4525 -> NULL**. Source 133 and
  original spec value retained. This supersedes the earlier notes
  deliberately keeping the Silhouette on the bare Positron row.
- Re-read Spring 1983 UK Racers p. 11 model photograph/text and p. 12
  specification table, from an accessible duplicate of the same catalogue:
  https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf
  Table says only Shimano Positron gears with stem-fitting levers;
  Uniglide 14-28T five-speed freewheel, small-flange alloy hubs.
- Generic component 4525 was positively identified from its own photo
  as short-cage RD-PF10 Positron-FH and deleted as a duplicate of 7156.
  **Do not transfer Silhouette to 7156**: Shimano June 1984 pp. 35-36
  distinguishes the FH/freehub system from standard freewheel PPS.
  Raleigh's bike photo lacks enough detail to choose P210 vs P240 or
  another exact non-FH model confidently. Pending better identification,
  retain the original text with no component link.
- Generator `Rear Derailleurs` override `shimano positron` now explicitly
  null; the earlier 1978 Record FFS/PPS and 1989 Peugeot Monaco nulls
  are preserved. All 81 CSVs compared: exactly this one link changed
  (6090 -> 6089 generated links); a post-deletion run was identical.
  Applied `/tmp/positron-merge.sql` transaction and verified a second
  run changed zero rows. The deleted component's UUID, survivor dates
  and manufacturer evidence are recorded in the Shimano component notes.
- Local source `/tmp/raleigh-1983-racers-investigation.pdf`, page renders
  `/tmp/raleigh-1983-silhouette.jpg` and
  `/tmp/raleigh-1983-silhouette-specs.jpg`, derailleur detail
  `/tmp/raleigh-1983-rd-detail.jpg`.

## 1985 Kodiak RD-L512 link — 2026-11-09, user approved

- Rear spec 3395, `Shimano Light Action L512SGS`, linked to new component 10970, `Shimano RD-L512-SS / RD-L512-GS / RD-L512-SGS, Light Action` (1985 only). Shimano's original exploded view E693A, footer 8508, explicitly confirms the SGS model. Component source_ref 371; bike-spec text and original source unchanged.
- Evidence: https://www.disraeligears.co.uk/site/shimano_light_action_l512_series_exploded_view_-_e693a_august_1985.html. Source and component details are in the Shimano component notes.
- Added a 1985-only override for `shimano light action l512sgs`. All 81 CSVs regenerated: only the Kodiak link changed, 6065 -> 6066 generated links. Applied `/private/tmp/rear-derailleur-l512-review-2026-11-09.sql`; rerun zero rows. Live rear coverage 754 / 931 (81.0%), 177 unlinked.

## Crank evidence review — 2026-11-20 (Crested Butte applied)

User chose the TODO Raleigh crank item.

**1985 Crested Butte spec 3564 → Tourney XT 2004 (user's call, judgement).**
The printed value is “Shimano XT cold forged alloy, 46/36/26 - 175mm”. This
supersedes the 2026-11-12 leave-NULL note in `shimano.md`.

Evidence:

- **FC-6206 is excluded.** Row 1797, the XT pairing on the June 1984 Shimano
  chart (source 26), comes with 50/48 outer, 44/38 middle and 28 inner rings.
  It cannot give 46/36/26.
- **Matching owner bike.** An owner's Crested Butte in a
  [Nov 2012 Urban Adventure League post](https://urbanadventureleague.blogspot.com/2012/11/raleigh-crested-butte-assessment.html)
  is described as “Tourney XT, which chainrings of 46-36-26”. Its
  [crank photo](http://farm9.staticflickr.com/8190/8104235210_73d5129bf7_c.jpg)
  shows a five-arm Tourney-style crank with “…XT 46” on the outer ring.
- **That bike matches the 1985 catalogue:** maroon frame, SunTour XC-II
  pedals, and Deore XT derailleurs, shifters and brakes.
- **The catalogue photo agrees.** The
  [1985 catalogue p.4 photo](https://www.sheldonbrown.com/retroraleighs/catalogs/1985/images/4.jpg)
  shows a triple with similar lobed ring cut-outs, too small to read.

Limits:

- The specimen's SunTour hubs differ from the catalogue's Sakae hubs.
- The blog does not establish the bike's year or that the crank is original.
- The same catalogue prints “Tourney XT” only for the Portage (3371 → 2004).

Owner-listed [Pedal Room 42986](https://pedalroom.com/bike/1985-raleigh-crested-butte-42986)
has a later LX M563 crank; it is a rebuild, not evidence. The mtbtimeline
Raleigh wiki returns 403 to scripts.

Applied: one bike/year-scoped generator override. The 1985 back-fill affected
one row; the rerun affected zero. The comparison over 110 catalogues showed
only this gained mapping, then 0 gained after load; the same 15 lost findings
are pre-existing. Row 2004 is unchanged.

**1988 Ozark II 18009, 1988 Royal 18045 and 1989 Royal 18275** (“Shimano
Biopace 48/38/28”) stayed NULL after this pass. Generic Royal resale and forum
posts did not distinguish FC-B124, FC-M450 and FC-M350. The approved photograph
review below supersedes that evidence assessment; all three live links are
now 1776.

## Biopace photograph comparison — 2026-11-21 (applied and validated)

Reviewed the existing Raleigh crank TODO using original manufacturer
photographs, rather than selecting a model from the common tooth counts.

- [1988 Raleigh catalogue mirror](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1988.html):
  `Raleigh1988-5.jpg`, printed p.8, has the Ozark II drive-side photograph and
  crank inset; `Raleigh1988-6.jpg`, printed p.11, shows the Royal above the
  specification table. The latter crank is considerably smaller in the scan.
- [1989 Raleigh catalogue mirror](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1989.html):
  `Raleigh Lightweights 1989-page-011.jpg`, printed p.12, shows the Royal and
  its own crank close-up at upper centre. The lower-right crank inset belongs
  to the adjacent Randonneur; do not use it to identify the Royal.
- [Shimano December 1986 Complete Line, scan19](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1986_scan_19.html),
  existing source75, explicitly labels and illustrates FC-B124 with
  48/38/28, alloy rings and an outlined, narrow Shimano-marked arm with flat
  rectangular spider tips.
- [Shimano August 1988 Exage manual](https://www.disraeligears.co.uk/site/shimano_-_the_new_system_component_family_for_every_riding_style.html),
  existing source78, p.28, illustrates FC-M450 and FC-M350 with the rounded
  offset arms and Exage-marked spiders. Both can have 48/38/28, so the gearing
  is not the distinguishing evidence.

**Approved visual inference:** the Raleigh photographs support **FC-B124, component
1776**, for specs **18009, 18045 and 18275**. The visible arm outline, small
Shimano wordmark and spider shape agree with Shimano's labelled illustration,
rather than the two Exage candidates. Confidence is stronger for the Ozark II
and 1989 Royal close-ups; the small 1988 Royal image is corroborating evidence
with less visible detail. No Raleigh page prints the FC-B124 code, and the
photographs cannot establish that every production example had that crank.
The user approved this visual fitment inference on 2026-11-21; it is not a
recovered parts code.

**Before application:** all three links were NULL; bikes1057/1059/1072,
Crankset label38, sources322/322/323. Component1776 is unchanged:
`Shimano FC-B124, Biopace Touring Triple`, 1987–1988, source75. Linking the
1989 Royal adds one linked-date review flag, as explicitly approved. Dates
remain unchanged: this finding concerns fitment identity, not production end
dates.

**Applied:** three exact value/bike/year generator overrides and guarded SQL.
The UPDATE checked spec/bike IDs, catalogue, label, original NULL/value and
the target component identity; it changed exactly three links and the rerun
changed zero. Readback confirmed **18009/18045/18275 → 1776**, unchanged
values and catalogue sources322/322/323, and unchanged component dates/source.
Restoration is a reviewed reversal to NULL for only those spec/bike/value/source
identities with current component1776. Catalogue text, source references and
component rows are untouched.

Validation: compared all117 loaded catalogues /24,479 specifications before
and after the proposed overrides. Exactly these three NULL→1776 mappings are
gained; no changed mappings, identity mismatches or new lost mappings. The
same15 pre-existing lost Huret Rival proposals remain. After application, all
three mappings agree with the live DB: zero gained/changed mappings, with the
same15 pre-existing lost proposals across the same117 catalogues /24,479 specs.
Whole-database quality reports zero errors and unchanged table counts; reviews
2003→2004, linked-date conflicts262→263. The sole new finding is Royal18275
(1989) against1776's unchanged1987–1988 range. No new TODO was added; the
completed Raleigh crank action was removed. Review downloads, comparison files
and applied SQL were deleted after readback and idempotency validation.

## 1986 Grand Prix QS400N link — 2026-11-12, user approved

- Products1986 printed p.4 (source209) explicitly names QS400N quick-release caliper,38–48mm,132g per caliper. New component10978,1986 only; spec8243 `Dia-compe QS 400N` linked from NULL. Exact generator override ranged1986. QS500N682 is a distinct43–57mm brake and was not used.
- All85 CSVs compared: only this mapping and the1985 Bianchi DC400N mapping changed;6309->6311 generated links. Live DB comparison confirms the same two links. Idempotent SQL rerun zero changes.1985 Crested Butte crank3564 stays unlinked. Evidence/SQL: `/private/tmp/existing-source-review/`.
- 2026-11-13 (user's call): 1986 Pursuit Brake Levers "Dia-compe DC 630/165
  (racing); Dia-compe DC 630/135 (touring)" -> 8872 Dia-Compe 163 / 165 / 169 /
  195, the first-listed racing option (the touring 135 is 8105).

## Selective front/rear brake specs — 2026-11-15 (approved plan, applied)

- Original 1989 table re-read: Ozark printed p.14 explicitly names M454 front /
  M451 U rear; Chinook p.15 names M350 front / M450 U rear. Explicit position
  columns replace the two combined NULL Brakes cells in `1989_raleigh_spec.csv`.
  Ozark -> 999 / 7213; Chinook front -> 7214, rear NULL because M450 is a
  cantilever in the manufacturer chart. The [later Chinook review](#1989-chinook-rear-u-brake--2026-12-07) resolves the rear link while preserving the printed text.
- BR-M451 7213 availability/source corrected to year_to 1989, source_ref 323
  from this exact Raleigh fitment (old 1988 / 48); component Shimano notes
  record the caveat and restoration values. Two combined specs replaced by
  four position specs, three linked. The 1987 Zenith/Granada frame-dependent
  cells remain unchanged under Brakes. Other Raleigh values are unchanged.
- Original/replacement values and IDs, source pages and full regression/API
  validation are in [cross-catalog notes](cross-catalog-notes.md), "Selective
  Front Brake / Rear Brake specs".

### 1989 Chinook rear U-brake — 2026-12-07

Printed p. 8 of Raleigh’s January 1989 *Lightweight* catalogue describes the chainstay-mounted Shimano U-brake shared by the Chinook and Ozark. The Ozark table on printed p. 14 gives M451 for that rear brake. The Chinook table on printed p. 15 gives M450 with U-brake wording. Shimano’s September 1987 service sheet P-94 names BR-M451 as a U-brake and pairs it with BL-M350 or BL-M450 levers. The 1988 Miyata table independently names BR-M451 as the rear U-brake in its Exage Trail M350 build. The shared-brake statement and Ozark code in Raleigh’s own catalogue resolve its Chinook table discrepancy. [Raleigh p. 8](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1989-raleigh-lightweight-catalog-p08.webp) · [Printed p. 14](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1989-raleigh-lightweight-catalog-p13.webp) · [Printed p. 15](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1989-raleigh-lightweight-catalog-p14.webp) · [Shimano P-94](https://si.shimano.com/en/pdfs/si/P-94/SI-P-94-000-00-ENG.pdf) · [Miyata 1988, PDF p. 27](https://sscycleworks.com/galleries/bike-museum/1988-Miyata-catalog.pdf#page=27).

Linked **22593** from NULL to **7213 Shimano BR-M451** on bike **1070**, retaining `Shimano M450 'U' brake rear`, Rear Brake label 52 and source 323. The 1989 Chinook override reproduces the link. The Ozark rear spec **22597** still points to 7213 under its explicitly printed M451 value. Before application the comparison identified only this proposed gain. Live readback matched, replay affected zero rows and the comparison across 121 catalogues and 25,363 specs returned the same 14 pre-existing discrepancies. The quality report returned zero errors and all 14 test suites passed. To restore the prior decision, set 22593 back to NULL guarded by the bike, label, source, original wording and 7213, and restore the scoped NULL override.

## 1991 Raleigh — Bikalog German and British editions assessed 2026-11-20

- [German general catalogue](https://bikalog.org/api/view/Raleigh/1991/Raleigh91.pdf):
  32 PDF pages, German text and Raleigh Fahrräder GmbH, Darmstadt address.
  Its contents identify mountain bikes, children's MTBs, trekking, touring,
  Technium, racing, frames and city ranges. Adult MTB specifications appear
  on PDF pp. 5–9, touring on p. 15, Technium builds on pp. 18–21 and racing
  builds on pp. 23–25. Pages 27 and following include frames or city bikes;
  apply the existing scope rules to the trekking and children's ranges.
- [British Dyna-Tech catalogue](https://bikalog.org/api/view/Raleigh%20Dyna-Tech/1991/RALEIGH.pdf):
  20 PDF pages; the text explicitly calls it the 1991 range, and its pound
  cover price and English Raleigh Special Products context support GB. Its
  road specification table on PDF p. 18 covers DT-300, 400, 500, 600, 700 and
  Tour-Lite; the off-road table on p. 19 covers Sentinel, Encounter, Mission,
  Odyssey, Voyager and Endeavour. Model photos and descriptions precede the
  tables. Read the scans directly: OCR loses text and table alignment.
- The editions overlap in names but are not interchangeable: for example,
  German Dyna-Tech 500 (PDF p. 23) specifies a Biopace crank and Michelin
  tyres; British DT-500 (p. 18) lists an RX100 SG crank and reflective tyres
  without a tyre maker. Preserve each edition's own wording and country rather
  than combining them or inferring that a detail applies in both markets.
  Use separate country-token filenames and catalogue sources when transcribing.
- Read-only live query on 2026-11-20 found no Raleigh bike rows with
  `year_from = 1991`; no local 1991 Raleigh CSV was found. This is a source
  assessment, not an ingestion or a component-link review. No database changes.
