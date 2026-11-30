# Kalkhoff catalogs processed so far


## Linked/unlinked spec audit — 2026-11-30, no changes

Audited all live 1981 Kalkhoff specs. Every link has the correct category and
names its part, and there are no date or label flags. The maker mismatches
are maker-less `Dura Ace Ex` group values on the Professional 15 S.
`Rigida Saphir` → 4939 AVA Saphir and the EX chain → CN-7100 follow the
recorded decisions above. No unlinked value has a printed code or model name
that identifies a single existing row.

## Generic linked wording — named, applied 2026-11-30

Rule: a linked spec must name its part. 4 values renamed, no links changed:
- Professional 10 S headset **817** → `Shimano 600 AX HP-6200 headset`.
- Bottom bracket **818** → `Shimano 600 AX BB-6200 bottom bracket`. Shimano
  documents both as the 600 AX parts; see the fitment table.
- Amateur 06 S and 56 S headsets **851 / 868** → `Tange Levin LV-11 (NL)`,
  keeping the reviewed LV-11 link.

The other linked values are group names that are unique per part for 1981
(Dura Ace EX, 600 AX, Super Record, Shimano 600) and were left as printed.
`KALKHOFF_NAMED_FITMENTS` carries the change.

## 1981 Kalkhoff — `1981_kalkhoff_spec.csv` (source 41, DE)

