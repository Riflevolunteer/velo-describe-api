# Bottecchia catalogs processed so far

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
