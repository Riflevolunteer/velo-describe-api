# Miyata catalogs processed so far

## 1987 US Trail Runner front derailleur and hub axles — 2026-12-19

The Trail Runner column explicitly pairs FD Z-204GS with a 48/38/28T Biopace crank. Shimano lists FD-Z204 short (18T capacity, 125 g) and FD-Z204-GS long (27T capacity, 135 g). The printed GS code identifies the long cage directly. The 20T difference between the outer and inner rings also exceeds the short cage rating. Live spec 22329 points to 2543. Component 2543, source 73, was retitled from `Shimano FD-Z204-HS` to `Shimano FD-Z204 / FD-Z204-GS`. Its description gives the capacity and weight of each cage, and its search terms retain FD-Z204-HS. Fifteen live specs use this record, including nine with explicit GS wording. [Miyata ATB table, PDF p. 28](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=28) · [Shimano, January 1986, scan 18, middle column](https://www.disraeligears.co.uk/site/00_main_images/complete_line_of_shimano_system_components_january_1986_scan_18_main_image.jpg).

The same Miyata page specifies sealed RE-60 with front quick release and rear nuts on the Sky Runner (22296), Terra Runner (22318) and Trail Runner (22340). Sansin’s No. 11 table specifies a quick-release RE-60 with an M10 × 1 rear axle. Its separately listed small-flange nutted RX-60 has a 3/8 × 26 rear axle. The options chart distinguishes bearing seals from axle type. Miyata gives no RX code, and the seal wording alone cannot distinguish RE-60 from RE-60S. The three former Hubs rows retain their IDs and link to 9003 as Front Hub. Rear Hub rows 27972 (Sky), 27973 (Terra) and 27974 (Trail) preserve the nutted specification with NULL component IDs. All six retain source 407 and the original Hubs source label. [Sansin No. 11, model table p. 5](https://cyclotourist.web.fc2.com/catarogue/part108/images/05.jpg) · [Options chart p. 16](https://cyclotourist.web.fc2.com/catarogue/part108/images/16.jpg).

The transaction updated one component and three existing specs and inserted three rear specs. Replay affected zero rows. The bike detail API returned each front/rear pair in order and the Trail Runner’s GS spec on 2543. The generator comparison covered 127 catalogues and reproduced all baseline findings with only the three additional rear specs. The database integrity check reported zero errors.

## 1986 US 1000 freewheel and saddle evidence — 2026-12-07

The catalogue portrait shows a silver rear cluster and a black saddle
marked `VETTA`. The rear dropout and skewer obscure the freewheel's
extractor interface, and the saddle is shown in profile with no series
marking visible. The spec table gives a sealed six-speed Shimano New
600 EX 14–28T cluster and a Vetta Maxi Crosta saddle. Live readback for
bike **1102** confirmed **18892 → 2217** and **18902 → 11337**. This was a
read-only review. [Portrait, PDF p. 9](https://velobase.com/CatalogScans/Miyata1986_01-12.pdf#page=9) ·
[Spec table, PDF p. 22](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=22).

- **Freewheel 18892.** Sutherland's distinguishes the two-notch
  MF-6207 interface from the splined MF-6208. Shimano's August 1986
  catalogue shows the splines and names the sealed MF-6208-6. Its
  standard six-speed assortment starts each combination at 13T,
  including the 13–28T combination. A dealer-listed specimen
  identified as MF-6208 demonstrates a 14–28T configuration outside
  that assortment. The 1983 Shimano brochure attests the earlier
  MF-6207-6. The 14–28T wording leaves the exact fitted model open.
  Seek a Miyata parts key or a published view showing the extractor
  interface or model marking. [Sutherland's fifth edition, printed pp. 4-6–4-7](https://pdfcoffee.com/sutherlands-handbook-5th-edition-5-pdf-free.html) ·
  [Shimano 1983, scan 6](https://www.disraeligears.co.uk/site/shimano_new_600_ex_-_brochure_scan_6.html) ·
  [Shimano August 1986, scan 13](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_13_main_image.jpg) ·
  [14–28T specimen listing](https://www.velowizard.com/shop/parts/freewheel/shimano-freewheel/shimano-600-ex-mf-6208-freewheel-6s-14-28/).
- **Saddle 18902.** On one page in 1986, Trek distinguishes Vetta Maxi
  Suede on the 830 from Vetta Maxi Leather on the 850. These are
  independent examples of the Maxi name spanning different covers.
  Berto's chart lists a leather-covered Anatomic Maxi. The 1988 Nashbar
  listing for VA-225 specifies smooth leather, which is also the
  description on **11337**. Miyata's Crosta wording identifies split
  leather and gives no Anatomic series or order code. The current
  smooth-leather link is unsupported by the available fitment evidence.
  A Vetta order key or a published view of the saddle's series marking
  could identify the Crosta version. [1986 Trek, PDF p. 24](https://bikalog.org/api/view/Trek/1986/trek-1986.pdf#page=24) ·
  [Berto's saddle table, PDF p. 298](https://notfine.com/bikes/books/Bicycling%20magazine%27s%20complete%20guide%20to%20upg%20-%20Berto%2C%20Frank%20J.pdf#page=298) ·
  [Nashbar reconciliation](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#bike-nashbar-catalogue--spring-1988-google-drive-scan-data_source-422-2026-11-16).

### Vetta Maxi saddle links and date evidence — 2026-12-08

Live readback found five saddle specs linked to **11337**, the Vetta Maxi
Anatomic with a smooth leather cover, dated 1986–1988 and sourced to Bike
Nashbar (422).

| Spec IDs | Catalogue evidence |
| --- | --- |
| 18902, 18969 | The 1986 Miyata 1000 and Ridge Runner both print `VETTA MAXI Crosta`. [1000, PDF p. 22](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=22) · [Ridge Runner, PDF p. 23](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=23) |
| 22276, 22422 | The 1987 Ridge Runner prints `VETTA MAXI crosta`. The 1987 1000 has the full Crosta wording in the maintained CSV and live spec. The available scan clips that cell after `VETTA MAXI C`. The BikeCatalogs mirror has the same crop. [Miyata, PDF p. 28](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=28) · [Maintained CSV](../../../../../bike_specs/1987_miyata_spec.csv) |
| 15920 | The 1987 US Peugeot Alpine Express prints `Vetta Maxi anatomic`, with no cover finish or stock code given. This is the earliest exact model name verified in this review. [Peugeot, printed p. 18](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%2018.jpg) |

Spring 1988 Nashbar p. 50 specifies smooth leather in black or grey for
Maxi Anatomic stock VA-225. The same page lists Smooth Anatomic VA-205
and Suede Anatomic VA-215 under separate stock codes, each without the
Maxi name. The Crosta wording describes the inner split of a hide.
Split leather can be given different finishes, so the word alone leaves
both the finish and the Vetta series open. The 1987 Nishiki catalogue
also lists distinct Leather Maxi and Ultra Suede Maxi builds without
identifying the Miyata saddle. [Nashbar, printed p. 50](https://drive.google.com/file/d/1a93988JbJO2Sn9v8pOBZB5U4Z4plTAdh/view) ·
[UNIC, leather splitting and finishing](https://unic.it/conceria-italiana/processo-produttivo/) ·
[Nishiki, PDF p. 32](https://bikalog.org/api/view/Nishiki/1987/nishiki-1987.pdf#page=32).

Applied 2026-12-08 with user approval. Cleared 18902 and 18969
(source 349) and 22276 and 22422 (source 407) from 11337, retaining
their original text and provenance. The generator's explicit
`vetta maxi crosta` override leaves these values unlinked. Retained
the named Peugeot fitment 15920 and moved 11337 from 1986–1988 to
1987–1988 at model level, retaining Nashbar source 422. The explicit
smooth-leather VA-225 attestation is from 1988. Identifying the
Crosta variant still requires a Vetta order key or a published
series marking.

The guarded transaction cleared four links and changed one date. A
replay affected zero rows. Live readback confirmed the five spec
values, sources, links and new date. The generator/live comparison over
121 loaded catalogues and 25,363 specs returned to its baseline of 14
pre-existing differences, and the integrity report found no errors.
All 14 test files passed. To restore the old state, match the four
spec IDs, their catalogue sources and Crosta wording with NULL links
before restoring 11337, then guard its date reversal on source 422
and the 1987–1988 range and restore the previous override.

The 1986 Dutch Koga-Miyata Adventure and Adventure Lady specifications
name a silver six-speed MF-6207 with 13/15/18/21/24/28 teeth. This
confirms a same-year MF-6207 application with a 28T largest sprocket.
The US 1000's 14–28T cluster (18892) still needs a model code or an
extractor-interface view. [Koga-Miyata 1986, PDF p. 16](https://www.koga.com/files/7/0/4/Koga_Brochure_1986.pdf#page=16).

### 1000 freewheel and Maxi Crosta source hunt — 2026-12-11

This web-only hunt made no database changes. It found no new evidence for
freewheel 18892 or the Crosta saddle, and both stay as recorded above.

- **Freewheel.** Searches for the 1986 1000 or 1000LT with MF-6207, MF-6208,
  600 EX or freewheel found no Miyata parts key, dealer specification
  sheet or published specimen view. Other Miyata catalogues for the year
  were also searched: the
  ragandbone archive lists no 1986 file besides the one already used, and
  no Canadian or Japanese 1986 edition turned up. The Bike Index record for
  1986 1000 serial NU61486 gives only the frame, colour and a 3×6
  drivetrain. Bikeforums threads 956589 (1986 1000LT questions), 1207597
  (Miyata 1000 project) and post 20812373 returned 403, and so did
  Pinkbike listing 2131673. Their contents are unknown. Retail listings
  of loose MF-6208 14–28T freewheels show that the configuration existed,
  which was already known. They do not show the original fitment.
- **Saddle.** Searches for Vetta Maxi Crosta, Crosta in Italian and a
  1980s Vetta catalogue or Maxi series list found no Vetta catalogue,
  order key or series chart. Forum posts describe Vetta as an accessory
  brand that relabelled saddles, possibly made by Selle Italia, but they
  give no model codes. The VeloBase brand-filter URL returned the
  unfiltered list, and no Maxi row was identified.

### 1986 1000 owner’s album and rebuilt Pinkbike example — 2026-12-19

The indexed text of Bike Forums thread 956589 preserves jiangshi’s account of a garage-sale bike identified by the owner as a stock 1986 Miyata. In posts 1 and 3 the owner describes a Vetta saddle faded on one side and says the bike matched the catalogue. Those posts give neither a saddle series marking nor a freewheel code. Post 5, dated 4 July 2014, links a photo album after the teardown and rebuild. The index preserves the link label only. The thread returned HTTP 403 on direct access, and Wayback reported no capture for that URL. The album photographs remain unexamined. [Owner’s posts 1, 3 and 5](https://www.bikeforums.net/classic-vintage/956589-1986-miyata-1000lt-questions.html).

The seller in Pinkbike listing 2131673 describes a rebuilt 1986 Miyata 1000 with a Chris King rear hub and an 11–28T ten-speed Ultegra cassette. The parts list omits the saddle. This closes the listing as a lead for the original six-speed freewheel and Maxi Crosta saddle. The owner’s forum album, thread 1207597 and post 20812373 remain specimen leads. [Seller’s build list](https://www.pinkbike.com/buysell/2131673/).

## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited all live Miyata specs (1979–87). Every link has the correct category.
The cassette-label and date flags are recorded load decisions, and the maker
mismatches are maker-less Shimano group names. No value prints a group
different from its linked part.

The 1987 load notes list `SR SP-155` among the links made, but the generator's
`sr sp 155` mapping covered only the 1985 610 / 210. The 1987 1000 22417,
615 GT 22437 and 215 ST 22459 pedals (source 407) were NULL. They were linked
to 3928 SR SP-155 from the exact printed code, as in 1985, by adding the three
1987 bikes to that mapping.

Still unlinked, as recorded:
- The 1983 UB10 stem shifter (8057 ends 1982, 6288 starts 1984).
- Values that fit several rows: 600AX posts, CTC-5DX cranks, Araya 16-B and
  1987 "New 600EX 6 speed".
- The 1984 Street Runner SP-513 pedals (only the 1986 SP-513C row exists).
- Miyata house tyres.

Validation: the guarded SQL changed 3 rows and its rerun changed 0. The
regenerated 1987 SQL reloaded with 0 changes. The comparison matched
baseline, the integrity report had 0 errors and all 14 tests passed.

## Generic linked wording review — 2026-11-30, no changes

Under the rule that a linked spec must name its part, every linked Miyata
value already names its part: a model number (Araya 18/20A, MKS 33, NGC-400,
Z-204 GS) or a dated group (600 EX Arabesque 1979–83, New 600 EX = 6207
1984–86). The 1979–80 `SUNSHINE low flange alloy … quick release` hubs link to
family row **3602** `Sunshine/Sansin (low flange)`, which is the same
description. No links or values changed.

## New 600EX drivetrain fitments, 6 December 2026

The 1986 US 912 portrait on printed p. 7 shows a short cage, a dark outer plate and a side-mounted lever. A detail from the 300 dpi scan leaves the derailleur lettering and the right lever’s selector markings unreadable. Page 22 gives New 600 EX, GMG side mount, a sealed six-speed 13–24T cluster and sealed quick-release hubs. The detail identifies neither the rear sprocket attachment nor the indexing version. The December 1 owner photos show SIS hardware on that bicycle. They cannot establish the specification of the catalogue build. [Miyata 1986 portrait, p. 7](https://velobase.com/CatalogScans/Miyata1986_01-12.pdf#page=7) · [Specification table, p. 22](https://velobase.com/CatalogScans/Miyata1986_13-24.pdf#page=10) · [Shimano friction set, instruction N26](https://www.renette.dk/wp-content/uploads/2018/09/RD-FD-SL-6207-install.pdf).

The 1987 table explicitly specifies SIS shifters for the Carbon Tech 1000, Omnium and 912. All three share the same six-speed 13–24T cluster and New 600EX hub wording. Shimano’s P-1A instructions list both MF-6208 and FH-6208 as alternatives for indexed shifting. The former is a screw-on freewheel. The latter takes cassette sprockets. Each of the three bikes had links to both systems on the same wheel. The catalogue supports retaining the SIS controls and recording the cluster and hub wording without an exact component link. A model-specific published parts list or an identifiable mounting detail would justify revisiting the wheel assembly. [Miyata 1987, p. 26](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=26) · [Shimano P-1A](https://si.shimano.com/en/pdfs/si/P-1A/SI-P-1A-000-00-ENG.pdf) · [FH-6208 assembly](https://si.shimano.com/en/pdfs/si/N-92/SI-N-92-000-00-ENG.pdf).

| Catalogue bike | Spec IDs, with former component IDs in parentheses |
| --- | --- |
| 1986 912 | Rear derailleur 18803 (4471), shifters 18804 (6149), cluster 18806 (2217), hubs 18813 (7551) |
| 1987 Carbon Tech 1000 | Cluster 22092 (2218), hubs 22100 (3539) |
| 1987 Omnium | Cluster 22157 (2218), hubs 22164 (3539) |
| 1987 912 | Cluster 22178 (2218), hubs 22186 (3539) |

The guarded correction cleared these ten component IDs. Live readback verified the values, sources 349 and 407, and the six retained 1987 SIS links. Replay affected zero rows. Before the write, the generator proposed exactly these ten removals across the two catalogues. After the write, the comparison across 120 catalogues and 25,261 specifications returned to its baseline of 14 unrelated differences.

## 912 component link review — 2026-11-30

Reviewed the nine loaded Miyata 912s, model years 1979–87, across sources
386, 401, 402, 403, 406, 404, 405, 349 and 407. The baseline had 189
specs and 116 links. The read-only comparison of the nine maintained
CSV files with the database agreed on all 2,706 specs across the catalogues.
The 1988 catalogue corroborates a rim identity below. The approved changes
were applied to the loaded 912s, including the provisional caliper link and
both new records.

### Supported changes using existing records

| Year | Spec and proposed change | Catalogue evidence |
| --- | --- | --- |
| 1979, 1981–83 | LD crankset specs 20324, 20680, 20911 and 21853 → Shimano GC-400 / FC-6200 **1793**. Replace the 1981 link to FC-6210 **7498**. | The four Miyata entries name LD. The 1981 52/39T at 170 mm is valid for FC-6200, as are the other listings' 52/42T. The 1980 912 is already linked to 1793. [Shimano 1981, printed p. 25](https://www.goatsurfer.com/assets/Shimano_1981.pdf) and [FC-6200 parts sheet](https://si.shimano.com/en/pdfs/ev/FC-6200-0329/EV-FC-6200-0329G.pdf) |
| 1981 | Spec 20678: relabel `Freewheel` to `Cassette` in place. Preserve the value and component 1200. Set the raw label to `Cluster`. | The original `CLUSTER` cell names the Shimano 600 EX Freehub, silver, with 13/15/17/19/21/24T. The `HUBS` cell also says Freehub. [Miyata p. 10](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1981%20Miyata%20Catalog.pdf#page=10) |
| 1982 | Stem 20922 → Sakae RY-KM Royal KM **12919**. | Exact maker and model, forged alloy, 70/80/100/120 mm by frame size. This catalogue is already cited in 12919's description. [Miyata p. 14](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf#page=14) |
| 1983–84 | Seatposts 21861 and 21151 → Sakae CT-P5 Custom-P5 **5857**. | `CT-P5` and `Custom P5` are the maker's code and name. The early row 5858 ends in 1982. The 1983 strip also explicitly uses CT-P5A for another model, and the Canadian 1984 table separately labels P5B. [Sakae P-7 p. 11](https://www.bikecatalogs.com/download/2236#page=11), [Miyata 1983 p. 9](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=9), [Miyata 1984 p. 24](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2084.pdf#page=24) |
| 1984 | Calipers 21147 → Shimano BR-6207 **970**. | The Canadian scan is dated Nov. 1983 and lists New 600-EX. Shimano's Aug. 1983 instructions name BR-6207. Row 970 covers both 49 and 57 reach variants. [Miyata p. 24](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2084.pdf#page=24), [Shimano N-27](https://si.shimano.com/en/pdfs/si/N-27/SI-N-27-000-00-ENG.pdf) |
| 1987 | Aero brake levers 22185: BL-6208 **421** → BL-6209 **422**. | The chart explicitly specifies aero levers on the 912. Shimano routes BL-6209's cable along the handlebar. Its BL-6208 sheet shows external routing. [Miyata p. 26](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=26), [Shimano P-23A](https://si.shimano.com/en/pdfs/si/P-23A/SI-P-23A-000-00-ENG.pdf), [Shimano N-91](https://si.shimano.com/en/pdfs/si/N-91/SI-N-91-000-00-ENG.pdf) |

### Provisional link and new records

- **1985 calipers 21483:** linked provisionally to BR-6207 **970**.
  The 912 still has the earlier New 600 EX group and the photograph shows
  external lever cables. Shimano's 1985 New 600EX advertisement specifies
  BR-6207 for that group. BR-6208 appears in Shimano instructions dated
  Sept. 1985. The Miyata chart gives the group alone, and the photograph
  cannot identify the caliper number. [Miyata pp. 6 and 17](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2085.pdf), [1985 Shimano advertisement](https://magenta.net.au/Documents/Freewheeling32-SCREEN.pdf), [Shimano N-91](https://si.shimano.com/en/pdfs/si/N-91/SI-N-91-000-00-ENG.pdf)
- **1986 stem 18818:** linked to new **Sakae AE, Aerox (12923)**, attested
  1982–86, with Sakae source 122 for the maker specification and Miyata
  source 349 for the 912 fitment. P-7 p. 7 gives forged, anodized Super
  Duralumin, a 22.2 mm quill, 135 mm length and 85/95/105/115 mm
  extensions. Miyata gives `SR AEROX Anodized` and leaves the fitted
  extension unspecified. The closest legacy stem, 6657 Aero, is a 337 g
  specimen marked Custom and R. P-7 p. 8 distinguishes Custom-R from AE.
  [Sakae P-7 pp. 7–8](https://www.bikecatalogs.com/download/2236#page=7), [Miyata p. 22](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf#page=22)
- **1987 rims 22183:** linked to new **Wolber Alpina 700C S.H.A. (12924)**,
  attested 1987–88, sourced to 407 for the loaded 912. The 1987 chart
  names the rim and specifies urethane rim tape for the bike. The 1988
  912 repeats the rim model. The pre-change Wolber inventory had no exact row.
  Keep the catalogue designation and omit unstated rim measurements.
  [Miyata 1987 p. 26](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=26), [Miyata 1988 specifications](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2088.pdf)
  The fitment-only row was subsequently retired and 22183 unlinked.
  [Component removal](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#fitment-only-removal-applied-and-validated)

### Fitments to hold

- The 1983 912 uses a Shimano 600 EX Uniglide cassette. The 1982 cluster attachment and the exact rear hubs for both years remain unidentified. [1982 and 1983 912 rear assemblies](#1982-and-1983-912-rear-assemblies)
- The [December 6 drivetrain review](#new-600ex-drivetrain-fitments-6-december-2026) cleared the incompatible 1987 cluster and freehub links and retained the indexed controls.
- The 1986 p. 22 table calls the shifter `GMG side mount` on the 912
  and also uses `GMG` for the 310's shifter and rims. The model photo
  and the group-only brake and derailleur text do not distinguish the
  overlapping 6207/6208 parts. The 1987 912 chart specifies SIS.
  See the [original-part photo follow-up](#912-original-part-photo-follow-up--2026-12-01)
  for the 1986 derailleur, shifter and caliper decisions.
  [Miyata pp. 7 and 22](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf), [Shimano December 1986 catalogue](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1986.html)
- Custom-P5 specs 20500/20689/20920 lack the details to distinguish
  the two 1980–82 database rows. The published 1982 length and diameter
  fit both. Keep 21487 `SR CR-E` separate from CRE-100 until a maker
  code or marked specimen ties them together. The 1987 B-105F bar 22190
  follows the [prior Nitto decision](../../../ingest-component-catalog/references/known-catalogs/nitto.md#miyata-mod-55-linking-follow-through--2026-11-20-applied-and-validated).
  The 1985 table distinguishes the 912's Tange Alloy Black headset from
  the Pro Miyata's Levin Alloy. The 1985 Kusuki Sigma and 1986 Miyata
  Signature handlebar still lack a reliable crosswalk. Leave generic
  fitments and unprinted separate lever specs as recorded.

### 912 original part photo follow-up — 2026-12-01

The [December 6 catalogue review](#new-600ex-drivetrain-fitments-6-december-2026) supersedes the two 1986 SIS links and the later assessment of the 1986/87 rear assemblies below.

Applied and validated three links from previously unlinked specs. The
catalogue text, labels, spec IDs and bike source references were preserved.
The generator scopes each link to the reviewed 912 model and year.

| Spec | Applied link | Distinguishing evidence |
| --- | --- | --- |
| 1986 rear derailleur 18803 | Shimano RD-6208, 600EX (SIS), 4471 | The seller described the original equipment with exceptions for tyres, bar tape and hoods. The drive-side photo shows `SHIMANO 600 SIS` on the short-cage derailleur. Shimano identifies RD-6208 as the 600EX SIS rear. [Owner listing](https://www.bikeforums.net/classic-vintage-sales/1207478-immaculate-miyata-912-sale-trade.html) · [Drive-side photo](https://cimg5.ibsrv.net/gimg/bikeforums.net-vbulletin/2000x1325/imgp2212_a754dd852a6ad83bf2bb47ee88b1d2a8c09dd99c.jpg) · [Shimano P-1A](https://si.shimano.com/en/pdfs/si/P-1A/SI-P-1A-000-00-ENG.pdf) |
| 1986 shifters 18804 | Shimano SL-6208, 600EX SIS, 6149 | The right lever has the ribbed blade and black selector collar with a pointer and D-ring that match SL-6208. The lever with the collar is paired with the visible SIS rear derailleur. The photo leaves the braze-on suffix unspecified. [Owner close-up](https://cimg0.ibsrv.net/gimg/bikeforums.net-vbulletin/2000x1325/imgp2219_f8809a9214edbe22acc298db552dee8a50f94b8c.jpg) · [Shimano P-2A](https://si.shimano.com/en/pdfs/si/P-2A/SI-P-2A-000-00-ENG_FRA_GER.pdf) · [SL-6208 comparison photos](https://www.velosaloon.com/products/shimano-new-600-ex-6207-6208-group-set-from-1986-1987) · [SL-6207 comparison photos](https://www.velosaloon.com/products/shimano-600-new-ex-sl-6207-braze-on-gear-lever-shifter-set-from-1984) |
| 1987 rims 22183 | Wolber Super Champion Alpine, 700C, 12926 | The owner photographed the original rim before the rebuild. Its dark rim and `Wolber Super Champion Alpine` decal match the advertised bare 622 mm clincher rim, independently of the Miyata chart's `Alpina` spelling. [Rebuild account](https://washingtongravelriding.home.blog/2020/12/13/1987-miyata-912-rebuild/) · [Original rim photo](https://washingtongravelriding.home.blog/wp-content/uploads/2020/12/20200913_134654.jpg) · [Standalone rim advertisement](https://www.sl-sport-equipments.com/gb/pr/5915-wolber-super-champion-alpine-700-rim-19-mm-36-holes-aluminium.html) |

The rim uses advertisement source 607. The 1987 912 establishes the
attested year of this decal configuration. The bare-rim listing
documents a 36-hole specimen. The Miyata photo leaves the original drilling
unspecified. The T430 advertisement shows a long yellow decal explicitly
marked `T 430 ALPINE` and `Chrome Magnesium`. The database records the plain
Super Champion Alpine configuration separately from legacy T430 wheelset
6988. The evidence distinguishes the markings and leaves any relationship
between the rim extrusions open. Other similar Alpina/Alpine specs lack a
reviewed photo match in this pass. [T430 advertisement and photos](https://www.velosaloon.com/products/new-wolber-t430-alpine-clincher-single-rim-700c-622mm-with-32-holes-from-the-1980s-nos)

Live readback confirmed all three links and the rim's category and provenance.
The guarded SQL rerun affected zero rows. The generator comparison across 118
catalogues and 24,866 specs reproduced the same 15 pre-existing differences.
The integrity report returned zero errors and the same review findings. The
Wolber duplicate reports returned no candidates involving 12926.

The 1986 caliper photograph shows the Shimano 600 logo, external quick
release and dark pivot washer. BR-6208 looks consistent with that front
view, but the caliper stamp is hidden and its mount and pivot can be shared
with BR-6207. Keep 18812 unlinked pending a stamped original or a coded
build sheet. The newly identified SIS controls also put the 1986 MF-6207
link on 18806 in question. Shimano lists MF-6208 and FH-6208 in the SIS
instructions. Another 1986 owner reports removing a threaded freewheel
without identifying its model. The original 1987 side-view photograph also
leaves the rear interface obscured. Keep the 1986 and 1987 rear assemblies
open pending identifiable hub and sprocket-mount views.
[1986 caliper view](https://cimg0.ibsrv.net/gimg/bikeforums.net-vbulletin/2000x1325/imgp2219_f8809a9214edbe22acc298db552dee8a50f94b8c.jpg) · [BR-6208 instructions](https://si.shimano.com/en/pdfs/si/N-91/SI-N-91-000-00-ENG.pdf) · [Shared front pivot assembly](https://www.greenwich-market-trader.co.uk/en/item.php?ITM=15861) · [1986 rear-wheel discussion](https://www.bikeforums.net/classic-vintage-bicycles-whats-worth-appraisals/1195114-pristine-1986-miyata-912-a.html) · [1987 side view before rebuild](https://washingtongravelriding.home.blog/wp-content/uploads/2020/12/00s0s_57a52kbmzfo_0ci0t2_1200x900.jpg)

### 912 application — 2026-11-30

Applied 10 links to previously unlinked specs, replaced two existing
links and reclassified 1981 spec 20678 in place as Cassette 48 with raw
label `Cluster`. Readback verified 189 stable spec IDs and **126 links**.
Existing component records and data sources kept their original fields.
The generator retains the 1981 label on re-ingestion and uses the reviewed
fitments for the 912. The Wolber override limits the 1987 match to the 912,
preserving the prior generated links for the other models in that chart.

| New component | Attested years | Source and load key |
| --- | --- | --- |
| 12923 Sakae/Ringyo (SR) AE, Aerox | 1982–86 | Source 122, `6f2fa96d-f0cd-4f74-a3df-f26c5c1dc821` |
| 12924 Wolber Alpina 700C S.H.A. | 1987–88 | Source 407, `e0d3e5ed-8de5-428f-af96-f7ec498d13a0` |

The guarded transaction rerun and the normal re-ingestion rehearsal for
all nine Miyata catalogues each affected zero permanent rows. The
comparison across 118 catalogues and 24,866 specs retained the same 15
pre-existing differences. The integrity report found zero errors, removed the broad
Freewheel label flag on 20678 and added no flags. The stem and rim checks
found no exact, near or parenthetical duplicate candidates involving the
new records. All 14 test files passed.

To restore the baseline, check the current rows before restoring 20680 to
7498, 22185 to 421, 20678 to Freewheel 36 with raw label `Freewheel`, and
clearing the ten links to previously unlinked specs listed above. Check
references before removing 12923/12924. Revert the scoped generator rules
with those changes.

## Koga-Miyata 1980–82 source assessment — 2026-11-20

- Koga-Miyata is the brand printed in these brochures; Miyata built the frames.
  [Koga's history](https://www.koga.com/en/about-koga/history) describes the
  combined name. A live read-only brand query found Miyata but no bike brand
  containing Koga; there is no local Koga CSV. The current generator filename
  pattern accepts a single alphabetic brand token, so ingestion needs an
  explicit mapping to the intended Koga-Miyata brand and regression review.
- [1980 brochure](https://bikalog.org/api/view/Koga%20Miyata/1980/koga-1980.pdf),
  20 PDF pages: Dutch-language model narratives include six racing models and
  touring models, with some named parts. The text repeatedly refers to a
  detailed specification list at the back; the Bikalog copy ends with general
  information and a back cover, without that list. Model descriptions note
  country-dependent equipment, so the photographs cannot settle those values.
- [1981 brochure](https://bikalog.org/api/view/Koga%20Miyata/1981/koga-1981.pdf),
  24 PDF pages: detailed component tables are present on PDF pp. 19–22.
  Pro series Fullpro-L, Fullpro and Proracer are on p. 19; sport Gentsracer,
  Roadspeed, Roadwinner-L and Roadwinner on p. 20; Gents-Touring,
  Ladies-Touring, Roadrunner and Roadmixed on p. 21; comfort Road-Gentleman
  and Road-Lady on p. 22. Apply road/touring scope rules. The tables contain
  country-labelled equipment variants, so resolve the intended market rather
  than combining alternative values. The scans are readable; OCR disrupts
  table columns. Koga also hosts its [1981 copy](https://www.koga.com/files/2/0/4/Koga_Brochure_1981.pdf).
- [1982 brochure](https://bikalog.org/api/view/Koga%20Miyata/1982/koga-1982.pdf),
  28 PDF pages: Dutch-language model and range descriptions, sizes and colours
  are present, but it refers to separate specification sheets. The scanned
  ending has a gearing chart and general information, not those detailed
  sheets. Both 1980 and 1982 contain some model-specific named parts in prose;
  lack of the sheets does not mean no evidence exists.
- Assessment checked the brochure text and the page endings, including all
  1981 specification tables; it did not transcribe or load bikes, or review
  component links. Other 1983–2001 Bikalog editions remain to be assessed.

## SR and Kusuki ATB fitments — 2026-11-18

After user approval, linked the 1985 Terra Runner OR handlebar spec 21658 to SR MTB-204 11690, and the 1986 Trail Runner handlebar/stem specs 19013/19014 to Kusuki BMT-3-26 11691 and Rockey-2 11692. Koga's 1986 brochure corroborates the latter pair and spells the stem Rockey-2; Miyata spells it Rocky 2. All were previously NULL. [Source and validation](../../../ingest-component-catalog/references/source-hunts.md#log).

## Ariake saddle fitment review — applied and validated (2026-11-17)

Reviewed the original Miyata saddle entries against the loaded CSVs and live
specs. User approved and applied the eight rows and 50 links on 2026-11-17.
This supersedes historical missing-row observations below. No maker
catalogue or Jaguar crosswalk has been found; these are bike-fitment identities.
Year bounds are earliest/latest attestations in this catalogue set, not
production dates. Existing sources are reused; source 407 (1987) is not needed.

| Component ID / title | Description | Attested years | Primary source | PDF evidence |
| --- | --- | --- | --- | --- |
| 11428 Ariake 77-17 | Quilted vinyl top, padded. | 1979–84 | 386 | 1979 p.9; 1980 p.9; 1981 p.11; 1982 p.15; 1983 p.17; 1984 p.25 |
| 11429 Ariake 77-17-IS | Padded saddle. | 1979–80 | 386 | 1979 p.9; 1980 p.9 |
| 11430 Ariake 77P-17 | Anatomically styled, vinyl top, padded. | 1981–83 | 402 | 1981 pp.10–11; 1982 pp.14–15; 1983 pp.15–16 |
| 11431 Ariake 77CP-DX | Anatomically styled, padded. | 1981–84 | 402 | 1981 pp.10–11; 1982 pp.13–14; 1983 pp.9–12,14; 1984 pp.24–25 |
| 11432 Ariake 77NP-DX | Anatomically styled, suede top, padded. | 1981–83 | 402 | 1981 p.10; 1983 pp.13,18 |
| 11433 Ariake 77AP-DX | Anatomically styled, leather top, padded. | 1981 | 402 | 1981 p.10 |
| 11434 Ariake 80N-DX | Nubuck leather top, padded. | 1982–83 | 403 | 1982 p.13; 1983 pp.5–8 |
| 11435 Ariake 77C-DX | Vinyl saddle. | 1985–86 | 405 | 1985 p.17; 1986 p.22 |

Source URLs and edition details are recorded in the year sections below.
1979's scan separates bare 77-17-IS from explicitly named Jaguar-II 77IS and
77CDX. Retain that distinction; 1985–86 bare 77C-DX is not an evidenced alias
for Jaguar II 5234. Leave Jaguar 5233 and Jaguar II 5234 unchanged. 1980's
reconstructed chart explicitly gives 77-17 for 110L as well as 110; there is no
81-L alternative printed there.

Applied eight new brand 525 / Saddles 17 rows with UUID load keys, catalogue
provenance, generated search text and no group; filled 50 previously NULL links
using exact spec/bike/year/source/value guards. Readback verified every component
field and each changed spec against the approved proposal; all other specs and
the existing Jaguar rows/links are unchanged. The five descriptive 77-17-IS specs
use a bike/year override to 11429 because adding both 77-17 titles makes substring
matching ambiguous.
Frame-dependent alternatives 21066 (1982 110) and 22019 (1983 90) stay NULL;
see [link decisions](../link-decisions.md). Generator guards and regression tests
cover the alternative specs, full-code selection and separation from Jaguar II.
Dry run across all 96 loaded catalogue CSVs changes exactly the intended 50
mappings: 77-17 ×9, 77-17-IS ×5, 77P-17 ×9, 77CP-DX ×13, 77NP-DX ×3,
77AP-DX ×1, 80N-DX ×8 and 77C-DX ×2; no losses or replacements. The two
alternative specs remain NULL. Baseline generator/live comparison has 21,176
paired specs, 21,161 unchanged and 15 pre-existing lost mappings. All 13 test
files pass, including the new alternative/code-separation regression tests.

SQL rerun affected zero rows. Final generator/live comparison across all 96
catalogues retains the same 15 pre-existing lost mappings, with zero gained or
changed mappings and no missing/ambiguous spec identities. Whole-database quality
checks remain at zero errors and the same 1,951 review findings (1,566 incomplete
dates, 326 date conflicts, 35 broad freewheel labels, 24 descriptions at limit);
the new rows and links introduce no findings. Duplicate groups have no candidates.
Near-pair review flags only 11428 / 11429: 1979 p.9 and 1980 p.9 list 77-17
and 77-17-IS separately, so they are retained and registered in
`REVIEWED_NOT_DUPLICATES`. No merges or date corrections were needed.
Temporary SQL, scans, snapshots and review scripts were removed after validation.

## 1979 Miyata — loaded (2026-11-13, source 386)

- CSV: `bike_specs/1979_miyata_spec.csv`. User approved and loaded 9 bikes,
  189 specs and 72 links; all 11 component date corrections applied.
  Source 386, `1979 Miyata catalogue`, country US. Readback confirmed
  totals and no specs without provenance. Full SQL rerun affected zero rows.
  The [2026-11-30 fitment review](#1979-catalogue-wide-component-link-review--2026-11-30)
  updates the original link decisions where specified.
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1979%20MIyata%20Catalogue.pdf
  Nine-page manufacturer scan: specification chart on PDF p. 9; model prose
  pp. 2-7. US edition stated by Toyoda America Inc., New York / Chicago /
  Los Angeles on pp. 8-9. Cover and history/warranty pages have no additional
  build specifications. Chart transcribed from full-size overlapping crops;
  ignored handwritten prices and corrected OCR codes RND, CTD and KEC.
- Nine complete bikes: Racing 1200 / 912; Touring 1000 / 800; Sports 710 /
  600 / 400 / 310 / 200. Separate 1200 / 1000 frame-only offers excluded.
  No junior, city or mixte models in this scan. 22 existing labels, 189
  specs, 72 links. Only 1000 (15-speed) and 912 (12-speed) have
  explicit speed counts; no gearing inferred for the other seven models.
- Period/default judgments: 1200 New Dura-Ace -> EA-200 (7434) / DA-100
  (7427), the 1977 generation on the stated freewheel build, rather than
  the 1986 7400 mappings or EX-only freehub derailleur. Bare Dura-Ace
  headset -> 3098, side-pulls -> first-generation 989, low-flange QR hubs
  -> 3556; specific variants are not printed. Its Extra crank, brazed-on
  shifters and unspecified-speed gold freewheel remain unlinked.
- 912 600EX -> Arabesque FD 2480 / short-cage RD 4468 / clamp shifters
  6147 / normal-reach brakes 969; clamp and reach are period defaults,
  not printed part codes. Explicit low-flange freehub -> 3540; six-speed
  cluster -> generic 600EX Uniglide cassette 1200 (retained under source
  Freewheel label). Printed `600EXLD, 52x42` crank conflicts with the
  LD row's gearing; preserved and unlinked.
- SunTour VGT Luxe -> 4705 second version on 710 / 600 / 400, replacing
  the automatic 4704 first version (ends 1976) only for these bikes.
  Seven front -> 2641; Seven rear and Cyclone front stay unlinked because
  period variants overlap. 1000's explicitly five-speed Pro-Compe -> 2242;
  other Pro-Compe and Perfect clusters unlinked without speed counts.
  VX shifter unlinked without clamp/braze evidence. PDL-M / PUB-10 /
  Bar-Con use current 1978-era rows 6264 / 7796 / 7792; DLW -> 6283,
  UB-10 -> 8057. 1000 PDL-S -> 8055, with year_to corrected 1975 -> 1979.
- Exact named Sakae cranks and cockpit parts support year_from 1980 ->
  1979 for 1757, 2910, 7874, 7875, 7876, 7878, 7888, 7902; Jaguar II
  family 5234 likewise 1980 -> 1979. MKS Unique Custom Road name plus
  forged-alloy / Cr-Mo construction matches 3869, year_from 1985 -> 1979.
  All 11 guarded date corrections are included before the bike inserts in
  the review SQL, without changing component provenance or descriptions.
- Generic rims, MYT tyres, KEC / uncertain HKK chains, unspecified Dia-Compe
  brakes/levers, generic saddles/posts and unidentifiable pedal models stay
  plain text. Royal-PIESL II is the printed I/1 glyph; linked to 7907
  RY-P1ESL II by the Extra Super Light name and titanium bolt specification.
- Regression against all 85 pre-existing CSVs: zero removed or altered SQL
  statements; precisely 470 new statements, all for 1979 Miyata. Total links
  6446 -> 6518, exactly the 72 new links. Post-load Miyata totals:
  1979 9 bikes / 189 specs / 72 links; 1986 18 / 395 / 156.

## 1979 catalogue-wide component link review — 2026-11-30

The review baseline was **189 specs, 79 linked, nine complete bikes** in US
source 386. The seven links since ingestion are the six Ariake links (three to
each code) and the 1000 New Falcon family link 20295 → 12168. All spec and bike
sources are 386. At baseline there were zero date conflicts, and the CSV and
generator agreed with the live DB on all 189 identities and links.
[Miyata chart p. 9 and model copy/photos pp. 2–7](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1979%20MIyata%20Catalogue.pdf).

### Supported links and label correction

| Bike and spec | Applied change | Evidence |
| --- | --- | --- |
| 912 chain 20323 | 7451 Shimano QA-400 / CN-6110, 600 UG | Page 9 specifies Shimano UG 1/2 × 3/32 in, gold/black. Shimano's QA-400 has gold pin-link plates and black roller-link plates. QA-410 and QA-500 have satin-nickel pin-link plates. [Shimano February 1977](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_february_1977.html) |
| 800 shifters 20341 | 6265 SunTour LD-1900 VX | Page 9 names VX. Page 4 close-up shows the band wrapped around the down tube. SunTour p. 17 shows LD-1900 with a band and LD-1950 with direct mounting. [SunTour April 1979](https://ebykr.com/library/suntour-1979-catalog/) |
| 912 cluster 20322 | Change Freewheel to Cassette in place and keep 1200. Use the printed heading `Cluster` as raw label. | Page 9 gives 6-speed 13–28T for a 600EX Freehub. Page 4 explicitly describes the Uni-Balance cassette Freehub. [Shimano 1978/79 supplement](https://www.goatsurfer.com/assets/Shimano_1978.pdf) |

### SunTour Seven rear derailleurs on the 310 and 200

The 1979 specification table names the plain SunTour Seven rear derailleur for both bikes. The table distinguishes Seven front derailleurs paired with VGT Luxe rears on the neighbouring models. The 310 and 200 each have a 14–28T cluster, requiring 24T and 26T total capacity with their respective 52/42T and 52/40T chainrings. The model photographs show the rear mechanisms but do not establish their production weights. [Miyata model photographs, pp. 6–7, and specification table, p. 9](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1979%20MIyata%20Catalogue.pdf#page=6).

SunTour listed the Seven as 2320 99 01 in 1976. Its 1978 catalogue already labels the 364 g steel Seven RD-1900, and its April 1979 catalogue labels the 313 g alloy-frame Seven RD-1900 as well. Both editions give 28T capacity and list the Seven GT separately as RD-2000. Component 4755 documents the earlier 2320 listing. Component 4756 covers the RD-1900 model across these specifications. The existing links to 4756 therefore identify the catalogue model on both bikes. The production version on each bike remains unspecified. [SunTour 1976 catalogue](https://www.disraeligears.co.uk/site/suntour_76_products.html) · [1978, printed p. 19](https://www.disraeligears.co.uk/site/suntour_catalog_1978_-_page_19.html) · [April 1979, printed pp. 24–25](https://ebykr.com/library/suntour-1979-catalog/).

On 2026-12-06 live readback confirmed spec 20424 (310) and 20445 (200) both read `SUN TOUR Seven`, source 386, linked to 4756. The scoped generator comparison matched all 189 specs. This closes the earlier request for a date stamp to verify those links.

### Provisional links to existing rows

| Bikes and specs | Applied component | Why and what is uncertain |
| --- | --- | --- |
| 1200 crank 20281 | 7466 Shimano GA-210 Dura-Ace B type | The photographed lightened ring, 52/42T, 165/170 mm and the word Extra fit the May 1978 B type with Extra Super Duralumin rings. GA-200 1816 offered Extra Super Duralumin as an option, and the later GA-300 1828 also fits these dimensions. The photo gives no code. [Shimano May 1978](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_may_1978.html), [Shimano December 1975](https://ebykr.com/library/shimano-catalog-1975/) |
| 1200 cluster 20279 | 2219 Shimano FA-100 five-speed gold family | The cluster is gold and the pictured build uses a conventional Dura-Ace hub. The 14–18T range favors five cogs over the FA-110 six-speed, whose closest standard set starts at 13T. Shimano does not show this exact FA-100 stack in the checked table, and Miyata prints endpoints only. [Shimano December 1975, p. 6](https://ebykr.com/library/shimano-catalog-1975/) |
| 800 and 710 hubs 20350 / 20371 | 3602 Sunshine/Sansin low flange | Both specify alloy, low flanges and quick releases at both ends. Holdsworth's period Sunshine listing fits this broad record. Miyata names Gyro-Master separately on the 1000, and there is no model code or drilling on these two. [Sansin evidence](../../../ingest-component-catalog/references/known-catalogs/sansin.md) |
| 310 and 200 handlebars 20438 / 20459 | 7893 Sakae SC, Special | The printed Special name and drop profile fit Sakae's named steel bend. The 200 cell applies to the men's offering. Neither Miyata cell gives a bend code or dimensions. The existing 1980–82 component range gives both provisional links a date flag. [Sakae No. 18, printed pp. 17–18](https://ebykr.com/library/sakae-bicycle-parts-catalog-no-18/) |

### Named fitments left unlinked

The user left these fitments as catalogue text when approving the existing-row
links. Source 386 p. 9 is the 1979 fitment evidence.

| Bike and spec | Proposed title and category | Evidence and identity limits |
| --- | --- | --- |
| 1200 chain 20280 | HKK Blue Sky Pierced (gold/blue), Chains | Pierced, dual-finish chain named on p. 9 and pictured on p. 2. Bike Warehouse 1978 lists Blue Sky Gold 9091 as all gold and Oro 9090 as black and satin gold, with no pierced identification. Keep the Miyata wording and record the unresolved relationship to Oro. |
| 1200 tyre 20283 | National Panaracer Tubular 230, Tyres | The chart names it and lists a 700C tubular rim. Keep 230 as printed. The chart supplies no unit or bridge to the known 270 g Record. |
| 1200 saddle 20288 | YFC Professional Super Soft, Saddles | Printed name and p. 2 photo. The live YFC Seamless 9355 is a different named offering with calf leather. Miyata does not specify cover material. |
| 310 brake 20432 | Dia-Compe 500 side-pull, Brakes | Miyata specifies plain 500 here and prints 500G on the 800 and 710. Its [1982 chart](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf) also separates 500 and 500G. Keep the row at family level without importing GC500, 500G/730G, 500-Q or GX construction, reach or suffix. |
| 600 pedals 20387 | MKS 3003, QR-K1, Pedals. Optional scope expansion. | [1980 Miyata](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1980%20Miyata%20Catalog.pdf) also fits QR-K1 on the 710. Maker Edition 11 p. 4 explicitly identifies No. 3003, light-alloy plates, screwed dust cap, amber reflectors, 82 mm and 500 g. This model was previously excluded by user scope. Only propose it if that decision is revisited for sporting-bike fitments. [MKS Edition 11 review](../../../ingest-component-catalog/references/known-catalogs/mks.md#mks-pedal-catalogue-edition-11-8-pages-undated-c-1985--data_source-340) |

### Other values reviewed

- The 1200's pictured braze-on levers do not establish a Shimano order code or
  mount subtype. LA-100 is sold as a clamp lever and Shimano also offered
  LA-110 with brazed fittings. The existing Dura-Ace derailleur, brake, headset
  and hub selections remain period-family judgments because the photos and
  chart leave their variant codes open. The named Karasawa TL pump belongs to
  a combined Extras cell with no pump link target.
- The 912's `600EXLD, 52×42` on p. 9 is repeated by 1980/82 Miyata. Shimano's
  1978/79 supplement pp. 9–10 fits 52/42T and 170 mm in GC-400 (1793), while
  GC-410 (7498) has a 34–37T inner and 48–49T outer in that edition. The prose
  One Key detail applies to the series. The [1980 review](#1980-catalogue-wide-component-link-review--2026-11-30)
  resolves the apparent LD conflict. The [912 review application](#912-application--2026-11-30)
  subsequently linked 20324 to FC-6200.
- The 1000/800 Cyclone fronts 20296/20339 reach the FD-1300 family in SunTour
  p. 15. Its cable-stop and bare-cable versions share the model number. The
  photos do not resolve the routing, and 2624/2626/2627/2628 overlap. Leave the
  two exact-row links open. The existing Cyclone GT rear family links fit.
- For Pro-Compe 20342/20363/20384/20405 and Perfect 20426/20447, tooth endpoints
  alone allow five- and six-speed offerings in SunTour pp. 30–31 and the
  cluster photos do not reliably establish counts. The 1000's existing 2242
  is supported by the explicit five-speed rear cluster in Miyata p. 3.
- The 1000/800 gold HKK chains 20301/20343 have no model name. Gold sides in
  the photos fit more than one finish and cannot establish 9090 or 9091.
  Leave those and the five KEC chain specs unlinked.
- The 600/400/200 centre-pulls, standalone hooded and safety levers, and
  remaining Sunshine hub positions lack distinguishing codes. The 200 photo
  verifies centre-pull and safety levers, and 310 p. 6 verifies the front QR;
  neither image gives a readable model. Keep 1000 #960 as the cantilever
  matching the p. 3 close-up and the existing 800/710 #500G family links.
- Model 200 crank 20449 lacks AH. Sakae No. 18 p. 11 offers AH/7878 and
  E/7879 with 52/40T and an alloy guard option. The 400 explicitly prints AH.
  Keep the 200 unlinked until its ring material or model can be verified.
- The 400 `MKS-33` is the name-level candidate for 10831. The 1979 photo
  shows a reflector but no stamped number or distinctive detail to resolve
  the earlier four-year gap decision. The two RT-E1s 20429/20450 remain under
  the [existing KKT follow-up](../../../ingest-component-catalog/references/known-catalogs/kkt.md#rt-e1-source-follow-up--2026-11-25-read-only).
- Generic rims, MYT tyres, unmodelled Nitto and Miyata posts, spokes, frame
  and fork descriptions, gearing counts and generic Extras stay as source text.

### Application — 2026-11-30

The approved transaction updated 11 existing specs. Ten NULL links now point
to the two supported and eight provisional components above, for **89/189**
linked. Spec 20322 uses existing Cassette label 48 and raw heading `Cluster`;
the old values were Freewheel label 36 and raw heading `Freewheel`. Its value
and link 1200 were preserved. The generator uses the catalogue-specific label
rule with the maintained CSV as-is. The five named fitments above remain NULL,
with zero permanent inserts and zero changes to component dates.

Full readback verified all 189 stable spec IDs, source references and values.
The guarded transaction and the 534-statement normal catalogue rerun both made
zero further permanent changes. The comparison across 118 catalogues and
24,865 specs retained the same 15 pre-existing findings. The quality report
found zero integrity errors, cleared the broad Freewheel flag for 20322, and
raised the two expected date flags for the provisional Sakae SC links. All
14 test files passed.

To reverse this batch, clear the ten component IDs shown in the supported and
provisional tables after checking their target values, restore the previous
labels on 20322, and revert the corresponding generator changes.

## 1985 Miyata — loaded (2026-11-15, source 405, country NULL)

- CSV: `bike_specs/1985_miyata_spec.csv` (scratchpad `build_miyata85.js`,
  not kept). Review SQL prepends six guarded date fixes: 11151 Sugino Astron
  year_to 1981 -> 1986 (also covers the already-linked 1986 Pista), 3860
  MKS Esquartz 107 1983 -> 1985, 7192 SL-AT50 year_from 1986 -> 1985, 10846
  SR MTS-100 and 6666 SR MTS-110 1984 -> 1985, 9543 Araya Model 5 1984 ->
  1985.
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2085.pdf
  (19 pp). Spec table pp. 17-18, read from 170 dpi crops. Country left
  NULL: back cover has only the warranty ("some states" boilerplate),
  "Manufactured by Miyata Industry Co., Ltd. Chigasaki" and "Printed in
  Japan"; no edition code or distributor address.
- Seventeen bikes: Professional Racing (Team Miyata, Pro Miyata -> "Racing";
  Team Pista -> "Track"), Semi-Pro (912, 710, 310; Pista -> "Track"), Grand
  Touring (1000, 610, 210 -> "Touring"), All Terrain (Ridge Runner, Terra
  Runner OR, Street Runner -> "Mountain"), All Round Sports (110, 100, 90,
  Sport-10). Skipped: Beach Runner (hi-ten, single 48T, DC-1020 side-pulls,
  as the 1986 Shore Runner) and Sport Junior (24" wheels).
- 210 column is cut by the scan's page gutter (left edge missing on p. 18,
  absent from p. 17): kept only what is visible. Frame Size written "21",
  23", 19-1/2"M (other sizes lost in the scan gutter)", brake model number
  lost ("DIA-COMPE Cantilever", forced unlinked), weight blank, colours
  "Zodiac Blue #B-154, Sandstone" (second code lost).
- Overrides (bike-scoped, 1985 only): New Dura-Ace = 7400 on Team Miyata
  (FD 2510, RD 4503, SL-7400 6164, MF-7400-6 2221, FC 1819, PD 3970, BR 991,
  HB-7400 3560, HP 3099; post Dura-Ace EX 5899). Team Pista: Dura-Ace
  headset and hub forced null (auto hit road 7400 rows; track 7500 ends 1984,
  7600 starts 1986), MKS Unique Custom Track 10042, Nitto Pro AA 8560, D.I.D
  maker row 1355 for DID-TRACK (as 1986). Pro Miyata: Superbe Pro crank
  CW-5000 1991 (auto hit 1993 "Superbe"), PL-2000 4010, New Cyclone hub
  BH-2200 3606, Ukai 20A 5192; plain "Superbe" rear forced null (auto hit
  the 1980 Superbe II long cage). New 600 EX = 6207 as 1984 (912; 1000
  5-speed and Terra Runner 6-speed MF-6207 2217). New Cyclone 710 -> FD-3300
  2629 / RD-6000 4739 (as 1986). Deore XT-SP -> RD-M700-SP 4489; SLZ-408
  6195; Z-Series FD-Z202 / Z204 / Z206, RD-Z501, SL-Z401, BR-Z570;
  L512 SGS -> RD-L512 10970; AT-50 shifter 7192 (brake auto 1003). Pista:
  Sylvan Track 10043, Sprint Track RH-4400 3612, B115 2876, Astron 11151.
  Ridge Runner: NGC982 697, Ukai 7C 10470, XC-II 4015, Power Thumb 6307.
  SR CT-P5E -> 5857 (superseded 2026-11-16: 11316 SR CT-P5E), CT-P6 5861, SP-154 / SP-155, CTC-5DXC -> 8205 (as
  1986), MTS-100 / MTS-110. 1000 "Levin sealed" forced null (auto hit the
  MTB-225; kept on the Ridge Runner); Sugino GS-LP and VT forced null
  (rows are GS 1980-82 / VT 1980).
- L-513 / L-514 rear specs 21687/21601/21579 subsequently linked to 12745/12746 using Shimano's 1984 parts sheets; see the Shimano catalogue notes.
- Left unlinked: Superbe front and Superbe Pro shifter, Mountech front /
  Mountech LL rear, Deore XT-GS front and L-412
  shifters (no rows), top-mount SunTour shifters, Pro-Compe / UG clusters,
  Dura-Ace UG / 600 UG / UG chains, Dura-Ace track crank and sprockets,
  600 EX triple and 600 EX brakes, SunTour sealed hubs, SR CR-E posts,
  Ukai 7Z / 16-A2, Araya 16-B (two rows) / 16-A3 / 18 / Aero DX, Sugino
  TLP / TGT / TGT-LP, Miyata Signature cranks, Kusuki / Nitto B-801 /
  SR MTB bars and stems, KKT RMX / RT-7 / M-33 pedals, Ariake saddles.
- Regression: all 90 other CSVs regenerate byte-identical (after adding a
  plain 11151 fallback to the Astron key so the 1986 Pista keeps its link).

## 1984 Miyata — loaded (2026-11-15, source 404, CA)

- CSV: `bike_specs/1984_miyata_spec.csv` (scratchpad `build_miyata84.js`,
  not kept). Review SQL prepends ten guarded date fixes: year_to -> 1984
  for 1210 Dura-Ace EX cassette, 3769 KKT Pro Ace (Road), 1925 Sugino Aero
  Mighty, 5927 Sugino SP-K, 8230 SR RY2 Royal 2, 1967 Sugino GT (triple),
  10846 SR MTS-100, 6666 SR MTS-110, 9543 Araya Model 5 (was 1974: a long
  stretch on a generic steel-rim name, flagged); year_from 1985 -> 1984 for
  8873 Dia-Compe 164G.
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2084.pdf
  (26 pp; the Rag & Bone selector names 1983+ files "Miyata Catalogue NN.pdf").
  Spec table pp. 24-25, read from 170 dpi crops (text layer too jumbled to
  use). Back cover: "Printed in Japan NOV. 1983" and edition code "CAN";
  no distributor address (1979-83 print Toyoda / Miyata Bicycle of America)
  -> country CA. The warranty's "some states" is shared boilerplate.
- Sixteen bikes, Type from series headings: Professional Racing (Team
  Miyata-SL, Team Miyata, Pro Miyata -> "Racing"), Semi-Pro (912, 710,
  310), Grand Touring (1000, 610, 210 -> "Touring"), All Terrain (Ridge /
  Terra / Street Runner -> "Mountain"; Street Runner kept like the 1986 City
  Runner: triple, cantilevers), All-Round Sports (110, 100, 90, Sport-10).
  Skipped: Sport Junior (24" wheels, children's), BMX-5000 / BMX-3000.
  Mixte "M" sizes stay in Frame Size cells. HANDLE row split into
  Handlebars (top) and Stem (bottom); HANDLE BAR TAPE -> Cable & Tape.
- Repairs: "16phi" written 16mm; Street Runner stem "S MTS-110" -> SR
  MTS-110; Ridge Runner tyre "26x2,125" -> 26x2.125.
- Overrides (bike-scoped, 1984 only): New 600-EX = 6207 (FD 2481, RD 4470,
  SL-6207 6148, FC-6207 1798, MF-6207 2217; hub auto 7551). Shimano 105 =
  Golden Arrow (FD auto 2466, RD auto 4452, BR-S105 958 replacing the auto
  1987-89 BR-1050 953, SL-A105 6132). Z-Series on the 110 (FD-Z204 2543,
  RD-Z503 4545, SL-Z401 6194, BR-Z570 959, BL-Z304 7181). Deore XT-EX rear
  -> RD-M700 4488. Dura-Ace EX on Team Miyata as 1981-82 (RD 4509, HP 3105,
  BR 997, cassette 1210, FH-7260 3569, SP-7200 5899, CN-7100 7472).
  Campagnolo on Team Miyata-SL: auto FD 2313 / RD 4152 / brakes 583 /
  headset 2968 / post 5761; "Super Light" pedals -> 4021 Super Record
  Strada 3716 (auto; Super Leggero); crank -> Strada Super Record 1509;
  Record hub forced null (low vs high flange). SunTour: Mountech-GTL ->
  RD-5500 4711 (not the 1985 v2 4712), ARX-GT 4729, Cyclone Mark-2 rear
  4742, Sprint hub BH-2000 7808, Power Thumb 6307, MSM 7800, ARX shifter
  6272, UB-10 -> LD-3000 6288 (as 1986), XC-2 pedals 4015, New Winner
  6-speed 2238, Perfect 5 / 6 2245 / 7813. MKS Esquartz -> 3858 (auto hit
  the 1983 Esquartz 107), Esquartz 102 3859, Silvan Road 3865. SR CT-P5E ->
  5857 (as 1986; superseded 2026-11-16: 11316 SR CT-P5E), Custom P6 5861, Royal-2 8230. Araya 20A / 7X / 7XN.
  Nitto Technomic-Aero -> 8563 Technomic (auto; no aero row).
- Left unlinked: New Superbe front / rear and Superbe PRO shifter (Superbe
  II vs Superbe Pro, 1984 name ambiguous); Cyclone Mark-2 and Mountech
  fronts (two rows each); Dura-Ace EX front, Campagnolo / Dura-Ace EX /
  top-mount / VX / DL-72 / Deore XT-106 shifters; plain Dura-Ace 52x42
  crank (EX vs 7400 in 1984); New 600-EX brakes (49 vs 57 reach); Pro-Compe
  6-speed and UG clusters; 600-UG chains; SunTour Sealed Bearing hubs;
  Sugino TAT / TGT, SR SCC-100 / CRC-100 / CXC-300 / CXC-2300 / CTC-5DX /
  CTC-5SD2 / SNS-5SG cranks; Dia-Compe DC-980 / DC-981 / GX-500N / DC-730,
  NGC-200 / 200H, PN-157 / 161 / 280 / 281, 165 levers; Araya 16A3 / 18;
  SR P5 / P5B / P6B posts; Tange Levin Sealed / Tange-ST; SR
  Randonneur / Custom / MTB bars, Nitto B-902; MKS AR-Road /
  AR-Road 2 / PT-7, SR SP-513; Ariake saddles (no rows). CR-2 / Model-33
  linked 2026-11-16 after the MKS rows were widened (see mks.md).
- Regression: all 89 other CSVs regenerate byte-identical.

## 1983 Miyata — loaded (2026-11-15, source 406)

- CSV: `bike_specs/1983_miyata_spec.csv` (scratchpad `build_miyata83.js`,
  not kept). Review SQL prepends fifteen guarded date fixes: year_from
  1984 -> 1983 for 660 Dia-Compe 980, 2654 FD-2900 / 4771 RD-4600 Trimec,
  8087 Dia-Compe AC500, 8873 Dia-Compe 164G; year_to -> 1983 for 8983
  Pro-Am 75-1, 1735 SR AEROX 5LA, 1200 Uniglide 600EX, 8250 SR CT-5LA-EL,
  3926 SR SP-152 (was 1980), 1757 Super Apex-5TG, 2910 SR RND, 8252 SR
  CT-5TG, 8200 SR CTC-5DRG2, 6283 SunTour LD-1000 DLW.
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf
  (20 pp). One spec strip at the foot of each model page, pp. 5-18 (one
  model per page, order from the p. 4 "1983 Miyata Model Line" table).
  Back cover: "Imported by: MIYATA BICYCLE OF AMERICA, INC., 2526 W. Pratt
  Blvd, Elk Grove, ILL"; "Printed in Japan APR. 1983" -> country US.
- Fourteen bikes, Type from the p. 4 series: Professional Racing (Aero /
  Team / Pro Miyata, 1200), Semi-Pro (912, 710, 310), Grand Touring (1000,
  610, 210 -> "Touring"), All-Round Sports (110, 100, 90 -> "Sports"),
  Mountain Bike (Ridge Runner -> "Mountain"). No out-of-scope models.
- Cell splits: "Handle" -> Handlebars + Stem ("X w/Y stem"); "Saddle" cell
  -> Saddle + Seat Post ("w/... pillar"); "Derailleurs" -> front / rear /
  shifter; "Brakes" -> Brakes + Brake Levers. No spoke row printed.
- Repairs: Pro Miyata "Supberbe Pro" -> Superbe Pro, "Esquarts" ->
  Esquartz. The 610 strip is cut at the page's left edge; text layer and
  visible fragments give "SR CT-5TG", "x 47 x 32 teeth" and sizes
  "-1/2", 21" / ", 25"", written as SR CT-5TG 52 x 47 x 32 teeth and
  19-1/2", 21", 23", 25" (the 52 and 23" inferred from the 1982 610 and
  the series pattern; flag if exactness matters).
- Overrides (bike-scoped, 1983 only): Aero Miyata Dura-Ace AX (auto RD
  4507 / BR 995 / bar 2917; FC 1826, PD 3973, FH-7370 3567, EX cassette
  1210, CN-7100 7472). Team Miyata EX (auto RD 4509 / BR 997 / HP 3105;
  FH-7260 3569, HS-7300 stem 6678, AX crank / pedals); EX front forced
  null (band vs brazed, as 1981-82). Pro Miyata Superbe Pro (auto FD 2652
  / RD 4766), AGC-300 686 / AGC250 279, Aero Mighty 1925, Esquartz 3858;
  bare "SUNTOUR SUPERBE" hub forced null (auto hit generic row ending
  1980; no flange given). 1200: Cyclone M2 rear 4742, NGC-400 694, Pro-Am
  8983, AEROX 5LA 1735, Esquartz 102 3859. 912: 600EX Arabesque 2480 /
  4468, cassette 1200, hub 3540, Royal-II 8230 (as 1982). 710: BL 2622 /
  BL-GT 4731, 500G 9106. 310: A-105 = 105 Golden Arrow (2466 / 4452 /
  6132), AC-500 -> 8087, SP-152 3926. 110: Trimec FD-2900 2654 / RD-4600
  4771. Others: Cyclone M2GT 4743, ARX GT 4729, PDL-M 6264, LD-1000 6283,
  Thumb shifter 6307, Dia-Compe 960 8096 / 980 660, 164 -> 8873, Perfect
  PT5S -> 2245 (PT6S -> 7813 cleared 2026-12-04), SR CT-5LAEL / CT-5TG / CTC-5DRG2 / CTC-5DX /
  Super-Apex 5TG, RND 2910, CT-P6 / CT-P6C 5861, Araya-5 9543. "DIA-COMPE
  610" forced null (auto 656 vs Gran Compe 689, as 1979-82). The 710 500G
  key gained a plain 9106 fallback so 1985 Bianchi keeps its auto link.
- Left unlinked: Team Miyata shifter (none printed); Dura-Ace AX posts and
  AX top-mount shifter; SunTour top-mount, Superbe, VX, UB10 (8057 ends
  1982, 6288 starts 1984), Trimec top-mount shifters; Cyclone M2 front;
  Superbe-Tech front and Mount-Tech rears (several rows); plain WINNER and
  Pro-Compe clusters; 600EX-LD 52x42 (gearing conflict); 600UG / KEC / DID
  Lanner / Suntour-Z chains (except Dura-Ace UG); NGC-200 / 200H, 144G /
  161 / 165 / 280 levers; Dia-Compe 500; SR CT-P5 / P5A / P5B / P6B posts;
  SR CTC-5SD2 (row is 5SD2AH); Sugino TAT; RH-4600 hub; MKS AR Road /
  CR-2 / 33, SunTour Oval Black pedals; Ariake saddles; SR / CT / Royal /
  AEROX stems; Nitto B92 bars (no rows).
- Regression: all 91 other CSVs regenerate byte-identical.

### 1982 and 1983 912 rear assemblies

The April 1983 US 912 specification names 600-EX hubs, a 600EX-LD crankset and a silver 600UG 13–24T cluster. Shimano's contemporary system chart assigns the FH-62xx Freehubs to 600 EX and lists conventional hubs and threaded freewheels under plain 600. This identifies the cassette family on the 1983 build. Shimano lists two six-speed silver EX options, the small-flange FH-6261 and large-flange FH-6263. Miyata's photograph leaves the rear flange obscured. A legible model code or a published view of the rear flange would distinguish them. [1983 Miyata 912, printed p. 7](https://ebykr.com/wp-content/uploads/2026/11/ebykr-miyata-catalogue-1983-p09-scaled.webp) · [April 1983 imprint](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=20) · [Shimano system chart, p. 39](https://ebykr.com/wp-content/uploads/2026/11/ebykr-shimano-catalog-1982-p40.webp) · [Shimano 600 EX hub variants, p. 24](https://ebykr.com/wp-content/uploads/2026/11/ebykr-shimano-catalog-1982-p25.webp).

The 1982 table gives small-flange Shimano 600 quick-release hubs and a silver 600 UG cluster with 13/15/17/19/21/24 teeth. Shimano offered a silver threaded six-speed MF-6161 (7474), while Miyata expressly listed a Freehub with this same tooth sequence on the 1981 912. The 1982 wording and mounted-wheel photo leave the attachment unresolved. A coded build sheet or a published view of the bare rear mount would justify revisiting the two links. [1982 Miyata table, p. 14](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf#page=14) · [1982 portrait, p. 6](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf#page=6) · [1981 Miyata table, p. 10](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1981%20Miyata%20Catalog.pdf#page=10) · [Shimano 600 freewheels](https://ebykr.com/wp-content/uploads/2026/11/ebykr-shimano-catalog-1982-p31.webp).

Applied 6 December 2026. The 1982 cluster 20909 (formerly 1200) and hub 20917 (formerly 3540) are unlinked. The 1983 cluster 21851 retains cassette family 1200 and moved from Freewheel (36) to Cassette (48). Hub 21859 lost the small-flange link 3540. Both cluster rows now use the printed raw heading `Cluster` in place of `Freewheel`. The 1982 cluster keeps its existing display label (36). All four rows retain their original IDs, values and catalogue sources (403 and 406). The generator reproduces the changes.

Readback confirmed all four rows and the 1981 control 20678. Replay affected zero rows. The generator agreed on all 524 specs in the two editions. The comparison across 120 catalogues retained its 14 pre-existing differences. The integrity report found zero errors and all 14 tests passed.

### Team Miyata rear spacing and cassette classification — 2026-12-06

The 1983 Team Miyata table, printed p. 4 (scan 6), pairs a Dura-Ace EX Freehub with gold 13–22T Uniglide sprockets. The Team Miyata frame-set chart in the same edition (scan 19) gives 100 mm front and **126 mm rear** over-locknut dimensions. Shimano's 1981 hub table gives the five-speed FH-7250 (**3568**) at 120 mm and the six-speed FH-7260 (**3569**) at 120 or 126 mm. This settles the old five-versus-six-speed question for the two candidates. Shimano also lists a 126 mm six-speed FH-7261 (**3571**) with stepped Direction flanges. Both Shimano catalogues list the Direction version with gold sprockets, and the 1983 drive-side view leaves the flange and spoke-head pattern indistinct. A published view showing the conventional or Direction flange would verify the exact hub. At this review, **21800** still linked provisionally to **3569**. The [7 December fitment decision](#us-team-90-912-and-sport-10-fitment-decisions--2026-12-07) cleared that assignment. [Model page](https://ebykr.com/wp-content/uploads/2026/11/ebykr-miyata-catalogue-1983-p06-scaled.webp) · [Frame chart](https://ebykr.com/wp-content/uploads/2026/11/ebykr-miyata-catalogue-1983-p19-scaled.webp) · [Shimano FH-7250/7260, PDF p. 25](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=25) · [Shimano FH-7261, PDF p. 23](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=23) · [Shimano Direction fitting sheet](https://si.shimano.com/ja/pdfs/si/M-15/SI-M-15-000-00-JPN.pdf#page=1).

The 1981 and 1982 Team Miyata specification tables expressly list Dura-Ace EX Freehub sprockets and give six tooth counts. The 1983 table identifies the hub as a Dura-Ace EX Freehub, and the 1984 table gives a six-speed Dura-Ace EX Uniglide cassette explicitly. All four tables use the heading `Cluster`. [1981, PDF p. 10](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1981%20Miyata%20Catalog.pdf#page=10) · [1982, PDF p. 13](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf#page=13) · [1984, PDF p. 24](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2084.pdf#page=24).

**Applied and validated on approval.** Specs **20636**, **20846**, **21793** and **21098**, from sources **402**, **403**, **406** and **404** respectively, changed from display label **36** (Freewheel) and raw label `Freewheel` to **48** (Cassette) and `Cluster`. All retain the spec IDs, printed values, sources and Dura-Ace EX cassette-family link **1210**, whose description records a separate 13–23T specimen. The existing CSVs use Freewheel, and the generator corrects the label for the exact model, file and cluster wording.

The update changed four rows and replay changed zero. Database readback and the local `/bikedetail` responses verified one linked Cassette per bike. Across 118 loaded catalogues and 24,877 specs, the generator comparison matched the baseline, including the same 15 existing proposed link removals. The integrity check found zero errors and cleared exactly four Freewheel-label review flags. All 14 test suites passed. To reverse, verify the current labels, printed values, component and source IDs before restoring label 36 and raw label `Freewheel`, then revert the four rules in the generator.

### US Team, 90, 912 and Sport 10 fitment decisions — 2026-12-07

| Bike and spec | Catalogue evidence and link decision |
| --- | --- |
| 1983 Team Miyata hub, **21800** | Printed p. 4 names the Dura-Ace EX Freehub and gold 13–22T cluster. The rear dropout, chain and sprockets obscure the drive-side flange. The frame chart's 126 mm spacing fits both the conventional FH-7260 and the stepped Direction FH-7261. Cleared the provisional link to **3569**. The six-speed cassette-family identification stands. [Miyata, printed p. 4](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=6) · [Shimano flange and spacing comparison](#team-miyata-rear-spacing-and-cassette-classification--2026-12-06). |
| 1983 Model 90 brake lever, **22017** | Printed p. 15 pictures the drop-bar 90 and the Northroad-bar 90M above one table. The table specifies a hooded 164. The drop-bar photograph leaves the main blade face indistinct, and the 90M has a different control layout. Cleared **8873**, which specifically describes the 161G main lever plus 166 extension. [Miyata, printed p. 15](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=17) · [Dia-Compe lever comparison](#90-brake-lever-164-and-164g-evidence--2026-12-04). |
| 1986 912 brakes, **18812** | The 912 portrait and headset inset on p. 7 leave the caliper code unreadable. The p. 22 brake entry gives Shimano New 600 EX. Keep the catalogue text with an explicit unlinked generator decision for this bike and year. The visible pivot hardware is shared by BR-6207 and BR-6208. [Miyata model page](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=7) · [Specification table](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=22) · [Caliper hardware](#912-original-part-photo-follow-up--2026-12-01). |
| 1986 Sport 10 freewheel, **19113** | Miyata p. 23 names the Perfect six-speed, 14–28T. SunTour No. 61 p. 19 uses the same product heading for PN-6000 and PS-6000, both covered by **7813**. On that same page SunTour calls US-6500 “Perfect Type Ultra-6.” No. 63 p. 19 again lists PN and PS under Perfect 6-Speed. Retain **7813** at the printed family level. The exact body and sprocket finish remain unspecified. This decision supplies no cross-reference for the four bikes that print a PT code. [Miyata, p. 23](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=23) · [SunTour No. 61, p. 19](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_no_61_-_page_19_main_image.jpg) · [SunTour No. 63, p. 19](https://cyclespeugeot.web.fc2.com/catalog/suntour85/1985suntour12.jpg). |

These decisions supersede the provisional hub and lever assignments and close the uncoded Sport 10 and 912 reviews. A published build sheet or a photograph in a catalogue, advertisement or magazine review showing the distinguishing feature would justify revisiting an exact fitment.

The generator preview proposed exactly the two removals on 21800 and 22017. The guarded update applied both, preserving source 406 and the printed values. Readback also confirmed the two 1986 decisions under source 349 and the four PT-coded NULLs. Replay affected zero rows. Across 121 catalogues and 25,363 specs, the final comparison reproduced the 14 pre-existing differences. The quality report found zero errors and all 14 test suites passed. For restoration, check subsequent evidence and current values before restoring 21800 to 3569 or 22017 to 8873 and changing their matching rules.

### SC-713 handlebar fitments — 2026-12-07

The US 1983 handlebar tables for the 110 and 100 name SR SC-713. The Canadian 1984 table lists SC-713 Steel for the 100, 90 and Sport-10. These match the existing SR Special, component **7893**. Set 1983 specs **21981 / 22001** and 1984 specs **21366 / 21387 / 21408** from NULL to 7893. The 1983 Model 90 table specifies a different bend for the mixte, so **22021** retains both printed fitments and a NULL link. [1983 tables, PDF pp. 15–17](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=15) · [1984 table, PDF p. 25](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2084.pdf#page=25) · [SR model and dates](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#sc-713-special-handlebar--2026-12-07).

Readback confirmed the five links, the compound NULL and the 1980–1986 range on 7893. Replay affected zero rows. Across 120 catalogues the preview gained just those five links. After loading, only the 14 pre-existing differences remained. The integrity report returned zero errors.

### 90 brake lever 164 and 164G evidence — 2026-12-04

- The US Model 90 table pairs Dia-Compe 500 calipers with a hooded 164 lever. The blue drop-bar 90 portrait shows a hood and appears to show an auxiliary blade. The side view leaves the main blade's drillings and any code unreadable. [Miyata 1983, printed p. 15](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=17).
- Bridgestone's 1982 table specifies a Dia-Compe 164 with safety lever and quick release. Its 1985 junior Model 90 page repeats those details and shows an exposed metal bracket in the captioned 164 close-up. The 164 designation therefore also appears on an unhooded assembly. [Bridgestone 1982, PDF p. 15](https://www.sheldonbrown.com/bridgestone/1982/1982%20Bridgestone%20Bicycles%20catalog.pdf#page=15) · [Bridgestone 1985, p. 14](https://ebykr.com/wp-content/uploads/2026/11/ebykr-bridgestone-catalogue-1985-p14-scaled.webp).
- Dia-Compe identifies 164G as the hooded, drilled Compe-G 161G main lever with a 166 extension blade, listed at 140 g. The same catalogue shows the plain 161 with a smooth blade and exposed bracket. Quick release and an extension alone do not identify the hooded Compe-G assembly. [Dia-Compe 1986, Compe-G p. 13](https://cyclespeugeot.web.fc2.com/catalog/yoshigai86/1986dc_16.jpg) · [standard levers p. 14](https://cyclespeugeot.web.fc2.com/catalog/yoshigai86/1986dc_17.jpg) · [extension levers p. 16](https://cyclespeugeot.web.fc2.com/catalog/yoshigai86/1986dc_19.jpg).
- At the 4 December review, spec **22017** read `DIA-COMPE 164 hooded lever` (source 406) and linked to **8873**, the 164G record (source 209). The evidence supports that candidate, with exact identity pending a parts cross-reference or a published close-up of the 90's main blade or markings. The [7 December fitment decision](#us-team-90-912-and-sport-10-fitment-decisions--2026-12-07) subsequently cleared that link.

### PT6S and PT-6000 freewheel evidence — 2026-12-04

- Miyata's 1983 tables print **PT6S** on the 110 (**21970**) and 90 (**22010**) at 14–28T, and on the 100 (**21990**) at 14–32T. Univega's 1984 p. 11 prints **PT-6000** at 14–28T for the Sportour and Viva Sport. Its p. 22 prints PT-6000 at 14–32T for the Nuovo Sport and Supra Sport. Both ranges support a possible PT6S abbreviation but leave a maker cross-reference open. Bridgestone's 1986 p. 14 independently calls its silver 14–28T unit **PT-6S**. [Miyata 1983, PDF pp. 15–17](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=15) · [Univega 1984, p. 11](https://univegacatalogs.wordpress.com/wp-content/uploads/2014/12/1984-univega-catalog.pdf#page=11) · [Univega p. 22](https://univegacatalogs.wordpress.com/wp-content/uploads/2014/12/1984-univega-catalog.pdf#page=22) · [Bridgestone 1986](https://ebykr.com/library/bridgestone-bicycle-catalogue-1986/).
- The 1987 Miyata foldout uses **PT-6000** for the Terra Runner (**22310**) and **PN-6000** for the Triton (**22522**), both brown six-speed 14–30T. It also prints PN-6000 at 14–28T on the Street Winder (**22397**). The original images confirm both spellings. Finish, cog count and range therefore cannot resolve the code. [Miyata 1987, PDF pp. 27–28](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=27).
- SunTour No. 61 p. 19 names two Perfect six-speeds. **PN-6000** is specified for 124 mm locknut spacing with brown sprockets. **PS-6000** is specified for 126 mm with brown sprockets and a black smallest sprocket. No. 63 p. 19 also lists PN-6000 and PS-6000. These two pages provide no PT-6000 equivalence. The 1986 US Sport 10 table confirms Perfect six-speed 14–28T as transcribed for **19113**, with no model code or finish. [SunTour No. 61, p. 19](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_no_61_-_page_19.html) · [SunTour No. 63, pp. 19–20](https://cyclespeugeot.web.fc2.com/catalog/suntour85/1985suntour12.jpg) · [Miyata 1986, PDF p. 23](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=23).
- Live readback confirmed all four PT-coded specs and the Sport 10 link to **7813**, whose title and description cover PN-6000/PS-6000. The matcher explicitly assigns the four PT-coded links and has a broader 1986 Perfect override. No component row names PT-6000. The proposed correction is to clear the four PT-coded links and scope the matching overrides to those bikes, pending a supported component identity. The Sport 10 remains a separate uncoded fitment question. The two explicitly PN-6000 Miyata links support 7813. This review made no DB, CSV or generator changes.
- **Applied 2026-12-04:** cleared the links from specs **21970**, **21990**, **22010** and **22310** to **7813** (guarded on the old link and value text; readback NULL). The generator overrides `suntour pt6s 14 28 teeth`, `suntour pt6s 14 32 teeth` and `suntour pt 6000 brown 6 speed 14 30t` are now `null`. SunTour No. 61 uses the PT prefix for its own models: PT-5000 Perfect five-speed (**2245**, which keeps the 210's PT5S link **21950**), PT-6100 CAP (**7815**), PT-6200 Trimec (**7814**) and PT-6300 XC (**2250**). It prints no PT-6000. PT6S/PT-6000 may therefore be a separate Perfect six-speed code, not an alias of PN-6000/PS-6000. A web search for SunTour PT-6000 found no listing. The PN-6000 links **22397**/**22522** and the uncoded Sport 10 link **19113** are unchanged. Restore by setting the four specs back to 7813 if a SunTour or dealer reference equates the codes.
- **2026-12-06 check of earlier SunTour editions:** No. 59 (October 1981), [p. 17](https://www.disraeligears.co.uk/site/00_main_images/suntour_catalog_no_59_-_page_17_main_image.jpg), lists `PERFECT 5-SPEED Model: PT-5000` and `PERFECT 6-SPEED Model: PN-6000` for 124 mm hubs with Z chain. The Japanese No. 60 (1982) freewheel spread, [`suntour82_10.jpg`](http://cyclespeugeot.web.fc2.com/catalog/suntour82/suntour82_10.jpg), shows the same two Perfect entries at 400 px. Neither prints PT-6000, so SunTour editions No. 59 to No. 63 give no maker listing for the code.
- **2026-12-07 fitment recheck:** The 1985 Bridgestone 500 table prints a silver PT-6S at 14–32T, corroborating the code and range in Miyata spec **21990**. The 1988 Bridgestone catalogue still uses PT-6S, including a silver 14–28T T-700 fitment. Rodriguez’s period touring-bike comparison also uses PT-6S for three 14–32T builds. These sources corroborate the short code independently of Miyata. The cited fitment tables give no component cross-reference to PN-6000 or PS-6000. Live specs **21970**, **21990**, **22010** and **22310** remain unlinked and the three corresponding generator overrides still return NULL. Explicit PN-6000 specs **22397** and **22522** still link to **7813**. Keep the PT wording and reopen the link decision if a SunTour or dealer component listing identifies the parts across those codes or supports a separate PT record. [Bridgestone 1985, scan p. 8](https://ebykr.com/library/bridgestone-bicycle-catalogue-1985/#p8) · [Bridgestone 1988, scan p. 24](https://ebykr.com/library/bridgestone-bicycle-catalogue-1988/#p24) · [Rodriguez touring-bike comparison, PDF p. 2](https://www.rodbikes.com/archives/older/pre-2003/03_1983_news.pdf#page=2).

## 1982 Miyata — loaded (2026-11-14, source 403)

- CSV: `bike_specs/1982_miyata_spec.csv` (scratchpad `build_miyata82.js`,
  not kept). Review SQL prepends eleven guarded date fixes: year_from ->
  1982 for 686 Dia-Compe AGC300 (was 1984) and 3859 MKS Esquartz 102 (was
  1984); year_to -> 1982 for 3150 Tange Ritzy, 6690 Sugino HP-GL, 1735 SR
  AEC-100 AEROX (AE-5LA), 8250 SR CT-5LA-EL, 8252 SR CT-5TG (all were
  1980), 8251 SR CT-5RG, 1200 Uniglide 600EX, 8983 SunShine Pro-Am 75-1,
  8985 Gyromaster 78-1 (all were 1981).
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf
  (16 pp, photo scan with a usable OCR text layer). Spec tables pp. 13-15
  ("Technical Specifications 1982 Models"), transcribed from the text layer
  and checked cell by cell against 160 dpi crops. US edition: warranty
  p. 16 names TOYODA AMERICA, INC., New York / Chicago / Los Angeles.
- Twelve bikes, Type from the series headings: Professional Racing (Aero
  Miyata, Team Miyata, Pro Miyata, 1200 -> "Racing"), Semi-Pro (912, 710,
  310), Grand Touring (1000, 610 -> "Touring"), All-Round Sports (210,
  110SP, 110 -> "Sports"). Ladies' 310S / 210M / 110L stay in Frame Size
  cells. Skipped: Commuter / Commuter-L (3-speed city).
- Repairs: Aero Miyata key wrenches "(3, 4, 5, 5, 6mm)" -> (3, 4, 5, 6mm);
  Team "ovel" -> oval, "Dra-Ace" -> Dura-Ace; 1000 chain "2/32" -> 3/32"
  (same typo as 1981). 912 "SHIMANO SF ends" kept as printed.
- Overrides (bike-scoped, 1982 only): Dura-Ace AX on Aero Miyata (RD 4507,
  Parapull 995, levers 438, FH-7370 3567, HD-7300 2917, FC 1826, PD 3973,
  HS 6678); Team keeps EX RD 4509 / brakes 997 / levers 439 / HP 3105 with
  AX crank / pedals / stem. Pro Miyata: Superbe Pro (auto FD 2652, RD 4766),
  Superbe small-flange hub -> RH-1000 8262 (the auto 3614 generic ends
  1980), AGC300 686 / AGC250 279, Sugino Aero Mighty 1925, HP-GL 6690, MKS
  Esquartz 3858, Tange Ritzy 3150. 1200: Cyclone Mark 2 rear -> RD-3500
  4742, SR AEROX 5LA -> 1735, Esquartz 102 3859, Pro-Am 75-1 8983, NGC400
  694. 1000 Cyclone Mark 2 GT -> RD-3700 4743. SunTour BL front -> FD-1900
  2622, BL-GT -> RD-3300 4731, New Winner 6-cog -> NW-6000 2238. SR Custom
  5LA-EL 8250 / 5RG 8251 / 5TG 8252. MKS Sylvan Road -> 2021 3865 (also
  added for the 1981 912 / 1000 "Silvan Road", ranged 1981: back-fill only).
- Left unlinked: Dura-Ace AX / EX front derailleurs (band / braze /
  oval-tube variants); AX topmount and EX / SunTour top-mount / BL /
  Superbe shifters (clamp vs brazed rows); Cyclone Mark 2 front (FD-2300 vs
  FD-2400); bare SunTour "WINNER" clusters; 912 600 EX-LD 52x42 (gearing
  conflict as 1979-80); Dura-Ace AX / 600AX / CT-P5A / Custom P5 posts;
  Dura-Ace EX hub; NGC 200 / 200H, #144 / #144G / #165 levers; SR CTC 5DX /
  Silstar 5DX C cranks (several CTC rows); DID Lanner chains, Ariake 80N-DX
  / 77xx saddles, MKS AR Road / CR-2, SR AEROX / Royal
  KM / Custom / Silver Win stems, KD-4L bars (no rows).
- Regression: all 87 other CSVs regenerate byte-identical except 1981
  Miyata, which gains exactly the two Sylvan Road back-fills.

## 1981 Miyata — loaded (2026-11-14, source 402; 70 -> 72 links after the 1982 Sylvan Road back-fill)

- CSV: `bike_specs/1981_miyata_spec.csv` (scratchpad `build_miyata81.js`,
  not kept). Review SQL prepends six guarded date fixes: year_to 1980 ->
  1981 for 8055 PDL-S, 1200 Uniglide 600EX cassette, 3925 SR SP-150, 8251
  SR CT-5RG; year_from 1982 -> 1981 for 8243 SR SP-450 and 8230 SR RY2
  Royal 2 (printed "SR Royal II").
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1981%20Miyata%20Catalog.pdf
  (12 pp, real photo scan). Spec table "Technical Specifications 1981
  Models" across pp. 10-11; p. 9 is frame-set geometry (framesets out of
  scope); pp. 2-8 model prose with series headings. US edition: warranty
  (p. 12) names Toyoda and "some states"; CPSC reflectors throughout. A
  Canadian representative's business card (Willowdale, Ontario) is pasted
  over the back-page address block; printed text is the US edition.
- Nine bikes, Type from the series headings: Professional (Team Miyata,
  Pro Miyata -> "Racing"), Semi-Pro (912, 710, 310 -> "Semi-Pro"), Touring
  (1000, 610), All-Round Sports (210, 110 -> "Sports"). Ladies' 310S
  (stagger), 210M (mixte) and 110L kept in the men's rows' Frame Size cells.
  Skipped: Commuter / Commuter-L (Shimano 3-speed hub, racks, fenders,
  chain case, dynamo: city).
- Repairs: 310 column is cut by the page edge / gutter on p. 10. Visible
  prefixes completed from the 210 / 610 / 710 wording and the text layer
  (sizes 23" / 25", "Cr-Mo tubing, cutway lugs", PDL-M shifter, Pro-Compe
  14-17-20-24-28, rest of hubs / saddle / brakes text); the 310 crank teeth
  are lost, so the cell omits them. 310 colours may be incomplete. 1000
  chain "1/2" x 2/32"" printed typo -> 3/32". "SUN TOUR VII" kept as
  printed (= Seven).
- Overrides (bike-scoped, 1981 only): Dura-Ace EX RD -> 4509 RD-7200 (the
  auto hit 4508 is the 1984-85 last version); EX headset 3105, side-pull
  997 (the catalogue leaves reach unspecified, see the
  [Dura-Ace EX reach review](../../../ingest-component-catalog/references/known-catalogs/shimano.md#dura-ace-ex-cs-49-and-cs-57-brake-reach-review--2026-11-28)),
  levers 439, cassette 1210; Dura-Ace AX crank
  1826, pedals 3973, stem 6678. Pro Miyata: NGC 400 -> 694, 600 AX crank
  1787 / pedals 3957, 600 EX shifter -> brazed-on 6150 (frame-set page:
  "downtube shifter basement"); 912 600 EX shifter clamp-on 6147 (frame-set
  page: "downtube stop"), LD crank 52x39 originally linked to 7498 FC-6210
  (see [proposed correction](#1980-catalogue-wide-component-link-review--2026-11-30)),
  Royal II stem 8230. 600EX headset 3089, hubs 3540,
  cassette 1200, brakes 969, levers 419. SunTour: VX 2614, VX-S 4775, VGT
  4705, Seven/VII 2641 / 4756, PDL-M / PDL-S / PUB-10 as 1980. SR: Custom
  5RG -> 8251 (also the 610 triple), SI-5DRG-AH 7876, Super-Apex 5TG 1757,
  CTD 7888, RND 2910, AH stem 7902, Custom P6 5861, SP-150 / SP-450.
  Araya 16B 350g -> 4917; Gyro-Master small flange QR -> 8985 78-1.
- Left unlinked: Dura-Ace EX FD (band 2518 vs brazed 2519) and hub (FH-7260
  vs FH-7261); Team Miyata "aerodynamic shifter" (frame-set page says
  Dura-Ace AX; A/B brazed types); Dura-Ace AX / 600 AX seat posts (several
  types); SR Custom P5 (5857 / 5858); Cyclone front; Pro-Compe / Perfect
  clusters; 600 UG chains (kept consistent with 1979-80); NGC 200H levers,
  MKS Silvan Road, SR SP-350, Silstar 5DX AH / 5DX C, Silver
  Win AH, KD-4L, Ariake 77xx saddles, KKT RT-E1 (no rows); Dia-Compe 610 /
  500 / 730; 600 EX stem (no HS-6200 row).
- Regression: all 87 other CSVs regenerate byte-identical.

## 1980 Miyata — loaded (2026-11-14, source 401)

- CSV: `bike_specs/1980_miyata_spec.csv` (built by scratchpad
  `build_miyata80.js`, not kept). Review SQL prepends one guarded date fix:
  8055 SunTour PDL-S year_to 1979 -> 1980.
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1980%20Miyata%20Catalog.pdf
  (9 pp). Spec chart "'80 Model Specification" on PDF p. 9; pp. 1-8 are
  image-only model pages. Footer "Distributed by TOYODA AMERICA, INC. New
  York, Chicago, Los Angeles" -> country US. The chart is an OCR
  re-render (visible glyphs are OCR text over a blank background), so
  misreads were corrected from context and the 1979 chart: GT-PS/CT-PS ->
  CT-P5, AND -> RND, SORG/SOR -> 5DRG, SOX -> 5DX, AT-El/RT-Et -> RT-E1,
  Apex-1\H -> Apex-AH, GYAO-MASTEA -> GYRO-MASTER, #960 / #610 / #730.
  Handwritten prices on the scan ignored.
- Eight bikes: 1000 (Touring), 912 (Racing), 710 / 610 / 310 / 210 / 110 /
  110L (Sports, as 1979). 110L is the 19-1/2" loop-frame ladies' version of
  the 110 (touring levers, mudguards, full SunTour Seven group): kept per
  the ladies'/mixte rule. 310's 19-1/2" Mixte stays in its Frame Size cell.
  Gearing was left empty on the chart-only transcription.
- Uncertain readings: 912 pedals print "; K T -TP Alloy" -> transcribed
  "KKT TP Alloy", unlinked (candidate 3775 KKT T.P. Top Run, 1970-81, not
  confirmed). 710 tyres "27" x 1A" with 100 lbs -> written 27" x 1" (the
  1979 100-lb size); tyre is unlinked MYT anyway.
- Overrides (all bike-scoped, 1980 only): 1979 choices carried forward
  (600EX Arabesque 2480 / 4468 / 6147 / 969 / 3540 / cassette 1200; Seven FD
  2641; PDL-M 6264, PUB-10 7796, UB-10 8057, PDL-S 8055; 500G 9106; 960
  8096; 5DRG-AH 7876; Super Apex-5TG 1757; Jaguar II 5234; CTD 7888; RND
  2910; SR-AH 7902; Apex-AH 7901; Quill-2K 3863; SP-300 3931). New for
  1980: bare "VGT" -> 4705 RD-1500 (the global 4695 is the 1971-73 4900);
  Seven rear -> 4756 RD-1900 (the 1976-79 4755 no longer overlaps); VXS ->
  4775 RD-2500 VX (S).
- Initially left unlinked, before the [subsequent review](#1980-catalogue-wide-component-link-review--2026-11-30):
  Cyclone front (four 3704 / FD-1300 rows cover 1980);
  Pro-Compe / Perfect clusters, 600EXLD 52x42, 5DX-AH / 5DXC cranks,
  CT-P5 (5857 and 5858
  both cover 1980); Dia-Compe 610 (656 vs GC610 689), #500, #730 (no
  period row); RY-KM, S-WIN stems,
  KD-4L / KE-36 bars, MKS QR-K1, KKT pedals, Ariake 77-17, generic hubs.
- Regression: all 86 other CSVs regenerate byte-identical.

## 1980 catalogue-wide component link review — 2026-11-30

Review baseline **168 specs, 62 linked, eight complete bikes** in US
source 401. The [January 1980 Miyata scan](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1980%20Miyata%20Catalog.pdf)
has model descriptions and photos on PDF pp. 2–6, framesets on p. 7,
the dated US distributor page on p. 8 and the OCR-reconstructed chart on p. 9.
The 310M shares the 310 table column. Catalogue, bike and spec provenance
agree. The live generator comparison matched all 168 spec identities and
links, with zero current component date conflicts in this edition.

### Supported links to existing components

| Bike and spec | Applied component | Evidence |
| --- | --- | --- |
| 1000 cluster 20468 | 2242 SunTour PC-5000, Pro-Compe five-speed | Miyata p. 2 specifies a five-speed cluster and 15 total gears. Page 9 gives gold Pro-Compe 14–28T. [SunTour April 1979, printed p. 31](https://ebykr.com/library/suntour-1979-catalog/) lists that ratio and finish for PC-5000. |
| 912 rims 20494 | 4922 Araya 20A | Miyata p. 3 names the maker and model and shows the Araya decal. Page 9 gives 700C alloy. [Araya maker catalogue review](../../../ingest-component-catalog/references/known-catalogs/araya.md#araya-rim-catalogue-4-images-1978-reminiscence-part-31--data_source-id-215) confirms 700C in the early line. The Miyata photo distinguishes the rim from Ukai 20A 5192. |
| 912 crank 20491 | 1793 Shimano GC-400 / FC-6200, 600EX Arabesque, after correcting the LD title | The 52/42T, 170 mm and LD designation are compatible. [Shimano 1981 printed p. 25](https://www.goatsurfer.com/assets/Shimano_1981.pdf) calls FC-6200 LD and FC-6210 MD. [Shimano's FC-6200 parts sheet](https://si.shimano.com/en/pdfs/ev/FC-6200-0329/EV-FC-6200-0329G.pdf) confirms LD and lists both rings and arm length. See the cross-edition implications below. |
| 912 pedals 20492 | 3775 KKT T.P. Top Run | The damaged p. 9 cell retains the TP code and alloy. [Palo Alto 1976, p. 19](https://ebykr.com/library/palo-alto-bicycle-shop-1976-catalog/) expands T.P. to Top Run. [Bike Warehouse 1980, p. 14](https://ebykr.com/library/bike-warehouse-1980-catalog/) lists the alloy-cage version. The photo shows the road pedal and clip assembly. No exact finish is claimed. |
| 912 brake levers 20496 | 419 Shimano MB-230 / BL-6200, 600EX | Page 9 gives Shimano 600EX with hooded rubber-covered levers and the p. 3 photo shows the period drilled levers. Shimano 600EX listings identify this group lever. [Shimano 1978/79 supplement](https://www.goatsurfer.com/assets/Shimano_1978.pdf), [Shimano 1982 catalogue](https://ebykr.com/library/shimano-catalog-1982/) |
| 610 and 210 brakes 20537 / 20579 | 656 Dia-Compe 610 centre-pull | Both cells give plain Dia-Compe 610 and centre-pull. The 210 photo shows centre-pulls and Miyata's 1982 chart again gives plain 610 on the 210. The code and brand favor the standard 610 over the separately marketed Gran Compe GC610 689. [Miyata 1982, p. 15](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf) |

### Provisional existing-component links

- **1000 seatpost 20479 → 5858**, early Sakae Custom-P5. The same 1000 and
  specification used 5858 in 1979. The 1980 chart attests the model name,
  and the photo is consistent with the earlier setup. Both 5857 and 5858
  cover 1980, and the photo gives no variant mark. The 912's bare CT-P5
  20500 lacks that same-model carryover. The 710's 20521 adds black
  anodizing, which the silver-looking p. 4 photo does not verify. Keep those
  two seatposts unlinked pending evidence for the variant.
- **710 hubs 20518 → 3602**, Sunshine/Sansin low-flange alloy QR family.
  Page 9 names both-end QR and low flanges, and p. 4 confirms both wheels
  release. The 1979 710 uses the same description and provisional family
  link. The catalogue gives no series code, drilling or hub spacing.
  [Sansin catalogue evidence](../../../ingest-component-catalog/references/known-catalogs/sansin.md)

### Source-backed data corrections and cross-edition finding

- **912 cluster 20489** now uses existing **Cassette** label 48 and raw
  heading `Cluster`, per p. 9's six-speed 600EX Freehub spec. The old
  label was Freewheel 36 with raw heading `Freewheel`. The stored value
  and component link 1200 were preserved.
- **1000 gearing 26881** is the source-401 `15-speed` claim from explicit
  p. 2 prose, carried in the maintained 1980 Miyata CSV's Gearing column.
- Updated **1793** GC-400 / FC-6200 **MD → LD** and **7498** GC-410 /
  FC-6210 **LD → MD** in the existing titles and descriptions, and
  appended the correct type to each search string. Shimano's 1981
  catalogue confirms the corrected labels. The 1978/79 supplement matches
  GC-400 to 52/42T and 170 mm and GC-410 to the smaller touring ring
  ranges. IDs, source references and dates were preserved. The three
  Motobecane Grand Record 40×52 links to 1793
  match its published gearing. The [approved 912 review](#912-component-link-review--2026-11-30)
  later linked the 1979, 1981, 1982 and 1983 cranks 20324/20680/20911/21853
  to 1793, superseding the earlier apparent LD gearing conflict.
- Retain the 710 chart's 100 lb tyre value as chart-derived. The model prose
  says 90 lb, and the reconstructed size glyph does not establish a revised
  dimension. No manufacturer model link follows from either reading.

### Named component gaps and held links

- Two approved catalogue-backed records resolved three fitments.
  **912 stem 20502 → 12919**, Sakae RY-KM forged alloy, is independently
  printed as SR Royal KM forged alloy with the 912 in the
  [1982 Miyata chart, p. 14](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf).
  **110 and 110L cranks 20596 / 20617 → 12920**, Silstar 5DXC 52/40T, match
  Sakae's dual-ring **SNS-5DXC** in [August 1980 P-5, p. 4](https://www.bikecatalogs.com/download/2235),
  with a riveted double and maker-supported 165 or 170 mm arms. The later
  Custom DX CTC-5DXC2 8205 and Custom A CAC-5DXC3 8206 have different
  codes. Cranks 20533/20575 specify 5DX-AH. P-5's SN-5DX is the closest
  model, with interchangeable rings, but does not explain the AH suffix.
- 310 plain 500 and 110/110L 730 side-pulls stay open at the exact-model
  level. The 310 photo confirms front quick release but has no legible suffix.
  The 110L reconstructed cell reads `U-730`. Neither 730 cell identifies
  the later G or N hardware, and the 1964 Dia-Weinmann 8929 is a mixed
  period record. Keep the prior 1979 component-record exclusion for plain
  500 and MKS QR-K1 intact. The 710 QR-K1 20513 repeats the exact maker
  model for MKS 3003 in Edition 11 p. 4. KKT RT-E1 20555/20576/20597/20618
  still needs the [existing identity evidence](../../../ingest-component-catalog/references/known-catalogs/kkt.md#rt-e1-source-follow-up--2026-11-25-read-only).
- 1000 front 20465 reaches Cyclone FD-1300, but the photo does not determine
  cable-stop and finish versions across 2624/2626/2627/2628. The same bike's
  HKK gold chain 20469 lacks a model or finish crosswalk. The photo shows
  contrasted plates but cannot distinguish the HKK variants. KEC is
  maker/size wording. Pro-Compe 20510/20531/20552 and Perfect
  20573/20594/20615 lack a verified sprocket count. SunTour's five- and
  six-speed tables permit the stated endpoints in both families.
- The 610's Sunshine front large flange and rear small flange do not
  establish the asymmetric rear called Hi/Lo in row 9108. The 310/210
  have mixed front QR and rear nuts. Preserve those distinct hub descriptions
  and the 110/110L generic steel sets. Hold generic hooded, safety and
  touring lever versions and branded-unknown KD-4L / KE-36 handlebars.
  S-WIN-AH and S-WIN60-AH stay under the prior [Kusuki review](../../../ingest-component-catalog/references/known-catalogs/kusuki.md#panasonic-identity-review--2026-11-18-read-only).
- Generic rims, MYT tyres, unmodelled posts, spokes, frame and fork
  descriptions and accessories stay as source text. The existing 912 New
  Levin link 3152 is a family-level selection, with no model code printed.
  Existing 912 600EX chain, derailleur, brake and freehub links agree with
  the catalogue. The existing Ariake saddle fitments remain supported.

### Application — 2026-11-30

The approved transaction applied seven supported links, two provisional links
and three links to the new Sakae records. With the gearing entry, coverage
is **74/169** across eight bikes. The generator preserves the model-scoped
links and cassette label, with the gearing value in the maintained CSV.
The [approved cross-edition review](#912-component-link-review--2026-11-30)
records the later 912 crank link corrections for the other years.

| ID | Component | Attested years | Source and load key |
| --- | --- | --- | --- |
| 12919 | Sakae/Ringyo (SR) RY-KM, Royal KM | 1980–82 | Source 401, `50893b60-76f8-4a13-b602-7ef32d12ebdf` |
| 12920 | Sakae/Ringyo (SR) SNS-5DXC, Silstar-5DXC | 1980 | Source 123, `27249047-ccfe-43a8-9dd6-ba6b93e96758` |

Full readback verified 168 stable spec IDs, exactly one new spec, the
two new components and the two Shimano field corrections. Both the guarded
update and the 477-statement normal generation rerun made zero further
permanent changes. The comparison across 118 catalogues and 24,866 specs
retained the same 15 pre-existing findings. Quality checks found zero
integrity errors, cleared the cassette label flag on 20489 and added no
review flags. The Sakae duplicate, near and parenthetical checks found no
candidates involving the new records. All 14 test files passed.

To restore the prior state, verify each target before clearing the twelve
component IDs above, remove gearing 26881, and restore the previous
label and raw heading on 20489. Restore the two Shimano type strings and
their search text without the appended type. Remove 12919/12920 after
checking for other references. Revert the scoped generator changes and
clear the 1000's Gearing value in the source CSV.

## 1987 Miyata — loaded (2026-11-15, source 407, country NULL; partial 512 and 1000 kept by user call)

- CSV: `bike_specs/1987_miyata_spec.csv`, built by scratchpad
  `build_miyata87.js` from three Sonnet-subagent JSON transcriptions
  (one per page, 200 dpi crops), spot-checked against the scan. Review SQL
  prepends sixteen guarded date fixes (year_to -> 1987 for 2544, 3143
  Tange G-Master (was 1980), 3961, 3966, 5475 Turbo Triathlon (was 1980),
  5899, 6194, 7164, 7553, 7813 (was 1985), 8114; year_from 1989 -> 1987
  for Nitto 8586 MT-5, 8587 MT-6, 8589 NTC-A, 8590 Young-II, 8592 NTR).
- Source: https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf
  (30 pp). One fold-out spec table scanned in three overlapping pieces:
  p. 26 (Carbon Fiber, Racing, Competitions/Fitness 912, 712), p. 28
  (Fitness 512, 312, ATB), p. 27 (Touring, Sports; its right edge repeats
  712). The Omnibus PDF (pp. 172-175) holds the same scans. Country NULL:
  warranty boilerplate only, no edition code or distributor address.
- Twenty-five bikes: Carbon Tech 5000 / 3000 / 1000, Aero Miyata, Team
  Miyata, Omnium -> "Racing"; 912, 712, 512, 312 -> "Competition / Fitness"
  (as 1986); 1000, 615 GT, 215 ST -> "Touring"; 112, 100, Triton, Nimbus,
  Victor -> "Sports"; Ridge / Sky / Terra / Trail / Valley Runner, Path
  Winder, Street Winder -> "Mountain" (Path / Street Winder kept like the
  1986 City Runner: derailleurs, cantilevers, triples). No separate
  Alumitech models here (that is its own 1987 catalogue on the selector).
- Gutter losses: the 512 column lost its left half between p. 26 and p.
  28, and the 1000 straddles p. 28's right edge and p. 27's left edge.
  Kept only text visible or with a single completion from sibling columns
  (e.g. "[SHI]MANO", "[AC]-2 crown", "[WO]LBER [Alpin]a"): 512 smallest
  size / weight / crank gearing / brake-lever and hub model numbers
  omitted; 1000 derailleurs, crank and brakes left blank, sizes and colour
  from the p. 15 model blurb. Cluster teeth for the 1000 lost.
- Cell splits: Derailleurs -> FD / RD / shifter by "FD .. RD .. SL" markers;
  "Brake Set" -> Brakes + Brake Levers ("w/... levers"). Spelling fixes:
  Champange, Gracier -> Glacier, SANSHIN -> SANSIN, Retension, "Chrom".
- Overrides (bike-scoped, 1987 only): New Dura Ace = 7400 (FD 2510, RD
  4503, SL-7400 6164, CS-7400-7 1204 for 7-speed, MF-7400-6 2221 on the
  6-speed Aero, CN-7400 7231, FC 1819, PD 3970, BR 991, BL 434, FH-7400
  7207, HP 3099); Aero's Superbe Pro hub -> BH-1600 3617 (auto hit the
  generic pre-1981 row). New 600EX = SIS 6208 where a row exists (RD 4471,
  SL 6149, MF-6208 2218, BR 972, BL 421, FH-6208 3539, CN-6208 7232) with
  6207 for FD 2481 / HP 3090 / PD 3961 / FC-6207-BP 1799. New 105 = 1050
  (FD 2462, RD 4449, SL 6130, FC 1778, PD 3953, FH 3523; brakes / levers
  unlinked, 49 vs 57 and 1050 vs 1051). New Deore XT = M730 (FD 2499, RD
  4491, SL 6159, CS 1201, FC 1810, PD 3967, BL 429, HB 3550); New Deore =
  MT60 (FD 2496, RD 4487, SL 6157, BL 427). Z-012 -> MF-Z012 7209; Sansin
  RE-60 9003 / CE-60 9007; Hatta Vesta 3020; XC-Sport 7000 FD 2660 / RD
  4788 / levers 470; MS-series RD-M531 4523, SL-MS55 6127, SL-MS40 6126;
  Light Action L-523 4518, L-532 4521, L-522 7553; BR-L490 1004; FC-B124
  1776 / FC-B126 7560; BL-Z325 7225; LD-5100 PLG 6290; AX-50 2459.
  BR-Z570 on 312 / 112 / 100 -> 959 (linked 2026-11-16, after the Aug 1986
  Shimano Complete Line confirmed BR-Z570 for the 1987 model year; 959 now
  runs 1983-1987; one Shimano entry covering four reaches, as for the 1984-86 links).
  The [912 review](#912-component-link-review--2026-11-30) corrected its
  aero levers to BL-6209 and recorded the unresolved rear assembly.
  **2026-12-05:** the three Dura-Ace `Hubs` links moved from FH-7400 7207 to
  combined row 12951, and the 712's `New 105 Sealed` hubs were corrected from
  FH-1050 3523 to the threaded pair 3524 because its cluster is the Z-012
  freewheel. See [combined freehub rows](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#combined-freehub-rows-and-link-move--applied-2026-12-05).
  Forced null: Aero's split disc / ADX-4 rim cell, XC-Sport IC
  shifter (integrated lever), DC-983D, SunTour "RD 2000".
- Left unlinked at ingestion: Alpha 3000 SS / GX (see the Triton review below), TY 60,
  QS10, L-525 (cage not given), split front-canti / rear-centre-pull brake
  cells, Wolber Aubisque / Alpina, National CX-Alpha, Ukai LA-14, Selle
  Royal / Vetta saddles, Sansin Gyro master, SR / Sugino / Strong posts,
  Nitto B-105F / B-126AA / B-811F / B-814F bars, Kusuki bars and
  stems, SR and Sugino-less cranks (SUC / CTC / SXC / FXC), MKS PB-100 /
  G-5000, Victor pedals, generic steel parts on Triton / Nimbus / Victor.
- Regression: all 92 other CSVs regenerate byte-identical.

### Triton Alpha 3000 derailleur review — 2026-11-16

- Baseline bike 1303, source 407: front spec 22519 `SUNTOUR ALPHA 3000 SS`
  and rear spec 22520 `SUNTOUR ALPHA 3000 GX` both had NULL component IDs.
  The original PDF linked above, scan p. 27, prints SS on the first line and
  GX on the second in the Triton derailleur cell; the CSV preserves that order.
  This supersedes the ingestion note's blanket uncertainty about both links.
- Rear candidate **7865**, `SunTour RD-3000-GX, alpha-3000 (ATB)`, is an exact
  series/cage match, dated 1987 with leaflet source 91. The automatic matcher
  returns NULL because neither normalized full string contains the other:
  the DB title adds `RD-3000-GX` and `(ATB)`, and puts GX before alpha-3000.
  User approved the rear link: **22520 NULL -> 7865 applied**, with a matching
  1987 Triton-scoped override. Guarded SQL matched spec, bike, source, value,
  label and target identity/category/year; reversal is to set 22520 back to
  NULL only while its component remains 7865.
- **4709**, `RD-3000-SS`, is also a rear derailleur, so it cannot fill front
  spec 22519. Front candidates **2600 / 2611 / 2612** are a-3000 versions
  (2612 triple), all still dated 1980 in the DB. Follow-up found that **SS is
  also a valid front designation**: Sutherland's Handbook, 6th ed. (1995),
  PDF p.217 lists a-3000 **FD-3000-SS**, 28.6 mm clamp and 2–18T chainring
  difference. PDF p.218 distinguishes FD-3000-GT (6–22T) and GX (6–24T).
  [Reference scan](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf).
  Thus the initial concern that SS was necessarily rear wording is superseded.
- VeloBase's retained specimen pages identify **2611 as FD-3000-GT** and
  **2612 as FD-3000-GX**. **2600** names only a-3000, a double with a housing
  stop; its sole photo shows the group marking but no SS model code or reverse
  cage markings. It is a candidate for SS, not a proven crosswalk. The pages
  say `1980's`, not the exact 1980 used by the DB. No component dates, titles
  or front link were changed. See the SunTour notes for specimen URLs/photo.
- Next evidence: a marked FD-3000-SS specimen or manufacturer drawing to
  compare with 2600 before renaming it or adding a potentially duplicate row.
  Front 22519 remains NULL; the Triton's 52/42 double alone does not prove
  the exact specimen/version. Do not swap the specs.
- Validation: live readback confirms rear 22520 -> 7865 in Rear Derailleurs,
  front 22519 NULL; SQL rerun affected 0 rows. All **93 CSVs** regenerated:
  only the Triton rear mapping changed, NULL -> 7865. Component row counts
  unchanged; generator syntax check passed. Task-generated SQL/comparisons
  removed after validation.
- Further front sourcing on 2026-11-16: the Triton photograph on scan p.18
  is too small to establish the cage/housing-stop version. Recovered later
  SunTour specification sheets and an additional double-ring specimen also
  lack a usable SS crosswalk. See the [additional SunTour source checks](../../../ingest-component-catalog/references/known-catalogs/suntour.md#additional-ss-source-checks--2026-11-16).
  Front 22519 remains NULL; next target is a full-resolution 1987 dealer
  front-specification page or a marked SS specimen/box with cage and cable
  attachment views. No additional DB/generator changes.

## 1986 Miyata — `1986_miyata_spec.csv` (18 bikes, 395 specs, 131 linked)

- Source: SS Cycleworks bike museum scan
  https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf
  (24 pp, image-only, no text layer). US edition: back cover "Miyata
  Bicycle of America Inc., 2526 W. Pratt Blvd., Elk Grove Village IL", so
  `CATALOGUE_COUNTRY` 1986|miyata = US. Specs come from the two-page
  table on pp 22-23 (transcribed 2026-11-02 from 300 dpi tiles by two
  Sonnet subagents, spot-checked); the model pages give only blurbs. The
  Omnium page says "New models late 1986".
- Models: Professional Racing (Team Miyata, Omnium [table "Omnium
  Aluminum"], Pro Miyata), Competition / Fitness (912, 710, 310, Pista
  -> Type "Track"), Grand Touring (1000, 610, 210 -> Type "Touring"), All
  Terrain (Ridge / Terra / Trail / City Runner -> "Mountain"), All Round
  Sports (110, 100, 90, Sport 10 -> "Sports"; drop bars, dual levers,
  mixte "M" sizes kept in the Frame Size cell, not separate bikes).
- Skipped (not in the CSV): Shore Runner (ATB-styled beach / city bike:
  Dia-Compe 1020 side-pulls, SR 50/40 double, Hi-Ten; user's call
  2026-11-02; City Runner, with cantilevers and a triple, loaded as
  Mountain). Not in the spec table so never transcribed: Commuter series
  (Park Avenue 3-speed, Fifth Avenue 5-speed), Sport Junior / JR-M, Kiki &
  Lala, unicycles, Team Pista / Ridge Runner framesets.
- CSV built by `build_miyata86.js` (scratchpad, not kept): Derailleurs
  cell split into Front / Rear / Shifters ("(F) .. (R) .. w/<shifter>"),
  Brake Set into Brakes + Brake Levers ("w/... levers", "Aero Levers",
  "hooded levers"), Handle Bar Tape -> Cable & Tape, Speeds derived into
  Gearing. Fractions written 19-1/2", 27 x 1-1/8. Typos fixed: City Runner
  cluster "4-32" -> 14-32, Terra Runner "SHIGNATURE" -> SIGNATURE, Trail
  Runner fork "buting" -> tubing; Ridge Runner brakes "DIA COMPE (F) NGC
  982 SUNTOUR (R) XC" rewritten "... front, ... rear" (left unlinked: two
  parts). Brake-cable liner footnote not carried.
- Overrides (all ranged 1986 only; regenerating the seven other 1986
  catalogues gave identical SQL): New Dura-Ace = 7400 (FD 2510, RD 4503,
  BR 991, HP 3099, FC 1819, PD 3970, MF-7400-6 2221, HB-7400 freewheel hub
  3560, CN-7400 7231); "Dura-Ace 515 shifter" is printed so, read as SIS
  -> SL-7400 6164. New 600 EX front / headset / pedals / hubs / Biopace
  cranks -> 6207 rows (FD 2481, HP 3090, PD 3961, HB 7551, FC-6207-BP 1799,
  FC-6206 triple 1797); 600 UG chain -> CN-6208 7232. Deore XT = M700 (FD
  2497, RD-M700-SP 4489, replacing the matcher's 1994 "Deore XT" 4496).
  Z-series / Light Action: FD-Z202 / Z204 / Z206, RD-Z501, RD-L522 7553,
  RD-L523 4518, SL-L422 7555 (not the 1972 L422 console 6181), SL-Z401,
  BR-Z570 row 959 for Z-570 / Z-720, BL-Z304. SunTour: New Cyclone = FD-3300
  2629 / RD-6000 (S) 4739; Sprint RD-7000 4758, CB-7600/CB-8600 family 1042, CW-7500 1987,
  BH-2000 7808, RH-4400 track 3612; Seven FD-1400 2641; XC-Sport RD-XS00
  4788 (front 2660 via the 1986 Raleigh override); UB-10 / UBN-10 -> 6288;
  Perfect 6-speed 7813. Others: Sugino VP triple 1970, Sansin RE-60 9003,
  HB-AQ11 7137, Tange MA-60, MKS Esquartz 102 / Sylvan Track, SR SP-155,
  XC-II PL-5100, Dia-Compe GX-400 -> GX-N 8082, 164 levers -> 164G 8873,
  Araya 20A 4922, SR CT-P5E -> CT-P5 5857 (superseded 2026-11-16: 11316 SR CT-P5E), Sugino SPK -> SP-K 5927, Nitto
  55F -> Mod. 55, Olympiad B115, B-804 AA -> 10815 for Ridge Runner / Terra Runner (1986 catalog says NITTO 804 AA Alloy; Koga 1986 identifies B-804 AA as a special ATB aluminium bar), D.I.D maker row 1355 for "DID TRACK".
- Left unlinked on purpose: New 600 EX rear derailleur, brakes and
  freewheel (6207 vs SIS 6208 both cover 1986; nothing in the text
  decides); SunTour Sprint front (DB Sprint FD rows start 1987), Sprint
  aero levers and pedals (Sprint 9000 rows are 1987); New SEVEN rear;
  Winner Pro 7-speed (WP rows 1987+); Deore XT hub (HB-MN72 vs the 1986
  FH-7400-ATB row); Sansin Gyro-Master (Sunshine 3601 vs RE-40 9000);
  Araya 16-B (two rows); all Ukai rims, Tange MES, Miyata tyres and
  Miyata Signature parts (no DB rows).

## Selective front/rear brake specs — 2026-11-15 (approved plan, applied)

- 1986 Ridge Runner (bike 1105) now has explicit Front Brake / Rear Brake CSV
  columns: `DIA COMPE NGC 982 front` -> 697; `SUNTOUR XC rear` stays NULL pending
  exact model evidence. Replaced combined NULL spec 18966 with two position
  rows, preserving the original source 349 and wording. No other Miyata value
  or component changed, and shared brake cells retain Brakes.
- See [cross-catalog notes](cross-catalog-notes.md), "Selective Front Brake /
  Rear Brake specs", for the full original value, new row IDs, validation and
  the CSV repair. Temporary SQL and backups removed after validation.

## Rows-already-exist link pass — 2026-11-16 (approved, applied)

This supersedes the "left unlinked" notes above for these values. 35 specs were
linked through bike-year-ranged overrides and guarded per-spec UPDATEs.
Regenerating all 93 CSVs changed only these specs (7438 -> 7473 linked).

- **600 UG chains, 1980-85 (24).** The printed pin-plate colour picks the row:
  - "Gold" / "Gold/Black" x18 -> 7451 QA-400 / CN-6110 (golden pin plates).
  - "Silver" / "Silver/Black" x6 -> 7473 QA-410 / CN-6120 (satin nickel pin plates).
  - The existing 1986-87 CN-6208 entries for `shimano 600 ug gold black` / `silver
    black` keep their ranges; the 1980-85 ranges were added to the same keys.
- **"DIA-COMPE DC-980", 1984 x3 -> 660** Dia-Compe 980, the plain cantilever, as
  the 1983 / 1986-87 links. 691 GC980 is the buffed Gran Compe version.
- **"DC-981", 1984-85 x3 -> 661**, the only 981 row.
- **Plain NGC-200 levers, 1982-84 x5 -> 8861** NGC200 / 210 / 212. 8861
  `year_from` moved 1984 -> 1982 from this fitment, `source_ref` 261 -> 403.
  Revert: 1984 / 261.
- **Still unlinked:** NGC 200H x4 (1981-84). 200H is not one of 8861's printed
  codes.

## New Falcon headset links — applied 2026-11-20

Linked the 15 exact New Falcon specs on existing 1979–85 bikes to **12168 Tange
New Falcon**, superseding the former missing-row/unlinked entries (including 1980
1000 and 1984 912/710/Terra Runner). Original spec sources are preserved. The 1980
mapping uses the already-transcribed OCR reconstruction, corroborated by the
original 1979/1981 1000 charts; this limitation was included in approval. No new
bikes loaded. Bare Tange, Levin sealed and generic alloy descriptions are outside
this mapping. See [Tange evidence, exact IDs and validation](../../../ingest-component-catalog/references/known-catalogs/tange.md#new-falcon-fitment-review--2026-11-20-applied-and-validated).

## Mod. 55 handlebar links — applied 2026-11-20

Linked 13 existing 1981–87 Miyata MDL-55/MDL-55F/Model-55F/55F handlebar specs
to **2878 Nitto Mod. 55**, extending the existing 1986 fitment judgement with
bike/year-scoped generator overrides. Original spec wording and catalogue sources
are preserved; component fields/dates remain unchanged. This supersedes the prior
55F/MDL-55 missing-row and unlinked entries above. The 1987 B-105F specs stay NULL:
no global F-suffix stripping or B105/Mod. 55 equivalence. The F suffix itself is
not decoded by the reviewed sources; the scoped matching judgement was part of
user approval. [Original pages, exact IDs and validation](../../../ingest-component-catalog/references/known-catalogs/nitto.md#miyata-mod-55-linking-follow-through--2026-11-20-applied-and-validated).

### Seven-speed Dura-Ace on the 1987 Carbon Tech and Team bikes

The 1987 US chart, source 407, specifies seven-speed New Dura-Ace SIS for the Carbon Tech 5000, Carbon Tech 3000 and Team Miyata. The neighbouring Aero Miyata column specifies six speeds. In its seven-speed Dura-Ace table Shimano lists RD-7401 and SL-7401. Both rear assemblies in that table use HB-7400-F at the front. Both offer exactly 13–14–15–16–17–19–21 teeth, so even the complete sprocket sequence would leave the rear mounting system unresolved. [Miyata model chart, PDF p. 26](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=26) · [Shimano, August 1986, scan 8](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_08_main_image.jpg)

| Specs in model order (5000, 3000, Team) | Before correction | Applied change |
| --- | --- | --- |
| 22046, 22068, 22134 | RD-7400 (4503) | RD-7401 (4504) |
| 22047, 22069, 22135 | SL-7400 (6164) | SL-7401 (6165), covering all four mounting variants |
| 22048, 22070, 22136 | CS-7400-7 (1204) | Clear the link and retain the printed gearing |
| 22056, 22078, 22143 | Combined cassette hub pair (12951) | Keep these IDs for the HB-7400-F front (7208) and add an unlinked rear spec with the same raw label, text and source |

The generator comparison across 120 loaded catalogues isolated the six changed control links, three cleared cluster links and three hub splits to these bikes. All 14 tests passed. Applied on approval. The transaction updated 12 specs and inserted rear hub specs 27277, 27278 and 27279 for the 5000, 3000 and Team respectively. Live readback confirmed all 15 rows, including the original wording and source 407 on both hub positions. Replay affected zero rows. Across 120 catalogues and 25,261 specs, the generator comparison returned to the 14 pre-existing lost links, with zero gained or changed links and zero missing or ambiguous specs.
