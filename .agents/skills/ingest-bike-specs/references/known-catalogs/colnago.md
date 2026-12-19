# Colnago catalogs processed so far

## Group-only C-Record seatposts and 1991 8V pedals — applied and validated 2026-12-15

Follow-up to the [Japanese Bianchi comparison](bianchi.md#japanese-proto-and-x-4-c-record-pedals-seatpost-and-shifters--applied-and-validated-2026-12-15).
Colnago names only the group on these builds. The 1991 spreads are about
1,250 px wide and show one bike per model, without saying which of the
listed groups it carries, so the photographs identify neither the post nor
the pedal ([spreads 03 and 05](#1991-catalogue-wide-component-link-review--2026-11-29)).

| Spec | Evidence | Previous link | Applied |
| --- | --- | --- | --- |
| 1988 seatposts **12576**, **12626**, **12696**, **12749** (source 264), `Campagnolo C-Record` | Campagnolo's November 1987 Record brochure puts the styled 180 mm A0R2 in the road group and lists the short A0R2-S as an alternative. | **5737**, A0R2-S 130 mm | **5738**, A0R2 180 mm, as standard group equipment |
| 1991 seatposts **19751**, **19783** (C35 Gold) and **19832**, **19847**, **19878**, **19984** (8V) (source 377) | Campagnolo's January 1991 Record table gives seat pin length 180 mm as standard and 130 mm as optional. This replaces the 130 mm period default kept in the 2026-11-29 review. | **5737** | **5738**, as standard group equipment |
| 1991 8V pedals **19835**, **19850**, **19987** (source 377), `Campagnolo C-Record 8V Syncro` | Colnago prints quick-release pedals only for the Shimano options and no pedal wording for Campagnolo. The January 1991 Record page pictures the dark-plate Triple Bearing toe-clip pedal and the clipless SGR-1, and not the 305/501. Nothing shows toe clips or a pedal body on a Campagnolo 8V build. Same reasoning as the [C35 Competition Gold pedal](#c35-gold-and-master-ibex-smeraldo-fitments--2026-12-06). | **3693**, 305/501 | **NULL**. Keep the group text. |

The 1988 C-Record pedal links to 3693 stand: the November 1987 brochure
lists A600-L in the road group. Values are unchanged.

Applied on user approval. The generator's 1991 `campagnolo c record 8v
syncro` and `campagnolo c record syncro gold plated` seatpost rules and its
pre-1992 `campagnolo c record` seatpost default now give 5738, and the 1991
`campagnolo c record 8v syncro` pedal rule gives no link. The guarded SQL
updated four, six and three rows and replay affected zero. Live readback
verified the 13 specs with their labels, values and sources, and the
unchanged Montello Record pedal 26168. No spec links to 5737 now. The
generator/live comparison across 127 catalogues and 25,939 specs matched
the baseline, including the 14 pre-existing losses. The quality report had
zero errors and the same 1,969 review findings. All 14 test suites passed.
To reverse, guard on the spec IDs, sources and applied links, restore 5737
on the ten seatposts and 3693 on the three pedals, and restore the four
generator rules. [Campagnolo Record, January 1991, p. 6](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1991-p06.webp) ·
[Campagnolo Record brochure, November 1987](https://velobase.com/CatalogScans/Campagnolo/Campy1987_Record.zip).

## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited all live Colnago specs. Linked specs were checked for label/category
fit, maker/model agreement and date conflicts. Unlinked maker-and-model
values were checked against the DB and recorded decisions. Labels all match.
The six date flags are recorded fitment calls. The maker mismatches are
aliases: Fossati made Everest chains, Caimi made Everest freewheels, and
Concor is Selle San Marco.

- **Nova Cromo freewheels:** 21 `Everest Nova Cromo` specs (1986 source 142,
  1987 source 285, 1988 source 264) were relinked 2060 → 9145. 2060 is the
  bare, undated Velobase Everest Nova family row. 9145 is Everest Cromo Nova,
  a chromed-steel six-speed of 1985–88 from the La Bicicletta Guida '85/86
  (source 259). The Guida lists the Nova line as Nera, Cromo and Lega Nova.
  The 1988 `Everest Cromo` freewheels already link to 9145. 2060 was kept
  separate, since nothing establishes it as the same item. Generator:
  Freewheels `everest nova cromo` 1985–88 → 9145.
- **1979 tubulars renamed (link 6743 unchanged):** 5232 `Colnago tubulars` →
  `Clement Colnago tubulars`. Saronni 5251, International 5288, Roger de
  Vlaeminck 5307 and Super 5344 `Colnago Super Corsa tubulars` → `Clement
  Colnago Super Corsa tubulars`. The Mexico sheet prints "Clement tubulars
  mod. Colnago"; the 2026-10-28 judgement-call links read the maker-less
  sheets the same way. They now live in `COLNAGO_NAMED_FITMENTS`.
- **1992 Fantastic seatpost:** 19717 `Shimano DX STI` NULL → 7673 SP-M650,
  Deore DX, new for 1992 in Shimano's Aug 1991 catalogue. This is the same
  group default as the Superlativ XT post (5892). The 1991 Zaffiro, 1992
  De Luxe LX, Maxim 400 STI and 1987 Junior 105 posts stay unlinked: no
  matching Shimano post row exists for those years.

Validation: the guarded SQL changed 27 rows and its rerun changed 0. The
regenerated 1979, 1986, 1987, 1988 and 1992 SQL reloaded with 0 changes. The
118-catalogue comparison matched baseline (15 Huret losses, 0 changed). The
integrity report findings were identical, with 0 errors. All 14 tests passed.
To restore, reverse each guarded UPDATE and the generator entries.

Rechecked 2026-11-30 with the later printed-code / model-name matcher and the
unnamed-link scan: no further changes. Every link names its part; the only
unlinked matches are the 1986 Elite Aero rims, held after the 4890 correction,
and the 1987 Master America Victory-or-Metamorphosis either/or rim.

### Open Colnago component specs — catalogue review, 2026-11-29

The read-only database snapshot had 1,335 Colnago specs, with 747 component links. The local coverage classifier returned 102 open model-like rows after excluding previously reviewed and other non-actionable entries. Ten were generic mountain-bike tyre descriptions (5628, 5644, 13209, 13225, 20008, 20025, 20042, 20059, 20076, 20093), leaving 92 for the requested review. The 1992 catalogue contributed no rows to this scope. Counts below are live spec rows, including repeated wording across builds.

| Loaded catalogue | Reviewed | Proposed link or split | Keep as catalogue text |
| --- | ---: | ---: | ---: |
| 1979 | 14 | 14 | 0 |
| 1986 | 21 | 5 | 16 |
| 1987 | 10 | 0 | 10 |
| 1988 | 25 | 1 | 24 |
| 1991 | 22 | 4 | 18 |
| **Total** | **92** | **24** | **68** |

#### Original proposals

| Catalogue and specs | Recommendation and evidence |
| --- | --- |
| 1979 handlebars **5229, 5248, 5266, 5285, 5304, 5322, 5341** and stems **5230, 5249, 5267, 5286, 5305, 5323, 5342** | Add two 3ttt records under Handlebars and Stems for the Colnago special OEM designation, sourced to **141**. The English text on all seven sheets specifies both parts. The International detail shows a Colnago-marked quill, and the Saronni shows model-specific engraving. Keep bend, dimensions, finish and base model open. Record 1979 as the assigned catalogue date for the undated sheets. The period Record Strada **6416** and Mod. 78 **8849** are plausible bases, and the 3ttt Competizione range includes several bends. [Colnago model sheets, pp. 2–8](https://ebykr.com/library/colnago-catalog-sheets-export-saronni-mexico-international/) · [3ttt stem plates](https://bulgier.net/pics/bike/Catalogs/3T/3TTT%20Catalog%201975.pdf). |
| 1986 International, Victory, Gentleman Sport and Lady Sport freewheels **5379, 5395, 5589, 5607** | Link existing **12896 Everest Special Cromo**. Colnago applies that name to the chain and freewheel on pp. 3, 4, 11 and 12. The 1987 Classic International already links to 12896. Colnago names Nova Cromo separately on other builds. Gearing and threading remain unspecified. [1986 catalogue](https://ebykr.com/library/colnago-1986-catalogo-generale/). |
| 1986 International brake levers **5374** | Provisionally link **474 Universal LR1**. Colnago names the signed AER brakes. The photo shows black hoods, hooked blades and exposed cables leaving the hood tops, matching LR1 and the approved 1987 Classic International link **12993**. The exact lever code is unreadable. [1986 International, p. 3](https://2velo.com/wp-content/uploads/2016/03/colnago-19860003.jpg) · [Marked LR1 and LR2 specimens](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=0&Enum=118&ID=EA385494-F849-42AD-9162-75D65756A464). |
| 1988 Master Mountainbike Deore XT SIS brakes **12835** | Provisionally replace the group-derived Brakes row with Front Brake **981 BR-M730** and Rear Brake **982 BR-M731**, retaining the printed group wording and source **264**. The fork has a silver cantilever with exposed straddle cable. The rear shows a black brake beneath the chainstays and no seatstay brake. Shimano's 1988-model-year M730 plate documents both layouts and identifies BR-M731 as the chainstay U-brake. The photo does not resolve a suffix or establish how every delivered example was built. [Colnago p. 28](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=28) · [Shimano parts plate, scan 27](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1988_scan_27_main_image.jpg). |
| 1991 Fantastic and Superlativ Oversize seatposts **20068, 20085** and stems **20073, 20090** | Add two 1991 OEM records at the printed designations **Colnago oversize seatpost** and **ITM oversize stem for Colnago**, sourced to **377**, with two links each. Scan 10 repeats the wording and shows matching stem profiles in different colours. Leave diameters, model suffixes and interchangeability open. Existing **5770** gives no Oversize crosswalk. **6560** is recorded as a threadless Big One and **10149** is the later Big One Open. [Colnago scan 10](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUQFnnlQjuACTw2OJoJyctergJRHkywQMcwnCLvzEzmjQj8wAO6PASkxwC4BWGa55EMY2RuRu42BRjCA3nuw8sEp9YPveFItZV1CykVMbm1-OJDO4fndww6xTD2O73Vn839tx7lrfGswEB/s1600/Colnago+catalog+1991+%252810%2529.png). |

#### Specs to keep as catalogue text

| Specs | Catalogue comparison |
| --- | --- |
| International / Classic International Ofmega Premier cranks **5371, 12990**, seatposts **5372, 12991**, pedals **5375, 12994** | The English blocks name the signed Premier group, and the photos show similar five-arm doubles, silver posts and clipped quill pedals. The earlier surviving International shows signed cranks and a signed post. The Premier period test identifies the shifting set. The offered crank, seatpost and pedal models remain open, including the distinction between an OEM finish and a separately named Ofmega part. [1986 p. 3](https://2velo.com/wp-content/uploads/2016/03/colnago-19860003.jpg) · [1987 Classic International review](#1987-classic-international-component-link-review--2026-11-29) · [Premier period test](https://www.disraeligears.co.uk/site/bicisport_1985_april_-_il_nuovo_gruppo_ofmega.html). |
| 1986 Raid crank **5564**, post **5565**, pedals **5568** | The drivetrain is Shimano FD. AL 11 by group. The photo narrows the crank to the FC-6206 **1797** / FC-B124 **1776** comparison and leaves the post and pedal models open. [Raid review](#1986-raid-component-link-review--2026-11-29). |
| 1986 Super Mountain Bike post **5618**, brakes **5619**, levers **5620**, pedals **5621** | The separate AL 11 part values come from the group statement. The cantilevers and flat-bar levers support comparing AT50 **1003/448** with MC70/M700 **980/428**. Discriminating marks, including for the pedals and post, are unavailable. [1986 Super review](#1986-super-mountain-bike-component-link-review--2026-11-29). |
| 1986 Master Mountain Bike post **5634**, brakes **5635**, levers **5636**, pedals **5637** | Printed Deore, with a photographed build consistent with several early Deore/XT parts. BR-MC70 **980**, BL-M700 **428** and PD-MX15 **3966** are period leads. The photo leaves codes and seatpost model open. [1986 Master review](#1986-master-mountain-bike-component-link-review--2026-11-29). |
| 1987 Super Mountain Bike post **13199**, brakes **13200**, levers **13201**, pedals **13202** and Master Mountain Bike post **13215** | AT50 **1003/448** and MT60 **978/427** are period brake/lever candidates for the Super, with PD-MX15 **3966** / PD-MT60 or MT61 **3965** pedal leads. Colnago uses nearly identical photos for the AL 11 Super and the Deore SIS Master. Shimano's period Deore plate gives no matching post code. **5892 SP-M730** is documented for XT. [1987 Super and Master scans](#1987-super-mountain-bike-component-link-review--2026-11-29) · [Shimano XT seat pillar listing, p. 13](https://ebykr.com/library/shimano-complete-line-catalog-1988/#page-13). |
| 1988 Santé posts **12594, 12645** and pedals **12597, 12648** | Shimano's Santé plates offer no dedicated post or pedal. Colnago shares a photograph across different group builds on both model pages. The Super Krono image shows a polished double and a clipped pedal, with no code to infer for the separate Santé variant. [Colnago pp. 18 and 21](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=18) · [Shimano Santé, scans 14–15](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987.html). |
| 1988 Super Sprint and Super Sprint International chains **12790, 12809** | Fossati identifies the maker. Colnago spells out Fossati Racing Cromo on other pages of the same brochure, so **1361** is a comparison candidate. The two Sprint pages give no model, and other Everest/Fossati chains were available. [Colnago pp. 25–26](https://ebykr.com/library/colnago-1988-catalog-concept-ferrari/#page-25). |
| 1988 Super Sprint International shifters **12799**, derailleurs **12800, 12801**, post **12803**, brakes **12804**, levers **12805**, stem **12808** | Super Competizione identifies the signed group. The period guide lists shifting models under other names and supplies no code crosswalk. The same photo appears on the ITM-equipped Super Sprint sheet, leaving the black 3ttt AR84N **8296** stem candidate unresolved. The explicit Campagnolo 980 and Modolo Mach-3 fitment belongs to the neighbouring Super Sprint. [Colnago pp. 25–26](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=25) · [Period candidate comparison](#1988-super-sprint-international-component-link-review--2026-11-29). |
| 1988 Master Mountainbike AL 11 SIS shifters **12817**, rear derailleur **12819**, post **12821**, brakes **12822**, levers **12823**, pedals **12824** | Shimano lists **4523 RD-M531-GS** with **6126 SL-MS40** or **6127 SL-MS55**. The rear photo gives a long-cage lead, while AL 11 SIS gives no Shimano parts key and the flat-bar hardware has no readable markings. **7164 SL-MT50** is a friction model. [Model photo and period comparison](#1988-master-mountainbike-al-11-sis-component-link-review--2026-11-29). |
| 1986–91 Krono narrow tubulars **5543, 5559, 13143, 13160, 12602, 12618, 12636, 19824, 19840, 19855, 19870** | The Italian 1988 Super and Master texts and corresponding 1986, 1987 and 1991 pages specify Gommitalia narrow tubulars. The 26/28-inch wheel combination narrows the search, but the photographed decals supply no usable model. **6808 Freccia** is documented in 26-inch size and lacks a matching 28-inch listing in its source. **12898** is the separately documented C35 coloured OEM tubular. [1986 p. 9](https://ebykr.com/library/colnago-1986-catalogo-generale/#page-9) · [1987 scans 15–16](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html?m=1) · [1988 pp. 18–19](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=18) · [1991 scan 03](#1991-catalogue-wide-component-link-review--2026-11-29). |
| 1988 Master Mountainbike tyres **12827, 12840** | Both versions name Gommitalia and special tyres and tubes, with visibly knobbly tread. No named casing, tread or size code is legible. [Colnago pp. 27–28](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=27). |
| 1991 Master and Carbitubo Krono bars **19820, 19836, 19851, 19866** | Scan 03 shows taped bullhorns and gives a shape description. **2746** 3ttt Record Dell'Ora / Moser Low Profile is a period lead. Earlier Krono sheets explicitly attribute their bars to 3ttt in some languages. The 1991 sheet names 3ttt or ITM in the cockpit wording, with no bar marking to establish the earlier model for all four variants. [1991 scan 03](#1991-catalogue-wide-component-link-review--2026-11-29) · [1988 pp. 18–19](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=18) · [3T history](https://3t.bike/pages/history). |
| 1991 Carbitubo Decor, Superpiù and Conic SLX tubulars **19886, 19902, 19917, 19931, 19947, 19962, 19977, 19992** | Scans 04 and 05 name Gommitalia without a model and show different sidewall finishes. The C35-specific wording and tyre markings support a narrower link to **12898** on the C35 only. [1991 scans 04–05 and C35 comparison](#1991-catalogue-wide-component-link-review--2026-11-29). |
| 1991 Superpiù saddles **19918, 19932** | Scan 05 names Concor and shares one photo across groups. The saddle silhouette leaves the cover, rail and exact Concor variant open. Several Concor rows remain plausible, including the period Concor Light **5542**. [1991 scan 05](#1991-catalogue-wide-component-link-review--2026-11-29). |

#### Two catalogue matches outside the 92

The previous overrides intentionally held back **13226** (1987 Master Mountain Bike) and **12841** (1988 Master Mountainbike Deore XT SIS) pending review of those individual bikes. The 1987 scan explicitly prints Concor Mountain-Pro and the 1988 p. 28 prints Mountain-Pro, the same model wording as the linked AL 11 build on p. 27. Link both to **12895 Selle San Marco Concor Mountain-Pro** at model level. Current documented fitment already covers 1986–88. Replace the two bike-specific null overrides on approval. [1987 scan 19](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjpdfemEMSj6WU6F1hTmF2-ALrAGfISTiWOTatJqu7_qoUthKW9EuhB9YPgg9pz_CKe0lerZq99hKSBQu4KFjzIr-HtzsXmbT38E84WjIiTnwOHZ_1X_Lhpefn7XPlzxTPg0dOMs1R5h4Ay/s1600/19.png) · [1988 p. 28](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=28).

#### Applied freewheel, brake and saddle links — 2026-11-29

On user approval, back-filled **5379 / 5395 / 5589 / 5607 → 12896** and **5374 → 474** in 1986, and **13226 / 12841 → 12895** on the 1987 Master and 1988 Deore XT Master. All eight original rows had NULL component links. The Universal link follows the catalogue photo. On bike **743**, repurposed Brakes spec **12835** as Front Brake **981** and inserted Rear Brake spec **26837 → 982**. The split follows the catalogue photo and Shimano parts plate. Both rows retain raw label `Brakes`, value `Shimano Deore XT SIS` and source **264**.

The generator reproduces the seven direct links and the split from the existing CSVs. The transaction updated eight rows and inserted one, with zero changes on replay. The comparison across 118 catalogues and 24,831 specs reproduced the 15 pre-existing differences. The integrity report found zero errors and the same review findings. All 14 test suites passed. A local `/bikedetail?id=743` check returned Front Brake, Rear Brake and Saddle with the expected links in display order.

To restore the prior state, clear the seven direct links, delete rear spec **26837**, and return **12835** to label **18** and NULL component. Restore timestamps to **2026-10-08 19:15:16 UTC** for **5374 / 5379 / 5395**, **2026-10-08 19:15:18 UTC** for **5589 / 5607**, **2026-10-24 15:10:50 UTC** for **12835 / 12841**, and **2026-10-27 19:29:13 UTC** for **13226**. Revert the associated generator changes.

#### Colnago-specific OEM decision — 2026-11-29

The user declined the four proposed OEM component records for the 1979 3ttt bars and stems and the 1991 Fantastic and Superlativ Oversize stems and seatposts. Keep the 18 affected specs as catalogue text. [Link decision](../link-decisions.md#colnago-specific-oem-specs).

## Generic linked wording — named, applied 2026-11-30

Rule: a linked spec must name its part. All 30 generic Colnago values carry
approved fitment evidence, so each was renamed to its part and no links
changed:
- 1991 `Look-type quick-release pedals` → `Shimano PD-7401 …` or `PD-6401 …`,
  by group.
- 1992 Maxim `Shimano 400 STI` → `Shimano Exage 400LX <code> (400 STI)`.
- 1987 Junior `Shimano 600 SIS` → `Shimano 600EX <code> (600 SIS)`.
- 1986–88 AL 11 cranks → FC-B124 or FC-6206, as the photo identifications.
  The 1986 Master Mountain Bike crank prints `Shimano Deore`, but the photo
  shows FC-6206, so the value now reads `Shimano FC-6206 600EX Biopace
  triple`.
- Others: Campagnolo Bullet ATB twist shifters (Centaur, Olympus 8V),
  C-Record Doppler (Croce d'Aune) and Universal LR1 AER levers.

The generator reproduces them through `COLNAGO_NAMED_FITMENTS`, and the
comparison is unchanged from its baseline.

## 1992 Colnago — loaded (2026-11-09, source 375)

- CSV: `bike_specs/1992_colnago_spec.csv`; reviewed SQL:
  `/tmp/colnago-1992-review/1992_colnago.sql` (also `bike-update.sql`).
  User approved the reviewed SQL, then loaded 4 bikes / 44 specs / 17 links.
  Source 375, `1992 Colnago catalogue`. Re-run affected zero rows throughout.
- Source: manufacturer brochure, cover explicitly `COLNAGO 92`, 8 pages.
  Retrobike scan by fiks:
  https://www.retrobike.co.uk/archive/1992-colnago-catalogue.866/
  Readable scan mirror: https://ebykr.com/library/colnago-1992-catalog/;
  inspected original cover and pp. 5-6 image files (not just the transcription).
  Italian text; market unstated, so country left NULL.
- Four complete MTBs with printed groups: Superlativ (H16 / P65, Shimano
  XT STI), Fantastic (P65, Shimano DX STI), De Luxe (R14, Shimano Deore LX
  STI), Maxim (H12, Shimano 400 STI). All name sloping chrome-moly frames,
  reinforced forks and investment-cast safety dropouts. No sizes or weights
  printed. Colour codes retained, not translated from photographs.
- Loaded: 11 existing labels, 44 specs, 17 links. Follow existing Colnago group
  fan-out to FD / RD / crank / post / brakes / levers / pedals plus Shifters;
  original group wording preserved. Links are period group defaults, not
  separately printed part codes: XT FD 2501 / RD 4493 / crank 7578 /
  post 5892 / pedals 3968 / controls 7577; DX FD 2487 / RD 4480 /
  crank 1809 / brakes 7660 / pedals 3964 / controls 6359; LX FD 2491 /
  RD 4484 / crank 1807 / pedals 7584 / controls 7581.
- STI controls represented by integrated-control rows on Shifters; no separate
  BL model inferred. XT brakes ambiguous; LX BR-M550 (7582) ends in 1991,
  so no LX brake link. DX/LX posts and every Maxim `400 STI` spec unlinked
  (superseded: Maxim named 2026-11-30; DX post → 7673 SP-M650 2026-11-30).
  Pedals and XT post use group defaults as earlier Colnago ingests; exact OEM
  part selection is a review judgement, not confirmed by brochure wording.
- Held out: C35, Carbitubo, Master Piu Decor, Master Piu, Conic SLX,
  Superpiu, Super 91, C35MTB and Altaquota: frame descriptions and illustrative
  complete-bike photos only, no written build specification. No components
  identified from photographs. Equipment page excluded from bike ingest.
- Regression: regenerated all 82 CSVs before/after override additions;
  every SQL statement outside 1992 Colnago identical. Total links 6080 ->
  6097, exactly the 17 new links. Readback: Superlativ 11 specs / 6 links,
  Fantastic 11 / 6, De Luxe 11 / 5, Maxim 11 / 0. No existing label order,
  bike, component or specification rows changed during the load.

- Maxim linking follow-up (2026-11-12, user approved and applied): printed
  "Shimano 400 STI" interpreted as Exage 400LX, not Deore LX. Six guarded
  updates filled existing NULL links: FD-M400 7589, RD-M400 7588,
  FC-M400-SG 7591, BR-M351 / M352 7590, PD-M350 7200, integrated
  ST-M050 / M050-S controls 7585 on Shifters. Group-default picks, not
  individually printed part codes. Seatpost and separate Brake Levers stay
  unlinked (superseded 2026-11-13: Brake Levers now carry the integrated control's id, see cross-catalog-notes). Generator overrides limited to Maxim / 1992. All 82 CSVs
  regenerated before/after: only these six Maxim mappings changed, total
  links 6097 -> 6103; 1992 Colnago now 23 links. Load affected exactly six
  rows; database readback confirmed all six component IDs. Reviewed SQL:
  `/tmp/colnago-maxim-review/maxim-links.sql`.

- De Luxe brake follow-up (2026-11-12, user approved and applied): linked
  Brakes to 7695 BR-C510 / C510-B, using the BR-C510-B cantilever listed
  for Deore LX in Shimano's 1992 catalogue. This supersedes the original
  unlinked decision based on BR-M550 ending in 1991. Integrated brake levers
  remain represented by 7581 ST-M060 / ST-M060-S on Shifters; separate Brake
  Levers stays NULL (superseded 2026-11-13: Brake Levers now carry the integrated control's id, see cross-catalog-notes). Override limited to De Luxe / 1992. All 82 CSVs compared:
  only this brake mapping changed, total links 6103 -> 6104; 1992 Colnago
  now 24 links. Load affected exactly one row; database readback confirmed
  7695. Reviewed SQL: `/tmp/colnago-deluxe-review/de-luxe-brakes.sql`.
  Period source: https://www.retromtb.pl/pdf/shimano92.pdf.

- Superlativ brake follow-up (2026-11-12, user approved and applied):
  linked Brakes to 985 BR-M734 / BR-M734-M, using the BR-M734 cantilever
  option in Shimano's 1992 catalogue as a group default. Colnago prints
  only "Shimano XT STI", not an individual brake model; BR-M733 is the
  alternative U-II option. This supersedes the original unresolved brake
  decision. Integrated brake levers remain represented by 7577 on Shifters (superseded 2026-11-13: Brake Levers now carry the integrated control's id, see cross-catalog-notes).
  Override limited to Superlativ / 1992. All 82 CSVs compared: only this
  brake mapping changed, total links 6104 -> 6105; 1992 Colnago now 25
  links. Load affected exactly one row; readback confirmed 985.
  Reviewed SQL: `/tmp/colnago-superlativ-review/superlativ-brakes.sql`.
  Period source: https://vintagecannondale.com/cannondale/shimano/Shimano92.pdf.

Source for both: https://2velo.com/colnago-bicycle-catalogs/ (a WordPress
gallery of 146 scanned pages in nine groups; images are served via
i0.wp.com, `?w=1400` gives a readable scan). Only two groups carry component
specifications. Not transcribed: 1973 brochure (Super Pantografata / Eddy
Merckx, says only "Gruppo e freni Record" and Columbus), 1983 Oval CX
brochure (frames only: CX Cromosatinato, Super, Nuovo Mexico, CX
Cromovelato), 1985 ad (Victory / Master '85 with a bare brand list), 1989
35th anniversary C35 / Carbitubo press feature, 1997 frame catalogue (see
below). The 1988 group was first misread as the Concept cover only; it is a
full catalogue, loaded 2026-10-24 (below). New bike brand created on load
2026-10-08.

## 1979 Colnago — `1979_colnago_spec.csv` (8 bikes, 133 specs, 70 linked)

- Source: the "Yes advertising" single-sheet catalogue. 2velo dates two of
  its sheets "1977-1979" and lists the other eleven undated; they are one
  set (the Mexico Oro and Super sheets appear in both). Dated 1979 from the
  Beppe Saronni Giro d'Italia bike (Saronni won in 1979), the Nuovo Mexico
  Profil frame (1979-80) and Super Record throughout. Transcribed by hand
  from the English block of each four-language a)-l) equipment list.
- Bikes: Export (Gran Sport), Saronni, International (Record with Super
  Record rear), Roger de Vlaeminck, Super (all Record), Mexico Oro and
  Mexico (Super Record), plus Nuovo Mexico as a Frameset row with the
  frame-only text in Frame Material / Fork. The Super frameset sheet was
  not added separately (same name as the complete bike, same tubing).
- "Gruppo e freni Campagnolo X" fanned out to Front Derailleur, Rear
  Derailleur, Crankset, Seatpost, Brakes, Brake Levers, Pedals, exactly as
  the 1986 Cinelli groupset columns; headset only where the sheet names it
  ("sterzo Colnago superleggero" -> Headset "Colnago superlight"); hubs not
  fanned out. "Centurini, portaborraccia e puntali Ale" split into Toe Clips
  (clips and straps) and Extras (bottle cage).
- Era picks (all by override, year-ranged on DB dates): Record FD 2299
  1052/NT narrow band (1978-82), RD 4125 Nuovo Record v3 (1970-81),
  brake levers 226 2030 Nuovo Record (the matcher's bare "Campagnolo
  Record" lever row is 1994), brakes 572 post-CPSC via the existing range,
  crank 1496, pedals 3708, seatpost 5749 1044 Record. Super Record RD
  4148 1st generation (new `to 1979` range; the existing range started at
  the 1980-only PAT. 80), levers 231 (formerly 232; hood-based 4062 rows
  merged), brakes 582 v1, seatpost 5759 two-bolt, crank 1509,
  FD 2313, pedals 3716. Gran Sport (Export): brakes 553 first gen (ranged
  to 1980; the 1983 Raleigh entry uses second gen 554 from 1981), levers
  209 1040/1A, FD 2276, RD 4085, crank 1472, pedals 3688, seatpost 5734.
- Other links: Nisi Solidal superlight -> 5144; Clement tubulars mod.
  Colnago -> 6743 Clement Colnago; Regina Extra Record chain -> 1381 Extra
  50 Record and freewheel -> 2183 Extra Record (Ti) (only Extra Record
  freewheel row); Colnago superlight headset -> 2981 Colnago ("super
  record", alu) (the steel one is the "record" row).
- Left unlinked: bare "Nisi" rims, "3ttt special mod. Colnago" bars and
  stems, Colnago anatomic saddle,
  Aeralpina spokes, Ale toe clips, Columbus tubing.

## 1986 Colnago — `1986_colnago_spec.csv` (24 bikes, 312 specs, 156 linked)

- Source: "Colnago. Catalogo generale 1986", 20 pages, each bike a photo
  with a four-language prose spec. Transcribed from the Italian and English
  blocks (the English block drops a line on the Superissimo page; the
  Italian/French/German agree on Fossati Racing Cromo chain + Everest Nova
  Cromo freewheel).
- Bikes: Super S.R., International (Ofmega Premier, Universal AER),
  Victory, Superissimo SLX S.R., Mexico / Regal / Master / Master Krono each
  in S.R. and C-Record 180 versions (separate rows), Regal S.R. 30nnale
  (Colnago's 1954-1984 30th anniversary, "8 fiori d'oro zecchino" moved to
  Extras so the group value keys as "Campagnolo Super Record 30nnale"),
  Raid and Super Mountain Bike (Shimano "AL 11"), Gentleman Sport and Lady
  Sport (Triomphe), Master Mountain Bike (Shimano Deore), plus six Frameset
  rows (Super, Superissimo SLX, Mexico, Regal, Master, Krono CX). Group
  fan-out as 1979. "MODA" grid colours recorded in Color.
- Group picks: Super Record as 1986 Cinelli (2313 / 4152 / 1509 / 5761 /
  583 / 231 / 3716); 30nnale overrides point at the same rows. C-Record 180
  as the Cinelli Record Corsa calls: FD 2283, RD 4096 first gen, crank 1483,
  seatpost 5738 A0R2, levers 212, pedals 3693, brakes 583 4061 Super Record v2
  (Delta not shipping in 1986, the group came with SR brakes; was null until
  2026-10-28, user's call; 1988 "C-Record" -> 560 Delta). Victory by existing overrides. Triomphe: FD 2314,
  RD 4155 1st version (not the 1986-only 0102057 long-cage leisure; the
  Gentleman Sport runs a double), crank 1515 0365, seatpost 5764, levers
  233, brakes 585, pedals 3719 905/000. Ofmega Premier FD 2419 / RD 4359 by
  matcher; no Premier crank, seatpost or pedal rows.
- Other links: Fossati Racing Cromo -> 1361 Everest Modello Racing Cromo
  (Everest chains were made by Fossati & C.; no Fossati brand in the DB);
  Everest Special Cromo chain -> 1364 Serie Special (silver), its freewheel
  stays unlinked (only Special Oro rows; later linked to 12896); Everest
  Nova Cromo freewheel -> 2060 Everest Nova (superseded 2026-11-30: 9145
  Cromo Nova); Ambrosio Metamorphosis SC -> 4899, original Aero -> 4892,
  Elite Aero -> 4890 19 Extra Elite Aero dynamic; Universal AER -> 1065; 3ttt mod.
  84 stem -> 8296 AR84N black (catalogue says "nero"). The Raid, Gentleman
  Sport and Lady Sport reviews below record the later Elite Aero link corrections.
  The [Krono rim review](#198688-colnago-krono-rim-review--2026-11-29) records
  the Aerodynamic tubular link for the two Master Krono builds.
- Handlebars: the catalogue says "manubrio ed attacco 3TTT mod. 84 nero,
  pantografato" ("3TTT 84 stem and handlebar, engraved" in the English
  column) for bars and stem alike, but Mod. 84 is 3ttt's AR84 *stem*
  designation and no Mod. 84 handlebar exists. 2026-10-09: dropped "mod.
  84" from the 16 Handlebars values (CSV + bike_spec), now "3ttt, black,
  pantographed", "3ttt sport bend, black, pantographed" (Gentleman / Lady
  Sport) and "3ttt special aerodynamic ox-horn bend" (Master Krono). The
  bar model is unidentified (black pantographed 3ttt bar in the photos), so
  they stay unlinked via explicit null overrides.
- Set to no link: "Shimano Deore" RD (matcher hit an undated bare Deore XT
  row; in 1986 "Deore" is undecidable between the ended DE series and XT
  M700, MT60 Deore arrives 1987), "Concor or Rolls" (either/or).
- Left unlinked at initial load: Shimano "AL 11" / "FD. AL 11" group (unidentified), bare
  Shimano chain/freewheel, Universal (bare) and Universal AER levers,
  Ambrosio California (subsequently linked to 12686; see [rim reconciliation](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#ambrosio-california-coverage-triage--2026-11-25)), Gommitalia tubulars (no generic row), bare Concor and
  the MODA / Mountain-Pro Concors at initial load, ITM MTB bars and stems, ACI spokes.
  The 1986 Master Mountain Bike saddle was later linked in the [fitment review below](#1986-master-mountain-bike-component-link-review--2026-11-29).
  The Raid's bare Universal specs were linked in the [Raid fitment review](#1986-raid-component-link-review--2026-11-29).
- Regression at load: all 20 loaded catalogues unchanged except 1982
  Raleigh "Campagnolo Gran Sport" brakes, which the new Brakes range links
  to 554 (regenerated and back-filled in the same session, 29 -> 30).

### 1986 Master Mountain Bike component link review — 2026-11-29

Bike 308, source 142. Before the review, the live bike had one component link across 16 specs. The generator agreed with all 294 live mappings in the 1986 Colnago catalogue. The four-language model page explicitly gives the frame tubing, Shimano Deore group, ITM bar and stem, Shimano chain and freewheel, Ambrosio Aero rims, ACI 2 mm stainless spokes and the Concor Mountain-Pro saddle in the MODA grid finish. The component-by-component Deore values in the CSV were derived from the group statement. [Original Colnago model page, p. 14](https://2velo.com/wp-content/uploads/2016/03/colnago-19860014.jpg).

| Spec | Link recommendation |
| --- | --- |
| Saddle 5645 | Add **Selle San Marco Concor Mountain-Pro** using Colnago source 142 and link the exact catalogue spec. The named model had no matching DB row at review. Record 5547 is Concor Supercorsa. Treat MODA as Colnago's specified finish and leave the installed rails, covering and weight unspecified. The 1987 Colnago catalogue also prints Concor Mountain-Pro. A later specimen carrying the Mountain Pro name supports the San Marco attribution and supplies no specifications for the 1986 version. |
| Crankset 5633 | Link **1797 Shimano FC-6206, 600EX Biopace triple** as a photo-based identification. Colnago's photo shows the five-arm silver spider, outer-ring windows beyond the bolts, dark triangular badge beside one chainring bolt and Shimano arm markings. These details match the August 1986 Shimano FC-6206 illustration, and the period off-road spread shows this pattern on Shimano's Deore XT build. The June 1984 dealer catalogue pp. 16–17 also specifies FC-6206 for Deore XT. Preserve the printed group wording. Ring sizes and crank length are unverified. |
| Rims 5642 | Keep **4892 Ambrosio Aero** at the printed-name level. The linked record gives no dimensions. Ambrosio California 12686 appears on the adjacent 1986 Super Mountain Bike and the 1987 Master, and the source gives no crosswalk from Aero to Off Road Durex 9771 or the Aerodynamic tubular 9481. Treat the original rim size and cross-section as unknown. |
| Rear derailleur 5632 | **4488 RD-M700 Deore XT** is the leading candidate from the rounded lower cage opening and the shape of the parallelogram and pivot cap. The August 1986 Shimano catalogue shows M700 and M700-SP 4489. The Colnago image does not give a readable logo, a definitive Superplate check or a discriminator for DB row 4490, the second-style M700. Earlier touring DE20 4479 shares some cage details. Leave the rear link open for stronger fitment evidence. |
| Front derailleur 5631, brakes 5635 and brake levers 5636 | **FD-M700 2497, BR-MC70 980 and BL-M700 428** are the period XT candidates if independent details confirm the M700 build. The photo shows a front mech, cantilevers and separate lever/shifter hardware without readable codes. Retain the existing unlinked specs. Shimano's dated 1986 material also establishes that the Deore MT60 series already existed in late 1986. The 1987 model page's explicit Deore SIS specification does not identify the 1986 parts. |
| Pedals 5637 and seatpost 5634 | The silver platforms suggest **PD-MX15 3966**, with PD-GX10 7557 also illustrated in Shimano's August 1986 off-road catalogue. The Colnago photo does not settle the code. The seatpost carries no readable model and Shimano Deore was transcribed from the group statement only. |
| Bar 5638 and stem 5639 | ITM is the manufacturer. The photo shows a flat bar with a separate stem and a front brake cable hanger, with no model markings. The 1988 ITM 500 ATB 9471 and Pioneer 9472 do not establish the 1986 identities. |
| Chain 5640, freewheel 5641, spokes 5643 and tyres 5644 | Shimano is explicit for the chain and threaded freewheel, without their part codes, speed or ratio. The ACI stainless 2 mm spoke value and generic knobbly tyre spec are descriptive under the current catalogue categories. |

The Colnago photo supports the crank model as an inference and the catalogue text identifies the saddle. [Shimano off-road build](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_18_main_image.jpg) · [Shimano Deore XT parts](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_19_main_image.jpg) · [Shimano FC-6206 illustration](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_20_main_image.jpg) · [Shimano FD-MT60 instructions, August 1986](https://si.shimano.com/en/pdfs/si/P-43/SI-P-43-000-00-ENG.pdf) · [Shimano RD-MT60 drawing 8610-U793](https://www.disraeligears.co.uk/site/shimano_deore_mt60_sgs_exploded_view_-_u793_october_1986.html) · [Selle San Marco Mountain Pro specimen](https://www.velosaloon.com/products/black-selle-san-marco-mountain-pro-mtb-saddle-from-the-1990s).

#### Applied saddle and crankset links — 2026-11-29

On user approval, added Selle San Marco Concor Mountain-Pro **12895** with source 142 and bounds set to the 1986 fitment. Linked Saddle 5645 → 12895 and Crankset 5633 → existing Shimano FC-6206 **1797**. Both links were previously NULL. The live bike has three links across 16 specs, including the existing Ambrosio Aero 5642 → 4892. The original spec values and provenance carry through from the source CSV. The model/year overrides preserve the approval scope. Explicit NULLs preserve the existing decisions for related saddle specs on the 1987 Super and Master and the two 1988 Master variants pending separate review.

The guarded transaction inserted one component and updated two specs, with zero changes on replay. The catalogue comparison across 118 sources reproduced the 15 pre-existing differences. Integrity reported zero errors and identical review findings, the saddle duplicate report returned no near pair for 12895, and all 14 test suites passed.

To restore, clear the two applied links, restore their `updated_at` to `2026-10-08 21:15:18`, revert the generator overrides, and remove 12895 after checking for other references.

### 1986 Super Mountain Bike component link review — 2026-11-29

Bike 307, source 142. Before the update, the bike had three links across 16 specs and the generator agreed with all 294 live mappings for the 1986 Colnago catalogue. Page 13 gives nickel-chrome Columbus Super Mountain tubing, the Shimano AL 11 group, ITM bars and stem, Shimano chain and freewheel, Ambrosio California rims, ACI 2 mm stainless spokes, special tyres and tubes, and a Concor Mountain-Pro saddle in the MODA grid finish. The individual AL 11 values in the CSV were derived from the group statement. [Colnago Super Mountain Bike, p. 13](https://2velo.com/wp-content/uploads/2016/03/colnago-19860013.jpg).

| Spec | Proposed link or decision |
| --- | --- |
| Front derailleur 5615, rear derailleur 5616 and rims 5626 | Keep **2458 Shimano FD-AL11**, **4446 Shimano RD-AL11** and **12686 Ambrosio California**. The Colnago catalogue names the rim. Sutherland's handbook supplies its dimensions and is the current component source. [Rim evidence](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#ambrosio-california-technical-provenance--2026-12-01). |
| Saddle 5629 | Link to **12895 Selle San Marco Concor Mountain-Pro**. The Super and Master pages explicitly name the same saddle model and MODA grid finish. The photographed Super has the gold grid cover. Use the existing record sourced to the same catalogue. [Colnago Master Mountain Bike, p. 14](https://2velo.com/wp-content/uploads/2016/03/colnago-19860014.jpg). |
| Crankset 5617 | Provisionally link to **1797 Shimano FC-6206, 600EX Biopace triple**. The photo shows a silver five-arm spider and lettered crank arm with dark, windowed triple rings. These details agree with Shimano's FC-6206 illustration and its gun-metal chainring option. **1776 FC-B124** shares the Biopace triple layout and was documented by Shimano in February 1986. The photo lacks a readable code, so the model remains a photo-based identification. [Shimano 1986 crankset guide](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_20_main_image.jpg) · [Shimano FC-B124 drawing](https://si.shimano.com/en/pdfs/ev/FC-B124-0720/EV-FC-B124-0720A.pdf). |
| Brakes 5619 and brake levers 5620 | The photo shows cantilevers and separate flat-bar levers. **1003 BR-AT50** and **448 BL-AT50** are period candidates. Shimano's 1986 catalogue also shows **980 BR-MC70** and **428 BL-M700**. The photo does not resolve the arm, clamp or pivot markings. Leave both links open. [Shimano 1986 off-road components](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_19_main_image.jpg). |
| Shifters | The bike has no dedicated Shifters spec. **7164 Shimano SL-MT50** is explicitly an AL-11 finger shifter on Shimano's 1984 p. 59, and the current DB dates extend through 1987. The photo shows bar-mounted controls without enough detail to distinguish SL-MT50 from other period friction shifters such as **7192 SL-AT50**. Leave it as a candidate with no new spec row. [Shimano June 1984 dealer catalogue, p. 59](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_59_main_image.jpg). |
| Pedals 5621 and seatpost 5618 | Black platform pedals are visible. **3966 PD-MX15** and **7557 PD-GX10** both have period evidence and the photo does not settle the model. The post has no readable model marking. |
| Handlebar 5622 and stem 5623 | The catalogue names ITM and the photo shows a braced Bullmoose-style cockpit. It gives no ITM model code. Existing ITM 500 ATB 9471 and Pioneer 9472 records document other stem forms from 1988. |
| Frame 5614, chain 5624, freewheel 5625, spokes 5627 and tyres 5628 | The source wording describes the tubing, Shimano drivetrain parts, ACI stainless spokes and tyres. No additional exact component models can be identified from those details. |

#### Applied saddle and crankset links — 2026-11-29

On approval, linked Crankset 5617 to Shimano FC-6206 **1797** from the photo evidence and Saddle 5629 to Selle San Marco Concor Mountain-Pro **12895** from the printed specification. Both links were previously NULL. The live bike has five links across 16 specs. The generator overrides cover the 1986 Super Mountain Bike and retain the original spec values and source 142. The guarded transaction updated two rows and affected zero rows on replay.

The generator comparison across 118 catalogues and 24,825 specs reproduced the 15 pre-existing differences. Integrity reported zero errors and identical review findings. All 14 test suites passed.

To restore the prior state, clear the two links, set both `updated_at` values to `2026-10-08 21:15:18` and revert the Super-specific generator overrides.

### 1986 Raid component link review — 2026-11-29

Bike 304, source 142. Before the update, the Raid had four links across 17 specs and the generator agreed with all 294 live mappings for the 1986 Colnago catalogue. The Raid's model page prints Shimano FD. AL 11 as a group, Universal brakes, a black engraved 3ttt Mod. 84 cockpit, Shimano chain and freewheel, black anodized Ambrosio Elite Aero rims, Gommitalia tubulars and a Concor saddle in MODA grid colours. The separate component lines derived from the groups should be checked against the illustration. [Colnago Raid catalogue page, p. 10](https://2velo.com/wp-content/uploads/2016/03/colnago-19860010.jpg).

| Spec | Proposed link or decision |
| --- | --- |
| Front 5562, rear 5563 and stem 5570 | Keep **2458 Shimano FD-AL11**, **4446 Shimano RD-AL11** and **8296 3ttt AR84N**. The AL11 front and rear decisions follow the earlier maker reconciliation. The original Italian text specifies a black Mod. 84 stem. |
| Brakes 5566 | Link provisionally to **1065 Universal AER**. The pictured front caliper has a similar deep body, side-pull layout and shoe hardware to the International on p. 3, where Colnago names the AER. The Raid's rear caliper is obscured by its bags and the front marking is illegible. Use the existing Brakes label and treat the link as a photo-based family identification. [International catalogue page](https://2velo.com/wp-content/uploads/2016/03/colnago-19860003.jpg) · [Marked Universal AER specimen](https://velobase.com/CompImages/Brakes/CD6401E9-6A24-4188-8DC1-837EE8475362.jpeg). |
| Brake Levers 5567 | Link provisionally to **474 Universal LR1**. The Raid and International show the same all-black hood and hooked blade profile with cables visibly exiting the tops. The LR1 specimen has this exposed cable entry and matching blade shape. The LR2 is the concealed-cable version. [Universal LR1 specimen and LR2 comparison](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=0&Enum=118&ID=EA385494-F849-42AD-9162-75D65756A464). |
| Rims 5573 | Clear the link to **4890 Ambrosio 19 Extra Elite Aero dynamic** on the Raid and keep the printed value. The period importer lists that Elite Aero Durex as grey and clincher, whereas Colnago prints black anodized Elite Aero and explicitly names tubular tyres. The photo does not show the rim bed or readable decals. **9481 Ambrosio Aerodynamic** is a tubular candidate without a crosswalk to the printed Elite name. See the [white Elite Aero fitment review](#1986-gentleman-sport-and-lady-sport-rim-review--2026-11-29) for Gentleman Sport 5590 and Lady Sport 5608. [1983 Ten Speed Drive Imports catalogue, Ambrosio rim listing](https://ebykr.com/library/ten-speed-drive-imports-catalog-1983/). |
| Crankset 5564 | The photo shows a Shimano-style five-arm triple. **1797 FC-6206** is plausible alongside **1776 FC-B124**, which Shimano's February 1986 drawing already documents. Bridgestone's 1986 MB-2 specifies FC-B124 with 600EX outer and middle rings, so the ring profile alone cannot distinguish the two. The Raid photo lacks a readable crank code, and AL11 supplies no coded crank. Leave the fitment open. [Shimano FC-6206 illustration](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_20_main_image.jpg) · [Shimano FC-B124 drawing 8602-U720A](https://si.shimano.com/en/pdfs/ev/FC-B124-0720/EV-FC-B124-0720A.pdf) · [1986 Bridgestone catalogue, p. 26](https://ebykr.com/library/bridgestone-bicycle-catalogue-1986/). |
| Seatpost 5565, pedals 5568 and handlebars 5569 | Colnago does not give a post or pedal code. The existing AL11-derived placeholders carry no exact model evidence. The handlebar is a 3ttt drop bar and its tape hides the model markings. |
| Chain 5571, freewheel 5572, spokes 5574 and tyres 5575 | Preserve the source wording. Shimano and Gommitalia are given without a model, gearing or tyre size. The ACI stainless spokes are descriptive under the current categories. |
| Saddle 5576 | Concor in MODA grid colours specifies the family and covering pattern. The side profile and finished surface do not identify the shell or rails. The older Concor-family decision stands. |

#### Applied brake and rim link changes — 2026-11-29

On user approval, linked Brakes 5566 from NULL to Universal AER **1065** and Brake Levers 5567 from NULL to Universal LR1 **474**, both from the photo evidence above. Cleared the Ambrosio clincher link **4890** on Rims 5573 and kept the catalogue wording. The generator applies all three decisions to the 1986 Raid. Source 142 and the original labels and values are intact. The live Raid has five links across 17 specs. See the [Gentleman Sport and Lady Sport rim review](#1986-gentleman-sport-and-lady-sport-rim-review--2026-11-29) for the white Elite Aero specs.

The guarded transaction updated three rows and affected zero rows on replay. The generator comparison across 118 catalogues and 24,825 specs reproduced the 15 pre-existing differences. Integrity reported zero errors and identical review findings. All 14 test suites passed.

To restore the prior state, clear the links on 5566 and 5567, restore 5573 to 4890, set `updated_at` on all three specs to `2026-10-08 21:15:17` and revert the three generator overrides.

### 1986 Gentleman Sport and Lady Sport rim review — 2026-11-29

Colnago prints white Ambrosio Elite Aero rims and Gommitalia tubulars for both the Gentleman Sport (bike 305, Rims 5590 and Tyres 5592) and Lady Sport (bike 306, Rims 5608 and Tyres 5610). The Italian, English, French and German text agrees on both pages. The photographs show light-coloured rim sidewalls and gumwall tyres, with no readable rim model decal or visible tyre bed. The live wording and the CSV agree with the catalogue. Before the correction, these were the only two live links to **4890 Ambrosio 19 Extra Elite Aero dynamic**. [Gentleman Sport, p. 11](https://2velo.com/wp-content/uploads/2016/03/colnago-19860011.jpg) · [Lady Sport, p. 12](https://2velo.com/wp-content/uploads/2016/03/colnago-19860012.jpg).

The 1983 Ten Speed Drive Imports catalogue, p. 15, describes Elite Aero Durex as a grey, heat-treated clincher. The photographed 19 Extra Elite Aero dynamic specimen carries both the Elite and Durex decals and has a clincher profile. The importer lists Aerodynamic separately among its racing rims. **9481 Ambrosio Aerodynamic** fits the tubular description, but the reviewed sources do not establish an Elite Aero name or a white finish for that model. **9482 Ambrosio Aero Elite** is documented in the DB from 1988 and supplies no evidence of a 1986 white tubular variant. [Ten Speed Drive Imports, p. 15](https://ebykr.com/library/ten-speed-drive-imports-catalog-1983/) · [Marked 19 Extra Elite Aero dynamic specimen](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=13&Enum=107&ID=3AC48FCE-E71A-45B0-B09E-4CD824C5A307).

A period Ambrosio listing that ties the white rim to a part code or a clear original rim decal and tyre-bed photo could establish the exact fitment.

#### Applied rim link corrections — 2026-11-29

On approval, cleared Rims 5590 and 5608 from 4890 to NULL and added model- and year-specific generator overrides. Live readback confirmed the original rim and tyre wording and source 142 for both bikes. The guarded transaction updated two rows and affected zero rows on replay.

The generator comparison across 118 catalogues and 24,825 specs reproduced the 15 pre-existing differences. Integrity reported zero errors and identical review findings. All 14 test suites passed.

To restore the prior state, relink 5590 and 5608 to 4890, set their `updated_at` to `2026-10-08 21:15:18` and revert the white Elite Aero generator override.

## Other copies seen, not loaded (2026-10-10)

- https://saarf.london/2012/12/06/colnago-catalog-1982-1983/ (011..111.jpg):
  the same "Yes advertising" sheet set as `1979_colnago_spec.csv` (Export,
  Beppe Saronni Giro d'Italia, Mexico Oro, International, Roger de Vlaeminck
  Parigi-Roubaix, Mexico, Super, Nuovo Mexico / Super framesets, plus a
  clothing sheet Art. 101-113), identical text. saarf titles it "1982-1983"
  without giving a reason. Kept at 1979: Saronni won the Giro in 1979 and in
  1983, but he was world champion from late 1982 and the sheet doesn't say
  so; Nuovo Mexico Profil, the Super Record parts and the Roger de Vlaeminck
  Paris-Roubaix bike all point to the late 1970s. No DB change.
- https://saarf.london/2012/12/06/colnago-catalog-mid-1970s/
  (colnago_brochure_11..31, colnago_mexico_accessories1,
  colnago_mexico_first_generation1): the "la bicicletta dei campioni"
  brochure listed above as the 1973 brochure — Super-Pantografata (detail
  captions only), the Eddy Merckx racing bicycle (photo only, "exclusive
  builder for Italy"), an accessories photo, and a first-generation Colnago
  Mexico "extra light with material special Titanio". No component specs, so
  not transcribed.
- http://bulgier.net/pics/bike/Catalogs/Colnago-73-75-ish(Mexico)/ (checked
  2026-10-27): the same five images (Colnago brochure 1-3, Colnago Mexico
  accessories, Colnago Mexico First Generation), up to 2316px but the same
  captions only. Not transcribed.
- http://bulgier.net/pics/bike/Catalogs/Colnago-89/ (col1-col7, checked
  2026-10-27): the 1989 35th-anniversary pack already listed as not
  transcribed above: "35 1954-1989" cover, C35 carbon frame and complete
  C35 photos (no captions or specs), and the La Bicicletta "Carbitubo" press
  reprint (frame construction text only). Not transcribed.
- [Bikalog's 1989 C35 PDF](https://bikalog.org/api/view/Colnago/1989/colnago-1989-c35.pdf)
  checked page by page 2026-11-20: the same seven-page pack, with the
  anniversary cover, bare C35 frame and complete C35 photographs, then the
  Carbitubo cover and three-page frame-construction article. It adds no written
  C35 component specifications; the illustrated build alone does not establish
  a catalogue specification. No bike or component changes were made.
- https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1981.html
  (checked 2026-10-27, 5 images): "Colnago International" and "Colnago Super"
  sheets are the same "Yes advertising" sheets as `1979_colnago_spec.csv`
  (International a)-m) list word for word; Super frame text identical); the
  blog dates them 1981, saarf 1982-83, we keep 1979. The other two pages are
  Bikecology's 1981 US catalogue pp. 6-7 ("New 1981 style with full chrome
  forks", "Colors available for 1981"): Super (49-65cm, $425; Columbus SL
  49-57 / SP 58-65) and Mexico (54-63cm, $475; Columbus Record) framesets
  only, Campagnolo Super Record dropouts, Cinelli cast BB, plus accessories
  (3ttt Record stem, Campagnolo Super Record seat post and chainring). Not
  loaded: framesets with no build spec, from a retailer.

## 1987 Colnago — `1987_colnago_spec.csv` (15 bikes, 240 specs, 118 linked)

- Source: https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html
  (23 scans `1.png`..`23.png`, ~930px, the R.S.C. register copy): "Colnago.
  Catalogo generale 1987", the 1986 catalogue's successor, same four-language
  prose layout; transcribed from the Italian and English blocks. Country IT
  (`CATALOGUE_COUNTRY` '1987|colnago'). Loaded 2026-10-27.
- Bikes: Classic International (Ofmega Premier + Universal AER, Colnago
  signed), Junior Special (Columbus GT, Ofmega Super Competizione crank,
  Modolo Flash brakes, Campagnolo 980 derailleurs, Ofmega Master headset /
  hubs / pedals, Everest chain + freewheel), Junior 105, Junior SIS 600 and
  Junior Victory (separate rows; Junior frames are 50-62cm adult sizes, so in
  scope), Esamexico S.R. / C-Record 180 (Columbus SL Exacolnago), Master S.R.,
  Master America C-Record 180 (Regal saddle), Master Krono S.R. / C-Record 180
  (disc wheels noted in Extras), Super S.R., Superissimo SLX S.R., Super
  Mountain Bike (Shimano AL 11), Master Mountain Bike (Deore SIS).
- Not loaded (user decision): the six frameset pages (Classic International,
  Super, Superissimo SLX, Esamexico, Master, Master Krono); they were dropped
  from the CSV before generating.
- Values reuse the 1986 strings so its overrides apply (115 links with no new
  override). New overrides, all bike-specific so no other catalogue changed
  (regression over all 63 CSVs: only 1987 Colnago 115 -> 118): Junior 105 ->
  1050 series FD 2462, RD 4449, FC 1778, BL 406 (the generic 'shimano 105'
  range would pick Golden Arrow); Junior SIS 600 -> BR-6208 972, BL-6208 421;
  Master America rims "Campagnolo Victory or Ambrosio Metamorphosis ..." -> null.
- Judgement: Junior Victory RD -> 4169 Victory S3 via the existing 1987+ range
  (catalogue says "Victory 86"); Junior SIS 600 FD stays on FD-6207 2481 (no
  FD-6208 row). C-Record 180 brakes -> 583 as 1986 (2026-10-28). Left unlinked: Concor
  saddles, bare 3ttt / ITM bars and stems, Gommitalia tyres, Formula Inox
  spokes, AL 11 and Deore SIS groups, Ofmega Premier crank / seatpost / pedals.
- Deore SIS linked 2026-10-28 (1987 Master Mountain Bike; ranged 'shimano deore sis' overrides, 1987-89 /
  -93): FD-MT60 2496, RD-MT60 4487, BR-MT60 978 (the MT61 979 is the other Deore cantilever; MT60 taken as the
  base model), BL-MT60 427, PD-MT60 / 61 3965. Seat post stays unlinked (no Deore post row). Crankset linked 2026-10-31 to FC-MT60 1809 (row dated 1988; the
  1987 Peugeot Normandie also shows it in 1987). The 1986 plain "Shimano Deore" stays unlinked (DE series ended 1984, XT M700 ran to 1986; undecidable).
  "Shimano AL 11" (Super Mountain Bike 1986-87, Master Mountainbike AL 11 SIS 1988) has no DB rows.
- Colour pages (standard, MODA grid, bicolour codes 01-25) not transcribed.

### 1987 Classic International component link review — 2026-11-29

Bike **762**, source **285**. Live readback found six links across 16 specs,
and the generator agreed with all 240 stored mappings for the 1987 catalogue.
The complete-bike page specifies Columbus SL Cromor, Colnago-signed Ofmega
Premier and Universal AER, engraved black 3ttt Mod. 84 cockpit, Everest Special
Cromo chain and freewheel, black Ambrosio Metamorphosis Servizio Corse rims,
Formula Inox spokes, Colnago Gommitalia tubulars, and a Concor saddle. The
complete bike is offered in MODA red or blue. [Colnago catalogue, scan 11](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgkKUPBKv4DI2RD1tXwn7rkJ1Gs7CI0BgaziIFwbMVQ_79MygrvFLPAHEOkgTMHPgE7qGfbad5fDrfB9MGHakLEocfDd6pVrd5b2r28IeTU99RVsOv-J9V8BEPSg3omwteicVYExNkoc2xO/s1600/11.png).

| Spec | Link recommendation |
| --- | --- |
| Brake levers **12993** | Link provisionally to **474 Universal LR1**. The catalogue photo shows exposed housings leaving the tops of black lever bodies and hooked blades, matching the LR1 specimen. LR2 476 routes its cable under the tape. The text names the AER brakeset and gives no lever code. The 1986 International brochure shows the same lever shape and cable routing. [1986 International page](https://2velo.com/wp-content/uploads/2016/03/colnago-19860003.jpg) · [LR1 specimen and LR2 comparison](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=0&Enum=118&ID=EA385494-F849-42AD-9162-75D65756A464) · [Colnago-marked LR1 specimen](https://bikerecyclery.com/nos-colnago-universal-lr1-aer-brake-levers-non-aero-black-plastic/). |
| Freewheel **12998** | Propose a catalogue-sourced **Everest Special Cromo** freewheel record at the printed-name level. Scan 11 expressly applies the name to both the chain and the freewheel. The Esamexico page calls its freewheel **Nova Cromo**, and the 1986 catalogue uses both names as well. The live search found Cromo Nova 9145, Nova 2060 and Special Oro 2064/2065, with no direct Special Cromo match. Record 1986–87 as years of documented fitment. Leave tooth count, sprocket count, threading and equivalence to other Everest models unspecified. The four matching 1986 freewheel specs are 5379, 5395, 5589 and 5607. [1987 Esamexico page, scan 12](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjiWBTvzM9QcMK1WaKdPClSjgbofqYmjXB60pB4lWN8f6B5IzGU9MhmjUCdZ3iQ9bvZyz_qjY2WT4hy8i3x1cXrGbt4zgSXqKIi09CzcWGxVewjPCxabRERJgk4yfVSF5iFvBfIG0HPzlNR/s1600/12.png) · [1986 Colnago catalogue](https://ebykr.com/library/colnago-1986-catalogo-generale/) · [1988 freewheel guide, scan 38](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_38_main_image.jpg). |
| Crankset **12990**, seatpost **12991**, pedals **12994** | Leave these group-derived values open. The photo shows a five-arm double, a silver post and a quill-style pedal. The 1985 Premier test documents the shifting set, and the 1988 guide lists Ofmega's Mistral, Super Competizione, Master and Mundial cranks under their own names. An earlier International specimen shows a signed Ofmega crankset and post, with no base-model code for this fitment. It is evidence for the signed finish, with no secure crosswalk to the 1987 build or to an existing crank, post or pedal row. [1985 Premier test](https://www.disraeligears.co.uk/site/bicisport_1985_april_-_il_nuovo_gruppo_ofmega.html) · [1988 crankset guide, scan 21](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_21_main_image.jpg) · [Signed International specimen](https://classiccycleus.com/1985-colnago-international/). |
| Handlebar **12995**, saddle **13002**, tyres **13001**, spokes **13000**, frame material **12987** | Keep the text. The 3ttt bar's bend code is unreadable and Mod. 84 identifies the stem. Concor is the saddle family and the MODA grid visible in the photo does not distinguish the shell or rails. The tyre name gives the OEM branding and construction without a Gommitalia model, the spoke name gives Formula Inox without a model or gauge, and the frame line specifies tubing. |

Retain **2419/4359** for the Ofmega Premier derailleurs at model level,
**1065** for Universal AER calipers, **8296** for the black AR84N stem,
**1364** for the Everest Special chain and **4899** for the Ambrosio
Metamorphosis rim family. The exact Servizio Corse finish stays in the
specification text. The six existing links were within their recorded
dates. The catalogue group wording and photo give no individual shifter,
headset or hub code.

#### Applied brake lever and freewheel links — 2026-11-29

On user approval, linked brake lever spec **12993** to Universal LR1 **474**
and freewheel spec **12998** to the new Everest Special Cromo **12896**.
Both specs previously had NULL links. Source **285** documents the named
freewheel. Its 1986–87 bounds record the dated Colnago fitments. Its UUID
is `2371b9ee-986b-44bd-a618-33b0744b5d12`. The generator overrides cover
the 1987 Classic International. Readback found eight links across 16 specs.
The four matching 1986 freewheel specs were linked in a [later approved pass](#applied-freewheel-brake-and-saddle-links--2026-11-29).

The transaction inserted one component and updated two specs. Replay changed
zero persistent rows. The comparison across 118 catalogues and 24,825 specs
reproduced the same 15 unrelated pre-existing generator differences. The
integrity report found zero structural errors and the same review findings.
Everest duplicate scans found no exact, near or parenthetical pairs. All 14
test suites passed.

To restore the previous state, clear the two links, restore both
`updated_at` values to `2026-10-27 19:29:11` UTC, revert the two overrides and
check all references before deleting the new freewheel.

### 1987 Super Mountain Bike component link review — 2026-11-29

Bike **775**, source **285**. Live readback found three component links across
16 specs. The generator agreed with all 240 stored mappings for 1987 Colnago.
The model page prints the Shimano AL 11 Biopace group, ITM bar and stem,
Shimano chain and freewheel, Ambrosio California rims, Formula Inox 2 mm
spokes, special tyres and tubes, and a Concor Mountain-Pro saddle. Individual
crank, brake, lever, post and pedal values were derived from the group
statement in the CSV. [Colnago Super Mountain Bike, scan 18](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHxnmPzWXfNDZpdD2ZBOkTpMTidq_6sK_MEJpoypI6ntO9dyAvCT_AhdE7PqvTo427sU6_GIkV_WBukeDmJPhJ0ts6oQf8od4tMn2Jz7mnwjNQrHP9keLvWAuhid8CtUS1zaAjd3a7Ynli/s1600/18.png).

| Spec | Proposed link or decision |
| --- | --- |
| Saddle **13210** | Link **12895 Selle San Marco Concor Mountain-Pro**. Colnago prints the full model name. Extend the record's observed fitment range from 1986 to **1986–87** and describe the 1987 attestation alongside the original 1986 source. The photographed Super has a blue cover. Keep cover material and rails unspecified. |
| Crankset **13198** | Provisionally link **1776 Shimano FC-B124 Biopace Touring Triple**. The 1987 photo shows silver, windowed triple rings and the yellow Biopace decal, with a broad recessed crank face, raised polished edges and a visible centre hex. Those details together match Shimano's FC-B124 illustration more closely than the smoother arm and different cap in the FC-6206 illustration. The 1986 Super photo shows dark rings and supports its own 1797 link. The yellow sticker also appears on other Shimano models. The 1987 Super and adjacent Master images show virtually identical poses and hardware despite different printed groups, so these photos supply one visual clue and no independent fitment confirmation. Preserve the AL 11/Biopace wording as source evidence and keep tooth counts and arm length unspecified. [Shimano FC-B124, December 1986 catalogue, scan 19](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1987_scan_19_main_image.jpg) · [Shimano FC-6206, 1986 scan 20](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_20_main_image.jpg) · [Colnago Master Mountain Bike, scan 19](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjpdfemEMSj6WU6F1hTmF2-ALrAGfISTiWOTatJqu7_qoUthKW9EuhB9YPgg9pz_CKe0lerZq99hKSBQu4KFjzIr-HtzsXmbT38E84WjIiTnwOHZ_1X_Lhpefn7XPlzxTPg0dOMs1R5h4Ay/s1600/19.png). |
| Front **13196**, rear **13197** and rims **13207** | Keep **2458 FD-AL11**, **4446 RD-AL11** and **12686 Ambrosio California**. The derailleur links follow the printed group. The rim is named explicitly. The existing California/Off Road Durex identity question remains open. |
| Brakes **13200**, levers **13201**, pedals **13202**, post **13199** | The photo shows cantilevers, flat-bar levers, silver cage pedals and a silver post. Shimano AT50 (**1003/448**) is a period brake/lever candidate, and Deore MT60 (**978/427**) shares some features. Pedal possibilities include **3966 PD-MX15** and **3965 PD-MT60/61**. The photo gives no distinguishing part marks. Retain the text. [Shimano AT50 and MX15, 1986 scan 19](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_19_main_image.jpg) · [Shimano Deore, December 1986 catalogue, scan 24](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1987_scan_24_main_image.jpg). |
| Bar **13203**, stem **13204**, chain **13205**, freewheel **13206**, frame **13195**, spokes **13208**, tyres **13209** | Keep these as source text. The ITM cockpit and Shimano drivetrain values give makers without model numbers. The 1987 stem looks like a separate raised stem, with no code to connect it to the 1988 ITM 500 ATB **9471** or Pioneer **9472**. The other entries specify tubing, spoke maker and gauge, or tyre type. Shimano lists the AL-11 **SL-MT50 7164** finger shifter, but Colnago gives no dedicated shifter spec or readable code on the photo. |

#### Applied saddle and crankset links — 2026-11-29

On user approval, linked saddle spec **13210** to **12895** and crankset spec
**13198** provisionally to **1776**. Both links were previously NULL. Bike 775
now has five links across 16 specs. The generator overrides apply to the 1987
Super Mountain Bike and preserve the original spec values. The adjacent 1987
Master also names the saddle, and its separate spec was linked in a [later
approved pass](#applied-freewheel-brake-and-saddle-links--2026-11-29).

Extended the saddle's documented fitment from 1986 to **1986–87** and updated
its description to record both catalogue years. Source 142 and the two 1986
links were preserved. This is a fitment range supported by the Colnago
catalogues. The transaction updated one component and two specs. Replay changed
zero persistent rows. Across 118 catalogues and 24,825 specs the generator
comparison reproduced the 15 pre-existing differences. The integrity report
found zero structural errors and identical review findings. All 14 test suites
passed.

To restore the previous state, clear the two links, restore both
`updated_at` values to `2026-10-27 19:29:13` UTC and revert the 1987 overrides.
Restore saddle 12895's `year_to` to 1986 and its original description,
`Mountain-bike saddle listed for the 1986 Colnago Master Mountain Bike in the MODA grid finish.`

## 1988 Colnago — `1988_colnago_spec.csv` (28 bikes, 306 specs, 126 linked)

- Source: 2velo 1988 group (01-2 .. 22.jpg, 30 pages, `?w=1400`), cover "1988 Colnago Concept" (Ferrari Engineering); intro says Colnago went to Ferrari "in late 1986" and "a year of design and testing" followed. Four-language prose per model; transcribed by hand from the Italian / English blocks. data_source 264, country IT (as 1986).
- Rows: 16 complete bikes, one per group variant as 1986 (Carbon Volo C-Record; Super Krono 26"-28" Santé / Chorus; Master Krono 26"-28" C-Record; Masterpiù Santé / Chorus / Croce d'Aune and Masterpiù America C-Record; Conic SLX Total Spiral Chorus / Super Record / C-Record; Super Chorus; Super Sprint (GPM, Modolo Mach-3, Campagnolo 980 RD); Super Sprint International (Ofmega Super Competizione, Colnago signed); Master Mountainbike AL 11 SIS / Deore XT SIS) and 12 Frameset rows (Carbon Volo, Master, Masterpiù, Master Krono, Special Krono, Conic SLX Total Spiral, Esamexico, Superissimo SLX, Super, Super Sprint Frameset, Duall, Master Mountainbike). The Super Sprint frame is titled "Super Sprint Frameset" so it doesn't key onto the complete Super Sprint. Track versions ("also for track with ...") noted in Extras, not rows. Standard colours page (01-08) not recorded.
- Values reuse the 1986 wording ("3ttt, black, pantographed", "3ttt mod. 84", "3ttt special aerodynamic ox-horn bend", Gommitalia tubulars), so the 1986 picks carry over; group names fanned to Shifters as well (as 1988 Bianchi).
- New ranged overrides: Santé FD-5000 2533, FC-5000 1841, BR-5000 1008, SL-5000 6190; Croce d'Aune FD 2288, RD short cage 4112, crank 1489, Delta brakes 567, levers 223, pedals 3703 B620-A, seatpost 5742 C0R2; Deore XT SIS FD-M730 2499, RD-M730 4491 (matcher hit the bare undated 4496), FC-M730 1810, BL-M730 429, SL-M730 6159; Ofmega Super Competizione crank 1703; Chorus shifters 7027 A281; Regal saddle 5561. Other catalogues unchanged.
- Left unlinked: C-Record brakes (existing null; Delta vs Cobalto in 1988), Santé RD (5000 / 5001) and levers (BL-5001 / 5002), Deore XT brakes (BR-M730 / M731), pedals (PD-M730 / M731) and seatpost (SP-M730 dated from 1989), Shimano AL 11 SIS, bare Gipiemme, Gommitalia, Concor and ITM. Ambrosio California was subsequently linked to 12686; see [rim reconciliation](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#ambrosio-california-coverage-triage--2026-11-25). Possible duplicate rows: Everest freewheels 9145 "Cromo Nova" (hit by "Everest Cromo") and 2060 "Nova" (hit by "Everest Nova Cromo").

### 1988 Super Krono Santé brake lever evidence — 2026-12-04

Bike **729**, source **264**, lists Santé and Chorus on one page with a
shared photograph. The pictured crank has a polished finish, windows in
the outer ring and visible ring fasteners consistent with Campagnolo's
April 1988 Chorus chainwheel. Shimano's Santé FC-5000 reference shows a
painted crank with flush-fitting bolts and an unwindowed Biopace outer
ring. The portrait offers no identifiable Santé build view. The white
hoods and side view of the blades give no readable lever marking or reach
measurement. [Colnago catalogue, p. 18](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1988-colnago-catalog-p18.jpg)
· [Campagnolo Chorus chainwheel](https://ebykr.com/wp-content/uploads/2026/12/ebykr-campagnolo-chorus-brochure-april-1988-p07.webp)
· [Shimano Santé sales manual, p. 16](https://ebykr.com/wp-content/uploads/2026/11/ebykr-shimano-sante-sales-manual-about-1987-p09-scaled.webp).

Shimano lists **447 BL-5001** at 97.5 mm standard reach and **7216 BL-5002**
at 87.5 mm short reach. Both share the hood options, and Shimano's November
1987 service sheet lists both with the BR-5000 49-type caliper. The caliper
link **12595 → 1008** therefore supplies group and compatibility evidence
only. The catalogue copies reviewed reproduce the shared view. A marked
lever or measurable reach in a published build-specific view, or a coded
build sheet, would distinguish the two candidates. [Shimano reach and weight evidence](../../../ingest-component-catalog/references/known-catalogs/shimano.md#santé-brake-lever-reach-and-weight--2026-12-04)
· [Shimano BR-5000 service sheet](https://si.shimano.com/en/pdfs/si/R-12/SI-R-12-000-00-ENG.pdf#page=1).

**Applied and validated on user approval, 2026-12-04.** Cleared **12596 → 447**
and added a scoped generator override for the 1988 `Super Krono 26"-28" Santé`
brake lever value ahead of the general Santé mapping. Readback confirmed
label **50**, raw label `Brake Levers`, value `Shimano Santé`, source **264**
and a NULL component link. The Super Krono caliper **12595 → 1008** and
Masterpiù lever **12647 → 447** read back as before.

The guarded update affected one spec and replay affected zero rows. Before
application, the generator comparison isolated the intended unlink. After
application, the comparison across 118 catalogues and 24,870 specs reproduced
the same 15 pre-existing differences. The integrity report showed zero
structural errors and the same review findings. All 14 test suites passed.

To reverse, restore **447** from NULL for spec **12596** with the identity
above, restore its stored `updated_at` of `2026-11-06 09:48:23` and remove the
scoped override.

### 1988 Super Sprint International component link review — 2026-11-29

Bike **741**, source **264**. The live bike has two links across 19 specs.
The generator agreed with the live mappings across all 271 specs checked in
`1988_colnago_spec.csv`. The International page specifies an Ofmega Super
Competizione group and Colnago-signed bar and stem. The adjacent Super Sprint
page gives a GPM group, a Campagnolo 980 rear derailleur, Modolo Mach-3 brakes
and an ITM bar and stem. Both pages use the same bicycle photograph, down to
the pedal positions, cable loops and saddle. The photograph therefore cannot
establish which parts belong to the International build. The period material
reviewed did not supply a separate coded build sheet. [Super Sprint, p. 25](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=25)
· [Super Sprint International, p. 26](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=26).

| Spec | Review |
| --- | --- |
| Crankset **12802**, pedals **12806** | Retain **1703 Ofmega Super Competizione (road, 2nd version)** and **3884 Ofmega Super Competizione**. The 1988 Italian parts guide documents both component names in its respective categories. The links represent the printed group and period parts evidence. The shared photograph cannot verify the pictured crank revision or pedal model. [Cranksets, scan 21](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_21_main_image.jpg) · [Pedals, scan 31](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_31_main_image.jpg). |
| Shifters **12799**, front derailleur **12800**, rear derailleur **12801**, seatpost **12803**, brakes **12804**, brake levers **12805** | Leave open. These entries come from expanding the printed group name. The period guide names Ofmega Premier, Master, Linea, Vantage and Alpine shifting parts separately and supplies no Super Competizione cross-reference. The Campagnolo 980 **4087** and Modolo Mach-3 **878** are named for bike **740** on p. 25. The 1986–87 International pages name Premier, so that earlier fitment cannot establish these parts for 1988. [Rear derailleurs, scan 05](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_05_main_image.jpg) · [Shifters, scan 24](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_24_main_image.jpg). |
| Handlebar **12807**, stem **12808** | The black 3ttt AR84N **8296** is the leading stem candidate. The shared photo shows a black Colnago-script quill with a profile similar to the black 3ttt Mod. 84 specified elsewhere by Colnago. The adjacent ITM specification and lack of a readable maker mark leave the stem open pending a stamped original or a coded build sheet. The Colnago signature alone supplies no bar model. [1986 Colnago Mod. 84 specification](https://2velo.com/wp-content/uploads/2016/03/colnago-19860003.jpg) · [Period AR84 guide, scan 02](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1985_november_-_i_componenti_da_corsa_scan_02_main_image.jpg). |
| Saddle **12814** | The print says San Marco and the blue saddle in the photo reads Concor. This supports a photo annotation at family level. The photo cannot distinguish a Concor variant or verify it as International fitment. |
| Chain **12809**, freewheel **12810**, rims **12811**, spokes **12812**, tyres **12813** | The catalogue gives Fossati, Everest, Ambrosio, Formula Inox and Gommitalia tubulars. These identify makers or construction without the model detail needed for a link. The longer Everest names from earlier Colnago catalogues do not identify these components. |
| Frame **12797**, fork **12798**, extras **12815** | Retain the catalogue text. The catalogue provides no separate headset, hub or bottom-bracket specification for the International. |

No component rows, spec values or links were edited in this review.

### 1988 Masterpiù Santé component link review — 2026-11-29

Bike **732**, source **264**. Live readback found seven links across 17 specs.
The generator agreed with all 271 live mappings for the 1988 catalogue. Colnago
uses one page and one photo for Shimano Santé, Campagnolo Chorus and
Croce d'Aune. The pictured polished, windowed crank differs from Shimano's
pearl-white FC-5000 with a dark Biopace outer ring. The photo therefore gives
no direct evidence for the individual Shimano parts on the Santé build. [Colnago
catalogue, p. 21](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=21)
· [Shimano Santé, December 1987, scan 14](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1988_scan_14_main_image.jpg).

| Spec | Proposed link or decision |
| --- | --- |
| Rear derailleur **12643** | Provisionally link **4535 Shimano RD-5001 / RD-5001-LS** as the 1988 Santé group default. Shimano's December 1987 catalogue for model year 1988 calls this generation new and shows it alongside the SL-5000 shifters and FC-5000 crank. The dealer sales manual and August 1988 guide also list it. The 1987-launch **RD-5000 4534** remains plausible as carryover. Colnago gives no model code, sprocket range or cage length. This is a group-based proposal for bike 732 and does not establish the exact rear derailleur on a delivered bicycle. [Shimano original launch brochure](https://www.disraeligears.co.uk/site/shimano_sante_-_brochure.html) · [Shimano dealer manual](https://equusbicycle.com/bike/shimanosante/index.html) · [August 1988 Shimano catalogue](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1988_-_scan_14.html). |
| Shifters **12641**, front derailleur **12642**, crankset **12644**, brakes **12646**, levers **12647** | Keep **6190 SL-5000**, **2533 FD-5000-B/F**, **1841 FC-5000**, **1008 BR-5000-49** and **447 BL-5001**. These are period group mappings. BL-5001 is already linked as the standard 97.5 mm reach option. BL-5002 is the short 87.5 mm option, and Colnago provides no reach measurement. [Shimano 1988 model-year components, scans 14–15](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987.html). |
| Stem **12650**, rims **12651** | Keep **8296 3ttt AR84N** from the black Mod. 84 specification and **4899 Ambrosio Metamorphosis** from the printed rim name. The bike's spec preserves the black Servizio Corse wording. |
| Seatpost **12645**, pedals **12648** | Keep both links open. These values were derived from the printed group name. Shimano's 1988 Santé pages and its dealer sales manual name no dedicated Santé post or pedal. The shared Colnago photo supplies no Shimano fitment code. |
| Handlebar **12649**, saddle **12654**, tyres **12653**, spokes **12652**, frame **12639**, fork **12640**, extras **12655** | Keep the catalogue wording. Mod. 84 identifies the stem, and the taped 3ttt bar has no readable bend code. Colnago names the Concor family without specifying the exact yellow saddle variant, and the Gommitalia tubulars and Formula Inox spokes lack model references. Frame, chrome details and the separate track option are descriptive. |

Colnago does not specify a headset, hub, chain or rear cluster separately
for the Santé road build.
Shimano offers both the MF-5000 threaded freewheel and FH-5000 / CS-5000
freehub and cassette, so the rear derailleur proposal supplies no basis
to add drivetrain rows.

#### Applied provisional rear derailleur link — 2026-11-29

On user approval, linked rear derailleur **12643** from NULL to Shimano
**4535 RD-5001 / RD-5001-LS**, based on Shimano's 1988 Santé documentation.
Bike 732 now has eight links across 17 specs. The override covers only this
bike title and model year. Super Krono spec 12592 and Raleigh spec 17882
remain open. Stored wording and source 264 were preserved.

The guarded transaction updated one spec and changed zero persistent rows
on replay. Live readback and the generator comparison across 118 catalogues
and 24,825 specs found the approved mapping and the same 15 pre-existing
differences. The integrity report found zero structural errors and the same
review findings. All 14 test suites passed.

To restore the previous state, clear the link on 12643, restore its
`updated_at` to `2026-10-24 15:10:48` UTC and remove the scoped override.

### 1988 Master Mountainbike AL 11 SIS component link review — 2026-11-29

Bike **742**, source **264**. Live readback found one linked spec out of 13.
The generator agreed with all 271 live mappings for the 1988 catalogue.
Scan 27 repeats Shimano AL 11 SIS across all four languages without component
codes. The eight Shimano values in the database come from this single group
statement. Colnago gives the frame tubing, rim model, spoke maker and gauge,
tyre maker and saddle name separately. [Colnago 1988, pp. 27–28](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=27).

| Spec | Proposed link or decision |
| --- | --- |
| Saddle **12828** | Link **12895 Selle San Marco Concor Mountain-Pro** at model level and extend documented fitment to **1986–88**. The AL 11 SIS and adjacent Deore XT SIS pages both print Mountain-Pro, continuing the full Concor Mountain-Pro name used in the 1986 and 1987 Colnago MTB catalogues. The p. 27 photo shows a black saddle, while p. 28 shows red. The text gives no rail or cover material. This proposal covers 12828. [1986 catalogue](https://ebykr.com/library/colnago-1986-catalogo-generale/). |
| Crankset **12820** | Provisionally link **1776 Shimano FC-B124 Biopace Touring Triple** from the catalogue photo. The broad recessed drive-side arm, polished raised edges, exposed centre hex, windowed silver triple rings and yellow decal match the FC-B124 plate and the crank pictured on the 1987 Super. The 1988 FC-MT60 also uses a yellow decal and similar rings, so the crank arm profile carries the comparison. Ring counts and crank length are unverified. This is evidence for the pictured crank and does not identify the other components sold under the group wording. [Shimano FC-B124 illustration](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1987_scan_19_main_image.jpg) · [Shimano FC-MT60 illustration](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1988_scan_28_main_image.jpg). |
| Rear derailleur **12819** and shifters **12817** | **4523 RD-M531-GS** is a leading period candidate. The pictured rear mech has a long silver cage and a dark circular outer pivot resembling Shimano's MS-series illustration. The model markings are unreadable, and the photograph does not settle the distinction from other Light Action or Deore long-cage parts. Shimano explicitly pairs RD-M531 with SL-MS40 **6126** and also lists it with SL-MS55 **6127**. The photo does not identify the shifter. Keep both links open. The earlier AL-11 shifter **7164 SL-MT50** is documented as friction and its live record ends in 1987. [Shimano MS series and Deore, December 1986, scan 24](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1987_scan_24_main_image.jpg) · [Shimano 1984 dealer catalogue, p. 59](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_59_main_image.jpg). |
| Front derailleur **12818** | The printed group and photo do not establish **2458 FD-AL11** or a later front mech. Earlier FD-AL11 and **4446 RD-AL11** records end in 1987. Keep component dates and links open until there is coded evidence. |
| Brakes **12822**, levers **12823**, pedals **12824**, seatpost **12821** | The catalogue image shows seatstay and fork cantilevers, flat-bar levers, silver platform pedals and a silver post. It does not show legible part codes. AT50 and Deore hardware are period comparison points, without a crosswalk from Colnago's group statement. Keep the specs as text. |
| Rims **12825**, tyres **12827**, spokes **12826**, frame **12816** | Keep the explicit **12686 Ambrosio California** rim link. Gommitalia is printed without a tyre model, Formula Inox gives maker and gauge, and Columbus Gilco specifies frame tubing. |

The Shimano 1988 model-year catalogue documents SIS parts under their own
groups and codes. No Shimano source reviewed establishes a separate indexed
AL-11 group or equates the Colnago wording with a complete MS or Deore set.
A coded original Colnago build sheet or close-ups of an original rear mech
and thumb shifter could distinguish the remaining fitment candidates.
[Shimano December 1987 catalogue](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987.html).

#### Applied saddle and crankset links — 2026-11-29

On user approval, linked saddle **12828** to **12895** and crankset **12820**
provisionally to **1776**. Both were previously NULL. Bike 742 now has three
links across 13 specs. The generator overrides cover the 1988 AL 11 SIS
build. The existing Ambrosio California link, stored spec wording, earlier
saddle links and the adjacent Deore XT SIS saddle spec were preserved. The
Deore XT SIS saddle was linked in a [later approved pass](#applied-freewheel-brake-and-saddle-links--2026-11-29).

Extended saddle 12895's documented fitment from 1986–87 to **1986–88** and
updated its description to record the shorter name on the 1988 catalogue
page. The record retains its original source 142, with the 1988 evidence
from source 264 recorded above. The transaction updated one component and
two specs and changed zero persistent rows on replay. The comparison across
118 catalogues and 24,825 specs reproduced the same 15 pre-existing generator
differences. The integrity report found zero structural errors and the same
review findings. All 14 test suites passed.

To restore the prior state, clear both links, set their `updated_at` to
`2026-10-24 15:10:49` UTC and revert the two generator overrides. Restore
saddle 12895's `year_to` to 1987 and description to
`Mountain-bike saddle named in Colnago catalogues for 1986 and 1987. The 1986 Master and Super specifications list the MODA grid finish.`

## Super Record front derailleur mount, 1986–88 — applied 2026-12-11, user approved

The complete-bike pages print only `Campagnolo Super Record`. The frameset
pages of the same catalogues specify a brazed-on front derailleur boss for each
frame below. The catalogue wording includes `attacco deragliatore saldato`,
`front derailleur brazeon boss`, `patte de derailleur avant brasée` and
`Anlötsockel für Umwerfer`. The English block on the 1986 Master frameset page
omits the mount, which is specified in Italian, French and German.
Campagnolo No. 18 (December 1986) lists the clip-on 0104010 as standard and the braze-on **0104011** as an
option. A frame with a brazed-on boss takes the braze-on changer, so the
previous clip-on links to **2313** contradicted the maker's frame specification.
The specs below now link to **7012** `Campagnolo 0104011, Super Record
(braze-on)` (1983–88), which previously had no bike links. [Campagnolo No. 18, pp. 6 and 23](https://ebykr.com/library/campagnolo-catalogue-18/).

| Catalogue | Frameset page evidence | Specs relinked 2313 → 7012 |
| --- | --- | --- |
| 1986, source 142 | Super p. 15, Superissimo SLX p. 16, Mexico p. 17, Regal (Esacolnago) p. 18, Master p. 19. [Transcription](https://ebykr.com/library/colnago-1986-catalogo-generale/) | Super S.R. **5353**, Superissimo SLX S.R. **5401**, Mexico S.R. **5417**, Regal S.R. **5449**, Regal S.R. 30nnale **5481**, Master S.R. **5498** |
| 1987, source 285 | Telaio Super scan 3, Superissimo SLX scan 4, Esamexico scan 5, Master scan 6, Master Krono scan 7. [Scans](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html) | Super S.R. **13164**, Superissimo SLX S.R. **13180**, Esamexico S.R. **13066**, Master S.R. **13098**, Master Krono S.R. **13130** |
| 1988, source 264 | Conic SLX Total Spiral frameset p. 10. [Transcription](https://ebykr.com/library/colnago-1988-catalog-concept-ferrari/) | Conic SLX Total Spiral Super Record **12728** |

- The Regal S.R. 30nnale uses the Regal frame with the anniversary Super Record
  group ("con 8 fiori d'oro zecchino"). Because the mount comes from the frame,
  it is included.
- The 1986 Master Krono S.R. (**5530**) is left on 2313. Its frame, `Telaio
  Master Krono`, has no frameset page in the 1986 catalogue. The 1987 Master
  Krono page supports only the 1987 bike.
  - **Source hunt, 2026-12-11, read-only.** No 1986 Master Krono evidence was
    found, so 5530 stays on 2313. The 1986 p. 9 text describes the frame only as
    `Telaio Master Krono Columbus Gilco design con tubo piantone diritto o
    sagomato`. The 1986 Master frameset page (p. 19) covers the standard
    Master frame, not the Krono with its straight or shaped seat tube. In
    [Ebykr's 1024 px p. 9 scan](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1986-colnago-catalogo-generale-p09.jpg)
    the front mechanism is only a few pixels across, so the mount cannot be
    read. The labibledu 1986 page embeds a 24-image copy from
    bibibike.forumserv.com. That forum is defunct, and the Wayback availability
    API has no capture of those images. Bikalog has no 1985 or 1986 Colnago
    PDF. The four Steel Vintage Master Krono specimens, read from Wayback copies
    because the live site returned 503, are 1988, c. 1991 Olympic, late-1980s
    Ghibli and 1994–95 builds. None is a 1986 frame.
  - **Catalogue scan comparison, 2026-12-14.** The [2velo original image](https://2velo.com/wp-content/uploads/2016/03/colnago-19860009.jpg)
    and the [Tubi rinforzati copy](https://tubirinforzati.wordpress.com/wp-content/uploads/2013/01/colnago_19860009.jpg)
    reproduce the same p. 9 photograph at 1024 × 723 pixels. Enlarging the
    lower seat-tube area leaves the interface between the changer and the
    tube indistinct. Campagnolo No. 18, pp. 23–25, shows the features to look
    for in a new copy: the encircling clip 7182025 on 0104010 (2313), or the
    single fixing screw 7350115 against the frame boss on 0104011 (7012).
    Colnago's own [1986 Master catalogue download](https://a.storyblok.com/f/263970/1685x1167/a79c2411e3/master-catalog-1986.jpg)
    is a sharper scan of the standard Master frameset page (p. 19). The
    [factory Master Crono history](https://a.storyblok.com/f/263970/x/36045c6712/colnago-master-krono.pdf)
    covers 1986–90 and describes the shaped seat tube without specifying the
    derailleur mount for 1986. Live readback confirmed source 142, bike 302,
    spec 5530, `Campagnolo Super Record` linked to 2313. Its mount remains
    unverified. Source 285 independently supports 7012 on 1987 spec 13130.
  - **Factory scan and Verdellese team bike, 2026-12-19.** The embedded images
    around p. 9 on the La Bible du Vélo mirror still returned 404. Colnago’s
    Master Krono archive supplies the correct 1986 p. 9 at **1685 × 1291**.
    The page uses one photograph for the Super Record and C-Record 180 builds
    and allows straight or shaped seat tubes. At the front changer the print
    dots are visible, but neither the path of clip 7182025 around the tube nor
    the fixing screw seated against a frame boss can be resolved. This scan
    leaves the mount on **5530** unverified.
    [La Bible du Vélo mirror](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1986.html) ·
    [Colnago’s Master Krono catalogue scan](https://a.storyblok.com/f/263970/1685x1291/e78b3952d7/1986catalog10.jpg).

    Cicli Corsa Classico’s sheet **BC109**, reproduced in 2015, identifies a
    54 cm shaped-tube Master Krono as a 1986 bike with a Super Record front
    derailleur. The seller describes it as a custom Verdellese team bike.
    The sheet gives no mount type, and the drive-side photograph leaves
    the attachment indistinct. This specimen cannot settle the retail fitment.
    [Seller’s account](https://velofinds.wordpress.com/2015/06/10/its-raining-bici-cronos/) ·
    [BC109 technical sheet](https://velofinds.wordpress.com/wp-content/uploads/2015/06/bc109_colnago_master_krono.jpg) ·
    [Drive-side photograph](https://velofinds.wordpress.com/wp-content/uploads/2015/06/ctt_57.jpg).
- The shared Super/Superissimo complete-bike portrait (1987 scan 17) is too
  small to show the mount. The frameset text settles it without the portrait.

**Applied and validated.** Four guarded updates, each conditioned on spec ID,
bike ID, label 16, stored value, source and the old 2313 link, changed
12 rows. Replay changed zero. Readback confirmed 7012 on all 12 specs with
wording, labels and sources unchanged, and 5530 still on 2313. New
`COLNAGO_NAMED_FITMENTS` entries for 1986, 1987 and 1988 reproduce the links
(the 30nnale wording has its own entry). Before the update, the generator
comparison showed exactly these 12 as changed. Afterwards, all 25,397 specs
matched the baseline, including the 14 pre-existing lost links. The quality
report found zero errors, and all 14 test files passed.

To restore, set `component_id = 2313` on the 12 specs, guarded on
`component_id = 7012` and the same spec IDs, and remove the four generator
entries. The previous `updated_at` values were `2026-10-08 19:15:16` (1986),
`2026-10-27 19:29:13` (1987) and `2026-10-24 15:10:49` (1988 Conic).


- 2velo 1997 group (61 pages): a frame catalogue. Nine framesets with tubing, sizes and Art Decor '97 paint codes (C-40, Ovaltitan, Monotitan, Master, Tecnos, Dream, Crystal, Altain, C-35); complete bikes are photo plates only. Dated by the 1997 champions spread (Museeuw world champion, Mapei-GB national champions) and Van Lierde's 1997 Ironman. Seven languages, no market. Drafted (22 specs, 0 links) but left out: frame-only rows from outside the 1970-1993 range. Draft CSV kept outside bike_specs/ so a batch run can't load it.

- 2026-10-30: bare "Concor", "Concor Moda" and "Concor in MODA grid colours" saddles (1986-88, 23 specs) left unlinked by decision: by 1985 Concor is a family, not one model.


## Confirmed Shimano AL-11 models and open fitments — 2026-12-01

Live readback found 27 AL-11-labelled specs across four Colnagos. Nine are
linked, including six derailleur links and three provisional crankset links.
The [Shimano component review](../../../ingest-component-catalog/references/known-catalogs/shimano.md#al-11-component-catalogue-and-fitment-review--2026-12-01)
confirms the existing FD-AL11, RD-AL11 and friction SL-MT50 records. The 1987
Miyata Path Winder's explicitly named SL-MT50, spec **22375**, is also linked.
Both Colnago Super builds lack a dedicated shifter spec.

| Colnago | Linked AL-11 specs | Open AL-11 specs |
| --- | --- | --- |
| 1986 Raid **304** | **5562** FD-AL11, **5563** RD-AL11 | Crankset **5564**, post **5565**, pedals **5568** |
| 1986 Super Mountain Bike **307** | **5615** FD-AL11, **5616** RD-AL11, **5617** FC-6206 | Post **5618**, brakes **5619**, levers **5620**, pedals **5621** |
| 1987 Super Mountain Bike **775** | **13196** FD-AL11, **13197** RD-AL11, **13198** FC-B124 | Post **13199**, brakes **13200**, levers **13201**, pedals **13202** |
| 1988 Master Mountainbike AL 11 SIS **742** | **12820** FC-B124 | Shifters **12817**, front derailleur **12818**, rear derailleur **12819**, post **12821**, brakes **12822**, levers **12823**, pedals **12824** |

The 1986 Raid photo still leaves FC-6206 and FC-B124 plausible. Colnago's
1988 SIS label supplies no model codes. The documented SL-MT50 is friction
and the service handbook classifies RD-AL11 as non-indexing. An original
build sheet or legible markings on the 1988 drivetrain would help distinguish
the candidates in the [1988 review](#1988-master-mountainbike-al-11-sis-component-link-review--2026-11-29).
The new source evidence supports keeping the 18 open specs as text. No
component rows, bike links or generator rules changed.
[1986 Raid photo](https://2velo.com/wp-content/uploads/2016/03/colnago-19860010.jpg) ·
[1988 Master catalogue page](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=27).

**Original photo recheck, 2026-12-07.** The native 1370 × 960 image on
PDF p. 27 shows the rear derailleur’s long silver cage, the front cage in
profile and the right handlebar control at an oblique angle. The image
gives no readable code on those parts. The Bike Forums lead points back
to the same catalogue illustration. Live specs **12817–12819** remain
unlinked. Revisit their identities using a coded build sheet or an
independent published drivetrain close-up. [Original catalogue, PDF p. 27](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=27) ·
[Forum photo attribution](https://www.bikeforums.net/classic-vintage/1298181-colnago-mountain-bike.html#post23308538).

**Specimen and source hunt, 2026-12-11, read-only.** No source found
identifies the shifters, front derailleur or rear derailleur on the AL 11 SIS
build (**12817–12819**), and those specs remain unlinked. The Master MTB
specimens located all differ from the catalogue build, which has the FC-B124
Biopace crank and Ambrosio California rims, and none claims to be original:
- **Steel Vintage, sold 2018:** blue/silver paint, Shimano Light Action SIS
  shifters, Deore XT 52/42/32 crank, Deore DX hubs, Ambrosio Offroad rims and
  Panaracer Smoke tyres. The rear-derailleur photo (image 5) shows a labelled
  **Deore XT** mech. Live page returned 503 to this session;
  [listing as archived on 2025-10-16](http://web.archive.org/web/20251016143144/https://steel-vintage.com/products/colnago-master-vintage-mtb-1980s-detail).
- **Pedal Room 13385:** lists Deore DX throughout, with no year and no
  originality claim. [Listing](https://pedalroom.com/bike/colnago-master-mountainbike-13385).
- **mtb-news Bikemarkt "Master year 1988":** an M730 Deore XT build, matching
  the catalogue's separate Deore XT SIS model, not AL 11 SIS. Seen only
  as a search-result summary, not fetched: [listing](https://bikemarkt.mtb-news.de/en/article/1685252-colnago-master-year-1988).

The retrobike "1988 Colnago Master MTB with XT set" thread returns 403, and the
title already places it under Deore XT. The MTBR "1980s Colnago MTB" thread
redirects to a paywalled host and was not followed. The mtb-timeline Colnago
wiki returns 403. Searches for "AL 11 SIS" and for Italian magazine tests found
no Shimano group of that name and no review. Reopen with a coded Colnago 1988
build sheet or price list, a period magazine test, or a drivetrain close-up
of a Master MTB that has the Biopace FC-B124 crank and Ambrosio California
rims and that its seller describes as original.

### 1988 Master IFMA prototype and the TOUR test bike — 2026-12-19

The indexed copy of MTB Timeline’s 1988 Master entry leads to Cult MTB’s gallery of the blue-green IFMA prototype. Direct access to the wiki still returned HTTP 403. The wiki identifies the group as Campagnolo Euclid. The contemporary test reproduced in the gallery gives a different identification for the photographed build. [MTB Timeline, 1988 Master section](https://mtbtimeline.com/wiki/colnago/start) · [Cult MTB gallery and September 1989 issue attribution](https://www.cultmtb.com/Bikes/Colnago-Master-Prototyp-1988/).

In *Radmagazin TOUR*, printed p. 51, the editors say they received the prototype with saddle, Chorus seatpost, stem and handlebar. Its fork bosses took cantilevers, so they waited for the Campagnolo Centaur group to complete the bike. The next page describes the Centaur thumb levers and identifies the production Master Ibex separately. The drivetrain photographs document the magazine’s prototype build. The shifters and derailleurs on the 1988 catalogue’s Shimano AL 11 SIS version (**12817–12819**) still need evidence specific to that retail build. [TOUR p. 51, prototype assembly](https://www.cultmtb.com/.cm4all/uproc.php/0/Colnago%20Master%20Prototyp%201988/CultMTB%20Colnago%20Master%20Prototyp%201988%20_04.jpg) · [Following page, controls and Master Ibex](https://www.cultmtb.com/.cm4all/uproc.php/0/Colnago%20Master%20Prototyp%201988/CultMTB%20Colnago%20Master%20Prototyp%201988%20_05.jpg) · [Colnago retail catalogue, PDF p. 27](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=27).

## AL11 reconciliation — 2026-11-12 (no database changes)

The figures and component dates below reflect the November 12 readback. See
the [December 1 review](#confirmed-shimano-al-11-models-and-open-fitments--2026-12-01)
for current link coverage. SL-MT50 now has a 1987 end date in the database.

- Live readback supersedes the original "no DB rows" / "unidentified group"
  notes above: 1986 Raid (304), 1986 Super Mountain Bike (307) and 1987
  Super Mountain Bike (775) already have six correct AL11 derailleur links:
  front 2458 FD-AL11 (1980-1987), rear 4446 RD-AL11 (1984-1987).
  Generator overrides already cover "Shimano AL 11" and the Raid's
  "Shimano FD. AL 11" wording. No backfill remains for these derailleurs.
- 7164 SL-MT50 is titled AL-11 finger shifter, dated 1984-1986, from the
  Shimano June 1984 dealer catalogue (source 26, p59). The three 1986-87
  bikes have no Shifters spec line naming this component. Do not create one
  by treating the derailleur/group wording as an individually specified
  shifter. Other AL11-labelled crank, brake, lever, pedal and post lines
  do not establish exact models. The later [1986 Super Mountain Bike review](#1986-super-mountain-bike-component-link-review--2026-11-29) linked its crankset based on the photo.
- 1988 Master Mountainbike AL 11 SIS (742): all eight group-derived lines
  were unlinked at this review. The [later photo review](#1988-master-mountainbike-al-11-sis-component-link-review--2026-11-29)
  linked the crankset provisionally. Original Colnago p27 explicitly says "AL 11 SIS" in
  multiple languages, but gives no individual model codes. Known AL11
  derailleur rows end in 1987; SL-MT50 ends in 1986. A later indexed AL11
  version has not been established. Neither the SIS suffix nor the catalogue
  year justifies extending these rows or substituting MS / Deore parts.
  Corrected a generator comment which had asserted a later indexed AL11
  version as fact. No matcher logic, overrides, CSVs, years or DB rows changed.
- Scope checked: 27 AL11-valued specs on four bikes, six already linked,
  21 unresolved. Next useful evidence is a period Colnago dealer build
  sheet listing actual components for the 1988 model, or Shimano documentation
  explicitly identifying the models sold under that wording.
- Original 1988 brochure transcription/scans:
  https://ebykr.com/library/colnago-1988-catalog-concept-ferrari/
  https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf


## 1991 Colnago — source survey, 2026-11-12

- Confirmed original manufacturer brochure, front cover explicitly "1991".
  Source: https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1991.html?m=0
  Eleven images named `Colnago catalog 1991 (1).png` through `(11).png`:
  front cover, nine double-page spreads, rear cover = 20 pages.
  The album HTML links to the original images. The later catalogue-wide
  review below links directly to the complete-build spreads and covers.
- Page map (scan numbers, not printed pagination):
  01 front cover; 02 C35 Collection / Competition;
  03 Master Krono 26-28 / Carbitubo 91 Krono 26-28 Decor;
  04 Carbitubo 91 Decor, C-Record and Dura-Ace builds;
  05 Superpiu / Conic SLX 91 complete builds;
  06 colour examples (frames only); 07 Conic SLX 91 / Masterpiu frames;
  08 Master construction / Super 91 CR-MO frame;
  09 Olympus 91 / Master Ibex (Zaffiro 91 DX-STI, Smeraldo 91 XT-STI,
  Topazio 91 Centaur 8V); 10 Fantastic 91 Oversize / Superlativ 91 Oversize;
  11 rear cover, 35th anniversary graphic 1954-1989. That graphic does not
  override the explicit 1991 cover date.
- Ingestable: written build prose, not just photographs, for road builds and
  MTBs. Named component groups include C-Record, Dura-Ace 8V STI,
  Chorus 8V, Ultegra, Super Record 8V, Euclid and Centaur, DX/XT STI.
  Verify every exact group/model combination and auxiliary component from
  original text before preparing CSV; this is an inspection inventory,
  not a finished transcription. Exclude frame-only pages under current scope.
- This resolves the catalogue-location lead from MTB Timeline's Olympus /
  Fantastic references: https://mtbtimeline.com/wiki/colnago/start.
  No CSV, SQL, data_source, bikes or specs created in this search pass.


## 1991 Colnago — loaded 2026-11-12 (source 377)

- CSV: `bike_specs/1991_colnago_spec.csv`. No 1991 Colnago bikes were present
  at the initial load review.
- 22 complete build variants, 351 specs, 148 links, 17 existing labels:
  16 road/time-trial builds and six MTB builds. C35 Collection / Competition
  each C-Record Gold or Dura-Ace 8V; Master Krono and Carbitubo Krono each
  C-Record 8V / Dura-Ace 8V STI; Carbitubo Decor each C-Record / Dura-Ace;
  Superpiu Ultegra / Chorus; Conic SLX Ultegra / Dura-Ace / Chorus / C-Record;
  Olympus 91, Master Ibex Zaffiro DX / Smeraldo XT / Topazio Centaur,
  Fantastic 91 Oversize DX and Superlativ 91 Oversize XT.
- Confirmed Olympus uses Campagnolo Olympus 8V, not Euclid; the initial
  search inventory above was provisional and is superseded. Fantastic DX
  read across English/Italian text; German lettering is blurrier. No
  components identified from photographs. Only securely legible colour codes
  kept; omitted ambiguous Olympus R10/R16, Fantastic P55/P56 and Superpiu
  044 code. Country left NULL: multilingual brochure, market unstated.
- Excluded scans 06-08 as colour/frame/construction pages. Their named frame
  material can support the corresponding complete bike (Conic SLX), without
  inserting framesets. Explicit track alternatives on the Krono and Carbitubo
  pages retained in Extras as previous Colnago ingests, not extra builds.
  A possible fifth Conic "Super Record 8V" build in the English body conflicts
  with the four-option heading and is not securely corroborated elsewhere:
  retained in raw transcription uncertainty notes, excluded from CSV.
- Group fan-out follows the established Colnago approach. Links based on
  group wording are period defaults. The original import
  used Delta Gold 579 for Gold C-Record. The catalogue-wide review below links
  Cobalto Gold on the Collection and clears the Delta link on the Competition.
  Extras preserves the brochure's gold finish and exceptions.
  C-Record FD 2283 / RD 4133 / crank 1482 /
  brakes 560 / lever 214 / pedals 3693 / post 5737; Chorus FD 2286 / RD 4108 /
  crank 1487 / brake 565 / lever 220 / pedals 3700 / post 5742.
- Dura-Ace FD 2511 / RD 4505 / crank 1820 / brake 993 / post 5893;
  plain 8V control default SL-7402 6166 + BL-7402 436, explicit STI ->
  ST-7400 6365 on Shifters, separate Brake Levers unlinked (superseded 2026-11-13: Brake Levers now carry the integrated control's id, see cross-catalog-notes). Ultegra auxiliary
  overrides bike-scoped: crank 1789 / post 5889 / BL-6403 418 / SL-6400 6144.
  Its FD 2478 / RD 4466 / brake 966 reuse existing overrides.
- DX FD 2487 / RD 4480 / crank 1809 / brake 7660 / pedals 3964 / STI 6359;
  XT FD 2501 / RD 4493 / crank 7578 / brake 985 / pedals 3968 / STI 7577 /
  post 5892 where the text does not separately describe a Colnago-painted post.
  The later review corrects the two oversize models' seatpost descriptions.
  The printed cantilever wording supports cantilever defaults.
- Olympus FD 2302 / standard LG RD 4128 / crank 1499 / post 5750 / brake 577 /
  lever 227. Centaur RD 4104 / crank 1486 / post 5740 / brake 564;
  FD/lever/pedal variants unresolved. Eight-speed Campagnolo shifters withheld
  rather than linking explicitly 6/7-speed rows. Olympus shifters/pedals and
  DX post unresolved. Unnumbered Look-type pedals retained without a model link.
- Remaining plain text: bars/stems, Ambrosio or Ambrosio-Colnago rims, Alpina /
  Formula spokes, Gommitalia tyres, San Marco/Concor saddles and alternatives.
  The original import held Rolls and the spoked Krono rims. The later review
  links Rolls to 5563 and identifies the Krono rim as the Aerodynamic tubular
  9481. Regal links to 5561.
- Full regeneration: all 82 prior catalogue outputs (43,958 SQL statements)
  byte-identical after removing the newly added 1991 statements. 83 files
  including this CSV. All 54 distinct proposed component IDs have compatible
  year bounds. CSV has 22 unique models and no values over 255 characters.
  JS syntax and whitespace checks passed. User approved loading on 2026-11-12.
- Load created source 377, 22 bikes and 351 specs, including all 148 reviewed
  links; no existing labels or bikes changed. Provenance readback confirmed
  every new bike/spec points at source 377, country NULL. Re-ran all 930 SQL
  statements: every INSERT/UPDATE affected zero rows. Colnago totals now
  82 bikes / 1330 specs / 684 links across 1979, 1986-88, 1991 and 1992.

### 1991 C35 Collection C-Record Gold component link review — 2026-11-29

Bike **1163**, source **377**. Live readback found eight links across 16
specs. The generator and live DB agreed on all 351 specs in the 1991
catalogue. The Collection uses five-spoke carbon wheels. The Competition
on the facing page uses Ambrosio rims and Formula Inox spokes. The
Collection prose gives the gold-plated C-Record Syncro and Dura-Ace 8V
as separate choices. The photograph shows the gold build. [1991 Colnago
catalogue, scan 02](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpxgd5cvQeJ3HdYUIKPg9DoUh05YlxhggHwejNITGqe6OX_c2BxiKvql133c6uxBCnhQLdgwDzRG7Ip8rlJYb2AquCldpNfeFAjFOsCsH5Rj2TGSp13p7MHpJZWugRgOXBsrRw_a_7OjbJ/s1600/Colnago+catalog+1991+%25282%2529.png).

| Spec | Proposed decision |
| --- | --- |
| Rims **19757** | Add **Colnago C35 five-spoke carbon tubular wheelset** under Colnago, in **Wheel(sets)**, and move the existing spec to the **Wheelset** label, preserving the value and raw label. Colnago's 1989 brochure shows the signed wheelset, the 1991 text specifies it on the Collection, and p. 7 of the 1992 catalogue lists the five-spoke monocoque wheels as equipment. Colnago's name is on the wheels. The sources give no supplier code, diameter or hub format for this spec. **6968** is an alloy clincher and **10612** is the separately identified Aerospoke design. Record 1989–92 as the bounds of the period catalogue evidence reviewed. [1989 brochure, p. 3](https://bikalog.org/api/view/Colnago/1989/colnago-1989-c35.pdf#page=3) · [1992 equipment page](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1992-colnago-catalog-p07.jpg) · [Powerhouse C35](https://collection.powerhouse.com.au/object/154655). |
| Tyres **19758** | Add and link **Gommitalia Colnago Servizio Corse tubular** at OEM model level. The 1991 catalogue calls the coloured Gommitalia tubulars special for Colnago. The museum bike's yellow front tubular is visibly marked Gommitalia, Colnago and Servizio Corse, and the early brochure shows the same yellow tyre with the paired black labels. Use 1989–91 as documented fitment bounds and leave width, casing and colour options unspecified. The Gommitalia brand exists and has no matching OEM row. [Powerhouse front view](https://imagedelivery.net/znDGKaxxskgDbNUpqPVRFg/ph-collection-media/images/1930580.jpg/w=1600,q=80,metadata=keep) · [1989 brochure, p. 3](https://bikalog.org/api/view/Colnago/1989/colnago-1989-c35.pdf#page=3). |
| Pedals **19754** | Provisionally replace **3693** (305/501 toe-clip pedal) with **3694**, Campagnolo **SGR-1 / A610**. The 1991 photograph shows a compact gold-and-dark pedal with no external toe cage. The clearer 1989 brochure and the museum example show the matching enclosed clipless body. Campagnolo's dealer parts illustration identifies that body as A610. The 1991 brochure gives no pedal code for the Gold build and the DB link would describe the base model. [Campagnolo dealer parts catalogue, p. 84](https://ebykr.com/library/campagnolo-dealer-parts-catalog-1988/#page-84) · [Powerhouse C35](https://collection.powerhouse.com.au/object/154655). |
| Brakes **19752** | Propose removing the existing **579 Delta C-Record Gold** default and leaving the model open for this spec. The 1991 catalogue names the group only, and the caliper appears more like the compact side-pull in the 1989 and 1992 C35 images than a Delta with its triangular cover. The 1989 museum C35 clearly has a gold side-pull with a blue Cobalto centre bolt. That makes **Gold Cobalto** the leading candidate. The 1991 photo leaves the centre bolt unresolved. Standard silver Cobalto **561** ends in 1988 and there is no exact gold Cobalto row. A front-on photo of the 1991 catalogue build or a documented matching specimen would justify a scoped replacement. [Powerhouse front view](https://imagedelivery.net/znDGKaxxskgDbNUpqPVRFg/ph-collection-media/images/1930580.jpg/w=1600,q=80,metadata=keep) · [1992 C35, p. 2](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1992-colnago-catalog-p02.jpg) · [Campagnolo Record, January 1991, p. 6](https://ebykr.com/library/campagnolo-catalog-1991/#page-6). |
| Shifters **19747** | Leave open. Colnago specifies Syncro but gives no Campagnolo sprocket count or insert code. The 8V in the heading identifies the Shimano alternative. Campagnolo's January 1991 table documents eight-speed Syncro on Record, but a 1994 road test of a Gold C35 loaned by Colnago documents 14 gears. Earlier Syncro II **5971** covers 6/7-speed assemblies and later **5998** starts in 1992. An original lever and insert or a coded build sheet would distinguish them and an uncoded 1991 eight-speed version. [Campagnolo Record, January 1991, p. 6](https://ebykr.com/library/campagnolo-catalog-1991/#page-6) · [1994 C35 road test](https://www.independent.co.uk/life-style/motoring/motoring-the-day-i-fell-off-my-ferrari-it-was-bright-and-brash-it-was-like-a-bat-out-of-hell-stephen-wood-on-and-off-the-new-colnagoferrari-1427245.html). |
| Handlebars **19755**, stem **19756** | Leave open. The 1991 catalogue identifies engraved 3ttt parts. The museum example's bar reads Competizione, which supports a family lead. Its bend code is unavailable and the catalogue image gives no model marking for either part. The gold-coloured quill in the image alone cannot establish AR, AR84 or another 3ttt model. [Powerhouse front view](https://imagedelivery.net/znDGKaxxskgDbNUpqPVRFg/ph-collection-media/images/1930580.jpg/w=1600,q=80,metadata=keep). |
| Front derailleur **19748**, rear derailleur **19749**, crankset **19750**, seatpost **19751**, brake levers **19753**, saddle **19759** | Retain C-Record FD **2283**, R010 **4133**, C-Record crank **1482**, aero C-Record post **5737**, Power Grade levers **214** and explicitly named Regal **5561**. Treat the Campagnolo IDs as period group defaults. The photograph and group text do not establish exact mounting details, gearing, post length (both lengths in Campagnolo's catalogue) or which version of a finished part shipped. |
| Frame **19745**, fork **19746**, extras **19760** | Retain the printed carbon-fibre frame, Precisa fork and finish notes as source text. |

#### Applied and validated — 2026-11-29

On approval, added wheelset **12897** (1989–92) and tubular **12898**
(1989–91), both sourced to 377. Added Colnago to the Wheel(sets) brand index.
Spec **19757** moved from Rims label 30 to Wheelset label 53 and linked to
12897. Tyres **19758** linked to 12898. Pedals **19754** moved from 3693 to
**3694** and brakes **19752** moved from 579 to NULL. The source wording,
raw labels and spec IDs were preserved. The six other links on bike 1163
were retained, for nine links across 16 specs. The catalogue generator
captures the four decisions for this build, including an explicit NULL for
the brake model. Readback confirmed the approved scope and both new rows.
Replaying the transaction affected zero rows. The 118-catalogue comparison
returned the same 15 unrelated pre-existing findings with zero gains or
changes. The integrity report found zero errors, and all 14 test files passed.
The catalogue-wide review below supersedes the brake and Extras decisions.

### C35 Gold and Master Ibex Smeraldo fitments — 2026-12-06

The C35 Competition page lists both the gold C-Record Syncro build and the Dura-Ace 8V option. Its photograph shows the silver Shimano build with wire wheels. The quick-release pedal wording belongs to the Shimano option. The facing Collection photograph shows a gold pedal on the five-spoke build. Neither image establishes a 305/501 toe-clip pedal on the Competition Gold. On bike **1165**, pedal **19786** therefore moved from **3693** to NULL. Its brake **19784** and the Collection shifters **19747**, bars **19755** and stem **19756** retain their reviewed NULL links. The Collection pedal **19754** retains its separate SGR-1 link. [1991 catalogue, spread 02](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpxgd5cvQeJ3HdYUIKPg9DoUh05YlxhggHwejNITGqe6OX_c2BxiKvql133c6uxBCnhQLdgwDzRG7Ip8rlJYb2AquCldpNfeFAjFOsCsH5Rj2TGSp13p7MHpJZWugRgOXBsrRw_a_7OjbJ/s1600/Colnago+catalog+1991+%25282%2529.png)

Colnago uses a single photograph for the Zaffiro DX, Smeraldo XT and Topazio Centaur. The text specifies XT-STI and cantilevers for the Smeraldo. It supplies no cage length, sprocket range, brake code or pedal model. On bike **1181**, the rear derailleur **20032** moved from **4493** (RD-M735-SGS) to NULL, brakes **20035** from **985** (BR-M734 family) to NULL and pedals **20037** from **3968** (PD-M735) to NULL. The photograph cannot settle those choices for the XT version. The printed group wording and source **377** remain on all four corrected specs. [1991 catalogue, spread 09](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjjAsvR1UH6URZFnVdd9GUqctT1yN7YCXLguqr6-EA50GPySgkcd8MKQoBu3GfqYG13Nu8G2-LS2w2P5v3E5STa_DIpNsvj1Jjf5kctJHFB_sZq2Gc-arCmZ-ipAZI6DqWckoghatPvIQkU/s1600/Colnago+catalog+1991+%25289%2529.png) · [Component alternatives from the earlier audit](cross-catalog-notes.md#links-flagged-for-review--2026-12-05)

Live readback verified the four corrections and the retained C35 decisions. The transaction with the Raleigh corrections changed zero rows on replay. The importer comparison across 118 catalogues reproduced the 14 baseline differences. The database integrity report found zero errors.

### Superlativ 91 XT fitment follow-up — 2026-12-11

Bike 1184 source 377 had rear derailleur **20083 → 4493**, brakes **20086 → 985**, and pedals **20088 → 3968**, all with the group-only value `Shimano Deore XT STI`. The [earlier audit](cross-catalog-notes.md#links-flagged-for-review--2026-12-07) found multiple 1991 XT alternatives for each. A search for a coded 1991 build or published detail views found a [1992 catalogue](https://ebykr.com/showroom/colnago/1992/superlativ/) specifying XT STI without component codes and a [collector's 1992 specimen](https://collezionemtbitalia.wixsite.com/blog/copia-di-dettaglio-strada-e-pista-1) described as M732/735; neither identifies the 1991 catalogue fitment. On user approval, cleared all three links and added scoped generator overrides. Readback confirmed the original text and source; the guarded update affected three rows and zero on replay. The comparison across 121 catalogues left only 14 existing Huret differences; all 14 test suites passed. To reverse, restore the listed IDs to the corresponding specs and remove the scoped overrides.

The [full-size file for the 1991 Superlativ spread](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUQFnnlQjuACTw2OJoJyctergJRHkywQMcwnCLvzEzmjQj8wAO6PASkxwC4BWGa55EMY2RuRu42BRjCA3nuw8sEp9YPveFItZV1CykVMbm1-OJDO4fndww6xTD2O73Vn839tx7lrfGswEB/s0/Colnago+catalog+1991+%252810%2529.png) is 1183 × 452 px. The derailleur cage and lower pulley are visible, but neither the upper pulley centre nor the body marking can be located precisely enough to establish the variant. Shimano's [1991 Deore XT chart, PDF p. 27](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=27) names RD-M735 with two capacities. [Sutherland's cage measurements, PDF p. 197](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=197) give 56, 75 and 86.5 mm for the Shimano cage designations. The Colnago image also lacks legible arm and pedal details. All three links remain NULL.

The [1992 catalogue photo, p. 5](https://ebykr.com/library/colnago-1992-catalog/#p5)
shows a dark green H16 build with toe clips and a white saddle. The 1991
photo shows a white M11 bike with a green saddle and no visible toe clips. The
1992 edition uses a different studio photograph, so it cannot supply a
sharper view of the fittings on the 1991 bike.

#### Superlativ magazine archive lead — 2026-12-12

The 1991 entry in MTB Timeline points to the Fantastic with Deore DX. Ebykr’s Superlativ entry covers the green H16 from 1992. Neither identifies the components on the white M11 Superlativ in the 1991 catalogue. Live readback for bike **1184** confirmed NULL links for rear derailleur **20083**, brakes **20086** and pedals **20088**. [MTB Timeline, 1991 Fantastic](https://mtbtimeline.com/wiki/colnago/start) · [1992 Superlativ catalogue entry](https://ebykr.com/showroom/colnago/1992/superlativ/).

FANTAmtb lists a complete run of the Italian magazine *Tutto Mountain Bike* from 1989 and describes member access to historical issues and articles. Its public archive page gives no issue or page for the Superlativ. A 1991 M11 review or advertisement could identify the RD-M735 cage by the spacing between pulley centres, distinguish BR-M732 from BR-M734 by the brake arms, or show the pedal body clearly enough to distinguish PD-M730, PD-M735 and PD-M737. Each detail can resolve its own spec independently. [Publisher’s archive and access details](https://www.365mountainbike.it/fantamtb/contenuti-storici-tutto-mountain-bike-365mountainbike/).

On 2026-12-14, a public search for the Superlativ in 1991 Italian magazine coverage did not locate a review or coded build sheet; the FANTAmtb archive's public page does not expose the 1991 issue contents, so those issues have not been checked. A separate lead is the [2014 periodicals catalogue of Biblioteca Civica U. Pozzoli, Lecco](https://diazilla.com/doc/273202/catalogo-generale-periodici): its Bici da Montagna entry lists paper holdings from 1990–2002 with gaps, without identifying individual issues or their contents. Confirm current holdings and inspect available 1991 issues for an M11 review or advert. Neither the holding nor the search results establish fitment; retain the three NULL links pending qualifying evidence.

#### Superlativ M11 magazine indexes and XT cage details — 2026-12-16

**1991 magazine follow-up, 2026-12-19.** In the “BLU PERLA” section of Zoltán Tóth’s BikeMag feature, the bike has a Shimano rear U-brake and a 46/36/26 XT crank. Tóth says the restorer stripped the bike, repainted the frame and rebuilt the wheels, and that there is no photograph of its original condition. The feature identifies it only as a 1991 Colnago MTB. Its component details cannot establish factory fitment on the white Superlativ M11. Live readback for bike 1184 confirmed that rear derailleur 20083, brakes 20086 and pedals 20088 each retain `Shimano Deore XT STI` with a NULL component ID. [BikeMag, “Colnago MTB, 1991,” reprinted online 23 March 2015](https://bikemag.hu/magazin/hirek/colnago-mtb-1991/).

For the Italian archive search, the publisher dates *Tutto Mountain Bike* issue 003 to January 1990 and issue 022 to April 1992. Check the issues dated 1991 between those covers. Walter Stacco lists responsibility for the magazine’s bicycle and equipment tests in 1989–91, so his surname is a second index term alongside Colnago and Superlativ. Neither source identifies a specific M11 test. Lecco’s public catalogue returned a browser check on this pass, leaving its individual issue holdings unconfirmed. [Publisher’s dated covers](https://www.365mountainbike.it/news/la-rivista-di-tutto-mountain-bike-la-storia-ed-il-futuro/) · [Stacco, publications, p. 6](https://lombardia.coni.it/images/lombardia/Stacco_Walter.pdf#page=6).

**Specimen lead, 2026-12-18.** An [eBay Superlativ listing, item 227332792981](https://www.ebay.com/itm/227332792981), identifies a used bike with Shimano XT and a Paioli suspension fork; the listing text does not state a model year or substantiate original component fitment. Its seller description and image files were inaccessible through the source reader. It is therefore not evidence for the 1991 rigid-fork M11's cage, brakes or pedals; inspect its photos and provenance if they become accessible. The Lecco serial record also could not be reopened through the source reader, so issue-level holdings remain unconfirmed.

Lecco’s [current serial record 450009](https://lecco.biblioteche.it/opac/detail/view/lc:catalog:450009)
for *Bici da montagna* (Roma, La Cuba) identifies **issues 100 and 103**
as containing the indexes to issues 1–100 (1990–99). Check both indexes
for Colnago and Superlativ to locate a 1991 test. Check advertisements
separately as the indexes may omit them. The record describes the run
but gives no issue-level holdings. Neither the indexes nor the 1991
issues were available to inspect online. A serial search for *Tutto
Mountain Bike* in the same catalogue returned no match.

[Lecco’s periodicals desk](https://www.comune.lecco.it/Servizi/Catalogo-bibliografico-e-area-personale)
(periodici.biblioteca@comune.lecco.it) can be asked which issues survive.
For copies, the [document delivery service](https://www.comune.lecco.it/Servizi/Servizio-di-Prestito-Interbibliotecario-Nazionale-ILL-e-fornitura-documenti-DD)
directs non-members to apply through their own library.

[Shimano drawing EV-RD-M735-1033A](https://gr33nonline.wordpress.com/wp-content/uploads/2018/08/ev-rd-m735-1033a.pdf)
shows the same curved opening around the lower pulley on both outer
plates (item 9). The main drawing shows an extra tab extending from the
upper part of the SGS inner plate toward the cage interior. The SS inset
lacks that tab. A clear inside view could distinguish the plates even
without a scale. Measuring cage length in a side view needs both pulley centres.

| Rear derailleur | Outer plate assembly (9) | Inner plate (14) |
| --- | --- | --- |
| RD-M735-SS **4494** | 53C 9802 | 53A 0400 |
| RD-M735-SGS **4493** | 53C 9804 | 556 0900 |

Rechecked the [1991 spread, scan 10](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1991.html?m=0)
against [Shimano’s XT photo and table, PDF pp. 6 and 27](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=27).
On the white M11 at right, the visible lower cage opening cannot identify
the inner plate or establish pulley spacing. The brake arms and pedal
bodies still lack distinguishing detail. Live bike **1184** retains
`Shimano Deore XT STI` and NULL links on **20083**, **20086** and **20088**.
Generated links matched the live database across all 354 specs in the 1991 Colnago CSV.
The Shimano duplicate report returned no pair involving the candidates.

### 1991 catalogue-wide component link review — 2026-11-29

Source **377**, bikes **1163–1184**. Live baseline was 157 links across 351
specs. The generator agreed with every row. All eleven scans were checked.
Six spreads contain the 22 complete builds. The colour, Master construction,
Masterpiù and Super 91 pages supply no additional complete build. The Conic
frameset page supplies its fork and derailleur mount.

| Complete builds reviewed | Original evidence |
| --- | --- |
| C35 Collection and Competition in Gold and Dura-Ace, **1163–1166** | [Scan 02](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpxgd5cvQeJ3HdYUIKPg9DoUh05YlxhggHwejNITGqe6OX_c2BxiKvql133c6uxBCnhQLdgwDzRG7Ip8rlJYb2AquCldpNfeFAjFOsCsH5Rj2TGSp13p7MHpJZWugRgOXBsrRw_a_7OjbJ/s1600/Colnago+catalog+1991+%25282%2529.png) and [front](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj5V9KnfhWRPj3kO_eikPvzhaNIeuaVZEgkip-QmuAMlVhxyxgoBoN2KcypMbV6ysjz8RaxxD2zqcz-uCRHa1SCMCCP161OkAqDZRtDs1nEFPdF7q2Lt4Z7qQxc2Hc0S55JdkrnlTMFGqVe/s1600/Colnago+catalog+1991+%25281%2529.png) and [rear covers](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhjgq0vMQ8fmHRmph5_4_H3uLe_1C07WyFBVQ0taY1UzmHlArlYF5Hc7Se8y2DjcPNqr4i-1ZZmm5LrcOMU7ciGZm2ghuepcb3cAqs-VFc5uYzIYpmlsTmp1pL0YgXE_eltscOhLGDNI_Rn/s1600/Colnago+catalog+1991+%252811%2529.png) |
| Master Krono and Carbitubo Krono in Record and Dura-Ace, **1167–1170** | [Scan 03](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhurQjpusQmzHY-1Yyzs60KbS7aYkCMp5Ml5lOZs-aO22KT4lpUhK0rQ-ivUNLrNxQa4rgfP_iAJvC_5Gv11NTf6L5C4X01xAczvjMFlw-M_muUfFCII6-_p2DXBTkreudjRlVOFIi1DrDb/s1600/Colnago+catalog+1991+%25283%2529.png) |
| Carbitubo Decor Record and Dura-Ace, **1171–1172** | [Scan 04](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhx_ynvJmg63tozusKe2lRpAgc5Nnhg07nlb5RVvSWXrlPlaOYJln5FKIMW_iCo08pZMLT7isghlMeDe-feg1zqRkWMxiOBgQ89mYDgq7P4oKfE0ZqS3qV3DTbMeBs1jWBqZJU61mcVwYpl/s1600/Colnago+catalog+1991+%25284%2529.png) |
| Superpiù Ultegra and Chorus, Conic SLX Ultegra, Dura-Ace, Chorus and Record, **1173–1178** | [Scan 05](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhqMHI6WGf_alHJFc8Dy8_0MilTo0ITpzT8KHuZ66OqHJnU6tFdk6ox8hci4ZkNX_zJAQPkQj2mACFa1ell07RCMPCoH4mammC0hyphenhyphentdhk64dSQXSQlpREXSo6bYhXLh_qIA2KzbXv75BV_u/s1600/Colnago+catalog+1991+%25285%2529.png) and [Conic frameset, scan 07](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjuRy77S5MTcxyyMcVjtI08WuRtKAjH11fL0PBY68l2YLMirLm0EyBouK8v4zP7C1NpeDf-BIsxmY6xG1JI4sQNiTCJJEqd3DZfj0-1UFD4iqtYm9mPE1NsomJeCg1SgGxYjpjS_A8MXs-b/s1600/Colnago+catalog+1991+%25287%2529.png) |
| Olympus, Ibex Zaffiro DX, Smeraldo XT and Topazio Centaur, **1179–1182** | [Scan 09](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjjAsvR1UH6URZFnVdd9GUqctT1yN7YCXLguqr6-EA50GPySgkcd8MKQoBu3GfqYG13Nu8G2-LS2w2P5v3E5STa_DIpNsvj1Jjf5kctJHFB_sZq2Gc-arCmZ-ipAZI6DqWckoghatPvIQkU/s1600/Colnago+catalog+1991+%25289%2529.png) |
| Fantastic DX and Superlativ XT Oversize, **1183–1184** | [Scan 10](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUQFnnlQjuACTw2OJoJyctergJRHkywQMcwnCLvzEzmjQj8wAO6PASkxwC4BWGa55EMY2RuRu42BRjCA3nuw8sEp9YPveFItZV1CykVMbm1-OJDO4fndww6xTD2O73Vn839tx7lrfGswEB/s1600/Colnago+catalog+1991+%252810%2529.png) |

#### Approved links and evidence

| Spec and scope | Proposal and evidence |
| --- | --- |
| C35 Collection Dura-Ace wheel **19773** | Move Rims to Wheelset and link **12897**. Both Collection builds share the five-spoke carbon wheel specification. The identity is at wheelset family level. Hub spacing, freehub code and rear-wheel variant are unspecified. |
| C35 tyres **19774 / 19791 / 19808** | Link **12898**, Gommitalia Colnago Servizio Corse tubular. All four C35 builds carry the same OEM wording as the previously linked **19758**. Ordinary and narrow Gommitalia entries give less detail. [Powerhouse C35 tyre markings](https://imagedelivery.net/znDGKaxxskgDbNUpqPVRFg/ph-collection-media/images/1930580.jpg/w=1600,q=80,metadata=keep). |
| C35 Gold brakes **19752 / 19784** | Create **Campagnolo Cobalto Gold, Colnago C35** with 1989–91 fitment evidence and provisionally link Collection **19752**. The covers show gold side-pull arms, exposed hardware and side cable routing. The museum front view shows the same caliper form with a blue centre bolt. This adds cover evidence to the earlier hold. Clear **579** on Competition **19784**. The group-only text gives no Delta identification and the photograph shows the silver build. Competition Gold brakes and pedals remain unverified. The Collection SGR-1 **3694** stands. [Powerhouse front view](https://imagedelivery.net/znDGKaxxskgDbNUpqPVRFg/ph-collection-media/images/1930580.jpg/w=1600,q=80,metadata=keep). |
| C35 Competition Dura-Ace controls **19796 / 19802** | Provisionally replace **6166 / 436** with **6365 ST-7400** on both specs. The silver bike has the bulky hood and side-exit shift housing running to a down-tube stop. Its group text says Dura-Ace 8V and omits STI. The Collection Shimano variant has no corresponding photo and its separate controls remain period defaults. [Shimano 1991 dealer manual](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91.html). |
| Master and Carbitubo Krono spoked rims **19822 / 19838 / 19853 / 19868** | Provisionally link **9481 Ambrosio Aerodynamic**. Both pages name 26-inch front and 28-inch rear Ambrosio Aero rims with tubular tyres. 9481 is the documented Aerodynamic tubular in both sizes. The marked specimen underlying **4892 Ambrosio Aero** is a clincher. The **9482 Aero Elite** listing covers 28 inches only. Keep the alternative carbon discs in Extras. The Carbitubo photo shows an Ambrosio–Colnago marked rear disc and gives no exact model code. See the [1986–88 Krono rim review](#198688-colnago-krono-rim-review--2026-11-29) for the earlier fitments. [Ambrosio importer catalogue, p. 15](https://ebykr.com/library/ten-speed-drive-imports-catalog-1983/) · [Specimen underlying 4892](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=15&Enum=107&ID=CF43E8DF-5E3B-4230-A470-4E6219C548E7). |
| C-Record and Chorus 8V Syncro **19828 / 19843 / 19874 / 19980 / 19919 / 19965** | Create a catalogue-level **Campagnolo Syncro 8-speed road down-tube shifters** record for 1990–91 and link six specs at family level. Both tables specify eight-speed braze-on Syncro as standard, with clip-on optional. Exact insert and assembly codes are unresolved. Earlier **5971 / 7027** describe six/seven-speed configurations and **5998** is the later index-only control. Keep C35 Gold **19747 / 19779** open because Colnago omits a Campagnolo speed count. [Campagnolo June 1990](https://ebykr.com/library/campagnolo-catalog-1990/) · [Campagnolo January 1991, pp. 4 and 6](https://ebykr.com/library/campagnolo-catalog-1991/). |
| Shimano road clipless pedals | Provisionally link **3971 PD-7401** to Dura-Ace **19770 / 19803 / 19819 / 19865 / 19897 / 19957** and **3959 PD-6401** to Ultegra **19912 / 19942**. Shimano gives these Look-compatible clipless options for the named groups. Colnago specifies quick-release pedals for these Shimano builds and gives no model code. Carbitubo Decor C-Record **19881** is a separate transcription correction. [Shimano 1991 comparison table](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf). |
| Conic SLX saddles **19948 / 19963 / 19978 / 19993** | Link **5563 Selle San Marco Rolls**. Colnago explicitly prints Rolls and the white illustrated saddle shows the characteristic gold trim. Current 5563 dates are 1980–94. This approval supersedes the earlier hold. Krono's Concor-or-Rolls alternatives remain open. [1991 San Marco catalogue](https://www.scribd.com/document/596880019/Selle-San-Marco-Katalog-1991). |
| Conic Chorus front derailleur **19966** | Replace clamp-on **2286** with a period **Campagnolo C021 Chorus braze-on** record. Colnago scan 07 describes the braze-on fitting, Campagnolo's 1991 Chorus table names braze-on as standard, and the earlier dealer parts book identifies C021. Retain later **7040 FD-01SCH** separately pending a code crosswalk. Superpiù **19920** lacks the equivalent frame mounting evidence. [Dealer parts catalogue, p. 30](https://ebykr.com/library/campagnolo-dealer-parts-catalog-1988/#page-30) · [Campagnolo January 1991, p. 4](https://ebykr.com/library/campagnolo-catalog-1991/#page-4). |
| Olympus and Topazio shifters **19996 / 20047** | Create **Campagnolo Bullet ATB 8-speed twist shifters** as a 1990–91 catalogue family and provisionally link both. Bullet is standard in Campagnolo's January 1991 Olympus and Centaur tables, with Syncro ATB optional. Colnago gives 8V, and Fuji explicitly names eight-speed Bullet on its 1991 Centaur bike. The Colnago photos do not resolve the controls and the Ibex versions share an illustration. Keep 1992 Icarus-coded **5986** separate pending a code crosswalk. [Campagnolo January 1991, pp. 9–10](https://ebykr.com/library/campagnolo-catalog-1991/) · [Fuji 1991, p. 36](https://ebykr.com/library/fuji-1991-catalog/#page-36). |
| Topazio brake levers **20053** | Provisionally link **219**, Q500 standard Centaur levers, alongside Q500 brakes **564**. The maker brochure specifies the matching subgroup and offers Compact and Biofitting versions. Colnago gives cantilevers and leaves the lever variant unspecified. [Campagnolo Centaur brochure](https://velobase.com/CatalogScans/Campagnolo/centaur89.pdf). |
| MTB rims **20006 / 20023 / 20040 / 20057 / 20074 / 20091** | Create one **Ambrosio–Colnago MTB rim** OEM record at the printed designation and link the six specs at that level. Colnago consistently prints the joint name here and in its separate C35 MTB brochure. Use the 1991 attestation and leave trade model, construction and dimensions unspecified. Earlier **12686 California** is separately named. [Colnago C35 MTB brochure](https://a.storyblok.com/f/263970/x/1133aa2f7b/c35-mtb-catalog.pdf). |

#### Catalogue text and remaining fitments

- Replace “Gold-plated group except wear surfaces; derailleurs, chainrings
  and hub interiors excluded” in C35 Gold Extras **19760 / 19793** with
  “Gold-plated group except the headset, chainrings and hub quick releases”.
  The English and Italian text agree and the rear cover shows a gold
  derailleur body.
- Remove the stand-alone Look-type pedal value on Carbitubo Decor C-Record
  **19881**. The left of scan 04 names C-Record Syncro with an eight-speed
  cluster. The Shimano page names quick-release pedals. The Campagnolo
  photo leaves the pedal model unresolved.
- Add **straight Colnago Precisa fork** as source text on the four Conic
  builds **1175–1178**, explicitly documented on scan 07.
- On Fantastic and Superlativ, update **20068 / 20085** from “Colnago
  painted seatpost” to “Colnago oversize seatpost” and **20073 / 20090**
  from “ITM” to “ITM oversize stem”. In Extras **20078 / 20095**, replace
  “Colnago painted headset” with “Colnago oversize headset”. Scan 10
  supplies these descriptions and gives no part code or dimensions.
- Retain the six printed Regal links to **5561**. Model detail remains
  unresolved for Superpiù Concor, the MTB San Marco saddles, the alternative
  3ttt/ITM cockpits, the reinforced ITM MTB bars, bare Ambrosio road rims,
  Formula Inox, Alpina, ordinary and narrow Gommitalia and generic MTB tyres.
- Retain the other Shimano Dura-Ace 7400, Ultegra 6400, DX M650 and XT M735
  drivetrain and brake mappings as period defaults. Shimano sold BR-6400
  and BR-6403 side by side in 1991. Colnago's evidence leaves those calipers
  unresolved across both Ultegra variants. Zaffiro's seatpost stays open
  because SP-M650 is in the 1992 range and no 1991 post is identified.
- Retain the other period Campagnolo group defaults. Olympus pedal
  **20003** lacks a distinguishing code. Topazio front derailleur **20048**
  lacks an identified standard-finish record for the improved 1991 version
  and the maker offers three mounts. Topazio pedal **20054** remains open
  because the plate leaves the updated pedal unresolved against Q600/Q640.
  Group wording leaves post lengths, derailleur cages and component finish
  details provisional.

#### Applied and validated — 2026-11-29

Added Cobalto Gold **12899** (1989–91, source 377), road Syncro 8-speed
**12900** (1990–91, source 113), Chorus C021 **12901** (1988–91, source 110),
Bullet ATB 8-speed **12902** (1990–91, source 113) and Ambrosio–Colnago MTB
rim **12903** (1991, source 377). The scope was 36 new links, three
replacements and one cleared link. Competition Gold pedals **19786** provisionally retained **3693** at that point. The [December fitment review](#c35-gold-and-master-ibex-smeraldo-fitments--2026-12-06) cleared the link.

Spec **19773** moved from Rims label 30 to Wheelset label 53 and retained
its raw label and value. Updated eight source-text rows, removed the
unlinked Look-type pedal spec **19881** and inserted unlinked Precisa Fork
specs **26827–26830** on bikes **1175–1178**, respectively. The local,
gitignored CSV carries the eight wording corrections, the deletion and the
four fork additions. The generator reproduces the scoped links and the two
C35 Collection Wheelset labels.

Readback matched all 354 specs on the 22 bikes, including 192 linked specs,
and all five new components. Replaying the guarded SQL affected zero rows.
The 118-file comparison matched the 1991 catalogue and reproduced the same
15 pre-existing findings from other catalogues. The integrity report found
zero errors and all 14 test files passed.

### 1986–88 Colnago Krono rim review — 2026-11-29

The live baseline has seven Krono rim links to **4892 Ambrosio Aero**.
The original generator agrees with all 805 live specs across sources
**142**, **285** and **264**. The 1986 Master Krono page specifies black
Ambrosio Aero rims, 26-inch front and 28-inch rear, with narrow Gommitalia
tubulars. The 1987 Master Krono spread repeats that specification and
shows the spoked and carbon disc configurations on separate pages. The
1988 Super Krono and Master Krono pages both offer the disc alternative.
The Master photo shows the discs in Colnago's Italia livery. [1986 catalogue,
p. 9](https://ebykr.com/library/colnago-1986-catalogo-generale/#page-9) ·
[1987 catalogue, scans 15–16](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html) ·
[1988 catalogue, pp. 18–20](https://ebykr.com/library/colnago-1988-catalog-concept-ferrari/#page-18).

**9481 Ambrosio Aerodynamic** is the strongest family match. The February
1988 Italian parts guide lists Aerodynamic Servizio Corse at 19 mm in 24,
26 and 28 inches. Its Aero Elite listing **9482** is 28-inch only. The 1985
guide lists Aerodynamic in 28 inches and Aero Elite in 27 and 28. The 1983
importer uses the Aerodynamic name and separates it from the Elite
Aero Durex clincher. The photos do not confirm the exact Aero Dynamic decal
or drilling on either Krono wheel. The 1988 guide's distinct 32 mm 26-inch
**Aero (Mountain bike)** entry also supports treating the 1986 Master
Mountain Bike's plain Aero wording (**5642**) separately. [1988 guide, scan
07](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_07_main_image.jpg) ·
[1988 guide, scan 08](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_08_main_image.jpg) ·
[1985 guide, scan 05](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1985_november_-_i_componenti_da_corsa_scan_05_main_image.jpg) ·
[1983 importer, p. 15](https://ebykr.com/library/ten-speed-drive-imports-catalog-1983/).

| Catalogue | Bikes | Approved correction |
| --- | --- | --- |
| 1986, source 142 | Master Krono S.R. **302** and C-Record 180 **303** | Move **5541 / 5557** from 4892 to 9481. |
| 1987, source 285 | Master Krono S.R. **771** and C-Record 180 **772** | Move **13141 / 13158** from 4892 to 9481. The disc alternatives are already recorded in Extras **13145 / 13162**. |
| 1988, source 264 | Super Krono Santé **729** and Chorus **730**, Master Krono C-Record **731** | Move **12600 / 12616 / 12634** from 4892 to 9481. In the CSV and DB remove the suffix `, or carbon fibre disc wheels` from the Rims values. Add the disc alternative as source text in Extras on each Super Krono and append the original Master Krono track note to the disc alternative in Extras **12638**. |

Use `Carbon fibre disc wheels as an alternative to the spoked wheels` in
1988 Extras, matching the 1987 transcription. The Master keeps `Also as a
track version with Campagnolo C-Record` in the same field after the disc
alternative. Colnago identifies the livery and construction and supplies no
wheel model. In 1988 the guide offers carbon Roulette Record and Lenticolare
Record as separate models, and the older guide lists Ener D.M. The available
catalogue evidence leaves Ambrosio by Logos **6951**, Record **6952** and
Ener D.M. **9186** unresolved for these builds. [Colnago's Master Crono
history](https://a.storyblok.com/f/263970/x/36045c6712/colnago-master-krono.pdf) ·
[1988 disc-wheel guide, scan 36](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_1988_february_-_i_componenti_da_corsa_scan_36_main_image.jpg).

#### Applied and validated — 2026-11-29

Repointed the seven rim specs to **9481** and kept their spec IDs, sources
and Rims labels. Added Extras **26834** on bike **729** and **26835** on
bike **730**, and updated existing Extras **12638** on bike **731**. The
disc alternatives remain unlinked. The 1988 CSV carries the split locally
and is gitignored. The generator overrides match the specified model,
year and rim wording. Master Mountain Bike spec **5642** retains **4892**.

Readback verified all three catalogues, and replay affected zero rows.
The generator matched all 807 specs from the three catalogues. The full
comparison matched the before-and-after findings on other catalogues across
118 loaded catalogue files and 24,830 specs. The integrity report found zero
errors, and all 14 test files passed.

To restore the previous state, repoint the seven specs to **4892**, restore
the combined 1988 rim values and the track-only Extras **12638**, and remove
Extras **26834 / 26835**. Original `updated_at` in UTC was `2026-10-08 19:15:17`
for **5541 / 5557**, `2026-10-27 19:29:13` for **13141 / 13158**,
`2026-10-24 15:10:47` for **12600** and `2026-10-24 15:10:48` for
**12616 / 12634 / 12638**. Restore the unsplit CSV values and revert the
generator overrides to complete the rollback.
