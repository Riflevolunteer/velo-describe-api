# Wolber catalogs processed so far

DB brand: Wolber (brand 522). Tyres are category 23; the brand also has Super Champion rims,
saddles and a wheelset from the velobase crawl (not touched).

## Wolber Bicycle Tyres - Tubulars catalogue (Apr 1978) (Reminiscence Part 54, 7 pages)

- `data_source` 235, label "Wolber Bicycle Tyres - Tubulars catalogue (Apr 1978)". Source:
  http://cyclotourist.web.fc2.com/special_54.html (`Image/special/special54/wolber78_01l.jpg` ..
  `07l.jpg`, 800 x 1131; the `m` versions are 480 px; fetch with `curl -L`). English, imprint
  "SIRAS 6015 B 04.78"; page 7 is a French duplicate of the tubular pages (a few weights differ
  by 5-10 g: International / Special Course 275 g, Performance 210 g, Competition 230 g, Cross
  section 25 mm). Liberty is "available from September 1978".
- Contents: four tubular types (round vulcanised: Route Renforce Noir 370 g, Junior Butyl 330 g,
  International 270 g, Cross 290 g, Cross Super 370 g, Special Course 270 g; flat-moulded
  vulcanised: Touriste Renforce 360 g, Club Strada 330 g, Team Corsa 270 g, Training Cross 290 g,
  Leader 270 g; mixed: Neo-Pro 250 g; hand-made: Performance 220 g, Competition 240 g, Piste
  180 g), the tubeless-type Liberty (270 g), Wolber rim cement and repair kit, wired-on High
  Pressure W.20 / W.25 / W.28 and Super Randonneur 650 x 35B, and unnamed nylon-casing sports
  tyres (700 x 25C, 700 x 28C, 650 x 35B; no row).
- Updated (11 rows, all velobase, `source_ref` 1 -> 235): 6919 Junior, 6909 Club Strada, 6917
  International, 6914 Cross Super, 6923 Neo Pro (1978-80, catalogue 250 g, measured 264 g
  kept), 6927 Piste, 6921 Liberty, 6947 W20 (1976 -> 1976-78), 6948 W25, 6949 W28 (1970 ->
  1970-78), 6941 Super Randonneur. Undated rows set to 1978-1978.
- New (9 rows, 1978-1978, ids 9021-9029): Route Renforce Noir, Touriste Renforce,
  Team Corsa, Cross, Training Cross, Special Course, Leader, Performance, Competition.
- Kept apart on purpose (different names): 6913 Cross Extra (1978-80, 290 g) vs the new Cross,
  6920 Leader 80 vs Leader, 6910 Competition Slick vs Competition, 6942 Super-Corsa vs Team Corsa.
- Bike links: none. The unlinked Raleigh Wolber specs are 1974 "Transalpino tubulars", 1983
  "300g tubular", 1984 "Rallye" and bare "tubulars"; none names a model in this catalogue.


## Mel Pinto Imports parts catalog, 1970 to 1975 (p. 60), `data_source` 272

See the full entry in [suntour.md](suntour.md). Super Champion page: added
9581 Super Champion 302, Professional (410 g, 36 holes, 1970-1975, binder
range). 300, 301, 58 and 60 matched 5185, 5177 / 5180, 5178 and 5179
unchanged.

## Wolber tubulars, tyres and rims brochure, c. 1981 (Equus Bicycle Info Project, 3 PDFs), `data_source` 273

- Source: https://equusbicycle.com/bike/wolbersuperchampion/index.html
  (`pdf/wolbersuperchamp - 0001..0003.pdf`: covers and "Historic Account",
  tubulars and tyres, rims and cement). English export brochure, undated. It
  names Gentleman 81 and says Wolber has made Super Champion and Record rims
  at Soissons "since 1979", so c. 1981 or later; Equus says "circa 1980's". No
  upper bound, so **no year moved**: Corsa 80, Leader 80, Strada 80, Cross 28
  and W23 Invulnerable stay at 1984 (Kitching, `data_source` 261).
- Contents: 24 tubulars (hand-made, Soie silk, vulcanised round / flat, mixed,
  tubeless), 12 wired-on / BMX / moped tyres, 10 Super Champion rims (Mixte,
  Performance, Arc en Ciel, Tourmalet, Record du Monde, Record, Prestige,
  Speciale Competition, Model 58, Gentleman 81), rim cement and tubeless
  repair kit (out of scope, as is the Punch moped tyre).
- New (12 rows, 1981-1981, ids 9582-9593): Performance Soie 220 g, Competition
  Soie 220 g, Piste Soie 190 g, W 333, Junior Tubeless, 700 x 25C Tandem, 700
  x 22C Super Rallye, 650 x 32B Super Randonneur (425 g; the 650 x 35B row
  6941 stays), BMX 20 x 2.125 Super Cross, Super Champion Tourmalet,
  Prestige, Speciale Competition.
