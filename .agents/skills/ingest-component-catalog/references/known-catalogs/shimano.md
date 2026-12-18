# Shimano catalogs processed so far

## Bottom bracket description cleanup — 2026-12-07

Removed the full title and its following comma-space from 30 descriptions. The remaining text begins with `Japan` in every case. To reconstruct each previous description, prefix the verified description with its title and comma-space.

Component IDs: 122, 123, 126, 127, 128, 133, 7144, 7145, 7150, 7178, 7196, 7197, 7446, 7469, 7471, 7503, 7504, 7505, 7506, 7524, 7525, 7528, 7543, 7583, 7663, 7677, 7678, 7679, 7683, 7725.

The guarded update affected 30 rows and replay affected zero. Exact readback verified every description suffix, title, brand, category, date range, source reference and search-text checksum. Spec 818 still links to bottom bracket 126, the only bike-spec link in this batch.

## CS-6208-6 start year from the August 1986 FH-6208-R listing — applied 2026-12-06

Shimano's August 1986 catalogue (source 74, 1987 model year) lists the six-speed sprockets inside the `FH-6208-R (Rear Hub) / HB-6207-F (Front Hub)` entry on [scan 13](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_13_main_image.jpg). It prints `Teeth: Threaded Sprocket; 12 ~ 26T., Spline Sprocket; 28T., 30T., 32T., 34T.` and four standard six-speed combinations: `12, 13, 14, 15, 16, 17T`, `12, 13, 15, 17, 19, 21T`, `13, 14, 15, 16, 17, 18T` and `13, 14, 15, 17, 19, 21T`. The entry gives no CS code. The December 1987 catalogue (source 76) is the first to name CS-6208-6. The last combination is the one Raleigh prints for the 1987 Road Ace 12, spec **8718**.

**Applied on user approval.** **7563** `Shimano CS-6208-6, 600EX (6sp)`: `year_from` 1988 → 1987, and the description gained `; FH-6208-R standard sets 12-17, 12-21, 13-18, 13-21T (Aug 1986)`. `year_to` 1988, source 76, title and search text are unchanged. The guarded update changed one row and replay changed none. Readback confirmed 1987–1988 and a 202-character description. The 118-catalogue link comparison is identical before and after, with the same 15 Huret differences. The quality report has zero errors and no longer lists a date conflict for 8718; its Freewheel-label note on that spec remains. All 14 tests pass. To reverse, set `year_from` back to 1988 and remove the appended clause, guarded by the new values.

**Chain.** The same page lists three chains under 600EX: CN-6110 gold, CN-6120 with black roller plates and silver pin plates, and narrow bushingless CN-6208 with the same finishes. Scans 10, 12 and 13 do not tie either silver chain to the freehub, so Road Ace chain spec **8717** stays unlinked. The FH-6208 parts sheets on si.shimano.com returned 403 to an automated request on 2026-12-06 and were not read for a chain reference.

**SIS chart follow-up, 2026-12-06.** The same catalogue's SIS Combination Chart on [scan 3](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_03_main_image.jpg) recommends `Shimano UG` or `Sedisport` for the 600EX SIS row and reserves the narrow-type CN-7400 for Dura-Ace 7-speed. The January 1988 dealer catalogue chart recommends `Shimano UG or Narrow UG Chain` for six-speed SIS. Neither names a chain model for FH-6208, so 8717 stays unlinked by decision. [Chart readings and the 1983–84 Road Ace chains](../../../ingest-bike-specs/references/known-catalogs/cross-catalog-notes.md#1983-and-1984-road-ace-chain-links-cleared--applied-2026-12-06).

## BR-M250 Exage Country description — 2026-12-04

Shimano's August 1988 Exage dealer lineup (source 78) labels the bottom row Exage Country M250 on p. 11 and lists BR-M250 with SLR on its facing page. The June 1988 service sheet SI-R-53 pairs BR-M250 brakes with BL-M250 levers. The 1990 dealer manual (source 77) lists the same brake code under Exage 300LX and gives 235 g per pair. The 1989 Bianchi Alante brake spec 18634 reads Shimano Exage Country and already links to 7592. The live check found one BR-M250 record, dated 1989–1991 with source 77. [Exage lineup p. 11](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_11_main_image.jpg) · [p. 12](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_12_main_image.jpg) · [SI-R-53](https://si.shimano.com/en/pdfs/si/R-53/SI-R-53-000-00-ENG.pdf) · [1990 dealer manual p. 54](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_54.html).

**Applied and verified.** The guarded load updated one row and replay affected zero. Readback confirmed the 192-character description, the 1989–1991 dates, source 77 and Alante spec 18634 linked to 7592. The database quality report found zero errors and 1,976 review findings. The bike matcher uses component IDs, titles and categories, so this description edit does not affect matching.

Applied description `Cantilever brake for 1989 Exage Country, paired with BL-M250 levers. The 1990 Exage 300LX manual lists STI/SLR compatibility, steel and resin, rigid arms, low-profile shoes and 235 g per pair.`

To reverse, guard on the applied description and restore `Shimano BR-M250, Exage 300LX (cantilever), Japan, 1990 manual: STI / SLR compatible cantilever, steel and resin, rigid shape, low-profile shoe, 235g pair`.

## AL-11 component catalogue and fitment review — 2026-12-01

The June 1984 Shimano dealer catalogue (source 26) independently documents the
following models. Live readback found an existing row citing that source for
each model.

| Component | Shimano documentation |
| --- | --- |
| **2458 FD-AL11** | Trap-Ease front derailleur, 28.6 mm clamp, 8–22T capacity, 140 g. [June 1984, p. 46](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_46_main_image.jpg) |
| **4446 RD-AL11** | Servo-Panta long-cage rear derailleur, 34T maximum sprocket, 40T total capacity and 259 g without bracket. Sutherland's service handbook lists it under non-indexing rear derailleurs. [June 1984, p. 28](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_28_main_image.jpg) · [Sutherland's handbook](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=200) |
| **7164 SL-MT50** | Friction thumb levers, SL-MT50-FF front and SL-MT50-RF rear, 22.2 mm clamp and 150 g per pair. 1987 Miyata Path Winder spec **22375** explicitly names SL-MT50 and already links to 7164. [June 1984, p. 59](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_59_main_image.jpg) |

Shimano's April 1985 parts sheets **8504-E697A** and **8504-U697A** retain
the **RD-AL11** code and show a stepped, two-slot outer cage plate. The pulley
plate assembly **519 9802-2** and outer plate with stopper screw **519 9803-2**
supersede the corresponding `-1` parts in the 1984 drawing **8403-562B**. The
inner plate changes from **567 2201** to **563 6130**. These document a service
revision within RD-AL11. The bike specifications give no cage revision, so
the existing model-level row covers both drawings for linking.
[1985 sheet E697A](https://www.disraeligears.co.uk/site/00_main_images/shimano_web_site_2020_-_exploded_views_from_1985_al_11_al11_main_image.jpg) ·
[1985 sheet U697A](https://www.disraeligears.co.uk/site/00_main_images/shimano_web_site_2020_-_exploded_views_from_1985_al_11_al11_2nd_version_main_image.jpg).

The 1984 system charts illustrate FC-6206, PD-MX15, BR-MC70 and BL-M700 in
a Deore XT build. The January 1986 catalogue lists BR-AT50 and BL-AT50 under
AT50. These factory listings establish the parts' own identities. Colnago's
group wording supplies no cross-reference to them, and the pictured brakes,
levers, pedals and posts lack markings that distinguish the candidates. The
1988 model-year catalogue gives separate codes for indexed Shimano parts.
No reviewed Shimano source identifies an indexed AL-11 model or a complete
AL-11 parts list that resolves the open Colnago specs.
[June 1984, p. 16](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_16_main_image.jpg) ·
[June 1984, p. 17](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_17_main_image.jpg) ·
[January 1986, scan 19](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_19_main_image.jpg) ·
[December 1987 Shimano catalogue](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987.html).

All three documented AL-11 models are present. The live audit found no new
component or fitment link to apply. See the [Colnago spec breakdown](../../../ingest-bike-specs/references/known-catalogs/colnago.md#confirmed-shimano-al-11-models-and-open-fitments--2026-12-01).

## Dura-Ace 10 hub and 600 UG freewheel descriptions — 2026-11-28

- **7452 HA-310 / HB-7020, source 153.** The [late-1976 launch sheet](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEinJmXSg6ngDuugIN03nfiJ4HOAm9-vmAQ5VZ-wUCslVnsxRYOsgftB2oY3JytFBc89nRWhZDmGyWOc_TBWHxJi2kKPeZzQN8OrzyzsRJEGeerDyeLDOxq_oQM2SBWsbl8oQHWKwavrMkK8/s16000/SHIMNANO+GROUPSET+2.jpg) labels the rear's 303 g as including the lockring. The [May 1978 catalogue, p. 10](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1978_page_10_main_image.jpg) lists 225 g front and 295 g rear with lockring for HA-310. The [1981 catalogue, printed p. 18](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=19) gives the same weights, spacing and threads under HB-7020. The [VeloBase record](https://velobase.com/Pages/ViewComponent.aspx?ID=4C2227BA-F279-4AE9-B9FD-901E4D72ED74) lists 520 g in its weight field, but its detailed 32-hole specimen figures are 217.7 g front, 286.7 g rear and 11.3 g for the lockring, totalling 515.7 g. The 520 g figure matches the sum of Shimano's later catalogue weights. The previous description called this `520g measured`. The cited [archive page](https://labibleduvelocataloguesshimano.blogspot.com/p/shimano-1976.html) labels the launch image `SHIMNANO GROUPSET 2`; source 153 previously cited `SHIMNANO GROUPSET 3`, the later HB-7020 catalogue page.
- **7474 Shimano-600 UG freewheels, source 67.** [May 1978, p. 19](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1978_page_19_main_image.jpg) gives the FD codes. [1981, printed p. 32](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=33) gives the corresponding MF codes with the same speed counts and finishes and a different selection of standard sprocket combinations. [October 1983, scan 7](https://www.disraeligears.co.uk/site/00_main_images/shimano_new_600_ex_-_brochure_scan_7_main_image.jpg) also lists MF-6160/6161 for 105. The [MF-6151 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=156862F1-295B-4F0B-8FF2-8F8D1C34581F) identifies the original 422 g figure as an actual weight for a silver five-speed 14/17/20/24/28T example.

**Applied and validated on user approval.** The two descriptions below were saved at 233 and 235 characters. Existing source 153 now cites `SHIMNANO GROUPSET 2` instead of `SHIMNANO GROUPSET 3`. Live readback verified the values, existing titles, dates (7452 1976–1984 and 7474 1978–1984), source references and zero bike links. The guarded statement changed three rows on first execution and zero on replay. The database quality report had zero errors and cleared both description-length flags, with identical table counts and all other findings matching.

| ID | Applied description |
| --- | --- |
| 7452 | Anodised Duralumin track hubs with drilled axles, 28/32/36H. Front 100 mm, rear 110/120 mm. Rear threads: BC33 x 24 sprocket, BC32 x 24 LH lockring. Front/rear weights (rear with lockring): 240/303 g (1976–77), 225/295 g (1978/1981). |
| 7474 | Uniglide freewheel for 1/2 x 3/32 in chain. FD-100/MF-6150 black 5-speed, FD-200/MF-6160 black 6-speed, FD-110/MF-6151 silver 5-speed, FD-210/MF-6161 silver 6-speed. Six-speed also listed for 105 (1983). MF-6151 14–28T specimen: 422 g. |

To reverse the batch, verify both applied descriptions and the current image label before restoring `SHIMNANO GROUPSET 3` in source 153 and the following descriptions.

- 7452, UUID `1dd04b79-be36-11f1-a2df-02fea3763e8d` — `Shimano HA-310 / HB-7020, Dura-Ace 10, Japan. Duralumin Almite track hubs with lock ring, drilled shaft, 100 / 110 / 120mm, BC33 x 24 sprocket, BC32 x 24 left lock ring, 28/32/36h: 240 / 303g (late 1976, Feb 1977), 225 / 295g (May 1978 on). 520g measured.`
- 7474, UUID `3fb60201-be39-11f1-a2df-02fea3763e8d` — `Shimano 600 UG freewheel, Japan. Uniglide teeth: FD-100 / MF-6150 black 5-sp, FD-200 / MF-6160 black 6-sp, FD-110 / MF-6151 silver 5-sp, FD-210 / MF-6161 silver 6-sp (May 1978; renumbered 1981, 1982); MF-6160 / 6161 are the 105 freewheel (Oct 1983). 422g.`

## SL-BS50 bar-end shifter date correction — 2026-11-27

[Shimano service instruction S-1, September 1988](https://si.shimano.com/en/pdfs/si/S-1/SI-S-1-000-00-ENG.pdf), already registered as source 373, identifies SL-BS50 as a bar-end SIS/friction control for seven speeds or six with an adapter. Applied component 6146 year_from 1990 → 1988 and source_ref 82 → 373; year_to 1997, title and description unchanged. This attests the six/seven-speed SL-BS50 in 1988, not the earlier availability of every variant in the family: the eight-speed SL-BS50-8 is documented in 1990 and SL-BS50-7 105SC in 1992. No bikes currently link to 6146, and no generator override names it. 1989 Bianchi Equinox spec 18658 stays unlinked because its XT-2 barcon wording does not establish SL-BS50. Readback confirmed the date and source, guarded SQL replay affected zero rows, link-decision tests passed, and before/after comparisons across 118 loaded catalogues both retained 15 pre-existing unrelated Huret losses and no gains or changed mappings. To reverse, restore year_from 1990 and source_ref 82 if the current values are 1988 / 373.

## 600EX Arabesque BR-6200/BR-6210 reach review — 2026-11-27

The [1981 Shimano catalogue](https://ebykr.com/library/shimano-catalog-1981/), printed December 1980 (source 69), presents both 600EX side-pull brakes together: BR-6200, 43–57 mm and 316 g front/rear; BR-6210, 39–49 mm and 297 g front/rear. It marks BR-6210 as new for that range. The [BR-6210 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?AbsPos=973&Enum=117&ID=BE3BFCF5-6D0F-4C4F-920E-092856C52A2F) notes its arms are mirrored compared with BR-6200, affecting cable routing; this is a real distinction beyond reach, not a claim the calipers are interchangeable. The earlier 1978 BB-330 code is retained only as an alias of BR-6200, not the short BR-6210.

Existing 969 BB-330/BR-6200 and 973 BR-6210 both carry 1978–84; those are family-level legacy bounds, not proof the short model existed in 1978. The 1981 catalogue's new label and December 1980 printing attest the short model by then but do not on their own prove its first manufacture. Three Miyata 912 specs for 1979–81 link to 969 using generic 600EX side-pull text; 973 has no bike links, and no unlinked specs explicitly naming 6200/6210 were found. The 1979–80 links do not establish the short model's availability.

Applied on user approval: merged 973 into stable 969 as `Shimano BB-330 / BR-6200 / BR-6210, 600EX Arabesque`, preserving both reaches, weights, mirrored-arm distinction and existing 1978–84 family span; explicitly labelled BR-6210 new for the 1981 range. Retained all three generic Miyata links without choosing reach or cable routing; generator IDs remain unchanged. The distinct later BR-6207/6208 families are unaffected. Readback verified 969, all three links and retirement of 973; SQL replay affected zero rows, the link-decision test passed and Shimano's parenthetical duplicate report found no pairs. The 118-catalogue comparison retained only 15 pre-existing unrelated Huret losses, with no gains or changed links.

Rollback: 969 was `Shimano BB-330 / BR-6200, 600EX Arabesque`, description `Shimano BB-330 / BR-6200, 600EX Arabesque, Japan. Light alloy side-pull, QR, tire guide, 43-57mm, 159 / 157g (Dec 1978, 1982 catalogue). 316g.`, search `Shimano BB-330 BR-6200 600EX Arabesque`, source 68, UUID `91F26915-A147-4A72-BAE5-A4787F457052`. Retired 973 was `Shimano BR-6210, 600EX Arabesque (short reach)`, description `Shimano BR-6210, 600EX Arabesque (short reach), Japan, 297 grams (Spec), BR-6210 39-49 mm, 150 / 147 g.`, search `Shimano BR-6210 600EX Arabesque`, source 25, UUID `BE3BFCF5-6D0F-4C4F-920E-092856C52A2F`. Both had brand 51/category 3/group 46, NULL image and 1978–84 dates. Restore 969's fields and 973 if reversing; Miyata 20328/20495/20684 originally linked 969.

## Light Action BR-L490/BR-L570 reach review — 2026-11-27

Shimano's [April 1988 U800B parts sheet](https://manualzz.com/doc/53868992/shimano-br-l570-rem-kaliper-exploded-view) groups BR-L490 and BR-L570 side-pulls as 49- and 57-type options, with 39–49 and 47–57 mm shoe adjustment, respectively. Both standard and recessed pivot bolts are shown as configurations; do not infer mounting solely from reach. The registered Shimano 1988 dealer catalogue, source 48 (`Shimano 88.pdf`), was already used to add BR-L570 7215 as the companion of 1004 BR-L490. Existing 1004 is 1987–88 and 7215 1988–88; those are provisional individual bounds, not a maker-proven production span.

Applied on user approval: merged reach-only 7215 into stable 1004, named `Shimano BR-L490 / BR-L570, Light Action SLR`; retained both model codes, ranges and weights, with 1987–88 as a family span. Do not imply BR-L570 was available in 1987. The only existing link is 1987 Miyata 512 spec 22228 `SHIMANO L490`, which remains linked and preserves its explicit code; 7215 had no links. No additional unlinked Light Action brake specs were found, and no generator mapping change was needed. Readback verified 1004, the Miyata link and retirement of 7215; SQL replay affected zero rows, the link-decision test passed and Shimano's parenthetical duplicate report found no pairs. The 118-catalogue comparison retained only 15 pre-existing unrelated Huret losses, with no gains or changed links.

Rollback: 1004 was `Shimano BR-L490-49, Light Action SLR`, description `Shimano BR-L490-49, Light Action SLR, Japan. SLR short 49 type side-pull, Teflon-coated pivot washers, spring sleeve, one-piece low-profile shoe, light alloy, 355g (F and R) (Dec 1986, new). 330g measured.`, search `Shimano BR-L490-49 Light Action SLR`, 1987–88, source 75, UUID `DAF15746-66BA-40C6-8C3B-34062DAD15B1`. Retired 7215 was `Shimano BR-L570-57, Light Action SLR`, description `Shimano BR-L570-57, Light Action SLR, Japan. SLR long 57 type side-pull, coated pivot washer, spring sleeve, one-piece low-profile shoe, light alloy, 355g (F and R, shared with BR-L490) (Dec 1987, new).`, search `Shimano BR-L570-57 Light Action SLR`, 1988–88, source 48, UUID `bb48c92f-bc4f-11f1-a2df-02fea3763e8d`. Both had brand 51/category 3/group 141 and NULL image. Restore 1004 fields and 7215 if reversing; 22228 originally linked 1004.

## BR-1055 reach-family review — 2026-11-27

Shimano's [BR-1055 exploded parts sheet](https://si.shimano.com/en/pdfs/ev/BR-1055-1031/EV-BR-1055-1031A.pdf) names the 49-type and 57-type calipers under the same model; the [1992 Shimano German road component comparison](https://vintagecannondale.com/cannondale/shimano/Shimano92.pdf) lists dual-pivot BR-1055 with 39–49 mm and 47–57 mm ranges. The [1991 German brochure](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf), source 510, also lists the model and both reach options. Existing 960/961 are 1990–98, each previously source 365; these bounds do not prove production endpoints. The 1990 [Raleigh catalogue](https://ebykr.com/parts/shimano-1055-dual-pivot-slr-brake-raleigh-1990/) and [1993 Miyata catalogue](https://ebykr.com/library/miyata-catalog-1993/) attest 1055 in those years.

Applied on user approval: merged long-reach 961 into survivor 960, keeping the 49/57 codes, both adjustment ranges, and the 49-type weight qualified. Four bikes already linked 960; none linked 961. Linked c.1991 MBK C387 Mirage Pro brake spec 26434, `1055 alloy side-pull`, to the family: its [maker specification table](https://www.velovintageagogo.com/t11952-catalogue-mbk-gamme-course-1991) identifies the model without reach. Updated the scoped generator mapping and existing override comments. Retained 1990–98; individual variant start/end dates are not independently established. Readback confirmed five links and no 961 row; SQL replay affected zero rows, the link-decision test passed, and Shimano's parenthetical duplicate report found no pairs. The 118-catalogue comparison retained only 15 pre-existing unrelated Huret losses, with no gains or changed links.

Rollback: 960 was `Shimano BR-1055-49, 105SC (dual pivot)`, description `Shimano BR-1055-49, 105SC (dual pivot), Japan. Super SLR dual-pivot short 49 type, thrust bearing, coated pivot washer, low-profile shoe, click and eccentric QR, 360g (F and R); use with BL-1055 (1990 manual). 390g measured.`, search `Shimano BR-1055-49 105SC`, source 365. Retired 961 was `Shimano BR-1055-57, 105SC (dual pivot, long)`, description `Shimano BR-1055-57, 105SC (dual pivot, long), Japan. Super SLR dual-pivot long 57 type, thrust bearing, coated pivot washer, low-profile shoe; use with BL-1055 and SLR outer cable (1990 manual).`, search `Shimano BR-1055-57 105SC`, source 365, UUID `24A5323F-C93B-4C11-9D14-973A728A782C`. Both had brand 51/category 3/group 44, NULL image and 1990–98 dates. Restore 961 and 960 fields, reset 26434 to NULL, and revert generator overrides if reversing.

## RD-L513 / RD-L514 Light Action parts sheets — applied 2026-11-26

Visually inspected [E692A](https://www.disraeligears.co.uk/site/shimano_light_action_l513_series_exploded_view_-_e692a_september_1984.html), footer `8409-E692A`: RD-L513-SS short cage and RD-L513-GS long cage, with separately numbered pulley plate assemblies. The archive webpage's GS/SGS metadata is incorrect: the image explicitly says SS/GS. [U694A](https://www.disraeligears.co.uk/site/shimano_light_action_l514_sgs_exploded_view_-_u694a_september_1984.html), footer `8409-U694A`, identifies RD-L514-SGS with a separate pulley plate and cable-adjusting barrel. Both sheets are exploded parts diagrams and do not establish weight, capacity or exact production limits. The [1985 Miyata catalogue](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2085.pdf), source 405, is the bike-fitment source for loaded specs 21687 `L-513 SS`, 21601 `L-513-GS`, and 21579 `L-514-SGS`; its spec table was previously read from crops, though the 210 column is cut by the page gutter. The baseline had no matching L513/L514 rear titles and all three links NULL; Shimano near-duplicate report found zero pairs. The dates 1984–1985 span attestations, not verified production endpoints.

Applied on approval: 12745 `Shimano RD-L513-SS / RD-L513-GS, Light Action`, source 581, UUID `8bcac0d6-ab8d-4493-9e9c-501837ab32fd`; and 12746 `Shimano RD-L514-SGS, Light Action`, source 582, UUID `f365193a-3247-4f17-a4a3-7cd352c1d7ba`. Linked 21687 and 21601 to 12745, and 21579 to 12746, with bike/year-scoped generator overrides. Readback confirmed all fields and links; identical guarded rerun affected zero rows. Shimano near-duplicate report found zero pairs; the quality report found zero errors; the 118-catalogue generator comparison retained zero gained or changed mappings and 15 pre-existing lost proposals. All 14 tests passed.

## Shimano "'72 Bicycle Parts" — printed 09.1972 (disraeligears.co.uk, 24 images)

- `data_source` 60. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_parts_-_72.html
  (images `00_main_images/shimano_bicycle_parts_-_72_*_main_image.jpg`:
  front_cover, contents, page_1..page_21, rear_cover; printed page N =
  page_N). Dated by the rear-cover imprint "Printed in Japan '72.9". An
  English export catalogue (Shimano American Corp. NY, Shimano Europa
  Düsseldorf). Now the earliest Shimano catalogue in the log.
- **Pre-renumbering codes.** 1972 uses D/E/L/F/H/T/A/C/B/M + 3 digits
  (D600 Titlist, L221 Alumi, F200 freewheel, H710 hub); by Dec 1974 these
  were DB-/DE-/DD-/LB-/FC-/HC-... Kept as separate rows per number,
  matching the DB's existing D-600 Titlist (4437) vs DB-200 (7100). Where
  the weight is identical, the new row notes the likely 1975 successor:
  D700 -> DB-300, D710 -> DB-310, D210 -> DD-100, D220 -> DD-200 Lark
  SPO, D160 -> DD-500 Sky Lark. Eagle weights don't match the 1975 DE-
  rows (380/400 vs 350/380g), so they have no successor note.
  "Without adaptor" (claw-less) versions D501/511/601/611/701/711 are
  folded into the parent row.
- **Dura-Ace in Sept 1972 is only the crankset and hanger axle** (page
  16). Brakes are plain B110/B120 marked "Tourney", and levers are plain
  M110-M220. This argues against the velobase 1970 dates on Dura-Ace
  brake/shifter/hub/headset rows (987, 988, 6161, 3553, 1813-1815,
  3095/3096), but absence is weak evidence and velobase seems to use
  1970 as a decade placeholder, so they were left for a dedicated
  Dura-Ace pass.
- year_from moved down to 1972: 4498 Crane D-501, 4499 Crane GS D-510,
  2461 Thunder Bird GTO, 1816 GA-200 Dura-Ace First Gen, 7144 GB-100.
  year_to moved up to 1972: 4437 D-600 Titlist, 4438 D-610 Titlist-GS,
  4444 Eagle-SS (= D310), 6163 L-600 bar-end, 6120/6124 Super Shifter.
  6181 "L-422, Light Action" (undated) -> 1972-1972 and noted as the
  catalogue's L422 G.T. Console (5D); title kept. 4439 Lark-W enriched
  (D280, L120 W-Grip).
- Retitled: 6124/6120, two same-titled "Super Shifter" rows (1970, 135g
  and 160g), became "Super Shifter (single)" and "(twin)" with the S
  L251/253/255/257 and W L252/254/256/258 numbers. The weight-to-S/W
  mapping is inferred, not printed.
- New (43 rows, 7368-7410, all 1972-1972): rears D700, D710, D330,
  D320, D340, D210, D220, D160; fronts E302 Titlist, E101 Thunder Bird;
  shifters as one row per family with all mounts (L221-L228 Alumi,
  L241-L248 Long, L271-L278 Flat, L261-L268 Finger Tip, L211-L218 Lever,
  L231-L238 Short Lever, L905-L908 Round Stem, L535-L538 Short Stem DX)
  plus L313, L323, L411, L120 and the 3-speed hub controls L373, L363,
  L461, L110, L150, L472; freewheels F916-F924 single and F200-F512
  5-speed; hubs H710/H810, H720/H820, H700/H800, H500/H600, H300/H400;
  geared hubs T100, T300, A600 Auto-2, C100 coaster (Geared Hubs, as the
  DB files coaster hubs 2709/7143); brakes B110/B120 Tourney, B700 disc;
  brake levers M110 hooded, M210 dual extension.
- Merged/deleted: 131 "GB-100, Dura-Ace" (velobase, 1970-1970, 269 g
  avg, `E18061DD-E02A-4600-8FBF-DF2FE187A45A`) -> 7144 GB-100 Dura-Ace
  BB set, now 1972-1976 (the velobase 1970 start was dropped in favour
  of the catalogue's 1972).
- Left alone: 4440 "DB-600 Titlist" (230g; no DB-600 exists in either
  catalogue and the weight matches neither D600 nor DB-200, so the title
  looks wrong but isn't fixable from this source); generic Tourney brake
  rows 1009/1015. Out of scope: spoke protectors P100/P310/P410, spokes,
  tools X101-X702, outer bands/clips (page 19), cables W910-W922.

## Shimano "'73 Bicycle Parts" — printed 12.1972 (disraeligears.co.uk, 28 images)

- `data_source` 61. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_parts_-_73.html
  (front_cover, contents, page_1..page_25, rear_cover; printed page N =
  page_N). Rear cover "Printed in Japan '72.12"; cover says '73, i.e.
  the 1973 model-year edition, three months after the Sept 1972 one.
- **First Dura-Ace range** (pages 2-3): D-501 Crane 225g, E-304 Titlist
  front, F-100 freewheel (new; 13-21 350g / 14-22 375g), B-210 side-pull
  caliper, M-140 hooded lever, H-731/H-831 large-flange hubs (260/360g),
  L-284 lever 75g, L-600 bar-end 80g, G-210/G-220 cranks 600g, G-520 BB
  300g, N-101 fork ends (out of scope). Sept 1972 had Dura-Ace only as a
  crankset, so first-gen Dura-Ace dates from model year 1973.
- Otherwise the Sept 1972 range is carried over unchanged (H300/H400
  renamed "Steel Rear Hub"; consoles now pictured single). New:
  B-220/B-230 side-pull (CS-79/CS-72), B900 oil disc, M-410 Popular and
  M-310 Tourist levers, P320/P420 spoke protectors (out of scope);
  B-110/B-120 now carry CC-65/CC-75 type names.
- year_to 1972 -> 1973: all 43 Sept 1972 rows (7368-7410) and 4437,
  4438, 4444, 6163, 6181, 6120, 6124. 7407 B110/B120 described with
  CC-65/CC-75 and "renumbered BB-100 by 1975"; 7409/7410 M110/M210 note
  likely MB-100/MB-110 successors; 7376 E302 notes the Dura-Ace E-304.
- Dura-Ace matched and rewritten: 4498 Crane (D-501 225g vs plain D500
  255g); 989 B-210/BA-100; 433 M-140/MA-100; 6162 L-284 (year_to 1973
  -> 1976, as its own Dec 1974 LA-100 note implied). Retitled (old
  titles): 2219 "FA-100, Dura-Ace" -> "F-100 / FA-100, Dura-Ace",
  year_from 1970 -> 1973 ("new racing model" here, absent Sept 1972);
  3554 "Dura-Ace High Flange First Gen" -> "H-731 / H-831 (HA-200),
  Dura-Ace large flange"; 1816 "GA-200, Dura-Ace First Gen" -> "G-210 /
  G-220 (GA-200), Dura-Ace"; 7144 "GB-100, Dura-Ace bottom bracket set"
  -> "G-520 / GB-100, Dura-Ace bottom bracket set".
- Redated from catalogue absence plus the Dec 1974 "Black Series": the
  Dura-Ace (Black) rows 988, 6161, 3553, 1813, 1814 (velobase 1970) and
  432, 2507, 3097 (1973-76) -> 1975-1976. 2220 FA-110 6-speed year_from
  1970 -> 1975 (no 6-speed in either 1972-era catalogue). **Superseded:**
  the Dec 1972 English edition (next section) shows 6-speed Dura-Ace
  freewheels, so 2220 was moved to 1973.
- Override changed: `'shimano dura ace'` brakes `to: 1983` pointed at 987
  "Dura-Ace (center-pull)"; both 1972-era catalogues show the first
  Dura-Ace brake is the B-210 side-pull and every Shimano centre-pull is
  Tourney, so it now points at 989. No bike_spec was linked to 987 at the
  time. 987 itself (velobase, 1970, 135g) was left; a Dura-Ace-badged
  centre-pull may exist outside these catalogues.
- New (7411-7414, 1973-1973): B-220/B-230 side-pull, B900 oil disc,
  M-410 Popular, M-310 Tourist, each noting its likely 1975 successor
  (BB-200, BC-200, MD-100, MC-100).
- Left: 1815 GA-200 "(drilled rings)" and 1289 Dura-Ace road chainring
  (velobase 1970) and 1288 chainring guard (undated); no catalogue
  identifies them.

## Shimano "Bicycle Parts", English Edition — printed 12.1972 (disraeligears.co.uk, 40 images)

- `data_source` 62. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_parts_december_1972.html
  (front_cover, inside_front_cover, page_01..page_36, inside_rear_cover,
  rear_cover; printed page N = page_NN). Imprint "'72.12 M63". Same
  month as the "'73 Bicycle Parts" catalogue above but a separate
  premium dealer book: Road/Track/Touring "ensemble" spreads, then
  every upper-range part (Dura-Ace, Crane, Titlist, Tourney) with specs,
  sub-part numbers and exploded drawings. Low-res scans (446px) but
  legible.
- **D500/D501 resolved:** "D-501 ... 225g ... With Adapter: Model
  D-500", so D500 (with adapter) is 255g and D501 (without) is 225g,
  matching the 1975 DB-100's 225g. 4498's description was corrected (the
  '73 pass had called the difference "plain vs Dura-Ace").
- **Correction:** 6-speed Dura-Ace freewheels 13-18 / 13-23 are listed,
  so 2220 FA-110's year_from went back from 1975 to 1973.
- First Dura-Ace track parts. Redated from velobase 1970 to 1973-1973:
  3555 (retitled from "H-741/H-841, Dura-Ace Track" to "H-741 / H-841,
  Dura-Ace track large flange", 240/290g, likely HA-300 by 1975), 3095
  K-901 road head parts (likely UA-100), 3096 K-902 track (likely
  UA-200). 1812 GA-100 track chainwheel year_from 1974 -> 1973 (44-55T,
  1/8in, 107mm spindle).
- Retitled: 3556 "Dura-Ace Low Flange First Gen" -> "HS-731 / HS-831
  (HA-100), Dura-Ace small flange" (220/290g); 6163 "L600, Bar-End
  Control" -> "L600, Finger-Tip Bar-End Control" (the book's name).
- Weights added: 989 B-210 200g each; 7407 B110/B120 per-wheel weights;
  7409 M110 200g pair; 7410 M210 320g pair; 7398 H710/H810 270/360g;
  7399 H720/H820 230/350g; 2219 F-100 15-24 option. Confirmed with no
  change: 4499, 4437, 4438, 7376, 1816, 3554, 433, 6162, 6124/6120,
  7381.
- New (7415-7417, 1973-1973): Titlist front chain wheel (no code,
  39-48/48-55T, 165mm), HS-741/HS-841 Dura-Ace track small flange
  (200/250g), FR-912 to FR-916 chromoly track sprockets (likely FA-200
  by 1975).
- Out of scope: fork ends N-101 SF / N-102 LF / N-103 TF, spoke
  protectors P-100 to P-420, cable parts K-511 to K-541, casing and
  cable W-101 to W-642, tools X-101/102/401/701/702, chain-line and
  gear tables. No deletes.

## Shimano "Bicycle Parts", English Edition reprint — printed 02.1973 (disraeligears.co.uk, 40 images)

- `data_source` 63. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_parts_february_1973.html
  (images are named `shimano_bicycle_parts_-_1973_*`: front_cover,
  contents, page_1..page_36, inside_rear_cover, rear_cover). Imprint
  "'73.2 MKS". A reprint of the Dec 1972 English edition above, same
  36 pages, at higher resolution (1560px). This copy has handwritten
  prices on the Crane page.
- Changes vs Dec 1972: new **E-404 Dura-Ace front derailleur** (105g,
  585-series parts), so E-304 is now Titlist only; L-262/L-261 (1in)
  added to the Finger-Tip table; D-501 parts list adds a cable adjusting
  barrel and spring. Everything else identical (the FR-900 track lock
  ring, out of scope, is in both).
- Retitled: 2506 "EA-100, Dura-Ace (First Generation)" -> "E-404 /
  EA-100, Dura-Ace" (105g in both catalogues, the same part renumbered;
  years 1973-76 kept). 7376 E302 reworded: E304 shown in the Dec 1972
  Dura-Ace spread, Titlist only by Feb 1973. 7381 Finger Tip rewritten
  with clamp sizes. 2507 EA-100 (Black) left at 1975-76 (no black parts
  here either). No new rows, no deletes.
- Follow-up retitle: 3553 "Dura-Ace High Flange First Gen  (Black)"
  (double space) -> "HA-200, Dura-Ace large flange (Black)". It uses the
  1975 code only, since black parts first appear in Dec 1974. 620g pair
  measured kept.

## Shimano "Dura-Ace Light Alloy Bicycle Parts" brochure — printed 04.1973 (disraeligears.co.uk, 8 scans)

- `data_source` 64. Source:
  https://www.disraeligears.co.uk/site/shimano_dura-ace_light_alloy_bicycle_parts.html
  (`..._-_scan_N_main_image.jpg`, N = 1-8). Imprint "Printed in Japan.
  7304". The first Dura-Ace-only brochure, with its own typeface and
  boxed packaging. It prints the same specs as the Dec 1972 and Feb 1973
  English editions but **no model codes**: it lists retail **package
  numbers** instead (scan 8 table).
- **Package numbers are not model codes.** FC-/HB-/CB-/SL-/FW-/DR-/HP-
  are box numbers. They look like 1975 prefixes but don't match them
  (1975 hubs are HA-100/200, not HB-). They were added to descriptions
  as "box ..." so a listing that quotes the box still matches: SL-101
  -> 6162 L-284; SL-210 -> 6163 L600; DR-101/102 -> 4498/4499 Crane/GS;
  DR-601 -> 2506 E-404; FC-201 to 204 (39-52 / 45-54 x 165 / 170) ->
  1816; Pro Model FW-101/102/103 -> 2219, FW-601/602 -> 2220; Touring
  Model FW-201 to 208 -> 7397 F200-F512 (8 combinations, one-to-one);
  CB-101 brake set -> 989 + 433; HP-101 -> 3095 K-901.
- **6-speed Dura-Ace hubs:** HB-102 large flange and HB-202 small flange
  "for 6-speed", with no code, weight or spacing. Noted on 3554/3556
  rather than given their own rows.
- Retitled: 6162 "L-284 / SL-101 , Dura-Ace First Gen." -> "L-284,
  Dura-Ace". The velobase title had used the box number SL-101, and had
  a stray space. Follow-up: 6163 "L600, Finger-Tip Bar-End Control" ->
  "L-600, ..." (hyphenated as the Dec 1972 and Feb 1973 books print
  it), and year_from 1970 -> 1972 (the velobase 1970 start had no
  catalogue support; Sep 1972 is the first).
- Follow-up, Dura-Ace brake levers: 433 "M-140 / MA-100, Dura-Ace First
  Gen." -> "M-140 / MA-100, Dura-Ace"; 432 "Dura-Ace First Gen. (black)"
  -> "MA-100, Dura-Ace (Black)" (1975 code only, as 2507/3553; 209g
  measured kept). Merged/deleted: 431 "Dura-Ace First Gen with Extention
  Lever" (velobase, bare, 1973-1973,
  `7C251DB1-620A-4728-A586-1ABC56AC24FB`) -> 433. No catalogue
  (Sep 1972 to Dec 1974) lists a Dura-Ace extension lever. Every Dura-Ace
  lever is the plain hooded M-140/MA-100, and the extension levers
  (M-210/220, MB-110) are standard Shimano. No bike links.
- Follow-up, Dura-Ace headsets: one row per part with both codes, as for
  the other first-gen road parts. 3098 "UA-100, Dura-Ace First Gen." ->
  "K-901 / UA-100, Dura-Ace" (1973-78), merging 3095 "K-901, Dura-Ace"
  (velobase, `71276C9D-6049-47A8-A0C3-2B832B701794`, box HP-101 note
  carried over). 7126 "UA-200, Dura-Ace track headset" -> "K-902 /
  UA-200, Dura-Ace track", year_from 1975 -> 1973, merging 3096 "K-902,
  Dura-Ace" (velobase, `BB7C6CE8-5CBE-459E-9C7A-CEC2FC673322`). The
  track hubs 3555 H-741/841 and 7124 HA-300 stay separate because their
  catalogue rear weights differ (290 vs 300g); the headsets have no such
  evidence. No bike links or overrides.
- No track, Titlist or Tourney parts (Dura-Ace road only), so those rows
  are neither confirmed nor capped. No year changes, no new rows, no
  deletes. Several descriptions were condensed to fit the box numbers.

## Shimano "'74 Bicycle Parts" — printed 06.1974 (disraeligears.co.uk, 32 images)

- `data_source` 65. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_parts_-_74.html
  (front_cover, inside_front_cover, page_1..page_29, rear_cover; printed
  page N = page_N). Rear cover "74. 06. SZK Printed in Japan". The annual
  successor to the '73 catalogue, same layout.
- **Eagle renumbered by Jun 1974:** D-350 Eagle 350g, D-360 SPO 350g,
  D-370 GS 380g, D-380 GPO 380g replace the 1972 D310/D320/D330/D340
  (380/370/400/400g). The new weights match the 1975 DE-100/200/110/210
  exactly, so DE- renumbers the 1974 codes. New rows 7418-7421, each
  noting its likely DE- successor; the 1972-code rows 4444 and 7370-7372
  end in 1973.
- Other renumbering: Click-Stick L313 -> L-311, Semi-Console L323 ->
  L-321, 3-speed L363 -> L-361 and L373 -> L-371 (new rows 7422, 7423,
  7425, 7426; old rows end 1973). New: L-345 CL-Lever (7424). Renamed
  but same parts: S.T.O./G.T.O. -> SPO/GPO (7374 Lark, 2461 Thunder
  Bird noted). Crane GS headline code is now D-511 (D-510 "with
  adaptor").
- year_to 1973 -> 1974 (39 rows): D600, D610, D700, D710, D210, D160,
  D220; E302/E304 (only E-304 listed now), E101; L-600, Almi, Finger
  Tip, Flat, Short Stem DX, both Super Shifter rows (top-tube L251/252
  no longer listed), L120, L461, L472, L110, L150; F200-F512,
  F916-F924; H710/810, H720/820, H700/800 (first weights, 210/330g),
  H300/H400 (only the H-400 steel rear hub, 450g); T100, T300, A600,
  C100; B110/B120 (180g / 185g each), B-220/B-230 (now branded Tourney,
  group 144), B700 and B900 (disc and hydraulic disc listed without
  codes); M110, M210, M-410, M-310. 1816 Dura-Ace crank gained 75S rings
  and 172.5/175mm by request.
- Last listed 1973 (not in Jun 1974): Long L241-248, Lever L211-218,
  Short Lever L231-238, Round Stem L905-908, L411, L422, H500/H600,
  Titlist crankset, and all track parts (H-741/841, HS-741/841, K-902,
  FR-91x).
- Redated: 2454 ED-100 Thunder Bird and 2455 ED-200 Thunder Bird GPO
  (velobase 1974) -> 1975-1975. Jun 1974 still prints E-101 / E-111, so
  the ED- codes date from Dec 1974. Kept separate per code, as D600 /
  DB-200.
- Merged/deleted (velobase duplicates of the 1975 lever rows, bare,
  dated 1970): 6121 "LB-100 'ALMI Lever' (Titlist, Tourney, Eagle,
  Lark)" (`F694CBB1-25E1-4837-92C6-863A4C48B5C6`) -> 7116 LB-100, Almi
  Lever; 6125 "LB-400 FingerTip" (`1677E254-2B19-4C98-8AFB-AEE895D64DE1`)
  -> 7118 LB-400, Finger-Tip. Survivors now note their 1972-74 codes
  (L-221-228 / L-261-268). No bike links.
- Out of scope: fork ends N-101/N-102, axle stopper 710 9004, spoke
  protectors P-100/310/320/410/420, cables W-series, outer bands, tools
  X-101 to X-702.

## Shimano "A Complete Line of Shimano" — printed 12.1974 (equusbicycle.com/bike/shimanocatalog75/, 20 spread PDFs)

- First Shimano catalogue ingested (the Sept 1972 one above was added later). The Bicycle Info Project page
  links each thumbnail to pdf/shimanocat7500NN.pdf (one spread each,
  4537x2936 JPEG inside, usable OCR layer); merged to shimano75.pdf in
  the scratchpad. Back cover imprint "74 12. KM. NP." (December 1974, the 1975 model-year catalogue). **Correction (2026-10-02):** this was first misread as "'75.12"; the disraeligears copy (https://www.disraeligears.co.uk/site/a_complete_line_of_shimano_1975.html) shows "74 12" clearly. Data_source 24 was relabelled and the 37 "Dec 1975" description notes were rewritten to "Dec 1974"; no years changed, since 1975 as model year still holds. 37 pages.
- Contents: Dura-Ace road (DB-100/110 Crane, EA-100, LA-100, LD-500,
  FA-100/110, HA-100/200, GA-200 + GB-100, BA-100, MA-100, UA-100, Black
  Series), Dura-Ace track (HA-300, FA-200, GA-100, UA-200), 600 series
  NEW (DC-200/210, EC-200/210, LB-180, BB-300, BE-100 cantilever,
  MB-200, HB-100/200, GC-100 + GB-200), Positron DG-100 NEW with LB-500/
  510, 500 DC-100/110, Titlist DB-200/210 and EB-100, Tourney DB-300/
  310, Eagle DE-100/200/110/210, Lark DD-100/200/500/300, fronts EC-100
  Shimano 50 and ED-100/200 Thunder Bird, levers LB-100 to LB-400 and
  LD-200/300/400, freewheels FC-300/330 and FB-100, hubs HC-100/110/120/
  200/210 and HD-100, Tourney brakes BB-100/110/200/210 (Auto Adjust
  NEW), levers MD/MC/MB-100 and MB-110, coaster CC-100 Mighty Mite NEW
  and CB-100, hub gears TB-100/TC-100/AB-100, disc BC-300 NEW and
  BC-200 hydraulic, protectors, small parts, outer bands, tools.
- Added (46, all 1975-76 with year_to guessed; source_id
  MANUAL-SHI75-1975-<code>): 11 rears, 2 fronts, 11 shifters, 3 track
  parts (HA-300, FA-200 sprocket, UA-200), 7 brakes and levers, 2
  freewheels, 5 hubs, 2 geared hubs, 2 bottom brackets. Group ids:
  Dura-Ace 50, 600 93, Positron 224, 500 133; Titlist/Eagle/Lark/
  Tourney-generic parts left ungrouped.
- Retitled: 4539 "Tourney" 300 g -> DB-300; 4540 "Tourney" 274 g NULL
  years -> DB-310 Tourney GS 1975-79 (weights match the catalogue's
  300 / 330 g); 413 "600" levers -> MB-200; 1812 GA-100 -> track
  chainwheel (the catalogue's GA-100 is the track crank, GA-200 road).
- Years: 3530/3531 600 hubs and 414 levers year_from 1976 -> 1975;
  4439 Lark W and 1010 BB-100 year_to -> 1975.
- Notes ("Dec 1974 catalogue"): codes, capacities and weights on 38
  existing rows. Guarded; longest 219.
- Left: 600 hub rows 3530/3531 keep their later HB-6110/6120 titles
  (catalogue codes HB-200/HB-100 in the note); NB/NC/ND/NF fork ends,
  KA/KB/KD bands and cable parts, PB spoke protectors, small parts and
  XA/XB tools have no category. Sky Lark and Lark SS/SPO are separate
  rows since the catalogue separates them; Eagle SPO/GPO likewise.

## Shimano "Bicycle System Components" — printed 02.1977 (disraeligears.co.uk, 46 images)

- `data_source` 66. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_february_1977.html
  (images are named `shimano_bicycle_system_components_1977_*`:
  front_cover, page_01..page_42, rear_cover, card_scan_01/02; printed
  page N = page_NN). Rear-cover imprint "CC 0277 YBC NP". The 1977
  model-year catalogue and the first after Dec 1974, organised by
  system: Dura-Ace 10 track ("will be introduced in 1977"), Dura-Ace
  road/track, Shimano-600, FF, PPS, Positron. Scans are 600px but the
  spec tables are legible.
- year_to -> 1977 (55 rows): mostly the Dec 1974 rows whose 1976
  year_to was a guess (Crane DB-100/110, DC-200/210/110, DG-100, EA-100,
  LA-100, LD-500, the LB- levers except LB-300, LD-200/300, GA-200/100,
  GB-100/200, FC-300/330, FB-100, HA-300, HC-100/200/210, HD-100,
  BE-100, BC-300, Tourney BB-100/110/200/210, MA-100, MB-200/100/110,
  MD-100, TB-100, TC-100, CB-100, CC-100, UA-200, FA-200) plus the
  Dura-Ace Black Series rows pictured on pages 10-12 (2507, 3097, 432,
  988, 1813, 1814, 6161, 3553). Several gained the 1977 weights (Crane
  206g, Crane-GS 216g, BA-100 195/193g, LA-100 71g, MA-100 220g, MB-200
  209g).
- Not listed in 1977 (they stay at 1976 or earlier): DB-200/210 Titlist,
  DB-300/310 Tourney, the DE- Eagles, DD-100/200/500, EB-100, LB-300
  Super Shifter, LD-400, HC-120, BC-200, MC-100, AB-100.
- Velobase rows confirmed and redated to 1977 (were 1970 or 1980):
  4440 "DB-600 Titlist" -> "DB-600, Titlist" (235g; 230g measured);
  2451 EB-200 Titlist; 2456 "ED-300, Thunderbird II" -> "ED-300,
  Thunder Bird-II"; 4442 "Skylark, DD-510" -> "DD-510, Sky Lark"; 4447
  "Eagle II" -> "DE-100F, Eagle-II"; 4527 "DG-200 Positron II, Positron"
  -> "DG-200, Positron-II"; 4528 DG-300 (year_from 1980 -> 1977); 4441
  "400, DC-400" -> "DC-400, Shimano-400"; 2453 "EC-400, Uniglide 400" ->
  "EC-400, Shimano-400" (Uniglide is the chain, not this derailleur);
  2473 "EC-500" -> "EC-500, Shimano-500" (1978 -> 1977); 6186 "LB-700,
  Positron" -> "LB-700, Positron Down Tube"; 6137 "LB-600" -> "LB-600,
  Shimano-600".
- Dura-Ace 10: the 1977 codes GA-110 crank, QA-100 chain, HA-310 hubs
  and FA-210 sprocket were inserted as their own rows (separate-code
  convention). The later 1980s rows 6385 SS-7000 (velobase 1970) and
  1817 FC-7000 (1976) had year_from moved to 1978 and notes added
  naming the 1977 code.
- New (35 rows, 7427-7461, all 1977-1977): DA-100 Dura-Ace (176g,
  Synchro-Line), EA-200 Dura-Ace (110g), DB-610, DB-400, DB-410, DC-410,
  DC-400F, DD-100F, EC-600, LC-410, LD-600, LE-400, LC-500, GA-110,
  GF-210/400/410/420, GG-200/210, GG-100, FC-600, FF-300, QA-100,
  QA-200 Uniglide-II, QA-400 Uniglide-600, HA-310, HE-300 Freehub-A,
  HE-400 Freehub-C, HD-200, BB-400 600 centre-pull, Tourney BB-240,
  BB-230, BB-120, MB-210, FA-210.
- Merged/deleted: 413 "MB-200, 600 (brake levers)" (velobase, bare,
  1975-1977, `6210DA00-CB05-4AB5-B610-659DE335C407`) -> 7130 MB-200, 600
  brake levers, now 1975-1977.
- Flagged, not changed: 4539 DB-300 Tourney (velobase 1975-1979) is
  absent here (replaced by DB-400/410), so its 1979 end looks wrong. It
  is also linked to the 1987 Strada "Shimano Tourney" spec (bike_spec
  1390, a generic name match), which is a bike-skill fix. Left until
  the 1978/1979 catalogues are in. Also left: 6187 LE-420 Positron 10-S
  Console (velobase 1970; the 1977 console is LE-400), 1777 "FFS"
  (bare), the 600 RD-6100/FD-6100 rows (later codes for DC-200/EC-600),
  1009/1015 generic Tourney brakes.
- Out of scope: fork ends NB-100/120, NC-100, ND-100, NF-100, pump
  holder KD-100, cable parts KA/KB, spoke protectors PB-, cables W-,
  outer bands, tools XA/XB, small parts.

## Shimano "Bicycle System Components" — printed 05.1978 (disraeligears.co.uk, 52 images)

- `data_source` 67. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_may_1978.html
  (images are named `shimano_bicycle_system_components_1978_*`:
  front_cover, page_1..page_50, rear_cover; printed page N = page_N).
  Rear cover "(c) 5/1978 by Shimano Industrial Co., Ltd. - CC II 0578
  XBC NP". The 1978 model-year successor to Feb 1977, same layout,
  1560px scans.
- year_to -> 1978 (about 105 rows): nearly every row still current in
  Feb 1977, including the Dura-Ace Black Series (pictured p.14), Dura-Ace
  10, 600, 500, 400, Titlist DB-600/610, Tourney DB-400/410, FF, PPS
  DG-200/300, the LB- levers, hubs, Tourney BB-240/230/120/100, and the
  coaster and 3-speed hubs. 7117 LB-300 Super Shifter (ended 1976) is
  listed again, so it now runs to 1978 with an "absent Feb 1977" note.
- Not listed in 1978 (they stay ending 1977): DG-100 Positron, LB-500,
  LB-510, LE-400 (replaced by LE-410), MA-100 (replaced by MA-200) and
  its black version, Tourney BB-110/200/210, FC-600 (replaced by the
  FD- 600 UG freewheel).
- Capped: 4539 DB-300 and 4540 DB-310 Tourney year_to 1979 -> 1976.
  They are absent in both Feb 1977 and May 1978, where DB-400/410 replace
  them. 4539 still carries the 1987 Strada "Shimano Tourney" bike_spec
  1390, a generic name match for the bike skill to fix.
- Descriptions rewritten with 1978 weights or notes: DA-100 (174g,
  13/26T), ED-300 (179g), BB-300 (159/157g), HA-310 (225/295g), HA-300
  (rear 313g), HE-400 (480g), HD-100 (710g pair), HA-100/HA-200 (6-speed
  rears 310/335g, 126mm), DC-200 (235g), DC-110 (325g), MB-200; 2506
  EA-100 is printed as the "Crane" front (110g); 7144 GB-100 now serves
  GA-200 "A Type", GA-210 "B Type" and GA-110.
- **Code reuse:** MC-100 was the 1975 Tourist Lever (7132) and is a
  resin V-Brake Lever in 1978, so it was added as a separate row (7486)
  and both rows note the reuse.
- New (29 rows, 7462-7490, all 1978-1978): DG-210 Positron-EM, DG-220
  Positron-II 32, DC-300 Shimano-100, DD-400 Lark-Mini; GA-210 Dura-Ace B
  Type, GC-300 600 triple, GC-110 600 5-arm, GB-300, GF-440, GG-320;
  QA-110 Dura-Ace UG, QA-410 600 UG, FD-100/200/110/210 600 UG freewheel,
  FG-100 Uniglide freewheel; LE-410, LE-610, LE-150; BB-500 500
  centre-pull, BF-100 Radiax, BV-100 V-Brake C, BV-200 V-Brake M; MA-200,
  MB-120 DEL-77, MS-100 Soft LM, MC-100 V-Brake Lever; HD-600, HE-410,
  HE-310; NJ-100 Just Seat (Seat Posts).
- Merged/deleted: 4460 "DC-110, 500GS" (velobase, 1970, 340g,
  `2DBEE58D-17BD-4DDD-9BED-0333DB446193`) -> 7109 DC-110; 414 "Shimano
  600" (Brake Levers, bare, 1975-77,
  `6AC1A073-CF34-4E4F-AD67-54BE388816A9`) -> 7130 MB-200.
- **Not deleted (the bike_spec guard blocked it):** 4461 "Shimano 600"
  (Rear Derailleurs, velobase 1975, 236g,
  `9422ABE1-A7B3-4622-9DAB-EF4DEC646ED5`) was planned for merging into
  4462 DC-200 (236g matches DC-200's 235g). The pre-check missed that it
  has 5 bike_spec links: 1981 Kalkhoff Amateur 05 S / Touring 05 S /
  Touring 55 S and 1987 Bianchi Limited / Squadra, all "Shimano 600" or
  "600 SIS". Those are generic name matches to a 1975 derailleur and
  wrong for those years, so repointing them to DC-200 wouldn't help;
  this is for the bike skill. 4462 already carries 4461's 236g.
  **Resolved the same day:** the bike skill relinked those specs (see
  ingest-bike-specs known-catalogs, "Generic Shimano 600 / 600 SIS /
  Tourney links"), leaving 4461 with no bike links, and 4461 was then
  merged into 4462 and deleted.
- Out of scope: UL-100 handle lock, fork ends NB-200 (new)/NB-100/120,
  NC-100, ND-100, NF-100, cable parts KA/KB, spoke protectors PB-/PC-
  (PC-110/150 new), WE-100 colour casing (new) and W- cables, outer
  bands, tools XA/XB/XC, small parts.

## Dura-Ace EX CS-49 and CS-57 brake reach review — 2026-11-28

Shimano's 1981 System Components catalogue, printed p. 24, presents BR-7200 (CS-49, 39–49 mm) and BR-7210 (CS-57, 47–57 mm) together as Dura-Ace EX side-pulls. The maker lists front/rear weights of 160/158 g and 180/178 g respectively. The common exploded drawing uses the same cam assembly, shoes and pivot hardware for both and specifies separate arms and return springs by reach. This supports one catalogue family with both configurations recorded. The BA-200 and BA-220 aliases follow the earlier December 1978 catalogue comparison below. [1981 catalogue p. 24](https://ebykr.com/library/shimano-catalog-1981/), [Shimano exploded drawing EV-BR-7200/7210-0296](https://si.shimano.com/fr/pdfs/ev/BR-7200_7210%20-DURA-ACE%20EX-0296/EV-BR-7200_7210%20-DURA-ACE%20EX-0296F.pdf).

Merged 998 into **997** on November 28, 2026. The surviving row is `Shimano BA-200 / BA-220 / BR-7200 / BR-7210, Dura-Ace EX`, search text `Shimano BA-200 BA-220 BR-7200 BR-7210 Dura-Ace EX`, with the existing 1978–84 span, group 55 and December 1978 catalogue source 68. The live description is `Alloy side-pulls with QR, tyre guides and lubricated pivots. BA-200/BR-7200 (CS-49): 39–49 mm, 160/158 g F/R. BA-220/BR-7210 (CS-57): 47–57 mm, 180/178 g F/R. Hexagon release, NBM shoes, recessed option. Specimens: 318/332 g (49), 358 g (57).`

Live readback confirmed the merged family on 997 and the removal of 998. The five brake specs still point to 997. These are Kalkhoff Professional 11 S spec 788 and Team Miyata specs 20642, 20852, 21799 and 21104 for 1981–84. Their catalogue wording leaves reach unspecified. Record 998 had zero bike links and generator overrides. The full comparison across 118 catalogues and 24,829 specs matched the pre-merge baseline, including 15 existing Huret discrepancies. SQL replay affected zero rows, the quality report found zero errors, the Shimano brake report found zero near pairs and all 14 test suites passed.

Before-images for restoration. Record 997 was `Shimano BA-200 / BR-7200, Dura-Ace EX`, search `Shimano BA-200 BR-7200 Dura-Ace EX`, UUID `5CC383AF-CBFD-4CA0-BAE8-EF46327503A3`, description `Shimano BA-200 / BR-7200, Dura-Ace EX, Japan. CS-49 type side-pull, QR, tire guide, lubricated pivot, hexagon release, NBM shoes: 160 / 158g (Dec 1978, 1982). 318g and 332g avg measured.` Record 998 was `Shimano BA-220 / BR-7210, Dura-Ace EX`, search `Shimano BA-220 BR-7210 Dura-Ace EX`, UUID `C054034F-62E0-467D-9AF4-7829F9619460`, description `Shimano BA-220 / BR-7210, Dura-Ace EX, Japan. CS-57 type (longer reach) side-pull, QR, NBM shoes, hexagon release: 180 / 178g (Dec 1978, 1982 catalogue). 358g measured.` Both are brand 51, category 3, group 55, dates 1978–84, source 68 and NULL image.

## Dura-Ace EX introduction brochure — Wayback read 2026-11-17

- Archive title: *Shimano Dura-Ace EX brochure (1978)*. Two original sheets recovered, **1275×1650** each: [6973](https://web.archive.org/web/20151208001923id_/http://www.velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=6973&g2_serialNumber=3), [6977](https://web.archive.org/web/20151208003436id_/http://www.velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=6977&g2_serialNumber=3). Their 495×640 display copies are6975/6979. Neither sheet prints a publication date or component part numbers; 1978 remains archive attribution. Neighbour6982 is a separate *Bicycle System Components* cover.
- Fully read inventory (printed names; codes below are comparison candidates from the processed December1978 catalogue, not codes printed in this brochure):

| Sheet | Category | Printed item | Supported specifications | Existing comparison candidates |
| --- | --- | --- | --- | --- |
| 6973 | Brakes | Dura Ace EX Brakeset | Reduced pivot-to-pad distance; triangular arm arch; pivot-bolt flats/star washer; horizontal-plane cam quick release. | 997 BA-200 / BR-7200 and 998 BA-220 / BR-7210; this sheet does not distinguish their reach. |
| 6973 | Rear Derailleurs | Dura Ace EX Rear Derailleur | All alloy, 174g, 24T largest rear sprocket, 13T front difference; synchro-line cable control; 3/6mm Allen-head bolts; accepts six-speed block. | 4509 DA-200 / RD-7200 early version; do not transfer to late version 4508. |
| 6977 | Cranksets | Dura Ace EX Crankset | 75-S duralumin chainrings, inner bridge removed; new rings fit earlier cranks; 39T inner through 55T outer. | 1828 GA-300 / FC-7200. |
| 6977 | Front Derailleurs | Dura Ace EX Front Derailleur | Trapezoidal movement, solid steel cage plates, alloy body/hinge plate, right-side bolts; optional braze-on mounting. | 2518 EA-200 / FD-7200 and 2519 EA-210 / FD-7210; both mountings described, not one identity. |
| 6977 | Brake Levers | Dura Ace EX Brake Levers | Smaller-hand shape, drilled wet-weather grip, Allen-bolt clamp assembly. | 439 MA-200 / BL-7200. |

- Live description comparison, 2026-11-18: 997/998 already describe side-pull brakes and quick release; the brochure adds the triangular arch, pivot-bolt flats/star washer and horizontal cam but does not distinguish reach. 439 already has drilled levers; smaller-hand shaping and Allen clamp are additional details. 1828 already has catalogue-specific tooth ranges; 75-S rings, removed inner bridge and backward compatibility are additional, while the brochure's 39–55T range should remain attributed to this uncoded sheet. 2518/2519 already distinguish mountings and Trap-Ease; solid cage plates, hinge plate and right-side bolts add detail. 4509 already records Synchro-Line and 13/26T, 175g: the brochure instead states 13/24T and 174g, so preserve the source-specific difference rather than silently replacing it. No changes to live descriptions, dates or sources were requested or applied; the brochure does not establish new identities. The recovered scans were discarded after review; the links above remain the source.

## Shimano "Bicycle System Components" — printed 12.1978 (disraeligears.co.uk, 76 images)

- `data_source` 68. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1978.html
  (images `shimano_bicycle_system_components_december_1978_{front_cover,
  page_01..page_74,rear_cover}`; image page_NN = printed page NN). Rear
  cover "(c) Dec. 1978 by Shimano Industrial Co., Ltd. 1278 C1/20M XBC
  NP". The 1979 model-year catalogue ("World Racers '79", p.38) and the
  first with Dura-Ace EX, 600 EX, Altus/Selecta, Positron-III, the
  Centeron RS/LS/LE trio, the Freehub family and the MX range.
- **The 1978 EX/Altus codes are the same parts as velobase's 1980 codes.**
  Rows were retitled with both codes (as with Dura-Ace first gen), and
  descriptions rewritten, not duplicated: 4509 DA-200 / RD-7200, 2518
  EA-200 / FD-7200 (band), 2519 EA-210 / FD-7210, 6172 LA-110 / SL-7200,
  1828 GA-300 / FC-7200, 136 GB-110 / BB-7200, 3569 HF-100 / FH-7260 (6-sp),
  3568 HF-110 / FH-7250 (5-sp), 997 BA-200 / BR-7200 (CS-49), 998 BA-220 /
  BR-7210 (CS-57). The November 28 merge retained both reaches on 997.
  [Brake reach review](#dura-ace-ex-cs-49-and-cs-57-brake-reach-review--2026-11-28).
  Other retitles included 439 MA-200 / BL-7200, 3105 UA-110 / HP-7200, 4468 DC-230
  / RD-6200, 2480 EC-630 / FD-6200, 6147 LB-630 / SL-6200, 1793 GC-400 /
  FC-6200, 126 GB-210 / BB-6200, 3540 HF-350 / FH-6261 (small flange,
  HF-360/300/310), 7149 HF-370 / FH-6263 (large, HF-380/320/330), 969
  BB-330 / BR-6200, 419 MB-230 / BL-6200, 3089 UB-100 / HP-6200; 4476
  DH-100 / RD-AT11, 4477 DH-110 / RD-AT12, 2484 EF-100 / FD-AT11, 2485
  EF-110 / FD-AT12, 6153 LF-110 / SL-AT22, 7165 LC-450 / LC-460 (SL-AT11 /
  AT12); 7170 HF-400 / HF-410 (FH-Q620) Freehub-SQ, 7171 HF-800..830
  (FH-N620 / K610) SK / SN, 3521 HF-610 / FH-5A10 Freehub-5A; 3530 / 3531
  HB-200 / HB-6110 and HB-100 / HB-6120 (600 hubs, code already in the
  descriptions). The code mapping is inferred from matching specs and
  weights, not printed anywhere.
  Old titles: "Shimano RD-7200, Dura-Ace EX", "Shimano FD-7200, Dura-Ace
  EX (clamp)", "Shimano FD-7210, Dura-Ace EX (Braze-tab)", "Shimano
  SL-7200, Dura-Ace EX", "Shimano FC-7200, Dura-Ace EX", "Shimano BB-7200,
  Dura-Ace EX", "Shimano FH-7260 / FH-7250, Dura-Ace EX", "Shimano
  BR-7200 / BR-7210, Dura-Ace EX", "Shimano BL-7200, Dura-Ace EX",
  "Shimano HP-7200, Dura-Ace EX", "Shimano RD-6200, 600EX Arabesque (Short
  Cage)", "Shimano FD-6200 / FC-6200 / HP-6200 / BR-6200, 600EX
  Arabesque", "Shimano SL-6200, 600EX Arabesque (clamp-on)", "Shimano
  BB-6200 / BL-6200, 600EX", "Shimano FH-6261, 600EX (6sp)", "Shimano
  FH-6263 / FH-6253, 600EX (large flange freehub)", "Shimano RD-AT11,
  ALTUS-ST", "Shimano RD-AT12, ALTUS LT", "Shimano FD-AT11, Altus-ST",
  "Shimano FD-AT12, Altus LT", "Shimano SL-AT22, ALTUS-LT", "Shimano
  SL-AT11 / SL-AT12, Altus (stem)", "Shimano FH-Q620, Freehub-SQ",
  "Shimano FH-N620 / FH-K610, Freehub-SN / SK", "Shimano FH-5A10 -
  steel", "Shimano 600, HB-6110 (low flange)", "Shimano 600, HB-6120
  (high flange)", "Shimano RS, DH-500 / DH-510", "Shimano BB-250,
  Tourney", "Shimano LD-500, Dura-Ace bar-end control".
- year_from: 1828, 3568 (was 1970), 3569, 998, 126, 3540, 7149 -> 1978;
  4476/4477/6153 (were 1970), 7165, 7170, 7171 (were 1984), 3521, 4443
  -> 1979. Velobase 1970-1970 placeholders 6187 LE-420, 3578 HF-500, 3576
  HD-400, 3577 HD-410, 1014 BB-250 Tourney (QR; also the MX rear) ->
  1979-1979 with descriptions.
- year_to -> 1979: 114 rows still listed, including the Black Series
  (pictured pp.30/32), 7434 EA-200 Dura-Ace, 7464 DC-300 (pictured).
- **Code reuse:** EA-200 is printed twice: as the Dura-Ace Panta front
  (p.30, 16T 110g, = 7434 from Feb 1977) and as the Dura-Ace EX band
  front (p.25, 14T 102g, = 2518). LD-500 is printed under both Dura-Ace
  (black) and 600: one row, 7113. BV-100 and HE-410 are each printed as
  front and rear (existing single rows). LC-450 and LC-460 are both
  labelled Altus-ST. Positron-III front derailleurs carry D- codes
  (DG-400/410).
- Not listed (stay ending 1978): 7463 DG-220, 7468 GC-110 (same spec as
  GC-400, probably renamed; noted on the row), 7477 LE-610, 7469 GB-300,
  2709 CB-100. The Dura-Ace road section prints no caliper or brake lever
  (989 stays at velobase's 1979).
- New (21 rows, 1979-1979): EE-200/210 Positron-III rear, DG-400/410
  Positron-III front, ED-400/410 Shimano-FE, LG-200/210 Positron-III
  lever, LF-100/150 Altus-ST down tube, LC-600 Shimano-LS, LF-200
  Shimano-LE, GC-410 600 EX touring double, GH-200/210 Selecta-A,
  GH-220/230 Selecta-B, GH-300 Selecta-C, GH-100 OCTA-SS, GB-410, GB-430,
  GB-400, GG-420, HF-700/710 Freehub-6II/5II, CD-100 coaster D-type,
  CB-400/410 MX coasters, QA-500 600 UG Link Lock.
- Merged/deleted: 2508 "EA-200, Dura-Ace EX"
  (`909C0F14-DA93-4695-B7E7-8F65670594BD`) -> 2518; 1829 "GA-300, Dura-Ace
  EX" (610g, `33E0D8C7-7DD4-44BE-9258-82D777192E93`) and 1827 bare "Dura-Ace
  EX" crankset (`B0B21258-D724-4A2C-A0FE-EA2506ED7426`) -> 1828; 990
  "BA-200, Dura-Ace 7100" (332g avg, `C4A47AFF-B76D-410B-952A-6C3B946E81BC`)
  -> 997; 996 "BA-220 (CS-57)" (`C7DA3688-533B-4A63-9A2D-1583BD141921`) ->
  998; 440 "MA-200, Dura-Ace EX" (`1C064C8F-15D5-4154-8E3B-75DC862410EA`)
  and 7483 "MA-200, Dura-Ace" (our May 1978 row,
  `3fc693e2-be39-11f1-a2df-02fea3763e8d`) -> 439; 3104 bare "HP-7200"
  (`1EF4E183-DA5B-41EF-A5A6-95021F6D5A1C`, bike_spec 800 moved to 3105)
  -> 3105; 1792 bare "FC-6200" (NULL years,
  `5EE09FDE-A71D-43DD-A12F-19F973A01C6A`) -> 1793.
- Left: Takagi JT- parts (p.62, another brand); 4501/4502 "RD-7100
  (black), Early EX (version 1/2)" (dubious, but not addressed here);
  1210 "Dura-Ace EX" cassette; 3536 "600 Uniglide, 600EX (5sp) Freehub";
  2529 EE-100 Positron front; 4472 RD-6210 and 6150 SL-6210 (not
  printed); 7161 RD-RS11/12 kept separate from 4443 (1984 specs differ).
- **1210 category checked 2026-12-09.** Shimano lists the HF-100 freehub with a threaded 13T top sprocket and five splined sprockets of 15, 17, 19, 21 and 23 teeth. This confirms the cassette category and 1978 availability alongside the threaded Dura-Ace freewheels 2219 and 2220. The 220 g figure comes from the VeloBase specimen. [1978 Shimano catalogue, HF-100 specifications](https://www.goatsurfer.com/assets/Shimano_1978.pdf#page=9) · [13–23T specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=895AD560-F1AC-46B5-AECE-22AFBE449B71).
- Out of scope: fork ends NC-200 (new)/NC-100/NB-/ND-100/NF-100, cable
  parts KA-/KB-, KD-100, chain/freehub/spoke protectors GP-/PF-/PB-/PC-,
  WE-100 and W- cables, outer bands, UL-100, tools, small parts.

### Dura-Ace EX cassette 1210 identification

The original box reads “Dura-Ace EX Cassette Gear Sprockets for Freehub”. The seller uses CS-7200 in the listing. The visible box face gives the product name without a model number. The six gold-finish sprockets are shown separately with black spacers and the listing gives 220 g for 13–15–17–19–21–23T. VeloBase identifies the material as steel. Shimano lists HF-100 in 1978 and FH-7260 in 1981 as the six-speed freehub accepting this combination. These codes identify the mating hub, component 3569. A factory code for the complete set remains unverified. [Box and loose sprockets](https://www.velosaloon.com/products/nos-nib-shimano-dura-ace-ex-fh-7260-cs-7200-golden-6-speed-uniglide-ug-cassette-with-13-23-teeth-from-the-1970s-1980s) · [Shimano 1981 catalogue, printed p. 24](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=25).

Applied the approved family title `Shimano Dura-Ace EX Uniglide (6-speed)` and search text `Shimano Dura-Ace EX Uniglide` to 1210 on 2026-12-09. The saved description reads `Gold-finish steel cassette sprockets for the HF-100 / FH-7260 freehub. On the documented 13–23T set, a threaded 13T sprocket retains five splined sprockets (15, 17, 19, 21 and 23T). Reported weight for this set is 220 g.`

The four Team Miyata specs 20636, 20846, 21793 and 21098 specify 13–22T. Aero Miyata spec 21776 specifies 13–20T. Live readback confirmed all five links. The guarded update affected one row and zero on replay. The comparison of 25,397 specs across 121 loaded catalogues matched the baseline exactly, and the database integrity report returned zero errors. [Team Miyata cassette classification](../../../ingest-bike-specs/references/known-catalogs/miyata.md#team-miyata-rear-spacing-and-cassette-classification--2026-12-06).

For restoration, the previous title and search text were both `Shimano Dura-Ace EX` and the description was `Shimano Dura-Ace EX, Japan, 220 grams, 13-23`. The row retains the 1978–1984 range and source 1.

#### Distinguishing the EX cassette from the Dura-Ace freewheel

Shimano’s 1981 catalogue lists the same six gold sprockets (13, 15, 17, 19, 21 and 23 teeth) for both **1210** and the **MF-7160 freewheel (2220)**. On the EX cassette, the 13T sprocket screws onto the freehub body and retains the five larger splined sprockets. On the MF-7160, the whole freewheel screws onto the rear hub, with a 1.37″ × 24 TPI English thread or a 35 × 1 mm French thread. For an unidentified gold cluster with these ratios, a view of the mounting interface or a parts list naming the assembly distinguishes the two. [Shimano 1981, EX freehub and sprocket table](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=25) · [Shimano 1981, Dura-Ace multiple freewheel](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=30).

Bikecology’s summer 1981 dealer catalogue, printed p. 5, lists the 13T threaded cog under stock number `41-350-0` and the 23T splined cog under `41-369-0`. Its complete six-speed sets span 13–18T, 13–21T and 12–24T. These are Bikecology order numbers for the specified items. A Shimano order sheet or original box end label identifying the full 13–23T set is still needed to establish its factory code. [Bikecology 1981, Dura Ace EX cassette sprockets for Freehub](https://ebykr.com/library/bikecology-1981-catalog/#p5).

**2026-12-11, factory service numbers.** The June 1984 Shimano dealer catalogue, printed p. 78 (rear drawing `8212-335E`), keys the FH-7250/FH-7260 threaded top sprocket to item 20, the splined sprockets to item 21 and the four spacers in the six-speed drawing to item 22. Combined with the 1981 tooth sequence, the FH-7260 service parts for 13–23T are `357 1317` (threaded 13T), `119 1502`, `119 1702`, `119 1902`, `357 2137` and `357 2337` (splined 15, 17, 19, 21 and 23T), and `356 6300` (spacer). Item 17, `3-356 9003`, identifies the six-speed freewheel body. This page lists the sprockets individually. The separate FH-7261/FH-7271 instructions show `357 1537`, `357 1737` and `357 1937` for the 15, 17 and 19T splined cogs. Keep that list tied to its stated hub models. [Shimano dealer catalogue, p. 78](https://www.bikecatalogs.com/download/4261#page=78) · [FH-7261/FH-7271 service instructions, rear-hub parts list](https://si.shimano.com/ja/pdfs/si/M-15/SI-M-15-000-00-JPN.pdf#page=1).

Bike Warehouse’s 1980 catalogue advertises the threaded and splined gold cogs individually and uses `DA-XFH-Z` for the Freehub with a choice of five or six gears. The full-resolution Velosaloon gallery shows the manufacturer’s family name on the box front and flap, the threads on the smallest sprocket and the splines on the larger ones. The gallery has no end-label view to verify the retailer’s `CS-7200` name as a Shimano set code. The combination was available for the FH-7260 and has documented service numbers. A Shimano label or wholesale order key for the standalone boxed set remains the evidence needed. Live readback verified the six-speed family record 1210 and its five bike links, with the hub 3569 and threaded freewheel 2220 as separate records. [Bike Warehouse 1980, printed p. 7](https://ebykr.com/library/bike-warehouse-1980-catalog/#p8) · [Box and sprocket gallery](https://www.velosaloon.com/products/nos-nib-shimano-dura-ace-ex-fh-7260-cs-7200-golden-6-speed-uniglide-ug-cassette-with-13-23-teeth-from-the-1970s-1980s).

**2026-12-14, set-code search.** The June 1984 dealer catalogue's contents list Freehubs, Multiple Freewheels and Carded Parts, with no section for cassettes or sprocket sets. Its freehub pages, including FH-7360/FH-7370 on printed p. 77 and FH-6207 on p. 79, key sprockets only as individual service parts and give no code for a complete set. The one-page Carded Parts table on p. 155 covers only derailleur, brake-arch and three-speed-hub small parts. The 1978 and 1981 catalogues likewise list the sprockets without a set code. Web searches in English and Japanese found no photograph of an end label and no price-list entry. The factory code can come only from an original box end label or from a Shimano or distributor price list or order sheet that lists the boxed set. [Shimano dealer catalogue, p. 77](https://www.bikecatalogs.com/download/4261#page=77) · [Carded parts, p. 155](https://www.bikecatalogs.com/download/4261#page=155)

**2026-12-14, boxed 13–18T comparison.** The third photo in Bike Recyclery's gallery shows a Shimano Dura-Ace EX Freehub sprocket box stamped with the full six-speed sequence `13 / 14 / 15 / 16 / 17 / 18` and code `2-11865100`. This confirms a factory retail code for the 13–18T pack. The seller's `CS-7260` title has no corresponding stamp on the photographed label. The silver 13–23T eBay listing shows a loose cluster and supplies no packaging code. For record 1210, look for the same end-panel stamp with the `13 / 15 / 17 / 19 / 21 / 23` sequence or a period order sheet that keys that combination. [Bike Recyclery gallery](https://swooncycles.com/products/nib-nos-shimano-dura-ace-cs-7260-uniglide-cassette-6-speed-13-18t-gold) · [Box end photo](https://cdn.shopify.com/s/files/1/0785/5144/9740/files/rare_leroica_vintage_bike_parts_1950s_campagnolo_sram_x9_dura_ace_ax_ex_6081__46527.1628455792.1280.1280_c1540cd2-ee0e-42a3-9cb5-d81296ee2d7e.jpg?v=1792356547) · [Silver 13–23T listing](https://www.ebay.com/itm/391915319037).

#### Proracer fitment and the seven-speed box label — 2026-12-18

The Dutch 1981 Koga-Miyata catalogue, printed p. 19, names the Proracer (PR)
cassette as Dura-Ace EX and gives all six sprockets, 13/15/17/19/21/23T.
The adjacent Fullpro (FP) uses the same first six sizes plus a 25T seventh
sprocket. The Proracer column lists 14T, 16T and 18T separately as extra
sprockets supplied for changing the gearing. This verifies the six-speed
configuration on a named bike. The table gives no Shimano retail set code.
[1981 Koga-Miyata catalogue, Proracer and Fullpro columns, rows “Meervoudig freewheel” and “Inclusief”](https://www.koga.com/files/2/0/4/Koga_Brochure_1981.pdf#page=19).

Bicycle Bin advertises six remaining Dura-Ace sprockets spanning 13–23T.
Photo 5 shows a Shimano SIS seven-speed box with the end label
13/15/17/19/21/23/26. Photo 3 shows the 23T sprocket stamped `23 INDEX`.
The seller reports the 26T sprocket and a spacer missing. Exclude this box
from the code search for **1210**. The Velosaloon gold EX set remains a
specific lead for a photograph of the six-speed box end.
[Box end, photo 5](https://bicyclebin.com/cdn/shop/files/4_cd39e038-7751-4c60-ab87-61593553f006.jpg?v=1755368478&width=2000) ·
[Indexed sprocket, photo 3](https://bicyclebin.com/cdn/shop/files/2_600ad568-a8be-4542-a800-14e1d342b9d1.jpg?v=1755368478&width=2000) ·
[Seller’s description](https://bicyclebin.com/products/nos-shimano-dura-ace-13-23t-6-speed-uniglide-cassette-missing-top-cog-vintage).

## Shimano "Bicycle System Components 1981" — printed 12.1980 (disraeligears.co.uk, 64 images)

- `data_source` 69. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_1981.html
  (images `shimano_bicycle_system_components_1981_{front_cover,page_01..
  page_62,rear_cover}`; image page_NN = printed page NN). Rear cover
  "(c) Dec. 1980 by Shimano Industrial Co., Ltd. 1280 C1/15M Printed in
  Japan. XBC NP". The 1981 model-year catalogue.
- Duplicate copy, checked 2026-10-10 and not loaded: the "SHIMANO 1981"
  page on labibleduvelocataloguesshimano.blogspot.com hotlinks 43 scans
  (pages 00-40, 62, 63; pp. 41-61 missing) from bibibike.forumserv.com,
  same cover and the identical rear-cover imprint, at 1024px — a partial,
  lower-resolution copy of this printing with nothing the disraeligears
  set lacks.
- **First catalogue with the 1980s code system** (RD-7200, SL-QP10,
  HB-AQ11...). It prints "Old No." for EF-100 -> FD-AT11, DD-100F ->
  RD-LK10, QA-200 -> CN-UG20, LB-170 -> SL-QP10, LD-500 -> SL-BC10 and
  WE-100 -> 840 999xx colour casing. That confirms the renumbering was
  one-for-one. Other pairs are matched on spec and weight; LE-150 ->
  SL-C310 and BB-250 -> BR-TS30 / BR-MX10 are the least certain and say
  "probably" in their descriptions.
- **Merge policy (user-approved):** each 1975-79 code row and its 1980s
  code row became one "OLD / NEW" row, kept on the row with catalogue
  detail, with years the union of both and measured weights kept, as for
  Dura-Ace first gen and the Dec 1978 EX pass. Kept separate (one-to-many
  or unclear): EA-100 and EA-200 vs FD-7100 2509; GA-200 / GA-210 vs
  FC-7110 1818; GB-100 vs BB-7500; FF-300 vs MF-FF51 / 61; FA-200 vs
  SS-7500 alloy / steel; MB-120 DEL-77 vs BL-HD85; QA-500 vs CN-6130.
- Merged survivors: 7427 DA-100 / RD-7100 (1977-84), 4501 DA-100 / RD-7100
  (Black), 4462 DC-200 / RD-6100 (1975-82), 7110 DC-210 / RD-6101, 4443
  DH-500 / DH-510 (RD-RS12 / RD-RS11), 7432 DC-400F / RD-401F, 4442 DD-510
  / RD-SL10, 4527 DG-200 / RD-P210, 4528 DG-300 / RD-P240, 7435 EC-600 /
  FD-6100 (1977-82), 7113 LD-500 / SL-BC10, 7440 GA-110 / FC-7000, 1812
  GA-100 / FC-7500, 7452 HA-310 / HB-7020, 7124 HA-300 / HB-7520, 3556
  (HA-100 / HB-7110), 3554 (HA-200 / HB-7120), 7137 HC-210 / HB-AQ11, 3522
  HC-110 / HB-AQ21, 7138 HC-200 / HB-AN11, 7139 HC-100 / HB-AN21, 2219
  F-100 / FA-100 / MF-7150, 2220 FA-110 / MF-7160, 7474 FD-1x0/2x0
  (MF-6150/6160/6151/6161), 7461 FA-210 / SS-7000, 2711 TB-100 / SG-3S20,
  7127 BE-100 / BR-6102, 7449 QA-100 / CN-7000, 7472 QA-110 / CN-7100, 7451
  QA-400 / CN-6110, 7473 QA-410 / CN-6120, 7450 QA-200 / CN-UG20, 7126
  K-902 / UA-200 / HP-7500, 3098 K-901 / UA-100 / HP-7100.
- Merged/deleted (30): 4502 "Shimano RD-7100 (black), Early EX (version
  2)" (`ECB6CF6D-DBE8-4CE8-9B49-BDDCC3845520`); 4463 "Shimano RD-6100 600"
  (`173AD886-F397-48AB-86CF-9FE5CB1F9BFB`); 4464 "Shimano RD-6101 600 GS"
  (`DFCF6C60-DA1D-4458-B6F1-076456A89217`); 7161 "Shimano RD-RS11 /
  RD-RS12, Shimano-RS" (1984 pass, `205284ee-bc3e-11f1-a2df-02fea3763e8d`);
  4445 "Shimano RD-401F, 400FF" (`D225EEAB-08DE-42E7-9B3C-74A24B9406E6`);
  4448 "Shimano RD-SL10, Skylark" (`EE565BD7-0867-4295-A3CD-FD614581C2C9`);
  7160 "Shimano RD-P210, Positron-II" (1984,
  `205280b7-bc3e-11f1-a2df-02fea3763e8d`); 7159 "Shimano RD-P240,
  Positron-400" (1984, `20528286-bc3e-11f1-a2df-02fea3763e8d`); 2475
  "Shimano FD-6100 600 Uniglide" (135g,
  `FC033078-EA63-4FEA-8AA6-870FD61F935D`); 7166 "Shimano SL-BC10, 600
  (bar-end)" (1984, `20528d16-bc3e-11f1-a2df-02fea3763e8d`); 1817 "Shimano
  FC-7000, pitch 10 crankset" (`1902059B-9843-4F96-A3E7-4E95E1699521`);
  1822 "Shimano FC-7500, Dura-Ace" (`3AB24023-7A36-4A22-840D-D58A816B04F9`);
  3557 "Shimano HB-7020, Dura-Ace 10" (520g,
  `4C2227BA-F279-4AE9-B9FD-901E4D72ED74`); 3564 "Shimano HB-7520, Dura-Ace
  Track" (553g, `E6906EDD-893C-4D91-879D-11946F668D3B`); 3558 "Shimano
  HB-7110, Dura-Ace 7100 (low flange)"
  (`B73F469B-9339-4A05-B861-DDAB9A979CFA`); 3559 "Shimano HB-7120,
  Dura-Ace 7100 (high flange)" (`AC793FA1-3037-4684-8BCF-30F46636382D`);
  7167 "Shimano HB-AQ11 / HB-AQ21 (alloy quick release)" (1984,
  `20527a56-bc3e-11f1-a2df-02fea3763e8d`); 7168 "Shimano HB-AN11 /
  HB-AN21 (alloy nut type)" (1984, `205277c2-bc3e-11f1-a2df-02fea3763e8d`);
  7151 "Shimano MF-7150 / MF-7160, Dura-Ace (freewheel)" (1982,
  `20523f3f-bc3e-11f1-a2df-02fea3763e8d`); 2216 "Shimano MF-6151, 600
  (early model)" (422g, `156862F1-295B-4F0B-8FF2-8F8D1C34581F`); 6385
  "Shimano SS-7000, Dura-Ace 10" (`5595B61E-00F3-4FD4-8C08-BFD1E18E642E`);
  7172 "Shimano SG-3S20 three-speed hub" (1984,
  `20528900-bc3e-11f1-a2df-02fea3763e8d`); 968 "Shimano BR-6102, 600EX
  (cantilever)" (`37540293-D654-4C28-AAF5-B303E3DF43ED`); 1410 "Shimano
  CN-7000, Dura-Ace 10" (`969276F0-B95B-4808-A099-955C04F48006`); 1411
  "Shimano CN-7100, Dura-Ace (Uniglide)"
  (`2B28CCDD-B143-4F4F-BBEA-B46563A0006B`; bike_spec 791 and the bike
  generator's chains override `'dura ace ex'` moved to 7472 first); 1405
  "Shimano CN-6110, 600 Uniglide" (`82999CC3-7448-4501-AE51-511BDFBDB2F9`);
  7153 "Shimano CN-6120, 600 UG chain" (1982,
  `2052394f-bc3e-11f1-a2df-02fea3763e8d`); 7154 "Shimano CN-UG20,
  Uniglide-II chain" (1982, `20523aed-bc3e-11f1-a2df-02fea3763e8d`); 3101
  "Shimano HP-7500, Dura-Ace (Track)" (136g,
  `7F607DA6-A73A-4DB9-9B15-3CE4A8C3DF55`); 7152 "Shimano HP-7100, Dura-Ace
  (road head parts)" (1982, `20523e68-bc3e-11f1-a2df-02fea3763e8d`).
- Retitled with the 1981 code added, year_to -> 1981: 7433 DD-100F /
  RD-LK10, 4447 DE-100F / RD-EG10, 7462 DG-210 / RD-P21E, 7493 ED-400 /
  ED-410 (FD-FE12 / FD-FE11), 7114 LB-180 / SL-QB11, 6122 LB-150 /
  SL-QS10, 7115 LB-170 / SL-QP10, 7116 LB-100 / SL-AL10, 7118 LB-400 /
  SL-FT10, 7497 LF-200 / SL-LE10, 7496 LC-600 / SL-LS10, 7495 LF-100 /
  LF-150 (SL-AT21), 6186 LB-700 / SL-P221, 7436 LC-410 / SL-P211, 7437
  LD-600 / SL-P241, 7122 LD-300 / SL-3S30, 7123 LD-200 / SL-3S20, 7478
  LE-150 / SL-C310, 7498 GC-410 / FC-6210, 7507 HF-700 / HF-710
  (FH-6II10 / FH-5II10), 7141 HD-100 / HB-SN11 (668g), 3578 HF-500 /
  FH-MX60 / FH-MX40, 7475 FG-100 / MF-1500 / MF-1510, 7136 FB-100 /
  SF-1100, 2712 TC-100 / SG-3C20, 7508 CD-100 / CB-D110, 7458 BB-230 /
  BR-TS40, 7459 BB-120 / BR-TC30, 1010 BB-100 / BR-TC10, 1014 BB-250 /
  BR-TS30 / BR-MX10, 7134 MB-110 / BL-D500, 7133 MB-100 / BL-HD30, 7485
  MS-100 / BL-LM10, 7131 MD-100 / BL-PL10. Titles only (years already
  later): 6153 adds SL-AT23, 1793 "(MD type)" (historical title, superseded by
  the [applied 1980 Miyata LD/MD correction](../../../ingest-bike-specs/references/known-catalogs/miyata.md#source-backed-data-corrections-and-cross-edition-finding)),
  7170 FH-Q610 / FH-Q510,
  7171 FH-K610 / K510 / N610 / N510, 3521 HF-600 / HF-610 (FH-6A10 /
  FH-5A10). Also 2509 "FD-7100, Dura-Ace 7100" -> "FD-7100, Dura-Ace"
  1981-1981 (was velobase 1970-1980), 1804 "FC-SL24, Selecta B1" ->
  "Selecta-T" to 1981. All old titles are the ones listed in the Dec 1978
  section or in the deletes above, plus: "Shimano DA-100, Dura-Ace",
  "Shimano RD-7100 (black), Early EX (version 1)", "Shimano DC-200, 600",
  "Shimano DC-210, 600 GS", "Shimano DD-510, Sky Lark", "Shimano DG-200,
  Positron-II", "Shimano DG-300, Positron 400", "Shimano EC-600,
  Shimano-600", "Shimano GA-110, Dura-Ace 10", "Shimano GA-100, Dura-Ace
  track chainwheel", "Shimano HA-310, Dura-Ace 10", "Shimano HA-300,
  Dura-Ace track hubs", "Shimano HC-210 / HC-200 / HC-110 / HC-100 ...
  hub", "Shimano FA-110, Dura-Ace", "Shimano FA-210, Dura-Ace 10",
  "Shimano TB-100 Three Speed Hub", "Shimano TC-100 Three Speed Coaster
  Brake", "Shimano BE-100, cantilever brake", "Shimano QA-100 / QA-110 /
  QA-400 / QA-410 / QA-200 ...", "Shimano K-902 / UA-200, Dura-Ace
  track", "Shimano K-901 / UA-100, Dura-Ace", and the bare-code titles of
  the B rows.
- year_from -> 1981 (DB had 1982 or 1984): 4478 / 4479 RD-DE10 / DE20,
  2486 FD-DE10, 1805 / 1806 FC-DE, 7150 BB-DE30, 1818 FC-7110, 7178
  BB-6210, 7156 RD-PF10 / PF20, 7158 RD-PF40, 7157 SL-PF13, 7155 MF-FF51 /
  61, 7176 MF-FF50, 7177 FC-FF35, 7173 SG-2S10.
- New (30 rows, 1981-1981): RD-PF1E; SL-PF41, SL-PF37 Digital-6,
  SL-PF35 / PF36; BR-TS60, BR-MX20; BL-D800 / D805 DEL-80, BL-HD85 / HD80,
  BL-LF10; FC-FF14, FC-FF30 / FF32, BB-FF30, BB-FF10; BMX DX / SX (group
  156): RD-MX10, FD-MX20, FD-MX10, SL-MX20, SL-MX10, SL-2S21, FC-MX62,
  FC-MX61, BB-MX60, FC-MX10, PD-MX10 / MX11, FH-MX20, FH-MX10 / MX12,
  FH-MX15, BL-MX20, BL-MX10, SP-MX20.
- Not listed in 1981 (stay ending 1979): Titlist, Tourney DB-, 500, 400
  and Lark-Mini / Shimano-100 rears; EC-500 / 400, EB-200, ED-300; all of
  Positron-III; LE-410 / 420, LB-600, LB-300 / 200 / 160; Selecta-A / B /
  C, OCTA-SS, GC-100 / 300; BB-300 / 400, MB-200 / 210, BB-240, Radiax,
  V-Brakes, CC-100, HE- freehubs, NJ-100.
- Left: Takagi JT-MX parts (another brand); RD-MX60 / MX50 chain
  tensioners; 3102 HP-7500 (NJS) kept separate; BB-SL31 128 is titled
  "Adamas AX" but is the Selecta-T BB here (untouched); QA-500 Link Lock
  vs CN-6130 left separate.
- The 1981 Kalkhoff Amateur 05 S and Touring 05/55 S now link
  provisionally to RD-6100 **4462** and FD-6100 **7435** under bike-scoped
  overrides. The 1981 catalogue review also confirmed BB-7500 for the
  Professional 11 S Dyna-Drive crank and documented the 600 AX HP-6200
  headset application. [Applied Kalkhoff review](../../../ingest-bike-specs/references/known-catalogs/kalkhoff.md#1981-catalogue-wide-component-link-review--applied).

## Shimano "Aero Dynamics" AX brochure — printed 01.1981 (disraeligears.co.uk, 40 images)

- `data_source` 70. Source:
  https://www.disraeligears.co.uk/site/shimano_aero_dynamics.html (images
  `shimano_aero_dynamics_{front_cover,page_01..page_38,rear_cover}`;
  image page_NN = printed page NN). Rear cover "(c) Jan. 1981 by Shimano
  Industrial Co., Ltd. 1981 AC2/20M English Printed in Japan AZIZM".
  The AX launch brochure (shown at IFMA Cologne 1980). Pp.1-22 are the
  aerodynamics essay and wind-tunnel results, pp.23-36 the parts, pp.37-38
  the system chart. The Dec 1980 general 1981 catalogue has no AX, so this
  is its supplement.
- Ranges: Dura-Ace AX (7300), 600 AX (6300), Adamas AX (AD), and plain AX
  (Integer AX FC-AX21, Direction-6 AX FH-AX61, Positron AX RD / FD /
  SL-AX10, Parapull AX BR-AX10, DEL-80 AX BL-AX10 / AX50).
- year_from -> 1981 (DB had 1982, mostly velobase Adamas 1982-83): 128
  BB-SL31, 423 BL-AD10, 424 BL-AD50, 974 BR-AD10/20, 1801 FC-AD11, 1802
  FC-AD21, 2483 FD-AD10, 3541 FH-AD61/65, 3962 PD-AD10, 4474 RD-AD10, 6151
  SL-AD1x, 6152 SL-AD20/24, 1787 FC-6300, 3957 PD-6300, 2516 FD-7300, 7146
  FD-7310, 7147 SL-7310, 7148 SP-7300. 1803 FC-AD22 (AXII) is not in the
  brochure and stays at 1982.
- Retitled: 974 "Shimano BR-AD20, Adamas AX" -> "BR-AD10 / BR-AD20, Adamas
  AX Parapull" (brochure prints BR-AD10 at 397g, the 1982 BR-AD20 weight;
  treated as a renumber); 6151 "Shimano SL-AD10, Adamas AX" -> "SL-AD10 /
  SL-AD11 / SL-AD12 / SL-AD14, Adamas AX"; 6152 "Shimano SL-AD24, Adamas
  AX (top tube mount)" -> "SL-AD20 / SL-AD24, Adamas AX (positive
  click)"; 6141 "Shimano SL-6311, 600 AX  (Brazed-on B Type)" (double
  space) -> "(brazed-on B type)"; 6142 "... (Brazed-on B Typ for oval
  tubes)" -> "(brazed-on B type, oval tube)"; 6140 "(Brazed-on A Type)"
  -> "(brazed-on A type)"; 6170 "Shimano SL-7311, Dura-Ace AX" and 6171
  "Shimano SL-7321, Dura-Ace AX" gain type suffixes; 2516 "Shimano
  FD-7300, Dura-Ace AX" -> "(band)"; 2517 "Shimano FD-7320, Dura-Ace AX"
  -> "(oval tube)"; 5887 "Shimano SP-6310, 600 AX" -> "(B-type)"; 995
  BR-7300 and 965 BR-6300 gain "Parapull".
- Descriptions consolidated "(Jan 1981, 1982)" on 43 AX rows, keeping
  measured weights. Corrections: 5896 SP-7310 velobase "224 grams" (the
  SP-7300 figure) -> 244g; 6170 / 6171 SL-7311 / 7321 velobase 64g ->
  68g; 3541 garbled "Shimano Adamas AX (?)" opening removed; 6169 SL-7300
  band notes it is absent from the brochure (brazed-on types only).
- New (9 rows, 1981-1981): FC-AX21 Integer AX, BB-SL32, FH-AX61
  Direction-6 AX, RD-AX10 / FD-AX10 / SL-AX10 Positron AX (group 224),
  BR-AX10 Parapull AX, BL-AX10 / BL-AX50 DEL-80 AX, SD-AD10 Adamas AX
  saddle (Saddles, group 47).
- Confirmed: FH-7370 is printed as 7-speed, as in the 1982 catalogue.
  RD-AX10 is printed with the same 283 / 319g as RD-AD10; recorded as
  printed.
- Left: bare "Shimano Positron" 4525 (RD) and 6184 (shifter), 1980,
  possibly Positron AX but no code to merge on; 1197 bare "AX, 600 AX"
  cassette; 2477 FD-6300 braze tab (brochure shows band only); 2459
  FD-AX50 (a later part). Out of scope: SM-HP10 head parts cover,
  SM-BT10 Aero-Bottle, CP-AX30 / AX50 protectors.

## Shimano 1982 Bicycle System Components — printed 01.82 (Downloads/Shimano1982/, 44 spread JPEGs, blz01-45, no 44)

- 1200x858 spreads bound to shimano82.pdf; the Read tool dropped pages
  in every batch of 15, so it took six passes of 3-10 pages to see all
  44. Copyright 1982, imprint "0182 F1/37M". 37 numbered pages: aero
  essay, AX features, innovations (Centeron, DD pedal, Parapul, Uniglide,
  10 mm pitch, NBM shoe), then Dura-Ace 10 track, Dura-Ace track, Dura-
  Ace AX, 600 AX, Dura-Ace EX, 600 EX, Deore, Dura-Ace road (7100), 600,
  Adamas AX, FF System, PPS System, and the system components chart.
- Every part coded; weights and capacities given. DB already held the
  AX, EX, Deore and Adamas ranges (velobase dates them 1981-84), so the
  work was codes and years on older rows.
- Added (12, 1982-84 guessed, source_id MANUAL-SHI82-1982-<code>):
  FD-7310, SL-7310, SP-7300 (Dura-Ace AX braze-on front, brazed A lever,
  A-type post); FH-6263 / FH-6253 600EX large-flange freehub (black
  variants in the description); BB-DE30 Deore triple; MF-7150 / MF-7160
  Dura-Ace freewheel; HP-7100; CN-6120 and CN-UG20 chains; MF-FF51 /
  MF-FF61 FF freewheel; RD-PF10 / RD-PF20 Positron-FH; SL-PF13 PPS stem
  lever. Groups: DA AX 100, 600EX 46, Deore 158, DA 7100 137, 600 93,
  Positron 224; chains and FF ungrouped.
- Duplicate copy, checked 2026-10-10 and not loaded: the "SHIMANO 1982"
  page on labibleduvelocataloguesshimano.blogspot.com carries the same 44
  spreads ("SHIMANO CYCLE CATALOG 1982 (1-44).jpg") at 2048px — higher
  resolution than the 1200px set used here, same cover, same table of
  contents (37 pages), identical imprint "0182 F1/37M ... XBC IZM". Worth
  using instead of the Downloads copy if any 1982 page ever needs
  re-reading.
- Second duplicate copy, checked 2026-10-17 and not loaded: "Part 47:
  Shimano in 1982" on cyclespeugeot.web.fc2.com
  (http://cyclespeugeot.web.fc2.com/reminiscence/shimano82.html), 44 scans
  `../catalog/shimano82/shimano82_0001.jpg` to `_0044.jpg` at only 800x565,
  so lower resolution than both copies above. Same page count and the AX
  commentary matches this catalogue. Unresolved: the last scan's Japanese
  footer looks like an April 1982 date and an imprint "0482F/50M ...
  XBG IZM" rather than "0182 F1/37M ... XBC IZM", which would make it a
  Japanese-market printing of the same catalogue (possibly with yen prices
  or different weights), but the small print is not legible at 800px, so
  it was treated as a duplicate and no pages were read. If a Japanese
  edition's codes or weights ever matter, compare a few pages against the
  2048px blogspot copy first.
- Third duplicate copy, checked 2026-10-26 and not loaded: bikalog.org
  https://bikalog.org/api/view/Shimano/1982/shimano-1982.pdf, 46 pages,
  800px OCR'd scan (ocrmypdf; the text layer is too garbled to use).
  Rear cover imprint "0182 F1/37M Printed in Japan XBC IZM", identical to
  the copy used here, and the same TOC and page order (front cover bound
  last, the pp. 37-40 chart spreads given once whole and once as halves).
  Chart-only codes (FD-7320, SL-7311/7321/6321, SP-7300-7322, SP-6300-
  6322, FH-7370, FH-6361, SL-AD24, BL-AD50, BR-6102, HB-7110/7120/7520)
  were checked against the DB and all are present with 1982 detail.
  Lower resolution than the other copies, so not worth re-reading.
- Retitled: 3571 "HF-7261" -> FH-7261 (small flange 6-sp silver); 3541
  "Adamas AX (?)" hubs -> FH-AD61 / FH-AD65 1982-83; 1800 "Adamas AX, FF
  System" crank -> FC-FF33, FF System; 1404 Link-Lock -> CN-6130.
- Years: 3530/3531 600 HB-6110/6120 hubs (were 1975-76) -> 1982, since
  the catalogue prints those codes; BB-7500 134 (shared by FC-7200/7300/
  7500), BB-7200 136, BB-6200 126, HP-7500 3101/3102, SS-7500 6386/6387
  -> 1984; FC-7000 1817, SS-7000 6385, CN-7000 1410 -> 1983 (with
  HB-7020); FH-7250/7260 3568/3569, FH-6261 3540, CN-6200 1407, CN-7100
  1411, SL-7210/7220 6173/6174, HS-7200 6679, MF-6151 2216, MF-1500 2214
  -> 1982; RD-DE20 4479 1980 -> 1982-84.
- Notes ("1982 catalogue"): 91 rows with codes, weights, capacities and
  sub-variants (black/silver, 5/6-speed, band/braze-on). Guarded; longest
  245.
- Left: fork ends FE-*, cable parts SM-*, SM-BT10 bottle, CP-AX30/50
  protectors, CL-P210 cable (no category); 4445 "400FF" and 4525/6184
  bare "Positron" rows untouched (PF rows inserted separately); 1197/
  1198 AX cassette rows untouched.

## Shimano "New Shimano 600 EX — The High Energy Cycling Components" brochure — printed 10.1983 (disraeligears.co.uk, 8 scans)

- `data_source` 71. Source:
  https://www.disraeligears.co.uk/site/shimano_new_600_ex_-_brochure.html
  (images `shimano_new_600_ex_-_brochure_scan_1..8`). Rear cover "(c) Oct.
  1983 by Shimano Industrial Co., Ltd. 1083 FC/40M Printed in Japan XBC
  IZM"; front "ENGLISH (U)". Launch of the 6207 New 600 EX (scans 4-6) and
  the first 105 Golden Arrow (scan 7) for 1984; scan 8 advertises Dura-Ace
  AX / EX / 10 and Deore XT only.
- Nearly all parts were already in the DB (velobase plus 1984 dealer
  notes). New rows (2, 1984-1984): HB-6207F / HB-6207R conventional 600EX
  hubs (219 / 312g; the DB only had the FH-6207 freehub) and
  BR-Z575-105 / BR-Z645-105 (338g, 43-57 / 49-64mm).
- Corrections: 123 BB-3L11 / BB-3P11 had the cranks reversed (from our
  1984 pass); the brochure table gives BB-3P11 for FC-S125 (119mm) and
  BB-3L11 for FC-S105 (116mm), so the 1984 dealer reading is suspect.
  3537 / 3538 FH-6207 year_from 1980 -> 1984 (6207 series is new here).
- Retitled: 970 "Shimano BR-6207, 600EX (short reach)" -> "BR-6207-49,
  600EX (short, 49 type)"; 971 "Shimano BR-6207, 600EX (standard reach)"
  -> "BR-6207-57, 600EX (long, 57 type)"; 4454 "Shimano RD-A105, 105
  Golden Arrow (long cage)" -> "RD-A105GS ..."; 2217 "Shimano MF-6207,
  600EX (6sp)" -> "MF-6207-5 / MF-6207-6, 600EX"; 410 "Shimano BL-Z306,
  105 Golden Arrow" -> "BL-Z306-105, 105 Golden Arrow"; 3526 bare "Shimano
  105, 105 Golden Arrow" (Hubs, velobase 1980, 650g measured) -> "HB-F105 /
  HB-R105, 105 Golden Arrow (small flange)" 1984-1986. 3526 kept rather
  than merged because the 1985 Raleigh Supercourse spec (bike_spec 1959,
  "Shimano 105 small flange alloy, Q.R. 36 hole sealed") and its generator
  override point at it; the override comment was updated.
- Descriptions rewritten from the brochure (measured weights kept): 4470 /
  4469 RD-6207 (GS), 2481 FD-6207 (18T triple capacity), 6148 SL-6207
  (BA / FA / BB / FB / FC), 1798 FC-6207, 127 BB-6207, 3961 PD-6207 (440g
  pair, 31 deg), 420 BL-6207, 3090 HP-6207, 4452 RD-A105, 2466 FD-A105,
  6132 SL-A105, 1781 FC-S125, 1780 FC-S105, 3085 HP-A105, 7474 (MF-6160 /
  6161 also shown as the 105 freewheel).
- Left: 958 BR-S105, 409 BL-H105, 7169 HB-F105 / FH-R105 (freehub
  version, separate), 4453 RD-A105 dark; velobase 6208 rows dated 1980
  (3539 FH-6208, 6149 SL-6208, 2218 MF-6208, 5891 "SP-6207?") need an
  SIS-era source. No deletes.

## Shimano "Technical Information — Deore XT Series", Service Plus sheets — code 8312 (December 1983) (disraeligears.co.uk, 8 scans), data_source id 344

- `data_source` label "Shimano Deore XT Technical Information (Service Plus, 12.1983)", country US. Source:
  https://www.disraeligears.co.uk/site/shimano_technical_information_-_deore_xt.html (scans at
  `00_main_images/shimano_technical_information_-_deore_xt_1983_scan_<n>_main_image.jpg`, 1560 x 2032,
  legible). Shimano Sales Corp, Sun Valley CA; footer `2/8312M`. Scans 1-2 derailleur set (RD-M700, FD-M700,
  SL-M700: parts lists, specs), 3 assembly, 4-6 cantilever brake (BR-MC70, BL-M700), 7-8 HB-MN72 hubs. Scan 6
  (brake assembly text) not read. Read 2026-11-01.
- Everything was already in the DB (1983-1986, data_source 73, Jan 1986); years unchanged. Descriptions
  rewritten, source_ref -> 344: 4488 RD-M700 (Dec 1983: Centeron mechanism, expanded-capacity "GS" cage, 230g;
  Jan 1986: Servo-Panta, 222g; both named inline), 6158 SL-M700 (Centeron lever convertible to friction via the
  spring tip), 2497 FD-M700 (28.6mm clamp, triple-capable), 428 BL-M700 (350g pair 1983 vs 356g 1986, takes a
  motorcycle cable), 3548 HB-MN72 (two resin shield rings, 130 / 126 / 120mm by spacers, BMX version). 980
  BR-MC70 matched (260g), not changed.
- Unresolved: 4490 "RD-M700 (Version 2)" (1985-86, velobase) may be the Servo-Panta second style, in which case
  the Jan 1986 text on 4488 belongs there; needs a 1985 source or photo. Doesn't settle the 1986 Colnago Master
  MTB "Shimano Deore" (M700 XT vs MT60).
- 2026-12-11: the VeloBase 4490 record documents the physical second-style discriminators. These are no Centeron
  lever, no lettering on the pivot bolts or upper knuckle, a cage plate with a built-in lower-pulley guard, a
  fixed barrel adjuster and one lower-knuckle ring. Its owner reports 84 and 85 date stamps for the two styles.
  These discriminators verified the 1986 Portage link ([Portage check](../../../ingest-bike-specs/references/known-catalogs/cross-catalog-notes.md#1986-portage-headset-rear-derailleur-and-shifter-check--2026-12-11)).
  Whether Shimano's Jan 1986 Servo-Panta text on 4488 describes the second style remains unproved, because no
  dated Shimano source names the change. No component descriptions were changed.

## Shimano 1984 Bicycle System Components Dealer Catalog — June 1984 (Downloads/Shimano 84.pdf, 162 pages, scan, no text layer)

- Colophon "(c) Jun. 1984 ... 0684 FC/10M". 160 numbered pages; PDF page =
  catalogue page + 1. Read in batches of 10, no pages dropped. Sections:
  series feature spreads (AX, EX, New 600EX, 105, Deore XT, DX, FF/PPS),
  system combination charts (14-19), spec charts (20-21), then per-model
  parts pages with weights and capacities for rear/front derailleurs,
  levers, hubs, freehubs, internal hubs, freewheels, cranks, pedals,
  brakes, brake levers, chains, headsets, seat posts, stems, plus fork
  ends, protectors, carded parts, clamps, cables and tools.
- Dealer/service book: superseded 1981-83 ranges (Dura-Ace 10, 7100, EX,
  600 Arabesque, 600 AX, Deore, Altus, FF/PPS, Tourney) keep full spec
  and parts pages beside the new 1984 lines (New 600EX 6207, 105 Golden
  Arrow, Z components, Deore XT M700, AL-11, Biopace CR-BP10, PD-AD20,
  PD-7310, Positron-FH400, DX/SX BMX, SG three-speed hubs). Adamas AX is
  gone except PD-AD20 and FD-AX50; PD-MX10 is stamped DISCONTINUED.
- User chose "apply without budget": group-level parts only. Added 24
  (1984-1984, source_id MANUAL-SHI84-1984-<code>): RD-PF40, RD-P240,
  RD-P210, RD-RS11 / RS12; FD-T105; SL-Z403, SL-MT50, SL-AT11 / AT12,
  SL-BC10; HB-AQ11 / AQ21, HB-AN11 / AN21, HB-F105 / FH-R105, FH-Q620,
  FH-N620 / K610; SG-3S20, SG-2S10, SG-3S23, SG-3C23 (Geared Hubs);
  MF-FF50; FC-FF35; BB-6210; PD-7310, PD-AD20; BL-Z304. Groups: Positron
  224, 105 Golden Arrow 43, Z-Series 103, ALTUS 183, 600 93, 600EX 46,
  Dura-Ace 50, Adamas AX 47; RS, AL-11, alloy hubs, SQ/SN freehubs,
  SG-3S20/2S10, FF parts ungrouped.
- Not inserted (budget, listed for a later pass): SL-PF45, P221, P213,
  PF50, EM50, 2S21, 3S45, 3S20, LS10, QS10, QP10 levers; HB-SN11 / SN31;
  HB-MX25 / 26, FH-MX15, FH-MX20, FC-MX61 / BB-MX60, PD-MX10 / MX20,
  BR-MX10 / 20, BL-MX10 / 20, SF-MX10, SP-MX20 (DX/SX BMX); CB-D110
  coaster; SF-1100; BR-TS10 / 30 / 40 / 60, BR-C800 / C801; BL-D800 /
  D805, D500, HD30, HD85, LM10, PL10, LF10.
- Retitled: 4445 "400FF" -> RD-401F, 400FF (to 1984); 123 "105 Golden
  Arrow" BB -> BB-3L11 / BB-3P11 1983-86; 959 "BR-Z57, 105 Golden Arrow"
  -> BR-Z570 / Z640 / Z720 / Z790, Z-Series, group 103. 410 BL-Z306 stays
  in the 105 group with a Z-Series note.
- Years -> 1984 (34 rows, all had a full parts page): FH-7250/7260,
  FH-6261, HB-6110/6120, CN-6200, CN-7100, SL-7210/7220, HS-7200,
  MF-6151, MF-1500 (were 1982 from the 1982 book); HB-7020, SS-7000,
  CN-7000, FC-7000, FH-7370, FH-6361 hub (were 1983); BR-7210 998,
  BL-H105 409; RD-AT11/AT12, FD-AT11/AT12, FD-AL11, FD-FE12, SL-AT22,
  SL-Z408, FH-6207 3537/3538, FH-5A10, CR-BP10 1280, FC-FF33 1800,
  PD-MX15 3966 (velobase 1980 placeholders, year_from left alone).
  RD-Z501 4544 year_from 1986 -> 1984; 4543 GS year_from NULL -> 1984.
- Notes ("1984 dealer catalogue", 30 rows): capacities, weights, cage and
  band variants, Italian conversion part, April-1984 Biopace rings.
  Guarded on tag and LENGTH; no row reached 255.
- Left: SP-7320 5897 and SP-6322 5888 are not in this book (only 7300/
  7310/7322 and 6300/6310), untouched; FD-Z rows carry a velobase "-HS"
  suffix; 3966 PD-MX15 still grouped Deore XT (it is Shimano SX); 7149
  FH-6263 not listed here. Out of scope: CP protectors, FE fork ends,
  SM-HP10, SM-BT10, carded parts, clamps, cables, tools.

## Shimano "New Dura-Ace — The Unlimited Challenge" brochure — printed 01.1985 (disraeligears.co.uk, 8 scans)

- `data_source` 72. Source:
  https://www.disraeligears.co.uk/site/shimano_new_dura-ace_-_brochure.html
  (images `shimano_new_dura-ace_-_brochure_scan_1..8`). Rear cover "(c)
  Jan. 1985 by Shimano Industrial Co., Ltd. 0185 FC/55M Printed in Japan
  XBC IZM"; front "ENGLISH (U)". Launch of Dura-Ace 7400 with SIS; scans
  2-5 essay and feature notes, 6-7 specs. FC-7400 46 / 54T rings
  "available from March '85". Only the BR-7400-49 brake is listed; no
  stem, seat post or chain.
- year_from -> 1985: 991 BR-7400 (was 1988), 2510 FD-7400 (1987), 3970
  PD-7400 (1987), 2221 MF-7400 6sp (1988), 7207 FH-7400-6/7 (1988), 7208
  HB-7400-F (1988), 3560 (velobase 1980 placeholder; now 1985-1989).
  Already 1985: 132, 434, 1819, 3099, 4503, 6164.
- Retitled: 3560 "Shimano FH-7400, Dura-Ace 7400 (freewheel)" ->
  "HB-7400-R / HB-7400-F, Dura-Ace (freewheel hub)" (its 1987 Giro link
  sits beside an MF-7400 freewheel, so the conventional hub is right; the
  hubs override comment was updated); 2510 "Shimano FD-7400, Dura-Ace 7400"
  -> "FD-7400-B / FD-7400-F, Dura-Ace"; 6164 "Shimano SL-7400, Dura-Ace
  7400 (6sp)" -> "SL-7400 (BCAI / FCAI / FCBI), Dura-Ace SIS (6sp)".
- Descriptions from the brochure (measured weights kept): 991 (BR-7400-49
  355g), 4503 RD-7400 (189g, 12-26T), 1819 FC-7400 (637g), 132 BB-7400
  (314g), 3970 PD-7400 (372g pair, 34 deg), 434 BL-7400 (216g), 3099
  HP-7400 (113g), 2221 MF-7400 (360g), 7207 (FH-7400-6 438g), 7208.
- Deleted: 1206 "Shimano FH-7400-6, Dura-Ace (6sp Uni-Glide)" (Cassettes,
  1990-91, bare, `27AD7396-BE5E-4150-BC80-C984E4C06CFC`) -> 7207.
- Left: 1412 / 1413 bare 7400 Uniglide chains (1980-90), 3561 FH-7402,
  1204 / 1205 CS-7400 cassettes dated 1980.

## Shimano "Complete Line of Shimano System Components" — printed 01.1986 (disraeligears.co.uk, 20 scans)

- `data_source` 73. Source:
  https://www.disraeligears.co.uk/site/complete_line_of_shimano_system_components_january_1986.html
  (images `..._scan_01..20`). Rear cover "(c) Jan. 1986 by Shimano
  Industrial Co., Ltd. 0186 FC/50M Printed in Japan XBC IZM"; front
  "ENGLISH (U)". 1986 model year: SIS spreads to 600EX (6208) and
  Shimano-L (Light Action L525); New Dura-Ace Track 7600, Light Action,
  Biopace, Z-Series and AT 50 parts; AX parts (FC-7300, PD-7300, BL-7300,
  BL-6300) still listed. No 105 Golden Arrow, EX, Adamas, Altus or
  Positron.
- year_from -> 1986 (DB had 1988, or velobase 1980): 1823 FC-7600, 7196
  BB-7600, 3565 HB-7600, 7210 SS-7600, 3103 HP-7600, 7231 CN-7400, 6677
  HS-7400, 5893 SP-7400-A, 7232 CN-6208, 7209 MF-Z012, 7225 / 7226
  BL-Z325 / Z326, 7192 SL-AT50, 2218 MF-6208, 6149 SL-6208 (now
  1986-1987), 4519 / 4520 RD-L525, 3952 PD-T100.
- year_to -> 1986: 1826 FC-7300, 3973 PD-7300, 438 BL-7300, 415 BL-6300,
  7551 HB-6207F/R, 3961 PD-6207, 7451 CN-6110, 7473 CN-6120, 4488 RD-M700,
  4546 RD-Z505, 6194 SL-Z401, 6195 SL-Z408, 3966 PD-MX15.
- **105 Golden Arrow capped at 1985** (absent from this "complete line";
  user chose the generous 1985 bound since no 1985 catalogue is in hand):
  123, 410, 958, 1780, 1781, 2466, 3085, 3526, 4452, 4454, 6132 year_to
  1986 -> 1985; 4453 "RD-A105 ... (dark parallelogram)" 1986-1986 ->
  1985-1985. The 1985 Raleigh Supercourse links still fit.
- Retitled: 972 "Shimano BR-6208 600EX" -> "BR-6208-49 / BR-6208-57,
  600EX"; 6149 "Shimano SL-6208, 600EX" -> "SL-6208 (FAI / FCAI / FCBI /
  BCAI), 600EX SIS"; 2218 "Shimano MF-6208, 600EX (6sp)" -> "MF-6208-6,
  600EX SIS"; 1799 "Shimano FC-6207 BP, 600EX (Biopace)" -> "FC-6207-BP,
  600EX (Biopace double, LD type)"; 1797 "Shimano FC-6206 Biopace, 600EX
  (Triple version of FC-6207)" -> "FC-6206, 600EX (Biopace triple, MD
  type)"; 4519 "Shimano RD-L525, Light Action" -> "RD-L525-SS, Light
  Action (SIS, short cage)"; 4520 "Shimano RD-L525, Light Action (long
  cage)" -> "RD-L525-GS / RD-L525-SGS, Light Action"; 4518 "Shimano
  RD-L523, Light Action" -> "RD-L523-SS / -GS / -SGS"; 4546 "Shimano
  RD-Z505, Z-Series" -> "RD-Z505 / RD-Z505-GS"; 4544 "Shimano RD-Z501,
  Z-Series" -> "RD-Z501 / RD-Z501-GS / RD-Z501-SGS"; 4489 "Shimano
  RD-M700, Deore XT (with "Super Plate System")" -> "RD-M700-SP, Deore XT
  (Superplate)"; 3565 "Shimano HB-7600, Dura-Ace 7600 (High Flange)" ->
  "HB-7600, Dura-Ace Track (large / small flange)"; 448 "Shimano BL-AT50,
  Z-Series" -> "BL-AT50, AT 50 series"; 7192 "Shimano SL-AT50" ->
  "SL-AT50, AT 50 series".
- Descriptions rewritten from the catalogue on about 30 more rows (RD-6208
  204g, BL-6208, FC-7600 605g, HP-7600 90g vs velobase 80g, SS-7600,
  CN-7400 / 6208, HS-7400, SP-7400-A 224g, RD-M700 222g, FD / SL / BR /
  BL-M700, HB-MN72, Z-Series rows, PD-T100, PD-MX15). FD-Z202 / 204 / 206
  keep velobase's "-HS" titles; the catalogue prints them without it (and
  with -GS long cages), noted in the descriptions.
- New (6 rows, 1986-1986): RD-L522-SS / SGS, SL-S424-FAI / FCAI (Light
  Action SIS), SL-L422 (BA / FA / S), FH-7400-ATB / HB-7400-ATB (Deore XT),
  PD-GX10, SP-7410 Dura-Ace semi-oval B (kept apart from 5895 SP-7410
  1994-2000, a later reuse of the code).
- Deleted: 4543 "Shimano RD-Z501-GS" (Rear Derailleurs, bare, velobase
  1984-NULL, group 103, "311 grams (Actual)") -> 4544, which now carries
  the 311g figure. Source_id **not captured** before the delete (the
  pre-delete query omitted the column); match a reappearance by title and
  the 311g weight.
- Left: 3537 / 3538 FH-6207 (not listed; year_to stays 1984); 3539
  FH-6208 and 5891 "SP-6207?" (1980 placeholders, not in this catalogue);
  4490 "RD-M700 (Version 2)" and 2498 FD-M700 2nd style; 1003 BR-AT50
  titled "Exage Trail"; Biopace chainring rows; out of scope SM-DG11 /
  DG16 guards, TL-CN20.

## Shimano "Spare Parts Catalogue" 1986 / 1987 (disraeligears.co.uk, 14 + 14 scans) — checked 2026-10-30, nothing loaded

- Source: https://www.disraeligears.co.uk/site/shimano_spare_parts_catalogue_-_1986.html and
  ..._-_1987.html (images `shimano_bicycle_parts_-_198N_scan_01..14_main_image.jpg`). Despite the
  title, both are rear-derailleur spec-and-parts sheets only (one spec page plus one exploded page per
  model), no front derailleurs, shifters or bottom brackets. No `data_source` row added.
- 1986 (footers "(c) Mar. 1986 ... 0386 C1/12.2M"; RD-7400 sheets "Feb. 1986"): RD-6208, RD-L525-SS,
  RD-L525-GS / SGS, RD-L523-SS / GS / SGS, RD-L522-SS / SGS, RD-7400 (with adjuster); pp. 3-4 SIS
  set-up instructions. RD-L512 / L513 / L524 appear only as tiny interchangeability column labels.
- 1987 (footers "(c) Jan. 1987", MT60 / L532 / M531 "Feb. 1987"): RD-7401, RD-5000 Santé, RD-1050,
  RD-M730, RD-MT60, RD-L532-SS / GS / SGS, RD-M531-GS.
- Diff: all 13 models present (4471, 4519, 4520, 4518, 7553, 4503, 4504, 4534, 4449, 4491, 4487, 4521,
  4523) with compatible years; no changes. Still no rows for RD-L512, Z105 / Z513, RD-M535, FD-M236,
  FD-L525 / L532, SL-Z501, EM-30 / EM-50 (unlinked on 1985-87 Raleigh / Peugeot / Bianchi bikes).

## Shimano "Bicycle System Components — The Complete Line" — printed 08.1986 (disraeligears.co.uk, 24 scans)

- **Calendar-year date re-review, applied 2026-11-19:** original scans14–17
  and24 confirm the New105/1050 parts and an explicit ©Aug.1986 imprint.
  The former 1987-model-year interpretation below is not the earliest
  calendar-year attestation. Twelve guarded year_from1987→1986 updates were
  applied with source74, with no year_to/title/description changes; see the
  [Motobecane correction review](../../../ingest-bike-specs/references/known-catalogs/motobecane.md#1986-german-105-and-triomphe-link-corrections--applied-2026-11-19)
  for exact IDs, old sources, link scope and validation. Readback verified all
  twelve rows and an immediate rerun changed zero rows.

- `data_source` 74. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1986.html
  (images `shimano_bicycle_system_components_1986_scan_01..24`). Rear cover
  "(c) Aug. 1986 by Shimano Industrial Co., Ltd. 0786 FC/50M Printed in
  West Germany XBC", European distributor list; front "English (E)".
  1987 model year; largely a reprint of the Jan 1986 Complete Line.
- New vs Jan 1986: Dura-Ace 7-speed SIS (RD-7401, SL-7401, FH-7400-7,
  MF-7400-7, HB-7400 7-speed compatible), BL-7401 aero (replaces BL-7300),
  FH-6208-R 600EX SIS freehub, BL-6209 aero (replaces BL-6300), New 105
  1050 series (RD, FD, SL, FC/BB, BR-1050-49/57, BL-1050/1051, FH/HB-1050,
  HP, PD), RD-L532. Dropped: Shimano-L SIS (RD-L525-SS, RD-L522, SL-S424),
  BL-7300, BL-6300; those stay ending 1986 (4519 RD-L525-SS kept to 1988:
  velobase plus a 1987 Bianchi Premio link).
- year_from -> 1987 (absent from Jan 1986): 3523 FH-1050 (velobase 1980),
  122 BB-1050 (1985), 953 / 954 BR-1050 (1985), 1778 FC-1050 (1986), 422
  BL-6209 (1986), 3539 FH-6208 (1980-1980 -> 1987-1987). 1404 CN-6130
  year_to 1982 -> 1987. The 1987 Bianchi Brava links (953, 1778) still fit.
- Retitled: 3539 "Shimano FH-6208, 600EX" -> "FH-6208-R / HB-6207-F, 600EX
  (SIS freehub)"; 4521 "Shimano RD-L532, Light Action" -> "RD-L532-SS /
  RD-L532-SGS, Light Action"; 953 "Shimano BR-1050, 105 (39-49mm)" ->
  "BR-1050-49, 105 (short 49 type)"; 954 "Shimano BR-1050, 105 (47-57mm)"
  -> "BR-1050-57, 105 (long 57 type)"; 2221 "Shimano MF-7400, Dura-Ace
  (6sp)" -> "MF-7400-6 ..."; 2222 "Shimano MF-7400, Dura-Ace (7sp)" ->
  "MF-7400-7 ..."; 6165 "Shimano SL-7401, Dura-Ace 7400 (7sp)" -> "SL-7401
  (FAI / BCAI / FCAI / FCBI), Dura-Ace SIS (7sp)"; 2462 "Shimano FD-1050,
  105" -> "FD-1050-B / FD-1050-F, 105"; 6130 "Shimano SL-1050, 105 (6sp)"
  -> "SL-1050 (BCAI / BCBI / FCAI / FCBI / FAI), 105 SIS (6sp)".
- Descriptions from the catalogue (measured weights kept): 7207, 3560,
  4504 RD-7401 (205g), 435 BL-7401 (254g), 422 BL-6209 (238g), 4449
  RD-1050 (257g), 1778 FC-1050 (664g), 122 BB-1050 (327g), 406 / 407
  BL-1050 / 1051 (202 / 252g), 3523 / 3524 FH / HB-1050 (415 / 218g), 3083
  HP-1050 (129g), 3953 PD-1050 (280g), 1404 CN-6130.
- No new rows, no deletes. Out of scope: TL-CN20, SM-DG11 / DG16.
- **Z-Series year_to 1986 -> 1987 (2026-11-16):** scan 22 still prints
  RD-Z505 / -GS, SL-Z408 (BA / FB / FA / FC) and BR-Z570 / Z640 / Z720 /
  Z790 with the Jan 1986 specs, so 4546, 6195 and 959 now end 1987
  (descriptions cite Aug 1986). 959 then linked to the 1987 Miyata 312 / 112 /
  100 "SHIMANO BR-Z570" specs (22250 / 22484 / 22506).

## Shimano "Bicycle System Components — The Complete Line", US edition — printed 12.1986 (disraeligears.co.uk, 28 scans)

- `data_source` 75. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1986.html
  (images `shimano_bicycle_system_components_1987_scan_1..28`). Rear cover
  "(c) Dec. 1986 by Shimano Industrial Co., Ltd. 1286 FC/100M Printed in
  Japan XBC IZM"; front "English (U)". US edition of the 1987 model year
  (the Aug 1986 printing is the European one).
- New vs Aug 1986: Santé (RD-5000, FD-5000-B/F, SL-5000-FCAI, MF-5000),
  New Deore XT M730 (RD, FD -AL/-HS, SL, BR-M730 cantilever, BR-M731
  U-Brake, BL, FH-M730-NT/QR + HB-M730, FC-M730 Biopace II + BB, PD,
  SQ-M730 QR), New Deore MT60 (RD, FD, SL, BR-MT60/MT61, BL), MS series
  (RD-M531-GS, SL-MS55, SL-MS40), Light Action SLR (BR-L490-49, BL-L330 /
  L331), SL-S434, SL-S431, RD-L532-GS, FC-B126 / FC-B124 Biopace, HB-1050
  conventional hubs. Not printed: Deore XT M700, AT 50, FC-7300 / PD-7300,
  FC-6206, FH-6208-R, FH-1050, PD-GX10, PD-MX15, RD-Z505 / Z503, SL-Z408,
  CN-6110 / 6120 / UG20 / 6130. No year_to changes made for those
  (regional edition; weak signal).
- year_from -> 1987: 1810 FC-M730, 2499 FD-M730, 6159 SL-M730, 982
  BR-M731, 1776 FC-B124 (all 1986, absent from both 1986 printings); 7223 /
  7224 BL-L330 / L331 (1988), 1004 BR-L490 (1980), 429 BL-M730 (1980),
  3967 PD-M730 (1980), 6126 SL-MS40 (1988), 6127 SL-MS55 (NULL), 4523
  RD-M531 (NULL), 2496 FD-MT60 (1988).
- Retitled: 4523 "Shimano RD-M531 Light Action SIS" -> "RD-M531-GS, MS
  series (SIS, long cage)"; 6127 "Shimano SL-MS55" -> "SL-MS55, MS
  series"; 6126 "Shimano SL-MS40 Light Action" -> "SL-MS40, MS series";
  6128 "Shimano SL-S434" -> "SL-S434-FCAI, Light Action SIS"; 1004
  "Shimano BR-L490, Light Action" -> "BR-L490-49, Light Action SLR"; 4521
  "RD-L532-SS / RD-L532-SGS" -> "RD-L532-SS / RD-L532-GS / RD-L532-SGS";
  2533 "Shimano FD-5000-F, Sante" -> "FD-5000-B / FD-5000-F, Sante"; 2499
  "Shimano FD-M730, Deore XT" -> "FD-M730 (-AL / -HS), Deore XT"; 2496
  "Shimano FD-MT60-AL, Deore" -> "FD-MT60 (-AL / -HS), Deore"; 3549
  "Shimano FH-M730, Deore XT M730" -> "FH-M730-NT / FH-M730-QR, Deore XT";
  3524 "Shimano HB-1050, 105" -> "HB-1050-R / HB-1050-F, 105".
- Descriptions from the catalogue (measured weights kept) on those rows
  plus 3550, 4534, 6190, 2223, 4491, 981, 982, 429, 3967, 1810, 130, 4487,
  6157, 978, 979, 427, 7223, 7224, 1776.
- New (2 rows, 1987-1987): SL-S431 Light Action SIS stem lever, FC-B126
  Biopace double (LD).
- Left: other Santé rows (BB / BL-5001 / 5002 / BR / FC / HB / HP-5000,
  1988) and 4535 RD-5001-LS not in this edition; MT60 BB / FC / HB / HP /
  PD and FH-MT60 not printed; 5892 SP-M730. Out of scope: SQ-M730 seat
  post QR, DF-M730 chain deflector, tools TL-RD10 / CT10 / FW30 / CN20,
  grease, shoe sets, accessories. No deletes.

## Shimano "Santé — A New Expression in Componentry" launch brochure — printed 12.1986 (disraeligears.co.uk, 12 scans)

- `data_source` 80. Source:
  https://www.disraeligears.co.uk/site/shimano_sante_-_brochure.html
  (images `shimano_sante_-_brochure_scan_1..12`). Rear cover "(c) Dec. 1986
  by Shimano Industrial Co., Ltd. Printed in Japan SHL IZM". Launch of the
  first Santé (5000) for 1987, same month as the Dec 1986 US Complete Line.
  Sold as a boxed set: RD, FD, shift levers, cables, freewheel and narrow
  600EX Uniglide chain (CN-6208). Parts: RD-5000, SL-5000-FCAI, FD-5000-B /
  F, MF-5000.
- No year changes, new rows or deletes. Descriptions rewritten on 4534,
  6190, 2533, 2223 and 7232 (boxed-set note). Conflict recorded on 2223
  MF-5000: the brochure says it fits the standard 126mm 6-speed dropout; the
  Dec 1986 catalogue reading gave 125mm. Both kept.

## Shimano "600 Ultegra" launch brochure — printed 10.1987 (disraeligears.co.uk, 8 scans)

- `data_source` 79. Source:
  https://www.disraeligears.co.uk/site/shimano_600_ultegra_-_brochure.html
  (images `shimano_600_ultegra_-_brochure_scan_1..8`). Rear cover "(c) 1987
  by Shimano Industrial Co., Ltd. 1087 SM/7M Printed in Japan AX IZM";
  front "English (U)". US launch of 600 Ultegra 6400 for 1988, two months
  before the Dec 1987 Complete Line; confirms the 1988 starts already in the
  DB. Parts: RD-6400, SL-6400 (BCAI / FCAI / FCBI / FAI), FD-6400-B / F,
  PD-6400, HB-6400-F / FH-6400-7, HP-6400, FC-6400-BP + BB-6400,
  BR-6400-49 / 57, BL-6400 / 6401 / 6402 (no stem, seat post or chain).
- No year changes, new rows or deletes. Retitled 6144 "Shimano SL-6400-BCAI
  / SL-6400-FCAI, 600 Ultegra SIS (6 / 7sp)" -> "SL-6400 (BCAI / FCAI / FCBI
  / FAI), 600 Ultegra SIS (6 / 7sp)". Descriptions on 13 rows now cite
  "(Oct, Dec 1987)" and add: FH-6400 647g with 7-sp 12-21T sprockets;
  CS-6400-7 spacer widths (3.30 / 3.1mm, 6-sp 3.65mm); BR-6400-57 "normal
  reach"; BL-6400 family 260g pair (brochure) vs BL-6401 328g (Dec 1987),
  both kept; PD-6400 5 deg more clearance; HP-6400 French M25 thread.

## Shimano "Bicycle System Components — The Complete Line", US edition — printed 12.1987 (disraeligears.co.uk, 36 scans)

- `data_source` 76. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987.html
  (images `shimano_bicycle_system_components_1988_scan_01..36`). Rear cover
  "(c) Dec. 1987 by Shimano Industrial Co., Ltd. 1287 Printed in Japan XBC
  IZM"; front "English (U)". US edition, 1988 model year. First 600 Ultegra
  (6400) and second Santé (RD-5001, FC / BB / FH / HB / BR / BL / HP-5000);
  Exage introduced (intro page only, no parts). 600EX is gone except
  CN-6208. Freehub system page names the cassettes CS-7400-6 / -7,
  CS-5000 / CS-6400-7, CS-6208-6, CS-1000.
- Most rows already started in 1988 (velobase and the Jan 1988 dealer
  pass, `data_source` 48). 600EX rows velobase runs to 1988 (BL-6208,
  MF-6208, HS-6207) were left as they are (regional edition).
- Years: 3958 PD-6400 1980 -> 1988; 4535 RD-5001-LS 1987 -> 1988; 4522
  RD-L541 1987 -> 1988; 1204 CS-7400-7 1980-1980 -> 1987-1988; 3534
  year_to 1988 -> 1991.
- Retitled: 4535 "Shimano RD-5001-LS, Sante" -> "RD-5001 / RD-5001-LS,
  Sante"; 4522 "Shimano RD-L541 GS, Light Action" -> "RD-L541-SS / -GS /
  -SGS"; 4491 "Shimano RD-M730, Deore XT M730" -> "RD-M730-GS /
  RD-M730-SGS, Deore XT"; 7215 "Shimano BR-L570, Light Action" ->
  "BR-L570-57, Light Action SLR"; 966 "Shimano BR-6400, 600 Ultegra" ->
  "BR-6400-49 / BR-6400-57"; 2478 "Shimano FD-6400-B, 600 Ultegra" ->
  "FD-6400-B / FD-6400-F"; 6144 "Shimano SL-6400, 600 Ultegra (7sp)" ->
  "SL-6400-BCAI / SL-6400-FCAI, 600 Ultegra SIS (6 / 7sp)"; 1789 "Shimano
  FC-6400, 600 Ultegra (Biopace)" -> "FC-6400-BP, 600 Ultegra (Biopace
  double, LD type)"; 3958 "Shimano PD-6400, 600EX Ultegra" -> "PD-6400,
  600 Ultegra"; 416 "Shimano BL-6401, 600EX Ultegra" -> "BL-6401, 600
  Ultegra (aero)"; 5889 "Shimano SP-6400-A 600 Ultegra" -> "SP-6400-A, 600
  Ultegra (round A type)"; 5890 "Shimano SP-6400-B 600 Ultegra - Aero" ->
  "SP-6400-B, 600 Ultegra (semi-oval B type)"; 3534 "Shimano FH-6400, 600
  Ultegra" -> "FH-6400-6/7 / HB-6400-F, 600 Ultegra" (override comment
  updated); 3580 "Shimano HB-5000 & FH-5000, Sante" -> "FH-5000 / HB-5000,
  Sante"; 1008 "Shimano BR-5000, Sante" -> "BR-5000-49, Sante"; 7203
  "Shimano FH-MT60, Deore" -> "FH-MT60-NT / FH-MT60-QR, Deore"; 7189
  "Shimano SL-MS41" -> "SL-MS41, MS series"; 7188 "Shimano SL-S441" ->
  "SL-S441, Light Action SIS"; 6128 "SL-S434-FCAI" -> "SL-S434-BCAI /
  SL-S434-FCAI".
- Descriptions from the catalogue (measured weights kept) on those plus
  125, 7217, 417, 4466, 3087, 6675, 1199, 1841, 140, 447, 7216, 3107,
  3971, 7207, 3523, 7218, 1809, 3965, 7228, 7198, 7227, 1204.
- New (4, Cassettes, 1988-1988): CS-7400-6, CS-5000, CS-6208-6, CS-1000.
- Merged/deleted: 3533 "Shimano FH-6400 & HB-6400 600EX Ultegra" (Hubs,
  velobase 1988-1999, 630g pair measured,
  `1E5F0209-4650-4284-B009-14E4658367FA`, no links) -> 3534.
- Left: 1205 / 1207 CS-7400-8 (8-speed, later; 1205's 1980 start is a
  placeholder); 6146 SL-BS50 dated 1980; FC-6400 round (1790); 1788 "6400
  Time Trial"; 1285 "600EX Ultegra" chainring. Out of scope: TL-RD10 /
  FW30 / CT10 / CN20, grease, shoe sets, DF-M730, SQ-M730, accessories.

## Shimano "Bicycle System Components — The Complete Line", US edition — printed 08.1988 (disraeligears.co.uk, 36 scans)

- `data_source` 81. Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1988.html
  (images `..._-_scan_1..36`). Rear cover "(c) Aug. 1988 by Shimano
  Industrial Co., Ltd. 1088 Printed in Japan XBC IZM"; front "English (U)".
  1989 model year, full range (the same month's Exage manual is
  `data_source` 78).
- Duplicate copy, checked 2026-10-10: the "SHIMANO 1989" page on
  labibleduvelocataloguesshimano.blogspot.com has 17 of these spreads at
  2048px ("SHIMANO CATALOG 1989 (1-17)", same imprint) plus two separate
  brochures with the same Aug 1988 imprint ("0688 ... XBC IZM"): a 7-page
  Deore XT-II brochure (M732 / M730 codes) and a 4-page Deore II brochure
  (MT62 / MT60 codes). All 33 brochure codes already in the DB with
  matching specs; no data_source created for them. Two misses from this
  pass fixed on their evidence: 7228 HP-MT60 and 3547 HB-MT60 (listed on
  the Deore II / 6-speed Deore spread and in the Deore II brochure as
  HB-MT60-F) year_to 1988 -> 1989.
- First Integrated-8 SIS (Dura-Ace RD / SL-7402,
  FH-7402, CS-7400-8), Hyperglide (Deore XT-II M732, Deore II MT62) and
  7-speed 105 (1051). Exage pages show bikes only. Dropped vs Dec 1987:
  Light Action L5xx, Z-Series derailleurs, BR-L490 / L570, BL-L330 / L331,
  SL-S434 (left as is, US edition).
- year_from -> 1989 (DB had 1990-91): 6166 SL-7402, 3561 FH-7402-8, 1205
  CS-7400-8, 992 BR-7402, 436 BL-7402, 3959 PD-6401, 430 BL-M732 / M733
  (now 1989-1992), 5892 SP-M730, 7580 BR-MT63, 425 BL-MT63, 7604 RD-L554,
  7605 RD-R552, 7612 / 7613 FD-Z254 / Z255, 7617 SL-MS52, 7619 SL-S452,
  7573 HB-RM50-F.
- year_to 1988 -> 1989: Dura-Ace 2510, 7231; CN-6208 7232; MF-6208 2218;
  105 6-speed 122, 953, 954, 1778, 3523, 3524; Santé 4535, 6190, 2533,
  2223, 1841, 140, 3580, 1008, 447, 7216, 3107, 7562; Deore XT M730 4491,
  3549, 981, 7198, 7227; Deore MT60 4487, 6157, 2496, 7203, 427, 978, 979.
  4534 RD-5000 stays 1988 (RD-5001 replaced it).
- Retitled: 6160 "Shimano SL-M732, Deore XT M730" -> "SL-M732, Deore
  XT-II"; 4492 "Shimano RD-M732, Deore XT" -> "RD-M732-SGS, Deore XT-II";
  2500 "Shimano FD-M732, Deore XT" -> "FD-M732, Deore XT-II"; 3551
  "Shimano FH-M732, Deore XT M732" -> "FH-M732 / HB-M730-F, Deore XT-II";
  430 "Shimano BL-M733, Deore XT (2-finger)" -> "BL-M732 / BL-M733, Deore
  XT-II"; 4482 "Shimano RD-MT62, Deore II" -> "RD-MT62-SGS, Deore II"; 2490
  "Shimano FD-MT62, Deore II" -> "FD-MT62 (-AL / -HS), Deore II"; 3543
  "Shimano FH-MT62, Deore II" -> "FH-MT62 / HB-MT62-F, Deore II"; 425
  "Shimano BL-MT63, Deore DX" -> "BL-MT63, Deore II / Deore DX (2-finger)";
  7580 "Shimano BR-MT63, Deore DX (U-II)" -> "BR-MT63, Deore II / Deore DX
  (U-II)"; 3965 "Shimano PD-MT60, Deore MT60 Series" -> "PD-MT60 /
  PD-MT61, Deore"; 1820 "Shimano FC-7402 / FC-7402-SG, Dura-Ace" ->
  "FC-7402 / FC-7402-BP / FC-7402-SG, Dura-Ace" (SG is 1990); 6131
  "Shimano SL-1051, 105 (7sp)" -> "SL-1051-BCAI / SL-1051-FCAI, 105 SIS
  (7sp)". Descriptions also on 983, 984 (357g Aug 1988 vs 375g 1990, both
  kept), 4450, 3954, 4505 (205g vs 209g), 3959.
- New (4 rows, 1989-1989): FC-1051-BP / BB-1050, FH-1051-6/7 (105, group
  42); CS-M732, CN-M732 (Deore XT-II, group 98). No deletes.

### 1989 US catalogue remaining-range triage — 2026-11-23, read-only

This initial sample was superseded by the full-range reconciliation below.

The original source 81 pass updated dates, identities and selected descriptions, but does not document a full specification reconciliation across the 36 scans. Sampled [scan 30](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1988_-_scan_30.html) describes SL-S452 as a five-speed lever and lists 106g; live 7619 describes the 1990 seven-speed version as 85g without the 1989 figure. Do not assign the weights to the wrong speed variant. The same scan calls SL-S441 a handlebar lever; its live 7188 description says stem lever from the 1990 source, so compare the maker's wording before changing mount claims. [Scan 24](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1988_-_scan_24.html) labels the front derailleur FD-M732, but its adjacent Alpine/half-step table itself names FD-MT62-AL/HS; live 2500 attributes those specifications to FD-M732 and has three bike links. Resolve the printed-table cross-reference using the 1988/1989 manufacturer evidence rather than silently treating the table as a reliable M732 variant key. The scan's FH-M732/HB-M730-F family 3551 has seven bike links and CS-M732 7641 has five, so identity changes must preserve links. This was a sample rather than a full diff or a prediction of row/link gains; no database changes were made.

### 1989 US catalogue full-range reconciliation — applied 2026-11-23

Source 81, [Shimano Bicycle System Components, The Complete Line, US edition](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1988.html), printed August 1988 for model year 1989. Inventoried road and track scans 1–17, 105 and mountain 18–27, individual components and charts 28–36; feature, tools, clothing and accessory material outside component categories is not loaded. The earlier pass above addressed dates, titles and selected descriptions.

Applied 24 existing-row updates including BL-1052 7218 year_to 1988 → 1989 (scan 19); no inserts, deletes, title changes or bike-link writes. All 24 rows read back with expected descriptions, dates, provenance and identities; rerun affected zero rows. 7218 has no bike links or overrides. The bike generator/live comparison remained identical to baseline across 118 catalogues and 24,829 specs: 24,814 unchanged and 15 pre-existing unrelated Huret Rival lost matches, no gains or changed matches. Shimano near-duplicate scan found zero flagged pairs among 11,405 rows. No unlinked bicycle specs explicitly name the checked affected models. The whole-database quality report found zero errors; review findings remain candidates.

Scan 24 identifies FD-M732 but its capacity table is mislabeled FD-MT62. The separately printed [Shimano XT-II brochure](https://labibleduvelocataloguesshimano.blogspot.com/p/shimano-1989.html), scan 5, explicitly identifies FD-M732-AL Alpine 8–24T and FD-M732-HS half-step 5–24T. This corroborates existing 2500; no correction or link change required. Scan 30 SL-S452 5-speed is 106g; 1990 manual gives 85g for 7-speed. Scan 13 HP-7600 stack is 30mm versus 31mm in 1990/1992. Scan 17 calls FH-6400's freewheel mechanism bolt-on, not its axle; the revised 3534 wording corrects the earlier ambiguous 1987 axle claim and preserves other evidence. Scan 13 FC-7600 listing gives 44–55T while its bolt-pattern graphic calls 42T the minimum; retain the table specification with this caveat. Scan 10 SL-7400 BCAI says seven-speed while the same text says six-speed; leave this unresolved rather than asserting a new version. Other source disagreements are qualified by edition in the descriptions.

Exact prior descriptions, dates and sources for restoration (no titles or search text change):

- 129 (scan 26, 1987–1991, source 82): Shimano BB-MT60, Deore MT60 Series, Japan. Sealed bottom bracket set for FC-MT60 / FC-MT60-SG, 70-T-122.5, 68-T-122.5, 73-T-121.5, 68-T-127.5, English, French or Italian cups, 320g (Aug 1990).
- 140 (scan 15, 1988–1989, source 81): Shimano BB-5000, Sante, Japan. Compact sealed bottom bracket set for FC-5000, reduced friction, Cr-Mo axle, 295g (Dec 1987, new).
- 1810 (scan 24, 1987–1993, source 75): Shimano FC-M730, Deore XT M730, Japan. Biopace II triple MD, one-piece forged crank, low profile, sealed, outer 46-50T, middle 36-44T, inner 26-28T, 165-180mm, 707g (26-36-46T, 170mm); BB-M730 310g (Dec 1986, new). 730g (Spec).
- 1823 (scan 13, 1986–1997, source 82): Track crank, grey anodized ring, Ni-Cr-Mo axle, 1/8 or 3/32in, 165–175mm, 605g (48T, 170mm). BB-7600; 1997 BB-7610. Rings 46–52T plus options (1986), 42–55T (1991), 44–55T (1994 and 1997).
- 3083 (scan 19, 1986–1989, source 74): Shimano HP-1050, 105, Japan. Composite head parts, sealed, high-impact resin dark gray covers, steel nut / cups / cones, 129g; BC 1 x 24 or French M25 x 1.0 (Aug 1986, new).
- 3099 (scan 12, 1985–1994, source 475): HP-7400 threaded headset;alloy cups/nut,pressed bearing-steel races,titanium-coated lower crown cone,composite-radius race,O-ring seals. BC1x24 or French M25x1.0. Maker113g;measured114g;1987 retailer116g,English/Italian.
- 3103 (scan 13, 1986–1997, source 77): Sealed track headset, 31mm stack, BC 1 x 24 or French M25 x 1; 1990 JIS cup 30.0mm, crown race 27.0mm. 1990 stainless cups/cones; 1992 bearing-steel cups and titanium-plated cones, alloy upper cone and resin covers. Maker 90g; 80g VeloBase.
- 3107 (scan 15, 1988–1989, source 81): Shimano HP-5000, Sante, Japan. Sealed compact head parts, composite, non-loosening, pearl white cups, stainless cones, stack 32.5mm, 100g; BC 1 x 24 or French M25 (Dec 1987, new).
- 3534 (scan 17, 1988–1991, source 77): 6/7-speed SIS freehub and matching front, sealed, Uni-Balance, Borozon cones, 126/100mm. 1987 bolt-on; 1990 QR: rear 423g, 137mm axle, 28-36H; front 212g, 108mm axle. Earlier 647g with 7-sp 12-21T; 342.5g avg, 630g pair measured.
- 3549 (scan 25, 1987–1989, source 81): Shimano FH-M730-NT / FH-M730-QR, Deore XT, Japan. 6-speed SIS freehub, bolt-secured, contact seals, lube ports, rear 422g nut / 451g QR w/o sprockets, 130mm, 36h, 12-16T / 13-32T (Dec 1986, new). 356g measured, no QR.
- 3561 (scan 10, 1989–1992, source 82): 8-speed SIS Uniglide freehub, lip seal, 130mm OLD, 141mm axle, 28/32/36H. Maker: 439g with QR (1990), 460g with QR (1991). FH-7400-6/7 is the 126.5mm 6/7-speed version. Measured 682g pair (234/448g).
- 4535 (scan 14, 1988–1989, source 81): Shimano RD-5001 / RD-5001-LS, Sante, Japan. 7-speed SIS rear, double Servo-Panta, Centeron pulley, ceramic bushings, sealed; short 24T / middle cage 23-28T, 24 / 28T difference, 191g (short), pearl white and high-tech gray (Dec 1987, new).
- 6677 (scan 12, 1986–1998, source 77): Aerodynamic anodized alloy stem, hexagon release, 22.2mm steerer; 1991 26mm bar clamp, 1996 25.4/26mm. Maker: 80-130mm (1986), 70-130mm (1990-1992); 252g/100mm, 269g/120mm (1990), 260g/120mm (1991), 280g/100mm (1992/1994).
- 7188 (scan 30, 1988–1990, source 77): 6-speed SIS/friction stem lever, front Light Action, sealed, light alloy, resin and steel, 141g, 22.2mm; earlier specified for RD-L523-SS, RD-M531, RD-L541.
- 7203 (scan 27, 1988–1989, source 48): Shimano FH-MT60-NT / FH-MT60-QR, Deore, Japan. 6-speed SIS freehub, sealed, nut or QR, 422 / 451g rear w/o sprockets, sprockets 270g, 126 / 130mm, 36h; HB-MT60-F front (Dec 1987, new).
- 7207 (scan 10, 1985–1992, source 48): Shimano FH-7400-6/7, Dura-Ace 7400, Japan. Cassette freehub, Uni-Balance, Uniglide, sealed: -6 438g w/o sprockets (Jan 1985); -7 439g, sprockets 12-21T 221g (Aug 1986); cassettes CS-7400-6 / CS-7400-7 (Dec 1987).
- 7209 (scan 31, 1986–1991, source 48): Shimano MF-Z012, Z-Series / Tourney, Japan. 5 / 6-speed SIS freewheel, brown or silver, 451g; 14-24 / 14-28T (Jan 1986, 1988); Tourney 6-speed 14-16-18-20-22-24, 14-28 or 14-17-20-24-28T (Aug 1990).
- 7218 (scan 19, 1988–1988, source 48): Shimano BL-1052, SLR 105, Japan. SLR aero lever, short reach, hooded with rubber cover, 23.8-24.2mm (Dec 1987, new).
- 7227 (scan 24, 1988–1989, source 48): Shimano HP-M730, Deore XT, Japan. Off-road head parts, sealed, inside vapour corrosion inhibitor seal tape, stainless lower cup and cone, 110g (Dec 1987, new; 1988).
- 7228 (scan 27, 1988–1989, source 81): Shimano HP-MT60, Deore, Japan. Off-road head parts, sealed, inside vapour corrosion inhibitor seal tape, stainless lower cone, 121g (Dec 1987, new; 1988).
- 7562 (scan 15, 1987–1989, source 76): Shimano CS-5000, Sante (7sp), Japan, 7-speed freehub cassette for FH-5000, interchangeable with CS-6400-7, Dura-Ace 7-speed spacing
- 7613 (scan 30, 1989–1990, source 77): Front derailleur, aluminium right link, steel bands, trailing-action pantograph, wide chain, Trapease; 24T Biopace HP / 26T round, 28-28.6mm band, 34-54mm stroke, 130g.
- 7619 (scan 30, 1989–1991, source 77): 5/6/7-speed SIS stem levers, Light Action front, sealed, resin, 22.2mm; with RD-R552. Maker 85g for 7-speed.
- 7630 (scan 27, 1989–1989, source 78): Shimano CS-MT62, Mountain LX (7-speed HG), Japan, Aug 1988 Exage manual: 7-speed Hyperglide cassette, 12-14-16-18-21-24-28T or 13-15-17-20-23-26-30T

## Shimano "The New System Component Family for Every Riding Style", Exage dealer sales manual — printed 08.1988 (disraeligears.co.uk, 36 images)

- `data_source` 78. Source:
  https://www.disraeligears.co.uk/site/shimano_-_the_new_system_component_family_for_every_riding_style.html
  (images `..._{front_cover,page_01..34,rear_cover}`). Rear cover imprint
  faint: "(c) Aug. 1988 by Shimano Industrial Co., Ltd. ... Printed in
  Japan XBC IZM". 1989 model year, Exage family only: road Sport LX (A452),
  Exage Sport (A450/451), Action (A350/351), Motion (A250); off-road
  Mountain LX (M452), Exage Mountain (M450/451), Trail (M350/351), Country
  (M250). Line-up charts pp.9-12, specs pp.21-34. First Biopace-HP
  (FC-M452) and Hyperglide (CS-MT62).
- year_to 1988 -> 1989: the Jan 1988 (`data_source` 48) Exage Sport /
  Mountain / Trail rows still listed (4516, 2526, 6180, 1835, 7211, 7219,
  444, 445, 7220, 3573, 3575, 3976, 3106, 7182, 7221, 1833, 7197, 7212,
  7205, 7204, 7229, 7183, 2527, 7222, 7195, 7214, 7230), Sport LX 4536 /
  2534 / 6191 / 1842, CS-1000 7564, MF-Z012 7209, CN-UG20 7450.
- year_from -> 1989: 6178 SL-A250, 1001 BR-A250, 1000 BR-A350, 441
  BL-A351, 7592 BR-M250, 7602 HB-RA50, 7614 CN-UG50 (all 1990 from the
  1990 manual); 4514 RD-A350, 6177 SL-A351, 2524 FD-A351-B (1980-1980
  placeholders -> 1989-1989; Exage Action is not in Jan 1988); 2527
  FD-M350 / M351 (NULL).
- Retitled: 4515 "Shimano RD-A520, Exage Motion" -> "RD-A250, Exage Motion"
  (A520 was a typo); 4524 "Shimano RD-M452 SGS, mountain-LX" -> "RD-M452-GS
  / RD-M452-SGS, Mountain LX"; 2528 "Shimano FD-M452, mountain-LX" ->
  "FD-M452 (-AL / -HS), Mountain LX"; 1836 "Shimano FC-M452, mountain-LX"
  -> "FC-M452, Mountain LX (Biopace-HP triple)"; 6183 "Shimano SL-M453
  Mountain-LX" -> "SL-M453, Mountain LX"; 7182 / 7183 "RD-M450 / RD-M350"
  -> "-GS / -SGS"; 2534 "FD-A452" -> "FD-A452-B"; 2526 "FD-A451, Exage
  Sport" -> "FD-A451-B, Exage Sport (front SIS)"; 6191 "SL-A453, Sport LX"
  -> "SL-A453-BCAI / SL-A453-FCAI, Sport LX (7-speed)"; 6180 "SL-A451" ->
  "SL-A451-FCAI, Exage Sport (front SIS)"; 7211 "BR-A450, Exage Sport" ->
  "BR-A450-49 / BR-A450-57, Exage Sport / Sport LX"; 3573 "FH-A450" ->
  "FH-A450-6/7, Exage Sport / Sport LX"; 3575 "HB-A450" -> "HB-A450-R /
  HB-A450-F"; 7204 "HB-M450" -> "HB-M450-F"; 7221 "BL-M450" -> "BL-M450 /
  BL-M450-B"; 7222 "BL-M350" -> "BL-M350 / BL-M351-B"; 3976 "PD-A450" ->
  "PD-A450-A / PD-A450-B"; 3106 "HP-A450" -> "HP-A450-A / HP-A450-B".
  Descriptions rewritten on 41 rows (measured weights kept).
- New (18 rows, 1989-1989): SL-A452-BCAI / FCAI (Sport LX 6-speed),
  FC-A350, FC-A250, FH-RM50, FD-M451, SL-M451-A / B, SL-M452, BR-M452
  U-brake, FH-M452 / HB-M451-F, CS-MT62, CN-MT62, BL-M451-A, SL-M351-A / B,
  and Exage Country RD-M250-GS / SGS, FD-M250, SL-M250, BL-M250, FC-M250 /
  BB-M250 (no Exage Country group exists; ungrouped).
- Merged/deleted: 4517 "Shimano RD-A350" (bare, 1987-88, Light Action
  group 141, `2A287D28-16E4-4B3F-9EB9-814FFE8490BC`, no links) -> 4514.
- Left at the time: 2457 bare "FD-A350", since [identified and dated](#fd-a350-identification--applied-and-validated-2026-11-22);
  1988-only rows not listed here (7213 BR-M451 U-brake, 7186
  SL-M450, 7184 FD-A450, 6179 SL-A450, 7185 FD-M450) stay ending 1988;
  3574 FH-A451 (1990).

## Shimano "Dealers' 1990 Product Manual" — printed 08.1989 (disraeligears.co.uk, 68 images)

- `data_source` 77. Source:
  https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual.html
  (images `shimano_-_dealers_1990_product_manual_{front_cover,
  inside_front_cover,contents,page_01..64,rear_cover}`; image page_NN =
  printed page NN). Rear cover "(c) Aug. 1989 by Shimano Industrial Co.,
  Ltd. 0889 Printed in Japan XBC IZM". 1990 model year, spec tables per
  group (Model No. / Specifications / Compatibility / Finish).
- First STI Rapidfire (ST-M090/091, M070/071, M060, M050, M020),
  Hyperglide (CS-HG90/70/50/20, CN-HG90/70/50, MF-HG20), Superglide
  chainrings, Super SLR dual-pivot (BR-1055, BR-A550, BR-A500), Dura-Ace
  8-speed (RD-7402, SL-7402, FH-7402-8 / FH-7403, CS-7400-8 / CS-7401). New
  groups 105 SC, RX100, Deore DX, Deore LX, Exage 500 / 400 / 300EX and
  500 / 400 / 300LX, 200GS. Gone vs 1988: 105 (1050), Santé, M730
  RD / FD / SL, MT60 (except FC-MT60-SG, PD-MT60 in DX), Light Action,
  Exage Sport / Mountain / Trail codes (PD-M450 / M350 continue in LX).
- year_from -> 1990 (velobase 1980 / NULL placeholders or 1991-92 starts):
  3562 FH-7403, 1208 CS-7401, 1205 CS-7400-8, 1414 CN-7401, 3527
  FH-1055 (now 1990-1993), 4532 / 6189 / 1007 / 446 / 3579 RX100, 3977
  PD-A550, 4493 / 4494 RD-M735, 2501 FD-M735, 5892 SP-M730, 1832 FC-A500,
  1807 FC-M550 (1990-1993), 2523 FD-M500, 4511 / 4512 RD-M300, 2521
  FD-M300, 1000 BR-A350, 441 BL-A351, 1195 CS-HG50, 6146 SL-BS50, 6193
  SL-SY20, 3561 (1985 -> 1990). All linked bikes are 1993 and still fit.
  976 BR-M453 year_from 1989 (from the merged 1005).
- year_to -> 1990: 6164, 6165, 7207, 7208, 7561, 1204, 7210, 7196, 7217,
  7189, 6127, 6128, 7188, 1809, 129, 975, 7199, 7200, 1404, 2459, 442.
- Retitled (old titles): 2511 "Shimano FD-7403, Dura-Ace 7400"; 6166
  "Shimano SL-7402, Dura-Ace 7400 (8sp)"; 992 "Shimano BR-7402, Dura-Ace
  7400"; 436 "Shimano BL-7402, Dura-Ace"; 1820 "Shimano FC-7402,
  Dura-Ace" (-> FC-7402 / FC-7402-SG); 3561 "Shimano FH-7402 / HB-7402,
  Dura-Ace 7400 (Uniglide Only)" (-> FH-7402-8); 1208 "Shimano CS-7401,
  Dura-Ace"; 1205 "Shimano CS-7400-8, Dura-Ace 7400 (Uniglide)"; 1414
  "Shimano CN-7401, Dura-Ace 7400"; 2467 "Shimano FD-1055, 105SC"; 6133
  "Shimano SL-1055, 105SC (7sp)"; 960 "Shimano BR-1055, 105SC" (->
  BR-1055-49, dual pivot); 961 "Shimano BR-1055, 105SC (Long version)"
  (-> BR-1055-57); 3527 "Shimano FH-1055 / HB-1055, 105SC"; 2531 / 6189 /
  1007 RX100 FD / SL / BR (variant codes added); 3977 "Shimano PD-A550,
  Light Action" (-> RX100, group 57); 6176 SL-A500; 138 "Shimano BB-A450,
  Exage Sport" (-> "/ Exage EX"); 2522 FD-A400; 6175 "Shimano SL-A400,
  Exage 300EX - 7sp SIS" (-> SL-A400-FCAI / BCAI, 400EX / 300EX); 1000
  "Shimano BR-A350, Exage Action" (-> -49 / -57, Exage Action / 400EX);
  441 "Shimano BL-A351 Exage Action"; 2520 FD-A300; 1001 "Shimano
  BR-A250, Exage Motion"; 442 "Shimano BL-A251 Exage Motion"; 4493 / 4494
  "RD-M735 SGS / SS" (-> -SGS / -SS); 984 / 983 BR-M733 / M732 (type
  added); 6359 "Shimano ST-M071, Deore DX" (-> ST-M070 / ST-M071, Rapidfire);
  4480 / 4481 "RD-M650, Deore DX (SGS) / (SS)"; 975 "Shimano BR-MT62, Deore
  II" (-> Deore II / Deore DX, group 95); 4483 / 4484 "RD-M550 GS / SGS";
  976 "Shimano BR-M453, Deore LX" (-> Deore LX / Exage LX (U-II)); 4511 /
  4512 "RD-M300 GS / SGS"; 1195 "Shimano CS-HG50"; 1202 "Shimano hg90,
  Deore XT M735 Series" (-> CS-HG90, Deore XT / 600 Ultegra); 6146
  "Shimano SL-BS50, 600 Ultegra" (-> SL-BS50 / SL-BS50-8, bar-end); 6193
  "Shimano SL-SY20 , Tourney" (stray space); 2459 "Shimano FD-AX50" (->
  FD-AX50 / FD-AX55); 7199 "PD-M450, Exage Mountain" (-> / 500LX); 7200
  "PD-M350, Exage Trail" (-> / 400LX / 300LX).
- Descriptions rewritten from the manual on about 85 rows (measured weights
  kept).
- New (56 rows, 1990-1990): FH-6401; CN-HG90; CS-HG70; CN-HG70; HP-R500;
  FD-A500, BR-A500, BL-A500, HB-RM50-F, CN-HG50; RD-A400, FC-A400; ST-M090 /
  M091; FC-M730-SG; HP-M735 / M737; BR-MT63; ST-M060, BR-M550, BB-M500,
  PD-M550; ST-M050 / BL-M050, RD-M500, FC-M500; RD-M400, FD-M400, BR-M351,
  FC-M400; BR-M250; 200GS (ST-M020, RD-M200, FD-M200, FD-M201, SL-M200 /
  M201, BR-M200, BL-M200, FC-M200 / M201, CS-HG20, HB-RA50, MF-HG20);
  individual RD-L554, RD-R552, RD-TY20, RD-TY10, FD-TY20, FD-TY25,
  FD-Z260-A, FD-Z261-A, FD-Z254, FD-Z255, CN-UG50, CN-UG30, SL-M301,
  SL-MS52, SL-MY20, SL-S452, SL-S460.
- Merged/deleted: 1211 "Shimano HG90, Ultegra" (Cassettes, 1990, group 59,
  `C73E1C23-CBBB-433B-8093-B74C035B09EF`) -> 1202; 1005 "Shimano BR-M453,
  mountain-LX" (1989, group 142, `52687280-2A5A-4D05-80E3-9F2A89EA126C`)
  -> 976. Neither had links or overrides.
- Left: 6182 "SL-A400, Light Action - non-index" (1980) not touched;
  425 BL-MT63 (velobase, not in manual); 1810 FC-M730 Biopace II kept
  apart from new FC-M730-SG; SL-S434-7 / -6 versions noted only in
  6128's original row (not rewritten); Dura-Ace Track page unchanged;
  out of scope tools TL-HG15 / RD10 / PD40 / FW30 / FC10 / CN20 / CT10 /
  FC30, SQ-M730, DF-M730, accessories.

### 1990 dealer manual remaining-range triage — 2026-11-23, read-only

This initial sample was superseded by the full-range reconciliation below.

The earlier pass above was substantial (about 85 descriptions rewritten and 56 rows added), but explicitly left the Dura-Ace Track page unchanged; it does not establish a full remaining-specification reconciliation. [Printed p.16](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_16.html) lists HP-7600 JIS press-race diameters of 30.0mm upper/lower cup and 27.0mm lower cone. Live 3103 gives English/French threads and 31mm stack but omits those JIS dimensions. The 1990 table calls the headset cups and cones stainless steel while 1992 p.46 describes bearing-steel cups and titanium-plated die-steel cones; verify and preserve source-specific differences rather than assuming equivalence. [Page 58](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_58.html) gives RD-TY10-GS/SS front differences of 20T/13T and maximum sprockets of 34T/30T; live 7607 records capacities of 34T/30T and 13T minimum but omits those separate figures, and has one bike link. These are sample checks, not a complete diff or a prediction of row or link gains. No database changes were made.

### 1990 dealer manual full-range reconciliation — applied 2026-11-23

Source 77, [Shimano Dealers' 1990 Product Manual](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual.html), model year 1990, printed August 1989. Visually inventoried road and track pp.9–34, MTB pp.35–56, individual components pp.57–60 and related compatibility pp.62–64; pp.1–8 feature material checked, p.61 tools/accessories out of scope. The earlier pass above remains substantial, and this is a remaining-range reconciliation.

Applied 37 updates (two retitles and associated search text) and one new brake lever; no deletes, date changes or bike-link writes. Readback verified every changed field and the new row's identity, provenance and category; rerunning all 38 statements affected zero rows. The retitled 2520 has three bike links and 6128 has five; their IDs, dates and overrides remain unchanged. Generator/live comparison remained identical to baseline across 118 catalogues and 24,829 specs: 24,814 unchanged and 15 pre-existing unrelated Huret Rival lost matches, zero gains or changed matches. Shimano near-duplicate scan found zero flagged pairs in 11,405 rows. No unlinked specs explicitly name the checked added or retitled models. The whole-database quality report found zero errors; review findings remain candidates.

P.52 separately names BL-M050 (brake lever, front single) alongside ST-M050; existing 7585 mentions it within a combined-shifter row. Added 12344 `Shimano BL-M050, Exage 500LX`, UUID `0af7117c-e6d3-11f1-a2df-02fea3763e8d`, brand 51/category 2/group 138, 1990–1990, source 77; description `Standalone front brake lever used with the ST-M050 Rapidfire system; SLR compatible, 22.2mm clamp.` The rear ST-M050's 305g weight was not copied. P.34 FD-A300-A has a cable stopper, so the existing B/F family title gains A; p.60 lists SL-S434-6/7 and 85g only for the seven-speed version, while earlier 72g is retained. P.16 gives HP-7600 JIS 30.0mm cup and 27.0mm crown-race diameters, and its stainless cups/cones differ from the 1992 description. P.58 RD-TY10 GS/SS is 34/30T maximum sprocket and 20/13T front difference.

Source discrepancies: CN-6130 p.58 appears as chain but the [1986 maker scan 21](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_21_main_image.jpg) depicts a separately coded Link-Lock; leave 1404 unchanged without an independent crosswalk. 1990 p.54 FC-M300 alloy rings versus 1992 p.32 steel rings are separately attributed. CN-HG70 p.44 and p.48 give 325g and 323g/114; CS-HG70 road group I is 286g p.24 and 325g p.28. CS-6400-6 spacer is 3.65mm p.20 and 3.7mm p.63; later 1991/1992 tables give 3.65mm. Do not infer absence, dates or a model generation from an omitted alternative. FH-M650 136mm QR OLD in an existing row conflicts with p.44 130/135mm; no change without inspecting the earlier source.

Exact previous descriptions, dates and provenance are retained below for restoration; retitled rows also record their prior title and search text:

- 139 (p.28, 1990–1992, source 82): Sealed RX100 bottom bracket set for FC-A550. 1991 RX100 table lists BB-A550 and BB-UN10 together and gives the BB set weight as 327g without distinguishing the two.
- 1204 (p.63, 1987–1991, source 82): Shimano CS-7400-7, Dura-Ace 7400 (Uniglide), Japan. 7-speed freehub cassette for FH-7400-7, champagne gold, 12-16T threaded top, 13-15T second, spline to 26T, 221g (12-21T) (Aug 1986, Dec 1987). 233g measured (13-21T).
- 1789 (p.20, 1988–1994, source 173): Shimano FC-6400-BP / FC-6400-SG, 600 Ultegra (LD double), Japan. Forged, sealed BB-6400, 165-175mm, 650g (42-52T, 170mm): BP Biopace 42 / 52-53T (Oct 1987); SG 53 / 52 x 42 and Biopace SG / HP 52 x 42 (Aug 1990).
- 1830 (p.34, 1990–1999, source 83): Shimano FC-A300-BP, Exage 300EX, Japan. Biopace double LD, narrow chain, 52 / 42T, 165 / 170mm, 720g (42-52T, 170mm) (Aug 1991), 860g (1990 manual); BB-A200 333g or BB-CS10 cartridge.
- 1831 (p.54, 1989–1992, source 83): Shimano FC-M300-SG, Exage 300LX, Japan. SG triple MD, CAD, narrow chain, steel rings, Biopace 48-38-28T, 170 / 175mm, 756g; BB-M500 339g (1990 manual, Aug 1990).
- 2520 (p.34, 1990–1999, source 277): title Shimano FD-A300-B / FD-A300-F, Exage 300EX; search text Shimano FD-A300-B FD-A300-F Exage 300EX; description: Band / Italian braze-on front derailleur, leading-action pantograph, compact, cable stopper, 14T capacity. 1996 band 28.0–28.6mm, 61–66° chainstay angle. Earlier maker 123g band; 130g measured.
- 3086 (p.24, 1990–1999, source 82): Sealed road headset, BC 1 x 24 or French M25 x 1, 32.7mm stack, 101g. 1991 maker describes alloy upper and lower cups, Cr-Mo races and stainless lower cone; a later record describes resin cups.
- 3091 (p.44, 1990–1993, source 77): Shimano HP-M650, Deore DX, Japan. Off-road sealed head parts, black, 121g, BC 1 x 24 or M25 x 1.0 (1990 manual).
- 3092 (p.44, 1990–1993, source 77): Shimano HP-M651, Deore DX (1 1/8"), Japan. Off-road sealed head parts for 1-1/8in steerer, BC 1-1/8 x 26, black, 149g (1990 manual).
- 3093 (p.39, 1990–1993, source 84): Shimano HP-M736, Deore XT, Japan. Off-road sealed head parts for 1-1/8in steerer, BC 1-1/8 x 26, black, 149g; HP-M735 1in 110g, HP-M737 1-1/4in 155g (1990 manual). 110g.
- 3103 (p.16, 1986–1997, source 83): Sealed track headset, alloy lock and upper cone, resin covers, bearing-steel cups, titanium-plated steel cones; BC 1 x 24 or French M25 x 1, 31mm stack. Maker 90g; 80g VeloBase.
- 3534 (p.20, 1988–1991, source 79): Shimano FH-6400-6/7 / HB-6400-F, 600 Ultegra, Japan. 6 / 7-speed SIS freehub, bolt-on, sealed, Unibalance, Borozon cones, 423g rear w/o sprockets, 647g with 7-sp 12-21T, front 212g, 126 / 100mm (Oct, Dec 1987). 342.5g avg; 630g pair measured.
- 4481 (p.44, 1990–1993, source 77): Shimano RD-M650-SS, Deore DX, Japan. STI 6 / 7-speed SIS rear, short cage, B-tension, 12-28T, 28T capacity, 257g (1990 manual).
- 4511 (p.54, 1990–1992, source 83): Shimano RD-M300-GS, Exage 300LX, Japan. STI 6 / 7-speed SIS rear, long cage, double Servo-Panta, cable saver arm, 12-30T, 36T capacity (1990 manual).
- 4512 (p.54, 1990–1992, source 83): Shimano RD-M300-SGS, Exage 300LX, Japan. STI 6 / 7-speed SIS rear, super long cage, double Servo-Panta, cable saver arm, chain retainer, 12-32T, 38T capacity, 319g (1990 manual).
- 6127 (p.60, 1987–1990, source 77): Shimano SL-MS55, MS series, Japan. SIS / friction handlebar thumb lever, light alloy and resin, 22.2mm, 203g pair; for RD-M531, RD-M730, RD-MT60 with MF-6208 / MF-Z012 (Dec 1986, new).
- 6128 (p.60, 1987–1990, source 77): title Shimano SL-S434-BCAI / SL-S434-FCAI, Light Action SIS; search text Shimano SL-S434-BCAI SL-S434-FCAI Light Action SIS; description: Shimano SL-S434-BCAI / SL-S434-FCAI, Light Action SIS, Japan. SIS / friction down-tube lever, band or Italian brazed-on A type, Light Action, 72g, 28.6mm; for RD-L523 / L525 / L532-SS, RD-6208, RD-1050, RD-M531 (Dec 1986, Dec 1987).
- 6144 (p.20, 1988–1992, source 83): Shimano SL-6400 (BCAI / FCAI / FCBI / FAI), 600 Ultegra SIS (6 / 7sp), Japan. 6 / 7-speed SIS / friction lever, Light Action, ball indent, sealed, 30 deg left-lever offset, 60g, 28.6mm; band A, braze-on A / top-mount B, M4.5 (Oct, Dec 1987).
- 6677 (p.15, 1986–1998, source 83): Aerodynamic anodized alloy stem, hexagon release, 22.2mm steerer; 1991 26mm bar clamp, 1996 25.4/26mm. Maker: 80-130mm (1986), 70-130mm (1991/1992); 252g/100mm, 260g/120mm (1991), 280g/100mm (1992/1994).
- 7188 (p.60, 1988–1990, source 48): Shimano SL-S441, Light Action SIS, Japan. SIS / friction handlebar lever, Light Action, light alloy, resin, steel, 141g, 22.2mm; for RD-L523-SS, RD-M531, RD-L541 (Dec 1987, new).
- 7189 (p.60, 1988–1990, source 48): Shimano SL-MS41, MS series, Japan. SIS handlebar thumb lever, light alloy, resin and steel, 182g pair; for RD-M531, RD-L541 with MF-Z012 / FH-1050 / FH-M730 / FH-MT60 (Dec 1987, new). 181g.
- 7567 (p.28, 1990–1998, source 83): 7-speed silver Hyperglide cassette, narrow chain. 1990 road J/I/H/E 286g, ATB E/G/F/K 325g; 1991/1996 road E/H/I/J/L/M. 1991 I: 286g with spacer (p37), 325g (p40); 1992 E: 325g with spacer. 105SC, RX100, Deore DX/LX.
- 7568 (p.44, 1990–1998, source 82): Narrow Hyperglide chain, bushingless, grey roller and black pin plates, chromed pins; 323-337g/114 links (1990); 325g/114 links (1991). For 105SC, RX100, Deore DX / LX.
- 7579 (p.39, 1990–1993, source 77): Shimano HP-M735 / HP-M737, Deore XT, Japan, 1990 manual: off-road sealed head parts, black: HP-M735 1in BC 1 x 24 or M25, 110g; HP-M737 1-1/4in BC 1-1/4 x 26, 155g
- 7586 (p.52, 1990–1992, source 77): Shimano RD-M500-SGS / RD-M500-GS, Exage 500LX, Japan, 1990 manual: STI 6 / 7-speed SIS rear, double Servo-Panta, Centeron pulley, cable saver arm, B-tension, chain retainer, 12-32 / 12-30T, 38 / 36T capacity, 329g (SGS)
- 7594 (p.56, 1990–1992, source 77): Shimano RD-M200-SGS / RD-M200-GS, 200GS, Japan, 1990 manual: STI 6 / 7-speed SIS rear, double Servo-Panta, Centeron pulley, B-tension, chain retainer, 12-32 / 12-30T, 38 / 36T capacity, 323g (SGS)
- 7604 (p.58, 1989–1990, source 77): Shimano RD-L554-SGS / RD-L554-GS / RD-L554-SS, Japan, 1990 manual: 6 and 7-speed SIS rear, UG / HG, double Servo-Panta, Centeron pulley, cable saver arm, B-tension, chain retainer, 38 / 36 / 28T capacity, 330 / 315 / 290g
- 7605 (p.58, 1989–1990, source 77): Shimano RD-R552-GS / RD-R552-SS, Japan, 1990 manual: 5, 6 and 7-speed SIS rear, UG / HG, sintered pulley bushing, B-tension, chain retainer (GS), 36 / 28T capacity, 315 / 290g
- 7606 (p.58, 1990–1994, source 82): 6-speed SIS rear, steel, sintered pulley bushing, 14T minimum. GS 20T front difference, 34T capacity, 341g; SS 13T front difference, 28T capacity, 317g. 1991 p.76 gives SS 24-28T with double or 24-32T with single, GS 28T.
- 7607 (p.58, 1986–1990, source 370): Shimano RD-TY10-GS / RD-TY10-SS, Tourney, Japan, 1990 manual: UG compatible rear, sintered pulley bushing, steel, 34 / 30T capacity, 13T min, 315 / 290g
- 7609 (p.58, 1990–1994, source 82): Steel band front derailleur, narrow chain, rigid chain guide, Trapease with cable stopper; 20T capacity (Biopace HP), 22T (round), 28-28.6mm band, 34-54mm stroke, 161g.
- 7610 (p.58, 1990–1990, source 77): Shimano FD-Z260-A, Japan, 1990 manual: steel front, narrow chain, rigid chain guide, new Trapease, 14T, 132g
- 7611 (p.58, 1990–1990, source 77): Shimano FD-Z261-A, Japan, 1990 manual: steel front, trailing-action pantograph, narrow chain, new Trapease, detachable cable stopper, 24T (Biopace HP) / 26T, 146g
- 7612 (p.58, 1989–1990, source 77): Shimano FD-Z254, Japan, 1990 manual: front, aluminium link, leading action, Light Action mechanism, wide chain, 14T, 125g
- 7613 (p.58, 1989–1990, source 77): Shimano FD-Z255, Japan, 1990 manual: front, aluminium link, trailing-action pantograph, wide chain, new Trapease, 24T (Biopace HP) / 26T, 130g
- 7619 (p.60, 1989–1991, source 77): Shimano SL-S452-7 / SL-S452-6 / SL-S452-5, Japan, 1990 manual: 5, 6 or 7-speed SIS stem lever, Light Action front, sealed, resin, 85g, 22.2mm; with RD-R552
- 10971 (p.63, 1987–1992, source 83): 6-speed Uniglide cassette for FH-6400-6 and FH-1051-6 freehubs, used with a UG chain. 1991/1992: 12-16T threaded, 14-34T splined sprockets, 3.65mm light-gray spacers; indexing uses a six-speed adaptor.

## Shimano "Bicycle System Components" 1991 dealer manual, European edition — printed 08.1990 (disraeligears.co.uk, 88 images)

- `data_source` 82, label "Shimano Bicycle System Components 1991, European
  edition (printed 08.1990)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91.html
  (front cover, introduction, contents, page_001..084 = printed pages 1-84,
  rear cover). Rear cover "(c) Aug. 1990 by Shimano Industrial Co., Ltd.
  0890 Printed in Germany XBC IZM", Shimano Europa GmbH plus European
  distributors: European edition, 1991 model year. Groups get individual
  spec pages for road (Dura-Ace, Track, Ultegra, 105SC) and XT / DX / LX;
  RX100, Exage EX / LX, Nexus, 200GS / 100GS and Tourney are spec tables.
- New for 1991 (manual's own lists, p14 / p48): ST-7400 Dual Control (first
  road STI), BR-7403-49 dual pivot, SL-BS50-8; BR-6403-49 / BL-6403 Super
  SLR, FC-6400-SG; PD-M737 SPD (+ SH-M100 shoe), ST-M092 Servo-Wave SLR
  Plus, BR-M734, CN-HG91; BR-M650 / M651 (DX); ST-M050-S 3-finger,
  BR-M352 short-frame rear (Exage LX); BL-M201 / BR-M201 (200GS); 100GS
  group (Europe only); Nexus derailleur road / city group (RD-E700,
  RD-E500-7, FC-E700 / R500, FH-R700 / R500 etc.; not the later hub-gear
  Nexus).
- Not seen vs the 1990 manual (left alone, regional edition): CS-HG20,
  HB-RA50, BL-M050, RD-L554, RD-R552 (only named in a note), RD-TY10,
  FD-Z260-A / Z261-A / Z254 / Z255, CN-UG50 / UG30, SL-M301, SL-S460,
  FD-AX50 / 55, FC-M730 Biopace.
- Catalogue misprints: 300EX table weight line says "SL-A250-FCAI" (lever
  is SL-A400); p48 calls ST-M060 three-finger (p64: 4-finger).
- New groups: `component_group` 312 "Nexus", 313 "100GS" (brand 51,
  1991-1991).
- year_to -> 1991 on 93 rows (all listed rows ending before 1991: Dura-Ace
  FD-7403, SL-7400 / 7401, BR-7402-49, CS-7400-6/7/8, FH-7400, FH-7402-8,
  HB-7400 rows, PD-7401, BB-7600, SS-7600; Ultegra FC-6400-BP, FH-6401,
  PD-6400 / 6401, SL-BS50; BL-1055, BR-1055; PD-A550; Exage EX; XT / DX /
  LX carry-overs; all Exage LX, 200GS and Tourney rows; HG chains /
  cassettes, CS-1000, HP-R500). 985 BR-M734 year_from 1993 -> 1991.
- Retitled (old titles): 993 "Shimano BR-7403 SLR-S, Dura-Ace"; 967
  "Shimano BR-6403, 600 Ultegra"; 418 "Shimano BL-6403, 600 Ultegra"; 6365
  "Shimano ST-7400, Dura-Ace 7400"; 3562 "Shimano FH-7403 / HB-7400,
  Dura-Ace 7400 (Hyperglide Rear)"; 7565 "Shimano FH-6401, 600 Ultegra
  (7-speed HG)"; 3527 "Shimano FH-1055 / HB-1055-F, 105SC"; 3579 "Shimano
  HB-A550 / FH-A550, RX100"; 3572 "Shimano FH-HG50, Exage 500EX"; 3542
  "Shimano FH-M650 / HB-M650, Deore DX"; 3545 "Shimano HB-M550, Deore LX";
  1789 "Shimano FC-6400-BP, 600 Ultegra (Biopace double, LD type)" (-> also
  FC-6400-SG); 1782 "Shimano FC-1055, 105SC"; 1838 "Shimano FC-A550,
  RX100"; 1832 "Shimano FC-A500, Exage 500EX"; 7576 "Shimano FC-A400,
  Exage 400EX"; 1807 "Shimano FC-M550, Deore LX" (BB now BB-M550); 7587 /
  7591 / 1831 FC-M500 / M400 / M300 (-> -SG); 7600 "Shimano FC-M200 /
  FC-M201, 200GS"; 1809 "Shimano FC-MT60, Deore MT60 Series"; 7577
  "Shimano ST-M090 / ST-M091, Deore XT Rapidfire" (+ ST-M092); 7585
  "Shimano ST-M050 / BL-M050, Exage 500LX Rapidfire" (-> ST-M050 /
  ST-M050-S); 7590 "Shimano BR-M351, Exage 400LX (cantilever)" (+ BR-M352);
  7598 "Shimano BR-M200, 200GS (cantilever)" (+ BR-M201); 7599 "Shimano
  BL-M200, 200GS" (+ BL-M201); 6183 "Shimano SL-M453, Mountain LX"; 7632
  "Shimano BL-M451-A, Mountain LX / Exage Mountain"; 7637 "Shimano
  BL-M250, Exage Country"; 7222 "Shimano BL-M350 / BL-M351-B, Exage
  Trail"; 426 "Shimano BL-MT62, Deore II (4-finger)"; 2520 "Shimano
  FD-A300-B / FD-A300-A, 300EX"; 7209 "Shimano MF-Z012, Z-Series".
  Descriptions rewritten on these plus 985, 129, 442.
- New (24 rows, 1991-1991): Nexus RD-E700, RD-E500-7, FD-E700-B / F,
  SL-E500-7, SL-E700-7, BR-E700 / R500 (+ -L), BL-E700-EM / NL / BL-R500,
  FC-E700 / R500 (W / S), FH-R700 / R500, PD-M400; 100GS RD-M100-GS,
  FD-M100-B, ST-M010, SL-M100, BR-M100, BL-M101, FC-M100-SG; BR-M650,
  BR-M651, SL-M300-B / C, BB-M550, BB-UN10 (no group), CN-HG91, PD-M737.
- Deleted: 1207 "Shimano CS-7400-8, Dura-Ace 7400 (Uniglide)" (Cassettes,
  1993-1994, velobase, `C0B6F642-AD17-4F0E-B30F-68FCC49751E3`), bare
  duplicate of 1205; 443 "Shimano BL-A251 & BL-A25, Exage Motion w/
  extension lever" (Brake Levers, 1989-1990, velobase,
  `FDE17763-A1AB-4E33-B0D2-52CB9CFA0C27`), merged into 442 (extension lever
  option noted). Neither had links or overrides.
- Left: 1790 FC-6400 (generic, linked); 1839 FC-A550 white, 1840 FC-A550-T;
  6355 ST-R500; 1810 FC-M730 Biopace; override at line 660 still picks 993
  BR-7403 from 1990 although the brake is 1991 (no 1990 bikes affected yet).
  Out of scope: shoes SH-M100 / R100 / T100, SH-CV10, SQ-M730, DF-M730,
  SM-CS50 / ST74 / SP55 / MT55, tools.

### 1991 European manual remaining-range triage — 2026-11-23, read-only

The earlier pass above concentrated on dates, identities and selected descriptions; it did not document a full description reconciliation for the complete manual. On [printed p.64](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_64.html), FD-M550 2491 lists clamp diameters 28.0–28.6, 30.0, 31.8 and 34.9mm, and mentions a pull-top type; its live description lacks those particulars and has three bike-spec links. The page calls RD-M550-GS a long cage, but its capacity section calls the 30T-capacity / 30T-maximum version “short cage”; current 4483 says GS has 36T capacity from the 1990 manual. Resolve that internal nomenclature ambiguity and compare the earlier source before proposing any change. The page lists the SGS 4484 at 38T capacity and 32T maximum, consistent with its existing description; it has four bike links. Printed p.65's SL-M453-A 6183, BR-M550 7582 and BR-M453 976 are already described substantially in the database. This sample supports a full review, not an estimate of new rows or links; no database changes were made.

### 1991 European manual full-range reconciliation — applied and validated 2026-11-23

- Source 82, [European dealer manual](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91.html), printed August 1990 for 1991. Reviewed road and track pp.13–40, Exage EX and Nexus pp.41–46, XT/DX/LX pp.47–68, Exage LX, GS and Tourney pp.69–76, the SG and compatibility charts pp.9–12, SPD pp.77–78 and footwear/tools pp.79–84. Shoes, cable guides, small parts and tools have no applicable component category.
- Applied 53 existing-record updates and retagged them to source 82: 53 descriptions, including a retitle/search-text update of 7617 to include the explicitly listed SL-MS52-7, and CS-6400-6 10971 `year_to` 1988 → 1991 because p.31 lists the six-speed version in the product range. The old 7617 title was `Shimano SL-MS52 / SL-MS52-6`; its search text is now `Shimano SL-MS52 SL-MS52-6 SL-MS52-7`. The 1987–88 bike overrides remain within the cassette's extended range; 10971 retains two existing links and 7617 none. No inserts, deletes or bike links were changed. Exact previous descriptions, dates and sources are recorded below for restoration.
- BR-7403 993 previously stated BL-7402, but p.19 specifies ST-7400 and SLR cable for the 1991 pairing. CS-HG90 1202 is 286g with spacer on p.31 and 325g with spacer on p.54, both labelled group I; CS-HG70 7567 similarly prints 286g on p.37 and 325g on p.40. Retain the discrepancies with page-specific context. CS-7400-6 7561's threaded range differs between pp.11 and 22; both are represented. HP-1055 3086 retains the prior resin-cup claim alongside the 1991 alloy-cup listing rather than deciding the conflict.
- RD-M550 4483's 1991 GS/short-cage capacity is internally ambiguous, and FC-M200/FC-M201 7600 has conflicting type labels versus material/weight columns on p.74; neither is silently corrected. FD-M550/FD-M650 pull-top references are family-level wording and do not identify the later top-pull suffix. The 1991 p.40 327g BB figure is shared between BB-A550 and BB-UN10, so does not establish which unit it weighs. MF-HG20 appears explicitly on pp.12 and 74 and is already covered by 7603.
- Validation: all 53 updated rows matched the intended descriptions, dates, source, titles, search texts and UUIDs on readback. A repeat SQL load changed zero rows. Shimano's near-duplicate report returned zero pairs. The generator/live comparison remained at no gains or changed matches and 15 pre-existing unrelated Huret Rival proposed losses. Searches for the clarified MS52 and 6400-6 codes found no matching raw bike specifications to link. No bike links were changed.

#### Previous values for the 1991 reconciliation

These are the restoration values captured before application.

- 124 (1990–1992, source 83): Shimano BB-1055, 105SC, Japan. Cup-and-cone bottom bracket for FC-1055, successor to BB-1050; JIS square taper steel spindle 68-W-113 (115mm Italian), English or Italian, 1/4in x 11 balls; 304g actual (velobase).
- 130 (1987–1991, source 75): Shimano BB-M730, Deore XT, Japan. Bottom bracket parts for FC-M730, sealed, 310g, 68-T-117.5 (D-3A), 68-T-122.5 (D-3NL), 70-T-117.5 (D-5A) (Dec 1986, new).
- 132 (1985–1992, source 72): Shimano BB-7400, Dura-Ace, Japan. Sealed bottom bracket set for FC-7400, 314g, 68-W-112 or 70-W-113, English, French or Italian cups (Jan 1985). 309.5g avg measured.
- 138 (1988–1992, source 77): Shimano BB-A450, Exage Sport / Exage EX, Japan. Sealed bottom bracket set, 113mm axle; for FC-A450 (1988) and FC-A500 / A400 / A300 (Exage 500 / 400 / 300EX), 333g (1990 manual). 339g.
- 139 (1990–1992, source 1): Shimano BB-A550, RX100, Japan, 327 grams
- 441 (1989–1994, source 78): Shimano BL-A351, Exage Action / 400EX (aero), Japan. SLR aero lever, 23.8-24.2mm, stroke 88, black or white cover, 302g pair (1990 manual). 320g.
- 985 (1991–1993, source 84): Shimano BR-M734 / BR-M734-M, Deore XT, Japan. Super low-profile cantilever, SLR Plus, easy cable mount, spring tension adjuster, internal spring, buff alloy, 172g pair (Aug 1990); 344g F & R; -M M-System version with M-System shoes (Jul 1992).
- 993 (1991–1996, source 82): Shimano BR-7403-49, Dura-Ace (dual pivot), Japan. Short 49 dual-pivot caliper, new for 1991, Super SLR, used with BL-7402, forged alloy, 432g (F & R) (Aug 1990).
- 1195 (1990–1999, source 277): 7-speed Hyperglide cassette, narrow chain, brown with silver low gear. 1990 road groups J/I/H/E and ATB G/F/K, 268–325g; 1996 road groups E/H/I/J/L/M. 263g average measured.
- 1199 (1988–1992, source 79): Shimano CS-6400-7, 600 Ultegra (7sp), Japan. 7-speed freehub cassette, 12-16T threaded, 13T second, 14-34T spline, spacers 3.30 / 3.1mm dark gray (6-sp 3.65mm light gray), 233g (12-21T) (Oct, Dec 1987). 255g measured (12-24T).
- 1202 (1990–1994, source 77): Shimano CS-HG90, Deore XT / 600 Ultegra (7-speed HG), Japan. 7-speed Hyperglide cassette, chrome plated, narrow chain, road groups J / I / H / E 286g, ATB groups E / G / F / K 325g (1990 manual).
- 1208 (1990–1996, source 277): 8-speed Hyperglide cassette, champagne gold, narrow chain; S 12–21, T 13–23, U 12–23, V 13–26, W 12–25T. Maker S group 255g with spacer (1990), 258g (1996).
- 1414 (1990–1996, source 173): Narrow Hyperglide 8-speed chain, 1/2 x 3/32in, silver roller and pin plates; bushingless design, reinforced connecting pins; for CS-7401.
- 1809 (1988–1993, source 84): Shimano FC-MT60 / FC-MT60-SG / FC-MT60-A, Deore / Deore DX, Japan. Triple MD: Biopace 26-36-46T 750g (Dec 1987); SG 48-38-28 / 46-36-26T 740g, BB-MT60 (Aug 1990); -A SG-X for Dual SIS, 46-36-26T (Jul 1992). 754.1g (Spec).
- 1823 (1986–1997, source 275): Track crank, high-tech grey anodized ring, Ni-Cr-Mo axle, 1/8 or 3/32in, 165-175mm, 605g (48T, 170mm). BB-7600; 1997 BB-7610. Rings: 46-52T (42-45/53-54T option) in 1986; 44-55T in 1994 and 1997.
- 2487 (1990–1993, source 77): Shimano FD-M650, Deore DX, Japan. STI and SG compatible front, trailing-action pantograph, new Trapease, 24T (Biopace HP) / 26T, 117g (band) (1990 manual). 118g measured.
- 2491 (1990–1992, source 77): Shimano FD-M550, Deore LX, Japan. STI and SG compatible front, trailing-action pantograph, new Trapease, 24T (Biopace HP) / 26T, band or EC clamp, 119g (1990 manual). 123.5g avg.
- 2521 (1990–1992, source 83): Shimano FD-M300, Exage 300LX, Japan. STI and SG compatible front, trailing-action pantograph, new Trapease, sealed, 24T (Biopace HP) / 26T, 135g (1990 manual).
- 2523 (1990–1992, source 83): Shimano FD-M500, Exage 500LX, Japan. STI and SG compatible front, trailing-action pantograph, new Trapease, sealed, 24T (Biopace HP) / 26T, 118g (1990 manual).
- 3086 (1990–1999, source 277): Road headset, sealed, anodized locknut, resin upper and lower cups, BC 1 x 24, 32.7mm stack height, 101g.
- 3528 (1990–1992, source 77): Shimano FH-HG20, 200GS, Japan. FH-HG20-Q/N 7-speed Hyperglide freehub, STI, QR or nut, 126 / 130mm, 425g with QR, 36h (1990 manual). 440g measured.
- 3561 (1989–1992, source 83): Shimano FH-7402-8, Dura-Ace (8-speed), Japan. 8-speed SIS freehub, lip-type seal, 130mm OLD, 141mm axle, 439g with QR, 28-36h; FH-7400-6/7 is the 6 / 7-speed version, 126.5mm (1990 manual). 682g pair measured (234 / 448g).
- 3958 (1988–1993, source 84): Shimano PD-6400, 600 Ultegra, Japan. Aero wedge design, 5 deg more road clearance, positive-grip cleat, cartridge axle, alloy body, Cr-Mo axle, 410g pair with L toe clip, M / L / LL (Oct, Dec 1987). 478g.
- 3964 (1990–1993, source 77): Shimano PD-M650, Deore DX, Japan. Super low-profile ATB pedal, 32 deg clearance, contact seal, 2-screw toe clip, alloy body, steel plate, 385g pair with clip (1990 manual).
- 3965 (1987–1993, source 84): Shimano PD-MT60 / PD-MT61, Deore, Japan. Low-profile ATB pedal, parallelogram (MT60) or compact (MT61 comp), contact seal, toe clip / reflector attachable, alloy body, steel cage, Cr-Mo axle, 495 / 442g pair (Dec 1987, Aug 1988). 480g.
- 3977 (1990–1997, source 275): Road pedal, cartridge axle, aero, sealed, barrel-finish alloy body, resin clip. Road clearance 34 degrees earlier, 32 degrees in 1997. 400g pair with L clip; also Exage 500EX 407g. 366g measured.
- 4513 (1990–1994, source 77): Shimano RD-A500, Exage 500EX, Japan. 6 and 7-speed SIS rear, double Servo-Panta, sintered bushing, sealed link pivots, B-tension, 12-28T, 28T capacity, 279g (1990 manual). 275g measured.
- 5893 (1986–1997, source 277): Round tube A-type aero seatpost, hexagon release, 224g (26.8mm); 1996: 205mm long, 25/25.8/26.4/26.6/26.8/27/27.2/27.4mm. Semi-oval B type is SP-7400-B. 261g (Velobase).
- 5894 (1988–1997, source 173): Semi-oval aluminium seatpost, 205mm; 25.0/25.8/26.0/26.2/26.4/26.6/26.8/27.0/27.2/27.4mm. Maker weights 244g (1994), 224g (1995); earlier record 261g.
- 6146 (1990–1997, source 275): Shimano SL-BS50 / SL-BS50-7 / SL-BS50-8, bar-end, Japan. SIS / friction bar-end levers, Light Action, sealed, 19.0-22.0mm: SL-BS50 6 / 7-speed 183g (Ultegra), SL-BS50-8 Dura-Ace (Aug 1990), SL-BS50-7 105SC (Jul 1992).
- 6156 (1989–1993, source 84): Shimano SL-MT62, Deore II, Japan
- 6677 (1986–1998, source 277): Aerodynamic anodized alloy stem, hexagon release, 22.2mm steerer; 1996 bar clamp 25.4/26.0mm. Maker 1986: 80–130mm, 252g (100mm), 260g (120mm); 1994: 70–130mm, 280g (100mm).
- 7561 (1988–1991, source 76): Shimano CS-7400-6, Dura-Ace (6sp), Japan, 6-speed freehub cassette for FH-7400-6, champagne gold, 12-16T threaded top, 13T second with built-in spacer, spline sprockets
- 7567 (1990–1998, source 277): 7-speed Hyperglide cassette, silver, narrow chain; 1990 road groups J/I/H/E 286g, ATB E/G/F/K 325g. 1996 road groups E/H/I/J/L/M; 105SC, RX100, Deore DX/LX.
- 7568 (1990–1998, source 365): Shimano CN-HG70, Hyperglide chain, Japan, 1990 manual: narrow Hyperglide chain, bushingless, gray roller and black pin plates, chromed pins, 323-337g (114 links); 105SC, RX100, Deore DX / LX
- 7569 (1990–1995, source 174): Sealed road headset, BC 1 x 24, 33.5mm stack, steel locknut with stem seal, composite cups and upper cone, steel lower cone; white, silver or black, 121g. RX100, Exage EX/LX, Deore LX and 200GS.
- 7570 (1990–1992, source 77): Shimano FD-A500-B / FD-A500-F, Exage 500EX, Japan, 1990 manual: band / Italian front, leading-action pantograph, compact, 14T, 115g (band)
- 7575 (1990–1992, source 77): Shimano RD-A400, Exage 400EX, Japan, 1990 manual: 6 and 7-speed SIS rear, double Servo-Panta, Centeron pulley, B-tension, double spoke barrier, 12-28T, 28T capacity, 278g
- 7578 (1990–1993, source 77): Shimano FC-M730-SG / FC-M730-A, Deore XT, Japan. SG triple MD, narrow chain, 48-38-28 / 46-36-26T Biopace SG or round, 165-180mm, 730g (1990 manual); FC-M730-A SG-X triple for Dual SIS, 48-36-26 / 46-36-26T (Jul 1992).
- 7582 (1990–1991, source 77): Shimano BR-M550, Deore LX (cantilever), Japan, 1990 manual: STI / SLR compatible cantilever, rigid computer-designed shape, sealed internal spring, spring tension adjuster, 216g pair
- 7584 (1990–1994, source 173): Shimano PD-M550, Deore LX, Japan, 1990 manual: super low-profile parallelogram ATB pedal, 31 deg clearance, resin body, steel plate, 2-screw toe clip, 326g pair
- 7588 (1990–1992, source 77): Shimano RD-M400-SGS / RD-M400-GS / RD-M400-SS, Exage 400LX, Japan, 1990 manual: STI 6 / 7-speed SIS rear, double Servo-Panta, Centeron pulley, cable saver arm, B-tension, super long 38T / long 36T / short 28T capacity, 330 / 318g
- 7589 (1990–1992, source 77): Shimano FD-M400, Exage 400LX, Japan, 1990 manual: STI and SG compatible front, trailing-action pantograph, new Trapease, band or EC clamp, 24T (Biopace HP) / 26T, 132g
- 7597 (1990–1992, source 77): Shimano SL-M200 / SL-M201, 200GS, Japan, 1990 manual: thumb shifter, 6-speed (SL-M200) or 7-speed (SL-M201) SIS, sealed, triple compatible, steel and resin, 154g, 22.2mm
- 7606 (1990–1994, source 173): Shimano RD-TY20-GS / RD-TY20-SS, Tourney, Japan, 1990 manual: 6-speed SIS rear, HG compatible, sintered pulley bushing, steel, 34 / 28T capacity, 14T min, 341 / 317g
- 7608 (1990–1993, source 77): Shimano FD-TY20, Tourney, Japan, 1990 manual: steel front, narrow chain, rigid chain guide, Trapease, 14T, 154g
- 7609 (1990–1994, source 173): Shimano FD-TY25, Tourney, Japan, 1990 manual: steel front, narrow chain, Trapease with cable stopper, 20T (Biopace HP) / 22T (round), 161g
- 7617 (1989–1991, source 77, title Shimano SL-MS52 / SL-MS52-6): Shimano SL-MS52 / SL-MS52-6, Japan, 1990 manual: 5-speed (MS52) or 6-speed (MS52-6) SIS thumb lever, sealed, steel and resin, 120g, 22.2mm
- 7645 (1991–1991, source 82): Shimano FD-E700-B / FD-E700-F, Nexus, Japan, band / Italian type front, leading action, rigid chain guide, cable stopper, narrow chain, 14T, 128g (band)
- 7650 (1991–1991, source 82): Shimano FC-E700-W / FC-E700-S / FC-R500-W / FC-R500-S, Nexus, Japan, double 44 / 32T (W) or single 44T (S), flat-surface chainguard, E700 alloy special pitch, R500 steel rivet type, 165 / 170mm, 790g (FC-E700-W); BB-UN10 333g
- 7653 (1991–1992, source 82): Shimano RD-M100-GS, 100GS, Japan, 6 / 7-speed SIS long cage, steel and resin, double Servo-Panta, Centeron pulley, chain retainer, 12-30T, 36T capacity; Europe only
- 7664 (1991–1991, source 82): Shimano BB-UN10, Japan, sealed cartridge bottom bracket, DH spindle 115mm, for FC-A550, FC-A500, FC-A400 and Nexus FC-E700 / FC-R500, 333g with BB-A450
- 10971 (1987–1988, source 373): 6-speed Uniglide cassette for FH-6400-6 and FH-1051-6 freehubs, used with a UG chain. Listed alongside the seven-speed CS-6400-7; SL-BS50 indexing uses a six-speed adaptor.

## 1991 German component brochure — BL-6401 date reconciliation

Applied and validated 2026-11-21, `data_source` 510. The road
specification chart of the German 1991 component brochure lists the
BL-6401 aero lever with the Shimano 600 Ultegra BR-6400 side-pull.
This is a separate publication from the European dealer manual (source 82).
The chart supports 1991 availability for component **416**, extending
1988–1990 to 1988–1991 and superseding source 79 for the date correction.
The Bianchi US Virata catalogue calls its levers Ultegra aero and does
not print the model code. [German brochure](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf)

## Shimano "'92 Shimano Bicycle System Component — Dealers' Product Manual", English (GB) — printed 08.1991 (disraeligears.co.uk, 108 images)

- `data_source` 83, label "Shimano Bicycle System Component 1992 Dealers
  Product Manual, European edition (printed 08.1991)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_92.html
  (front cover, inside front cover = new products, contents, page_001..104
  = printed pages, rear cover). Rear cover "(c) Aug. 1991 Shimano Inc. 0891
  Printed in Germany", Shimano Europa + European distributors: 1992 model
  year. XT / DX / LX / Dura-Ace / Ultegra / 105SC have spec pages; Exage
  LX, GS, RX100, Exage EX, CX and Youth are tables.
- New for 1992: XTR M900 group; 600 Ultegra STI 8-speed (ST-6400,
  FH-6402-HG, RD-6401, FD-6401, SL-6401-FCAI, SL-BS64-8, CS-HG90-8,
  PD-6402); 70GS; Exage 500CX / 200CX hybrid; Youth Package; Rapidfire
  Plus (ST-M900-8, ST-M095); top-pull FD-M901 / M736 / M651 / M301;
  cartridge BBs BB-UN90 / UN70 / UN50 / CS20 / CS10; SPD PD-M525 and
  PD-A525; SP-M650; HP-R501; BR-C510-B; BR-M501 / M502; RX100 triple
  (RD-A550-GS, FD-A553-GS, SL-A550-T, FC-A550-T); FC-M202 / M102;
  FH-7463-HG; FC-A300-BP; BB-A200 / BB-M200.
- Not seen vs 1991 (left at year_to 1991): Dura-Ace SL-7400 6sp,
  CS-7400-6/7/8 Uniglide, MF-7400, HB-7400-R freewheel hub, BR-7402-49;
  ST-M091; BR-M732; BB-M730 / BB-MT60; ST-M050 4-finger, BR-M454,
  BR-M550, BR-M250, BL-M451-A, BL-M350-B, BL-M250-C, SL-M453, SL-M300-B /
  C, BB-M500; FD-M200-B, FC-M200 / M201, FC-M100-SG; FH-6400-6/7; all
  Nexus and Tourney (FD-TY20 only as Youth FD-TY20-S); BB-UN10, BB-A450,
  CS-1000.
- New groups: 314 "70GS", 315 "Exage 500CX", 316 "200CX", 317 "Youth
  Package" (brand 51, 1992).
- year_to -> 1992 on 82 rows (all re-listed rows ending 1991, plus 7614
  CN-UG50 from 1990 and 7628 BR-M452 from 1989). 1848 FC-M900 (velobase
  1990-1990) and 3581 FH-M900 (NULL) -> 1992-1992; 3951 PD-A525 year_from
  1993 -> 1992; 3563 FH-7463 year_to 1990 -> 1992.
- Retitled (old titles): 2540 "Shimano FC-M901, XTR M900" (Front
  Derailleurs row; -> FD-M901 top-pull); 142 "Shimano BB UN-90"; 3108
  "Shimano HP-M900, XTR M900"; 6358 "Shimano ST-6400, 600EX Ultegra"; 3960
  "Shimano PD-6402, 600EX Ultegra"; 6145 "Shimano SL-6401, 600 Ultegra
  (8sp)"; 3535 "Shimano FH-6402, 600 Ultegra"; 2479 "Shimano FD-6401, 600
  Ultegra"; 3563 "Shimano FH-7463, Dura-Ace 7400"; 2532 "Shimano FD-A553,
  RX100"; 4532 "Shimano RD-A550, RX100"; 1830 "Shimano FC-A300, 300EX";
  6362 "Shimano ST-M095, Deore XT M735 Series"; 2502 "Shimano FD-M736,
  Deore XT"; 2489 "Shimano FD-M651, Deore DX"; 7581 "Shimano ST-M060, Deore
  LX Rapidfire"; 7599 "Shimano BL-M200 / BL-M201, 200GS"; 7628 "Shimano
  BR-M452, Exage Mountain (U-brake)". Descriptions also rewritten on 2541,
  1018, 1848, 3581, 3582, 4542, 4467, 1840, 6189, 3951.
- New (38 rows, 1992-1992): ST-M900-8, CS-M900-8, SP-M900; SL-BS64-8,
  CS-HG90-8; BB-UN70, SP-M650, BB-UN50, PD-M525; HP-R501, BB-CS20, BB-CS10,
  BB-A200 (no group); BR-M501 / M502, FD-M301; FC-M202-SG / CG, BB-M200,
  FC-M102-SG / CG; 70GS RD-TY70, FD-TY70-B, ST-M007 / -W, SL-TY70, BR-TY70,
  BL-TY70 / -S, FC-TY70; 500CX RD-M500-C-SGS, FD-M500-C, ST-M050-C, BR-C510
  / C510-B, FC-M500-C-SG; 200CX RD-M200-C-SGS, FD-M202-C, ST-M020-C,
  BR-C200 / C200-B, BL-M201-C, FC-M202-C; Youth FD-TY20-S, FC-M100-W.
- No deletes. Left: 1416 CN-M981 XTR (later era).
- Links fixed: overrides 'shimano xtr top pull dual sis' 2541 -> 2540
  FD-M901 and 'shimano deore dx top pull dual sis' 2487 -> 2489 FD-M651
  (top-pull versions); bike_spec 1611 and 1628 (both 1993) repointed.
  Out of scope: shoes SH-R200 / R110 / T110 / M200 / M100 / M050 / M030 /
  A100, SM-SH24 / SH50 / SH55, SM-PD20 / PD30, SQ-M900 / M730, DF-M730,
  SM-SP / MT cable guides, FE-SF25, tools.

### 1992 dealer manual remaining-range triage — 2026-11-23, read-only

This initial sample was superseded by the full-range reconciliation below.

The earlier 1992 pass above addressed dates, identities and selected descriptions; it does not document a full remaining-range specification pass. Sampled [p.4](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_92_page_004_main_image.jpg) states BR-M900 XTR 340g per pair, whereas live 1018 says 140g per pair and has two bike-spec links. Check the earlier and later maker sources and weight basis before rewriting. [Page 6](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_92_page_006_main_image.jpg) gives CN-7401 325g for 114 links; live 1414 has no weight and three links. [Page 25](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_component_-_92_page_025_main_image.jpg) describes RD-M550-GS as long cage, 30T maximum and 36T capacity, consistent with the earlier 1990 specification in 4483; its SGS has 38T capacity, consistent with 4484, which has four links. This later 1992 evidence supports the 36T reading but does not establish the cause of the inconsistent cage wording in the 1991 page. No DB changes; this is a sample, not a complete reconciliation or a prediction of new links.

### 1992 European manual full-range reconciliation — applied 2026-11-23

Source 83, [1992 European dealer manual](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_92.html), printed August 1991. All product group pages 1–72 and feature, footwear and tools pages 73–104 were reviewed. Shoes, cleats, reflectors, seat clamps, chain deflector, frame fittings, cable guides and tools have no applicable component category. PD-A525 on p.99 is already represented by 3951. HB-M900-F maps to 3582; CS-HG90-7 maps to 1202.

Applied 28 existing-row updates with source 83, including one year extension; no insertions, deletes or link edits. Readback verified the descriptions, dates, source, category, group, identity and search text on all 28; rerunning the guarded SQL affected zero rows. Shimano near and parenthetical duplicate scans found no flagged pairs among 11,404 rows. The bike generator/live comparison after application matched the baseline across 118 catalogues and 24,829 specs: 24,814 unchanged and 15 pre-existing unrelated Huret Rival losses, with no gains or changed links. No unlinked bicycle specs explicitly name the checked affected models. Whole-database quality report found zero errors; its review findings remain candidates.

Key evidence: p.4 BR-M900 is 340g per pair, correcting 1018’s 140g attributed to this same August 1991 manual; FC-M900 already has an SG-X middle ring. P.10 distinguishes FD-M735 normal band from FD-M736 top pull. P.25 gives RD-M550-GS/SGS 36/38T total capacities and 20T front difference. P.53 lists CS-6400-6 and -7, extending 10971 through 1992; this supersedes the earlier attestation bound ending in 1991, without asserting a production end. P.70 identifies FC-M202-C crank arms as alloy rather than steel. No year_from is moved later.

Source discrepancies retained: FH-HG20 axle p.34 versus p.35; BB-CS10 D-NL spindle p.70 versus pp.34–36; RX100 CN-HG50 photo p.61 versus CN-HG70 table p.62; BB-UN90 113mm shell fitments p.4 versus p.88; SL-A400-FCAI 71g p.65 versus 76g p.66. SP-6400-A existing 284g is not overwritten: p.54 assigns 284g to B, without resolving the A value’s original evidence. FC-6400-SG 1789/1790 overlap, but 1789 also covers the Biopace variant and both have bike overrides; combined rear/front hub 3534 and front hub 9712 overlap, but 3534 also represents the rear. No merge is inferred from this catalogue alone.

Exact pre-change descriptions, years and sources below support restoration. No titles or search text changed:

- 125 (1988–1992, source 79): Shimano BB-6400, 600 Ultegra, Japan. Sealed bottom bracket set for FC-6400, 11-ball retainers, 308g, 68-W-113 / 70-W-115, English, French or Italian cups (Oct, Dec 1987). 293g.
- 436 (1989–1999, source 353): Shimano BL-7402, Dura-Ace (aero), Japan. SLR aero brake lever, 23.8 / 24.2mm, lever stroke 88, alloy lever, chrome bracket, 240g pair (1990 manual).
- 967 (1991–1997, source 82): Shimano BR-6403-49, 600 Ultegra (dual pivot), Japan. Short 49 dual-pivot caliper, new for 1991, Super SLR, thrust bearing Y-arm, coated washer C-arm, click and eccentric QR, set with BL-6403, 424g (F & R) (Aug 1990). 403g.
- 1018 (1992–1997, source 275): Shimano BR-M900, XTR M900, Japan. Cantilever F / R, SLR Plus, new low-profile brake pad, improved return spring tension, easy shoe adjust, internal spring, cold-forged alloy titanium color, set with ST-M900, 140g pair (Aug 1991).
- 1208 (1990–1996, source 82): 8-speed Hyperglide cassette, champagne gold, narrow chain. 1991 groups S 12–21T, T 13–23T, U 12–23T; later also V 13–26 and W 12–25T. Maker S group with spacer 255g (1990/1991), 258g (1996).
- 1414 (1990–1996, source 82): Narrow Hyperglide chain, 1/2 x 3/32in, silver roller and pin plates, bushingless design, reinforced connecting pins; boron-finished link pins. For CS-7401 8-speed.
- 1820 (1988–1993, source 81): Shimano FC-7402 / FC-7402-BP / FC-7402-SG, Dura-Ace, Japan. LD double, CAD, sealed BB, narrow chain: round 39-47 / 48-56T, Biopace 42 / 52-53T, 165-180mm, 643g, BB-7400 292g (Aug 1988); SG Superglide 52 / 53 x 42 / 39T (1990 manual).
- 1838 (1989–1999, source 82): Shimano FC-A550-SG / FC-A550-BP, RX100, Japan. SG or Biopace double LD, narrow chain, Biopace SG 52 x 42 or SG 53 / 52 x 42T, 165 / 170mm, 700g (42-52T, 170mm); BB-A550 / BB-UN10 327g (1990 manual, Aug 1990).
- 1848 (1992–1994, source 173): Shimano FC-M900 / FC-M900-A, XTR M900 (SG-X triple), Japan. SHD triple MD, Cap-Less arm, cold-forged: FC-M900 (Aug 1991); FC-M900-A SG-X middle ring for Dual SIS (Jul 1992); 46-36-26 / 46-36-24T, 165-180mm, 680g; BB-UN90 / UN91.
- 2501 (1990–1993, source 77): Shimano FD-M735, Deore XT, Japan. STI and SG compatible top-pull front, trailing-action pantograph, new Trapease, 24T (Biopace HP) / 26T (round), band 28.0-28.6 or EC 31.8 / 34.9mm, 116g (1990 manual). 127g.
- 2511 (1990–1993, source 84): Shimano FD-7403-B / FD-7403-F, Dura-Ace, Japan. Band / Italian brazed-on front, SG compatible, narrow chain, chain-release dish-out, Helicoil, 15T, 93g (band), 2-position spring tension (1990 manual). 105g measured.
- 2532 (1992–1998, source 174): RX100 triple front derailleur, SG compatible, leading-action pantograph, rigid guide, compact; band 28.0-28.6mm, 26T capacity, 63-66 deg chainstay angle, aluminium band and outer link, chrome-plated steel cage, 121g.
- 3103 (1986–1997, source 275): Shimano HP-7600, Dura-Ace 7600, Japan. Track head parts, composite: alloy lock and cone nuts, high-impact resin covers, bearing steel cones, titanium CVD finish, 90g (Jan 1986). 80g (velobase).
- 4483 (1990–1992, source 77): Shimano RD-M550-GS, Deore LX, Japan. STI 6 / 7-speed SIS rear, long cage, double Servo-Panta, Centeron pulley, sealed pivot, B-tension, 12-30T, 36T capacity (1990 manual). 321g measured.
- 4484 (1990–1992, source 77): Shimano RD-M550-SGS, Deore LX, Japan. STI 6 / 7-speed SIS rear, super long cage, double Servo-Panta, Centeron pulley, B-tension, chain retainer, 12-32T, 38T capacity, 320g (1990 manual). 321g measured.
- 4505 (1989–1996, source 81): Shimano RD-7402, Dura-Ace (8sp), Japan. Integrated-8 SIS, 6 / 7 / 8-speed, double Servo-Panta, Centeron and ceramic pulleys, 3-step return spring, sealed pivots, B-tension, 12-26T, 26T capacity: 205g (Aug 1988, new), 209g (1990). 207g avg.
- 4542 (1992–1994, source 83): Shimano RD-M900, XTR M900, Japan. Middle cage 8-speed SIS rear, improved link efficiency, ceramic bushing Centeron guide pulley, cartridge bearing tension pulley, adjustable return spring, 12-32T, 33T capacity, 230g (Aug 1991). 230g avg.
- 6365 (1991–1996, source 173): First road STI brake/shift lever, new for 1991, 8-speed SIS, SLR brake, SM-ST74 outer stopper; maker 560g pair (1990), 480g pair (1994); 332.7g average measured.
- 6677 (1986–1998, source 82): Aerodynamic anodized alloy stem, hexagon release, 22.2mm steerer; 1991 26mm bar clamp, 1996 25.4/26mm. Maker: 80–130mm (1986), 70–130mm (1991); 252g/100mm, 260g/120mm (1991), 280g/100mm (1994).
- 7566 (1990–1997, source 277): Narrow Hyperglide chain, chromed pins, 1/2 x 3/32in; Deore XT / 600 Ultegra. 1990: black rollers, silver pin plates, 326g/110 links; 1994: grey rollers, silver pin plates, 305g/114; 1996: black inner, silver outer links, 335g/114.
- 7567 (1990–1998, source 82): 7-speed silver Hyperglide cassette, narrow chain. 1990 road J/I/H/E 286g, ATB E/G/F/K 325g; 1991/1996 road E/H/I/J/L/M. 1991 I group: 286g with spacer (p37), 325g (p40). 105SC, RX100, Deore DX/LX.
- 7577 (1990–1993, source 77): Shimano ST-M090 / ST-M091 / ST-M092, Deore XT Rapidfire, Japan. STI 7-speed: M090 4-finger, M091 2-finger, M092 Servo-Wave 2-finger SLR Plus (new 1991, for BR-M734); dual repeat, stroke and angle adjust, 550g (M091) (1990 manual, Aug 1990).
- 7665 (1991–1997, source 277): Narrow HG chain, 1/2 x 3/32in; stronger design introduced 1991, also sold as Ultegra HG-91. 1994: grey roller and silver pin plates, 305g/114; earlier silver roller description. 1996: grey inner and silver outer links, 335g/114.
- 7672 (1992–1992, source 83): Shimano BB-UN70, Deore XT, Japan, sealed cartridge bottom bracket, easy assembly, maintenance free, 68 / 70 / 73mm shells, 115 / 122.5 / 127.5mm spindles, 287g (122.5); also Deore DX, 600 Ultegra, 105SC
- 7674 (1992–1992, source 83): Shimano BB-UN50, Deore LX, Japan, sealed cartridge bottom bracket, easy assembly, maintenance free, 68 / 70 / 73mm shells, 122.5 / 127.5mm spindles, 323g (122.5); also RX100 and Exage 500CX
- 7677 (1992–1992, source 83): Shimano BB-CS20, Japan, sealed cartridge bottom bracket, easy assembly, Exage EX / LX and Exage 500CX, 68 / 70mm shells, 122.5mm spindle; installed with TL-UN52
- 7702 (1992–1992, source 83): Shimano FC-M202-C, 200CX, Japan, hybrid SG triple rivet type, steel crank, Biopace 48-38-28T, 170mm; BB-CS10
- 10971 (1987–1991, source 82): 6-speed Uniglide cassette for FH-6400-6 and FH-1051-6 freehubs, used with a UG chain. 1991 listing: 12–16T threaded sprockets, 14–34T splined sprockets, 3.65mm light-gray spacers; indexing uses a six-speed adaptor.

## Shimano "'93 Shimano Bicycle System Components", English (E) — printed 07.1992 (disraeligears.co.uk, 96 images)

- `data_source` 84, label "Shimano Bicycle System Components 1993, European
  edition (printed 07.1992)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_93.html
  (images page_001..096; page_001 = front cover, image page N = printed
  page N). Rear cover "Jul. 1992 Shimano Inc., 0792 Printed in Germany XBC
  IZM", Shimano Europa + European distributors: 1993 model year. Spec pages
  for XTR / XT / DX / LX / Dura-Ace / Track / Ultegra / 105SC; tables for
  Exage ES / LT, Altus A10 / A20 / C10 / C20, Tourney TY20 / TY15, 700CX /
  400CX, RX100.
- New for 1993: Dual SIS (front SIS) with SG-X cranks (FC-M900-A,
  FC-M730-A, FC-MT60-A, FC-M560, FC-M520, FC-M320, FC-AT10 / AT20, FC-CT10 /
  CT20, FC-TY21, FC-1056, FC-C700 / C400); M-System brakes (BR-M734-M,
  BR-M650-M / M651-M and all new cantilevers); Deore LX M560 (black);
  Exage ES (M520) and LT (M320); Altus A10 / A20 / C10 / C20; Tourney TY20
  / TY15 series; 700CX / 400CX hybrids (11–19T CS-HG70-C, group ab); 105SC STI
  (ST-1055, RD-1056, FD-1056, SL-1056, FH-1056-HG, CS-HG70-8); ST-M075;
  PD-7410 road SPD; BB-UN91 / UN71 / UN51 / LP10 / LP20 / LP30 / CS21 /
  CS11; MF-Z015; SL-BS50-7.
- Not seen vs 1992 (left at year_to 1992 or earlier): Deore LX M550 (RD /
  FD / FC / FH / HB-M550, ST-M060-S, BR-C510-B, BB-UN50); all Exage LX,
  Exage EX, 200GS / 100GS / 70GS, 500CX / 200CX, Youth Package; BB-UN70,
  BB-CS20 / CS10 / M200 / M550; Dura-Ace SL-7401, FH-7402-8, FH-7400-7/6,
  BB-7400; Ultegra SL-6400, FH-6401-HG, CS-6400-6/7; RD / FD / FC-1055.
  Misprints: PD-MT60 shown 212g (412g elsewhere); SL-MY21 printed twice (Dual
  SIS and 6-speed versions).
- Pages 42 and 43 both print CS-HG70-C group ab as 11-12-13-14-15-17-19T;
  page 43's photograph instead labels the cassette CS-HG50-C. The page 74
  chart independently names both CS-HG70-C and CS-HG50-C for that gearing.
  The 1995 manual
  prints a different CS-HG70-C gearing, so the model/configuration differences
  require reconciliation rather than assuming they are the same cassette.
- New groups: 318 "Exage ES", 319 "Exage LT" (brand 51, 1993). Altus rows
  use existing ALTUS 183, Tourney 144, 700CX 221, 400CX 157, Deore LX M560
  135. 1002 BR-M520 and 1834 FC-M520 moved from Exage Mountain (139) to
  Exage ES; 2224 MF-Z015 from Z-Series (103) to Tourney.
- year_to -> 1993 on 63 rows (all re-listed rows ending 1992; Tourney 7606
  RD-TY20, 7608 FD-TY20, 7609 FD-TY25 from 1991). Placeholders: 1834
  FC-M520, 1808 FC-M560, 6360 ST-M075, 2471 FD-C400 (velobase 1990-1990)
  and 3546 FH-M560 (NULL) -> 1993-1993; year_from -> 1993 on 2492 FD-M561
  (was 1992), 6357 ST-1055 (1992), 2537 FD-TY15 (1995), 2224 MF-Z015 (2000).
- Retitled (old titles): 1848 "Shimano FC-M900, XTR M900"; 7578 "Shimano
  FC-M730-SG, Deore XT (SG triple)"; 1809 "Shimano FC-MT60 / FC-MT60-SG,
  Deore / Deore DX"; 985 "Shimano BR-M734, Deore XT"; 7660 "Shimano
  BR-M650, Deore DX (cantilever)"; 7661 "Shimano BR-M651, Deore DX
  (low-profile cantilever)"; 6360 "Shimano ST-M075, Deore DX M650 Series";
  977 "Shimano BR-M560, Deore LX"; 4485 "Shimano RD-M560, Deore LX"; 1808
  "Shimano FC-M560, Deore LX M560 Series"; 3546 "Shimano FH-M560, Deore LX
  M560"; 2492 "Shimano FD-M561, Deore LX"; 1002 "Shimano BR-M520, Exage
  ES"; 1834 "Shimano FC-M520, Exage Mountain"; 2471 "Shimano FD-C400,
  400CX"; 2482 "Shimano FD-C700, 700CX"; 2468 "Shimano FD-1056, 105SC";
  6135 "Shimano SL-1056, 105SC (8sp)"; 6357 "Shimano ST-1055, 105SC"; 3972
  "Shimano PD-7410 SPD, Dura Ace 7410"; 6146 "Shimano SL-BS50 / SL-BS50-8,
  bar-end"; 2537 "Shimano FD-TY15, Tourney"; 2224 "Shimano MF-Z015,
  Z-Series". Descriptions also rewritten on 4473 RD-C700, 1783 FC-1056,
  4456 RD-1056.
- New (58 rows, 1993-1993): BB-UN91, BB-UN71, BB-UN51; ST-M560, FD-M560,
  HB-M560-F; Exage ES RD-M520, FD-M520 / M521, ST-M520; Exage LT RD-M320,
  FD-M320 / M321, ST-M320, BR-M320 / M321, FC-M320, BB-LP20 / LP30; Altus
  A10 (RD, FD-AT10 / AT11, ST, BR-AT10 / AT11, FC, BB-LP10), A20 (RD, FD,
  ST, BR-AT20 / AT21, FC), C10 (RD, FD, ST-CT10 / CT15, BL, BR-CT10 / CT11,
  FC, BB-CS21 / CS11), C20 (RD-CT20-GS, FD, ST-CT20 / SL-CT20, BL, BR-CT20
  / CT21, FC); Tourney FD-TY21-GS, SL-MY21, BL-TY20, BR-TY20 / TY21,
  FC-TY20 / TY21, RD-TY15, SL-MY15; 700CX ST-C070, BR-C700 / C701,
  FC-C700, FH-C070 / HB-C700, CS-HG70-C; 400CX RD-C400, ST-C040, BR-C400 /
  C401, FC-C400, FH-C040 / HB-C400; FH-1056-HG, CS-HG70-8.
- No deletes. BB-UN90 (142) kept separate from new BB-UN91. Left: 4457
  RD-1056-GS (velobase, not in manual), 6361 ST-M567 (velobase 1990,
  unknown), 133 BB-7410.
- 1993 bike links fixed (wrong-era rows): bike_spec 1517 Ultegra hubs 3534
  FH-6400-6/7 -> 3535 FH-6402-HG; 1440 Dura-Ace headset 3100 HP-7410 (1994+)
  -> 3099 HP-7400; 1448 Dura-Ace seat post 5895 SP-7410 (1994+) -> 5893
  SP-7400-A. Overrides 'shimano ultegra' (hubs), 'shimano dura ace'
  (headsets, seat posts) now year-ranged.
- 1993 Bianchi regenerated (2026-10-02): 49 NULL links back-filled (13 HG
  chains plus 36 via new overrides for Exage ES / LT, Altus AT10 / CT10 /
  CT20, Deore DX M-System / crankset, PD-M737, PD-A550, CS-M900-8); linked
  118 -> 167 of 408. Left unlinked: generic "Shimano Hyperglide 7-speed"
  cassettes, "Shimano" hubs, "Shimano SPD", "HG chain", AT10-X (not in the
  European manual), EX300 aero levers.
- Out of scope: shoes SH-R210 / R110 / T110 / M200 / M110 / M051 / M030 /
  A100 / A050, SH-CV20, SM-SH24 / 30 / 50 / 55 / 70 / 71, SM-PD20 / PD30,
  SQ-M900 / M730, DF-M730, cable guides / stoppers / cable boxes, FE-SF25,
  tools TL-UN72 / HG15 / CT10 / CN21 / WR38 / FC30 / FC10 / PD40 / PD73.

### 2026-11-23 further reconciliation: approved updates

Applied 21 guarded updates against source 84. First execution affected 21 rows; a repeat affected zero. Readback found source 84 on every affected row and all descriptions within 255 characters. No rows inserted or removed. Old descriptions and provenance below permit restoration; restore only where the current row still matches the applied value. Shimano duplicate reporting remained at the same 12 groups / 16 candidate pairs before and after. The generator/live comparison covered 24,829 specs, with no new gains, losses or changed mappings; the 15 existing lost mappings were unchanged. The database-wide quality report remained at zero errors and 1,977 review findings. An exact-code search for unlinked bike specs mentioning the newly changed models found none; no bike links were changed.

- **977** Shimano BR-M560 / BR-M561, Deore LX (M-System): previous 1993–1998, source 84.
  Previous description: `Shimano BR-M560 / BR-M561, Deore LX (M-System), Japan. M-System cantilever, new for 1993, BR-M560 M size, BR-M561 L size, low profile, easy cable mount, internal spring, spring tension adjuster, black, 368g (F & R) (Jul 1992).`. Applied: `Shimano BR-M560 / BR-M561, Deore LX (M-System), Japan. M-System cantilever, new for 1993, BR-M560 M size, BR-M561 L size, low profile, easy cable mount, internal spring, spring tension adjuster, black, 168g (BR-M560 F&R set, as printed).`.
- **7727** Shimano FD-AT20, Altus A20: previous 1993–1993, source 84.
  Previous description: `Shimano FD-AT20, Altus A20, Japan, band front for Dual SIS, rigid guide, 24T (Biopace HP) / 26T, 28.0-28.6mm, 158g`. Applied: `Shimano FD-AT20, Altus A20, Japan, band front for Dual SIS, rigid guide, 20T (Biopace HP) / 22T (round), 28.0-28.6mm, 158g`.
- **1834** Shimano FC-M520, Exage ES (SG-X triple): previous 1993–1993, source 84.
  Previous description: `Shimano FC-M520, Exage ES (SG-X triple), Japan. SG-X triple MD for Dual SIS, new for 1993, Shimano HyperDrive, low profile, 46-36-26T, 170 / 175mm, alloy; BB-UN51 (Jul 1992).`. Applied: `Shimano FC-M520, Exage ES (SG-X triple), Japan. SG-X triple MD for Dual SIS, new for 1993, Shimano HyperDrive, low profile, 46-36-26T, 165 / 170 / 175mm, alloy, 706g (170mm); BB-UN51 (Jul 1992).`.
- **7718** Shimano FC-M320, Exage LT (SG-X triple): previous 1993–1993, source 84.
  Previous description: `Shimano FC-M320, Exage LT (SG-X triple), Japan, SG-X triple for Dual SIS, HyperDrive, low profile, 46-36-26T, 170 / 175mm; BB-LP20 / BB-LP30`. Applied: `Shimano FC-M320, Exage LT (SG-X triple), Japan, SG-X triple for Dual SIS, HyperDrive, low profile, 46-36-26T, 165 / 170 / 175mm, alloy arms and steel rings, 877g (170mm); BB-LP20 / BB-LP30`.
- **7669** Shimano SP-M900, XTR: previous 1992–1997, source 275.
  Previous description: `Shimano SP-M900, XTR, Japan, Cr-Mo seat pillar, high strength, easy assembly, secure holding, 26.6-27.2mm, 280 / 330 / 360mm (360 in 27.2 only), 270g`. Applied: `Shimano SP-M900, XTR, Japan, Cr-Mo seat pillar, high strength, easy assembly, secure holding, 26.6-27.2mm, 280 / 330 / 360mm (360 in 27.2 only), 270g (330mm)`.
- **1018** Shimano BR-M900, XTR M900: previous 1992–1997, source 83.
  Previous description: `F/R cantilever, SLR Plus, low-profile pads, easy shoe adjustment, internal spring and adjustable return tension; cold-forged alloy, titanium-colour finish. Shimano specifies ST-M900 and SLR cable; 340g pair.`. Applied: `F/R cantilever, SLR Plus, low-profile pads, easy shoe adjustment, internal spring and adjustable return tension; cold-forged alloy, titanium-colour finish. Shimano specifies ST-M900 and SLR cable; 340g front and rear set.`.
- **4481** Shimano RD-M650-SS, Deore DX: previous 1990–1993, source 77.
  Previous description: `STI 6/7-speed SIS rear, short cage, B-tension; 12-28T sprockets, 28T capacity, 13T front difference, 257g.`. Applied: `STI 6/7-speed SIS rear, short cage, B-tension; 12-28T sprockets, 28T capacity, 13T front difference (1990), 20T (1993), 257g.`.
- **3091** Shimano HP-M650, Deore DX: previous 1990–1993, source 77.
  Previous description: `Off-road sealed headset, black, 121g; BC 1 x 24 or M25 x 1. Cup press diameters 30.0mm JIS / 30.2mm; crown race 27.0mm JIS / 26.4mm; stack 33.5mm.`. Applied: `Off-road sealed headset, black, 121g (1990), 168g (1993); BC 1 x 24 or M25 x 1. Cup press diameters 30.0mm JIS / 30.2mm; crown race 27.0mm JIS / 26.4mm; stack 33.5mm.`.
- **3092** Shimano HP-M651, Deore DX (1 1/8"): previous 1990–1993, source 77.
  Previous description: `Off-road sealed 1-1/8in headset, BC 1-1/8 x 26, black, 149g; 34.0mm cup press, 30.0mm crown race, 33.5mm stack.`. Applied: `Off-road sealed 1-1/8in headset, BC 1-1/8 x 26, black, 149g (1990), 199g (1993); 34.0mm cup press, 30.0mm crown race, 33.5mm stack.`.
- **3093** Shimano HP-M736, Deore XT: previous 1990–1993, source 77.
  Previous description: `Off-road sealed 1-1/8in headset, BC 1-1/8 x 26, black, 149g; 34.0mm cup press, 30.0mm crown race, 33.5mm stack. HP-M735 1in 110g, HP-M737 1-1/4in 155g. 110g.`. Applied: `Off-road sealed 1-1/8in headset, BC 1-1/8 x 26, black, 149g (1990), 179g (1993); 34.0mm cup press, 30.0mm crown race, 33.5mm stack. HP-M735 1in 110g, HP-M737 1-1/4in 155g (1990); 1993 M735 150g, M737 170g.`.
- **7660** Shimano BR-M650 / BR-M650-M, Deore DX (cantilever): previous 1991–1993, source 82.
  Previous description: `Shimano BR-M650 / BR-M650-M, Deore DX (cantilever), Japan. Super low-profile cantilever, M size, SLR Plus, easy cable mount, spring tension adjuster, barrel finish, 199g pair (Aug 1990); -M M-System version (Jul 1992).`. Applied: `Shimano BR-M650 / BR-M650-M, Deore DX (cantilever), Japan. Super low-profile cantilever, M size, SLR Plus, easy cable mount, spring tension adjuster, barrel finish, 199g pair (1990), 398g front and rear (1993); -M M-System version (Jul 1992).`.
- **6145** Shimano SL-6401-FCAI, 600 Ultegra (8sp): previous 1992–1997, source 173.
  Previous description: `8-speed SIS / friction down-tube lever, braze-on A type, Light Action, sealed, 30 degree offset, grey; for RD-6401 or RD-1056. Maker weights: 72.5g (1992 catalogue), 67g (1994).`. Applied: `8-speed SIS / friction down-tube lever, braze-on A type, Light Action, sealed, 30 degree offset, grey; for RD-6401 or RD-1056. Maker weights: 72.5g (1992 catalogue), 67g (1993/1994).`.
- **1809** Shimano FC-MT60 / FC-MT60-SG / FC-MT60-A, Deore / Deore DX: previous 1988–1993, source 82.
  Previous description: `Triple MD: Biopace 26-36-46T 750g (1987); SG Biopace 48-38-28 / 46-36-26T, round 48-38-28 / 46-36-24T, 740g, BB-MT60 (1991); -A SG-X 46-36-26T (1992). 754.1g spec.`. Applied: `Triple MD: Biopace 26-36-46T 750g (1987); SG Biopace 48-38-28 / 46-36-26T, round 48-38-28 / 46-36-24T, 740g (48-38-28T, 170mm), BB-MT60 (1991); -A SG-X 46-36-26T (1992). 754.1g spec.`.
- **1848** Shimano FC-M900 / FC-M900-A, XTR M900 (SG-X triple): previous 1992–1994, source 83.
  Previous description: `SHD triple, cold-forged Cap-Less arms. FC-M900 has SG-X middle ring, 48-36-26 / 46-36-26T, 680g (46-36-26T, 175mm). FC-M900-A SG-X for Dual SIS (Jul 1992); later 46-36-24T. 165-180mm; BB-UN90 / UN91.`. Applied: `SHD triple, cold-forged Cap-Less arms. FC-M900 has SG-X middle ring, 48-36-26 / 46-36-26T. FC-M900-A SG-X for Dual SIS, 680g (46-36-26T, 175mm; Jul 1992); later 46-36-24T. 165-180mm; BB-UN90 / UN91.`.
- **7707** Shimano BB-UN51, Deore DX / Deore LX: previous 1993–1995, source 174.
  Previous description: `Shimano BB-UN51, Deore DX / Deore LX, Japan, sealed cartridge bottom bracket, easy assembly, full sealing, 107-127.5mm spindles, 68 / 70 / 73mm shells, 312g (125mm), chainline 43.5-50; also Exage ES, STX, RX100, 105SC, 400CX`. Applied: `Shimano BB-UN51, Deore DX / Deore LX, Japan, sealed cartridge bottom bracket, easy assembly, full sealing, 107-127.5mm spindles, 68 / 70 / 73mm shells, 312g (125mm), chainline 43.5-50; RX100 374g (115mm, 1993); also Exage ES, STX, 105SC, 400CX`.
- **142** Shimano BB-UN90 / BB-UN91, XTR M900: previous 1992–1996, source 473.
  Previous description: `Sealed cartridge for FC-M900, SHD-compatible, 107/113mm spindles; 68/70/73mm shells. Maker: 255g; measured 240g. 1995/96 retailer: English, 68/73mm, 235g.`. Applied: `Sealed cartridge for FC-M900, SHD-compatible, UN91 low-profile triple 107/113mm, standard double 115mm; 68/70/73mm shells. Maker: 255g; measured 240g. 1995/96 retailer: English, 68/73mm, 235g.`.
- **7719** Shimano BB-LP20 / BB-LP30, Exage LT: previous 1993–1995, source 174.
  Previous description: `Shimano BB-LP20 / BB-LP30, Exage LT, Japan, sealed cartridge bottom bracket for low-profile cranks, easy assembly, full sealing, maintenance free, 68 / 70 / 73mm shells; also Altus A20, STX MC30, Alivio, MJ`. Applied: `Shimano BB-LP20 / BB-LP30, Exage LT, Japan, sealed cartridge bottom bracket for low-profile cranks, easy assembly, full sealing, maintenance free, 68 / 70 / 73mm shells, 113/118mm spindles; also Altus A20, STX MC30, Alivio, MJ`.
- **7737** Shimano BB-CS21 / BB-CS11, Altus: previous 1993–1996, source 174.
  Previous description: `Sealed cartridge bottom bracket, 68/70/73mm shells, 122.5mm spindle; CS11 also 115mm for FC-A300, 43.5mm chainline. Altus C10/C20/C50, Tourney 30/20/15.`. Applied: `Sealed cartridge bottom bracket, 68/70/73mm shells, 115mm double, 122.5/127.5mm triple; CS11 115mm for FC-A300, 43.5mm chainline. Altus C10/C20/C50, Tourney 30/20/15.`.
- **9712** Shimano HB-6400, 600 Ultegra: previous 1996–1997, source 277.
  Applied year_from 1993 (previous 1996).
- **7755** Shimano CS-HG70-C, 700CX / 400CX (11-21T): previous 1993–1999, source 366.
  Previous description: `Shimano CS-HG70-C, 700CX / 400CX (11-21T), Japan, hybrid 7-speed HG cassette, 11-12-13-15-17-19-21T, compact for smaller chainrings, narrow chain, 183g; for FH-C070 / FH-C040`. Applied: `7-speed HG cassette for FH-C070 / FH-C040. 1993 ab 11-12-13-14-15-17-19T, 183g; later 11-12-13-15-17-19-21T. Compact for smaller chainrings.`.
  Applied title: `Shimano CS-HG70-C, 700CX / 400CX`; previous search text is the old title with bracketed text and punctuation removed.
- **8714** Shimano CS-HG50-C, Acera-X: previous 1994–1999, source 173.
  Previous description: `7-speed HG cassette, ac 11-13-15-18-21-24-28T. 1994 STX/LX: brown with bright low sprocket, 297g with spacers; later Acera-X: black.`. Applied: `7-speed HG cassette. 1993 ab 11-12-13-14-15-17-19T; ac 11-13-15-18-21-24-28T. 1994 STX/LX: brown with bright low sprocket, 297g with spacers; later Acera-X: black.`.
  Applied title: `Shimano CS-HG50-C, 400CX / Acera-X`; previous search text is the old title with bracketed text and punctuation removed.
  Applied year_from 1993 (previous 1994).

Source page citations and the corresponding changed fields: 142 p76; 977 p28; 1018 p9; 1809 p21; 1834 p31; 1848 p9; 3091/3092 p23; 3093 p17; 4481 p20; 6145 p54; 7660 p22; 7669 p11; 7707 p65; 7718 p33; 7719/7737 p76; 7727 p35; 7755 pp42–43, 74; 8714 pp43, 74; 9712 p56. Original image pattern: `https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_0NN_main_image.jpg`.

### 2026-11-23 field reconciliation: second approved batch

Applied 81 guarded description updates, preserving earlier specifications where sources differ. Initial run affected 81 rows; repeat run affected zero. All descriptions and source references were read back correctly, with maximum length 242 characters. No rows, dates, links or generator overrides were added or removed. Below, old descriptions and source references support guarded restoration; restore only when the live description still matches the applied value.

- **7579** Shimano HP-M735 / HP-M737, Deore XT (p17; component 7579; current source 77; old description (201 chars):): previous source 77; old description `Off-road sealed headsets, black: HP-M735 1in BC 1 x 24 or M25, 110g, 30.0/30.2mm cup press, 26.4/27.0mm crown race, 33.5mm stack; HP-M737 1-1/4in BC x 26, 155g, 37.0mm press, 33.0mm race, 40.3mm stack.`. Applied: `Off-road sealed XT headsets: HP-M735 1in, 30.0/30.2mm cup, 26.4/27.0mm race, 33.5mm stack; HP-M737 BC 1-1/4in x 26, 37mm cup, 33mm race, 40.3mm stack. Weights: 110/155g (1990); 150/170g (1993). BC 1 x 24 or M25 thread on M735; black.`.
- **1202** Shimano CS-HG90, Deore XT / 600 Ultegra (7-speed HG) (p17; component 1202; current source 82; old description (188 chars):): previous source 82; old description `7-speed Hyperglide cassette, chrome-plated, narrow chain. 1990 road J/I/H/E 286g, ATB E/G/F/K 325g. 1991 lists group I with spacer as 286g on p31 and 325g on p54; E/F/G/H/I/J/K/L/M groups.`. Applied: `7-speed chrome HG cassette. 1990 road J/I/H/E 286g, ATB E/G/F/K 325g; 1991 group I with spacer 286g p31 / 325g p54. E/F/G/H/I/J/K/L/M groups; 1993 E 309g with spacers.`.
- **7566** Shimano CN-HG90, Hyperglide chain (p17; component 7566; current source 83; old description (216 chars):): previous source 83; old description `Narrow Hyperglide chain, chromed pins, 1/2 x 3/32in; Deore XT / 600 Ultegra. 1990 black roller/silver pin plates, 326g/110 links; 1992 silver/silver, 326g/110; 1994 grey/silver, 305g/114; 1996 black/silver, 335g/114.`. Applied: `Narrow HG chain, chromed pins, 1/2 x 3/32in; XT / 600 Ultegra. Roller/pin plates: 1990 black/silver 326g/110 links; 1992 silver/silver 326g/110; 1993 black/silver; 1994 grey/silver 305g/114; 1996 black/silver 335g/114.`.
- **7665** Shimano CN-HG91, Deore XT (p17; component 7665; current source 83; old description (187 chars):): previous source 83; old description `Narrow HG chain, 1/2 x 3/32in; stronger design introduced 1991, also Ultegra. 1992 silver roller/silver pin plates, 326g/110 links; 1994 grey/silver, 305g/114; 1996 grey/silver, 335g/114.`. Applied: `Narrow HG chain, 1/2 x 3/32in; stronger design introduced 1991, also Ultegra. Roller/pin plates: 1992 silver/silver 326g/110 links; 1993 grey/silver; 1994 grey/silver 305g/114; 1996 grey/silver 335g/114.`.
- **1414** Shimano CN-7401, Dura-Ace HG chain (p11; component 1414; current source 83; old description (183 chars):): previous source 83; old description `Narrow Hyperglide chain, 1/2 x 3/32in, silver roller and pin plates, bushingless design, reinforced connecting pins; boron-finished link pins. For CS-7401 8-speed; 325g per 114 links.`. Applied: `Narrow Hyperglide chain, 1/2 x 3/32in, silver roller and pin plates, bushingless, reinforced connecting pins; boron-finished link pins. For CS-7401 8-speed; 325g/114 links. 1993 XTR lists nickel plates and chromized pins.`.
- **3542** Shimano FH-M650 / HB-M650-F, Deore DX (p23; component 3542; current source 82; old description (192 chars):): previous source 82; old description `Shimano FH-M650 / HB-M650-F, Deore DX, Japan. 7-speed UG / HG freehub, lip seal, Uni-Balance, 130 / 136mm QR or 130 / 135mm nut, 32 / 36h, 445g with QR; HB-M650-F front 100mm, 231g (Aug 1990).`. Applied: `7-speed UG/HG freehub, lip seal, Uni-Balance, 32/36h, 445g with QR; front 100mm, 231g (1990). Rear OLD: 1990 130/136mm QR or 130/135mm nut; 1993 130/135mm both. 1993 rear QR axle 141/146mm, front 108mm; front 38mm PCD, rear 45mm.`.
- **3551** Shimano FH-M732 / HB-M730-F, Deore XT-II (p16; component 3551; current source 81; old description (239 chars):): previous source 81; old description `Shimano FH-M732 / HB-M730-F, Deore XT-II, Japan. 6 / 7-speed SIS Hyperglide freehub, bolt-secured, lip seal, 130 / 135mm, 490g w/o sprockets, front 231g, 28-36h, buff or black (Aug 1988); 1990 manual 213g front. 395g measured (32h, no QR).`. Applied: `6/7-speed HG freehub, bolt-secured, lip seal, 130/135mm, 490g w/o sprockets, front 231g, 28-36h, buff or black (1988); 1990 front 213g. 1993 rear 490g and front 213g with QR; 32/36h. 395g measured (32h, no QR).`.
- **3581** Shimano FH-M900, XTR M900 (p10; component 3581; current source 173; old description (209 chars):): previous source 173; old description `Shimano FH-M900, XTR M900, Japan. 8-speed freehub, CS-M900 Spider Arm adaptor, improved seals, stainless bearings, 6.55mm wheel dish, threaded dust caps, 135mm, 28-36h, titanium color, 454g with QR (Aug 1991).`. Applied: `8-speed freehub, CS-M900 Spider Arm adaptor, improved seals, stainless bearings, 6.55mm wheel dish, threaded dust caps; 135mm OLD, 146 x 10mm axle, 45mm PCD, 28/32/36h, titanium colour, 454g with QR (1991/1993).`.
- **3582** Shimano HB-M900, XTR M900 (p10; component 3582; current source 83; old description (206 chars):): previous source 83; old description `Shimano HB-M900, XTR M900, Japan. Front hub, lightweight, contact seal, stainless bearings, polished races, lightweight QR, 100mm, 28-36h, buff anodized, 214g with QR (Aug 1991). 136g measured (36h, no QR).`. Applied: `XTR front hub, contact seal, stainless bearings, polished races, lightweight QR, 100mm OLD, 108 x 9mm axle, 38mm PCD, 28/32/36h, 214g with QR (1991/1993). 1991 buff anodized; 1993 titanium-colour anodized. 136g measured (36h, no QR).`.
- **7668** Shimano CS-M900-8, XTR (8-speed HG) (p10; component 7668; current source 174; old description (196 chars):): previous source 174; old description `8-speed HG cassette, lightweight Spider Arm, P 12-14-16-18-21-24-28-32T or Q 12-13-14-16-18-21-24-28T; P with spacer 332g (1992), 316g (1995). Listed as CS-M900-I in 1997 with semi-forged carrier.`. Applied: `8-speed HG cassette, aluminium Spider Arm, champagne gold steel sprockets: P 12-14-16-18-21-24-28-32T or Q 12-13-14-16-18-21-24-28T. P with spacer 332g (1992), 316g (1995); 1993 specifies FH-M900. CS-M900-I in 1997 with semi-forged carrier.`.
- **142** Shimano BB-UN90 / BB-UN91, XTR M900 (p9; component 142; current source 84; old description (192 chars):): previous source 84; old description `Sealed cartridge for FC-M900, SHD-compatible, UN91 low-profile triple 107/113mm, standard double 115mm; 68/70/73mm shells. Maker: 255g; measured 240g. 1995/96 retailer: English, 68/73mm, 235g.`. Applied: `Sealed cartridge for FC-M900, SHD-compatible; UN91 low-profile triple 107mm/47.5mm or 113mm/50mm chainline (1993), standard double 115mm; 68/70/73mm shells. Maker 255g, measured 240g; 1995/96 retailer English 68/73mm 235g.`.
- **4493** Shimano RD-M735-SGS, Deore XT (p14; component 4493; current source 77; old description (192 chars):): previous source 77; old description `Shimano RD-M735-SGS, Deore XT, Japan. STI-compatible 6 / 7-speed SIS rear, super long cage, sealed pulley, ceramic bushing, B-tension, chain retainer, 12-32T, 38T capacity, 270g (1990 manual).`. Applied: `STI 6/7-speed SIS rear, SGS super-long cage, sealed pulley, ceramic bushing, B-tension, chain retainer; 12-32T, 38T total capacity, 270g (1990); 20T front difference (1993).`.
- **4494** Shimano RD-M735-SS, Deore XT (p14; component 4494; current source 77; old description (170 chars):): previous source 77; old description `Shimano RD-M735-SS, Deore XT, Japan. STI-compatible 6 / 7-speed SIS rear, short cage, sealed pulley, ceramic bushing, B-tension, 12-28T, 28T capacity, 250g (1990 manual).`. Applied: `STI 6/7-speed SIS rear, SS short cage, sealed pulley, ceramic bushing, B-tension; 12-28T, 28T total capacity, 250g (1990); 20T front difference (1993).`.
- **2501** Shimano FD-M735, Deore XT (p15; component 2501; current source 83; old description (173 chars):): previous source 83; old description `STI and SG compatible normal-pull front derailleur, trailing-action pantograph, Trapease; 24T Biopace HP / 26T round, 28.0-28.6mm band or EC 31.8 / 34.9mm, 116g maker. 127g.`. Applied: `STI / SG normal-pull front, trailing-action pantograph, Trapease; 24T Biopace HP / 26T round, 116g maker, 127g measured. Earlier: 28.0-28.6mm band or EC 31.8/34.9mm; 1993 M735/M736 table lists 28.0-28.6/31.8/34.9mm clamps.`.
- **2502** Shimano FD-M736, Deore XT (top-pull) (p15; component 2502; current source 83; old description (226 chars):): previous source 83; old description `Shimano FD-M736, Deore XT (top-pull), Japan. Top-pull front, new for 1992, SG compatible, trailing-action pantograph, adjustable return spring, 24T (Biopace HP) / 26T, 116g (FD-M735 band) (Aug 1991). 125g measured, 28.6 clamp.`. Applied: `Top-pull front, new for 1992, SG compatible, trailing-action pantograph, adjustable spring, 24T Biopace HP / 26T round; M735 band 116g (1991). 125g measured, 28.6 clamp. 1993 M735/M736 table lists 28.0-28.6/31.8/34.9mm clamps.`.
- **2489** Shimano FD-M651, Deore DX (top-pull) (p21; component 2489; current source 83; old description (171 chars):): previous source 83; old description `Shimano FD-M651, Deore DX (top-pull), Japan. Top-pull front, new for 1992, SG compatible, rigid chain guide, trailing-action pantograph, 24T (Biopace HP) / 26T (Aug 1991).`. Applied: `Top-pull front, new for 1992, SG compatible, rigid chain guide, trailing-action pantograph, 24T Biopace HP / 26T round (1991). 1993 M650/M651 table lists 28.0-28.6/31.8/34.9mm clamps.`.
- **6362** Shimano ST-M095, Deore XT Rapidfire Plus (p14; component 6362; current source 83; old description (206 chars):): previous source 83; old description `Shimano ST-M095, Deore XT Rapidfire Plus, Japan. 7-speed SIS Servo-Wave 2-finger, new for 1992, thumb main lever and index-finger trigger release, SLR Plus, micro-adjust reach, 22.2mm, 411g pair (Aug 1991).`. Applied: `7-speed SIS Servo-Wave 2-finger, new for 1992, thumb main lever and index-finger trigger release, SLR Plus, micro-adjust reach, 22.2mm, 411g pair (1991). M-System brake and Dual SIS compatible (1993).`.
- **985** Shimano BR-M734 / BR-M734-M, Deore XT (p16; component 985; current source 82; old description (186 chars):): previous source 82; old description `Super low-profile SLR Plus cantilever, easy cable mount, adjustable internal spring, buff alloy, 172g pair (1991). Shimano specified ST-M092 and SLR cable; -M uses M-System shoes (1992).`. Applied: `Super low-profile SLR Plus cantilever, easy cable mount, adjustable internal spring, buff alloy, 172g pair (1991). Shimano specified ST-M092 and SLR cable; -M uses M-System shoes (1992). 1993 lists both versions 344g front and rear.`.
- **6359** Shimano ST-M070 / ST-M071, Deore DX Rapidfire (p20; component 6359; current source 77; old description (203 chars):): previous source 77; old description `Shimano ST-M070 / ST-M071, Deore DX Rapidfire, Japan. STI Rapidfire shift / brake lever, 4-finger (M070) or 2-finger (M071), dual repeat, BL / SL angle adjust, SLR, 535g (2-finger), 22.2mm (1990 manual).`. Applied: `STI Rapidfire shift / brake lever, 4-finger M070 or 2-finger M071, dual repeat, brake/shift lever angle adjust, SLR, 535g M071 pair (1990/1993), 22.2mm.`.
- **7577** Shimano ST-M090 / ST-M091 / ST-M092, Deore XT Rapidfire (p14; component 7577; current source 83; old description (189 chars):): previous source 83; old description `STI 7-speed: M090 4-finger, M091 2-finger, M092 Servo-Wave 2-finger SLR Plus (new 1991, for BR-M734); dual repeat, stroke and angle adjust. M091 550g (1990 manual); M092 550g (1992 manual).`. Applied: `STI 7-speed: M090 4-finger, M091 2-finger, M092 Servo-Wave 2-finger SLR Plus (new 1991, for BR-M734); dual repeat, stroke and angle adjust. M091 550g (1990); M092 550g (1992), specified per pair in 1993.`.
- **7578** Shimano FC-M730-SG / FC-M730-A, Deore XT (p15; component 7578; current source 82; old description (192 chars):): previous source 82; old description `SG triple MD, narrow chain, 165-180mm, 730g (46-36-26T, 170mm). 1991: Biopace SG 48-38-28 or 46-36-26T; round SG 48-38-28 or 46-36-24T. FC-M730-A SG-X for Dual SIS 48-36-26 / 46-36-26T (1992).`. Applied: `SG triple MD, narrow chain, 165-180mm. FC-M730-SG 730g (46-36-26T, 170mm); 1991 Biopace SG 48-38-28 or 46-36-26T, round SG 48-38-28 or 46-36-24T. FC-M730-A SG-X for Dual SIS 48-36-26 / 46-36-26T (1992).`.
- **4485** Shimano RD-M560-SGS / RD-M560-GS, Deore LX (4485 Shimano RD-M560-SGS / RD-M560-GS, Deore LX, source 84 p26: 1993: 20T front difference; 304g is SGS.): previous source 84; old description `Shimano RD-M560-SGS / RD-M560-GS, Deore LX, Japan. 7-speed SIS rear, new for 1993, double Servo-Panta, rigid guide pulley bushing, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, black, 304g (Jul 1992). 292g measured.`. Applied: `7-speed SIS rear, new for 1993, double Servo-Panta, rigid guide pulley bushing, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, black, 304g (SGS, Jul 1992). 292g measured.; 20T front difference`.
- **7709** Shimano FD-M560, Deore LX (7709 Shimano FD-M560, Deore LX, source 84 p26: 1993: 121g is for 31.8mm band.): previous source 173; old description `Shimano FD-M560, Deore LX, Japan, band front for Dual SIS, trailing-action pantograph, Pro-Set block, rigid guide, 24T (Biopace HP) / 26T, 28.0-28.6 / 31.8 / 34.9mm, 121g; FD-M561 top-route`. Applied: `band front for Dual SIS, trailing-action pantograph, Pro-Set block, rigid guide, 24T (Biopace HP) / 26T, 28.0-28.6 / 31.8 / 34.9mm, 121g (31.8mm band); FD-M561 top-route`.
- **3546** Shimano FH-M560, Deore LX (3546 Shimano FH-M560, Deore LX, source 84 p28: 1993: 141 / 146mm axles, 10mm diameter, 45mm spoke circle.): previous source 173; old description `Shimano FH-M560, Deore LX, Japan. 7-speed SIS HG / UG freehub, new for 1993, Uni-Balance, contact seal, 135 / 130mm, 32 / 36h, black anodized, 431g with QR (Jul 1992). 353g measured (32h, no QR).`. Applied: `7-speed SIS HG / UG freehub, new for 1993, Uni-Balance, contact seal, 135 / 130mm, 32 / 36h, black anodized, 431g with QR (Jul 1992). 353g measured (32h, no QR). 1993: 141 / 146mm axles, 10mm diameter, 45mm spoke circle.`.
- **7710** Shimano HB-M560-F, Deore LX (7710 Shimano HB-M560-F, Deore LX, source 84 p29: 1993: 9mm axle, 38mm spoke circle.): previous source 173; old description `Shimano HB-M560-F, Deore LX, Japan, front hub, contact seal, Uni-Balance, 100mm, 108mm QR / 142mm nut axle, 32 / 36h, black anodized, 221g with QR`. Applied: `front hub, contact seal, Uni-Balance, 100mm, 108mm QR / 142mm nut axle, 32 / 36h, black anodized, 221g with QR. 1993: 9mm axle, 38mm spoke circle.`.
- **1002** Shimano BR-M520 / BR-M521, Exage ES (M-System) (1002 Shimano BR-M520 / BR-M521, Exage ES (M-System), source 84 p31: 1993: 169g M520 front or rear, 10g unit link.): previous source 84; old description `Shimano BR-M520 / BR-M521, Exage ES (M-System), Japan. M-System cantilever, new for 1993, unit-link dynamic type, BR-M520 M size, BR-M521 L size, rigid CAD shape, sealed internal spring, easy cable attachment (Jul 1992).`. Applied: `M-System cantilever, new for 1993, unit-link dynamic type, BR-M520 M size, BR-M521 L size, rigid CAD shape, sealed internal spring, easy cable attachment (Jul 1992). 1993: 169g M520 front or rear, 10g unit link.`.
- **7711** Shimano RD-M520-SGS / RD-M520-GS, Exage ES (7711 Shimano RD-M520-SGS / RD-M520-GS, Exage ES, source 84 p31: 1993: 20T front difference; 301g SGS; direct or hanger mount.): previous source 84; old description `Shimano RD-M520-SGS / RD-M520-GS, Exage ES, Japan, 7-speed SIS rear, double Servo-Panta, Centeron guide pulley, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer`. Applied: `7-speed SIS rear, double Servo-Panta, Centeron guide pulley, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer. 1993: 20T front difference; 301g SGS; direct or hanger mount.`.
- **7712** Shimano FD-M520 / FD-M521, Exage ES (7712 Shimano FD-M520 / FD-M521, Exage ES, source 84 p31: 1993: 119g M520 band.): previous source 84; old description `Shimano FD-M520 / FD-M521, Exage ES, Japan, front for Dual SIS, FD-M521 top route, trailing-action pantograph, rigid guide, new Trapease, 24T (Biopace HP) / 26T, 28.0-34.9mm`. Applied: `front for Dual SIS, FD-M521 top route, trailing-action pantograph, rigid guide, new Trapease, 24T (Biopace HP) / 26T, 28.0-34.9mm. 1993: 119g M520 band.`.
- **7713** Shimano ST-M520, Exage ES Rapidfire Plus (7713 Shimano ST-M520, Exage ES Rapidfire Plus, source 84 p31: 1993: 395g; basis unspecified.): previous source 84; old description `Shimano ST-M520, Exage ES Rapidfire Plus, Japan, 2.5-finger Rapidfire Plus shift / brake lever, Dual SIS 7-rear / 3-front, M-System, dual repeat, digital cable adjust, Light Action, 22.2mm`. Applied: `2.5-finger Rapidfire Plus shift / brake lever, Dual SIS 7-rear / 3-front, M-System, dual repeat, digital cable adjust, Light Action, 22.2mm. 1993: 395g; basis unspecified.`.
- **7714** Shimano RD-M320-SGS / RD-M320-GS, Exage LT (7714 Shimano RD-M320-SGS / RD-M320-GS, Exage LT, source 84 p33: 1993: 20T front difference; 300g SGS; direct or hanger mount.): previous source 84; old description `Shimano RD-M320-SGS / RD-M320-GS, Exage LT, Japan, 7-speed SIS rear, double Servo-Panta, Centeron guide pulley, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer`. Applied: `7-speed SIS rear, double Servo-Panta, Centeron guide pulley, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer. 1993: 20T front difference; 300g SGS; direct or hanger mount.`.
- **7715** Shimano FD-M320 / FD-M321, Exage LT (7715 Shimano FD-M320 / FD-M321, Exage LT, source 84 p33: 1993: 119g band, model unspecified.): previous source 84; old description `Shimano FD-M320 / FD-M321, Exage LT, Japan, front for Dual SIS, FD-M321 top route, trailing-action pantograph, rigid guide, 24T (Biopace HP) / 26T, 28.0-34.9mm`. Applied: `front for Dual SIS, FD-M321 top route, trailing-action pantograph, rigid guide, 24T (Biopace HP) / 26T, 28.0-34.9mm. 1993: 119g band, model unspecified.`.
- **7716** Shimano ST-M320, Exage LT Rapidfire Plus (7716 Shimano ST-M320, Exage LT Rapidfire Plus, source 84 p33: 1993: 398g; basis unspecified.): previous source 84; old description `Shimano ST-M320, Exage LT Rapidfire Plus, Japan, 2.5-finger Rapidfire Plus shift / brake lever, Dual SIS 7-rear / 3-front, M-System, dual repeat, digital cable adjust, Light Action, 22.2mm`. Applied: `2.5-finger Rapidfire Plus shift / brake lever, Dual SIS 7-rear / 3-front, M-System, dual repeat, digital cable adjust, Light Action, 22.2mm. 1993: 398g; basis unspecified.`.
- **7717** Shimano BR-M320 / BR-M321, Exage LT (M-System) (7717 Shimano BR-M320 / BR-M321, Exage LT (M-System), source 84 p33: 1993: 132g M320 front or rear; 10g unit link.): previous source 84; old description `Shimano BR-M320 / BR-M321, Exage LT (M-System), Japan, M-System cantilever, unit-link, BR-M320 M size, BR-M321 L size, rigid CAD shape, sealed internal spring, easy cable attachment, spring tension adjuster`. Applied: `M-System cantilever, unit-link, BR-M320 M size, BR-M321 L size, rigid CAD shape, sealed internal spring, easy cable attachment, spring tension adjuster. 1993: 132g M320 front or rear; 10g unit link.`.
- **7719** Shimano BB-LP20 / BB-LP30, Exage LT (7719 Shimano BB-LP20 / BB-LP30, Exage LT, source 84 p33: 1993: 341g LP20 113mm; LP20 black and LP30 chrome steel.): previous source 84; old description `Shimano BB-LP20 / BB-LP30, Exage LT, Japan, sealed cartridge bottom bracket for low-profile cranks, easy assembly, full sealing, maintenance free, 68 / 70 / 73mm shells, 113/118mm spindles; also Altus A20, STX MC30, Alivio, MJ`. Applied: `sealed cartridge bottom bracket for low-profile cranks, easy assembly, full sealing, maintenance free, 68 / 70 / 73mm shells, 113/118mm spindles; also Altus A20, STX MC30, Alivio, MJ. 1993: 341g LP20 113mm; LP20 black and LP30 chrome steel.`.
- **3572** Shimano FH-HG50, Exage EX / LX (3572 Shimano FH-HG50, Exage EX / LX, source 84 p31: 1993: 45mm spoke circle, 141 / 146mm axle, 10mm axle diameter.): previous source 353; old description `Shimano FH-HG50, Exage EX / LX, Japan. 7-speed UG / HG freehub, Uni-Balance, resin seal option, one-piece forged, dia-cut, 126 / 130 / 135mm, 32 / 36h, 435g with QR; Exage EX, LX and Nexus (1990 manual, Aug 1990).`. Applied: `7-speed UG / HG freehub, Uni-Balance, resin seal option, one-piece forged, dia-cut, 126 / 130 / 135mm, 32 / 36h, 435g with QR; Exage EX, LX and Nexus (1990 manual, Aug 1990). 1993: 45mm spoke circle, 141 / 146mm axle, 10mm axle diameter.`.
- **1195** Shimano CS-HG50, Exage EX / LX (7-speed HG) (1195 Shimano CS-HG50, Exage EX / LX (7-speed HG), source 84 p33: 1993 LT: 329g M group.): previous source 82; old description `7-speed Hyperglide cassette, narrow chain, brown with silver low sprocket. 1990 road J/I/H/E, ATB G/F/K; 1991 road J/I/H/M/L/E and ATB E/F/G/H/I/J/K/L/M; 1996 road E/H/I/J/L/M. 268-325g maker; 263g measured average.`. Applied: `7-speed Hyperglide cassette, narrow chain, brown with silver low sprocket. 1990 road J/I/H/E, ATB G/F/K; 1991 road J/I/H/M/L/E and ATB E/F/G/H/I/J/K/L/M; 1996 road E/H/I/J/L/M. 268-325g maker; 263g measured average. 1993 LT: 329g M group.`.
- **7200** Shimano PD-M350, Exage Trail / 400LX / 300LX (7200 Shimano PD-M350, Exage Trail / 400LX / 300LX, source 84 p33: 1993: 26-degree clearance, 2-screw toe clip mount.): previous source 173; old description `Low-profile ATB pedal with reflector, resin body, steel plate and Cr-Mo axle, toe clip attachable; 445g pair. Listed with STX in 1994.`. Applied: `Low-profile ATB pedal with reflector, resin body, steel plate and Cr-Mo axle, toe clip attachable; 445g pair. Listed with STX in 1994. 1993: 26-degree clearance, 2-screw toe clip mount.`.
- **7720** Shimano RD-AT10-SGS / RD-AT10-GS, Altus A10 (7720 Shimano RD-AT10-SGS / RD-AT10-GS, Altus A10, source 84 p34: 1993: 20T front difference, resin plate, direct or hanger mount.): previous source 84; old description `Shimano RD-AT10-SGS / RD-AT10-GS, Altus A10, Japan, 7-speed SIS rear, double Servo-Panta, Centeron guide pulley, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer, 307g (SGS)`. Applied: `7-speed SIS rear, double Servo-Panta, Centeron guide pulley, sealed, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer, 307g (SGS). 1993: 20T front difference, resin plate, direct or hanger mount.`.
- **7724** Shimano FC-AT10, Altus A10 (SG-X triple) (7724 Shimano FC-AT10, Altus A10 (SG-X triple), source 84 p34: 1993: aluminium crank and steel rings.): previous source 84; old description `Shimano FC-AT10, Altus A10 (SG-X triple), Japan, SG-X triple MD for Dual SIS, HyperDrive, low profile, 46-36-26T, 165 / 170 / 175mm; BB-LP10`. Applied: `SG-X triple MD for Dual SIS, HyperDrive, low profile, 46-36-26T, 165 / 170 / 175mm; BB-LP10. 1993: aluminium crank and steel rings.`.
- **7726** Shimano RD-AT20-SGS / RD-AT20-GS, Altus A20 (7726 Shimano RD-AT20-SGS / RD-AT20-GS, Altus A20, source 84 p35: 1993: 20T front difference, resin plate, direct or hanger mount.): previous source 84; old description `Shimano RD-AT20-SGS / RD-AT20-GS, Altus A20, Japan, 7-speed SIS rear, double Servo-Panta, Centeron guide pulley, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer, 307g (SGS)`. Applied: `7-speed SIS rear, double Servo-Panta, Centeron guide pulley, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer, 307g (SGS). 1993: 20T front difference, resin plate, direct or hanger mount.`.
- **7728** Shimano ST-AT20, Altus A20 Rapidfire Plus (7728 Shimano ST-AT20, Altus A20 Rapidfire Plus, source 84 p35: 1993: painted aluminium bracket, steel lever.): previous source 84; old description `Shimano ST-AT20, Altus A20 Rapidfire Plus, Japan, 2.5-finger Rapidfire Plus shift / brake lever, Dual SIS 7-rear / 3-front, M-System, dual repeat, digital cable adjust, Light Action, 22.2mm, 419g`. Applied: `2.5-finger Rapidfire Plus shift / brake lever, Dual SIS 7-rear / 3-front, M-System, dual repeat, digital cable adjust, Light Action, 22.2mm, 419g. 1993: painted aluminium bracket, steel lever.`.
- **7729** Shimano BR-AT20 / BR-AT21, Altus A20 (M-System) (7729 Shimano BR-AT20 / BR-AT21, Altus A20 (M-System), source 84 p35: 1993: 12g unit link; 174g is AT20 one pair.): previous source 84; old description `Shimano BR-AT20 / BR-AT21, Altus A20 (M-System), Japan, M-System cantilever, unit-link, BR-AT20 M size, BR-AT21 L size, rigid CAD shape, sealed internal spring, easy cable attachment, 174g pair`. Applied: `M-System cantilever, unit-link, BR-AT20 M size, BR-AT21 L size, rigid CAD shape, sealed internal spring, easy cable attachment, 174g (AT20 one pair), 12g unit link`.
- **7730** Shimano FC-AT20, Altus A20 (SG-X triple) (7730 Shimano FC-AT20, Altus A20 (SG-X triple), source 84 p35: 1993: painted aluminium crank, steel rings.): previous source 84; old description `Shimano FC-AT20, Altus A20 (SG-X triple), Japan, SG-X triple MD for Dual SIS, HyperDrive, low profile, 48-38-28T, 170 / 175mm; BB-LP20`. Applied: `SG-X triple MD for Dual SIS, HyperDrive, low profile, 48-38-28T, 170 / 175mm; BB-LP20. 1993: painted aluminium crank, steel rings.`.
- **7731** Shimano RD-CT10-SGS / RD-CT10-GS, Altus C10 (7731 Shimano RD-CT10-SGS / RD-CT10-GS, Altus C10, source 84 p36: 1993: 20T front difference, resin plate, direct or hanger mount.): previous source 84; old description `Shimano RD-CT10-SGS / RD-CT10-GS, Altus C10, Japan, 7-speed SIS rear, double Servo-Panta, Centeron guide pulley, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer, 307g (SGS)`. Applied: `7-speed SIS rear, double Servo-Panta, Centeron guide pulley, 12-32T (SGS) / 30T (GS), 38 / 36T capacity, chain retainer, 307g (SGS). 1993: 20T front difference, resin plate, direct or hanger mount.`.
- **7736** Shimano FC-CT10, Altus C10 (SG-X triple) (7736 Shimano FC-CT10, Altus C10 (SG-X triple), source 84 p36: 1993: aluminium crank; 930g at 170mm; 27g clamp bolts.): previous source 84; old description `Shimano FC-CT10, Altus C10 (SG-X triple), Japan, SG-X triple MD for Dual SIS, steel rings, 48-38-28T, 170mm, 930g; BB-CS21 / BB-CS11`. Applied: `SG-X triple MD for Dual SIS, aluminium crank, steel rings, 48-38-28T, 170mm, 930g (170mm), clamp bolts 27g; BB-CS21 / BB-CS11`.
- **7737** Shimano BB-CS21 / BB-CS11, Altus (7737 Shimano BB-CS21 / BB-CS11, Altus, source 84 p36: 1993: CS21 silver, CS11 black; 122.5mm and 47.5mm chainline with C10 / C20.): previous source 84; old description `Sealed cartridge bottom bracket, 68/70/73mm shells, 115mm double, 122.5/127.5mm triple; CS11 115mm for FC-A300, 43.5mm chainline. Altus C10/C20/C50, Tourney 30/20/15.`. Applied: `Sealed cartridge bottom bracket, 68/70/73mm shells, 115mm double, 122.5/127.5mm triple; CS11 115mm for FC-A300, 43.5mm chainline. Altus C10/C20/C50, Tourney 30/20/15. 1993: CS21 silver, CS11 black; 122.5mm and 47.5mm chainline with C10 / C20.`.
- **7738** Shimano RD-CT20-GS, Altus C20 (7738 Shimano RD-CT20-GS, Altus C20, source 84 p37: 1993: 14T minimum, 20T front difference, 283g.): previous source 84; old description `Shimano RD-CT20-GS, Altus C20, Japan, 6-speed SIS long cage rear, Servo-Panta, Centeron pulley, double spoke barrier, chain retainer, 28T max, 34T capacity`. Applied: `6-speed SIS long cage rear, Servo-Panta, Centeron pulley, double spoke barrier, chain retainer, 28T max, 34T capacity. 1993: 14T minimum, 20T front difference, 283g.`.
- **7739** Shimano FD-CT20, Altus C20 (7739 Shimano FD-CT20, Altus C20, source 84 p37: 1993: 159g band.): previous source 84; old description `Shimano FD-CT20, Altus C20, Japan, band front for Dual SIS, steel, rigid guide, 20T (Biopace HP) / 22T (round), 28.0-28.6mm`. Applied: `band front for Dual SIS, steel, rigid guide, 20T (Biopace HP) / 22T (round), 28.0-28.6mm. 1993: 159g band.`.
- **7740** Shimano ST-CT20 / SL-CT20, Altus C20 (7740 Shimano ST-CT20 / SL-CT20, Altus C20, source 84 p37: 1993: SL-CT20 Dual SIS 6 rear / 3 front.): previous source 84; old description `Shimano ST-CT20 / SL-CT20, Altus C20, Japan, ST-CT20 Rapidfire shifter, Dual SIS 6-rear / 3-front, 249g pair; SL-CT20 6-speed SIS handlebar lever, sealed, anatomical, 135g pair; 22.2mm`. Applied: `ST-CT20 Rapidfire shifter, Dual SIS 6-rear / 3-front, 249g pair; SL-CT20 Dual SIS 6-rear / 3-front handlebar lever, sealed, anatomical, 135g pair; 22.2mm`.
- **7742** Shimano BR-CT20 / BR-CT21, Altus C20 (M-System) (7742 Shimano BR-CT20 / BR-CT21, Altus C20 (M-System), source 84 p37: 1993: 177g, basis unspecified; barrel-finish aluminium.): previous source 84; old description `Shimano BR-CT20 / BR-CT21, Altus C20 (M-System), Japan, M-System cantilever, unit-link, BR-CT20 M size, BR-CT21 L size, rigid CAD shape, sealed internal spring, easy cable attachment`. Applied: `M-System cantilever, unit-link, BR-CT20 M size, BR-CT21 L size, rigid CAD shape, sealed internal spring, easy cable attachment. 1993: 177g, basis unspecified; barrel-finish aluminium.`.
- **7743** Shimano FC-CT20, Altus C20 (SG-X triple) (7743 Shimano FC-CT20, Altus C20 (SG-X triple), source 84 p37: aluminium crank, steel rings): previous source 84; old description `Shimano FC-CT20, Altus C20 (SG-X triple), Japan, SG-X triple for Dual SIS, steel crank and rings, 48-38-28T, 170mm; BB-CS11`. Applied: `SG-X triple for Dual SIS, painted aluminium crank and steel rings, 48-38-28T, 170mm; BB-CS11; 1993: 930g (basis unspecified)`.
- **7748** Shimano FC-TY20 / FC-TY21, Tourney (7748 Shimano FC-TY20 / FC-TY21, Tourney, source 84 p38: aluminium crank, steel rings): previous source 275; old description `Shimano FC-TY20 / FC-TY21, Tourney, Japan, triple, steel, 170mm, 48-38-28T: FC-TY20 SG Biopace, FC-TY21 SG-X round for Dual SIS`. Applied: `triple, aluminium crank and steel rings, 170mm, 48-38-28T: FC-TY20 SG Biopace, FC-TY21 SG-X round for Dual SIS`.
- **7603** Shimano MF-HG20, 200GS (6-speed HG) (7603 Shimano MF-HG20, 200GS (6-speed HG), source 84 p38: 1993 X 14-16-18-20-22-24, Y 14-16-18-21-24-28, Z 14-17-20-24-28-32T.): previous source 173; old description `Shimano MF-HG20, 200GS (6-speed HG), Japan, 1990 manual: 6-speed Hyperglide freewheel, STI and SIS, brown with chrome low gear, 14-24 / 14-28 / 14-32T, 460g (14-28T)`. Applied: `1990 manual: 6-speed Hyperglide freewheel, STI and SIS, brown with chrome low gear, 14-24 / 14-28 / 14-32T, 460g (14-28T). 1993 X 14-16-18-20-22-24, Y 14-16-18-21-24-28, Z 14-17-20-24-28-32T.`.
- **7614** Shimano CN-UG50, Uniglide chain (7614 Shimano CN-UG50, Uniglide chain, source 84 p38: 1993: 335g per 114 links; chromized pins; bushingless.): previous source 275; old description `Shimano CN-UG50, Uniglide chain, Japan, 1990 manual: narrow Uniglide chain, black, 1/2 x 3/32in, STI compatible, 5 to 8-speed, HG / UG compatible`. Applied: `1990 manual: narrow Uniglide chain, black, 1/2 x 3/32in, STI compatible, 5 to 8-speed, HG / UG compatible. 1993: 335g per 114 links; chromized pins; bushingless.`.
- **7749** Shimano RD-TY15-GS / RD-TY15-SS, Tourney TY15 (7749 Shimano RD-TY15-GS / RD-TY15-SS, Tourney TY15, source 84 p39: 1993 GS 14-28T, 20T front / 34T total; SS 14T min, 24-28T max, 13T front / 28T total.): previous source 277; old description `5/6-speed SIS rear derailleur, Servo-Panta, Centeron pulley, chain retainer, steel. In 1996: GS 14-28T, 20T front difference, 34T total; SS 14T min, 24-28T max, 13T front difference, 28T total.`. Applied: `5/6-speed SIS rear derailleur, Servo-Panta, Centeron pulley, chain retainer, steel. In 1993 and 1996: GS 14-28T, 20T front difference, 34T total; SS 14T min, 24-28T max, 13T front difference, 28T total.`.
- **2224** Shimano MF-Z015, Z-Series / Tourney TY15 (2224 Shimano MF-Z015, Z-Series / Tourney TY15, source 84 p39: 1993: 14-28 is 14-17-20-24-28T.): previous source 84; old description `Shimano MF-Z015, Z-Series / Tourney TY15, Japan. 5-speed SIS freewheel, Uni-Glide teeth, brown, 14-28 or 14-17-19-21-24T (Jul 1992). 363g measured (14-24T).`. Applied: `5-speed SIS freewheel, Uni-Glide teeth, brown, 14-28 or 14-17-19-21-24T (Jul 1992). 363g measured (14-24T). 1993: 14-28 is 14-17-20-24-28T.`.
- **7753** Shimano FC-C700, 700CX (SG-X triple) (7753 Shimano FC-C700, 700CX (SG-X triple), source 84 p42: 1993: alloy crank and 42/32T rings, steel 20T ring.): previous source 174; old description `Shimano FC-C700, 700CX (SG-X triple), Japan, hybrid compact SG-X triple for Dual SIS, HyperDrive, 42-32-20T, 110 / 58mm BCD, 170 / 175mm, silver alloy, 730g (170mm w/o chain guard); BB-UN71`. Applied: `hybrid compact SG-X triple for Dual SIS, HyperDrive, 42-32-20T, 110 / 58mm BCD, 170 / 175mm, silver alloy, 730g (170mm w/o chain guard); BB-UN71. 1993: alloy crank and 42/32T rings, steel 20T ring.`.
- **7759** Shimano FC-C400, 400CX (SG-X triple) (7759 Shimano FC-C400, 400CX (SG-X triple), source 84 p43: 1993: alloy crank and 42/32T rings, steel 20T ring.): previous source 174; old description `Shimano FC-C400, 400CX (SG-X triple), Japan, hybrid compact SG-X triple for Dual SIS, low profile, 42-32-20T, 110 / 58mm BCD, 170 / 175mm, painted alloy; BB-UN51`. Applied: `hybrid compact SG-X triple for Dual SIS, low profile, 42-32-20T, 110 / 58mm BCD, 170 / 175mm, painted alloy; BB-UN51. 1993: alloy crank and 42/32T rings, steel 20T ring.`.
- **7754** Shimano FH-C070 / HB-C700, 700CX (7754 Shimano FH-C070 / HB-C700, 700CX, source 84 p42: 1993: rear axle 141 x 10mm, 45mm PCD; front 108 x 9mm, 38mm PCD, 32/36h.): previous source 174; old description `Shimano FH-C070 / HB-C700, 700CX, Japan, hybrid 7-speed SIS freehub for 11T HG cassette, Uni-Balance, contact seal, 130mm, 36 / 32h, 427g with QR; HB-C700 front 100mm, 228g`. Applied: `hybrid 7-speed SIS freehub for 11T HG cassette, Uni-Balance, contact seal, 130mm, 36 / 32h, 427g with QR; HB-C700 front 100mm, 228g. 1993: rear axle 141 x 10mm, 45mm PCD; front 108 x 9mm, 38mm PCD, 32/36h.`.
- **7760** Shimano FH-C040 / HB-C400, 400CX (7760 Shimano FH-C040 / HB-C400, 400CX, source 84 p43: 1993: rear axle 141 x 10mm, 45mm PCD; front 108 / 140 x 9mm, 38mm PCD.): previous source 174; old description `Shimano FH-C040 / HB-C400, 400CX, Japan, hybrid 7-speed SIS freehub for 11T HG cassette, Uni-Balance, 130mm, 32 / 36h; HB-C400 front 100mm, QR or nut, 228g; rear 432g.`. Applied: `hybrid 7-speed SIS freehub for 11T HG cassette, Uni-Balance, 130mm, 32 / 36h; HB-C400 front 100mm, QR or nut, 228g; rear 432g. 1993: rear axle 141 x 10mm, 45mm PCD; front 108 / 140 x 9mm, 38mm PCD.`.
- **2482** Shimano FD-C700 / FD-C701, 700CX (2482 Shimano FD-C700 / FD-C701, 700CX, source 84 p42: 1993: 63–66 degree chainstay angle.): previous source 84; old description `Shimano FD-C700 / FD-C701, 700CX, Japan. Hybrid front for Dual SIS, new for 1993, FD-C701 top route, trailing-action pantograph, rigid guide, 22T (round SG), 28.0-34.9mm, silver, 121g (FD-C700) (Jul 1992).`. Applied: `Hybrid front for Dual SIS, new for 1993, FD-C701 top route, trailing-action pantograph, rigid guide, 22T (round SG), 28.0-34.9mm, silver, 121g (FD-C700) (Jul 1992). 1993: 63–66 degree chainstay angle.`.
- **2471** Shimano FD-C400 / FD-C401, 400CX (2471 Shimano FD-C400 / FD-C401, 400CX, source 84 p43: 1993: 63–66 degree chainstay angle.): previous source 174; old description `Shimano FD-C400 / FD-C401, 400CX, Japan. Hybrid front for Dual SIS, new for 1993, FD-C401 top route, trailing-action pantograph, rigid guide, 22T (round SG), 28.0-34.9mm, painted alloy (Jul 1992).`. Applied: `Hybrid front for Dual SIS, new for 1993, FD-C401 top route, trailing-action pantograph, rigid guide, 22T (round SG), 28.0-34.9mm, painted alloy (Jul 1992). 1993: 63–66 degree chainstay angle.`.
- **6365** Shimano ST-7400, Dura-Ace (Dual Control) (6365 Shimano ST-7400, Dura-Ace (Dual Control), source 84 p46: 1993: 480g pair; clamp 23.8–24.2mm.): previous source 83; old description `First road STI brake/shift lever, new for 1991, 8-speed SIS, Super SLR, SM-ST74 stopper. 1992 specifies BR-7403 and lined SLR cable. Maker 560g pair (1990/1992), 480g pair (1994); 332.7g average measured.`. Applied: `First road STI brake/shift lever, new for 1991, 8-speed SIS, Super SLR, SM-ST74 stopper. 1992 specifies BR-7403 and lined SLR cable. Maker 560g pair (1990/1992), 480g pair (1994); 332.7g average measured. 1993: 480g pair; clamp 23.8–24.2mm.`.
- **3562** Shimano FH-7403-HG / HB-7400-F, Dura-Ace (8-speed HG) (3562 Shimano FH-7403-HG / HB-7400-F, Dura-Ace (8-speed HG), source 84 p48: 1993 rear: 141 x 10mm axle, 44mm PCD, stainless balls, lube ports.): previous source 277; old description `8-speed UG/HG freehub, lip seal, 130mm, 28–36H; 1990 maker 439g with QR, 1996 467g. HB-7400-F front 100mm, 1990 228g, 1996 235g. 256.5g average measured.`. Applied: `8-speed UG/HG freehub, lip seal, 130mm, 28–36H; 1990 maker 439g with QR, 1996 467g. HB-7400-F front 100mm, 1990 228g, 1996 235g. 256.5g average measured. 1993 rear: 141 x 10mm axle, 44mm PCD, stainless balls, lube ports.`.
- **3563** Shimano FH-7463-HG, Dura-Ace (disc-wheel freehub) (3563 Shimano FH-7463-HG, Dura-Ace (disc-wheel freehub), source 84 p48: 1993: 10mm axle, 42.65mm chainline, stainless balls.): previous source 277; old description `Shimano FH-7463-HG, Dura-Ace (disc-wheel freehub), Japan. 8-speed HG freehub exclusively for disc wheels, lip seal, Uni-Balance, lube ports, 130mm, axle 141mm, buff anodized, 646g with QR (Aug 1991).`. Applied: `8-speed HG freehub exclusively for disc wheels, lip seal, Uni-Balance, lube ports, 130mm, axle 141mm, buff anodized, 646g with QR (Aug 1991). 1993: 10mm axle, 42.65mm chainline, stainless balls.`.
- **1838** Shimano FC-A550-SG / FC-A550-BP, RX100 (Conflicts omitted: p63/p65 CN-HG70 finish; p49/p63 French M26 versus earlier M25;): previous source 83; old description `SG or Biopace double LD, narrow chain; Biopace SG 52/42 or SG 53/42, 52/42T; 165/170mm, 700g (52/42, 170mm). 1990/1991 BB-A550 or BB-UN10; 1992 BB-A550 or BB-UN50. BB-A550 327g.`. Applied: `SG or Biopace double LD, narrow chain; Biopace SG 52/42 or SG 53/42, 52/42T; 165/170mm, plus 175mm in 1993; 700g (52/42, 170mm). 1990/1991 BB-A550 or BB-UN10; 1992 BB-A550 or BB-UN50. BB-A550 327g.`.
- **2531** Shimano FD-A550-B / FD-A550-F, RX100 (p64; component 2531; previous source_ref 77; new description 155 characters.): previous source 77; old description `Shimano FD-A550-B / FD-A550-F, RX100, Japan. Band / Italian front, leading-action pantograph, compact, 14T, 100g (band), barrel finish (1990 manual). 104g.`. Applied: `Band / Italian braze-on front, leading-action pantograph, compact, 14T, 28–28.6mm band, 37–51mm band stroke, barrel finish. Maker 100g band; 104g measured.`.
- **3087** Shimano HP-6400, 600 Ultegra (p57; component 3087; previous source_ref 79; new description 177 characters.): previous source 79; old description `Shimano HP-6400, 600 Ultegra, Japan. Compact sealed head parts, alloy cups, Cr-Mo burnished races, stainless fork cone, 100g, BC 1 x 24 or French M25 x 1.0 (Oct, Dec 1987). 99g measured.`. Applied: `Compact sealed headset, alloy cups, Cr-Mo burnished races, stainless fork cone, BC 1 x 24 or French M25 x 1.0. 33.5mm stack (22mm upper, 11.5mm lower). Maker 100g; 99g measured.`.
- **3535** Shimano FH-6402-HG, 600 Ultegra (8-speed HG) (p56; component 3535; previous source_ref 275; new description 154 characters.): previous source 275; old description `8-speed HG freehub, new for 1992, lip seal, Uni-Balance, 130mm, axle 141mm, 28/32/36H, buff anodized. Maker 426g with QR (1991); 428g (1997).`. Applied: `8-speed UG/HG freehub, new for 1992, lip seal, Uni-Balance, 130mm, axle 141mm, 28/32/36H, 44mm PCD, buff anodized. Maker 426g with QR (1991); 428g (1997).`.
- **3951** Shimano PD-A525 (p65; component 3951; previous source_ref 353; new description 219 characters.): previous source 353; old description `Shimano PD-A525, Japan. SPD sport / touring pedal, new for 1992, one-sided binding, alloy body white / purple, steel binding, Cr-Mo axle, 390g pair, SM-PD30 reflector, for SH-A100 shoe (Aug 1991). 392g measured.`. Applied: `SPD sport/touring pedal, new for 1992, one-sided binding, alloy white/purple body, steel binding, Cr-Mo axle, 31° clearance, adjustable cleat tension, SM-PD30 reflector, for SH-A100 shoe. Maker 390g pair; 392g measured.`.
- **3956** Shimano PD-1056, 105SC (p61; component 3956; previous source_ref 77; new description 173 characters.): previous source 77; old description `Shimano PD-1056, 105SC, Japan. Clipless pedal, 34 deg clearance, S / M two release modes, cartridge axle, adjustable cleat tension, 460g pair, cleat 105g (1990 manual). 457g measured.`. Applied: `Clipless pedal, Shimano/Look cleats, 34° clearance, S/M release modes, cartridge axle, adjustable cleat tension; maker 460g pair plus 105g cleat and hardware. 457g measured.`.
- **4532** Shimano RD-A550-GS / RD-A550-SS, RX100 (p64; component 4532; previous source_ref 174; new description 184 characters.): previous source 174; old description `6/7-speed SIS rear, sintered and Centeron pulleys, B-tension. SS short: 28T capacity, 280g; GS long: 12-30T sprockets, 20T front difference, 36T capacity, 302g. Measured 280g.`. Applied: `6/7-speed SIS rear, sintered and Centeron pulleys, B-tension. SS: 12–28T, 13T front difference, 28T capacity, 280g; GS: 12–30T, 20T front difference, 36T capacity, 302g. Measured 280g.`.
- **5889** Shimano SP-6400-A, 600 Ultegra (round A type) (p57; component 5889; previous source_ref 277; new description 169 characters.): previous source 277; old description `Round aero seatpost, anodized aluminium, hexagon release, 205mm long. 1996 diameters 25.0/25.8/26.0/26.6/26.8/27.0/27.2mm; 284g.`. Applied: `Round aero seatpost, anodized aluminium, hexagon release, 205mm. 1993 diameters 25/25.4/25.8/26/26.2/26.4/26.6/26.8/27/27.2mm; 1996 25/25.8/26/26.6/26.8/27/27.2mm. 284g.`.
- **5890** Shimano SP-6400-B, 600 Ultegra (semi-oval B type) (p57; component 5890; previous source_ref 277; new description 207 characters.): previous source 277; old description `Semi-oval aero seatpost, anodized aluminium, hexagon release, 205mm long. 1996 diameters 25.0/25.8/26.0/26.6/26.8/27.0/27.2mm; maker 284g (27.2mm, 1987), 286g (1996).`. Applied: `Semi-oval aero seatpost, anodized aluminium, hexagon release, 205mm. 1993 diameters 25/25.4/25.8/26/26.2/26.4/26.6/26.8/27/27.2mm; 1996 25/25.8/26/26.6/26.8/27/27.2mm. Maker 284g (27.2mm, 1987), 286g (1996).`.
- **6189** Shimano SL-A550-FCAI / SL-A550-BCAI, RX100 (p64; component 6189; previous source_ref 83; new description 194 characters.): previous source 83; old description `Shimano SL-A550-FCAI / SL-A550-BCAI, RX100, Japan. 7-speed SIS / friction down-tube lever, Light Action, sealed, 30 deg offset, 72g (FCAI), 28.6mm (1990 manual); -T-FCAI / -T-BCAI versions for triple chainwheel (Aug 1991).`. Applied: `7-speed SIS/friction down-tube levers, sealed Light Action, 28.6mm; FCAI braze-on 72g, BCAI band. Triple -T-FCAI/-T-BCAI versions; 30° offset excludes triple. Seen in 1990; triple by Aug 1991.`.
- **7210** Shimano SS-7600, Dura-Ace 7600 (p51; component 7210; previous source_ref 275; new description 117 characters.): previous source 275; old description `Shimano SS-7600, Dura-Ace 7600, Japan. Track hub sprocket, Cr-Mo, BC 1.37 x 24, 1/2 x 1/8 or 3/32in, 13-16T, 31 / 38 / 44 / 53g (Jan 1986, 1988).`. Applied: `Track hub sprocket, Cr-Mo, BC 1.37 x 24, 1/2 x 1/8 or 3/32in, 13–16T. Maker 1/8in weights: 13/14/15/16T 31/38/44/53g.`.
- **7567** Shimano CS-HG70, 7-speed Hyperglide cassette (p65; component 7567; previous source_ref 77; new description 217 characters.): previous source 77; old description `7-speed silver Hyperglide cassette. 1990 road J/I/H/E; ATB E/G/F/K 325g. 1991/96 road E/H/I/J/L/M. I with spacer: 1990 286g p24 / 325g p28; 1991 286g p37 / 325g p40. 1992 E 325g with spacer. 105SC, RX100, Deore DX/LX.`. Applied: `7-speed silver HG cassette. 1990 road J/I/H/E, ATB E/G/F/K 325g; 1991/96 road E/H/I/J/L/M. I with spacer: 1990 286g p24/325g p28; 1991 286g p37/325g p40. E: 1992 325g with spacer, 1993 309g. 105SC, RX100, Deore DX/LX.`.
- **7676** Shimano HP-R501 (p65; component 7676; previous source_ref 173; new description 177 characters.): previous source 173; old description `Shimano HP-R501, Japan, new for 1992, 1-1/8in version of HP-R500, BC 1-1/8 x 26, sealed, steel lock nut, resin cups, black, 121g (HP-R500)`. Applied: `1-1/8in HP-R500 variant, new for 1992; BC 1-1/8 x 26, 34/30mm upper/lower races, 33.5mm stack, sealed, steel locknut, resin cups, black. HP-R500 121g; R501 weight not specified.`.
- **7706** Shimano BB-UN71, Deore XT (p55, 61; component 7706; previous source_ref 174; new description 173 characters.): previous source 174; old description `Shimano BB-UN71, Deore XT, Japan, sealed cartridge bottom bracket, easy installation, full sealing, maintenance free, 68 / 70 / 73mm shells, 280g (122.5); spindles 107-127.5mm, chainline 43.5-50; also 600 Ultegra (115mm, 272g), 105SC, 700CX`. Applied: `Sealed cartridge BB, 68/70/73mm shells, 107–127.5mm spindles, 43.5–50mm chainline; 280g (122.5mm). 1993 600 Ultegra 115mm and 105SC 107mm each 272g; also Deore XT and 700CX.`.
- **9712** Shimano HB-6400, 600 Ultegra (p56; component 9712; previous source_ref 84; new description 123 characters.): previous source 84; old description `Front hub, 100mm over locknut, 108mm axle, 36 / 32 / 28H, 38mm spoke hole circle, forged aluminium, anodized, 212g`. Applied: `Front hub, 100mm over locknut, 108mm axle, 36 / 32 / 28H, 38mm spoke hole circle, forged aluminium, anodized, 212g with QR.`.
- **7707** Shimano BB-UN51, Deore DX / Deore LX (p31; component 7707; BB-UN51 Exage ES specifies 317g at 113mm. Preserve RX100 and other evidence.): previous source 84; old description `Shimano BB-UN51, Deore DX / Deore LX, Japan, sealed cartridge bottom bracket, easy assembly, full sealing, 107-127.5mm spindles, 68 / 70 / 73mm shells, 312g (125mm), chainline 43.5-50; RX100 374g (115mm, 1993); also Exage ES, STX, 105SC, 400CX`. Applied: `Sealed cartridge BB, 107-127.5mm spindles, 68/70/73mm shells, chainline 43.5-50mm; 312g (125mm). 1993: Exage ES 317g (113mm), RX100 374g (115mm); also Deore DX/LX, STX, 105SC, 400CX.`.

The before/after Shimano duplicate scan remained at 12 groups / 16 candidate pairs; the 1993 FD-M650 normal-band and endless-band configurations (2487/2488) remain separate. The 3534 / 9712 hub overlap is retained pending better identity evidence. Across 24,829 bike specs, generated/live comparison showed the same 15 pre-existing lost mappings, zero gains and zero changed mappings as the baseline. The whole-database quality report had zero errors and the same 1,977 review flags.

Source cautions retained: p21 prints PD-MT60 212g per pair against 412g in 1991; p27 PD-M550 body material conflicts with the prior resin description; p9/p42 PD-M737 material differs from older descriptions; p31, p42, p63 and p65 give inconsistent CN-HG70 weight or pin-link finishes; p38 and p39 differ on BL-TY20 bracket material; p43 labels the photographed cassette CS-HG50-C but its table says CS-HG70-C. These were not resolved by overwriting conflicting evidence. Seatpost quick releases SQ-M900/SQ-M730, chain deflector DF-M730, tools, small fittings and footwear fall outside the component categories used for this ingest.

## Shimano "'94 Bicycle System Components", English (E) dealer's product manual — printed 08.1993 (disraeligears.co.uk, 84 images)

- `data_source` 173, label "Shimano Bicycle System Components 1994,
  European edition (printed 08.1993)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_94_august_1993.html
  (images `00_main_images/..._page_NN_main_image.jpg`, page N = printed page
  N, bound to shimano94.pdf). 1994 model year. Rear cover "Aug. 1993 SEGH
  Printed in Belgium", Shimano (Europa) GmbH + Shimano American Corp. +
  Shimano Inc., European distributor list: the European printing, front
  "English (E)". A sibling "'94 (November 1993)" document is linked from
  the page and was not read. All 84 pages read: 57-65 are Advanced
  Features (p59 Dual SIS and p61 Dual Control compatibility charts, both
  with a BB column; p62 HyperDrive-C; p64-65 M-System), 74-83 SPD footwear
  and accessories (no DB category), 84 rear cover.
- Groups: XTR M900, Deore XT M737 (redone), Deore LX M563/M564
  HyperDrive-C and M560, STX (MC30 / MC31-CH Special Edition, new), Alivio
  (MC10 / MC11, new), Altus C50 (CT50, new), Tourney 30 / 20 / 15, MJ youth
  (new), 700CX / 400CX, Dura-Ace 7400 and track 7600, 600 Ultegra 6400,
  105SC 1055 / 1056, RX100 A550 / A551. p68 has the cartridge BB chart
  (spindle / stamped marking / shell / chainline by crankset); p73 the BB
  tools (TL-UN72 names UN90 / 91, UN70 / 71, UN50 / 51, CS10 / 11 / 20 / 21,
  LP20 / 30). BB-UN72, BB-UN73 and BB-7700 are NOT in it (later parts).
  p59 BB per group: XTR UN91; Deore XT M737 UN91 / UN71; Deore LX M563
  UN71 / UN51 and M560 UN71 / UN51; STX UN51 / LP30; Alivio LP20; Altus
  C50 and Tourney 30 CS11 / CS21; MJ LP30 / LP20; 700CX UN71 / UN51 / LP30;
  400CX UN51 / LP30. p61: Dura-Ace FC-7410 + BB-7410, 600 Ultegra FC-6400
  + UN71, 105SC FC-1056 + UN51, RX100 FC-A551 + UN51.
- year_to -> 1994 on 61 rows listed as current: Dura-Ace PD-7410; 600
  Ultegra SL-6401, SL-BS64-8, PD-6402, CS-HG90-8, CN-HG90, FC-6400 (1789);
  105SC BR-1055 / BL-1055 / HB-1055 / FH-1056 / CS-HG70-8 / CS-HG70 /
  CN-HG70; RX100 PD-A525 / PD-A550, HP-R500 / R501, CN-HG50; XTR ST / CS /
  SP / FC / FH-M900; Deore XT PD-M737, CN-HG91, CS-M737, SP-M730; Deore LX
  FC / FD / ST / HB / FH-M560, PD-M550 / M525; STX ST-MC30; 700CX / 400CX
  (11 rows); Tourney RD-TY20, FD-TY25, FC-TY20/21, RD-TY15, SL-MY15,
  CN-UG50, MF-HG20; BB 7706, 7707, 7719, 7737, 7196. Earlier start: 4533
  RD-A551-GS 1996 -> 1994 (this GS attribution is questioned by the 1994
  full-range review below), 6368 ST-A550 NULL -> 1994-1994.
- Retitled (old titles): 133 "Shimano BB-7410, Dura Ace 7410" -> "BB-7410,
  Dura-Ace 7400" (FC-7410 only, 103mm SS103, 43.5 chainline, 230g); 142
  "Shimano BB-UN90, XTR M900" -> "BB-UN90 / BB-UN91, XTR M900", 1992-1994.
  search_text rewritten on both. Descriptions of 7706 / 7707 / 7719 gained
  chainline and the 1994 crankset pairings; 7737 BB-CS21 / CS11 gained
  Altus C50 and Tourney 30 / 20 / 15 (p59 chart).
- Merged / deleted: 7705 "Shimano BB-UN91, XTR / Dura-Ace" (1993-1993,
  source_ref 84, search_text "Shimano BB-UN91 XTR Dura-Ace") into 142. No
  bike_spec links, no generator override. Its "also Dura-Ace 115mm for
  FC-7402" note was dropped: the '94 chart pairs only FC-7410 with BB-7410.
  A later source naming "BB-UN91 ... Dura-Ace" is the same part as 142.
- Left: 133 BB-7410 year_from 1993 although FC-7410 (1821) starts 1994
  (checked 2026-10-26: the '93 catalogue pp. 47-51 has FC-7402-SG + BB-UN91
  and no FC-7410 / BB-7410, so 133 was moved to 1994); 3088 HP-6500 is dated 1990-1990 but the
  catalogue calls the cartridge HP-6500 new for 1994; 3534 HB-6400-F
  (1988-1991) is shown on p48 but shares a row with FH-6400-6/7; 7618
  SL-MY20 (1990-91) is shown on p34 but left, as 1992-93 is unattested.
- At the original pass, not yet added (about 60 codes, the new 1994 off-road and entry-level
  parts): XTR SQ-M900; Deore XT ST / RD / FC / HB-M737 / M738, SM-CS80,
  HP-M741 / M742, SQ-M730, DF-M730; Deore LX M563 / M564 ST, RD, FC, HB, FH,
  HP and SP-M560; STX MC30 / MC31-CH; Alivio MC10 / MC11; Altus C50 CT50;
  Tourney 30 TY30 / BR-TY22-23 / BL-TY21; MJ10 / MJ12; RX100 FD-A551,
  SL-A551, FC-A551, FH-A551. BB-A551 does not exist (RX100 uses BB-UN51).

### 1994 catalogue remaining-range triage — 2026-11-22, historical

This initial triage preceded the full reconciliation below. The historical
missing-code list above was partly addressed by the 1995 catalogue pass, so it
is not a current missing-row count. At triage, a title and description code
search and visual inspection of the 1994 manual pp.32–36 confirmed further
material suitable for reconciliation. [P.32](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_94_august_1993_page_32_main_image.jpg)
shows the Altus C50 RD/FD/ST/SL/BR/BL/FC-CT50 and BR-CT51, with specifications;
no exact CT50/CT51 code was then found in titles or descriptions. That search
alone does not exclude an uncoded family row. [P.33](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_94_august_1993_page_33_main_image.jpg)
shows RD-TY30, FD-TY30, BR-TY22/23 and BL-TY21; existing 9663, 9706, 9670
and 9707 then had starts of 1996 despite the 1994 attestation. The 1994 MJ group
photo on p.36 shows RD/FD/HB/FH/BR-MJ10, while 8725, 8726, 8729, 8731 and
8732 then started in 1995. The later pass below checks variant identity, bike
links and generator ranges before changes; the catalogue gives availability,
not definitive production start dates. No DB updates or new catalogue
inventory were made in this triage; source 173 remains registered.

### 1994 full catalogue reconciliation — applied and validated, 2026-11-23

The August 1993 English edition was inventoried against current database
records: product ranges pp.6–56, compatibility/technical material pp.57–73;
cover, introductory material, tools and footwear/accessories are out of
component scope. Original scans follow the p.32 URL pattern above; the
temporary inventory and review files were removed after validation.

Applied 36 guarded updates and 35 conditional inserts (12305–12339).
Seventeen start dates move earlier to the 1994 attestation, three end dates
extend to 1994, and three start dates move later: HP-6500 **3088** and PD-6500
**3979** from the weak 1990 bucket to 1994, and ST-MC30 **6369** from 1993 to
1994. P.47 explicitly calls the headset and pedal new for 1994; p.25 calls the
STX group new, and the full 1993 range omits ST-MC30. The 1994 edition was
printed in August 1993; these model years are not physical production boundaries.
Both 6500 rows have no linked bikes; 6369 is linked to two 1994 specs. Source
173 remains the existing catalogue record.

The new entries cover Altus C50, standard and Chromica STX, Alivio,
Tourney, RD-M563 and ST-M737. RD-MC10's resin plate and RD-MC11's aluminium
plate are directly distinguished on p.31; 1994 STX Special Edition's Chromica
finish is explicitly distinguished from standard STX. MC30-CH is named in the
p.24 photograph and p.26 table; the p.27 ST-MC31-CH diagram caption conflicts,
so it is not treated as a separate model. Crank bolt circles of 95/58mm are
reported as printed, without silently substituting 94/58mm. PD-M350 was found
as existing 7200 and is updated, not duplicated. Proposed new model codes were
searched across current titles; an uncoded specimen may still require a later
identity crosswalk. Preflight matched all 36 update guards and found none of
the 35 insert-guard codes in current titles. All 36 updates and 35 inserts
affected one row each; exact readback checked titles, descriptions, dates,
categories, groups, UUIDs and search text. The identical rerun affected zero
rows. The normal duplicate candidates were unchanged; near and parenthetical
scans found none. The generator/live comparison was identical before and
after, including 15 pre-existing lost matches. No bike links changed. The
quality report had zero errors and the same review findings count before and
after.

Inserted model evidence: p.16 ST-M737; p.20 RD-M563; p.26 Special Edition
STX; p.29 standard STX; p.31 Alivio; p.32 Altus C50; p.33 SL-TY30-L. Separate
maker parts documentation labels RD-M563 versus M565 and ST-M737 versus M738;
their catalogue codes identify separate offered models, not a claim that their
appearance or weight alone establishes a different construction.

P.54's unsuffixed RD-A551 has 28T maximum and 28T capacity, matching the
short-cage 10876; its SS identification is inferred rather than printed.
The 1994 start previously attributed to RD-A551-GS 4533 rests on that unsuffixed
entry and is not established. [Shimano SI-52D0C](https://si.shimano.com/es/pdfs/si/52D0C/SI-52D0C-000-00-SPA.pdf),
dated October 1996 in the English reproduction, specifies 26T maximum/35T
capacity for A551-GS, while the 1998 US catalogue prints
30T/36T for that code; keep the edition conflict and investigate the GS date
and code crosswalk separately. No GS date or description change was made.

#### RD-A551-GS source comparison — 2026-11-23

The [1996 manual p.57](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_96_page_57.html) lists unsuffixed A551 at 28T maximum / 28T total, and **A550-GS** at 30T / 36T, 20T front difference. The [1998 US catalogue pp.57–58](https://www.charlie-taylor.net/bikes/library/shimano/1998/large/98Shimano57-58.jpg) instead lists **A551-GS** with 30T / 36T and 20T front difference. [Shimano SI-52D0C](https://si.shimano.com/en/pdfs/si/52D0C/SI-52D0C-000-00-ENG.pdf) explicitly names A551-GS and specifies 26T maximum, 12T minimum, 22T front difference and 35T total. The 1998 numbers repeat the earlier A550-GS values; this resemblance does not prove a copying error or a physical revision. Do not infer that the 1996 chart proves A551-GS was unavailable. Seek a dated explicitly GS-labelled early source to establish the first attestation.

4533 retains 1994–1998 and source 365; its previous description was `8-speed rear derailleur, 30T max, 12T min, 20T front difference, 36T capacity.` Applied a description-only update preserving both conflicting maker specifications. Readback confirmed the 193-character description, unchanged dates and source; a repeat update affected zero rows. Neither 4533 nor short-cage 10876 has a live bike link; the generator includes an RX100 year restriction and an unrelated 4532 override. Shimano's near-duplicate scan found zero pairs before and after. Generator/live comparison covered 118 catalogues and 24,829 specs, with the same 15 known Huret discrepancies and no gains or changed mappings before and after.

Early GS source follow-up, 2026-11-23: searched for explicitly GS-coded 1994–97 maker material and bike fitments. The earliest dated maker source located remains the October 1996 SI-52D0C English instruction above; the 1994 and 1996 catalogue entries are unsuffixed. [VeloBase](https://velobase.com/Pages/ViewComponent.aspx?ID=D90CAC77-A204-4E0C-A7A2-1F00469AF462) claims a 1996 model-year start but supplies no independent dated source for that claim. This does not establish either a 1994 or 1996 production start. Live readback confirms 4533 remains 1994–1998 and neither 4533 nor 10876 has linked bike specs. Seek a new dated coded source or original fitment lead before repeating the hunt; no DB or generator changes were made.

Follow-up, 2026-11-24: [Shimano SI-53Y0B](https://si.shimano.com/en/pdfs/si/53Y0B/SI-53Y0B-000-00-ENG.pdf), copyright July 1993, names unsuffixed RD-A551 and gives 28T largest sprocket, 12T smallest, 13T front difference and 28T total capacity; the capacity table is stated with the B-tension bolt fully tightened. This is earlier evidence for A551, with the same short-cage-like capacities as the 1994 catalogue, but it does not name A551-GS and cannot establish 4533's start. A [seller aggregation](https://neloscycles.com/Derailleurs-Rear-Shimano-Rx100/) describes an RD-A551 as a long-cage “SGS” and claims date code PL; the code and cage have not been independently verified from photographs and the claimed suffix is not a maker crosswalk. It is a specimen lead only. Searches did not produce an earlier GS-coded maker source or a maker explanation reconciling the two capacity tables. Retain both conflicting specifications and the existing dates pending stronger evidence; no database or generator changes were made.

Cinelli / MC32 follow-up, 2026-11-24: [Shimano SI-F220B](https://si.shimano.com/en/pdfs/si/F220B/SI-F220B-000-00-ENG.pdf), copyright October 1994, explicitly specifies FC-MC32 and 42/32/22T for STX; this is a dated maker attestation earlier than the 1995 catalogue, not a 1993 production-start proof. [Shimano SI-68E0B](https://si.shimano.com/de/pdfs/si/68E0B/SI-68E0B-000-00-GER_FRA.pdf), copyright September 1994, identifies ST-MC32, not the rear derailleur. A [seller](https://www.hoopriderparts.com/product/shimano-rd-mc32-stx-long-cage-rearderailleur) describes an RD-MC32 as date-stamped 1994, but the visible listing gives no readable stamp; treat it as a specimen lead, not a verified date or Cinelli fitment. A second [specimen account](https://www.muzarde.com/les-codes-dates-des-composants-japonais-vintage/) describes MC32 crank arms marked SH / HS and interprets SH as August 1994; its reversed stamp and decoding are qualifications, not evidence of a 1993 start. None establishes the original Cinelli parts. Live readback: specs 20155 and 20157 link 6369 ST-MC30; 20159 links 4537 RD-MC32; 20160 links 1843 FC-MC32. The 1994 maker table's Special Edition alternatives 12307 RD-MC31-CH and 12311 FC-MC31-CH are plausible, not proved fitments. The original links and generator overrides remain suspect; no database, dates or generator changes were made.

The 1994 Cinelli Argento Vivo source gives only "Shimano STX S.E."; live
specs 20155/20157 point to standard 6369, and 20159/20160 to later MC32
rear/crank rows 4537/1843. The 1994 Shimano Special Edition group lists
Chromica MC30-CH/MC31-CH models, but the bike's individual codes and working
year are not directly printed; the available original photo does not resolve
the crank code. These links are suspect, not yet proven wrong at component
level. MC32's 1993 starts are held pending that fitment review. No link or
generator change was made. Other holds include 1994 non-A versus 1995
-A hubs, the SP-M560/SP-M650 catalogue label discrepancy, and CS-HG70-C
gearing/configuration conflicts. P.21's SP-M560 label contrasts with p.18's
SP-M650 and the matching 325g/360mm specification; p.38's CS-HG70-C ab
11–19T differs from the 11–21T previously recorded on 7755 and the 1995 tables. The 1993 review subsequently recorded both dated configurations on 7755; the 1995 internal gearing conflict remains unresolved.

**2026-11-28 Argento Vivo follow-up.** Linked the 1994 Special Edition brakes, front derailleur and rear freehub by group and the PD-M323 pedals by the printed code. The earlier fitment and date review still applies to the existing controls, rear derailleur and crank. [Cinelli link evidence and validation](../../../ingest-bike-specs/references/known-catalogs/cinelli.md#argento-vivo-stx-special-edition-and-named-parts--2026-11-28).

#### RX100 A551 short- and long-cage parts crosswalk — 2026-12-02

Shimano sheet **9307-1390** is headed 1994 and depicts the unsuffixed eight-speed RD-A551 with a short cage. It gives 273 g, 12–28T, 13T front difference and 28T total capacity. The September 1997 revision **9709-1390A**, headed 1998, labels **RD-A551-SS** and **RD-A551-GS** separately. It retains the earlier outer plate **51J 9803** and inner plate **54A 0820** for SS, confirming the short-cage crosswalk previously inferred from capacity. GS uses outer plate **51J 9806**, inner plate **52D 0900**, B-axle **51J 9805** and B-tension spring **52C 1100**. The standard axle and spring are **51J 9801** and **54A 2200**. The revised sheet supplies no capacity table. October 1996 SI-52D0C remains the earliest verified GS-specific source and its 26T/35T figures still differ from the 1998 US catalogue. [1994 parts sheet](https://www.disraeligears.co.uk/site/shimano_rx100_a551_exploded_view_-_1390_july_1993.html) · [1998 parts sheet](https://www.disraeligears.co.uk/site/shimano_rx100_a551_series_exploded_view_-_1390a_september_1997.html) · [1996 service sheet](https://si.shimano.com/en/pdfs/si/52D0C/SI-52D0C-000-00-ENG.pdf).

**Applied and verified on user approval, 2026-12-02.** Registered sheet 1390A as source **613** and updated GS 4533 and SS 10876 with the distinguishing parts. Readback confirmed source 613, full descriptions of 222 and 182 characters, 1994–98 dates and zero bike links. The GS description retains both sets of ratings and its start remains provisional. SQL replay affected zero rows. To reverse, verify the new descriptions and source 613, then restore the values below. Check for other references before removing source 613.

| ID | Previous description | Previous source |
| --- | --- | --- |
| 4533 | `8-speed rear derailleur. 1998 catalogue: 12-30T, 20T front difference, 36T capacity. Shimano SI-52D0C: 12-26T, 22T front difference, 35T capacity; the conflicting specifications are unresolved.` | 365 |
| 10876 | `Short-cage 7/8-speed RX100 rear derailleur, 28T max, 12T min, 13T front difference and 28T capacity. 1994 catalogue lists an unsuffixed RD-A551 with these figures; SS identity inferred from capacities.` | 173 |

#### RX100 A551 GS date correction — 2026-12-02

Public API readback found 4533 (GS) and 10876 (SS) both at 1994–1998 and both citing 1390A, source 613. The original 9307-1390 drawing is headed **1994** and shows the short cage. The later parts sheet assigns that same **51J 9803 / 54A 0820** plate pair to SS and different parts to GS. This resolves the identity of the specific 1994 entry used to backdate 4533. The July 1993 instructions likewise give the unsuffixed model the short cage ratings. A photographed retail specimen described as 1993 shows the compact cage profile, but the available views do not verify the production stamp. October 1996 SI-52D0C is the earliest verified calendar-year source that explicitly names GS. [1994 parts drawing](https://www.disraeligears.co.uk/site/00_main_images/shimano_spare_parts_catalogue_-_1994_to_2004_s5r_p1r_main_image.jpg) · [1993 instructions](https://si.shimano.com/en/pdfs/si/53Y0B/SI-53Y0B-000-00-ENG.pdf) · [Specimen gallery](https://www.velosaloon.com/products/shimano-rx100-rd-a551-8-speed-rear-derailleur-from-1993) · [October 1996 instructions](https://si.shimano.com/en/pdfs/si/52D0C/SI-52D0C-000-00-ENG.pdf).

**Applied and validated on user approval, 2026-12-02.** Moved `year_from` for 4533 from **1994 to 1996**, the earliest verified GS attestation. Actual introduction remains unknown. The guarded update checked the GS identity, source 613, old dates and absence of bike links. Production MySQL changed one row, then zero on replay. Readback confirmed 4533 at 1996–1998 and SS 10876 at 1994–1998, both with source 613, their previous descriptions and zero linked specs. Eros spec 1544 still points to A550 4532. Both published GS capacity figures remain in the description pending revision-specific evidence. To reverse, confirm the same GS identity, source and 1996–1998 bounds before restoring `year_from = '1994'`.

The 1989–1993 RX100 and 1993 Eros overrides still resolve to 4532. The generator comments now reflect the GS attestation and the Eros mapping. The live comparison across 118 catalogues and 24,866 specs reproduced the same 15 pre-existing lost proposals, with zero gains or changed mappings. Data-quality findings matched the baseline with zero errors. The Shimano near-duplicate comparison found zero pairs before and after.

##### RX100 GS capacity and catalogue carryover — 2026-12-04

Shimano's **1997** catalogue, printed September 1996, p. 61 assigns 12–30T, 20T front difference, 36T total capacity and 302 g to the **seven-speed RD-A550-GS**. Its adjacent eight-speed RD-A551 has 12–28T, 13T front difference and 28T capacity, the short-cage ratings. The **1998** chart, p. 58, labels the GS column **eight-speed RD-A551-GS** and repeats all four tooth figures from the earlier A550-GS column. It also lists the RX100 triple FC-A550-T as 52/42/30T in that column, a 22T front difference against the printed 20T rear-derailleur figure. October 1996 SI-52D0C names RD-A551-GS and gives 12–26T, 22T front difference and 35T total. The 1998 chart's internal inconsistency and the repeated A550-GS figures support a possible catalogue carryover. A Shimano correction or revision-specific table is still needed to establish why the ratings differ. [1997 p. 61](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_97_page_61_main_image.jpg) · [September 1996 colophon](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_97_page_94_main_image.jpg) · [1998 pp. 57–58](https://www.charlie-taylor.net/bikes/library/shimano/1998/large/98Shimano57-58.jpg) · [Shimano SI-52D0C](https://si.shimano.com/en/pdfs/si/52D0C/SI-52D0C-000-00-ENG.pdf).

The same service sheet gives the same GS limits for **RD-1056-GS**, while the 1997 and 1998 catalogues give that 105 SC model 11–28T, 22T front difference and 36T total. Its October 1995 and September 1997 parts drawings agree on the GS outer plate `52D 9803`, inner plate `52D 0900`, B-axle `52D 9801` and spring `52C 1100`. The September 1997 RX100 sheet shares the inner plate and spring but specifies its own outer plate and B-axle. The parallel conflict on the 105 SC, with the same key part codes either side of the instructions, is further reason to avoid inferring an RX100 hardware revision from the rating differences alone. Shimano's 1999 catalogue p. 56 lists unsuffixed RD-A551 in the eight-speed interchangeability chart without a GS rating. [1997 p. 60](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_97_page_60_main_image.jpg) · [October 1995 105 SC parts drawing](https://www.disraeligears.co.uk/site/00_main_images/shimano_spare_parts_catalogue_-_1994_to_2004_s5r_p3r_main_image.jpg) · [September 1997 105 SC parts drawing](https://si.shimano.com/en/pdfs/ev/RD-1056-1282/EV-RD-1056-1282B.pdf#page=1) · [September 1997 RX100 parts drawing](https://www.disraeligears.co.uk/site/shimano_rx100_a551_series_exploded_view_-_1390a_september_1997.html) · [1999 p. 56](https://charlie-taylor.net/bikes/library/shimano/1999/large/99Shimano55-56.jpg).

Read-only database verification confirmed the two source-specific ratings on **4533**, recorded at 1996–1998 with source 613. **10876** retains the short-cage ratings and **4532** the A550 family ratings. Use SI-52D0C as the installation reference and preserve the 1998 figures as an attributed catalogue report. October 1996 remains the earliest verified A551-GS attestation. No database or generator edits were made.

**Dealer manual comparison, 2026-12-06.** Shimano’s 1996 catalogue, printed July 1995, pictures the short-cage RD-A551 on p. 52. The road comparison on pp. 60–61 explicitly pairs eight-speed RD-A551 with the FC-A551 double and seven-speed RD-A550-GS with the FC-A550-T triple. Trek’s 1996 dealer manual, PDF p. 9, gives its uncoded RX100 GS Triple rear derailleur a 12–30T range, 36T capacity and 302 g. Those three figures match Shimano’s 1997 listing for RD-A550-GS. Trek lists eight rear sprockets for its triple group, so its table alone cannot identify the derailleur. Shimano’s 1999 road specifications on pp. 53–54 cover Dura-Ace, Ultegra and 105. [Shimano 1996 p. 52](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_96_page_52_main_image.jpg) · [p. 60](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_96_page_60_main_image.jpg) · [p. 61](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_96_page_61_main_image.jpg) · [Trek 1996 dealer manual](https://www.smontanaro.net/vintage-trek/Trek-Fisher-Klein-Lemond/1996specmanualTrek.pdf#page=9) · [Shimano 1999 pp. 53–54](https://charlie-taylor.net/bikes/library/shimano/1999/large/99Shimano53-54.jpg).

Live readback reconfirmed that 4533 already preserves the two attributed ratings and the GS-specific parts. Keep the October 1996 service sheet as the installation reference and earliest verified model-specific attestation. Revisit the discrepancy if a Shimano correction or a capacity table keyed to the GS parts surfaces. Revisit the start year if a pre-1996 document explicitly names RD-A551-GS or a dated original shows the GS cage. The reason for the catalogue discrepancy remains unconfirmed.

#### STX MC32 dated parts and specimen comparison — 2026-12-02

The photographed 170 mm **FC-MC32** right crank carries a legible **SB** stamp, February 1994 in Shimano’s date-code sequence. Its chainring is marked for IG. Shimano sheet **9406-1462A** documents the 94/58 mm circles, SG-XII round rings and chain-guard hardware. Sheet **9407-1466B** is headed 1995 and identifies **RD-MC32-SGS**, 299 g, 11–32T, 20T front difference and 38T total capacity. These attestations support 1994 as the earliest confirmed calendar year for the two rows. The 1994 model programme names the preceding standard MC30 and Special Edition MC31-CH. [FC-MC32 stamp](https://www.velosaloon.com/cdn/shop/products/DSC_0231_1ed8664e-d5ec-481b-9c8b-e2320497ed71.jpg?v=1616587095&width=1000) · [Date-code key](https://vintagetrekarchive.com/component_dates.htm) · [Shimano crank sheet 1462A](https://si.shimano.com/en/pdfs/ev/FC-MC32-1462/EV-FC-MC32-1462A.pdf) · [Shimano derailleur sheet 1466B](https://www.disraeligears.co.uk/site/shimano_stx_mc32_sgs_exploded_view_-_1466b_july_1994.html).

The October 1993 **9310-1371B** sheet for the 1994 RD-MC31-CH gives the same 32T maximum and 38T capacity for its SGS version. MC31-CH and MC32-SGS share inner plate **5TA 1010**, while their B-axle assemblies are **5UD 9801** and **5TC 9801** respectively. The MC32-SGS sheet marks its outer plate and bolt as usable on MC31-CH-SGS with differences. Shared ratings and the inner plate alone cannot identify a Cinelli fitment. [Shimano MC31-CH parts sheet](https://www.disraeligears.co.uk/site/shimano_stx_mc31-ch_series_exploded_view_-_1371b_october_1993.html).

**Applied and verified on user approval, 2026-12-02.** Moved 1843 and 4537 from 1993–95 to **1994–95** and registered parts sheets 1462A and 1466B as sources **614** and **615** respectively. Readback verified the new dates and sources, the crank’s chain-guard option and the rear derailleur’s SGS cage and 299 g weight. The existing c. 1994 Cinelli links 20160 → 1843 and 20159 → 4537 fall within the revised dates and the original fitments still need verification. SQL replay affected zero rows. To reverse, guard on the new values and restore `year_from = 1993`, source 174 and the respective descriptions below. Check for other references before removing sources 614 and 615.

**Cinelli fitment update, 2026-12-06.** The Argento Vivo links now follow Shimano’s Special Edition plate and Cinelli’s individual component labels. The controls link to **12309**, the derailleur to **12307** and the crank to **12311**. The MC32 date corrections above stand independently on the dated parts sheets. [Factory table, plate and verified spec IDs](../../../ingest-bike-specs/references/known-catalogs/cinelli.md#argento-vivo-stx-fitment-comparison--2026-12-02).

| ID | Previous description |
| --- | --- |
| 1843 | `STX triple crankset, 42/32/22T, 94/58mm bolt circles, 170/175mm arms; IG compatible, HyperDrive-C with SGX-II chainrings.` |
| 4537 | `STX 7-speed SIS rear derailleur, 11–32T sprockets, maximum 20T front difference and 38T total capacity; Advanced Light Action, IG compatible, stainless steel fasteners.` |

After both updates, the comparison across 118 catalogues and 24,866 specs reproduced the 15 existing Huret discrepancies with zero new changes. The live quality report found zero errors, and the Shimano near-duplicate report found zero pairs.

#### Applied rows and restoration values

Previous dates and source references for the updated rows are recorded below; restore only if the row still matches its applied values. Previous descriptions are included where changed; titles and search text were unchanged.

- 1208: 1990–1996, source_ref 77; old description `Shimano CS-7401, Dura-Ace (8-speed HG), Japan. 8-speed Hyperglide cassette, champagne gold, narrow chain, group S 12-21T or T 13-23T, 255g (S group with spacer) (1990 manual).`.
- 1414: 1990–1996, source_ref 77; old description `Shimano CN-7401, Dura-Ace HG chain, Japan. Narrow Hyperglide chain, 1/2 x 3/32in, silver roller and pin link plates; for 8-speed CS-7401 (1990 manual).`.
- 1783: 1993–1998, source_ref 84; old description `Shimano FC-1056, 105SC, Japan. Low-profile SG-X double LD for Dual SIS, new for 1993, HyperDrive, Cap-Less arm, 52-42T / 53-42 / 53-39T, 165-175mm; BB-UN71 / BB-UN51 272g (107mm) (Jul 1992). 670.5g avg measured.`.
- 1823: 1986–1997, source_ref 275; old description `Shimano FC-7600, Dura-Ace 7600, Japan. Track crank, CAD, high-tech gray anodized ring, Ni Cr-Mo axle, 46-52T (42-45, 53-54T option), 1/8 or 3/32in, 165-175mm, 605g (48T, 170mm); BB-7600 305g, 68 / 70-S-109mm (Jan 1986).`.
- 2468: 1993–1998, source_ref 84; old description `Shimano FD-1056-B / FD-1056-F, 105SC, Japan. Band / Italian braze-on front for Dual SIS, new for 1993, SG-X compatible, compact, sealed, rigid guide, 15T, 28.0-28.6mm (Jul 1992). 88.5g avg measured.`.
- 2493: 1994–1994, source_ref 1; old description `Shimano FD-M563, Deore LX, Japan`.
- 3088: 1990–1999, source_ref 353; old description `Cartridge headset with sealed bearings, BC 1" x 24TPI, 37.6mm stack, aluminium cups and lock nut, steel stem cone, 109g`.
- 3967: 1987–1993, source_ref 84.
- 3979: 1990–2000, source_ref 275; old description `SPD road racing sport-competition pedal, 34 degree clearance, chrome-moly spindle, sealed cartridge bearing unit, polished aluminium body, adjustable cleat tension, 348g (pair)`.
- 5894: 1988–1997, source_ref 174; old description `Semi-oval aluminium seatpost, 205mm; diameters 25.0/25.8/26.0/26.2/26.4/26.6/26.8/27.0/27.2/27.4mm; 224g. Earlier record: 261g.`.
- 6145: 1992–1997, source_ref 275; old description `Shimano SL-6401-FCAI, 600 Ultegra (8sp), Japan. 8-speed SIS / friction down-tube lever, braze-on A type, Light Action, sealed, 30 deg offset, gray, 28.6mm, 72.5g (Aug 1991).`.
- 6357: 1993–1999, source_ref 84; old description `Shimano ST-1055, 105SC (Dual Control), Japan. STI road brake / shift lever, new for 1993, Dual SIS 8-speed rear / 2 front, Super SLR, set with BR-1055, 23.8-24.2mm (Jul 1992). 513g measured.`.
- 6365: 1991–1996, source_ref 82; old description `Shimano ST-7400, Dura-Ace (Dual Control), Japan. First road STI brake / shift lever, new for 1991, 8-speed SIS, SLR brake, SM-ST74 outer stopper, 560g pair (Aug 1990). 332.7g avg measured.`.
- 6369: 1993–1994, source_ref 173; old description `Shimano ST-MC30, STX, Japan, 386 grams (Actual), both`.
- 6677: 1986–1998, source_ref 73; old description `Shimano HS-7400, Dura-Ace, Japan. Aerodynamic stem, hexagon release, light alloy anodized, 80-130mm, 22.2mm, 26.0mm bar clamp, 252g (100mm), 260g (120mm) (Jan 1986).`.
- 7200: 1988–1993, source_ref 48; old description `Shimano PD-M350, Exage Trail / 400LX / 300LX, Japan. Low-profile ATB pedal with reflector, resin body, steel plate, toe clip attachable, 445g pair (1988, 1990 manual).`.
- 7566: 1990–1997, source_ref 275; old description `Shimano CN-HG90, Hyperglide chain, Japan, 1990 manual: narrow Hyperglide chain, black roller and silver pin plates, chromed pins, 326g (110 links), 1/2 x 3/32in; Deore XT, 600 Ultegra`.
- 7618: 1990–1991, source_ref 77.
- 7665: 1991–1997, source_ref 473; old description `Narrow HG chain, silver roller and pin link plates, 1/2x3/32in; stronger design introduced 1991. Also sold as Ultegra HG-91.`.
- 8689: 1995–1999, source_ref 366.
- 8697: 1995–1999, source_ref 366.
- 8714: 1995–1999, source_ref 366; old description `7-speed HG cassette, 11-13-15-18-21-24-28T (group ac), black`.
- 8725: 1995–1995, source_ref 174; old description `6-speed SIS rear derailleur with Advanced Light Action and dropout hangar, 12T min, 28T max. GS: 20T max front difference, 34T capacity; SS: 13T difference, 28T capacity`.
- 8726: 1995–1995, source_ref 174; old description `Front derailleur, 18T top-low capacity, 8T top-middle, 42T top gear only, 28.0-28.6mm clamp, Advanced Light Action`.
- 8727: 1995–1995, source_ref 174; old description `Rapidfire L levers for children, Advanced Light Action, dial-type Optical Gear Display, 19.1mm clamp. -T for triple and -W for double front; -R for 6-speed rear`.
- 8728: 1995–1995, source_ref 174; old description `Short-reach brake lever, 19.1mm clamp diameter`.
- 8729: 1995–1995, source_ref 174; old description `Cantilever brakes, alignment-type link, M arm size, M55 shoes`.
- 8731: 1995–1995, source_ref 174; old description `Parallax 6-speed freehub, 126mm over locknut, 36/32H, nut type`.
- 8732: 1995–1995, source_ref 174; old description `Parallax front hub, 100mm over locknut, 36/32H, nut type`.
- 8733: 1995–1995, source_ref 174; old description `6-speed HG cassette, 12-24T (group ad)`.
- 9663: 1996–1997, source_ref 277; old description `7 or 6-speed SIS rear derailleur, 28T max, 14T min. RD-TY30: 34T capacity, 20T front difference. RD-TY22: GS 34T capacity, 20T difference; SS 28T capacity, 13T difference`.
- 9667: 1996–1997, source_ref 277; old description `Shift levers with 3-speed SIS front: SL-TY37 for 7-speed rear, SL-TY31 for 6-speed rear`.
- 9670: 1996–1997, source_ref 277; old description `Cantilever brakes, M-System compatible`.
- 9706: 1996–1996, source_ref 277; old description `Front derailleur, Advanced Light Action, 22T top-low, 8T top-middle, 48T top gear, 28.0-28.6mm clamp, 66-69 deg`.
- 9707: 1996–1996, source_ref 277; old description `M-System compatible 3-finger brake lever; also the left-hand lever for the Nexus SB-4S30 / ST-4S20 shifters`.
- 10876: 1998–1998, source_ref 365; old description `8-speed rear derailleur, 28T max, 12T min, 13T front difference, 28T capacity.`.

New components, all source 173, year 1994–1994; UUIDs are source_id:

- 12305 `Shimano RD-M563, Deore LX`: `e472af24-e6c8-11f1-a2df-02fea3763e8d`.
- 12306 `Shimano ST-M737, Deore XT`: `e475caab-e6c8-11f1-a2df-02fea3763e8d`.
- 12307 `Shimano RD-MC31-CH-SGS / RD-MC31-CH-GS, STX Special Edition`: `e4788214-e6c8-11f1-a2df-02fea3763e8d`.
- 12308 `Shimano FD-MC31-CH, STX Special Edition`: `e47b0f04-e6c8-11f1-a2df-02fea3763e8d`.
- 12309 `Shimano ST-MC30-CH, STX Special Edition`: `e47da7c8-e6c8-11f1-a2df-02fea3763e8d`.
- 12310 `Shimano BR-MC30-CH / BR-MC31-CH, STX Special Edition`: `e480453e-e6c8-11f1-a2df-02fea3763e8d`.
- 12311 `Shimano FC-MC31-CH, STX Special Edition`: `e482e59e-e6c8-11f1-a2df-02fea3763e8d`.
- 12312 `Shimano FH-MC30-CH, STX Special Edition`: `e4855f31-e6c8-11f1-a2df-02fea3763e8d`.
- 12313 `Shimano HB-MC30-CH / HB-MC31-CH, STX Special Edition`: `e4881737-e6c8-11f1-a2df-02fea3763e8d`.
- 12314 `Shimano CS-HG60-C, STX Special Edition`: `e48ba111-e6c8-11f1-a2df-02fea3763e8d`.
- 12315 `Shimano RD-MC30, STX`: `e48e402a-e6c8-11f1-a2df-02fea3763e8d`.
- 12316 `Shimano FD-MC30, STX`: `e490dbf2-e6c8-11f1-a2df-02fea3763e8d`.
- 12317 `Shimano BR-MC30 / BR-MC31, STX`: `e4940ad8-e6c8-11f1-a2df-02fea3763e8d`.
- 12318 `Shimano FC-MC30, STX`: `e496a98b-e6c8-11f1-a2df-02fea3763e8d`.
- 12319 `Shimano FH-MC30, STX`: `e499e54d-e6c8-11f1-a2df-02fea3763e8d`.
- 12320 `Shimano HB-MC30 / HB-MC31, STX`: `e49d65d6-e6c8-11f1-a2df-02fea3763e8d`.
- 12321 `Shimano RD-MC10, Alivio`: `e4a03419-e6c8-11f1-a2df-02fea3763e8d`.
- 12322 `Shimano RD-MC11, Alivio`: `e4a2cd3b-e6c8-11f1-a2df-02fea3763e8d`.
- 12323 `Shimano FD-MC10, Alivio`: `e4a540cf-e6c8-11f1-a2df-02fea3763e8d`.
- 12324 `Shimano FD-MC11, Alivio`: `e4a7f859-e6c8-11f1-a2df-02fea3763e8d`.
- 12325 `Shimano ST-MC10, Alivio`: `e4aa86c4-e6c8-11f1-a2df-02fea3763e8d`.
- 12326 `Shimano ST-MC11, Alivio`: `e4ad2ec0-e6c8-11f1-a2df-02fea3763e8d`.
- 12327 `Shimano BR-MC10 / BR-MC11 / BR-MC15, Alivio`: `e4b1fef6-e6c8-11f1-a2df-02fea3763e8d`.
- 12328 `Shimano FC-MC10, Alivio`: `e4b47d00-e6c8-11f1-a2df-02fea3763e8d`.
- 12329 `Shimano FC-MC11, Alivio`: `e4b720b2-e6c8-11f1-a2df-02fea3763e8d`.
- 12330 `Shimano FH-MC10, Alivio`: `e4b9a927-e6c8-11f1-a2df-02fea3763e8d`.
- 12331 `Shimano HB-MC10, Alivio`: `e4bc3ae8-e6c8-11f1-a2df-02fea3763e8d`.
- 12332 `Shimano RD-CT50, Altus C50`: `e4bedbb5-e6c8-11f1-a2df-02fea3763e8d`.
- 12333 `Shimano FD-CT50, Altus C50`: `e4c173b1-e6c8-11f1-a2df-02fea3763e8d`.
- 12334 `Shimano ST-CT50, Altus C50`: `e4c41d64-e6c8-11f1-a2df-02fea3763e8d`.
- 12335 `Shimano SL-CT50, Altus C50`: `e4c6c443-e6c8-11f1-a2df-02fea3763e8d`.
- 12336 `Shimano BR-CT50 / BR-CT51, Altus C50`: `e4c9abed-e6c8-11f1-a2df-02fea3763e8d`.
- 12337 `Shimano BL-CT50, Altus C50`: `e4cc3c09-e6c8-11f1-a2df-02fea3763e8d`.
- 12338 `Shimano FC-CT50, Altus C50`: `e4ceccd7-e6c8-11f1-a2df-02fea3763e8d`.
- 12339 `Shimano SL-TY30-L, Tourney 30`: `e4d17b77-e6c8-11f1-a2df-02fea3763e8d`.

## Shimano "'95 Bicycle System Components — Dealer Sales & Support Manual", English (GB) — printed 07.1994 (disraeligears.co.uk, 88 images)

- `data_source` 174, label "Shimano Bicycle System Components 1995,
  European edition (printed 07.1994)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_95.html
  (images `00_main_images/..._page_NN_main_image.jpg`, page N = printed page
  N, bound to shimano95.pdf; the full-page JPGs are 1560x2209 and the spec
  tables are readable at that size, not at the PDF render size). 1995 model
  year. Rear cover "Jul. 1994 Shimano Inc., 0794 Printed in Belgium XBC
  IZM", Shimano Europe B.V. (Nunspeet). Pages: 6-21 MTB (XTR, Deore XT,
  Deore LX, STX-RC, specs p16-17, feature charts p18-21), 22-37 STX,
  Alivio, Acera-X, Altus C90, MJ / MJ-II (specs p32-33, 37), 38-39
  700CX / 400CX, 40-41 Nexus (Inter-7, Inter-M, Revo-Shifter), 42-57 road
  (Dura-Ace, 600 Ultegra, 105SC, RX100, RSX, Exage 300EX; specs p52-55),
  58-73 technology pages (IG, Top-Swing, Dual SIS and Dual Control charts
  p66-67, BB chart p71, headset specs p73), 74-76 small parts and tools,
  77-85 SPD shoes, 86-87 Test Point, 88 rear cover.
- New for 1995: IG drivetrain (CS-IG60 / IG50, CN-IG50 / IG30, SGX-II
  chainrings) on STX-RC / STX / Alivio; Top-Swing front derailleur
  (Alivio, Acera-X, MJ-II, RSX); XTR M910 generation (RD / ST / FH / HB /
  SP-M910, FC-M900-II); Deore LX M565 / M566 (8-speed) and PD-M535; STX
  MC32 / MC33; Altus C90 (CT90, Pre-Select, Easy-Set BB-CT90); Acera-X
  M290; MJ-II (MJ05 / MJ06); RSX (A410 / A413) and Exage 300EX; Nexus
  Inter-7 hub with Inter-M roller brake and Revo-Shifter; SP-7410 seat post.
- year_to -> 1995 on 53 rows (ids 411, 442, 960, 961, 6145, 7670, 6146,
  6133, 6368, 3960, 3972, 3971, 3977, 4532, 3951, 7675, 7666, 7758, 7752,
  2471, 7756, 7759, 7753, 7760, 7754, 7707, 7706, 142, 7719, 7737, 1203,
  7668, 7671, 7762, 7755, 7567, 1195, 7574, 7568, 7566, 7665, 7614, 3527,
  7761, 3572, 7573, 7569, 3088, 5892, 7669, 4537, 1843, 2532): road brakes,
  levers and 8-speed shifters, SPD pedals, 700CX / 400CX, the UN / LP / CS
  bottom brackets, HG cassettes and chains, 105SC / 300EX hubs, CS-M900-8
  and SP-M900 (still listed in the XTR spec table next to the M910 parts),
  RD-A550 (RD-A550-GS), FD-A553, STX RD-MC32 and FC-MC32.
- Date fixes (all had velobase 1990-1990): 6364 ST-M738 -> 1994-1995
  (rewritten description); 2535 FD-MC33 -> 1995 (STX-RC is 1995, STX itself
  1994); 4531 RD-A410 GS retitled "RD-A410-SS / RD-A410-GS, RSX" (old title
  "Shimano RD-A410 GS, RSX", search_text rewritten) -> 1995; 6366 ST-A410
  and 1006 BR-A410 -> 1995 (RSX is "brand new" for 1995; SL-A410 was already
  1995-1998).
- 96 rows added, source_ref 174, group_id from the existing groups where
  they exist (XTR M900 60, Deore XT M737 136, Deore LX M560 Series 135, STX
  189, STX RC 190, Alivio 277, ALTUS 183, RSX 143, Exage 300EX 185, RX100
  57, Nexus 312) and three new groups Acera-X, MJ, MJ-II. year_from 1994
  only where the '94 entry above names the code (XT RD / FC / HB-M737,
  HP-M741 / M742, LX M563 / M564 ST, FC, HB, FH, HP, FC-MJ10 / MJ12, RX100
  FD / FC / FH / SL-A551); everything else 1995. Spec-table names that
  differ from the photo captions: FC-M900-ti (photo FC-M900-II), HG-M738-A
  (a typo for HB-M738-A), HB-J05 (photo HB-MJ05), FC-AS53 / RD-AS53 do not
  exist (misreads of FC-A550-T / RD-A550-GS).
- Not added (no DB category): SO-M900 / SO-M730 skewers, DF-M730 chain
  deflector, SM-SP17 cable guides, SM-ST10 / SM-CS50 / SM-ST74, tools,
  cable and casing, brake shoes, footwear and SPD cleats.
- At the original pass, descriptions of the 53 year-extended rows were not
  enriched from the 1995 spec tables; the later full-range follow-up below
  supersedes that historical status. 7558 SP-7410
  1986-1986 (source 73) is NOT a duplicate (the 1986 semi-oval B-type
  SP-7410, distinct from the 1994 SP-7410, id 5895) and was left; FD-M566
  (2494, no dates) and FD-M738 (2504, 1996-1998) not in this manual;
  RD-MC32 / FC-MC32 were 1993-1993 from velobase while the '95 manual says
  the STX group dates from 1994, so their year_from is doubtful; FH-M737 /
  FH-M737-A and HB-M737-A / HB-M738-A share a row or pair across ids;
  PD-M535 is "available early 1995" so its 1995 start is the catalogue
  year, not a firm date. Capped at 1994 (not in the '95 manual): RD / ST /
  FH / HB-M900, FC-M900 (1848), FH-M560 / HB-M560-F / FC-M560, FD-M563,
  ST-MC30 (6369), Altus C50 / Tourney / STX MC30 parts.

### 1995 specification follow-up — partial application, 2026-11-22

Live readback of the 53 historically year-extended IDs shows many have since
been enriched by later sources, so the historical list is not a current change
set. The original
[p.32](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_95_page_32_main_image.jpg)
gives FC-MC32 (1843) 42/32/22T, 94/58mm bolt circles and 170/175mm arms,
and RD-MC32 (4537) seven speeds, 11–32T sprockets, 20T maximum front
difference and 38T total capacity. Applied these two description enrichments
to 1843 and 4537 with source_ref 174; old descriptions were respectively
`Shimano FC-MC32, STX, Japan` and `Shimano RD-MC32, STX, Japan`. Readback
confirmed both descriptions, unchanged dates and provenance, lengths within
255 characters, and a repeat of the guarded updates affected zero rows. Their
1993 start dates remain unresolved and are not established by this table.
P.17 gives PD-M737 510g/pair, differing from the earlier 450g figure already
on 7666; the later full-range reconciliation below preserves both figures.
The source URLs for other pages follow the p.32 filename pattern.

### 1995 full-range reconciliation — applied and validated, 2026-11-22

The 1995 manual's MTB, junior, hybrid, Nexus, road and technical pages were
compared with current records. The earlier pass already covered most codes.
Applied 17 guarded description
updates (986, 1203, 2503, 2532, 3108, 4532, 5892, 5894, 6368, 7569, 7666,
7668, 7671, 7737, 7756, 7758, 7760), two end-year extensions (7751 and 7757,
1994 to 1995), and one conditional insert for FD-MJ12, component 12270,
source 174. All 19 updates and the insert affected one row each; readback
confirmed their values and no description exceeded 255 characters. An identical
rerun affected zero rows. Shimano duplicate report was unchanged; the new
FD-MJ12 and the two changed shifter codes appear in no live bike specifications.
The generator/live comparison was identical before and after, including its
15 pre-existing lost matches; no bike links changed. The quality report had
zero structural errors and the same review finding count before and after.

The missing FD-MJ12 is named in 1994 pp.36–37 and 1995 pp.36/66; 1994 p.37
specifies 14T capacity, 38T top ring, 28.0–28.6mm band, 68–73° chainstay,
painted steel band, chrome-plated steel cage and 155g. The 1995 chart pairs it
with FC-MJ12 38/28T. The two shifters are shown in 1995 pp.38 and 69; neither
has a linked bike spec or generator reference. P.39 misprints ST-C040 as
ST-M040. P.55 corrects 7671 cassette V/W ratios to 13–26 / 12–25T. The 1992
manual p.5 and 1995 p.17 both give CS-M900 Q with 16T, correcting the former
15T on 7668; the P weight is 332g in 1992 and 316g in 1995. The 1992 manual
p.6 and 1995 p.17 both give HP-M900 119g, correcting the former 170g attribution.
The 1991 p.55 and 1995 p.17 PD-M737 weights differ (450g and 510g per pair).

Manual conflicts: the 1994 p.39 FC-C700/C400 table gives
110/58mm bolt circles while 1995 p.39 prints 100/58mm; CS-HG70-C 11–21T on
1995 p.39 conflicts with the ac 11–28T table on p.17. The 1995 road table
prints BL/BR-1056 where photos and comparison pages use 1055; FH-HG50's 235g
appears to repeat the adjacent front hub figure. HB-6400 overlapping rows
still need identity review; the CS-HG70-8 versus CS-HG70-I configurations
were reviewed below. Do not infer unique identities from catalogue conflicts alone.

CS-HG70-8 / CS-HG70-I review, 2026-11-23: Keep 7762 and 9709 separate.
The 105SC CS-HG70-8 row 7762 lists road combinations including T 13–23T;
Shimano's [SI-R430A service instructions](https://www.sjscycles.com/Instructions/Shimano/Shimano_Speed_Cassette_Instructions.pdf)
identify the Deore LX CS-HG70-I as eight-speed with ah 11–28T and an 11–30T
combinations and CN-IG70, matching 9709. The distinct recorded configurations
support retaining both rows, without asserting that every similarly named
cassette is distinct or interchangeable. Live bike spec 1536 (Virata, 105 STI)
links to 7762: its uncoded 13–23T eight-speed value fits that row and the
generator's existing override; the exact cassette code is inferred. No bike
specs link to 9709. No database or generator changes were needed.

Follow-up evidence, 2026-11-23: Shimano's [FC-C400 exploded parts sheet EV-FC-C400-1317](https://si.shimano.com/de/pdfs/ev/FC-C400-1317/EV-FC-C400-1317.pdf) specifies 110 mm for the outer ring and 58 mm for the middle and inner rings. This is independent maker evidence for FC-C400; it does not establish the FC-C700 dimensions.

Live reconciliation, 2026-11-23: FC-C400 component 7759 already records
110 / 58 mm BCD, consistent with the parts sheet; no database change is
needed. A query found no bike specifications linked to 7759. The conflicting
1995 manual figure remains documented above.

FC-C700 reconciliation, 2026-11-23: Shimano's [EV-FC-C700-1316 parts sheet](https://si.shimano.com/de/pdfs/ev/FC-C700-1316/EV-FC-C700-1316.pdf) specifies 110 mm for the outer ring and 58 mm for the middle and inner rings. Live component 7753 already records 110 / 58 mm BCD, so no database change was needed. A query found no bike specifications linked to 7753.

HB-6400 overlap review, 2026-11-23: Live 3534 combines FH-6400-6/7 and
HB-6400-F (1988–1991); 9712 was a front hub dated 1996–1997 at that review. The 1993 manual subsequently confirmed 9712 by 1993, and its start was moved to 1993; both descriptions
give 100 mm spacing, a 108 mm axle and 212 g front weight. Shimano's
[1992 road table](https://vintagecannondale.com/cannondale/shimano/Shimano92.pdf)
still names HB-6400-F, while the 1996 catalogue records HB-6400 with the same
dimensions; these are evidence of overlap, not proof that every detail is
unchanged. A [parts list](https://manualzz.com/doc/53869848/shimano-hb-6400-hub-depan-exploded-view?lang=en)
names HB-6400-F and gives 100 mm spacing. Do not merge the front-only row into
the combined front/rear row on these similarities alone; compare period parts
keys or measured specimens and decide how to represent the shared front hub.
Seven hub specs link to 3534; none link to 9712. Spec 15055 is on the 1987
Peugeot Puymorens, whose catalogue lists Shimano 6400. Its year precedes
3534's 1988 start; the October 1987 Shimano brochure documents the 6400 range
for model year 1988. A separate [Peugeot archive](https://www.peugeotshow.com/1988fr.html)
places the W-suffixed Puymorens and the same associated range in its 1988
collection, whereas the loaded French catalogue was filed under 1987. This
raises a catalogue-wide edition dating question; it does not independently
prove the loaded scan's model year. Do not change 3534's dates on this flag
until the edition is established. No DB or generator changes were made.

**HB-6400 follow-up, 2026-11-24:** Live readback confirms 3534 has seven linked bike specifications, all labelled `Hubs`, and 9712 has none; the combined row therefore also represents rear-hub fitments and cannot simply be replaced by a front-only row. The linked specs do not give front hub codes or dimensions. The Shimano parts sheet linked above identifies HB-6400-F and prints 100 mm spacing and a 108 mm axle; its footer reads `9212-831B`, which has not been independently established as a publication date. Searches for a second dated early or late parts key did not yield a verified comparison. Shared dimensions and codes strengthen the case for continuity but do not establish unchanged internals or authorize a merge. Retain both records pending comparable period parts lists or measured, dated specimens; no database or generator changes were made.

**Specimen follow-up, 2026-11-24:** The same retailer lists separate 36-hole HB-6400 front hubs as [1990](https://www.velosaloon.com/collections/all/products/shimano-600-ultegra-tricolor-hb-6400-front-hub-with-36-holes-from-1990), 137 g without skewer, and [1996](https://www.velosaloon.com/collections/all/products/shimano-600-ultegra-hb-6400-low-flange-front-hub-with-36-holes-from-1996), 136 g without skewer; both are listed as 100 mm. These are seller dates and weights, not independently verified date codes, matched scale measurements or disassembled parts keys. They support continuity at model level, not proof of identical internals. The [1991](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf) and [1992](https://vintagecannondale.com/cannondale/shimano/Shimano92.pdf) Shimano tables name HB-6400-F and 100 mm, consistent with the later manuals already noted, but are not comparable early and late exploded parts lists. The old statement below calling the 1997 front a later part should not be read as a verified distinct design: this review leaves internal continuity unresolved.

Representation decision pending that evidence: retain **3534** as the combined FH-6400-6/7 and front hub set for its seven existing generic hub-set links, and **9712** as the separately catalogued front hub. Do not merge or transfer the set links to a front-only component. If common identity is established, reconcile the duplicated front description and date coverage while preserving the set's rear identity; first inspect mappings and present any DB/generator changes for review. Live readback confirmed all seven values remain generic, including the separately unresolved 1987 Puymorens edition conflict, and 9712 has no linked specs. No DB or generator changes.

#### HB-6400 front-hub coverage — applied 2026-11-28

Shimano's [600 Ultegra brochure, scan 4](https://www.disraeligears.co.uk/site/00_main_images/shimano_600_ultegra_-_brochure_scan_4_main_image.jpg) explicitly names the HB-6400-F as the front hub and lists 100 mm over locknuts, 28/32/36 holes and 212 g. Its [back cover, scan 8](https://www.disraeligears.co.uk/site/00_main_images/shimano_600_ultegra_-_brochure_scan_8_main_image.jpg) prints `1087` and copyright 1987. The [August 1988 full-line catalogue](https://ebykr.com/library/shimano-complete-line-catalog-1988/) repeats the code and those dimensions. Later catalogues shorten the front code to HB-6400. Sutherland's sixth edition also uses HB-6400 and gives a 38 mm spoke-hole pitch circle and 36 mm from hub centre to flange. Together these support model-level coverage before 9712's current 1993 start.

**Applied and validated on user approval.** Extended front-only **9712** from 1993–1997 to **1988–1997** using the early 600 Ultegra model year. The October 1987 publication date is recorded separately. Updated the description to `Forged anodized front hub, 100 mm over locknuts, 108 mm axle, 28/32/36H, 38 mm spoke-hole circle, 212 g with QR. Listed as HB-6400-F in the October 1987 brochure and August 1988 catalogue.` Readback verified source 84, the 188-character description and zero bike links. Combined set **3534** retains all seven links. Bearing-parts interchangeability and the French Peugeot edition date remain open.

To reverse, verify the applied fields before restoring the 1993 start and prior description `Front hub, 100mm over locknut, 108mm axle, 36 / 32 / 28H, 38mm spoke hole circle, forged aluminium, anodized, 212g with QR.` The [batch validation](clb.md#mont-blanc-gl-family-link--applied-2026-11-28) covers the database replay and bike-link comparison.

#### HB-6400 front-hub service parts — 2026-12-01

The 1988 Brügelmann catalogue, section `B 88 5 Nabe…`, PDF pp. 1 and 4 (printed pp. 129 and 131), lists the six-speed 600 Ultegra pair as `88459-29KNUL` and stocks an Ultegra front dust ring (`80427-31DSV`) and front cone with seal ring (`80426-31KSV`). The shop lists different order numbers for 600 New and for the Ultegra rear. The scan establishes the early front seal arrangement and gives period order numbers to cross-reference. Brügelmann's numbers are retailer codes. [Brügelmann catalogue scans](https://www.dropbox.com/sh/x646ycsiuna0k8l/AADpyJvsSwygU-eMF94Zv29Na?dl=1)

Wheels Manufacturing lists a 9 × 1 mm replacement axle (AXLE-17), CN-R096 cone and 3/16-inch balls for HB-6400. It specifies a 15 mm diameter and 12.7 mm length for its cone, supplied without the seal. The same replacement fits several other hubs, so the chart supplies comparison dimensions but cannot date or identify the Shimano originals. A Shimano code cross-reference or dated disassembled specimens are still needed to compare cones, spacing washers and seals across the run. Readback confirmed 3534 at 1988–1991 with seven links, including Peugeot spec 15055, and 9712 at 1988–1997 with zero links. No database changes. [Replacement parts chart](https://wheelsmfg.com/pages/hub-parts) · [Cone dimensions](https://wheelsmfg.com/products/cn-r096)

##### January 1988 dealer parts catalogue follow-up — 2026-12-03

The January 1988 dealer catalogue's printed p. 74 (PDF p. 76, front diagram `8706-E831A`) identifies the HB-6400-F parts directly. Item 7 is the M9 × 10.5 mm cone with seal ring (`3-214 9802`). Item 8 is the separate seal ring (`214 0600`), item 6 the 1.5 mm washer (`301 0700`), item 5 the 3 mm locknut (`210 0820-1`), and item 10 the dust cap (`214 0400`). The diagram shows the seal on the cone and the dust cap at the hub shell. Shimano marks the cone, seal and washer as identical to Santé HB-5000-F parts. The August 1989 HB-1055-F parts sheet also lists the same cone, seal and washer under its own model. [1988 Shimano dealer catalogue, p. 74](https://www.velofilie.nl/_downloads/6009f1a13354ec9f4235cda128b4f923#page=76) · [Shimano HB-5000-F parts sheet](https://si.shimano.com/en/pdfs/ev/HB-5000-F-0835/EV-HB-5000-F-0835A.pdf#page=1) · [Shimano HB-1055-F parts sheet](https://si.shimano.com/de/pdfs/ev/HB-1055-1113/EV-HB-1055-1113.pdf#page=1)

Brügelmann's 1988 front cone with seal `80426-31KSV` corresponds by description and model to Shimano `214 9802`. The separate dust ring `80427-31DSV` is consistent with `214 0600`. A dealer cross-reference, keyed illustration or labelled part is still needed to distinguish that dust ring from Shimano's separately listed dust cap. Modern dealer listings identify `21498020` as an HB-6400-F cone and `214 0600` as an HB-6400 seal. The December 1992 sheet `9212-831B` identifies the same front hub but its web transcription shows only fragments of the table, including `3.5mm` where the early sheet lists a 3 mm locknut. Read the full late table before assigning an axle-stack revision or carrying the 1988 parts across the run. [Velovintage cone listing](https://velovintage.eu/collections/nav-reservedele-vintage) · [Cyclebasket seal listing](https://cyclebasket.com/m9b0s418p2632/Shimano_214_0600_HB-6400_Seal_Ring) · [December 1992 Shimano parts sheet](https://manualzz.com/doc/53869848/shimano-hb-6400-hub-depan-exploded-view?lang=en)

**Applied and validated on user approval, 2026-12-03.** Standalone hub **9712** now reads `Forged anodized front hub, 100 mm over locknuts, 108 mm axle, 28/32/36H, 38 mm spoke PCD, 212 g with QR. Jan 1988 HB-6400-F: M9 × 10.5 mm cone + seal 3-214 9802, seal ring 214 0600, 1.5 mm washer 301 0700, 3 mm locknut 210 0820-1, dust cap 214 0400.` The previous description and its October 1987 brochure and August 1988 catalogue evidence are recorded in the front-hub coverage entry above. To reverse this description update, verify the applied text and restore only that previous description.

The guarded update changed one row. Exact readback verified the 249-character description, 1988–1997 dates, source 84 and zero linked bike specs. Front/rear set **3534** retained its seven links. Replay affected zero rows. The database quality report returned zero errors and the baseline 1,978 review findings. The generator/live comparison across 24,866 specs returned the baseline 15 existing links the generator omits, with zero gained or changed mappings.

##### HB-6400-F axle assembly comparison — 2026-12-04

The [full-resolution Shimano scan](https://s3.manualzz.com/store/data/053869848_1-9d9b235e9b2e36fb7296cce260e1994a.png) resolves the incomplete Manualzz transcription. Shimano labels both sheets HB-6400-F and specifies 100 mm over locknuts and a 108 mm axle. In the [January 1988 dealer catalogue, printed p. 74](https://www.velofilie.nl/_downloads/6009f1a13354ec9f4235cda128b4f923#page=76), the complete axle assembly is `3-214 9801` (item 4) and the 3 mm locknut is `210 0820-1` (item 5). On the sheet with footer `9212-831B` (December 1992 by Shimano's date-code convention), the assembly is `338 9802` (item 2) and both locknuts are 3.5 mm `210 0821-1` (item 3).

The sheets agree on the 1.5 mm washer `301 0700`, M9 × 10.5 mm cone with seal ring `214 9802` (printed `3-214 9802` in the early table), separate seal ring `214 0600`, bare axle `338 0400` and shell dust cap `214 0400`. The late drawing shows the seal ring with the cone as item 6 and the dust cap at the shell as item 8. Shimano's [August 1989 HB-1055-F sheet](https://si.shimano.com/de/pdfs/ev/HB-1055-1113/EV-HB-1055-1113.pdf#page=1) already lists the same `338 9802` complete assembly and `210 0821-1` locknut on the 105 front hub, with a different shell dust cap. That 105 listing does not date the switch on the Ultegra hub.

This establishes a documented axle assembly revision within HB-6400-F. The factory cutover and Brügelmann `80427-31DSV` cross-reference remain unverified. Read-only database verification confirmed that front-only **9712** describes the January 1988 parts and has zero bike-spec links. The combined set **3534** has seven. Keep the model coverage and the set links as recorded. No database or generator edits were made.

**Parts follow-up, 2026-12-05.** A [cycle-parts retailer](https://cyclebasket.com/m9b0s418p2632/Shimano_214_0600_HB-6400_Seal_Ring) independently describes `214 0600` as the HB-6400 front cone seal, consistent with Shimano's drawing. It does not identify Brügelmann `80427-31DSV`; the retailer's description cannot establish which of the two Shimano parts that dealer supplied. A keyed dealer illustration or labelled packet remains necessary.

**Brügelmann 1990 follow-up, 2026-12-05.** The recovered [1990 Brügelmann text](../source-hunts.md#brügelmann-missing-editions--2026-11-19-source-hunt) repeats the 1988 arrangement under new stock numbers. PDF p. 200 (printed p. 201) has a block headed `Staubschutzringe` with front and rear columns. Its `SHIMANO „Ultegra“` row reads `00427-01DSV` and `00438-01DSH` at 2 DM each, then `00426-01KSV` and `00428-01KSH` at 6,90 DM a pair. Separate rows cover 105-NEW, 600-NEW, DA-NEW and three Campagnolo groups. PDF p. 198 describes replacement axles as fitted with `2 Konen mit Staubringen (Staubringe sind demontierbar aufgesteckt)`.

The one addition to the 1988 reading is that sentence, which uses `Staubring` for a removable ring pushed onto the cone. That usage fits the cone seal ring `214 0600` better than the shell dust cap `214 0400`. It describes replacement axle sets and not the Ultegra row, the text is machine-recognised and no Shimano number is printed, so the cross-reference stays unverified. The page scan has not been seen. No database changes.

**Applied and validated 2026-12-04.** The 126 mm FH-6400-6/7 rear is now component **12931** in group **45**, alongside front 9712, seven-speed Hyperglide rear 7565 and eight-speed Hyperglide rear 3535. All seven generic hubset links read back on 3534. [Maker evidence and applied batch](cross-catalog-notes.md#shimano-600-ultegra-fh-6400-67).

## Shimano 1988 Bicycle System Components Dealer Catalog — January 1988 (Downloads/Shimano 88.pdf, 146 pages, scan, no text layer)

- Colophon "(c) Jan. 1988 by Shimano Industrial Co., Ltd." printed West
  Germany. Dealer parts catalogue, same format as the 1984 book: series
  spreads absent, straight into per-model exploded-parts pages grouped by
  category (Rear/Front Derailleurs, Shifting Levers, Front Chainwheels,
  Pedals, Hubs, Multiple Freewheels, Brake Arches, Brake Levers, Head
  Parts, Seat Pillars, Handle Stems, Seat Post QR, Chain Deflector,
  Chains, Tools, Fork Ends, Others). Entirely SIS-era (Dura-Ace 7400 down
  to Exage trail/Z, New Positron PPS, plus the older Positron SG-3C30
  three-speed hub); no overlap with the 1975/1982/1984 catalogues' part
  numbers.
- Years -> 1988 (15 rows, catalogue shows them still current): 4521
  RD-L532, 4519/4520 RD-L525 (both cage variants), 4529 RD-P500, 4523
  RD-M531 (year_to only, no year_from ever set), 2527 FD-M350/M351 (year_to
  only), 6128 SL-S434, 6127 SL-MS55 (year_to only), 3952 PD-T100, 3523
  FH-1050, 2218 MF-6208, 3520 CB-E110, 1004 BR-L490, 448 BL-AT50, 7154
  CN-UG20.
- Years corrected, year_from moved earlier (3 rows, DB claimed a start
  date *after* this catalogue's Jan 1988 date, which can't be right): 1809
  FC-MT60 (was 1989), 3971 PD-7401 (was 1990), 417 BL-6402 (was 1992).
- Added (51 rows, all 1988-1988, source_ref -> this catalogue's
  data_source row): RD-M450, RD-M350 (Rear Derailleurs); FD-A450, FD-M450
  (Front Derailleurs); SL-M450, SL-M350, SL-S441, SL-MS41, SL-MT36,
  SL-MT34, SL-AT50, SL-3S60, SL-P500 (Shifters); FC-M350 (Cranksets);
  BB-7600, BB-M450 (Bottom Brackets); PD-M731, PD-M450, PD-M350, PD-MX20,
  PD-E100 (Pedals); FH-MT60, HB-M450, FH-M450, SG-3C30, FH-7400-6/7,
  HB-7400-F (Hubs); MF-Z012, SS-7600 (Freewheels); BR-A450, BR-M450,
  BR-M451, BR-M350, BR-L570 (Brakes); BL-5002, BL-6400, BL-1052, BL-A450,
  BL-A453, BL-M450, BL-M350, BL-L330, BL-L331, BL-Z325, BL-Z326 (Brake
  Levers); HP-M730, HP-MT60, HP-M450, HP-M350 (Headsets); CN-7400, CN-6208
  (Chains).
- BR-L570 originally added rather than left unrepresented: DB had BR-L490 (49-type)
  but no 57-type companion, and the catalogue pairs them the same way
  BR-1050's 39-49/47-57 rows are already split in the DB, so the missing
  half was inserted rather than treated as covered by BR-L490 alone. The later
  2026-11-27 user decision consolidated both reaches into family 1004 above.
- FH-7400-6/7 / HB-7400-F deliberately NOT merged into the existing bare
  `Shimano FH-7400, Dura-Ace 7400 (freewheel)` row (id 3560, year 1980-1980,
  no weight/detail — the same "bogus single year, no real data" shape as
  the bare-brand exact-match bug fixed 2026-09-29 in the bike-spec
  generator). That row can't be confidently identified as the same
  sub-revision as this catalogue's plain FH-7400/HB-7400 (the DB's other
  7400-family rows are FH-7402/HB-7402 "Uniglide Only" 1985 and
  FH-7403/HB-7400 "Hyperglide Rear" 1991-96 — different numbers,
  different mechanism). Inserted fresh with the catalogue's own weights
  instead of guessing a merge; id 3560 left untouched.
- Not inserted (no component_category, out of scope): SQ-M730 (seat post
  quick-release) and DF-M730 (chain deflector) — accessory items with no
  matching category, same as fork ends/tools/cables/brazed-on parts.


### Santé brake lever reach and weight — 2026-12-04

The January 1988 dealer catalogue (source **48**, printed p. 110) lists
**447 BL-5001** at 97.5 mm standard reach and **7216 BL-5002** at 87.5 mm
short reach. The page gives one exploded drawing and parts list, a shared
23.8–24.2 mm clamp range and white or gray covers. It assigns the 266 g
pair weight including covers specifically to BL-5001. The December 1987
and August 1988 complete-line catalogues use the same weight attribution.
The Santé sales manual shows spring-assisted SLR and a push-button quick
release for both reaches. [January 1988 dealer catalogue, p. 110](https://www.velofilie.nl/_downloads/6009f1a13354ec9f4235cda128b4f923#page=112)
· [December 1987, scan 15](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_december_1987_-_scan_15.html)
· [August 1988 catalogue, p. 8](https://ebykr.com/library/shimano-complete-line-catalog-1988/)
· [Santé sales manual, p. 18](https://ebykr.com/wp-content/uploads/2026/11/ebykr-shimano-sante-sales-manual-about-1987-p10-scaled.webp).

The former description of **7216** attributed `266g pair (Dec 1987, new)`
to the short lever. The dealer catalogue gives no short-lever weight. On
2026-12-04, a guarded update removed that trailing claim with user approval.
The description now ends after `23.8 or 24.2mm`. Readback confirmed source **48**, dates
**1988–1989**, the 87.5 mm short-reach description and zero bike links. The
update affected one component and replay affected zero. [Colnago fitment comparison](../../../ingest-bike-specs/references/known-catalogs/colnago.md#1988-super-krono-santé-brake-lever-evidence--2026-12-04).

## Shimano "Dura-Ace 10 Series Track Ensemble" launch sheet — late 1976 (labibleduvelocataloguesshimano.blogspot.com "SHIMANO 1976", 1 image)

- `data_source` 153. The blog's "SHIMANO 1976" page is not a catalogue but
  four loose images ("SHIMNANO GROUPSET 1-4", 640-1000px). Three are from
  catalogues already ingested: pp. 18 and 20 "Track Ensemble" (FC-7500 /
  SS-7500 / HB-7520 / HP-7500 / FE-SF10 / FE-UF10 and FC-7000 / HB-7020 /
  SS-7000 / CN-7000, the 1981-82 System Components numbering) and p. 39,
  the Dura-Ace 10 / Dura-Ace / EX / 600 EX / 600 / Deore range overview
  (1981 or 1982 catalogue). All 44 codes on those three were verified
  present with matching data; no source row created for them.
- The fourth image is a single undated Dura-Ace 10 track launch sheet:
  HA-310 hubs (240 / 303g, Duralumin Almite, BC33 x 24 sprocket, BC32 x
  24 left lock ring, 28/32/36h), GA-110 chainwheel with GB-100 BB set
  (75S Extra Super Duralumin, 10 x 3mm, 46-55T, 165 / 170, 167.5 by
  request), FA-210 sprocket (14 / 15 / 16T), QA-100 chain, plus the
  Dura-Ace 10 vs Dura-Ace weight chart (total 959g vs 1079g). Text:
  Nicholson "crowned World Professional Sprint Champion after
  successfully defending his 1975 title in Italy during September, 1976"
  and "Dura-Ace 10 Road System Components Ensemble will be introduced in
  1977" — so printed late 1976, before the Feb 1977 catalogue that had
  dated these rows.
- year_from 1977 -> 1976, source_ref -> 153, descriptions rewritten to
  carry the sheet's spec and the later drift: 7440 GA-110 / FC-7000
  (46-55T, 167.5 by request), 7449 QA-100 / CN-7000 (330g), 7452 HA-310 /
  HB-7020 (240 / 303g 1976-77, 225 / 295g from May 1978), 7461 FA-210 /
  SS-7000 (22-31g). GB-100 stays in 7144 "G-520 / GB-100".
- Also on the blog: the "SHIMANO 1975" page is pp. 15-32 of the Dec 1974
  "A Complete Line of Shimano" (data_source 24), verified 2026-10-10 as
  fully covered (55 codes, all weights and capacities matching); not
  loaded. Four titles there still break the `<code>, <name>` convention
  (2472 "Shimano 50, EC-100", 2454, 6123, 2709 lacking the comma) and ~20
  rows keep "1975 catalogue." / "Dec 1974 catalogue:" citations in their
  descriptions — optional cleanup, not done.
- Out of scope: FE-SF10 / FE-UF10 fork ends.

## Shimano "Bicycle Component" pocket catalogue — 1976 (cyclespeugeot.web.fc2.com "Part 13: Shimano in 1976", 8 scans, Japanese)

- Source: http://cyclespeugeot.web.fc2.com/reminiscence/shimano76.html. The
  page links `../catalog/shimano76/shimano76_01.jpg` to `_07.jpg`; `_08.jpg`
  also exists (the 600 Touring Ensemble) and `_09` redirects, so 8 scans,
  480px tall (244-732px wide), Japanese text, partly legible. Pocket-size
  folder: cover (John Nicholson, 1975 sprint world champion, on the Dura-
  Ace 10 / Dura-Ace / 600 emblems), racers page (Nicholson, Maertens, Stam,
  Shimano-Flandria and Shimano US teams), Dura-Ace 10 10mm-pitch track
  ensemble, Dura-Ace track ensemble (12.7mm), Dura-Ace road ensemble (3
  panels), 600 intro, 600 road ensemble, 600 touring ensemble.
- Undated; the page says 1976. Consistent with that: Nicholson's 1975
  title, Dura-Ace 10 (late 1976 launch sheet, data_source 153) with a road
  model "coming soon", and no Dura-Ace EX (1978).
- Codes read from the photo captions: Dura-Ace 10 GA-110 / GB-100, HA-310,
  FA-210, QA-100; track GA-100, HA-300, FA-200, UA-200, NC-100; road GA-200,
  GB-100, BA-100, MA-100, HA-100 / HA-200, FA-100 / FA-110, UA-100, EA-100,
  DB-100 Crane / DB-110 Crane GS, LA-100, LD-500; 600 DC-200 / DC-210,
  EC-200 / EC-210 ("Shimano 60" / "60 GS"), HB-100 / HB-200, GC-100 / GB-200,
  BB-300, BE-100 (cantilever), MB-200, LB-180.
- **Diff on 2026-10-17: every code already has a row, no years or
  descriptions changed, no rows added or deleted, no data_source created**
  (source_ref untouched everywhere). Matches: 7440, 7144, 7452, 7461, 7449,
  1812, 7124, 7125, 7126, 1816, 3556, 3554, 2219, 2220, 3098, 988 / 989, 433,
  2506, 4498, 4499, 6162 (L-284 / LA-100), 7113, 4462, 7110, 2474, 7112,
  3531, 3530, 1786, 7145, 964, 7127, 7130, 7114. Existing years (1973 or 1975
  to 1979 and later) already contain 1976; EC-200 / EC-210 end at 1976, still
  compatible. The weights that were legible agree (MB-200 160g pair, GA-110
  arm 239g). Existing descriptions come from the 1974 / 1977 / 1978
  catalogues and are fuller than this scan, so nothing was rewritten.
- The page claims the 600 series was introduced in this catalogue, but the
  600 codes (DC-200, EC-200, HB-100, GC-100, BB-300, MB-200) are already
  dated 1975 from the Dec 1974 catalogue (data_source 24), so 600 predates
  1976; years left as they are.
- Out of scope: fork ends NB-100 / NB-120 / NC-100 / ND-100 / NF-100, cable
  guides and stoppers KA-/KB-, outer band KA-210, pump holder KD-100, the
  600 road parts kit.
- Unresolved: exact codes on the 600 touring panel (DC-210 / EC-210, BE-100
  cantilever, NB-120 / NF-100 fork ends) were read at 480px and the 600 road
  caliper is read as BB-300 from the caption; spec text is not reliable.

## Shimano "'74 Catalogue" (SHIMANO CATALOGUE '74 商品カタログ), Japanese domestic edition — 1974 (cyclespeugeot.web.fc2.com "Part 80: Shimano in 1974", 12 scans), data_source id 178

- Source: http://cyclespeugeot.web.fc2.com/reminiscence/shimano74.html;
  scans `../catalog/shimano74/1974shimano_01.jpg` to `_12.jpg` (`_13`
  redirects). `_01` is the front / back cover at 1600x1131, the rest are
  800x566 spreads: Dura-Ace photo spread (no codes), p. 1 3-speed hubs, pp.
  2-3 rear derailleurs, p. 4 front derailleurs, pp. 5-7 shift levers, pp.
  8-11 brakes, pp. 12-13 freewheels, pp. 14-15 hubs, p. 16 spoke protectors,
  p. 17 tools, p. 18 mini-cycle. Japanese text; the codes are legible, the
  small spec print is not. Undated beyond "'74"; Eagle D-350 to D-380 are
  already the renumbered codes, so at least as late as the Jun 1974 export
  catalogue (data_source 65). A different printing from that English export
  edition, with a domestic numbering in places.
- Matched, no change: Crane D-500 / 501 / 510 / 511 (4498, 4499), Titlist
  D-600 / 601 / 610 / 611 (4437, 4438), Tourney D-700 / 701 / 710 / 711
  (7368, 7369), Eagle D-350 to D-380 (7418-7421), Lark D-210 / D-220 / D-280
  (7373, 7374, 4439), Titlist front E-304 (7376), Thunder Bird E-103 / E-104
  and GPO E-113 / E-114 (7377, 2461 already list those codes), levers
  L-223 / L-224 (7378), L-263 to L-266 (7381), L-273 to L-276 (7380), CL
  L-345 (7424), L-110 and L-120 (7393, 7389), brake levers M-410 / M-310 /
  M-110 / M-120 / M-210 / M-220 (7413, 7414, 7409, 7410), B-700 (7408), B-110
  / B-120 (7407), coaster C-100 (7406), hubs H-710 / H-810, H-720 / H-820,
  H-700 / H-800, H-300 / H-400 (7398-7400, 7402), T-200 (same 1100g, 28 / 36H
  spec as 7403 T100).
- year_to 1973 -> 1974, source_ref 60 -> 178: 7383 L231-L238 Short Lever
  (only L-233 / L-234 down tube and L-235 / L-236 stem listed) and 7379
  L241-L248 Long (only L-243 / L-244 / L-245 / L-246, the "New Long Lever").
  Both descriptions note which versions were still listed.
- 7408 B700 disc brake: description only, adds rear B-700, front B-701 and
  disc hub H-190 (source_ref -> 178).
- Inserted (1974-1974, UUID source_id, group_id NULL): 8766 L-293 / L-294 /
  L-296 Unishift (one-way clutch; later LB-200 code). This catalogue-only
  row 8766 and LB-200 row 7119 were consolidated into specimen 6129 in the
  approved 2026-11-17 review below. Other insertions:
  8767 L-545 / L-546 New Long Stem (long blades, 7/8in; L-535 / L-536 short
  versions are already in 7385), 8768 D-290 Lark Mini (mini-cycle, about
  190g), 8769 H-900 Combi 4-speed / Unit hub, 8770 D-702 mini-cycle disc
  brake.
- Not inserted (decided 2026-10-17): GT-500 L-431, GT-7 L-441, GT-5 L-451
  and GT-5 console (3S) L-481 (unclear against the older L411 / L422 / L461 /
  L472 consoles), EM lever L-169 / L-179, trigger L-152 (predecessor of
  LD-200), Skylark D-100 / D-110 (probably the D160 Sky Lark, 7375, under
  different codes), Tourney B-231 auto-adjust (likely BB-210, 1013, whose
  "new" is 1975) and the C-220 / C-230 / C-240 / C-250 / C-260 side-pull
  codes (against export B-220 / B-230, 7411), freewheels F-716 to F-724
  (against export F916-F924, 7396) and the F-102 to F-113 / F-204 / F-205 /
  F-235 multis (against F200-F512, 7397): the domestic numbering differs
  from the export editions and the mapping is a guess.
- Out of scope: spoke protectors P-100 / P-210 / P-310 / P-311, tools X-101
  / X-102 / X-203 / X-301 / X-302 / X-401, the Dura-Ace photo spread.
- Unresolved: whether the domestic D-100 / D-110 Skylark, B-231 and GT
  console codes are separate parts or renumbers.

## Shimano "105 Technical Information" sheets (1983), plus New 600 EX dealer catalogue pages — velo-pages.com via Wayback, data_source id 183

- Source: velo-pages.com Gallery2 items 7179-7234 (the TODO's "Shimano 105
  technical information (1983), 14 images"), read through the Wayback
  Machine. Query tip: the CDX index canonicalises URLs and sorts the query
  parameters, so search `velo-pages.com/main.php?g2_itemId=<prefix>` with
  `matchType=prefix`, not `g2_view=core.DownloadItem&g2_itemId=...` (that
  form silently returns 0 rows even for archived items). Each page is three
  ids (original, thumbnail, resize); image bytes come from
  `web.archive.org/web/<timestamp>id_/<original url>`.
- The range holds **two documents**. 105 Technical Information (5 pages
  archived at usable size, the rest only as thumbnails): 7179 (1275px) and
  its 495px copy 7181 = Derailleur Set FD-A105 / RD-A105 / SL-A105 with the
  front derailleur parts list (items 1-7, interchangeability with 600EX,
  Deore-XT, Deore, Altus); 7185 specs and front derailleur assembly; 7191
  rear derailleur and chain assembly; 7197 front chainwheel FC-S105 /
  FC-S125 parts; 7200 FC specs, BB and crank assembly, tools TL-FC20 /
  TL-FC30. From 7210 (1264px cover, "ENGLISH (U) Dealer Catalog") the New
  Shimano 600 EX dealer catalogue with Service Plus parts lists (7216 intro,
  7219 p. 2, 7222 RD-6207 / RD-6207GS, 7225 RD-6207 exploded view, 7228
  FD-6207, 7231 FD-6207 exploded view, parts-list code 8310-US94A).
- Dating: 1983; the 600 EX pages carry print code 8310 (Oct 1983) and the
  105 Golden Arrow is the 1984 range, the same material as the New 600 EX
  brochure (data_source 71).
- Diff on 2026-10-17: the DB already matched almost everything, because the
  brochure pass (71) had rewritten these rows. Matched, no change: FD-A105
  2466 (14T, 115g), SL-A105 6132 (63g), BB-3L11 / BB-3P11 123 (116 / 119mm,
  70mm shell 119 / 122mm), RD-6207 / GS 4470 / 4469 (195g / 217g), FD-6207
  2481 (18T, 110g, 28 / 28.6mm clamps). The 600 EX dealer pages repeat the
  brochure and add only spare parts lists. No new rows, no year changes.
- Updated (descriptions only, source_ref -> 183): 4452 RD-A105 (brochure
  233g against the technical sheet's 8.7oz / 247g, both named; capacity 13T
  front difference, 28T rear, 28T total; Hexagon-Release), 2466 FD-A105
  (Hexagon-Release), 1780 FC-S105 and 1781 FC-S125 (W-cut large-ring teeth,
  short pin, recessed crank arm).
- Not reachable: the other pages of the 105 technical information (lever
  parts, hubs, brakes, freewheel, headset) are not archived at full size, so
  the 105 BR-S105 / HB-F105 / HP-A105 rows are unchanged. RD-A105GS (4454)
  is not on the archived pages.
- Does not settle the Shimano gaps in the TODO: nothing here names BB-UN72,
  BB-UN73 or BB-7700, so "1983 general" is not covered by this source.
- Out of scope: numbered spare parts and exploded views, special tools
  TL-FC20 / TL-FC30, assembly diagrams, the 600 EX marketing pages.

## Cleanup 2026-10-06 (no catalogue)

- Deleted (user-approved): 1198 "Shimano FH-6361, 600 AX" (Cassettes,
  1981-1984, velobase, `4816E872-0BFF-450F-B0B3-46980449FCC8`, "161 grams
  (Actual), 6s in 13-18") — duplicate of hub row 3532 (FH-6361 is the freehub;
  the cogs aren't a separately numbered part). No links or overrides; the
  measured 161g for 13-18T cogs folded into 3532's description.
- HS-6300 (6674) is correctly a stem (600 AX aero stem), not a headset.

## Shimano "'96 Bicycle System Components — Dealer Sales & Support Manual", English (E) — printed 07.1995 (disraeligears.co.uk, 92 images)

- `data_source` 277, label "Shimano Bicycle System Components 1996, English (E)
  dealer sales and support manual (printed 07.1995)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_96.html
  (images `00_main_images/..._-_96_page_NN_main_image.jpg`, image N = printed
  page N; the 1560x2209 JPGs are legible read whole, no cropping needed).
  Rear cover "(c) Jul. 1995 Shimano Inc., 0795 Printed in Belgium XBC IZM",
  Shimano Europe. 1996 model year. Pages: 6-11 functions for 1996, 12-27 XTR /
  Deore XT / Deore LX / STX-RC (specs 22-23, feature charts 24-27), 28-39 STX,
  Alivio, Acera-X, Altus, MJ-II, Tourney 30 / 22 / 15 (specs 36-39), 40-45
  Nexus (specs 45), 46-61 road (Dura-Ace 7400, 600 Ultegra 6400, 105SC, RX100,
  RSX, 300EX; specs 56-59, charts 60-61), 62-73 function pages (BB chart 73),
  74-79 cables, pads, tools, 80-89 SPD shoes and pedals.
- Duplicate / partial copy, checked 2026-10-26 and not loaded: bikalog.org
  https://bikalog.org/api/view/Shimano/1996/shimano96.pdf is 9 group-photo
  pages (printed 27-35) of the US edition of this manual (same photos,
  "aluminum" spelling, different pagination), no specs or imprint.
- **New for 1996 (stated)**: XTR "completely re-designed" (M950, differential
  plate FD, V-brake); V-brake on XTR and XT; Rapidfire SL (XTR, XT, LX,
  STX-RC, STX); EZ-Fire (Acera-X, Altus); Top-Swing on all MTB groups; Silent
  Clutch FH-R050 (STX-RC, STX, Alivio); Easy-Set cantilevers; 7.1mm IG chains
  CN-IG90 / 70 / 51 / 31; SP-40 cable. vs '95: XTR M910 RD / FH / HB gone
  (ST-M910, CS-M900-I, SP-M900, HP-M900 still listed); Altus C90 RD / FD / FC /
  BB -> CT91; Acera-X M290 RD / FD / FC -> M291; ST-MC30 -> MC34; Nexus SB-7R40
  -> SB-7S40. Road range unchanged (Dura-Ace still 8-speed 7400).
- **year_from 1997 -> 1996 (58 rows, all inserted 1997-1997 by the '97 pass)**:
  119, 2494, 2536, 9602, 9603, 9605, 9606, 9607, 9609-9617, 9619-9621, 9632-
  9635, 9638, 9639, 9641, 9642, 9645-9653, 9655, 9656, 9658, 9660, 9662, 9663,
  9665, 9667, 9668, 9670, 9672, 9674-9676, 9678-9683, 9685. 9641 RD-MC14 / 16 and 9667 SL-TY37 / 31 move on the photo caption
  only: the spec tables print RD-MC12 and SL-TY30.
- **year_to -> 1996 (9 rows)**: 3563 FH-7463-HG (was 1993), 3971 PD-7401 (1995),
  7673 SP-M650 (1993, now shown with LX), 7737 BB-CS21 / CS11 (1995), 7750
  SL-MY15 (1994), 7755 CS-HG70-C (1995), 8675 ST-M565 / M566 (1995), 8679
  FH-M563 (1995), 8684 ST-MC33 (1995).
- **year_from moved later (old value, for reverting)**: 6361 ST-M567 1990 ->
  1996 (velobase bucket; the '95 manual lists the full LX shifter range with
  only M565 / M566).
- **Retitled (old titles)**: 6361 "Shimano ST-M567, Deore LX M560 Series" ->
  "Shimano ST-M567, Deore LX"; 9623 "Shimano CS-M738-I, Deore XT" ->
  "Shimano CS-M737-I, Deore XT" (1996 photo and spec, and the '97 tables, all
  say M737-I; only the '97 photo says M738-I), year_from 1996; 1821 "Shimano
  FC-7410, Dura Ace 7410" -> "Shimano FC-7410, Dura-Ace 7400"; 2512 "Shimano
  FD-7410, Dura-Ace 7400" -> "Shimano FD-7410-B, Dura-Ace 7400"; 2513 "Shimano
  FD-7410, Dura-Ace 7400 (braze on)" -> "Shimano FD-7410-F, Dura-Ace 7400";
  4456 "Shimano RD-1056, 105SC" -> "Shimano RD-1056 / RD-1056-SS, 105SC".
  search_text rewritten on all six.
- **Descriptions rewritten from the spec tables** (measured velobase weights
  kept): 2495 FD-M567, 2504 FD-M738, 2505 FD-M739, 4486 RD-M567, 4475 RD-MC12,
  4457 RD-1056-GS (velobase said "short cage"; GS is the 36T long cage and the
  246g measured unit matches the SS weight), 3552 FH-M737, 3094 HP-M740, 1790
  FC-6400, 2469 FD-1057, 6188 SL-A410, 3100 HP-7410, 5895 SP-7410, 3971 PD-7401,
  plus 1821 / 2512 / 2513 / 9623 above.
- **New rows (9, ids 9704-9712, `source_ref` 277)**: ST-M008 Rapidfire SL
  (no group), FD-CT91-E Altus (photo FD-CT91), FD-TY30, BL-TY21, FC-TS21
  Tourney, CS-HG70-I Deore LX, SB-7S40 / SB-4S30 and BL-IM40 / BL-IM30 Nexus,
  HB-6400 600 Ultegra front hub (1996-1997; the '97 entry noted the later
  HB-6400 but added no row). All 1996-1996 except HB-6400.
- **Printed inconsistencies, not inserted**: SP-M950 (p27) vs SP-M900 (p23);
  SL-TY30 (spec) vs SL-TY31 (photo, '97); BR-1056 (spec) vs BR-1055 (photo,
  text; rows 960 / 961); BR-A551 (spec) vs BR-A550 (photo); RSX cassette
  CS-HG70-7 (spec) vs CS-HG50-7 (p55 text); CS-HG70-I listed "7-speed" in the
  p23 chart but 8 sprockets.
- **Left at the time of that pass**: 7755 CS-HG70-C grouped "ac 11-28" in the p23 chart while the row
  ('95) says 11-21T, so only its years moved; BR-M900-C (1018 BR-M900) and
  CN-HG91 (7665, titled Deore XT, listed under 600 Ultegra here) not enriched;
  road rows already carrying older-manual specs not rewritten; seat binders,
  DF-M730, cables, pads, tools, shoes and cleats out of scope.

### 1996 catalogue triage — 2026-11-23

- [Page 15](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_96_page_15_main_image.jpg) specifies CS-M950 P-group titanium sprockets 24/28/32T, but ak-group titanium sprockets 26/30T. At triage, component 9615 described the three largest as titanium without distinguishing the groups; the full-range reconciliation below corrected it.
- Pages 15 and 25 identify ST-M950 and ST-M739 combined levers, not the similarly numbered SL-M950 and SL-M739 shift-only records (9608 and 9618); the checked pages do not establish earlier dates for those records.
- This was a sample review; no database changes were made. The remaining scope of the earlier pass is listed above.

### 1996 full-range reconciliation — applied and validated 2026-11-23

- Reviewed the component charts and associated group pages 12–45 and 46–61,
  bottom bracket chart p73 and pedals p88 against current Shimano records. Shoes,
  cleats, tools, cables, binders and other small accessories have no applicable
  component category. The corresponding catalogue page images and tables are
  identified in the earlier 1996 entry above.
- Applied 71 updates and inserted 1996 IG crank variants FC-M737-IG 12340 and
  FC-M563-IG 12341, source 277. The maker distinguishes these IG-compatible
  chainwheels from existing HG-compatible FC-M737 8669 and FC-M563-S/B 8677;
  retain the pairs separately. Date changes moved ST-1055-T 10887 and round
  FC-A300 10859 from 1998 to 1996; no later start changes or deletes.
- Examples: CS-M950 9615 distinguishes P and ak titanium sprockets; FD-M950
  9612, RD-MC36 9634, RD-MC34 9648 and RD-M291 9651 preserve differing printed
  1996 and 1997 specifications rather than conflating them. Those 1997 maker
  figures are from the separately registered 1997 manual, source 275. FC-CT91
  9660 preserves its 1996/1997 chainring conflict. SP-7400-A 5893 records the
  1996 SP-7400-B semi-oval name; the older semi-oval SP-7410 7558 identity
  remains unresolved.
- The 1996 p59 and p73 bottom-bracket charts contradict each other on the
  RSX FC-A410/A413 chainlines and the A413 LP26/LP20 pairing; p59 agrees with
  the 1997 p63 chart. RX100 FC-A550-T 1996 p59 gives 47.5mm chainline, p73
  gives 45mm under the incorrect FC-A553 code, and 1997 p63 gives 45mm.
  Do not silently overwrite 9602/9603 on these discrepancies. The M565-E,
  MC33-E and M900-C brake suffix crosswalks, the SP-M950/SP-M900 inconsistency,
  SL-A400 duplicate candidate, and RD-MC14 photo/chart conflict remain open
  identity questions, not automatic new rows or merges.
- The 1996 p86 and p88 conflict over whether PD-M323 cleats are supplied.
  Printed shoe and cleat ranges were examined for scope; no footwear category
  exists.
- Validation: all 71 updates matched their intended values and source on
  readback; the two new rows have the correct category, group and source.
  A repeat of the guarded SQL affected zero rows. The Shimano exact and near
  duplicate reports found no new crank pair; the IG/HG pairs were reviewed
  separately as above. Exact model-code searches found no corresponding loaded
  bike specs. Generator/live comparison covered 118 catalogues and 24,829
  specs: no gained or changed mappings and 15 unrelated Huret Rival differences;
  no bike links were changed. The whole-database quality report found zero
  integrity errors. Historical values for the updated rows follow below.

#### Previous values for the 1996 full-range updates

- 1006 (1995–1998, source 365): Super SLR dual-pivot caliper, 49mm reach.
- 1195 (1990–1999, source 353): Shimano CS-HG50, Exage EX / LX (7-speed HG), Japan. 7-speed Hyperglide cassette, narrow chain, brown with silver low gear, groups J / I / H / E (road) and G / F / K (ATB), 268-325g (1990 manual). 263g avg measured.
- 1208 (1990–1996, source 173): 8-speed Hyperglide cassette, champagne gold, narrow chain; S 12-21, T 13-23, U 12-23, V 13-26, W 12-25T. Maker weight 255g S group with spacer (1990).
- 1783 (1993–1998, source 173): Low-profile SG-X double for Dual SIS, new for 1993, HyperDrive, Cap-Less arm; 52/42, 53/42 or 53/39T, 165-175mm; BB-UN71/UN51. Maker 686g (52/42, 170mm); 670.5g average measured.
- 1784 (1990–1998, source 365): 105SC Dual SIS triple crankset, 52-42-30T, 170/175mm; 745g actual.
- 1840 (1992–1999, source 83): Shimano FC-A550-T, RX100 (triple), Japan. SG triple LD, new for 1992, narrow chain, 52-42-30T round SG, 170mm, with BB-A550 327g or BB-UN50 323g; use with FD-A553-GS and SL-A550-T (Aug 1991).
- 2468 (1993–1998, source 173): Band / Italian braze-on front for Dual SIS, new for 1993, SG-X compatible, compact, sealed, rigid guide, 15T, 28.0-28.6mm. Maker 105g band version; 88.5g average measured.
- 2479 (1992–1997, source 83): Shimano FD-6401-B / FD-6401-F, 600 Ultegra, Japan. Band / Italian braze-on front, new for 1992, SG compatible, leading-action pantograph, adjustable return spring, rigid guide, 14T, dark gray, 107g (band) (Aug 1991). 96g avg.
- 2494 (1996–1998, source 365): Front derailleur (not top-swing), 8-speed rear compatible, 20T top-low capacity, 10T top-middle, 42T large chainring, 28.0-28.6 / 31.8 / 34.9mm band; weight not printed. 136g measured
- 2520 (1990–1999, source 82): Shimano FD-A300-B / FD-A300-F, Exage 300EX, Japan. Band / Italian braze-on front, leading-action pantograph, compact, cable stopper, 14T, 123g (band) (1990 manual, Aug 1990). 130g measured.
- 2536 (1996–1999, source 366): Top-swing front derailleur, 42T large chainring, 20T top-low capacity, 135g; FD-MC36-E mounts to the bottom bracket through a light alloy plate. 135g measured
- 2537 (1993–1997, source 275): Shimano FD-TY15-GS / FD-TY15-SS, Tourney TY15, Japan. Steel front, narrow chain, rigid guide, cable stopper, GS 20T (Biopace HP) / 22T, SS 14T, 28.0-28.6mm (Jul 1992). 154g.
- 3086 (1990–1999, source 77): Shimano HP-1055, 105SC, Japan. Road head parts, sealed, anodized lock nut, resin upper and lower cups, 101g, BC 1 x 24 (1990 manual).
- 3108 (1992–1997, source 174): XTR headsets, aluminium with contact seals: HP-M900 1in BC or M25, M901 1-1/8in, M902 1-1/4in. Maker weights 119/136/167g respectively.
- 3527 (1990–1998, source 365): Shimano FH-1055-HG / HB-1055-F, 105SC, Japan. 7-speed UG / HG freehub, lip seal, Uni-Balance, one-piece forged, 126mm, 32 / 36h, 415g with QR; HB-1055-F front 100 / 96mm, 216g (Aug 1990).
- 3552 (1994–1998, source 277): 8-speed parallax freehub, oversize body, heavy-duty spoke flanges, aluminium spider arm, 135mm over locknut, 146mm axle, 36 / 32H, anodized aluminium, aluminium QR, 452g (FH-M737-A). 393g measured (32h, no QR)
- 3562 (1990–1996, source 82): Shimano FH-7403-HG / HB-7400-F, Dura-Ace (8-speed HG), Japan. 8-speed UG / HG freehub, lip seal, 130mm, 439g with QR, 28-36h; HB-7400-F front 228g, 100mm (1990 manual, Aug 1990). 256.5g avg measured.
- 3579 (1990–1999, source 82): Shimano FH-A550 / HB-A550-F, RX100, Japan. 7-speed UG / HG freehub, resin seal, Uni-Balance, polished alloy, 126mm, 32 / 36h, 420g with QR; HB-A550-F front 100 / 96mm, 202g (Aug 1990).
- 4456 (1993–1998, source 277): Shimano RD-1056, 105SC, Japan. 7 / 8-speed SIS rear, new for 1993, sintered alloy guide pulley bushing, sealed, double Servo-Panta, 12-28T, 28T capacity, 247g (Jul 1992). 244g measured.
- 4467 (1992–1997, source 83): Shimano RD-6401, 600 Ultegra, Japan. 6 / 7 / 8-speed SIS rear, new for 1992, ceramic guide-pulley bushing, sintered tension-pulley bushing, sealed, double Servo-Panta, 12-28T, 28T capacity, dark gray, 215g (Aug 1991). 210g.
- 4510 (1990–1999, source 77): Shimano RD-A300, 300EX, Japan. 6 and 7-speed SIS rear, double Servo-Panta, sintered bushing, cable saver arm, B-tension, 12-28T, 28T capacity, 282g (1990 manual). 268g.
- 4531 (1995–1998, source 365): 7-speed SIS rear derailleur with Advanced Light Action, painted aluminum brackets, chrome plated steel cage. SS: 11T min, 28T max, 13T max front difference, 28T capacity; GS: 20T difference, 36T capacity, 290g
- 5889 (1988–1999, source 366): Shimano SP-6400-A, 600 Ultegra (round A type), Japan. Aero seat pillar, round tube A type, hexagon release, light alloy anodized, 25.0 / 27.2mm (Dec 1987, new). 284g.
- 5890 (1988–1999, source 353): Shimano SP-6400-B, 600 Ultegra (semi-oval B type), Japan. Aero seat pillar, semi-oval tube B type, hexagon release, light alloy anodized, 284g (27.2mm) (Dec 1987, new).
- 5893 (1986–1997, source 275): Shimano SP-7400-A, Dura-Ace, Japan. Round tube A type aero seat pillar, hexagon release, 224g (26.8mm), 26.4-27.4mm (Jan 1986); semi-oval B type SP-7410 (separate row). 261g (velobase).
- 6135 (1993–1998, source 84): Shimano SL-1056-FCAI / SL-1056-BCAI, 105SC (8sp), Japan. 8-speed SIS / friction down-tube lever, new for 1993, braze-on or band A type, Light Action, sealed, 30 deg offset, 28.6mm; 7-speed SL-1055 70g (Jul 1992).
- 6361 (1996–1997, source 277): Rapidfire SL combined shift and brake lever set, 8-speed, triple front, Optical Gear Display with removable module, not V-brake only, 335g (pair)
- 6364 (1994–1997, source 275): Rapidfire Plus lever set, 8-speed Dual SIS, triple front, 2-finger lever, top-bar Optical Gear Display with removable OGD module. 194g (Actual)
- 6366 (1995–1998, source 365): 7-speed rear, double or triple front Dual SIS Dual Control lever, optional Optical Gear Display, Super SLR.
- 6675 (1988–1998, source 76): Shimano HS-6400, 600 Ultegra, Japan. Aero stem, hexagon release, light alloy anodized, 80-130mm, 286g (100mm), 22.2mm, 25.4 / 26.0mm bar (Dec 1987, new). 281g avg.
- 6677 (1986–1998, source 173): Aerodynamic anodized alloy stem, hexagon release, 22.2mm steerer, 26.0mm clamp. Maker 1986: 80-130mm, 252g (100mm), 260g (120mm); 1994: 70-130mm, 280g (100mm).
- 7566 (1990–1997, source 173): Narrow Hyperglide chain, chromed pins, 1/2 x 3/32in; Deore XT / 600 Ultegra. 1990: black rollers, silver pin plates, 326g/110 links; 1994: grey rollers, silver pin plates, 305g/114 links.
- 7567 (1990–1998, source 365): Shimano CS-HG70, 7-speed Hyperglide cassette, Japan, 1990 manual: 7-speed Hyperglide cassette, silver, narrow chain, road groups J / I / H / E 286g, ATB E / G / F / K 325g; 105SC, RX100, Deore DX / LX
- 7573 (1989–1998, source 365): Shimano HB-RM50-F, Exage EX / LX, Japan, 1990 manual: front hub, one-piece forged body, sealed, 228g with QR, 100 / 96mm, 32 / 36h, dia-cut finish
- 7665 (1991–1997, source 173): Narrow HG chain, 1/2 x 3/32in; stronger design introduced 1991, also sold as Ultegra HG-91. 1994 maker: grey roller and silver pin plates, 305g/114 links; earlier silver roller description.
- 7673 (1992–1996, source 277): Shimano SP-M650, Deore DX, Japan, new for 1992, Cr-Mo seat pillar, long size, pearl bright finish, 26.6-27.2mm, 280 / 330 / 360mm, 325g (360mm)
- 7749 (1993–1997, source 275): Shimano RD-TY15-GS / RD-TY15-SS, Tourney TY15, Japan, 5 / 6-speed SIS rear, Servo-Panta, Centeron pulley, chain retainer, GS long cage 28T max, SS short cage, steel
- 7750 (1993–1996, source 277): Shimano SL-MY15, Tourney TY15, Japan, 5 / 6-speed SIS handlebar shifting lever, sealed, gear indicator, 22.2mm
- 8663 (1995–1997, source 275): 8-speed Dual SIS Rapidfire Plus lever set for triple chainwheels, 2-finger brake lever, top-bar Optical Gear Display with removable OGD module
- 8689 (1994–1999, source 173): One-sided SPD pedal, aluminum body, chrome plated steel plate, BC 9/16" x 20TPI, 520g pair
- 8694 (1995–1998, source 365): Parallax front hub, 100mm over locknut, 36/32H, QR/nut
- 8695 (1995–1999, source 366): 7-speed IG cassette, 11-13-15-18-21-24-28T (group ag), chromica plating with silver luster, 254g. For use with the IG system only
- 8704 (1995–1999, source 366): 7-speed IG cassette, 11-13-15-18-21-24-28T (group ag), silver. For use with the IG system only
- 8724 (1995–1997, source 275): 7-speed HG cassette, 11-13-15-18-21-24-28T (group ac), brown
- 8734 (1995–1997, source 275): 6-speed SIS rear derailleur, 11T min. GS: 24T max, 20T max front difference, 34T capacity, dropout hangar; SS: 28T max, 13T difference, 28T capacity, Advanced Light Action
- 8743 (1995–1997, source 275): 6-speed HG cassette, 11-24T (group af), brown
- 8745 (1995–1998, source 365): Aero brake lever for 23.8-24.2mm bars, polished aluminum lever, M-System outer cable, black base cover
- 8746 (1995–1998, source 365): HyperDrive-C crankset, 170/175mm, 110/74mm bolt circle, mirror polished aluminum crank, stainless steel bolts. FC-A410 46-36T double; FC-A413 46-36-26T triple
- 8747 (1995–1998, source 365): 7-speed freehub, die-cut aluminum, 130 or 126mm over locknut, 36/32H, 45mm spoke circle
- 8748 (1995–1998, source 365): Front hub, die-cut aluminum, 100mm over locknut, 108mm axle, 36/32H, 38mm spoke circle
- 8755 (1995–1997, source 275): 7-speed internally geared hub with Inter-M roller brake, diamond-cut light aluminum shell, 130mm over locknut, 14/16/18/19/20/21/22T sprockets, 1/2" x 1/8" chain, 14-gauge spokes
- 9612 (1996–1998, source 365): Top-swing front derailleur with differential plate, nickel plated light alloy cage, 46/48T large chainring. FD-M950 110g; -E mounts to the bottom bracket through a carbon fibre plate (needs a brazed-on seat tube boss or clamp adapter), 127g
- 9614 (1996–1999, source 366): 8-speed parallax freehub, 11T, titanium 10mm axle, sealed stainless steel bearings, Borozon races, double seal, 135mm over locknut, 146mm axle, 36/32/28H, 371g. HB-M950 front hub, 11mm aluminium axle, 100mm over locknut, 108mm axle, 190g
- 9615 (1996–1998, source 365): 8-speed HG cassette, forged aluminium alloy carrier, three largest sprockets titanium, champagne gold and titanium silver. P group 12-14-16-18-21-24-28-32T (232g) or ak group 11-13-15-17-20-23-26-30T
- 9633 (1996–1997, source 277): Rapidfire SL combined shift and brake lever set, triple front, Optical Gear Display, optional stainless cable, 335g (pair); rear printed as 7-speed
- 9634 (1996–1997, source 277): 7-speed SIS rear derailleur, Advanced Light Action, two Teflon-coated link pins, sintered steel bushing pulley, 30T max, 11T min, 20T front difference, 39T capacity, 293g
- 9638 (1996–1999, source 366): IG narrow chain, chromized pins, 7.1mm wide
- 9639 (1996–1998, source 365): 7-speed roller clutch freehub, 130 or 135mm over locknut, 36/32H
- 9646 (1996–1998, source 365): IG narrow chain, dark brown inner links, 7.1mm wide
- 9648 (1996–1998, source 365): 7-speed SIS rear derailleur, Advanced Light Action, IG compatible, stainless fasteners; 30T max, 11T min, 20T front difference. Capacity printed as 29T in 1996-97, 39T in 1998.
- 9649 (1996–1998, source 365): Top-swing front derailleur, 20T capacity, 10T top-middle, 42T top gear; -E mounts on a brazed-on boss or clamp adapter
- 9651 (1996–1997, source 277): 7-speed SIS rear derailleur, Advanced Light Action, HG compatible, 28T max, 11T min, 18T front difference, 35T capacity
- 9652 (1996–1997, source 277): Top-swing front derailleur, 18T capacity, 8T top-middle, 42T top gear, clamp 28.0-28.6 / 31.8mm
- 9658 (1996–1997, source 277): Combined shift and brake lever. SB-CT91 EZ-Fire with sliding Optical Gear Display; SB-CT95 3-finger
- 9660 (1996–1997, source 277): Riveted crankset, 170mm: FC-CT92 42-34-24T, FC-CT91 38-32-24T, chain guard versions
- 9662 (1996–1997, source 277): Top-swing triple front derailleur, 14T capacity, 38T large chainring
- 9665 (1996–1997, source 277): FD-TY32 triple, 22T capacity, 48T large chainring; FD-TY22-GS triple 22T and FD-TY22-SS double 14T, 48T
- 9675 (1996–1998, source 365): 4-speed internally geared hub with cable-activated roller brake, silent clutch, shift power modulator, ratios 1.000 / 1.244 / 1.500 / 1.843 (184%), 36H, 16-22T sprockets, 1330g without brake
- 9680 (1996–1999, source 366): Inter-M front roller brake, power modulator against lock-up, cooling disc, needs a braze-on stopper plate on the fork leg
- 10859 (1998–1998, source 365): Double crankset, round SG 52-42T, 165/170mm, 43.5mm chain line, BB-CS12 115mm spindle.
- 10887 (1998–1998, source 365): 8-speed rear / triple front Dual SIS Dual Control lever.

## BR-7700 weight basis review — 2026-11-24

Before correction, component 994 had a 255-character description asserting 307.5g for front and rear. The maker's ['97 manual p. 62](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_97_page_62.html) gives 307.5g but does not state its basis, unlike adjacent caliper figures explicitly labelled F&R. [P. 53](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_97_page_53.html) claims a 112.5g caliper weight reduction without naming a comparison model or basis. The catalogue supports the construction and 49mm reach. The approved guarded description-only update labels 307.5g as basis unstated and retains the 112.5g saving without adding a comparison. Original description: `Super SLR dual-pivot caliper, 49mm reach, cold forged aluminium, coated pivot washer and thrust bearing on both arms, low-profile pads with detachable holder (pads last up to 3 times longer), large coil spring, 307.5g (F and R); 112.5g lighter than before`. New description: `Super SLR dual-pivot caliper, 49mm reach, cold-forged aluminium, coated pivot washers and thrust bearings, low-profile replaceable pads and large coil spring. Shimano lists 307.5g (basis unstated) and a 112.5g weight saving.` Restore the old text only after checking the current value. Readback confirmed the description, unchanged 1997–2002 dates, source 275 and zero bike links; the guarded rerun affected zero rows. Quality report: zero errors and 2,020 review findings.

## Shimano "'97 Bicycle System Components — Dealer Sales & Support Manual", English (U) — printed 09.1996 (disraeligears.co.uk, 94 images)

- `data_source` 275, label "Shimano Bicycle System Components 1997, English (U)
  dealer sales and support manual (printed 09.1996)". Source:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_97.html
  (images page_001..094, image N = printed page N). Contents: MTB groups 20-47
  (spec tables 30-35, 38-47), road groups 48-66 (Dura-Ace 50-53 and 60-65, Track 66),
  Separate Components 67, Nexus 68-76, SPD 77-85, replacement parts and tools
  86-89. 1997 model year; first catalogue in the log after the '95 manual
  (`data_source` 174). Spec tables read with the images at full size; the
  shifter / brake / hub weights below are as printed.
- **New for 1997**: Dura-Ace 7700 (9-speed, hollow FC-7700, BB-7700 pipe billet
  spindle, ST-7700, CN-7700, 9-speed CS-7700 / FH-7700 / RD-7700); XTR M950,
  Deore XT M739 and Deore LX M569 (V-brake, separate Rapidfire SL, 4-arm
  cranks, aluminium-carrier cassettes); FH-R080 / FH-R050 roller clutch
  freehubs; all-new Alivio MC14 / MC16; STX-RC 8-speed (SL-MC38, CS-HG60-8-I,
  FH-MC38); 7-speed Tourney 22 / 30 and Tourney 05; Nexus Inter-S shifters and
  Inter-M roller brakes. 600 Ultegra (6400), 105-SC, RX-100, RSX and 300EX are
  carried over.
  **Corrected by the '96 manual (`data_source` 277, entry above)**: XTR M950,
  Deore XT M739 (V-brake), Alivio MC14, STX-RC MC36, STX MC34, Tourney 30 / 22,
  Nexus Inter-S ST-7S20 / 4S20, Inter-M brakes / hubs and SG-7C21 / 4R31 / 4C30
  are all in the 1996 manual, so 58 of this pass's 1997-1997 rows now start in
  1996. Still genuinely 1997: Dura-Ace 7700, Deore LX M569, Alivio MC16,
  STX-RC MC38, Tourney 05, FH-R080 (absent from the '96 manual).
- **Updated, year_to -> 1997 only (111 rows, each guarded on its old year_to)**:
  3972, 5893, 5894, 1823, 3565, 7210, 3103, 5889, 5890, 7566, 7665, 7671,
  6145, 7670, 960, 961, 411, 3527, 7761, 3951, 6133, 6146, 7567, 7762, 7568,
  1784, 6368, 4533, 4532, 8750, 2532, 8751, 8754, 8752, 3977, 8753, 8744,
  4531, 8746, 1006, 8745, 8748, 8747, 6366, 6175, 442, 7573, 3572, 1195, 7574,
  8714, 8663, 1018, 7669, 8666, 6364, 986, 8669, 1203, 8670, 8671, 5892, 8676,
  8677, 8680, 8678, 8681, 8682, 8685, 2535, 8687, 8688, 8697, 8695, 8689,
  8690, 8691, 8692, 8693, 8694, 8699, 8700, 8702, 8703, 8704, 8709, 8710,
  8712, 8713, 8716, 8717, 8718, 8719, 8722, 8723, 8724, 8743, 7614, 8734,
  8735, 8736, 8737, 8738, 8739, 8740, 8741, 8742, 7749, 2537, 7748, 8755. Most
  were 1995-only from the '95 manual and the '97 manual still lists them.
  Not extended (listed only in the p17 compatibility chart, not in a spec
  table): ST-7400, RD-7402, CS-7401, CN-7401, FH-7403.
- **year_from moved later (old values, for reverting)**: 1824 FC-7700
  1990 -> 1997 (absent from the '94 and '95 manuals, "New Dura-Ace" here);
  4538 RD-MC38 1990 -> 1997 and 2536 FD-MC36 1990 -> 1997 (velobase decade
  buckets for MC3x parts, first attested here); 4506 RD-7700 2001 -> 1997
  (earlier). 2494 FD-M566 NULL -> 1997-1997, 135 BB-7700 and 119 BB-UN72
  NULL -> 1997-1997. 6192 SL-MC38 year_from 1998 -> 1997. All 1997 starts are
  upper bounds: a 1996 manual could place Dura-Ace 7700 earlier.
- **Dating the 7700 and UN72 BB rows**: 1997 starts follow the rule above.
  BB-UN72 is not in the '95 manual, so it falls in 1996-97.
- **Retitled (old titles)**: 119 "Shimano BB UN-72" -> "Shimano BB-UN72 /
  BB-UN72-E, Deore XT / 600 Ultegra"; 2514, 3566 and 4506 were each
  "Shimano 7700, Dura-Ace 7700" (FD, hubs, RD) -> FD-7700-B / FD-7700-F,
  FH-7700 / HB-7700, RD-7700. `search_text` rewritten on all four. 3566 is one
  row for both hubs, as the DB does elsewhere.
- **Descriptions rewritten**: 135, 1824, 994, 1209, 6167, 6168, 3088, 3979,
  3969 (dropped the "Outside mag 1985 May" note and the Spec weight), 7668
  (names the 1997 CS-M900-I version: Q group and weight differ), 6361, 2494,
  3520, 4538, 2536, 6192.
- **New rows (93, ids 9599-9691, all 1997-1997, `source_ref` 275)**, plus new
  group 324 "XTR M950 Series": Dura-Ace ST-7700, CN-7700, BB-7610; BBs
  UN52 / UN52-E, LP26 / LP26-E, CS12, M950, CT91; the XTR M950 family (ST, SL,
  BL, BR, RD, FD / FD-E, FC / FC-HG, FH / HB, CS) and CN-IG90; Deore XT M739
  (ST, SL, BL, BR, RD, FC / 5arm, CS-M738-I), PD-M636 and the BMX BL / BR-M600-MX
  (group 156); Deore LX SL-M569, BL / BR-M600, FC-M569, FH-R080, CN-IG70; STX-RC
  ST / RD / FC-MC36, FH-MC38, CS-HG60-8-I, CN-IG51; Alivio SL-MC37, RD-MC14 /
  16, FD-MC14, BL / BR / FC-MC16, CN-IG31; STX ST / RD / FD / FC-MC34; FH-R050;
  Acera-X RD / FD / FC-M291, SB-M290 / M295, ST-EF20 / EF25; Altus RD-CT91 /
  92, FD-CT92-E, SB-CT91 / 95, BR-CT91, FC-CT91 / 92, FH / HB-RM40; MJ-II
  FD-MJ07-E; Tourney RD-TY30 / TY22, RD-TY05, FD-TY32 / TY22, FD-TY05, SL-TY37 /
  31, SL-TY22 / 15, SL-TY05, BR-TY22 / 23, MF-HG37, MF-HG22, MF-Y006; Nexus
  SG-7C21, SG-4R31, SG-4C30, ST-7S60 / 4S50, ST-7S20 / 4S20, BR-IM41-R / IM31-R,
  BR-IM41-F, HB-IM40 / IM30, HB-NX40, FH-IM40, HB-NX10 dynamo, FC-NX70 / NX40,
  HP-NX10; tandem FC-C500, FD-C500, HB / FH-HF07 / HF05; CS-UG70.
- **Printed inconsistencies** (descriptions follow the spec table): p62 pairs
  BB-UN72 with "FC-6410", but p55 and the crank column say FC-6400 (no FC-6410
  exists in the manual); BB-UN52 weights 427g / 415g equal the FH-1056 /
  FH-1055 hub weights on p64, so they may be a copy error and were left out;
  p55 text gives FD-6402 where p60 prints FD-6401; BR-1055 (photo) vs BR-1056
  (spec); RD-MC14 / MC16 capacity "37T" and RD-MC34 "29T" are as printed.
- **Not in this manual**: BB-UN73 (121) and BB-LP27 (120) appear nowhere (only
  BB-LP26), so both stay as they were; the BB-UN71 / UN51 and BB-CS21 / CS11
  rows were not extended. The later review below found BB-CS11 in a p46 photo
  caption conflicting with the p47 specifications table's BB-CS12.
- **Left**: SQ-M900 / SQ-M730 seat binders, DF-M730, SM-SP18, cables, tools,
  shoes and cleats (out of scope); 3534 FH-6400-6/7 / HB-6400-F not extended
  (the 1997 HB-6400 front hub is a later part on the same code).
- **Page check, 2026-10-26** (two fresh readers re-compared every MTB, low-end
  and Nexus description with the page images; 17 rows corrected, all
  `source_ref` 275): FD-M566 (2494) is not top-swing and has no printed
  weight; ST-M567 (6361) and ST-MC36 are Rapidfire SL, not Plus; BL-M950 and
  BL-M600 lose the 159g (printed for BL-M739 only); RD-MC36 / RD-MC38 (4538)
  pulleys are sintered steel bushings on the p30 table while the p29 text says
  chromized (page contradicts itself); PD-M747 (3969) lost "lightweight
  compact"; BR-M950 "F and R" dropped; BB-UN52 gained the MM110 (110.5mm)
  version; BB-LP26 spindle is 110.5mm; BR-IM31 also comes without a cooling
  disc; RD-TY30 has one 34T / 20T figure and the GS / SS split belongs to
  RD-TY22; RD-MC14 / MC16 Teflon is on the pins; FD-MJ07-E "Dual SIS" removed.
  CS-M738-I is CS-M737-I in the p32-33 tables. Confirmed: CN-IG90 / IG70 /
  IG51 / IG31 are 7.1mm (p33), and the Nexus p76 weights sit under the right
  columns.

### 1997 manual remaining-range triage — 2026-11-23, historical

- The original pass was substantial, and the 1996 full-range follow-up above
  enriched many shared rows. A sample review still finds useful 1997-only
  detail: [p60](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_97_page_60_main_image.jpg)
  specifies SL-7700 as a braze-on, polished aluminium, 9-speed down-tube
  shifter using SIS-SP40 casing; at triage component 6167 only said "9-speed down
  tube shift lever". The same page gives FD-7700-B/F 2514 replaceable cage,
  61–66° chainstay angle and 28.0–28.6mm band size, absent at triage. Both
  descriptions were updated in the full-range follow-up below.
- [p32](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_97_page_32_main_image.jpg)
  identifies FC-M737-I and FC-M563-I as IG-compatible, with gearing and
  weights matching 1996 FC-M737-IG 12340 and FC-M563-IG 12341 respectively.
  The full-range follow-up below establishes the suffix crosswalk and extends
  both rows to 1997; similar figures alone were not the basis for the change.
- [p66](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_97_page_66_main_image.jpg)
  pairs FC-7600 with BB-7610 in 1997; at triage 1823 named only BB-7600.
  The full-range follow-up preserves both pairings by edition. This triage was
  a sample review and made no database changes.

### 1997 full-range follow-up — applied and validated 2026-11-23

- Compared the maker's 1997 MTB, road, track, Tourney, Nexus, tandem and pedal
  specifications against live rows after the 1996 reconciliation. MTB pages
  20–35, lower groups 36–47, road/track 48–66, separate components 67, Nexus
  68–76 and SPD pedals 84 were reviewed. Shoe/cleat pages 77–83/85 and cables,
  tools, binders and small accessories are outside component categories.
- Applied **41 guarded updates, no inserts or deletes**, using source 275.
  Original values follow below for a deliberate restoration. All descriptions
  fit their fields. No title, category, group or search-text changes were made.
- Nine date changes: 10867 FD-M567-E and 10868 FD-M739-E start in
  1997 rather than 1998; 7673 SP-M650, 9707 BL-TY21, 9708 FC-TS21,
  9711 BL-IM40/IM30, 12339 SL-TY30-L and IG cranks 12340/12341 extend to
  1997. The 1997 p32/33 tables explicitly cross-reference FC-M737-I and
  FC-M563-I to the -IG designations, so the 1996 IG rows do not need duplicate
  aliases. SL-TY30-L's 1994 friction description and 1997 SIS-pair statement
  are retained as source-specific claims, not asserted to be identical designs.
- The 1997 p82 says SM-SH51 cleats are included with PD-M323, while p84 says
  cleats are not included. Do not resolve the contradictory package contents
  from this manual alone. Separate-component p67 models already have matching
  rows and no additional change is proposed from the reviewed specifications.
- 9600 CN-7700 incorrectly said the narrow chain had the same overall width as
  an 8-speed chain; p52 attributes that statement to the cassette cluster.
  9615 CS-M950: 1996 p15 explicitly gives two titanium sprockets in the ak
  group; 1997 p23 gives a general three-largest statement alongside both groups.
  The applied description attributes both without claiming which printing is correct.
  The earlier 1996 full-range text should be read with this 1997 conflict.
- Other held questions: p46 photo labels BB-CS11 while p47 specifies BB-CS12;
  8704 CS-IG50 group codes differ within the 1997 tables; 8697 HP-MC31 thread
  differs from the earlier catalogue; RD-MJ05-GS and FD-CT90-E specifications
  differ between printings. The applied descriptions identify those conflicts
  rather than silently selecting one. Crosswalks for BR-M900-C, BR-M565-E and
  BR-MC33-E remain unresolved. The earlier 1997 statement that BB-CS11 is
  absent applies to the specifications table, not the p46 photo caption.
- Validation: all 41 rows matched intended and preserved fields on readback;
  the identical SQL rerun affected zero rows. The Shimano near-duplicate report
  had zero candidate pairs both before and after. Generator/live comparison
  covered 118 loaded catalogues and 24,829 specs before and after, with zero
  gained/changed mappings and the same 15 unrelated Huret Rival losses. No
  affected date-change row or exact model-code text had a loaded bike link in
  the scoped query, and no bike links were changed. The whole-database quality
  report returned zero integrity errors. Task scratch files were removed after
  readback and idempotency validation.

#### Previous values for the 1997 full-range updates

- 1209 (1996–2004, source 275): 9-speed HG cassette, titanium on the largest 2-3 sprockets, aluminium alloy sprocket carrier, champagne gold and titanium silver, 159.5g (12-23T); 187g measured (12-27T)
- 1823 (1986–1997, source 173): Track crank, high-tech grey anodized ring, Ni-Cr-Mo axle, 1/8 or 3/32in, 165-175mm, 605g (48T, 170mm); BB-7600. Rings: 46-52T (42-45/53-54T option) in 1986; 44-55T in 1994.
- 2514 (1997–2000, source 275): Dual SIS front derailleur for SG-X chainrings, nickel plated aluminium chain cage with widened mounting points, 15T capacity, band (-B) or braze-on (-F), 72.5g (-F)
- 3535 (1992–1997, source 83): Shimano FH-6402-HG, 600 Ultegra (8-speed HG), Japan. 8-speed HG freehub, new for 1992, lip seal, Uni-Balance, 130mm, axle 141mm, 28-36h, buff anodized, 426g with QR (Aug 1991).
- 3566 (1997–2000, source 275): 9 and 8-speed freehub, 130mm over locknut, 141mm axle, titanium freewheel body, 375g; HB-7700 front hub 100mm over locknut, 108mm axle, 177.5g. Labyrinth and contact seals, stainless steel balls, 36/32/28/24H (aero type 32/28/24/18/16/12H)
- 3972 (1993–1999, source 366): Shimano PD-7410, Dura-Ace (SPD road), Japan. SPD competition road pedal, new for 1993, 36 deg clearance, cartridge axle, cleat retention indicator and adjuster, alloy, Cr-Mo axle, 313g pair (Jul 1992). 315g measured.
- 3977 (1990–1997, source 275): Shimano PD-A550, RX100, Japan. Road pedal, 34 deg clearance, cartridge axle, aero, sealed, barrel-finish alloy body, resin clip, 400g pair with L clip; also on Exage 500EX (407g) (1990 manual). 366g measured.
- 4486 (1995–1998, source 277): 8-speed rear derailleur, Advanced Light Action, Teflon-coated pivot pin bushings, 32T max, 11T min, 20T front difference, 38T capacity, electrostatic painted aluminium, chrome plated steel pulley cage, 285g. 293g measured
- 4506 (1997–2001, source 275): 9 or 8-speed SIS rear derailleur, 11T sealed bearing pulleys in Zytel, extension link spring and Teflon-coated pivots, 26T max, 11T min, 26T capacity, 192.5g; 8-speed lever use by changing the cable mount position
- 5895 (1994–2000, source 277): Single-butted thin-wall aluminium seat post, round, 26.8 / 27.0 / 27.2mm, 270mm long, 195g; 40g lighter and 50mm longer than the SP-7400
- 6167 (1997–2003, source 275): 9-speed down tube shift lever
- 6168 (1996–1999, source 353): 9-speed bar-end shift lever, 178g
- 6358 (1992–1997, source 83): Shimano ST-6400, 600 Ultegra (Dual Control), Japan. STI road brake / shift lever, new for 1992, 8-speed SIS, Super SLR, Light Action, sealed, used with BR-6403, 23.8-24.2mm, 542g (Aug 1991). 523g measured.
- 7673 (1992–1996, source 277): Cr-Mo seatpost, pearl bright finish, 26.4/26.6/26.8/27.0/27.2mm; 280/330/360mm, 360mm only in 27.2mm; 325g (360mm). New for 1992 and listed with Deore LX in 1996.
- 8682 (1995–1999, source 366): SPD pedal with both pedal surfaces, black anodized aluminum body, chrome plated steel plate, BC 9/16" x 20TPI, 410g pair
- 8697 (1994–1999, source 173): Cartridge headsets, 37.6mm stack. HP-MC30 BC 1" x 24TPI, 170g; HP-MC31 BC 1-1/8" x 26TPI, 190g
- 8704 (1995–1999, source 277): 7-speed IG cassette, ag 11-13-15-18-21-24-28T, silver. 1997 lists aj 11-28T and am 11-30T. For use with the IG system only.
- 8716 (1995–1997, source 275): Easy-Set Top-Swing front derailleur mounted on the bottom bracket, 14T top-low capacity, 8T top-middle, 38T top gear, 28.0-28.6 / 31.8mm clamp, Dual SIS
- 8734 (1995–1997, source 277): 6-speed SIS rear derailleur, Advanced Light Action, 11T min. GS 24T max, 20T max front difference, 34T capacity, dropout hanger; SS 28T max, 13T difference, 28T capacity.
- 9599 (1997–1999, source 353): 9-speed Dual Control Lever, double front. Precision main lever bearing, anatomical bracket, levers closer to the bar with a longer release lever, in-line cylindrical Optical Gear Display, engineering plastics in the bracket (100g pair saving), 380g (pair)
- 9600 (1997–1999, source 353): 9-speed narrow HG chain, outer plate width reduced from 7.30mm to 6.60mm (external width 0.7mm less) with tighter tolerances, same overall width as an 8-speed chain, 304g (116 links)
- 9608 (1997–1997, source 275): Rapidfire SL shift lever set without brake lever, 8-speed, triple front, no Optical Gear Display
- 9610 (1996–1998, source 365): V-brake, Parallel-Push linkage, extra long cartridge pads (M-70R2) with optional pads for ceramic rims, low-flex design, ball bearing and DU bushing pivots, mounts to standard bosses, 375g; lighter than the original XTR cantilever
- 9615 (1996–1998, source 277): 8-speed HG cassette, forged aluminium carrier, champagne gold and titanium silver. P 12-14-16-18-21-24-28-32T (232g), titanium 24/28/32T; ak 11-13-15-17-20-23-26-30T, titanium 26/30T.
- 9618 (1997–1998, source 365): Rapidfire SL shift lever set without brake lever, 8-speed, triple front, no Optical Gear Display
- 9621 (1996–1998, source 365): 8-speed rear derailleur, cold-forged aluminium, four Teflon-coated link bushings, self-centering sealed ceramic upper pulley. RD-M739-GS 32T max, 11T min, 22T front difference, 33T capacity; -SGS 20T difference, 39T capacity, 250g actual.
- 9624 (1997–1999, source 366): SPD pedal designed for BMX, dual slalom and downhill racing: dual-sided pop-up SPD unit, oversize aluminium cage, steel axle, red, 640g (pair)
- 9642 (1996–1998, source 365): Top-swing front derailleur, 18T capacity, 8T top-middle, 42T top gear, clamp 28.0-28.6 / 31.8 / 34.9mm, chainstay angle 63-66 / 66-69 degrees
- 9657 (1997–1997, source 275): Bottom-bracket mounted front derailleur, 18T capacity, 8T top-middle, 42T top gear
- 9661 (1997–1997, source 275): 7-speed freehub, 130/135mm over locknut, 36H; HB-RM40 front hub 100mm over locknut, 36H
- 9674 (1996–1999, source 366): 7-speed internally geared hub with pedal-activated coaster brake, ratios 0.632 to 1.545 (244%), 169.5mm axle, 127mm over locknut, 36H, 16-22T sprockets, 1780g
- 9676 (1996–1999, source 366): 4-speed internally geared hub with pedal-activated coaster brake, ratios 1.000 to 1.843 (184%), 165.6mm axle, 123.5mm over locknut, 36H, 1680g
- 9707 (1994–1996, source 173): M-System compatible brake lever, 22.2mm clamp; 2.5-finger in 1994, 3-finger in 1996. Also left-hand lever for Nexus SB-4S30 / ST-4S20.
- 9708 (1996–1996, source 277): Triple crankset, 48-38-28T, riveted chainrings, 170mm, not IG or HyperDrive-C; Tourney 30 / 22 / 15 series alongside FC-TY21
- 9709 (1996–1998, source 365): 8-speed HG cassette for IG chain, ah group 11-12-14-16-18-21-24-28T, steel sprockets, silver, 326g; for FH-M565
- 9711 (1996–1996, source 277): Left-hand brake levers for the Nexus Revo-Shift sets: BL-IM40 with SB-7S40 for the BR-IM41-F front roller brake, BL-IM30 with SB-4S30
- 10867 (1998–1998, source 365): E-type top-swing Advanced Light Action Dual SIS front derailleur, 20T capacity, 42T top ring.
- 10868 (1998–1998, source 365): E-type top-swing Advanced Light Action Dual SIS front derailleur, 22T capacity, 42/44T top ring.
- 12339 (1994–1994, source 173): Friction front shift lever, 22.2mm handlebar clamp.
- 12340 (1996–1996, source 277): IG-compatible HyperDrive-C triple, 42-32-22T (44T option), 94/58mm bolt circles, 165/170/175/180mm arms, 7075 alloy outer and middle rings, steel inner, chain guard available, 694g (175mm).
- 12341 (1996–1996, source 277): IG-compatible HyperDrive-C triple, 42-32-22T, 94/58mm bolt circles, 170/175mm arms, 7075 alloy outer and middle rings, steel inner, chain guard available, 681g (170mm).

## bikeforums.net "1997-98 Shimano catalog scans" thread 1270806 — checked 2026-11-02, nothing loaded

- https://www.bikeforums.net/classic-vintage/1270806-1997-98-shimano-catalog-scans.html
  (site returns 403 to automated fetches; the user saved the 14 gallery images
  to ~/Downloads/Shimano98/). Image 1 photographs the covers of both the '97
  and the '98 "Shimano Bicycle System Components, Dealer Sales & Support
  Manual", English (U). The other 13 are interior pages: XTR M950 photo, road
  spec tables 60-65, 600 Ultegra 54-55, 105-SC 56, Dura-Ace 50-51, Track 66.
- **These are '97 pages (`data_source` 275), not '98 ones.** The page numbers
  match the '97 manual, the 105-SC / 6400 / 8-speed range and "New Dura-Ace"
  text are the 1997 line-up, the printed errors the '97 entry records are all
  here (p62 FC-6410, BB-UN52 427g / 415g, p55 FD-6402, BR-1055 photo), and
  p64 is identical to disraeligears' '97 page 64. Nothing here dates anything
  to 1998, so no year_to was extended. The '98 manual's interior is still
  unseen; BB-UN73 / BB-LP27 (121 / 120) and the 1998 range remain open.

- Follow-up 2026-11-06: full 1998 and 1999 US consumer catalogues found and
  ingested as sources 365 / 366 below. These are separate from this gallery
  of 1997 dealer-manual pages. BB-LP27 is now attested; BB-UN73 remains absent.

## BR-6207 reach-family review — 2026-11-27

[Shimano service sheet SI-N-27, dated August 1983](https://si.shimano.com/en/pdfs/si/N-27/SI-N-27-000-00-ENG.pdf), explicitly lists BR-6207-49 (39–49 mm) and BR-6207-57 (47–57 mm). It specifies 353 g for the 57-type front/rear pair, and describes a light-alloy side-pull with tyre guide, eccentric quick release and quick centering. Thus both previously 1984–87 rows 970/971 are attested in 1983, though this is not necessarily the production start. Distinguish BR-6207 from the later BR-6208 family 972. Two 1986 Peugeot brake specs, 14512/14548, name BR-6207 without a reach suffix and link 970; 971 has no links. No other bike spec explicitly names 6207.

**Applied and validated on user approval:** retitled 970 `Shimano BR-6207, 600EX`, described both ranges and the 57-specific weight, moved year_from 1984 → 1983, and retired unlinked 971. Both Peugeot links remain to 970 without asserting their reach; do not infer BR-6207 on bikes whose New 600EX wording could mean 6208. Updated the `shimano br 6207` override comment. Readback confirmed 970's two links and separate 972; SQL replay changed zero rows. The 118-catalogue comparison retained only 15 pre-existing unrelated Huret losses, the link-decision test passed, and the Shimano parenthetical brake duplicate report found no candidates.

Restoration: 970 previously `Shimano BR-6207-49, 600EX (short, 49 type)`, description `Shimano BR-6207-49, 600EX (short, 49 type), Japan. CAD-designed side-pull, rear double-lock, alloy tyre guide, frame protector, eccentric QR, Easy Centering, NBM shoe, 5mm hex centering (Oct 1983); 49-type short reach. 353g.`, search `Shimano BR-6207-49 600EX`, 1984–87, source 71. Retired 971 was `Shimano BR-6207-57, 600EX (long, 57 type)`, description `Shimano BR-6207-57, 600EX (long, 57 type), Japan. CAD-designed side-pull, rear double-lock, alloy tyre guide, frame protector, eccentric QR, Easy Centering, NBM shoe, 353g pair (F and R, 57 type) (Oct 1983).`, search `Shimano BR-6207-57 600EX`, 1984–87, source 71, UUID `1F2A6F42-EA66-4B7A-8CC9-777F3F94CCD7`, brand 51/category 3/group 46, image NULL, no links. Restore both guarded against subsequent changes if superseded.

## BR-1050 reach-family consolidation — 2026-11-27

On user approval, combined BR-1050-49 953 and BR-1050-57 954 as family 953, `Shimano BR-1050, 105`, preserving both reach ranges and the type-49 weight. Both had source 74 and 1986–89 dates; [Shimano's service sheet](https://si.shimano.com/en/pdfs/si/P-28/SI-P-28-000-00-ENG.pdf) names both variants. Four bike links moved from 954 to 953 and 1986 Motobécane C153S spec 25210 linked to the family; original specification text and provenance remain. SQL replay affected zero rows, full catalogue comparison retained only the 15 pre-existing unrelated Huret losses, and the link-decision test passed. [Full restoration and review](../../../ingest-bike-specs/references/known-catalogs/cross-catalog-notes.md#brake-reach-linking-review--2026-11-27).

## Cleanup 2026-10-27 (no catalogue): BR-1050 "dark anodized" duplicates

- Deleted (user-approved) two velobase rows duplicating the catalogue-sourced
  BR-1050 pair (953 / 954, 1987-1989, source_ref 81). "Dark anodized" is the
  standard first-generation 105 (1050) finish, not a separate version:
  956 "Shimano BR-1050, 105 dark anodized (39-49mm)" (Brakes, 1989-1989,
  328g actual pair, `54F8E2DF-2FE1-4C88-A2B3-2F96F0F9DE20`) -> 953 BR-1050-49;
  955 "Shimano BR-1050, 105 Dark Anodized (47-57mm)" (Brakes, 1989-1989, bare,
  `7414ED0B-F833-4EA9-BAFF-B358C6CB475D`) -> 954 BR-1050-57. Neither had bike_spec
  links or COMPONENT_OVERRIDES entries. 953 now ends "326 / 328g measured."

## Shimano Bicycle Components 1998, US catalogue — source 365, loaded 2026-11-06

- Source: [Charlie Taylor archive](https://www.charlie-taylor.net/bikes/library/shimano/1998/00.htm).
  Full scans at `1998/large/98Shimano<page-pair>.jpg`, cover `00`, spreads
  `01-02` through `57-58`, final page `59`. Read all 31 images. Printed p59
  states copyright December 1997, publication 1297; catalogue/model year is
  1998. US edition (Shimano American Corporation / Canada warranty), country US.
- 47 new components, IDs 10848-10894, and 105 existing-row updates. New group
  327 DX (BMX) and 328 Nexave, both owned by Shimano. Added model-coded
  Nexave T400 parts, XTR M951 controls / Rapidfire Remote / reverse-action
  rear derailleurs and crank variants, later STX-RC controls and cranks,
  DX MX66 hubs and single sprocket, plus named mount and gearing variants.
- Bottom brackets: 120 BB-LP27 attested in Alivio and RSX tables, removing
  the inferred-date qualifier; kept 1998-1998 and 357g actual weight.
  Added 10848 BB-LP27-E as the separately listed E-type mounting version.
  XT still lists BB-UN72/-E; no BB-UN73 anywhere. Do not re-check this
  catalogue for UN73.
- Starts moved earlier: 10074 ST-6500, 10075 FH/HB-6500, 10076 CS-6500 and
  10077 PD-7700, all 1999 -> 1998. No valid earlier dates were moved later
  merely because the parts appear here. Year extensions apply to explicitly
  attested members of combined rows, not independently to every sibling code.
- Preserved existing combined families: FD-6503 -> 2538 FD-6500 family,
  FC-6503 -> 1847 FC-6500 family, HB-M738 -> 8670 HB-M737-A / HB-M738-A;
  updated the first two titles to include their triple codes, with search_text.
  CS-M900-I / CS-HG70-I map the existing 8-speed IG-compatible rows, not the
  similarly named road cassettes. Explicit mount/cage differences remain
  distinct. Seven-speed indexed SL-A400 is a new 300EX row, not the old
  non-indexed Light Action 6182; FC-A300 round SG is not FC-A300-BP.
- Corrected 9626 BR-M600-MX's description from "right lever only" to a
  rear brake caliper with 20mm pad adjustment. Catalogued DX rows 9624 and
  9626 moved from Campagnolo-owned BMX group 156 to Shimano group 327;
  the other legacy group assignments need a separate review.
- At this pass RD-MC34 9648 attributed 29T to 1996-97 and 39T to 1998;
  the later 1996 full-range review above corrected the 1996 attribution to
  37T. New BL-MC40's adjustment is described as
  three-position in 1998, two-step in 1999; the final description retains
  that edition difference. Independent measured weights were preserved.

## Shimano Bicycle Components Vol. 99, US catalogue — source 366, loaded 2026-11-06

- Source: [Charlie Taylor archive](https://www.charlie-taylor.net/bikes/library/shimano/1999/00.htm).
  Full scans at `1999/large/99Shimano<page-pair>.jpg`, same 31-image layout
  as 1998. Read all pages. Printed p59: copyright November 1998, publication
  1198; catalogue/model year 1999, country US.
- 71 new components, IDs 10895-10965, and 63 UPDATE operations, including
  extending some rows inserted by the 1998 load. Added Shimano groups
  329 Deore LX M570 Series and 330 Deore XT M750 Series. New rows cover the
  XTR M952/M953, XT M750/M751 and LX M570/M571 ranges, Nexave T300, later
  Nexus gear hubs / controls, current RSX parts marked New, separate pedals,
  and remaining explicitly coded configurations. Cage variants and four- /
  five-arm / downhill cranks stay separate; generic family references do
  not create extra duplicate rows.
- Bottom brackets: added 10895 BB-M952, 213g, alongside BB-M950; extended
  119 BB-UN72/-E through 1999 from the XT specification table. BB-LP27 is
  only an interchangeability/tool reference here, so its 1998 year_to was
  not extended on that basis. BB-UN73 absent, including the installation
  tool list. Its 121 row remains an unresolved inferred 1998 date.
- Primary-source corrections: 10082 "Shimano CS-5500, 105" -> "Shimano
  CS-HG70-9, 105 / Deore LX" (the printed manufacturer code; same existing
  cassette, not a new row), including new search_text. 10075 FH-6500's
  freehub body corrected from alloy to steel. 10076 CS-6500 corrected from
  titanium/steel to steel sprockets with alloy carrier; the titanium drawing
  explicitly belongs to CS-7700. 10083 CN-HG72 corrected to grey plates,
  116 links. BB-5500 10080 now includes the steel adaptor and double/triple
  spindle dimensions and weights.
- Enriched 4451 RD-5500 with SS/GS capacities and weights while retaining
  its 229g measured specimen, and 2530 FD-A417 while retaining 119.8g actual.
  ST-6500 10074 uses SC-6500-SW external Flight Deck switches; new ST-6501
  integrates the controls/sensors. Separate SL-MC38 6192 is the existing
  shifter, not the integrated ST-MC38; retained the legacy Shifters category
  on combined Nexus ST-7S20/ST-4S20 9678 rather than insert a duplicate.
- A final five-row enrichment retained measured weights while expanding
  BR-6500 1016, FC-1057 1784, HP-5500 3084, ST-A416 6367 and ST-A550 6368.
  HP-5500 has conventional ball bearings (the sealed-cartridge symbol is
  crossed out); HP-6500 and HP-7410 have cartridge bearings. ST-A416 is the
  double-front RSX control; ST-A417 is the separately coded triple version.
- Compatibility diagrams and tool lists contain older 7400 / 6400 / 105SC
  and M950/M951 models; these references alone do not extend dates or create
  rows. Explicit New labels and current specifications are distinguished
  from those compatibility references. Uncoded photo-only products, shoes,
  computers/sensors/switches, tools, binders and deflectors were not added.
- Combined result: +118 rows, 119 pre-existing rows changed, component_detail
  9950 -> 10068. Verified all 237 changed/new component rows field by field
  against the reviewed final plan; no mismatches. No bike_spec writes.
- Scratch evidence, full listing, before/after snapshots and rollback are in
  `/private/tmp/shimano-catalogues/`. Applied `shimano-1998-ingest.sql` and
  `shimano-1999-ingest.sql`, then `shimano-sparse-enrichment.sql`;
  `rollback.sql` reverses all three. Source images,
  OCR, page reviews, alias decisions and `verification.json` are retained
  there. The partial 10-page Goatsurfer file was downloaded but not used
  as evidence for either load.

## Positron-FH duplicate reconciled — 2026-11-07

- User-approved deletion of **4525 Shimano Positron**, source_id
  `D6C7A526-0B1A-443D-9832-DF2890BC39D8`, formerly source_ref 1,
  dates 1980-1983 and bare description. Its original reference photo
  https://www.velobase.com/CompImages/RDerailleur/032D864F-57DA-47FE-AAA8-5D1E75CB9229.jpeg
  clearly shows the Positron FH marking, steel body, claw mounting and
  short cage, matching **RD-PF10**, already represented by **7156
  Shimano RD-PF10 / RD-PF20, Positron-FH**. This supersedes earlier notes
  leaving the generic row unidentified or possibly Positron AX.
- Re-read manufacturer evidence: Shimano June 1984 catalogue pp. 34-36,
  including the September 1983 PF10/PF20 exploded sheet 8309-383C, at
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_june_1984_-_page_35.html
  (image `00_main_images/shimano_bicycle_system_components_1984_page_35_main_image.jpg`).
  PF10 short cage is 316g; PF20 middle cage 328g. PF40 has a different
  light-alloy/steel body and FH400 label. Page 35's system diagram and
  p. 36's P210/P240 specifications distinguish standard freewheel PPS
  from freehub PPS-FH. These are separately identified models.
- Survivor **7156 unchanged**: years **1981-1984**, source_ref **25**,
  source_id `205241c1-bc3e-11f1-a2df-02fea3763e8d`. Do not move its start
  to 1980: the retired row's VeloBase page only says 1980s, not 1980.
  No independent weight or other additional facts needed transferring.
- Existing bike-spec **4884**, 1983 Raleigh Silhouette 5 & 10, was
  **unlinked rather than transferred**. Re-read Raleigh Spring 1983
  Racers pp. 11-12: generic Positron gears, conventional Uniglide
  14-28T five-speed freewheel and small-flange alloy hubs. The photograph
  cannot confidently distinguish the non-FH variants. This supersedes
  the earlier proposal to move this bike to 7156.
- The generator's generic `shimano positron` override is now explicitly
  null. Previously unlinked 1978 Record FFS/PPS and 1989 Peugeot Monaco
  stay unlinked. No other generator reference to 4525 remained, and
  preflight found no declared foreign keys to component_detail.
- Applied `/tmp/positron-merge.sql` transaction: one bike link cleared,
  one duplicate deleted. Readback confirmed 4525 absent, zero remaining
  links to it, and unchanged survivor dates; second run affected zero
  rows. All 81 CSVs compared: only Silhouette's rear link changed,
  generated links 6090 -> 6089; post-deletion generation was identical.
  Live rear coverage 753 -> **752 of 931**; **931 rear component rows**
  remain, overall component_detail **10071 -> 10070**.
- Evidence and review plan: `/tmp/positron-investigation.txt`,
  `/tmp/positron-4525.jpg`, `/tmp/positron-pf10-ev.jpg`,
  `/tmp/positron-1984-p34.jpg`, `/tmp/positron-1984-p36.jpg`.

## Tourney TY10 start and 1987 Bianchi Strada rear link — 2026-11-08

- Manufacturer evidence: https://www.shimano.com/en/100th/history/products/10.html explicitly dates TY10 to 1986 and TY20 SIS to 1990. data_source 370 (manufacturer).
- component_detail 7607, Shimano RD-TY10-GS / RD-TY10-SS, Tourney: year_from 1990 -> 1986; year_to remains 1990 from the existing dealer-manual attestation. source_ref 77 -> 370. No title or description rewrite.
- 1987 Bianchi STRADA rear bike_spec 1390: NULL -> 7607. This is an identification inferred from the friction Tourney series, date and drivetrain; the Bianchi table itself prints no model code. Front 1389 and shifters 1391 remain unresolved, without guessing TY20/SY20 models introduced later.
- Generator override is restricted to STRADA in 1987; other years remain unlinked. Generation succeeded: 15 bikes, 300 specs, 161 links. Only the 1987 Bianchi CSV has the bare Shimano Tourney value; 1985 Raleigh Tourney XT is a separate crank override.
- Applied /tmp/tourney-1987-repair.sql; readback confirmed 7607 dates 1986-1990, source_ref 370, and bike_spec 1390 linked. /tmp/components-missing-years.tsv records 47 currently linked components with missing dates, affecting 186 specs. These remain an evidence audit, not inferred production ranges.

## Light Action RD-L512 source gap resolved — 2026-11-09

- User approved `/private/tmp/rear-derailleur-l512-review-2026-11-09.sql`.
- Original Shimano E693A sheet visually inspected, footer `8508-E693A` (August 1985): RD-L512-SS short, RD-L512-GS long and RD-L512-SGS super long cage, with direct-attachment and adapter-type bracket assemblies. Source: https://www.disraeligears.co.uk/site/shimano_light_action_l512_series_exploded_view_-_e693a_august_1985.html; local image `/private/tmp/shimano-l512-1985.jpg`.
- Added component **10970**, `Shimano RD-L512-SS / RD-L512-GS / RD-L512-SGS, Light Action`, brand 51, category 15, group 141, dates **1985-1985** (attestation only), source_ref **371**, UUID `a70e7ad3-509c-4e84-a09b-68dc939e327d`. No existing L512 row found. Model-family treatment follows existing L522/L523 rows. No weight or capacity inferred from the exploded diagram.
- Linked the explicitly coded 1985 Raleigh Kodiak rear spec **3395** to 10970 and added a 1985-only generator override for `shimano light action l512sgs`. Spec text and bike-catalogue provenance retained.
- SQL inserted one source and one component and updated one spec; rerun changed zero rows. All 81 CSVs regenerated: only the Kodiak link changed (6065 -> 6066 generated links). Live rear coverage **754 / 931 (81.0%)**, 177 unlinked. Before/after SQL: `/private/tmp/l512-before-generator.sql`, `/private/tmp/l512-after-generator.sql`.

## CS-6400-6 and Altus cassette fitments — 2026-11-09, user approved

- Added **10971**, `Shimano CS-6400-6, 600 Ultegra (6sp)`, brand 51/category 4/group 45, UUID `b2403e4d-63ac-4c91-9d4a-edba0d1528bf`, dates **1987-1988** (attested bounds, not a production-end claim). R-3, November 1987, calls the six-speed cassette CS-6400; S-1, September 1988, explicitly pairs CS-6400-6 with FH-6400-6/FH-1051-6 and UG chain. Sources **372** R-3 and **373** S-1; component source_ref 373.
- Manufacturer instructions: https://si.shimano.com/en/pdfs/si/R-3/SI-R-3-000-00-ENG.pdf and https://si.shimano.com/en/pdfs/si/S-1/SI-S-1-000-00-ENG.pdf. No new weight/material/tooth-range assertion from the hub specifications.
- Linked Peugeot Puymorens specs **15057** (1987, explicitly six-speed 6400) and **16488** (1988, New 600 SIS on FH-6400) to 10971. Kept the existing Freewheel label/text/provenance. Added bike/year-specific generator overrides; 1988 is a group/freehub-based fitment identification.
- Linked 1993 Bianchi Europa **1570** and Nyala **1723** to existing **1195 CS-HG50**. Shimano 1993 p. 73 explicitly specifies CS-HG50 for Altus A10 and C10; Bianchi's recorded groups and CN-HG50 chains support these bike-fitment inferences. Manufacturer chart re-read: https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_073_main_image.jpg (source 84). No component dates changed for 1195. New overrides restricted to each bike in 1993.
- Updated2026-11-20 after original Bianchi table review and user-approved application: Ocelot1740 is now Freewheel→7603 MF-HG20 (1993 PDF26 explicitly says freewheel; Shimano1993 p.73 C20 supports the code). Tangent18682 is Cassette→11414 FH-HC10-U7, supported by SunTour Edition No.89 p.25. Sport SX18494 remains NULL: silver seven-speed cassette confirmed, exact model unknown. Applied SQL rerun zero changes; generator/live baseline and quality check counts preserved. Full sources and restoration values are in the bike Bianchi notes, Cluster review2026-11-20. No merges of generic Uniglide1196/1200; differing photographed ranges, no duplicate proof.1200 start corrected to1978 on2026-11-20; see the applied Uniglide dating review below.
- Applied `/private/tmp/cassette-review-2026-11-09.sql` with the Mavic CC9 correction. Exactly four bike links changed, all 81 CSVs compared (6066 -> 6070 generated links), rerun zero affected rows. Live Cassette **42/45 (93.3%)**, Freewheel **332/845 (39.3%)**. Evidence/comparison: `/private/tmp/cassette-before-links.tsv`, `/private/tmp/cassette-after-links.tsv`, `/private/tmp/cassette-generator.diff`.


## Cleanup 2026-11-12: RX100 BR-A551 / BR-A550 overlap

- User reviewed and approved `/tmp/rx100-brake-review/merge-brakes.sql`.
  Deleted 8754 "Shimano BR-A551, RX100", source_id
  `4f84ca38-c561-11f1-a2df-02fea3763e8d`, 1995-1999, source_ref 353
  (La Bicicletta Guida '99). Retained 1007 "Shimano BR-A550-49 /
  BR-A550-57, RX100", source_id `F2B0D26E-D4FC-4416-A9ED-C76223D34E4B`,
  1990-1999, source_ref 77. Its description already includes the duplicate's
  reach options, dual-pivot construction and 348g specification, plus an
  independent 369g average measured weight.
- Evidence: Shimano's 1996 catalogue calls the RX100 brake BR-A550 on p53
  but BR-A551 on p57 (49/57mm, anodized forged aluminium, 348g).
  Official technical archive identifies BR-A550 (EV-BR-A550-1036A and
  service documents). No independent technical distinction was established;
  treated BR-A551 as conflicting catalogue nomenclature, not a separate
  attested version. This supersedes retaining both records in earlier loads.
  Sources:
  https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_96_page_53.html
  https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_96_page_57_main_image.jpg
  https://si.shimano.com/en/manual/search?model=BR-A550
- Checked schema references and generator: only bike_spec uses component_id
  outside component_detail; no bike links or override values referenced 8754.
  Corrected the generator comment that previously described it as a separate
  post-1995 model. No matching logic or date ranges changed.
- Load: link migration affected zero rows; DELETE affected exactly one.
  Readback: 1007 retains both bike links; 8754 absent. Full pre-merge snapshot:
  `/tmp/rx100-brake-review/brake-rows-before.tsv`. No other RX100 rows changed.


## RX100 label clarification 2026-11-12

- User requested explicitly labelling the short-cage A551. Retitled 10876
  from "Shimano RD-A551, RX100" to "Shimano RD-A551-SS, RX100" and rebuilt
  search_text as "Shimano RD-A551-SS RX100". Existing 28T capacity / 13T
  front difference identifies the short-cage row. No dates, specifications,
  IDs or provenance changed; source_ref remains 365 (1998 US catalogue).
  Load affected one row; readback confirmed the title and search text.
- Kept 4533 RD-A551-GS separate. 4532 already combines RD-A550-GS and
  RD-A550-SS; no merge or split requested. Standard and white FC-A550
  crank rows (1838 / 1839) retained: Shimano 1991 p39 explicitly offers
  an optional white finish.
- Applied SQL: `/tmp/rx100-brake-review/label-a551-short-cage.sql`.

## Held-source XT crank review — 2026-11-12 (read-only)

- Corrects the TODO assumption that FC-M700 is a missing component row. June 1984 dealer catalogue (source 26), printed pp.16–17, explicitly pairs touring and off-road Deore XT with FC-6206; existing row 1797 is dated 1984–87. Printed p.107 lists Biopace 48/50T outer, 38/44T middle and 28T inner. The December 1983 sheets (source 344) cover derailleurs, brakes and hubs, not a crankset.
- 1985 Raleigh Crested Butte spec 3564 says “Shimano XT cold forged alloy, 46/36/26 - 175mm”. Neither the group name nor those held pages establish this fitment as FC-6206; do not create FC-M700 or substitute later FC-M730. Leave NULL pending an original Raleigh photo or dated parts document. Row 1797 and all dates/links unchanged. **Superseded 2026-11-20:** 3564 now links to Tourney XT 2004 (user's call). FC-6206's ring sizes exclude 46/36/26, and an owner specimen carries a Tourney XT 46-36-26; see [Raleigh crank review](../../../ingest-bike-specs/references/known-catalogs/raleigh.md#crank-evidence-review--2026-11-20-crested-butte-applied).
- Read scans `shimano_bicycle_system_components_1984_page_16_main_image.jpg`, `_17_`, `_107_`; downloaded under `/private/tmp/existing-source-review/`. Review summary there is `review.md`. No SQL applied.


## Shimano BB brake-code classification review — 2026-11-13

- Closed the TODO prefix-collision question after checking the live DB and existing catalogue records. All 12 Shimano rows with BB codes in Brakes are legitimate period brake records: 964 BB-300; 969 BB-330 / BR-6200; 1010 BB-100 / BR-TC10; 1011 BB-110; 1012 BB-200; 1013 BB-210; 1014 BB-250 / BR-TS30 / BR-MX10; 7456 BB-400; 7457 BB-240; 7458 BB-230 / BR-TS40; 7459 BB-120 / BR-TC30; 7479 BB-500. A BB prefix alone is not a category identifier.
- Visually checked the December 1974 catalogue, printed p.25: Model BB-210 Auto Adjust side-pull caliper. https://www.disraeligears.co.uk/site/a_complete_line_of_shimano_1975_page_25.html
- Visually checked the May 1978 catalogue, printed p.21: BB-300 side-pull and BB-400 centre-pull, both Shimano-600; p.37: Tourney BB-240 / BB-230 side-pulls, Shimano-500 BB-500 centre-pull and Tourney BB-120 centre-pull; p.38: Tourney BB-100 centre-pull. https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_may_1978.html
- No DB changes, retitles, merges, inserts or year changes. Existing qualifications on inferred later BR-code equivalents (especially 1014) remain; this review resolves the category/prefix question only.

- 2026-11-14 (rear derailleur audit, user approved): 4501 DA-100 / RD-7100
  Dura-Ace (Black) moved from group 137 "Dura-Ace 7100" to 50 "Dura-Ace", beside
  silver 7427 and the other Black Series rows. The pair stays separate (finish
  variant, decided 2026-10-28). The duplicate classifier now honours that decision
  even though 7427 has become the survivor through its 1979 Miyata 1200 link.

- 2026-11-14 BMX group review (user approved), completing the follow-up left by
  the 1998 pass. The 1981 BMX rows left Campagnolo-owned group 156 for new Shimano
  groups 331 "Shimano-DX (BMX, 1981)" (7514, 7519, 7526, 7527, 7528, 7530, 7531,
  7539, 7541; 1981-1988) and 332 "Shimano-SX (BMX, 1981)" (7513, 7515, 7520,
  7529, 7532, 7533, 7540; 1981). 7540 BL-MX10 is titled "Shimano-BMX" and was
  placed in SX by its MX10 code. 9625 BL-M600-MX -> 327 beside 9626; 7521 SL-2S21
  ungrouped like 7173 SG-2S10. Kept apart from 327, the 1998 DX revival
  (continuity not shown).


## Titlist rear derailleur renumbering merges — 2026-11-15 (user approved)

- Supersedes the earlier convention of keeping D600 / DB-200 and D610 / DB-210 separately by code. Visually compared September 1972 p.2, June 1974 p.7 and December 1974 (1975 model year) p.14: matching drawings, alloy bodies, steel cages, 280g / 28T standard and 310g / 34T GS. VeloBase specimen photos agree; the two later catalogue rows had no separate specimen evidence.
- Kept 4437, retitled from "Shimano D600, Titlist" to "Shimano D600 / DB-200, Titlist"; deleted 7100 "Shimano DB-200, Titlist" (source_id `2051eafc-bc3e-11f1-a2df-02fea3763e8d`). Kept specimen source_id `63220FCF-2A4C-4E59-8E7C-AFDCA097103D`.
- Kept 4438, retitled from "Shimano D610, Titlist G.S." to "Shimano D610 / DB-210, Titlist GS"; deleted 7101 "Shimano DB-210, Titlist GS" (source_id `2051ebce-bc3e-11f1-a2df-02fea3763e8d`). Kept specimen source_id `1F1B4D31-EE12-43DB-9785-2453A431EB15`.
- Rebuilt search_text; descriptions preserve D601 / D611 without hanger adaptor and add 14T front difference from the December 1974 catalogue. source_ref 65 -> 24. year_to 1974 -> 1976 preserves the combined existing ranges. Both remain 1970-1976: 1970 was a VeloBase decade bucket and 1976 was guessed in the original import; this merge does not establish either production bound. The Spring 1978 old-design parts sheet explicitly calls the item discontinued with replacement parts still available, so it does not extend complete-unit availability.
- No bike links or generator overrides on any of the four IDs. Later, lighter DB-600 (4440) / DB-610 (7428) kept separate. Applied 2 updates + 2 deletes; readback correct, idempotency rerun 0 affected. Review scans and specimen HTML/photos: `/private/tmp/titlist-review/`.


## Dura-Ace EX late rear derailleur clarification — 2026-11-15 (user approved)

- Retitled 4508 from "Shimano Dura-Ace EX - Last version" to "Shimano RD-7200, Dura-Ace EX (late version)"; search_text rebuilt to "Shimano RD-7200 Dura-Ace EX". Replaced the bare description with short-cage friction, 26T maximum sprocket, revised two-part pivot seals, freely rotating cable fittings, curved inner hatch plate and lower pulley spoke protector; retained the 206g measured weight and original VeloBase source_id `B6BF8317-2C6F-4EB4-B3B7-CBDA15F5AA79`.
- year_from 1984 -> 1983: the Disraeli Gears fourth-style specimen is date-coded HK (November 1983), with matching late construction. Source: https://www.disraeligears.co.uk/site/shimano_dura-ace_ex_7200_4th_style_derailleur.html . This establishes availability by 1983, not an exact production start. Existing year_to 1985 retained, not newly established.
- source_ref 1 -> 26: Shimano June 1984 dealer catalogue p.24 names RD-7200 and shows the late seals and cage. Also reviewed the separate 334E exploded drawing (indexed as March 1984, printed 8402 / dated February 13). Scans and VeloBase specimen HTML/photos saved in `/private/tmp/dura-ace-ex-review/`.
- Kept 4509 DA-200 / RD-7200 as the broader 1978-1984 EX record: its VeloBase gallery mixes earlier and later specimens. Its six bike links span 1981-1984 and identify EX without a version; no link or generator override changed. No merge or delete. Applied 1 update; readback correct and idempotency rerun 0.


## Ultegra FD-6503 overlap merge — 2026-11-15 (user approved)

- Merged/deleted 2539 "Shimano Ultegra Tripple" (source_id `EE140C8F-CDCE-4F9E-AE0B-BD31779A6EF9`, source_ref 1, original description "Shimano Ultegra Tripple, Japan", years 1990-1990) into 2538 "Shimano FD-6500 / FD-6503, Ultegra". The specimen is stamped FD-6503 and has a braze-on mount. Its VeloBase dating is actually late 1990s, not 1990.
- Preserved the combined family established during the 1998 catalogue import; FD-6500 double and FD-6503 triple remain distinct configurations within that family. Updated 2538's description to state FD-6503 triple includes braze-on, preserving the existing FD-6500 double specifications. Retained 1998-1999 dates, source_ref 365, title, search_text and source_id `861EB2DC-F4E5-4020-8664-87199C94AE95`. Discarded the duplicate's 1990 placeholder instead of widening the family to that year.
- Evidence: original 2539 specimen photos and model field; original 2538 record was FD-6500 double before catalogue expansion; Shimano SI-6C80D-001 lists FD-6500 for double and FD-6503 for triple (https://si.shimano.com/en/pdfs/si/6C80D/SI-6C80D-001-ENG.pdf). Review files: `/private/tmp/shimano-front-duplicates/`.
- Neither row had bike_spec links or generator overrides. Applied 1 update + 1 delete; readback correct, rerun 0 affected.


## Titlist front derailleur specimen repair and merge — 2026-11-15 (user approved)

- Catalogue comparison resolves the two EB-200 source records: the original specimen attached to 2451 is the older alloy-body, round-hole-cage EB-100 (December 1974 / 1975-model catalogue p.18; also E-304 in June 1974 p.10). The specimen attached to 2452 is the actual steel-body, three-rectangular-opening Uniglide EB-200 pictured new in February 1977 p.24 (133g, 14T, alloy clamp, 28.6mm).
- Moved VeloBase specimen source_id `7F74795E-4637-4100-950F-3151A1F41DF6` from 2451 to existing 7111 "Shimano EB-100, Titlist". Retired 7111's synthetic `205213ef-bc3e-11f1-a2df-02fea3763e8d`. All 7111 catalogue facts, 1975-1976 years and source_ref 24 retained.
- Kept 2451 as the catalogue EB-200 row; retitled from "Shimano EB-200, Titlist" to "Shimano EB-200, Uniglide Titlist", rebuilt search_text, and assigned the correct specimen source_id `AB2F52F2-41E5-4D01-8A0C-754E9E021A44` from 2452. Rewrote the description with the distinguishing steel/satin nickel body and cage, alloy clamp, rectangular openings, 14T, 28.6mm and 133g specified / 135g measured. Removed the misplaced 140g spec figure. Retained 1977-1979 years and source_ref 68.
- Deleted 2452 "Shimano Uniglide Titlist" (old description "Shimano Uniglide Titlist, Japan, 135 grams (Actual)", 1970-1970, source_ref 1) after transferring its specimen and weight. Discarded its 1970 decade bucket. Temporary UUIDs used inside the transaction do not remain in the DB. No bike links or generator overrides on any of the three IDs. Separate E302/E304 row 7376 not merged here.
- Applied 4 updates + 1 delete; readback correct for both specimen assignments and duplicate removal, rerun 0 affected. Specimen HTML/photos: `/private/tmp/shimano-front-duplicates/`; catalogue scans: `/private/tmp/titlist-front-review/`.


## Early Titlist front derailleur renumbering merge — 2026-11-15 (user approved)

- Merged catalogue-only 7376 "Shimano E302, Titlist" into specimen-backed 7111 "Shimano EB-100, Titlist", retitled "Shimano E302 / E304 / EB-100, Titlist" and rebuilt search_text. Preserved specimen source_id `7F74795E-4637-4100-950F-3151A1F41DF6` from the preceding correction. Retired 7376's synthetic source_id `46936e68-bde6-11f1-a2df-02fea3763e8d` (source_ref 271, old years 1972-1974).
- Renumbering is explicitly inferred, not confirmed by an old-code/new-code factory cross-reference. September 1972 p.4 lists E302 (1in clamp) / E304 (1-1/8in), both lower inlet, alloy body, steel cage, 140g. June 1974 p.10 shows E304; December 1974 / 1975-model p.18 shows the matching round-hole design as EB-100, 16T, 140g, both clamp sizes. February 1973 p.12 lists E304 mechanism 584 9002 and chain guide 584 9003; a matching EB-100 exploded list was not located.
- Description retains the clamp distinctions, inferred status, and the historical E304 Dura-Ace listing in December 1972 / Titlist from February 1973; notes that June 1974 lists only E304. Source_ref remains 24. year_from 1975 -> 1972 follows the September 1972 catalogue; existing year_to 1976 retained (originally guessed in the 1975 catalogue import, not newly established).
- Neither row had bike_spec links or generator overrides. Applied 1 update + 1 delete; readback correct, rerun 0 affected. Scans: `/private/tmp/titlist-front-review/`. Later steel-body EB-200 2451 remains separate.


## Thunder Bird front derailleur renumbering merges — 2026-11-15 (user approved)

- Merged catalogue-only 7377 "Shimano E101, Thunder Bird" (synthetic source_id `469511e8-bde6-11f1-a2df-02fea3763e8d`, 1972-1974, source_ref 60) into specimen-backed 2454, retitled from "Shimano ED-100 Thunder Bird" to "Shimano E101 / E102 / E103 / E104 / ED-100, Thunder Bird". Preserved specimen source_id `6E29EC72-FCEB-46DF-9E51-C7186A4DCC88`; year_from 1975 -> 1972, year_to stays 1975, source_ref stays 24. Description carries steel construction, solid cage, 16T, 190g and every inlet/clamp code.
- Merged 2455 "Shimano ED-200, Thunder Bird GPO" (source_id `5EF2CB4E-3EF4-4FB4-94FD-68A6C00617AF`, 1975-1975, source_ref 24; its VeloBase image is a catalogue crop) into actual-specimen row 2461. Retitled from "Shimano E111, Thunder Bird G.T.O." to "Shimano E111 / E112 / E113 / E114 / ED-200, Thunder Bird GTO / GPO". Preserved source_id `600877C0-7DBA-4D74-B05B-B09C7BB9EC54`; year_to 1974 -> 1975, year_from stays 1972, source_ref 65 -> 24. Description carries six-hole steel cage, 16T, 185g, fitting codes and GPO name by June 1974.
- Both renumberings remain explicitly inferred. September 1972 p.4, June 1974 p.11 and December 1974 / 1975-model p.18 show matching construction, weight and fitting choices. Upper inlet: E101/E111 1in, E103/E113 1-1/8in; lower: E102/E112 1in, E104/E114 1-1/8in. Both ED-code families offer all four fittings. The GTO specimen's six-hole cage is already pictured in the 1974 GPO and 1975 ED-200 drawings; VeloBase's five-hole GPO versus six-hole GTO claim does not distinguish these records.
- Rebuilt both search_text values. No bike links or generator overrides on any of the four IDs. Applied 2 updates + 2 deletes; readback correct and rerun 0 affected. Specimen HTML/photos and 1974 p.11: `/private/tmp/thunder-bird-front-review/`; other scans: `/private/tmp/titlist-front-review/`.

## BR-M451 later fitment and selective brake split — 2026-11-15 (approved plan, applied)

- Re-read original 1989 Raleigh Lightweights printed p.14, scan
  `Raleigh Lightweights 1989-page-013.jpg`:
  https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1989.html .
  Ozark explicitly specifies M454 cantilever front / M451 U rear. Updated
  7213 BR-M451 year_to 1988 -> 1989 and source_ref 48 -> 323; year_from 1988,
  title, description, search_text, source_id and all other fields unchanged.
  This supersedes the earlier decision to leave this row ending 1988 based on
  its absence from the Aug 1988 Exage manual. The later bike fitment establishes
  availability, not manufacture through 1989 or an exact discontinuation year.
  To restore: set year_to=1988 and source_ref=48 guarded by ID 7213 and the new
  1989/323 values. One guarded component UPDATE applied; readback correct;
  rerun zero. The new Ozark Rear Brake spec links to this existing row.
- Re-read Aug 1988 Exage manual, source 78, pp.11-12: Exage Mountain offers
  BR-M450 cantilever and BR-M452 / M453 U options. Therefore 1989 Peugeot
  Alpine Express's unnumbered U rear remains NULL; its front links to 7212.
  The Chinook's printed M450 U rear also stays NULL because the manufacturer
  identifies M450 as a cantilever. Do not substitute M451 from the type alone.
- The wider split added no component rows, merges or speculative identities.
  See the bike skill's cross-catalog notes, "Selective Front Brake / Rear Brake
  specs", for all eight bikes, original values, ten new links and six unresolved
  halves. Temporary SQL and scans removed after validation.

## BB-UN73 unsupported dating — evidence review 2026-11-15

- Before correction, row **121**, `Shimano BB-UN73`, had **1998-1998**, source_ref **1**,
  VeloBase GUID `746BA547-D186-4942-90B5-A285B69332A7`, and **zero bike links**.
  Its original description was `Shimano BB-UN73, Japan. Sealed cartridge bottom
  bracket, successor to BB-UN72 (1996-97); English 1.370 x 24 (velobase). Date
  inferred from the UN70 / UN71 / UN72 sequence; no catalogue seen.`
  Those dates came from our 2026-11-02 sequence inference, not manufacturer
  dating; the VeloBase record itself lists years N/A. They are not defensible
  as a supported production/availability range.
- **New introduction lead:** [Sheldon Brown / John Allen, Raleigh threading
  and interchangeability](https://www.sheldonbrown.com/raleigh26.html), section
  "Shimano UN72 With Phil Wood Rings", explicitly reports UN72 being replaced
  by UN73 for **model year 2003**, explaining the change from a removable
  right mounting ring to threads integral with the cartridge shell. This is
  a named technical author's report, not a recovered 2003 Shimano launch
  document. Keep that distinction when describing the start year.
- Re-downloaded, text-checked and visually read the official Shimano archive:
  - [2005 specifications, printed/PDF p.66](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=66),
    Bottom Bracket (ATB / NEXAVE), page dated **March 1, 2004**.
  - [2007 specifications, printed/PDF p.59](https://productinfo.shimano.com/pdfs/product/archive/2007_SPECIFICATION.pdf#page=59),
    Bottom Bracket (ATB), page dated **February 20, 2006**.
  Both explicitly list **BB-UN73**, hollow non-splined spindle and BC1.37
  threads; the latter specifies steel spindle material. Both show 110 / 113mm
  spindles for 68 / 73mm shells and 122.5mm for a 68mm shell. These are
  positive manufacturer attestations for the **2005 / 2007 model-year** books;
  distinguish them from their earlier page revision dates and later PDF
  creation timestamps. The later listing disproves the recorded 1998-only
  range; it does not establish when production ended.
- **Applied 2026-11-15, user approved:** changed **1998-1998 -> 2003-2007** as an
  evidence-based model-year availability range, explicitly recording **2003
  as reported by Brown/Allen** and **2007 as the latest manufacturer catalogue
  attestation checked, not discontinuation**. Source_ref **1 -> 408**, new
  catalogue source `Shimano Specifications (2007 model year, revised 2006-02-20)`,
  citation `https://productinfo.shimano.com/pdfs/product/archive/2007_SPECIFICATION.pdf#page=59`.
  The Brown/Allen introduction report remains separately cited above; it is
  not a fact established by the manufacturer's 2007 table.
- Replaced the sequence-derived description (including the unsupported
  "1996-97" chronology and "no catalogue seen" claim) with **231 characters**:
  `Sealed square-taper cartridge BB; hollow steel spindle, BC1.37 threads,
  68/73mm shells. 110/113mm axles for both shell widths; 122.5mm for 68mm.
  MY2003 introduction reported; 2007 is latest checked attestation, not
  discontinuation.` Title, component/GUID, brand/category/group and search_text
  are unchanged. No bike links or source CSVs were changed. Manufacturer
  confirmation of the introduction and a positive discontinuation statement
  remain open; do not turn these availability bounds into proven production dates.
- Validation: transactional guarded source INSERT plus component UPDATE each
  affected **one row**; second run affected **zero rows**. Readback confirmed
  source **408**, dates, description/length and zero bikes linked to 121.
  Compared all **20,600 live bike_spec/component links** unchanged. Re-generated
  **20,600 spec INSERT mappings from 93 local CSVs** in memory before/after:
  **zero mapping changes**, preserving existing `bike-update.sql`. No matcher
  or component identity changes. Restoration, only if deliberately justified:
  guard row 121 by its current 2003/2007 dates, new description and source 408,
  restore the original 1998/1998 description/source 1 above, and preserve its
  stable IDs. The bibliography source can remain registered for its evidence.
- **Worklist reconciliation 2026-11-17:** live readback confirms row 121
  still has 2003–2007 availability bounds, source 408, the qualified description
  above and no bike links. Database cleanup is complete; the remaining request
  is a source hunt for manufacturer-confirmed introduction/discontinuation
  evidence, now grouped with the other source hunts in TODO. No new source lead
  was identified in this reconciliation, so the recorded searches were not repeated.
- **Research scope / do not repeat:** the already-reviewed 1998/1999 consumer
  catalogues were not reopened. Searches covered c.2000-2003 manufacturer and
  service-document leads; no earlier dated Shimano UN73 listing recovered.
  Guessed official `2003_SPECIFICATION.pdf` / `2004_SPECIFICATION.pdf` paths
  were not retrievable (2004 returned 404 via curl). The Disraeli 2003 spare
  parts index is only six derailleur sheets, not a full bottom-bracket book.
  Search hits for **TL-UN73** refer to a tool and do not attest **BB-UN73**.
  Seller/weight-list entries labelled 2002 were not accepted as verified
  manufacturer launch evidence. A dated 2002/2003 Shimano catalogue/service
  page naming the actual BB is the useful next lead, not another model-number
  sequence inference. Official PDF downloads/renders were discarded after
  their page references and findings were recorded. Correction SQL, comparison
  script and baseline snapshots removed after readback and idempotency validation.


## BB-UN73 2003 manual acquisition lead — 2026-11-19, read-only

Followed a new archive-index lead for the remaining manufacturer dating task;
the previous 1998/1999 catalogue checks and rejected 2002 seller/weight-list
dates were not reopened. No component or source rows were changed.

- [VeloRoad thread 10321](https://veloroad.spb.ru/forum/viewtopic.php?f=14&t=10321), post by `andrey` dated 2007-01-23, lists BB-UN73 among the contents of a claimed 1999–2004 Shimano spare-parts collection. Its actual public archive link is `http://www.vast-arp.spb.ru/mozgj/ShimanoRoad.rar`, which returned HTTP 404. The model list is a holder/index claim, not a recovered maker page and not introduction evidence. No replacement archive was recovered.
- A more specific acquisition target is now verified from original document photographs: **Shimano 2003 Bicycle Components Trade Sales & Support Manual**, **English (U)**. [eBay item 326426841815](https://www.ebay.com/itm/326426841815), seller Hobby Time Seattle, exposes the [dated cover](https://i.ebayimg.com/images/g/wfUAAOSwvtRnnnJw/s-l1600.jpg) and [warranty/imprint page](https://i.ebayimg.com/images/g/3EEAAOSwtYFnnnJx/s-l1600.jpg). Both were visually read: cover says 2003; warranty/imprint page says **© Aug. 2002 Shimano Inc.**, printed in Japan. This is the manual's publication/imprint evidence, not proof that BB-UN73 appears inside it or that the part launched in August 2002.
- [MOMBAT's literature inventory](https://mombatbicycles.com/MOMBAT/PartsForSalePages/literature.html), **LIT170**, lists a **2003 Shimano dealer support catalogue, about 212 pages**, bundled with 2001 support and 2003 XTR/disc-brake documents. Treat this as a separately listed potential physical copy; the exact edition match, continuing availability and BB-UN73 contents have not been verified. The XTR/disc-brake books alone are not substitutes for the general bottom-bracket range. No purchase, enquiry or other contact was made. These paid/holder leads do not establish a free scan.
- Next useful evidence is the actual **BB-UN73 specification or new-product page**, together with the dated cover/imprint, from the 2003 manual or another dated manufacturer source. A full general manual scan or a page supplied by a confirmed holder would justify reopening. Its presence would confirm availability; an explicit new/introduction statement is needed to call the year a maker-confirmed launch. A positive maker withdrawal statement is separately required to establish discontinuation. No page number or unseen product claim has been inferred from the cover.
- Read-only live check: **121** remains **2003–2007**, source_ref **408**, with zero bike links and the existing qualified description: `Sealed square-taper cartridge BB; hollow steel spindle, BC1.37 threads, 68/73mm shells. 110/113mm axles for both shell widths; 122.5mm for 68mm. MY2003 introduction reported; 2007 is latest checked attestation, not discontinuation.` The new lead changes the acquisition action, not those values. No SQL or mapping regeneration was needed. The broad source-lead search TODO is replaced by this concrete page-recovery target; the underlying manufacturer-date question remains unresolved. Task-only thread HTML and the two document photographs were discarded after recording the URLs and limits here.

## Unishift specimen and catalogue consolidation — 2026-11-17, applied and validated

User approved the consolidation; applied and read back on 2026-11-17.
The guarded SQL and task-created comparison scans were removed after validation.
Original specimen reference:
https://www.velobase.com/Pages/ViewComponent.aspx?ID=A8E88184-B947-41FD-8815-4C53908E80C1.
Restoration fields and retired GUIDs are retained below.

- Re-read 6129's original VeloBase fields and photograph (source_id
  `A8E88184-B947-41FD-8815-4C53908E80C1`): double down-tube clamp set,
  aluminium levers, rubber tips marked Unishift, recessed round fixing points,
  pressed Shimano clamp bridge; recorded actual weight 99g. Its imported
  1980-1980 dates derive from an imprecise decade field, not a dated model.
- Compared Japanese Shimano 1974 printed p.5 (L-293 single, L-294 double
  down-tube, L-296 stem), JBM July 1974 p.20 (L-294 1-1/8in, L-298 0.833in)
  and December 1974 / 1975-model catalogue p.20 (LB-200, single/double,
  1-1/8in down-tube and 0.833in stem). The same distinctive illustrated
  Uni Shift design has rubber tips, the small recessed lever fixing points,
  pressed bridge and one-way-clutch mechanism. The 1975 page distinguishes
  it from LB-300 Super Shifter (special cam) and LB-400 Fingertip (spiral
  balance spring). No independent construction/generation difference was
  found between these Unishift records. Consolidation as a renumbered family
  is an inference from the matching manufacturer illustrations/specifications,
  not a newly discovered explicit manufacturer crosswalk.
  Sources:
  https://cyclespeugeot.web.fc2.com/catalog/shimano74/1974shimano_05.jpg
  https://www.disraeligears.co.uk/site/jbm_-_japans_top_bicycle_parts_makers_page_20.html
  https://www.disraeligears.co.uk/site/a_complete_line_of_shimano_1975_page_20.html
- Preserved specimen row **6129** and its VeloBase GUID, brand51,
  category19, NULL group/image. New title:
  `Shimano L-293 / L-294 / L-296 / L-298 / LB-200, Unishift`.
  Dates **1974-1979**, source_ref **24**. 1974 is directly attested; retain
  7119's existing 1979 upper bound, which is not a newly proven discontinuation.
  Original 6129 title/search text `Shimano unishift`, description
  `Shimano unishift, Japan, 99 grams (Actual)`, dates 1980-1980, source_ref1.
  New search text is generated with the maintained search-text helper.
- Applied 218-character description:
  `One-way clutch friction levers, alloy with rubber tips and special spring. 1974: L-293 single/L-294 double down-tube 1-1/8in, L-296 stem 7/8in, L-298 0.833in; 1975: LB-200 family. Double down-tube specimen: 99g actual.`
  Edition references distinguish earlier/later code sets and mounting options.
- Retired **7119**, `Shimano LB-200, Uni Shift`, GUID
  `205227f5-bc3e-11f1-a2df-02fea3763e8d`, dates1975-1979, source_ref24;
  description was `Shimano LB-200, Uni Shift, Japan. One-way clutch down-tube shift lever with special spring, light alloy, 1-1/8 in. 1975 catalogue.`
  Retired **8766**, `Shimano L-293 / L-294 / L-296 / L-298, Unishift`, GUID
  `81c32295-ca41-11f1-a2df-02fea3763e8d`, dates1974-1974, source_ref271;
  description was `One-way clutch friction shift lever: L-293 single and L-294 double for the down tube (1-1/8in), L-296 double for the handlebar stem (7/8in), L-298 double for the 0.833in tube. Succeeded by LB-200 Uni Shift in 1975`.
  All existing codes, mounting distinctions and measured weight are retained.
  For restoration, reinsert these exact IDs/GUIDs with brand51/category19,
  NULL group/image and search text generated from their old titles; restore
  6129's original fields above. No data_source rows are removed.
- Pre-application checks: all three rows have zero live bike links, NULL
  stored images and no generator overrides or reviewed-pair registrations.
  Schema inspection found bike_spec as the only other component_id column.
  Simulated consolidation across all **96 CSVs / 21,176 generated specs**:
  zero changes to spec content or mappings. These are generated counts, not
  live DB coverage. Description fits varchar(255). SQL DELETE self-join syntax
  verified with EXPLAIN only; no writes. Expected one UPDATE and two DELETEs;
  deletion guards require the enriched survivor and no bike references.
- Application affected one updated component and two deleted catalogue rows.
  Readback checked every survivor field: title, 218-character description,
  search text, 1974-1979 dates, source_ref24, original specimen GUID and
  unchanged brand/category/group/image. Both retired IDs are absent, with
  zero bike references to any of the three IDs. The affected model/code
  search returns only 6129. Rerun affected zero rows.
  Post-application reconstruction of the original three rows versus the
  live consolidated component set across all 96 CSVs / 21,176 generated
  specs found zero spec content or mapping changes. No bike links changed.


## FD-A350 identification — applied and validated 2026-11-22

The [1988 Mongoose Performance Bicycles catalogue](https://www.vintagemongoose.com/pdfs/mongoose_cat88.pdf#page=33)
names Shimano **FD-A350**, RD-A350 and SL-A350 front/rear SIS on the Mangusta
3000, alongside FC-A350 42/52T. PDF p. 6 describes the A350 drivetrain and
PDF pp. 32–33 form the dated adult specification spread. The [comparison
specimen's cage stamp](https://cdn.shopify.com/s/files/1/0333/6051/1116/products/DSC_0547_3fed778f-7797-4e2b-b057-c4fdd2318386.jpg?v=1712912627)
reads FD-A350. Its band clamp, double cage and SIS badge match [2457's
existing specimen](https://velobase.com/CompImages/FDerailleur/600C56E1-2456-488D-A3BB-7041AB51C5E7.jpeg).
These sources replace the earlier supposition that FD-A350 lacked front SIS.
FD-A351-B 2524 remains separate under its own Shimano catalogue code.

Updated **2457** from the imported 1980–1980 placeholder to the attested
1988–1988 model year. Source_ref moved **1 → 513**, the Mongoose catalogue.
Added the double-chainring, band specimen and SIS fitment details to the
description. The prior description was `Shimano FD-A350, Japan`. To restore,
use that description, 1980–1980 and source 1, guarded by the applied values
and specimen key `4204EA7A-E2E1-4983-974F-8659A3BF06C4`.

Readback verified the updated component and source. Replay changed zero
rows, and no duplicate reports flagged 2457. The full generator comparison
and quality findings remained identical. The two existing 1989 Bianchi links
to FD-A351-B remain in place. Their catalogue wording supplies no exact
FD-A350 front code for those bikes.

## CS-1000 variants and FH-RM50 — applied and validated 2026-11-22

Shimano's 1989 Exage dealer manual (source **78**, printed August 1988)
shows CS-1000-6/7 and the seven-speed CN-UG50 pairing on [p. 10](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_10_main_image.jpg).
[Page 32](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_32_main_image.jpg)
specifies silver steel sprockets and lists 13–23T, 13–26T and 13–28T as the
standard seven-speed combinations. [Service instruction R-45](https://si.shimano.com/en/pdfs/si/R-45/SI-R-45-000-00-ENG.pdf)
prints the separate CS-1000-6 and CS-1000-7 codes. The [1989 Fuji Edition 19
specification table, scan p. 32](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1989-fuji-catalog-p32.webp)
explicitly lists a silver 13–24T seven-speed CS-1000 on Club Fuji with Sport
LX and A450 hubs (existing source **412**).

- **12237** added `Shimano CS-1000-7, Sport LX` in Cassettes, 1989–1989,
  source 78, stable key `81aa79f9-9dcb-491f-a4f0-b23383217bd2`. It records
  Shimano's standard combinations and Fuji's 13–24T fitment.
- **7564** retains its six-speed identity. The [FH-A450-6 exploded view](https://si.shimano.com/en/pdfs/ev/FH-A450-6-0872/EV-FH-A450-6-0872.pdf)
  explicitly lists silver CS-1000 sprockets. The [1990 dealer manual,
  p. 63](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_dealers_1990_product_manual_page_63_main_image.jpg)
  also lists Standard/Black. The description now documents both finishes
  and includes the hubs from R-45.
- **7624** retains the 1989 Exage manual's six-speed specifications. Shimano
  [T-17, May 1989](https://si.shimano.com/en/pdfs/si/T-17/SI-T-17-000-00-ENG.pdf)
  also lists FH-RM50 among seven-speed SIS options. The description records
  that attestation without claiming identical bodies or geometry.
- **1196** now records the [specimen's](https://www.velobase.com/Pages/ViewComponent.aspx?ID=f0c65e0f-8c6a-4209-b74e-ab469abc4a41)
  reported 14–34T and 3.3 mm spacers, with the pictured dark steel sprockets.
  The [FH-6208-5/-6 parts sheet](https://si.shimano.com/de/pdfs/ev/FH-6208-6_5-0734/EV-FH-6208-6_5-0734D.pdf)
  lists a silver 34T sprocket for that family. The black-gear sheets in the
  follow-up below establish further 600EX options. 1196 remains undated and
  separate from 1200.

Bianchi Sport SX has the same gearing, speed count and finish as the Club
Fuji, but names RM-50 hubs and omits the cassette code. T-17 lists both
CS-1000-7 and CS-HG50. Shimano's [1990 Hyperglide table, p. 64](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_dealers_1990_product_manual_page_64_main_image.jpg)
contains no standard 13–24T combination. CS-1000-7 is the leading candidate
and spec 18494 remains NULL pending Bianchi-specific evidence.

Previous descriptions for restoration:

- 7564 `Shimano CS-1000, standard (6sp), Japan, 6-speed freehub cassette, black, 13-16T threaded top, spline 14-34T, for FH-1050 and Deore freehubs`
- 7624 `Shimano FH-RM50, Japan, Aug 1988 Exage manual: 6-speed SIS freehub, one-piece, sealed, QR or nut, 126 / 130mm, 32 / 36h, 446g w/o sprockets, 13-16T / 14-32T; Exage Action, Motion, Trail, Country`
- 1196 `Shimano uni-glide 5 speed, Japan`

Readback verified the three description updates and the new component with
zero bike links. Transaction replay changed zero rows. The three duplicate
reports found no candidates involving 12237. The generator comparison
across 118 loaded CSVs and 24,829 specs and the DB quality findings were
identical before and after.

## Uniglide 1196/1200 dating review — 2026-11-20

**Applied and validated on user approval.** Original readback:1196 `Shimano uni-glide 5 speed`, description `Shimano uni-glide 5 speed, Japan`, dates NULL/NULL, source_ref1, source_id F0C65E0F-8C6A-4209-B74E-AB469ABC4A41;1200 `Shimano Uniglide, 600EX`, description `Shimano Uniglide, 600EX, Japan`, dates1970–1983, source_ref1, source_id80F0B659-B603-4904-B763-66383F32C587. No1196 bike links. Six1200 links:20322 (1979),20489 (1980),20657/20678 (1981),20909 (1982),21851 (1983), all Miyata600EX/600UG six-speed values. All existing1200 override ranges are1979–1983.

Evidence:

- [Shimano manufacturer history](https://www.shimano.com/en/100th/history/products/17.html) explicitly dates600EX announcement to1978. This resolves the unsupported1970 decade bucket for the600EX row; it does not date every generic Uniglide specimen.
- [December1978 catalogue printed p.28](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_december_1978_page_28_main_image.jpg), existing source68, visually read: Shimano600EX five- and six-speed Freehub sprocket combinations,12–15T threaded top,13–28T spline sprockets, silver and black finishes. Three retaining bolts are mentioned. Codes HF-300/310/350/360 etc. describe hubs/configurations, not a newly identified cassette part number. Do not put a hub code in the cassette title.
- [EX introduction brochure](https://www.goatsurfer.com/assets/Shimano_1978.pdf),15 PDF pages, visually read PDF3/printed2 and PDF11/printed10: same five/six-speed cassette principle and ratios, black sprockets, HF-300 hub. Its1978 filename attribution is not a printed imprint; use dated source68 for the correction instead. No new source row needed.
- [1200 original specimen record](https://www.velobase.com/Pages/ViewComponent.aspx?ID=80f0b659-b603-4904-b763-66383f32c587) explicitly lists cog count5;6, describes a photographed five-speed cassette and threaded13T retaining cog. Hence the photograph alone does not invalidate the six-speed family links. Preserve all six links; no merge.
- [1196 original specimen record](https://www.velobase.com/Pages/ViewComponent.aspx?ID=f0c65e0f-8c6a-4209-b74e-ab469abc4a41), read via direct HTML: undated five-speed steel specimen, contributor reports14/34 and3.3mm spacers, no printed model code or identified600EX group. This differs from source68's13–28T spline range; do not transfer600EX's1978 date or merge with1200. A dated code/construction match or original packaging is the next useful evidence. Retain1196 unchanged.

Applied1200 only: year_from1970→1978, source_ref1→68, description→`Uniglide cassette sprockets for Shimano 600 EX freehubs, 5 or 6 speeds. Threaded 12-15T top sprocket retains splined 13-28T sprockets; silver or black finish.` (158 characters). Retain year_to1983 as existing evidence bound, not a proven discontinuation year. Retain title/search_text/UUID/category/group and all bike links. This supersedes the earlier statement that1200's start date must remain weak, while1196's dating remains unresolved.

Exactly one component update applied; identical guarded SQL rerun changed zero rows. Exact readback confirmed description158 characters, year_from1978, year_to1983, source_ref68, unchanged title/UUID and unchanged1196. All six existing bike links remain within the revised bound. Full generator/live comparison is identical before/after:23,800 compared,23,785 unchanged,15 pre-existing lost proposals, zero gained/changed/missing/ambiguous identities; every finding identical. Quality remains zero errors/2,067 review findings with unchanged check counts, including329 linked date conflicts. Restoration values are recorded above; no generator override needed because all existing ranges start1979 or later. Task SQL, comparison JSON, original1196 HTML and dated page download were removed after validation; source URLs remain above.


## FH-6207 freehub and the mislabelled conventional pair — 2026-12-04

The two VeloBase records behind **3537** "FH-6207, 600EX (Cassette hub)" and **3538** "FH-6207, 600EX (Freewheel hub)" are different configurations.

- **3537** ([VeloBase 534F5B94](https://www.velobase.com/Pages/ViewComponent.aspx?ID=534f5b94-b38e-4d3b-988c-a0c0008f7da2)): its photos show a black Uniglide freehub body. The rear shell is stamped **FH-6207 JAPAN VIA** ([shell close-up](https://www.velobase.com/CompImages/Hubs/0DF37C40-FA3F-4099-AAAE-4A543AEF10C2.jpeg)) beside an HB-6207 front. The 630 g "actual" weight is for that front/rear pair; the 1984 dealer catalogue gives 405 g for the rear alone. The Nov 1984 FH-6207-5 parts sheet (see [Black 14–34T Uniglide spares](#black-1434t-uniglide-spares--2026-11-22)) lists a complete freewheel body 359 9821 held by fixing bolt 357 6000. That matches the row's "bolt-secured freewheel body".
- **3538** ([VeloBase 035E1F13](https://www.velobase.com/Pages/ViewComponent.aspx?ID=035e1f13-2978-4b44-ba35-8e0bc55d3479)): its fields give a 1.375 × 24 TPI threaded freewheel rear, 126 mm, with 32/36 holes. The [assembled view](https://www.velobase.com/CompImages/Hubs/22E0E225-3B8E-41A4-904A-3C9BC3460FC5.jpeg) shows a threaded rear with no freehub body. Both shells in the [marking close-up](https://www.velobase.com/CompImages/Hubs/08DA9542-41E9-4DA8-AD07-99702E07C8E3.jpeg) read **HB-6207**, despite the page's "FH-6207" body-marking field. This is the conventional HB-6207F / HB-6207R pair already held as **7551**. Our 3538 description ("FH-6207-5 / -6, bolt-secured freewheel body") had copied the freehub reading onto it.
- The [1983 New 600 EX brochure](https://www.disraeligears.co.uk/site/shimano_new_600_ex_-_brochure.html) (source 71), scan 6, lists only HB-6207R / HB-6207F, with the MF-6207-5 / -6 multiple freewheel and 1.37" × 24 thread. It has no FH-6207. So 3537's source_ref 71 does not support it; the June 1984 dealer catalogue (26) does.
- Neither 3537 nor 3538 has bike links or generator overrides. The Shimano parts-sheet server returned 403 and the Wayback Machine was offline, so the sheet was not re-fetched. Its codes come from the 2026-11-22 reading above.
- **Applied 2026-12-04.** 3537 was retitled from "Shimano FH-6207, 600EX (Cassette hub)" to "Shimano FH-6207, 600EX", with source_ref 71 → 26 and this description: `Uniglide rear freehub, bolt-secured freewheel body (359 9821, bolt 357 6000; Nov 1984 FH-6207-5 parts sheet). 1984 dealer catalogue: 405 g, 6-speed, 126 mm, black 12-18T threaded top, 13-34T spline. VeloBase pair with HB-6207 front: 630 g.` Its previous description was `Shimano FH-6207, 600EX (Cassette hub), Japan, 630 grams (Actual) 1984 dealer catalogue: FH-6207-5 / -6, 405 g rear 6-sp 126 mm, black 12-18 T threaded, 13-34 T spline, bolt-secured freewheel body.`
- **Retired 3538**, a duplicate of 7551. It was "Shimano FH-6207, 600EX (Freewheel hub)", search `Shimano FH-6207 600EX`, description `Shimano FH-6207, 600EX (Freewheel hub), Japan, FH-6207-5 / -6, bolt-secured freewheel body, 32 or 36 h.`, 1984–1984, source_ref 26, **source_id 035E1F13-2978-4B44-BA35-8E0BC55D3479**, brand 51, category 13, group 46, image NULL, with no links. A later VeloBase load bringing that ID back is the HB-6207F / R pair 7551, not a freehub.
- Validation: the guarded SQL changed 1 update and 1 delete, then 0 on replay. Readback confirmed 3537 and an unchanged 7551. The comparison stayed on its baseline (24855 unchanged; 15 known Huret losses). The Shimano hub duplicate reports (plain and `--near`) are empty. The quality report showed 0 errors and tests passed.

## Black 14–34T Uniglide spares — 2026-11-22

**Active-list review, 2026-12-06.** The source gallery for 1196 still contains only the assembled cassette photo cited below. The owner reports five speeds, 14–34T and 3.3 mm spacers. Live readback confirms that the description attributes the measurements, both dates are open and no bike spec links to this row. Retain it as a five-speed Uniglide specimen. Reopen the service-part comparison if original packaging, a readable sprocket stamp or a distinguishing disassembled view surfaces. [Specimen record](https://www.velobase.com/Pages/ViewComponent.aspx?ID=F0C65E0F-8C6A-4209-B74E-AB469ABC4A41).

The [FH-6207-5 parts sheet](https://si.shimano.com/de/pdfs/ev/FH-6207-5-0606/EV-FH-6207-5-0606A.pdf)
dated 16 November 1984 (`8411-U606A`) lists black threaded 14T **357 1410**
and black 34T **357 3432-1** for New 600EX five-speed. Its spacer A/B codes
are **357 5800 / 357 5900**. The [FH-6208 five-/six-speed black-gear sheet](https://si.shimano.com/de/pdfs/ev/FH-6208-0812/EV-FH-6208-0812B.pdf)
with March 1988 print code `8803-E812B` lists black threaded 14T **104 1410**
and black 34T **104 3430**, with spacers **357 5800 / 104 4100**. Both sheets
list the same five-speed fixing bolt **357 6000** and complete freewheel
body **359 9821**. The sheets list individual service sprockets and give
no dimension for spacer A or B.

Compared the [1196 specimen photograph](https://www.velobase.com/CompImages/Cassette/2BD8F44F-41B6-473E-A044-1E54B133866F.jpeg)
with a [loose black 34T sprocket](https://www.vintagecyclebits.com/product/20076301/shimano-early-600-vintage-70-s-34t-freehub-uniglide-w-cut-cassette-cog-nos-bxcc0059-9008-08-20-25).
The specimen shows cutouts but obscures the bore and spacer construction.
Neither photograph provides a readable Shimano service part number. The
14–34T span and finish fit more than one parts sheet. The reported 3.3 mm
spacing remains unverified against a dated Shimano spacer specification.
Seek an original package, a stamped sprocket code or a disassembled view
with a distinguishing feature. No date or provenance update was applied to
1196. The 1978–83 evidence for 1200 describes the earlier sprocket range.

## Cinelli Alivio first-generation fitment — 2026-11-21, read-only

Existing TODO target **20177**, c.1994 Cinelli Velociraptor rear derailleur,
source **378**, prints only `Shimano Alivio` and remains NULL. Live inventory
has neither RD-MC10 nor RD-MC11; later **4475 RD-MC12** (1995–96) and
**9641 RD-MC14 / RD-MC16** (1996–98) are different generations and were not
used or redated.

Visually checked the original Shimano 1994 European catalogue, source **173**,
printed August1993: [p.30 group illustrations](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_94_august_1993_page_30.html)
explicitly introduces two Alivio configurations for1994. The
[p.31 specification table](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_94_august_1993_page_31.html)
distinguishes **RD-MC10's resin plate body** from **RD-MC11's aluminium/barrel-finish
plate body**. Both have aluminium bracket bodies, seven-speed SIS, Advanced
Light Action, 28T maximum /11T minimum sprockets,18T maximum front difference
and35T total capacity. The261g figure explicitly belongs to MC10, not both.
These are distinct constructions, not interchangeable codes to combine in a
single row merely to make the bike link possible.

The original [Cinelli brochure](https://saarf.london/2012/08/22/1982-cinelli-catalogue/)
spread12 gives no model code. Spread20's full Velociraptor photograph leaves
the rear mechanism only a few tens of pixels across in the available904px-wide
scan; it cannot reliably distinguish the plate-body material. The nearby
crank close-up belongs to Argento Vivo, and must not be used to identify the
Velociraptor's equipment. Shared group naming or seven-speed gearing cannot
choose MC10 versus MC11. The Cinelli publication date remains an attributed
c.1994, not a printed imprint.

Result: no component inserts, date changes, SQL or generator changes prepared.
Adding both missing derailleurs alone would not resolve20177. Reopen this
fitment only for an original model code or a sufficiently detailed original
Velociraptor photo showing its plate body. Exact-code/Velociraptor searches
found no such evidence. The existing TODO action was narrowed in place; no
additional inventory/hunt task was added. Downloaded catalogue pages and
inspection crops were removed after recording the source URLs and result.

## BB-UN73 retirement-list and manual follow-up — 2026-11-20, read-only

Bounded follow-up to the2003 manual acquisition target. Live row121 remains
2003–2007, source408, UUID746BA547-D186-4942-90B5-A285B69332A7, zero bike links,
with the existing qualified description. No DB, source, group, mapping or
component changes were prepared or applied.

**New manufacturer evidence:** Shimano's [North American discontinued-products
list](https://bike.shimano.com/en-NA/products/discontinued.html), read2026-11-20,
explicitly lists **BB-UN73 | XT**. Its introductory caveat covers products already
discontinued **or scheduled to be discontinued shortly**. It supplies no
model-level retirement date and does not distinguish those two states per row.
This is positive maker evidence of inclusion in a retirement list and XT
classification, not proof that production ended in2007 or on the observation
date. The initial progress update overstated this as confirmed discontinued
status; the page's full caveat above is the reviewed conclusion. Do not use
today's web observation to extend year_to to2026 or substitute an invented
withdrawal year. This narrows the previous request for a positive withdrawal
statement to a **model-specific dated** manufacturer notice.

**New acquisition lead:** [HoopRider Parts product spc03](https://www.hoopriderparts.com/product/2003-shimano-bicycle-components-trade-salessupport-manual)
lists the2003 Bicycle Components Trade Sales & Support Manual and describes
212 complete pages, full component-group range and compatibility/technical
information. Its public page was readable through the web reader; direct curl
returned403, and no publicly readable BB-UN73 interior page or download was
recovered. Treat it as another physical-copy listing, not a confirmed
BB-UN73-page holder or scan. Availability and exact edition/content would need
rechecking if acquisition were chosen. No purchase/contact was made; paid
acquisition was not proposed as the next executable action. The previously
verified August2002 English(U) imprint and MOMBAT lead remain in the prior notes.

Search scope: exact2003 Trade Sales & Support title,212-page dealer manual,
BB-UN73+2003/new/2002, official service/exploded-view and retirement-list leads.
No free original2003 bottom-bracket specification/new-product page recovered.
Tool references to **TL-UN73** are not BB-UN73 evidence. The indexed2005/2006
official specifications are later attestations and do not settle introduction;
the2005/2007 maker evidence is already documented above. Unrelated fishing
manuals and an archive about a person named Shimano were excluded. The patent
US8715120 bibliography references a2003 manual page79 published August2002,
but the citation concerns front-derailleur evidence and does not expose or
attest BB-UN73; it supplies no part-specific launch evidence. Retailer
model-year labels and repeated weight lists were not promoted to maker dates.

Remaining evidence: the actual2003 BB-UN73 page together with the dated
cover/imprint (and explicit new/introduction wording to prove launch), plus a
model-specific dated withdrawal notice to establish an end. Keep2003–2007 as
the previously qualified availability range; the new web listing does not
justify a component mutation. Reopen recovery for a newly available interior
scan/download or confirmed sharable page, rather than another broad search.
No audit SQL or persistent scratch report was created; the empty task scratch
directory was removed after recording URLs and limits here.

**Specimen lead checked 2026-11-22.** The [Velosaloon listing URL](https://www.velosaloon.com/products/nos-shimano-bb-un73-sealed-cartridge-bottom-bracket-in-115-mm-with-english-thread-from-2002)
attributes the cartridge to 2002. The four photos confirm the BB-UN73
label, 68 mm shell and `BC1.37 × 24`, with `D-H` between the left/right
arrows on the label. Shimano's [2005 specification, ATB/NEXAVE bottom bracket table](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf)
defines `D-H` as the 115 mm axle marking. The photos supply no independently
readable production date or dated box. The 2002 attribution does not extend
the documented range or recover the manual page.

### BB-UN73 availability and axle follow-up — 2026-11-22, applied and validated

An [owner's installation report dated 30 June 2003](https://www.cyclingforums.com/threads/shimano-cartridge-bb-question-16906)
and an [independent August 2003 service discussion](https://www.cyclingforums.com/threads/shimano-vs-capagnolo-vs-truvativ-22318)
attest the cartridge in use in 2003. The [April 2007 technical account](https://veloapocalypse.wordpress.com/articles/phil-wood-y-shimano-bottom-bracket/)
reports a retailer's replacement announcement. Shimano's [MY2007 p. 59](https://productinfo.shimano.com/pdfs/product/archive/2007_SPECIFICATION.pdf#page=59)
is the latest verified maker specification. The range records availability. The
exact maker launch and withdrawal dates remain unverified. The 2003 manual
and any dated withdrawal notice are future source evidence for the notes.

The [68 × 115 mm specimen](https://www.velosaloon.com/products/nos-shimano-bb-un73-sealed-cartridge-bottom-bracket-in-115-mm-with-english-thread-from-2002)
shows BB-UN73, 68 mm, BC1.37 × 24 and D-H on its maker label. Shimano's
[MY2005 specification](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf)
decodes D-H as 115 mm in its chainline tables. The [boxed 68 × 110 mm sample](https://www.velosaloon.com/products/nos-nib-shimano-bb-un73-b10-sealed-cartridge-bottom-bracket-in-110-mm-with-english-thread-from-2003)
visibly carries the MM110 marking and Ultegra/Deore XT packaging. Neither
specimen substantiates an exact year of manufacture.

Applied description for **121** (204 characters):
`Sealed square-taper cartridge, hollow steel spindle, BC1.37 x 24. 110/113 mm axles for 68/73 mm shells, 122.5 mm for 68 mm. A 68 x 115 mm D-H unit is documented. In use by June 2003 and listed for MY2007.`
Exact readback verified the description, **2003–2007**, source **408** and zero
linked bikes. Guarded SQL affected one row, then zero on replay. To restore,
guard by ID, UUID, source, dates and the applied description, then reinstate
the 231-character description recorded in the 2026-11-15 review above.

## 1995 reconciliation — restoration values, 2026-11-22

Descriptions and source references immediately before the applied reconciliation; restore only if the row still matches the applied state. Shifters 7751 and 7757 previously had year_to 1994 and source_ref 173.

 - 986, source_ref 275: Shimano BR-M737, Deore XT, Japan
 - 1203, source_ref 365: 8-speed HyperGlide cassette with light-alloy sprocket carriers, 256g R-group.
 - 2503, source_ref 1: Shimano FD-M737, Deore XT, Japan
 - 2532, source_ref 365: Shimano FD-A553-GS, RX100 (triple), Japan. Band front for triple chainwheel, new for 1992, SG compatible, leading-action pantograph, rigid guide, compact, 28.0-28.6mm (Aug 1991).
 - 3108, source_ref 83: Shimano HP-M900 / HP-M901 / HP-M902, XTR M900, Japan. Off-road headset, contact seals on upper and lower cones, alloy: HP-M900 1in BC or M25, M901 1-1/8in, M902 1-1/4in, 170g (HP-M900) (Aug 1991).
 - 4532, source_ref 275: Shimano RD-A550-GS / RD-A550-SS, RX100, Japan. 6 / 7-speed SIS rear, SS short (28T capacity, 280g) and new GS long cage for triples, sintered and Centeron pulleys, B-tension (1990 manual, Aug 1991). 280g measured.
 - 5892, source_ref 275: Shimano SP-M730, Deore XT M730, Japan. Long Cr-Mo seat pillar, high strength, 26.6 / 26.8 / 27.0mm, 280 / 330mm long, 296g (330mm) (1990 manual).
 - 5894, source_ref 275: Shimano SP-7400-B, Dura-Ace, Japan, 261 grams
 - 6368, source_ref 365: RX100 Dual SIS STI brake and shift lever pair, 8-speed rear / double front, Super SLR braking; 518g actual.
 - 7569, source_ref 174: Shimano HP-R500, road headset, Japan, 1990 manual: sealed road head parts, steel lock nut, resin cups, white, silver or black, 121g, BC 1 x 24; RX100, Exage EX, Deore LX, Exage LX, 200GS
 - 7666, source_ref 174: Shimano PD-M737, Deore XT (SPD), Japan, first SPD clipless pedal, new for 1991, dual-surface binding, cleat tension adjuster and indicator, cartridge axle, 31 deg clearance, black alloy, Cr-Mo axle, 450g pair; SH-M100 shoe
 - 7671, source_ref 275: Shimano CS-HG90-8, 600 Ultegra (8-speed HG), Japan, 8-speed HG cassette, chrome plated, S 12-21 / T 13-23 / U 12-23 / V 12-25 / W 13-26T, narrow chain, 250g (S group with spacer)
 - 7737, source_ref 277: Shimano BB-CS21 / BB-CS11, Altus, Japan, sealed cartridge bottom bracket, easy assembly, full sealing, maintenance free, 122.5mm spindle, 68 / 70 / 73mm shells; Altus C10 / C20 / C50, Tourney 30 / 20 / 15
 - 7756, source_ref 174: Shimano RD-C400, 400CX, Japan, hybrid 7-speed SIS long cage rear, 11-21T, 22T front difference, 32T capacity, adjustable return spring, double Servo-Panta, sealed, barrel finish
 - 7758, source_ref 174: Shimano BR-C400 / BR-C401, 400CX (M-System), Japan, hybrid M-System cantilever, unit-link, BR-C400 S size, BR-C401 M size, rigid shape, sealed internal spring, easy cable attachment
 - 7760, source_ref 174: Shimano FH-C040 / HB-C400, 400CX, Japan, hybrid 7-speed SIS freehub for 11T HG cassette, Uni-Balance, 130mm, 32 / 36h; HB-C400 front 100mm, QR or nut, 228g
 - 7668, source_ref 365: 8-speed HG cassette, lightweight Spider Arm design, P 12-14-16-18-21-24-28-32T or Q 12-13-14-15-18-21-24-28T, 332g (P group with spacer); in 1997 listed as CS-M900-I with semi-forged carrier, Q group 12-13-14-16-18-21-24-28T, 316g (P group).
