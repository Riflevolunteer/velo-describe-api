# Gazelle catalogs processed so far

## Champion Mondial catalogue and German insert, c.1982

Applied on user approval on 2026-12-11. The Dutch booklet is source **658**
and the German-language insert is source **659**. Live readback matched the
reviewed plan for all nine bikes (**1577–1585** in the order below), all
133 specification values and their source references, and all 39 component
links. The whole-database report returned zero errors.

The [factory scan](https://ebykr.com/library/gazelle-racing-brochure-1982/)
contains a 16-page Dutch booklet followed by a four-page German-language
insert. The Dutch back cover reads `1081 – 282 – 1906`, and p. 2 describes
the 1981 racing season. The [Dutch April 1982 price list, p. 2](https://ebykr.com/library/gazelle-price-list-18-1982/#p2)
confirms the catalogue's model year and the mixed Shimano build. Use market
NL for the Dutch edition, consistent with the Dutch KNWU gearing table
(p. 10) and domestic price list. Use a separate provenance record with
unknown market for the insert's additional aerodynamic model. The insert
contains no country-specific dealer or price. The
[October 1982 Dutch price list](https://ebykr.com/library/gazelle-price-list-19-1982/)
lists the aerodynamic frame and calls the AE2 an AB build. The booklet
explicitly calls its AE2 an AA build, so the CSV retains AA.

Maintained inputs are `bike_specs/1982_gazelle_nl_spec.csv` and
`bike_specs/1982_gazelle_spec_aero_insert.csv`. The source PDF is retained
as `bike_specs/sources/gazelle_1982/gazelle-racing-brochure-and-german-insert.pdf`.

| Model | Scan page | Specs | Linked |
| --- | --- | ---: | ---: |
| Champion Mondial Race | 4, 13 | 19 | 8 |
| E2 Sport | 5, 9, 13 | 19 | 3 |
| AE2 Record | 6, 9, 13 | 19 | 10 |
| 753 Super Record | 7, 9, 14 | 16 | 8 |
| Crossfiets | 8, 9 | 13 | 0 |
| Stayerfiets | 9 | 13 | 2 |
| Baanfiets | 9–10 | 13 | 2 |
| Racetandem | 10 | 4 | 0 |
| Aerodynamische Rennfiets | 18–19 | 17 | 6 |

The naming on p. 7 is inconsistent. The heading reads “753 Super Sport”,
the caption and back-reference use “753 Super Record”, and both factory
price lists use Super Record. The catalogue pictures a dedicated 24-inch
junior model, which is outside scope. Both Semi Race variants (p. 11) have
upright comfort bars, mudguards, lighting and racks, with no drop-bar
Semi Race build in this edition. The adult Stayerfiets is within track scope
and uses the 24-inch front wheel for motor pacing. The catalogue's standalone
framesets (pp. 12–15) are outside scope. The German insert largely translates
the Dutch models, and only its additional complete aerodynamic build is
transcribed.

### Fitment evidence

- **Champion Mondial Race.** Gazelle p. 4 shows the silver low-flange wheel
  hardware and short alloy Deore cage. The
  [1982 Shimano catalogue, PDF pp. 25–28](https://ebykr.com/library/shimano-catalog-1982/#p25)
  identifies HP-6200, six-speed silver FH-6261, FD-DE10, middle-cage RD-DE10,
  and PD-DE10. Its FC-DE21 LD gearing ranges include 52/44T. The listing's
  six-sprocket Shimano cassette is Uniglide. The Gazelle brake photo and
  600 EX name support the Arabesque caliper family. The Sakae Custom bar and
  Royal stem are recorded at the published family level. Preserve both wheel
  options without assigning a single rim or tyre component.
- **E2 Sport.** Gazelle p. 5 shows Competizione engraving and names the
  Gimondi bend, including the same wording on the AE2 p. 6. The Campagnolo
  No. 16 supplement identifies 1040/A and 3331 as Sport equipment. The Sport
  crank in the published build remains unlinked. Existing 3320 row 1476 ends
  in 1979, and the 1982 maker's Gran Sport assembly lists a different
  crankset. [Campagnolo evidence](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md) ·
  [3ttt evidence](../../../ingest-component-catalog/references/known-catalogs/3ttt.md).
- **AE2 Record.** The [1982 Campagnolo Nuovo Record chart](https://ebykr.com/library/campagnolo-1982-catalog/#p6)
  identifies the 1039, 1046/A, 1049, 1052/NT (0104007), 1034 small-flange
  hubs and 1044. The Gazelle p. 6 photo confirms the post-CPSC Record
  caliper shape and the fittings on p. 13 specify braze-on controls. Retain
  the rear changer and pedals at family level because the detail leaves the
  rear revision and pedal cage material open.
- **753 Super Record.** The Gazelle p. 7 close-ups show the front changer's
  band, the script-plate rear changer and the fluted 1049/A double. The
  [1982 Super Record chart](https://ebykr.com/library/campagnolo-1982-catalog/#p5)
  corroborates 4041, 4051/1 and 4061-series equipment. The group had steel
  and titanium pedal options. The rim wording is preserved without a link
  because Competition row 5176 ends in 1981 and the brochure was printed
  around the turn of the model year. The [Maillard parts catalogue notes](../../../ingest-component-catalog/references/known-catalogs/maillard.md)
  identify the six-speed 700 Sprint on AE2 and 753.
- **Crossfiets, Track and Tandem.** P. 8 photos show Mafac brazed-on
  cantilevers, bar-end shifters and the perforated Arius saddle. They leave
  the exact parts open. The tandem specifies a Galli group with no variant
  name. The [Campagnolo track chart](https://ebykr.com/library/campagnolo-1982-catalog/#p9)
  supports Record Pista 1040 headsets and the Baanfiets 52T 1051 crankset.
  Its hub flange and pedal variants remain unresolved. The Stayer's Titan
  seatpost is unlinked because the candidate row ends in 1970.
- **Aerodynamische Rennfiets.** Insert pp. 18–19 specify the Selle Royal
  CX saddle, road Sedisport chain, 26.6 mm Super Record seatpost, Nitto
  removable control assembly and Maillard Compact seven-speed cluster.
  Retain the cluster and handlebar at the published identification level.
  The 26.6 mm post matches the Campagnolo 4051/1 chart. The insert leaves
  the front derailleur mount, hub flanges and pedal configuration open.

Replaying the 353 SQL statements changed zero rows. The generator comparison
matched all 133 Gazelle specs and reproduced the 14 pre-existing findings
across the 121 earlier catalogues. The 14 test files passed.

### Model and component audit, 12 December 2026

The live brand query returned nine bikes, 133 specs and 39 linked fitments. The review covered every linked row and the unlinked cells in both source CSVs. Rechecked the model photos at the original scan resolution. The table records the pre-load evidence review. The approved changes were applied and verified on 12 December.

| Model | Existing links reviewed | Evidence and proposed change |
| --- | ---: | --- |
| Champion Mondial Race | 8 | Retain the eight links. The p. 4 gearing and six-speed freehub agree with the Shimano chart cited above. The inset confirms the Sakae Royal stem family. Its finish and side emblem do not identify the Royal variant. Keep both wheel options. |
| E2 Sport | 3 | Retain 1040/A, 3331 and the Gimondi bar. Gazelle p. 5 names each Sport group component. The drive-side image shows a solid outer front-changer plate, short rear cage and a five-pin fluted double. These support 3600/NT **2276**, 3500 **4085** and 0304 **1472** in the contemporary road chart. The five fasteners rule out the three-pin 3320 considered above. The listed road pedals and post correspond to 3700 **3688** and 3800 **5734**. For the twin shifters, p. 13 specifies bosses on the A-frame compleet and p. 5 shows separate lever mounts. The Gran Sport braze-on pair is 1207/1208 **7002**. |
| AE2 Record | 10 | Retain nine. The p. 6 drive-side view supports a silver clip-on Record front changer with three cage openings. Campagnolo prints 1052/NT and 0104007 together. Live records **2299** and **2300** distinguish the band width, which the image does not reliably resolve. Supersede the earlier exact identification on spec **27468** and retain the family and mount. The pedal close-up also shows an Alfredo Binda strap. |
| 753 Super Record | 8 | Retain all eight, including the 250 g Clement Seta. Gazelle p. 7 shows drilled brake-lever blades on the Super Record brake set, supporting 4062 **231**. The front wheel has a small-flange quick-release hub. The Super Record chart specifies Record 1034 or large-flange 1035. Link the identified front to 1034/A **12943** and retain the original group statement for the hubs. |
| Crossfiets | 0 | P. 8 shows a Sugino five-arm double, clip-on Campagnolo front changer with a perforated plate, drop bars, bar-end controls, MAFAC arms on brazed bosses and a perforated Arius saddle with an oval side badge. These details apply to the pictured double. The text allows five or ten speeds. The badge and holes alone cannot establish that the saddle is the suede Gran Carrera **5237** or a Soffatti-branded **5236**. MAFAC **829** specifies different pivot fittings. The earlier Gazelle catalogue explicitly names Nuovo Record on its cross build, but cannot establish the 1982 changer revision. |
| Stayerfiets and Baanfiets | 2 each | Retain both 1040 headsets, the Stayer's Brooks Professional and the Baanfiets 1051 crank. On pp. 9 and 10 the front hubs have cut-out large flanges and axle nuts. With Gazelle's Piste specification these identify Record Pista **1036/A**. Row **3270** covers the pair. Preserve the front identification in the text until the rear flange can be distinguished. |
| Racetandem | 0 | P. 10 shows captain and stoker drop bars, a timing chain and a double chainwheel at the rear crank. The German insert p. 19 specifies Reynolds 531 for the fork as well as the frame. The October price list p. 2 confirms ten speeds on the same 60/58 cm tandem with matching tyre size and equipment. These provide four missing specs. The Galli marking in the equipment list supplies no model code for either derailleur. |
| Aerodynamische Rennfiets | 6 | Retain all six. The revised Dutch p. 9 pictures the ivory build and repeats the German insert's seven-speed Maillard, Nitto and CX saddle combination. It shows the Nitto removable bar section, drilled 4062 brake levers **231**, small-flange front quick-release Record hub **12943** and Super Record front changer on a frame tab. Braze-on row **7012** starts in 1983 and the revised printing is only approximately dated. Keep the mount in the spec pending a dated source for the component. |

The E2 small-flange specification and the 1982 Campagnolo chart also identify the **1251 Nuovo Tipo** family. The chart offers both five- and six-speed rear spacings. Component **3230** currently describes a five-speed pair, while Gazelle specifies six sprockets. Review that component's scope before linking the E2 hubs.

[Gazelle original, pp. 4–10 and German insert](https://ebykr.com/library/gazelle-racing-brochure-1982/#p4) · [Revised Dutch aerodynamic model, p. 9](https://ebykr.com/library/gazelle-racing-brochure-1982-revised/#p9) · [Gazelle October 1982 price list, p. 2](https://ebykr.com/library/gazelle-price-list-19-1982/#p2) · [Campagnolo 1982 manufacturer scan, printed pp. 4–9, 37–39](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=8) · [Gran Sport braze-on controls, Campagnolo catalogue 18, printed group chart](https://velobase.com/CatalogScans/Campagnolo/Campy1985_catalog18.pdf#page=9) · [Earlier Gazelle cross build](https://ebykr.com/library/gazelle-racing-catalog-1978/).

The approved transaction added ten links, cleared the AE2 front-changer link and added seven specs. Two new sources identify the revised Dutch brochure (660, Aero brake levers) and October price list (661, Racetandem gearing). The tandem fork cites German insert 659. The maintained CSVs include the seven additions, and the generator preserves the original wording of the other specs as identification inputs.

Live readback returned 140 specs and 48 links across nine bikes. The 28-statement replay affected zero rows. All 140 Gazelle specs matched the generator, with the 14 previously recorded differences confined to other catalogues. The whole-database quality check returned zero errors and all 14 test files passed.

## Additional factory sources for complete bicycles

- **April 1982, Dutch general price list No. 59, p. 2.** The two Supersport-Race tables extend the specialist brochure. Alongside the known Champion Mondial Race they list Tour de l’Avenir, Tour Vitesse, Sprinter Race, Tour d’Italia and Tour de France Race. Tour de l’Avenir names a Reynolds 531 frame, SunTour VX derailleur, Mavic rims and Weinmann brakes. Tour Vitesse names a SunTour Volante. The Sprinter Race row includes a women's cross-frame size and specifies racing bars. Preserve the separate touring and racing model names when transcribing. Racing price list No. 18 is a different April document. [General price list No. 59](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20567811#page=2) · [Racing price list No. 18](https://ebykr.com/library/gazelle-price-list-18-1982/).
- **20 May 1972, Dutch retail booklet, p. 5.** Complete Crossfiets M.2 equipment includes Stronglight 49 D crank arms, Lyotard 460 pedals, low-flange Zeus hubs and different front and rear tubulars. The adjacent M.1 entry describes the frame. [1972 retail booklet](https://ebykr.com/library/gazelle-racing-retail-prices-1972/#p5).
- **24 February 1973, Gazelle/Locomotief retail booklet, p. 4.** Separate Campagnolo and Zeus AE2 builds. The Campagnolo entry specifies a Record derailleur and Universal 51 brakes. Preserve the Campagnolo brake option separately from the standard equipment. [1973 retail booklet](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p4).
- **Circa 1978, Dutch racing catalogue, pp. 3–6.** Compare the E.2 variants on pp. 3–4, the Record and Super AE.2 builds on p. 5, and the track, cross and motor-paced builds on p. 6. The cross equipment list names Nuovo Record derailleurs and a SunTour freewheel for this edition. [Dutch racing catalogue](https://ebykr.com/library/gazelle-racing-catalog-1978/#p3).
- **Circa 1984, English-language racing catalogue, pp. 7–9.** Separate model photographs and equipment lists for the cross, motor-paced, time-trial, tandem, Randonneur and off-road builds. The Randonneur lists 52/42/36 gearing, Vredestein Vederlicht tyres and a Brooks Prof Team saddle. The tandem still gives only the Galli group. [English racing catalogue](https://ebykr.com/library/gazelle-racing-catalog-1984-english/#p9).
- **Further archive holdings.** The Champion Mondial index includes English and German 1987 editions and a 1989 brochure with English insert. The indexed 1984 racing parts catalogue is a lead for component identities. An exact bike fitment still needs evidence from that build. [Brochure index](https://gazellechampionmondial.nl/brochures.html) · [1984 racing parts catalogue record](https://www.bikecatalogs.com/document/3331).

## April 1982 Dutch general price list No. 59

Loaded five complete Supersport-Race builds from p. 2 on 12 December 2026 as Dutch catalogue source 662. Bike IDs 1586–1590 follow the table order. The source CSV is `bike_specs/1982_gazelle_nl_spec_price_list_59.csv` and the original two-page scan is `bike_specs/sources/gazelle_1982/general-price-list-59.pdf`. The five catalogue rows yield 55 specs. The pre-load check found nine existing Gazelle bikes from the specialist booklet and insert. No. 59 also repeats Champion Mondial Race. The ordinary Tour de France has its own Supersport-Trim entry.

| Model | Specs | Rear derailleur | Frame sizes in cm | Retail price, guilders |
| --- | ---: | --- | --- | ---: |
| Tour de l’Avenir | 14 | SunTour Road VX RD-2200 (4774) | 57, 60, 64 | 995 |
| Tour Vitesse | 9 | SunTour Volante RD-2600 (4708) | 57, 60, 63 | 773 |
| Sprinter Race | 14 | SunTour Road VX RD-2200 (4774) | Men's 57, 60, 64 and women's cross-frame 56 | 975 |
| Tour d’Italia | 10 | SunTour Volante RD-2600 (4708) | 57, 60, 63 | 788 |
| Tour de France Race | 8 | SunTour Volante RD-2600 (4708) | Men's 57, 60, 63 and women's parallel-tube 54, 57 | 649 |

The frame pictograms and legend associate each size with its frame style. Each model occupies one printed row with shared equipment, colours and price across its sizes. The K10d key identifies ten-speed derailleur gearing and caliper brakes on all five. The section headings distinguish the first two road racers from the three drop-bar touring builds equipped with fenders, lighting and a rack.

Gazelle names the unsuffixed VX and Volante. SunTour's model-year catalogue distinguishes them from VX-S, VX-GT and Volante-S. Only the five rear derailleurs have model-level component links. Gazelle's singular derailleur description does not specify front changers. The Tour de l’Avenir lists its hubs, crank and toe-clip pedals alongside its SunTour derailleur without individual part numbers. Its Mavic alloy rims and Weinmann calipers also lack model designations. Retain those equipment descriptions at the printed level. [Gazelle price list, p. 2](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20567811#page=2) · [SunTour model-year catalogue](https://www.disraeligears.co.uk/site/suntour_catalog_no_59.html).

Live readback confirmed the frame sizes, colours, weights, five rear-derailleur links and source 662 on all 55 specs. All 195 Gazelle specs matched the three catalogue inputs. Replaying the 162 statements changed zero rows, and the whole-database integrity check returned zero errors.
