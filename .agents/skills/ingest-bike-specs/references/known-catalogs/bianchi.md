# Bianchi catalogs processed so far

## Professional and Rekord 748 component review — 2026-12-06

The US 1981 Rekord 748 table on PDF p. 4 names the Rekord stem and Nuovo Rekord derailleurs. The model portrait on p. 3 leaves the stem revision, front band and rear spring and rivets indistinct. The separate derailleur close-up on that page belongs to the top model according to its caption. Cleared the links on stem 6525 (6404), front 6527 (2299) and rear 6528 (4125), preserving the catalogue wording. A Rekord 748 parts list or a published detail view showing those features could settle the variants. [Bianchi US brochure, pp. 3–4](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf#page=3).

The Professional page in the catalogue attributed to 1983 names Sugino SuperMighty. Its photograph shows a relieved ring but leaves the bottom-bracket cups and bolt covers indistinct. The Bikecology Compe illustration also shows a relieved ring. Cleared spec 924’s link to Super Mighty Competition 1963. A coded Professional build sheet or a published view of the cups and covers could distinguish Compe from Custom 9123. The same catalogue page explicitly lists a New Winner six-speed freewheel, previously missing from the CSV and database. Added `Freewheel` / `New Winner 6-speed` as spec 26896, source 42. The source gives no chain or hub spacing to distinguish standard NW-6000 (2238) from Ultra NW-6500 (2240). [Professional, p. 3](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1983-bianchi-catalog-p03.jpg) · [Bikecology crank comparison, p. 17](https://ebykr.com/wp-content/uploads/2026/11/ebykr-1981-bikecology-catalog-p17.webp).

The model- and year-specific generator rules reproduce all five unlinked decisions. Live readback verified their text and sources. Replay updated and inserted zero rows. The full comparison covered 24,878 specs across 118 catalogues and reproduced the same 14 pre-existing differences. Super Turismo brake spec 6595 was already NULL. Its existing alternative-front-caliper decision now also appears in the reviewed-unlinked registry. [Brake-code evidence](../link-decisions.md#1981-bianchi-universal-brake-codes-reviewed-2026-11-17).

## 1990 Signature 2 handlebar — applied 2026-12-05

Handlebar spec **6890** `ITM Pro` was cleared from 2854 ITM ITALIA-Pro (black). The Signature 2 is a mountain bike, and 2854 is a road drop bar. The `itm pro` override now returns NULL. [Evidence, validation and reversal](cross-catalog-notes.md#road-ace-and-signature-2-corrections--applied-2026-12-05) · [Later fitment review](#1990-signature-2-rapidfire-drivetrain--2026-12-06).

## 1987 Brava rear hub attachment — verified 2026-12-06

Hub spec **1294 → 3524**, the conventional HB-1050-R / HB-1050-F pair, is supported. No links changed.

- The [1987 Bianchi US table, PDF p. 15](https://www.velobase.com/CatalogScans/1987Bianchi.pdf#page=15) prints `Shimano N105, Asahi stainless` under Hubset and spokes and `Shimano N105 silver 14-24T, Shimano UG-2` under Freewheel and chain, re-read in this pass.
- Shimano's August 1986 catalogue (source 74, 1987 model year) lists the FH-1050-6 freehub on [scan 17](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_17_main_image.jpg) with `Steel • Black Finish (Sprocket)` and three standard sets, 13–21T, 13–24T and 13–28T. A silver 14–24T cluster matches neither the finish nor a standard set.
- [Scan 16](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_16_main_image.jpg) prints for SL-1050 `Use SIS with RD-1050 Rear Derailleur/FH-1050 Freehub or MF-Z012 Freewheel`. MF-Z012 **7209** is recorded as brown or silver in 14–24T and 14–28T.
- The same Bianchi table prints the parallel wording `Shimano N600 silver 24-24T` for the Squadra, whose hubs are Ofmega Nuovo Mondial. That cluster can only be a threaded freewheel.

Freewheel spec **1296** stays unlinked: the table prints N105, not a freewheel code, and silver MF-6208-6 **2218** is not excluded. The same reasoning is a lead for the Limited hub spec **1254**, which prints `Shimano N600 silver 14-24T`; there the 600EX cassette is also silver, so finish does not separate FH-6208 from a threaded rear and the spec stays unlinked. See the [Limited and Squadra review](#limited-and-squadra-600-hubfreewheel-ambiguity--review-2026-11-27).

## 1990 Signature 2 portrait read — 2026-12-05

The Signature 2 portrait is on PDF p. 9 of the [1990 Bianchi US catalogue](https://www.bikecatalogs.com/download/2797?download=1#page=9), a drive-side studio view. The page scan is 1275 × 1754 px, about 154 ppi. No links changed.

- **Rear derailleur 6895 → 4493, verified.** The table prints `48/38/26T` chainrings and a `12-28T` cassette, a 38-tooth total. RD-M735-SGS **4493** is rated for 38 teeth and the SS cage **4494** for 28. The portrait shows a long cage, about 105 mm from knuckle to lower pulley when scaled against the 26 × 2.0 wheel.
- **Brakes 6892 → 983, front verified.** The front brake cable runs from the stem to a straddle hanger above the tyre, and a black arm sits on the fork leg at the rim. That is a cantilever, as BR-M732. The rear brake is mounted on the upper stay behind the seat tube. Its arm shape is unreadable at this resolution, so a rear U-II BR-M733 **984** is not excluded.
- The portrait leaves the headset size, front derailleur model, pedal model and cassette code unreadable. See the [drivetrain review](#1990-signature-2-rapidfire-drivetrain--2026-12-06) for the subsequent catalogue comparison.

## 1990 Signature 2 Rapidfire drivetrain — 2026-12-06

The US Signature 2 (bike **384**, source **168**) is catalogued as a 21-speed Deore XT Hyperglide build. Its tables specify two-finger XT controls, Rapidfire, Superglide chainrings, a silver 12–28T seven-speed Hyperglide cassette and a CN-HG90 chain. Those details identify the 1990 XT STI configuration in Shimano’s dealer manual (source **77**, dated August 1989). The codes below come from that configuration. [Bianchi portrait](https://www.bikecatalogs.com/download/2797?download=1#page=9) · [Bianchi spec tables, PDF pp. 21–22](https://www.bikecatalogs.com/download/2797?download=1#page=21) · [Shimano manual, p. 38](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_dealers_1990_product_manual_page_38_main_image.jpg).

- **Front derailleur 6894 → 2501 (FD-M735).** Shimano pairs FD-M735 with the ST-M091 two-finger control, FC-M730-SG chainrings and CN-HG90 chain. Its STI retrofit also specifies FD-M735 for the front shift, distinguishing it from the preceding FD-M730 and FD-M732. Live readback matched the existing link. [Shimano manual, p. 40](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_dealers_1990_product_manual_page_40_main_image.jpg).
- **Cassette 6899 → 1202 (CS-HG90).** The 1990 XT STI table specifies a chrome-plated CS-HG90, with group E listed as 12/14/16/18/21/24/28T. The earlier XT-II CS-M732 **7641** also has a silver 12–28T set, so the range alone is ambiguous. Bianchi’s Rapidfire and Superglide build identifies the later group and supports the existing link and the expanded `CS-HG90` code in the stored value. [Shimano manual, p. 38](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_dealers_1990_product_manual_page_38_main_image.jpg) · [1989 XT-II brochure](https://labibleduvelocataloguesshimano.blogspot.com/p/shimano-1989.html).
- **Rear brake, headset and pedal evidence.** The alternate scan (1352 × 1928 px) and Gringineer’s photograph show the rear brake on the upper stay but leave its pivot and arm geometry unclear. Shimano lists both BR-M732 **983** and U-II BR-M733 **984** as Linear Response compatible, with a black BR-M732 option. Shimano also lists all three headset diameters (HP-M735 1″, HP-M736 1⅛″ and HP-M737 1¼″) and both PD-M730 **3967** and PD-M735 **3968** pedals. The side view does not resolve the headset diameter or the pedal cage and clip attachment. [Alternate portrait, PDF p. 6](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1990_Bianchi_catalog_USA.pdf?v=1698072940#page=6) · [Gringineer portrait](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2495-2.jpg?v=1764982832) · [Shimano manual, p. 39](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_dealers_1990_product_manual_page_39_main_image.jpg).

**Applied 2026-12-06.** Front brake **6892 → 983** keeps the verified BR-M732. Rear brake **26897** retains the same printed `Shimano Deore XT Linear Response` and raw label `Brakes` with a NULL link. Headset **6889** (previously **7579**) and pedals **6898** (previously **3968**) retain `Shimano Deore XT` with NULL links. Live readback verified all four rows on source **168**, and replay affected zero rows. The importer splits the original combined brake cell and reproduces the three unlinked decisions. [Evidence required to revisit the links](../link-decisions.md#bianchi-signature-2-brakes-headset-and-pedals).

## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited every live Bianchi spec. Linked specs were checked for label/category
fit, maker/model agreement with the component and date conflicts. Unlinked
values with a maker and model were searched against the DB. All linked
labels match their component category. The date conflicts are already
documented fitment calls or open evidence items. The maker/model mismatches
are aliases (TTT/3ttt, SR/SunTour, Sansin/SunTour) or reviewed group-keyed
links.

[SunTour 1991 p.6](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_6_main_image.jpg)
(source 509) lists the XC-Pro chain as **CH-AP10** (code 50670116, silver and
black, 325 g/116 links). It offers 12–28T only as the CS-AP00-S7 cassette;
the FW-AL10-S7 freewheel starts at 13T. Changes (generator
`BIANCHI_NAMED_FITMENTS`, source 508 unless noted):

- 1991 US Equinox 26494 and Grizzly 26681 `SunTour Accushift Plus PRO`
  NULL → 1419, renamed `SunTour CH-AP10 Accushift Plus PRO`. Both are XC-Pro
  builds.
- 1991 US Equinox 26493 `SunTour Accushift Plus 12-28T, 7-speed` NULL → 1222,
  as Grizzly 26680. Both renamed `SunTour CS-AP00-S7 Accushift Plus 12-28T,
  7-speed` (Grizzly keeps its en dash). 26680's link is unchanged.
- 1991 US Premio 26657 `Shimano Hyperglide 20 36H` NULL → 3528 FH-HG20. The
  printed name is the code, as the Forza's Hyperglide 50 → FH-HG50.
- 1990 Pista 7128 (source 168) and 1991 US Pista 26820 `Ofmega Pista 36H`
  3445 → NULL. The text names only the maker and "Pista". 3445 (Super
  Competizione Track) is a bare Velobase row with no dates or catalogue
  evidence. 1987 Pista 1174 (source 46) `Ofmega Competizione Pista` was
  also unlinked from 3445: "Competizione" is not "Super Competizione". The
  `ofmega pista 36h` and `ofmega competizione pista` overrides were removed,
  and 3445 now has no links. This supersedes the 1987 "Ofmega Competizione
  Pista hubs → Super Competizione Track" matcher call below.
- Left unlinked: Equinox hubs 26491 `SunTour XC-Pro 36H` (the FH-XP00 /
  FH-XP01 generation question as Grizzly 26678); JP Grizzly 19548 / Sika
  19584 `SunTour, silver/black` chains (no model). Named parts without rows
  (Kalloy SP-24x/25x, Viscount 2285, H.L./J.Y./KA stems, ITM Krono, Martano
  G-P80, Ukai 22A, CST/IRC Triathlete tyres, Avocet Gelflex M20) await maker
  catalogues; see source-hunts.md for the earlier empty hunts.

Validation: the guarded SQL changed 7 rows, plus 1 for 1174, and reruns
changed 0. The regenerated 1987, 1990 and 1991 US CSV SQL reloaded with 0
changes. The
118-catalogue comparison matched baseline (15 Huret losses). The integrity
report had 0 errors; its one new review flag is 26493's cassette under a
Freewheel label, as 26680. All 14 tests passed. To restore, reverse each
guarded UPDATE and the generator entries.

## Generic linked wording — named or unlinked, applied 2026-11-30

Rule: a linked spec must name its part. 56 specs changed: 52 named and 4
unlinked. The generator reproduces them through `BIANCHI_NAMED_FITMENTS`, and
the generator/live comparison is unchanged from its baseline.

- **Named:**
  - Bike-keyed cassettes and freewheels (1989–93) now carry the code of the
    group they were keyed to, such as `Shimano CS-HG50 Hyperglide 13-30T
    7-speed`, `SunTour CS-AP00-S7 …`, `Campagnolo CS-8S 12-23T 8-speed` and
    `Shimano MF-HG20 …`.
  - 1991 `Regina 13-23T 7-speed` → Synchro 90-S, as the same models print
    RL.SY90 in 1989–90.
  - 1973 `Campagnolo Gran Sport` front → `Campagnolo Gran Sport 2050 front`
    (2316). Catalogue 17 assigns the 2050 front to the 2240 Gran Sport group.
  - 1982 `Gipiemme triple` → Special 600100/3, Gipiemme's only triple of
    1982–83.
  - Ofmega Competizione 9600 quill ([1985 model code](../../../ingest-component-catalog/references/known-catalogs/ofmega.md#competizione-9600-model-code-verified--2026-12-01)) and
    Ofmega Vantage (Quattro), matching the bike's Vantage Quattro crank.
  - Clément Criterium Cotone, as the 1981 Bianchi.
  - Universal Mod. 77 levers, as the same bike's Mod. 77 brakes.
  - Campagnolo Veloce EC-02VL and EC-12RE (Chorus 8-speed) Ergopower, and
    SunTour X-Press SL-XL10 / SL-XM10, all by bike group.
- **Unlinked:**
  - 1987 Limited `Shimano 600` brakes: BR-6207 and BR-6208 both fit 1987.
  - 1981 `Gipiemme Corsa 42/52` crank: "Corsa" is not a Gipiemme name.
  - 1981 `Gipiemme Normal Flange` hubs: several 1981 low-flange Gipiemme
    hubs fit.
  - 1982 `T.T.T. track` stem: maker plus "track" only, as the 1983 Eco Pista
    decision.
  - The matching generator keys are nulled.
- Group-named values (105-SC, 105 STI, Shimano 600 SIS, Athena / Croce
  d'Aune Synchro 2) and model variants (Araya, Mavic, Sakae P-5) already name
  the part and were left as printed.

## 1991 and 1992 US catalogue inventory — 2026-11-21

Live readback found the 1991 and 1992 Japanese catalogue sources 358 and
359. The following US catalogues give different market fitments and use
separate edition identities, even where the model names coincide.

- **1991.** The [24-page archive PDF](https://www.bikecatalogs.com/download/2798)
  prints 1991 Bicycles on the cover. The US-market warranty footer on PDF
  p. 19 is clearer in the [Gringineer photographs](https://www.gringineer.com/blogs/default-blog/1991-bianchi-catalog).
  The photos are the eight product pages (PDF pp. 12–19) and the geometry
  page (PDF p. 22). The complete sequence also has the covers, catalogue
  introduction and accessories. Both scans agree on the printed layouts.
  Handwritten prices in the archive copy are dealer annotations.
- **1992.** The [24-page archive PDF](https://www.bikecatalogs.com/download/2799)
  prints Bianchi USA, Inc., South San Francisco and code MB92 on p. 24.
  PDF p. 22 prints the 1992 copyright and US-market warranty. The
  [Gringineer photographs](https://www.gringineer.com/blogs/default-blog/1992-bianchi-catalog)
  corroborate the product pages. PDF pp. 12–15 cover Project/Cross-Terrain,
  pp. 16–19 Road Racing, and pp. 20–22 Mountain. The geometry and
  accessories follow on pp. 23–24.

For 1992 the complete in-scope builds are the drop-bar **Equinox and
Volpe** (p. 15), **TSX and SBX** (p. 16), **Giro, Virata and Alfana**
(p. 17), **Campione, Eros and Forza** (p. 18), **Europa and Premio**
(p. 19), **Super Grizzly and Grizzly** (p. 20), **Peregrine, Osprey
and Ibex** (p. 21), **Nyala and Ocelot** (p. 22). TSX and SBX have complete
builds and optional framesets. Exclude the flat-bar Project-7, Project-5,
Project-3, Backstreet, Boardwalk, Advantage, Main Street and Avenue, and
the component-free MiniMax frameset. The Ocelot adult model is in scope
and its junior wheel-size option is listed within the same block.

### 1992 US preparation complete — 2026-11-22

Transcribed the scoped builds from MB92 pp. 15–22 into
`bike_specs/1992_bianchi_us_spec.csv`. The ten road builds use the same
Road category as the US 1991 and Japanese 1992 inputs. The Grizzly's
explicit Logic Pro bottom bracket has its own field. The top-pull marking
on the Shimano mountain groups is carried on the front derailleur entry.
Equinox has no separately specified rear derailleur, and the Ocelot
adult, mixte and junior options remain in its single printed build.

Live preflight found only the eight 1992 Japanese bikes, all on source
359, and verified that the 23 used spec labels already exist at their
current sort positions. The reviewed SQL references one new US catalogue
source with the scan citation, 19 bikes and 398 unique specs, with 191
supported component links. The 2026-11-28 live recheck found only the
Japanese edition. The original reviewed SQL is unavailable in this
workspace. Rebuild it from the staged CSV and reconcile the edition-level
decisions before importing.

- Bianchi pp. 16–17 and the [Shimano '92 dealer manual](https://www.bikecatalogs.com/download/4273),
  printed pp. 49–53, support FH-6402-HG, CS-HG90-8 and the 6401
  derailleurs for the eight-speed SBX, Giro and Virata. SBX and Giro
  have ST-6400 integrated controls. Virata has separate aero levers
  and eight-speed down-tube shifters.
- Shimano printed pp. 1–5, 10–21, 34–35 and 61–62 support the XTR
  eight-speed Super Grizzly, top-pull Shimano mountain front mechs
  and distinct RX100 double/triple builds. The 1992 SunTour [maker catalogue](https://www.equusbicycle.com/bike/suntour/catalog92/index.html)
  supports FD-TP10-GXH for Equinox's top-pull XC-Comp and FD-TP05-GXH
  for Volpe's FS-E combination, plus CS-AP10 PowerFlo for their
  respective 12–28T silver and 12–30T black cassettes.
- TSX's uncoded Athena brakes, crank and front derailleur have overlapping
  candidates or an unresolved mount. Bianchi's house-brand tyres and
  the generic hubsets, brake levers and some cassette descriptions remain
  without exact matches. Grizzly's 26×2.1 Kevlar Smoke Comp stays as
  printed text. The US Grizzly's Shimano XT 32H/7-speed equipment does
  not identify 1991 Japanese Grizzly specs 19546/19547.
- The listed Nitto Dynamic-II, black 3T AR84, Avocet Racing and Avocet
  R20 GelFlex are later fitment attestations than the current ends on
  rows 6614, 8296, 5250 and 5249. The review preserved component dates.
  The SQL uses reviewed edition-level matches without a matcher change.
  Reconcile these decisions when regenerating the SQL for this edition.

**Europa brake review, 2026-11-28.** Bianchi prints Shimano EX300-57,
aero levers and Shimano Linear Response. The calipers match Shimano
Exage 300EX BR-A250-57, the 47–57 mm side-pull variant covered by
component 1001. The catalogue gives the lever type without a model code.
The live Europa brake spec 1563 belongs to the 1993 US edition and gives
EX300 without the 57 designation. [Bianchi US 1992, PDF p. 19](https://www.bikecatalogs.com/download/2799#page=19), [Shimano service instructions R-38](https://si.shimano.com/en/pdfs/si/R-38/SI-R-38-000-00-ENG.pdf).

### 1991 Ocelot XCU links — applied 2026-11-26

The 1991 US Ocelot (bike 1544) lists XCU Balance Response brakes, XCU 48/38/28T Powering crank and XCU derailleurs. [SunTour 1991 p. 14](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_14_main_image.jpg) lists CT-XU00, CW-XU00 48/38/28, and RD-XU00-GXB/GXZ. User-approved group-and-year inferences applied: spec 26792 NULL to 8039, 26793 NULL to 8005, 26796 NULL to 12284. Bianchi does not give codes; substitutions and earlier stock remain possible. The maker group lists six-speed controls while this bike specifies seven speeds, so rear fitment in particular is an inference, not a coded confirmation. Restore each link to NULL guarded by its new ID and remove its scoped generator override if later superseded.

Correction: the original [1991 SunTour catalogue](https://sscycleworks.com/galleries/bike-museum/SunTour-91-catalog-compressed.pdf), printed p. 14, visually reads **FD-XU00-GXH**, matching component 7963. The earlier FD-XU01-GDH claim was an automated transcription error. Bianchi itself says only XCU; user approved the group-based inference spec 26795 NULL → 7963, now applied with a scoped generator override. Readback confirmed 7963 and source 508; guarded SQL replay changed zero rows. The 118-catalogue comparison retained the same 15 unrelated Huret losses with no gains or changes, and the link-decision test passed. Restore to NULL guarded by 7963 and remove the override if later superseded. No brake lever is separately specified by Bianchi. The three earlier links were also validated with scoped overrides and a zero-change SQL replay.

**X-Press shifter follow-up:** Bianchi prints seven-speed Accushift Plus Express without a model code. The [1992 SunTour XCU catalogue](https://ebykr.com/library/suntour-catalog-1992/) lists SL-XM10-R7 right/index and SL-XM10-L left/power as its seven-speed X-Press pair; SL-XU01-R7/L are a separate shift-lever pair. User approved spec 26797 NULL → 7972 as a fitment inference; 1991 XCU's own printed X-Press option is six-speed. Applied and added Ocelot/year-scoped generator mapping; source 508 preserved. Readback confirmed 7972, SQL replay changed zero rows, 118-catalogue comparison retained the same 15 unrelated Huret losses and no gains or changes, and link-decision test passed. Restore spec to NULL guarded by 7972 and remove the override if superseded.

**Nyala shifter follow-up:** 1991 Nyala spec 26777 also reads Accushift Plus Express and specifies a seven-speed cluster. The [1991 SunTour catalogue](https://sscycleworks.com/galleries/bike-museum/SunTour-91-catalog-compressed.pdf), printed p.14, lists the seven-speed SL-XM10-R7 / SL-XM10-L X-Press pair for XCM. User approved NULL → 7972 as a group-and-gearing inference; Bianchi does not give the code. Applied with scoped generator mapping; readback confirmed Nyala and Ocelot both link 7972 with source 508 preserved. Guarded SQL replay changed zero rows; comparison of 118 catalogues retained the 15 unrelated Huret losses with no gains or changes, and link-decision test passed. Restore Nyala to NULL guarded by 7972 and remove its scoped override if superseded.

**Accushift cluster follow-up:** User approved Ocelot spec 26802, Nyala spec 26782 and Ibex spec 26762 NULL → 7994 FW-AL10-K7, black seven-speed 13–30T, based on their XCU/XCM/X-1 groups, year and gearing. The Bianchi catalogue omits the mechanism, finish and part code. Component 11019 is a silver threaded seven-speed alternative. Live readback confirmed the three scoped links and source 508. Guarded SQL replays changed zero rows, the 118-catalogue comparison retained the 15 pre-existing Huret losses, and the link-decision test passed. To restore, set the relevant spec to NULL if it still points to 7994 and remove its scoped override. [Later Volpe follow-up](#volpe-shifters-crankset-and-freewheel-fitment-review--2026-11-28).

**Ibex X-Press follow-up:** User approved spec 26757 NULL → 7970, SL-XL10-R7 / SL-XL10-L, as an X-1 seven-speed X-Press group inference. Bianchi does not provide the model code; the [SunTour catalogue](https://ebykr.com/library/suntour-catalog-1992/) lists XL10 for X-1 and the component is dated 1991–93. The two Ibex updates each affected one row; readback confirmed both and source 508, guarded replay changed zero, all 118 catalogue comparisons retained the same 15 unrelated Huret losses with no gains or changes, and the link-decision test passed. Restore 26757 to NULL guarded by 7970 and remove its scoped override if superseded.

### 1991 US import applied and validated

**Alfana brakes follow-up (2026-11-28).** The US catalogue (PDF p. 15) lists `Shimano 105-SC Super Shimano Linear Response`. The Japanese Alfana explicitly lists `Shimano 105SC (1055)` and brake spec 19470 links to component 960. At the user's request, US spec 26585 (bike 1534, source 508) went from NULL to 960, the Shimano BR-1055 dual-pivot caliper family. The US wording supports a family-level link and leaves caliper reach unspecified. Shimano lists BR-1055 alongside the Alfana's BL-1055 lever in its [Super SLR service instructions](https://si.shimano.com/en/pdfs/si/8BC0B/SI-8BC0B-000-00-ENG.pdf).

The generator matches the US wording on the 1991 Alfana. Live readback confirmed both brake links to 960 and the separate US lever spec 26586 still linked to BL-1055 (411). Guarded SQL replay affected zero rows. Across 118 catalogues the generator showed no gains or changes after application and the same 15 existing Huret losses. The quality report found zero integrity errors and all 14 tests passed. To reverse the link, restore 26585 to NULL guarded by component 960 and remove the scoped generator override.

**Peregrine brake lever follow-up (2026-11-28).** Bianchi lists two-finger Deore DX SLR levers with separate thumb shifters on the US Peregrine (bike 1539, PDF p. 17). Shimano's 1991 chart identifies BL-MT63 as the two-finger Deore DX brake lever. Bianchi gives no lever code, so the match is inferred from its group and lever description. Applied on user approval: spec 26691 NULL → 425, with a generator override scoped to the US wording, Peregrine and 1991. Live readback verified the link and source 508, the guarded replay changed zero rows, the 118-catalogue comparison retained the same 15 pre-existing discrepancies, and all 14 tests passed. To reverse, restore spec 26691 to NULL if it still links to 425 and remove the scoped override. [Bianchi US catalogue, p. 17](https://www.bikecatalogs.com/download/2798#page=17), [Shimano 1991 component chart](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf).

**Peregrine front derailleur follow-up (2026-11-28).** Bianchi specifies `Shimano Deore-DX, top pull` on the US Peregrine (bike 1539, PDF p. 17). Shimano's June 1991 service instructions name FD-M651 and show top-pull cable routing. The match is inferred from the group and pull direction because Bianchi gives no model code. Applied on user approval: spec 26694 NULL → 2489, with an override scoped to the US wording, Peregrine and 1991. Readback confirmed source 508 and component 2489. The Japanese spec 19559 retains FD-M650 (2487). The guarded replay changed zero rows, the 118-catalogue comparison matched baseline, and all 14 tests passed. The integrity report found zero errors and one new date-review flag for 26694 against FD-M651's recorded 1992–93 model years. The June 1991 service sheet documents the model in calendar year 1991. To reverse, restore spec 26694 to NULL if it still links to 2489 and remove the scoped override. [Bianchi US catalogue, p. 17](https://www.bikecatalogs.com/download/2798#page=17), [Shimano service instructions, June 1991](https://si.shimano.com/en/pdfs/si/U-016A/SI-U-016A-000-00-ENG.pdf).

**Osprey front derailleur follow-up:** US bike 1541 spec 26735 `Shimano Deore-LX, Top Pull` linked NULL → 2491 FD-M550 at user request. [Shimano 1991 p.64](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_64.html) lists the FD-M550 family and mentions a pull-top type; Bianchi does not specify its code, so this is a group/year fitment inference and the reference does not identify a more specific suffix. The Japanese Osprey spec 19595 already links 2491. Added US Osprey-scoped generator mapping; readback confirmed 2491 and source 508, replay affected zero rows, 118-catalogue comparison retained the 15 unrelated Huret losses and no gains or changes, and the link-decision test passed. Restore 26735 to NULL guarded by 2491 and remove the scoped override if superseded.

**Osprey cassette follow-up:** US bike 1541 spec 26742 says Shimano Hyperglide 12–28T seven-speed cassette; Japanese Osprey spec 19601 explicitly names CS-HG70 12–28T and links 7567. [Shimano's 1991 group table](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf) lists CS-HG70 for Deore LX. User approved NULL → 7567 as a group-and-gearing inference, since the US catalogue does not give the code and the Japanese edition is a separate build. Applied with scoped generator mapping; readback confirmed 7567 and source 508, guarded replay changed zero rows, the 118-catalogue comparison retained the 15 unrelated Huret losses with no gains or changes, and link-decision test passed. Restore to NULL guarded by 7567 and remove mapping if superseded.

**Osprey brake lever review (2026-11-28).** US bike 1541 spec 26732, `Shimano Linear Response 2 finger lever`, has no component link. The Bianchi table lists separate thumb shifters and gives no lever model code. Shimano identifies both BL-MT63 (component 425) and BL-M733 (component 430, shared with BL-M732) as two-finger SLR levers. A legible model marking on an original Osprey lever or a period parts list naming the fitment would establish the link. [Bianchi US catalogue, p. 18](https://www.bikecatalogs.com/download/2798#page=18), [Shimano catalogue](https://www.goatsurfer.com/assets/Shimano_1989.pdf).

**Osprey brake lever follow-up (2026-12-01).** The Shimano 1991 group chart lists BL-M733 for XT and BL-MT63 for DX, both as two-finger versions, and leaves the LX brake-lever column blank. The Bianchi photo shows the separate controls without legible lever markings. The 2011 owner photo shows a distant cockpit and the 2008 owner photo shows the drivetrain area only. Live spec 26732 remains unlinked pending a readable original lever code or a Bianchi parts list. [Shimano 1991, PDF p. 27](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=27) · [Bianchi US catalogue, PDF p. 18](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1991_Bianchi_catalog_-_USA.pdf#page=18) · [2011 owner photograph](https://www.flickr.com/photos/20290713@N03/6099592161) · [2008 owner photograph](https://www.flickr.com/photos/pkwahme/2705453880).

#### Osprey thumb shifter and brake lever comparison — 2026-12-02

An owner identifies the bike in the cockpit close-ups as a 1991 Osprey. The right thumb shifter reads `mountain-LX LIGHT ACTION SIS 7s` and shows the mode switch and cable-adjuster shape drawn for **SL-M453-A** in Shimano’s 1991 Deore LX dealer book, p. 65. Shimano’s September 1988 exploded sheet calls the related **SL-M453** Mountain-LX. Existing **6183** covers both suffixes. Bianchi US p. 18 specifies Hyperglide thumb shifters with Deore LX and seven-speed Hyperglide. The Japanese Osprey shifter spec 19597 already links to 6183. The exact suffix and factory originality of the photographed shifter are unverified. The group, year and control type support a family-level link. [Bianchi US p. 18](https://www.bikecatalogs.com/download/2798#page=18) · [Shimano Deore LX p. 65](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_91_page_65_main_image.jpg) · [Shimano SL-M453 exploded sheet](https://manualzz.com/doc/53870416/shimano-sl-m453-tuas-pemindah-exploded-view) · [Owner account](https://www.reddit.com/r/bikewrench/comments/18d6td0/sis_friction_shimano_mountainlx/) · [Right close-up](https://i.redd.it/cib4yuf33y4c1.jpg).

The owner’s close-ups leave the brake lever code unreadable. Shimano p. 65 calls for an SLR-compatible lever with BR-M550 and gives no lever code. Shimano’s 1988 SL-M453 instructions pair it with BL-M451, a compatibility recommendation for the earlier group. The US Osprey’s two-finger brake lever spec **26732** remains NULL pending the stamp, full blade and clamp view on an original control, or a Bianchi parts list. [Left close-up](https://i.redd.it/3i9clxf33y4c1.jpg) · [Shimano 1988 service sheet](https://www.manualzz.com/doc/53871408/shimano-sl-m453-shifting-lever-service-instructions).

**Applied and verified on user approval, 2026-12-02.** Linked US Osprey spec **26737** from NULL to **6183**. Live readback confirmed the printed `Hyperglide thumb shifters` text, label and source 508, the Japanese link 19597 → 6183 and the NULL brake lever 26732. Added a generator mapping scoped to the US catalogue, Osprey and exact wording. Guarded SQL replay affected zero rows.

The post-load comparison across 118 catalogues and 24,866 specs found only the 15 existing Huret discrepancies. The quality report found zero errors and all 14 repository tests passed.

To reverse, clear `component_id` on spec 26737 only if it still has component 6183, bike 1541, shifter label 46, source 508 and the original wording. Remove its entry in `BIANCHI_NAMED_FITMENTS`.

#### Osprey brake lever clamp comparison — 2026-12-04

Shimano's Exage dealer booklet, printed August 1988, p. 24, pictures the **BL-M451-A** brake lever (**7632**) with the Mountain LX **SL-M453** thumb shifter mounted to its body. The illustration shows the covered cable adjuster and a single handlebar clamp for the assembly. The 1989 U.S. Bianchi specification tables explicitly assign M451 levers to the Incline, MT63 to the Grizzly and M733 to the Super Grizzly. Those are separate builds and provide a comparison for all three candidates. [Shimano booklet p. 24](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_24_main_image.jpg) · [1989 Bianchi Super Grizzly table](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2486-2.jpg?v=1764982608) · [1989 Bianchi Grizzly and Incline table](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2487-2.jpg?v=1764982612).

The 1991 U.S. catalogue identifies Deore DX in the Peregrine's brake entry. The Osprey entry identifies the low-profile brakes as Deore LX and gives the lever only as two-finger Shimano Linear Response. Shimano's 1991 LX dealer page describes the BR-M550 as compatible with an SLR lever without specifying a model. Shimano's earlier U.S. catalogue explicitly gives two-finger versions for **BL-MT63** (**425**) and **BL-M733** (**430**). It lists rubber covers for XT and optional covers for Deore II, so the dark covers visible on the Osprey are shared features. [1991 Bianchi Peregrine, PDF p. 17](https://www.bikecatalogs.com/download/2798#page=17) · [1991 Bianchi Osprey, PDF p. 18](https://www.bikecatalogs.com/download/2798#page=18) · [Shimano 1991 dealer book p. 65](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_91_page_65_main_image.jpg) · [Shimano August 1988 U.S. catalogue](https://ebykr.com/library/shimano-complete-line-catalog-1988/).

The owner photos show the Mountain LX shifter next to the covered lever body. The brake blade, model stamp and brake-to-shifter attachment are out of view or obscured. An underside photo should show whether there are two clamps or the shared Mountain LX mounting, while a full blade view can compare the polished MT63 and black M733 reference specimens. The MT63 specimen has its model stamp beside the clamp bolt. Live readback confirmed Osprey **26732** is unlinked and Peregrine **26691** links to **425**, both from source **508**. [Osprey left cockpit](https://i.redd.it/3i9clxf33y4c1.jpg) · [Osprey right cockpit](https://i.redd.it/cib4yuf33y4c1.jpg) · [MT63 blade and body](https://velobase.com/CompImages/BrakeLevers/FE33596D-F480-466D-87A1-22579F0E1606.jpeg) · [MT63 clamp stamp](https://velobase.com/CompImages/BrakeLevers/4EC34BD9-6418-4994-A695-821EA8089C6D.jpeg) · [M733 blade and body](https://velobase.com/CompImages/BrakeLevers/08A93087-914F-4089-A527-0E8D57E2F751.jpeg).

**Factory comparison and photo follow-up.** Shimano’s 1991 English dealer manual, source **82**, places **SL-M453-A** and **BR-M550** on printed p. 65 and **BL-M451-A** (**7632**) on the facing Deore LX page. Page 66 gives a resin-coated alloy blade, painted alloy bracket, 22.2 mm clamp and 344 g per pair without shifters. It describes reach adjustment and leaves the finger count unspecified. This puts BL-M451-A alongside the shifter and brake families on the Osprey in the same model year. Shimano’s separate 1991 German chart, source **510**, explicitly lists **BL-MT63** and **BL-M733** as two-finger levers under DX and XT respectively. Its LX Rapidfire options are three- and four-finger and its standalone LX brake lever cells are blank. The English manual makes BL-M451-A the first candidate to compare against the original cockpit. Bianchi’s two-finger wording still needs to be reconciled with a lever code or blade profile. [English manual p. 65](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_91_page_65_main_image.jpg) · [English manual p. 66](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_91_page_66_main_image.jpg) · [German chart, PDF p. 27](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=27).

Direct inspection of the two Flickr images confirms the December 1 assessment. Brianbitsky’s side view shows the catalogue’s teal, silver and white finish with the controls too small and oblique for a blade or clamp comparison. Pkwahme’s image shows the frame and crank area with the cockpit outside the frame. The full-resolution owner close-ups show the shifter and brake cable cover with the lever stamp and attachment obscured. Bianchi’s own PDF p. 18 confirms the two-finger wording and shows the controls at too oblique an angle to pick a model. Live readback confirmed **26732** is NULL and **26691** links to **425**, both on bikes from source **508**. [Brianbitsky photo](https://live.staticflickr.com/6202/6099592161_33d9260a99_b.jpg) · [Pkwahme photo](https://live.staticflickr.com/3246/2705453880_874fefbb35_b.jpg) · [Bianchi U.S. catalogue, PDF p. 18](https://www.bikecatalogs.com/download/2798#page=18).

**Premio shifter and cassette follow-up (2026-11-28).** The US catalogue lists Exage 300EX SIS Hyperglide and a 13–23T seven-speed Hyperglide cassette on bike 1537. Shimano's service sheet pairs SL-A400 with the RD-A300 and lists CS-HG50 for SIS Hyperglide. Shimano's group-I parts sheet lists the 13–23T CS-HG50-7I. The catalogue gives no shifter mount or cassette code. Its `Hyperglide 20` wording appears in the hub entry. [Bianchi US catalogue, p. 16](https://www.bikecatalogs.com/download/2798#page=16), [Shimano service instructions](https://si.shimano.com/en/pdfs/si/T-17/SI-T-17-000-00-ENG.pdf), [Shimano group-I parts sheet](https://si.shimano.com/de/pdfs/ev/CS-HG90_HG70_HG50-7I-1132/EV-CS-HG90_HG70_HG50-7I-1132.pdf).

Applied on user approval: shifter spec 26654 NULL → 6175 (SL-A400-FCAI/BCAI family) and cassette spec 26659 NULL → 1195 (CS-HG50). Both are catalogue-based fitment inferences. The generator overrides match the Premio's 1991 US wording. Readback verified both links and source 508. The guarded update changed two rows and replay changed zero. The 118-catalogue comparison matched baseline, the integrity report found zero errors and no new review flags, and all 14 tests passed. To reverse, restore each spec to NULL if it still links to the recorded component and remove the corresponding override.

Source CSV `bike_specs/1991_bianchi_us_spec.csv` preserves the printed
sizes, weights, finish and equipment by build. The generator creates a
separate `1991 Bianchi (US) catalogue` source with market US and the
original scan citation. The Japanese edition uses source 358.

- PDF p. 14 has Equinox, Axis and Volpe with drop bars and Command shifters.
  The catalogue classifies these as Cross-Terrain and expressly describes
  flat- and drop-bar versions on p. 11. The drop-bar road-type models follow
  the 1989 scope precedent. Excluded six flat-bar builds on pp. 12–13
  (Project-7, Project-5, Backstreet, Boardwalk, Advantage and Main Street).
- PDF pp. 15–16 give the complete Proto, Virata, Alfana, Eros, Forza and
  Premio builds. Forza combines Exage 500EX shift hardware with 400EX
  braking and crankset. Premio is 300EX in this edition. PDF pp. 17–19
  give Grizzly, Peregrine, Sika, Osprey, Ibex, Nyala, Ocelot and Pista.
  Ocelot has one adult build with an additional mixte size. The separate
  Proto frameset on p. 19 is outside scope.
- Axis explicitly specifies a 12–28T cassette. The [1991 SunTour maker
  catalogue](https://sscycleworks.com/galleries/bike-museum/SunTour-91-catalog-compressed.pdf),
  printed p. 9 (PDF p. 11), shows the seven-speed 36H FH-XC00-7, the
  12–28T CS-AP00-S7 cassette and CH-AP10 chain, with CW-XC01 crankset;
  p. 8 lists the FD-XC10-GXH front derailleur. Axis bike 1530 links
  to 1222 (cassette spec 26514), 1419, 7999 and 11021. The
  [component follow-up](#1991-us-component-follow-up--applied-and-validated)
  linked hub spec 26512 to FH-XC00-7 (12229).
- The 1991 maker catalogue also lists XC-Pro CW-XP01, the two-finger
  BL-XP00-S and the Grease Guard HS-XP01 on printed pp. 6–7. Equinox and
  Grizzly hub links need evidence that distinguishes the parallel threaded
  and cassette options and model generations. The [Grizzly follow-up](#grizzly-cassette-stock-number-and-hub-review--2026-11-22)
  records the specific cluster link based on the 12T top sprocket.
- The [1991 Shimano dealer catalogue](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf)
  supports the Ultegra, 105SC, Deore DX and LX group matches. Kept the
  US Virata's printed Dynamic-II stem and mapped spec 26563 to Nitto
  Dynamic-2 6614. The bike import preserves existing component dates.
- Equinox and Axis 287 levers were linked NULL → 8951 after the 1994 Dia-Compe grouped lever record was separated on 2026-11-27; specs 26483/26504 retain source 508, and exact scoped overrides reproduce the links. The
  uncertain Accushift Plus 12–28T / 13–30T clusters other than Grizzly, Ocelot, Nyala, Ibex and Volpe and Pista's explicit
  16T fixed sprocket (26822) stay unlinked. The Grizzly and other
  same-name builds retain their edition-specific text. Generic grip,
  housing and frame specifications retain their catalogue wording.
- The user approved group-and-year SunTour matches for Ibex XCE brakes and
  crank (26752/26753), Nyala XCT brakes and crank (26772/26773), and the Nyala
  XCM rear (26776). The catalogue prints no component codes; these links are
  inferences. Nyala's top-pull XCM front 26775 remains NULL. [Model evidence,
  old links and validation](../../../ingest-component-catalog/references/known-catalogs/suntour.md#full-range-follow-up--applied-and-validated-2026-11-22).

### Volpe shifters, crankset and freewheel fitment review — 2026-11-28

Bianchi prints `SunTour Accushift Plus Command lever` with seven speeds for US bike 1531 (source 508), the same wording and speed as the linked Axis and Equinox shifters. SunTour lists the 1991 Command pair as SL-CD00-R7 right and SL-CD00-L left (6268). Bianchi's X-1 48/38/28T PoweRing triple matches SunTour's 1991 CW-X101 (8000). The 1990 X-1 CW-X100 (11044) shares the gearing, so the crank code is inferred from the model year and group. [Bianchi US, PDF p. 14](https://www.bikecatalogs.com/download/2798#page=14), [SunTour 1991, p. 24](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991_-_page_24.html), [SunTour 1991, p. 12](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_12_main_image.jpg).

Bianchi's 36H Sansin AE-60 hubset supports a threaded freewheel. Sansin specifies a BSC 1.37 × 24 TPI shell for both AE-60 and AE-60S. SunTour's X-1 page distinguishes its 13–30T cassette cogs from the 13–30T threaded FW-AL10-K7 (7994), which matches the Sansin thread and uses the CH-AP20 chain Bianchi lists. The X-1 group and gearing favour 7994. Bianchi gives no freewheel code or finish, and 11019 is a silver threaded alternative in the same ratio. [Sansin Catalogue No. 11, p. 8](https://cyclotourist.web.fc2.com/catarogue/part108/images/08.jpg), [SunTour 1991, p. 12](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_12_main_image.jpg).

On approval, linked shifters 26530 → 6268, crankset 26526 → 8000 and freewheel 26535 → 7994, all from NULL. The overrides use the live wording and are scoped to Volpe and 1991. Live readback confirmed all links, source 508 and the original values. The guarded update affected three rows and replay affected zero. The 118-catalogue comparison retained the 15 pre-existing mismatches, the integrity check found zero errors and the same review findings, and all 14 tests passed. To reverse a link, restore the spec to NULL if it still points to the listed component and remove its scoped override.

### Sika brake, hub and rear cluster fitment review — 2026-11-28

The [US Sika spec, PDF p. 17](https://www.bikecatalogs.com/download/2798#page=17) gives SunTour XC LTD brakes, 36H XC LTD hubs and a 12–28T seven-speed Accushift Plus cassette. [SunTour 1991, p. 10](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_10_main_image.jpg) lists CT-XL00 cantilevers (8031) and both the 36H HB-XL00-F front hub (7983) and FH-XL00-7 rear freehub (12274). These support inferred links for US brake spec 26711 and the rear member of hubset spec 26719. The same page supports 8031 for Japanese brake spec 19574.

The US cassette spec 26721 matches CS-AP00-K7, 12–28T, stock 47179702. The [cassette reconciliation below](#us-sika-cassette-reconciliation--2026-11-29) compares the catalogue listings and existing records.

The [Japanese Sika table, p. 9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg) gives SunTour 13–28T, seven speeds, and XC-LTD hubs. SunTour's 1991 XC-LTD table lists the black threaded FW-AL10-K7 (7994) in that ratio alongside the threaded HB-XL00-R (12273). Its standard cassette ratios are 12–28T and 13–30T. This supports 7994 for spec 19583 and 12273 as its likely rear hub in spec 19582. The Bianchi table gives neither the thread type nor the finish, and the same-year silver freewheel 11019 also came in 13–28T. The front hub candidate is 7983. The US SR Lowfat pedal decision and the existing Japanese MTP-126 link are recorded in [link decisions](../link-decisions.md#pedals).

On approval, linked US specs 26711 → 8031 and 26719 → 12274, and Japanese specs 19574 → 8031, 19582 → 12273 and 19583 → 7994. All five started at NULL. The generator overrides use the stored wording and are scoped to Sika and 1991. The hubset links represent the rear hubs. Live readback confirmed the links, catalogue wording and source IDs 508 and 358. The guarded update affected five rows and replay affected zero. The 118-catalogue comparison returned to the 15 pre-existing mismatches, the quality report found zero errors and the same review findings, and all 14 tests passed. To reverse a link, restore its spec to NULL if it still points to the listed component and remove the corresponding override.

### US Sika cassette reconciliation — 2026-11-29

Before application, US cassette spec 26721 was unlinked and stored `SunTour Accushift Plus 12–28T, 7-speed cassette`, source 508. Bianchi also lists XC-LTD 36H hubs, which support the existing FH-XL00-7 link 26719 → 12274. SunTour’s 1991 XC-LTD and X-1 listings show the same black seven-speed CS-AP00-K7 for that freehub. Stock 47179702 is the 12T-top option, sequenced 12/14/16/18/21/24/28T and listed at 309 g. Stock 47179703 is the 13T-top option. Bianchi supplies the range, speed and hub family. The model code and black finish are inferred from the maker’s listing. [Bianchi US, PDF p. 17](https://www.bikecatalogs.com/download/2798#page=17) · [SunTour XC-LTD, p. 10](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_10_main_image.jpg) · [SunTour X-1, p. 12](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_12_main_image.jpg).

- Component 1224 represents the 1990 silver CS-AP00-K7U listing with FH-XD11-7U. SunTour prints the same 47179702 stock code there. The two entries differ in their model suffix, printed finish and paired hub. The catalogues establish those listing differences and leave any mechanical revision unresolved. 1224 serves the 1989 Axis link 18703. [SunTour 1990, p. 14](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_14_main_image.jpg).
- Component 1216 is the broad silver S7 / black K7 road-family record and served four bike links at the time. Radius and Edge also list the black K7 and reuse 47179702 as a 12T-top code, but the Radius examples have different ratios from the XC-LTD listing. This supports using both the model and the documented sprocket sequence to identify the Sika variant. The 1991 US Axis 26514 and Sika 26721 share a normalized generator key. Axis specifies XC-Comp hubs, for which SunTour lists the silver S7 12–28T with stock 47179802. The Sika change was scoped to that bike and the Axis follow-up is below. [SunTour Radius and Edge, 1992, pp. 24–25](https://www.equusbicycle.com/bike/suntour/catalog92/pdf/Suntour1992%20-%200014.pdf) · [SunTour XC-Comp, 1991, p. 9](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_9_main_image.jpg).

On approval, added `SunTour CS-AP00-K7, AccuShift Plus 7-speed (12–28T, black)` as component 12888, source 509, dated 1991–1991. XC-LTD and X-1 share the configuration, so the group field is NULL. Linked 26721 and added a Sika/year-specific branch to the existing generator override. Live readback verified the printed value, Cassette label and source 508 on 26721, as well as US Axis 26514 → 1216 and Japanese Sika freewheel 19583 → 7994.

The transaction inserted one component and linked one spec. Replay affected zero rows. The component was absent from the SunTour cassette duplicate groups, the integrity report found zero errors, all 14 test suites passed, and the comparison across 118 catalogues reproduced the same 15 existing differences.

To reverse, restore the link on 26721 to NULL under the 12888 guard and restore its previous timestamp `2026-11-21 20:31:05` if needed. Remove the Sika override, then remove component 12888 (source ID `7f8ba7a1-1163-44cc-865a-5de63be95188`) after checking its references.

### S7 / K7 cassette record 1216 fitment review — 2026-11-29

At baseline, four cassette specs linked to 1216. The record combines silver S7 and black K7 catalogue listings with several ratios. The 1990 Bianchi spec table explicitly calls all three 1990 clusters cassettes and gives their finish and ratio. [Bianchi US 1990, PDF pp. 21–22](https://www.bikecatalogs.com/download/2797?download=1#page=22).

- **1991 US Axis 26514:** propose linking the silver S7 family record 1222. Bianchi names XC-Comp hubs and a seven-speed 12–28T cassette. SunTour lists 12/14/16/18/21/24/28T silver CS-AP00-S7 stock 47179802 with the FH-XC00-7, already the bike’s rear-hub link 26512 → 12229. XC-Pro lists the same cassette and stock code in 1991. The 1990 XC-Pro and XC-Comp pages list silver CS-AP00-S7U under that stock number. Document both codes and both groups on 1222, keeping it a model-family record because its existing 1990 Project 7 and Grizzly links specify 12–30T. [Bianchi US 1991, PDF p. 14](https://www.bikecatalogs.com/download/2798#page=14) · [SunTour XC-Comp 1991, p. 9](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_9_main_image.jpg) · [SunTour XC-Pro 1991, p. 6](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_6_main_image.jpg) · [SunTour 1990, pp. 10](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_10_main_image.jpg) and [12](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_12_main_image.jpg).
- **1990 Osprey 7002:** propose linking 1224 at model level after adding the black X-1 and XCE listings to its description and broadening the XCD 6000 title. Bianchi gives X-1 36H hubs and a black seven-speed 12–30T cassette. SunTour pairs a black CS-AP00-K7U, stock 47179702, with its FH-AT00-7U X-1 and XCE freehub and prints the same code and stock number in silver under XCD 6000. The Osprey ratio is from Bianchi. SunTour’s X-1 cassette listing gives neither a tooth sequence nor a specific ratio for the stock code on that page. Preserve the 1989 Axis link and the 1990 silver XCD attestation. This supersedes treating 1224 as a silver-only listing. [SunTour 1990 XCD, p. 14](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_14_main_image.jpg) · [X-1, p. 15](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_15_main_image.jpg) · [XCE, p. 16](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_16_main_image.jpg).
- **1990 Nyala 7022:** Bianchi specifies a black 14–28T seven-speed cassette, K.K. 36H hubs and SunTour XCT shifting. SunTour’s XCT page normally pairs the group with threaded FW-AL10-K7U and FW-AL10-K6R freewheels. An OEM parts list or identified original cassette and rear hub is needed to choose a cassette code. The [December audit](#nyala-data-quality-review--2026-12-11) restored the printed value and cleared the link. [SunTour XCT 1990, p. 17](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_17_main_image.jpg).
- **1990 Eros 7208:** Bianchi specifies a black 13–23T seven-speed cassette, AT00 32H hubs and Radius shifting. The 1990 Radius page pairs FH-AT00-7U with a silver S7U. Its 13–23T example belongs to a threaded freewheel. The adjacent Edge page lists the silver K7U with the same hub. The 1992 Radius page lists black K7 and gives other example ratios. An OEM parts list or marked original Eros cassette is needed to verify the code. [SunTour Radius 1990, p. 27](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_27_main_image.jpg) · [Edge 1990, p. 28](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_28_main_image.jpg) · [Radius 1992, p. 24](https://www.equusbicycle.com/bike/suntour/catalog92/pdf/Suntour1992%20-%200014.pdf).

On approval, repointed Axis 26514 from 1216 to 1222 and Osprey 7002 from 1216 to 1224, with bike/year-scoped generator overrides. Both component titles and descriptions now cover their documented catalogue variants. Their groups are NULL because the manufacturer lists each across multiple groups. The existing year bounds were retained. The current source for 1222 is 509, which supplies the 1991 S7 details. Earlier S7U evidence is recorded above and 1224 retains source 385.

Live readback confirmed both approved links, the original bike values and sources, and Nyala 7022 and Eros 7208 as the two remaining 1216 links. The transaction updated two components and two bike specs, and replay affected zero rows. All 14 tests passed. The integrity check found zero errors, and the comparison across 118 catalogues reproduced the same 15 existing differences. Neither updated component appeared in the SunTour cassette duplicate groups.

To restore, return 26514 and 7002 to 1216, guarded by their applied links, and revert the generator decisions. Their prior timestamps were `2026-11-21 20:31:02` and `2026-10-18 15:50:39` respectively. Component 1222 previously had title `SunTour CS-AP00-S7U, XC Pro`, search text `SunTour CS-AP00-S7U XC Pro`, group 71, source 385, and description `AccuShift Plus cassette sprockets, 7-speed, silver; matched to FH-XP00-7U freehub.` Component 1224 previously had title `SunTour CS-AP00-K7U, XCD 6000`, search text `SunTour CS-AP00-K7U XCD 6000`, group 112, and description `AccuShift Plus seven-speed cassette cogs, code 47179702, listed in silver for the FH-XD11-7U freehub (1990 SunTour catalogue, p. 14).`

### Forza Hyperglide cassette and hubs — 2026-11-28

[Bianchi US, PDF p. 16](https://www.bikecatalogs.com/download/2798#page=16) lists Exage 500EX shifting, a 13–23T seven-speed Hyperglide cassette and `Shimano Hyperglide 50 36H` hubs. [Shimano service sheet T-17](https://si.shimano.com/en/pdfs/si/T-17/SI-T-17-000-00-ENG.pdf) lists CS-HG50 and FH-HG50 for SL-A500 among its compatible parts. The user approved these inferred fits for bike 1536. Cassette 26638 was linked from NULL to CS-HG50 (1195), and the combined hubs spec 26636 was linked from NULL to FH-HG50 (3572), the rear freehub. HB-RM50-F (7573) is a plausible front partner. The Bianchi hub spec gives no separate front model.

The Forza/year-scoped overrides use the exact catalogue wording. Readback confirmed both IDs and source 508. The guarded update affected two rows and replay affected zero. Across 118 loaded catalogues the generator proposed exactly these two links before application and agreed with them after application, with the 15 pre-existing Huret losses. The integrity report found zero errors and no flags on these specs. All 14 tests passed. To reverse a link, restore the spec to NULL guarded by its applied component ID and remove the corresponding Forza override.

### Eros Shimano drivetrain link review — 2026-11-28

The initial review found NULL links on US Eros bike 1535, source 508, for shifter 26612, front 26610, rear 26611 and cassette 26617. The [Bianchi spec and photo, PDF p. 16](https://www.bikecatalogs.com/download/2798#page=16) give the combined Deore LX SIS Hyperglide wording, 48/38/28T crankset, RX100 brakes and hubs, and 12–28T seven-speed Hyperglide cassette. The photo shows downtube levers but their model marking is unreadable. RX100 SL-A550 (6189) is a plausible shifter family. Spec 26612 remains NULL pending a legible marking or coded original-fitment specification.

The [1991 Shimano group table](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf) supports FD-M550 (2491) and CS-HG70 (7567) by group and gearing. It identifies the RD-M550 rear family, while the [Shimano dealer manual, p. 64](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_64.html) lists GS and SGS. The 36T capacity required by the gearing can fit either 4483 GS or 4484 SGS using the 1990 and 1992 manual figures. The user chose GS as the provisional fitment. An original cage marking or pulley spacing could confirm the variant.

Applied the approved links from NULL for front 26610 to 2491, rear 26611 to 4483 and cassette 26617 to 7567. The Eros/year-scoped generator overrides use the stored wording. Readback confirmed all three IDs and source 508. The guarded update affected three rows and replay affected zero. The comparison across 118 loaded catalogues proposed exactly these three links before application and agreed with them after application, with the 15 pre-existing Huret losses. The integrity report found zero errors and no flags on these three specs. All 14 tests passed. To reverse a link, restore that spec to NULL guarded by its applied component ID and remove the corresponding Eros override.

**Hub follow-up:** Applied the approved link for spec 26615, `Shimano RX100 32H`, from NULL to 3579, Shimano FH-A550 rear and HB-A550-F front. The catalogue has a single hubset entry and specifies a seven-speed Hyperglide cassette. The [Shimano parts sheet](https://si.shimano.com/en/pdfs/ev/FH-A550-1094/EV-FH-A550-1094.pdf) identifies the FH-A550 as an RX100 seven-speed freehub and lists CS-HG70 compatibility. The front and rear codes are inferred from the RX100 group and period.

The Eros/year-scoped generator override uses the exact stored wording. Readback confirmed 3579 and source 508. The guarded update affected one row and replay affected zero. The 118-catalogue comparison proposed only this link before application and agreed with it after application, with the 15 pre-existing Huret losses. The integrity report found zero errors and no flag on this spec. All 14 tests passed. To reverse, restore spec 26615 to NULL guarded by 3579 and remove the scoped override.

#### Eros cassette — link kept 2026-12-23

The 22 December audit queried cassette 26617 → 7567 because the US Shimano table has no RX100 column for the freehub. Shimano's 1991 European dealer manual (source 82, printed August 1990) has one. Its [RX100 table, p. 40](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_40.html) lists FH-A550 as a seven-speed UG/HG freehub and CS-HG70 as the group's only cassette, in silver, with six combinations: J, I, H, M, L and E. E is 12-14-16-18-21-24-28T, the only one spanning 12–28T. M is 13–28T.

Two other seven-speed Hyperglide cassettes are printed with the same E group: chrome-plated CS-HG90 under [600 Ultegra, p. 31](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_31.html) and brown CS-HG50 under [Exage 500EX, p. 42](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_42.html). Neither group appears on the Eros. Both groups Bianchi prints for this bike take CS-HG70: RX100 for the hubs and Deore LX for the drivetrain. The [Deore DX page, p. 61](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_61.html) gives the mountain CS-HG70 the same E sequence.

The link stands as a group-and-gearing fitment. Bianchi prints `Shimano Hyperglide 12–28T 7-speed cassette` without a code, and the manual is the European edition, not the US one. Live readback on 2026-12-23 showed 26617 on 7567. No database or generator change was made.

### Equinox Crystal 65 seatpost — applied 2026-11-28

The [US catalogue, PDF p. 14](https://www.bikecatalogs.com/download/2798#page=14) names `Nitto Crystal 65 micro-adjust`. The name and model number match the S65 Crystal Pillar in [Nitto catalogue No. 11](../../../ingest-component-catalog/references/known-catalogs/nitto.md#nitto-handle-works-catalogue-no-11-1989--cyclespeugeotwebfc2com-data_source-id-159). The Bianchi text identifies the model family and gives no length or diameter. The component's stored bounds are both 1989, the year of the Nitto source. The Bianchi fitment attests availability in 1991 and the quality report flags the difference for review.

Applied the approved link for US Equinox bike 1529, spec 26490, from NULL to 5827. The generator override uses the exact wording and model/year scope. Readback confirmed 5827 and source 508. The update affected one row and replay affected zero. Across 118 loaded catalogues the generator proposed only this link before application and agreed with the stored link after application. The 15 pre-existing Huret losses remained. The integrity report found zero errors and all 14 tests passed. To reverse, restore spec 26490 to NULL guarded by 5827 and remove the scoped override.

### Axis Command shifter review — 2026-11-28

The US Axis (bike 1530, source 508) lists `Accushift Plus Command lever` with a 12–28T seven-speed cassette. Shifter spec 26509 stores `SunTour Accushift Plus Command lever`. Equinox 26488 and Volpe 26530 also list the Command lever and seven speeds on the same page. The Japanese Axis is outside the imported scope. [Bianchi US 1991, PDF p. 14](https://www.bikecatalogs.com/download/2798?download=1#page=14).

SunTour 1991 p. 24 lists the seven-speed SL-CD00-R7 right/index and SL-CD00-L left/Power Ratchet. The 1990 catalogue uses `-R7U` for the same right-hand stock code 32209571 and gives the same left code 32209701. The pair is represented by component 6268. The existing generator rule covers the wording `SunTour Accushift Plus Command shifter` for 1990 only. [SunTour 1991, p. 24](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991_-_page_24.html), [SunTour 1990, p. 26](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1990_-_page_26.html).

Applied 26509 from NULL to 6268 using the printed name and seven-speed gearing. The 1991 Axis override uses its exact stored wording. Live readback confirmed the link, source 508 and the component's updated alias and date. Guarded SQL replay changed zero rows. The 118-catalogue generator comparison found no gains or changes after application and the same 15 existing Huret losses. The integrity report found zero errors and all 14 tests passed. To reverse, restore 26509 to NULL guarded by 6268 and remove the override. [Component crosswalk and restoration values](../../../ingest-component-catalog/references/known-catalogs/suntour.md#1991-bicycle-equipment-catalog--targeted-reconciliation).

**Equinox follow-up:** Applied the approved link for US Equinox bike 1529, shifter spec 26488, from NULL to 6268. Bianchi lists the Command lever and a 12–28T seven-speed freewheel. The SL-CD00-R7 right and SL-CD00-L left identification follows from this specification and the SunTour listing above. The generator override uses the stored wording and is scoped to Equinox and 1991. Readback confirmed 6268 and source 508. The update affected one row and replay affected zero. Across 118 loaded catalogues the generator proposed only this link before application, then agreed with the stored link after application. The 15 pre-existing Huret losses remained, the integrity report found zero errors, and all 14 tests passed. To reverse, restore spec 26488 to NULL guarded by 6268 and remove the Equinox entry from the override.

Applied on user approval on 2026-11-21. Added source **508** (US),
bikes **1529–1545** and **350** specs with **129** component links. All
350 specs reference source 508. The import reused 22 existing labels and
the Bianchi brand. Readback matched the approved generator output for
every new spec. The whole-database comparison covered 24,829 specs,
with the same 15 pre-existing lost proposals and zero gained, changed,
missing or ambiguous identities. The Japanese sources 358 and 359
retained their prior bike, spec and link counts. The identical SQL
rerun affected zero rows. All 14 test files passed before loading.

The structural audit reported zero errors. The only new findings were
15 linked-date review flags for the approved fitments. Affected
component IDs are Axis 7999/11021/1419, Volpe 275/9016, Proto 11791,
Virata 6614/416, Grizzly 3138, Nyala and Ocelot 11069, and Pista
3060/1702/3880/5497. The component follow-up below cleared these flags.
For restoration, verify dependencies on source 508,
then remove only the 508 specs and bikes before removing that source.
The source CSV remains in `bike_specs/`.

### 1991 US component follow-up — applied and validated

The [1991 SunTour catalogue](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991.html)
lists FH-XC00-7 under XC-Comp on [printed p. 9](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991_-_page_9.html).
It specifies 32H or 36H, 130 or 135 mm, quick release and 473 g for the
36H/130 mm hub. Bianchi PDF p. 14 lists the Axis with a 36H XC-Comp hubset
and specifies a 12–28T seven-speed cassette. Together those details
support linking spec 26512 to the listed rear freehub. Its cassette spec
26514 later moved from 1216 to the silver S7 family record 1222. The catalogue does
not give the Axis's rear spacing. The 1990 shared FH-XP00-7U (11016),
1989 XC 9000 FH-XC10-U7/R6 (3624) and 1992 FH-XC02-7 (7982) are separately
coded rows. Component 12229 uses the 1991 attestation for both date
bounds and the same brand, category and group as 7982.

| Source and fitment | Component | Previous range and source | Applied range |
|---|---|---|---|
| SunTour p. 7 | 3138 HS-XP01-J/I | 1980–1990, source 1 | 1980–1991 |
| SunTour p. 8, Axis | 11021 FD-XC10-GXH | 1990–1990, source 385 | 1990–1991 |
| SunTour p. 9 | 7980 HB-XC02-F | 1992–1993, source 278 | 1991–1993 |
| SunTour p. 9, Axis | 7999 CW-XC01 | 1992–1993, source 278 | 1991–1993 |
| SunTour p. 9, Axis | 1419 CH-AP10 | 1990–1990, source 385 | 1990–1991 |
| SunTour p. 23, Nyala/Ocelot | 11069 CH-AP50 | 1990–1990, source 385 | 1990–1991 |
| Bianchi PDF p. 14, Volpe | 275 Dia-Compe AC250S/BRS300 | 1989–1989, source 447 | 1989–1991 |
| Bianchi PDF p. 14, Volpe | 9016 Sansin AE-60/AE-60S | 1987–1987, source 234 | 1987–1991 |
| Bianchi PDF p. 15, Proto | 11791 Vittoria Oscar X | 1989–1990, source 471 | 1989–1991 |
| Bianchi PDF p. 15, Virata | 6614 Nitto Dynamic-2 | 1989–1990, source 159 | 1989–1991 |
| Shimano 1991 German road specification chart | 416 BL-6401 aero lever | 1988–1990, source 79 | 1988–1991 |
| Bianchi PDF p. 19, Pista | 3060 Ofmega Competizione headset | 1980–1990, source 262 | 1980–1991 |
| Bianchi PDF p. 19, Pista | 1702 Ofmega Super Competizione track crankset | 1980–1990, source 1 | 1980–1991 |
| Bianchi PDF p. 19, Pista | 3880 Ofmega Master Pista pedals | 1980–1990, source 1 | 1980–1991 |
| Bianchi PDF p. 19, Pista | 5497 Selle Italia Mundialita | 1985–1990, source 262 | 1985–1991 |

SunTour p. 7 specifies 26 × 5/32 in balls, 37 mm stack, 125 g and JIS or
English/Italian race dimensions. The headset description uses those maker
figures in place of the VeloBase 20 × 3/16 in specification. Dia-Compe
March 1989 p. 1 explicitly maps the BRS300 aero lever to AC250S. The printed
Sansin fitment establishes the AE-60 member of row 9016 and the Pista
establishes the Mundialita model in a celeste finish. The Bianchi pages
support availability in 1991. Earlier imported dates and the scope of the
later variants remain as recorded. The separate [Shimano German component
brochure](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf)
lists BL-6401 with the 600 Ultegra BR-6400 in the road specification chart.

Applied on 2026-11-21. Source 509 covers the six SunTour rows and the
new freehub. The eight Bianchi-backed date changes use source 508.
Source 510 supports the Shimano lever. Live spec 26512 and the scoped
generator rule point to 12229. The full 24,829-spec comparison matched
the pre-change report, including the same 15 existing lost proposals.
The date audit removed the 15 Bianchi flags (277 → 262 database-wide),
with zero structural errors or new findings. The SunTour hub duplicate
scan found no near pairs. All three SQL files affected zero rows on
replay. All 14 test files passed.

To reverse this batch, verify dependencies, restore the old ranges and
sources in the table, and restore the old headset description recorded
in the [SunTour notes](../../../ingest-component-catalog/references/known-catalogs/suntour.md#1991-bicycle-equipment-catalog--targeted-reconciliation).
Restore the Axis rule and spec link to NULL before removing component
12229, then check sources 509 and 510 for remaining references.

### US Proto Century fitment review — 2026-11-28

Bianchi specifies Century Delta brakes, Record Century derailleurs, a braze-on front mount and a 53/42T Century crankset on the US Proto (bike 1532, source 508). Applied on approval: specs 26544 → 11813 (Delta), 26547 → 11814 (braze-on front), 26548 → 11815 (rear) and 26545 → 1481 (crankset), all from NULL. The scoped generator rules reproduce those links. The 1991 Bianchi attestation extends components 11813, 11814 and 11815 from 1990–1990 to 1990–1991 and changes their `source_ref` from 471 to 508. Branford source 471 supplies the original descriptions and remains the source for crankset 1481 (1990–1992). [Bianchi US catalogue, p. 15](https://www.bikecatalogs.com/download/2798#page=15), [Branford Century records](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#branford-complete-component-catalogue--applied-and-validated-2026-11-19).

Readback confirmed the four links, date bounds and sources. The transaction updated three component records and four specs, and replay changed zero rows. The comparison across 118 catalogues matched baseline, the integrity report found zero errors and no new review flags, no near-duplicate candidates involved the four records, and all 14 tests passed. To reverse, restore the four links to NULL if they still point to the stated IDs, remove the scoped overrides, and restore the three original date bounds and source 471 after checking for subsequent dependencies.

#### US Proto eight-speed Syncro shifter — 2026-12-01

The US catalogue, PDF p. 15, specifies `Campagnolo Record Syncro 2, Century finish`
and an eight-speed Record cassette on the Proto. The January 1991 Campagnolo
Record page lists eight-speed Syncro levers, with braze-on standard and
clip-on optional, and pictures the dark levers with the Century group.
Fuji's 1991 Titanium Record table also names eight-speed Record Syncro and
specifies Century finish elsewhere in that build. It does not separately
state the lever finish. The Campagnolo page gives neither the assembly nor
insert code. [Bianchi US catalogue, PDF p. 15](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1991_Bianchi_catalog_-_USA.pdf#page=15) ·
[Campagnolo Record page](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1991-p06.webp) ·
[Fuji specifications](https://ebykr.com/library/fuji-1991-catalog/).

Use existing **12900**, Campagnolo Syncro 8-speed road down-tube shifters
(1990–1991, maker source **113**), for the model-level fitment. The earlier
**5971** candidate covers 6-/7-speed levers, and **5998** is the later
index-only Record part beginning in 1992. The Japanese-market Proto has
separate specifications. The gold Colnago levers lack a confirmed speed or
insert identification. [Component review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#record-century-eight-speed-syncro--2026-12-01).

Applied on user approval: linked spec **26549** on US Proto **1532**, source
**508**, from NULL to **12900**. The generator rule is restricted to the
catalogue, model, label and stored wording. Readback verified the link and
original wording. The guarded SQL updated one row, and replay affected zero.
The generator/live comparison across 118 catalogues and 24,866 specs matched
the baseline, including the 15 pre-existing Huret losses. The quality report
had zero errors and the same review findings. All 14 test suites passed.
To reverse, verify the link still points to 12900, clear it, restore
`updated_at` to `2026-11-21 19:31:03` UTC and remove the scoped rule.

### Japanese Proto and X-4 C-Record pedals, seatpost and shifters — applied and validated 2026-12-15

The 1991 Japanese catalogue (source **358**) gives the Proto (bike **1137**)
and X-4 (bike **1138**) the same Campagnolo cells: `Campagnolo C-Record` for
pedals, both derailleurs, shifters, seatpost and hubs, with a seven-speed
Regina CX freewheel and `toe clips and straps` among the extras. The only
known copy is the 400 px 2velo scan. Probing the host for larger originals
returned 404 for every unsuffixed file name, web searches in Japanese,
English and Italian found no other copy, and the bikecatalogs.com 1991 file
is the US edition. The comparison below uses the portraits enlarged four
times. [Proto portrait p. 2](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0211.jpg) ·
[X-4 portrait p. 3](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0311.jpg) ·
[Spec p. 8](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0811.jpg) ·
[Campagnolo Record, January 1991, p. 6](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1991-p06.webp) ·
[Campagnolo Record brochure, November 1987](https://velobase.com/CatalogScans/Campagnolo/Campy1987_Record.zip), file `07.jpg`.

| Spec | Evidence | Previous link | Applied |
| --- | --- | --- | --- |
| Pedals **19364** (Proto), **19382** (X-4) | Both portraits show toe clips. The January 1991 Record page pictures one toe-clip pedal: a polished windowed body with dark front and rear plates, each front plate held by two bolts, beside loose fishtail toe clips. The November 1987 brochure p. 7 shows that construction beside its Triple Bearing text and shows the shoe-shaped one-piece pedal as the first model. The 3693 specimen has that shoe-shaped body and a polished rear plate. The other pedal on the 1991 page is the clipless SGR-1 with its shoe plate. The c. 1988 dealer book already lists A620-LM as basic and A600-AM as a substitute ([De Rosa 6026](derosa.md)). | **3693**, 305/501 / A600 family | **7023**, A620-L Triple Bearing, as basic group equipment. Rename the value to `Campagnolo C-Record Triple Bearing pedals`. |
| Seatpost **19369**, **19387** | The 1991 table gives seat pin length 180 mm as standard and 130 mm as optional. The portraits show a styled post with little exposed length, which does not give total length. Same basis as [De Rosa 6029](derosa.md) and the c. 1990 [Pinarello Montello Record](pinarello.md). | **5737**, A0R2-S 130 mm | **5738**, A0R2 180 mm, as standard group equipment. Rename the value to `Campagnolo C-Record A0R2 aero seatpost`. |
| Shifters **19367**, **19385** | The 1991 Record table lists only eight-speed Syncro levers. Bianchi specifies a seven-speed Regina freewheel and does not print Syncro on these two rows. Plain friction **5969**, Doppler **5970**, 6-/7-speed Syncro II **5971** and eight-speed **12900** all remain possible, and the portraits do not resolve the lever. | **5970**, Doppler retro-friction | **NULL**. Keep `Campagnolo C-Record`. |
| Rear derailleur **19366**, **19384** | The September 1990 and January 1991 ranges carry one Record rear derailleur, in standard or Century finish. Both portraits show a bright group, and the US Proto names Century on each part where it applies. | **4133**, R010 | Retain as the period group part, as on the 1991 Colnago C35. |
| Hubs **19370**, **19388** | The Regina freewheel requires the threaded hub, which the 1991 table offers with small or large flanges. Both portraits show a narrow front hub centre with the spokes converging close to the axle and no flange disc. | **3241**, low flange | Retain. |

The pedal link is an inference from the maker's 1991 range. The c. 1990
[Pinarello Montello Record photograph](pinarello.md#montello-record-pedal-check--2026-12-15)
shows the polished-plate 305/501 type still fitted to a C-Record build.

Applied on user approval. Three scoped generator entries for
`1991 Bianchi catalogue`, bikes Proto and X-4, printed `Campagnolo C-Record`,
reproduce the links: Pedals → 7023 and Seatpost → 5738 with the renamed
values, and Shifters → no link. The guarded SQL updated two rows per
statement and replay affected zero. Live readback verified the six specs,
their labels and source 358, and the unchanged rear derailleur and hub
links. The generator/live comparison across 127 catalogues and 25,939 specs
matched the baseline, including the 14 pre-existing losses. The quality
report had zero errors and the same 1,969 review findings. All 14 test
suites passed. To reverse, guard on the six spec IDs, source 358 and the
applied values, restore `Campagnolo C-Record` with 3693, 5737 and 5970,
restore `updated_at` to `2026-11-04 20:55:14` UTC and remove the three
generator entries.

## 1994–99 catalogue source review — 2026-11-21

Downloaded the archive PDFs, counted their pages, checked the page sequences
and inspected representative specification pages and market evidence. The live
source register has no Bianchi 1994–99 entry. The pages below are PDF page
numbers. Full model inventories and transcription are pending.

| Source | Edition evidence | Specification coverage and condition |
| --- | --- | --- |
| [1994, 23 pages](https://www.bikecatalogs.com/download/2801) | English North American range. Rear cover names Bianchi USA and Bianchi Canada and carries code M694. | Road, Reparto Corse, MTB and cross-terrain blocks with specs beside the models. Legible. Some handwritten dealer prices. |
| [1995, 28 pages](https://www.bikecatalogs.com/download/2802) | English Bianchi USA range. Rear cover also lists Canadian and Australasian offices. The 110th anniversary model and 1994 race results support the archive's 1995 dating. | Legible consolidated specification tables on pp. 23–27, following geometry on p. 22. |
| [1996, 23 pages](https://www.bikecatalogs.com/download/2804) | English Bianchi USA, ©1996 on p. 23. | Legible road/MTB/cross-terrain tables on pp. 16–22. Several PDF pages are spreads. |
| [1996 Austrian-distributed, 33 pages](https://www.bikecatalogs.com/download/2803) | German-language copy with Thalinger GmbH of Wels printed on the rear cover (PDF p. 1), plus its separate Austrian price sheet effective 1 January 1996 (p. 33). | Illustrated specs, including road pp. 7–13, and model tables on pp. 31–32. Use the insert only for explicitly listed Austrian variants. |
| [1997, 24 pages](https://www.bikecatalogs.com/download/2805) | Cover-dated Japanese 1997 catalogue on pp. 1–19. Pp. 20–24 append different covers and sample pages, including an English 1997 product guide. | Main model images are about 320 px wide. Models such as Neuron Chorus are identifiable, but the component tables are too soft for reliable transcription. |
| [1998, 31 pages](https://www.bikecatalogs.com/download/2806) | English Bianchi USA, in-catalogue 1998 text and Hayward imprint. The [Upcycles archive](https://upcycles.cc/blogs/catalog-archive/1998-bianchi-catalog-usa) also identifies this edition. | Legible model specs and geometry on pp. 29–31, including Alloro, Veloce, Campione, Eros, Trofeo, Premio, San Remo and Volpe on p. 29. |
| [1999, 20 pages](https://www.bikecatalogs.com/download/2807) | Cover-dated Japanese 1999 road catalogue. Some pages are rotated. | Model names and photographs survive. Small Japanese build tables remain blurred at their native image size. |

The [collector's catalogue thread](https://www.bikeforums.net/classic-vintage/1245218-bianchi-catalog-treasure-trove-plus-other-stuff.html)
reports a full US-market scan run through 1998 and a 1999 USA scan in post 8.
The album and 1999 cover attachment were not retrievable. A new public copy
of that album or sharper originals would reopen the 1997/1999 search.

On 2026-11-22 all 33 rendered pages matched the [Rennrad-News copy](https://www.rennrad-news.de/forum/attachments/bianchi-katalog-1996-pdf.440144/).
The Thalinger imprint is part of the rear-cover layout and establishes
Austrian distribution for this copy. PDF p. 30 lists both Piaggio Deutschland
and Thalinger Austria among Bianchi's international distributors. Treat this
copy as Austrian-distributed and keep its illustrated range separate from the
North American source. The insert explicitly mentions an Austrian equipment
specification. For example, its SL 470 has an XT Mix/Grip build while p. 31
shows an LX transmission, hubs and crankset with XT brakes. Preserve the
printed specifications with their respective page evidence. The price sheet
alone cannot supply the unprinted fields of a local build. No import applied.

The archive's [1985 PDF](https://www.bikecatalogs.com/download/2790) is the same
five-page introductory/photographic fragment described below. The collector's
[1985 USA specification photo in post 25](https://cimg1.ibsrv.net/gimg/bikeforums.net-vbulletin/1743x1860/73473a67_f7c6_4518_91f3_f4bcd24ec310_b574c54d05b023781a243cb673363d44a8de138d.jpeg)
supplies a legible right-hand table with ten rows, including hubs, shifters,
derailleurs, gear clusters, rims and tyres. The photo omits the left half
that identifies each model and supplies frame, crank and brake specifications.
Its English text, CPSC notation and pound weights support US-market treatment.
The missing model labels prevented a row match at this stage.
Visual follow-up on 2026-11-22 checked all five attachments in that post.
The other four show a later Bianchi geometry sheet, two Campagnolo sheets
and a Mercian brochure. See the [recovered pair below](#1985-usa-specification-spread-recovered--2026-12-04) for the model labels.

Source hunt, 2026-12-03: [Bulgier's `Bianchi-85` folder](http://bulgier.net/pics/bike/Catalogs/Bianchi-85/)
(five JPEGs, dated 12 September 2001) was visually checked. It holds the same
fragment as the archive PDF: the cover, the "second hundred years" introduction,
the Racing Series photograph and the two Professional pages (Mondiale, Giro,
Pista and Centenario). It contains no specification table, so it supplies no
left half. The [Retrobike 1985 Bianchi catalogue entry](https://www.retrobike.co.uk/archive/1985-bianchi-catalogue.1141/)
returned 403 and is still unchecked. A Bike Forums member reported owning
1985 scans in the [1991–95 catalogue thread](https://m.bikeforums.net/showthread.php?t=1085158).
That member is a possible contact for the full album.

### 1985 USA specification spread recovered — 2026-12-04

Both pages appear together in the first post of a May 2026 Bike Forums discussion. The right-hand image in that post matches the previously recovered high-resolution right half by its yellow column headings, paired grey and white bands, warranty and Strada Jr. note, and all ten rows of components and weights. The companion image supplies the model names and the missing size, colour, tubing, fork, headset, bar, stem, brake, crank and pedal columns. The table starts at Centenario in both images and the row shading and separators align through Stelvio. [Forum post with both pages](https://www.bikeforums.net/classic-vintage/1320968-mid-1980s-bianchi-models-geometry-components.html#post23748332) · [Recovered left](https://cimg2.ibsrv.net/gimg/bikeforums.net-vbulletin/828x1792/img_2139_e26b2fa4e61baf20ec9a6d965636347379214442.png) · [Paired right](https://cimg1.ibsrv.net/gimg/bikeforums.net-vbulletin/828x1792/img_2140_6113554060b8ab380b78f96ae439d21efecd5991.png) · [Higher-resolution right](https://cimg1.ibsrv.net/gimg/bikeforums.net-vbulletin/1743x1860/73473a67_f7c6_4518_91f3_f4bcd24ec310_b574c54d05b023781a243cb673363d44a8de138d.jpeg).

| Row | Printed model | Cross-check across the spread |
| --- | --- | --- |
| 1 | Centenario | Black nickel Columbus SLX, Campagnolo Record and Vittoria Seta tubulars. |
| 2 | Mondiale | Super Record brakes and derailleurs, Nuovo Record hubs and Mavic GP4. |
| 3 | Campione | Modolo Equipe brakes, Nuovo Record derailleurs, Victory hubs and Mavic GP4. |
| 4 | Vittoria | Campagnolo Victory brakes, derailleurs and hubs, with Mavic G40. |
| 5 | Trofeo | Modolo Black Speedy brakes, SunTour Superbe Pro derailleurs and Miche Primato hubs. |
| 6 | Veloce | Campagnolo Triomphe brakes, derailleurs and hubs. |
| 7 | Nuovo Alloro | Modolo America brakes, Nuovo Record derailleurs and Ofmega Nuovo Gran Prix hubs. |
| 8 | Alloro | Modolo Sporting brakes, Gran Sport derailleurs and Ofmega quick-release hubs. |
| 9 | Limited | Shimano 600 EX brakes, derailleurs and quick-release hubs. |
| 10 | Stelvio | Modolo Corsa brakes, Triomphe derailleurs and Ofmega Mundial quick-release hubs. |

The left-hand text dates the Bianchi Special tubing to the 1985 Centenario programme. The right-hand text uses US CPSC terminology, and the earlier collector identifies the page as Bianchi USA. The five-page English fragment agrees on the black Centenario and celeste Mondiale, but its illustrated Giro and Pista are outside this ten-row spread. There is no shared page, folio or imprint to prove that the spread and fragment came from the same printing. The recovered spread is sufficient to identify the ten US road builds on its own. The Strada Jr. note points to a following specification page beyond these images. [English brochure fragment](https://www.bikecatalogs.com/download/2790) · [Collector's US source identification](https://www.bikeforums.net/classic-vintage/1245218-bianchi-catalog-treasure-trove-plus-other-stuff.html).

The live 1985 source **144** is the separate Piaggio Japan range sheet. Preserve it and prepare a distinct US edition for any future load. Both original screenshots and the higher-resolution right half are kept locally in the gitignored `bike_specs/_sources/bianchi-1985-usa/` with URL provenance in `sources.tsv`. No CSV or database rows were written.

**US edition loaded and verified, 2026-12-06 (source 624).** The maintained CSV `bike_specs/1985_bianchi_us_spec.csv` covers all ten named rows in the paired spread. The SQL uses the distinct US catalogue label even for Centenario and Campione, which also appear under Japanese source 144. Each weight is approximate. The spread gives no Centenario chain and gives only “TTT” in Alloro’s combined handlebar and stem cell. Its CPSC reflector note applies to asterisked models and the recovered pages do not show which of these ten are marked. The Strada Jr. note alone does not establish a complete build.

The load added 10 bikes and 192 specifications across 21 existing labels, with 66 component links. The Centenario’s “Record” equipment does not establish the particular generation or mounting. The US spread also leaves Record and Victory hub flanges, several front changer mounts and rear changer versions unresolved. The Limited’s Shimano 600 EX hub and six-speed cluster remain plain text because the spread gives no mounting detail. Its 600 EX headset and braze-on shift levers agree with the period 6207 range. [Shimano New 600 EX brochure](https://www.disraeligears.co.uk/site/shimano_new_600_ex_-_brochure.html).

The Trofeo explicitly combines black Speedy brakes and Stratos levers, supporting 886 and 386. The hard-anodised tubular GP4 supports Mavic 5069 for Mondiale and Campione. The hard-anodised G40 with 700×20C clinchers supports 5065 for Vittoria and Trofeo. Those 1985 fitments extended the G 40's recorded availability from 1984 to 1985. [Applied G 40 correction](../../../ingest-component-catalog/references/known-catalogs/mavic.md#g-40-availability--2026-12-11).

Module E2 finish, Europa bar bend and 3ttt Competizione bend remain unspecified. Live readback matched every bike field checked (model, category, size, colour and weight) and all 192 reviewed spec values and link decisions. All ten bikes and their specs reference US source 624. The identical 515-statement rerun affected zero rows.

### Early and 1997 source follow-up — 2026-11-22

The [Ruko of Canada catalogue, PDF p. 94 / printed p. 97](https://www.berettaweb.com/Beretta%20Catalogs/Catalogs/1974_Ruko_%26_Beretta_Catalog.pdf#page=94)
is the 1974 Canadian distributor source. PDF p. 1 prints 1974 and p. 2
gives the Streetsville, Ontario imprint. The sole explicitly branded
Bianchi build on the bicycle pages is the ten-speed Specialissima
Professional, with Campagnolo Record equipment, Regina Oro chain and
freewheel, TTT bars, Cinelli Record Unica and Clement or Pirelli tubular
equipment. The block supplies model/period availability rather than exact
Campagnolo or Regina part numbers. The rest of the bicycle section is
Chiorda. This satisfies the 1974 source lead for this one build. A broader
1974 manufacturer specification table remains useful.

[Roadworks' 1997 catalogue photographs](https://oli-roadworks.blogspot.com/2010/12/)
include a legible Super GY product block, naming Rock Shox Super Deluxe
and Judy DH, White Industries front hub and forged crank, and Shimano
XT shifters and V-brakes. The publisher describes a New Zealand importer
context for the copy. The [follow-up below](#1997-and-1999-specification-photo-recovery--2026-12-04) confirms the importer mark and records other copies.

### 1997 and 1999 specification photo recovery — 2026-12-04

**1997 Japan.** Unresized photographs of the turquoise, cover-dated 1997 catalogue match the Japanese edition on PDF pp. 1–19 of the archive composite. Photo 3 reads 株式会社エヌビーエス (NBS) and gives its Sakai, Osaka address on the rear cover. Photo 5 shows Berzin and Ti-Megatube Special. Photo 6 shows Ti-Mega and Neuron Chorus, the latter listed as an 18-speed Campagnolo build. Photo 7 shows Giro and a 16-speed Campagnolo Alloro. Photo 8 gives a 24-speed Shimano Virata. The photos recover model, group, speed and some fitment details. The lower component tables on several photographed spreads are cut off or soft. Photos 13–17 are a separate Japanese `Made in Bianchi` booklet and lack a visible edition year. Keep it separate. [Source gallery](https://jp.mercari.com/item/m27785290942) · [NBS imprint, photo 3](https://static.mercdn.net/item/detail/orig/photos/m27785290942_3.jpg) · [Neuron Chorus, photo 6](https://static.mercdn.net/item/detail/orig/photos/m27785290942_6.jpg) · [Giro and Alloro, photo 7](https://static.mercdn.net/item/detail/orig/photos/m27785290942_7.jpg) · [Virata, photo 8](https://static.mercdn.net/item/detail/orig/photos/m27785290942_8.jpg).

**1997 Austria.** A separate German-language catalogue has `19(97)` on the orange cover and Thalinger GmbH of Wels printed on the back. One Corsa spread identifies an aluminium 105 SC Triple build. Other photographs show road framesets, MTB and touring models. Some equipment columns are obscured by hands or cropped at the spine, so check legibility before transcribing a build. The seller also photographed a 1995 booklet. The date and imprint shown for the orange booklet establish the Austrian-distributed 1997 copy. [Listing gallery](https://www.willhaben.at/iad/kaufen-und-verkaufen/d/prospekte-bianchi-fahrrad-1995-und-1997-1715606894/) · [Dated cover](https://cache.willhaben.at/mmo/4/171/560/6894_617960246.jpg) · [105 SC Triple spread](https://cache.willhaben.at/mmo/4/171/560/6894_1469544805.jpg) · [Thalinger imprint](https://cache.willhaben.at/mmo/4/171/560/6894_800599657.jpg).

**1997 English-language copies.** PDF p. 20 of the composite shows the dated catalogue with a Cactus Climbing Equipment mark and Christchurch, New Zealand address. The same composite includes the English `1997 product guide` cover (p. 21), a Coppi page (p. 22), framesets (p. 23) and the Super GY component block (p. 24). Treat these as sample pages and keep the distributor evidence tied to the cover it appears on. The two English covers are distinct; the fragment does not connect either to a full model-year specification table. [Archive composite, pp. 20–24](https://www.bikecatalogs.com/download/2805#page=20) · [Roadworks photographs](https://oli-roadworks.blogspot.com/2010/12/).

**1999 Japan.** The dated Pantani double-tour cover matches PDF p. 1. Better photos show the Tour de France Replica with Campagnolo Record 18-speed and a listed weight of 7.6 kg (photo 3, PDF pp. 4 and 6), **TI-MEGA DA BC5H** with Shimano Dura-Ace 18-speed and 8.4 kg (photo 4 upper, PDF p. 7), and **AL-MEGA PRO L BC7C** with a Campagnolo Record/Chorus 18-speed build and 8.3 kg (photo 4 lower, PDF p. 8). Photo 4 clips the bottom of the latter component table. The remaining road pages (PDF pp. 9–14) identify Alloro, Veloce, Nuovo 105, Campione, Alfana and Corsa JR, with small component text still unreadable. A second listing photographs the same 1999 cover and frameset intro alongside its 1995 catalogue. A separate English-language brochure listing shows a Pantani 101 panel but supplies neither a provenance imprint nor the full US model tables. [Japanese photo gallery](https://jp.mercari.com/item/m34905225535) · [Tour de France Replica, photo 3](https://static.mercdn.net/item/detail/orig/photos/m34905225535_3.jpg) · [TI-MEGA DA and AL-MEGA PRO L, photo 4](https://static.mercdn.net/item/detail/orig/photos/m34905225535_4.jpg) · [Japanese road catalogue PDF](https://www.bikecatalogs.com/download/2807#page=9) · [English Pantani brochure listing](https://www.ebay.com/itm/227303383130).

Downloaded every original-size image linked from La Bible du Vélo's two pages and compared against the embedded Bike Catalogs JPEGs. All 24 images for 1997 and all 20 for 1999 were byte-identical. The representative 2Velo 1999 cover was also the same native size (430 by 327 pixels), so the gallery offers no evidence of a higher-resolution cover. The closest Wayback Bianchi USA homepage for late 1999 was captured in March 2000 and exposed no verified 1999 specifications on the pages reached. The collector thread still identifies the US albums and a separately photographed 1999 USA catalogue. A former sales representative also offered to look for the 1999 Veloce literature in a forum thread without posting the pages. [La Bible du Vélo 1997](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1997.html?m=0) · [La Bible du Vélo 1999](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1999.html) · [2Velo gallery](https://2velo.com/bianchi-bicycle-catalog-90s/) · [Bianchi USA capture](https://web.archive.org/web/20000301035816/http://www.bianchiusa.com/) · [US album thread](https://www.bikeforums.net/classic-vintage/1245218-bianchi-catalog-treasure-trove-plus-other-stuff.html) · [1999 Veloce literature lead](https://thecabe.com/forum/threads/1999-bianchi-catalog-literature-ad.184432/).

Original photos needed for the remaining transcription are kept under the local, gitignored `bike_specs/_sources/bianchi-1997-1999/`, with exact originals mapped in `sources.tsv`. Live source readback found no 1997 or 1999 Bianchi catalogue entry. This was a sourcing pass.

### 1997 Japanese and Austrian road inventory

**Japan · NBS, Sakai, Osaka.** The turquoise 1997 edition has nine named adult road and time-trial builds on PDF pp. 5–14. The table pairs the full model headings in the archive with the larger photographs of the same layouts. Page numbers refer to the PDF. Photo numbers refer to the originals in `bike_specs/_sources/bianchi-1997-1999/sources.tsv`. Prices and weights below are catalogue figures. [Japanese distributor imprint, photo 3](https://static.mercdn.net/item/detail/orig/photos/m27785290942_3.jpg) · [1997 archive composite](https://www.bikecatalogs.com/download/2805#page=5)

| PDF page | Japanese model heading | Identifiable build details |
| --- | --- | --- |
| 5 | Ciclo Crono Berzin | Time-trial bike with aero extensions, straight carbon fork, Campagnolo Record derailleurs and Shamal wheels. The large caption below the bike reads BERZIN. [Photo 5](https://static.mercdn.net/item/detail/orig/photos/m27785290942_5.jpg) |
| 6–7 | Ti-Megatube Special | Campagnolo Reparto Corse competition build. The two illustrations carry “World Champion Ship” and “Tour de France” legends. The geometry caption on the yellow bike identifies the same Ti-Megatube Special. [Photo 5](https://static.mercdn.net/item/detail/orig/photos/m27785290942_5.jpg) · [Photo 4](https://static.mercdn.net/item/detail/orig/photos/m27785290942_4.jpg) |
| 8 | Ti-Megatube | Captioned TI-MEGA. Campagnolo Record 18-speed with a straight carbon fork, 8.7 kg. New Celeste, 49/51/53/55/57 cm. [Photo 6, upper](https://static.mercdn.net/item/detail/orig/photos/m27785290942_6.jpg) |
| 9 | Neuron Chorus | Neuron frame, aero-profile chromoly fork and Campagnolo Chorus 18-speed. New Celeste, 49/51/53/55/57 cm, 9.0 kg, ¥398,000. [Photo 6, lower](https://static.mercdn.net/item/detail/orig/photos/m27785290942_6.jpg) |
| 10 | Giro | Road Competition build with Shimano equipment. The full heading is visible in the archive. The photograph shows the assembled drop-bar bike, lower component strip and an alternate colour inset. [PDF p. 10](https://www.bikecatalogs.com/download/2805#page=10) · [Photo 7, upper](https://static.mercdn.net/item/detail/orig/photos/m27785290942_7.jpg) |
| 11 | Alloro | Campagnolo 16-speed with ErgoPower. New Celeste, 49/51/53/55/57 cm, 9.9 kg, ¥208,000. The photograph cuts off the component table. [Photo 7, lower](https://static.mercdn.net/item/detail/orig/photos/m27785290942_7.jpg) |
| 12 | Wing Mirage | Chromoly frame, Campagnolo Mirage 16-speed. New Celeste or Sky Blue, 49/51/53/55/57 cm, 10.3 kg, ¥168,000. The archive supplies the heading cropped from the photograph. [PDF p. 12](https://www.bikecatalogs.com/download/2805#page=12) · [Photo 8, upper](https://static.mercdn.net/item/detail/orig/photos/m27785290942_8.jpg) |
| 13 | Virata | Road Performance triple with Shimano 105 STI shifting, 24 speeds. New Celeste or Forest Green, 49/52/55/58 cm, 10.5 kg, ¥149,000. The photograph cuts off the component table. [Photo 8, lower](https://static.mercdn.net/item/detail/orig/photos/m27785290942_8.jpg) |
| 14 | Trofeo | Road Performance drop-bar bike with a Campagnolo logo and an alternate colour inset. The low-resolution archive page leaves individual component models unresolved. [PDF p. 14](https://www.bikecatalogs.com/download/2805#page=14) |

PDF p. 15 shows **Corsa Junior**, a separate junior racing build outside the adult inventory. P. 16 lists four framesets (Ti-Megatube, Neuron, Deda Zero and TSX). Pp. 17–19 cover accessories and the back cover. Gallery photos 9–12 show mountain bikes, beginning with the Mountain section and Ti Martini XC. The English-language fragments on PDF pp. 20–24 and the undated Japanese booklet in gallery photos 13–17 have separate provenance. [Junior and frameset pages](https://www.bikecatalogs.com/download/2805#page=15) · [Mountain section, photo 9](https://static.mercdn.net/item/detail/orig/photos/m27785290942_9.jpg)

**Austria · Thalinger GmbH, Wels.** The orange cover reads 19(97). The retained Corsa photos show seven road-bike depictions. Only one has a fully legible model heading, and the crops leave the number of distinct builds uncertain. [Dated cover](https://cache.willhaben.at/mmo/4/171/560/6894_617960246.jpg) · [Distributor imprint](https://cache.willhaben.at/mmo/4/171/560/6894_800599657.jpg)

| Austrian photo | Road-build evidence |
| --- | --- |
| 7 | One celeste drop-bar bike with a black fork and rim brakes. The model column falls outside the photograph. [Photo 7](https://cache.willhaben.at/mmo/4/171/560/6894_-1578050570.jpg) |
| 8, upper right | **Reparto Corse Alluminio 105 SC Triple**. The heading, aluminium frame entry, Shimano 105 group entry and illustrated triple crank identify the build. [Photo 8](https://cache.willhaben.at/mmo/4/171/560/6894_1469544805.jpg) |
| 8, lower right and left page | A second red Reparto Corse build has a heading ending in **Wing 105 SC**. A hand covers its beginning and part of the equipment column. Two more road bikes, yellow and blue, appear on the left with their headings outside the crop. [Photo 8](https://cache.willhaben.at/mmo/4/171/560/6894_1469544805.jpg) |
| 9 | Celeste and blue road bikes on the left, Evgeni Berzin feature on the right. The riders’ equipment and the bikes’ colours do not establish a catalogue model name. [Photo 9](https://cache.willhaben.at/mmo/4/171/560/6894_-528387224.jpg) |

Photo 12 (Corsa pp. 20–21) shows five road framesets. Photos 11 and 13 cover MTB and City Bike respectively. The seller’s separate 1995 booklet and the 1996 Austrian price insert supply no fitments for these 1997 entries. [Road framesets](https://cache.willhaben.at/mmo/4/171/560/6894_-1859549448.jpg) · [MTB](https://cache.willhaben.at/mmo/4/171/560/6894_1128548853.jpg) · [City Bike](https://cache.willhaben.at/mmo/4/171/560/6894_-1879794752.jpg)

The 2026-12-22 live check found no 1997 Bianchi catalogue source or Bianchi bike with that start year. This inventory introduced no bike or component records.

### 1974 factory catalogue search — 2026-12-04

The eight-page Italian factory brochure uses the cover caption for Felice Gimondi's 1973 world title. The caption dates the achievement, while the cover gives no separate catalogue edition year. The Treviglio imprint and the Rekord 74 model code **00.5.67** on PDF p. 3 match the edition already loaded as source **35** under 1973. The digitized copy names `Bianchi1973_ital.pdf` as its source. In the forum thread that initially offered a 1974 copy, the contributor corrected the year to 1973 and linked that same filename. The 1976–77 brochure below reuses the same Gimondi photograph with a separate printed edition date. [Italian factory scan](https://www.bikecatalogs.com/download/5651#page=1) · [Forum correction and attachment](https://www.bdc-mag.com/forum/t/produzione-bianchi-anni-70.173498/?amp=1).

The public searches in Bike Catalogs, Ebykr, VeloBase and La Bottega della Bici yielded the existing Italian edition. The May 16, 1974 *l'Unità* report names the Bianchi and Chiorda model categories and the Treviglio factory, without a retail model list. Ruko's printed 1974 cover, Canadian imprint and Specialissima Professional listing on PDF p. 94 were visually rechecked. The Ruko entry is still the dated Canadian build evidence. The live source register has the Italian 1973 and 1978 editions and no 1974 Bianchi or Ruko catalogue. [Ebykr holdings](https://ebykr.com/showroom/bianchi/) · [La Bottega archive](https://labottegadellabici.it/archivio1/) · [1974 *l'Unità*, PDF p. 14](https://archivio.unita.news/assets/derived/1974/05/16/issue_full.pdf#page=14) · [Ruko build listing](https://www.berettaweb.com/Beretta%20Catalogs/Catalogs/1974_Ruko_%26_Beretta_Catalog.pdf#page=94).

The full 1974 factory range remains unverified. Museo Storico Bianchi in Treviglio states that it preserves historical company documents and lists `infomuseo@bianchi.com`. A dated factory catalogue, dealer price list or specification sheet would settle whether there was a separate 1974 edition and establish which models it covered. [Museo Storico Bianchi](https://www.bianchi.com/museo-storico-bianchi/).

**Alternate scans checked, 2026-12-06.** The Vélo Vintage @ Gogo thread headed “Catalogue Bianchi - 1974” reproduces the Specialissima Professionale/Special and Rekord 74/Rekord Strada spreads from PDF pp. 2–3 of the edition loaded as 1973, source **35**. The layouts, model codes, build photos and punched holes match. The 80velo image captioned “Bianchi catalog 1975” is byte-identical to image 5 of the 1978 scans loaded under source **263**. It shows the Specialissima Super-Leggera/Professionale and Campione del Mondo CX with the same model codes and specification text. Either year still requires independently dated factory or dealer material. [Forum scans](https://www.velovintageagogo.com/t6767-catalogue-bianchi-1974) · [Loaded 1973 scan](https://www.bikecatalogs.com/download/5651#page=2) · [80velo page](https://www.80velo.com/bianchi-campione-del-mondo-1975) · [Loaded 1978 scans](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1978.html).

### 1976–77 Italian factory catalogue photographs — 2026-12-04

The cover in MotoManuali's gallery prints **1976–77**, lists Corsa, Sport, Viaggio, Pieghevoli and Cross, and bears the F.I.V. Edoardo Bianchi Treviglio imprint. The seller describes a 14-page booklet. The gallery shows the cover and six spreads. Its road spread gives specifications for **Rekord Strada 00.5.08** and **Rekord 28-inch tubolari “Sprint” 00.4.24**, with Strada/Eco 00.5.19 and Europa 00.5.50 listed as derived models. The Sprint entry specifies Universal brakes, Nisi rims and Campagnolo Valentino gearing. Obtain the full booklet and check whether a separate Corsa sheet documents additional racing builds. The photos establish a distinct Italian edition, with the complete range still to be confirmed. [Catalogue listing and gallery](https://www.motomanuali.it/index.php/it/shop/bianchibiciclettecorsa-cross-pieghevolidepliantanni70originale31129-detail) · [Dated cover](https://www.motomanuali.it/immagini/prodotti/20260130_145824.jpg) · [Road specification spread](https://www.motomanuali.it/immagini/prodotti/20260130_145835.jpg).

### 1993 Reparto Corse edition recovered — 2026-11-22

[Upcycles' complete 52-page Bianchi Reparto Corse scan](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_Reparto_Corse_catalog.pdf?v=1755877446)
is a separate bilingual Italian/English range. PDF p. 52 gives Bianchi
Reparto Corse's Treviglio, Italy imprint and shows the 1992–93 world-champion
badge. Year-suffixed frame names on pp. 8–12 include Cromor 93, SBX 93,
TSX 93, EL 93 and Genius Road 93. The catalogue includes frames and
complete builds. Road and track specifications are on PDF pp. 19, 21,
23, 25, 27, 29, 31, 33, 35 and 37. MTB geometry/frames appear on pp. 39–41,
with complete-build tables on pp. 43, 45 and 47. The bilingual EL Pista
Record table on p. 35, for example, gives Campagnolo Pista Record, FIR
Alcor rims and the option of SBX Pista or EL Crono Pista frame variants.
The print and model range differ from source 47, the loaded US edition.
This fulfils the separate-edition acquisition action. The Italian imprint
identifies the publisher and the scan does not assign a sole sales market.
No source row, bike or component was written from this edition.

## Source backlog reconciliation — 2026-11-20

Live catalogue readback and existing notes confirm the 1991/1992 Japanese
editions and 1993 US edition are already loaded (see their sections below).
The broad TODO request for 1991–99 sources was stale: remaining year gaps are
1994–99, alongside 1974–77 and 1979–80. A 1991–93 acquisition is useful only
when it establishes a different market/edition, not another mirror of these
loaded catalogues. The source review above supersedes the 1994–99 acquisition
status. The 2026-11-22 recovery above fulfils the distinct 1993 edition request.

## Cluster review — 2026-11-20

**Applied and validated on user approval.** Pre-change live readback: specs18494 (Sport SX, bike1083, 1989, source325),18682 (Tangent, bike1092, 1989, source325) and1740 (Ocelot, bike112, 1993, source47) are all NULL under Cassette label48. This review supersedes the older unresolved-mechanism/missing-table statements below for these three cluster entries only; it does not verify other fields or every product table.

- **Sport SX 18494:** the [1989 specification table](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2486-2.jpg?v=1764982608) prints a silver Shimano 13–24T seven-speed cassette, UG50 chain, RM-50 hubs and Sport LX SIS. On 2026-11-22, Shimano's manual and a same-year Club Fuji specification established the silver 13–24T **CS-1000-7**, now component **12237**. A Shimano service sheet also lists FH-RM50 in seven-speed combinations. CS-1000-7 is the leading candidate. The Bianchi table gives no cassette code, so 18494 remains NULL pending a coded original cassette or Bianchi parts list. [Component evidence](../../../ingest-component-catalog/references/known-catalogs/shimano.md#cs-1000-variants-and-fh-rm50--applied-and-validated-2026-11-22).
  - **Fitment follow-up, 2026-11-22:** the [25-page US store copy](https://www.bikecatalogs.com/document/2796) repeats the uncoded entry on PDF p. 24. The pearl-white bike on PDF p. 10 is hand-corrected to Sport SX and lists Sport LX 14-speed SIS, but the photo cannot identify the cassette. Page 24 explicitly calls the Super Grizzly cassette Hyperglide and omits the term for Sport SX. Shimano's [Santé/Ultegra exploded views](https://si.shimano.com/de/pdfs/ev/FH-5000-7_CS-5000-7-0846/EV-FH-5000-7_CS-5000-7-0846C.pdf) list silver 13T and 24T sprockets for both seven-speed families, so the range and finish alone cannot distinguish the model.
  - The [two celeste survivors in the owner thread](https://www.bikeforums.net/classic-vintage/1213866-1989-bianchi-sport-sx-advice-info.html) are photographed from the non-drive side without readable cassette markings, including the bike its owner described as original. [Another owner](https://www.bikeforums.net/classic-vintage-bicycles-whats-worth-appraisals/950086-1989-90-bianchi-sport-sx.html) reports keeping the original sprockets after changing the installed gearing and does not identify them. Live readback confirmed spec 18494, bike 1083, source 325, label `Cassette`, value `Shimano silver 13-24T 7-speed`, and a NULL component link.
- **Tangent18682:** original [1989 second specification table](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2487-2.jpg?v=1764982612) explicitly prints SunTour13-28T7-speed cassette with XC-9010 hubs. SunTour Edition No.89, printed p.25/PDF26, visually re-read in the [maker PDF](https://www.radiolabworks.com/bikes/catalogs/Suntour%201988%20%2389%20Components%20Catalog.pdf), source427: FH-XC10-U7 freehub, FH-HC10-U7 silver7-speed cassette sprockets,13-15-17-19-21-24-28T standard ratio. Supports existing11414 by group/mechanism/ratio, a fitment inference rather than a code printed by Bianchi. Applied NULL→11414, label/value/source unchanged. No new row/date change. Supersedes the generator's stale "Tangent has no row" comment;11414 was added by the later SunTour ingestion. Axis retains its existing separate mapping.
- **Ocelot1740:** visually re-read PDF26 of the [complete1993 USA catalogue](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419), source47. It explicitly prints Shimano Hyperglide14-28T6-speed **freewheel**, HG20 black chain, CT20 group and alloy36H hubs. Cassette label was a transcription/column-structure error. [Shimano1993 p.73](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_073_main_image.jpg), source84, visually re-read: C20 specifies MF-HG20. Existing7603 dates1990–94 and14-28T match. Applied label48/Cassette→36/Freewheel, raw_label Cassette→Freewheel, NULL→7603; value/source47 preserved. In CSV, only Ocelot's value moves into an added Freewheel column, all other cells preserved. Exact bike/year Freewheels override installed. Restore by moving that value back to Cassette and reverting the three live fields if later decisions have not superseded this.

Application changed exactly two bike_spec rows, preserving stable IDs, source47/325 and both value strings. No component writes or date changes. Exact readback:1740 label36/raw_label Freewheel/component7603;18682 label48/raw_label Cassette/component11414;18494 remains NULL. The identical guarded SQL rerun changed zero rows. Original field values above provide the restoration plan; original1993 CSV changed only by adding Freewheel and moving Ocelot's existing value into it. Generator and CSV changes are retained.

Validation: all loaded CSVs compare at23,800 specs,23,785 unchanged and the same15 pre-existing lost proposals, with zero gained/changed/missing/ambiguous identities. Exact finding set and summary equal the pre-change baseline (unchanged includes NULL-to-NULL baseline specs). The intermediate Ocelot missing-label pair disappeared after the guarded live relabelling. All three scoped cluster decisions verified, quality-link-decisions test passed, and whole-DB quality remains zero errors/2,067 review findings with unchanged check counts. Temporary SQL, source downloads/renders, comparison JSON and validated CSV backup were removed; durable source URLs and material old/new values remain here. Other cluster dating targets1196/1200/1194/1212/1213 were not reviewed in this bounded pass.

## Bikalog 1985/1986 backlog check — 2026-11-17

Reconciled the vague TODO against live catalogue sources and Bikalog's API index.
Already loaded: **1985 Japan**, source **144**, nine current bikes (the earlier
ten-bike ingestion included the subsequently excluded Bambina); **1986 DE**,
source **324**, two bikes; **1988 US**, source **167**, six bikes. The last is
the Bikalog `Bianchi/1986/bianchi-1986-roadmodels.pdf` already identified below
as misdated: the same C-4/Mondiale/Super Leggera/Pista/Giro/Limited scans, with
Chorus Syncro, Ultegra and the 1986–1987 championship reference. No separate
1986 import is needed from that host.

Downloaded [Bikalog's 1985 file](https://bikalog.org/api/view/Bianchi/1985/bianchi-1985-roadmodels.pdf):
**five pages**, English, different from the two-page Japanese range sheet.
Cover, “The second hundred years begin” introduction, Racing Series divider
and Professional-series spread, with **Pista / Centenario** photographs.
Its text layer contains introductory prose and model names, **no specification
tables**. Visually checked the cover and final photo page. No market imprint
or printed year was established; 1985 is the archive attribution, compatible
with the centenary theme, not a newly verified exact edition date. Do not infer
component codes from these bike photographs or treat this fragment as a complete
unloaded specification catalogue. Remaining action: recover the missing spec
pages before deciding whether this edition supplies additional bike data.

Removed the duplicate 1986/vague 1985 bike-loading backlog wording and recorded
the precise acquisition need instead. No DB, CSV or matcher changes. Task-created
API listing, PDF and two page renders removed after documenting these findings.

## 1940 Bianchi — `1940_bianchi_specs.csv` (17 bikes, 153 specs, 3 linked)

- Source (added 2026-10-21): very likely VeloBase CatalogScans `Bianchi_1940.pdf`, "1940 Bianchi Catalog" (17.8 MB; https://velobase.com/Pages/Resources/CatalogScans.aspx). Inferred from the matching title and year, not confirmed: no download is on disk and the notes never named the file. No market is stated.

- Four models had "Identical to <model>" placeholder cells (Freccia←Folgore,
  Costantino←Cesare, Cleopatra and Cirene←Cecilia); copied across 24 cells.
  Those four bikes were deleted and reloaded.
- Header has a UTF-8 BOM; the parser copes.
- Only "Regina Extra (1 speed)" freewheels link. Everything else is Italian
  prose or names the maker (Società Catene Calibrate Regina) rather than a
  model. Not fixable with overrides.
- **Removed (user request, 2026-10-04):** the whole catalogue was deleted —
  all 17 bikes (bike_id 7-27) and their 153 `bike_spec` rows, including the
  3 links to `component_detail` 2170 "Regina Extra (1 speed)" (component row
  itself left in place, just unlinked — nothing else referenced it, so it's
  now linked to zero bikes). Also deleted the two `bike_spec_label` rows
  this catalogue had minted and used exclusively — "Chain Guard" (20) and
  "Other Features" (25), both with zero remaining references elsewhere.
  `data_source` 34 ("1940 Bianchi catalogue") left in place; no generator
  code (`COMPONENT_OVERRIDES`) referenced these bike_ids or component 2170.

## 1983 Bianchi — `1983_bianchi_spec.csv` (9 bikes, 118 specs, 51 linked)

- Source (added 2026-10-21): ebykr.com "Bianchi Catalog of about 1983" (https://ebykr.com/library/bianchi-1983-catalog/), 12 pages in English, published in Italy by Bianchi; scans from Mark Bulgier's archive (bulgier.net/pics/bike/Catalogs/Bianchi-83/, posted 2001, also on 2velo.com). It carries no year; ebykr estimates 1983 from the Super Pista text citing a 1982 World Championship medal. The catalogue names no export market, so IT is the publisher's country, still an inference for the intended market.

- **TTT link correction, 2026-11-27:** the user rejected model-specific links from bare TTT. Cleared stems 912/938/963/976/989 from 6404, Eco Pista stem 1003 from 6420, and Eco Pista handlebars 1004 from 2753. All retain `TTT` and source 42. [Catalogue pp.2, 4, 6–9](https://ebykr.com/library/bianchi-1983-catalog/) name TTT or an engraved TTT stem without its component model; Eco Pista names TTT bars and stem. Campione del Mondo has no handlebar spec, and p.6 does not name its bars. Scoped NULL overrides replace the earlier model inferences; the 1984 stems were subsequently corrected below. SQL replay affected zero rows; the scoped comparison found all 118 specs matched, and the full 118-catalogue comparison retained only the 15 unrelated pre-existing Huret losses. Link-decision tests passed. To reverse, restore 912/938/963/976/989 to 6404, 1003 to 6420 and 1004 to 2753, and restore the previous overrides.

- 2026-11-26: page 6 describes Campione del Mondo Gran Sport brakes with Super Record levers, but does not specify gear shifters. Corrected spec 960 from Shifters to Brake Levers and moved its CSV cell from `Shifters/Levers` to `Brake Levers`; retained the database's original raw label and source. Initially left unlinked due to hood-logo ambiguity, then linked to 231, the 4062 family, after merging the hood-based records. Readback and SQL rerun verified both corrections; the catalogue's generated links match the live database. [Lever review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#super-record-4062-brake-lever-review--2026-11-26).

- This catalog exposed that overrides were global: its "Campagnolo Nuovo
  Record" derailleurs inherited the 1973 Raleigh picks. COMPONENT_OVERRIDES
  now accepts year ranges; Nuovo Record front/rear and the Gran Sport and
  Nuovo Record brakes are ranged. (The rear ranges first chosen here were
  wrong against the DB's own dating and were corrected later — see "Nuovo
  Record rear-derailleur ranges" below.)
- Repairs: three "&"-joined columns split in the CSV into Stem/Handlebars,
  Saddle/Seatpost, Hubs/Headset (a bare groupset name goes in both cells, a
  single-part value fills only its cell); "Frame Material/Tubing" → Frame
  Material, "Tires" → Tyres, "Rims/Wheels" → Rims; "(Bianchi-)engraved"
  dropped, "N.R." → Nuovo Record, "Super Record chainwheel" → Campagnolo
  Super Record, "Ofmega Competition" → Competizione (DB spelling). Six cells
  hand-fixed after the split (Selle Italia out of Seatpost, Campagnolo Tipo
  out of Headset, spoke note kept on hubs only, "Mavic rims" → "Mavic").
- Auto-links corrected: NR headset was hitting "Nuovo Record Alleggerita"
  (now 1039), NR hubs an odd "(low flange, non-drilled, disk?)" row (now 1034).
- 1983 choices: Gran Sport → 3600/NT front, 3500 rear, second-gen brakes,
  1006 hubs, 1040/A headset, 0306 116 BCD triple; Ofmega Competizione crank →
  the Bianchi-labelled row; Gipiemme Pista → Gipiemme Special Pista hubs and
  600101 crank (hub identification remains provisional: [review](../../../ingest-component-catalog/references/known-catalogs/gipiemme.md#early-pista-hub-links--evidence-review-2026-11-20));
  Record Pista → 1051 crank, 1036 hubs, #1040 headset; fluted Campagnolo posts
  → 1044 NR Superleggero; Cinelli #2 → Unicanitor #2 suede; Sugino
  SuperMighty → Super Mighty Competition.
- Left unlinked at ingestion: TTT stem/bars/saddle/post (no model), Cinelli bars, San
  Marco saddle/post, Selle Italia Aero II (later added as 12753), Campagnolo Tipo (five
  Nuovo Tipo rows), tyres, Mafac cantilever, Shifters/Levers (no category
  mapping).
- 2026-10-05: Campione d'Italia "Mavic Monthlery" rim -> 5093 Mavic
  Montlhéry Route (the 84-85 Mavic catalogue names the Route as the
  première-monte/OEM rim; Pro was for retail builds). Judgment call; the
  rows were retitled Monthlery -> Montlhéry in that catalogue pass, so the
  bare value no longer even substring-matches.

### Super Leggera brake-lever label review — 2026-11-28

[Catalogue p. 8](https://ebykr.com/library/bianchi-1983-catalog/) describes the Super Record brakeset with engraved levers and gives no gear-shifter model or lever part number. The CSV had put `Campagnolo brake levers` in `Shifters/Levers`, which imports as Shifters. On user approval, moved live spec 986 (bike 69) from Shifters (46) to Brake Levers (50), with the value `Campagnolo Super Record engraved brake levers`. Moved the same value in the CSV and retained the original live raw label, source 42 and NULL component. The fuller wording avoids an automatic match to the later component 10507. The 4062 family is a possible identification, but the brochure supplies no lever code.

The guarded update affected one row and replay affected zero. Live readback and a local `/bikedetail?id=69` request verified the corrected lever entry and the existing caliper link on spec 987. All 118 catalogue specs match the revised CSV. The wider comparison across 118 catalogues matched the baseline, including the 15 unrelated Huret losses, and all 14 test suites passed. To reverse, restore label 46 and `Campagnolo brake levers` on spec 986, guarded by the new label and value, and move the cell back to `Shifters/Levers`.

**4062 link applied on user approval:** Campagnolo lists 4062 as the drilled brake control with both the 4061 and 4061/1 Super Record brake sets. Caliper spec 987 points to that brake-set family (583). Linked lever spec 986 from NULL to 231, the 4062 family, and scoped the generator override to the exact text on the 1983 Super Leggera. The link preserves the engraved-lever text, category, raw label and source 42. The sources leave the exact engraving and hood style unspecified. [Campagnolo No. 17, printed pp. 18–19](https://ebykr.com/library/campagnolo-catalogue-17/) · [No. 18, printed pp. 56–57](https://ebykr.com/library/campagnolo-catalogue-18/).

The guarded update affected one row and replay affected zero. Live readback confirmed component 231, and the comparison across 118 catalogues resolved only the spec 986 difference, retaining the 15 pre-existing Huret losses. All 14 test suites passed. To reverse, clear spec 986's component link guarded by 231 and remove its scoped override.

## 1984 Bianchi — `1984_bianchi_spec.csv` (6 bikes, 77 specs, 24 linked)

- **TTT stem correction, 2026-11-27:** [the c.1984 catalogue](https://ebykr.com/library/bianchi-1984-catalog/) names Bianchi-engraved TTT stems without a model on Tipo Corsa and Super Leggera. Cleared specs 1054/1067 from 6404, preserving `TTT` and source 43, and added scoped NULL overrides. Readback and SQL replay confirmed both links and zero further changes; all 77 scoped specs matched, and the 118-catalogue comparison retained only the 15 pre-existing unrelated Huret losses. Link-decision tests passed. To reverse, restore 1054/1067 to 6404 and remove the scoped NULL overrides.

- Gran Sport consolidation, 2026-11-17, user approved: Campione d'Italia
  Crankset spec **1045** (`Campagnolo Gran Sport`) moved **1473 -> 1472**.
  Bianchi-marked chainrings and the 608 g actual specimen fact survive in the
  consolidated component description; the generic catalogue value does not
  establish that ring marking on this particular bike. All other bike/spec
  fields and links unchanged; full loaded mapping comparison validated.

- Source (added 2026-10-21): ebykr.com "Bianchi Catalog of about 1984" (https://ebykr.com/library/bianchi-1984-catalog/), 9 pages in English, published in Italy by Bianchi; scans from Mark Bulgier's archive (bulgier.net/pics/bike/Catalogs/Bianchi-84/, posted 2001, also on 2velo.com). It carries no year; ebykr estimates 1984 from the Super Pista text citing a 1983 World Championship gold medal. Its models are exactly the six loaded. The catalogue names no export market, so IT is the publisher's country, still an inference for the intended market.

- 2026-11-27 user decision: generic TTT stems on Super Leggera and Tipo Corsa should not link to model-specific components. Check and clear the live links and update the generator; the earlier unlinked note below has not yet been reverified against the live database.

- Looser translation than 1983. Repairs: Frame → Frame Material, "Fork
  details" → Fork, Tires → Tyres, "Rims & Spokes" → Rims, "Saddle & Seatpost"
  split; Campagnolo prefix restored on "Gran Sport pedals/crankset" and
  "Super Record chainwheel"; the translator's "Super Record Pro" → Super
  Record (four cells); the Super Leggera's "Engraved chainring" → Campagnolo
  Super Record and "Fluted seatpost" → "Campagnolo fluted"; TTT stem → TTT;
  Ofmega Competition → Competizione; "Rugged Gipiemme Pista Grupo" → Gipiemme
  Pista Gruppo; trailing "rims" dropped from Mavic values.
- "Groupset / Components" kept as a free-text label (no category); it
  duplicates the part cells but is the only place two bikes name their group.
- Auto-links corrected: NR pedals were hitting "Nuovo Record orthopedic" (now
  1037 Record Strada); "Record Pista" crank was hitting the "non-fluted" row
  (now 1051, same as 1983).
- Picks: Modolo Flash → 1st version; Gran Sport pedals → 3700 and crank →
  0304 Bianchi-labelled (both ranged from 1978); Mavic GP4 → plain GP 4;
  "Mavic OR 10 (tied and soldered spokes)" → OR 10.
- Left unlinked: fork prose, TTT stems, San Marco, plain Mavic and Super
  Champion rims, Wolber tyres, the groupset column.

## 1985 Bianchi — `1985_bianchi_spec.csv` (10 bikes, 164 specs, 77 linked)

- Source: ebykr.com scan of the Piaggio Japan range sheet
  (https://ebykr.com/library/bianchi-1985-japan-range-sheet/, two pages,
  Japanese, prices dated 1 April 1985), `data_source` 144. The scan cuts
  the spec table's row-label column off; rows identified by content and
  order (price, sizes, frame, bars, stem, brakes with levers, crank,
  pedals, freewheel, chain, saddle, seatpost, derailleurs, hubs, tyres,
  rims, extras, weight, colour). The Campagnolo / Sakae P-5 row between
  Saddle and Derailleur is the seatpost row. Transcribed by hand
  (2026-10-08) from ebykr's Japanese transcription checked against the
  1164 px scan; chains corrected to Sedis on the Centenario, Super Leggera
  and Campione (the transcription had HKK throughout). Yen prices put in
  Extras (no price column). "Yoshigai" rendered Dia-Compe, "Mikashima"
  MKS, スーパーレゲロ Superleggero, モンディアリタ Mundialita.
- Bikes: Centenario (100th-anniversary limited edition, black nickel,
  ¥600,000), Super Leggera, Campione, Campionissimo, Squadra, Speciale-II
  (tubular and 700C builds in one column, kept as either/or cells),
  Strada, Randonneur 700, Rekord 26, Bambina.
- Brakes and levers were one cell ("Yoshigai 500G + GC200"): split into
  Brakes / Brake Levers in the CSV for the four Dia-Compe bikes.
- Overrides (all 1985 Bianchi comments in the generator): brakes
  'campagnolo nuovo record bianchi engraved' -> 572 (post-CPSC range),
  'campagnolo super record bianchi engraved' -> 583, 'modolo flash' -> 874
  1st version; cranks with dimensions -> 1472 Gran Sport, 1496 Nuovo
  Record Strada ("Record with SL chainrings" = 1049 with Super Leggero
  rings), 1687 Ofmega Competizione BIANCHI; pedals 'campagnolo
  superleggero' -> 3709 1037/a SL; freewheels Regina CX 13-21 / 13-23 ->
  2168 (explicit six-speed entries), 'suntour nw 13 21t 6 speed' -> 2238 NW-6000;
  FD 'campagnolo 990 980' -> 2279 Campagnolo 980 (990 front exists only
  as the 1987+ century finish; rear matched 4088 990 itself); RD 'suntour
  arx' merged with the 1985 Raleigh entry into a ranged one: Randonneur
  700 -> 4729 RD-4500 GT (50/45/34 triple, 14-28), default 4727 RD-4300;
  hubs 'campagnolo nuovo record 36h' -> 3259, 'campagnolo record 32h /
  36h' -> 3260, 'campagnolo gran sport 36h' -> 3256 1006 (as 1983; DB's
  only Gran Sport hub, velobase-dated 1950-55 though the number was
  reused — check against a 1980s Campagnolo catalogue); bars 'sakae ctd
  390 mm / 370 mm' -> 7888, 'nitto 105 390 mm' -> 2889 Universiade 105;
  seatposts 'sakae p 5' -> 5857 CT-P5, 'sakae p 3' -> 5855 CT-P3; null:
  'selle italia turbo junior' (matcher hit the adult Turbo), the
  Speciale-II either/or rim cell.
- Left unlinked at ingestion: TTT bars/stems, Nitto Technomic stems and Junior bar,
  Sakae RY / AH stems, Sakae bare 390 bar, Dia-Compe 500G / DC400N / GC200
  / NGC200 / DC195 (no 1985 rows by those codes), Campagnolo Victory hubs
  (flange unknown), Suzue LPF / 28H, Ofmega Junior cranks and Competizione
  pedals (later linked to 8783, verified against the [1985 model code](../../../ingest-component-catalog/references/known-catalogs/ofmega.md#competizione-9600-model-code-verified--2026-12-01)), Sakae CT/SPG triple, MKS Promenade, Vittoria (bare and Seta),
  Panaracer, Sedis / HKK, Selle Italia Aero II / ANA (Aero II later added as 12753), Martano Pro / G-P80,
  Ambrosio, Bianchi original rims, frame prose.
- Regression: all 22 loaded catalogues unchanged (1,449 links).

## 1987 Bianchi — `1987_bianchi_spec.csv` (16 bikes, 320 specs, 144 linked)

- **Model casing normalized 2026-11-27:** live bikes 79–92 and the local source CSV now use Mondiale, Giro, Pista, Super Leggera, Trofeo, Nuovo Alloro, Limited, Squadra, Brava, Campione d'Italia, Sport SX, Premio, Strada LX and Strada; X4 stays unchanged. The CSV's excluded VOLPE row was also renamed Volpe and its exact-name skip updated. Adjusted the seven case-sensitive component overrides and the Mondiale regression test. CSV comparison confirmed only model fields changed; all 15 live bikes retain their IDs, source and 300 specs. The scoped catalogue comparison reported 300 unchanged with no missing, gained, lost or changed mappings; all 118 loaded catalogues retained the same 15 unrelated pre-existing Huret losses and no new differences. SQL replay affected zero rows and the link-decision test passed. To reverse, restore uppercase names for IDs 79–92, capitalize the same CSV names plus Volpe, and revert the corresponding skip and override names. The CSV is gitignored and maintained locally.

- **ITM 100 source-text correction, 2026-11-25:** The catalogue PDF p. 14 prints `ITM 100 black` for Campione d’Italia, not bare `ITM 100`. The approved update corrected Stem spec 1306 and the local CSV while retaining the 9203 link; component 9203 was extended to 1987. A 1987-scoped generator override preserves the link. [Source evidence and validation](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#itm-mod-100--9203--applied-and-validated-2026-11-25).

- 2026-11-19 applied: the earlier automatic SunTour prefix on SPORT SX Brakeset was unsupported. [Alpha-5000 reconciliation and validation](../../../ingest-component-catalog/references/known-catalogs/dia-compe.md#alpha-5000--applied-2026-11-19) added Dia-Compe11710/source468 and corrected/linked spec1324 in place, retaining bike89/spec source46. The CSV and DB now say `Dia-Compe Alpha-5000 Balance Response System with aero levers`. Crank1327 is unchanged/NULL. All300 current catalogue specs match generated values/links; no duplicates, zero-change SQL rerun; exactly one mapping gain across108 catalogue CSVs.

- Source (added 2026-10-21): VeloBase CatalogScans `1987Bianchi.pdf`, "1987 Bianchi" (2.39 MB; https://velobase.com/Pages/Resources/CatalogScans.aspx), downloaded 2026-10-19 (the browser's download origin confirms it). The index states no market; US is the user's call (2026-10-19).

- Richest catalog: full parts lists with model numbers, but six columns pair
  two components comma-separated. Split in the CSV on the first comma:
  Handlebar and Stem, Saddle and Seatpost, Hubset and Spokes, Freewheel and
  Chain, Tires and Rims, Derailleurs and Shift Levers (→ Derailleurs +
  Shifters; a comma-less groupset name fills both). Brakeset keeps the
  caliper only (lever notes dropped). Finish qualifiers stripped everywhere
  (pantographed, anodized, laser etched, silver, aero kit, alloy).
- Renames: Frame → Frame Material, Miscellaneous → Extras; N600/N105 →
  Shimano 600/105 (the 6207 and 1050 groups); 3T → 3ttt; Suntour → SunTour
  and bare Alpha-5000 prefixed; bare "C Record" chain → Regina C Record;
  Pista "Campagnolo 16T fixed gear" → "Campagnolo 16T fixed cog".
- Hand fixes after the split: five ITM stems kept a leading comma; Trofeo's
  "Campagnolo Super Record/B Special 3T RSR" is derailleur + seatpost
  spillover (→ Super Record); Super Leggera's "C Record/B Special Gipiemme
  derailleur" → Gipiemme Special derailleur, C Record levers; "Anatomic"
  saddle → "Anatomic saddle" (was substring-hitting Madison Anatomic);
  Campione d'Italia's mixed SunTour cell → Cyclone 7000 with the Alpha-5000
  front noted in Shifters.
- Introduced the explicit-null override ("do not link"): 1987 "Shimano 600"
  brakes substring-hit the 1970s centre-pull and the DB has no 6207 row.
  Ranged so pre-1984 catalogs still get the centre-pull.
- Historical auto-link changes: C Record pedals (Pista → 305/501), C Record headset
  (Century Finish → 304/104), Master Gran Premio crank (Master → Gran
  Premio; [subsequently corrected](#squadra-master-crankset-transcription--review-2026-11-27)), Shimano 105 hubs (Golden Arrow → HB-1050), Dura-Ace brakes
  (centre-pull → BR-7400, ranged from 1984).
- Nuovo Alloro front spec 1229 retains Victory 2318. Campagnolo's February
  1987 brochure independently attests that front family, resolving the old
  date flag. [Component review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#victory-front-availability-and-tre-cime-fitment--2026-11-22)
- Picks: New Victory → Victory rows (S3 rear, 422 low-flange hubs, 415/102
  brakes, 0355 crank, 405/000 pedals); Dura-Ace SIS-7 → 7400 series
  (RD-7401, FD-7400, MF-7400 7sp, FC/PD/HP-7400); Shimano 525/532 SIS →
  Light Action RD-L525/L532; C Record shifters → Retro-Friction 2nd gen;
  C Record seatpost → Aero 130mm; Ofmega Competizione Pista hubs → Super
  Competizione Track; Gipiemme Cronosprint headset → Crono Sprint; 3ttt AR84
  → Record 84; ITM 400 → 400 Racing; SR Custom → Sakae CUSTOM; Regina CX →
  CX 6sp; Vittoria CG → Corsa CG Seta; Giro del Mondo → DB's "Mundo".
- Brand rows kept: "Shimano" chain, "DID", "Sedisport" → Sedisport Delta,
  "Shimano 600 SIS" → plain Shimano 600 derailleur/shifter (no 6207 rows).
- Left unlinked: frame/fork prose, spokes, budget house-brand parts (KK-310,
  HL, KL, TH-305, HTI-A1, CST, UCP), Regina Pista chain, Gipiemme
  Cronosprint posts (three variants), 3ttt Competizione bars (three bends),
  ITM Mondial bars and ITM 100-300 stems (no rows at that review), Extras.
- **2026-11-20 HTI correction applied:** [1987 catalogue](https://velobase.com/CatalogScans/1987Bianchi.pdf), PDF p.15, visibly prints `HTI-A1 alloy quill` for Premio but `HTI-A17 alloy` for Strada LX and Strada. Corrected live specs **1368/1388** and the source CSV from `HTI-A1 alloy` to `HTI-A17 alloy`; Premio **1348** remains A1. Both affected links remain NULL, source 46, label 5; no second pedal spec exists on either bike. No matching HTI component row was found. The guarded update affected two rows; the repeat affected zero. Readback confirmed both values, unchanged links and provenance, and the unchanged Premio. The scoped generator/live comparison remained 300 unchanged, no gained/lost/changed/missing/ambiguous specs. Restore the old text `HTI-A1 alloy` on 1368/1388 if needed. Do not infer that A1 and A17 are interchangeable; no maker-code crosswalk was found.
- 2026-11-06 (superseded by the 2026-11-17 table repairs below): the five 1987 "Regina C Record" chains -> 1384 Regina Extra
  CX / CX-S (1980-90). The c. 1984 De Rosa C-Record catalogue specifies a
  Regina CX-S chain; Campagnolo's 1988 compatibility table lists Regina CX-S
  for Record and Super Record. This supports the shared 1987 Bianchi wording:
  [De Rosa c. 1984 catalogue](https://ebykr.com/library/de-rosa-c1984-catalog-c-record-professional-six-day-track-order-cards/);
  [Campagnolo 1988 dealer parts catalogue](https://velobase.com/CatalogScans/Campagnolo/1988CampagnoloDealerPartsCatalogue.pdf).
- 2026-10-04: Premio "Dia Compe QS500N Balance Response System" -> 682
  (retitled QS500N by the Dia-Compe 1986 ingest) via override; 143 -> 144.

### 1987 Bianchi silver freewheels — 2026-12-16

The [US specification spread, PDF pp. 14–15](https://velobase.com/CatalogScans/1987Bianchi.pdf#page=14)
gives the freewheel finish separately from the chain finish. On approval,
restored the omitted `silver` in `1987_bianchi_spec.csv` and the live specs.

| Model and spec | Previous freewheel text | Corrected text as printed |
| --- | --- | --- |
| X4 **1116** | Regina CX 13-23T | Regina CX silver 13-23T |
| Mondiale **1136**, Super Leggera **1196**, Trofeo **1216**, Nuovo Alloro **1236** | Regina BX 13-23T Synchro | Regina BX silver 13-23T Synchro |

Cleared X4's link to **2168** and four Synchro links to plain BX **2161**.
Campione d'Italia **1316** still links to **2161** for the separately printed
plain BX 14–24T. The portraits on PDF pp. 4, 6 and 8
do not establish the sprocket counts. Berto's tables allow 13–23T for either
Synchro count. Seek a build list or clear original stack before selecting a
speed. X4's finish alone cannot confirm the six-speed **2168** link either.
See the [Regina comparison](../../../ingest-component-catalog/references/known-catalogs/regina.md#bx-and-first-synchro--2026-12-16).

**Source follow-up, 2026-12-19:** A [rider's account of a 1987 X4 team bike](https://velo-aficionado.squarespace.com/blog/1987-bianchi-columbus-slx-campagnolo-c-record) lists a silver Regina CX with six sprockets, 12–19T, and says sprockets were swapped for racing. A [related restoration account](https://veloaficionado.com/blog/when-the-new-dog-digs-up-the-old-dog-part-6) describes a seven-speed CXS for an X4 and discusses replacement parts; it is not a factory build sheet. The team equipment and changed sprockets do not establish the US retail X4's 13–23T stack, and neither source resolves the BX Synchro counts. Retain the existing holds and seek a US build sheet or original retail-bike rear-wheel detail. No database changes.

Readback verified all five corrected values and NULL links with the original
spec IDs, source 46 and label 36. The generator now holds these five 1987
fitments unlinked. The explicit six-speed 1985 Japanese and c. 1986 German
CX links remain intact. To reverse, restore the previous text and links
above in the database, restore the CSV values and revert the generator rules.

Replay changed zero rows. All 300 US 1987 Bianchi specs agreed with the
generator (155 links before, 150 after). Across 127 catalogues and 25,939
specs the same 14 unrelated differences remained. All 14 tests passed.

## 1993 Bianchi — `1993_bianchi_spec.csv` (24 bikes, 408 specs, 174 linked)

- Source (added 2026-10-21, PROBABLE, not confirmed against the spec pages): retrobike.co.uk archive "1993 Bianchi Catalogue" (https://www.retrobike.co.uk/archive/1993-bianchi-catalogue.1672/, file name "Catalogo Bianchi 1993.pdf"). Its cover is hand-marked "93" and the text says "28 different models of Road, Mountain and Cross-Terrain bicycles", weights in lbs, a Reparto Corse mountain bike with Genius Nivacrom tubing, "In 1993" and "108 years": an English, US-style catalogue consistent with this CSV. The download truncates on every attempt (1.4-2.6 MB, no PDF trailer), so only the cover, history, a blueprint spread and two further pages were recovered (images carved from the Flate/DCT streams); the product spec pages could not be read and the tables were not compared. Not the same as the Japanese-edition "Bianchi 1993" on labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1993.html (yen prices, Giro / MMX / EL models), which has not been ingested. Market stays US as stated by the user.

- **Source recovery update, 2026-11-15:** the complete 31-page USA catalogue is
  now available from [Upcycles](https://upcycles.cc/blogs/catalog-archive/1993-bianchi-catalog-usa)
  ([PDF](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419)).
  Visually verified PDF pp.24–25 for Nth FS / Super Grizzly / Grizzly rim
  specifications. This supersedes the missing-table caveat for those three
  values only; other product tables still need comparison with the CSV.
  **2026-11-17, Eros rim also visually verified on PDF p.22:** the table prints
  `Mavic 192 silver anodized`, confirming spec **1556 -> 5050** and documenting
  1993 availability for that otherwise undated model. Component dating/description
  and source 47 citation corrections were applied on user approval and validated:
  5050 now records 1993 availability, source 47, an enriched description; the
  existing spec 1556 is unchanged. SQL rerun changed zero rows; all catalogue
  mappings stayed unchanged and only 5050's incomplete-date finding disappeared.
  See the [192 review](../../../ingest-component-catalog/references/known-catalogs/mavic.md#mavic-192-availability--2026-11-17-applied-and-validated).
  This extends verification to this rim entry only, not every Eros field or every
  catalogue table.
  Nth FS prints `Mavic 231 hard anodized` (5071 CD supported); Super Grizzly
  and Grizzly print `Mavic 231 silver anodized` (standard 8191, existing CD
  links wrong). The earlier finish stripping and all-three-CD mapping below
  are superseded by this evidence. The reviewed repair covers the finishes,
  two relinks, scoped overrides and 8191 year_to extension together. **Applied
  on user approval, 2026-11-15:** restored the three finish values in CSV/live
  specs, retained 1607 -> 5071 and corrected 1624 / 1658 -> 8191; extended
  8191 through 1993 (source 47). Replaced the unqualified override with an
  ambiguity guard and 1993 bike-scoped finish mappings. Compared all 93 loaded
  CSVs: only these three values and two links changed. Live IDs preserved,
  one Rims spec per bike, SQL rerun zero changes, scoped quality check clean,
  and all nine test files pass. Exact IDs, source pages and old/new values:
  [Mavic coating evidence](../../../ingest-component-catalog/references/known-catalogs/mavic.md#bianchi-m-231-coating-evidence--2026-11-15-read-only-review).

- Six " / "-paired columns split in the CSV: Fork/Headset, Drivetrain/
  Shifters (→ Derailleurs + Shifters; a slash-less cell fills both),
  Saddle/Seatpost, Hubset/Spokes, Freewheel/Chain (→ Cassette + Chain: 20 of
  24 bikes list cassettes), Tires/Rims. Frame Details → Frame Material.
- Noise stripped: spoke counts (32H/36H), SG-X/Powering/SuperShifter, tyre
  sizes, rim finish words, trailing "cassette"/"chain" nouns. Prefixes and
  typos: Dura-Ace → Shimano Dura-Ace, HG50/70/90 → Shimano CN-HG.., HP50 →
  HG50, 7401 chain → CN-7401, Diacompe → Dia-Compe, Suntour → SunTour, LOOK
  PM76/PM56 → PP76/PP56.
- Shifters label now maps to Shifters AND Shifting Brake Levers, so STI
  links (ST-7400, ST-6400, ST-1055). No Record/Chorus Ergopower rows of
  this era exist.
- The 1990 boundary: Campagnolo Record, Shimano 105 and Dura-Ace overrides
  for brakes/headsets/hubs/pedals/seat posts were converted to year ranges
  (pre-1990 = 1973/1987 picks; from 1990 = BR-14RE, 105SC 1055, 7402/7410,
  Record 8sp). Without this the 1993 bikes inherited 1973 and 1987 rows.
- Blocked with null: bare "Alloy" hubs (was hitting a Roval hub) and
  seatposts (Titan alloy), "FIR Tour or Ambrosio Giro d'Italia" (either/or),
  bare "Campagnolo" seatpost from 1990 (no Record post of that span).
- Picks: Record 8-speed → C-Record-generation crank 1482, RD-01RE, FD-01SRE,
  HS-01RE, Record 8sp hubs, Exa-Drive cassette; Chorus → FC-01CH, RD/FD-01CH,
  Monoplaner brakes (bare "Chorus" hit a 2000s 10s row), 704/101 headset,
  FH-00CH hubs, Chorus Friction downtube levers; Veloce → 2317/4164/3279;
  Ultegra → 6400 series; RX100 → A550 series; XTR → M900; XT → M735/M737;
  DX → M650; LX → M550/M560; Dia-Compe 987 and XCE; Turbo-Matic → Turbo
  Matic 2; Flite → Titanium; Avocet R20; Rohloff → SLT 99; Mavic 231 → M 231
  CD; Omicron → Strada Polished; Vittoria Corsa CX → Servizio Corse; Tange
  CD → Tange-Seiki Levin CD.
- Left unlinked: frame/fork prose (Rock Shox: Forks has no category),
  spokes, sealed/Aheadset/black headsets, AT10/CT10/CT20/Exage LT+ES groups
  (no rows), Rapidfire Plus, Hyperglide cassettes and HG chains, Bianchi
  saddles/tyres, Ritchey, Kalloy, Selcof, Tioga, Panaracer, Maxxis, MTB Araya
  and Ukai rims, FIR rims.
- 2026-10-09, after the Ritchey 1992 catalogue ingest (component skill,
  `known-catalogs/ritchey.md`, data_source 149): 10 Ritchey specs linked
  via new overrides — Tyres "Ritchey Z-Max" -> 8382 MegaBite Z-Max (Nth
  FS), "Ritchey Megabite Hardrive" -> 8383 MegaBite HardDrive (Ibex,
  Osprey; the CSV's "Hardrive" spelling defeats the substring match);
  Seat Posts "Ritchey FD" -> 8407 Force Directional Seatpost (Mountain)
  (Super Grizzly); Saddles "Ritchey Comp leather" (+ "Cro-mo rails" on the
  Virata) -> 8410 Logic Comp Saddle (6 bikes). Those four rows' year_to
  extended 1992 -> 1993 (source_ref -> 47). Applied directly as guarded
  UPDATEs rather than a full bike-update.sql reload; the regenerated SQL
  agrees. 185 -> 195 linked.
- 2026-10-09, after the Araya 1980-95 catalogue excerpts ingest
  (component skill, `known-catalogs/araya.md`, data_source 152): 7 Rims
  specs linked via new overrides — "Araya PX-35" -> 8430 (Advantage),
  "Araya PX-45" -> 8429 (Boardwalk), "Araya AP21" -> 8451 AP-21 (Nyala,
  Ocelot), "Araya VP20" -> 8450 VP-20 (Osprey), "Araya VX300" -> 8428
  VX-300 (Project 3, Volpe); the CSV drops the hyphens. PX-35 / PX-45 /
  AP-21 / VX-300 and the already-linked SS-45 (Europa) extended to 1993
  on this catalogue (source_ref 47). "Araya RM-18T" (Ibex) matches no
  Araya model in any 1980-95 spread — TM-18 (1992) is the nearest guess
  — so it has an explicit null override. 195 -> 202 linked.
- 2026-10-03, after the SunTour 1992 catalogue ingest (component skill log):
  Volpe "SunTour FS-E Top Pull" → RD-FE00-GXB 7951 (rear) / FD-TP05-GXH
  Top-Pull Lite 7968 (front; "Top Pull" only describes the front, the
  Derailleurs split copies it to both), "FS-E 52/42/32T" → CW-FS00-N 8002,
  "PowerFlo 12-30T 7-speed" → CS-AP10 1221; Project 7 "XC Comp Top Pull
  PowerFlo" front → FD-TP10-GXH Top-Pull Pro 7966 (rear stays 4783, now
  titled RD-XC20-GXB), "XC-COMP MD 42/32/20T" → CW-XC11 7998; Grizzly
  "SunTour XC Comp" headset → HS-ST00 8045. All via overrides, back-filled
  with a regenerate + load (7 UPDATEs). 167 → 174 linked. Still unlinked:
  bare "SunTour" hubs (Volpe), "SunTour XC-COMP" hubs (Project 7 — front
  hub and freehub are separate rows), "SunTour AP-12 chain" (not in the
  1992 catalogue). `summarize-bike-sql.js` had reported 0 specs since
  `source_ref` was added to the spec INSERT; regex fixed in this pass.
- 2026-10-06: Volpe "Barcon lever Accushift Plus" → SL-BC01 7976 (year_to
  extended to 1993 on this bike). Bare "Shimano Hyperglide" 8-speed
  cassettes, each on one bike, picked by group + catalogued range: SBX
  12-23T → CS-HG90-8 7671 (U), Virata 13-23T → CS-HG70-8 7762 (T), Super
  Grizzly 12-28T → CS-M900-8 7668 (Q). The 6 / 7-speed values (12-28T,
  13-28T, 13-30T, 14-28T, black 13-30T) are shared by bikes of different
  groups (e.g. 12-28T 7-speed on XT, DX and LX bikes), so a value-keyed
  override can't pick one; left unlinked. 181 → 185 linked.

## 1973 Bianchi — `1973_bianchi_spec.csv` (22 bikes, 86 specs, 8 linked)

- Source (added 2026-10-21): VeloBase CatalogScans `Bianchi1973_ital.pdf`, "1973 Bianchi Catalog (Italian market)" (10.9 MB; https://velobase.com/Pages/Resources/CatalogScans.aspx); the filename matches the one named below. The index title confirms the Italian market, so IT is stated, not inferred.

- First catalog built from a scanned PDF (Bianchi1973_ital.pdf, Italian
  market, 8 pages, no text layer): pages read visually, the CSV written by
  hand. Model names carry the catalog code, e.g. "Rekord 74 (00.5.67)". Six
  "derived" models have no specs of their own and are kept as bare rows with
  a "Derived from ..." Extras note.
- Only four bikes have component-level specs; the rest is frame tubing,
  tyre sizes, brakes by type, fittings. New free-text label "Gearing" for
  chainring/sprocket counts (added to LABEL_ORDER after Rear Derailleur).
- Overrides: Universal Corsa Mod. 68 → Super 68; Universal Mod. 51 → Extra
  Mod. 51 (DB dates it 1951-61, this catalog still fits it in 1973 — worth
  a year_to extension); Campagnolo Valentino → 2050 front / Nuovo Valentino
  rear; Campagnolo Gran Sport rear ranged: 1012/4 to 1977, 3500 from 1978.
  No early-70s Gran Sport front row, so the Special's front stays unlinked.
- Durall (Bianchi house alloy brand) brakes/bars, rod brakes and wheel
  descriptions stay as text.
- 2026-10-24: Ghisallo 28in and 26in Condor 10 vel. (00.5.05, 00.5.62)
  deleted as city bikes (2 bikes, 8 specs) and added to NON_ROAD_SKIP:
  "Sport" section with fenders, chain guard and 28 x 1 5/8 x 1 1/4 tyres,
  like the Sebino Condor already dropped. Borderline (10-speed, alloy QR
  hubs, centre-pulls); the user's call. Strada/Eco and Europa ("Derived from
  Rekord Strada", Corsa section) kept as bare rows.

## 1987 Bianchi Shimano override pass — 2026-10-02

### Squadra Master crankset transcription — review 2026-11-27

The [1987 USA catalogue, p. 15](https://ebykr.com/library/bianchi-1987-catalog-road-sport-bicycles/) was checked against its page image: Squadra's crankset cell says `Ofmega Master`, `52/42T`, `anodized chainrings`; its separate pedal cell says `Ofmega Gran Premio`. P. 9 also names the Master crankset. The live crankset spec 1267 and local CSV wrongly combine the two cells as `Ofmega Master Gran Premio 52/42T` and link to Gran Premio 1694. Pedal spec 1268 correctly says Ofmega Gran Premio and is unlinked; no Gran Premio pedal row was found. Ofmega Master 1698 describes light-alloy arms and 52/42 rings, but its 1988-only bounds derive from a specimen, not a demonstrated introduction; identifying it with the printed Master remains a model-name inference.

Applied on user approval: corrected 1267 and the local source CSV to `Ofmega Master 52/42T anodized chainrings`, linked it to 1698 and extended that row's year_from from 1988 to the catalogue-attested 1987. Updated the scoped generator override; pedal spec 1268 remains unchanged and unlinked. Readback confirmed the crank and pedal; guarded SQL replay affected zero rows and link-decision tests passed. The 118-catalogue comparison retained only the 15 pre-existing unrelated Huret losses, with no gains or changed links. To reverse, restore 1698's 1988 start, spec 1267's `Ofmega Master Gran Premio 52/42T` and link 1694, the CSV cell and the prior override. The separately identified 1276 freewheel source discrepancy was subsequently corrected as described below.

### Squadra freewheel source text — review 2026-11-27

The printed [1987 Bianchi USA p. 15](https://ebykr.com/library/bianchi-1987-catalog-road-sport-bicycles/) gives Squadra `Shimano N600 silver 24-24T`; the same table gives Limited 14-24T. The [catalogue archive's Squadra entry](https://ebykr.com/showroom/bianchi/1987/squadra/) also reports the 24-24T reading, although the archive's flattened table transcription says 14-24T for both. The page image was checked visually in the preceding review. A 24–24 range is likely a printing mistake, but the correct first sprocket is not established by the neighbouring bike or the incompatible archival transcription. Applied on user approval: changed Squadra spec 1276 and its local CSV cell from `Shimano 600 14-24T` to `Shimano N600 silver 24-24T (as printed)`, retained NULL and source 46, and changed the bike-specific generator hold to the new normalized value. Limited 1256 remains `Shimano 600 14-24T`, NULL. Readback verified both; SQL replay affected zero rows, the explicit NULL override and link tests passed. The 118-catalogue comparison retained only the 15 pre-existing unrelated Huret losses, with no gains or changed links. To reverse, restore the former Squadra text in DB and CSV and the earlier scoped generator key, keeping its link NULL.

### Limited and Squadra 600 hub/freewheel ambiguity — review 2026-11-27

The [1987 Bianchi catalogue p. 15](https://ebykr.com/library/bianchi-1987-catalog-road-sport-bicycles/) identifies Limited hubs as Shimano N600 and lists N600 under the freewheel/chain heading for Limited and Squadra. Limited prints 14–24T; Squadra prints 24–24T (see the correction above). It does not specify HB-6207, MF-6208, the number of sprockets, or whether the rear assembly is a threaded freewheel or a cassette. The earlier override pass below assumes MF-6208 from the generic gearing description and then uses that inferred freewheel to justify HB-6207. That is circular: an assigned component is not independent evidence of the original fitment. The catalogue's use of a freewheel heading does not by itself rule out a cassette, as the same heading covers other bikes.

Shimano 600 candidates include 3539 FH-6208 rear/HB-6207 front and 7551 conventional hub set; 2217 MF-6207 and 2218 MF-6208 are separate freewheel families. These establish ambiguity, not the original fitment of either bike. Applied on user approval: cleared Limited hubs 1254 from 7551 and Limited/Squadra freewheel specs 1256/1276 from 2218; bike- and year-scoped generator overrides preserve the NULLs. Source text and component dates were unchanged. Readback verified all three; SQL replay changed zero rows. The full generator comparison before applying showed exactly these three proposed losses in addition to 15 pre-existing Huret losses; after application only those 15 remained. The link-decision and link-priority tests passed. To reverse, restore 1254 to 7551 and 1256/1276 to 2218 after checking current values, and remove the three scoped NULL overrides.

- Historical pass, superseded for hub/freewheel links by the review above: 12 links back-filled (125 -> 137 of 320) from period rows the Shimano
  catalogue passes dated: Limited "Shimano 600" brakes 972 BR-6208,
  crankset 1798 FC-6207, headset 3090 HP-6207, pedals 3961 PD-6207, hubs
  7551 HB-6207F / R (freewheel hubs, bike has MF-6208; row dated 1984-86);
  "600 14-24T" freewheel (Limited, Squadra) 2218 MF-6208-6; "600 SIS"
  shifters (Limited, Squadra) 6149 SL-6208 (replaces the earlier `null`,
  set when SL-6208 still had a 1980 velobase date); Giro "Dura-Ace SIS-7"
  shifters 6165 SL-7401; Brava "UG-2" chain 7450 CN-UG20; Volpe "AT-50
  cantilever" 1003 BR-AT50 (range from 1986, so the 1985 Raleigh value stays
  unlinked). All ranged by year. Regression: other catalogues unchanged.
- Left: "Shimano 525 SIS" / "532 SIS" front derailleurs and shifters and
  "Tourney" (no FD-L525 / L532, no 1987 Tourney rows); "Shimano UG",
  bare "Shimano" chain, "Shimano 14-28T" and "105 14-24T" freewheels
  (generic or no MF-1050 row).

## Link-gap pass on the weakest categories — 2026-10-08

- 1983 Super Pista Tyres "Clement Pista tubular" -> 6765 Clement Pistard,
  via override. Judgment call: Pistard is Clement's track tubular and the
  only track-named Clement row. 1983: 50 -> 51 (the heading above said 47
  from an earlier load; the DB had 50 before this pass).
  Review 2026-11-14: that rationale is superseded by the inspected Clement
  range, which distinguishes Pistard from several numbered Pista tyres. The
  Bianchi page gives no code/weight/casing. User approved clearing spec 1023's
  link and setting the override to null; applied 2026-11-14. Printed spec text
  and source retained; no CSV edit. All other generated/live mappings unchanged;
  SQL rerun zero. Evidence and correction details are in the component Clement notes.
  Do not widen Pistard's dates or guess another track model from this fitment.
- 1987 PISTA Freewheel "Campagnolo 16T fixed cog": override ranged to 6380
  (763 steel sprocket) up to 1985 and `null` from 1986, so it stays
  unlinked — the 763 row ends 1985 and there is no later Campagnolo cog row.
- Left unlinked, no DB row: "ITM Mondial" / "Mondial Pista", "Modolo Flyer"
  (1987); "Ambrosio Elite" / "Montreal" (1987; five Elite and six Montreal
  variants); 1993 Araya AP21 / VX300 / PX-35 / PX-45 / RM-18T / VP20, Ukai
  EX-17, FIR Tour / Pulsar, Vittoria Open Tubular Flash M19, Panaracer
  Smoke / Dart, Ritchey, Maxxis, Bianchi-branded tyres.

## C-Record era fix on the 1987 catalogue — 2026-10-09

- The bare 'campagnolo c record' overrides were flat on the 1985-86
  first-generation rows (set during the 2026-10-05 re-link sweep to
  preserve the original matcher hits). Ranging them for the 1989 De Rosa
  showed the Mondiale and X4 on wrong-era rows: Rear Derailleur
  "Campagnolo C Record" 4096 -> 4098 A010 Corsa Record 2nd gen (1987-89)
  and Crankset "Campagnolo C Record 53/42T" 1483 -> 1482 C-Record
  (1987-94), 4 rows, one-off UPDATE (crecord-era-fix.sql). Still 148
  linked. Levers, FD, hubs, headset, pedals, seatpost, shifters (5970,
  1987-91) were already period-correct.
- **Superseded 2026-11-15 for the rear derailleur:** the February 1987 Campagnolo Record brochure (source 414) shows the
  first-style 0102050, and A010 first appears in the November 1987 (1988-season) brochure, so the 1987 X4 / Mondiale rears
  (1110 / 1130) moved back 4098 -> 4096 (4096 `year_to` -> 1987); see campagnolo.md. The crank move (1483 -> 1482) was
  reviewed below on 2026-11-17; neither crank generation is established by the Bianchi source.

- 2026-10-10 (Nitto No. 6, 1980 ingest): 1985 Bambina Stem "Nitto Technomic,
  60 mm" -> 8563 Nitto Technomic (generic match; 8563 year_to 1985). Overrides
  added: Handlebars 'nitto 165 400 mm' -> 2877 (Campionissimo; the row was
  retitled "Nitto Mod. 165" and the matcher lost it) and Stems
  'nitto technomic aero ...' -> null (Squadra; the Aero is a later model with
  no DB row, and the matcher would have taken the plain Technomic). 2877 /
  2889 year_to moved to 1985 on the strength of the Campionissimo / Squadra
  specs. Still unlinked: Bambina "Nitto Junior, 340 mm" (no Junior in the
  1980 catalogue) and Campionissimo "Nitto, Bianchi engraved" (no model).
- 2026-10-10 (Nitto No. 11, 1989 ingest): Handlebars override 'nitto junior
  340 mm' -> 8622 Nitto B110AA (Bambina), the only 340mm junior bar in the
  1989 catalogue; 8622 year_from set to 1985 on this link's evidence.

## 1981 Bianchi — `1981_bianchi_spec.csv` (7 bikes, 123 specs, 38 linked)

- Source: https://saarf.london/2014/02/14/bianchi-1981-catalog/ (pg11 ..
  pg41.jpg): Vespa of America Corporation (Piaggio Group, Brisbane CA) US
  catalogue, "© 1980 Vespa of America", for the 1981 range (Sprint/81). Last
  page is a full specification table; transcribed by hand (crops at x3).
- Bikes: Super Corsa, Super Leggera, Rekord 748, Sprint/81, Rekord "M"
  Strada, Rekord "W" Strada, Super Turismo; weight, frame sizes (cm only) and
  colours on the bike rows.
- Transcription choices: canonical headers written directly; "Derailleur"
  -> Derailleurs (fans to front + rear, as 1983); "Rims-Spokes" split into
  Rims / Spokes; "Fork Ends" folded into Fork; "Standard Package" -> Extras;
  "OF. ME. GA. (manufacturer)" headsets -> "Ofmega"; source spelling
  "Rekord" kept in values.
- Generator: WORD_ALIASES `rekord` -> `record` (no DB title uses "Rekord");
  the 1974 Motobecane `'3ttt record'` -> 2771 (1st Version, 1970) override
  ranged `{ to: 1975 }` so the 1981 plain "T.T.T. Rekord" bar/stem stay
  unlinked.
- Original picks (rear 4149 superseded by the 2026-11-17 review below): Super Record
  by existing overrides (RD 4149 PAT. 80 for 1980-83,
  brakes 582 v1, FD 2313, headset 2968, pedals 3716) plus crank 1509 (1049/A
  Strada Super Record, "special engraving"); Nuovo Record FD 2299 / RD 4125
  by matcher; Nuovo Gran Sport FD 2276 / RD 4085 (as 1983 Gran Sport);
  Record Strada headset 2963 and 32-hole hubs 3259 (1034 low flange, as the
  1983 NR hubs); "T.T.T. Rekord competition, superlight" bars -> 2767 Record
  Competizione Superleggero (name match; velobase dates it 1970-75);
  Universal model 77 -> 1083, ART. 125 -> 1075; Everest Special Oro chain
  -> 1365; Regina Extra Oro 5-speed -> 2182, plain Regina Extra 5-speed ->
  8171 (scalare); Mavic OR10 -> 5103, OR7 -> 5104; Clement Campionissimo ->
  6738 (only dated Campionissimo row), Criterium -> 6745.
- Left unlinked: TTT plain Record bar/stem and model 78 stem, "Super-light
  Rekord" pedals (1037 vs 4021 undecidable), Campagnolo "New Type" hubs
  (five Nuovo Tipo rows), Huret (no model), Dia-Compe / Universal
  centre-pulls, Universal ART. 130/131, Ofmega Super Corsa cranks / hubs,
  Gipiemme / Sugino Corsa cranks, Everest and Regina Oro 6-speed freewheels,
  Regina Super Corsa chain, Clement Gentleman tyres, Italia / TTT saddles,
  house "Corsa" parts.
- Regression: all 28 catalogues regenerated; only the 31 new 1981 links
  changed.

### Universal 130/131 follow-up — 2026-11-17

- The [alternate original 1981 US brochure scan](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf)
  p.4 confirms `Universal ART. 130/131` on Super Turismo; p.3's portrait supplies
  no numbered front/rear identification. Spec **6595** stays NULL and the CSV
  remains unchanged. Universal's own catalogue defines both codes as front
  options; a newly checked Holdsworthy 1967–68 listing gives **131/133** for a
  Sport front/rear set. That is a possible catalogue-error lead, not permission
  to correct Bianchi's text. Full source pages, rejected inferences and the
  remaining evidence needed are in component notes `known-catalogs/universal.md`.

## 1982 Bianchi — `1982_bianchi_spec.csv` (6 bikes, 56 specs, 21 linked)

- Source: https://saarf.london/2014/02/18/bianchi-racing-catalog-1982/
  (112, 211, 311, 411, 512, 61-91.jpg): US racing brochure ("Bianchi. There
  are no substitutes. Only compromises."; "all 12 of the Bianchis now
  available in America" — only the racing pages are scanned). A photo and
  a prose paragraph per bike, no table, sizes or colours; transcribed by
  hand. Not the 1983 catalogue: same model names, different specs (1982
  Nuovo Racing has Universal 77 brakes and G.P.M. crank, 1983 Ofmega).
- Bikes: Nuovo Racing, Nuovo Touring (new, 18-speed 30-110, Shimano 600
  G.S.), Campione del Mondo (Belgian team bike), Super Leggera, Super Corsa
  (19 lb), Super Pista. "G.P.M." written as Gipiemme. Super Corsa's "only
  Campagnolo Super Record equipment" fanned to FD / RD / crank / brakes /
  levers / pedals / seatpost (as 1979 Colnago); Super Leggera's "Nuovo and
  Super Record" kept as a groupset value only (undecidable per part).
- Original picks (Super Record rear 4149 superseded below): Super Record and
  Nuovo Record by existing ranges (1982 -> FD 2300
  0104007, RD 4126 v4; SR levers 231 (formerly 232), brakes 582, seatpost 5761, RD 4149);
  Gran Sport brakes 554; Record Pista crank 1505 / headset 2966; Cinelli #2
  -> 5332; Mavic OR 10 -> 5103. New overrides: Universal 77 -> 1083;
  "Campagnolo Gran Sport, drilled" levers -> 209 1040/1A; Record Pista hubs
  -> 3270 (1036 high flange, as 1983); Shimano 600 GS rear -> 7110 RD-6101
  600 GS, front -> 7435 FD-6100 Shimano-600 (same era, no "600 GS" front
  row).
- Left unlinked: bare Mavic / Clement, Gipiemme crank and pedals (no
  model), "Campagnolo, Bianchi engraved chainwheels", engraved stems /
  seatposts, T.T.T. track stem.
- Regression: all 29 catalogues regenerated; only the 5 new 1982 links
  changed.

## 1988 Bianchi — `1988_bianchi_spec.csv` (6 bikes, 57 specs, 31 linked)

- Source: https://saarf.london/2014/03/01/bianchi-1986-vintage-roadbike-catalog/
  (111, 21, 32, 411, 511.jpg): US catalogue, Professional Series (C-4
  Project, Mondiale, Super Leggera, Pista) and Competition Series (Giro,
  Limited), accessories page. Prose per bike, no sizes / colours / weights;
  transcribed by hand. saarf dates it 1986; loaded as **1988**: Super
  Leggera "introduces the Campagnolo Chorus Syncro group" (all Chorus rows
  1987/88+), Limited has Shimano 600 Ultegra SIS (Ultegra rows from 1988),
  Victory Syncro fits Victory S3 (1987-88), and the accessories cap reads
  "campione del mondo 1986-1987" (Argentin, retrospective). Differs from
  the 1987 catalogue on every shared model (Mondiale C-Record Syncro +
  Cobalto vs C Record + Super Record brakes; Super Leggera Chorus vs
  Modolo/Gipiemme; Giro Victory vs Dura-Ace; Limited 600 Ultegra vs 600).
- Same scans as the "1986" set on https://2velo.com/bianchi-bicycle-catalog-80s/
  (115, 28, 37, 46, 55.jpg; checked 2026-10-24), so 2velo's 1986 is this
  catalogue, not a missing year. 2velo's "1988" set (1988p11-p81.jpg) is a
  different, Japanese "Bianchi by BJ Sport Inc." catalogue (yen prices): Proto
  (Columbus MAX), Mondiale (SL), Leggera (Chorus), X-4 Argentin, X-4, Squadra
  (Victory), Speciale, Rekord, Axis, Grizzly, X-4 / M-8 / S-8 frames, plus
  Bambina and Aquiletta (children's). Also c. 1988 (MAX, Chorus), so it would
  load as `1988_bianchi_jp_spec.csv` beside this US one, not displace it.
  Held 2026-10-24 (user): only 500px scans exist and the Japanese spec lines
  are unreadable; wait for a sharper copy.
- Also bikalog.org `Bianchi/1986/bianchi-1986-roadmodels.pdf` (5 pages,
  OCRmyPDF): the same five scans (identical page sizes 1169x1460 ...
  1151x1460, same OCR text). Three sites now file it as 1986; it stays 1988
  on the component evidence above.
- Group text fanned to FD / RD / crank / brakes / levers (Mondiale brakes =
  Cobalto from the text); C-4's "C-Record component group" kept as a
  groupset value only. Shifters written per group ("Campagnolo Chorus
  Syncro") so each reaches its own row.
- Picks: C-Record by existing ranges (crank 1482, FD 2283, RD 4098, levers
  214; shifters 5973 by matcher); Cobalto 561; Victory crank 1516, FD 2318,
  brakes 590, levers 235 (only Victory rows, dated to 1986), shifters 6007;
  Chorus levers 220 / crank 1487 by matcher. New overrides: Chorus FD 2286,
  RD 4108 short cage, shifters 7027; 600 Ultegra FD 2478 / RD 4466 / brakes
  966 / levers 7217 (BL-6400 base) / crank 1790 / SIS shifters 6144 (was
  hitting "Shimano 600" 1970-80); Ofmega Super Competizione Pista 1702.
  Ranges changed: Victory RD -> 4169 Victory S3 from 1987 (4168 G010-SM to
  1986); Chorus brakes 565 range now from 1988 (was 1990).
- Left unlinked: Look pedals (no model, seven Look rows), Clement Meeting
  and IRC Triathlete tyres (no rows), Ambrosio disc wheels, 3ttt bars /
  stems, frames, forks, Celeste tape.
- Regression: all 30 catalogues regenerated; only the 1988 links changed.

## 1990 Bianchi — `1990_bianchi_spec.csv`

- Sakae pedal review (2026-11-28): spec 7001 for the Osprey now links to Sakae CTP-170 (12852), using the code printed in the pedal column on PDF p. 22 and a scoped generator override. [SR catalogue, fitment and validation](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-pedals--catalogue-reconciliation-2026-11-28).

- Sakae handlebar review (2026-11-28): the table on PDF p. 21 names MTB-224 Power Bulge on Project 7, Grizzly, Peregrine, Sika and Osprey. All five specs now link to 12826. [SR catalogue, fitments and validation](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-mtb-handlebars--catalogue-reconciliation-2026-11-28).

- OverDrive evidence review (2026-11-14, user approved, applied): dated cover and
  pp.21–22 confirm Ritchey Megabite Overdrive 26x2.0 on Signature 2 / Grizzly /
  Peregrine / Sika / Osprey, specs 6906/6948/6969/6989/7009. Updated component
  8384 year_from 1991 -> 1990, source_ref 150 -> this source 168; all links
  retained. No CSV/generator changes needed. All 18,472 bike specs unchanged;
  generation across 86 CSVs byte-identical; SQL rerun zero. Source URLs and
  casing/bead qualification are in the component Ritchey notes.

- Script-accessible second copy (found 2026-11-20):
  https://www.gringineer.com/blogs/default-blog/1990-bianchi-catalog, 16 page
  photographs; specification table on `img-2506-2.jpg` and `img-2507-2.jpg`.
- Source: https://www.retrobike.co.uk/archive/1990-bianchi-catalogue.1676/
  ("1990 Bianchi Catalogo.pdf", 23 pp, Bianchi USA Inc., South San
  Francisco; the download needs a browser UA + cookie from the archive
  page, plain curl gets 406). Prose per bike on pp. 4-19, geometry on p. 20,
  full spec table on pp. 21-22 (read from x3 crops of the 1275 px page
  images). Series: Cross-Terrain, Mountain, Road; category = series plus
  the catalogue's level word (Professional / Competition / Performance)
  where given. Mondiale Frameset is prose-only (frame + Cinelli BB).
- CSV choices: paired columns split into Fork/Headset, Handlebars/Stem,
  Saddle/Seatpost, Hubs/Spokes, Freewheel-or-Cassette/Chain, Rims/Tyres,
  FD/RD/Shifters; Brakeset split into Brakes + Brake Levers when a lever is
  named. Freewheel vs Cassette follows the catalogue's "cassette" wording.
  Crank finish words (Powering, Superglide, hard anodized) dropped; "Ofmega
  Competition" -> Competizione; Pista "16T fixed gear" -> "fixed cog" (hits
  the existing null). "*" (CPSC reflector group) written out in Extras.
  The Pedals column is out of focus in the scan: SR MTP-126 / MTP-170,
  H.T.I. HTI-P15, H.K. VP-230, Sakae CTP-170 and Forza "H.K. VP-382S" are
  best readings.
- Generator: 1990 Bianchi block in each category, all ranged by year.
  Existing overrides ranged: FD / RD 'shimano 105' (Golden Arrow to 1989,
  105SC from 1990), FD / RD 'shimano deore xt' (M700 to 1989, M735 from
  1990), Brakes 'shimano dura ace' (1990 -> BR-7402 992; BR-7403 dual
  pivot from 1991, its DB start), Cranksets 'shimano dura ace 53 42t'
  (FC-7400 to 1988, FC-7402 from 1989), Shifters 'shimano 105 sis'
  (SL-1050 to 1989, SL-1055 from 1990), Pedals 'ofmega master' (Pista ->
  3880 Master Pista).
- Matcher corrections: Dura-Ace FD-7703 / EX rear -> FD-7403 / RD-7402;
  Ultegra RD-6500 / "Ultegra Tripple" -> 600 Ultegra 6400; 105 Golden Arrow
  -> 105SC; XT M700 -> M735; Chorus RS post -> C0R2 5742; Athena
  Ergopower -> null (Synchro-2 downtube levers, no row); X-1 Chroma 1989
  rear -> RD-X101.
- Picks: 1990 Shimano groups by DB dating (105SC, 600 Ultegra, Dura-Ace
  8sp, Deore XT M735 / DX M650 / LX M550, 200GS, Exage 500EX); XC-Pro hubs
  -> 3628 rear freewheel hub (bikes listed with freewheels); Campione crank
  -> 1705 Ofmega Vantage (Bianchi Quattro version). Bike-keyed: X-Press
  shifters only on Project 7 / Grizzly (6312 XC-Pro), 13-23T 7sp cassette
  only on Virata (CS-HG90).
- Linked to SunTour rows the DB dates only 1992 (same model, only row):
  XC-Comp FD 7959 / crank 7999 / hub 7982, XCT FD 7962 / RD 7952 / crank
  8004 / cantilever 8038, X-1 crank 8000 / cantilever 8032, Radius crank
  8007, XC-Pro seatpost 8046. This catalogue is evidence for year_from
  1990 on those rows; applied 2026-11-20 for 8000, 8007 and 8032, the three
  still flagged as date conflicts ([review](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#1990-bianchi-us-batch--applied-and-validated-2026-11-20)).
- Left unlinked: SR / H.L. / ITM / Modolo bars and stems, Tange CD /
  TH-series headsets, Bianchi Dakar / Advantage tyres, Vittoria Zefir /
  Formula 1, IRC Triathlete, C.S.T., Regina RL.SY90, Sedisport 270, Viscount
  saddles, SR / Strong posts, Modolo Quattro brakes,
  Ambrosio Montreal (several variants), Campagnolo Delta XL, Athena
  Synchro-2.
- Rapidfire shifters linked 2026-10-31 (Shifting Brake Levers): DX -> ST-M070 6359, LX -> ST-M060 7581,
  XT -> ST-M090 7577.
- Regression: all 31 catalogues regenerated; only the 1990 rows changed.
- Checked 2026-10-31 (was open): the 1987 Bianchi has one 105 bike, BRAVA,
  and its derailleurs read "Shimano 105 SIS", which keys to FD-1050 2462 /
  RD-1050 4449, so the bare 'shimano 105' Golden Arrow range never reached
  it. Every 105 part on it is a 1050 row; "Shimano 105 14-24T" freewheel
  stays unlinked (no 105 freewheel row).

### Nyala data-quality review — 2026-12-11

Reviewed the US Nyala, bike **390**, source **168**, against the model portrait
and specification tables. The live bike and the CSV agree with the printed
Performance category, four sizes, Sierra Blue and White finishes, and
approximate 30 lb weight. All 20 live specs have source 168 and distinct
labels. The integrity report found zero errors and no findings for bike 390
or specs 7011–7030. The baseline generator comparison agreed with all 352
loaded specs for the 1990 US catalogue.
[Bianchi PDF p. 12](https://www.bikecatalogs.com/download/2797#page=12) ·
[pp. 21–22](https://www.bikecatalogs.com/download/2797#page=21).

| Live spec and link | Fitment evidence |
|---|---|
| 7016 → 11074 | Bianchi names XCT Balance Response brakes. SunTour's 1990 XCT page lists CT-XT00 as the cantilever. |
| 7017 → 11072 | Bianchi names the XCT derailleur group. SunTour lists FD-XT00-GXH as its XCT front. |
| 7019 → 6305 | The Bianchi portrait caption names X-Press and the drivetrain has seven rear sprockets. SunTour lists SL-PP00-R7U and SL-PP00-L under XCT. |
| 7020 → 11076 | Bianchi names the SR XCT 48/38/28T crank. SunTour lists the same combination on CW-XT00. |
| 7023 → 1419 | Bianchi explicitly names AP10 and describes it as black. SunTour's 1991 CH-AP10 listing describes silver and black plates. The link identifies the model and the bike value preserves Bianchi's finish wording. |
| 7028 → 8444 | Bianchi names silver Araya MP-22 rims. The catalogue and component record cover the 26-inch fitment. |

The 1990 XCT component list supports the brake, front, controls and crank
identifications above. [SunTour 1990 p. 17](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_17_main_image.jpg) ·
[SunTour 1991 XC-Pro CH-AP10 listing, p. 6](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_6_main_image.jpg).

**Cassette correction applied on user approval.** Bianchi prints a black SunTour AccuShift
Plus 14–28T seven-speed cassette and K.K. alloy 36H quick-release hubs.
The previous value added `CS-AP00-S7` and linked to **1216**, a combined S7/K7
record with 12T or 13T top cogs. The 1991 and 1992 GPX/Radius tables likewise
list black K7 options with 12T or 13T tops. SunTour’s 1990 XCT page lists
threaded freewheels, and the Bianchi photo obscures the Nyala cluster centre.
Spec **7022** now reads `SunTour AccuShift Plus black 14-28T 7-speed` with
a NULL component link and retains its Cassette label, raw label and source.
The scoped 1990 Nyala generator identification carries the same decision.
To reverse, restore the previous value
`SunTour CS-AP00-S7 AccuShift Plus black 14-28T 7-speed`, link 1216 and its
generator identification under the applied-row guard.
[Bianchi PDF p. 22](https://www.bikecatalogs.com/download/2797#page=22) ·
[SunTour GPX p. 20](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991_-_page_20.html) ·
[SunTour Radius p. 24](https://www.equusbicycle.com/bike/suntour/catalog92/pdf/Suntour1992%20-%200014.pdf).

The March 1989 *Bicycling* comparison identifies the K.K. abbreviation
as King Kong on the Miyata Triple Cross, where it gives the low-flange
quick-release KK-200 with 126 mm rear spacing. The 1991 Miyata Sportcross
table pairs steel quick-release KK hubs with a SunTour seven-speed cluster
and supplies neither the hub model nor its interface. These comparison
builds give search terms for supplier literature. Bianchi's Nyala table
specifies alloy and 36 holes without a King Kong code. A Bianchi build
sheet, or a Nyala rear hub marked with a code that can be checked against
a King Kong service or order sheet, remains the direct lead.
[March 1989 Bicycling, p. 101](https://sheldonbrown.com/bridgestone/pdfs/bstoneRB11989.pdf#page=4) ·
[Miyata Sportcross specification table](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2091%20spec%20chart.pdf#page=1).

The guarded update changed one row, and replay changed zero. Readback
verified the new value and the other 19 Nyala specs plus Eros cassette
7208 against the preflight snapshot. The generator and live database
comparison covered 121 catalogues and 25,397 specs and reproduced the
14 pre-existing differences. The database integrity report found zero
errors, and all 14 test files passed.

The unlinked 7018 rear remains unresolved between direct-mount
RD-XT00-GXB and RD-XT10-GXB. The printed TH-305C on 7013 remains intact
after removal of fitment-only component 12231. The other unlinked
equipment values were compared with the table. No supported new links
were found. [XCT comparison](../../../ingest-component-catalog/references/known-catalogs/suntour.md#xct-fitment-and-1991-technical-chart-follow-up--2026-11-28) ·
[TH-305C record history](../../../ingest-component-catalog/references/known-catalogs/tange.md#coded-headset-fitments--applied-and-validated-2026-11-21).

#### Nyala cassette and XCT freewheel order number — 2026-12-12

The 1990 US Nyala row explicitly calls the black seven-speed 14–28T cluster a cassette, even though the column heading is “FREEWHEEL / CHAIN”. The adjacent hub cell gives K.K., alloy, quick release and 36 holes. A live readback of bike **390** confirmed these specifications under Cassette **7022** and Hubs **7026**, both with NULL component links. [Bianchi US specifications, PDF p. 22](https://www.bikecatalogs.com/download/2797#page=22).

SunTour’s 1990 XCT table gives order **15079703** for seven-speed freewheel **FW-AL10-K7U** (component **2233**). The X-1 table in the same edition repeats the model and order number, specifies an English thread and lists standard sets of 13–26T, 13–28T and 13–30T. The 28T set has 13, 15, 17, 19, 21, 24 and 28 teeth. This rules out identifying the catalogue Nyala as a standard 2233 build from the XCT group name. [SunTour XCT, p. 17](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_17_main_image.jpg) · [X-1 gearing table, p. 15, lower right](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_15_main_image.jpg).

Sutherland’s cassette chart gives a 12–15T outer sprocket range for several SunTour seven-speed families, including XC Pro and XCD. A 14T outer sprocket is therefore compatible with more than one family. A coded Nyala build sheet or a published view identifying the fitted cluster and its attachment to the K.K. hub would distinguish the assembly. [Sutherland’s, cassette sprocket chart, PDF p. 151](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=151).

**Follow-up pass, same day, no change.** The live links and values were re-read and match the review above. [Bianchi PDF p. 22](https://www.bikecatalogs.com/download/2797#page=22) prints the cluster in the freewheel column as `SunTour AccuShift Plus black 14-28T 7-speed cassette` with `K.K. alloy quick release 36H` hubs. The [SunTour 1990 XCT block](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_17_main_image.jpg) offers only threaded freewheels, FW-AL10-K7U **2233** (7-speed) and K6R. Its 1990 sizes are 13–26/28/30T, so neither the 14T top nor Bianchi's "cassette" is matched. The same page gives RD-XT00 and RD-XT10, each with bracket and GXB codes, and no distinguishing description. Web searches found no magazine review or advertisement covering the 1990 Nyala and no source describing the XT00/XT10 difference. Forum threads only date Nyala owners' bikes and are not fitment evidence. The two open TODO items remain the next actions.

The [alternate Upcycles scan, PDF p. 9](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1990_Bianchi_catalog_USA.pdf?v=1698072940#page=9) gives a clearer view of the same Nyala portrait. The cluster is in shadow behind the drive-side dropout. Neither sprocket markings nor the hub interface are visible. Spec **7022** remains NULL.

**2026-12-14, hub and cluster comparison.** Fuji’s 1989 Del Rey specification pairs an alloy quick-release **KK 200** with SunTour’s threaded **AL00** six-speed 13–28T freewheel. The adjacent Palisade pairs **KK 336 U-Type** quick-release hubs with Shimano’s **MFZ-012** threaded 14–28T six-speed freewheel. These are documented threaded King Kong comparison builds. Neither gives a code for the Nyala hub. A period cassette comparison comes from the 1989 US Peugeot Canyon Express, which explicitly pairs a 36-hole SunTour XCD quick-release cassette hub with a **13–28T** seven-speed cassette. The 1990 Fuji Tahoe instead lists the standard **13–28T** XCT AccuShift Plus seven-speed cluster with Joy Yu alloy quick-release hubs. These builds give period references for the two interfaces, with different smallest sprockets or speed counts from the Nyala’s stated 14–28T seven-speed cluster. [Fuji 1989, scan p. 35](https://ebykr.com/library/fuji-1989-catalog/#p35) · [Peugeot 1989, printed p. 16](https://ebykr.com/library/peugeot-catalog-1989-us/#p16) · [Fuji 1990, scan p. 21](https://ebykr.com/library/fuji-1990-catalog/#p21).

SunTour’s June 1991 AP/PowerFlo service sheet draws the AP stack sliding onto a separate splined body and secured by a threaded outer sprocket. Use the bare hub or the removed cluster’s inboard face to check for that construction against a screw-on freewheel’s threaded mounting bore. A photo showing the outer sprocket alone cannot settle the interface. The Nyala’s exact cluster and hub code remain open. [SunTour AP/PowerFlo instructions](https://www.bikecatalogs.com/download/2654#page=1).

## 1978 Bianchi — `1978_bianchi_spec.csv` (7 bikes, 102 specs, 36 linked)

- Source: https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1978.html (5 scans at 960px, no larger copy served: clothing page, Barcellona, Super-Turismo, Rekord 748 / 746 / 745, Specialissima Super-Leggera / Professionale and Campione del Mondo CX). Italian text, no prices: `data_source` 263, country IT inferred. Model codes in titles as 1973 ("Rekord/748 (00.4.60)").
- CSV written by hand from enlarged crops, translated to English as 1973. "flange normali" -> "normal flange", "bassi" -> "short reach", "a richiesta" sizes -> "Made to measure". Packed gross weights ("peso lordo") not recorded.
- Scope: Super-Turismo 10 velocita (00.4.47) left out as a city bike (T.T.T. "Rekord Inglese" upright bars, fenders, ESGE rack, kickstand, chain guard, lights), as the 1973 Ghisallo. Specialissima Professionale (00.5.11) kept as a bare row: the catalogue shows it with the Super-Leggera and only says packaging and weight are as 00.4.30.
- New overrides (all ranged): Super Record cranks -> 1509 1049/A, Record Strada crank -> 1496; Super Record "bassi" brakes -> 7005 4061/1 short reach; Universal Competizione/77 -> 1083 Mod. 77, Competizione CX -> 1086 CX; "normal flange" Record hubs -> 3259 1034 low flange; Super Record Strada pedals -> 3716 4021, Record Super Leggeri -> 3709 1037/a; Record Strada seatpost -> 5749; Record BB -> 30 1046/a; Regina Extra Oro chain -> 1382 (originally 1385, merged into 1382 on 2026-10-26); Regina Extra Oro 5-speed -> 2182, Extra 5-speed -> 8171. "Mavic special" set to null (substring hit Service des Courses 5108). No other catalogue's link count changed.
- The Barcellona front derailleur spec **12484** was originally linked to **2313**. Cleared it on 2026-12-06 because the catalogue photo leaves the precise cage and linkage unresolved. [Early Super Record fitment review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#early-super-record-front-fitments-and-dates--2026-12-06). "Ambassador" headset -> 9159 Ofmega 3150 Ambassador; bare "Campagnolo" CX pedals / seatpost via the existing 3708 / 5749 overrides.
- Left unlinked in the original pass: T.T.T. bars and posts, Clement tubulars,
  Regina chains (resolved below), Regina Extra Oro 6-speed (subsequently linked
  to existing 2194; the old no-row claim is superseded), Campagnolo "Sport"
  headset, Bianchi / Gipiemme house parts.

### 1978 Barcellona front derailleur source check — 2026-12-06

Image 2 of the factory scan served at 960 px even via the larger image URL. The drivetrain inset shows the band around the seat tube. The cage openings and the arm finish are indistinct at this resolution, so **12484** stays unlinked. The BDC-MAG attachment labelled `Bianchi Catalog 1978.pdf` returned HTTP 403 and remains an unverified lead. Bianchi's 8 May 1978 *l’Unità* advertisement documents the Rekord 748, with a Campagnolo GS rear derailleur, Universal 77 brakes and Regina Extra Oro chain/freewheel. Its illustration and text concern the Rekord, so the Barcellona still needs an independently legible published close-up or parts list. [Catalogue scans](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1978.html) · [Forum attachment lead](https://www.bdc-mag.com/forum/t/produzione-bianchi-anni-70.173498/) · [*l’Unità*, p. 12](https://archivio.unita.news/assets/main/1978/05/08/page_012.pdf).

On 2026-12-07 the alternate sources linked by the 1978 Barcellona forum thread yielded a French sales sheet with Super Course, Super Course Or, Super Léger and Champion du Monde, and a separate US specification sheet with a Vespa of America 1980 copyright. Neither sheet identifies the Italian `00.4.02` model. The BDC-MAG attachment still returned HTTP 403. Live spec **12484** for bike **721** remains unlinked. [French sales sheet](https://i.servimg.com/u/f18/19/21/53/78/img10.jpg) · [1980 US specifications](https://i.servimg.com/u/f18/19/21/53/78/pg410.jpg) · [Forum source lead](https://www.bikeforums.net/classic-vintage/1052705-intro-1978-bianchi-specialissima-supercorsa-barcellona-info-catalog-request.html).

**2026-12-14, specimen comparison and alternate scan search.** Photo 4 in
the Ricardo listing for a Bianchi described as a 1978 Barcellona shows a clamp-on
changer with a continuous outer cage and silver linkage. That construction
matches the solid-cage 1052/1 pattern on **2297**. The four-hole **2295** and
three-hole, black-link **2313** have distinct features. The listing describes
the group as first-generation Super Record with Patent '78 and gives no
provenance for the front changer. The photo documents the fitted specimen and
gives a comparison for a future factory image. It does not establish a 1978
fitment or extend 2297's recorded 1970–77 range. [Specimen listing](https://www.ricardo.ch/de/a/bianchi-specialissima-%27barcellona%27-1978-rh-55-1324989770/) ·
[Drivetrain photo](https://img.ricardostatic.ch/images/e2009e5b-4d2d-41e2-9fec-904dde4dfb68/t_1800x1350/bianchi-specialissima-barcellona-1978-rh-55) ·
[Campagnolo construction comparison](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#early-super-record-front-fitments-and-dates--2026-12-06).

The unscaled Blogger image is still 960 × 960 px. The portrait and inset
both leave the outer cage openings indistinct. The Wool Jersey-derived PDF
and its Postimage repost linked from Bike Forums were unavailable, and the
Wayback availability API returned no capture for those download/gallery URLs
or for the BDC-MAG PDF attachment. Seek a fresh scan from print, the original
Wool Jersey download from a holder, or a Bianchi parts list for `00.4.02`.
Live readback confirmed `Campagnolo Super Record`, source 263, bike 721,
spec 12484, with a NULL component link. [Wool Jersey PDF lead](https://www.bikeforums.net/classic-vintage/576336-bianchi-rekord-745-restoration.html) ·
[Postimage repost lead](https://www.bikeforums.net/classic-vintage/945576-vintage-bianchi.html).

#### Barcellona print catalogue and restoration comparison — 2026-12-19

The seller of item **860169924003** identifies a 1978 Italian bicycle and moped catalogue published by Edoardo Bianchi S.p.A. in Treviglio. Its indexed description gives no model list, and no interior photograph was available to check. Confirm that the copy includes **00.4.02 Specialissima “Barcellona” con materiali al titanio** before seeking a scan of the drivetrain. The factory page’s text groups the front and rear derailleurs under Campagnolo Super Record. The available 960 px image does not resolve the outer cage holes. [Print catalogue listing](https://www.ebay.it/itm/860169924003) · [Factory catalogue, second image](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1978.html).

Troppe Bici’s drive-side photograph shows a silver front derailleur linkage and a continuous outer cage on a bike the author dates to 1976 and credits to a G.S. Modena restoration. It provides a comparison with the solid-cage candidate 2297. The gallery shows the restored bicycle and its details without reproducing the period catalogue cited in the text. A Rennrad-News post also links an Italian 1978 catalogue formerly hosted at `members.jcom.home.ne.jp/the-bianchi/1978%20catalog%20italian.htm`. The archive index returned no successful captures for that path prefix. Live readback confirmed bike **721**, source **263**, spec **12484** retains `Campagnolo Super Record` with a NULL component link. [Restoration account](https://www.troppebici.it/bianchi-corsa-mod-barcellona-1976/) · [Drive-side photograph](https://www.troppebici.it/wp-content/uploads/2024/05/de1bb8cd-53d9-44d4-9bce-130a927e5ff8.jpg) · [Archived catalogue lead](https://www.rennrad-news.de/forum/threads/der-bianchi-thread.132152/page-12).

## 1978 Regina chain identities — 2026-11-17, applied and validated

Re-read the [original catalogue](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1978.html):
scan 2 specifies `Regina Extra Tipo ORO 50 RECORD alleggerita` for Barcellona;
scan 5 gives the same for Super-Leggera and `Regina Extra Super Corsa ORO` for
Campione del Mondo CX. Regina C-78 p.5 distinguishes gold drilled 50 Record
from ordinary gold 50 Oro. Palo Alto 1976 p.13 separately lists plain and
drilled Super Corsa Oro, and 1979/80 p.20 calls the drilled chain Record Oro.
This resolves the original chain ambiguity; see [maker/retailer construction
evidence](../../../ingest-component-catalog/references/known-catalogs/regina.md#palo-alto-chain-identities-and-titanio-correction--2026-11-17-applied-and-validated).

| Spec | Bike | Original stored value | Applied link |
| --- | --- | --- | --- |
| 12482 | Specialissima Barcellona (00.4.02) | Regina Extra Oro 50 Record, lightened | NULL →1381 Extra 50 Record |
| 12503 | Specialissima Super-Leggera (00.4.30) | Regina Extra Oro 50 Record, lightened | NULL →1381 Extra 50 Record |
| 12523 | Campione del Mondo CX (00.4.31) | Regina Extra Super Corsa Oro | NULL →1382 Extra 50 Oro |

Added exact-value, 1978-only Chains overrides; preserved all value strings,
CSVs, bikes and source 263. Guarded updates affected exactly these three rows;
readback passed and rerun changed zero. The all-loaded-CSV comparison gained
only these links before application; afterwards all 21,196 comparisons and
15 pre-existing unrelated loss findings equal the pre-task baseline. All 13
test files pass. Task-created SQL, scan downloads and comparisons removed.

## Judgement calls — 2026-10-30

- 1987 Giro / Super Leggera "Gipiemme Cronosprint" seatpost -> 5789 Crono Sprint 600BA fluted (the plain group's post); 1983-84 Eco Pista "San Marco" -> 5883 G.S. later version; 1978 Rekord/746 "T.T.T. Record" -> 5716 Mod. Record, row redated 1970-75 -> 1970-78. +5. 1978 Specialissima Barcellona "Clement silk tubulars, extra-light" left unlinked (three road Seta Extra rows).
- 2026-10-30: 1985 (Japan) Strada "Sakae AH" stem -> 7902 SR-AH (row redated to 1986). +1. Sakae RY stems (Randonneur 700, Rekord 26, Speciale-II) left unlinked by decision: only 1974 RY and 1982 RY2 rows.
- 2026-10-30: 1978 Campione del Mondo CX "T.T.T. Record Competizione" bar left unlinked by decision (the DB splits it by Gimondi / Merckx / TdF bend; none printed).
- 2026-10-30: 1990 Alfana "Shimano Hyperglide silver 13-23T 7-speed" -> 7567 CS-HG70 (silver, 105SC; the Virata keeps 1202 via its bike range); 1990 Pista "Ambrosio Montreal black" -> 9175, as the 1987 Pista (row to 1990). +2.
- 2026-10-30, left unlinked by decision: 1985 Super Leggera / Centenario "Vittoria Seta" (three road Corsa Seta variants), 1984 Nuovo Racing "Wolber Rallye" (four Rallye rows).
- 2026-10-30: 1990 Giro / Super Leggera "Sedisport 270 black" chain left unlinked by decision (no 270 row).

## 1986 Bianchi (DE) — `1986_bianchi_de_spec.csv` (2 bikes, 36 specs, 24 linked)

- Source (2026-10-31): two German-language pages on https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1986.html, `bianchi-specialissima-x4-catalogue.jpg` (700x959, page 3, "Best.-Nr.: 1B2") and `1986 bianchi.jpg` (647x807, Rekord 920 Campagnolo). The page's other five "Bibibike Bianchi C4 1986 (1-5)" scans are the US C-4 Project catalogue loaded as 1988 (same pixel sizes as the saarf / bikalog set), so they were not used. `data_source` 324, country DE from the filename token. Partial: the rest of the brochure isn't online, and the two pages use different layouts, so they may come from separate brochures.
- No year printed. Dated 1986 by components: launch-spec X4 (Columbus SLX, C Record with Super Record brakes, Regina CX 6-speed; the X4 first appears in January 1986 price lists) and a pre-Syncro Victory group on the Rekord 920 (Victory Special, 6-speed Regina BX Silver). No Chorus, Syncro or Ultegra, which all date the "1986" C-4 catalogue to 1988.
- Michelin evidence follow-up (2026-11-14, user approved): Rekord 920 sheet
  explicitly identifies Michelin Select clinchers 20-622 (spec 18331 -> 6826).
  Component year_from 1987 -> 1986, source_ref 1 -> 324, with its description
  enriched to road clincher/20-622. The catalogue's 1986 attribution remains
  inferred; this is not a newly verified production start. Existing link retained.
- Translated to English on transcription (as 1977 Peugeot DE). Order number 1B2 and "12-Gang" go in Extras.
- New overrides: Victory Special RD -> 4168 G010-SM (to 1986); Victory 42/52T crank -> 1516; Victory hubs -> 3281 low flange (1984-87; also filled the 1985 Japan Campione hub, 81 -> 82); Regina CX 6-speed -> 2168 (the CX/CX-S row ends 1985); "Regina Silver" chain initially linked to 1386 Extra "Silver BX" (cleared after the [Regina chain review](../../../ingest-component-catalog/references/known-catalogs/regina.md#bike-links-and-identity-decisions)); Mavic GL 330 -> 5067; "Italia S. Turbo" -> 5503 Super Turbo; "Leather, S. Mundialita" -> 5497 Selle Italia Mundialita.
- Initially left unlinked: ITM bars and seat post, GPM headset, 3ttt Aero CCA bar and stem, plain alloy stem, spokes, frame and fork. The German X4 handlebar spec 18302 now links to 8302. [CCA catalogue crosswalk](../../../ingest-component-catalog/references/known-catalogs/3ttt.md#cca-catalogue-crosswalk--2026-11-28).

### Specialissima X4 Corsa CC tyre, 6 December 2026

The German sheet, printed p. 3, order 1B2, reads “Bereifung: Schlauchreifen Vittoria »Corsa CC«”. The CSV transcribes the suffix correctly. Component 9247 describes a specific 240 g, 21.5 mm Makò cotton Corsa. Neither its source nor the other Corsa records identify that tyre as CC. Cleared the 18313 → 9247 link and scoped the generator decision to the 1986 Specialissima X4 and its exact tyre wording. Readback confirmed the printed value and source 324 with a NULL link. Replaying the correction changed zero rows. The all-catalogue comparison returned to the previous 14 unrelated differences across 25,261 specifications. The linked-tyre date check returned zero conflicts. [German X4 catalogue, p. 3](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1986.html) · [Vittoria tubular table, scan 41](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1985_november_-_i_componenti_da_corsa_scan_41_main_image.jpg).

## 1989 Bianchi — `1989_bianchi_spec.csv` (19 bikes, 398 specs, 167 linked)

- **984D links applied and validated, 2026-11-21:** rechecked the original
  second table, `img-2487-2.jpg`: Forte **18613** and Volpe **18717** explicitly
  print `Dia-Compe 984D`. March1989 maker source447 p.18 identifies984D separately
  from984 Ratchet. Added **12226 984D, Advantage ZAOH**,1989–1989, and filled
  these two NULL links only; existing Axis18696→11549/984 is retained. No
  existing dates, CSV text or lever identities change. [Evidence, SQL and
  full validation](../../../ingest-component-catalog/references/known-catalogs/dia-compe.md#984d-maker-identity-and-bianchi-links--2026-11-21-applied-and-validated).

- **Branford tyre follow-through, applied 2026-11-19:** Mondiale tyre spec **18354**
  `Vittoria Oscar X`, formerly NULL, now links to **11791**. The original
  `img-2486-2.jpg` specification table was visually rechecked; Branford1990
  pp.22–23 supplies the tyre construction/size details. New Oscar X dates
  1989–1990, source471; existing bike/spec source325 is preserved. Automatic
  exact-name matching needs no override. All other mappings are unchanged.
  [Applied component evidence and validation](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#branford-tyre-tables-reconciliation--applied-2026-11-19).

- Source (2026-10-31): https://www.gringineer.com/blogs/default-blog/1989-bianchi-catalog, 19 photographed pages (no page text; the cdn.shopify.com `img-2470-1` ... `img-2487-2` files plus the lead `img-1540-1`). US edition: footer "Bianchi bicycles, for the U.S. market, are produced at F.I.V. Edoardo Bianchi, Treviglio", edge code "MB89 Bianchi (R) USA, Inc.", Minnesota dealer stamp, lbs. `data_source` 325, country US. No prices.
- Layout: one page per top model (full spec strip), two-up pages with short strips, geometry on p16, full spec tables on p17-p18 (used as the master; they agree with the per-model strips). Krono (time trial) has its own page but is missing from the tables, so its row comes from p04. Sections are not printed; category = Road / Mountain / Cross-Terrain plus Professional / Competition / Performance by position.
- Scope: Equinox, Tangent, Axis, Volpe ("Cross-Terrain", 700x35C) loaded (user, 2026-10-31): in 1989 they are drop-bar (Dirtdrop / DR-9 bars, aero levers, barcons), unlike the flat-bar 1990 versions that were held out. **Skipped:** Broadway (26 x 1.62", 5-speed, 19" mixte option; user agreed to skip as a city/ATB commuter) and Advantage (flat-bar 700x35C hybrid). Neither was put in the CSV.
- CSV choices as 1990: paired columns split, Brakeset into Brakes + Brake Levers, Freewheel vs Cassette by the catalogue's "cassette" wording, "*" written out as "(CPSC reflector group)". Catalogue "Shimano Ultegra" kept as printed (it is 600 Ultegra 6400).
- Picks (all ranged 1989): Deore XT-II M732 group (FD 2500, RD 4492, SL 6160, BR-M732 983, BL 430, FC-M730 1810, hubs 3551, chain 7642), Deore II MT62 (FD 2490, RD 4482, SL 6156, BR 975, BL-MT63 425, hubs 3543), Mountain LX M452 (FD 2528, RD 4524, SL-M453 6183, BR-M452 7628, BL-M451 7632, FC 1836, hubs 7629), Exage Country M250, Exage Action A350/A351 + Exage Motion A250 (Strada LX), Sport LX A452 + SL-A453 7-speed, SunTour Edge 4050 / Blaze BE34 / GPX / XC 9010 / XCD 6000 (FD-XD00 2661, RD-XD00 4790 instead of the "(1990)" rows). Cassettes bike-keyed: 13-28T -> CS-M732 7641 (Super Grizzly), CS-MT62 7630 (Grizzly, Incline); 13-23T -> CS-6400-7 1199 (Limited).
- Existing overrides ranged: FD / RD 'shimano 105' now Golden Arrow to 1988, FD-1050 2462 / RD-1050 4449 for 1989 (Krono); Brake Levers 'shimano 105 aero' BL-1050 406 for 1987-89; Cranksets 'shimano 105 52 42t' FC-1050 1778 for 1987-89; FD / RD 'shimano ultegra' from 1988; Seat Posts 'campagnolo athena' C0R2 5742 for 1988-89; Cassettes 'shimano hyperglide silver 12 28t 7 speed' CS-M732 for 1989 (Equinox). Athena Synchro-2 shifters -> null (matcher took the 1992 Ergopower row). Super Mundialita stays on 5497 (existing 1985-90 decision).
- 2026-11-05 handlebar: Equinox “Nitto heat treated Dirtdrop” -> 8607 RM-013-14S (1989 Nitto No. 11 lists the heat-treated MTB drop bar; the 1987 MB-1 review identifies Nitto / Bridgestone DirtDrop as heat-treated alloy).
- **Equinox shifter review, 2026-11-27:** spec 18658, source 325, `Shimano Deore XT-2 barcon SIS`, remains NULL. [Shimano's XT catalogue](https://www.retrobike.co.uk/gallery2/d/66245-1/shimanoXT1989catalog.pdf) identifies SL-M732 (6160) as a 22.2 mm clamp-on handlebar control, incompatible with the catalogue's explicit barcon mounting unless a conversion is evidenced. [Shimano's September 1988 SL-BS50 instructions](https://si.shimano.com/en/pdfs/si/S-1/SI-S-1-000-00-ENG.pdf) show a 7-speed SIS/friction bar-end control, a plausible alternative matching mount and speed, but Bianchi's text names XT-2 and does not specify SL-BS50; an original photograph or parts specification is needed to establish the exact model. Component 6146's start was subsequently corrected from 1990 to 1988 on that evidence; see the [Shimano notes](../../../ingest-component-catalog/references/known-catalogs/shimano.md#sl-bs50-bar-end-shifter-date-correction--2026-11-27). The bike spec remains unchanged.
- **Sport SX brake lever review, 2026-11-27:** spec 18488 (bike 1083, source 325), `Shimano Sport LX aero`, remains NULL. Shimano's [service instructions](https://manualzz.com/doc/53871379/shimano-bl-a453-brake-lever-service-instructions) identify BL-A451 as aero and BL-A452 as aero short; the existing records 444 and 445 cover both in 1989. BL-A450 (7219) is the standard non-aero lever, and BL-A453 (7220) is for flat bars. The [1989 Fuji catalogue](https://ebykr.com/library/fuji-1989-catalog/) specifies BL-A451 on the Sport LX Club Fuji, making it a plausible candidate but not evidence of Bianchi fitment. Bianchi's table provides no lever code or short-reach detail, so neither aero variant is confirmed; a marked original lever or Bianchi-specific parts listing could resolve it. Scoped generator/live comparison: all 398 specs unchanged; no DB or generator changes.
- Left unlinked at initial load (later resolutions recorded separately): SunTour XCE-4050 (only 1992 Dia-Compe XCE rows, dated "1980-1992"), SunTour / Shimano barcons, GPX FD and shifters (B / C variants), Croce d'Aune Synchro-2, Sport LX levers / pedals, Quattro derailleurs, Modolo / Ofmega / Gipiemme Quattro, Viscount, SR / KA posts and stems, H.K. / H.T.I. / SR pedals, Vittoria / IRC / C.S.T. tyres, Sedisport 270, Tange TH headsets, Ukai 21A, Campagnolo Omega Super.
- Subsequent GPX shifter review: Brava spec 18449 now links to the combined SL-GP00-B/C family 6286; mount is unspecified and the model is inferred from the period. [Evidence and validation](../../../ingest-component-catalog/references/known-catalogs/suntour.md#suntour-gpx-shifter-family-review--2026-11-27).
- Subsequent GPX front review: Brava spec 18447 links to the combined FD-GP00-SSB/SSH family 2634; mount and exact code are unspecified and the family is inferred from the period. [Evidence and validation](../../../ingest-component-catalog/references/known-catalogs/suntour.md#gpx-front-derailleur-mounts-and-date-review--2026-11-27).
- March 1989 Dia-Compe guide follow-through, user approved and applied
  2026-11-17: Axis **18697** `Dia-Compe 250S aero` -> **275 AC250S/BRS300**;
  Volpe **18718** `Dia-Compe BL-08 aero` -> **11536 BL08/BL08C**, both formerly
  NULL. Source 447 pp.1–2 supports these named lever families. Exact 1989
  overrides installed; all other specs retain their targets. Full comparison
  over 98 loaded CSVs found precisely these two gains; SQL rerun changed zero.
- Regression: all other catalogues regenerated with the old and new generator; SQL byte-identical.

- 1990 Dia-Compe MTB brochure (©1989), source **448**, user approved and
  applied 2026-11-17: Axis Brakes **18696**, `Dia-Compe 984`, **NULL -> 11549**,
  new 984 cantilever, dates **1989–1990** (1989 attestation is this bike catalogue).
  Exact 1989-only generator override installed. Forte **18613** and Volpe
  **18717**, `Dia-Compe 984D`, were then left NULL: that brochure prints no D
  suffix. Both now link to distinct12226 using March1989 source447, applied
  and validated2026-11-21 above.
  All 98 loaded CSVs / 21,382 generated mappings compared before/after; only
  the Axis brake mapping changed. Existing live comparison discrepancies unchanged;
  SQL rerun zero changes. [Component evidence and restoration data](../../../ingest-component-catalog/references/known-catalogs/dia-compe.md#mtb-brochure--ebay-800322888787-photo-inventory-reviewed-2026-11-17).

## 1991 Bianchi (JP) — `1991_bianchi_spec.csv` (14 bikes, 247 specs, 123 linked)

- Source (2026-11-04): https://2velo.com/bianchi-bicycle-catalog-90s/ `1991-catalog-p0111` .. `p1111.jpg` (11 scans, 299-400 px
  wide; the same files are on labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1991.html). Japanese catalogue, yen prices,
  back page "ビアンキ日本総代理店 株式会社エヌビーエス" (NBS Co., Osaka); `data_source` 358, country JP. p01 cover (road list), p02-p06
  road bikes two per page with SIZE / COMPONENT / WEIGHT strips (the lower bike's strip is cut off on most scans; p04 is missing),
  p07 geometry, **p08-p09 full spec table** (model, sizes and colours, frame, fork, brakeset, bar and stem, crank, pedals /
  derailleurs and shifters, saddle and post, hubs, freewheel and chain, tyres and rims, misc, weight), p10-p11 clothing and
  accessories. The table was read from 3.5-4x crops (a Swift CoreGraphics crop tool in the session scratchpad; `sips` crops from
  the centre); katakana names transliterated.
- Bikes: road Proto (Columbus MAX, C-Record), X-4 (TSX, C-Record), Mondiale (SLX, Croce d'Aune), Super Leggera (SLX, Chorus), Giro
  (SLX, Athena), Virata (Super Set-2 Tange Prestige, Ultegra), Alfana (Tange Prestige, 105SC 1055), Trofeo (Cromor, SunTour Quattro
  with Ofmega / Modolo Quattro); MTB Signature (MAX, Deore XT), Aranessa (Cromor-OR, 46 cm, Deore XT Rapidfire), Grizzly (Tange
  Prestige, SunTour XC-Pro, Ritchey Logic fork), Peregrine (Deore DX), Sika (SunTour XC-LTD), Osprey (Deore LX).
- **Left out (hybrid):** Equinox and Axis, 46-55 cm, 700x38C Bianchi Dakar tyres, Sakae FX-Hybrid / EX-Cross bars, top-pull
  thumb shifters: the flat-bar cross-terrain models held out of 1990 (the 1989 drop-bar versions were loaded).
- Bar / stem order: the table prints the bar first ("TTT コンペティション / ビアンキ" = TTT Competizione bar, Bianchi stem;
  "Sakae MTB-227 / Ritchey Force Comp"). Unreadable or ambiguous text kept generic, not guessed: X-4 bar "TTT" (reads "S.レゲロ"),
  Mondiale / Super Leggera / Giro freewheel "Regina 13-23T 7-speed" (the model reads like "RL SY90"), Signature rim "Araya, super
  hard" (NEW RM-? number unreadable), Trofeo chain "SunTour", Trofeo saddle "Selle Italia". Prices in Extras.
- Overrides added (keys are this catalogue's exact strings): C-Record 53/42T crank -> 1482 (1987-94; the substring hit was
  1483, 1985-86); "... aero levers" brakes -> 560 Delta C-Record, 565 Chorus Monoplaner, 558 D500 Athena, 567 Delta Croce d'Aune;
  1055SG crank 1782, Ultegra crank 1790 FC-6400; 105SC (1055) brakes 960 / FD 2467 / RD 4455 / hubs 3527, pedals 1055 3955 and
  PD-1056 3956; Deore XT crank 7578 FC-M730-SG (no FC-M735 row), XT U-2 brake 984 BR-M733, XT hubs 3551; DX brakes 7660 / hubs 3542;
  LX crank 1807 / brakes 7582 / hubs 3544; SunTour XC-Pro brakes 1056 / crank 1998 / FD 2659 / shifters 6311, XC-LTD crank 1997 /
  FD 2658 / RD 4784 / shifters 6310; Sakae MTP-126 -> 9755; CS-HG70 7567, CS-M732 7641, CN-HG70 7568; Vittoria Super Criterium
  -> 6884; Trofeo "Ofmega Quattro" crank -> 1705 Ofmega Vantage (Bianchi Quattro version, 1980-90). Ranges widened: Chorus Synchro 2
  shifters 7027 to 1989-91, Campagnolo Athena hubs 3237 for 1991-92 (3236 D300 stays 1989).
- Left unlinked at import: 105SC SIS shifters (SL-1055 BCAI / FCAI),
  Deore DX crank (no FC-M650 row), Deore XT "Competition" pedals, SunTour Quattro FD / RD, Modolo Quattro brakes, Campagnolo Sigma
  and Omega XL rims (only Strada / clincher rows), Vittoria Nuovo Pro (only the 1984-88 Nuovo Pro 260 and 1996 R.T. rows).
- Sakae handlebar review (2026-11-28): p. 8 confirms MTB-227 on Grizzly and Peregrine and MTB-220 on Sika and Osprey. The first pair now links to 12827 and the second to 12825. [SR catalogue, fitments and validation](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-mtb-handlebars--catalogue-reconciliation-2026-11-28).

### Trofeo freewheel and rims fitment review — 2026-11-28

The Japanese Trofeo (bike 1144, source 358) puts SunTour 13–23T, seven speeds under Freewheel and Chain (19496) and Ambrosio Elite anodised under Tyres and Rims (19499), alongside Michelin Select W/O. [Bianchi Japan, p. 9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg).

Ambrosio Super Elite (4909) is an inferred fitment. The 1987 Trofeo explicitly uses anodised Super Elite rims with Michelin Select tyres, and the 1990 US Campione d'Italia specifies anodised Super Elite on a Cromor/Quattro build. The Japanese wording omits Super. The 1983 Ten Speed Drive catalogue also lists a plain anodised Elite clincher (19 Extra Elite, 4888, currently recorded for 1980–83). A readable decal or a more specific Japanese build sheet would establish the variant. [1987 Bianchi catalogue](https://velobase.com/CatalogScans/1987Bianchi.pdf), [1990 Bianchi catalogue](https://www.bikecatalogs.com/download/2797), [1983 Ten Speed Drive catalogue, p. 15](https://ebykr.com/library/ten-speed-drive-imports-catalog-1983/).

On approval, linked rim spec 19499 from NULL to 4909. The generator override uses the stored wording and is scoped to Trofeo and 1991. Live readback confirmed the link, wording and source 358. The guarded update affected one row and replay affected zero. The 118-catalogue comparison retained the 15 pre-existing mismatches, the quality report found zero errors and the same review findings, and all 14 tests passed. To reverse, restore 19499 to NULL if it still points to 4909 and remove the scoped override.

SunTour's 1990 catalogue lists the exact seven-sprocket sequence 13–14–15–17–19–21–23T for both the Alpha FW-AL10-S7U (11019, p. 26, stock 15079803) and Winner Pro FW-WT10-S7U (2234, p. 22, stock 17079803). The 1991 Superbe Pro page carries the latter stock number under FW-WT10-S7 and shows a standard 13–24T ratio. The 1991 Radius page lists the black FW-AL10-K7 in 13–26T and 13–28T. Alpha 11019 is the leading candidate, but Bianchi's 13–23T range and Quattro shifting alone do not establish either model. Keep 19496 open pending a coded original fitment. [SunTour 1990, p. 26](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_26_main_image.jpg), [p. 22](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_22_main_image.jpg), [SunTour 1991, p. 16](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_16_main_image.jpg), [p. 21](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_21_main_image.jpg).

### Proto rear cluster and US rims — 2026-11-28

The Japanese catalogue's first row on p. 9 prints Regina CX, 13–21T, seven speeds (Proto spec 19371, source 358). The 1985 Pinarello Montello 85 SLX catalogue explicitly lists Regina CXS at seven speeds, and Berto identifies the narrow-spaced seven-speed CX-family configuration as CX-S. Records 2168 and 2169 describe six-speed configurations. A photographed 13–21T seven-speed specimen advertised as CX shows `REGINA EXTRA` on its face, without a readable CX-S model marking. The link uses the catalogue and period technical evidence for the CX-S family identification. [Bianchi Japan, p. 9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg), [Pinarello 1985, p. 7](https://bikalog.org/api/view/Pinarello/1985/pinarello-1985.pdf#page=7), [Berto, pp. 110–111](https://notfine.com/bikes/books/Bicycling%20magazine%27s%20complete%20guide%20to%20upg%20-%20Berto%2C%20Frank%20J.pdf), [13–21T specimen](https://www.velosaloon.com/products/new-regina-cx-7-speed-freewheel-with-13-21-teeth-from-1992-nos).

Applied on approval: added `Regina CX-S (7 speed)` as 12881 and linked Japanese Proto spec 19371 from NULL to 12881 with a scoped generator override. Readback confirmed source 358 and the US Proto's existing Omega Strada XL Hardox rim link 26557 → 4958. The 118-catalogue comparison matched baseline, the integrity report found zero errors and no new review flags, replay changed zero rows, and all 14 tests passed. [Bianchi US catalogue, p. 15](https://www.bikecatalogs.com/download/2798#page=15), [Regina component record and restoration details](../../../ingest-component-catalog/references/known-catalogs/regina.md#seven-speed-cx-s--2026-11-28).

The Japanese X-4's 13–23T seven-speed Regina CX freewheel spec 19389 also links to 12881 after the scoped follow-up. [Fitment and validation](../../../ingest-component-catalog/references/known-catalogs/regina.md#seven-speed-cx-s--2026-11-28).

### Peregrine shifter link — 2026-11-28

The Japanese Peregrine (bike 1148) lists `Shimano Deore DX HG thumbshifters, top-pull` and a seven-speed cassette. Shimano's 1991 group chart specifies SL-MT62 as the seven-speed Deore DX thumb shifter. The US Peregrine spec 26696 already links to the same component. Bianchi gives no model code, so the Japanese fitment is inferred from the group, shifter type and gearing. [Shimano 1991 component chart](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf).

Applied on user approval: spec 19561 NULL → 6156 (`Shimano SL-MT62, Deore II`), with a generator override scoped to the Japanese wording, Peregrine and 1991. Live readback confirmed source 358 and the link, the guarded replay changed zero rows, and the comparison across 118 catalogues retained only the 15 pre-existing mismatches. All 14 test suites passed. To reverse, restore spec 19561 to NULL if it still links to 6156 and remove the scoped override.

### Aranessa brake review — 2026-11-28

The Aranessa brake entry has a third line that reads `LP` beneath `DEORE XT`. The Signature immediately above it reads `U-2`. The earlier Aranessa transcription captured just the group, leaving the BR-M732 and BR-M734 candidates unresolved. [Bianchi Japan 1991, p. 8](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0811.jpg).

Shimano describes BR-M734 as the `Super Low Profile Design` cantilever and lists BR-M732 as the conventional SLR cantilever. Bianchi also specifies Rapidfire on p. 9, consistent with the ST-M092 control Shimano specifies for BR-M734. Bianchi's low-profile wording supports the BR-M734 inference and leaves the exact model number and shoe variant unspecified. [Shimano 1991 dealer manual, p. 52](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_52.html), [Bianchi Japan 1991, p. 9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg).

Applied brake spec 19521 (bike 1146, source 358) from NULL to 985, Shimano BR-M734 / BR-M734-M, Deore XT. The scoped generator mapping uses the stored wording `Shimano Deore XT`. Live readback verified 985 and Signature's U-II link to 984. SQL replay changed zero rows. The 118-catalogue comparison found no gains or changes after application and the same 15 existing Huret losses. The quality report found zero errors and all 14 tests passed. To reverse, restore 19521 to NULL guarded by 985 and remove its scoped override.

### Grizzly hub review — 2026-11-17, correction applied

Re-read [original Japanese specification table p.9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg).
The Grizzly row names SunTour XC-Pro hubs and a SunTour 12-28T seven-speed
cluster. It prints no hub code; the table's FREE AND CHAIN heading does not
independently establish threaded versus cassette construction. Enlargement of
the 400px scan aids reading but supplies no missing model number.

Live bike **1147**, source **358**, hub spec **19546** (`Hubs`, raw label `Hubs`,
`SunTour XC-Pro`) formerly linked to **3628 HB-XP00-R**, a specific threaded rear hub.
Cluster **19547**, `SunTour 12-28T 7-speed`, links to cassette **1222 CS-AP00-S7U**.
The links are incompatible if both refer to the rear wheel; neither generic
group text nor the previously inferred cassette mapping identifies a numbered hub.
[SunTour 1990 p.10](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1990_-_page_10.html)
was re-read from the held scan: it distinguishes HB-XP00-R's BC 1.37x24 thread
from FH-XP00-7U / -6R freehubs and their CS-AP00 cassettes. It does not identify
the 1991 Japanese bike's fitment. Do not infer 11016 or extend its 1990 dates.

**Applied 2026-11-17, user approved: 19546 component_id 3628 -> NULL**, preserving text, labels, sources
and all component records. Scoped Grizzly/1991 NULL guard added; normal matching
outside that bike/year preserved. Keep
19547's existing link pending independent mechanism/model evidence; this review
does not establish it as correct. Need a period Bianchi parts list or original
front/rear hub markings. Restoration if later justified: guarded NULL -> 3628
on the same spec/bike/source/text, and revise the scoped guard.

Full fixed-snapshot comparison across 96 loaded catalogues / 21,176 specs showed
no generated mapping or finding changes from the guards; tests passed. Application
changed this spec and Battaglin 12943 only, two rows total; rerun changed zero.
Readback confirmed the original text, label/raw label and source 358; cluster
19547 remains on 1222. Quality check found zero structural errors; remaining
generator/live losses are the 16 Huret Rival specs. Completed unlink task removed
from TODO; hub/cluster identification evidence remains open. Temporary SQL removed
after validation. This supersedes treating the stored cassette link as proof of
the actual mechanism in the earlier cross-catalog drift triage.

### Grizzly cassette stock number and hub review — 2026-11-22

[SunTour 1990 p. 10](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_10_main_image.jpg)
lists silver XC-Pro cassette **CS-AP00-S7U**, stock **47179802**, with
FH-XP00-7U. [SunTour 1991 p. 6](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1991_-_page_6_main_image.jpg)
lists the same stock number under **CS-AP00-S7** for the 12T top cog and
gives the standard XC-Pro ratio **12×14×16×18×21×24×28T**. The page lists
the 13T-top cassette under stock **47179803**. Its threaded FW-AL10-S7
offerings begin at 13T. The [1991 US Bianchi catalogue, PDF p. 17](https://www.bikecatalogs.com/download/2798#page=17)
gives the same 12–28T seven-speed gearing. A scan recheck on 2026-11-28
corrected the earlier claim of an explicit Bianchi cassette designation.
The US entry gives gearing and speed under Freewheel/Chain. SunTour's
12T cassette listing supports retaining **19547 → 1222** as a documented
fitment inference for the Japanese specification.

The part numbers distinguish the hub generations even though the cassette
stock number carries over. The 1991 XC-Pro freehub is **FH-XP01-7**, offered
in both 130 and 135 mm widths and both 32H and 36H. The 1990 **FH-XP00-7U**
has different stock numbers and shares the cassette. The Japanese table
gives only the hub group. Live **19546** remains NULL until an original
hub identification distinguishes the generations. The cassette link and
its source **358** were verified in live readback. No DB changes were needed
to resolve the cassette question.

The US hub spec **26678** on bike 1538, source 508, records `SunTour XC-PRO
Grease Guard 32H` and is also unlinked. SunTour 1991 p. 6 lists the 32H
**HB-XP01-F** front (3627), **FH-XP01-7** cassette freehub (12272) and
**HB-XP01-R** threaded rear (12271). The US spec's 12T top sprocket favours
the freehub, while the compatible 1990 FH-XP00-7U (11016) leaves the exact
generation open.

**US cluster follow-up, applied 2026-11-28:** The user approved spec 26680 from NULL to 1222 for the documented XC-Pro 12–28T option. SunTour lists it as CS-AP00-S7 in 1991 and CS-AP00-S7U in 1990, with stock number 47179802 in both years. Readback confirmed the link, original `Freewheel` label and value, and source 508. The generator override uses the exact wording and Grizzly/year scope. The guarded update affected one row and replay affected zero. The 118-catalogue comparison proposed only this link before application and agreed with it after application, with the 15 pre-existing Huret losses. All 14 tests passed. The integrity report found zero errors and the expected broad Freewheel label review flag. To reverse, restore spec 26680 to NULL guarded by 1222 and remove the US wording override.

## 1992 Bianchi (JP) — `1992_bianchi_spec.csv` (8 bikes, 96 specs, 30 linked)

- Tyre follow-up (2026-11-09, done): printed pp.20-21 ([Virata](https://2velo.com/wp-content/uploads/2014/03/1992-catalog-p2011.jpg), [Alfana](https://2velo.com/wp-content/uploads/2014/03/1992-catalog-p2111.jpg)) confirms Vittoria Formula-1 tubular, specs 19675 / 19687 -> existing 6875 Competition Formula Uno. Singular normalized wording now has 1992 bike-scoped overrides; existing plural 1990 Pista rule stays. No new Vittoria row or date changes. Compound 1989 Formula 1 and Juniore stays unlinked. The Nuovo Pro ambiguity recorded here was subsequently resolved by the existing user-approved 1991–92 -> 6893 Nuovo Pro 260 override: specs 19427 / 19445 / 19651 / 19663 verified linked in the 2026-11-14 read-only tyre audit, with component dates now 1984–92. R.T. rows remain distinct; this audit made no DB changes.
- Source (2026-11-04): https://2velo.com/bianchi-bicycle-catalog-90s/ `1992-catalog-p1711` .. `p2311.jpg` (7 scans, 400 px; the
  labibleduvelo copy adds one accessory page), printed pp. 17-23 of a larger Japanese catalogue (yen); `data_source` 359, country JP.
  p17 "'92 Road" opener, p18-p21 road bikes with English spec blocks (PRICE / WEIGHT / SIZE / FRAME-FORK / HANDLE BAR-STEM /
  COMPONENT / TIRE-RIM / SADDLE-POST, read from 4x crops), p22-p23 clothing and accessories. No MTB pages survive.
- Bikes: Proto, X-4, Mondiale, Super Leggera, Giro, Virata (600 Ultegra 8-speed), Alfana (105SC), Premio (new, RX100). The
  "COMPONENT" group name is fanned to Brakes, Crankset and Derailleurs. **Skipped:** the bike at the top of p20 (name cut off;
  Superset-2 Tange Prestige, 600 Ultegra 8-speed Dual Control, Vittoria Nuovo Pro tubular / Araya Pro Staff 340, Avocet Racing-I
  white, about ¥186,000). Prices, the X-4 and Virata weights and Premio sizes were too blurred to read; Sakae bar / stem codes
  and the Premio Viscount saddle model left generic.
- Era note: the catalogue still says "Campagnolo C-Record" in 1992, the year Campagnolo renamed it Record (RD-01RE 4134); the C-Record
  parts link to the 1990-91 C-Record rows (4133 R010, 560 Delta, 1482) as printed, with no global range change.
  "Vittoria Criterium" (Mondiale) -> 6884 Criterium Super, ranged to 1992 (9061 Criterium ends 1981).
- RX100 fix (2026-11-04, +4 links, 30 -> 34): Premio "Shimano RX100" (fanned to Brakes, Crankset, FD, RD) was unlinked because
  each category has an A550 and an A551 row. Ranged overrides 'shimano rx100' 1989-93: brakes 1007 BR-A550, crank 1838 FC-A550-SG / -BP,
  FD 2531 FD-A550, RD 4532 RD-A550-GS / -SS (the A551 rows start 1994-95). Hubs (3579) and pedals (3977) already had overrides.
  Regression: 1993 unchanged (195).
- 1993 Eros RD fix (2026-11-04): override 'shimano rx100 gs sis' (Rear Derailleurs) 4533 RD-A551-GS (1994-97) -> 4532 RD-A550-GS / -SS;
  bike_spec 1544 relinked by a one-off UPDATE (the back-fill only fills NULLs). 1993 still 195 links.
- Found while checking: 10569 "Vittoria Corsa CX" (1996, inserted by the Guida '96 pass 2) duplicates 6880 Corsa CX Servizio Corse,
  which the 'vittoria corsa cx' override points at; merged into 6880 the same day (see cross-catalog-notes.md, Guida '96).

## 1993 Bianchi era check — 2026-11-04 (user request)

- Query: 1993 Bianchi links whose component years exclude 1993. 34 found; 5 are undated rows (Tange Levin CD, Mavic 192, Ukai
  CR-700, Michelin Hi-Lite Supercomp H.D., Vittoria Flash M23), left as is.
- Relinked (20 specs, one-off UPDATEs; the overrides were split into `{ to: 1992, id: old }, { from: 1993, id: new }` so other
  catalogues keep their picks): MG/Bianchi Team Record brakes 578 BR-14RE (1995-2000) -> 7038 BR-02RE (Brakes 'campagnolo record'
  range now 1990-93 -> 7038, 1994+ -> 578) and RD 4134 RD-01RE -> 4135 RD-11RE; Campagnolo 12-23(T) 8-speed cassettes x4 1186
  Exa-Drive (1994-96) -> 1185 CS-8S Record steel; Gatorade Team Dura-Ace 8-speed 1205 CS-7400-8 -> 1208 CS-7401; Krono / Genius
  Chorus FD 2286 FD-01FCH -> 7060 FD-11SCH and RD 4109 RD-01CH -> 7055 RD-11CH; SBX Veloce FD 2317 (1995-99) -> 7061 FD-01SVL;
  Virata 105 crank / FD / RD 1782 / 2467 / 4455 (1055) -> 1783 / 2468 / 4456 (1056); Peregrine Deore LX top-pull FD 2491 -> 2492
  FD-M561, RD 4484 -> 4485 RD-M560, hubs 3544 -> 3546 FH-M560; Grizzly XT hubs 3552 FH-M737 (1994-98) -> 3551 FH-M732 / HB-M730;
  Project 7 XC-Comp RD 4783 RD-XC20 -> 9717 RD-XC01-GXB.
- Widened year_to to 1993 (no 1993 sibling row): 5071 Mavic M 231 CD (1991), 5097 Open 4 CD (1991), 5503 Selle Italia Super Turbo
  (1992), 2964 Campagnolo HS-01RE Record headset (1991).
- Left: Krono "Campagnolo Chorus 8-speed Downtube shift levers" -> 5976 Chorus Friction graphite (1990-92); the DB has no 1993
  Chorus down-tube lever row. Regression: all catalogues regenerated, link counts unchanged; 1993 still 195 links.
- Follow-up 2026-11-23: spec 1460 remains pinned to 5976; its 1990–92 bounds were estimates, not a maker catalogue end date (see Campagnolo section C notes). Eight-speed describes the drivetrain and does not establish whether the lever indexes. Campagnolo's [1994 spare-parts catalogue](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1994_Katalog%20nahradnich%20dilu%20Campagnolo.pdf), pp. 32–33, lists Record/Veloce/Stratos levers and a separate SL-01SFR friction assembly, but does not identify the Krono fitment or establish equivalence to graphite 5976. The [1993 Bianchi USA catalogue](https://upcycles.cc/blogs/catalog-archive/1993-bianchi-catalog-usa) is a potential original-fitment source; obtain a clear lever detail or coded parts specification. Preserve the existing link and dates pending identification; neither the date conflict nor friction alone proves a wrong link.
- Original-catalogue follow-up 2026-11-24: inspected the [1993 USA catalogue PDF](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419), PDF pp. 12–13. The Krono photograph shows a downtube lever, but its small pivot and blade do not resolve the finish, indexing mechanism or part number. The specification combines “Campagnolo Chorus 8-speed” and “Downtube shift levers” under derailleurs/shift levers and separately lists an eight-speed cassette; it gives no lever code. A [secondary listing for an SBX Chorus Chrono](https://velopedia.com/bikes/bianchi/1993/sbx-chorus-chrono-41485/) says Synchro, but does not document its source or establish that it describes this USA Krono fitment. Live readback confirms 5976 is the graphite friction row and 7027 represents earlier Chorus A281/Dual-Mode options; neither is identified by this photograph. Retain the existing link provisionally, without changing dates. A coded parts list or clearer, documented original-fitment close-up remains needed. No DB changes.

- **2026-12-06 follow-up.** The provisional Krono shifter link 1460 → 5976 was cleared with its text retained. [Catalogue evidence and validation](cross-catalog-notes.md#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06).

- Alfana 105SC fix (2026-11-04, +5): 1992 "Shimano 105SC" (fanned to brakes, crank, FD, RD) was unlinked (1055 and 1056 rows both
  match); overrides 'shimano 105sc' 1990-92 -> 960 BR-1055 / 1782 FC-1055-SG / 2467 FD-1055 / 4455 RD-1055, 1993+ -> 1056 crank / FD / RD.
  1991 "Shimano 105SC (1055) SIS" shifters -> 6134 SL-1055-BCAI, as the 1990 Alfana. 1991 124 links, 1992 38. Only these two CSVs use
  the strings.
- Virata 600 Ultegra fix (2026-11-04, +4): 1992 "Shimano 600 Ultegra 8-speed" crank -> 1790 FC-6400, FD -> 2479 FD-6401, RD -> 4467
  RD-6401 (the 8-speed generation, 1992-97); brakes -> 966 BR-6400 (user call, as the 1990-91 Viratas; BR-6403 967 would also fit). 1991 "Shimano CS-6400SG 13-23T 7-speed" -> 1202 CS-HG90 / 600 Ultegra 7-speed HG, as the 1990 Virata. 1991 125
  links, 1992 42.
- 1993 Virata "Shimano 105" hubs 3527 FH-1055-HG (7-speed) -> 7761 FH-1056-HG (8-speed, matching its 1056 group); Hubs override 'shimano 105'
  now 1990-92 -> 3527, 1993+ -> 7761 (its other users are 1987 bikes on 3524). bike_spec 1534 relinked by UPDATE.

## 1992 Bianchi era check — 2026-11-04 (user request)

- 11 links pointed at 1988-91 Campagnolo rows; relinked to the 1992-range rows (one-off UPDATEs) and the overrides ranged so 1991
  and earlier keep their ids: Super Leggera Chorus crank 1487 -> 1488 FC-01CH, FD 2286 -> 7040 FD-01SCH (Chorus RS), RD 4108 -> 4109
  RD-01CH; Giro Athena FD 2281 -> 7044 FD-01SAT, RD 4092 -> 4091 RD-01AT (Athena RS); Proto / X-4 "C-Record" FD 2283 -> 2306
  FD-01SRE, RD 4133 -> 4134 RD-01RE, seat post 5737 -> 7037 SP-RE (Campagnolo renamed C-Record to Record for 1992; the Japanese
  catalogue kept the old name). New override entries carry explicit pre-1992 ranges (FD Athena 2281, FD C-Record 2283, RD Athena
  4092, crank Chorus 1487) because a range miss means "no link", not a matcher fall-through.
- Check: generated SQL for every catalogue diffed old vs new generator; only 1992 changed (the 11 links). 1992 now has no
  off-era links.

## 1991 Bianchi era check — 2026-11-04 (user request)

- 10 links outside the component's years; no 1991-generation sibling rows exist for any of them.
- Widened year_to to 1991 (same part, the catalogue is the evidence; revert value in brackets): 7641 Shimano CS-M732 (1989; the
  table prints the code), 1705 Ofmega Vantage (Bianchi Quattro version) (1990), 3628 SunTour XC Pro rear freewheel hub (1990), 6258
  SunTour Quattro shifters (1990), 6826 Michelin Select (1990).
- Unlinked (do-not-link overrides, one-off UPDATEs to NULL): Virata / Alfana "Nitto Dynamic III, 90 degree" stem (was 8562, the
  1980 Dynamic; 6614 is the 1989 Dynamic-2; no Dynamic III row) and "Panaracer Record" tyres (was 6841 Record P-27RD, a 27" tyre
  from the 1980 bucket). Only this CSV uses either string. 1991: 125 -> 121 links, none off-era.

## 1992 Bianchi Campagnolo seatpost links — 2026-11-06

- User approved the two clear Campagnolo links: Super Leggera "Campagnolo Chorus"
  (bike_spec 19650) -> 7041 SP-CH Chorus RS; Giro "Campagnolo Athena"
  (19662) -> 7049 SP-AT Athena RS. Both seatposts are in the Campagnolo 1992
  Road Range, data_source 18, and dated 1992-1995 in the component table.
- Added 1992-only ranges to the Seat Posts overrides, retaining every earlier
  range. Generated all 81 catalog CSVs before and after: exactly these two
  matches changed (6061 -> 6063 linked specs in generated output).
- Applied only the two generated NULL-only back-fill UPDATEs through
  /private/tmp/bianchi-1992-seatposts.sql; two rows affected and read-back
  confirmed both targets. No component changes. Live Seatpost coverage
  229 -> 231 of 728 specs (31.7%).


## 1992 Mondiale Croce d'Aune brake link — 2026-11-07

- User-approved: Brakes spec 19633, "Campagnolo Croce d'Aune", -> 567
  Campagnolo Delta, Croce d'Aune. The 1989 and 1991 Mondiale already use 567.
- Original 1992 Japanese catalogue scan re-read:
  https://2velo.com/wp-content/uploads/2014/03/1992-catalog-p1911.jpg
  names the Croce d'Aune component group and pictures Delta-style calipers.
  The photo does not resolve internal pivots; model identification follows
  the named group and continuity with 1991.
- 567 year_to 1991 -> 1992, source_ref 110 -> 359. This is a 1992 bicycle
  fitment attestation, not proof of manufacture in 1992. Description retained.
- Brakes override retains 1988-1991 and adds a 1992-only Mondiale range.
  All 81 CSVs compared: exactly this link changes (6076 -> 6077 generated
  linked specs); no other component or bike-spec changes.
- Applied `/tmp/bianchi-1992-mondiale-brake-link.sql` in a transaction:
  one component date/provenance update and one spec link. Read-back passed;
  rerun affected zero rows. Live brake coverage 625 -> 626 of 1013.

## 1991 Grizzly Smoke Comp bead and tread evidence — 2026-12-04

Bianchi’s 1991 US Grizzly specification explicitly identifies a **Panaracer Smoke Comp, 26×2.1, with a Kevlar bead** (spec 26682). In the Japanese table, the Grizzly row pairs the Smoke Comp entry with the same nominal size and a Ritchey Vantage Comp rim. Spec 19549 transcribes the tyre as `Panaracer Smoke Comp K 26 x 2.1`. The US entry supports reading the Japanese K as Kevlar. The Japanese scan has no legible key expanding the suffix, so the bead material is explicit for the US bike and inferred for the Japanese bike. [US catalogue, PDF p. 17, Grizzly Tires/Rims](https://www.bikecatalogs.com/download/2798#page=17) · [Japanese model rows](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0811.jpg) · [Japanese tyre and rim columns](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg)

Diamond Back’s 1992 table gives an independent period comparison at the same size. The Axis Pro specifies **Smoke Compe Kevlar**, while the adjacent Axis and Apex columns specify **Smoke**. Panaracer’s technical letter in section 3I of the October 1997 *Mountain Biking FAQ* identifies the distinguishing Hard-Core feature as a hard centre inside each tread knob with softer rubber over it. Kevlar describes the bead at the rim. Neither Grizzly catalogue identifies the compound inside the knobs or gives a Hardcore model code. [Diamond Back, p. 34, Tyres row](https://www.rideandrepair.co.uk/Retrobike/DiamondBack92_Catalogue_RB.pdf#page=34) · [Panaracer letter, section 3I, Compound](https://www.faqs.org/faqs/bicycles-faq/mountain-bikes/index.html#:~:text=The%20Hard-Core%20tires)

The recovered BikePro guide explicitly lists the original **Smoke Compe Kevlar** at 26×2.1 and gives it a different centre-block pattern from the separately named Smoke Hardcore. A factory carton marked **Smoke Classic Compe** corroborates the standard family’s name. Together with the model-specific Bianchi catalogue wording, this supports **19549 / 26682 → 11368** (standard Smoke family) and supersedes the earlier hold on the Grizzly identification. The US catalogue photograph shows tan sidewalls on both wheels. The Japanese table leaves K unexpanded and gives no sidewall colour. The standard family record covers 1991 within its recorded 1991–1997 range. [US catalogue photo, PDF p. 17](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1991_Bianchi_catalog_-_USA.pdf#page=17) · [BikePro and factory packaging comparison](../../../ingest-component-catalog/references/known-catalogs/panaracer.md#bikepro-smoke-compe-and-hardcore-comparison--2026-12-04).

**Applied and validated on user approval, 2026-12-04.** Linked **19549** (bike 1147, source 358, JP) and **26682** (bike 1538, source 508, US) from NULL to **11368**. The guarded update checked the model, year, source, printed value, absence of a second tyre row and target identity. It affected two rows and zero on replay. Live readback verified both links, catalogue wording and provenance, one tyre spec per bike, and the existing Cinelli Argento Vivo link **20167 → 11368**. Generator overrides match the two exact normalized values for Grizzly in 1991. The generator comparison across 118 loaded catalogues and 24,870 specs reproduced the 15 baseline differences, with zero new differences. The live quality report found zero errors and all 14 test suites passed. To reverse, verify the same row identities and current target 11368 before clearing the two links, and revert the corresponding overrides.

## 1993 US Panaracer tyre specifications — 2026-12-03

The original USA catalogue specifies the tyre sizes omitted by `1993_bianchi_spec.csv`. The pictured sidewalls leave the model suffix and construction unresolved beyond what the specification text supplies. [PDF p. 24](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=24) · [PDF p. 25](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=25) · [PDF p. 28](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=28).

| Bike | Spec | PDF page | Tyre specification |
|---|---|---|---|
| Super Grizzly | 1623 | 24 | Panaracer Smoke/Dart Comp, 26×2.1, Kevlar bead |
| Denali | 1640 | 24 | Panaracer Smoke/Dart Comp, 26×2.1 |
| Grizzly | 1657 | 25 | Panaracer Smoke/Dart Comp, 26×2.1, Kevlar bead |
| Peregrine | 1674 | 25 | Panaracer Smoke/Dart Comp, 26×2.1 |
| Project 7 | 1759 | 28 | Panaracer Smoke, 700×45C |
| Project 5 | 1776 | 28 | Panaracer Smoke, 700×45C |

Before the text corrections, public API readback confirmed all six specs had NULL links and used shorter CSV values. Super Grizzly and Grizzly read `Panaracer Smoke/Dart Comp Kevlar`, Denali and Peregrine read `Panaracer Smoke/Dart Comp`, and both Project models read `Panaracer Smoke`.

The Denali and Peregrine entries leave the bead type unspecified. The four combined entries give no front or rear assignment and no Hardcore suffix. Gekko's parts list identifies separate Hardcore models and their configurations. The BikePro follow-up below compares those with the standard Comp models. [Gekko tyre listing comparison](../../../ingest-component-catalog/references/known-catalogs/panaracer.md#gekko-hardcore-and-spike-tyre-listings--2026-12-03).

The Project 7 and Project 5 texts identify the 700×45C fitment explicitly. The 1992 Diamond Back catalogue corroborates the same tyre and size on the Overdrive and Overdrive Comp. The *Rivendell Reader* mentions the model and size in its coverage of 700C tyre availability. A dedicated component listing or equivalent is still needed for a new row. This review changed no CSV, live spec or link. The Guylaine 1995/96 and 1996/97 tyre lists located on 2026-12-18 supply that listing. Specs 1759 and 1776 have linked to row **13183** `Panaracer Smoke (700 x 45C)` [since 2026-12-18](../../../ingest-component-catalog/references/known-catalogs/panaracer.md#smoke-45-in-the-guylaine-tyre-lists--2026-12-18).

**BikePro follow-up, 2026-12-04.** The retailer lists the standard 26×2.1 Smoke Comp and Dart Comp alongside separate Hard-Core Comp products. This supplies a direct retail-name comparison for the standard families **11368 / 11369** and the four Bianchi paired specs. Each Bianchi cell covers both tyres. Review a split before adding component links. The 1993 GT catalogue supplies a period example of the Dart front and Smoke rear pairing, while Bianchi’s four cells give no position. Denali and Peregrine list no explicit bead material. The archived BikePro price list and Smoke guide have no 700×45C entry. Mark Chandler’s July 1992 repost of a *Crosswords* Overdrive Comp road test reports a chisel-like tread, a 45 mm width across the knobs and a 41.5 mm casing on the 700C Smoke. The test supplies measured fitment evidence. The two Project specs still need a dedicated component source. Live readback confirmed all six Bianchi specs are still unlinked. [BikePro comparison](../../../ingest-component-catalog/references/known-catalogs/panaracer.md#bikepro-smoke-compe-and-hardcore-comparison--2026-12-04) · [GT catalogue, PDF p. 44, Tires row](https://www.mtb-kataloge.de/Bikekataloge/PDF/GT/1993-2.pdf#page=44) · [Chandler’s road test](https://groups.google.com/g/rec.bicycles/c/yHbDsKejObY).

**Text corrections applied and validated, 2026-12-03.** Visual checks of PDF pp. 24, 25 and 28 confirmed the printed cells. Super Grizzly and Grizzly print `Panaracer Smoke/Dart Comp 26x2.1" Kevlar bead`. Denali and Peregrine print `Panaracer Smoke/Dart Comp 26x2.1"`. Project 7 and Project 5 print `Panaracer Smoke 700X45C`. Following the 1991 Grizzly spec 26682 house style, the CSV and live specs now read `Panaracer Smoke/Dart Comp 26×2.1 in, Kevlar bead` (1623/1657), `Panaracer Smoke/Dart Comp 26×2.1 in` (1640/1674) and `Panaracer Smoke 700×45C` (1759/1776). The comma-bearing CSV cells are quoted. The previous values are listed above. The generator's explicit null overrides were rekeyed to the new normalised wording. `panaracer smoke 700×45c` was added as null, so neither 700C fitment can match the 26×2.1 Smoke row 11368. All six links remain NULL and source 47 is retained. Each guarded update required the old value and a NULL link, and the first load affected six rows. Replay affected zero rows. Before the load, the 1993 comparison showed only the six expected value-identity differences and zero gains. After the load, it showed 357 unchanged specs with zero missing or ambiguous identities. The comparison across 118 catalogues remained at zero gains or changes and the 15 pre-existing Huret losses. All 14 test suites passed. The quality report found zero errors and the baseline 1,978 review findings. To reverse, restore the previous values in the CSV and live specs, guarded by the current text, and restore the two former override keys. [Diamond Back specs, PDF p. 35](https://www.rideandrepair.co.uk/Retrobike/DiamondBack92_Catalogue_RB.pdf#page=35) · [*Rivendell Reader* 18, p. 12](https://notfine.com/rivreader/RR18.pdf#page=12).

### Smoke and Dart split — 2026-12-05

The four original Bianchi `Tires / Rims` entries name two 26×2.1 Comp tyres. The 1993 Kuwahara specification tables give a useful contrast in the period nomenclature. They explicitly mark the front as `Dart HC` and name `Smoke` at the rear. BikePro lists standard Smoke and Dart Comp alongside separately named Hard-Core Comp tyres. Panaracer's 1997 brochure describes the Smoke Classic and Dart Classic as continuations of its original models, supporting the two existing standard family records. The Bianchi photographs leave sidewall marks unreadable. [Bianchi Super Grizzly and Denali, PDF p. 24](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=24) · [Bianchi Grizzly and Peregrine, PDF p. 25](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=25) · [Kuwahara specifications, PDF pp. 21–22](https://kuwahara-family.brieger.blog/wp-content/uploads/2022/11/Kuwahara-Katalog-1993.pdf#page=21) · [BikePro price list](https://web.archive.org/web/20221005id_/http://www.bikepro.com/ad_copy/tire_tube.html) · [Panaracer USA brochure, sheet 2](https://bikalog.org/api/view/Panaracer/1999/panaracer99.pdf#page=2).

**Applied on approval, 2026-12-05.** The original combined specs **1623/1640/1657/1674** now read `Panaracer Smoke Comp 26×2.1 in` and link to **11368**. The matching Dart entries **26889/26890/26891/26892** read `Panaracer Dart Comp 26×2.1 in` and link to **11369**, in the same model order. Both entries include `, Kevlar bead` for Super Grizzly and Grizzly where Bianchi prints it. Both entries use the existing `Tyres` label, original raw label and source **47**. The CSV retains the combined cell. Project 7 and Project 5 retain their separate 700×45C wording and NULL links.

The guarded transaction inserted four Dart rows and updated four Smoke rows. Replay affected zero rows. Live readback verified both links, labels, wording and source on each bike. The public bike-detail endpoint returned both linked entries for all four bikes. The generator splits only the reviewed combined cells and checks the original value before inserting. The comparison of 118 loaded catalogues and 24,874 specs found the same 15 pre-existing differences. The integrity report found zero errors and all 14 test suites passed.

To reverse, verify each two-row pair by bike, source, label, exact text and both current component IDs. Delete the corresponding Dart row, restore the retained spec ID to its previous `Panaracer Smoke/Dart Comp 26×2.1 in` value with the original bead qualifier where printed and a NULL link, and revert the scoped generator split.

## 1993 US Grizzly Sugino Mighty crankset review — 2026-11-28

The 1993 US catalogue lists Sugino Mighty 46/36/26T with SG-X chainrings. The product photo shows a silver triple with no legible crank-arm model marking. Spec 1649 on bike 107 (source 47) stores `Sugino Mighty 46/36/26T`. [Bianchi US 1993, PDF p. 25](https://www.bikecatalogs.com/download/2800#page=25).

Sugino's 1995 catalogue lists both Mighty XP and TR (Team Pro) with a 110/74 mm bolt circle and a 46/36/26T option. The XP illustration shows Mighty branding, while the TR illustration shows a Ritchey Logic arm. Both maker offerings use Sugino Super Shifter Team Pro rings, and Bianchi specifies SG-X rings. Kona's 1993 Explosif table explicitly names the cold-forged Sugino XP Mighty, attesting the XP member of component 8912 in 1993. [Sugino 1995, p. 6](https://cyclespeugeot.web.fc2.com/catalog/sugino1995/sugino95_06.jpg), [Kona 1993, PDF p. 15](https://bikerebuilds.com/catalogs/kona/1993-kona-catalog.pdf#page=15).

On approval, linked spec 1649 from NULL to 8912 as an inferred crank family fitment and extended the component start from 1995 to 1993 on XP evidence. The generator override matches the stored wording and is scoped to Grizzly and 1993. The guarded update affected two rows and replay affected zero. Live readback confirmed the link, original spec value and source 47, and the component's dates, source 214 and XP evidence. The comparison across 118 catalogues retained the 15 pre-existing mismatches, the integrity report returned zero errors and the same review findings, the Sugino crank near-duplicate check found zero pairs, and all 14 tests passed. To reverse, restore spec 1649 to NULL if it still points to 8912 and remove its scoped override. [Component evidence and restoration details](../../../ingest-component-catalog/references/known-catalogs/sugino.md#mighty-xp-date-follow-up--2026-11-28).

## 1993 US Europa brake fitment review — 2026-11-28

The 1993 US catalogue lists Shimano EX300 aero levers and SLR under Brakeset. Bianchi's 1992 US Europa specifies EX300-57, which supports identifying the 1993 calipers as the Exage 300EX BR-A250 side-pull family. The 1993 wording leaves the reach and lever model unspecified. Component 1001 covers both BR-A250 reach variants. [Bianchi US 1993, PDF p. 22](https://www.bikecatalogs.com/download/2800#page=22), [Bianchi US 1992, PDF p. 19](https://www.bikecatalogs.com/download/2799#page=19), [Shimano R-38 service instructions](https://si.shimano.com/en/pdfs/si/R-38/SI-R-38-000-00-ENG.pdf).

On approval, linked brake spec 1563 on bike 102 from NULL to 1001. The generator override is scoped to Europa and 1993 and uses the stored wording `Shimano EX300 aero levers`. Live readback confirmed the link, original value and source 47. The guarded update affected one row and replay affected zero. The 118-catalogue comparison retained the 15 pre-existing mismatches, the integrity report found zero errors and the same review findings, and all 14 tests passed. To reverse, restore spec 1563 to NULL if it still points to 1001 and remove the scoped override.

## 1993 US Project 5 cassette evidence — 2026-12-07

The Project 5 table on PDF p. 28 gives a Shimano Hyperglide 13–30T
seven-speed cassette and names HG50 for the chain. The enlarged model
portrait shows the largest sprocket's bright teeth, but the smaller
sprocket faces are in shadow and carry no readable markings. Live readback
for bike **114**, source **47**, confirmed cassette spec **1774** links to
**1195** and chain spec **1775** to **7574**. The CS-HG50 code in the stored
cassette wording comes from the scoped catalogue mapping. [Bianchi US, PDF p. 28](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=28).

Shimano's 1993 p. 73 places CS-HG50 with Exage ES and shows
interchangeability with the Deore LX CS-HG70. Page 31 describes the
standard CS-HG50 finish as brown with a silver largest sprocket and
CS-HG70-7 as silver. Shimano's January 1990 aftermarket sheet 1130A
explicitly covers CS-HG50-7G(C) and CS-HG70-7G(C) together. It lists the
same 13–15–17–20–23–26–30T silver replacement sprockets and lockring
11E 0100 for both. A G marking, an uncoded lockring or silver alone
cannot settle the model. The 1992 German Panasonic catalogue also
explicitly lists 13–30T versions of both models. [Shimano 1993, p. 31](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_031_main_image.jpg) ·
[Shimano 1993, p. 73](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_073_main_image.jpg) ·
[Shimano parts sheet 1130A](https://si.shimano.com/es/pdfs/ev/CS-HG90_HG70_HG50-7G-1130/EV-CS-HG90_HG70_HG50-7G-1130A.pdf) ·
[Panasonic 1992, PDF p. 12](https://www.panasonicbikemuseum.info/wp-content/uploads/Panasonic-Katalog-1992_DE.pdf#page=12).

CS-HG50 remains the leading fitment inference. BikePedia gives the same
gearing and Exage ES but no code and a different chain. The published
Project 5 road test located in the search covers the 1991 model, which
Bianchi lists with a SunTour cassette. Seek a coded 1993 US build sheet or
published close-up resolving the model or the original mixed finish.
This review was read-only. [BikePedia 1993 specifications](https://bikepedia.azurewebsites.net/QuickBike/BikeSpecs.aspx?item=44598) ·
[1991 road test archive](https://www.bikeforums.net/classic-vintage/1239535-road-test-bike-review-1991-bianchi-project-5-specialized-crossroads-sport.html) ·
[Bianchi US 1991, PDF p. 12](https://www.bikecatalogs.com/download/2798#page=12).

**Source hunt, 2026-12-11, read-only.** Nothing new identifies the cassette,
so spec **1774** keeps the **1195** link. Searches for the 1993 model with
Exage ES, 13–30T, HG50 and HG70, plus listing and forum searches, found no
1993 Project 5 specimen with drivetrain photos and no 1993 or 1994 road test.
Yobicycle and BikePedia repeat the same uncoded 13–30T seven-speed and Exage ES
specification. Other BikePedia Project-series entries returned 403. Bike
Index **404182** is a 1993 Bianchi road frame, not a Project 5. The retrobike
"1992 Project 5 gravel build" is a rebuilt earlier model. Reopen with a 1993
or 1994 magazine test, a coded Bianchi USA spec or parts sheet, or a 1993
Project 5 described as original with a clear cassette view.
[Yobicycle specifications](https://www.yobicycle.com/mountain-bike/bianchi-project-5-49395/specs) ·
[Bike Index 404182](https://bikeindex.org/bikes/404182).

**Price-sheet lead, 2026-12-14.** In a 2016 Bike Forums thread, member
T-Mar reported sending information from Bianchi 1990, 1992 and 1993 price
sheets for the Project 7. The post names price, component group and tubing,
but does not reproduce the sheets or say whether they cover the Project 5
or specify its cassette. The sheet's contents and current availability need
verification. A separate Project 5 thread describes a modified bicycle
whose year is uncertain and repeats BikePedia's uncoded specifications, so
it does not distinguish HG50 from HG70. Live readback confirmed 1774 still
links to 1195 and chain 1775 to 7574. [Price-sheet lead, post 7](https://www.bikeforums.net/classic-vintage/1085158-bianchi-usa-catalogs-1991-1995-a.html) ·
[Project 5 discussion](https://www.bikeforums.net/classic-vintage/1076504-bianchi-project-5-a-printthread.html).

**Specimen lead, 2026-12-18.** A [Project 5 sale listing](https://tarck.cc/t/sold-1993-ish-bianchi-project-5-med/24497) describes the year as approximately 1993 but says the rear wheel was replaced and the drivetrain is eight-speed. It cannot establish the original seven-speed cassette. An [earlier frame-only discussion](https://www.bikeforums.net/classic-vintage/782596-bianchi-project-5-any-owners-info.html) identifies Exage ES as the likely original group but gives no cassette code. Neither source resolves the fitment; the coded US sheet or a qualifying published close-up remains necessary.

## 1993 Europa / Nyala cassette links — 2026-11-09, user approved

- Specs **1570** Europa `Shimano Hyperglide 13-28T 7-speed` and **1723** Nyala `Shimano Hyperglide black 13-30T 7-speed` -> **1195 Shimano CS-HG50**. Group-based identifications: Europa has Altus A10, Nyala C10, both list CN-HG50 chains; Shimano's 1993 p. 73 explicitly specifies CS-HG50 for both groups. The Bianchi spec text itself does not print CS-HG50. Added bike-specific 1993-only overrides; no CSV values/labels or component dates changed.
- Source chart: https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_073_main_image.jpg (component source 84). This resolves the old CT10/AT10 cassette-source-gap claim for these two bikes.
- Superseded2026-11-20 for Ocelot1740: original PDF26 explicitly prints a freewheel; label/CSV corrected to Freewheel and linked to7603. See the applied cluster review above; this does not verify all other1993 product fields.
- Applied `/private/tmp/cassette-review-2026-11-09.sql`, shared with two Peugeot links and Mavic correction. All 81 CSVs compared: exactly those four links changed, 6066 -> 6070. SQL rerun zero rows. Cassette-label coverage **42/45 (93.3%)**.

## 1985 Rekord26 DC400N link — 2026-11-12, user approved

- Products1986 printed p.4 (source209) explicitly names DC400N,38–48mm,117g per caliper. New component10977,1985–86 (earlier attestation is this Bianchi sheet,source144); spec5797 `Dia-Compe DC400N` linked from NULL. Exact generator override ranged1985–86. DC500N681 is a distinct43–57mm brake and was not used.
- All85 CSVs compared: only this mapping and the1986 Raleigh QS400N mapping changed. Live DB comparison confirms the same two links; no spec identities or values changed. SQL rerun zero changes. Evidence/SQL: `/private/tmp/existing-source-review/`.

- 2026-11-13: 1990 Signature 2 / Peregrine Brake Levers ("Shimano Deore XT / DX
  2 finger") relinked 430 -> 7577 ST-M090 / M091 / M092 and 425 -> 6359
  ST-M070 / M071: beside Rapidfire shifters the 2-finger lever is the
  integrated shift / brake pair. Bike-scoped 1990 overrides.
- 2026-11-13 Shifters sweep (user approved): 1993 bare "Rapidfire Plus" now
  links by each bike's rear derailleur group: Denali 6360 ST-M075 (DX),
  Peregrine 7708 ST-M560 (LX), Ibex / Osprey / Project 3 7716 ST-M320
  (Exage LT), Project 5 7713 ST-M520 (Exage ES), Super Grizzly / Nth FS 7667
  ST-M900-8 (XTR). SBX / Veloce "Campagnolo Ergopower" -> 6349 EC-02VL Veloce.
  Bike-scoped 1993 Shifters overrides. Supersedes "Rapidfire Plus (no rows)".

## 1987 X4 / Mondiale C-Record review — 2026-11-17

The [component evidence review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#c-record-crank-and-1987-bianchi-follow-up--2026-11-17-read-only-review)
confirms the early engraved-shield crank was still shown in February 1987 and the exact n.18 bis
copy really is dated 12/86. The 2026-10-09 assertion that 1483 was wrong-era is superseded:
1987 is not sufficient evidence to move 1107 / 1127 either way. The October assertion that both
seatpost links were already correct is also superseded by the original-table discrepancies below. At that review stage both remained on 1482 pending a
clear original marking/parts crosswalk or a deliberate unlink decision. The deliberate
unlink is now applied below; the initial review made no matcher changes.

The original `1987Bianchi.pdf` at VeloBase CatalogScans (local Downloads copy), PDF p.4 bike
photos and pp.14-15 specification spread were checked. P.15's first two rows are X4 / Mondiale.
Their explicit table values differ from the loaded CSV/live records:

| Spec | Bike / field | Stored text / link | Original table / next action |
| --- | --- | --- | --- |
| 1113 | X4 seatpost | Campagnolo C Record / 5737 | Campagnolo Super Record; reconcile with p.4 group/photo before selecting a post variant. |
| 1133 | Mondiale seatpost | Campagnolo C Record / 5737 | Gipiemme Cronosprint anodized; preserve the named model and resolve its multiple post variants before linking. |
| 1117 | X4 chain | Regina C Record / 1384 | CX silver in the Regina freewheel/chain cell; review correcting stored text and whether current CX-family link remains appropriate. |
| 1137 | Mondiale chain | Regina C Record / 1384 | Corsa silver in the Regina freewheel/chain cell; identify independently of CX before linking. |
| 1119 | X4 rims | Campagnolo / NULL | Bianchi Speciale; retain the house-part wording without inferring the manufacturer. |

The complete-bike/group prose on p.4 is not a per-part code list; the photographs show customised
parts and do not settle all variants. Record any source conflict explicitly instead of replacing
these specific table entries with a blanket group name. The February 1987 manufacturer brochure
confirms family availability, not exact Bianchi fitment. The Bianchi review changed no CSV, spec links or generator fields. The subsequently approved
1483 date/source/description enrichment was applied and validated 2026-11-17; see component
notes for old/new values and validation. SQL and disposable maker scans were removed afterwards.
The p.4/p.15 renders were removed after the equipment-table repairs below were validated.
The original user-held PDF and source URLs remain available as recorded above.

## 1987 equipment-table repairs — 2026-11-17, applied and validated

Source 46, VeloBase `1987Bianchi.pdf`, PDF p.15 equipment table (bike names on p.14),
https://velobase.com/Pages/Resources/CatalogScans.aspx . Original held at
`/Users/acooper/Downloads/1987Bianchi.pdf`; the temporary p.4 / p.15 renders were removed after
application and validation. The original PDF remains available for unresolved fitment questions.

Use the explicit equipment table for stored spec text. P.4's blanket C-Record group description
and customised complete-bike photographs do not override a separately named seatpost, chain or
rim in the table. This records the source conflict rather than pretending the catalogue gives
one consistent account of every part. The photographs do not establish a Cronosprint part code.

The local gitignored CSV, generator mappings and live DB specs are corrected as below (user
approved 2026-11-17). All rows retain source_ref 46 and their original spec IDs.

| Spec | Bike / field | Old text / link | Applied text / link |
| --- | --- | --- | --- |
| 1113 | X4 seatpost | Campagnolo C Record / 5737 | Campagnolo Super Record / 5761 |
| 1133 | Mondiale seatpost | Campagnolo C Record / 5737 | Gipiemme Cronosprint anodized / NULL |
| 1117 | X4 chain | Regina C Record / 1384 | Regina CX silver / 1384 |
| 1137 | Mondiale chain | Regina C Record / 1384 | Regina Corsa silver / 1376 |
| 1197 | Super Leggera chain | Regina C Record / 1384 | Regina Corsa silver / 1376 |
| 1217 | Trofeo chain | Regina C Record / 1384 | Regina Corsa silver / 1376 |
| 1237 | Nuovo Alloro chain | Regina C Record / 1384 | Regina Corsa silver / 1376 |
| 1119 | X4 rims | Campagnolo / NULL | Bianchi Speciale / NULL |

- 5761 is the existing period 4051/1 Nuovo Super Record single-bolt post, already the generator's
  1981+ Super Record choice (1980-1988); do not substitute the older two-bolt 5759.
- Cronosprint 5789 600BA fluted, 5790 600CA Aero and 5788 600DD are distinct, period-plausible
  posts. The qualified Mondiale text gets an explicit scoped NULL. Existing bare Cronosprint
  mappings for Giro / Super Leggera are separate recorded decisions and have not changed.
- The table names CX for X4 and Corsa for the other four chains. Existing 1384 CX / CX-S and
  1376 Extra 50 Corsa retain these identities; manufacturer catalogues distinguish CX-S / Corsa
  (Regina notes, sources 138 / 190). `silver` is retained as the table's finish, not used to replace
  the printed model with generic 8799 50 Silver or 1386 Silver BX. No component metadata changed.
- `Bianchi Speciale` remains a house rim, explicitly NULL; the p.4 prose calls it Bianchi Black
  and Silver Pro. Neither description identifies a Campagnolo model/manufacturer.
- The earlier five-chain "C Record means CX-S" inference is superseded. All five inaccurate CSV
  values were removed, and the obsolete `regina c record` override was replaced by exact named,
  bike/year-scoped CX/Corsa mappings. Crank links 1107 / 1127 have not changed and remain unresolved.

Validation before DB application: CSV round-trip comparison found only the eight cells above
changed. Using one live component snapshot, all 94 loaded CSVs / 20,845 generated specs were
compared before/after; exactly these eight identities/texts changed, with five link replacements,
one removed link and two retained links. Generated linked specs 7,544 -> 7,543. A simulated snapshot
with the eight reviewed SQL updates restores exact CSV/DB identity pairing: no missing rows or
ambiguous identities, and the same unrelated baseline of 6 gains / 33 losses / 0 changed targets.
The full test suite and `git diff --check` passed. This preparatory comparison was a simulation;
actual application and live validation follow below.

Applied 2026-11-17 on user approval: eight guarded UPDATEs inside one transaction affected eight
spec rows; rerun affected zero. Readback confirmed the eight text/link pairs above, the original
spec IDs and source_ref 46. Compared every selected spec field to the saved pre-apply snapshot:
only these eight reviewed value/link pairs changed; bike and component snapshot records were
unchanged. No rows inserted/deleted. Live catalogue: 15 bikes / 300 specs, 164 linked (one fewer
because the incorrect Mondiale C-Record post was unlinked).

Live generator comparison after application covered all 94 loaded catalogues / 20,845 specs:
no missing or ambiguous identities, and the same pre-existing unrelated 6 gains / 33 losses /
0 changed targets as before this repair. Whole-DB quality report: zero errors; remaining review
findings are not new repair approvals. SQL, CSV/generator backups, snapshots, helper scripts and
both sets of temporary source renders were removed after validation. Old/new values and the
original source/page references above preserve the correction evidence without scratch files.

The later crank review below deliberately unlinks 1107 / 1127 because the generation
is unresolved. A numbered Cronosprint fitment for Mondiale (1133 deliberately NULL)
also remains unidentified. Do not reopen the
house-rim manufacturer or substitute a seatpost variant without new distinguishing evidence.


## 1987 crank generation links — 2026-11-17, applied and validated

Reviewed the remaining source-46 fitment item against the recorded original-source
review above and current live rows. No new source hunt: the February 1987 maker
brochure (source 414, scans 4/5/13, imprint scan 16) attests the early engraved-shield
crank in 1987. The Bianchi source-46 `1987Bianchi.pdf` pp.4/15 does not distinguish
that specimen from the later painted-shield version. The previous generator cutoff
is therefore insufficient evidence for these two exact fitments.

User approved and applied 2026-11-17:

| Spec / bike | Stored text | Old link | Applied link |
| --- | --- | --- | --- |
| 1107 / 78 X4 | Campagnolo C Record 53/42T | 1482 | NULL |
| 1127 / 79 MONDIALE | Campagnolo C Record 53/42T | 1482 | NULL |

Both specs retain label_id 38, raw_label Crankset and source_ref 46. Their bikes
retain brand_id 2, year 1987 and source_ref 46. No text, component or CSV change.
Component 1482 retains GUID `532FA429-4CD0-48D8-90CD-1F60ECB92A3D`, years
1987–1994/source 110; alternative 1483 retains GUID
`F9D3301A-7F48-4698-A44B-49AC8228AB22`, years 1985–1987/source 414. Neither a
substitution nor a merge is justified. Reopen only with an original fitment close-up
showing the shield position/style or a period Bianchi parts crosswalk identifying
the generation; tooth count and self-extracting bolts do not distinguish it.

The local generator now has bike/year-scoped NULL guards for these exact values,
before its existing year-based fallbacks. Existing mappings outside these two
fitments are retained. The old comment asserting a proven 1987 boundary is superseded.
Mondiale seatpost 1133 remains deliberately NULL under the already applied decision:
no code distinguishes 5789 600BA, 5790 600CA or 5788 600DD. Seek a new original,
Mondiale-specific code or distinguishing fitment photograph before reopening it;
repeating generic Cronosprint catalogue searches supplies no new identity evidence.

The two SQL UPDATEs guarded each original spec/bike/text/link/source identity in
one transaction. Restoring the old assignments would require setting component_id
back to 1482 for these exact NULL identities and revisiting their generator guards;
that would restore unsupported fitments and is not the current decision.

Pre-apply validation: one live snapshot, all 96 local CSVs / 21,176 generated specs,
exactly the two intended 1482-to-NULL mapping changes and no other generated spec
changes. The selected source-46 catalogue has 300 specs: before application the
new plan differs only on 1107/1127; simulating those two NULL updates yields 300
unchanged, no missing/ambiguous identities and no link differences. Regression
coverage checks each candidate alone, both candidates, and the bike/year scope.
`npm test` passes all 12 test files; `git diff --check` passes.

Application affected exactly two bike_spec rows; rerun affected zero. Live readback
confirmed 1107 / 1127 are NULL with the same text, raw labels, source_ref 46 and
bike identities above; seatpost 1133 remains NULL. Compared all snapshot spec
identities/texts/links to the pre-apply snapshot: exactly those two component_id
fields changed, with no inserted/deleted specs. Snapshot bike, source and component
identity records were unchanged. The live source-46 comparison now has 300/300
unchanged mappings, no missing/ambiguous identities and no link differences.
Rechecking all 96 CSVs / 21,176 specs against the original plan again found only
the two reviewed link removals. The completed TODO action was removed; unknown
identities and reopening evidence remain in these notes and link-decisions.md.
Task SQL, snapshots, validation outputs and helper scripts were removed after
successful validation; the user-held source PDF remains available.


## 1981–1983 Super Record rear links — 2026-11-17, applied and validated

**2026-11-27 Super Leggera link:** At the user's request, spec 985 (source 42) NULL → 4151, 4001 / 0102018 with screw-mounted spring. This is a period-appropriate judgment call consistent with the earlier Super Corsa selections, not identification of the spring from the [1983 catalogue](https://ebykr.com/library/bianchi-1983-catalog/), which names Super Record without distinguishing variants. 4149 is a specific PAT.80 first-generation specimen; 4152 is a pivot-mounted spring variant with stored dates 1984–88, not independently proven introduction dates. Added a 1983 Super Leggera scoped generator override. Readback confirmed 4151 and unchanged text/source; SQL replay affected zero rows. Scoped pre-apply comparison showed only spec 985 gained; the all-catalogue comparison after application retained the 15 pre-existing unrelated Huret losses, with no gains or changes. Link-decision tests passed. To reverse, restore 985 to NULL guarded by 4151 and remove its override.

**Subsequent user selection:** 1981 Super Corsa spec 6492 and 1982 spec 6647 NULL → 4151, Super Record 4001 / 0102018 with screw-mounted spring. This supersedes the NULL decision below for these two specs; the catalogues themselves do not distinguish the generation. Scoped 1981–82 Super Corsa generator mapping added; readback confirmed 4151 and sources 165/166 while 1983 spec 985 was still NULL. SQL replays changed zero rows; 118-catalogue comparison retained 15 unrelated Huret losses and no gains or changes. Updated link-decision test passes and keeps other years/bikes guarded. Restore either spec to NULL guarded by 4151 and adjust its override if superseded.

User approved clearing unsupported PAT.80 specimen 4149 from rear specs **6492**
(1981 Super Corsa, source 165), **6647** (1982 Super Corsa, source 166) and **985**
(1983 Super Leggera, source 42). All three were then NULL, retaining text/raw labels and
sources. Earlier year-based 4149 picks above are superseded: the generic group
name does not distinguish this late first-generation specimen from second-gen
4151. The original generator guard prevented reassignment; subsequent scoped
judgment calls are recorded above. See the
[component review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#super-record-and-early-campagnolo-specimen-review--2026-11-17)
for specimen/photo evidence, the complete five-catalogue change and live validation.

## Super Leggera and C-4 Project catalogue photographs

**1982 US Super Leggera (367, source 166).** The photograph headed Super Leggera shows two chainrings on a five-arm crank, toe clips and straps, a fluted seatpost, drop bars on a quill stem and tan-hooded levers with exposed cable loops. The general equipment spread explicitly specifies cotterless alloy cranks, alloy seatposts and rims, engraved alloy bars and alloy stems throughout the range. The component mix in group spec 6641 does not distinguish Nuovo Record from Super Record for each position. The following year's catalogue has a detailed list, but the builds differ between editions. Added fields are Crankset, Handlebars, Stem, Seatpost, Rims, Brake Levers and Toe Clips, all descriptive with NULL component IDs. [1982 US model photograph](https://saarf.london/wp-content/uploads/2014/02/71.jpg) · [1982 range-wide specifications](https://saarf.london/wp-content/uploads/2014/02/311.jpg) · [c.1983 comparison edition](https://ebykr.com/library/bianchi-1983-catalog/)

**c.1988 US C-4 Project (370, source 167).** Use the upper bicycle on Professional Series p. 2. Both grey discs carry the Ambrosio by Logos stencil. Existing component 6951 documents the front wheel with that finish and marking. Updated spec 6665 from Rims, “Ambrosio disc wheels”, NULL, to Wheelset, “Ambrosio by Logos front disc wheel with matching rear disc”, linked to 6951 for the front. The row retains its original raw label Rims and source 167. The photograph and C-Record caption support a C-Record road crank with four exposed spider arms and the fifth fixing behind the crank arm. The arm logo is indistinct, so the photograph does not select the 1987–94 version (1482). Visible equipment also includes an upturned time-trial bar, white-hooded brake levers, front and rear cable-operated rim calipers, a down-tube shift lever, celeste saddle and metal toe clips with straps. The Cobalto brake caption is for the Mondiale below. The Embacher Collection C-4 uses Shimano equipment. Added fields are Crankset, Shifters, Handlebars, Brake Levers, Brakes, Saddle and Toe Clips, all with NULL component IDs. [Original Bianchi photograph](https://ebykr.com/wp-content/uploads/2026/11/ebykr-bianchi-catalog-pages-1988-p02.webp) · [Campagnolo Record road crank drawing, PDF p. 78](https://velobase.com/CatalogScans/Campagnolo/1988CampagnoloDealerPartsCatalogue.pdf#page=78) · [Front disc specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=f4ac7158-8206-441a-833e-4d73df8e5a7d) · [Embacher C-4](https://radklassiker.at/radseiten/2-10-BIANCHI-C-4Projekt-de.html)

Applied and verified on 13 December 2026. Super Leggera specs 27953, 27954, 27957, 27959, 27960, 27962 and 27965 cite source 166. C-4 specs 27952, 27955, 27956, 27958, 27961, 27963 and 27964 cite source 167. The maintained CSVs include all fourteen descriptions. The generator uses the original C-4 rim wording to reproduce the wheel identification and preserves the family-level crank description. All 127 specs across the two catalogues matched the live database. Replaying the SQL changed zero rows. Across all 127 loaded catalogues, the same fourteen pre-existing Huret link differences remained. The database integrity check reported zero errors.
