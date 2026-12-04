# Regina catalogs processed so far

## Seven-speed CX-S — 2026-11-28

Added **12881 `Regina CX-S (7 speed)`**, Freewheels, UUID `494577bb-bbb7-4d29-83d9-be7335274e1f`, and source 493. The Pinarello Montello 85 SLX table names Regina CXS at seven speeds. Bianchi's Japanese Proto and X-4 specify seven-speed Regina CX in 13–21T and 13–23T, respectively. Berto's period technical guide identifies CX-S as the narrow-spaced seven-speed configuration. The record uses 1985–1991 as the documented catalogue span. [Pinarello 1985, p. 7](https://bikalog.org/api/view/Pinarello/1985/pinarello-1985.pdf#page=7), [Bianchi Japan, p. 9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg), [Berto, pp. 110–111](https://notfine.com/bikes/books/Bicycling%20magazine%27s%20complete%20guide%20to%20upg%20-%20Berto%2C%20Frank%20J.pdf).

The near-duplicate candidate 2169 is the six-speed CX/CX-S configuration. The sprocket count distinguishes it from 12881, and `duplicate-classify.js` records the reviewed pair. Near and parenthetical duplicate reports then returned zero pairs for Regina freewheels. The initial approved link covered Japanese Proto spec 19371. To reverse the initial link, set 19371 to NULL if it still links to 12881 and remove its override. Check all subsequent references and remove the reviewed pair before deleting the component. [Application and validation](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#proto-rear-cluster-and-us-rims--2026-11-28).

Applied on approval: the following freewheel specs went from NULL to **12881**, with overrides scoped by catalogue wording, bike and year. The Pinarello and Cinelli catalogues give the CXS name explicitly. The Japanese Bianchi fitment follows from the CX name and seven-speed configuration.

| Bike | Spec | Catalogue source | Printed fitment |
| --- | --- | --- | --- |
| 1985 Pinarello Montello 85 SLX | 25988 | 493 | Regina CXS 7 speed |
| 1986 Cinelli 860 Record Corsa | 2309 | 45 | Regina CXS 7-speed |
| 1991 Bianchi X-4 (JP) | 19389 | 358 | Regina CX 13–23T 7-speed |

Live readback verified all three links and catalogue sources. The guarded update changed three rows and replay changed zero. The comparison across 118 catalogues matched baseline, the integrity report found zero errors and no new review findings, and all 14 tests passed. To reverse these three links, restore each spec to NULL if it still links to 12881 and remove the three scoped overrides.

## Holdsworthy 1967–68 transmission check — 2026-11-24, read-only

The [1967 catalogue](https://ebykr.com/library/holdsworth-1967-68-aids-catalog/) lists Super Course and Oro chains and five-/six-speed Oro freewheels with threaded low sprockets, alongside Gransport Standard. It does not print chain model 50 or distinguish the existing Extra Oro 2182/2194 from the separately recorded earlier G.S. Oro 2189/2193. Shared Oro name, speed and threaded-cog construction identify a broad family but are insufficient for a particular row's date. The [1974 Holdsworth price list](https://ebykr.com/library/holdsworth-1974-mail-order-price-list/) likewise names Oro and Gran Sport without a variant crosswalk. No database change; seek a dated model/marking crosswalk before moving those bounds. The retailer's Super Course spelling alone does not prove identity with 1376 Extra 50 Corsa.

## Palo Alto Oro freewheel construction — 2026-11-22, applied and validated

[Palo Alto 1981/82 p.26, archive image 25](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjHur7AYZdnSBI48n_98QWDi2wI4W4Gn18TlIzL1O_XIHe_GB8q4Dd0YSgdO4QNoHzJ-ONnyuCCFzmNqxr50kXVkh4bEvaZeALEdPoKBHfqAih9gnZUhdF0rwjnFk-QjQY1nV6P0Z6fHKka/s1650/CATALOGUES+VELOS+1981+%252825%2529.jpg)
(source **248**) prints sprocket cross-sections for its Super Corsa Oro
five- and six-speed offerings, stock numbers **26-101** and **26-102**. The
centre photograph shows internal remover splines and the `REGINA ORO` lockring
with `ITALY 80`. Its drawing and spare-cog table repeat the position 1–9
system shown in [Palo Alto 1979/80 p.18](https://velobase.com/CatalogScans/Palo%20Alto%20Shop%20Catalogs/PaloAlto+79-80.zip)
(archive member `79-80Catalog0021.jpg`, stock numbers **18-901/902**).
In both editions the standard 5- and 6-speed drawings use two inward-facing
position-3 cogs and the close-ratio five uses a different arrangement.
[Regina C/7 109/E pp.4–5](https://velobase.com/CatalogScans/ReginaExtra_1970s_2.pdf#page=4)
shows the same threaded-cog design and offers a splined remover interface by
request. [Holdsworthy 1981 p.16](https://ebykr.com/wp-content/uploads/2026/11/ebykr-holdsworth-1981-aids-catalog-p10-scaled.webp)
independently distinguishes the common standard Oro body from the close-ratio
Scalare body. [Sutherland, sixth edition, PDF pp.136–137](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=136)
identifies the same threaded Extra/Scalare arrangement and separately charts
BX's splined cogs and marked lockring.

At family level, the five-speed listings identify **2182** and the six-speed
listings identify **2194**. Both remover fittings belong to the traditional
threaded-cog family. **2179**, **2180** and **2195** are separate BX records.
The [c.1983/84 page 30](https://www.velobase.com/CatalogScans/Palo%20Alto%20Shop%20Catalogs/palo_alto_1984.pdf#page=32)
retains the Super Corsa Oro name and a separate Oro spare-cog line alongside
CX, consistent with that identification. The later page lacks the earlier
cog diagram and carries no printed publication year. Its approximate dating
and the `80` stamp on the earlier photographed sample do not establish new
availability bounds. The family identification now rests on illustrated
period sources, superseding the unresolved comparison below.

Appended ` Threaded cogs. Two-prong or splined remover.` to the original
descriptions of **2182** and **2194**. The original 207-character text of each
row is preserved in full. To restore, remove the exact appended 45-character
suffix from these two IDs after checking the verified post-change text. Dates
remain 1970–1982 and 1970–1986, with original sources 389 and 138, respectively.
Exact readback verified both 252-character descriptions and the existing
four and nineteen linked spec IDs respectively. The guarded SQL affected two
rows on first application and zero on replay. The Regina near-duplicate scan
returned zero candidates. The same-speed Oro/BX comparisons are recorded in
`duplicate-classify.js`. Final generator/live comparison matched the baseline
across 24,829 specs. The final integrity report found zero errors.

## Splined Oro comparison — 2026-11-18, read-only

Historical review. The construction comparison above resolves the retail
family crosswalk.

Recovered a readable 12-page [Regina C/7 109/E](https://velobase.com/CatalogScans/ReginaExtra_1970s_2.pdf)
copy of the edition represented by source 117. The cover prints the catalogue
code; this VeloBase copy has no Specialized distributor stamp, so its physical
copy is distinct from the Retrobike copy in the source citation. Neither the
cover code nor the archive's approximate 1970 label establishes a dated
production boundary.

Printed p.4 groups the regular multiple freewheels in one table and marks
four-, five- and six-speed entries as available in Oro quality. The footnote
states that multiple freewheels with splined bodies are available on request;
the standard supply has two notches unless otherwise requested. Figure 2 shows
a splined multiple freewheel. Page 9's separate footnote offers the splined
removal lever on request; it is a tool provision as well, not a statement that
the body is always splined. The general p.4 option in the same table as the Oro
entries supports splined-body Oro as an available configuration in this edition;
it is not confined to three-speed Tripla Sport. This supersedes the earlier
uncertainty about source 117's scope. The C-78 page's Tripla Sport statement
remains specific to that later catalogue and does not erase the C/7 option.

Palo Alto 1979/80 p.18, 1981/82 p.26 and c.1983/84 p.30 explicitly offer
splined Super Corsa Oro in five and six speeds, with two-prong French-thread
specials. These retail listings are consistent with the earlier maker's
documented Oro/body options, but the catalogue gives no model crosswalk from
those later units to **2182/2194** versus **2179/2180/2195 BX**. A shared
splined remover does not identify the exact body generation or model. Keep the
existing family rows and do not create a new model, merge them, alter dates, or
select a bike link on this evidence alone. A dated parts code or identified
specimen crosswalk is still needed to assign the later retail bodies more
precisely. No database changes followed this review.

## Splined Oro construction follow-up — 2026-11-20, read-only

Historical review. The later inspection of the 1981/82 retail page supplied
the construction and lockring evidence without the supplementary data sheet.

Live readback of 2179/2180/2182/2194/2195 confirms the existing distinctions:
2179 Extra BX 5-speed (1980–1980, source 1), 2180 Extra BX 6-speed gold
(undated, source 1), 2182 Extra Oro 5-speed (1970–1982, source 389), 2194
Oro 6-speed (1970–1986, source 138), 2195 Oro BX 6-speed (undated, source 1).
No dates, names, descriptions or links were changed.

A newly consulted technical reference supplies a more discriminating test than
remover fit: [Sutherland's Handbook, sixth edition (1995), PDF pp.136–137](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=136)
charts BX/CX sprocket positions separately from Extra/Scalare. The latter use
threaded sprockets throughout, including inward-removing inner sprockets;
the normal and Scalare bodies also differ at the hub mounting face. The text
says BX/CX/CX-S models carry their designations on the lockrings. This is a
technical identification aid, not a dated retail-model crosswalk or maker
introduction-date source. Do not confuse sprocket mounting with remover splines.

Re-downloaded and visually inspected [Palo Alto c.1983/84 printed p.30
(PDF p.32)](https://www.velobase.com/CatalogScans/Palo%20Alto%20Shop%20Catalogs/palo_alto_1984.pdf#page=32).
It confirms Oro and CX removal splines but supplies no readable BX crosswalk or
exploded Oro mounting diagram. Its ratio-specific 30-xxx numbers and generic
Super Corsa Oro replacement-cog 30-4005 are retailer stock codes, not proven
Regina model codes. No identity change follows from those codes.

A concrete further lead is printed on that page: Palo Alto's supplementary
**“Chainwheels and Freewheels — Gear Selection” data sheet**. An exact-title
public search recovered only catalogue mentions, not a separate readable copy.
Seek a newly posted copy with the Oro sprocket-position/part-code table; its
contents are presently unknown and may still not settle the crosswalk. A coded
retail specimen with visible lockring and disassembled cog attachments could
also distinguish the families. General web searches otherwise returned the
already reviewed C-78 and retrospective discussion, not a new period maker key.

The earlier keep-separate decision stands. No SQL or database changes were
prepared; no matcher/bike-link validation was needed. Task-created PDF, text,
page renders and update helper were removed after recording these URLs/results.

## Bikecology 1976 chain identities — applied and validated 2026-11-17

Re-read [Bikecology fifth edition, April 1976](https://labibleduvelodivers.blogspot.com/p/doc-1976.html),
existing source **244**: contents image 2 identifies chains on printed p.28,
image 30 (`BICYCLE CATALOG 1976 (30).jpg`). The names and photographs explicitly
distinguish the three constructions, agreeing with Regina C-78 p.5 (source 138,
original `Downloads/Campagnolo_other_Vintage_Catalogs/1978ReginaExtra.pdf`) and
Palo Alto 1976 p.13. No new source or component is needed.

| Retail code / name | Printed construction | Existing identity |
| --- | --- | --- |
| CH5 Extra Black | No special bevelling, machining or gold plating; 112 links | **1376 50 Corsa** |
| CH6 Gran Sport Super Corsa Oro | Black/gold alternating plates, machined pins and bevelled connecting-plate edges; 114 links | **1382 50 Oro**, undrilled gold outer plates |
| CH6a Gran Sport Super Corsa Oro Drilled Out | Same as CH6, adding one small lightening hole in each plate; 114 links | **1381 50 Record**, drilled gold outer plates |

The drilled photographs and explicit adjacent descriptions establish the split;
the retailer's CH numbers are not maker model numbers. Do not merge ordinary Oro
with drilled Record, map the latter to nickel-plated 8334 Record S, or infer a
different identity from pack link counts. This closes the previously held
Bikecology CH5/CH6/CH6a naming question.

Applied description enrichments, source_ref **190→244** on 1376/1382 and
**293→244** on 1381. Titles, search_text, IDs and dates remain unchanged
(1376:1970–1992; 1382:1970–1992; 1381:1970–1988). Description lengths 224/223/227
respect the 255-character limit. Existing maker dimensions, loads, weights and
BC construction facts were preserved; the retailer supplies the added aliases.

- **1376 old:** `Regina Extra 50 Corsa (c. 1970: Gran Sport Super Corsa), Italy. Standard 1/2 x 3/32 narrow derailleur chain (ISO 082) for 5/6-speed: 12.70mm pitch, 2.38mm inside, 8.1mm riveted width, 1000kg, 0.26kg/m, n.7 outer link`
- **1376 new:** `Regina Extra 50 Corsa, Italy. Also sold as Gran Sport Super Corsa / Extra Black. Standard 1/2 x 3/32 derailleur chain (ISO 082), 5/6-speed; 12.70mm pitch, 2.38mm inside, 8.1mm riveted width, 1000kg, 0.26kg/m; n.7 outer link.`
- **1382 old:** `Regina Extra 50 Oro, Italy, 415 grams. 1/2 x 3/32 narrow chain (ISO 082), dimensions of the 50, selected parts, finer finish, exclusive "BC" riveted bushes, gold outer plates; 2.38mm inside, 10.6mm overall, 1000kg, 0.26kg/m.`
- **1382 new:** `Regina Extra 50 Oro, Italy, 415g. Also sold as Gran Sport Super Corsa Oro. Undrilled gold outer plates, selected parts, finer finish, BC riveted bushes; 1/2 x 3/32 (ISO 082), 2.38mm inside, 10.6mm overall, 1000kg, 0.26kg/m.`
- **1381 old:** `Regina Extra 50 Record, Italy, 390 grams. 1/2 x 3/32 racing chain: "BC" riveted bushes, high-quality materials, lightening hole in every outer plate, gold outer plates. Palo Alto name: Record Oro.`
- **1381 new:** `Regina Extra 50 Record, Italy, 390g. Also sold as Record Oro / Gran Sport Super Corsa Oro Drilled Out. 1/2 x 3/32 racing chain; BC riveted bushes, high-quality materials, lightening hole in every outer plate, gold outer plates.`

Bike follow-through found **9342**, 1981 Canadian Raleigh Professional, still
NULL for `Regina D'Oro ½" x 3/32"`. The original Canadian specification panel
confirms this ordinary pre-BX Oro name; applied **NULL→1382** with an exact-value,
Professional/1981-only override. Original value, bike and source 230 unchanged.
[Raleigh evidence](../../../ingest-bike-specs/references/known-catalogs/raleigh.md#1981-professional-regina-chain--applied-and-validated-2026-11-17).
Maker-only/either-or Regina specs and the previously reviewed Battaglin Record
choices were left intact; this adds no broad Record/Oro fallback.

Validation: exactly three component updates and one link fill; SQL rerun zero
changes. Field-by-field live comparison confirms only the stated descriptions,
source references and 9342's link changed. Exact and near Regina-chain duplicate
reports have no candidates; the three identities remain separate. Across all
21,196 loaded-CSV comparisons, the only pre-application gain was 9342→1382;
final findings match the baseline (15 unrelated losses, no new target changes).
All 13 test files pass. TODO's completed chain clause removed, other Bikecology
questions preserved. Task-created scans, render, SQL and comparison files removed
after validation; user Downloads originals and maintained CSVs preserved.

## Palo Alto chain identities and Titanio correction — 2026-11-17, applied and validated

- Recovered the complete 16-page **1978 Catalogo C-78**, existing source 138,
  from the user-provided `Downloads/Campagnolo_other_Vintage_Catalogs/1978ReginaExtra.pdf`.
  This fills the old Wayback gaps (pp.2–4, 9, 12–15); it is the same edition,
  not a new source. The one-page `1978ReginaKit.pdf` and four-page
  `Downloads/ReginaExtra_1970s.pdf` add no missing retail-name crosswalk.
- Maker pp.4–5: standard 50 Corsa; gold undrilled 50 Oro; gold 50 Record with
  a hole in every outer plate; fully nickel-plated 50 Record S; 50 Titanio
  has titanium plates and other components as 50 Record. P.4 gives the chain
  families’ 0.26 / 0.23 / 0.18kg/m respectively. Titanium pins are not specified.
- [Palo Alto 1976](https://labibleduvelodivers.blogspot.com/p/revue-2-1976.html)
  p.13 (image 28) explicitly separates Extra Black C-01, Super Corsa Oro C-02
  and **Super Corsa Oro (Drilled out) C-03**, with slimmer brass-plated plates
  and a hole in each link. The 1979/80 p.20 original
  `Downloads/PaloAlto 79-80/79-80Catalog0023.jpg` calls the drilled version
  **Record Oro**, contrasting it with standard Oro; Titanium has titanium
  sideplates and hardened pins. The 1981/82 p.28 (image 23) confirms the drilled,
  bevelled Record Oro. Thus standard Black →1376, ordinary Oro →1382,
  drilled Oro / Record Oro →1381, Titanium →1391. **8334 Record S** is nickel,
  not the gold retail Record Oro. Retailer measured masses/link counts differ;
  the positive construction distinctions establish identity.
- Applied **1381**: appended `Palo Alto name: Record Oro.` to its existing
  description, source_ref **391 →293**. Rest of description, title,
  search_text and 1970–1988 dates unchanged. **1391**: replaced
  `Regina Extra 50 Titanio, Italy, 250 grams (Actual). 1/2 x 3/32 racing chain, all-titanium plates and pins, 0.18 kg/m; sold as the Record III Titanium.`
  with `Regina Extra 50 Titanio, Italy, 250g measured. 1/2 x 3/32 racing chain; titanium plates, other components as 50 Record, with hardened pins; 0.18kg/m. Also sold as Record III Titanium.`
  Source_ref **247 →138**; title/search_text and 1970–1980 dates unchanged.
  No assumption about hardened-pin material was added. Other chains unchanged.
- Applied the confirmed 1978 Bianchi chain links **12482 / 12503 →1381** and
  **12523 →1382** from NULL, preserving source 263 and original value strings.
  Exact-value 1978-only overrides and [Bianchi evidence](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#1978-regina-chain-identities--2026-11-17-applied-and-validated)
  preserve these choices on regeneration. No broad Record / Oro matching rule.
- **Historical splined Oro review (superseded on source-117 scope by the
  2026-11-18 comparison above):** Palo Alto 1979/80 p.18,
  1981/82 p.26 and c.1983/84 p.30 offer splined 5-/6-speed Super Corsa Oro
  bodies (French-thread specials two-prong). C-78 pp.8–12 explicitly list
  splines for Tripla Sport and show a two-notch normal remover. Source 117's
  older notes mention splines on request; the original 12-page C/7 109/E
  must be checked for the scope of that option before deciding whether the
  retail bodies fit 2182/2194 or a later BX family. C-78 gives identical
  ratio-specific Corsa/Oro weights, so mass alone cannot decide. Palo Alto 1976
  pp.11–12 separately shows the earlier two-prong offering.
- Earlier source 117 retrieval: recorded Retrobike download returned 403;
  guessed VeloBase Resource_Tools download returned 404, exact-filename search
  found no usable copy. This is an access limit, not evidence against splined
  Oro. A VeloBase copy of that 12-page edition was subsequently recovered;
  see the comparison above for its scope and the remaining crosswalk question.
- Live readback correct, guarded SQL rerun zero changes. All-loaded-CSV
  comparison gained only the three intended Bianchi links before application;
  final findings equal the pre-task baseline (15 unrelated losses, no new
  losses or target changes). All 13 test files pass. Task-created downloads,
  renders, SQL and snapshots removed; original Downloads files preserved.

## Regina Extra catalogue C/7 109/E, English edition (c. 1970) — retrobike.co.uk archive 1184, data_source id 117

- Source: https://www.retrobike.co.uk/archive/1970-regina-catalogue.1184/download
  (`r.pdf`, img2pdf, 12 pp; the download 406s without a Referer from the
  archive page). S.I.C.C. Regina S.p.A., Cinisello Balsamo; "Roller chains
  and freewheels for bicycles and mopeds". **No printed date** — "1970" is
  the archive's title; this copy carries a Specialized Bicycle Imports
  (Campbell CA) stamp, and Specialized dates from 1974, so it was being
  handed out 1974+. Only 1970 was used for years (NULL -> 1970-1970;
  existing ranges left).
- First Regina source: all 80 prior rows were bare velobase. The catalogue
  identifies parts by **number** (50, 50 oro, 51, 53, 54 C, 80/81;
  freewheel codes 00902099 / 00912099 / 0090xxxxxx), not the model names
  velobase uses — no "Record", "America", "Corsa" anywhere. «Oro quality»
  is stated to be the same dimensions with selected parts and finer finish.
  Chain 50 = «Supercorsa» (race service case: 6 chains «Supercorsa» type
  50 x 116; lid box "Regina Gran Sport Super Corsa"). 6-speed is the top
  multiple; 5-speed «scalare» 13-17 on its own 22.7 mm body.
- Retitled (old title kept for matching): 1376 "Regina Extra Gran Sport
  Super Corsa" -> "Regina Extra 50, Gran Sport Super Corsa" (1970-1970).
- Updated (source_ref -> 117): 1382 Extra 50 Oro (desc; 1970-1980 kept);
  2170 Extra (1 speed) (00902099 / 00912099 detail, NULL -> 1970); 2174
  Extra (5 speed) and 2175 Extra (6 speed) (combinations, weights, 2-notch
  body; 2175 NULL -> 1970); 2182 Extra Oro (5 speed) (NULL -> 1970); 2194
  Oro (6 speed) (desc only; 1970-1980 kept, links/overrides unaffected).
- Inserted (1970-1970, UUID source_id): chains 8166 Extra 51, 8167 Extra
  53, 8168 Extra 54 C, 8169 Extra 80 / 81 (block chain); freewheels 8170
  Extra (4 speed), 8171 Extra (5 speed, scalare).
- Deleted: 1379 "Regina Gran Sport Super Corsa" (Chains, undated, velobase,
  `EC63B0D7-29B3-47D2-8BFD-BA982A5FD25A`) — duplicate of 1376. No links /
  overrides.
- Not touched: 3-speeds 2171/2172/2173 (split by remover type, dated
  1950-52; catalogue says standard bodies have 2 notches, splined on
  request — unclear whether 2173 "wide 2 prong" is the 1970 part); 1381
  "50 Record ORO" and 1383 "Record Super Star" (no "Record" in the
  catalogue; the initial1381≈1382 suspicion is superseded by C-78's drilled
  Record versus undrilled Oro distinction, confirmed above); 1377 "Extra Super Racing" (catalogue's
  «super racing» = the oro racing chain type, too indirect to merge);
  moped chains (54, 90 R, ASA 41/35, 120-122) and moped freewheels
  0090-0092 XY99 out of scope.
- 2177 / 2178, both "Regina Extra (7 speed, silver)" 1980: merged 2026-11-06,
  2178 (VeloBase 0B519615-10BD-4FB1-A8D6-0BFEDA111320) deleted into 2177.
- Bike link candidate: 1973 Raleigh "1/2" x 3/32" Regina ORO" chain — the
  catalogue makes 1/2 x 3/32 oro the 50 oro, i.e. 1382.

## Regina Extra Catalogo C-78 (1978) — velo-pages.com album via Wayback, data_source id 138

- Source: velo-pages.com Gallery2 album `g2_itemId=5934` ("Regina catalog
  (1978)", folder 90 "Regina"), read through the Wayback Machine. 16 pages:
  page 1 = item 5935, pages 2-16 = 5940 + 3(N-2); display image = item+2 at
  `g2_serialNumber=2` (453x640). Archived: cover, printed pp. 5, 6, 7, 8, 10,
  11 and back cover; pp. 2-4, 9, 12-15 were not recovered through Wayback
  (the complete local copy was subsequently reviewed above). Page 08's own item (5958,
  serial 2) is the 1237x1749 original, the only full-res scan archived.
  Cover "CATALOGO C-78" dates it. Back cover: Società Italiana Catene
  Calibrate Regina S.p.A., Viale Fulvio Testi 186, Cinisello Balsamo. IT/EN.
- vs c. 1970 (id 117): chains now have names: 50 Corsa (standard; the 1970
  "Supercorsa"), 50 Oro ("BC" riveted bushes, gold outer plates), and new
  50 Record (drilled outer plates, gold), 50 Record S (nickel-plated), 50
  Titanio (titanium plates). Freewheels: the standard multiples are the
  "Corsa" type; new Tripla Sport (narrow 16-18-20, only model with the
  splined hub, 28 mm spanner), 6-speed scalare on the 22.7 mm body, Oro
  4/5/6, Titanio (steel body, Ti sprockets) and Titanio Superstar (all Ti
  except balls/pawls/springs). Corsa weights are a little lower than 1970's
  (5-speed 309-393 g vs 316-400 g); carried as dated text.
- Retitled (old title kept for matching), source_ref -> 138:
  1376 "Regina Extra 50, Gran Sport Super Corsa" -> "Regina Extra 50 Corsa"
  (year_to 1970 -> 1978); 1381 'Regina 50 "Record" ORO' -> "Regina Extra 50
  Record" (1970-1980 kept, 390 g kept); 1391 "Regina Titanio" (Chains) ->
  "Regina Extra 50 Titanio" (year_to -> 1978, 250 g Actual kept);
  2197 "Regina Sport (3 speed)" -> "Regina Extra Tripla Sport (3 speed)"
  (NULL -> 1978-1978); 2167 "Regina Corsa, Italy 81 (3 speed)" -> "Regina
  Extra Corsa (3 speed)" (NULL -> 1978-1978; "Italy 81" read as a body
  stamp, kept in the description); 8170 "Regina Extra (4 speed)" -> "Regina
  Extra Corsa (4 speed)", 2174 "Regina Extra (5 speed)" -> "Regina Extra
  Corsa (5 speed)", 2175 "Regina Extra (6 speed)" -> "Regina Extra Corsa (6
  speed)" (all year_to -> 1978); 2202 "Regina Titanio (5 speed)" -> "Regina
  Extra Titanio (5 / 6 speed)" (year_to -> 1978, 200 g Actual kept).
- Updated, title kept, source_ref -> 138: 1382 Extra 50 Oro (desc: BC
  bushes, gold plates; 4 bike links unaffected); 2170 Extra (1 speed)
  (year_to -> 1978); 8171 Extra (5 speed, scalare) (13-14-15-17-19 option,
  year_to -> 1978); 2182 Extra Oro (5 speed) (gold sprockets, year_to ->
  1978); 2194 Oro (6 speed) (gold sprockets; 5 links unaffected).
- Inserted (1978-1978, UUID source_id): Chains 8334 Extra 50 Record S;
  Freewheels 8335 Extra (6 speed, scalare), 8336 Extra Oro (4 speed), 8337
  Extra Titanio Superstar (5 / 6 speed).
- Deleted (merged; no bike_spec links, no overrides):
  2165 "Regina Corsa, Italy 78 (4 speed)" (Freewheels, undated, velobase,
  `D9010195-5B42-4CA2-8410-4883BAAC1409`) -> 8170;
  2162 "Regina Corsa (5 speed)" (Freewheels, 1970, velobase,
  `6C3F341D-ED8B-43B4-ACB3-1353EA4787E9`, 355 g Actual moved into 2174) ->
  2174; 2166 "Regina Corsa, Italy 80 (5 speed)" (Freewheels, undated,
  velobase, `61FCD18D-D17D-4F8C-AB96-C4CB575EE664`) -> 2174.
- Generator check: re-running the 7 Regina-bearing bike CSVs resolves every
  Regina spec to the same rows as before; no override changes needed.
- Not touched / flagged: 1385 "Extra 'Oro' (center drilled)" (415 g; only
  the 50 Record is drilled in 1978, so possibly the Record); 1375 "Extra
  (center drilled)"; 1383 "Record Super Star" (Chains; the catalogue has a
  Titanio Superstar *freewheel*, no Superstar chain); 2183 "Extra Record
  (Ti) (5,6 speed)" (221 g avg, possibly the Titanio Superstar); 2202's
  200 g is light for a steel-body Titanio, may really be a Superstar; 2163 /
  2164 Corsa 6-speed gold / silver; 2172 "(3 speed, splined remover)";
  2177 / 2178 merged 2026-11-06; 2164 / 2163 Corsa gold / silver kept (REVIEWED_VARIANTS).
- Out of scope: chain spares n. 4 / 7 / 26 / 27 / 30, rivet extractor type
  1, cutting/rejoining pliers, Regina Cycle Lube (165 cc), single-sprocket
  weight table (p. 11).

## Regina Extra: VeloBase archive PDFs — Regina USA catalogue (1992), plus two 1970s files — data_source id 190

- Source: VeloBase's own catalogue-scan archive
  (velobase.com/Pages/Resources/CatalogScans.aspx, files fetched with
  `DownloadFile.aspx?Path=/CatalogScans/<name>&FileName=<name>`), three PDFs, no
  text layer:
  - `ReginaExtra_1970s_2.pdf` (12 pp): "Catalog C/7 109/E", English edition,
    S.I.C.C. Regina S.p.A., Cinisello Balsamo, roller chains and freewheels for
    bicycles and mopeds. **A second copy of data_source 117** (same catalogue
    code); not re-ingested.
  - `ReginaExtra_1970s.pdf` (4 pp): undated bilingual Italian / English leaflet
    (Milan, Via A. Manuzio 15): chains 50 / 51 / 53 / 54 and block chains 80 /
    81, spare links 4 / 7 / 12 / 26 / 27 / 30, single freewheels 16-24T and 3 to
    6 speed combinations (2.10mm tooth, 19 to 30mm wide). Same numbers as the
    rows already held from 117 (8166-8169, 1376); nothing changed.
  - `1992ReginaExtra.pdf` (8 pp): **Regina USA, Inc., 311 Commerce Drive,
    Easton, Maryland, 1992** ("more than 70 years of quality"), recorded as
    data_source 190 "Regina USA catalogue (1992)". Pages: chains (Hollow Pin,
    Anniversario, CX-S, 50 America S.L.), "new and improved" freewheels (Synchro
    1992, America 1992, America Superlight), the chain table, spokes and nipples,
    the Enduro mountain-bike page and the four group sets (America, Strada,
    Stelvio, Enduro) with weights.
- 1992 chain table (overall width mm / kg per metre; the "W" column printed 3.30
  for every chain at scan size and was not used): 53 Turismo 9.3 / 0.29, 51 Sport
  9.1 / 0.28, 51 CX-Pista 9.1 / 0.28, 50 Corsa 8.1 / 0.26, 50 Oro 8.1 / 0.26, 50
  Silver 8.1 / 0.26, 50 Racing 7.2 / 0.23, 50 Super Racing 7.2 / 0.23, 50 S.L.
  7.2 / 0.19, 50 America S.L. 7.2 / 0.19, 50 CX-S 7.2 / 0.23, 50 Anniversario
  7.2 / 0.23. The 1970 51 was 9.3mm / 0.29, so the 51 Sport's spec differs between
  editions and 8166 names both.
- Group sets (1992): rear derailleur America 230g (28T), Strada 285g (28T, cable
  saver, spoke-barrier cage), Stelvio 295g (32T), Enduro 360g (40T capacity, 32T
  maximum); front America 100g with clip (90g braze-on), Strada 130g, Stelvio and
  Enduro 150g; shifters 90g (Stelvio frame 90g / handlebar 215g, Enduro 200g);
  chainwheel and crank 710g (America, Strada) and 770g (Stelvio, Enduro); bottom
  bracket 340 / 340 / 350 / 350g; freewheel America 6-speed 13-21T 360g and 7-speed
  415g, Strada Synchro 90 6-speed 350g and 7-speed 410g, Stelvio and Enduro
  14-32T about 500 / 510g.
- Updated, source_ref -> 190: chains 1376 50 Corsa and 1382 50 Oro (year_to ->
  1992 only), 1388 Anniversario, 1384 CX / CX-S, 1389 America Superleggera (the 50
  America S.L.), 1390 Superleggera SL (50 S.L.), 1387 Racing (50 Racing), 1377 Super
  Racing (years none -> 1992), 8166 Extra 51 (51 Sport) and 8167 Extra 53 (53
  Turismo); freewheels 2200 Synchro 92, 2158 / 2159 America S 1992, 2203 America
  1992 Superleggera (the America Superlight, years left NULL), 2205 Synchro 90-S and
  2207 Synchro 90 (year_to -> 1992); group parts 1716 America crank, 1717 Strada
  crank, 4378 / 4377 / 4376 America / Strada / Enduro rear derailleurs, 2422 / 2423
  America / Strada front derailleurs, 6098 America shifters. Measured weights kept.
- Inserted (1992-1992, UUID source_id, group_id NULL): 8798 Regina Extra 51
  CX-Pista and 8799 Regina Extra 50 Silver (Chains). "Silver BX" 1386 is a
  different name and was left alone.
- Not inserted: the Stelvio group parts, the Strada shifters, the Enduro crank,
  front derailleur and shifters, Regina bottom brackets (there are no Regina BB
  rows) and the Hollow Pin chain (no specification given).
- **Bianchi chain source-gap assumption superseded 2026-11-17:** the five 1987
  "Regina C Record" values were transcription/inference errors, not evidence of a
  Campagnolo-branded chain requiring a source hunt. Original Bianchi PDF p.15 prints
  CX silver for X4 and Corsa silver for Mondiale / Super Leggera / Trofeo / Nuovo Alloro.
  Corrected values/link choices are applied and validated; see the
  [Bianchi table repairs](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#1987-equipment-table-repairs--2026-11-17-applied-and-validated).
- This source pass did not itself settle "Regina Extra Super Corsa 1/2 x 3/32"
  (3 bikes; 1376, "Gran Sport Super Corsa" in c. 1970, was an override choice,
  not a finding of this catalogue).
- Out of scope: spokes and nipples, chain spare links, rivet extractors and
  freewheel removers, the race service case, speed ratio tables.


## XLR8 1194 — technical-reference review, 2026-11-20

**Applied and validated on user approval.** Original1194: title `Regina XLR8 (Shimano-compatible)`, description `Regina XLR8 (Shimano-compatible), Italy`, both dates NULL, source_ref1, source_id71FDC14C-52DA-4F77-9741-4FB83A58EEE0. Zero bike-spec links. Existing source registry has no Sutherland entry.

The [original specimen entry](https://www.velobase.com/Pages/ViewComponent.aspx?ID=71FDC14C-52DA-4F77-9741-4FB83A58EEE0), recovered by direct HTML, calls the model KSH2 and describes an eight-speed aluminium cassette on a special carrier using America cogs, with a B8 threaded outer cog on the shown UG variant and B9/lockring on HG versions. It supplies no dates. KSH2 and the exact eight-speed specimen remain specimen-record statements, not maker-code or production-date proof; no retitle proposed.

[Sutherland's Handbook for Bicycle Mechanics, sixth edition](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=134), PDF134, visually verified, gives an explicit XLR8 adaptor compatibility instruction: aluminium sprockets with special top-cog exceptions; B7 for threaded Dura-Ace bodies, B8 for other threaded Shimano bodies, B9 for Hyperglide with a lockring. PDF3 carries1995 copyright/CIP and PDF4's introduction is signed April1995. This independently supports the system identity and construction, and documents it by1995. A service handbook can describe older equipment; this does not establish1995 retail availability, launch or withdrawal. Keep both DB date bounds NULL; do not encode1995–1995 as a production interval.

Targeted searches checked XLR8/XLR 8/KSH2, cassette/adaptor and1990/1991/1992 combinations. Useful new evidence was the handbook; no dated maker/importer offering or KSH2 packaging crosswalk was recovered. Reopen date sourcing only for a newly available dated maker/dealer sheet, advert, instruction or packaging with a secure model crosswalk, rather than repeating these broad queries. The processed1992 Regina USA catalogue is already inventoried elsewhere here; this review does not claim a new full catalogue reconciliation.

Applied description (196 characters): `Shimano-compatible cassette adaptor for aluminium sprockets, except special top cogs: B7 for threaded Dura-Ace bodies; B8 for other threaded Shimano bodies; B9 for Hyperglide bodies with lockring.` Title/search_text/dates/identity retained. Registered the handbook as source489, technical_reference, label `Sutherland's Handbook for Bicycle Mechanics, 6th edition (1995)`, countryUS, citation PDF134; pointed1194 source_ref to it as the last modifying source. Exact old values above supply restoration; any source deletion requires a full reference check first.

Applied exactly one source insertion and one component description/source update. Exact readback confirms the196-character text, source489 label/type/citation/countryUS, unchanged title/UUID, both date bounds NULL and zero bike links. Identical SQL rerun affected zero rows for both statements. Whole-DB quality remains zero errors/2,067 review findings with unchanged check counts. Description/source are not generator matching inputs, so no mapping regeneration was needed. No title, date, category, group or identity changes; no merge. SQL, handbook download, renders, extracted text and specimen HTML were removed after validation; original source URLs and restoration values remain above.

Live follow-up confirmed that 1194 retains source 489, two unknown date
bounds and zero bike links. The date-only search is off the worklist. The
dated offering or packaging needed to revisit the bounds is recorded above.

## Chain description cleanup — 2026-12-04

Removed the repeated full title and `Italy` prefix from 17 chain descriptions. All specifications, alternative sale names, dimensions and weights are kept. Leading weights moved to the end as `NNN g`; VeloBase "(Actual)" weights now read `measured`. On 1376, 1381, 1382 and 1391 the `Also sold as …` note now follows the specification. Titles, search text, dates, sources and bike links did not change. Bare placeholders **1375** `Regina Extra (center drilled), Italy` and **1378** `Regina Gran Sport, Italy` were left as they are: removing the title would leave only the country, so they need catalogue text first.

The guarded SQL (each update keyed to the exact old description) changed 17 rows, then 0 on replay. Readback matched all 17. The quality report showed 0 errors, the bike-link comparison stayed on its baseline (24855 unchanged; 15 known Huret losses), and tests passed. To restore, guard on the current value and set the previous description:

- **1376** `Regina Extra 50 Corsa, Italy. Also sold as Gran Sport Super Corsa / Extra Black. Standard 1/2 x 3/32 derailleur chain (ISO 082), 5/6-speed; 12.70mm pitch, 2.38mm inside, 8.1mm riveted width, 1000kg, 0.26kg/m; n.7 outer link.`
- **1377** `Regina Extra Super Racing, Italy, 321 grams (Actual),via digital scale. Listed in 1992 as the 50 Super Racing: 7.2mm overall, 0.23kg/m.`
- **1380** `Regina Oro BX, Italy. 50 Oro BX chain with gold plates`
- **1381** `Regina Extra 50 Record, Italy, 390g. Also sold as Record Oro / Gran Sport Super Corsa Oro Drilled Out. 1/2 x 3/32 racing chain; BC riveted bushes, high-quality materials, lightening hole in every outer plate, gold outer plates.`
- **1382** `Regina Extra 50 Oro, Italy, 415g. Also sold as Gran Sport Super Corsa Oro. Undrilled gold outer plates, selected parts, finer finish, BC riveted bushes; 1/2 x 3/32 (ISO 082), 2.38mm inside, 10.6mm overall, 1000kg, 0.26kg/m.`
- **1383** `Regina Record Super Star, Italy, 355 grams`
- **1386** `Regina Extra "Silver BX", Italy. 50 Silver BX chain with silver plates`
- **1387** `Regina Racing, Italy. Listed in 1992 as the 50 Racing: 7.2mm overall, 0.23kg/m.`
- **1388** `Regina Extra 50 Anniversario, Italy. Asymmetric uni-directional chain combining the 50 Racing and CX-S: high-arch inner plate glides up the cogs under pressure; for standard and narrow freewheels, approved by Campagnolo. 7.2mm overall, 0.23kg/m (1992).`
- **1389** `Regina America Superleggera, Italy, 250 grams. The 50 America S.L.: tested to 400kg, nickel plated, low-friction bronze-plated rollers, for road use; 7.2mm overall, 0.19kg/m (1992).`
- **1391** `Regina Extra 50 Titanio, Italy, 250g measured. 1/2 x 3/32 racing chain; titanium plates, other components as 50 Record, with hardened pins; 0.18kg/m. Also sold as Record III Titanium.`
- **8166** `Regina Extra 51, Italy. 1/2 x 1/8 chain (ISO 081) for single freewheels: 12.70mm pitch, 7.75mm rollers, 3.30mm inside, 9.3mm riveted width, 1000kg, 0.29kg/m; n.26 spring-clip link, n.30 offset section. 1992 (51 Sport): 9.1mm, 0.28kg/m.`
- **8167** `Regina Extra 53, Italy. 1/2 x 1/8 chain (ISO 081) for single freewheels, dimensions of the 51: 3.30mm inside, 9.3mm riveted width, 900kg, 0.29kg/m; n.26 spring-clip link, n.30 offset section. Listed in 1992 as the 53 Turismo.`
- **8168** `Regina Extra 54 C, Italy. 1/2 x 3/16 chain (non-ISO) for 4.40mm-tooth single freewheels: 12.70mm pitch, 4.88mm inside, 12.9mm riveted width, 1000kg, 0.43kg/m; n.26 link, n.30 offset section.`
- **8169** `Regina Extra 80 / 81 (block chain), Italy. 1in (25.40mm) pitch bicycle block chain, 3.30 / 4.80mm inside width, 1000kg, 0.21 / 0.25kg/m, in standard 54-pitch strands, n.26 connecting link.`
- **8334** `Regina Extra 50 Record S, Italy. Record chain, nickel-plated and polished for a rustproof finish, 0.23 kg/m; the Record II "S".`
- **8799** `Regina Extra 50 Silver, Italy. 1/2 x 3/32 narrow chain (50 series: 12.70mm pitch, 7.75mm rollers), 8.1mm overall, 0.26kg/m, listed in 1992 with the 50 Corsa and 50 Oro.`

## Freewheel description cleanup — 2026-12-04

Removed the repeated full title and `Italy` prefix from 26 freewheel descriptions, following the [chain batch](#chain-description-cleanup--2026-12-04). Specification text is unchanged. Leading weights moved to the end as `NNN g`, with VeloBase "(Actual)" weights as `measured` and "(avg)" weights as `average measured`. Five weight-only placeholders (2163, 2169, 2176, 2183, 2191) now hold only the weight, and 2206 reads `13-21 cluster, 330 g measured.` Titles, search text, dates, sources and bike links did not change; six rows are linked. The remaining bare `Title, Italy` freewheel placeholders were left for a pass with catalogue text.

The guarded SQL (each update keyed to the exact old description) changed 26 rows, then 0 on replay. Readback matched all 26. The quality report showed 0 errors, the bike-link comparison stayed on its baseline (24855 unchanged; 15 known Huret losses), and tests passed. Previous descriptions for restoration:

- **2158** `Regina Extra America S 1992 (7 speed), Italy, 372 grams (Actual). America 1992: premier freewheel with chrome-plated body, ground ball race and plastic dirt seal; 12 to 34T cogs, 1.8mm thick (2.0mm before); 5, 6, 7 or 8 speed.`
- **2159** `Regina Extra America S 1992 (8 speed), Italy. America 1992: premier freewheel with chrome-plated body, ground ball race and plastic dirt seal; 12 to 34T cogs, 1.8mm thick (2.0mm before); 5, 6, 7 or 8 speed.`
- **2163** `Regina Corsa (6 speed, gold), Italy, 397 grams (Actual)`
- **2167** `Regina Extra Corsa (3 speed), Italy. Racing triple, sprockets interchangeable 14-31T, 2.10mm teeth, 21mm body, 19mm overall: 14-16-18, 15-17-19, 16-18-20 or 17-19-21 (214-268 grams, body 157). Known example stamped "Italy 81".`
- **2169** `Regina CX/CX-S (6 speed), Italy, 413 grams (Actual)`
- **2170** `Regina Extra (1 speed), Italy. Single freewheel, 16-24T, 13mm ring, 15mm body: 00902099 for 51/53 chain (2.90mm teeth, 132-271g) or 00912099 for 54 C (4.40mm teeth, 141-315g); Italian, British or French thread.`
- **2174** `Regina Extra Corsa (5 speed), Italy. For 50 / 50 Oro chain, 2.10mm teeth, 2-notch 21mm body, 24mm overall: 13-21, 14-22, 15-23 or 16-24, 309-393 grams (1978; 316-400 in c. 1970), 355 grams (Actual), body 165.`
- **2175** `Regina Extra Corsa (6 speed), Italy. For 50 / 50 Oro chain, 2.10mm teeth, 2-notch 21mm body, 30mm overall: 13-23, 14-24, 15-25 or 16-26, 387-467 grams (1978; 405-505 in c. 1970), body 165; other 13-31T sprockets to order.`
- **2176** `Regina Extra (7 speed, bronze), Italy, 260 grams (Actual)`
- **2177** `Regina Extra (7 speed, silver), Italy, 328 grams (Actual). Silver 7-speed Regina Extra, late 1980s; seen in 12-21T and 12-24T ranges (merged 2178).`
- **2182** `Regina Extra Oro (5 speed), Italy. The Extra 5-speed in Oro quality: same dimensions, ball tracks ground and sprockets trued one by one for smoothness and minimal side-wobble, gold sprockets, 100% inspected. Threaded cogs. Two-prong or splined remover.`
- **2183** `Regina Extra Record (Ti) (5,6 speed), Italy, 221 grams (avg)`
- **2191** `Regina Gran Sport Corse (4 speed), Italy, 279 grams (Actual)`
- **2194** `Regina Oro (6 speed), Italy, 335 grams. The Extra 6-speed in Oro quality (13-23 to 16-26, 30mm wide): ball tracks ground and sprockets trued one by one for smoothness and minimal side-wobble, gold sprockets. Threaded cogs. Two-prong or splined remover.`
- **2197** `Regina Extra Tripla Sport (3 speed), Italy. 16-18-20, narrow (16mm overall) to replace a single freewheel on a tourist bike; 1/2 x 1/8 or 1/2 x 3/32 chain, 2.10mm teeth, 231 grams (body 152). Only model offered with the splined hub (28mm spanner).`
- **2200** `Regina Synchro 92 (7 speed), Italy. Synchro 1992: evenly spaced cogs with an improved tooth profile for index shifting; 12 to 36T in 5, 6, 7 or 8 speed, road and off-road; Campagnolo-designated freewheel.`
- **2202** `Regina Extra Titanio (5 / 6 speed), Italy, 200 grams (Actual). Steel body with ground ball tracks, titanium sprockets, made to very strict tolerances; 1/2 x 3/32 chain, for high-level racing.`
- **2203** `Regina America 1992 Superleggera (7 speed), Italy, 255 grams. The America Superlight: top competition freewheel for quick indexing action, 114g lighter than other freewheels.`
- **2205** `Regina Synchro 90-S (7 speed), Italy, 400 grams (avg). 1992 groups: Synchro 90S Silver 7-speed 13-14-15-17-19-21-23T about 410g (Strada), 14-16-18-21-24-28-32T about 510g (Stelvio, Enduro); treated steel, zinc-chromium plated sprockets.`
- **2206** `Regina Futura (6 speed, gold), Italy, 330 grams (Actual),With 13-21 cluster`
- **2207** `Regina Synchro 90 (6 speed, silver), Italy, 376.5 grams (avg). 1992 groups: Strada 13-14-15-17-19-21T about 350g; Stelvio and Enduro 14-16-19-23-28-32T about 500g; treated steel, zinc-chromium plated sprockets.`
- **8170** `Regina Extra Corsa (4 speed), Italy. For 50 / 50 Oro chain, 2.10mm teeth, 2-notch 21mm body: 14-20, 15-21, 16-22 or 17-23, 258-325 grams (1978; 265-330 in c. 1970), body 165; other 13-31T sprockets to order.`
- **8171** `Regina Extra (5 speed, scalare), Italy. Close-ratio five-speed, 13-14-15-16-17 (245 grams) or 13-14-15-17-19 (265 grams), on its own 22.7mm body (144 grams bare), 24mm overall, 2.10mm teeth, for 50 / 50 Oro chain.`
- **8335** `Regina Extra (6 speed, scalare), Italy. Close-ratio six-speed on the 22.7mm scalare body (144 grams bare), 30mm overall, 2.10mm teeth, 1/2 x 3/32 chain: 12-17 (267 grams), 12-13-14-15-17-19 (287) or 12-13-14-16-18-20 (308).`
- **8336** `Regina Extra Oro (4 speed), Italy. The Corsa 4-speed in Oro quality for 1/2 x 3/32 chain: ground ball tracks for maximum smoothness, gold sprockets, for high-level racing.`
- **8337** `Regina Extra Titanio Superstar (5 / 6 speed), Italy. Built entirely in titanium except balls, pawls and springs; extremely light, made in very small quantities. 1/2 x 3/32 chain.`

## 1992 group-part description cleanup — 2026-12-04

Removed the repeated full title and `Italy` prefix from the America, Strada and Enduro 1992 crankset, derailleur and shifter descriptions (1716, 1717, 2422, 2423, 4376, 4377, 4378, 6098), using the rules of the [chain](#chain-description-cleanup--2026-12-04) and [freewheel](#freewheel-description-cleanup--2026-12-04) batches. None of these rows has bike links. The guarded SQL changed 8 rows, then 0 on replay. Readback matched, the quality report showed 0 errors, the bike-link comparison stayed on its baseline and tests passed. The only Regina descriptions still repeating the title are the 28 bare `Title, Italy` placeholders, which need catalogue text rather than a prefix cut. Previous descriptions for restoration:

- **1716** `AMERICA 1992 by Regina (Ofmega), Italy, 710 grams. America group chainwheel and crank: one piece in hardened light alloy, anodised aluminium, 42-52T, 170mm, 9/16 x 20F thread.`
- **1717** `Regina Strada 1992 (Ofmega), Italy, 710 grams (Actual). Strada group chainwheel and crank: one piece in hardened light alloy, metallised silver, 42-52T, 170mm.`
- **2422** `Regina America 1992 (by Sachs Huret), Italy. America group front derailleur: forged light alloy, anodised aluminium, 100g with clip (90g braze-on), 16T capacity, parallelogram with profiled inner cage.`
- **2423** `Regina Strada 1992 (Sachs), Italy, 135 grams (Actual). Strada group front derailleur: light alloy, metallised silver, 130g with clip, 16T capacity, parallelogram with profiled inner cage.`
- **4376** `Regina Enduro 1992 (Sachs made), Italy. Enduro group rear derailleur for mountain bikes: light alloy, 360g, 40T capacity, 32T maximum freewheel, three-point chain control, cable saver, balance wheel with chain protector.`
- **4377** `Regina Strada 1992 (Sachs), Italy. Strada group rear derailleur: light alloy, metallised silver, 285g, 28T capacity and maximum freewheel, cable saver, spoke-barrier pulley cage.`
- **4378** `Regina America 1992 (by Sachs), Italy, 229 grams (avg). America group rear derailleur: forged light alloy, anodised aluminium, 230g, 28T capacity and maximum freewheel, three-point chain control.`
- **6098** `Regina America 1992, Italy. America group shifters: forged light alloy, anodised aluminium, right shifter indexed for 6 / 7 speed, left retro-friction, 90g; braze-on bosses (ISO) or 22mm handlebar.`
