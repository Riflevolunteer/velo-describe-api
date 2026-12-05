# Panaracer catalogs processed so far

## Rivendell No.4, 1998 — applied and validated 2026-11-22

Added Pasela 12258 from the retailer's 700x35 and 26x1.25 offerings, source
490; 1998 is retail availability. The Category Pro/Cat 1 listing remains
unassigned because its name and construction do not identify an existing
variant. [Catalogue evidence](cross-catalog-notes.md#rivendell-no4-remaining-components--applied-and-validated-2026-11-22).

## Timbuk II — Raleigh lightweight catalogue 1989 (2026-11-09)

- User-approved bike-fitment evidence pass, not a full Panaracer range catalogue. Added **10973 Panaracer Timbuk II (26 x 2)**, brand 650, Tyres 23, group NULL; UUID `4eb9f4a7-b17f-47aa-aeeb-ace172653a7b`, source_ref **323** (1989 Raleigh catalogue).
- Original scan [printed p.14, Ebykr image p13](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1989-raleigh-lightweight-catalog-p13.webp), from [the catalogue index](https://ebykr.com/library/raleigh-1989-lightweight-catalog/), explicitly lists Panaracer Timbuk II 26 x 2 for Avanti / Appalachian / Ozark. Image p14 is the next printed page, p.15, and is not the evidence page.
- Dates **1989-1989** are attestation only. Description is limited to mountain-bike tyre, 26 x 2 inches. Later reissues exist; do not import their folding bead, weight, casing or other construction details into the original row.
- Linked Raleigh specs **18183 / 18200 / 18217**. Generator entries scoped to these three bikes in 1989. No matching model row existed; no duplicate merge or other Panaracer component change.
- For the Bianchi Smoke and Smoke/Dart Comp fitments, see the later [1991 Grizzly links](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#1991-grizzly-smoke-comp-bead-and-tread-evidence--2026-12-04) and [1993 USA catalogue review](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#1993-us-panaracer-tyre-specifications--2026-12-03).
- Applied SQL: `/private/tmp/tyres-review-2026-11-09.sql` (two component inserts and ten tyre links across brands); original scan saved as `/private/tmp/tyres-raleigh1989-p13.webp`.

## BikePro Smoke Compe and Hardcore comparison — 2026-12-04

BikePro’s archived *Buyer’s Guide*, under **Smoke Compe Kevlar Bead**, lists the standard 26×2.1 Smoke with a Kevlar bead and either skin or black sidewalls. The standard Smoke tread alternates transverse rectangular centre blocks with small boomerang blocks. The separate **Panaracer Smoke Hardcore** entry lists both steel and Kevlar beads and describes bat-shaped centre blocks, alternating between a full block and a split block. Both families therefore had a folding 26×2.1 version. BikePro gives 1991 for the Smoke family introduction. The page itself has no verified publication date. [BikePro Smoke guide](https://web.archive.org/web/20150510054448id_/http://www.bikepro.com/products/tires/pana_smoke.html).

The photographed factory carton reads **Smoke Classic Compe 26×2.10**. The tread photo shows the rectangular and boomerang pattern in BikePro’s standard Smoke entry. The carton and tread corroborate the naming and construction. The specimen’s production year and original bike fitment are unknown. Both 1991 Bianchi Grizzly specs now link to the existing standard Smoke family **11368**, which includes folding and steel beads. [Factory carton](https://www.pedalpedlar.co.uk/cdn/shop/files/D-TY-F10C-Panaracer-Smoke-Classic-Compe-Kevlar-Black-NOS-NIB-Classic-26-x-2.1Inch-MTB-Folding-Tyre1_1200x.jpg) · [Tread photograph](https://www.pedalpedlar.co.uk/cdn/shop/files/D-TY-F10C-Panaracer-Smoke-Classic-Compe-Kevlar-Black-NOS-NIB-Classic-26-x-2.1Inch-MTB-Folding-Tyre6_1200x.jpg) · [Bianchi fitment review](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#1991-grizzly-smoke-comp-bead-and-tread-evidence--2026-12-04).

BikePro’s separate **Mountain Bike Tires** price list offers standard **Smoke Comp Kevlar** and **Dart Comp Tire**, both 26×2.1 with Kevlar beads, alongside separately named Hard-Core Comp entries. The list gives 26×2.2 for Smoke Hard-Core, while the detailed Smoke guide and 1995 Gekko list give 26×2.1. Use the range names and tread descriptions to distinguish the families. Neither BikePro page lists the 700×45C Smoke. [BikePro tyre price list](https://web.archive.org/web/20221005id_/http://www.bikepro.com/ad_copy/tire_tube.html).

## Gekko Hardcore and Spike tyre listings — 2026-12-03

Gekko Mountain Cycles, Mannheim, identifies its German catalogue as 1995. The standalone tyre price list on printed p. 32 (PDF p. 29) gives position, construction and average weight. [Dated cover](https://www.mtb-kataloge.de/Bikekataloge/PDF/Gekko/Gekko95.pdf#page=1) · [Tyre list](https://www.mtb-kataloge.de/Bikekataloge/PDF/Gekko/Gekko95.pdf#page=29).

| Panaracer tyre | Position | Folding version | Wire version |
|---|---|---|---|
| Smoke Hardcore 2.1 | Rear | Comp, 530 g | 750 g |
| Dart Hardcore 2.1 | Front | Comp, 530 g | 750 g |
| Spike 1.95 | Front | Kevlar, 620 g | |
| Spike 2.0 | Rear | Kevlar, 600 g | |

The 1994 Breezer catalogue names Hardcore in 26×2.10 with Kevlar beads and places Dart on the front and Smoke on the rear. This corroborates the folding configuration a year before Gekko. Use 1995 for the documented wire-bead option. [Breezer Beamer](https://www.mtb-kataloge.de/Bikekataloge/PDF/Breezer/1994.pdf#page=7) · [Breezer Jet Stream](https://www.mtb-kataloge.de/Bikekataloge/PDF/Breezer/1994.pdf#page=8).

Public component searches returned **11368** Smoke and **11369** Dart as the plain 26×2.1 models, with 1997 Classic specifications. The Gekko list identifies Hardcore by name, position, construction and different weights. The earlier Panasonic `Smoke-Dart-HC` wording already appears in the evidence history for the plain rows. Review that wording and its existing mappings before proposing row boundaries or link changes. Bianchi's Comp and Comp Kevlar fitments need their own cross-reference to Hardcore. [1993 US Bianchi fitment evidence](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#1993-us-panaracer-tyre-specifications--2026-12-03).

The Spike listings match the sizes and positions of **11442** front and **11443** rear. Public API readback shows 1997–1997 and the 1997 USA brochure as the source for both rows. Use 1995 as the earlier retail attestation for the Kevlar versions. Keep the 1995 weights distinct from the 1997 USA brochure's 640 g front and 680 g rear folding specifications. The review was read-only.

**Applied and validated, 2026-12-03.** A visual check confirmed the cover, *Der Katalog 1995*, with the Gekko Mannheim imprint. Printed p. 32 lists `Panaracer Spike Rear 2.0 Kevlar` as *Falt-Hinterradreifen*, 600 g, and `Panaracer Spike Front 1.95 Kevlar` as *Falt-Vorderradreifen*, 620 g. Registered the catalogue as source **617**: `catalogue`, label `Gekko Mountain Cycles catalogue (1995)`, country DE, with the PDF URL and page locator as the citation. **11442** and **11443** changed from 1997–1997 to 1995–1997 and from source 433 to 617. The descriptions now date the brochure weights to 1997 and add the Gekko Kevlar weights.

| Row | Previous description (source 433) | Applied description (source 617) |
| --- | --- | --- |
| 11442 | `Front mud tyre with pointed, mud-shedding tread and hard-rubber compound. 26 x 1.95, 46 mm wide; steel/folding bead versions weigh 730/640 g.` | `… 26 x 1.95, 46 mm wide; 1997 steel/folding bead versions weigh 730/640 g. Gekko listed the Kevlar folding version at 620 g in 1995.` (204 characters) |
| 11443 | `Rear mud tyre with pointed, mud-shedding tread and hard-rubber compound. 26 x 2.0, 47 mm wide; steel/folding bead versions weigh 770/680 g.` | `… 26 x 2.0, 47 mm wide; 1997 steel/folding bead versions weigh 770/680 g. Gekko listed the Kevlar folding version at 600 g in 1995.` (202 characters) |

The source insert was guarded by label, and the updates by ID, title and the 1997 start. The first load affected one source and two components, and replay affected zero rows. Titles, search text and the 1997 end are unchanged. No bike spec, CSV value or generator override references Spike, so the earlier start cannot create links. The generator comparison across 118 catalogues was unchanged, with zero gains or changes and the 15 pre-existing Huret losses. The quality report found zero errors and the baseline 1,978 review findings, neither involving these rows. The Panaracer near-pair report found zero pairs. To reverse, restore 1997, source 433 and the previous descriptions. Remove source 617 only after confirming that it has no other references.

### Smoke and Dart Hardcore rows — applied and validated 2026-12-03

The 1994 Breezer range prints `Tires Panaracer Smoke (r), Dart (f), 26"x2.1" HardCore with Kevlar beads` on the Beamer, PDF p. 7. Its back page reads `© Copyright 1993, InterJet, Inc.`, so the range was printed in 1993 for the 1994 models. Breezer is not registered as a source; the evidence is recorded here. Gekko 1995, source 617, printed p. 32, lists Smoke and Dart Hardcore 2.1 separately as rear and front. Each comes as a Comp folding version at 530 g and a wire version at 750 g. 1993 Panasonic DE, source 426, prints `SMOKE DART/SMOKE` with the body text `Smoke-Dart-HC`. The user selected treating that printed pair as a family attestation, so **11368** Smoke and **11369** Dart keep their dates and descriptions. Hardcore starts at the 1994 range.

Inserted **12929** `Panaracer Smoke Hardcore (26 x 2.1)` and **12930** `Panaracer Dart Hardcore (26 x 2.1)`. Both copy 11368's brand 650 and Tyres category 23, with group NULL, years 1994–1995, source 617, UUID `source_id` and generated search text. The descriptions give the position, pairing and both Gekko configurations. Each insert was guarded by brand, category and title. The first load inserted two rows, replay affected zero and readback matched every field. No bike spec names Hardcore. The null overrides preserved the unlinked Bianchi Comp cells during this load, and the generator comparison across 118 catalogues was unchanged. The later BikePro comparison above documents the Grizzly link update. The Panaracer group, near-pair and parenthetical reports showed no pair involving the new rows. The quality report found zero errors and 1,977 review findings, and all 14 test suites passed. To reverse, delete 12929/12930 after confirming they have no bike-spec or override references.

### Kuwahara Dart HC fitments — 2026-12-05

The table key is headed `Spezifikationen 1993`. The Badger III Suspension and Marten II Suspension columns on PDF p. 21 specify `Vorne: Dart HC` and `Hinten: Smoke 26 x 2,10 schwarz`. Oncilla III Suspension, Maragay III and Carbo-Titan repeat that distinction on p. 22. This is a 1993 bike-fitment attestation of the HC front name. The measurements in those table cells follow the rear Smoke entry, and the cells omit bead construction. The compiled *Bicycling* Apex test entry supplies a 26×2.1 Dart HC front on a separate build, but the index gives only the collection's 1991–93 span. The precise date and configuration of an early part listing are still worth checking against **12930**. The rear wording supplies no Hardcore identification for **12929**. [Kuwahara table key, PDF p. 20](https://kuwahara-family.brieger.blog/wp-content/uploads/2022/11/Kuwahara-Katalog-1993.pdf#page=20) · [Kuwahara MTB specifications, PDF pp. 21–22](https://kuwahara-family.brieger.blog/wp-content/uploads/2022/11/Kuwahara-Katalog-1993.pdf#page=21) · [*Bicycling* Apex test specifications](https://www.jimlangley.net/bicycle_spec/92_93/apex.html).

### Smoke and Dart construction and retail evidence — 2026-12-05

The Badger III and Maragay III model pages specify the size 26×2.10 for the Dart front and Smoke rear. This resolves the size layout in the earlier table review. The Badger III photo shows a blue-on-red front label with a circular mark at its end. An original National Tire carton reads `Smoke Dart`, `Front Only` and `26 x 2.1 Hard Condition`; the accompanying folding tyre bears `Compe` and a label of similar design. The carton provides the expanded Hard Condition name. The catalogue scan leaves the finer sidewall lettering and compound unresolved, and the carton has no verified year. The 1993 Kuwahara listing therefore leaves the exact relationship to **12930** open. [Kuwahara Badger III, PDF p. 7](https://kuwahara-family.brieger.blog/wp-content/uploads/2022/11/Kuwahara-Katalog-1993.pdf#page=7) · [Maragay III, PDF p. 10](https://kuwahara-family.brieger.blog/wp-content/uploads/2022/11/Kuwahara-Katalog-1993.pdf#page=10) · [Factory carton photograph](https://images.squarespace-cdn.com/content/v1/5a1d27a212abd9cbfe39e7f9/7e50ede0-fda4-4acd-ab33-27a3a51f62c1/DSC05610.jpg).

The archived text of the M-Bike clearance ad on printed p. 35 of the June 1998 *Mountain Bike Action Hungary* lists `Smoke Dart 26x2.1` separately from two `Hard Core Dart` 26×2.1 entries, in the boxed folding Kevlar section. It also gives Smoke Dart SC its own lines. The different names and prices establish separate retail offerings in that ad. The wording limits the offer to stock on hand. Keep the 1994–95 documentary range for **12930** with the June 1998 clearance as a dated retail note. The publisher archive did not serve the issue page during this review. [June 1998 issue, p. 35](https://www.scribd.com/document/546503977/MBAH61-v06n06-Junius-1998) · [1995 Gekko tyre list](https://www.mtb-kataloge.de/Bikekataloge/PDF/Gekko/Gekko95.pdf#page=29).

The 1992 Diamond Back table explicitly names the 26×2.10 Smoke Compe Kevlar on Axis Pro. The catalogue lists plain Smoke at the same size on the adjacent Axis and Apex. This independently confirms the early bead evidence on the 1991 US Bianchi Grizzly. The 1993 Bianchi Super Grizzly and Grizzly give a Kevlar bead for the standard Smoke/Dart Comp pair. [Diamond Back p. 34](https://www.rideandrepair.co.uk/Retrobike/DiamondBack92_Catalogue_RB.pdf#page=34) · [1991 Bianchi Grizzly, PDF p. 17](https://www.bikecatalogs.com/download/2798#page=17) · [1993 Bianchi tyre evidence](../../../ingest-bike-specs/references/known-catalogs/bianchi.md#smoke-and-dart-split--2026-12-05).

**Applied and validated on approval, 2026-12-05.** The guarded transaction changed three descriptions and replay affected zero rows. Readback verified the exact values below and their unchanged titles, dates, source IDs, search text and bike-link counts (7, 4 and 0 respectively). The public component-detail API returned all three exact descriptions. The comparison across 118 catalogues and 24,874 specs returned the 15 baseline differences. The database integrity report found zero errors.

| Record | Previous description | Applied description |
| --- | --- | --- |
| **11368** | `Rear MTB tyre, 26 x 2.1; black skinwall in early fitment evidence. Listed as Smoke Classic in 1997: steel/folding bead 660/570 g, 49 mm wide. Earlier bead and weight specifications are unverified.` | `Rear MTB tyre, 26 x 2.1. Early fitment evidence shows black skinwall. Bianchi (1991) and Diamond Back (1992) list a Kevlar-bead Comp version. Smoke Classic in 1997: steel/folding bead 660/570 g, 49 mm wide.` |
| **11369** | `Front MTB tyre, 26 x 2.1. Listed as Dart Classic in 1997: steel/folding bead 650/560 g, 50 mm wide. Earlier bead and weight specifications are unverified.` | `Front MTB tyre, 26 x 2.1. Bianchi lists Kevlar-bead Dart Comp in 1993. A folding Compe carton reads Smoke Dart Hard Condition. Dart Classic in 1997: steel/folding bead 650/560 g, 50 mm wide.` |
| **12930** | `Front MTB tyre, 26 x 2.1, sold with the Smoke Hardcore rear. Folding Comp version with Kevlar bead 530 g; wire-bead version 750 g.` | `Front MTB tyre, 26 x 2.1, paired with Smoke Hardcore. Gekko lists folding Comp (Kevlar, 530 g) and wire bead (750 g) in 1995. M-Bike advertised folding Hard Core Dart in a June 1998 clearance.` |

To reverse, restore the previous descriptions only where the same row identities, dates, sources and exact applied text still match.

### Smoke 700C source follow-up — 2026-12-05

Diamond Back's 1992 Overdrive portrait has a separately captioned tyre-and-rim inset. The catalogue names and pictures the 700×45C Smoke, with the rim beside it, as original equipment. The *Rivendell Reader* Atlantis article confirms the nominal size and mentions recent discontinuation. It lists a price for the Atlantis frame and a build kit. MOMBAT lists a 700×45 Smoke on its 1995 Mountain Goat Route 66 specimen. The evidence establishes the tyre's identity and supports a focused search for a replacement-part listing or standalone technical source. Live readback found no 700×45C Smoke record. [Diamond Back p. 25](https://www.rideandrepair.co.uk/Retrobike/DiamondBack92_Catalogue_RB.pdf#page=25) · [Rivendell Reader no. 18, p. 12](https://notfine.com/rivreader/RR18.pdf#page=12) · [MOMBAT specimen](https://mombatbicycles.com/MOMBAT/Bikes/1995_Mountain_Goat_Route66.html).

## Panaracer USA tyre and rim brochure (1997) — applied and validated 2026-11-17

- Source: [manufacturer brochure, two scan sheets](https://bikalog.org/api/view/Panaracer/1999/panaracer99.pdf). Archive path says 1999, but sheet 1 prints copyright **1997 National Tire Co.**, Panaracer USA / National Tire addresses and **For 1997** sponsorship copy. USA edition with a Polish distributor stamp. No printed model part numbers. Sheet/panel references below describe the scan layout, since individual folded panels have no page numbers.
- All product panels read visually; small specification tables checked from full-resolution crops. Covers, sponsorship, BFC/ASB technology and terrain-selection panels supply context; GreenLite polyurethane / Super butyl inner tubes are out of scope because the DB has no inner-tube category. No complete earlier manufacturer printing compared: this pass cannot establish range additions or withdrawals.
- **User-approved and applied:** new catalogue source **433**, Panaracer/Rims category association (brand 650/category 16), **11 component inserts (11436–11446) and 3 updates (10222 / 11368 / 11369)**. Existing Tyres association is category 23. New identities are 1997–1997 attestations, group NULL. No bike-spec writes or generator edits.

| Category | Printed identity / existing row | Catalogue specifications | Sheet/panel | Applied action |
|---|---|---|---|---|
| Tyres | Mach-SK | Semi-knob, ASB, 26×1.95, 47 mm; steel/folding 650/570 g | 1 right, third panel | Added 11436 |
| Tyres | Mach-SS | Semi-slick/file tread, ASB, 26×1.95, 47 mm; steel/folding 630/550 g | 1 right, third panel | Added 11437 |
| Tyres | DusterPro front | BFC/carbon black, ASB; 26×2.1/50 mm 630/550 g or 26×1.95/47 mm 600/520 g, steel/folding | 1 bottom left | Added 11438 |
| Tyres | DusterPro rear | Same printed sizes/weights, distinct rear tread | 1 bottom left | Added 11439 |
| Tyres | DusterPro DH front | BFC, blue polyester casing protector, 26×2.20/53 mm, steel bead, 880 g | 2 top right | Added 11440 |
| Tyres | DusterPro DH rear | Same printed dimensions/weight, separately labelled rear | 2 top right | Added 11441 |
| Tyres | Dart Classic (front), **11369** | 26×2.1/50 mm; steel/folding 650/560 g | 2 second panel left | Enrich existing Dart; year_to 1993→1997 |
| Tyres | Smoke Classic (rear), **11368** | 26×2.1/49 mm; steel/folding 660/570 g | 2 second panel left | Enrich existing Smoke; year_to 1994→1997 |
| Tyres | Spike front | Hard-rubber mud tread, 26×1.95/46 mm; steel/folding 730/640 g | 2 second panel right | Added 11442 |
| Tyres | Spike rear | Hard-rubber mud tread, 26×2.0/47 mm; steel/folding 770/680 g | 2 second panel right | Added 11443 |
| Tyres | Category Pro, **10222** | BFC black centre/blue shoulders, Aramid-backed Tornado casing; steel/folding: 700×20C 245/200 g, 700×23C 260/215 g, 26×7/8 230/185 g | 2 third panel left | year_from 1999→1997; enrich the existing steel-bead row with steel figures only |
| Tyres | Category Elite | Nylon casing, dual-compound black centre/red shoulders, steel bead; 700×20C 250 g, 700×23C 270 g, 26×7/8 220 g | 2 bottom left | Added 11444, separate from Elite K |
| Rims | XC Shield | 26×1.5–2.1, 32h aluminium, 480 g, printed widths 23.0/16.2 mm; ASB elastomer over outer wall/flanges | 2 bottom right | Added 11445 |
| Rims | DH Shield | 26×1.5–2.2, 32h aluminium, 590 g, printed widths 35.5/21.5 mm; disc-specific/no braking sidewall, ASB elastomer | 2 bottom right | Added 11446 |

### Reconciliation and identity limits

- Live Panaracer/title/alias search found no Mach, DusterPro, Spike or Shield counterparts. New rows aggregate sizes and bead options within the printed model; independently printed front/rear identities remain separate, including those with identical weights. No merge/deletion proposed.
- **Smoke/Dart continuation is supported by explicit manufacturer wording**, not name alone: the panel calls them the originals and says both remain available, at the same 26×2.1 size as 11368/11369. Extend those model families to 1997 rather than insert competing Classic rows. Their new descriptions explicitly qualify the bead/weight/width figures as **1997**; no earlier construction is inferred. The history mentions Smoke in 1990 and Dart in 1992, but does not establish those years for the exact configuration represented by the fitment rows: retain year_from **1991 / 1993**.
- The existing source-353 **10222 Category Pro** is explicitly steel bead, 700×20C, 245 g: exact printed match. Retain its steel-bead scope and existing 1999 end. Do not assign the 1997 folding specifications to **10224 Category Pro Comp**, whose later title and 245 g folding description need their own source review. Keep **10539 Category One (1996)** separate, as already reviewed in cross-catalog notes; this brochure confirms the Category Pro name by 1997, not an alias or merge.
- New steel-bead Category Elite is distinct from **10223 Category Elite K**, a folding Kevlar-bead 1999 identity (184 g). **11370 Smoke Lite Comp (26×1.9)** also remains separate. No tyre descriptions receive inferred reissue specifications.
- This 1997 brochure supported no new bike links at the time of review. See the later BikePro comparison above for the 1991 Grizzly links and the standard 26×2.1 Comp comparison for 1993 Bianchi specs **1623 / 1640 / 1657 / 1674**. **1759 / 1776** are 700C Project 7/5 bikes, while this brochure lists only 26-inch Smoke/Dart. Cannonball Express, older tubulars and bare 1980s sizes are not identified here. Existing **20167** (1994 Cinelli Argento Vivo→11368) remains intact.

### Applied updates and validation

Old values retained for review/restoration (titles do not change):

| ID | Old years/source | Old description |
|---|---|---|
| 10222 | 1999–1999 / 353 | Compound with BFC system and Aramid structure; tread: herringbone; 700x20c; steel bead wire; 245g |
| 11368 | 1991–1994 / 424 | Mountain-bike tyre, 26 x 2.1, black skinwall. Panasonic MC Cat / Comp 1991, MC Pro / Cat 1992; paired with the Dart in 1993. 1994 from Cinelli Argento Vivo fitment. |
| 11369 | 1993–1993 / 426 | Mountain-bike tyre, 26 x 2.1, sold with the Smoke as "Dart/Smoke" ("Smoke-Dart-HC") on 1993 Panasonic MTBs; front/rear use not printed. |

- SQL used source-label and source-UUID/title insert guards, exact old-value update guards, generated search text for inserts and descriptions ≤196 characters. Retitles, merges, later year_from moves and bike-spec changes: none. Actual first-load affected counts matched the proposal: one source, one category association, 11 inserts, three updates. **Rerun: zero affected rows for every INSERT/UPDATE.**
- Readback asserted all 14 components' descriptions, year ranges and source 433; new rows' titles, category, brand, NULL group, UUIDs and generated search text also matched. Source country US and unique source label verified; Panaracer has exactly Tyres/Rims associations. Existing Cinelli spec 20167 still links 11368.
- Live pre-change duplicate report: zero Panaracer groups. Post-load report: exactly three configuration pairs, **11438/11439**, **11440/11441**, **11442/11443**, kept separate because the manufacturer labels front/rear products independently. Zero merge candidates; near-name report zero pairs. Steel Elite **11444** remains separate from Elite K **10223**. Do not merge these distinctions based on similar descriptions.
- Read-only simulation with the shared generator over **96 loaded catalogues / 21,196 specs**: **no changed generated mappings or findings** after overlaying all proposed components. Existing generator/live drift of 15 lost mappings is identical before/after and outside this proposal; it is not caused by Panaracer. The 1997-only additions provide catalogue coverage rather than immediate link gains.
- Actual post-load shared-generator/live comparison reproduced the baseline exactly across **96 loaded catalogues / 21,196 specs** (21,181 unchanged and the same 15 pre-existing drift findings). No new, lost or changed mapping introduced by this load; zero new links. Earlier Comp/Kevlar and 700C Smoke gaps remain open as described above.
- Source URLs, complete inventory, old values and applied IDs are retained here. Task SQL, transcriptions, validation snapshots/scripts and downloaded scan/renders were removed after field readback, mapping checks and zero-change rerun; this record does not depend on a temporary review file.