- Rewritten and retagged to 273 (descriptions only, years unchanged): 6911
  Corsa 80, 6920 Leader 80, 6932 Record 18 Piste, 6933 Record Route, 6912
  Criterium, 6931 Rallye 23 (700x22C), 6943 Tandem, 5188 Record, 5178 Mod. 58.
- Edition differences, existing `source_ref` kept and the brochure's figures named
  inline: 5186 Mixte (530 g here, 520 g Kitching 1984), 5187 Performance (305 g,
  265 g Palo Alto), 5180 Arc en Ciel (345 g, 330 g), 5189 Record du Monde
  (330 g, 20 mm; 310 g and 19.5 mm in 1981/82), 6917 International and 6914
  Cross Super, 6921 Liberty, 6927 Piste, 9029 Competition. Not appended
  (would pass 255 characters): 9024 Cross (355 g, 26 mm here against 290 g in
  1978: a different tyre), 9026 Special Course (280 g here, 270 / 275 g),
  9028 Performance (215 g, 22.7 mm here).
- Merged: 6934 "Wolber Record Route 18" (RD tyre, 1980-84, bare, `source_ref`
  261, source_id `6934` row title "Wolber Record Route 18") into 6933 "Wolber
  Record Route" (now 1980-84); same 18.5 mm / 185 g tubular. No bike links or
  overrides pointed at 6934.
- Merged (2026-10-26, follow-up): 5215 "Wolber Super Champion Gentleman 81"
  (Wolber brand, velobase, 1970-80, 495 g Spec 27x1 1/4", source_id
  `73FE6455-9E25-49CD-AB73-C14481A4EC87`) into 5184 "Super Champion Gentleman
  81" (now `source_ref` 273, description from the brochure's five weights).
  No bike links or overrides. Years of 5184 left at 1970-80 against the "81" in
  the name (undated brochure; 1981-1981 is the obvious move if wanted).
- Merged (2026-10-26, follow-up): 5221 "Wolber Super Champion Modele 58"
  (Wolber brand, velobase, 1979-80, 565 g Spec 27x1 1/4", source_id
  `BB3DF84A-54CC-47DE-B576-AC7112F98838`) into 5178 "Super Champion Mod. 58"
  (1960-84, already carries the four sizes and weights). 5221 had no bike
  links or overrides; 5178's one link and override stand. Invulnerable 84 (6918) shows as plain "Invulnerable" here
  (280 g, 21.5 mm).

## Model 58 inside width and 1988 availability — 2026-12-03

