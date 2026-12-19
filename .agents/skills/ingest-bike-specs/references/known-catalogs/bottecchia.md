# Bottecchia catalogs processed so far

## Italian catalogue, March 1991 — The Professional Bike

Ingested from the [six-page Ebykr edition](https://ebykr.com/library/bottecchia-1991-catalog/) and checked against [Brian Hovey's original page scans](https://bhovey.com/Masi/Scans/Catalogs/Bottecchia/index.htm). The Italian-language back cover carries the Carnielli imprint 3/91. Team 92 and Europa 95 are printed model names. Page 1 is the cover. Page 2 offers framesets, geometry and team clothing. Its Maximum frameset has different article numbers and sizes from the complete bike. The frameset offerings (including the lugged Maximum and monochrome Equipe 2 options) are excluded.

| Scan | Complete bicycle | Article | Specs | Linked | Linked component IDs |
|---|---|---|---:|---:|---|
| 3 | Maximum | 0539 500 | 16 | 4 | 12900 shifters, 5097 rims, 2874 bars, 5478 saddle |
| 3 | Team 92 | 0516 500 | 17 | 2 | 5226 rims, 5250 saddle |
| 4 | Tour | 0529 530 | 16 | 8 | 4108 rear derailleur, 565 brakes, 1487 crank, 3249 hubs, 3700 pedals, 5077 rims, 6835 tyres, 5524 saddle |
| 4 | Champion du Monde | 0537 500 | 16 | 8 | 12979 front derailleur, 4173 rear derailleur, 12980 shifters, 591 brakes, 1518 crank, 3721 pedals, 4951 rims, 6835 tyres |
| 5 | Competizione | 0538 505 | 16 | 9 | 2467 and 4455 derailleurs, 6133 shifters, 960 brakes, 1782 crank, 7567 cassette, 3527 hubs, 3955 pedals, 9498 tyres |
| 5 | Europa 95 | 0538 600 | 15 | 5 | 2634 and 4745 derailleurs, 1039 brakes, 4004 pedals, 9498 tyres |
| 6 | Giro d’Italia | 0532 510 | 13 | 1 | 9499 tyres |

Maintained input: `bike_specs/1991_bottecchia_it_spec.csv`. Sizes and weights come from the individual panels. Colours describe the pictured builds. The CSV's Model Reference column retains the leading zeros and spacing of each article number. The generator ignores that column and the database holds no Model Reference specs ([removed 2026-12-07](#model-reference-specs-removed--2026-12-07)). The named group is transcribed for the listed shifting, braking, crank, sprocket, hub and pedal equipment on pp. 3–5. Team 92 has separate Time pedals and an Elite bottle and cage. The Europa 95 panel omits spoke material. The Giro d’Italia specifies only the rear gear under *cambio* and assigns its other equipment individually.

The Maximum's Record double and illustrated down-tube controls with 16 total speeds support the 8-speed Syncro family 12900. Page 3 prints Open CD 4, corresponding to Mavic Open 4 CD. Tour shows a silver short-cage Chorus rear, Monoplaner calipers and strapped pedals. The Champion's Lamda spelling corresponds to the Lambda road rim family, and the period Xenon rear is F010. Competizione's printed 105,5 group, seven rear sprockets implied by its 14-speed double, down-tube controls and photos support the 105SC double configuration. Its front derailleur link covers both mounts. Europa 95 shows GPX road mechs, side-pulls and toe-clip pedals. [Campagnolo January 1991 range](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#campagnolo-range-brochure-gb-edition--january-1991-campy1991_groups-16-thumbnails) · [Shimano 1991 brochure](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf) · [SunTour 1991 catalogue](https://sscycleworks.com/galleries/bike-museum/SunTour-91-catalog-compressed.pdf).

Source **629** contains bikes **1570–1576** in the table order above. Initial live readback matched every bike field and all **109 specifications**, including the original labels, values, source and **32 component links**. Replaying all 303 SQL statements changed zero rows. The link comparison covered 121 catalogues and reproduced the 14 pre-existing findings. All 14 test files passed.

The March 1991 specifications extend four component records through 1991. This is the latest documented fitment in this edition. The previous end year was 1988 in all four cases. Each record now cites source 629.

| Component | Bike and catalogue page | Spec ID | Previous source |
|---|---|---|---:|
| 5226 Wolber TX Profil Aero | Team 92, p. 3 (printed TX Profil) | 27307 | 472 |
| 5524 Selle Royal CX | Tour, p. 4 | 27328 | 262 |
| 9498 Michelin Hi-Lite Road | Competizione and Europa 95, p. 5 | 27358, 27373 | 310 |
| 9499 Michelin Super Elan | Giro d’Italia, p. 6 | 27386 | 309 |

Live readback confirmed all four date ranges and five fitments. Replay affected zero rows. The whole-database audit cleared exactly these five date conflicts and reported zero errors. The generated-link comparison reproduced the prior findings across 121 catalogues.

### Maximum Record fitments — 2026-12-07

The white Maximum (article `0539 500`, bike **1570**, source **629**) lists
`Campagnolo Record 16 V` across the drivetrain, brakes, hubs and pedals.
The original p. 3 scan shows a double crank, dark grey derailleur bodies,
dark Delta covers and a dark five-arm crank spider against silver rings.
These match the Century finish in the January 1991 Record plate. The front
derailleur's fixing bolt and separate frame tab show the braze-on mount.
[Bottecchia p. 3](https://bhovey.com/Masi/Scans/Catalogs/Bottecchia/pages/03.htm) ·
[Campagnolo Record, p. 6](https://ebykr.com/library/campagnolo-catalog-1991/#p6).

| Spec | Component | Identifying evidence |
|---|---|---|
| 27283 Front Derailleur | 11814 C-Record Century, braze-on | Dark body, silver cage and visible frame tab |
| 27284 Rear Derailleur | 11815 C-Record Century | Dark parallelogram and matching Record body profile |
| 27286 Brakes | 11813 C-Record Century Delta | Enclosed dark Delta calipers with central cable entry |
| 27287 Crankset | 1481 C-Record Century double | Dark five-arm spider and two silver rings |
| 27289 Hubs | 3265 Record 8-speed cassette hubset | The Record chart specifies the cassette hub for eight sprockets and the threaded hub for seven. The photo leaves freehub body material and hub finish undetermined. |
| 27290 Pedals | 3694 SGR-1 clipless | Silver enclosed pedal shell with two underside lube ports and a black retention mechanism, matching the [maker's SGR-1 brochure, p. 8](https://ebykr.com/library/campagnolo-record-brochure-1987/#p8) |

The gearing and hub chart identify **27288** as an eight-speed cassette.
Use `Cassette` with the printed `Ruota libera` as its raw label. The bike
photo and text leave the sprocket specification open. Campagnolo's March 1991
1992-range preview lists steel CS-8S and optional CS-8AL alloy sprockets.
Keep the cassette at family level with a NULL component ID. The existing
Syncro family link **27285 → 12900** already matches the 2×8 build.
[Campagnolo March 1991 preview, pp. 10–11](https://ebykr.com/library/campagnolo-1992-product-line-march-1991/#p10).

**Applied on user approval, 2026-12-07.** The seven affected specs originally
read `Campagnolo Record` with NULL component IDs. Live readback confirmed all
six new links, the corrected cassette label, 15 specs with one row per label,
and the original spec IDs and source **629**. Replay changed zero rows. The
generator comparison across 121 catalogues and 25,363 specs reproduced the
14 pre-existing findings and found no drift on the Maximum. The database
quality report returned zero errors and all 14 test files passed. The duplicate
report classifies alloy-body hub **3263** as a separate configuration of the
hubset family **3265**. To reverse the spec update, restore the original value
and NULL link for the same IDs while guarding on the applied values, restore
`Freewheel` as both label and raw label for 27288, and revert the generator
mappings.

### Team 92 New Success fitments — 2026-12-07

The red-and-chrome Team 92 (article `0516 500`, bike **1571**, source
**629**) lists `Sachs New Success 16 V` for the derailleurs, controls,
brakes, crankset, sprockets and hubs. The p. 3 portrait shows two chainrings,
down-tube levers and a polished rear derailleur with a solid outer cage.
John Derven's October 1991 *Bicycle Guide* review of the eight-speed New
Success group supplies close-ups and specifications. Its comparison bike
is a Masi Team 3V. The Bottecchia photo and specification supply the Team
92 fitment evidence. [Bottecchia p. 3](https://bhovey.com/Masi/Scans/Catalogs/Bottecchia/pages/03.htm) ·
[*Bicycle Guide*, pp. 86–90, 93](https://www.bikeforums.net/classic-vintage/1300689-equipment-product-review-1991-sachs-new-success-road-group.html).

| Spec | Component | Identifying evidence |
|---|---|---|
| 27300 Rear Derailleur | 4414 Sachs Huret New Success RN500 / 54.01D | The photo shows the polished body, curved lower knuckle and solid short cage partly covering the tension pulley. The October review shows the same construction. The earlier AR 47.2D in the Sachs '90 insert has an angular body and open lower cage. [Sutherland's 8-speed road table, PDF p. 189](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=189) names RD RN500. |
| 27301 Shifters | 6109 New Success ARIS Plus, 8-speed | The down-tube lever has the dark selector ring beside the polished blade. The 2×8 gearing matches the ARIS Plus indexed option pictured on p. 87 of the review and the [type 2 specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=7563121D-3CCC-466A-BEE6-A43A953623BC). |
| 27303 Crankset | 12434 New Success ARIS road double by Thun | The recessed crank arm, round centre cap and ring cutouts match the early Sachs road double. The October review names Thun and specifies 130 mm BCD for its example. The bike photo gives no confirmed ring sizes or arm length. [Sachs trilingual group plate, scan 6](https://www.rennrad-news.de/forum/attachments/6-jpg.297412/) · [Sachs '90 group plate, PDF p. 3](https://www.rennrad-news.de/forum/attachments/sachs-komponenten-1990-pdf.297421/#page=3). |

**Variant comparison, 2026-12-11.** The original full-size Bottecchia scan,
March 1992 *Bicisport* Vitus 992 Dural test and March 1993 Sachs price list
narrow the candidate parts. Live readback confirmed NULL component IDs and
the printed value `Sachs New Success` on all four specs below.
[Bottecchia full-size p. 3](https://bhovey.com/Masi/Scans/Catalogs/Bottecchia/images/03.jpg) ·
[*Bicisport*, pp. 110–111, 113](https://www.disraeligears.co.uk/site/bicisport_1992_march_-_vitus_992_dural.html) ·
[Sachs 1993 order numbers](../../../ingest-component-catalog/references/known-catalogs/huret.md#march-1993-new-success-sport-orders--2026-12-11).

- **Front derailleur 27299.** The full-size Team 92 image shows a polished
  double cage and linkage resembling the Vitus close-up on p. 113. The Vitus
  caption identifies a derailleur on a bolt-on frame tab. The Team 92 view
  leaves the seat-tube interface obscured. The 1991 review weighed both
  direct-mount (94 g) and clamp (106 g) versions. The 1993 list distinguishes
  the 28.6 mm clamp AV 71.01D and direct-mount AV 71.02D. The Team 92 cage
  marking and mount still need a readable view to distinguish these from
  the earlier AV 66.5D/6D types and specimens 2439 and 2431.
- **Brakes 27302.** The Team 92 rear caliper has the same side-pull arm
  profile and a dark area above the cable stop, like the black adjuster
  pictured on the 1991 review and 1992 Vitus calipers. The Team 92 lettering
  is unreadable, and the adjuster and housing end lack enough detail to
  distinguish 942, 943 and 944. The 1993 maker list gives 40–50 mm reach and
  a caliper-only order `24 0400 103 002`. A marked caliper or keyed parts
  drawing is needed to tie the order to a specimen.
- **Freewheel 27304.** The 2×8 build fits the threaded Sachs-Maillard RGS
  system in the 1991 review. Sachs listed both 12–24T, the review's ratio,
  and 13–23T, the range shown on [specimen 2130](https://www.velobase.com/Pages/ViewComponent.aspx?ID=0CC6FA38-BA54-453C-87B6-C36FF8637AD1),
  among its sealed champagne eight-speed options in 1993. Sutherland's
  interchange table distinguishes pre-1992 and 1992 four-notch bodies by
  sprocket fit. Bottecchia gives no tooth sequence or body detail, so range
  and body generation still need evidence from this build.
  [Sutherland's, ARIS interchange table](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=140).
- **Hubs 27305.** The 1991 review describes one-piece cold-forged
  Sachs-Maillard shells with sealed cartridge bearings and a 130 mm,
  32-hole threaded rear in the test pair. Sachs' 1993 100/130 mm eight-speed
  BSC pair `42 4500 400 221` is 36-hole, with 28-, 32- and 36-hole rear
  hubs also separately listed. The Team 92 photograph establishes the
  drilling (see the wheel count below). The early 3509 rear is 126 mm for six or seven speeds,
  12433 covers only a front hub, and 11427 is documented for 1996.

**Applied on user approval, 2026-12-07.** The three specs originally read
`Sachs New Success` with NULL component IDs. Live readback confirmed all
three new links, 16 specs with one row per label, and the original spec IDs,
labels and source **629**. Replay changed zero rows. The generator comparison
across 121 catalogues and 25,363 specs reproduced the 14 pre-existing findings
and found no Team 92 drift. The database quality report returned zero errors
and all 14 test files passed. To reverse, restore the original value and NULL
link for the three IDs while guarding on the applied fields, and revert the
generator entries.

#### Team 92 wheel drilling — 2026-12-19

The bottom photograph on p. 3 shows 36 spokes in each wheel on Team 92
article `0516 500`. On the front rim, count clockwise from the first spoke
nipple to the right of 12 o’clock to the nipple opposite it, just left of
6 o’clock. On the rear, start just left of 12 o’clock and count
counterclockwise to just right of 6 o’clock. Each half rim spans 18
consecutive spoke intervals. [Factory photograph, p. 3](https://bhovey.com/Masi/Scans/Catalogs/Bottecchia/images/03.jpg).

The pictured drilling matches the 36-hole pair `42 4500 400 221` and
separate 36-hole rear `42 4500 403 427` in the March 1993 Sachs list. The
Masi test bike had a 32-hole rear. The Team 92 photograph does not show
legible hub markings, axle spacing or freewheel threading that would
establish the exact hub order. Live readback confirmed that hub spec
**27305**, front derailleur **27299**, brakes **27302** and freewheel
**27304** each retain `Sachs New Success` with a NULL component ID under
source **629**. [Sachs order table, printed p. 5](../../../ingest-component-catalog/references/known-catalogs/huret.md#march-1993-new-success-sport-orders--2026-12-11).

### Tour Chorus fitments — 2026-12-07

The red-and-white Tour (article `0529 530`, bike **1572**, source **629**)
lists `Campagnolo Chorus 14 V` and shows two chainrings. Live readback
found four unlinked Chorus specs. The rear derailleur **4108**, brakes
**565**, crank **1487** and pedals **3700** were linked.
[Bottecchia p. 4](https://ebykr.com/library/bottecchia-1991-catalog/#p4).

- **Hubs 27322.** Campagnolo's January 1991 Chorus table pairs the
  seven-speed configuration with standard small-flange threaded hubs
  and lists the cassette configuration with eight sprockets. The April
  1988 Chorus brochure codes the threaded pair **722/101** (**3249**,
  also C300 in the dealer parts catalogue). The 2×7 build and printed
  Chorus hubs support the link at hubset level. Rear spacing, drilling
  and thread standard are unspecified.
  [1991 Chorus table, scan 4](https://ebykr.com/library/campagnolo-catalog-1991/#p4) ·
  [1988 Chorus brochure, scan 11](https://ebykr.com/library/campagnolo-chorus-brochure-april-1988/#p11).
- **Front derailleur 27316.** The silver changer fits the period Chorus
  family. Its attachment is obscured in the photo. The maker lists C021
  braze-on (**12901**), C022 fixed clip-on (**2286**, also carrying the
  later code) and C023 adjustable clip-on (**2287**, also carrying the
  later code). [Maker parts catalogue, scan 10](https://ebykr.com/library/campagnolo-dealer-parts-catalog-1988/#p10).
- **Shifters 27318.** The silver down-tube levers are visible. The photo
  leaves the selector and indexing insert unidentified. The 1991 table
  lists both friction and Syncro for seven speeds. Row **7027** cites
  several early Chorus lever codes and the group name leaves the
  mechanism open. [1991 Chorus table, scan 4](https://ebykr.com/library/campagnolo-catalog-1991/#p4) ·
  [1988 Chorus brochure, scans 5 and 11](https://ebykr.com/library/campagnolo-chorus-brochure-april-1988/#p5).
- **Freewheel 27321.** The threaded hub evidence supports a seven-speed
  screw-on cluster. The catalogue and photo give no readable body
  markings or ratio to identify a model such as Campagnolo alloy
  **2073** or Servizio Corsa Compact **2075**.
  [Bottecchia p. 4](https://ebykr.com/library/bottecchia-1991-catalog/#p4).

**Applied on user approval, 2026-12-07.** Updated hub spec **27322** from
`Campagnolo Chorus` and a NULL link to
`Campagnolo Chorus 722/101, small-flange threaded hubset` and component
**3249**. The catalogue-specific generator mapping reproduces the update.
Live readback confirmed the original spec ID, label, source **629** and one
row per affected label. SQL replay changed zero rows. The comparison
across 121 catalogues and 25,363 specs reproduced the 14 baseline
findings. All 14 test files passed. To reverse, guard on the applied
values, restore the prior spec value and NULL link, and restore the
generator's previous NULL mapping.

### Champion du Monde Xenon fitments — 2026-12-07

The violet-and-yellow Champion du Monde (article `0537 500`, bike **1573**,
source **629**) lists `Campagnolo Xenon 14 V` across the groupset. The photo
shows two chainrings, down-tube controls and a silver front changer with a
visible clamp band. Live readback found **27332** front derailleur, **27334**
shifters, **27337** Freewheel and **27338** hubs all stored as `Campagnolo Xenon`
with NULL links. The rear derailleur **4173**, brakes **591**, crank **1518**
and pedals **3721** were linked. [Bottecchia p. 4](https://ebykr.com/library/bottecchia-1991-catalog/#p4).

- **Front derailleur.** Campagnolo's June 1989 Xenon brochure shows the
  family and codes F021 braze-on and F022 fixed 28.5 mm clip-on. January 1991
  also lists an adjustable clip-on option. The bike photo supports a Xenon
  clip-on without distinguishing the clamp mechanism, so the link is at
  family level. No pre-existing row was found by group,
  category or code. [1989 brochure, scans 3 and 7](https://www.disraeligears.co.uk/site/campagnolo_-_xenon.html) ·
  [January 1991 catalogue, p. 2](https://ebykr.com/library/campagnolo-catalog-1991/#p2).
- **Shifters.** The photographed right-hand lever has the dark indexing
  collar and silver D-ring shown in the June 1989 brochure's Xenon Syncro
  photo. Its order table identifies F221 as the braze-on set with six- or
  seven-speed inserts. The 1991 Xenon table lists seven-speed Syncro, and
  the bike's double and 14 ratios support that setting. No F221 row
  existed. Syncro II **5971** covers catalogue codes 0221–0223, with
  no verified F221 cross-reference. [1989 brochure, scans 3 and 7](https://www.disraeligears.co.uk/site/campagnolo_-_xenon.html) ·
  [January 1991 catalogue, p. 2](https://ebykr.com/library/campagnolo-catalog-1991/#p2).
- **Hubs and sprockets.** June 1989 identifies F300 as the small-flange
  threaded hub set, absent from the database. January 1991 offers a
  small-flange seven-speed cassette hub as well. The bike photo lacks an
  identifying view of the rear hub or sprocket interface. Bottecchia also
  uses `ruota libera` for the Competizione's cassette. Tentative cassette
  record **1183** needs independent identification before use. A coded
  Bottecchia build list or published rear-hub and sprocket close-up would
  distinguish the options. [1989 brochure, scans 6 and 7](https://www.disraeligears.co.uk/site/campagnolo_-_xenon.html) ·
  [January 1991 catalogue, p. 2](https://ebykr.com/library/campagnolo-catalog-1991/#p2).

**Service comparison, 2026-12-14.** Sutherland's sixth-edition indexing
table pairs the seven-speed Xenon derailleur and blue Syncro insert with a
Campagnolo-approved Regina 90-S seven-speed freewheel. Its footnote locates
the approval mark, a C in a diamond, inside the threaded portion that screws
onto the hub. A photo of a removed, traceably original cluster's inboard
mounting surface could distinguish that threaded assembly from a splined
cassette and check the mark. This compatibility reference does not establish
which cluster Bottecchia fitted. Live readback confirmed **27337** and
**27338** each retain `Campagnolo Xenon`, source 629 and NULL links.
[Sutherland's sixth edition, indexing table, PDF p. 183](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=183).

**Applied on user approval, 2026-12-07.** Registered the June 1989 US
Xenon brochure as source **637**. Added the **12979** Xenon front
derailleur family and **12980** F221 Syncro levers. Spec **27332** now
reads `Campagnolo Xenon front derailleur` and links to **12979**. Spec
**27334** reads `Campagnolo Xenon F221 Syncro, 7-speed` and links to
**12980**. The original spec IDs, labels and source **629** were
verified in live readback. The catalogue-specific generator mappings
preserve both links and leave the sprocket and hub specs as printed.

SQL replay affected zero rows. The four specs had one row per label and
no dangling or out-of-period links. The Campagnolo near-duplicate report
found no candidates for the new components. The comparison across 121
catalogues and 25,363 specs reproduced the 14 baseline findings. All
14 test files passed. To reverse the fitments, verify the applied
values and restore the two specs to `Campagnolo Xenon` with NULL links,
then remove their generator mappings.

### Competizione cassette and pedals — 2026-12-07

The black-and-green Competizione (article `0538 505`, bike **1574**,
source **629**) has `Shimano 105,5 14 V` printed across the group line,
including `ruota libera`, hubs and pedals. The photograph shows two
chainrings and toe clips with straps. Shimano's 1991 105SC chart pairs the
seven-speed FH-1055 freehub with the seven-speed **CS-HG70** (**7567**).
The same column lists **PD-1055** (**3955**) and clipless **PD-1056**,
which the photographed toe clips distinguish. The cassette's tooth
combination remains unverified. [Bottecchia catalogue, p. 5](https://ebykr.com/library/bottecchia-1991-catalog/#p5) ·
[Shimano 1991 chart, PDF p. 26](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=26).

**Applied on user approval, 2026-12-07.** Linked spec **27353** to **7567**
and moved it from Freewheel to Cassette in place. Its raw label is
`Ruota libera` and its value is `Shimano 105SC CS-HG70, 7-speed Hyperglide`.
Linked pedal spec **27355** to **3955** with value
`Shimano 105SC PD-1055 with toe clips and straps`. Both rows previously
had value `Shimano 105,5` and a NULL component ID. Live readback verified
the original spec IDs and source 629, the correct component categories
and one row per label. The SQL updated two rows and replay changed zero.
The live mapping comparison reproduced the baseline findings across 121
catalogues and 25,363 specs. All 14 test files passed with the generator change.
To reverse, first verify the applied fields, then restore the previous
values and NULL links and set 27353's label and raw label to `Freewheel`.

### Europa 95 GPX crankset, sprockets and hubs — 2026-12-07

The Europa 95 (article `0538 600`, bike **1575**, source **629**) lists
`SunTour GPX 14 V` across the crankset, sprockets and hubs. The photo shows
a silver five-arm crank with two dark rings, supporting a 2×7 GPX build.
Live readback on 2026-12-11 confirmed `SunTour GPX` with NULL links on
crankset **27368**, Freewheel **27369** and hubs **27370**. The full-size
scan and the 2velo copy show the same drive-side photograph.
[Bottecchia p. 5](https://bhovey.com/Masi/Scans/Catalogs/Bottecchia/images/05.jpg) ·
[2velo copy](https://2velo.com/wp-content/uploads/2015/05/053-scaled.jpg).

- **Crankset.** The photo shows a silver five-arm spider, a round dust cap
  and a dark outer ring with narrow cutouts. Both maker illustrations show
  this construction. The 1989 CW-GP00 (**1984**) uses stock **51649925** for
  its 170 mm, 52/42T round-ring set. The 1990 and 1991 CW-GP10 PoweRing
  double (**11099**) uses **51649825** for the same length and tooth counts.
  The CW-GP10 is the leading period candidate. Its marked outer ring is
  visible on the SunTour group plate. The Bottecchia image leaves the ring
  lettering and crank stamp unreadable.
  [SunTour 1989 p. 13](https://www.equusbicycle.com/bike/suntour/Suntour-GPX-page-1.jpg) ·
  [SunTour 1990 p. 25](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1990_-_page_25.html) ·
  [SunTour 1990 p. 26](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1990_-_page_26.html) ·
  [SunTour 1991 p. 20](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991_-_page_20.html).
- **Sprockets and hubs.** SunTour's 1991 GPX page gives the identical
  **13/14/15/17/19/21/24T** sequence for the black FW-AL10-K7 threaded
  freewheel (15079703, 415 g) and the black CS-AP00-K7 cassette (13T top
  code 47179703, 257 g). The 126 mm HB-GP00-R threaded rear and common
  HB-GP00-F front are represented by **3607**. The FH-GP00-7 cassette rear
  shares all four drilling and spacing orders with 1990's FH-GP00-7U
  (**11101**). Freewheel record **7994** describes other ratios under the
  same freewheel code. Cassette record **12888** covers the 12–28T version.
  Bottecchia uses `ruota libera` for the cassette-equipped Competizione on
  this page too. The Europa 95 rear dropout obscures the cluster centre.
  The maker photo shows the threaded freewheel's recessed remover
  interface and the cassette's open centre. SunTour's conventional
  seven-speed cassette uses a threaded smallest cog over a splined body.
  A drive-side view with the wheel out or the cluster removed would show
  which interface is fitted. [SunTour 1991 p. 20](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_1991_-_page_20.html) ·
  [SunTour technical tips, PDF p. 23](https://sscycleworks.com/galleries/bike-museum/SunTour-Notes.pdf#page=23) ·
  [Freehub stock-number comparison](../../../ingest-component-catalog/references/known-catalogs/suntour.md#gpx-seven-speed-freehub-stock-numbers--2026-12-11).

## US edition III, September 1972 — loaded 2026-11-17

- [Archive album 27995](https://web.archive.org/web/20110522004035/http://velo-pages.com/main.php?g2_itemId=27995) is labelled 1973, but p.8 prints `BOTT. USA III - 50.000-9/72`: publication September 1972, US market; model year unspecified. Five serial-2 display images: 27998 / 28003 / 28006 / 28009 / 28012 (cover, pp.2–3/4–5/6–7/8). [2velo’s 1972 copy](https://2velo.com/bicycle-catalogs/bottecchia-bicycles-catalogs/) prints USA II, February 1972 and differs in equipment; do not combine editions.
- Maintained CSV `1972_bottecchia_us_spec.csv`: Professionale, Giro d’Italia, Gran Turismo, Special, Lady Special, De Luxe. Unisex excluded with user approval (flat touring bars, padded touring saddle, full mudguards). No sizes/weights printed. Gran Turismo’s contradictory “light alloy tubing” and tubular-rim/Schrader-tube wording preserved literally.
- Professionale’s grouped Nuovo Record cell expands only to its printed categories: crank, hubs, both derailleurs, seatpost, pedals, headset, BB. Links: crank 1496, front/rear 2297/4125, pedals 3708, headset 2963, BB 30; separately printed Record brakes 573 and quintuple Regina Oro freewheel 2182. Combined `Freewheel & Chain` heading retained as raw label; chain unspecified, no invented chain row. Gran Turismo rear 4120; Special/Lady Special rear 4162. Other equipment stays literal; [unlinked decisions](../link-decisions.md#bottecchia-us-september-1972).
- Applied after approval: source **446**, bikes **1345–1350**, **94 specs / 11 links**, 19 existing labels. Exact bike/spec/raw-label/source/link readback and duplicate checks passed; existing rows unchanged. All 252 SQL statements rerun with zero changes. All 13 test files pass; 21,382 loaded-spec comparisons retain only the 15 pre-existing unrelated losses. Completed TODO and disposable scratch removed; CSV retained.

### Giro d’Italia derailleur fitment review — 2026-11-28

Bike 1346 is Bottecchia, source 446. Front spec 23307 and rear spec 23308 share the printed ten-speed Record gear line. The [September 1972 US edition, p. 3](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28003&g2_serialNumber=2) calls the Giro's gear Campagnolo Record and the Professional's equipment Gruppo Campagnolo Nuovo Record. The [February edition, p. 3](https://www.bikecatalogs.com/document/2837) uses the same distinction. The photographs leave the rear variant unresolved. Campagnolo's own Record road group lists the 1052/1 front changer and 1020/A Nuovo Record rear mechanism, so Bottecchia's wording alone cannot distinguish the 1020/A from the older steel 1020. [Campagnolo No. 16, printed pp. 4–5](https://ebykr.com/library/campagnolo-catalogue-16/) · [No. 17, printed pp. 30–33](https://ebykr.com/library/campagnolo-catalogue-17/).

**User selection applied:** Front 23307 NULL → **2297**, Record 1052/1 second body (1970–77). Rear 23308 NULL → **4131**, steel Record 1020 (1963–70), as a provisional reading of Bottecchia's plain Record wording. The 1972 catalogue is beyond the recorded rear range, so older stock is possible. The 1020/A Nuovo Record (4125) remains a period alternative. A clear original rear mechanism or an edition-specific parts list could settle the rear.

The guarded update affected two rows and replay affected zero. Readback verified both links, the original spec text and raw labels, source 446 and the recorded component dates. The generator overrides match the exact text, bike and year. To reverse, clear the links guarded by 2297 and 4131 respectively and remove the two overrides.

The comparison across 118 catalogues resolved only the two approved spec differences and retained the 15 unrelated Huret losses. The quality report had zero errors and flagged spec 23308 for the expected date review. All 14 test suites passed.

### Giro d’Italia hub fitment review — 2026-11-28

Spec 23315 (bike 1346, source 446) reads `CAMPAGNOLO NUOVO TIPO large flange with quick release`. The [September US catalogue, p. 3](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28003&g2_serialNumber=2) gives the hub family and axle type. The photograph does not resolve the flange openings. Campagnolo identifies that configuration as set 1253, front 1266 and rear 1267. On user approval, linked NULL → **3233**, the standard photographed round-hole pair, as a provisional fitment. The kidney-bean pair **3232** is a distinct specimen and the bicycle catalogue supplies no evidence for that variant. The published 1972 date of the kidney-bean specimen does not identify the factory fitment. [Campagnolo No. 16, printed p. 18](https://ebykr.com/library/campagnolo-catalogue-16/) · [Photographic comparison and component reconciliation](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#bikecology-nuovo-tipo-reconciliation--2026-11-18-applied-and-validated).

The guarded update affected one row and replay affected zero. Readback verified 3233, the original text, Hubs raw label and source 446. At that point Gran Turismo, Special and Lady Special specs 23330/23345/23360 had NULL links. The override matches the exact Giro d’Italia text and 1972 year, and the regression test checks that scope. To reverse, clear spec 23315 guarded by 3233 and restore the original NULL override.

The comparison across all 118 catalogues resolved only the approved hub difference and retained the prior Huret findings. All 14 test suites passed.

### Gran Turismo front derailleur and hub fitment review — 2026-11-28

The user approved only the hub link for bike 1347 (source 446). Front spec 23323 is NULL. The [September US catalogue, p. 4](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28006&g2_serialNumber=2) repeats the Gran Turismo ten-speed gear line used by the [February US edition, p. 4](https://www.bikecatalogs.com/document/2837). Campagnolo's November 1971 supplement and No. 17a describe 2270 as a rear mechanism, matching the existing 4120 link on rear spec 23324. The period Valentino 2050 (**2316**) is a plausible front candidate: the supplement pairs it with Velox, and No. 17a lists it for Gran Sport with 1052/1 as an option. Neither Bottecchia edition names the front changer, and its body is indistinct in both photos. [Campagnolo 1971 supplement](https://ebykr.com/library/campagnolo-catalogue-16-supplement-1971/) · [No. 17a, printed pp. 11 and 17–18](https://ebykr.com/library/campagnolo-catalog-17a/).

Both Bottecchia editions specify large-flange quick-release Nuovo Tipo. Campagnolo identifies set 1253 as front 1266 and rear 1267. Linked hub spec 23330 NULL → **3233**, the standard round-hole pair, as a provisional fitment. The February front hub appears round-holed, while the September photo is too small to distinguish the cutouts from kidney-bean specimen 3232. The editions differ in other equipment, so the February photo alone cannot settle the September build. [Campagnolo No. 16, printed p. 18](https://ebykr.com/library/campagnolo-catalogue-16/).

The guarded update affected one row and replay affected zero. Readback confirmed 3233 and the original text, raw label and source 446. The regression test checked the scoped generator override and the NULL links for the Special and Lady Special hubs and the Gran Turismo front derailleur at that point. To reverse, clear spec 23330 guarded by 3233 and restore its NULL override.

The comparison across all 118 catalogues resolved only the Gran Turismo hub difference. All 14 test suites passed.

### Lady Special front derailleur and hub fitment review — 2026-11-28

Bike 1349 (source 446) has front spec 23353 and hub spec 23360. The [September US catalogue, p. 6](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28009&g2_serialNumber=2) lists Valentino Extra ten-speed gearing and Nuovo Tipo large-flange quick-release hubs. Its photo leaves the front changer model and flange cutouts indistinct.

On user approval, linked front 23353 from NULL to **2316**, Campagnolo Valentino 2050. Campagnolo lists it with the 2170 Valentino Extra rear already linked as 4162 on spec 23354. This is a maker-group inference within the recorded 2050 date range. Linked hubs 23360 from NULL to **3233**, Nuovo Tipo 1253 with round holes, 1266 front and 1267 rear. The family and axle type match Bottecchia's wording. Round openings are a provisional selection from the standard maker listing. [Campagnolo No. 16, printed pp. 10 and 18](https://ebykr.com/library/campagnolo-catalogue-16/).

The guarded update affected two rows and replay affected zero. Readback confirmed both links, original values and raw labels, and source 446. The regression test verified the scoped Lady Special overrides and the Special links that were then NULL. To reverse, clear specs 23353 and 23360 guarded by 2316 and 3233, respectively, and restore their NULL overrides.

The comparison across all 118 catalogues resolved only the two approved Lady Special differences. All 14 test suites passed.

### Professionale hub and seatpost fitment review — 2026-11-28

On user approval, linked bike 1345 (source 446) hub spec 23299 from NULL to **3260**, the Campagnolo Record 1035 high-flange quick-release pair. The [September US edition, p. 2](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28003&g2_serialNumber=2) includes both hubs and seatpost in `GRUPPO CAMPAGNOLO NUOVO RECORD` without separate codes. The [February US edition, p. 2](https://www.bikecatalogs.com/document/2837) uses the same group wording and shows a large-flange front hub, supporting the standard pair Campagnolo lists. Small-flange 1034 (3259) is a period alternative. [Campagnolo No. 16, printed pp. 4–5](https://ebykr.com/library/campagnolo-catalogue-16/).

Linked seatpost spec 23298 from NULL to **5749**, the standard Campagnolo Record 1044 seat pin listed with the road group. The choice is provisional. The 1045 narrow-cradle option and the 1044/a and 1045/a Superlight posts were available in period. Bottecchia calls the saddle a professional Unica racing model and gives no clamp-width, post-length or Superlight specification. The photo cannot distinguish the variants. [Campagnolo No. 16, printed p. 5](https://ebykr.com/library/campagnolo-catalogue-16/) · [November 1971 supplement](https://ebykr.com/library/campagnolo-catalogue-16-supplement-1971/).

The guarded update affected two rows and replay affected zero. Readback confirmed both links, the original values and raw labels, and source 446. Generator overrides are scoped to the exact group wording on the 1972 Professionale. To reverse, clear the links guarded by 5749 and 3260 respectively and restore their NULL overrides.

The comparison across all 118 catalogues resolved only the approved Professionale differences. All 14 test suites passed.

### Special front derailleur and hub fitment review — 2026-11-28

On user approval, linked bike 1348 (source 446) front spec 23338 from NULL to **2316** and hub spec 23345 from NULL to **3233**. The [September US catalogue, p. 5](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28006&g2_serialNumber=2) names the same Valentino Extra ten-speed gear and Nuovo Tipo large-flange quick-release hubs as the Lady Special. Campagnolo pairs the **Valentino 2050 front** with the 2170 Valentino Extra rear already linked to spec 23339. The maker identifies the standard **Nuovo Tipo 1253 round-hole pair** as front 1266 and rear 1267. Bottecchia's photo does not resolve the flange cutouts, so the round-hole choice is provisional. [Campagnolo No. 16, printed pp. 10 and 18](https://ebykr.com/library/campagnolo-catalogue-16/).

The guarded update affected two rows and replay affected zero. Live readback confirmed component IDs 2316 and 3233, the original values and raw labels, and source 446. The generator overrides are scoped to the exact text on the 1972 Special. To reverse, clear specs 23338 and 23345 with guards for their linked IDs and restore the NULL overrides.

The comparison across all 118 catalogues resolved only the two approved Special differences. All 14 test suites passed.

## Model Reference specs removed — 2026-12-07

User decision: the maker's article numbers are not needed as specs. Deleted spec label **58** `Model Reference` (sort order 33) and its seven specs, all unlinked, source **629**, raw label `Model Reference`:

| Spec | Bike | Value |
| --- | --- | --- |
| 27280 | 1570 Maximum | `0539 500` |
| 27296 | 1571 Team 92 | `0516 500` |
| 27313 | 1572 Tour | `0529 530` |
| 27329 | 1573 Champion du Monde | `0537 500` |
| 27345 | 1574 Competizione | `0538 505` |
| 27361 | 1575 Europa 95 | `0538 600` |
| 27376 | 1576 Giro d’Italia | `0532 510` |

The CSV keeps the column. `model reference` is in the generator's `IGNORED_LABELS`, so no catalogue creates the label again. The guarded delete removed seven specs and one label, and zero on replay. The generator matches live for this catalogue (102 specs) and is otherwise unchanged across 121 catalogues. The quality report has zero errors and all 14 test suites pass. To restore, remove the `IGNORED_LABELS` entry, recreate the label and regenerate the catalogue.