- Source (added 2026-10-21, from the user): VeloBase CatalogScans `kalhoff_prospekt_81.pdf` (sic), "1981 Kalkhoff Catalog" (1,478 KB, listed under Frames; https://velobase.com/Pages/Resources/CatalogScans.aspx). A German "Prospekt"; the index gives no market, so DE remains inferred from the language. The velopedia.online Kalkhoff leaflets seen in search are different documents.

- German-sourced, partly translated. Repairs: lowercase headers title-cased,
  "Frame" → "Frame Material"; the English "Toe Clips" column was a duplicate
  of "Haken" (German for toe clips) with worse data, so it was dropped and
  Haken renamed; "-/-" → "None"; "Rec." → "Record", "Conti" → "Continental";
  frame/handlebar cells put into English ("11 Reynolds 531 C tubes",
  "Belleri touring bar").
- Two rows each described two models ("Amateur 06 S / Amateur 56 S",
  "Touring 05 S / Touring 55 S") with a split size cell; split into one row
  per model with its own sizes. The stem cell "SR AX; AH" stays on both.
- "Bottom Bracket and crankset" added to SPLIT_LABELS.
- Shimano rows are titled "Shimano FD-7200, Dura-Ace EX" (part number between
  brand and group), so nothing Shimano links by substring — every Dura-Ace EX
  and 600 AX part is an override. "Shimano 600 AX" otherwise substring-hits
  plain "Shimano 600" (wrong).
- Original 1981 choices (rear 4149 superseded below): Super Record rear →
  4001 PAT. 80, front → 1052/SR, brakes →
  4061 v1, headset → 4041, bottom bracket → 4031 second gen (bare substring
  hit a titanium 1st-gen row), seat post → 4051 Campagnolo Script, pedals →
  4021 Strada, crank → 1049/A; Cinelli "Super Record" stem → 1R (1/Record);
  Dura-Ace EX chain → CN-7100 Uniglide (no row carries "EX").
- Brand rows kept: Sakae cranks → Sakae/Ringyo (SR).
- 2026-10-23: "Union" chain/pedals unlinked (they had auto-linked to Union
  486 / Union U40, models the catalogue doesn't name) and "Selle Royal"
  saddles unlinked; overrides set to null. The brand-only "Selle Royal"
  component row 5521 was deleted. 54 → 43 linked.
- Left unlinked: Dura-Ace EX hubs (four EX hub rows, nothing to choose on),
  plain "Shimano 600" front (no row), Weinmann 506, CLB, Rigida/Weinmann rims,
  Tange, Maillard, SunTour hubs/pedals, tyres, "SR" stems. Toe Clips has no
  component category.



## 1981 Super Record rear link — 2026-11-17, applied and validated

User approved **782**, Professional 13 S, source 41: **4149 → NULL**. Generic
`Campagnolo Super Record` does not establish the late first-generation PAT.80
specimen rather than second-generation 4151. This supersedes the earlier year-based
pick; text/raw label/source remain unchanged. The generator guard prevents
reassignment, pending distinguishing original fitment evidence. See the
[component review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#super-record-and-early-campagnolo-specimen-review--2026-11-17)
for source photographs, the full correction set and successful live validation.

## 1981 catalogue-wide component link review — applied

Reviewed the six columns of the original specification table, the eight bike
photos and captions, and every live spec for bikes **55–62**. Page references
below are PDF pages, several of them two-page spreads. The nine-page brochure
has no visible publication date. The archive's 1981 attribution, the 600 AX
equipment and the German road-lighting notice support the working date and DE
market. The sizes, weights and four colours agree with the live bikes.
All 136 baseline specs carried source **41**, with 46 component links. The
user approved the recommendations, provisional links and source repairs.
The applied catalogue has **157 specs and 71 links across eight bikes**, all
sourced to 41. The eight bikes retain the printed colours, weights and sizes.
[Kalkhoff brochure, table on PDF p. 3](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=3).

### Links and corrections

| Bike and spec | Change and evidence |
| --- | --- |
| Professional 11 S BB **801** | **136 → 134**, Shimano **BB-7500**. Kalkhoff p. 4 names Dyna-Drive and shows the oversize pedals. Shimano's 1981 p. 23 and 1982 p. 21 explicitly pair FC-7200 with BB-7500 and PD-7200. The old BB-7200 is the standard FC-7110 pairing. The title on 134 now names Track, EX and AX. Rows 136 and 1828 distinguish the early GA-300 and later Dyna-Drive FC-7200. Crank **802 → 1828** and pedals **794 → 3974** retain their links. [Shimano 1981 p. 23](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=24) · [Shimano 1982 p. 21](https://ebykr.com/library/shimano-catalog-1982/). |
| Professional 10 S headset **817** | **3089**, Shimano **HP-6200**. Shimano's AX service sheet gives that code and 150 g for the 600 AX headset and documents its aerodynamic fairing. The existing HP-6200 description records both the 600 EX and 600 AX applications. The 10 S's FC-6300 **819 → 1787** and shared BB-6200 **818 → 126** are supported by the maker exploded view. [Headset service sheet](https://si.shimano.com/en/pdfs/si/L-79/SI-L-79-AX-000-00-ENG.pdf) · [Crank and bottom bracket parts sheet](https://si.shimano.com/en/pdfs/ev/FC-6300_BB-6200-0431/EV-FC-6300_BB-6200-0431D.pdf). |
| Professional 10 S chain **808** | **7451**, Shimano gold **CN-6110** Uniglide. The p. 4 inset and full bike show gold outer plates and dark inner plates. Shimano 1981 p. 32 gives that finish for CN-6110 and satin nickel for CN-6120. The 600 EX CN-6200 also uses satin nickel. [Shimano 1981 p. 32](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=33). |
| Professional 13/11 S rims **772/789** | **4939**, existing **AVA Saphir**. The spec retains Kalkhoff's `Rigida Saphir`. The component description documents that Rigida's owner took over AVA's maker in 1965 and the AVA name disappeared from Rigida advertising around 1981. [Kalkhoff p. 3](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=3) · [Industrial archive study, p. 94 and n. 28](https://bcpl.msh-lse.fr/bcpl.msh-lse.fr/1999/Industrialisation_Territoires/-1999_3_4_87/index.pdf). |
| Professional 10 S and Amateur 06/56 S rims **806/840/857** | **12914**, new **Rigida / AVA Jade** tubular rim, brand 512, 1981 attestation from source 41. The Kalkhoff table repeatedly names Rigida Jade. Page 5 explicitly calls the 06 S a tubular racing bike and says the 56 shares its equipment. A photographed AVA Jade specimen independently confirms the model name and tubular construction. Drilling, finish and weight are unspecified in Kalkhoff. [Kalkhoff pp. 3–5](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=3) · [AVA Jade specimen](https://www.velosaloon.com/products/nos-ava-jade-tubular-rim-set-in-28-622mm-700c-with-28-holes). |
| Professional 13 S controls | Added **4062 brake levers → 231** and **1013/5 + 1013/6 Record braze-on down-tube levers → 5989**. The Reynolds frame description on p. 2 specifies braze-ons for paired gear levers, the p. 3 photo shows separate down-tube controls and the table names Super Record brakes and shifting. Campagnolo lists 4062 with 4061 and 4061/1 and gives the Record braze-on pair separately. [Campagnolo 17a p. 40](https://ebykr.com/library/campagnolo-catalog-17a/) · [Campagnolo Olympic catalogue, printed pp. 38–39](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf). |
| Professional 11/10 S brake levers | Added **BL-7200 → 439** and **BL-6300 → 415**. The p. 4 photographs show the conventional hooded EX lever and the inset of the aero 600 AX lever. The maker lists both codes with the relevant brake families. [Shimano 1981 p. 24](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=25) · [Shimano 1982, printed p. 19](https://ebykr.com/library/shimano-catalog-1982/). |
| Touring 05/55 S brakes **873/890** | Cleared **7764** on the two `CLB/Weinmann 506` lines and preserved the wording. The slash leaves the maker or assembly allocation unresolved. The p. 6 inset establishes integrated brake levers, with no code visible. Amateur 05 S **822 → 7764** is an explicit Weinmann 506. [Kalkhoff pp. 3 and 6](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=3) · [Weinmann May 1983 catalogue](https://leblogduvelovintage.art.blog/wp-content/uploads/2022/09/catalogue-weinmann.pdf). |

### Provisional links applied

- **Amateur 05 S and Touring 05/55 S derailleurs** **832/883/900 → 7435**
  (FD-6100) and **833/884/901 → 4462** (RD-6100). Shimano's 1981 pp. 25
  and 31 separately name plain 600 and 600 EX. Kalkhoff consistently prints
  plain 600 on these three and 600 AX on the 10 S. The rear photos on pp. 6–7
  show a short cage consistent with the 24T large sprocket and 10–12T front
  difference. The scan does not resolve the face lettering, so 600 EX
  FD-6200/RD-6200 (**2480/4468**) remains possible. The overrides cover the
  three bikes in this edition. [Shimano 1981 pp. 25 and 31](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=26).
- **Touring 05/55 S saddles 881/898 → 5529**, Selle Royal Sprint. The p. 6
  photos clearly show the Sprint mark and p. 3 names Selle Royal. The
  catalogue establishes the family. The v2 suede row is the closer period
  choice and the scan does not show the shell features needed to exclude
  **5528** v1. [Kalkhoff p. 6](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=6).
- **Amateur 05 S saddle 830 → 5553**, Selle San Marco Corsaire 313, for the
  pictured build. The p. 7 photo shows `corsaire` in gold while p. 3 names
  Selle Royal. The stored text retains the table's wording and the link
  records the pictured San Marco as a possible supplied variant. The 06/56 S
  photos show a different mark with no model clearly readable. [Kalkhoff
  p. 7](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=7)
  · [Corsaire specimen](https://www.velosaloon.com/products/selle-san-marco-corsaire-313-suede-leather-saddle-from-the-1980s).
- **Amateur 06/56 S hubs 844/861 → 8264** and **pedals 845/862 → 4014**.
  Kalkhoff names SunTour on both lines, specifies VX shifting, and the photos
  show low-flange Q/R front hubs and alloy quill pedals. SunTour's Road VX
  catalogue pairs RH-1500 and PL-1500. The maker also sold Superbe fittings
  with those broad traits. Record 3621 is an uncoded RH-1500 duplicate
  candidate with the same 595 g and 100/120 mm figures. Prefer the coded 8264
  record for these links. [SunTour 1979 Road VX pages](https://ebykr.com/library/suntour-1979-catalog/).
- **Amateur 05 S and Touring 05/55 S hubs 827/878/895 → 3391**. The p. 6–7
  pictures show high flanges with oblong cut-outs, and p. 3 names Maillard.
  R. J. Chicken p. 12 illustrates standard Normandy of that construction.
  A clear label or hub-shell view would separate it from Luxe Competition
  variants such as **3384**. [Maillard trade catalogue pp. 12–13](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_from_R_J_Chicken_catalogue_1979-11-07.pdf).
- **Professional 13 S hubs 776 → 3259** changed provisionally from the
  high-flange **3260**. The pictured front looks low-flange. The rear profile
  is obscured and the table says only Record. Campagnolo sold both profiles.
  The pair assignment is inferred from the front. [Kalkhoff p. 3](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=3)
  · [Campagnolo Olympic catalogue](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf).
- **Professional 10 S cassette → 1197** as a family-only link on a new
  `Shimano 600 AX cassette, six-speed 14–21T` line. The table establishes
  endpoint/count and Shimano made the corresponding FH-6361 system. A later
  Raleigh AX cassette has a different ratio. The 11 S has a new Dura-Ace EX
  cassette, six-speed 14–21T as text. The p. 4 inset establishes cassette and
  six gears. The only existing EX six-speed cassette row **1210** describes
  a 13–23T specimen, and the intermediate sprockets are not printed by
  Kalkhoff. Existing 11 S hub **793 → 3571** is plausible from its new
  Dyna-Drive build and Shimano's FH-7261 pairing in the 1981 catalogue.
  The earlier FH-7260 **3569** was also a gold six-speed, so 3571 remains
  provisional. Its description now uses the correct `FH-7261` spelling.
  [Shimano 1981, printed pp. 21–24](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=22).

### Other source repairs

- Restored the p. 3 `Zahnkranz` row on all eight bikes under Gearing. The
  three Professionals are 12-speed, **42/53T with six-speed 14–21T**. The
  three Amateurs are 12-speed, **42/52T with six-speed 14–24T**. Both
  Touring bikes are 10-speed, **40/52T with five-speed 14–24T**. The specs
  give the printed counts and ranges. Professional 13/10 S crank specs
  **785/819** now include `42/53`. The maintained CSV uses separate Crankset
  and Bottom Bracket fields. The three Professionals retain group-level BB
  wording, and the five synthetic Sakae BB lines **835/852/869/886/903**
  were removed. They duplicated the crank text `Sakae 42/52` or `Sakae 40/52`.
  Their tooth counts describe the crank. Page 2 lists a Nikko frame shell
  on the Columbus frames and gives no spindle or cup model.
- Retained `Haken` as Toe Clips and added the distinct `Riemen` row as Christophe
  toe straps in Extras on all six Professional and Amateur bikes. The two
  Touring models have no clips or straps. Their Extras list the
  Soubitez lighting and ESGE mudguards and rack from the p. 3 footnote.
  Page 6 also documents stem-mounted dual gear levers and integrated brake
  levers on the Touring pair. Both appear as unlinked text specs.
- Filled the empty bike category fields using the existing Road Racing and
  Touring labels, six and two respectively. Amateur 05 S is Kalkhoff's
  training racing bike, Amateur 06/56 are tubular racing bikes, and the
  Touring 55 is the mixte member of the Touring family. The p. 2 frame-only
  presentation is outside the eight complete-bike listings. Removed the
  dangling asterisks from the six Columbus frame entries. PDF p. 2 gives
  Bocama lugs, a Nikko BB shell, a Prugnat fork crown, Garnier bridges
  and Simplex dropouts for Columbus Zeta. For Zeta-Aero it names Bocama
  lugs, the Nikko shell, Gipiemme bridges and braze-ons, and Simplex dropouts.
  The Reynolds 531 C frames use Bocama lugs, shell and crown, Simplex
  dropouts, and Gipiemme bridges and braze-ons.
- **Amateur 56 S brake 856** has a catalogue conflict. Its shared table
  column says Weinmann 405, and the model-specific p. 5 rear-brake inset
  is captioned centre-pull. Weinmann 405 **1117** is a side-pull. The
  whole-bike link was cleared and both catalogue statements are displayed
  in the spec. Amateur 06 S **839 → 1117** still links to the printed 405.
  Its gum-hooded levers are consistent with
  **491**, but the photo does not establish the exact lever model.
  [Kalkhoff p. 5](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=5)
  · [Raleigh 1983 405 specification](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf).

### Fitment limits

- **Professional 13 S:** Keep the other eight existing Campagnolo and
  Cinelli part links and the CX and Sedis Gold links, subject to the
  hub change above. The 4051/1 seatpost and second-gen 4031 are period
  catalogue choices. The p. 3 derailleur inset confirms Super Record but
  the lettering and spring mounting cannot be read, so **782** stays NULL
  between **4149/4151**. The period Campagnolo 4001 parts drawings include
  evolving cage shapes. No bar decal distinguishes Cinelli 64/65/66 on
  any Professional. [Campagnolo Olympic catalogue](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf).
- **Professional 11/10 S:** Keep the existing Shimano group links with
  the BB-7500 correction above. The EX brake link **997** is already the
  merged reach family. The EX down-tube controls are pictured on braze-ons,
  with no proof of SL-7210 versus SL-7220. The aero 10 S photo also gives no
  unique shifter base code. Its FD-6300 clamp is visible. Its existing
  SP-6300 **5886** is a period group choice and the side view does not
  distinguish SP-6310 or SP-6322 geometry. [Shimano 1981 p. 23](https://www.goatsurfer.com/assets/Shimano_1981.pdf#page=24)
  · [Shimano AX catalogue](https://www.disraeligears.co.uk/site/shimano_aero_dynamics.html).
- **Tyres:** Keep all eight model links open. Brügelmann 1981 p. 40 lists
  Sonderklasse 220 **11141** at about 265 g. Page 42 gives 200/220 g for
  the track Sonderklasse 175 **11140**. Neither identifies the road 13 S
  `Conti 220 g` as a particular model. Pirelli Corsa 300 and Leggerissimo
  are leads from the 1970/1974 trade lists for the 300 g and 240 g tubulars.
  The former shares tread with Gran Premio and the latter is listed at
  about 250 g, with no 1981 Kalkhoff sidewall model visible. The 1985–88
  Gran Corsa and International records both list 300 g. Amateur 05 S's
  Hutchinson is high-pressure clincher per p. 7. Its model and those of
  the two touring Hutchinson tyres remain open. [Brügelmann 1981 pp. 40–44](https://s01335cf0ecfff54f.jimcontent.com/download/version/1451656901/module/6124978262/name/Bru%CC%88gelmann%2B1981.pdf#page=40)
  · [Evian–Simplex/Pirelli trade catalogue pp. 89–90](https://ebykr.com/library/simplex-1970-catalog-evian-simplex-catalogue-no-70/).
- **Other Amateur/Touring equipment:** Keep the two Tange NL → LV-11, SR
  AX; AH → AX-AH, and SunTour VX derailleur pairs. The earlier Kalkhoff
  brochure's Amateur KA 09 names Tange Falcon, SR AH and AX-5LA-SL, but
  describes a different Reynolds and Shimano-hub build. The 1981 bare
  Tange, SR stems, SR alloy/Sakae seatposts, Sakae bars and Belleri touring
  bends remain open. The five photographed Sakae cranks are five-arm
  doubles, with visible guards on the 05 S and Touring pair. Sakae's
  Apex/Silstar families share the pictured traits and offer both ring
  combinations. Keep their crank models open until a code, guard type or
  ring material can distinguish them. Union chain and pedals, plain Sedis,
  and width/model-less Rigida and Weinmann 700 C rims stay unlinked. Brügelmann
  1981 p. 12 lists multiple Rigida clincher profiles in 622. The remaining
  cog ranges alone do not identify a freewheel. The toe clips, straps and
  frame materials remain catalogue text. [Earlier Kalkhoff brochure](https://velopedia.online/Document/Show/709)
  · [Sakae No. 18 pp. 7–24](https://ebykr.com/library/sakae-bicycle-parts-catalog-no-18/)
  · [Brügelmann 1981 p. 12](https://s01335cf0ecfff54f.jimcontent.com/download/version/1451656901/module/6124978262/name/Bru%CC%88gelmann%2B1981.pdf#page=12).

### Validation

The transaction added component **12914**, updated six existing component
records, categorised eight bikes, updated 44 existing specs, removed five
synthetic specs and added 26 specs (**26852–26877**). The 28 new component
links include 17 provisional links. It also replaced two links and cleared
three brake links. Exact readback verified the 157 spec values, links,
IDs and source refs, plus the affected component records. The full generator
comparison covered 24,862 specs, with the same 15 pre-existing differences
outside Kalkhoff. The 99-statement replay affected zero rows. Integrity
findings matched the baseline and all 14 test files passed.