[Bike Nashbar Spring 1988, p. 64](https://drive.google.com/file/d/1a93988JbJO2Sn9v8pOBZB5U4Z4plTAdh/view#page=64),
source 422, names the Wolber Type 58 clincher, stock `WO-SCC`. The rim
listing specifies satin anodized, 36 holes and 27-inch only. The table gives
520 g and identifies 17 mm as **inside width**. The drawing shows one hollow
cell on each side, matching the named Model 58 profile in the
[Wolber maker folder, p. 3](https://ebykr.com/library/wolber-tubulars-tires-rims-folder/)
(source 273) and the earlier Bikecology and Palo Alto listings. The
[1984 Palo Alto table, printed p. 18](https://velobase.com/CatalogScans/Palo%20Alto%20Shop%20Catalogs/palo_alto_1984.pdf#page=20)
also gives 520 g for 27 × 1¼ and 505 g for 700C, both 36 holes. The maker's
22.8 × 13.6 mm section dimensions are overall width × height. See the
[earlier profile crosswalk](cross-catalog-notes.md#palo-alto-clincher-identities--2026-11-22-applied-and-validated).

[Holdsworthy 1981, folio 31](https://ebykr.com/wp-content/uploads/2026/11/ebykr-holdsworth-1981-aids-catalog-p17-scaled.webp)
names Model 58 H.P. and lists a nominal 22.5 mm width, consistent with the
maker's overall width. It lists 480 g and offers 27-inch and 700C, with 40
holes offered in 27-inch. [Holdsworthy 1976, folio 68](https://ebykr.com/wp-content/uploads/2026/11/ebykr-holdsworth-1976-aids-catalog-p47-scaled.webp)
offers a hollow, high-polish, ferruled and serrated Super Champion HP rim at
16 oz and 17 mm. Its artwork and text give neither the model code nor the
diameter. Model 58 is the strongest candidate, and Nashbar's inside width
explains how the two width figures could describe the same profile. The
measurement convention, diameter and exact 1976 retail configuration still
need a contemporary cross-reference before assigning the 16 oz claim to 5178.

**1982 Holdsworth build table, checked 2026-12-07.** The original scan lists
Model 58 H.P. in 700C for the Avanti and in 27-inch for both the Mistral and
Lady Mistral. The same table names a 700C Gentleman H.P. for the Elan. This
confirms Holdsworth used both Model 58 diameters and distinguished the
Gentleman by name. The older 1976 catalogue supplies an uncoded
17 mm, 16 oz listing. Keep that figure as a 1976 retail observation pending
a coded page from that edition. Live readback confirmed Model 58 record 5178
already documents both diameters and the separate Gentleman records 5183 and
5184. [1982 catalogue, bicycle data table, PDF p. 3](https://nkilgariff.com/Holdsworth%20Model%20Catalogs/Holdsworth%20Catalogue%201982.PDF#page=3) · [1976 Aids, folio 68](https://ebykr.com/library/holdsworth-1976-aids-catalog/#p47).

**Applied and validated on user approval, 2026-12-03.** Updated **5178**
from 1960–1985 to 1960–1988 for Nashbar's retail attestation and moved the
latest source from 295 (1985 Zeus catalogue, [spread 8](https://www.equusbicycle.com/bike/zeus/zeus85/pdf/zeuscatalog1985%20-%200008.pdf#page=1))
to 422. A fresh inspection of Nashbar p. 64 confirmed the stock code and
rim chart values.

- Previous description: `Standard-width high-pressure clincher, 22.8 x 13.6 mm, 36H (40-48H polished in 650B/700C/27 x 1 1/4). Wolber: 485 g (600A), 525 g (650B), 555 g (700C), 565 g (27 x 1 1/4). Palo Alto 1976: serrated; 480 g (700C, Presta), 495 g (27 x 1 1/4, Schrader).`
- Applied description: `High-pressure clincher, 22.8×13.6 mm overall, 36H (40–48H polished: 650B/700C/27×1¼). Wolber: 600A 485g, 650B 525g, 700C 555g, 27×1¼ 565g. Palo Alto 1976 serrated: 700C Presta 480g, 27×1¼ Schrader 495g. Nashbar 1988: 27-inch, 17 mm inside width, 520g.`

The update affected one row. Exact readback confirmed the 251-character
description, dates and source. Replay affected zero rows. To reverse, verify
the applied values before restoring the previous description, end year 1985
and source 295. The Super Champion near-duplicate check found zero pairs.
The quality report returned zero errors and the baseline 1,978 review
findings. Across 24,866 bike specs the generator comparison returned the
same 15 pre-existing lost proposals, with zero gained or changed mappings.

The sole live bike link, spec **12413**, is the 1984 UK Peugeot PH 10 L
Criterium. The brochure specification is `Super Champion Model 58, 23 mm`
and the bike generator maps that value to 5178. The 23 mm nominal width is
consistent with the maker's 22.8 mm overall width. [1984 UK Peugeot brochure specifications, image 39](https://bikeboompeugeot.com/Brochures%20UK/Peugeot%201984%20UK%20Brochure/Peugeot%201984%20UK%20Brochure.htm)

## Super Champion Alpine 700C rim advertisement — 2026-12-01

Added rim **12926**, Wolber Super Champion Alpine, 700C, for the
configuration with the plain Alpine decal. The standalone bare-rim
advertisement identifies a 700C (622 mm) clincher and shows the dark
eyeleted rim. The record uses advertisement source **607** and component
load key `94e9aaa4-2a3d-47c3-9cdc-629083f684e0`. The original 1987 Miyata
912 photo matches the decal, supports the 1987 attestation and identifies
the rim for spec **22183**. The advertisement specifies 36 holes.
The Miyata photo leaves the drilling unspecified.
[Bare-rim advertisement](https://www.sl-sport-equipments.com/gb/pr/5915-wolber-super-champion-alpine-700-rim-19-mm-36-holes-aluminium.html)
· [Miyata evidence and validation](../../../ingest-bike-specs/references/known-catalogs/miyata.md#912-original-part-photo-follow-up--2026-12-01).

Legacy wheelset **6988** uses the T430 Alpine name. The standalone
T430 rim listing shows explicit T430 and Chrome Magnesium markings.
The decal configurations differ. The relationship between the two
extrusions remains open. The Wolber duplicate reports returned no
candidates involving 12926. [T430 advertisement](https://www.velosaloon.com/products/new-wolber-t430-alpine-clincher-single-rim-700c-622mm-with-32-holes-from-the-1980s-nos)

## March 1991 Bottecchia fitments

Page 3 lists the TX Profil rim on Team 92 (spec 27307). Component 5226, Wolber TX Profil Aero, previously appeared under the shorter TX Profil title. Its recorded range extends from 1988–1988 to 1988–1991 and its source changes from 472 to 629. [Catalogue and verification](../../../ingest-bike-specs/references/known-catalogs/bottecchia.md#italian-catalogue-march-1991--the-professional-bike).
