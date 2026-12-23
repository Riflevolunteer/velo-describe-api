# Motobecane catalogs processed so far

Sedis identity follow-up2026-11-21: the
[validated1402→8765 reconciliation](../../../ingest-component-catalog/references/known-catalogs/sedis.md#sedisport-duplicate-and-fitment-reconciliation--2026-11-21-applied-and-validated)
supersedes earlier plain-versus-Delta rationales in these ingestion notes.
Delta denotes shared pin treatment; it does not distinguish another ordinary
Sedisport model. Existing named Motobecane/MBK links to8765 remain unchanged;
nickel finish does not establish Pro. Historical link selections below do not
imply that the retired1402 is still a separate component.


## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited all live Motobécane and MBK specs (1973–91). Every link has the
correct category. The 1988 MBK date flags are period fitments a year either
side of maker-dated rows. Maker mismatches are aliases: Pellet and Wolber for
Super Champion, Laprade/CTP for SR, Aris for Sachs Huret, Ideale for Tron &
Berthet, Hélicosport for Helicomatic and Weinmann 913 for Alesa. Changes:

- **1981 Grand Record shifters 24195** `Brazed downtube shifters` → `Shimano
  SL-6210 600EX brazed downtube shifters` (link 6150 unchanged). The bike is
  600EX throughout, and the 1981 load records the brazed-shifter crosswalk.
  The earlier generic-wording pass missed this value.
- **1981 Grand Touring 24142 and Jubile Sport 24184** `CTP6 seat post, …`:
  NULL → 5861, the only CT-P6 row. The same models link CTP6 to it in
  1979–80 and 1982–86. Super Mirage 24121 `CTP6 steel` stays text, since
  CT-P6 is an alloy post.
- **1974 3756 and 1975 3941 Grand Record** `NORMANDY LUXE COMPETITION` hubs:
  3388 gold label → NULL. User's call, applying the c. 1976 review's finding
  that the bare name does not identify gold versus red label. This supersedes
  the 1974 "road bikes took the high-flange gold" judgement and clears two
  date flags. The generator's Grand Record null now spans 1974–76.
- The 1979–83 `CTP5` posts stay unlinked under the Miyata 912 CT-P5 hold
  (5857 and 5858 overlap in 1980–82).

Validation: the guarded SQL changed 5 rows and its rerun changed 0. The
regenerated 1974, 1975 and 1981 US SQL reloaded with 0 changes. The
comparison matched baseline, and the integrity report had 0 errors with the
two Grand Record date flags cleared. All 14 tests passed.

## MBK generic linked wording — named, applied 2026-11-30

c.1991 MBK table values with no maker or model now name their part. The
links and evidence are those in the c.1991 fitment table above. 10 specs
changed:
- Trainer and Mirage cassettes → `Shimano CS-HG50 / CS-HG70 7-speed 13-23T`.
- Super Sprint cranks → `SunTour RT CW-RT00 …`.
- Sprint freewheel → `Shimano Tourney MF-Z012 6-speed 14-24T`.
- Trainer and Mirage pedals → `Shimano 300 EX / RX 100 PD-A550 with toe
  clips`.

No links changed. Group-named values (300 EX, RX 100, New 600 EX) and named
models were left as printed. The generator carries them in
`MBK_NAMED_FITMENTS`.

## Generic linked wording — named or unlinked, applied 2026-11-30

Rule: a linked spec must name its part. 12 specs changed: 7 named and 5
unlinked. The generator reproduces them through `MOTOBECANE_NAMED_FITMENTS`,
and the generator/live comparison is unchanged from its baseline.

- **Named:**
  - 1978 Team Champion `CAMPAGNOLO drilled levers with gum hoods` →
    `Campagnolo Super Record 4062 …` (231, the reviewed pre-1983 4062).
  - 1985 Grand Record `Forged alloy levers` → `Campagnolo Triomphe …` (233,
    explicit full Triomphe group).
  - 1974–76 Le Champion and Team Champion `CAMPAGNOLO seat post` →
    `Campagnolo Record 1044 seat post` (5749). These bikes have Nuovo Record
    groups, not Super Record, so the 1974 Super Record 4051 does not apply.
    The same group test supports the 1974–80 Raleigh and other Record-group
    1044 posts.
- **Unlinked, ambiguous:**
  - 1974–76 `SUN TOUR down tube ratchet shifter(s)` (Grand Touring, Tandem):
    PDL-M 8056 and hooded PDL-S 8055 both fit.
  - 1975–76 Team Champion stem `CINELLI GIRO D'ITALIA`: the bar name does not
    identify the stem, which could be the 1A 6487 or the early 1R 6492. The
    generator key is nulled.
- Other flagged values already name the part (Rigida 13/20, CTP6, SP100BL,
  Triomphe, Helico Sport, Campagnolo 4030) and were left as printed.

## C477 Super Record Athena hubs and seatpost — 2026-12-19

On bike 1527 (source 498), the C477 column identifies Athena quick-release hubs, a seven-speed 13–21T cluster and an Athena alloy seatpost with a saddle clamp. MBK uses the same row heading, *roue libre*, across the range. The model photograph shows the installed wheel and a silver post. The sprockets cover the hub interface, and the post marking is unreadable. The HPF geometry page gives a 406 mm chainstay length for the competition models. This measurement cannot establish rear hub spacing. [MBK C477 portrait](https://i.servimg.com/u/f19/16/02/76/63/catalo13.png) · [Equipment table, C477 column](https://i.servimg.com/u/f19/16/02/76/63/catalo21.png) · [HPF geometry page](https://i.servimg.com/u/f19/16/02/76/63/catalo12.png).

- **Hubs, 26454 → 3236.** Component 3236 is the D300 set with D031 front and D032 threaded rear. The January 1991 Athena table offers both standard seven-speed hubs (126.5 or 130 mm rear) and seven-speed cassette hubs (130 or 135 mm). Neither gear count nor quick release identifies the set. The nearby FH-00AT record 3237 is an eight-speed rear. Spec 26453 already retains the printed gear range with a NULL link. [January 1991 Athena group and table, scan 3](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1991-p03.webp).
- **Seatpost, 26458 → 5736.** Campagnolo’s 1988 Athena group list specifies the 180 mm C0R2 with the 130 mm C0R2-S as an option. Its January 1991 table again gives 180 and 130 mm and pictures two posts without part numbers. The live ranges for the shared C0R2 record (5742) and SP-10AT v2 (5736) overlap in 1990–91. Neither the group name nor the exposed length on the MBK portrait distinguishes them. [April 1988 Athena parts list, scan 9](https://ebykr.com/wp-content/uploads/2026/12/ebykr-campagnolo-athena-brochure-april-1988-p09.webp) · [January 1991 Athena plate](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1991-p03.webp).

The Super Record name also appears on other builds. A restored Cromor example has Shimano wheels. A Columbus SL owner listing specifies Mavic 500 hubs with Wolber rims. The forum comparison reproduces the same MBK portrait and table. The search found no independent C477 dealer sheet, advert or magazine test identifying the interface or post revision. A C477 wheel assembly number, a published view of the rear mounting, or a legible seatpost code on that build would reopen the respective identification. [Cromor restoration](https://cyclodonia.wordpress.com/2015/09/02/un-mbk-super-record-pour-les-grands-deniveles/) · [Columbus SL specimen](https://www.pedalroom.com/bike/mbk-super-record-33560) · [Catalogue comparison](https://www.velovintageagogo.com/t14772-mbk-super-record-columbus-sl).

Cleared component 3236 from hub spec 26454 and component 5736 from seatpost spec 26458. Both generator overrides are scoped to the 1991 C477 Super Record. The guarded update affected two rows and replay affected zero. Database readback confirmed source 498 on both rows. The bike detail API returned both original labels and values with NULL component IDs. Across 127 catalogues and 25,947 specs, the generator comparison reproduced the baseline findings exactly. The integrity check returned zero errors. This supersedes the earlier recommendation to retain these two links.

## MBK Course c.1991 — applied and validated, 2026-11-20

Applied after user approval: source **498**, bikes **1517–1528**,
192 specs and 37 component links. CSV `bike_specs/1991_mbk_spec.csv`.
Applied SQL removed after validation.
Source label `MBK Course catalogue (c.1991)`, country NULL. Explicit MBK brand14
retained, separate from Motobecane. Pre-load check found no MBK bikes from1990 onward.

Recovered all12 images from [bastini's 14 May 2019 post](https://www.velovintageagogo.com/t11952-catalogue-mbk-gamme-course-1991).
Original URLs: `https://i.servimg.com/u/f19/16/02/76/63/catalo10.png` through
`catalo21.png`. Retained unchanged under `bike_specs/sources/mbk_course_c1991/`,
alongside TobecOnline attachments6571–6574 (`6571.jpg`–`6574.jpg`). All12 pages
visually checked for date/imprint and source identity; full table21 transcribed
and model descriptions cross-checked independently. Shared covers and allthree
Tobec spreads match in layout, photos, prose and model codes. Table21 and the
Mirage/MiragePro page17 are additional usable evidence. Pages11/12 describe
HPF/geometry,14 racing photos; no extra complete builds inferred.

Dating remains qualified: neither complete cover/back/imprint nor interiors
print a publication year. TdF1990 caption is only a lower bound. The2019 post
and2024 Tobec heading attribute1991; they are not contemporary dated references.
No matching dated imprint or period model list found in targeted code/year
searches. The club's1991MBK.pdf is mopeds, excluded. Live source 498 retains
the c.1991 attribution and gives the TdF1990 lower bound in its citation.
The date review is complete; revisit only for a new original imprint or contemporary
C977/C477/C387/C227 model list. French language/publisher addresses alone are
not used to assign a country here.

Corrections superseding the earlier prose-only assessment: C137/C147/C147D
say Sachs2500, not3500. C977 names Croce d'Aune transmission; C477 Athena.
Mirage/MiragePro paragraph positions are reversed in page17: table21 explicitly
assigns C227 Mirage threeCrMo/RX100 and C387 MiragePro allCrMo/1055. Preserve
these code-based table assignments, not nearest-portrait paragraph placement.
This is corroborated by the forum's2020 inversion comment. No photo-derived
component identities or neighbouring-year equipment copied.

12 road/mixte bikes: C117 Sprint, C127/C127D SuperSprint, C137 Leader,
C147/C147D SuperLeader, C207/C207D Trainer, C227 Mirage, C387 MiragePro,
C477 SuperRecord and C977 RecordMax. All in scope. Explicit D sizes split;
C147D has28/38/48T and12–28T versus standard30/40/50T and14–28T. Store all16
printed table rows, splitting plural derailleurs front/rear; sizes are bike
fields with no inferred units. No colours/weights/chain/levers/shifters inferred.
Rush 'tubulaires' describes rim construction, not tyre type; only RecordMax
explicitly prints Hutchinson tubular tyres. Freewheel header retained literally;
Shimano cluster mechanisms are not identified by hub matching.

Loaded 12 bikes, 16 existing labels, 192 specs and 37 validated links. Supported specific codes:
1055 FD2467/RD4455/crank1782/headset3086/hubs3527/pedals3955;
300EX FD2520/RD4510/crank1830/brakes1001 (two Trainers);
RX100 FD2531/RD4532/crank1838/brakes1007/hubs3579/pedals3977;
Athena FD2281/RD4092/crank1479/brakes558/headset2952/hubs3236/pedals3690/post5736;
Croce FD2288/RD4112/crank1489/brakes567/headset7028/hubs3251/post5742;
Mavic transcribed as 190 BF→5049 (190FB maker code), Open4CD→5097. The later
review below reads the printed code as 190 BE. Conventional1055 pedals selected
from explicit toe clips; no SPD inference. Seven-speed Athena freewheel build
uses D3003236, not eight-speed cassette hub3237. No component/date changes performed.
Other holds are in link-decisions.md, notably Criterium stems6425 end1980.

Validation:12 unique titles, maximum CSV field62characters. Generator syntax,
allproposed link categories/dates and table/model assignments reviewed. Full
before/after comparison of24,287 loaded specs has identical scope/summary/findings
(15 pre-existing lost mappings); only timestamps and new unloaded CSV entry
differ. Root bike-update.sql restored. Original source images/CSV retained;
disposable transcription, downloads, scripts and comparison output removed.
Post-load readback confirmed source498 on every bike/spec, NULL country,
12 expected model identities and192 specs/37 links. Each bike has16 specs;
links by model: C117/C127/C127D/C137/C147/C147D zero; C207/C207D four each;
C227 six; C387 seven; C477 nine; C977 seven. No duplicate bikes/specs,
dangling links or linked date conflicts. All192 generator/live mappings
unchanged with zero missing/ambiguous identities. All479 SQL statements reran
with zero rows affected. Existing brand14/all16 labels reused with no order
changes. Applied SQL and validation output removed after verification.

## MBK Course c.1991 catalogue-wide link review — 2026-11-29

**Approved, applied and validated 2026-11-29.** Compared all 192 specs on 12 bikes
from source **498** with the back-cover table and the model portraits.
The 22 approved links bring the catalogue from 38 to 60 linked specs.
All bikes and specs retain source 498. The user declined the three
proposed component additions.
The edition remains attributed c.1991. Use the table's explicit model
codes on the reversed Mirage/Mirage Pro text layout.
[Back-cover table](https://i.servimg.com/u/f19/16/02/76/63/catalo21.png),
[catalogue scans](https://www.velovintageagogo.com/t11952-catalogue-mbk-gamme-course-1991).

### Six supported links applied

| Bikes and specs | Target | Evidence |
| --- | --- | --- |
| C127 and C127D Super Sprint, front **26315/26331**, rear **26316/26332** | **12293** SunTour FD-RT00-SSH and **12292** RD-RT00-SSB/SSZ | Both portrait captions specify 12 indexed speeds and the MBK table says SunTour RT. SunTour 1991 p.23 pictures the six-speed RT build and prints these two derailleurs. The later 1992 RT01 package is seven-speed. The existing rear row covers both bracket options. |
| C207 and C207D Trainer, pedals **26388/26404** | **3977** Shimano PD-A550 | MBK names 300 EX with toe clips, and the Trainer page identifies the complete transmission. Shimano's European 1991 manual p.44 specifies PD-A550 with toe clips in the 300EX group, the same pedal model as RX100. |

[MBK Super Sprint portraits](https://i.servimg.com/u/f19/16/02/76/63/catalo19.png),
[SunTour 1991, printed p.23](https://sscycleworks.com/galleries/bike-museum/SunTour-91-catalog-compressed.pdf#page=25),
[SunTour 1992, RT](https://ebykr.com/library/suntour-catalog-1992/),
[Shimano 1991, p.44](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_44.html).

### Sixteen provisional links applied

| Bikes and specs | Candidate | Evidence and limits |
| --- | --- | --- |
| C117 Sprint **26299/26300/26293** | **7608** FD-TY20, **7606** RD-TY20 family and **7209** MF-Z012 | MBK specifies Tourney, a double and six-speed 14–24T. The c.1991 Tourney manual p.76 pairs FD-TY20 and RD-TY20 and lists exactly that six-speed MF-Z012 range. The short rear cage and dark circular end pivots in the portrait are consistent. The model stamps and freewheel body are unreadable. |
| C127/C127D **26307/26323** | **8011** SunTour/SR CW-RT00 | MBK lists 42–52T alloy 170 mm cranks. Both portraits have a silver five-arm crank with dark rings consistent with SunTour's p.23 RT group photograph, which specifies that combination. The MBK table omits the maker and model. |
| C147D Super Leader rear **26380** | **4405** Sachs ARIS Classic 2500 long cage | MBK specifies a Sachs 2500 21-speed build. The visibly long cage, silver body and dark lower knuckle match the Sachs Classic 2500 ATB illustration and reference specimen. C137's cage looks more compact and no equally clear C147 fitment is shown. Keep those two rear specs open. |
| C207/C207D and C227 headsets **26383/26399/26415** | **7569** Shimano HP-R500 | MBK names Shimano and gives 300EX or RX100 equipment. Shimano lists HP-R500 for both groups on pp.40/44. Thread and shell dimensions remain open. |
| C207/C207D clusters **26389/26405** | **1195** Shimano CS-HG50, group I | MBK specifies seven-speed 13–23T and Shimano alloy QR hubs. The 300EX chart lists this exact range for CS-HG50 and pairs it with FH-HG50. The MBK chart gives only the range and does not establish individual sprockets. |
| C227/C387 clusters **26421/26437** | **7567** Shimano CS-HG70, group I | Both use seven-speed 13–23T with the corresponding Shimano RX100 or 1055 QR hub and SIS group. Shimano lists the same CS-HG70 I cluster for both. The live hub records accept UG/HG, so the catalogue group is the basis for a provisional cassette identification. |
| C477 Super Record Turbo saddle **26457** | **5508** Selle Italia Turbo | MBK prints Turbo and the portrait shows a Turbo-shaped black saddle with MBK branding. The model family fits. The scan does not establish cover material or a suffix. |
| C977 Record Max pedal **26468** | **3703** Campagnolo Croce d'Aune B620 pedal family | Table names Croce d'Aune with toe clips. The photo shows the matching aero platform/clip outline. Campagnolo prints B620-L alloy, B620-A steel and B620-R Multi-Size clip options. Updated the existing record to identify the family, retaining the B620-A reference specimen. The clip material is unresolved. |
| C977 saddle **26473** | **5514** Selle Italia Turbo Gel family | The portrait shows Turbo and Gel marks and a conspicuous recessed yellow shell that matches the reference Turbo Gel specimen's construction. The MBK entry prints Astral, and the reference specimen has different trim. Keep the full MBK wording and the component's existing dates. |

**2026-12-06 follow-up.** Restored the printed gear count and tooth range and cleared all four provisional cassette links. [Catalogue evidence and validation](cross-catalog-notes.md#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06).

The four provisional Shimano cassette links use the existing Cassette
label **48** and the printed `Roue libre` raw label. The old label was
**36**, Freewheel, with raw label `Freewheel`. Unassigned clusters retain
their Freewheel entries. The two
Trainer hub leads are FH-HG50 **3572** rear and HB-RM50-F **7573** front
from p.44. MBK stores a single Hubs spec. Revisit under the existing
position-specific hub work instead of assigning the rear-only ID to both.
[Shimano 1991, pp.37](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_37.html),
[40](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_40.html),
[44](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_44.html)
and [76](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_76.html),
[Sachs ATB brochure, PDF p.11](https://www.mtb-kataloge.de/sonstiges/Sachs.pdf#page=11),
[Classic 2500 specimen](https://velobase.com/CompImages/RDerailleur/83A53198-8556-415C-9D0C-152635B6A277.jpeg),
[MBK C147D and C207](https://i.servimg.com/u/f19/16/02/76/63/catalo18.png),
[C477 portrait](https://i.servimg.com/u/f19/16/02/76/63/catalo13.png),
[C977 portrait](https://i.servimg.com/u/f19/16/02/76/63/catalo15.png),
[Campagnolo Croce d’Aune parts](https://ebykr.com/library/campagnolo-croce-daune-brochure-1988/),
[Turbo Gel shell](https://velobase.com/CompImages/Saddles/15FE0ABC-ACF7-409A-90BF-B872DEF99247.jpeg).

### Three model records declined

On approval the user excluded these additions. The fourteen catalogue
specs remain unlinked, with their original text.

| Proposed component | Specs | Evidence |
| --- | --- | --- |
| MBK New Carrera saddle | **26297/26313/26329/26345/26361/26377/26393/26409/26425/26441** | The table names it on ten models, and MBK saddle graphics are visible on several corresponding portraits. Owner documentation attributes an MBK-logo example to Selle Italia. Record the catalogue-backed MBK branding, with maker unverified until a maker mark or parts listing corroborates it. MBK has a bike-brand row, but no component-brand row. |
| Rigida Rush 700C rim | **26391/26407/26423** | MBK names alloy, anodised, eyeletted Rush rims on both Trainers and the Mirage. Sutherland's 700C spoke table independently names the Rigida alloy Rush 13-622 with single eyelets. The French `tubulaires` describes the hollow section, consistent with clincher tyres in the MBK table. Do not copy data from the 630 mm Rush there. |
| Rigida SHC 500 tubular rim | **26471** | C977 table prints SHC 500, the portrait shows Rigida branding, and the build explicitly specifies tubular tyres. The existing specimen **5164** is physically labelled **SHC 5 Cera+**. The SHC 500 reference specimen carries the full 500 designation. Keep the records separate and leave MBK's spoke count and other dimensions open. |

[Sutherland's sixth edition, 700C spoke table](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf),
[SHC 5 Cera+ specimen](https://velobase.com/CompImages/Rims/FA038F5B-6450-4E1E-AF35-9EC298B30858.jpeg),
[SHC 500 specimen photos](https://www.velosaloon.com/products/nos-rigida-shc-500-tubular-rims-700c-622-mm-with-32-holes-from-the-1980s),
[New Carrera owner photo and attribution](https://www.velovintageagogo.com/t11909-mbk-hpf-1990-couleurs-team-chazal).

### Existing links and remaining specs

- **C387 Mirage Pro rim 26439.** An enlarged reading of the table shows
  `190 BE`. Corrected the stored `190 BF` transcription in the live row
  and the maintained CSV. Kept 5049
  as a provisional crosswalk to Mavic's independently documented 190FB
  (700C, bright anodised and eyeletted). The VeloBase title is corroborated
  by Mavic's 90/91 trade catalogue. The MBK portrait decal is too small to
  settle the printed BE identification independently.
- **C207/C207D cranks 26387/26403.** MBK clearly shows 40/52T Biopace.
  The current 1830 represents FC-A300-BP, shown as 42/52T in its maker
  description. Shimano's 1991 EU 300EX table instead names FC-A400-BP,
  also 42/52T. Keep the existing mapping provisional until a coded MBK
  crank or signed OEM list resolves the two models and the chainring pair.
- **C117 and both Super Sprints.** Polygon side-pull gives no AF-500
  code. The Sakae Sprint crank has several 42/52T candidates. SunTour
  p.23 lists a black six-speed FW-AL10-K6 for RT, but MBK supplies no
  maker code and existing K6R record 11040 lists different combinations.
  Leave both Super Sprint clusters open along with the generic brakes,
  cockpit, hubs, tyre and pedal entries.
- **C137 and both C147s.** Preserve the double/triple and 14–28/12–28
  distinctions. The shared Sachs 2500/1500 ATB front **12449** is a
  triple; its clamp and cage details are unresolved on C147/C147D and
  it cannot identify C137's double fitment. The other Sachs rears,
  clusters and cranks need a coded assembly or clearer portrait.
- **C207/C207D, C227, C387 and C477.** The remaining generic cockpit and
  tyre cells do not name exact models. The 700×20 U-profile description
  fits a later Hutchinson listing, but its maker is absent from MBK and
  the older HP22 is a different size. The 700×20 Kevlar wording is
  also broad. The three Criterium stems stay open: the label matches
  6425, but the portrait cannot establish its exact clamp or ACRT
  code. Do not use a stem name to identify the separate anatomic bars.
- **C477 and C977.** Preserve the supported Campagnolo links, including
  the C977 Delta and its earlier short-cage seven-speed drivetrain.
  Campagnolo's 1991 catalogue lists both standard and cassette
  configurations, and MBK gives no maker or code for the 13–21T
  blocks. Keep those and the generic Hutchinson tubulars unlinked.
  Leave frame, fork and other purely descriptive values as catalogue text.

[Mavic 90/91 catalogue evidence](../../../ingest-component-catalog/references/known-catalogs/mavic.md#mavic-trade-catalogue-9091-1990--disraeligearscouk-data_source-id-121),
[3ttt Criterium evidence](../../../ingest-component-catalog/references/known-catalogs/3ttt.md#cca-catalogue-crosswalk--2026-11-28),
[Campagnolo 1991 catalogue](https://ebykr.com/library/campagnolo-catalog-1991/).

### Application and validation

- The 58-statement transaction updated exactly 23 spec rows in place,
  including the 22 previously NULL links and rim text correction. The
  four cassette classifications are among those 22. The same transaction
  updated title, description and search text on component 3703. It added
  zero database records. The generator scopes the mappings to the MBK
  bikes and classifies the four OEM clusters as cassettes for this CSV.
- Exact readback verified all 192 specs, including their original IDs and
  provenance, and 60 component links. Both the transaction and the
  504-statement standard regeneration changed zero permanent rows on
  replay. Comparison across 118 catalogues and 24,865 specs retained
  the same 15 unrelated findings. All 14 test files passed.
- Integrity checks found zero errors and one expected date review on
  **26473 → 5514**. The provisional Turbo Gel link falls outside the
  component's recorded 1980–1990 range, which was preserved.
- Component **3703** was `Campagnolo B620-A, Croce d' Aune`, search text
  `Campagnolo B620-A Croce d' Aune`. The prior description was
  `Campagnolo B620-A, Croce d' Aune, Italy Croce brochure (Mar 1988):
  B620-L alloy clips standard, B620-A steel clips, B620-R Multi-Size
  clips. DPC88: B620-LM (B625-LM/B626-LM).`. Its replacement identifies
  the B620 family and keeps the clip variants and reference specimen.
  All component dates and provenance fields remain as recorded. To
  restore the prior data, guard on the new values, clear the 22
  links, restore four old labels and raw headings, restore rim text in
  the row and CSV, and restore 3703's prior fields and generator mappings.

## 1989 Programm ’89 Mirage 8 sheet — applied and validated, 2026-11-20

Applied after user approval: bike **1507**, source **496**, 20 specs and three
component links. This advances the recovered 1989
leaf described below; other programme leaves remain missing. Source originals
remain under `bike_specs/sources/motobecane_mbk_1987_1990/1989_motobecane/`.
CSV: `bike_specs/1989_motobecane_spec.csv`. Applied SQL removed after validation.

Rechecked [ElliRadler post1049 / 4814861](https://www.rennrad-news.de/forum/threads/les-aventures-de-motob%C3%89cane.119041/post-4814861),
3 October 2020: explicitly introduces the 1989 catalogue and attaches cover
843312, binding843313 and Mirage sheet843314 in the same post. Maintained cover
visibly prints Programm ’89. This supports the sheet's 1989 association; the
sheet has no independent date. German language alone does not establish a
country; country remains NULL. The pre-load live baseline had Motobecane
through 1986 plus separate MBK 1986/87 and 1988 loads, no 1989 source/bike.

Adult drop-bar sports/touring EC185 Mirage 8 is in scope despite mudguards and
lights. Translated the complete table into English; separated frame/fork,
bar/stem, brake/lever and rim/spoke/hub values. Single50T crank plus eight rear
sprockets means no front-derailleur spec. Preserve original sizes56/59/63 with
units unspecified, white-grey Surf decoration, no inferred weight. Printed
MILLARD CX500 typo normalized to Maillard; INEXTERNAL frame construction kept.
The Zahnkranz value is retained under Freewheel without asserting attachment
type. No components inferred from photos or other models.

Loaded one bike, 20 existing labels, 20 specs, three validated component links:
Weinmann570→1129 (existing base-model mapping), MaillardCX500→10986 (existing
CX500/CXC500 identity precedent), HutchinsonHP22→10972 (700C wheels explicitly
printed, unlike unresolved27-inch cases). All dates/categories fit1989.
Remaining values stay text: SakaeCAC single50T does not establish a complete
code and loaded CAC rows are1982-only; Huret-Rival SDS8/8/handlebar index lever
lack a unique maker-code crosswalk; Rigida1320 700C9895 then ended1987; it was extended to1989 and EC185 linked on 2026-12-03 ([Rigida audit](cross-catalog-notes.md#rigida--ava-rim-fitment-audit--2026-12-03-two-corrections-applied)). Generic Atom
hubs, alloy post/stem, saddle, bars/headset/levers and uncoded13–32T cluster
remain unlinked. No component creation, date change or merge performed.

Generator syntax, SQL summary and schema labels checked. All24,127 loaded
spec proposals unchanged before/after (15 pre-existing lost mappings); only
comparison timestamps and the new unloaded CSV entry differ. Root
bike-update.sql restored. Disposable transcription/script/HTML/comparison files
removed. Post-load readback confirmed bike 1507/source 496, NULL country,
20 specs and three links, correct source on every spec, zero duplicate specs,
dangling links or date conflicts. Scoped generator/live comparison verified
all 20 mappings unchanged, with no missing or ambiguous identities. All 87
SQL statements reran with zero rows affected. Existing brand and all labels
reused; component rows unchanged. Applied SQL and validation output removed;
maintained original photographs and CSV retained.

## France Course-Training, c. 1984–85 — loaded and validated 2026-11-18

- Source **461**, `Motobecane France Course-Training catalogue (c. 1984-85)`, country **FR**. [User-supplied12-page scan](https://www.bikecatalogs.com/download/3792), original archive `http://bulgier.net/pics/bike/Catalogs/Motobecane/84_or_85_French_market/`. Prior dating review below remains valid: no printed publication year; Stephen Roche's1984Tour deRomandie win on p.2 establishes1984or later, without a firm upper bound. French dealer network/Paris/Pantin addresses p.12 establish market. **1985 is only the provisional database/filename grouping year**, not an imprint or manufacture-year claim; source label and complete224-character citation retain c.1984–85 and this qualification. No component dates changed using this undated source. Separate from the six-page1985general catalogue/source460 and the1984GB edition/source429.
- User explicitly authorized loading despite the uncertainty. Maintained CSV `bike_specs/1985_motobecane_fr_spec.csv`: **17 complete models** — Spécial Pro, C551, C441, C331, C231, C221, C150, C150DA, BC121, BC111, D21, DM21, BD10, BM10, TT21, CT2, CTM2. Tables pp.10–11 independently transcribed, all portraits pp.4–9 reviewed. Code spacing normalized in titles; no duplicate identities. MBK/RéseauMotobécane co-branding retained in source evidence, with existing Motobecane bike brand used as requested.
- All17 are in scope. D21 is explicitly demi-course with drop bars/derailleurs despite fenders/rack/lights; DM21 explicitly its ladies/mixte counterpart. CT2 explicitly cyclotourisme/load touring and CTM2 its table mixte counterpart. BD10/BM10 table equipment (course/dropHelvesia bars, derailleur doubles,700x28C) supports adult road/mixte classification; BC111 table likewise road. TT21 is explicitly tandem; SpécialPro is a complete custom-built bicycle, not a frameset. No city/junior exclusions. Weights and colour names are unprinted and remainNULL on every bike; photographed paint was not turned into colour options. Frame heights retained as printed bare numbers, without an inferred unit; SpécialPro retains surmesures.
- Applied **717 statements**: source461, bikes **1427–1443**, specs **24874–25165**, **292 specs /52 links across19 existing identities**,22 existing labels reused. Preflight found no matching source/coded bike models. Existing brands/labels, bike/spec rows and component rows unchanged. No component insertions/merges/date corrections. All cells fit255 characters; citation224 characters stored in full.
- Supported mappings: Stronglight103 **1877**,107 double **1883** (two-chainring portrait, not107triple1884); Nervar3020 **10981**,2023triple **10982**,2010/2011 **10984**. These named identities fit provisional1985; this is not independent evidence proving the catalogue year or earlier component introductions. Explicit SimplexSJA222 braze-on **2575**;13 HuretClub fronts **2379**. Weinmann405 **1117**, explicit SuperCarrera400 **1168**; Maillard700 pedals **3827**, RA500 **10985**, SR100BL **3922**. Helicosport rear-hub identity **3387** on eight named descriptions, including frontAtom/rearHelicosport compound hub text; five-speed Helico does not imply a six-speed cluster. Sedisport/plain and NKnickel **8765**, with no Delta treatment invented. LapradeSRCTP5 **5857** versus explicitly SRCTP5E **11316** remain different codes. SuperChampionArc-en-Ciel **5180**, Rigida1320 **9895** where associated tyres explicitly700C, MichelinElan **6834**.
- Five unsupported automatic matches suppressed: unqualified StronglightA9 cannot choose France/Spidel locknut during the approximate1984–85 interval; generic CourseDural does not identify Philippe354; generic SimplexSLJ post does not identify the1975SLJ3639; unqualified MavicSSC is not the1986base row; unqualified tandem HuretChallenger front does not identify1973–77hinged-clamp2388. Other ambiguous identities remain text; see [link decisions](../link-decisions.md#motobecane-france-course-training-c198485-reviewed-2026-11-18).
- Source distinctions preserved: C331 table GammaColumbus versus prose3CrMoColumbus999 retained together; C221 table2040 versus prose3Motolite retained together. C231 is described as C221's triple version, but its explicit WeinmannS571 table rim was not replaced by the paired C221 Rigida caption. TT21 rim table prints AR on both lines (chrome700C and chromeeyeletted); both rear labels retained without inventing a front assignment. CT2/CTM2 rim text literally650½B, tyres650x35B; neither was silently converted. TT21 frontcantilever and compound rearalloy+drum contain no makers, so no Mafac/Weinmann/Atom identities borrowed from other tandems. Its TAProfessionnel front/rear chainwheel wording remains literal rather than selecting a standard double/triple crank variant.
- Portrait enrichments retain exact page evidence in CatalogPage: C551103squaretaper170mm and SJA222braze-on; C441SRCTP5E26.6x180/integralclamp, Reynolds28x19 blades; BC121Nervar2010mattechrome and28x19 drop-shoulder fork. D21 lighting/stainless fenders/chromed rack+dynamo, DM21stem-quill shifters, CT2dural fenders/rack/alloy dual-control levers and C150/C150DAprofiled binder/mini clips captured. C551 rear explicitlySR610-SP in both table/portrait, not silently corrected toSX610. SpécialProSLJpost/6600aero descriptions remain without guessed versions. No shifter, lever maker, geometry, weight or colour inferred where unprinted.
- Duplicate reports: no candidate involving selected Nervar/Sakae IDs; Stronglight107double1883 versus107triple1884 is a retained configuration difference, with the double supported by the SpécialPro portrait. No new component rows or identity mutations introduce duplicate candidates. CT-P5 versus CT-P5E kept distinct by explicit codes and manufacturer descriptions.
- Validation: all106 prior catalogue CSVs generated before and all107 afterward; every previous SQL statement unchanged. Generator syntax, existing quality-link decision tests and whitespace checks pass. All717 statements rerun with zero rows affected. Direct readback matches all292 specs by model, canonical/raw label, value, component including NULL and source; all17 categories/year/sizes/NULLweights/NULLcolours match. SourceFR, approximate label and full224-character citation read back exactly. Independent generator/live comparison292 unchanged, zero gained/lost/changed/missing/ambiguous. Zero duplicate specs or date conflicts with provisional1985, zero whole-DB structural errors and no review findings on inserted bikes/specs/source. No claim that every linked part proves availability in1984 was made.
- Source URLs/pages and maintained CSV preserve transcription/evidence. Temporary PDF, page renders/crops, agent transcriptions, helpers, duplicate reports, SQL and validation outputs removed after readback and zero-change rerun. Existing Motobecane TODO still concerns1984-edition comparison and other missing editions; no completed3792load task remains.


### Front and rear hub pilot — 2026-12-01

The Course-Training specification table on pp. 10–11 names an Atom front and a Hélicosport rear for D21, DM21, CT2 and CTM2. The original `Hubs` rows had the combined value `Front Atom; rear Helicosport` and linked to the rear hub **3387**. The dealer parts listing cited on 3387 (source 381) identifies the Sport 36H quick-release rear Helicomatic hub. See the [original Course-Training evidence](#france-course-training-c-198485--loaded-and-validated-2026-11-18) and the [positional link decision](../link-decisions.md#motobecane-france-course-training-c198485-reviewed-2026-11-18).

**Applied and verified 2026-12-04.** Added the `Front Hub` and `Rear Hub` labels at the existing wheel hub sort position. Retained rows **25060**, **25077**, **25144** and **25162** as `Rear Hub`, value `rear Helicosport`, link **3387**. Added the corresponding `Front Hub` rows **26882–26885**, value `Front Atom`, with NULL component links. Both positions retain raw label `Hubs` and catalogue source **461**. The generator splits the exact combined cell for those four bikes in `1985_motobecane_fr_spec.csv`. The maintained CSV retains the combined wording. Bike detail orders the front entry before the rear entry.

The transaction checked that all four bikes had exactly two positional hub specs before committing. Replay changed zero permanent rows. Live readback confirmed all eight specs and the original rear IDs, links and timestamps. The generator comparison across 118 loaded catalogues found four additional matching specs and reproduced the 15 existing link findings, with no missing or ambiguous rows. Whole-database quality reported zero errors. All 14 test suites passed, and a local `/bikedetail` smoke test verified the order, values and links for all four bikes.

To reverse, guard on the eight applied rows and their source. Remove front specs 26882–26885, restore the four rear IDs to label `Hubs` with value `Front Atom; rear Helicosport` and link 3387, and revert the generator rule. Remove the positional labels only if no specs reference them.

## 1985 six-page general catalogue — loaded and validated 2026-11-18

- Source **460**, `1985 Motobecane catalogue`, **country NULL**. [Six-page scan](https://www.bikecatalogs.com/download/3793), original host identified in PDF metadata at `http://equusbicycle.com/bike/motobecane/catalog85/index.html`. Printed1985 explicit in model prose pp.2,3,5; specification table p.6, portraits pp.2–5. Archive metadata calls it US, but the printed pages contain no specific market statement, distributor address, country or dealer stamp. English/inches/lbs/psi/Schrader and the product-of-MBK-industrie footer do not establish market, so do not infer US from earlier editions or metadata. This is distinct from archive3792, a12-page French Course-Training brochure indexed1984or1985; no values/provenance imported from that undated source.
- Maintained CSV `bike_specs/1985_motobecane_spec.csv`: **Grand Record (G.R.50), Mirage (M.51/M.51S), Nomade (N.51), Le Velo (L.V.51)**. All four are complete adult road bikes with drop bars and derailleur equipment; Nomade/LeVelo recreational wording is not a city exclusion. GrandRecordCompetition→Racing, MirageSport/Recreational→Sport, Nomade/LeVeloRecreational→Touring; exact printed styles/codes retained in Extras. No excluded models or framesets. All cells fit255 characters, unique names.
- User requested “the1985 motobecane” in the established ingestion workflow. Applied all **234 statements**: source460, bikes **1423–1426**, specs **24794–24873**, **80 specs /24 links across18 existing identities**,20 existing labels reused. Preflight found no1985 bikes or matching catalogue source. No existing bikes/specs, labels, brands or component rows changed. No component insertions, merges or date corrections; all linked dated identities already cover1985. RigidaAL1521 retains its existing undated bounds rather than guessing manufacture endpoints from a single fitment.
- GrandRecord full Triomphe group is explicit on p.5 and p.6: headset **2969**, crank **1515** (0365,170mm42x53), front **2314**, Corsa rear **4155**, pedals **3719**, small-flange hubs **3277**, brakes **585** (915/000), levers **233**, styled single-bolt post **5764**. Lever text is generic forged alloy, but that bike's explicitly full Triomphe brake/group context supports233. Corsa wording and1985 select4155 rather than long-cage leisure7015 or laterS3; no shifter mount/code is given, so generic Campagnolo shift levers remain unlinked.
- Other links: Nervar2020 **10980** (Mirage table and portrait inset), Sedisport **8765** on all four (no Delta treatment invented), Nomade/LeVelo named Eco systems to front/rear **8796/4399**, MirageCTP6 **5861**, Rigida15/21 to AL1521 **5154**. Cosmos alloy stems **9204** on Mirage/Nomade use the existing contemporary1985 generic alloy identity, with no assumed later CosmosSuper version. WolberArc-en-Ciel345g to stable SuperChampion identity **5180**, supported by the Wolber/SuperChampion manufacturer-brochure crosswalk and matching weight; WolberCorsa265g tubular to contemporary Corsa80 **6911**, matching the manufacturer's265g construction, rather than270gTeamCorsa. See [Wolber notes](../../../ingest-component-catalog/references/known-catalogs/wolber.md). No model guessed for generic Atax/Weinmann/house equipment.
- Direct table/portrait review found no confirmed equipment/colour/weight conflicts. GrandRecord fullTriomphe agrees throughout. Mirage portrait Maillard hub versus table Atom branding is compatible and does not identify a precise hub model. LeVelo's Solida-by-Stronglight crank is explicitly **steel cotterless** in the table; portrait says cotterless without an alloy claim. Do not turn silver finish into an alloy identity. ThunBetaII is explicitly named on Nomade in both sources, but no suitable model-level DB row was found; keep text rather than substituting another Thun model.
- Preserved source specifics: Mirage gents19-1/2,21,23,25,27inch versus ladies19-1/2 only, **ladies DarkGreyDiamond only**; size/colour restrictions stay in shared bike fields. Table weights20.6/25.9/27.5/29lbs in model order, no portrait weights substituted. GrandRecord geometry for23inch frame literally74° seat/`74,56`° head retained in Extras without silently interpreting the unusual notation. Colour-code O/0 glyphs are close: retained OF for DarkGreyDiamond, G0 for LeVeloDiamondGrey, with printed colour names unambiguous. Mirage rim27inch15/21 and tyre27x1-1/8(25-630), LeVelo27x1-1/4(28-630), sourceCOLOMBUS spelling, Autolube cables, model codes, bottle-cage braze-ons, Benotto tape and reflector/guard equipment retained.
- Duplicate reports for Campagnolo, Rigida and Cosmos found no candidate pair involving the selected Triomphe/AL1521/Cosmos IDs. No new component rows or identity changes expose new duplicates. Other deliberate NULL decisions are in [link decisions](../link-decisions.md#1985-motobecane-general-catalogue-reviewed-2026-11-18).
- Validation: all105 existing CSVs generated before and all106 afterward; every previous SQL statement unchanged. Generator syntax, existing quality-link decision tests and whitespace checks pass. Rerunning all234 statements affected zero rows in every table. Direct readback matches all80 specs by model, canonical/raw label, value, component including NULL and source; all four bike categories/years/sizes/colours/weights, including Mirage ladies restrictions, match. Source country remainsNULL and citation references3793. Independent generator/live comparison80 unchanged, zero gained/lost/changed/missing/ambiguous. Zero duplicate specs, zero linked date conflicts, zero whole-DB structural errors and no review findings on new bikes/specs/source.
- Maintained CSV plus source URLs/page evidence preserve transcription. Temporary downloads, indexHTML, pages/crops, helper scripts, duplicate reports, SQL and validation files removed after successful readback and zero-change rerun. Existing Motobecane TODO remains actionable for1984-edition comparison and other missing editions; no separate1985 action remains.


## 1983 US Volume 2 — loaded and validated 2026-11-18

- Source **459**, `1983 Motobecane (US) catalogue`, country US. [16-page scan](https://www.bikecatalogs.com/download/3790), originals identified in PDF metadata at `http://bulgier.net/pics/bike/Catalogs/Motobecane/83/`. Cover p.1 explicitly1983 and Volume2, copyright1983 p.2, printed1983 specification summary p.14. US market explicit p.4; Motobecane/SMC MelvilleNY address, US-state warranty wording and RaleighNC dealer stamp p.16. Carried-forward warranty effective January1,1981 is not the catalogue year. Tables pp.14–15 transcribed independently and checked against all portraits pp.3–13.
- Maintained CSV `bike_specs/1983_motobecane_us_spec.csv` contains **12 complete models**: Team Champion, Le Champion, Grand Record, Prolight, Grand Touring, Grand Jubilee, Interclub tandem, Super Mirage, Mirage, Jubilee Sport, Mirage Sport and Nomade. All adult road/sport/racing/touring/tandem models are in scope; no city/junior/frameset exclusions. P.11 is Jubilee Sport technology detail, not another model. Mixte/ladies options stay with their road model. Frame sizes/colours/weights are bike fields; gearing/cosmetics and other equipment use Extras; lug descriptions stay with Frame. All cells fit255 characters, unique model names. Grand Record and Le Champion ranges end at25inches, not1982's26; no Avocado colour copied from1982.
- User requested “lets do1983 motobecane” in the established catalogue-load workflow. Applied **615 catalogue statements plus eight guarded component updates**: source459, bikes **1411–1422**, specs **24557–24793**, **237 specs /70 links across46 existing identities**,22 reused labels. Preflight found no1983 bikes or matching source. Existing brands/labels and bike/spec rows unchanged. No new component identities, title/description changes or merges.
- Principal links: explicit1983 BlueLine front/rear **2622/7787** (do not copy1982 BlackLine wording); CompeV **2603**, VXGT **4707**, LD1900 **6265**; HuretClub **2379**, Eco front/rear **8796/4399**; explicit GrandJubilee SX610GT/SP rear **4629**, GrandRecord SJA102 front **2573**. LeChampion NuovoRecord rear **4126** (period1982–84), Record headset **2963**, SuperRecord crank **1509**. Shared front text Record1020/Simplex6000/6600 does not establish a front model variant; uncoded6000/6600 rears remain unresolved.
- Other mappings: MAFAC Competition wheel-guide/recessed **825**, tandem cantilever front **10016**; Weinmann405 **1117**,506 **7764**, explicit Carrera400 **1168**. StronglightD6 **3116**, periodV4 octagonal **3125**,107 double **1883**,99 double/triple **1906**. Nervar2020 **10980**,3020 **10981**; Sedisport **8765**, no invented Delta treatment; OfmegaCX crank/headset/pedals **1692/3061/3881**. MaillardRA500 **10985**,700 **3827**, CX500 **10986**; CX/CXC spelling crosswalk follows the existing manufacturer-brochure review in [Maillard notes](../../../ingest-component-catalog/references/known-catalogs/maillard.md). SRSP100AL **3922**, CTP6 **5861**, Atom440 **3662**. Six-speed700Course **2114**, speed-specific Perfect **2245/7813**, explicitly six-speed Helicomatic700SH **8132**, Helicomatic hubs **3387**. A124 **7776**, ModuleE **5087**, Rigida1320 **9894** for27-inch versus **9895** for700C GrandRecord, TS20 **6830**, Elan **6834**, Clement12bis **8972**. Unspecified Mavic alloy rims on JubileeSport do not identify a model.
- Eight exact-model availability corrections now source459, rather than manufacture endpoints. `year_to` extended **1982→1983**, with `year_from` unchanged, for **825 MAFACCompetition** (1970, old source299), **10016 MAFACcantilever** (1981, old458), **3116 StronglightD6** (1977, old458), **3125 StronglightV4 later** (1960, old195), **1906 Stronglight99** (1974, old265), **8132 Maillard700SH six-speed** (1982, old103). `year_from` moved **1984→1983**, `year_to1989` unchanged, for **10981 Nervar3020** (old381) and **10986 MaillardCXC500** (old382). These old dates/source pairs are restoration values. Headsets printed p.14; other corrected equipment p.15, with corroborating model-family portraits. All other linked identities already cover1983.
- Duplicate candidates reviewed before loading: MAFAC825 versus826 braze-on and827 early construction remain distinct; Stronglight99 **1906** versus drilled99Bis **1907/1908** remain distinct (1906's description explicitly supports double or triple); V4 **3124/3125** differ by two-pin versus octagonal locknut/generation;700SH **8132/8133** differ by six/seven-speed configuration. No affected Nervar candidate or CXC500 duplicate found. No evidence supports merges, and dates alone do not make these identities duplicates.
- Source discrepancies preserved: TeamChampion table **18.4lbs** versus p.3 portrait **19.4lbs**, detailed table weight stored. GrandRecord rear table **SX610SP** versus p.4 portrait **Simplex6000** retained together in one unlinked value. Mirage table **SN5DX42x52** versus Shimano-marked p.9 crank photo retained together, unlinked; photo does not identify an exact Shimano model. SuperMirage table adds Black to the two prose colours, so Black retained. GrandJubilee enlarged table reads **SX610GT/SP**, consistent with portrait610GT/SP; initial low-resolution810 reading rejected. Interclub front MAFAC / rear Weinmann610plusAtom drum agrees with portrait. Nomade p.13 adds quick-release lever wording to table safety levers; both retained without a model guess.
- More edition-specific details: JubileeSport now Columbus lugless/Inexternal,23.5lbs, Nervar3020, MaillardCX500,700SH and generic Mavic27x1-1/4 rims; MirageSport25.5lbs uses Nervar3020/Rigida1320; NomadeSolida42x52,28.5lbs. Printed BardonTandem headset, Shimano810, Colombus/Campagolo spelling variants, specific tyre/rim fractions and cluster ratios retained. Deliberate unlinked decisions are in [link decisions](../link-decisions.md#1983-motobecane-us-volume-2-reviewed-2026-11-18).
- Validation: all104 previous CSVs generated before and all105 afterward; every pre-existing SQL statement unchanged. Post-date-update generation reproduced identical all105-catalogue output. Generator syntax, existing quality-link decision tests and whitespace checks pass. Rerunning all623 statements affected zero rows everywhere. Direct readback matches every spec model/canonical and raw label/value/component including NULL/source, all12 bike field sets and sourceUS/Volume2 citation. All eight dates/source refs read back exactly. Independent generator/live comparison237 unchanged, zero gained/lost/changed/missing/ambiguous. Zero duplicate specs or linked date conflicts, zero whole-DB structural errors and no review findings on new bikes/specs or corrected component rows.
- Maintained CSV and source URLs/pages preserve transcription/evidence. Temporary source PDF, pages/crops, transcription helpers, duplicate reports, SQL and validation files removed after successful readback and zero-change rerun. The indexed1984edition was subsequently confirmed to be the same scan as the processed1984GB catalogue; see the comparison entry below.


## 1982 US — loaded and validated 2026-11-18

- Source **458**, `1982 Motobecane (US) catalogue`, country US. [16-page scan](https://www.bikecatalogs.com/download/3789), original scans identified in PDF metadata at `http://bulgier.net/pics/bike/Catalogs/Motobecane/82/`. Printed `MOTOBECANE 1982` table heading on PDF p.14 establishes year; racing-series prose on p.12 explicitly says available in the U.S. Transcribed tables pp.14–15 and reviewed every portrait pp.3–13. Page2 illustrates Mirage Sport technology; it does not add a separate Mirage model.
- Maintained CSV `bike_specs/1982_motobecane_us_spec.csv`: **14 complete bikes** — Nomade I, Nomade II, Randonnee, Super Mirage, Grand Touring, Grand Jubilee, Interclub tandem, Mirage Sport, Profil, Jubilee Sport, Grand Record, Le Champion, Prolight and Team Champion. Road/mixte/ladies options kept together. Printed touring/sport/racing classifications retained; sizes, colours and weights are bike fields. Frame construction includes printed lug descriptions; cosmetics and gearing use Extras. All cells fit255 characters; names unique. Use the printed Roman I/II and double-E Jubilee spellings for this edition.
- Three of the17 table models intentionally excluded: **Metropolis** and **Nobly** are explicitly under COMMUTER p.14 and described as commuters p.8 (comfort bars, carrier, chain guard; Nobly also lights/fenders); **Equipe Pro** is junior p.8, with smaller-hand levers, junior saddle,600A wheels and boys/girls-only18-1/2-inch sizes. No framesets transcribed. The source-only CSV has no excluded rows, so regeneration cannot recreate them.
- User requested “load the1982 motobecane”. Applied **698 catalogue statements plus four guarded component updates**: source458, bikes **1397–1410**, specs **24278–24556**, **279 specs / 65 component links across47 existing identities**,22 existing labels reused. Preflight found no1982 Motobecane bikes or matching source. Existing brands, labels and bike/spec rows unchanged. No new component rows or merges.
- Key mappings: SunTour Spirit spelling to Spirt front **2601**; CompeV fronts **2603**, VXGT rears **4707**, LD1900 **6265**; Huret Club front **2379**, Eco rear **4399**; Grand Jubilee explicit SX610GT/SP rear **4629**, Grand Record SJA102 front **2573**; Le Champion period Nuovo Record rear **4126** (1982–84 version), Record headset **2963**, SuperRecord crank **1509**. Earlier Record rear4131 is not a1982 identity. Campagnolo front text names rear code1020 and does not identify a front variant.
- Other supported links: AdamasAX brakes/pedals/hubs **974/3962/3541**; MAFAC Competition recessed-mount **825**, cantilever front **10016**; Weinmann405 **1117**,506 **7764**, explicit Carrera400 **1168**. StronglightV4 **3125** (period later octagonal version), D6 **3116**,107 double **1883**,99 **1906** (description explicitly supports double or triple, unlike perforated99Bis1908). Nervar2020 **10980**. Sedisport **8765**, with no Delta treatment invented. SRSP100AL **3922**, SP150 **3925**, explicitly CTP6 **5861**; MaillardRA500 **10985**,700 **3827**; Atom440 **3662**; OfmegaCX crank/headset/pedals **1692/3061/3881**. Speed-specific Perfect freewheels **2245/7813**, six-speed700Course **2114**, Helicomatic hub **3387**. Rigida1320 **9894** for27-inch models and **9895** for700C Grand Record; A124 **7776**, A125Sprint **7778**, Araya16A **4916**, ModuleE **5087**; MichelinTS20 **6830**, Elan **6834**, coded Clement12bis **8972**.
- Four exact-model availability corrections, all now source458; these attest catalogue availability, not manufacture endpoints. **3116 StronglightD6:** year_to1980→1982, year_from1977 unchanged, old source266. **3925 SRSP150:** year_to1981→1982, year_from1970 unchanged, old source1. **10016 MAFACcantilever:** year_to1981→1982, year_from1981 unchanged, old source315. **10980 Nervar2020:** year_from1985→1982, year_to1987 unchanged, old source381. Old dates/source pairs above provide restoration values. D6 printed p.14; the other three p.15, with Nervar2020 independently named in p.12 portrait. All other linked identities already cover1982. Pre-load duplicate reports for Stronglight/Nervar/MAFAC/Sakae yielded no candidate pairs involving these four IDs; no duplicate evidence or merge is introduced by the date attestations.
- Preserved source disagreements: Grand Record rear **SX610SP table / Simplex6000 p.12 portrait** remains one conflict-preserving unlinked value. Profil **HuretAero front/rear table / allShimanoAdamasAX p.10 prose** retained in both derailleur values and unlinked. Mirage Sport **26.7lbs table /25.7lbs p.9 prose** uses table weight, discrepancy retained here. Randonnee fork **semi-forged tips table / fully-forged tips and micro-fused crown p.4 prose** uses detailed table description, disagreement retained here. Le Champion's p.13 **Avocado** is an additional printed colour alongside table GunMetalGrey. Super Mirage's table Black stays alongside the two prose colours. Interclub table and portrait agree on MAFACfront / Weinmann610 plus Atomdrum rear.
- Cropped readings retained: NomadeI/II rims27x1-1/4 versus tyres27x1-1/8, source Spirit and UB10 spellings; Interclub **Bardon Tandem** headset; Mirage Sport **CTC5DRG** crank (scan reading, no invented model link), cluster14/17/20/23/26/28; JubileeSport14/16/19/22/25/28. Printed SunTour **Black Line** is not silently rewritten BlueLine. Other ambiguous or generic equipment stays faithful text; see [link decisions](../link-decisions.md#1982-motobecane-us-reviewed-2026-11-18).
- Validation: all103 prior catalogue CSVs generated before and all104 afterward; every previous SQL statement unchanged. Regeneration after the four component date corrections reproduced exactly the same all-catalogue SQL. Generator syntax, existing quality-link decision tests and whitespace checks pass. Rerunning all702 statements affected zero rows everywhere. All279 live specs match model, canonical/raw label, value, component including NULL and source; all14 bikes match category/year/sizes/colours/weight. SourceUS and all four date/source corrections read back exactly. Independent generator/live comparison:279 unchanged, zero gained/lost/changed/missing/ambiguous. Zero duplicate specs, zero linked date conflicts, zero whole-DB structural errors and no review findings on the new bikes/specs or corrected component rows.
- Maintained CSV and source URLs/pages preserve transcription/evidence. Temporary PDF, renders/crops, transcription helpers, duplicate reports, SQL and validation files removed after successful readback and zero-change rerun.


### Super Mirage cluster reading — 2026-12-23

Spec **24348** (1982) now reads `SunTour Perfect, 6 cogs, 14/17/20/23/28/32`. Spec **24707** (1983) stays at `14/17/20/23/26/32`. Both keep the link to SunTour Perfect six-speed **7813**, which rests on the printed name and sprocket count. This supersedes the entry of 2026-12-22, which left both specs at 26 because the digit could not be read.

**Why the finding changed.** The earlier check compared the digit with three known 8s by pixel correlation and got two of them wrong. This pass measured every 6 and 8 in both tables whose value is fixed by context, proved the method on those, and only then scored the Super Mirage digit.

- **Known digits: 30 sixes and 15 eights.** The 1982 table supplies 14 and 9, the 1983 table 16 and 6. The sixes come from `6 cogs`, `610`, `6000`, `506` and the 16 or 26 in strictly rising runs. The eights come from the 18 or 28 in the same runs (`16/17/18`, `16/18/20`, `23/26/28`), the `1-1/8` tyre widths and the Prolight weight `19.8 lbs.`, which Ebykr's transcription of the portrait prose also gives. Digits that context leaves open were left out, including the Nomade `26`, Randonnee `16` and Grand Touring `28`.
- **Method.** Each glyph was located from the string layout and aligned to a common template in quarter-pixel steps. The 1983 glyphs were rescaled by 8.47 / 8.13 to the 1982 size. Ink inside a window of ±2 × ±3.5 pixels was normalised, and the score is its projection on the difference between the mean known 8 and the mean known 6. A known glyph is left out of the means when it is scored. The peak score is the highest value over alignment shifts of ±0.75 pixel across and ±0.5 pixel down.
- **The method separates known digits.** With both scans pooled, 44 or 45 of the 45 known digits fall on the correct side at three window widths (±1.5, ±2 and ±2.5 pixels). A classifier built from one scan alone gets 19 to 22 of the other scan's 22 or 23 digits right. Peak scores are −0.4 ± 2.5 for known 6s (highest +4.8) and +8.2 ± 2.3 for known 8s (lowest +5.1). Averaging the aligned known glyphs produces a legible 6 and a legible 8.
- **1982 digit reads 8.** Its peak score is +10.5 (+8.4 and +12.2 at the other widths), above all 30 known 6s at every width and inside the range of the 8s. A second measure that needs no training, ink at the upper-right closure minus ink at the left stem, gives +0.16, again above all 30 known 6s.
- **1983 digit reads 6, less firmly.** Its peak score is +0.9 (+0.4 and +3.9 at the other widths), below all 15 known 8s at every width and inside the range of the 6s. The untrained measure gives −0.34, where the two classes overlap: 5 of 30 known 6s score higher and 1 of 15 known 8s scores lower.
- **Neighbouring characters do not explain it.** The known 6s in `23/26/28`, which share the Super Mirage digit's neighbours, peak at −2.7 to −4.4. The known 8s followed by a slash in `16/18/20` peak at +6.6 to +12.3.
- **Other readings agree year by year.** Ebykr's [1982 page](https://ebykr.com/library/motobecane-1982-catalog/) gives `14/17/20/23/28/32` and its [1983 page](https://ebykr.com/library/motobecane-1983-catalog/) gives `14/17/20/23/26/32 [?]`. The audit of 2026-12-22 also read 28 on the 1982 table.

**The two editions differ at this sprocket.** The rest of the Super Mirage row is identical in both tables. The catalogues do not show whether Motobécane changed the cluster for 1983 or corrected a misprint, so each spec follows its own table.

**Sources.**

- **One scan behind every copy.** The 1982 table is a 1,124 × 772 image and the 1983 table is 1,181 × 717, with digits about 4.6 pixels wide. The bikecatalogs PDFs embed the Bulgier files unchanged ([1982 table](http://bulgier.net/pics/bike/Catalogs/Motobecane/82/14_specs_pg2.jpg), [1983 table](http://bulgier.net/pics/bike/Catalogs/Motobecane/83/14_spec_pg2.jpg)). Ebykr's 2,560-pixel pages credit the same Bulgier scans, enlarged. VeloBase has no 1982 or 1983 Motobécane PDF.
- **Other pages give no sizes.** The 1982 Super Mirage portrait (PDF p.4) prints no gearing. The 1980 and 1981 tables give `6 cogs, 14 to 32`, and the 1984 GB edition gives a different freewheel.
- **Web search found nothing printed.** Searches on 2026-12-22 and 2026-12-23 for the two tooth sequences, a second scan of either edition and a period test returned owner threads and retail listings, none of which lists the sprockets.

**Applied and validated.** A guarded update changed `value_text` on 24348 from `SunTour Perfect, 6 cogs, 14/17/20/23/26/32` and kept `updated_at`, component 7813 and source 458. The 1982 CSV has the same change. The generator override is now one key per year: `…23 28 32` for the 1982 Super Mirage and `…23 26 32` for 1983. Readback matches, and a second run changed no rows. The generator and live database agree on all 516 specs of the two catalogues. The all-catalogue comparison is otherwise as before, and the tests pass. To reverse, restore the old value on 24348 and in the CSV and return the override to a single `…23 26 32` key covering both years.

A sharper scan or paper copy of either US catalogue would confirm or overturn these readings. The 1983 reading is the weaker of the two.

## 1981 US — loaded and validated 2026-11-18

- Source **457**, `1981 Motobecane (US) catalogue`, country US. [16-page scan](https://www.bikecatalogs.com/download/3788), originals identified in PDF metadata at `https://bulgier.net/pics/bike/Catalogs/Motobecane/81/`. Printed copyright 1981 and warranty effective January 1, 1981 on PDF p.2 establish the date; American audience, CPSC and Motobecane America, Hackensack NJ establish the market. Specifications pp.14–15 checked against portraits pp.3–13. No existing 1981 bikes or matching source at preflight.
- **1251 hub review, 12 December 2026.** The US Le Champion row explicitly identifies front and rear Campagnolo Grand Sport 1251 small-flange quick releases and an Atom six-cog cluster. Live readback confirmed the approved move of spec 24221 from 9212 to 3230, with the catalogue wording and source 457 retained. [Specification table, p. 15](https://ebykr.com/library/motobecane-1981-catalog/#p15) · [Component evidence and review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#1251-correction-applied).
- Maintained CSV `bike_specs/1981_motobecane_us_spec.csv` contains Nomade 1, Nomade 2, Mirage, Super Mirage, Grand Touring, Grand Jubile, Jubile Sport, Grand Record, Le Champion, Prolight, Team Champion and Interclub tandem. All complete bikes are in scope; no framesets or non-road models transcribed. Mixte/ladies options remain with the road models, including the Nomade flat-bar variants under the existing scope decision. No overall size range printed: sizes stay NULL; the Nomade 2 handlebar cell retains the specific 21 and 19-1/2 inch lady options. No sizes copied from neighbouring years. Trim and CPSC reflectors use Extras.
- User authorized loading with “load it”. Applied **611 statements**: bikes **1385–1396**, specs **24039–24277**, **239 specs / 60 links across 45 existing identities**, 23 reused labels and one new source. No existing bikes/specs, brands, labels or component rows changed; no new component identities or component merges. All cells fit 255 characters and model names are unique.
- Model/code crosswalks follow the printed equipment and period identities: SunTour Spirt/Honor **2601/4702**, Seven **2641/4756**, Compe V **2603**, VX front **2614**, VXGT rear **4707**, Blue Line **2622/7787**, PUB10 **7796**, LD1900 **6265**. Shimano 600EX front/rear/crank/headset/brazed shifter **2480/4468/1793/3089/6150**, with short rear supported by the 13–24 cluster and portrait. Campagnolo Record 1020 rear uses **4125**, the period Nuovo Record v3 identity consistent with pp.10/12 alloy rear portraits, rather than the older steel Record 4131. Rear-only code cells do not invent front model names. The Grand Jubile table explicitly says SX410GT/SP front and rear: retain that front text unlinked, while the explicit GT rear maps **4620**.
- Other mappings: MAFAC Competition later **825** (recessed mounting), Weinmann405 **1117**, 506 **7764**, explicit Super Record4061 **582**; Campagnolo headsets **2951/2963**, hubs **9212/3259**, pedals **3688/3709**, Super Record4030 crankset to the existing1049/A identity **1509** under the established catalogue set-code crosswalk. SR SP100AL **3922**, SP150 **3925**; OfmegaCX crank/headset/pedals **1692/3061/3881**, Atom440 **3662**. Sedisport **8765** (no invented Delta treatment), A124 **7776**, ModuleE **5087**, Arc en Ciel **5180**, Michelin Elan **6834**, Clement Gentleman **8973**. Rigida1320 **9894** only where the same cell explicitly names 27-inch tyres; Grand Record's un-sized13/20 remains NULL rather than borrowing the 1980 edition's700C size.
- Source details: enlarged review confirms Mirage **26.8 lbs** and Nomade1/2 Cheng Sing **27 x 1-1/8** as printed. Preserve source spellings/codes including Spirt, Colombus, tandem “guage”, SN5DX, SN-5-JC, SI5 DGR, CT5 LA AH, Shimano810 and HutchinsonB1825. Prolight table says **20.6 lbs**, portrait p.11 rounds to **21 lbs**; use the detailed table weight and record the discrepancy here. Interclub table and p.13 text agree: MAFAC cantilever front, Weinmann610 plus Atom drum rear; the compound rear remains a single unlinked value. The initial suspected brake conflict was a misreading of the portrait's rear-specific sentence, resolved before loading.
- Validation: all **102** previous CSVs regenerated before and all103 afterward; every pre-existing SQL statement unchanged. Generator syntax, existing quality-link decision tests and whitespace checks pass. SQL rerun affected zero rows in every table. Direct readback matches every spec's model, canonical/raw label, value, component including NULL and source, plus all12 bike categories/years/sizes/colours/weights and sourceUS. Independent generator/live comparison: **239 unchanged**, zero gained/lost/changed/missing/ambiguous. Zero duplicate specs, zero date conflicts among linked identities, zero whole-DB structural errors and no review findings on new bikes/specs. No components inserted, renamed or date-corrected, so no new component duplicate identities were introduced.
- Deliberate unresolved links are recorded in [link decisions](../link-decisions.md#1981-motobecane-us-reviewed-2026-11-18). The maintained CSV and URL/page evidence preserve the transcription; disposable SQL, download, renders and helpers were removed after validation.


## 1980 US — loaded and validated 2026-11-18

- [Eight-page PDF](https://www.bikecatalogs.com/download/3787); metadata identifies originals at `http://bulgier.net/pics/bike/Catalogs/Motobecane/80/`. US market explicit on PDF p.2; warranty effective January 1,1980 on p.8 supports the indexed1980 edition. Source label `1980 Motobecane (US) catalogue`; citation distinguishes the warranty date from an explicit model-year imprint and records market/spec pages.
- New maintained CSV `bike_specs/1980_motobecane_us_spec.csv`: nine fully specified bikes — Mirage, Super Mirage, Grand Touring, Super Touring, Grand Jubile, Grand Sprint, Grand Record, Le Champion, Team Champion — plus Interclub tandem. Transcribed tables pp.6–7, checked all portraits/text pp.2–5. No non-road exclusions. Mixte options, including touring-bar versions of the road models, remain in shared rows. No weights printed; do not copy1979 weights. Trim descriptions retained under Extras, avoiding a new label.
- Interclub on p.4 is a complete pictured tandem, explicitly with five-speed freewheels; catalogue says ask the dealer for specifications. Store only Type=Tandem and Freewheel=5-speed with p.4 provenance; sizes, colours, equipment and weight remain empty. No1979 tandem equipment copied forward. This is deliberate source-limited coverage, not a claim of full specifications.
- Printed details preserved: Mirage Selecta I versus Super Mirage's alternative Selecta T wording; SR SI5DX/SI5DXAL/SI5DRG/SI5DLAEL, Nervar1020, Weinmann501 and unnumbered Vainqueur, S571 rim, Shimano800, PUB10 and LD1900, tyre fractions including27x7/8, Gentlemen spelling and MB turbor hoods. Rear/front derailleur names and shifters separated; no generic rear name copied into an unprinted front. CycloneGT's explicit front remains text without a body/cable-stop variant choice.
- User approved with "apply". Applied all 497 statements: ten bikes **1375–1384**, 187 specs **23852–24038**, 56 links across 39 existing component identities and source **456**. Reused 21 existing labels: Frame Material, Lugs, Fork, Headset, Handlebars, Stem, Brakes, Brake Levers, Front Derailleur, Rear Derailleur, Shifters, Freewheel, Chain, Crankset, Pedals, Rims, Tyres, Hubs, Saddle, Seatpost, Extras. Unique models, all cells within 255 characters. Live preflight found no 1980 Motobecane bikes or matching source. No existing bikes/specs, brands or labels changed; exactly two components received the corrections below.
- Mappings include Huret Eco **8796/4399**; SunTour CompeV **2603**, VX front **2614**, VXGT rear **4707**, CycloneGT rear **4738**, PUB10 **7796**, LD1900 **6265**; Shimano AltusLT **2485/4477**, period600EX front/rear/crank/headset **2480/4468/1793/3089**. Named Campagnolo parts use existing period Record/GranSport/SuperRecord identities: front2299, rear4125, headset2951/2963, hubs3259/9212, pedals3688/3709, crank1509 and explicit4061 brakes582. SRSP100BL3922, CTP6 **5861** and explicitly Laprade CTP5 **5857**; Philippe351 **2895**; Rigida13/20 **9894** for the two27-inch models and **9895** for700C Grand Record; A124 **7776**, ModuleE **5087**, ArcEnCiel **5180**, Elan **6834**, Gentleman **8973**, Sedisport **8765**, Sedicolor **8764**, Atom440 **3662**. Scoped mappings preserve all other catalogue decisions.
- Applied both guarded availability corrections from p.7: Criterium suede **5485**, year_to **1979→1980**, year_from stays 1970, old source **176**; Sedicolor **8764**, year_to **1979→1980**, year_from stays 1976, old source **430**. Both now have source **456**; title/description/search text unchanged. These are availability attestations, not introduction or manufacture-end claims. Restoration values are the old year_to/source pairs above. All other 37 linked identities already cover 1980; no identities inserted or merged. Only these two date conflicts found across the 39 linked IDs, both resolved by the approved updates.
- NULL decisions: generic safety/drilled levers and unnumbered Vainqueur do not identify a variant;501 is not silently506. 600EX brakes lack reach; GranSport brakes/cranks have overlapping variants. Cinelli66 and SuperRecord post have contemporary overlapping versions, so no assumed logo/bolt variant. Paris-Roubaix lacks cotton/silk construction; no automatic6762. SuperGentlemen lacks a safe construction/date crosswalk; no guessed8974. SuperLeggera suede does not establish smooth-leather5504. Selecta wording and alternative crank/pedal equipment stay intact; SR/Nervar codes and Shimano400/800/freehub/cluster descriptions remain unresolved where unsupported. Anatomic/house saddles and unspecified Normandy hubs remain plain text.
- Validation: generated all 101 existing CSVs before and all 102 afterward; every pre-existing SQL statement unchanged. Exactly 187 additional generated specs and ten bikes/source. Generator syntax, existing quality-link decision tests and whitespace checks pass. No component inserts, so no new component duplicate identities or merges. Rerunning all 497 statements changed zero rows in every table, including both component updates. Direct readback matches all 187 approved specs by model, canonical/raw label, value, component (including NULL) and source; all ten bikes match category/year/sizes/colours/weight. Independent generator/live comparison matches all 187 with no gained/lost/changed/missing/ambiguous rows. Source 456 has country US and original URL/year/market/page citation; both component year/source readbacks match the approved updates. Zero duplicate specs, zero whole-DB structural errors and no quality findings on the inserted bikes/specs or corrected components. Interclub has exactly its one supported Freewheel spec.
- Applied SQL, source download, renders and validation helper/output removed after successful readback and zero-change rerun. Construction helpers, empty OCR text, row JSON and comparison outputs were removed after preparation validation. The maintained CSV and original URL preserve the source transcription and evidence.
- The 1980 Mirage (23858) and Grand Sprint (23963) brake specs were linked to Weinmann 501 **12977** on 2026-12-07 after identifying the complete assembly in Motobécane's parts books. The same review verified and linked the 1982–84 Mirage Sport and French Course-Training C231/C221 brake specs. [Dealer plates, catalogue pages and validation](../../../ingest-component-catalog/references/known-catalogs/weinmann.md#weinmann-501-dealer-parts-plates--2026-12-07).

### Team Champion Campagnolo variant check — 2026-12-11

**Owner’s 1980 frame, 2026-12-19.** Direct access to Bike Forums thread 1090083 still returned HTTP 403. The indexed text of post 2 (30 November 2016) preserves verktyg’s report that he owned 1978, 1980 and 1982 Team Champions. He linked a mixed-owner album. Its 1980 photograph shows a bare frame and fork. The owner credits the seller for the photo and identifies the frame as a resprayed 1980 Team Champion. The calipers and both derailleurs are absent. The thread starter’s bike was bought in Sheffield around 1982. Neither bike establishes the original parts on the 1980 US model, so specs **24024/24026/24027** remain unlinked. [Owner’s post and thread starter’s purchase history](https://www.bikeforums.net/classic-vintage/1090083-motobecane-team-champion-history-help-needed.html) · [Owner’s album](https://www.flickr.com/photos/28267220@N05/albums/72157624510044572/) · [1980 frame photograph and seller attribution](https://www.flickr.com/photos/28267220@N05/4798319584/).

**Follow-up search, 2026-12-18.** [Ebykr's 1980 model page](https://ebykr.com/showroom/motobecane/1980/team-champion/) transcribes the same US catalogue and identifies its photograph as an enlargement of the Bulgier scan; it is not an independent build sheet. The [Bike Forums identification thread](https://www.bikeforums.net/classic-vintage/1218707-motobecane-team-champion-id-help.html) describes a bike with a 1980-dated rear derailleur, but its owner initially lacked a secure frame year; the [second page's search index](https://www.bikeforums.net/classic-vintage/1218707-motobecane-team-champion-id-help-2.html) reports a 1981 crank date and a contributor's 1981 model-year identification. Neither establishes original 1980 US fitment. A separately published [European C5](https://www.pedalroom.com/bike/motobecane-c5-team-champion-1979-44914) has Huret and Weinmann equipment, so is not a match to the US Campagnolo build. The requested Bike Forums thread 1090083 remained inaccessible in this search. No variant link is supported by these leads.

Read back **24024 → 582**, **24026 → 2299** and **24027 → 4125**. The
[original Bulgier portrait](http://bulgier.net/pics/bike/Catalogs/Motobecane/80/04_Grand_Sprint_%26_Grand_Record_%26_Le_Champion_%26_Team_Champion.jpg)
is the same 848 × 1104 image embedded on PDF p. 5. [Ebykr's catalogue](https://ebykr.com/library/motobecane-1980-catalog/)
enlarges that same scan. The portrait still cannot resolve the caliper
revision, the front changer's band/cage or the rear spring and rivets.
The table on PDF p. 7 supports 4061 with recessed nuts and the Nuovo Record
derailleur family. The three variant links were provisional before the
correction below.
[Original audit](cross-catalog-notes.md#random-bike-spec-link-audit--2026-12-09).

The [circa-1978–79 dealer edition, pp. 12](https://www.flickr.com/photos/stronglight/50036750322/in/album-72157714828276637)
and [15](https://www.flickr.com/photos/stronglight/50036488421/in/album-72157714828276637)
names 4061 and 1020 Nuovo Record, but its Team Champion uses nine Columbus
tubes, Huret tips and a five-speed Maillard Atom block. The 1980 US build
uses eight Columbus tubes, Campagnolo tips and a six-speed Cyclo Pan.
The dealer edition therefore cannot identify the later bike's variants.
The [November 1982 French dealer tariff, PDF pp. 190 and 203](https://motobecane.s3.eu-west-1.amazonaws.com/document/telechargement/tg1982.pdf#page=190)
lists a Campagnolo clamp and Super Record chainrings without a 1980 US
fitment key. The [1982 Campagnolo US catalogue, printed p. 9](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=11)
cross-references 1052/NT to 0104007 and separately shows the Record braze-on
option. The shared code does not establish the 1980 bike's band or mount.

**Variant evidence.** The [1980 US specification, PDF p. 7](https://www.bikecatalogs.com/download/3787#page=7)
names 4061 with hidden nuts and gives one Nuovo Record entry for the
derailleurs. Campagnolo's US book places the 52 mm 4061 and 47 mm 4061/1
under separate order numbers, with recessed bolts available on both.
The parts page gives separate recessed centre bolts **2012/A** and
**2012/1A**, so the mounting alone cannot identify the caliper revision.
For the front, the [1981 Bikecology photograph and order entry](https://ebykr.com/wp-content/uploads/2026/11/ebykr-1981-bikecology-catalog-p22-scaled.webp)
show a four-hole Record alternative (2295) during the same period as the
three-hole narrow-band 2299. For the rear, the [1981 US Team Champion table](https://ebykr.com/library/motobecane-1981-catalog/#p15)
adds the 1020 number and repeats the Cyclo Pan 13–21T cluster, but the
1980 and 1981 model photos do not identify the rear spring and rivets.
Campagnolo continued to list 1020/A in 1982, and the number alone does not
distinguish the solid-rivet 4125 from the hollow-rivet 4126.
[Campagnolo US brake order and parts pages, printed pp. 36–37](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=36) ·
[Campagnolo US rear changers, printed p. 14](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=14).

**Applied and validated on user approval.** Cleared **24024 → 582**,
**24026 → 2299** and **24027 → 4125**, bike **1383**, source **456**.
Readback confirmed the NULL links and preserved wording, labels and source.
The guarded SQL affected three rows and zero on replay. The generator/live
comparison across 121 catalogues and 25,397 specs matched the baseline,
including the same 14 Huret findings. The integrity report was unchanged
with zero errors, and all 14 test files passed. To reverse, restore the
listed IDs under the same bike, spec, source, label, wording and NULL-link
guards. Remove the three 1980 US Team Champion holds and restore the
previous 4061 brake override.

**2026-12-14, photo and owner-report search.** Web searches found no
published close-ups of an identified original 1980 US Team Champion. The
[Pedalroom 1979 C5 entries](https://www.pedalroom.com/bike/motobecane-c5-team-champion-1979-44914)
describe the European C5 and its Huret Success build. They cannot identify the US
Campagnolo variants. One Bike Forums owner reports having 1978, 1980 and
1982 Team Champions, in
[thread 1090083](https://www.bikeforums.net/classic-vintage/1090083-motobecane-team-champion-history-help-needed-post19227542.html).
That thread and the
[ID-help thread 1218707](https://www.bikeforums.net/classic-vintage/1218707-motobecane-team-champion-id-help-print.html)
return HTTP 403 to automated fetches, and the Wayback Machine was offline.
Neither was read.

## 1979 US — loaded and validated 2026-11-18

- [16-page PDF](https://www.bikecatalogs.com/download/3786); original [VeloBase scan](https://velobase.com/CatalogScans/Motobecane/1979_Motobecane_catalog.pdf). PDF p.16 explicitly introduces the1979 line; warranty effective July1,1978 is not the model year. US market supported by American-cyclist audience/CPSC on p.2 and US-state warranty wording on p.16. Source label `1979 Motobecane (US) catalogue`, countryUS, citation includes both URLs, year/market evidence and pages.
- New maintained CSV `bike_specs/1979_motobecane_us_spec.csv`: Nomade, Nomade Sprint, Mirage, Super Mirage, Grand Touring, Grand Jubile, Inter Club, Grand Sprint, Grand Record, Le Champion, Team Champion. All11 are complete adult road/touring/racing bikes or tandem; no out-of-scope models. Ladies'/mixte options remain in shared rows. Spec tables PDF pp.13–14 checked against portrait text pp.3–12 and enlarged scans of both tables. Nomade appears in the table without its own portrait. No copied-forward equipment. Types, sizes, colours and weights retained; Grand Touring is25-1/2lb, corrected during enlarged-scan review.
- Split brakes/levers, front/rear derailleurs/shifters and saddle/posts. Inter Club has explicit front `Center pull` and rear `Center pull with Maillard drum brake`; no invented centre-pull maker. Combined drum/centre-pull rear and front remain NULL. Nomade Sprint's malformed `Rear: stem shifters` table line is stored as shifter text; portrait p.3 supplies broad AltusST/RS derailleur naming without a unique component identification. Grand Jubile portrait p.7 explicitly says front/rear CycloneGT, but front body/cable-stop variant remains unresolved.
- Printed oddities retained: Nomade Bocoma lugs, SR SI5SDZ / 1x5SD2 / Ax5SD2 / SI5DRGAH / SAX5RG2 codes, Team Champion brakes `4051 Super Record` (4051 is a post code; do not silently rewrite to4061), Shimano600X brakes (no inventedE), Clement Paris-Ronbaix, Team Champion post25.5x180. Super Mirage A124 rim table width1-1/8 retained after enlarged-scan review. Table's Nomade Sprint tyre maker stops at Motobecane; do not invent Hutchinson from neighbouring columns.
- User approved with "apply". Applied all 578 statements: 11 bikes **1364–1374**, 229 specs **23623–23851**, 49 links across 36 existing component identities and source **455**. Reused 23 existing labels: Frame Material, Lugs, Fork, Headset, Handlebars, Stem, Brakes, Front Brake, Rear Brake, Brake Levers, Front Derailleur, Rear Derailleur, Shifters, Freewheel, Chain, Crankset, Pedals, Rims, Tyres, Hubs, Saddle, Seatpost, Extras. No existing bikes/specs, brands, labels or components changed. Live preflight found no 1979 Motobecane bikes or source for this edition.
- Supported crosswalks: SunTour CompeV **2603**; VGT Luxe RD1500 **4705** (1978–83, not early4704); CycloneGT rear **4738**; AltusLT **2485/4477**; 600EX Arabesque front/rear/crank **2480/4468/1793**, matching the period system and stock short-cage portrait p.10; SelectaB **7500**. Campagnolo front **2299**, NuovoRecord rear **4125**, SuperRecord4030 crank bundle **1509**, GranSport hubs **9212**, pedals **3688**, Record1034 hubs **3259**, 1037/a pedals **3709**, 4051 two-bolt post **5759**, headset **2951/2963**. SRSP100BL **3922**, CTP6 **5861**, Cinelli66 **2809**, LB180 **7114**, Weinmann730 **8637**, 506 **7764**, 999 **7929**, A124 **7776**, Rigida13/20 **9894** (27-inch) / **9895** (700C), Pellet Competition **5176** and ArcEnCiel **5180**, Elan **6834**, Gentleman **8973**, Sedicolor **8764**, Atom440 **3662**. All36 linked rows have complete dates covering1979; categories/titles reviewed.
- Rejected automatic CLB247 for four generic Safety levers values; scoped NULL guards. Grand Touring SL cannot select black1975 **2617** or assume NSL; NULL. Team Champion rear Record does not distinguish the specific generation, NULL. Other scoped NULLs preserve AltusST/RS ambiguity, Huret Driver missing identity, CycloneGT front variants, 600X/GranSport/4051 brake ambiguity. Six-speed Uniglide is not linked to five-speed FG100. Alternatives stay combined. SRCTP5 is dated from1980 and supplied lengths/diameters differ from row5857: no forced date expansion. SuperGentleman8974's only evidence is1977 and its tubular description does not establish this700C clincher fitment; leave NULL, no date edit. Suede SuperLeggera does not establish smooth-leather5504; Criterium leather has several rows and no uniquely supported contemporary fitment. Generic house parts and unsupported named variants remain text.
- Validation: all 100 pre-existing local CSVs generated before changes; all 101 afterward. Every pre-existing SQL statement unchanged. Exactly 229 new generated specs and 11 bikes plus source; all CSV cells within 255 characters, unique models. Generator syntax, existing quality-link decision tests and whitespace checks pass. No component inserts, so no new component duplicate identities or merges. Rerunning all 578 applied statements affected zero rows in every table. Direct readback matches all 229 approved specs by model, canonical/raw label, value, component (including NULL) and source; all eleven bikes match category/year/sizes/colours/weight. Independent generator/live comparison matches all 229 without gained/lost/changed/missing/ambiguous rows. Source 455 has country US and original URLs/year/market/page citation. Zero duplicate specs, zero whole-DB structural errors, and no quality findings on these bikes/specs.
- Applied SQL, source download, renders and validation helper/output removed after successful readback and zero-change rerun. Earlier construction helpers, CSV backup, OCR text and comparison outputs were removed after review validation. The maintained CSV and original URLs retain the source transcription and evidence.

## c.1977 US — loaded and validated 2026-11-18

- Next missing year after the loaded c.1973–c.1976 editions. [12-page PDF](https://www.bikecatalogs.com/download/3784), indexed 1977; PDF metadata identifies originals at `http://bulgier.net/pics/bike/Catalogs/Motobecane/77/`. Cover has handwritten 77, but no printed year established. Use source label `Motobecane US catalogue (c. 1977)` with uncertainty explicit in its citation. PDF p.2 explicitly states these bikes are built for the US market; country US.
- New maintained CSV `bike_specs/1977_motobecane_us_spec.csv`: Nomade, Mirage, Super Mirage, Grand Touring, Grand Jubile, Grand Record, Le Champion and Team Champion. All eight are complete adult road bikes; mixte options remain in shared entries. Team Champion is a complete bike also offering a custom frameset, not a separate frameset record. No out-of-scope models. Transcribed specifications on PDF pp.10–11 and checked portraits pp.4–9; actual Grand Record portrait is PDF p.8 despite the table's Page9 heading. Sizes, colours and weights retained; stems, levers, shifters, rims/tyres and saddle/seatpost separated.
- Mirage rim-width fraction in PDF p.10 is indistinct: preserve steel rims and legible 27-inch diameter, omit the uncertain width. Grand Jubile table spells SR AX5, and Nomade offers Huret Eco or SunTour seven GT; neither receives a guessed model link. No front derailleur invented from rear-only VGT/Cyclone/Eco names. The Nuovo Record system on the three high-end models supplies front/rear under the established group convention.
- User approved with "apply". Applied all405 statements: eight bikes **1356–1363**, 154 specs **23469–23622**, 36 component links and source **454**. Reused 21 existing labels: Frame Material, Lugs, Fork, Headset, Handlebars, Stem, Brakes, Brake Levers, Rear Derailleur, Front Derailleur, Shifters, Freewheel, Chain, Crankset, Pedals, Rims, Tyres, Hubs, Saddle, Seatpost, Extras. All cells fit255 characters; no duplicate model names. Live preflight found no1977 Motobecane bikes or matching source. No existing bikes/specs, brands, labels or components changed.
- Reviewed links: Weinmann999 **7929**, Super Record brakes **582**, Nuovo Record front/rear **2297/4125**, Cyclone GT **4738**, Record cranks **1496**, Atom five-speed **2044**, Sedicolor **8764**, treated Idéale80 Special **5652**, Pivo Professional bar **11169**, Philippe351 bar **2895**, Cinelli64 **2801**, Record headset **2963**, named StronglightV4 **3125**, Record high/low-flange hubs **3260/3259**, Record pedals **3708**, Michelin Elan **6834**. All18 linked identities cover1977; no component inserts, merges or date changes.
- Scoped NULLs: VGT Luxe on Mirage/Super Mirage/Grand Touring cannot choose early4902 **4704** (through1976) versus later RD1500 **4705** (from1978). Do not widen either date to force a match. Grand Record Brooks Professional does not identify Team Professional rivets; generic Campagnolo posts on Le Champion/Team Champion do not distinguish Record/Super Record; Le Champion Record racing brakes lack reach/CPSC version evidence. Alternatives and unqualified house parts remain text. The Mirage and Super Mirage 136R pedal links were resolved in the 6 December [136R review](../../../ingest-component-catalog/references/known-catalogs/lyotard.md#136r-pedal-fitments--2026-12-06). Tourney/AX5/TA Cyclo, unnamed Rigida/Super Champion/Weinmann rims, unqualified Normandy Competition and Maillard Racing remain unresolved without a distinguishing code. Existing decisions in other catalogues retained.
- Validation: generated all99 pre-existing local CSVs before changes and all100 afterward. Every pre-existing SQL statement unchanged; exactly154 new specs, eight bikes and their source added to the generated plan. Final summary confirms36 links. Generator syntax, existing quality-link decision tests and whitespace checks pass. No component identity changes, so no new component duplicate identities or merges. Rerunning all405 statements changed zero rows in every table. Direct readback matches all154 approved specs by model, canonical/raw label, value, component (including NULL) and source; all eight bikes match approved category/year/sizes/colours/weight. Independent generator/live comparison matches all154 without gained/lost/changed/missing/ambiguous rows. Source454 has countryUS and original URL/date/page citation. Zero duplicate specs, zero whole-DB structural errors and no quality findings on inserted bikes/specs.
- Applied SQL, source download, renders and validation helper/output removed after readback and zero-change rerun. Original source URL and maintained CSV preserve evidence after scratch cleanup.

## c.1973 US — loaded and validated 2026-11-18

- CSV `bike_specs/1973_motobecane_us_spec.csv` preserves Grand Touring's conflicting table/portrait saddle and rear descriptions explicitly. Exact pages remain in ignored `Catalog Page`; no PDF page citations enter displayed component values. Source label `Motobecane US catalogue (c. 1973)` makes the estimated date explicit; citation includes the user URL, dating uncertainty, US dealer stamp and evidence pages.
- User approved with "apply". Applied all 238 statements: five bikes **1351–1355**, 89 specs **23380–23468**, nine links and source **453**; 19 existing labels reused. No existing bikes/specs, brands, labels or components changed. No matching bikes/source existed in preflight. All 15 table rows across the five bikes checked against p.8, with portraits pp.4–7; missing size/colour sheet not invented. Riviera/Nobly remain excluded as folding/utility.
- Accepted nine links: Campagnolo Nuovo Record rear **4125** / front **2297** on Grand Record and Le Champion; Huret Allvit rear **4290** / front **2394** on Nomade; Atom 700 pedals **3665**; Universal 61 brakes **1081**; T.T.T. Record stem **6417**. All seven identities cover 1973. The plural Derailleurs entries name the Allvit / Nuovo Record systems, supporting front/rear assignments under the existing group convention. VGT describes a rear only; Grand Touring front stays blank. No new component identities or date corrections.
- Seven speculative automatic links suppressed through scoped NULLs: Mirage Simplex Prestige front/rear (variant unproven), three Stronglight Competition headsets (V4 locknut unproven; linked to 3125 on period maker evidence 2026-12-04), two Brooks Professional saddles (Team Professional rivets unproven). Grand Touring's two contradictory values have explicit NULL guards. Other generic, alternative and ambiguous components stay unlinked; no need to resolve them before loading faithful catalogue text.
- Validation: generated all 99 local CSVs before/after; every SQL statement outside the target catalogue unchanged. Within target: revised source metadata, two conflict-preserving values, seven removed speculative links and one added Universal 61 link. Generator syntax, existing quality-link tests and direct conflict-guard checks pass. Rerunning all 238 applied statements affected zero rows in every table. All 89 live specs match approved model, canonical/raw label, value, component ID (including NULL) and source. Generator/live comparison independently matches all 89 with no missing/ambiguous/changed rows. Source453 has US market and original URL/dating/page citation. Zero duplicate specs, zero whole-DB structural errors, no review findings on these bikes/specs. No component identities were inserted, so no new component duplicate candidates or merges.
- Temporary source download, renders, CSV backup, provisional/reviewed SQL and validation outputs removed after readback and zero-change rerun. The maintained CSV and original URL preserve the source transcription and evidence. Shared `bike-update.sql` task output removed as disposable generated SQL.

## Indexed 1984 catalogue — same GB scan, verified 2026-11-18

- Compared [Bike Catalogs document 3791](https://www.bikecatalogs.com/download/3791?download=1) with the [VeloBase PDF already used for source 429](https://velobase.com/CatalogScans/Motobecane/1984_Motobecane_catalog.pdf). Both contain ten PDF pages. Every page rendered with `pdftoppm -r 72` is byte-identical between the two downloads, including the p.10 specification spread. This is the same scanned edition, so no additional catalogue ingestion is needed.
- PDF p.1 explicitly names Cycles Stratton (UK) Ltd., Nutbourne, Chichester as sole UK importer/distributor and carries the December 1983 imprint. Retain the established 1984 GB attribution. Bike Catalogs' PDF metadata itself names the VeloBase URL as its source; the PDF containers differ (VeloBase optimized, Bike Catalogs unoptimized with added title/subject/keywords), without changing the rendered pages.
- Download SHA-256: Bike Catalogs `3df7f4b0d3c637182298741361b3f82b44736e99077e942282a2c36c1b589919`; VeloBase `d9ebe7405d548c20d4a04102f2b29c221961ed8d2a9488516720cacf61701a9a`. Read-only source comparison; no database, CSV or generator changes. Temporary downloads and page renders removed after recording the result.

## German 1986 catalogue — dating and source verification, 2026-11-18

- **Loaded and validated 2026-11-19**, following the user’s approval of the reviewed12-model load. Source **465**, bikes **1444–1455**, specs **25166–25377**. Maintained CSV `bike_specs/1986_motobecane_de_spec.csv`: **12 bikes / 212 specs / 35 links**, using 24 existing canonical labels, source `1986 Motobecane (DE) catalogue`, countryDE. Models: C662E Super Record, C502 Le Champion, C153S Jubilé Sport, EC122 Nomade, BC121 Nomade, C352E Super-Mirage, KC152/KC152D MirageII, EXD102 Super-Tour, EGT40 Grand Touring, ETT22 Tandem Interclub and T50 Tracker. All sixteen public preview pages recovered; specification/portrait pages2–15 visually read, with independent page transcription and targeted rechecks. KC152D is explicitly the ladies' partner of KC152 and qualifies under the existing mixte rule. Its colour/weight are not explicitly assigned in the shared prose and remain blank. T50 has an adult56cm frame; youth/adult marketing does not make it a junior-only exclusion.
- Excluded city/utility models EXM52R, EXM52, EXD52 and EBDC33; junior22-inch B55F/B55D and BMX MX230F. The user approved the presented12-model load with upright EXD102D, EGT30/EGT30M and E16.4/E17.4 excluded. Their omission is a scope decision, not another ingestion task.
- Source repairs: C153S explicitly says cassette, so its cluster uses **Cassette**, not Freewheel. Its printed tyre line combines MICHELIN and HUTCHINSON HP22; retain both rather than resolve the apparent source conflict. S.ITALIA belongs to blue handlebar tape, not the saddle. KC152/KC152D tyre wording is generic `Hochdruck-Pneus`, not a PRESTIGE model. C352E's panel runs bar/stem text after the headset without a Lenker heading; these are separated structurally. Its Naben line describes only the Maillard700SH cluster, so no hub maker is invented. C502's `bikonisch` rear stays are recorded as biconical, not inferred double-butted. The unclear C153S fork trade name and ETT22 headset trade name are omitted, retaining readable fork28x19 and Tandem respectively; uncertainty stays in ignored CatalogPage/notes. ETT22 teeth14/16/19/22/26 and T50 printed180mm cranks independently rechecked. All stored cells fit255 characters; no catalogue/page citations enter display values.
- Supported mappings include Triomphe headset2969/brakes585/crank1515/pedals3719; Stronglight200 **11312** and standard100 triple **11311**, rather than LX variants; Nervar3020 **10981** and2010 **10984**; Weinmann405 **1117** and broad500 identity **8636**; MaillardCX650→CXC650 **3829** andCX500→CXC500 **10986**; MavicMA40 **5077** andModuleE **5087**; Rigida1320 **9895** only where associated tyres explicitly700C; SRCT-P5E **11316**, CTP6 **5861**; Sedisport/plainNK **8765**, not Delta1402; HuretEco **8796/4399**. MichelinHi-LiteCompetition→Comp **6835**, suppressing the automatic1996 HiLite10530 match. [Deliberate NULL decisions](../link-decisions.md#german-motobecane-1986--prepared-link-review-2026-11-19) record the unresolved generations and source conflicts.
- Applied component availability amendments: MichelinElan **6834**, `year_to1985→1986`, oldsource381, from explicit700x23C fitment p.15; Nervar2010/2011 **10984**, same1985→1986/oldsource381, from named2010 double40x52 p.13; SRMTP-100 **10472**, same1985→1986/oldsource355, from sealed-bearingMTP1009/16 p.9. Preserved year_from1975/1985/1983 respectively; all three source_ref values are now465. The SR catalogue establishes MTP100's sealed bearings/threading and distinguishes cup-and-coneMTP110/10473; missing maker text in the bike panel does not require inventing an identity. These are dated fitment/availability extensions, not proof of manufacture endpoints. The old source/date values above permit restoration. No new component identities, merges or description changes.
- **2026-12-15, EXD102 Super-Tour brakes.** Spec **25320**, `WEINMANN Symetric; Teflon-coated aluminium cable housing`, now links to Weinmann Symetric family row **8339**, whose end year moved from 1983 to 1987. The earlier hold concerned the black- and red-label rows, which are now merged into 8339. A scoped 1986 override carries the link. [Evidence, validation and rollback](../../../ingest-component-catalog/references/known-catalogs/weinmann.md#symetric-label-colours-on-stamped-specimens--merge-applied-2026-12-15).
- **Validation:** all537 statements applied with exactly one source,12 bikes,212 specs and three component updates; all537 statements rerun with **zero rows affected**. Direct readback matches every model/year/category/size/colour/weight and all212 canonical/raw labels, values, component IDs includingNULL and source465. Independent generator/live comparison:212 unchanged, zero gained/lost/changed/missing/ambiguous. Hashes of existing bikes/specs/sources/brands/labels and unaffected component records are identical before/after. No new date conflicts or duplicate specs. Whole-DB integrity remains zero errors, with the same1985 review findings as before; none involves the inserted bike/spec rows. All107 previous catalogue SQL outputs remain byte-identical after scoped generator changes, and all13 test files pass. Michelin/Nervar/Sakae duplicate reports have no candidate involving the amended IDs; explicit CT-P5E11316 remains distinct from CT-P5.
- **Scan recovered during the subsequent ingestion preparation:** the replacement [Velopedia archive](https://velopedia.online/veloTable) uses **record 1352**, inventory **2332**, filename `2332_1986_Motobecane_Katalog_1`, folder `1786369011900197`; old record1507 now refers to another document and must not be reused as a current ID. Public search: POST `/table/get/data` with `process=getData`, `paramTypeId=dataTable`, `paramType=table`, `page=1`, `limit=100`, `sort=docYear`, `direction=asc`, `query[freeSearch]=Motobecane`. Public page previews: POST `/table/get/preview`, `process=getPreviewData`, `id=1352`, `limit=10`, `page=1` then `page=2` (ten plus six base64 JPEGs). Cover and back imprint now **visually confirmed**: Programme1986 and Deutsche Motobecane/Bielefeld, marketDE. This supersedes the earlier image-unavailability limitation below; the original download links remain obsolete. After readback and the zero-change rerun, task SQL, downloaded previews, transcriptions, crops, helpers, backups and validation snapshots were removed. The maintained CSV, current source/retrieval recipe, source465 and these notes retain the evidence and decisions.
- Initial indexed-text verification (superseded by visual recovery above): [Velopedia document 1507](https://www.velopedia.online/Document/Show/1507), [16-page PDF](https://www.velopedia.online/File/SmallPdf/Motobecane/Motobecane%20Katalog%201986?token=). The web tool still retrieves indexed PDF text: PDF p.1 explicitly has **Programm ’86**, supporting the **1986 model-year edition**, rather than merely an archive-year guess. This does not establish its printing date. PDF p.16 names **Deutsche MOTOBECANE GmbH, Aachener Straße 23, 4800 Bielefeld 14**, supporting **DE** market. At that earlier stage these findings were from indexed text; all sixteen pages have since been recovered and inspected.
- The indexed text includes road specification panels: C 662 E Super Record pp.10–11, C 502 Le Champion p.12, C153 S Jubilé Sport and EC122/BC121 Nomade p.13, C352 E Super-Mirage pp.14–15, KC152/KC152D Mirage II p.15. Spacing/codes in damaged OCR were subsequently checked against the recovered previews. **Super Record is the bicycle name**: the C662E equipment panel repeatedly specifies Campagnolo TRIUMPH; do not map its components to Super Record from the bike name. Other sections include touring, tandem, MTB, city, junior and BMX models; apply scope rules before extraction.
- Direct retrieval of both old URLs redirects from `www.velopedia.online` to the bare host and returns **404**. PDF screenshots and the old preview image also fail. The current homepage serves a replacement application. Indexed OCR is badly damaged in some panels, especially pp.13/15; it is insufficient for a faithful full CSV. The recovered current previews supersede this initial extraction limitation; do not restart that recovery task. Do not repeat the dating hunt solely because the archive title was previously uncertain.
- Preflight found no German1986 catalogue source or Motobecane bikes with year_from1986. The subsequent approved load and exact validation are recorded above; the earlier no-load result is superseded.

## German 1986 English translation — applied 2026-11-19

The source-465 load above left the touring/tandem/MTB prose and several colour
and tyre values in German. English normalization is applied in the DB and maintained
`bike_specs/1986_motobecane_de_spec.csv`: 53 spec values and five bike colours.
Most changes concern EXD102 Super-Tour, EGT40 Grand Touring, ETT22 Tandem
Interclub and T50 Tracker; C153S tyre wording and KC152 colour are also covered.
Model/maker names, codes, dimensions, ratios and catalogue ambiguities remain.
Examples: `Sportsattel` → `Sport saddle`, `Nachtblau` → `Night blue`,
`Feinrasterung-Schalthebel` → `Fine-ratchet shifters` (not an invented indexed
model); LM is expanded to alloy. The mixed Michelin/Hutchinson tyre text is
preserved. Compound brake and wheel descriptions retain their original scope.

After explicit user approval, 60 transactional statements applied **53 spec
text updates and five bike colour updates**, matching IDs, source 465, old
values and component IDs. The second load affected **zero rows**. No rows were
inserted/deleted and no links or provenance changed. Bikes/spec IDs remain
1444–1455 / 25166–25377. Colour updates: bike1450 `Elektron-Blau` → `Electron
blue`; 1452 `Diamant-Silber` → `Diamond silver`; 1453/1455 `Nachtblau` → `Night
blue`; 1454 `Weiß` → `White`. These correct the partial translation in the
original load above. Source465 remains the German-market catalogue.

Direct snapshot/readback comparison verified every field across all12 bikes
and212 specs: exactly53 value_text and five colors changes, plus automatic
spec updated_at timestamps; all other fields and all35 links unchanged. No
duplicate specs. Shared generator/live comparison for the maintained CSV:
**212 unchanged; zero gained/lost/changed/missing/ambiguous**. Do not restore
German values from an older CSV: value-based spec insertion would duplicate
rows. The maintained CSV is gitignored; the English values and generator
keys must be kept together. SQL, backups, baseline/preview snapshots,
translation dictionary and temporary helpers were removed after validation.

Two English override keys retain the reviewed Stronglight 100 triple 11311 and
Sakae CT-P5E 11316 links; German keys remain compatible. A bike/year-scoped NULL
for EXD102's generic `Sport saddle` prevents the translation alone from linking
unrelated component 8860. Full before/after generated comparison: 108 CSVs,
23,380 spec mappings, **zero link changes**; source465 remains 12 bikes / 212
specs / 35 links. All translated cells fit 255 characters; residual German
prose search is clear. All 13 test files pass. Readback and the zero-change
rerun completed successfully as recorded above.

## 1986 German 105 and Triomphe link corrections — applied 2026-11-19

User reported the 1986 Shimano 105 date gap and missing Campagnolo TRIUMPH
links. Read-only live audit confirmed the stored NULLs and the 1985/1987 gap
between the main Golden Arrow / 1050 records. Dates do not automatically gate
the generic matcher: the immediate blockers were explicit/scoped overrides,
including duplicate New 105 keys whose later object entries shadowed earlier
entries. The corrections below were approved, applied and validated.

**Evidence re-read:** source465's public Velopedia previews (record1352,
same retrieval recipe above), cover p.1, C662E portrait/detail pp.10–11 and
C153S p.13. Cover explicitly says Programme86. C153S repeatedly names
SHIMANO105NEW, double42/52T and six-speed cassette. This is matched to the
contemporary named New105 family, not inferred from the bare number105 alone.
Shimano source74's original [August1986 catalogue](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1986.html),
scans14–17 and24, were visually checked: scans14–15 explicitly introduce
New105; scan16 codes RD/FD/SL/HP/PD-1050; scan17 codes FC/BB/BR/FH-1050 and
BL-1050/1051; scan24 prints ©Aug.1986. Code-to-bike links remain a named-family
crosswalk, since the bicycle panel does not print the component numbers.
Original images follow `00_main_images/shimano_bicycle_system_components_1986_scan_NN_main_image.jpg`.

**Applied date corrections:** the twelve existing rows below moved
year_from **1987→1986**, recording maker-documented calendar-year availability.
This is not an asserted manufacture start; the former 1987 model-year
interpretation cannot erase the explicit August1986 attestation.
All year_to values stay1989 except PD-1050/3953, which stays1988.
Set source_ref74 alongside the guarded date change. Every other field was retained.

| ID | Component | Previous source_ref |
| --- | --- | --- |
| 122 | Shimano BB-1050, 105 | 81 |
| 406 | Shimano BL-1050, SLR 105 | 74 |
| 407 | Shimano BL-1051, SLR 105 | 74 |
| 953 | Shimano BR-1050-49, 105 (short 49 type) | 81 |
| 954 | Shimano BR-1050-57, 105 (long 57 type) | 81 |
| 1778 | Shimano FC-1050, 105 | 81 |
| 2462 | Shimano FD-1050-B / FD-1050-F, 105 | 74 |
| 3083 | Shimano HP-1050, 105 | 74 |
| 3523 | Shimano FH-1050, 105 | 81 |
| 3953 | Shimano PD-1050, 105 | 74 |
| 4449 | Shimano RD-1050, 105 | 74 |
| 6130 | Shimano SL-1050 (BCAI / BCBI / FCAI / FCBI / FAI), 105 SIS (6sp) | 74 |

**Applied link fills**, all previously NULL, source465:

| Spec | Bike | Label | Linked component |
| --- | --- | --- | --- |
| 25207 | C153S Jubilé Sport | Headset | 3083 HP-1050 |
| 25211 | C153S Jubilé Sport | Crankset | 1778 FC-1050 |
| 25215 | C153S Jubilé Sport | Front Derailleur | 2462 FD-1050 |
| 25216 | C153S Jubilé Sport | Rear Derailleur | 4449 RD-1050 |
| 25180 | C662E Super Record | Front Derailleur | 2314 standard Triomphe |
| 25177 | C662E Super Record | Hubs | 3277 low-flange Triomphe 922/000 |

TRIUMPH was already correctly mapped for the Campagnolo headset, brakes,
crank and pedals. The front's former LX hold was too broad: this is a double
with a six-speed rear, whereas2319 is the LX triple-set front. P.11's front
detail and p.10's small-flange hub portrait support the standard front and
922/000 pair; the latter attribution uses visible flange construction,
not a printed maker code. No global Triumph spelling alias is introduced.
Scoped bike/year rules preserve the source wording and the reviewed identities.

**Subsequent 2026-11-27:** BR-1050 reach variants were combined as family 953; 105 brakes spec 25210 linked NULL → 953. Reach remains unprinted, and the earlier NULL decision is superseded.

**Still deliberately NULL:** Triomphe rear25181 cannot choose4155 versus4157
from the available portrait;
cassette25221 has no established separately loaded model crosswalk. Do not
link a Cassettes spec to the FH-1050 hub assembly. Those are remaining evidence
decisions, not automatic new hunt tasks.

**Implementation/validation:** consolidated the front/rear/brake
New105 keys into their existing range entries; kept later1987–89 choices.
Full comparison across108 loaded catalogues/23,380specs adds exactly the six
links above; all15 pre-existing lost findings are identical, with no new lost,
changed, missing or ambiguous mappings. Existing13 test files pass, including
a new regression for both 1986 derailleurs, wrong-bike/year exclusions and
preserved later-year matches. No component identity is added/merged/retitled;
no CSV, displayed value, bike, label or existing non-NULL link is changed.

**Applied readback:** guarded SQL affected exactly twelve component rows and
six bike_spec rows. Readback checked every field of the twelve components
(including image hashes) and all212 source465 specs: only the approved
year_from/source_ref and six NULL→ID changes occurred. Source465 now has
12 bikes / 212 specs / **41 links**, up from35. The three explicit holds above
remainNULL. No component identities or duplicate pairs were introduced.

Post-load comparison across all108 loaded catalogues/23,380specs has zero
gained/changed/missing/ambiguous findings; all15 pre-existing lost findings,
catalogue scopes and file coverage match the original baseline exactly.
An immediate rerun affected **zero component rows and zero spec rows**.
The completed TODO and task scratch were removed after validation; URLs,
page evidence and retrieval instructions above preserve the sources.
For restoration, the previous year_from was1987 for all twelve rows and
previous source_ref values are in the table; the six listed links wereNULL.
Check the current values against this applied state before restoring anything.

## Recovery worklist reconciliation — 2026-11-20

The completed recovery pass and subsequent ingests supersede the broad active
“recover remaining” worklist item. Usable recovered material has been applied:
1986/87 MBK five-model partial, 1988 MBK catalogue and 1989 Motobecane EC185
Mirage 8 leaf. This does not establish complete edition coverage. Still absent:
remaining 1986/87 adult pages, 1987/88 Motobecane adult specification pages,
other 1989 programme leaves, an independently dated 1990 edition and a 1970–72
catalogue. Earlier sections retain exact source/holder leads and search limits.

No new source lead was supplied in this reconciliation. Do not repeat the
completed archive/holder search solely because those gaps remain. Reopen
only if a newly accessible scan or confirmed shareable copy surfaces.
The attributed-1991 Course
brochure was subsequently recovered more fully and loaded as c.1991 above;
only firm publication-date evidence remains wanted for that brochure.
No source files, CSVs, generator mappings or database rows changed.

## MBK bicycle catalogue backlog — source review 2026-11-19

User switched from component work to considering Motobécane/MBK bike ingests.
Read-only live check confirms editions grouped c.1973 through 1986, including
separate 1985 general and French c.1984–85 sources; no later MBK bike source
was returned. This is edition coverage, not proof that every model/market is
represented. The 1984 GB source currently has 13 bikes; use live queries rather
than the older 12-bike snapshot below. No source, bike, component, CSV or
generator changes were made in this review.

**New accessible collection:** TobecOnline thread 10627, “Les vélos”,
[page 2](https://www.tobeconline.fr/forum/viewtopic.php?t=10627&start=10) and
[page 3](https://www.tobeconline.fr/forum/viewtopic.php?t=10627&start=20),
posted by jack177071. The web reader initially returned 403 on the www host;
ordinary curl fetched the HTML and original public attachments successfully.
Attachment URLs below omit disposable forum session IDs.

- **Best next road-ingest candidate: brochure attributed to 1991, Course.**
  Four photographs, attachments
  [6571 cover](https://www.tobeconline.fr/forum/download/file.php?id=6571),
  [6572](https://www.tobeconline.fr/forum/download/file.php?id=6572),
  [6573](https://www.tobeconline.fr/forum/download/file.php?id=6573) and
  [6574](https://www.tobeconline.fr/forum/download/file.php?id=6574), all
  downloaded and visually checked. The three spreads show ten complete road
  bikes: Record Max C977, Super Record C477, Trainer C207/C207D, Super Leader
  C147/C147D, Leader C137, Super Sprint C127/C127D and Sprint C117. The D
  models are explicit mixte road partners. Printed prose names equipment such
  as Campagnolo Athena, Shimano 300 EX, Sachs 2500 and SunTour; these require
  normal model/category/era reconciliation, not automatic whole-group links.
  Equipment coverage is short portrait prose, not a complete specification
  table; no parts may be filled from photographs or neighbouring models.
  **Dating remains to verify:** 1991 is the poster's heading (7 March 2024),
  not a visible cover year. The C977/C477 spread captions the Tour de France
  1990, which establishes 1990 or later, not a uniquely proven 1991 model year.
  Recover a matching dated cover/imprint or period model list before assigning
  a firm year. MBK branding is explicit; the subsequent1986/87 ingest below
  establishes MBK brand14 for explicitly MBK-labelled sources. The subsequent
  fuller recovery and c.1991 ingestion above supersede this initial preparation gap.
- **Attributed 1990 Loisir, partial:**
  [6534 cover](https://www.tobeconline.fr/forum/download/file.php?id=6534) and
  [6535 spread](https://www.tobeconline.fr/forum/download/file.php?id=6535)
  were visually checked. The spread names Randonnee/CT15 and Interclub/TT22
  alongside Country R21D/R21 city-style bikes. CT15 and the tandem are possible
  in-scope candidates, subject to a complete scope/source review; their small
  portrait descriptions are sparse. The cover does not print a year.
  Separate [attachment 7054, “1990 5.jpg”](https://www.tobeconline.fr/forum/download/file.php?id=7054)
  is another brochure/leaflet page, showing small-wheel youth models and a
  Bobigny commercial address. Do not join it to the Loisir brochure merely
  because the filenames share 1990. It supplies no adult road spec table or
  independent printed year.
- **1988 dated price list, excluded as a bike-ingest source:**
  [7057](https://www.tobeconline.fr/forum/download/file.php?id=7057), visually
  checked, explicitly says 1er juin 1988 / Tarif Bicyclettes. This surviving
  page is BMX and children's models, with part of the price column obscured.
  It is not an adult-road specification table and does not date the other
  brochures. [eBay 188879659886](https://www.ebay.fr/itm/188879659886) is an
  bicycle catalogue lead subsequently recovered as nine public photographs:
  printed1988 cover and01/88 imprint now verified; see the
  [1987–90 recovery](#19871990-catalogue-recovery--2026-11-19) below.
  The price-list exclusion still stands. No purchase or contact was made.
- **Later unreviewed leads in the same collection:** 1992 Course attachments
  6577–6579 and VTT 6583–6584, plus 1991 Loisir 7055–7056, are indexed on page
  3 but were not downloaded/read. The 1989 entries on page 2 are explicitly
  children's range; do not treat them as an adult-road backlog. The similarly
  named `1990_MBK.pdf` on the Motobécane club S3 host contains mopeds and is
  excluded. No inference about bicycle coverage follows from that file.

Recorded the new dating/preparation action and narrowed the existing edition-gap
task. Task-only HTML and the eight inspected photographs were discarded after
recording their URLs and limits; no DB mutation or mapping validation was needed.

## 1987–1990 catalogue recovery — 2026-11-19

User requested another recovery attempt for the1987–90 gap. Recovered **21
original public photographs**, all visually inspected, retained as source
deliverables at `bike_specs/sources/motobecane_mbk_1987_1990/` (gitignored).
`sources.json` there records each original URL, role, byte size and SHA-256.
The directories below are relative to that folder. These are partial source
sets, not four complete recovered editions. No CSV, SQL or DB changes made;
no purchase or contact undertaken. Listing/forum HTML and viewing derivatives
were discarded after source verification; original photographs remain.

**1988 MBK — strongest next ingest source.**
[eBay188879659886](https://www.ebay.fr/itm/188879659886) supplies nine public
photographs, all downloaded and inspected. Photo1 prints **Catalogue1988 /
VTT Course et Loisir**; photo2's rear panel explicitly prints **Edition01/88**
above MBK Industrie / Sté Nouvelle Motobécane and Saint-Quentin/Pantin
addresses. Dating is primary-page evidence, superseding the former
seller-attribution-only hold. French-language publisher/address evidence is
preserved; confirm market during preparation. The subsequent1986/87 ingest
below establishes MBK brand14 for explicitly MBK-labelled sources.

- `1988_mbk/ebay1988-1.webp` is the cover; photo2 is the mountain-bike
  specification table with the dated imprint; photo9 is the two-page
  Course/Randonnée/1/2Course/Tourisme specification table. Photos3–8 show
  six portrait spreads. This is useful specification coverage, **not proof
  of a complete catalogue**: several table models lack recovered portraits.
- Road portraits include KevlightC910, ProlightC757, ProRacerC658,
  SuperRecordII C656, SuperRecordC659, TeamChampionC456, ChampionC455,
  TriathlonC355T, SuperMirageC354, MirageC224, Mirage18 C234/C234D,
  TrainerC154/C154D, SuperSprintC124 and SprintC114. The tables also cover
  GrandTouring and additional sports/tourism models requiring scope review.
  The MTB table names TrackerHi-Tech MT50, RangerHi-Tech MT40,
  AventureMT30/MT30D and BaroudeurMT10. Do not transfer equipment from the
  separately recovered undated MT521 extract below.
- Racer55C25 is explicitly junior7–11; Trappeur24/20 are explicitly junior;
  the Romantic spread includes children and city models. Exclude those under
  the existing scope rules. Do not ingest every table column automatically.
- Portraits and table differ in some model wording: preserve the printed
  distinction (e.g. Champion versus table LeChampion). Transcribe/reconcile
  individual cells before generating; do not resolve small/blurry text by
  guessing. No component links have been selected yet.
- Original images use `https://i.ebayimg.com/images/g/<key>/s-l1600.webp`.
  Photo keys1–9: `sp4AAeSwZ3hpenNC`, `rTwAAeSwx5lpenNG`,
  `wCgAAeSwj9dpenNG`, `wZcAAeSwKVBpenNA`, `tWgAAeSwOI5penNI`,
  `x6gAAeSw-JdpenNI`, `wuIAAeSwGQlpenNA`, `tqcAAeSwqxdpenNE`,
  `reMAAeSwZpxpenNE`. This preserves retrieval if the listing changes.

**1986/87 MBK Course et Loisir — dated cover, partial road spreads.**
[Rennrad-News page54, Vintage-Racer post1064](https://www.rennrad-news.de/forum/threads/les-aventures-de-motob%C3%89cane.119041/page-54)
shares two readable spreads attributed to1986–87, now saved in
`1986_1987_mbk/`. They show Tri-Delta / ProRace, then SuperRecordC662CA,
SuperMirageC352 and TriathlonOlympiqueJO392 with portrait prose. Original
attachments [867796](https://www.rennrad-news.de/forum/attachments/1986-87-s1-jpg.867796/)
and [867797](https://www.rennrad-news.de/forum/attachments/1986-87-s2-jpg.867797/).
The same collector's earlier
[cover comparison846470](https://www.rennrad-news.de/forum/attachments/20201010_212912-jpg.846470/)
visibly prints **Catalogue1986/87** beside the matching1988 cover. This supports
the combined edition, not a uniquely1987 publication date. No full spec table
or remaining pages recovered. The same page54 supplies clearer copies of two
1988 spreads, attachments867798/867799, retained under `1988_mbk/`.

**1987/88 Motobécane Gamme bicyclettes — date confirmed, adult pages missing.**
[LeMasterBrockers listing](https://www.lemasterbrockers.com/auto-moto-brochures-fiches/brochures-catalogues-moto/brochure-motobecane-bicyclettes-1987-1988.html)
has three public original photographs, saved under `1987_1988_motobecane/`.
Cover visibly prints **Gamme bicyclettes1987/88**; back visibly prints
**Edition08/87**. The third photograph is a children/city spread, not an adult
road specification source. Seller lists12pages and adult candidates including
C502/BC125/CT11/CT22/TT21, but those pages were not recovered: the seller's
inventory cannot supply missing specifications. Do not combine this brochure
with the differently titled MBK1986/87 road edition. Public image URLs use
`https://media.cdnws.com/_i/266382/<key>/brochure-motobecane-bicyclettes-1987-1988.jpeg`,
keys `13483/962/87` (back), `13484/2920/88` (cover), `13485/2604/89` (spread).

**1989 Motobécane — dated programme and one usable specification leaf.**
[Rennrad-News page53, ElliRadler post1049,3October2020](https://www.rennrad-news.de/forum/threads/les-aventures-de-motob%C3%89cane.119041/post-4814861)
has three original photographs, saved under `1989_motobecane/`:
[843312](https://www.rennrad-news.de/forum/attachments/92b1e34c-b6d0-4cf5-a8c8-c17800c64f53-jpeg.843312/)
prints **Programm’89**;843313 only shows the binding; and
[843314](https://www.rennrad-news.de/forum/attachments/e759aa9e-6a8e-465e-aecc-ce3b1dbb4867-jpeg.843314/)
shows **Mirage8, EC185**, a complete drop-bar touring/sports bike with a
German-language specification panel. Printed named equipment includes SakaeCAC,
MaillardCX500, Huret-RivalSDS8/8, Weinmann570, Rigida13/20 and HutchinsonHP22.
The year association comes from the leaf and dated cover being shown in the
same owner's catalogue post; the leaf has no independent date or market
imprint. Verify before using a firm country/source assignment. This is one
usable model leaf, not a recovered complete1989 programme. Other leaves remain
wanted from this specific source.

**1990 — additional MTB extract, date remains attributed.**
[TontonVélo topic12926](https://forum.tontonvelo.com/viewtopic.php?t=12926)
posts [attachment87525](https://forum.tontonvelo.com/download/file.php?id=87525)
as1990, now retained under `1990_mbk_attributed/`. The image names
TrackerHiTech **MT521**, eleven ColumbusCromor-Or tubes, ShimanoNewDeoreXT,
21speeds and a rearU-brake. It contains no visible printed year. This adds a
readable model-specific extract to the already reviewed attributed1990Loisir
fragments; it does not establish a dated complete1990 edition.

**Other checked leads/limits:** TobecOnline10627 pages1–2 yielded no new
1987–90 adult spec pages beyond the recorded1990Loisir material; its1989
material remains children's range. Collector bastini explicitly mentions
owning1989 model sheets in
[RecordMax discussion](https://www.velovintageagogo.com/t11939-mbk-record-max-1991),
but the catalogue actually posted in the linked VieuxPapelards thread is
[1991Course](https://www.velovintageagogo.com/t11952-catalogue-mbk-gamme-course-1991).
It is not a recovered1989 source. BMX-only23mag pages, modern specimen
discussions and the previously excluded1990mopedPDF do not fill the adult
catalogue gaps. Broad French/English/German searches found no additional full
1989/1990 bicycle scan in this pass. Reopen sourcing for the specific missing
pages/dated editions, using these holder leads rather than repeating those
unproductive search results.

## MBK Catalogue 1988 ingest — applied 2026-11-20

User chose this TODO item, decided scope, market and conflict handling (below) and approved the reviewed SQL with “apply”. **Applied and validated.** Maintained CSV `bike_specs/1988_mbk_spec.csv`
(gitignored) was transcribed from the retained photographs in
`bike_specs/sources/motobecane_mbk_1987_1990/1988_mbk/`: road table photo9,
MTB table photo2 and portraits photos3–7. Cells are stored in English.
Catalog Page cites the photo and table column; no printed page numbers exist.

**Source/brand/date:** generator edition `1988_mbk_spec.csv`, label **MBK
Catalogue 1988, VTT Course et Loisir (FR)**, country **FR** (user's call:
French maker imprint, MBK Industrie Saint-Quentin / Pantin, and Réseau M dealer
branding; no prices). Cover prints Catalogue 1988; back cover prints Edition
01/88. Brand MBK (14); single year 1988.

**Scope: 22 bikes.** The 1988 road table/portraits give 17: C910 Kevlight, C757
Prolight, C658 Pro Racer, C656 Super Record II, C659 Super Record, C456 Team
Champion, C455 Le Champion (table wording; the portrait says Champion), C355T
Triathlon, C354 Super Mirage, C234 / C234 D Mirage 18, C224 Mirage, C154 / C154
D Trainer, C124 Super Sprint, C114 Sprint and MGT41 Grand Touring. The MTB table
gives MT50 Tracker Hi-Tech, MT40 Ranger Hi-Tech, MT30 / MT30D Aventure and MT10
Baroudeur. Ladies' D versions are separate rows, using the table's starred
ladies' sizes. **Excluded:** Racer 55C25 (junior, 7–11), Trappeur 24/20
(junior), Road R40/R40D (Tourisme, Helvetia raised bars, no drop-bar men's
version), Romantic (city). Super Sport D30, Grand Sport D20 and D10 (1/2
Course) are also excluded, by the user's choice: the table gives no bar bend
and there are no portraits.

**Transcription limits:**

- Frame-height digits for Pro Racer, Super Record II/Super Record, Team
  Champion and Le Champion are not resolvable in the photo, so Frame Size is
  blank for them. Kevlight and Prolight use the portrait counts and the
  legible table sizes.
- Where the table and portrait conflict, the table is stored (user's call):
  - Pro Racer: Wolber Corsa tubulars and Maillard CX 700 D pedals; the portrait
    says Clément tubulars and Mavic pedals and rims.
  - Kevlight tyres: the table's third word is unreadable, stored as Clément
    tubulars.
  - Kevlight and Pro Racer chain: the second word ("NK"?) is unclear; only
    Sedisport is stored.
- "Tubulaires Dural" rims sit with clincher Hutchinson HP22 tyres, so they are
  stored as "printed tubulaires", not as tubular rims.
- Grand Touring seatpost is "Dural SRE 105" as printed.
- The derailleur row prints AV over AR, so two-line cells are split
  front/rear. Single-name cells fill both.

**Prepared links: 104 of 390 specs.** These were added as generator overrides
scoped to 1988 (or to named bikes):

- New 105 = the 1050 series: FD 2462, RD 4449, headset 3083, crank 1778
  (Biopace included), pedals 3953, hubs HB-1050 3524. This follows the 1987
  Miyata and 1988 Peugeot FR readings.
- Plain Sedisport 8765, not Delta 1402, as in 1986/87.
- Chorus hubs 3249 (722/101), not 1990 3250. Omega Strada Hardox 4957.
- Le Champion MA2 8177 Argent (the portrait says silver-anodised).
- Hi-Lite Competition 6835. Hutchinson HP 22 "U" 10972. Mundialita 5497.
- Maillard 700 SH 7-speed 8133. CX 700 D 10989.
- Nervar 3023 triple 10983. Deore XT crank FC-M730 1810.
- Aris New Success hub 3509. Huret Rider indexed (MT30): front 8962, rear 8958.

Automatic links accepted: Chorus group rows, Stronglight 107/A9 3112, Aris
New Success/Rival, Huret Eco/Club, Maillard CXC 500/550/650, Mavic GP4/MA40,
Bio Turbo, Triplex Aero, Deore XT M730 derailleurs/pedals and Weinmann AG 570.

**Date review flags (not changed):** 1988 attestation falls outside these dates:

| Row | Recorded dates |
| --- | --- |
| Aris Rival FD 2440 / RD 4417 | 1989– |
| Huret Eco front 8796 | to 1987 |
| Stronglight A9 3112 | to 1986 |
| 700 SH 8133 | 1982 |
| Nervar 3023 10983 | 1985 |

No component row was changed. Leave-unlinked calls are in
[link decisions](../link-decisions.md#mbk-catalogue-1988-fr--applied-link-review-2026-11-20).

**Validation before load:**

- All cells are ≤255 characters; the citation is 190 characters.
- No existing 1988 MBK/Motobecane bikes.
- `compare-bike-links.js` over the 109 loaded catalogues (23,410 specs) shows
  the same 15 pre-existing lost findings and zero gained, changed, missing or
  ambiguous. Only the new CSV was skipped as unloaded.
- 14/14 test files pass.

**Applied readback:**

- The 967-statement load inserted source **482** (country FR, 190-character
  citation), bikes **1461–1482** and specs **25408–25797**: exactly 22 bikes,
  390 specs and 104 links.
- Existing brand 14 and all 18 labels were reused without updates. Every spec
  carries source 482.
- No duplicate specs and no dangling component references. Bike and spec
  totals rose by exactly 22 and 390.
- The rerun affected zero rows.
- Post-load comparison (110 catalogues / 23,800 specs): the same 15
  pre-existing lost findings, zero gained/changed/missing/ambiguous, and no CSV
  skipped.
- `quality-report.js`: 0 errors. For the new rows, only the 10 expected
  linked-date review flags in the table above.

Scratch SQL was deleted after validation. Regenerate it from the maintained
CSV and generator edition entry if needed.

## MBK 1988 catalogue-wide component link review — 2026-11-29

**Approved, applied and validated 2026-11-29.** Source **482** is the
French **Edition 01/88**. Reviewed the full loaded edition against road
table photo 9, MTB table photo 2, road portraits 3–7 and the sharper
C910/C757 and C658/C656/C659 spreads. The table takes precedence when
the prose disagrees, per the original ingest decision. The edition now
has **22 bikes, 390 specs and 130 component links**, up from 104 links.
All 26 affected specs previously had NULL component IDs. Spec values,
labels, IDs and source 482 were preserved. [Road table](https://i.ebayimg.com/images/g/reMAAeSwZpxpenNE/s-l1600.webp),
[MTB table](https://i.ebayimg.com/images/g/rTwAAeSwx5lpenNG/s-l1600.webp),
[C910/C757](https://www.rennrad-news.de/forum/attachments/1988-s1-jpg.867798/),
[C658/C656/C659](https://www.rennrad-news.de/forum/attachments/1988-s2-jpg.867799/),
[C456/C455/C355T](https://i.ebayimg.com/images/g/tWgAAeSwOI5penNI/s-l1600.webp).

### Eight supported links applied

| Bikes and specs | Target | Evidence and limits |
| --- | --- | --- |
| C455 Le Champion **25521**, C355T Triathlon **25539** | **953** Shimano BR-1050 brakes | MBK names New 105, and its descriptions identify the complete group. Shimano's August 1986 catalogue lists both BR-1050 reaches for New 105. The subsequent database merge represents the two reaches in one row, so these specs can now link without selecting reach. |
| C757 Prolight **25431**, C658 Pro Racer **25449**, C659 Super Record **25485** | **1101** Weinmann AG Prestige brakes | The road table prints Weinmann 570 Prestige in all three. Source 164 places Prestige in the 570 line and distinguishes it from plain 570 (1129, used on C354) and 570 TOP (1130). The explicit MBK entries attest Prestige fitment in 1988, beyond the row's recorded 1985 end. |
| C757 Prolight rim **25439** | **4879** Alesa / Weinmann 913, at model level | The portrait text names polished, double-eyelet 913. Source 164 ties the 913 to Weinmann and lists polished and anodised finishes. The 1987 Mongoose and 1988 Centurion catalogues also name 700C Weinmann 913 rims. The revised description makes the row's family scope explicit and identifies the reference specimen as 913-630. The hard-anodised 4880 is a separate finish. |
| MGT41 Grand Touring seatpost **25712** | **11343** Sakae/Ringyo SRE-105 | MBK prints Dural SRE 105. The 1987 and 1988 Miyata tables spell it SR SRE-105, also listed by Nashbar in 1988. MBK gives no length. |
| MGT41 Grand Touring pedals **25705** | **10985** Maillard Atom 500RA | MBK prints Maillard RA 500. The May 1985 Motobécane dealer spares book p.16 uses the same wording, cross-referenced to Peugeot's Atom 500 RA. The MBK listing supplies a 1988 fitment beyond the row's 1985 end. |

[Shimano European maker catalogue, printed August 1986](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1986.html),
[Weinmann source 164](https://labibleduvelocataloguesweinmann.blogspot.com/p/weinman-1985.html),
[1987 Mongoose](https://www.vintagemongoose.com/pdfs/mongoose_cat87.pdf),
[1988 Centurion, specification table](https://vintagecenturion.com/literature/catalogs/1988_Centurion_Catalog.pdf),
[913 specimen stamp](https://velobase.com/Pages/ViewComponent.aspx?Enum=107&ID=c5214053-98b0-4926-9c28-e0387862e8b4),
[1988 Miyata table](https://sscycleworks.com/galleries/bike-museum/1988-Miyata-catalog.pdf),
[1985 Motobécane dealer spares, source 381](../../../ingest-component-catalog/references/known-catalogs/motobecane.md).

### Twelve provisional links applied

| Bikes and specs | Candidate | Basis and limits |
| --- | --- | --- |
| C656 Super Record II **25469**, **25470** | **4471** RD-6208 SIS, **1799** FC-6207-BP Biopace double | MBK's portrait text says complete New 600 EX, indexed shifting, Biopace and 12 speeds. The table supplies 42–52T and six rear sprockets. Shimano's early New 600 EX SIS line matches both parts. The two component rows currently end in 1987. |
| C656 / C456 Team Champion **25464 / 25500**, **25468 / 25504**, **25471 / 25507** | **3090** HP-6207, **2481** FD-6207, **3961** PD-6207 | The complete New 600 EX build supports the parts shared by the friction and SIS groups. These are group-based inferences with rows ending 1987. C456's portrait omits an explicit indexing statement. |
| C659 Super Record **25487**, **25488** | **4412** AR 47.2 D rear, **12434** early New Success ARIS double | MBK names the new ARIS group, disengageable indexing and a 42–52T double with a 13–24T six-speed block. The portrait shows a compact rear cage. Sachs technical sheet 501.1 and its period advertising support the short ARIS rear, and the trilingual brochure's 42/52 option supports the crank. The bike photo does not show a legible stamp. |
| C757 Prolight **25434** | **1731** Sachs Huret Rival Sport double | MBK names the Rival ARIS 42–52T double and interchangeable BB cartridge. Sachs source 538 shows a matching road double with 42T and 52T options. The pictured crank and supplied gearing support the inference. MBK omits the Sport suffix and the parts table does not establish the cartridge version. |
| MT40 Ranger Hi-Tech **25738** | **8803** Stronglight Bio Strong 400 LXT | MBK specifies Bio-Strong 28–38–48T. Stronglight source 194 lists ST 400 LXT BIO with the same oval triple combination. A Ranger museum example corroborates the crank family. The installed crank's exact stamp and date remain unverified, and the component is currently recorded as 1985 only. |

[Shimano January 1986 maker catalogue](https://www.disraeligears.co.uk/site/complete_line_of_shimano_system_components_january_1986.html),
[Shimano SL-6208 / RD-6208 instructions](https://si.shimano.com/en/pdfs/si/P-2A/SI-P-2A-000-00-ENG_FRA_GER.pdf),
[Sachs April 1988 ARIS advertisement, PDF p.4](https://provelo.fahrradzukunft.de/pdf/pro-velo-15.pdf#page=4),
[Sachs source 538, scans 6, 10 and 11](../../../ingest-component-catalog/references/known-catalogs/huret.md#trilingual-aris-brochure--applied-and-validated-2026-11-23),
[Stronglight source 194](../../../ingest-component-catalog/references/known-catalogs/stronglight.md#stronglight-les-voies-de-la-performance--the-road-to-performance-brochure-12-pages-c-1985-89-velobase-archive),
[Ranger museum example](https://mountainbikemuseum.nl/en/mountainbikes/mbk-ranger-hi-tech-448).

### Four coded crank models added

Source 482 supports four catalogue model records and six links. The records
use 1988 as the attested year and retain the printed codes, material where
stated and tooth counts. The general Solida specimen records lack these
codes. Nervar prints 3020 separately in the spares book. The 1988 source
establishes fitment and leaves the bolt circle and production endpoints open.

| Bike and spec | Printed identity | Component ID |
| --- | --- | --- |
| C354 Super Mirage **25560**, C224 Mirage **25614** | Nervar **3070**, 42–52T double | **12915** |
| C154 Trainer **25632**, C154 D Trainer **25650** | Solida **75 D**, alloy 42–52T double | **12916** |
| C124 Super Sprint **25668** | Solida **55 D**, alloy 42–52T double | **12917** |
| C114 Sprint **25686** | Solida **32 D**, steel 42–48T double. The portrait text confirms square taper. | **12918** |

[Road table](https://i.ebayimg.com/images/g/reMAAeSwZpxpenNE/s-l1600.webp),
[Sprint portrait](https://i.ebayimg.com/images/g/wuIAAeSwGQlpenNA/s-l1600.webp),
[Solida 5171/5271 and uncoded specimens](../../../ingest-component-catalog/references/known-catalogs/solida.md).

### Application and validation

- The transaction updated 26 existing specs and inserted four cranksets.
  The supported links and provisional group matches use bike/year-scoped
  generator mappings. The four coded crank models match through the normal
  name matcher. Preflight predicted exactly these 26 gains.
- Exact readback verified every spec ID and both catalogue provenance fields.
  The guarded transaction and the separate 993-statement standard
  regeneration each affected zero permanent rows on replay. The comparison
  across 118 catalogues and 24,865 specs retained the same 15 unrelated
  existing findings. All 14 test files passed.
- The database quality report found zero errors and 14 new date review flags
  from the approved links. These are the eight New 600 EX links, three
  Weinmann Prestige links, the 913 rim, Maillard 500RA pedal and Bio Strong
  crank. Existing component dates were preserved. Neither the exact nor
  near duplicate report returned a pair involving any of the four new IDs.
- Component **4879** retains its title, source and dates. Previous
  description: `Alesa 913, Belgium, sold as Weinmann 913: narrow-tyre rim with
  honeycomb tubular-like profile, very rigid, 13mm internal, for 20-28mm
  tyres; polished, silver or black anodized, or hard anodized. 476 grams`.
  Its revised description records the 1988 polished double-eyelet
  attestation and the reference specimen's 913-630 mark and weight.
  To restore the prior state, clear only the 26 spec links still pointing
  at these IDs, remove the scoped mappings, restore that description under
  guard and check references before deleting the four new components.

### Catalogue-wide disposition

- **C910 Kevlight.** Keep existing Chorus links. The dealer parts catalogue
  confirms the styled post family. Separately record the explicitly named
  Syncro kit as a Shifters value if desired, with the exact lever and insert
  unresolved. Two rings and 14 speeds imply seven rear sprockets on the MBK
  configuration. The bare Maillard 700 Course entry cannot select a documented
  six-speed Course or a seven-speed Course Super variant. Retain Clément
  tubulars and Bio-Turbo Special as printed evidence. The tyre qualifier
  remains unclear and saddle trim is unconfirmed. The four road bikes'
  3TTT Grand Prix markings do not distinguish CGP, the second Grand Prix or
  the later dual-groove specimen. Their stem model names remain unreadable.
- **C757, C658 and C659.** Keep the Prolight's **25432 → 2440** and
  **25433 → 4417** as provisional where they are. The dated MBK page attests
  Rival ARIS one year before both DB starts, at family level. It does not
  identify the pictured specimens' precise codes or justify mapping to
  Rival Sport rows. Prolight and C659 shifter candidates are **6113** and
  **6110**, respectively, subject to confirming the mounting and adding
  a Shifters entry. Their 13–24T ARIS blocks, chains and the Prolight hub
  lack exact crosswalks. C659's current **3509** covers the rear only.
  C658's Maillard 700 SH 7-speed system supports a Helicomatic rear
  configuration, but the bare Maillard 700 hub value does not identify
  the front or a complete assembly. Corsa 80 (**6911**) remains a plausible
  C658 tyre candidate. MBK omits 80 and the portrait prose instead names
  Clément. The table's Maillard CX 700 D pedals retain **10989** despite
  the portrait naming Mavic. C757's Tioga headset and Bio-Lycra saddle
  lack a distinguishing model.
- **C656 and C456.** Leave brakes, chain, cluster and hubs open. BR-6207
  and BR-6208 are both possible without visible hardware. A six-speed
  13–23T cluster can be threaded or splined. The later Shimano August 1988
  catalogue also lists six-speed 6400, so sprocket count alone is not a
  generation test. MBK's explicit New 600 EX name and C656's indexed
  Biopace spec favour the earlier SIS group. C456's table does not specify
  crank ring shape. Keep its crank and rear provisional candidates out of
  the link set until clearer evidence.
- **C455 and C355T.** Keep the New 105 links at the documented 1050 group.
  Shimano's charts distinguish FH-1050 / CS-1000 from conventional
  HB-1050, already linked on both bikes via **3524**. MBK calls the cluster
  Roue libre, which is also the generic row heading for known Helicomatic
  and other systems. Preserve existing hubs and leave clusters and chain
  open pending a hub/cluster crosswalk.
- **C354, both C234 Mirage 18s and C224.** Hold the four plain Huret Rival
  rear links. Different cages and body generations fit the text. Keep the
  C354 double Rider front clear of the triple 8962. C354 Helicosport is a
  named rear-hub lead for 3387, but 36 holes and exact configuration are
  unverified and the Hubs value has no separate front. C234 and C224 tyre
  and linked groups retain the observed fitments. Keep the C354 plain
  570 in 1129 and the two C234 triple cranks in 10983.
- **Both C154 Trainers, C124 and C114.** Keep the three Eco front
  links **25630/25648/25666 → 8796** provisional pending the exact front
  construction. The 1988 MBK table explicitly names the Eco pair, beyond
  that front row's 1987 end. The Eco rear 4399 fits the recorded years.
  Maker-only Shimano front/rear on the C114, and its generic running
  gear, lack model-level evidence.
- **MGT41.** Leave Stronglight 100 30–40–50 between ST100T and 100 LXT and
  Duopar Eco between 4276 and 4400. Hélico Compact 6-speed 15–32T does
  not establish 600 SH vs 700 SH. The separate Atom front and Helico
  rear can be handled under the open position-specific hub work once the
  models are known. The MBK–Tange headset, saddle, bars and brakes do
  not give exact models.
- **MT50 Tracker.** Retain the existing M730 front/rear derailleurs, crank
  and pedals. The six-speed M730 group points to HB-M730 **3550** front
  and FH-M730 **3549** rear as candidates for the position-specific hub
  review. It does not justify using the later M732 paired row 3551.
  Shimano offers both front cantilever BR-M730 and rear U-brake BR-M731
  configurations. The MBK table gives only the group, and the modern
  display bike was rebuilt with later equipment. The Shimano 600
  headset and Sakae cockpit remain broad. The seatpost text may refer
  to a quick-release binder rather than a Shimano-branded tube.
- **MT40 Ranger, both MT30 Aventures and MT10 Baroudeur.** Keep Rider
  triple links on both MT30s. Biorhythm **1665** has no chainring spec
  and is dated 1980 only, so confirm the 28–38–48T triple before reusing
  that row. The Ranger's 5-speed Helicomatic makes 600 SH **8130** worth
  checking, and the Aventures' six-speed blocks leave **8131** and
  **8132** as candidates. The table gives no series codes. Diabolo alloy
  Helicomatic hubs, City Country saddles and Sedis VTT remain source
  leads. The Ranger's plain Rival does not establish a particular
  generation. MT10 has maker-only Shimano derailleurs and otherwise
  generic running gear. Retain descriptive frame, fork, tyre sizes,
  unnamed house parts and other generic cells as text across the range.

[Campagnolo parts catalogue 1988](https://velobase.com/CatalogScans/Campagnolo/1988CampagnoloDealerPartsCatalogue.pdf),
[Campagnolo February 1988 Syncro](https://www.disraeligears.co.uk/site/campagnolo_-_syncro_february_1988_version.html),
[Shimano August 1988 SIS chart](https://ebykr.com/library/shimano-complete-line-catalog-1988/),
[Tracker display bike equipment history](https://generationmountainbike.com/project/1988-mbk-trackerhightech/).

## MBK 1986/87 partial road ingest — applied 2026-11-19

User approved the reviewed partial ingest with “apply”. **Applied and validated.** Maintained
CSV `bike_specs/1986_mbk_spec_1986_87_partial.csv` contains the five complete
bike portraits on the two recovered spreads. Independent French transcription
was checked against both original images; stored spec text is English.

**Provenance/date/brand:** original road photographs867796/867797 and the
same collector's cover comparison846470 are retained under
`bike_specs/sources/motobecane_mbk_1987_1990/1986_1987_mbk/`; retrieval URLs
and hashes are in the recovery entry/manifest above. Cover explicitly prints
Catalogue1986/87. Source **477**, label **MBK Course et Loisir (1986/87,
partial)**; bike brand **MBK/14**, as printed, separate from existing
Motobecane. Bikes retain **year_from1986 / year_to1987** rather than an
invented single-year assignment. French-language pages alone do not establish
market, so country remainsNULL. The generator's edition configuration supplies
the label/citation and upper year; other catalogue inserts retain their
existing year handling. The two photographs have no visible page numbers;
references use recovered spread/position, never invented pagination.

| Bike | Printed coverage and deliberate limits |
| --- | --- |
| Tri-Delta | Sloping high-rigidity time-trial/triathlon frame and MBK-team use; no named components, materials, sizes or gearing printed. |
| Pro Race | Made to measure;8 ColumbusSL tubes6/10, reinforced Inexternal welding; MichelinBIBTS23, Mavic rims, Stronglight crank/headset, Weinmann brakes; singular Simplex6600Aéro derailleur has no stated position. |
| C662CA Super Record | Seven frame heights, MBK blue gradient; MA40, Hi-LiteCompetition, Maillard700, nickel-plated Sedisport and maker-only Campagnolo equipment. No ProRace tubes/equipment copied from “derived from”. |
| C352 Super Mirage | Three ColumbusCR-MO tubes, Inexternal welding, six frame heights. The JO392 component paragraph belongs to a separate model and is not copied here. |
| JO392 Triathlon Olympique | Three ColumbusCR-MO tubes, Stronglight200, sealed HélicoSport hubs, Hi-LiteCompetition, blue Epoxy spokes, spare freewheel/inflation provision. Printed JO392 has an O/zero glyph ambiguity; JO is retained. |

All five qualify as complete road/triathlon bikes. The separately offered
SuperRecord frame/fork kit is an option on that complete-bike description,
not a sixth frameset row. No parts are inferred from photographs, nearby
models or the1988 catalogue. Frame geometry/construction is retained under
the existing FrameMaterial label without inventing a material. ProRace's
final nearby tyre caption explicitly says “Peinture rayon Epoxy”; retained
as Epoxy-painted spokes, with that caption-position attribution recorded.

**Applied rows:** one new brand and one source; **5 bikes /30 specs /5
linked specs across4 existing components**. All16 canonical spec labels
already existed, at the generator's expected sort positions; no new label or
label-order change occurred. No component insert, merge, retitle, deletion
or existing bike/spec change occurred. All cells fit255characters.
Labels: FrameMaterial, Headset, Brakes, FrontDerailleur, RearDerailleur,
Groupset/Components, Crankset, Pedals, Seatpost, Hubs, Rims, Tyres, Freewheel,
Chain, Spokes and Extras.

| Bike / label | Printed value (English CSV) | Existing component |
| --- | --- | --- |
| Pro Race / Tyres | Michelin BIB TS23, flexible bead; special Mavic rim | 6831 Michelin BIB TS-23 |
| C662CA / Rims | Mavic MA40 | 5077 Mavic MA40 |
| C662CA and JO392 / Tyres | Michelin Hi-Lite Competition | 6835 Michelin Hi-Lite Comp, two specs |
| C662CA / Chain | Nickel-plated Sedisport | 8765 Sedis Sedisport |

**One applied component correction:** ProRace explicitly names BIBTS23 in
the1986/87 edition. Guarded update for6831 changed **year_to1985→1987** and
source_ref **259→477**. year_from1980, title,
description, UUID `57782B78-8877-4E69-AA87-DC0F3A9F051A`, image and every other
field remain unchanged, verified by exact readback including the image hash. This is catalogue availability, not a manufacture
endpoint. Previous date/source above are restoration values; check the applied
state before restoring. Its ten existing Peugeot bike links remain untouched.
Michelin duplicate report has no candidate pair involving6831; no new identity
or duplicate is introduced by this attestation.

**Reviewed NULLs:** bare Campagnolo does not identify a SuperRecord groupset;
bare Stronglight/Weinmann/Mavic do not identify models. Unqualified Maillard700
lacks cluster speed/variant. JO392's Stronglight200 does not distinguish
standard11312 from200LX1889; sealed HélicoSport does not establish3387's
QR/36-hole/5–6-speed version. The Simplex6600Aéro wording is stored under
Groupset/Components with its unspecified position, not invented front/rear
assignments. No generic hunt tasks are created for these decisions.
The [2026-11-29 applied review](#mbk-198687-catalogue-wide-component-link-review--2026-11-29)
supersedes the original market, Pro Race position, and selected component holds.

**Implementation and validation:** scoped Competition tyre rules replace the automatic
wrong1996HiLite10530 choice with6835; nickel-plated Sedisport selects8765
instead of Delta1402. Explicit scoped NULLs protect the crank/hub holds;
existing1986C502 Stronglight200 mapping remains11312. All13 test files pass,
including combined-edition SQL/date handling, uppercase MBK, two-year tyre/
chain matches, variant holds and existing-mapping preservation. Full comparison
of108 loaded catalogues/23,380specs has exactly the same15 pre-existing lost
findings, no gained/changed/missing/ambiguous findings and identical file/scope
coverage; at that preparation stage only the new unloaded CSV appeared in
skipped_files.

**Applied readback:**112 catalogue statements inserted exactly brand14,
source477, bikes **1456–1460** and specs **25378–25407**, and updated6831
once. Existing labels were reused without updates. Verified every new bike
field including year_from1986/year_to1987, every spec's label/raw label/value,
all source references and exactly the five supported links above. No duplicate
bikes/specs; all held values remainNULL. Hash comparison confirms all1349
previous bikes and23,380 previous specs are unchanged, as are existing brands
and labels. No dangling component/source/label references are introduced.

Readback exposed a255-character `data_source.citation` limit. Shortened the
new citation to224characters, retaining the CSV, forum URL/post, both spread
IDs, dated-cover attachment, partial scope and market uncertainty. One guarded
source477-only repair affected one row; generator citation now matches live
exactly. This repair changed no model/spec/component identity.

Post-load mapping comparison includes **109 catalogues /23,410 specs**:
all30 added specs agree with the generator, all15 pre-existing lost findings
are identical, and there are zero gained/changed/missing/ambiguous findings.
No catalogue/file coverage was lost. Both the112-statement ingest rerun and
the citation-repair rerun affected **zero rows**. All13 test files pass after
the citation adjustment. Removed the completed application TODO, obsolete
brand-decision steps and task scratch after validation. Maintained CSV,
original source photographs, retrieval manifest and these notes preserve the
evidence and restoration values.

## MBK 1986/87 catalogue-wide component link review — 2026-11-29

**Approved, applied and validated 2026-11-29.** The five bikes now have
**33 specs and 19 component links**, including **14 new links**, of which
12 are provisional. Original bike and spec IDs were retained. The maintained
CSV and generator reproduce the approved values and evidence.

- The Pro Race's spec 25383 moved from Groupset / Components to Rear
  Derailleur, with the value `Simplex 6 600 Aéro (pictured)` and component
  4655. The original value was `Simplex 6 600 Aero derailleur; position
  unspecified`. The original label is 45 and the revised label is 17.
- The Tri-Delta gained rear derailleur **26878 → 4655** and the text-only
  **26879** `Stronglight solid outer chainring (pictured)`. New label
  **55**, Chainring, shares the existing Crankset display position. The
  C662CA gained Saddle **26880 → 5508**. All three cite brochure source 477.
- Four Pro Race specs (including 25383), seven C662CA specs and the JO392
  crank previously had NULL component IDs. The five original
  tyre, rim and chain links are documented below.
- C662CA bike 1458 sizes changed from `7 frame heights offered` to
  `7 frame heights offered, 50–64 cm`. Frame spec 25388 preserves `Semi-handbuilt;
  directly derived from Pro Race` and appends `eight Columbus tubes, chrome
  fork and forged dropouts without eyelets`. Its source moved from brochure
  477 to **604**, `Le Cycle, October 1985, p. 12 (MBK road range)`, registered
  as supplemental evidence. The article's range does not resolve the seven
  individual heights.
- Brochure source **477** now records `FR`, described as inferred in its
  242-character citation. Its previous country was NULL and the previous
  224-character citation is in the pre-application generator. The five bikes
  retain the printed 1986–87 interval and brochure provenance. No component
  record, availability date or existing component identity changed.
- The exact readback checked all five bikes, 33 specs, every label and both
  source rows. The approved transaction and separate 134-statement standard
  regeneration each affected zero permanent rows on replay. Comparison across
  118 catalogues and 24,865 specs retained only the 15 pre-existing unrelated
  findings. All 14 test files passed.
- The integrity report found zero errors. Two approved provisional links
  have date review flags because their records end in 1986, the first year
  of this 1986–87 edition. They are C662CA front derailleur **25390 → 2314**
  and JO392 crankset **25403 → 11312**. The edition and comparative evidence
  support keeping the links provisional. A combined edition does not establish
  that these exact variants continued in 1987.

The pre-application review covered source **477**, MBK Course et Loisir 1986/87 (partial).
Compared all **30 stored specs across five bikes** with the maintained
`bike_specs/1986_mbk_spec_1986_87_partial.csv`, the two catalogue spreads and
the current component records. The scoped generator comparison returned 30
unchanged, with zero missing or ambiguous rows. The five existing links are
supported by the printed names: Pro Race Michelin BIB TS 23 (6831), C662CA
Mavic MA 40 (5077) and nickel-plated Sedisport (8765), and C662CA and JO392
Michelin Hi-Lite Competition (6835). No DB, CSV or generator change was made.
[Dated cover](https://www.rennrad-news.de/forum/attachments/20201010_212912-jpg.846470/),
[spread 1](https://www.rennrad-news.de/forum/attachments/1986-87-s1-jpg.867796/),
[spread 2](https://www.rennrad-news.de/forum/attachments/1986-87-s2-jpg.867797/).

### Supported changes and evidence

- **Pro Race 1457, spec 25383.** Reclassify the stored Groupset / Components
  entry as Rear Derailleur and link **4655**, Simplex SLJ6600 T/SP. The prose
  names 6 600 Aéro and the portrait shows the short cage and silver body of
  the T/SP. Simplex lists both cage lengths. Keep the printed name in the
  spec and record the position as identified from the photograph. The older
  Spécial Pro table uses the name 6600 Aéro for both positions, so the phrase
  alone cannot establish either position or an additional front link.
  [Simplex 1984 catalogue, p.14](https://www.disraeligears.co.uk/site/simplex_-_loisirs_detente_1984_page_14.html),
  [earlier Course-Training brochure, p.10](https://ebykr.com/library/mbk-motobecane-catalog-course-training/).
- **C662CA 1458, saddle pictured.** Add a Saddle entry for **5508**, Selle
  Italia Turbo, explicitly citing the portrait. The word Turbo is readable
  on the dark saddle. German C662E p.11 independently names a Turbo saddle,
  and the earlier French Spécial Pro table explicitly names Italia Turbo.
  The MBK C662CA prose does not list a saddle. [MBK portrait](https://www.rennrad-news.de/forum/attachments/1986-87-s2-jpg.867797/),
  [German source 465, record 1352, pp.10–11](https://velopedia.online/veloTable),
  [earlier French brochure, p.10](https://ebykr.com/library/mbk-motobecane-catalog-course-training/).
- **C662CA frame 25388.** Supplement the existing semi-handbuilt/derived
  wording with eight Columbus tubes, chrome fork and forged dropouts without
  eyelets, attributing the additions to *Le Cycle*, October 1985, printed
  p.12 (scan p.5). The article reproduces the same bicycle portrait and names
  the Super-Record MBK in the text. It gives size bounds of 50–64 cm, which
  can supplement the brochure's seven heights without deriving the individual
  sizes. The article leaves the exact Columbus grade unspecified. It has no
  matching live source record for this issue. [Period article](https://img1.wsimg.com/blobby/go/008b0b29-a35a-400f-b4a0-6bc53e2d3076/downloads/nouveaut%C3%A9s%20v%C3%A9lo%20course%20Le%20Cycle%2010-85.pdf?ver=1698322479952#page=5).

### Provisional links and source evidence

| Bike and spec | Component link | Basis and limits |
| --- | --- | --- |
| Pro Race 25381, headset | **3112** Stronglight A9 | Earlier French Spécial Pro names A9 and the portrait is consistent with it. The France/Spidel locknut text is unreadable on the MBK portrait. |
| Pro Race 25382, brakes | **1168** Weinmann Carrera 400 | Earlier Spécial Pro names Super Carrera 400, consistent with the pictured racing side-pull. The print and photo do not resolve the 400/600 model or reach. |
| Pro Race 25384, crankset | **1883** Stronglight 107 road double | Earlier Spécial Pro names 107 SP and shares the eight-tube Columbus SL, Simplex and Weinmann combination. The pictured crank is consistent with the maker's 107 road double. The two bicycle builds are separately named in the period press. |
| C662CA 25389, 25390, 25392–25395 | **585** Triomphe 915/000 brakes, **2314** Triomphe front, **1515** 0365 crankset, **3719** 905/000 pedals, **5764** Victory/Triomphe seatpost, **3277** 922/000 hubs | German C662E names Triomphe on the brakes, crankset, pedals and hubs. The matching drilled-pattern double and the visually small-flange hub support the comparison. Campagnolo Cat. 18 bis gives the front derailleur and seatpost crosswalk for that group. MBK C662CA lists the makers only. The front bracket version and seatpost dimensions are unconfirmed. |
| C662CA 25398, freewheel | **2114** Maillard 700 Course 6-speed | German C662E explicitly pairs Maillard 700 and six sprockets, 13/14/16/18/20/22, with its Triomphe hubs. The earlier French Spécial Pro names 700 Course. Neither establishes the MBK C662CA's ratio or rules out all other 700 versions, so keep the bare value. |
| JO392 25403, crankset | **11312** standard Stronglight 200 (ST200D) | The September 1986 maker catalogue distinguishes it from 200 LX (1889). MBK prints plain 200 and the portrait has a double, but the finish and Luxe marking are unresolved. The German C502 is a contemporary example, and the 1986 US Peugeot Triathlon shows why a bare 200 should remain provisional. |
| Tri-Delta 1456, rear derailleur pictured | **4655** Simplex SLJ6600 T/SP | Identified from the photograph's construction and kept after the [2026-12-23 review](#tri-delta-pictured-rear-derailleur--link-kept-2026-12-23). The Tri-Delta text names no derailleur and the stamp is unreadable. |

[Earlier French Course-Training brochure, p.10](https://ebykr.com/library/mbk-motobecane-catalog-course-training/),
[Weinmann parts catalogue, 400 and 600](https://labibleduvelocataloguesweinmann.blogspot.com/p/weinmann-1981.html),
[Stronglight road 107 brochure](https://velobase.com/CatalogScans/Stronglight/Stronglight_1980s.pdf),
[Campagnolo 18 bis, printed pp.14–15 and 18](https://ebykr.com/library/campagnolo-catalogue-18-bis/),
[Stronglight September 1986, scan 8](https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1986.html).

- **Source 477 market.** **FR** is recorded with attribution stated as inferred
  in the source citation and generator. The October 1985 *Le Cycle* report
  specifically describes MBK bicycle branding for France and Motobécane for
  exports, and prints the same C662 photograph. The recovered catalogue's
  dealer/distribution imprint remains unavailable. Keep the two catalogue
  years **1986–87**, as printed on the cover. [Period article, p.12](https://img1.wsimg.com/blobby/go/008b0b29-a35a-400f-b4a0-6bc53e2d3076/downloads/nouveaut%C3%A9s%20v%C3%A9lo%20course%20Le%20Cycle%2010-85.pdf?ver=1698322479952#page=5).

### Specs retained as literal text

- **Pro Race 25385.** The Mavic rim model is unprinted and the inset does
  not resolve it. The earlier Spécial Pro's SSC is a tubular rim. The 1984
  US Motobécane brochure documents Module E with folding BIB TS 20 on other
  bikes, which makes it a lead only. [Mavic trade catalogue 1986–87](https://www.disraeligears.co.uk/site/mavic_-_trade_catalogue_1986-1987.html),
  [1984 Motobécane catalogue](https://ebykr.com/library/motobecane-1984-catalog/).
- **C662CA 25391.** The rear appears to be a short-cage Campagnolo. The
  reproduction does not distinguish first-style Triomphe corsa 4155 and
  Triomphe S3 4157. Hold the component ID. [Campagnolo 18 bis, printed pp.18 and 22](https://ebykr.com/library/campagnolo-catalogue-18-bis/),
  [German C662E rear comparison](#1986-german-105-and-triomphe-link-corrections--applied-2026-11-19).
- **JO392 25404 and 25407.** The sealed Hélico Sport family is explicit
  and fits catalogue-period availability. German C502 p.12 confirms a six-speed
  QR Hélico Sport in 1986 on a different build. Neither source confirms the
  36-hole configuration or identifies the front hub. Existing 3387 is a
  specific rear hub (1980–85), so retain the paired spec and that row's dates
  pending model evidence. The spare freewheel is an extra without a model or
  tooth count. [MBK spread 2](https://www.rennrad-news.de/forum/attachments/1986-87-s2-jpg.867797/),
  [German source 465, record 1352, p.12](https://velopedia.online/veloTable).
- **Tri-Delta 25378–79 and C352 25401.** Retain frame, use and construction
  as descriptive specs. The pictured Tri-Delta chainring is now linked; see
  [below](#tri-delta-pictured-chainring--applied-2026-11-30). The C352 prose gives three Columbus Cr-Mo tubes and Inexternal
  welding only. The separate German C352E and adjacent JO392 equipment panels
  do not establish C352 fitment. [MBK spreads 1](https://www.rennrad-news.de/forum/attachments/1986-87-s1-jpg.867796/)
  [and 2](https://www.rennrad-news.de/forum/attachments/1986-87-s2-jpg.867797/).
- Frame prose, spokes, kit option and inflator remain descriptive on all
  builds. Keep the five original component links. No new component identity,
  duplicate merge or variant-level date correction is proposed.

### Tri-Delta pictured chainring — applied 2026-11-30

Spec **26879** now reads `Stronglight Aero Delta solid outer chainring`
→ **1319** Stronglight Aero Delta. The same day the `(pictured)` suffix was
removed from all linked values: Pro Race 25383 and Tri-Delta 26878 now read
`Simplex 6 600 Aéro` and C662CA 26880 reads `Selle Italia Turbo`. Their links
are unchanged. Spread 1 shows a silver solid
outer ring with four bracketed `STRONGLIGHT` legends and a five-point star
cut-out over a 107-type five-arm spider. That matches the VeloBase specimen
photograph and its note that the ring is a solid-disc look paired with the 107
crank. Row 1319's year_to was extended from 1980 to 1987 and its description
records the Tri-Delta fitment. The crankset itself stays unrecorded. The
generator reproduces the value and link through `MAKER_SPEC_IDENTIFICATIONS`.
[MBK spread 1](https://www.rennrad-news.de/forum/attachments/1986-87-s1-jpg.867796/)
· [VeloBase Aero Delta](https://www.velobase.com/Pages/ViewComponent.aspx?ID=57E915FE-9016-4140-9EEE-DBA37B71B766).

**Category rule verified, 2026-12-04.** Spec 26879 is the only live record
labelled `Chainring`. It links to component 1319 in `Chainrings`. The shared
category rule now accepts both `Chainring` and `Chainrings` for that category.
The integrity report cleared the unmapped-label finding and reported zero
errors. The before/after comparison across 118 loaded catalogues found the
same 15 existing Huret differences and no mapping changes. All 14 test suites
passed.

### Tri-Delta pictured rear derailleur — link kept 2026-12-23

Spec **26878 → 4655** stays as loaded. The 22 December audit questioned it
because the Tri-Delta text names no derailleur and the link rested on
resemblance to the Pro Race. The photograph on spread 1 was enlarged and
compared with Simplex's own illustrations. It shows four features together:

- two round pivot caps, each a black ring with a pale centre;
- a pale rectangular plate carrying a line of lettering, set below the upper
  cap and running forward to the lower one, so the body drops before the
  parallelogram starts;
- a short cage whose outer plate is an open hoop around the lower pulley;
- an all-silver body.

Simplex's 1984 catalogue draws the SLJ 6600 T/SP with exactly this
arrangement. The SLJ 5500 T/SP and CP/SP and the LJ 4000 CP/SP on the same
page have the same caps and hoop cage, but their plate runs straight from one
cap to the other. The SX 610 and SX 630 have the dropped body, but their caps
are plain metal with a hexagon recess. The 440 and 640 announced for 1986
have a concealed rear pivot and a different outline. The Pro Race portrait
beside it shows the same arrangement at about half the size, and its text
prints `dérailleur Simplex 6 600 Aéro`. The cage length gives T rather than
GT.

**Limits.** The derailleur occupies about 50 × 70 pixels of the 1600 × 1200
photograph. The lettering on the plate and the `Aérodynamic` script on the
upper body cannot be read. The comparison covers the Simplex models in the
1984 catalogue, the SX 610 specimen and the 1985 announcement. A later
variant outside those sources has not been excluded. No DB, CSV or matching
change was made. The generator comment for the Tri-Delta override now cites
the construction.

**Sources searched for a named fitment.** *Le Cycle*, October 1985, p. 12
lists the Pro-Race and Spécial Pro as the made-to-measure models and does not
mention the Tri-Delta. A Tonton Vélo forum search for `tri-delta` returned no
MBK post. Web searches for a French test or catalogue naming the model
found only a classified advertisement for a frame kit, and the Vélo Vintage
à Gogo threads t26292 and t3344 and Mélivélo thread t13874 on the 1985–87
range do not mention it. The Wayback Machine
was offline, so the PDF host's other *Le Cycle* extracts could not be listed.
A period test would still upgrade the basis from construction to print, but
none is being sought.

[MBK spread 1](https://www.rennrad-news.de/forum/attachments/1986-87-s1-jpg.867796/)
· [Simplex 1984, p. 14: LJ 4000, SLJ 5500 and SLJ 6600](https://www.disraeligears.co.uk/site/simplex_-_loisirs_detente_1984_page_14.html)
· [p. 12: SX 630](https://www.disraeligears.co.uk/site/simplex_-_loisirs_detente_1984_page_12.html)
· [SLJ6600 T/SP specimen](https://www.disraeligears.co.uk/site/simplex_slj6600_tsp_derailleur.html)
· [SX610 specimen](https://www.disraeligears.co.uk/site/simplex_sx610_gtsp_derailleur.html)
· [*Cycling*, 21 November 1985: 440 and 640](https://www.disraeligears.co.uk/site/cycling_21st_november_1985_-_simplex_go_for_new_smoother_profile.html)
· [*Le Cycle*, October 1985, p. 12](https://img1.wsimg.com/blobby/go/008b0b29-a35a-400f-b4a0-6bc53e2d3076/downloads/nouveaut%C3%A9s%20v%C3%A9lo%20course%20Le%20Cycle%2010-85.pdf?ver=1698322479952#page=5).

## 1970–1990 gap source leads — 2026-11-18

- [User-supplied c.1973 US scan](https://www.bikecatalogs.com/download/3780) is now loaded; see the validated entry above. No printed year established; the [Ebykr index](https://ebykr.com/library/motobecane-catalog-about-1973/) corroborates *about* 1973, not an imprint date. The Michigan dealer stamp supports US distribution.
- Catalogue editions represented after the French Course-Training load: c.1973 US, 1974 US, 1975 US, circa 1976 US, circa 1977 US, 1978 US, 1979 US, 1980 US, 1981 US, 1982 US, 1983 US, 1984 GB, 1985 (market unconfirmed) and French c.1984–85 (provisional DB year1985), plus German1986. Estimated dating is explicit in the relevant notes. This is coverage by catalogue year, not proof of the absence of individual models or other editions.
- [Bike Catalogs index](https://www.bikecatalogs.com/brand/motobecane) lists scans indexed 1973–1985 and an undated 1970–1972 catalogue. Inspect each edition's pages, year and market before transcription; an index year is not itself proof of the printed date.
- German1986 catalogue: cover/imprint visually confirmed after recovery from replacement archive record1352, with [ingestion applied and validated as source465](#german-1986-catalogue--dating-and-source-verification-2026-11-18). Original broken URLs do not require another source hunt.
- [Separate French Course-Training brochure](https://www.bikecatalogs.com/download/3792), dating review2026-11-18: all12pages inspected; no printed publication/model year found. PDF p.2 explicitly mentions Stephen Roche winning the1984Tour deRomandie, establishing1984or later, without an upper bound. Cover/back use MBK/RéseauMotobécane; p.12 explicitly addresses5000specialists inFrance and gives Paris/Pantin addresses, confirming French market. Original archive directory is `http://bulgier.net/pics/bike/Catalogs/Motobecane/84_or_85_French_market/`; [Ebykr indexes the identical scan as undated,1984or later](https://ebykr.com/library/mbk-motobecane-catalog-course-training/). Retain provisional c.1984–85 attribution as archive dating, not a confirmed1984or1985edition. PDF creation17March2024 is the digital file date, not publication. Subsequently loaded as separate source461 with provisionalDByear1985 and explicitc.1984–85 label; see the validated French Course-Training entry above. Distinct from six-page1985general catalogue3793. A dated price list, matching dated edition or publisher imprint would be needed to choose a single year.
- [French catalogue chronology discussion](https://forum.tontonvelo.com/viewtopic.php?t=32524) includes a 1985–86 lead and discusses uncertain dating of some French-market 1980–83 editions against price lists. Those hypotheses require independent verification and should not be transferred to other market editions.

## Embedded PDF citations — applied and validated 2026-11-17

- User reported PDF page references appearing in displayed Motobecane specs. Pre-cleanup read-only query found exactly four 1984/source-429 spec values with embedded PDF citations, all unlinked. The cause was citation text entered in component cells of `bike_specs/1984_motobecane_gb_spec.csv`, not API formatting or component descriptions.

| Spec / bike | Previous value | Applied value | Evidence retained |
|---|---|---|---|
| 23182 / 1335 City-Becane, Rear Derailleur | Huret Duopar Eco (PDF p.9) | Huret Duopar Eco | Original portrait PDF p.9; specification spread p.10 |
| 22811 / 1316 Super Mirage, Rear Derailleur | Huret Duopar Eco (PDF p.7) | Huret Duopar Eco | Original portrait PDF p.7; specification spread p.10 |
| 22829 / 1317 Interclub, Front Brake | CLB cantilever (PDF p.8) | CLB cantilever | Original portrait PDF p.8; specification spread p.10 |
| 22738 / 1312 Mirage, Hubs | Maillard alloy hubs; quick release front (PDF p.7 caption) | Maillard alloy hubs; quick release front | Original caption PDF p.7; specification spread p.10 |

- Local CSV repair removes only the four citation suffixes from spec cells and retains/adds their page evidence in the ignored `Catalog Page` column. Original scan URL and detailed evidence remain in the 1984 entry below. The old citation-bearing strings remain documented here for restoration; the underlying parts descriptions and source distinction are unchanged.
- Generator's two citation-bearing Duopar Eco NULL keys become one clean-value key with separate 1984 Super Mirage/City-Becane scopes; both remain unresolved against 4276/4400. Interclub's clean generic CLB value needs an explicit 1984/bike-specific NULL guard: without it, the matcher selects **604 CLB Cantilever Sport 1951, Cyclotouriste**, an unsupported identification. Mirage's clean hub text remains NULL. Updated regression tests cover the cleaned Duopar values and the CLB trap.
- **User-approved and applied:** four guarded `bike_spec.value_text` UPDATEs only, preserving spec/bike IDs, labels, source429 and NULL links. The first execution affected exactly four rows; the idempotency rerun affected **zero rows**. Direct guarded UPDATEs preserved IDs instead of regenerating/inserting changed values. No component, bike, label, source or other spec changed.
- Validation: shared-generator before/after across **96 loaded catalogues / 21,196 specs** changes exactly those four displayed values, no bike fields or component mappings. Overlaying the four proposed live text edits restores exactly the existing generator/live findings (same 15 pre-existing lost mappings); no new finding. Updated `test/quality-link-decisions.test.js` passes. This supersedes the earlier citation-bearing CSV examples below while preserving their source evidence and unlinked calls.
- Actual post-load readback matches all four approved values with the same IDs, NULL components and source429. Comparing every live spec against the pre-load snapshot found exactly the four intended value changes and no other field changes. There are **zero duplicate specs** in source429 and **zero remaining PDF/page citations in live Motobecane spec values**. Actual shared-generator/live comparison across **96 catalogues / 21,196 specs** reproduces the baseline exactly (same 15 pre-existing lost mappings, no gains/new changes or identity mismatches), validating CSV/live parity.
- Source evidence, old/new values, IDs and validation remain here. Temporary SQL, CSV backup, baseline, scripts and reports were removed after successful readback, zero-change rerun and mapping/duplicate validation. The maintained cleaned CSV remains in `bike_specs/`; it is gitignored as usual. No note depends on the deleted scratch directory.

## 1978 Mirage PUB-10 stem shifters — 2026-12-04

Motobécane names SunTour stem Power shifters on the Mirage. In the main photograph on scan 5, a broad dark cap is visible on the lever just behind the handlebar. SunTour’s 1978 US catalogue shows the two stem-mounted double Power levers side by side on p. 22. The **PUB-10 (LD-1300, 7796)** has broad black caps on the alloy blades. The **N PUB-10 (LD-1700, 8254)** has long bare blades ending in ribbed metal thumb pads. The dark cap and Power specification together support the PUB-10. The black-gripped UB-10 on p. 23 is listed as a universal double lever, without the Power ratchet. [1978 Mirage, scan 5](https://ebykr.com/wp-content/uploads/2026/11/ebykr-motobecane-1978-catalog-p05.webp) · [SunTour Power levers, p. 22](https://www.disraeligears.co.uk/site/00_main_images/suntour_catalog_1978_-_page_22_main_image.jpg) · [UB-10, p. 23](https://www.disraeligears.co.uk/site/00_main_images/suntour_catalog_1978_-_page_23_main_image.jpg)

The **1978 model-year code** comes from SunTour’s catalogue printed in October 1977. The earlier parts drawing calls the black-capped double lever **3080**. The 1976 catalogue shows the same cap profile under **3104 99 01**, with the same 227 g weight as LD-1300. The fitment photograph identifies the lever family. It cannot distinguish earlier stock carrying one of those order numbers. [1978 catalogue imprint](https://www.disraeligears.co.uk/site/00_main_images/suntour_catalog_1978_-_rear_cover_main_image.jpg) · [3080 parts drawing, printed p. 17](https://www.equusbicycle.com/bike/suntour/earlysuntourcatblue/pdf/earlysuntourcatalogblue%20-%200019.pdf#page=1) · [1976 control lever plate](https://www.disraeligears.co.uk/site/00_main_images/suntour_76_products_-_scan_6_main_image.jpg)

Changed **Mirage shifter spec 23026 from 6263 to 7796** for the 1978 US catalogue (source 431). The generator now selects LD-1300 for the Mirage. The Super Mirage uses the same wording, `SUN TOUR stem power shifters`, and its spec 23046 still links to 6263. Database readback confirmed both links. The guarded update matched one row on first application and zero on replay. All 177 specs in this catalogue then matched the generator.

## 1978 Mirage VGT pulley cage comparison — 2026-12-04

The US catalogue’s Mirage specification names the SunTour VGT rear derailleur. The main photograph on scan 5 shows the open crescent-shaped guard around the lower pulley. Both candidate specimens have that guard. The identifying detail lies just above it, beside the small round rivet. On **4902 (4704)** a triangular opening pierces the flat cage plate. On **RD-1500 (4705)** a solid rib runs along the plate at that point. In the Mirage scan the edge of the guard is clear, but the metal between the pulleys blends into the spokes and background. The image does not resolve the triangular opening or the rib. [Mirage photograph and specification, scan 5](https://ebykr.com/wp-content/uploads/2026/11/ebykr-motobecane-1978-catalog-p05.webp) · [4704 cage and rivet](https://velobase.com/CompImages/RDerailleur/35535D1E-0317-498B-8685-B8BC5CD2251B.jpeg) · [4705 outer cage](https://velobase.com/CompImages/RDerailleur/3CFE22E4-9B6A-42F4-B15C-8D0165B0B8C0.jpeg)

Maeda’s parts card pairs VGT with RD-1500, but the card has no printed year. Disraeli Gears also documents a red flat-cage 4902 and reports a VC (March 1979) date code on that example. The date belongs to the specimen’s stamped link. It does not date the cage separately or establish the last year of production. It does make the database’s 1976 endpoint insufficient grounds to exclude the early-style cage on the Mirage. [Maeda parts card](https://www.disraeligears.co.uk/site/00_main_images/suntour_v_gt_luxe_derailleur_1500_-_card_main_image.jpg) · [Flat-cage specimen and reported date](https://www.disraeligears.co.uk/site/suntour_v_gt_luxe_derailleur_red_4902.html)

Live readback confirmed that **23025** still links to **4705** under the wording `SUN TOUR VGT`. The generator also specifies 4705 for the 1978 Mirage. Only the VGT family is verified. Review clearing that Mirage-specific link and guarding it against automatic reassignment unless a period build sheet or a clearer published Mirage photograph identifies the cage. This evidence review made no database or generator changes.

**Decision and applied result — 2026-12-04.** SunTour's 1978 catalogue (source 126) omits the whole V range. The maker last lists 4704 in 1976 and first lists 4705 in the April 1979 Japanese catalogue; 4705's 1978 start rests only on VeloBase. No maker-dated V-GT row covers 1978, so all five 1978 `VGT` rear specs were unlinked: Mirage **23025**, Super Mirage **23045** and Grand Touring **23066** (source 431), and the Raleigh Super Grand Prix **5904** and Grand Prix **5924** (source 145). The generator now maps these to null: 1978-scoped `sun tour vgt` entries for the three Motobécane models, and a 1978 null before the 4705 fallback for `raleigh sun tour vgt`. A guarded update (component 4705, bike and exact wording) changed 5 rows and 0 on replay. Readback shows the five as NULL and the 1979 Raleigh specs 8126/8146/8166 still on 4705. The comparison returned to its baseline (24855 unchanged; the 15 lost rows are the known Huret Rival 4401 differences). The quality report showed 0 errors and tests passed. Relink only if a period build sheet or a clearer published photograph identifies the cage.

## 1978 US catalogue — loaded 2026-11-17

- [Original Flickr album](https://www.flickr.com/photos/stronglight/albums/72157714839758201/).
  Model year is printed in technical introduction scan **03** (1978 line);
  scan **02** explicitly states the **U.S. market**. CSV:
  `bike_specs/1978_motobecane_us_spec.csv`; source **431**,
  `1978 Motobecane (US) catalogue`, country US. Before loading, live preflight
  found no matching source or existing 1978 Motobecane bikes.
- Scans: 01 cover detail, 02 warranty/market, 03 technical/year introduction,
  04 Nomade, 05 Mirage, 06 Super Mirage, 07 Grand Touring, 08 Grand Jubile,
  09 Sprintour, 10 Grand Record, 11 Le Champion and Team Champion,
  [12](https://www.flickr.com/photos/stronglight/50040395532/) and
  [13](https://www.flickr.com/photos/stronglight/50040394597/) specifications.
  All nine are complete adult drop-bar bikes; ladies'/mixte options remain
  in shared model entries. Le Champion/Team Champion are complete bikes also
  offered as framesets: no separate frameset rows. No out-of-scope models.
- Transcribed tables and checked all model captions. Nomade crank is **SI
  5SD2**, not 51; Team Champion has **Cinelli66 bars** and a literally named
  **Record I stem with recessed bolt**, resolving the table's misleading
  attachment of66 to the stem. Preserve unverified suffixes **SAX5RG2**,
  **AX5SD2**, **CGIII**, **SRP3**, and printed LeaderII/SuperLegeria spellings.
  Split saddle/seatpost, brakes/levers and derailleur/shifter cells.
- Nomade's caption says plural **Derailleurs: Huret ECO**, supporting front
  **8796** and rear **4399**. CompeV/VGT on Mirage/Super Mirage separates
  front **2603** from rear **4705**; Grand Touring SL/VGT separates front
  **2616** from rear **4705**, following manufacturer naming. The 1978 VGT
  was linked to RD-1500 at ingestion, replacing automatic obsolete4900 **4695**; all three were unlinked on 2026-12-04 (see the [Mirage cage comparison](#1978-mirage-vgt-pulley-cage-comparison--2026-12-04)). No front
  specifications invented from the other bikes' rear-only names.
- Reviewed crosswalks: Campagnolo4030 crank/BB bundle → 1049/A Super Record
  **1509** (Catalogue17 crosswalk), 4061 brakes **582**, supplied pre-1983
  4062 levers **231** (formerly 232), 1037A pedals **3709**, 1039 headset **2963**, 1020 rear
  **4125**. Stronglight105B → 105Bis **1880**; early Cinelli66 **2809**;
  Pivo bar **11169**, Philippe351 **2895**; Maillard700 low-flange **3394**;
  Rigida13/20 27-inch **9894**; Weinmann124A **7776**, 256 **7928**, 999
  **7929**, 605 **8642**, Carrera **1167**; ItaliaSuperleggera **5504**.
  Plain Weinmann500 uses family **8636**, not washer variant1122.
- Rejected automatic **7233 Maillard Atom** for both high-end clusters:
  7233 is a single freewheel, but their portrait gear tables print five
  sprockets. Both remain NULL pending a supported 700/Racing alloy crosswalk.
  Sprintour's black five-speed Uniglide14–28 → FG-100 **7475**; its plain
  Shimano600 rear stays NULL (6100 versus contemporary Arabesque). Other
  deliberate NULLs are in the shared link-decision notes.
- User approved the reviewed SQL with "apply". Inserted **nine bikes,
  177 specs, 51 links**, using **21 existing labels**, and one new source.
  No component inserts/deletes/merges, existing bike/spec rewrites or new
  labels. Citation records album URL, printed year/market and scan numbers.
- Applied one guarded component correction: **4399 Huret Eco**, earliest
  attestation `year_from` **1980 → 1978**, retaining `year_to=1990`.
  Old source **156** → **431**. Title,
  description and search text unchanged. This supersedes c.1980 as earliest
  evidence, not absence from the full 1976 manufacturer catalogue; it does
  not establish an introduction date. Restoration: year_from1980/source156.
- Validation: all **20,999** prior generated spec INSERTs across95 existing
  CSVs unchanged; exactly177 new. All linked IDs reviewed by category/title/
  dates: sole conflict 4399 covered by the guarded update. Unique models,
  all cells within255 characters. Existing front/rear-brake, Huret Rival and
  integrated-lever tests pass; syntax/whitespace checks pass.
- Applied all **470 statements**: source **431**, bikes **1326–1334** and
  specs **22997–23173** inserted, exactly one source citation enriched and
  one component date/source updated. No existing bikes/specs, brands or labels
  changed. Rerunning the same SQL affected **zero rows** in every table.
- Direct readback matches **all 177 approved SQL specs** by bike, canonical
  and raw label, value, component ID (including NULL) and source 431.
  Generator/live comparison independently matches all 177, without missing,
  ambiguous or changed entries. All new bikes/specs have source 431; the source
  has country US and the full original album citation. Huret 4399 now has
  year_from 1978, year_to 1990, source 431.
- Quality report: **zero whole-DB structural errors**, no review findings in
  the nine bikes, their specs or corrected component. No duplicate specs or
  source gaps found. No component identities were inserted, so no new component
  duplicate candidates were introduced; no merges were necessary. Existing
  unrelated review candidates remain outside this task.
- Live Motobecane catalogue totals: 1974 US 6 bikes/117 specs/44 links;
  1975 US 8/154/65; c.1976 US 8/154/56; 1978 US 9/177/51;
  1984 GB 12/245/62. Removed task downloads, compact transcriptions, SQL and
  reports after validation; the maintained CSV and original source URLs above
  retain the transcription/provenance. Shared `bike-update.sql` was restored.

## Circa 1976 US catalogue — loaded 2026-11-17

- Source: [Stronglight Flickr album](https://www.flickr.com/photos/stronglight/albums/72157602026900257/),
  specification scans [14](https://www.flickr.com/photos/stronglight/1386178520/)
  and [15](https://www.flickr.com/photos/stronglight/1386192018/), checked
  against portraits pp.3, 9, 11 and 13. The album is explicitly **c.1976**,
  dated by its uploader from the optional Cyclone GT. No printed year has
  been established: the CSV's 1976 is an estimated catalogue year, not a
  verified imprint date. US market is inferred from repeated C.P.S.C. equipment
  statements and inch sizes; the back cover provides no distributor address.
- New CSV: `bike_specs/1976_motobecane_us_spec.csv`. Eight complete bikes:
  Nomade, Nomade Sprint, Super Mirage, Grand Touring, Grand Jubile, Grand
  Record, Le Champion and Team Champion. The actual portrait and table spell
  **Grand Jubile**, despite the uploader's Jubilee caption. Excluded Nobly/10:
  upright Tourist bars, fenders, carrier and kickstand; a town bike, including
  its men's version. Nomade's touring-bar mixte version remains in the shared
  road model under the established ladies'/mixte rule. No framesets included.
  Cover, factory photos, intervening illustrations and the unrelated modern
  Weinmann lever-cover photograph are not specification sources.
- Transcribed anew, rather than copying the 1975 CSV. Notable differences:
  Vitus Grand Touring, Nomade Sprint/Super Mirage, AX5 and alternative 49D
  cranks, treated Idéale 80 Special, Olympic pedals, Sedicolor chain and
  Michelin Elan tyres. Split rims/tyres, saddle/seatpost and brake/lever text.
  Stem/down-tube shifter descriptions have their own column. VGT Luxe and
  the Jubile/Cyclone GT alternative describe rear models only: no front
  specifications invented. Nuovo Record and Challenger group entries provide
  the named front/rear specifications under the existing convention.
- User approved the reviewed SQL with "apply". Inserted one source
  **430** (`1976 Motobecane (US) catalogue`), eight bikes **1318–1325**,
  154 specs using 21 existing labels, 56 links; no component inserts, merges,
  deletions or changes to existing bike/spec values. Source citation includes
  the CSV, Flickr album and approximate dating.
- Link review corrected automatic Idéale 80 **5648** to treated Speciale
  Competition **5652**; added Pivo Professional bar **11169** and explicit
  Grand Record Weinmann 999 **7929**. Existing period mappings include
  Nuovo Record rear **4125**, front **2297**, VGT Luxe **4704**, Campagnolo
  Record crank **1496**, hubs **3259/3260**, and Michelin Elan **6834**.
- Applied component update: Sedis Sedicolor **8764**, `year_from` **1979 →
  1976**, retaining `year_to=1979`; old source **177** → **430** through the
  guarded date update. This is an approximate
  earliest catalogue attestation, not a claimed introduction date; description,
  title and search text remain unchanged. No other component date changes.
- Deliberate NULLs: unqualified Normandy Luxe Competition does not identify
  gold-label **3388** versus red-label variants; Regina Oro 13–21 does not
  establish six-speed **2194**. AX5 lacks the suffix needed to choose a
  configuration; Tourney/Tourney Luxe lacks a sufficient code; alternative
  crank, pedal, freewheel and rear-derailleur equipment remains combined and
  unlinked. T.A. Professional, Pivo Randonneur and generic/house parts retain
  established uncertainty. See shared link decisions.
- Validation before review: compared all 20,845 prior generated spec INSERT
  statements across the 94 pre-existing CSVs; **none changed**, exactly 154
  added. All 56 proposed links reviewed by category, title and date; the sole
  date conflict is Sedicolor, covered by the proposed guarded update. All
  labels already exist. Live preflight finds no 1976 Motobecane bikes or
  source for this album before loading.
- Applied all 427 statements: exactly one source, eight bikes and 154 specs
  **22843–22996** inserted, one citation enriched and one component date/source
  updated. No new brands/labels or changes to existing bikes/specs. Rerunning
  the same SQL affected **zero rows** in every table.
- Direct readback matches all **154 approved SQL specs**, including bike,
  canonical/raw label, value, component ID (including NULLs) and source 430.
  The maintained generator/live comparison independently matches all 154
  with no missing, ambiguous or changed entries. Sedicolor is now 1976–1979,
  source 430. All new bikes/specs have source 430 and country US through it.
  Quality report: zero whole-DB structural errors; no review findings in the
  eight bikes, their specs or corrected component. Existing unrelated review
  candidates remain. No components were inserted, so no new component duplicate
  identities were created; no duplicate bike/spec rows were found.
- Existing front/rear-brake, Huret Rival and integrated-lever tests pass;
  generator syntax and `git diff --check` pass. Catalogue counts after load:
  1974 US 6 bikes/117 specs/44 links; 1975 US 8/154/65;
  circa 1976 US 8/154/56; 1984 GB 12/245/62.
- Removed the task's temporary downloads, construction helper, SQL and reports
  after validation; the maintained CSV and source URLs above preserve the
  transcription and provenance. Shared `bike-update.sql` was restored.

## 1984 UK distributor edition — loaded 2026-11-16

- CSV: `bike_specs/1984_motobecane_gb_spec.csv`. Loaded 12 bikes, 245
  specs across 25 existing labels, with 62 component links. No new
  component identities or spec labels. These figures describe the initial load;
  City-Becane was subsequently loaded and validated (2026-11-17, below).
- **Market correction to the search below:** despite VeloBase's US index
  title and the CPSC specification body, PDF p.1 explicitly states import and
  distribution in the UK by Cycles Stratton (UK) Ltd., Nutbourne, Chichester.
  The imprint reads December 1983; p.4 and other portraits explicitly identify
  the 1984 range. Use country **GB**, source label
  `1984 Motobecane (GB) catalogue`, source **429**. No source or 1984 bikes
  existed before this ingestion. New bike IDs **1306–1317**, spec IDs
  **22598–22842**.
- Evidence: [original PDF](https://velobase.com/CatalogScans/Motobecane/1984_Motobecane_catalog.pdf),
  p.10 specification spread, checked against portraits/captions on pp.2–9.
  Cover, production, warranty and rider prose on pp.1–3/6 were not turned into
  bike specifications. Model spelling follows the scan: **Grand Jubilee** and
  **Jubilee Sport**. Ladies' sizes/colours remain in the shared model entries;
  these are not duplicate bikes. Prolight is a complete bicycle, not a frameset.
- Split the source's combined blocks into individual canonical spec columns.
  Front/rear derailleur assignments use the distinct named models, not a blind
  copy of a rear name into the front slot. Mirage and Nomade do not name their
  front models, so no front spec was invented. Interclub retains CLB front
  cantilever (portrait p.8) and a combined rear spec for Weinmann 999 plus
  Maillard drum; neither half receives a speculative component link. The front
  was later linked to **603** on page evidence (2026-12-14, below).
- Printed ambiguities preserved: `Cinelli Giro d’Italia 66` conflicts with
  Cinelli's 64/66 naming; `Stronglight D 9` is not silently changed to A9;
  Mt. Becane's fork is literally `Tandem type`; Super Mirage's table gives
  26.6 lb while its portrait p.7 gives 26.8 lb (CSV follows the table).
  Mirage's partly obscured hub table is supplemented only by the p.7 caption
  explicitly identifying Maillard hubs and front quick release.
- Supported mappings include Nervar 3020 → 10981, Maillard CX500 → 10986,
  Stronglight 107 → 1883, Super Record crank → 1509, Simplex SLJA522 → 7283,
  SJA102 → 2573, Hi-Stepper → 2443, titanium Duopar → 8173, SR MTP110 →
  10473 and SR CTP5/5E/6 → 5857/11316/5861. Plain Sedisport chains map to
  the named Sedisport row 8765 without adding an unprinted Delta treatment.
- Reviewed mappings: Le Champion's Record 1020 uses the period Nuovo
  Record v4 row 4126 (not obsolete steel Record 4131), with front 2300 and
  drilled lever 226. Mirage's 32T selects AR-GT 4723; Jubilee Sport's 28T
  exceeds standard ARX 4727's 26T limit and selects ARX-GT 4729. Helicomatic
  clusters up to 32T use existing original-equipment 600 SH row 8131, following
  the established Maillard/Peugeot crosswalk. Printed 34T clusters remain NULL
  because that row's documented range stops at 32T.
- Applied guarded `year_to` extensions to **1984**, attesting catalogue
  availability rather than manufacture endpoints; `year_from` stays unchanged.
  Old `year_to / source_ref`: Ofmega CX **1692: 1983 / 1**; Atom 440
  **3662: 1980 / 49**; Super Champion Gentleman **5183: 1983 / 294**;
  Weinmann A129 **5208: 1981 / 246**; Clement Criterium Cotone / Tipo 12 bis
  **8972: 1983 / 352**; Rigida 1320 27x1 **9894: 1981 / 360**.
  New `source_ref` is **429**. These existing identities
  match the printed model/configuration; no new duplicate rows are proposed.
  Keep the Gentleman rows 5183, 5217 (GTA), 5218 (GTA2), A129 finish row 5207,
  and Rigida 700C row 9895 distinct: no evidence of duplicate identities here.
- Validation before load: all **20,600** existing generated spec statements
  are unchanged across all pre-existing CSVs; this file contributes exactly
  245 additional statements. All 62 proposed links were reviewed by title,
  category, dates and distinguishing specs. Six date conflicts are covered by
  the guarded updates above. Existing front/rear-brake, Huret Rival and
  integrated-lever test files pass; `git diff --check` passes.
- User approved application with "apply". First run inserted one source,
  12 bikes and 245 specs, and updated exactly the six components above;
  no existing bikes/specs, brands or labels changed. Re-running all 635
  statements affected **zero rows** in every table.
- Live readback matches **all 245** approved values, labels and component IDs,
  including NULLs; regenerating their links against live component records
  also matches all 245. All specs have source 429 and all six corrected
  components have year_to 1984/source 429. The shared quality report finds
  **no errors or review findings in the loaded catalogue or six updated
  components**, including no duplicate specs, provenance gaps, category
  mismatches or linked date conflicts. Whole-DB structural errors: zero;
  unrelated existing review candidates remain. Live Motobecane totals:
  1974 US 6 bikes/117 specs/44 links; 1975 US 8/154/65;
  1984 GB 12/245/62. These are DB counts, not the old generated-file headings.
- **City-Becane included as Mountain — loaded and validated 2026-11-17.**
  PDF p.9 presents it alongside Mt. Becane and explicitly describes use in
  off-road conditions and on city streets. The photograph and p.10 table show
  26×2.125 tyres, cantilever brakes, derailleur gearing, a chrom-moly Inexternal
  frame and no city accessories. The table gives 12 speeds, 32.5 lb and sizes
  18 / 19½ / 22 inches. User approved including it as
  `Mountain`, based on construction/equipment and the off-road wording. Preflight
  found twelve existing 1984/source-429 models and no City-Becane row. P.9 identifies its rear as
  Duopar Eco; the p.10 table prints Duopar/Club. Preserve that source distinction
  in the CSV: rear `Huret Duopar Eco (PDF p.9)`, front `Huret Club`. The rear
  stays NULL pending the existing 4276 / 4400 reconciliation.
- **City-Becane application:** user approved SQL with "apply". Inserted bike
  **1335** and specs **23174–23193**, across 20 existing labels, reusing GB
  catalogue source **429**. The local CSV now includes it directly
  before Mt. Becane; all twelve prior CSV rows are unchanged. No new component,
  brand, source or label rows and no component date/description changes.
  Six links: front Huret Club → **2379** (existing plain-Club/Club II
  crosswalk, sold as Club from 1982), Nervar 3020 → **10981** (40×50 is within
  the row's ring ranges), black Sedisport → **8765**, six-speed Helicomatic
  13–32 → **8131**, SR CTP5E → **11316**, Helicomatic hub → **3387**. Every
  linked component includes 1984 in its recorded availability. Seatpost and
  cluster overrides extend the existing Mt. Becane decisions to City-Becane.
- Unlinked text remains for the printed Tange AW27 headset, Espace chrome bar,
  Polygon 10440 stem, handlebar ratchet shifter, generic cantilevers, Duopar Eco
  rear, Shimano Fold-Fit pedals, maker-only `Sella Italia` saddle, Weinmann
  431 26×1.75 rims and Hutchinson 26×2.125 tyres, plus frame/fork/gearing/extras.
  Existing rim 7780 is sourced as 431 BMX without a documented 26-inch size;
  no fitment/size equivalence is established here. Do not infer a brake model
  or promote the generic shifter/saddle wording into a component identity.
  The p.10 fork wording `Tandem type` is retained literally.
- City-Becane readback matches every approved bike field, all 20 spec values,
  raw labels, provenance references and six component IDs, including all fourteen
  NULL mappings. Rear Duopar Eco is spec **23182**, retained NULL pending the
  existing 4276 / 4400 identity review. All prior bike/spec rows, all component
  identities and the source record are unchanged. Catalogue 429 now has
  **13 bikes / 265 specs / 68 links**.
- First SQL load: 50 statements, exactly one bike and twenty specs inserted;
  the six links were set on insertion. Full rerun affected zero rows in every
  statement. No brand, source, label, component or other table count changed.
  All 13 test files pass; the existing quality-link-decisions test now covers
  the City-Becane and Super Mirage Eco guards without another test file.
- Generator comparison across all 96 loaded catalogues: all 21,176 prior
  generated specs unchanged, exactly twenty new City-Becane specs. After load,
  21,196 paired specs, 21,181 unchanged and the same fifteen pre-existing lost
  mappings; zero gained/changed/missing/ambiguous identities. Whole-DB quality
  findings are identical to the baseline: zero errors and 1,951 reviews
  (1,566 incomplete dates, 326 date conflicts, 35 broad freewheel labels,
  24 descriptions at limit). No new finding involves City-Becane.
- Temporary SQL, snapshots, CSV backup and helpers were removed after validation,
  together with the four original 1984-ingestion scratch files retained solely
  for City-Becane. The maintained thirteen-model CSV is preserved. Source URL,
  pages and the reconstruction evidence remain in these notes; no pending
  City-Becane ingestion or retained scratch dependency remains.

### Initial search (superseded market identification)

- Recommended next source: [1984 US catalogue, VeloBase PDF](https://velobase.com/CatalogScans/Motobecane/1984_Motobecane_catalog.pdf).
  Downloaded and visually checked PDF pp. 9–10: ten scanned spreads in total;
  the last spread contains a readable 13-model specification table, including
  road, touring, tandem and mountain equipment. Named parts include Simplex
  SLJ A 522, Campagnolo 980, Stronglight 107 SP / 99, Nervar 3020,
  Weinmann 405 / 506 and Maillard Helicomatic. These are printed identities
  to reconcile, not approved component mappings.
- The [VeloBase catalogue index](https://www.velobase.com/Pages/Resources/CatalogScans.aspx)
  labels it US and the table includes CPSC equipment; the actual UK distributor
  imprint above supersedes that market identification. PDF p. 9 calls the
  mountain bike the 1984 model. City-Becane is presented alongside Mt. Becane;
  its scope was subsequently approved on 2026-11-17 as recorded above.
- Other indexed options: 1976 US, 1978 and 1979 US. The existing processed
  catalogue notes cover 1974 and 1975 only. The 1984 edition is recommended
  to extend coverage into another decade, rather than on an assumed link rate.
- This initial search made no CSV, SQL or DB changes; subsequent preparation
  and retained review files are recorded above.

### Interclub CLB cantilever link — applied 2026-12-14

PDF p.8 says the Interclub's "Front brake is a CLB Cantilever". Inset 4,
captioned "Special tandem fork and cantilever brake", shows a cantilever
arm on a brazed fork boss, with a round trunnion clamping the block-holder
stem and the cable tail extending outward. That construction matches the
CLB catalogue cantilever, now **603**, and not the clamp-mounted Utilitaire
or children's systems. On the user's request, front spec **22829** was linked
to 603 and the generator's scoped Interclub hold now names 603. The 1951
Cyclotouriste **604** remains excluded. The PDF p.10 table says only
`Cantilever front`. [Original PDF, p.8](https://velobase.com/CatalogScans/Motobecane/1984_Motobecane_catalog.pdf#page=8) ·
[CLB cantilever evidence](../../../ingest-component-catalog/references/known-catalogs/clb.md#promo-and-cantil-racer-specimen-comparisons--applied-2026-12-14).
Validation is recorded with the Peugeot links in the CLB notes.

## Pivo handlebar link — 2026-11-14, user approved

- Linked 1975 Grand Jubile spec 3910, "PIVO Professional", to 11169 Pivo
  Professional (bar), 1973-78. The newly ingested Brügelmann 1973 p. 22
  lists Pivo Profi; later catalogues confirm the long reinforced sleeve.
- Added a 1975 Grand Jubile-scoped generator override. Before/after generation
  across all 86 CSVs is identical (6522 generated links): the current matcher
  already resolves this newly added component; the override records the choice.
- Applied the guarded NULL-only update in
  `/private/tmp/handlebar-link-review-2026-11-14/proposed.sql`: one row affected.
  No component or date changes. Handlebars now 232/954 linked.
- Still unresolved: Grand Touring "PIVO Professional, Randonneur bend"
  (the new road-bar row does not establish this bend); Tandem "PIVO Professional
  front, comfort rear" (two different bars in one spec).

## 1974 Motobecane — `1974_motobecane_spec.csv` (7 bikes, 136 specs, 43 linked)

- Source (added 2026-10-21): very likely VeloBase CatalogScans/Motobecane `1974_Motobecane_catalog.pdf` or `Motobecane1974.zip`, both titled "Motobécane - MBK 1974 US Catalog" (https://velobase.com/Pages/Resources/CatalogScans.aspx). Inferred from the title and year (the CSV has a page-reference column, as a scanned catalogue would), not confirmed. The index title states the market, so US is stated, not inferred.

- "Catalog Page Reference" column ignored via IGNORED_LABELS.
- Frame Size cells had backslash/doubled-quote inch-mark debris; rewritten.
- Values carry shifter asides after an em dash or comma ("SIMPLEX PRESTIGE —
  stem shifter"); normalizeForMatch now treats dashes and commas as spaces.
  "Jubile" aliases to "Jubilee".
- Wrong auto-link fixed: CAMPAGNOLO RECORD pedals were hitting the 1983 50th
  Anniversary pedal; now Record Strada 1037.
- Overrides: Campagnolo Record crank → Nuovo Record Strada v4 (BCD 144), hubs
  → 1035, headset "Campagnolo" → 1039 Gran Sport/Record; Stronglight
  Competition → V4 Competition (earlier); Stronglight 49 → 49D; Universal 61 →
  Mod. 61; Normandy Luxe Competition → gold label (superseded 2026-11-30:
  Grand Record 1974–76 NULL); SunTour V.G.T. Lux → V-GT
  Luxe v1, V.G.T. → V-GT type 2C/2D; Brooks Professional "with ... seat post"
  → Team Professional.
- Left unlinked: Sedis (no plain row), Weinmann 999 De Luxe / 500, Nervar and
  Solida steel cranks, T.A. Professional (no row), Atom freewheels, Lyotard,
  Motobecane-branded parts, Pivo generic stems.
- 2026-10-04 compound-cell split (CSV rewritten, old bike_spec rows deleted,
  reloaded; 119 -> 131 specs, 35 -> 38 linked). Derailleur cells carried the
  shifter ("SUN TOUR V.G.T., stem power shifter"): shifter text moved to a
  new Shifters column — "SUN TOUR stem power shifter" -> 6263 PUB-10, "SUN
  TOUR down tube ratchet shifter" -> 8056 PDL-M, "SIMPLEX PRESTIGE stem
  shifter" unlinked (no 1970s Simplex stem lever row). Rear derailleur
  overrides re-keyed on the bare names: 'sun tour vgt' -> 4695 (4900 VGT —
  the plain "V.G.T." sits beside a "V.G.T. LUX" in the same catalogue, so
  it is the pre-Luxe part), 'sun tour vgt lux' -> 4704 (4902). Saddle cells
  "… with alloy / CAMPAGNOLO seat post" -> Saddle + Seat Post column;
  "CAMPAGNOLO seat post" -> 5749 (1044 Record). Brakes cells "WEINMANN 999
  … with extension / quick release levers" -> Brakes + Brake Levers
  ("WEINMANN extension levers" etc. unlinked — no model named). Then the
  Derailleur column was replaced by explicit Front Derailleur / Rear
  Derailleur columns: the groupset bikes keep their front rows (Prestige,
  Jubile, Nuovo Record), the two SunTour V-GT bikes (Mirage, Grand Touring)
  get none — V-GT is a rear-only model and the catalogue never names the
  front mech, so the split's copied rows were wrong. 131 -> 129 specs.
- 2026-10-05 re-link pass: Grand Touring "NERVAR cotterless, 40-52 alloy
  chainwheel rings, with alloy guard" -> 1653 Nervar (3-pin,
  alloy/cotterless), the only cotterless Nervar row. The steel cottered
  Nervar cranks on the other bikes still have no row.
- 2026-10-06: Wheels column (aliased to Rims only, so tyres sat in the Rims
  line) renamed "Wheel Rims & Tires" in the CSV so splitCellValue gives
  Rims + Tyres; export debris (`27x1.25\  … tires"`) cleaned and a ", "
  added between rims and tyres. "with HURET spoke protector" moved from 6
  Freewheel cells to Extras ("ATOM or MAEDA, 14-32" comma dropped). Weinmann
  Sprint rim override re-keyed to 'weinmann sprint alloy 27x125"' (7778).
  Old rows 3662 / 3680 / 3698 / 3716 / 3736 / 3755 / 3773 (Wheels), 3658 /
  3676 / 3694 / 3712 / 3732 / 3751 (Freewheel), 3665 / 3683 / 3701 / 3719 /
  3739 / 3758 (Extras) deleted and reloaded. New links: "CLEMENT ELVEZIA
  tubular" -> 6752, "CLEMENT PARIS-ROUBAIX Tubular" -> 6762. 129 -> 136
  specs, 40 -> 42 linked.

## 1975 Motobecane — `1975_motobecane_spec.csv` (11 bikes, 205 specs, 58 linked)

- Source (added 2026-10-21): very likely VeloBase CatalogScans/Motobecane `1975_Motobecane_catalog.pdf` or `Motobecane1975.zip`, both titled "Motobécane - MBK 1975 US Catalog" (https://velobase.com/Pages/Resources/CatalogScans.aspx). Inferred, not confirmed, as for 1974. US is stated by the index title.

- "Catalog Page" ignored. Frame Size and Wheel Rims & Tires cells had the same
  inch-mark debris; rewritten (`27" x 1-1/4"`).
- Riviera and Nobly/3 had "STURMEY ARCHER 3 speed hub" in the Derailleur
  column; moved into Hubs ("... front / STURMEY ARCHER 3 speed rear") and
  Derailleur blanked. They link to the brand-level "Sturmey Archer" hub row
  because the DB has no AW row.
- "Wheel Rims & Tires" added to SPLIT_LABELS (Rims + Tyres). Tyres link via
  overrides (Elvezia, Paris-Roubaix → Clement); the Super Champion rim model
  isn't named so Rims stay unlinked.
- 2026-10-06, cell splitting added to the generator: the three "SUPER
  CHAMPION rims, X tubulars" cells now split into Rims "SUPER CHAMPION
  rims" + Tyres "ELVEZIA / GRAN-TURISMO / PARIS-ROUBAIX tubulars" instead of
  the whole cell under both labels. Old rows 3939 / 3940 / 3958 / 3959 /
  3977 / 3978 deleted and reloaded; overrides rekeyed to the tyre part.
  Still 205 specs, 58 linked. CSV edit (user, same day): commas added to
  the other eight rims-and-tyres cells ("Steel rims 27" x 1-1/4", gum wall
  tires", "WEINMANN H. P. alloy knurled sides, 27" x 1-1/4" MICHELIN high
  pressure tires"; Grand Jubile's " ,27" typo fixed to ", 27"), so they split
  too: rows 3790 / 3791, 3807 / 3808, 3823 / 3824, 3841 / 3842, 3860 / 3861,
  3879 / 3880, 3898 / 3899, 3919 / 3920 deleted and reloaded as Rims + Tyres.
  No new links (no rim or tyre model named). 205 specs, 58 linked.
- Wrong auto-link fixed: CAMPAGNOLO Record headset was hitting Record Pista
  #1040; now 1039 Gran Sport/Record.
- Overrides: Record 42-53 crank → v4; Record large/low flange → 1035/1034;
  Huret Jubile wide ratio → Jubilee rows; Huret Challenger stem shifter →
  hinged band (front) / generic Challenger (rear, auto); SunTour V.G.T. Luxe
  both shifter forms → V-GT Luxe v1; Universal Mod 68 → Super 68; Mafac Racer
  → "lettered MAFAC RACER"; Philippe Professional → Professionnel; Cinelli
  Giro d'Italia → 64 Giro D'Italia (70's model) bar and 1A (winged C) stem;
  Regina Oro 13-21 → Regina Oro (6 speed).
- Left unlinked: Unicanitor (ten variants, user to pick), Sedis, Weinmann,
  Nervar/Solida/Tourney/T.A. cranks, Atom clusters, Lyotard/Union pedals.
- 2026-10-04 compound-cell split, same pattern as 1974 (194 -> 208 specs,
  52 -> 58 linked): Shifters column — "SUN TOUR stem power shifter" x2 ->
  6263, "SUN TOUR down tube ratchet shifters" -> 8056, "HURET Challenger
  stem shifter" -> 6073 (Challenger levers 1725-1782), Simplex Prestige
  unlinked; Seat Post column — "CAMPAGNOLO seat post" x2 -> 5749, alloy x3
  unlinked; Brake Levers column — Weinmann lever halves, unlinked. Rear /
  front Challenger overrides re-keyed to bare 'huret challenger' (4273 /
  2388), 'sun tour vgt luxe' -> 4704. Derailleur column then replaced by
  explicit Front / Rear Derailleur columns, front blank on the three
  SunTour V-GT Luxe bikes (Tandem, Mirage, Grand Touring) — see 1974 note.
  208 -> 205 specs.

### 1975 Grand Touring and Grand Jubilé Weinmann H.P. rims — 2026-12-06

The specification table prints the same `WHEELS` cell for the Grand Touring and Grand Jubilé: `WEINMANN H. P. alloy, knurled sides 27" x 1¼", MICHELIN high pressure tires`. Read from the scan. Specs **4001** (bike 50) and **4003** (bike 51) link to **5204**, Weinmann 210 H.P. [Specification table](https://ebykr.com/wp-content/uploads/2026/11/ebykr-motobecane-catalog-about-1975-p15-scaled.webp).

Weinmann's US importer catalogue of the period, printed p. 11, lists two high-pressure rims in 27 × 1¼ inch. Read from the scan:

| Entry | Printed name | Section | Other printed detail |
| --- | --- | --- | --- |
| 210 | `210 H. P.` | 18 / 24,5 mm | `Dimpled countersunk Spoke Holes`, `Knurled sides`, 32, 36 and 40 holes |
| 256 | `256 Alesa H. P.` | 17 / 23,5 mm | 32, 36 and 40 holes |

`Knurled sides` appears on the 210 entry only, and the 210 is the entry named `H. P.` without `Alesa`. Motobécane's cell repeats the 210 entry's name, size and surface wording. Other US tables word the 256 differently: Raleigh's 1974–76 tables print `Narrow Section Alesa High Pressure Alloy` on the specs linked to it, and Motobécane's own 1978 tables print `WEINMANN 256 alloy`. The two links to 5204 are verified at the level of the catalogue wording. [Weinmann US catalogue, p. 11](https://labibleduvelocataloguesweinmann.blogspot.com/p/weinmann-1975.html).

Limits. The Motobécane table prints no rim number or width. The printed p. 7 portrait and its drivetrain inset are too coarse to show the spoke bed. The record for **7928** also carries `knurled sides`. That wording does not come from this catalogue's 256 entry; its origin was not traced here, and the January 1963 listing was not re-read. A printed rim number or width for either 1975 model would supersede this reading. No database change. [Grand Touring page](https://ebykr.com/wp-content/uploads/2026/11/ebykr-motobecane-catalog-about-1975-p09-scaled.webp).

### 1975 Grand Record Atom freewheel finish — 2026-12-05

The Grand Record specification table prints `ATOM 14-26`. On printed p. 9, the full-bike photograph and the inset both show dark sprockets next to a bright Nuovo Record derailleur. The inset gives a clear finish comparison. The freewheel face is partly hidden by the dropout and chainstay. Raleigh's 1973 US parts list, H-18, gives a period Atom five-speed with these endpoints, 14/16/19/22/26T under stock 134692 and part reference `532/926`. The Raleigh listing identifies a retail combination. Motobécane gives only the endpoints in its table. [Grand Record photo, PDF p. 11](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=11) · [Motobécane specification table, PDF p. 15](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=15) · [Raleigh H-18](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=111).

The dark cogs make the existing silver-cog assignment **3935 → 2044** unsupported. The black-cog specimen for **2043** shows a script Atom mark and splined remover fitting. The **2049** specimen has dark cogs too and carries an `ATOM 66` stamp. The 1975 image leaves the face and extraction fitting unresolved, so it cannot choose between those records. The later **8127** Atom 77 five-speed listing gives a 24T maximum. [Black Atom reference](https://www.velobase.com/CompImages/Freewheels/32105C4B-5660-4AD2-9279-1D1358EAFA14.jpeg) · [Marked Atom 66 reference](https://www.velobase.com/CompImages/Freewheels/E466D643-A777-493D-8C79-2A5F3080E862.jpeg).

**Applied and validated, 2026-12-05.** Spec **3935** (bike 52, source 39) changed from **2044** to NULL. Readback confirmed `ATOM 14-26`, raw label `Gear Cluster` and one freewheel spec on the bike. The same catalogue's Le Champion spec **3954** still links to **2044**. To reverse, guard on the same row, source, value and current NULL before restoring **2044**, and remove the 1975 Grand Record override. [Batch validation](cross-catalog-notes.md#links-flagged-for-review--2026-12-03).

### 1975 Grand Record Brooks Professional rivets

The US catalogue attributed to 1975 lists a Brooks Professional saddle and an alloy seatpost. In the Grand Record portrait on printed p. 9 the rider’s gloved hand covers much of the saddle top. The side view shows bright fasteners at the nose and rear, but their head diameter and the nose-plate finish cannot be read reliably, even in an enlarged crop. The inset shows the drivetrain. [Grand Record portrait, PDF p. 11](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=11) · [Specification table, PDF p. 15](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=15)

Raleigh’s 1972 catalogue explicitly calls the saddle on its two Professional models “Brooks Professional Team Special” and the one on its International “Brooks Professional”. Bike Warehouse later listed Team Pro (stock BR-TP) with extra-large copper rivets and a chrome steel frame. Bikecology’s summer 1981 catalogue lists normal-diameter copper rivets on its Professional. Rivet diameter would help distinguish the constructions. The alloy seatpost in Motobécane’s specification gives no information about the saddle frame or rivets. [Raleigh specification table, PDF p. 7](https://www.sheldonbrown.com/retroraleighs/catalogs/Raleigh-Catalog-1972.pdf#page=7) · [Bike Warehouse 1980, stock BR-TP](https://ebykr.com/library/bike-warehouse-1980-catalog/) · [Bikecology 1981, p. 15](https://ebykr.com/library/bikecology-1981-catalog/)

Cleared the link from **3942** to the large-rivet Team Professional **5303**. The normal-rivet Professional **10057** is documented from 1981, and the Grand Record specification gives no Team Special designation for **5304**. A 1975 Grand Record exception keeps this value unlinked on regeneration. A model-specific parts listing or a published view showing the rivet heads clearly could establish the variant.

Database readback confirmed `BROOKS PROFESSIONAL`, source 39 and a NULL component link. The guarded update affected one row on first application and zero on replay. All 154 specs in the 1975 catalogue then matched the generator.

### Grand Record Stronglight Competition headset — 2026-12-04

The US catalogue attributed to 1975 prints `STRONGLIGHT Competition` in the Grand Record headset cell. The portrait on printed p. 9 shows the upper headset from the side at small scale. The locknut flats and pin holes cannot be resolved, and the detail inset shows the drivetrain. The catalogue supports the Competition name only. [Specifications, PDF p. 15](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=15) · [Grand Record portrait, PDF p. 11](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=11).

Stronglight catalogue no. 22 documents the period V4 with octagonal locknut (3125, parts 303–308, 185 g). This establishes availability. Verifying that version on the Grand Record would require an identifiable locknut in a published view of this build or a parts list specifying the version. The earlier two-pin V4 is 3124. [Stronglight catalogue review](../../../ingest-component-catalog/references/known-catalogs/stronglight.md).

Live readback found 1975 Grand Record spec **3929 → 3125** and c.1973 specs **23429, 23447 and 23465 → NULL**. The same bare `Stronglight Competition` value was also linked to 3125 on 13 other 1970–76 Motobécane and Peugeot specs, including the 1975 Grand Jubile in the same table. A draft correction to clear only 3929 would have treated identical text differently within one catalogue.

**Decision and application, 2026-12-04.** On user decision, the period maker evidence identifies the version. Stronglight catalogue no. 22 (c. 1974) lists only the octagonal-locknut V4, parts 303–308 and 185 g, and the two-pin 3124 ends in 1960. A bare `Stronglight Competition` headset in a 1970–76 catalogue therefore links to **3125** at model and period level, without a visible locknut. The 3929 unlink was dropped. Linked **23429, 23447 and 23465 → 3125**. The generator entry `stronglight competition` became a plain `3125`, replacing the three scoped c.1973 NULL guards. Before the load, the generator comparison proposed exactly those three links. The guarded update affected three rows, and replay affected zero. Readback confirmed all four Grand Record-era specs on 3125. The comparison across 118 catalogues returned to 24,855 unchanged with the same 15 pre-existing Huret Rival differences. The quality report found zero errors and the same 1,971 review findings, and all 14 tests passed. To restore, set the three c.1973 specs back to NULL, guarded by `component_id = 3125`, and reinstate the scoped NULL guards.

## Link-gap pass on the weakest categories — 2026-10-08

- 1974 Le Champion Handlebars "T.T.T. RECORD" -> 2771 3ttt Record (1st
  Version), via override. Judgment call: it is the only plain "Record" bar;
  the Record Competizione rows are a different, named model. 42 -> 43.
- Left unlinked: "PIVO Professional" x3 (1975; only a bare "Pivo (deep drop
  bars)" row), "WEINMANN extension levers" / "quick release levers" (the
  Weinmann AG lever rows are velobase cosmetic variants, QR one dated 1971
  only), "ATOM 14-26" / "ATOM or MAEDA" clusters (three cosmetic Atom
  5-speed variants, nothing in the text to choose on), "T.T.T. Franco Belge"
  has no row.


- 2026-10-11 (1970 Peugeot pass): the 'stronglight competition' headset
  override moved from 3124 (V4 Competition earlier version, two-pin
  locknut, 1950-60) to 3125 (later version, octagonal locknut, 1960-80).
  The five 1974 / 1975 Grand Touring, Grand Jubile and Grand Record
  "STRONGLIGHT Competition" headset specs were re-linked with a one-off
  UPDATE (stronglight-headset-fix.sql, 5 rows).

- 2026-10-30: 1975 Le Champion "GRAN-TURISMO tubulars" -> 9056 Vittoria Granturismo (the only Gran Turismo tubular row, 1974-78; user's call, maker not printed). +1.

- 2026-11-06 crankset pass: 1975 "TOURNEY Alloy Cotterless 40-52 chainwheel with alloy guard" -> 9562 Takagi Tourney, Three Arrows (row added after the Tourney "left unlinked" note; forged alloy cotterless double with alloy guards, 39-49T inner). 9562 year_to 1974 -> 1975. +1. T.A. Professional still unlinked: rows exist as "Professionnel" (1858 5 vis / 1859 3 attaches, both 1970-84) but nothing picks between them.
- 2026-11-13 Brakes sweep (user approved): 1974 Grand Record "WEINMANN 999 De
  LUXE or UNIVERSAL 61, Center Pull, quick release" -> 7929, the first-listed
  option, as the other 1974-75 Weinmann 999 bikes.

## Le Champion Philippe Professionnel bar review — 2026-12-04

Five Le Champion handlebar specs name the Philippe Professional bar but remain unlinked. The same bar is linked to **2895** (Philippe Professionnel 351) on the 1975–78 and 1980 Motobécane and 1977–82 Peugeot specs. No earlier decision records why these five were held back. Their values carry suffixes that the existing overrides do not match. Each value was checked visually against its scan.

| Spec | Bike | Printed text | Source |
|---|---|---|---|
| 23814 | 1979 Le Champion (1373) | `PHILIPPE 8` / `professional anodized, cotton tape and plugs` | [1979 US, PDF p. 14](https://www.velobase.com/CatalogScans/Motobecane/1979_Motobecane_catalog.pdf#page=14), source 455 |
| 24210 | 1981 Le Champion (1393) | `PHILIPPE PROFESSIONNEL, MB SOFT SLEEVES WITH LEVER HOODS` | [1981 US, PDF p. 14](https://www.bikecatalogs.com/download/3788), source 457 |
| 24500 | 1982 Le Champion (1408) | `PHILIPPE PROFESSIONAL Anodized, leather tape, CAMPAGNOLO lever hoods` | [1982 US, PDF p. 14](https://www.bikecatalogs.com/download/3789), source 458 |
| 24580 | 1983 Le Champion (1412) | Same wording as 1982 | [1983 US vol. 2, PDF p. 14](https://www.bikecatalogs.com/download/3790), source 459 |
| 22622 | 1984 Le Champion (1307) | `Philippe Professional anodized/Motobecane sleeves/hooded levers` | [1984 GB, PDF p. 10](https://velobase.com/CatalogScans/Motobecane/1984_Motobecane_catalog.pdf#page=10), source 429 |

The "8" in 1979 is printed in the scan and is not explained. Philippe bend numbers are in the 300s, so it does not name another model. The anodised wording fits the DG 351/3 engraved, silver-anodised variant in 2895's description. The [1979 spares book](../../../ingest-component-catalog/references/source-hunts.md#bike-link-source-priorities--2026-11-21-read-only) lists a Philippe professionnel anodised bar, PD 105046, on French type C5. This is a cockpit comparison. The [French catalogue review](#1979-french-catalogue-and-dated-retail-tariff) documents the different domestic and U.S. builds.

The only other Professionnel row is **2896** (`Philippe Professionnel (later version)`, 1950). Its [VeloBase page](https://www.velobase.com/Pages/ViewComponent.aspx?ID=77FC1432-D2E9-40D4-9B0E-76FDD4F44D8C&Enum=110) carries a 2016 report that its photos show the earlier 1950s bar, with a 25.0 or 25.4 mm clamp. The [2895 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=372E0D16-3107-4AC6-A62C-8706AF76DB32&Enum=110) has `ATAX Professionel` and `Guidons Philippe` sleeve markings, matching the ATAX-era bar. 2896 is therefore not a competing identity for 1979–84.

**Applied and validated on user approval, 2026-12-04.** Linked the five specs to 2895 at model level, as for 1975–80. Extended 2895's `year_to` from 1982 to **1984** on the 1983 US and 1984 GB attestations, keeping title, description and source. Added scoped generator overrides for the four normalised values: `philippe 8 professional anodized cotton tape and plugs` (1979), `philippe professionnel mb soft sleeves with lever hoods` (1981), `philippe professional anodized leather tape campagnolo lever hoods` (1982–83) and `philippe professional anodized motobecane sleeves` (1984), each limited to Le Champion. Live readback found no other unlinked Philippe Professionnel bar spec. The Philippe stems stay unlinked, because the 1979 spares book's CF designation does not establish a stem record.

The guarded load updated one component and five specs, and replay affected zero rows. Readback confirmed all five specs on 2895 and its 1970–1984 bounds. The generator comparison across 118 catalogues and 24,870 specs went from 24,855 unchanged plus 15 lost to 5 gained once the overrides were added, then back to 24,855 unchanged after the load. The 15 pre-existing Huret Rival differences were unchanged. The quality report found zero errors and the same 1,971 review findings. The Philippe handlebar duplicate report found only the existing Pista configuration pair and no near pairs. All 14 tests passed.

To restore, set specs 23814, 24210, 24500, 24580 and 22622 back to NULL, guarded by `component_id = 2895`. Then set 2895's `year_to` back to 1982, guarded by `year_to = 1984`, and remove the four overrides.

## 1979 French catalogue and dated retail tariff

Recovered all 14 images from the public Calaméo reader and inspected the cover, racing pages and tariff. Reader pages 1–12 are the French bicycle brochure. The cover matches the separate forum scan. The back cover on page 12 gives the Pantin address and J. Ciavald printing credit without a year. Reader pages 13–14 are the two faces of a separate Motobécane retail tariff dated **1 May 1979**. Its Course section independently dates all three types and confirms their tubing specifications. The January 1980 price-list reverse reproduced on Tonton Vélo carries the same three codes. That corroborates continuation of the range without establishing a second printing date. The live 1979 source **455** is the U.S. catalogue. [French cover](https://www.calameo.com/read/000052438b1be575166eb?page=1) · [Forum cover](https://forum.tontonvelo.com/download/file.php?id=238215&mode=view) · [Back cover](https://www.calameo.com/read/000052438b1be575166eb?page=12) · [Tariff date](https://www.calameo.com/read/000052438b1be575166eb?page=13) · [Course price table](https://www.calameo.com/read/000052438b1be575166eb?page=14) · [January 1980 comparison](https://forum.tontonvelo.com/viewtopic.php?p=578366).

| French type | Reader page | Distinguishing equipment |
|---|---:|---|
| C5 | 9–10 | Nine Columbus SL tubes, Huret Success, Stronglight 105 bis and Pélissier 1000. Page 10 names the forged, anodised Philippe Professionnel stem. Page 9 shows the rose C5 cockpit with the front clamp bolt visible and the model stamp unreadable. |
| C41 | 11 | Nine Reynolds 531 tubes, Huret Challenger, Stronglight 105 and Maillard Luxe Compétition hubs. The description explicitly names a forged, anodised Belleri Competition stem and describes the sleeved alloy racing bar generically. |
| C31 | 11 | Three Reynolds 531 tubes, Huret Challenger, unnumbered square taper alloy crankset and a generic alloy stem with a recessed fastener. |

The French brochure and tariff use the type codes as model labels. The U.S. Grand Record shares Belleri Competition cockpit wording with C41 but uses three Vitus 172 tubes and Shimano 600 EX. The U.S. Le Champion shares Philippe cockpit wording with C5 but uses Reynolds and Campagnolo. The U.S. Team Champion shares Columbus tubing with C5 but uses a Cinelli cockpit and Campagnolo equipment. These comparisons supersede the earlier equipment-only suggestions of direct model equivalence. Live readback confirmed the Grand Record bar and stem specs **23793/23794** and Le Champion stem **23815** are NULL, with Le Champion bar **23814** linked to **2895**. [French C5 close-up](https://www.calameo.com/read/000052438b1be575166eb?page=9) · [French C5 text](https://www.calameo.com/read/000052438b1be575166eb?page=10) · [French C31 and C41](https://www.calameo.com/read/000052438b1be575166eb?page=11) · [U.S. specification table](https://www.velobase.com/CatalogScans/Motobecane/1979_Motobecane_catalog.pdf#page=14).
