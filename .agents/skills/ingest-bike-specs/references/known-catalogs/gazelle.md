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
| Aerodynamische Rennfiets | 6 | Retain all six. The revised Dutch p. 9 pictures the ivory build and repeats the German insert's seven-speed Maillard, Nitto and CX saddle combination. It shows the Nitto removable bar section, drilled 4062 brake levers **231**, small-flange front quick-release Record hub **12943** and Super Record front changer on a frame tab. The revised Gazelle printing is only approximately dated. A [July 1982 Guerciotti road test](#aero-super-record-front-derailleur) independently establishes availability of the braze-on version. |

The E2 small-flange specification and the 1982 Campagnolo chart also identify the **1251 Nuovo Tipo** family. The chart offers both five- and six-speed rear spacings. Component **3230** originally described a five-speed pair, while Gazelle specifies six sprockets. The [1251 configuration review](#e2-sport-hub-configuration) below resolves the model identity and the scope of the applied link.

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

### Dutch general catalogue paired with April 1982 price list No. 59

The Dutch catalogue with three cyclists on a wooden bridge includes illustrated specifications on pp. 7–8 for the five bikes in source 662. Strijbosch’s fourth photograph shows the Gazelle imprint beside the loose price list marked April 1982, No. 59. Model names, frame sizes and weights agree across the two publications. The date is printed on the price list. De Oude Fiets indexes a different, sheep-flock cover under 1982. Its public cover has a handwritten “1982?” and gives no printed year. The specifications below come from the bridge-cover copy. [Four photographs, listing m2459023600](https://www.marktplaats.nl/v/fietsen-en-brommers/handleidingen-en-instructieboekjes/m2459023600-gazelle-fietsen-brochure-1982-met-prijslijst) · [De Oude Fiets cover](https://oudefiets.nl/wp-content/uploads/2022/05/Gazelle-catalogus-1982-pdf.jpg) · [Price list, p. 2](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20567811#page=2)

| Catalogue caption | Chainrings | Freewheel sprockets | Detail beyond the price-list record |
| --- | --- | --- | --- |
| Tour de l’Avenir (1586), p. 7 | 44/52 | 14–16–18–20–22 | Explicitly calls the derailleur, hubs, crankset, pedals and toe clips the SunTour VX group. |
| Tour Vitesse (1587), p. 7 | 45/52 | 14–16–18–21–24 | Names safety levers alongside the calipers and semi-automatic adjusters. |
| Sprinter Race (1588), p. 8 | 44/52 | 14–16–18–21–24 | Pictures the blue 56 cm women’s cross-frame with drop bars. |
| Tour d’Italia (1589), p. 8 | 45/52 | 14–16–18–21–24 | Specifies a cotterless crankset and a racing pump alongside the Volante derailleur and quick-release hubs. |
| Tour de France Race (1590), p. 8 | 45/52 | 14–16–18–21–24 | Shows drop bars and lists champagne and silver grey. Price list 59 also offers beryl green. |

Page 9 separately illustrates the Tour de France trim model alongside Grand Tourist. Their captions apply only to those builds. The road captions give tooth counts without a freewheel maker or model. Keep the printed gearing as catalogue evidence. The source photographs are preserved in `bike_specs/sources/gazelle_1982/general-catalogue-*.jpg`.

**Prepared on 21 December 2026.** The proposed load registers the illustrated catalogue as a separate Dutch source. For the five price-list bikes it expands the existing cranksets with the chainrings above, adds the five freewheel sequences, and records safety levers on the Tour Vitesse and drop bars on the Tour de France Race. The p. 7 Tour de l’Avenir also gains the VX group attribution on the hubs and pedals and the racing bend on its aluminium bars. Page 8 specifies black plastic mudguards and a cotterless crank on the Sprinter Race. The blue cross-frame illustrates one of the frame options already recorded. The Tour de France Race colour field retains the three price-list options under source 662. The two catalogue colours are recorded above.

The live baseline was 55 specs, including five linked rear derailleurs. Nine proposed updates preserve their spec IDs, seven specs are new, and all 16 cite the illustrated catalogue. The generator reproduces these additions from the original price-list CSV and the catalogue transcription. Across 129 loaded inputs, the comparison found changes only on these five bikes, with identical component links. A local rehearsal against the live row values produced 62 specs, rejected a changed baseline and made zero persistent writes on replay. Live application and readback are pending.

## Catalogue dates, 1970–1990

The dates below refer to issue dates. An equipment listing dates that configuration to the issue in which it appears. Multiple issues in a calendar year can carry different builds.

| Year | Gazelle source and date evidence |
| --- | --- |
| c.1969 | The blue [Gazelle race price booklet](https://ebykr.com/library/gazelle-racing-price-booklet-1972/) lists E and F but no AE2. The archive estimates 1972 from a handwritten cover note. Its prices are below the c.1970 booklet's. [Dating evidence](#further-archive-and-parts-catalogue-search--2026-12-15) |
| c.1970 | The [Gazelle/Locomotief racing booklet](https://ebykr.com/library/gazelle-locomotief-price-booklet-1970/) lists complete E, F and AE2 bicycles. The archive assigns the year approximately. This is the retail edition. The Champion Mondial index also holds its [trade edition](https://drive.google.com/file/d/1VkBoymW85sS3UIJ5ANGcVGus17RJlK1H/view). Both covers carry a handwritten 1970 and neither prints a date. Gazelle's race-parts catalogue of that year prints June 1970. |
| 1971 | The 20 January Gazelle/Locomotief trade booklet covers E, F and AE2 racers, track, cross and stayer models. [Dated booklet index](https://gazellechampionmondial.nl/brochures.html) |
| 1972–73 | Retail booklets effective [20 May 1972](https://ebykr.com/library/gazelle-racing-retail-prices-1972/) and [24 February 1973](https://ebykr.com/library/gazelle-racing-retail-prices-1973/). See the Crossfiets and AE2 page references above. |
| 1974 | Gazelle’s archive and De Oude Fiets identify the same historical-cycle poster. The factory describes the reverse as the 1974 model range. The front is the only side in the public factory scan and has no visible printed year. Separately dated price lists identify complete semi-racers and the Sprinter-Race. [Poster and price sheets](#1974-poster-and-1975-general-catalogue) |
| 1975 | The general catalogue prints **Gazelle 1975** on its cover. It shows the complete Sprinter Race and Champion Mondial semi-racer, alongside a separately illustrated made-to-order racer. [Catalogue pages and price sheets](#1974-poster-and-1975-general-catalogue) |
| 1976–77 | Racing price lists 3 (January 1976), 5 (July), 6 (October), 7 (February 1977) and 8 (October). [February 1977 E.2 and AE.2 listings](https://ebykr.com/library/gazelle-price-list-7-1977/) |
| 1978–79 | Racing lists 10 (April 1978), 11 (October), 12 (April 1979), 13 (October) and 14 (November). The separate [October 1978 general list, p. 2](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20203899#page=2) identifies the Champion Mondial Race, Tour de l’Avenir-12 and Tour de France Race. [April 1979 general list](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20205916) |
| 1980–82 | Racing lists 15 (February 1980), 16 (September), 17 (October 1981), 18 (April 1982) and 19 (October). See the 1982 edition comparison above. |
| 1983–86 | Racing lists 20 (October 1983), 21, 22 and 23 (January, March and October 1984), 24 and 25 (January and October 1985) and 26 (February 1986). Compare the c.1984 illustrated English catalogue above for complete builds. |
| 1987–89 | Racing lists 28 and 29 (March and October 1987), 30 (January 1988), 32 and 33 (January and September 1989). Illustrated sources include c.1987 English/German editions, a revised c.1988 Dutch brochure and the 1989 frame collection. |
| 1990 | [Racing price list 34](https://ebykr.com/library/gazelle-price-list-34-1990/) prints September 1990 and covers Formula and Champion Mondial frames. De Oude Fiets separately indexes the [1990 general bicycle catalogue](https://oudefiets.nl/documenten/gazelle-catalogus-1990/). |

The [Gazelle racing archive](https://ebykr.com/catalog-archive/?em=gazelle) links individual issues and transcriptions. The [Champion Mondial collection](https://gazellechampionmondial.nl/brochures.html) indexes the scans and contributors.

### 1974 poster and 1975 general catalogue

**1974 poster.** The *Waarschuwing* panel, parcel-post cycle and tandem match on the De Oude Fiets preview and Gazelle archive object 012106. The factory description places the model range on the reverse. Its public image manifest contains one image, showing the historical artwork. The poster’s printed date and individual model captions remain unverified. [De Oude Fiets poster](https://oudefiets.nl/documenten/gazelle-affiche-catalogus-1974/) · [Gazelle object 012106](https://archief.gazelle.nl/detail.php?id=20960133) · [Factory image manifest](https://pon.hosting.deventit.net/IIIF//presentation/3.0/20960133/manifest.json)

**Independent 1974 model evidence.** Dutch price lists 39 (March, p. 1) and 40 (July, p. 1) price complete Champion Mondial semi-racers with Reynolds 531 frames in 56, 58 and 60 cm. G.4, G.8 and G.10 have four, eight and ten derailleur gears respectively. Both issues specify men’s frames. List 41 (October, pp. 1–2) also prices the ten-speed Sprinter-Race with racing bars. List 42 (December, p. 2) adds a women’s G4 option and retains men’s G8 and G10 builds. These dates and configurations belong to the individual price lists. [March list 39](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609937#page=1) · [July list 40](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609810#page=1) · [October list 41](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609684#page=1) · [December list 42](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609558#page=2)

**December 1974 price-list ingest.** Dutch source **687** is Gazelle general price list No. 42. Page 2 lists the Champion Mondial G4 men’s (**1618**) and women’s (**1619**), G8 men’s (**1620**) and G10 men’s (**1621**). All have Reynolds 531 tubing, 56/58/60 cm frames, a lamp and a stand. The nine December colours apply to these records. March and July give a different ten-colour palette. [December list, p. 2](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609558#page=2)

The Sprinter-Race (**1622**) on p. 1 refers to the ordinary Sprinter for colours and frame, fork and mudguard details. Its own row specifies racing bars and K10d, defined on p. 2 as caliper brakes and ten-speed derailleur gearing. Gazelle limits the larger 25½-inch frame to bronze green or carmine red. The ordinary Sprinter’s named handlebar and the 1975 equipment do not establish a component model for this bike. July offers racing bars on the K10d Sprinter, and October lists the Sprinter-Race separately. [December list, p. 1](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609558#page=1) · [July list, p. 1](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609810#page=1) · [October list, p. 1](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609684#page=1)

The four scans are in `bike_specs/sources/gazelle_1974/`. The import uses `bike_specs/1974_gazelle_nl_spec_price_list_42.csv`. Live readback on 21 December 2026 verified source 687 on all five bikes and all 24 specs. The sheet supports no individual component links. Replaying the 77 statements affected zero rows, and the database integrity report returned zero errors.

**1975 general catalogue.** The cover on scan p. 1 matches the De Oude Fiets preview and prints the year. Scan p. 11 shows the complete Sprinter Race with a ten-speed derailleur drivetrain and Belleri drop bars. Page 13 identifies the Top 20 Race as a youth model. Page 15 offers the Champion Mondial semi-racer in Reynolds 531 with four, eight or ten gears and 56, 58 or 60 cm frames. The upper photograph shows swept bars, mudguards and a rack. The separate drop-bar racing bicycle below illustrates Gazelle’s made-to-order service. The accompanying text leaves the dimensions, gearing, brakes and derailleurs to the rider’s order and supplies no AE2 or Zeus identification. [De Oude Fiets cover](https://oudefiets.nl/documenten/gazelle-catalogus-1975/) · [Factory catalogue, p. 11](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614579#page=11) · [Youth range, p. 13](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614579#page=13) · [Champion Mondial and custom racer, p. 15](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614579#page=15)

The April and October 1975 price lists identify the three semi-racer codes on p. 2. Both offer the G4 in women’s and men’s versions and the G8 and G10 in men’s versions. October list 44, p. 1, explicitly assigns Reynolds 531 tubing and toe clips to the Sprinter-Race. Keep that equipment attribution scoped to the October sheet. [April list 43](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614316#page=2) · [October list 44](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614445#page=1)

### 1975 Dutch general catalogue import

Catalogue source **688** covers seven complete builds. The cover dates the catalogue. April price list 43 supplies the Dutch market codes, wheel dimensions, standard accessories and size-specific colour restriction. The CSV is `bike_specs/1975_gazelle_nl_spec.csv`. The three original scans are in `bike_specs/sources/gazelle_1975/`. [General catalogue](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614579) · [April price list](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19614316)

- **Tandem T (1623) and T3 (1624).** Catalogue pp. 2 and 6 and April p. 2 identify the bronze-green tandem with Gazelle rod-operated drum brakes. The T has a single-speed freewheel. The T3 has a Sturmey-Archer three-speed rear hub. The sheet gives no hub model.
- **Sprinter Race (1625).** Catalogue p. 11 refers directly to p. 10 for the ten-speed build. It substitutes Belleri racing bars and retains the Altenburger centre-pull brakes (**510**), Normandy high-flange quick-release hubs, Simplex Prestige rear derailleur, 47/52T chainrings and 14/17/19/21/24T freewheel. The photograph shows the down-tube control, rear rack, lighting, stand and spoke protector. April p. 1 supplies the frame and fork descriptions, tyre size and the two colours available in 25½ inches. October’s Reynolds 531 and toe clips belong to that later sheet.
- **Champion Mondial G4 men’s (1626), G4 women’s (1627), G8 men’s (1628) and G10 men’s (1629).** Catalogue p. 15 gives the Reynolds 531 frame, sizes, colours and three gearing options. April p. 2 identifies the available frame styles and standard lamp and stand. The photograph has no gearing caption. The made-to-order racer beneath it has no standard build.

The Impala, Cheetah, Trim Sport, Sport Speciaal, Grand Tourist, upright Sprinter and Superlicht are town or upright sports models. Maxinette, Clipper, Kwikstep and Mini are family or compact models. The children’s range includes Top 20 Race. These pages supplied no further qualifying complete build.

Live readback on 21 December 2026 confirmed all seven bike IDs, 44 distinct specifications, source 688 on every bike and spec, and one component link. Replaying all 134 statements affected zero rows. The database integrity report returned zero errors.

## Gazelle/Locomotief trade price list, 20 January 1971

The [Erik Boelen scan](https://drive.google.com/file/d/0B32pci5b781hdUNjb1ZpOTVkSE0/view) contains the green trade cover and the effective date on printed p. 1 (PDF p. 2). The imprint names N.V. Gazelle Rijwielfabriek, Dieren. The edition identifies both marques throughout and lists each configuration once. The NL catalogue uses the existing Gazelle brand and credits both marques in the source label. The live pre-load check found 14 Gazelle bikes, all from 1982.

Maintained scan: `bike_specs/sources/gazelle_1971/trade-prices.pdf`. Transcription: `bike_specs/1971_gazelle_nl_spec_trade.csv`. Page references below are printed page numbers. Prices are Dutch guilders, trade, excluding BTW.

| Complete build | Pages | Price | Equipment evidence |
| --- | --- | ---: | --- |
| E.1 | 1, 3, 7–8 | 435 | A frame, Stronglight 49 single, Universal 51 and Super Champion Professional. |
| E.2 | 1, 3, 7–8 | 480 | Inherits E.1 equipment with ten speeds, five-sprocket freewheel, narrower Sedis chain and Stronglight 49D. The dealer can order several different derailleurs. |
| AE2 Campagnolo | 3 | 915 | Record derailleur, Universal 51 brakes and Clement Criterium tubulars. Nuovo derailleur and Campagnolo brakes cost extra. |
| AE2 Zeus | 4 | 825 | Complete Zeus equipment and Clement Criterium tubulars. Individual Zeus part models are unspecified. |
| F.1 | 2, 5, 7–8 | 339 | B frame, steel 48T crank, Lyotard 36 and Weinmann 500/730. |
| F.2 | 2, 5–8 | 377 | Inherits F.1 equipment with Simplex Prestige, five-speed Cyclo and steel Stronglight No. 55. The Wippermann chain dimension reads 1/2 × 2/32. |
| Baanfiets H | 11–12 | 525 | Explicitly uses the Reynolds 531 D frame and 36-hole high-flange Zeus track hubs. |
| Crossfiets M.2 | 13 | 725 | Reinforced M.1 frame, TA cross chainwheel, Stronglight 49D arms and 120 mm spindle. Glued Clement 48 front and Campestre rear each have a positioned tyre spec. |
| Stayersfiets L.2 | 14 | On request | L.1 Reynolds stayer frame with reinforced fork. The special stem and lug and the sprung saddle support are extras. |

The size range on p. 7 explicitly names E.1, E.2, F.1 and F.2. The colour list continues on p. 8. The 260 g black Criterium in the road tyre table on p. 7 distinguishes the Cotone from the separately listed 250 g Seta. [Clement tyre evidence](../../../ingest-component-catalog/references/known-catalogs/clement.md). Gazelle quotes E, F and H builds assembled with tubulars excluded from the price. The dealer extras on pp. 3–6 and 12 are optional. The youth racer and frame on p. 9, the sports-bar semi-racer with chain guard, carrier and stand on p. 10 and the standalone frames fall outside this ingest.

The AE2 Record 1020 candidate (4131) ends in 1970. The Baanfiets Zeus Pista crank (8144) starts in 1973, the F.2 steel No. 55 (1899) ends in 1969 and the standard Normandy small-flange quick-release row (8137) starts in 1979. Keep the period text for each. F.2 lists Simplex Prestige without a variant and offers Prestige Criterium at a surcharge. E.1 names a single Stronglight 49 without a suffix. Crossfiets M.2 omits the material suffix for its Lyotard 460 pedals. These specifications remain at the printed level.

Loaded on 12 December 2026 as Dutch source 663. Bike IDs 1591–1599 follow the table order. All 123 specifications across 25 existing labels matched the generator, including 14 component links. Every bike and spec cites source 663. Replaying all 331 statements affected zero rows. The whole-database integrity check returned zero errors, and the repository test suite passed before loading.

## Gazelle retail price list, 20 May 1972

Printed p. 1 dates the Dutch Gazelle retail booklet and specifies recommended consumer prices inclusive of BTW. The maintained CSV is `bike_specs/1972_gazelle_nl_spec_retail.csv`. The [factory retail scan](https://drive.google.com/file/d/1bKO-DtxKuTcv7jusKMPR-sFZQKTZFaT0/view) and the [same-day trade scan](https://drive.google.com/file/d/1XCLe0dvn2xrWMTqWKUyBp79M3fxkeZrs/view) are retained under `bike_specs/sources/gazelle_1972/`. Printed p. 3 in the trade copy supplies the lower size limit obscured by a punch hole on the corresponding retail page. Both list the same E models and colour choices. All prices below come from the retail copy and are in Dutch guilders.

| Complete build | Printed pages | Retail price | Equipment evidence |
| --- | --- | ---: | --- |
| E.1 | 1–3 | 699.75 | A frame, single Stronglight 49, Universal 51 and Super Champion Professional. |
| E.1 (steel crankset) | 1–3 | 654.75 | Separately priced complete E.1 with a steel crank. |
| E.2 | 1–3 | 777 | Inherits E.1 equipment with ten speeds, a five-sprocket freewheel, narrower Sedis chain and Stronglight 49D. |
| E.2 (steel crankset) | 1–3 | 737.25 | Separately priced complete E.2 with a steel crank. |
| AE2 Campagnolo | 2 | 1,545 | Record derailleur, Universal 51 brakes and tubulars. Nuovo derailleur and Campagnolo brakes cost extra. |
| AE2 Zeus | 2 | 1,407.75 | Complete Zeus, with tubulars. Neither AE2 entry names the tyre maker. |
| Baanfiets H | 5 | 862.50 | Reynolds D frame, high-flange Zeus track hubs, Ambrosio rims and an unspecified saddle. |
| Crossfiets M.2 | 6 | 1,181.25 | TA cross chainwheel, Stronglight 49D arms and a 120 mm cotterless spindle. Glued Clement 48 front and Campestre rear. |
| Stayersfiets L.2 | 7 | On request | L.1 Reynolds stayer frame with reinforced fork. |

The E builds span 49–62 cm, with brown added to the road colours. Gazelle sold them assembled with tubulars excluded from the quoted price. The stock A frameset description specifies a cottered bottom bracket, while the complete bikes offer different cranks and omit the spindle. The transcription leaves their bottom brackets open. The H entry changes the 1971 Nisi rims to Ambrosio and gives no saddle model. The cross and track entries support the same part-level matches as their 1971 counterparts where the wording agrees. The AE2 Record derailleur and H crank retain the printed model names because the existing component date ranges exclude 1972.

The G 4, G 8 and G 10 on pp. 7–8 have Titan sports bars, mudguards, lighting, a chain guard, a stand and a fork lock. The Cinelli racing bar is a paid extra. These utility builds, the dedicated youth racer and standalone frames are outside scope. The F.1 and F.2 from the 1971 trade list have no entry in this edition.

SQL review confirmed nine builds, 118 specs, 24 existing labels and 14 component links. All 14 test files passed, and the generator comparison reproduced the 14 previously recorded discrepancies across the earlier catalogues.

Approved and loaded on 12 December 2026 as Dutch source 664. Bikes 1600–1608 and all 118 specs cite that source. The generator matched every stored specification, including all 14 component links. Replaying the 319 SQL statements affected zero rows. The whole-database integrity check reported zero errors.

## Brand audit of the 1971, 1972 and 1982 builds

On 12 December 2026 the five maintained inputs matched the live identities, spec values and component links for all 436 specs on 32 bikes (81 linked). The following are original-source spot checks and proposals for review. At audit time the database and inputs reflected the previous loads.

- **1971 E.1, bike 1591.** Printed p. 3 confirms the single Stronglight 49, Universal 51 brakes, Cyclo 17/18T freewheel, Super Champion Professional rims and Normandy low-flange quick releases. The cottered Stronglight bottom bracket on spec 27625 comes from the standalone A frameset on p. 1. That page offers a cotterless fitting as well. The complete E.1 specifies its crank but leaves its spindle unspecified. Remove the unsupported complete-bike bottom bracket as already done for the equivalent 1972 entry. On p. 3 the E.2 inherits the brakes and rims and explicitly changes to a 49D, five-sprocket freewheel and narrower Sedis chain. [Gazelle trade booklet, printed pp. 1–3](https://drive.google.com/file/d/0B32pci5b781hdUNjb1ZpOTVkSE0/view)
- **1971 F.2, bike 1596.** Printed p. 5 explicitly names a steel Stronglight No. 55. Component 1899 describes the corresponding Competition No. 55 but at audit time ended in 1969. The March 1970 Evian catalogue pictures Type 55 right and left cranks, codes 1300 and 1303, on printed p. 37. Together these establish catalogue availability in 1970 and a factory fitment in 1971. Review the recorded end year and link crank spec 27690. The original production end is unknown. [Gazelle trade booklet, printed p. 5](https://drive.google.com/file/d/0B32pci5b781hdUNjb1ZpOTVkSE0/view) · [Evian No. 70, scan p. 39](https://ebykr.com/library/simplex-1970-catalog-evian-simplex-catalogue-no-70/#p39)
- **1972 E and AE2 variants.** Printed p. 2 confirms the four separately priced E builds, the Cyclo 17/18T on E.1 and five-sprocket freewheel on E.2. Universal 51 appears on both E families and the AE2 Campagnolo. Campagnolo brakes and a Nuovo derailleur carry surcharges on the latter. The Zeus AE2 has its own price and includes tubulars. Printed pp. 5–6 confirm the H's 36-hole Zeus hubs and Ambrosio rims, and the M.2's 120 mm spindle and distinct front and rear tyres. [Gazelle retail catalogue](https://drive.google.com/file/d/1bKO-DtxKuTcv7jusKMPR-sFZQKTZFaT0/view)
- **1982 Champion Mondial Race, E2 Sport and AE2 Record.** On pp. 4–6 the complete builds explicitly refer to the A, A compleet and AA definitions on p. 13. Gazelle specifies long 1010 rear ends with mudguard eyes on the A builds and short 1010B rear ends without eyes on the AA. Move those codes from fork specs 27424, 27443 and 27462 to frame specs 27423, 27442 and 27461. Preserve the AA fork's N.C.O. blades and Super Vitus crown. All three frames specify bottle bosses and under-bracket cable guides. [Gazelle frame definitions, p. 13](https://ebykr.com/library/gazelle-racing-brochure-1982/#p13)
- **1982 missing equipment.** AE2 p. 6 names a hex-socket seat binder bolt and pictures the Alfredo Binda toe strap on the metal clip. The 753 Super Record refers to its frame on p. 14, where Gazelle specifies Campagnolo shifters on brazed bosses, a chain hanger and internal rear brake routing. The latter already appears in Extras. Add the shifter and AE2 equipment descriptions at the printed identification level. [AE2, p. 6](https://ebykr.com/library/gazelle-racing-brochure-1982/#p6) · [753 frame, p. 14](https://ebykr.com/library/gazelle-racing-brochure-1982/#p14)
- **1982 E2 hubs and Aero derailleur.** Campagnolo's Gran Sport road table, printed p. 6, explicitly assigns 1251 to both 121.5 mm five-speed and 126.5 mm six-speed rear spacings with a 100 mm front. Gazelle p. 5 specifies the small flange and six Maeda sprockets. Before correction, row 3230 described the five-speed 100/120 mm offering from the 1976 retailer. See the [configuration review](#e2-sport-hub-configuration) for the verified link from 27454 to 3230. For the Aero, the 1982 Campagnolo table identifies its braze-on as Record 1022/00. The [July 1982 road test](#aero-super-record-front-derailleur) documents the Super Record version on a complete bike. [Gran Sport road chart](https://ebykr.com/library/campagnolo-1982-catalog/#p7) · [E2 Sport, p. 5](https://ebykr.com/library/gazelle-racing-brochure-1982/#p5) · [Campagnolo US front derailleurs, printed p. 10](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=11)

### Applied corrections for the 1971 and 1982 builds

Applied the approved corrections on 12 December 2026. The trade and Dutch brochure CSVs and the F.2 generator mapping reproduce the corrected records.

| Bike | Applied change |
| --- | --- |
| 1591 E.1 | Delete spec 27625, the standalone A frameset's cottered bottom bracket. |
| 1596 F.2 | Extend the documented range of Stronglight 1899 from 1950–1969 to 1950–1971, retaining source 562. Printed p. 5 of source 663 identifies the steel No. 55. Spec 27690 gains the Competition model name and link. 1971 records the latest documented fitment here. The production end remains unknown. |
| 1577 Champion Mondial Race, 1578 E2 Sport, 1579 AE2 Record | Move the rear dropout descriptions to Frame Material on 27423/27442/27461. Include bottle bosses and under-bracket cable guides. Fork specs 27424/27443 retain Reynolds 531 and 27462 also retains the N.C.O. blades and Super Vitus crown. |
| 1579 AE2 Record | Add a Toe Clips spec for the metal clips and Alfredo Binda straps. Append the hex-socket binder bolt to Extras 27479. |
| 1580 753 Super Record | Add a Shifters spec for Campagnolo levers on brazed-on bosses. Add the seatstay chain hanger to Extras 27495 and identify the 1010B dropouts there as rear ends. |

Sources 658 and 663 cover the affected specs. The transaction updated one component and nine specs, deleted 27625 and inserted **27859** (AE2 toe clips) and **27860** (753 shifters). Both new rows cite 658 and retain the brochure descriptions without variant links. F.2 crank spec **27690** cites 663 and links to 1899. Replaying all 19 statements changed zero persistent rows. All 437 Gazelle specifications and 82 component links across 32 bikes matched the generator. The comparison across 126 catalogues returned only the 14 previously recorded differences on other brands. The whole-database quality check returned zero errors. All 14 test files passed during preparation.

Before the corrections, the three frame fields contained only the frame name and double-butted Reynolds 531. The A and A compleet fork fields placed the 1010 dropouts after Reynolds 531, and the AA fork field appended 1010B dropouts to the N.C.O. blade and Super Vitus crown description. The AE2 Extras field contained only the Afa pump and Gazelle bottle. The 753 Extras field listed the internal brake cable and 1010B dropouts. F.2 spec 27690 read “Stronglight No. 55, steel” with a NULL component, and E.1 spec 27625 read “Stronglight cottered” with label 3, source 663 and a NULL component.

### Aero Super Record front derailleur

Gazelle’s revised Dutch brochure p. 9 shows the Super Record front changer mounted to a frame tab on the ivory Aero. The revised printing is dated approximately. Independent evidence now places that configuration in service by July 1982. In that month’s *Bicycling*, John Schubert identifies the Guerciotti Jet’s Super Record equipment, and the close-up shows the black linkage and documents the brazed-on mount in its caption. Together these sources identify the fitted changer on Gazelle spec **27544** as component **7012**. [Gazelle Aero, p. 9](https://ebykr.com/library/gazelle-racing-brochure-1982-revised/#p9) · [Campagnolo evidence and original magazine scans](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#july-1982-super-record-braze-on-front-derailleur)

Applied and verified on 12 December 2026. Gazelle spec 27544 changed from NULL to 7012 and retains “Campagnolo Super Record, braze-on front derailleur” and German insert source 659. The generator maps this fitment on the Aero. The transaction registered article 665 and updated one component and one spec. Replay affected zero rows. Across 25,834 specs in 126 catalogues the generator comparison returned only the 14 pre-existing Huret Rival differences. The whole-database integrity check reported zero errors. All 14 test files passed during preparation.

### E2 Sport hub configuration

The Dutch E2 Sport table lists small-flange Campagnolo Sport hubs and a Maeda freewheel with 14, 15, 16, 18, 20 and 22 teeth. Its A-frame compleet specification on p. 13 expressly calls for a six-sprocket freewheel. Campagnolo's contemporary Gran Sport road table gives the small-flange pair code 1251 and the optional large-flange pair code 1253. This identifies the E2's hub model. The displayed value for hub spec 27454 is “Campagnolo Nuovo Tipo 1251 small-flange quick-release hubs”. The separate Freewheel spec records the Maeda gearing. [Gazelle E2 Sport, p. 5](https://ebykr.com/library/gazelle-racing-brochure-1982/#p5) · [A-frame, p. 13](https://ebykr.com/library/gazelle-racing-brochure-1982/#p13) · [Campagnolo road group, printed p. 6](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=8)

Campagnolo specifies 126.5 mm over the rear locknuts for its standard six-speed option. That is the likely configuration on the E2. The c.1984 English brochure repeats the E2 gearing and gives a nominal 126 mm rear width for its A-frame. The c.1982 Dutch edition omits the dimension and the Maeda model. Period dealers offered SunTour Ultra-6 freewheels for five-speed hub spacing as well. Keep the manufacturer's 126.5 mm in the component description and the observed six-sprocket count on the bike. [Gazelle English edition, E2 and A-frame](https://ebykr.com/library/gazelle-racing-catalog-1984-english/#p11) · [Bikecology 1981, freewheel widths](https://ebykr.com/library/bikecology-1981-catalog/#p21)

On 12 December 2026 the approved update linked spec 27454 to component 3230. Its previous value was “Campagnolo Sport, low flange” with a NULL link. Live readback confirmed the new identification and source 658. The broader Gran Sport entry 9212 spans large and small flanges. The [Campagnolo component review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#nuovo-tipo-1251-rear-spacing-options) records the existing links and supporting parts pages.

### Additional 1973 builds

The Gazelle/Locomotief Dutch retail price list is effective 24 February 1973, including BTW. Printed pages 1–7 appear on PDF spreads 3–6. The scan is `bike_specs/sources/gazelle_1973/retail-prices.pdf`, and the normalized transcription is `bike_specs/1973_gazelle_nl_spec_retail.csv`. Prices below are for assembled bicycles in Dutch guilders. [Factory issue, printed date and frame descriptions](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p3)

| Complete bicycle | Printed pages | Retail price | Equipment and ordering details |
| --- | --- | ---: | --- |
| E.1 | 1–3 | 759.50 | A frame, Stronglight 49 single, Atom 17/18T freewheel, Sedis ½ × ⅛ in. chain. Tubulars extra. |
| E.1 (steel crankset) | 1–3 | 710.00 | Same E.1 specification with a steel crank. |
| E.2 | 1–3 | 843.25 | E.1 equipment with a Stronglight 49D double, ten speeds, a five-sprocket freewheel and a Sedis ½ × 3/32 in. chain. Tubulars extra. |
| E.2 (steel crankset) | 1–3 | 799.75 | Same E.2 specification with a steel crank. |
| AE2 Campagnolo | 2–3 | 1,723.50 | Record derailleur, Universal 51 brakes and tubulars. The Nuovo derailleur and Campagnolo brakes carry surcharges of 21.55 and 203.00. |
| AE2 Zeus | 2–3 | 1,527.50 | Complete Zeus equipment with tubulars. Individual part models unspecified. |
| Baanfiets | 5 | On request | The preceding Reynolds D and Columbus listings price frames. The complete track bicycle has a separate ordering line. |
| Crossfiets | 5 | On request | Gazelle describes the M.1 frameset, then offers the complete cross bicycle on request. |
| Stayersfiets L.2 | 6 | On request | Reynolds L.1 stayer frame with reinforced fork. A special stem and lug and a sprung saddle support each cost 77.50 extra. |

The E size list gives 49–62 cm, with a 55.00 surcharge for other sizes. Page 3 offers sprint tyres in 28 × 1½ × 1⅛ in. as a road-bike option. Page 2 omits the seatpost on the E builds and the freewheel maker on E.2. The cottered Stronglight bottom bracket belongs to the standalone A frameset. The handwritten Sakae crank details on the cover carry no factory fitment attribution. Both AE2 builds offer chrome fork ends (77.50) and handlebar shifters (46.50 Campagnolo, 38.75 Zeus). The Campagnolo build also offers a bottom bracket with sleeve (11.80). [Road equipment, variants and sizes, pp. 2–3](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p4)

The printed complete-bike lines on p. 5 supply neither model codes nor equipment. On 13 December 2026 the user removed the request-only Baanfiets (former bike 1615, Track) and Crossfiets (former bike 1616, Cyclocross) from the catalogue. Both belonged to source 666 and had zero specification rows and empty size, colour, weight and image fields. The table above preserves the printed listings. The maintained CSV omits both entries. Page 6 explicitly assigns frame L.1 to the L.2. The youth racer, standalone frames and G 4/G 8/G 10 semi-racers fall outside the bike intake. The G models have Titan sport bars, mudguards, lighting and stands, with a Cinelli racing bar as a paid option. [Track and cross, p. 5](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p5) · [Stayer and semi-racers, pp. 6–7](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p6)

The initial 13 December 2026 load assigned IDs 1609–1617 in table order under Dutch source 666. After both removals, live readback confirmed seven bikes, with all 81 specifications and ten links retained. A check across all brands found a nonblank specification value for every remaining bike. The corrected CSV reproduced every remaining bike, value and link. Repeating the guarded removal affected zero rows. Page 2 supports ten links across the five Universal 51 brake entries (1080), four Super Champion Professional rims (9581) and the standard E.2 Stronglight 49D (1895). The Atom tooth counts do not distinguish the available freewheel variants. The Record derailleur candidate 4131 ends in 1970. Live readback confirmed the ten component links and the E sizes and colours at the initial load. All 528 specs and link assignments across the six Gazelle inputs matched the database. Replaying the 237 statements affected zero rows. The whole-database integrity report returned zero errors. All 14 test files passed during preparation.

### February 1973 frame fittings and road accessories

The 24 February 1973 retail list (source 666) was the last Gazelle load. Before the 18 December update, the catalogue held 17 specs on each E.1, 18 on each E.2, five on AE2 Campagnolo **1613**, and three each on AE2 Zeus **1614** and Stayersfiets L.2 **1617**.

| Build | Catalogue evidence |
| --- | --- |
| Stayersfiets L.2 | Printed p. 6 assigns the L.1 frame to the complete L.2 and specifies standard track-frame construction and preassembly. On p. 5 both standard track frames include Campagnolo track ends, a Zeus headset and a seat binder bolt. The Headset entry identifies Zeus from that preassembly listing. The two track frames have different bottom-bracket specifications. The stayer’s crank, hubs, gearing and headset model remain unidentified. [Track frames, printed p. 5](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p5) · [L.1 and L.2, printed p. 6](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p6) |
| E.1 and E.2, both crank options | Printed p. 2 specifies frame A on E.1 and lists the drivetrain changes for E.2. The frame A entry on p. 1 includes a seat binder bolt and a painted finish with transfers. [Frame A, printed p. 1](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p3) · [Complete bikes, printed p. 2](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p4) |
| All six road builds | Printed p. 3 prices TA Criterium and Luxe bottle cages, a bottle, a Silca pump and a Zéfal pump with holder individually. The illustrated Gazelle racing folder labels the same list “Algemene extra’s” (general extras). The Extras entries record these as catalogue options. The folder also specifies a Cyclo freewheel and a chrome-plated steel seatpost on the E.1. The February 1973 issue has an Atom freewheel and omits the post. [1973 accessories, printed p. 3](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p4) · [Factory racing folder, last panel, left column](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=23047104#page=6) |

**AE2 photographs and other editions.** The upper bicycle in Gazelle’s general folder has a double crankset, drop bars and down-tube controls. Its caption identifies a full-Campagnolo professional racer with a Reynolds 531 frame and the accompanying text offers customer-selected builds. It gives no AE2 designation. The bottom photo is explicitly a G8. In October 1973 Gazelle lists G.4, G.8 and G.10 under *Semi-Race Champion Mondial*. The shared name is insufficient to assign a photograph to either AE2. The January 1976 racing list does caption its photograph AE2 and identifies an AA frame, 1049 crank and 1034 hubs. It specifies Nuovo Record and Campagnolo brakes as stock, both priced as upgrades on the February 1973 Campagnolo bike. The 1976 list and the team photographs therefore supply no additional verified standard parts for either 1973 AE2. [General folder, scan 14](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19608987#page=14) · [October 1973 general price list 38, p. 1](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=19609311#page=1) · [January 1976 AE2 photograph](https://ebykr.com/library/gazelle-price-list-3-1976/#p6) · [January 1976 equipment](https://ebykr.com/library/gazelle-price-list-3-1976/#p7)

**Applied and verified, 18 December 2026.** Extras 27967–27970 record the accessory options on bikes 1609–1612. Headset 27971 records the Zeus preassembly on Stayersfiets L.2 (1617). The four A-frame entries (27871, 27888, 27905 and 27923) previously read “A frame, Reynolds 531, thick Campagnolo dropouts”. The L.2 frame entry (27949) previously read “Reynolds L.1 stayer frame, painted with transfers”. The two AE2 Extras entries (27945 and 27948) gained the sentence beginning “Road catalogue options”, following their existing list of upgrades.

All 86 specs across the seven bikes carry source 666, with ten component links. The twelve affected entries have NULL component links. All 533 spec values and component assignments matched the six maintained Gazelle CSVs. Replaying the transaction changed zero rows, and the whole-database integrity check reported zero errors. To restore the previous records, restore the five frame texts above, remove the appended sentence and its preceding period from the two AE2 entries, and remove the five inserted rows after checking references. Apply the same reversions to the maintained CSV.

### Sparse Gazelle specifications, 13 December 2026

The live query covered all 32 Gazelles. Six had four or fewer spec rows, the L.2, AE2 Zeus and AE2 Campagnolo in each of 1971 and 1972. All 437 specs matched across the five maintained inputs and the database. The following findings are from a read-only audit.

**Stayersfiets L.2 (1599 and 1608).** In both dated scans Gazelle advertises the Reynolds L.1 frame, then a separately priced Columbus frame, then the L.2 bicycle built with the L.1. In 1972 the frames cost ƒ477.75 and ƒ517.50 respectively. The complete bicycle has its own price on request. The frame has the standard track-frame construction and preliminary assembly, a painted finish with transfers, and a reinforced fork. Gazelle gives no Reynolds grade here. Both lists offer a special stem with lug and a sprung saddle support as two separately charged extras (ƒ46.85 apiece in the 1971 trade list, ƒ71.25 retail in 1972). Both Extras entries now read “Optional special stem and lug, and sprung saddle support.” Retain both complete-bike records. The pages identify no stock gearing, wheels, hubs, crank or saddle. [1971 trade booklet, printed p. 14, scan 9](https://ebykr.com/library/gazelle-locomotief-trade-prices-1971/#p9) · [1972 retail booklet, printed p. 7, scan 5](https://ebykr.com/library/gazelle-racing-retail-prices-1972/#p5)

**AE2 Campagnolo and Zeus (1593–1594, 1604–1605).** The contemporary illustrated folder shows a Champion Mondial with a double crank, down-tube shifters and toe clips across panels 2–3. The caption and frame lettering do not distinguish the AE2 variants, and Gazelle explicitly offered customer-selected equipment. The dated lists do identify optional chrome fork ends and handlebar shifters for both AE2 builds. On the Campagnolo build they also offer a Nuovo derailleur, Campagnolo brakes and a bottom bracket with sleeve at a surcharge. These can be recorded as options. The 1971 list identifies Clement Criterium tubulars for both builds. The May 1972 list only promises tubulars. The Zeus advertisement in the booklet describes the maker's range without specifying models installed on an AE2. The review search yielded no period road test identifying the equipment of either early Zeus build. [Illustrated folder, panels 2–3 and 6](https://ebykr.com/library/gazelle-champion-mondial-folder-1972/#p2) · [1971 trade booklet, printed pp. 3–4](https://ebykr.com/library/gazelle-locomotief-trade-prices-1971/#p3) · [1972 retail booklet, printed p. 2](https://ebykr.com/library/gazelle-racing-retail-prices-1972/#p3)

**1982 photographs.** On Crossfiets 1581, p. 8 specifies top-tube brake cable guides and a fitting on the lug for the shifter cables. Both can enrich Frame Material. On Stayerfiets 1582, the p. 9 photo shows a triangulated stem supporting the drop bar and metal toe clips. The adjoining list identifies Cinelli only for the bar. On Racetandem 1584, the lower p. 10 image shows the captain's hooded brake levers with exposed cables, a rear brake on the seatstay bridge, two bottle cages with bottles and a headlamp beside the front fork. These are descriptive additions for the pictured builds. The tandem's Galli group statement identifies no individual lever or derailleur model. A Cycling Weekly photo feature identifies its subject as a mid-1980s Gazelle stayer with Mavic rims and a Campagnolo seatpost. The 1982 list specifies Nisi rims and a Titan steel post. That feature illustrates stayer equipment on a different bicycle and supplies no fitment for either early L.2. [Crossfiets, p. 8](https://ebykr.com/library/gazelle-racing-brochure-1982/#p8) · [Stayerfiets, p. 9](https://ebykr.com/library/gazelle-racing-brochure-1982/#p9) · [Racetandem, p. 10](https://ebykr.com/library/gazelle-racing-brochure-1982/#p10) · [Cycling Weekly stayer photo feature](https://www.cyclingweekly.com/news/designed-so-a-rider-can-sit-as-far-forward-as-possible-stayer-bikes-are-built-for-one-purpose)

**1982 general range.** Rechecked the ruled rows of price list 59 against the five maintained build records. On Tour de France Race (1590) the listed equipment includes a cotterless crank, safety levers and stainless mudguards. The high-flange hubs, Brooks leather saddle and stainless rims sometimes returned alongside that model by a search of the PDF belong to Grand Tourist several rows below. De Oude Fiets indexes its sheep-flock cover under 1982. The [bridge-cover catalogue](#dutch-general-catalogue-paired-with-april-1982-price-list-no-59) provides the illustrated road specifications on pp. 7–8. [Original price table, p. 2](https://pon.hosting.deventit.net/HttpHandler/icoon.ico?file=20567811#page=2) · [1982 catalogue record](https://oudefiets.nl/documenten/gazelle-catalogus-1982/)

**Applied and verified on 13 December 2026.** The transaction added ten specs and updated two in place across nine bicycles. Extras 27861–27863 record the 1971 options for the AE2 Campagnolo, AE2 Zeus and L.2, respectively, from source 663. Extras 27864–27866 record the corresponding 1972 options from source 664. The 1982 brochure (658) supports the Stayerfiets stem and toe clips (27867–27868) and the Racetandem brake levers and rear brake (27869–27870).

Crossfiets Frame Material 27496 previously read “Butted Reynolds 531 with raised bottom bracket and brazed-on brake bosses” and now includes the top-tube guides and lug fitting. Racetandem Extras 27538 previously read “ESGÉ plastic mudguards, rear rack and lighting” and now includes the pictured headlamp position and two cages with bottles. Both retain source 658. Live readback confirmed all twelve descriptions, their catalogue sources and NULL component IDs.

The three maintained CSVs include the changes. All 447 Gazelle specs across the five catalogue inputs matched the live values and links. A second execution changed zero persistent rows, and the whole-database integrity report returned zero errors.

## AE2 Zeus equipment search

The January 1971 trade, May 1972 retail and February 1973 retail entries identify the Zeus-equipped AE2 separately from the Campagnolo AE2. The 1971 tyre identification is specific to that edition. Each year's handlebar shifters are a priced option. The c.1972 illustrated folder's Zeus rear derailleur and low-flange hubs are explicitly in the Crossfiets specification, alongside its single Campagnolo control and different front and rear cross tubulars. Its road photograph carries no AE2 Zeus identification. The 1973 inside-cover Zeus advertisement lists component categories. The facing frame price list offers Zeus headset and bottom bracket fittings as extras. Neither assigns a part number to the complete AE2. No new individual fitment was established for bikes 1594, 1605 or 1614. A dated dealer specification or period review explicitly identifying the Zeus-equipped AE2 would allow each depicted or named part to be reviewed against that edition.

[1971 alternative factory booklet](https://ebykr.com/library/gazelle-racing-price-booklet-1971/) · [c.1972 illustrated Gazelle folder](https://ebykr.com/library/gazelle-champion-mondial-folder-1972/) · [1972 retail specifications](https://ebykr.com/library/gazelle-racing-retail-prices-1972/) · [1973 retail booklet, scan pp. 2–4](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p4)

### Further Gazelle print and press search — 2026-12-14

No new fitment for 1594, 1605 or 1614. Specs 27661, 27820 and 27947 stay unlinked.

- **20 May 1972 trade booklet, scan p. 3 (printed p. 2).** Prints `FIETS AE2, Compleet Zeus, met tubes`, assembled at ƒ 938,50 trade, with chrome fork ends and handlebar shifters as extras. The adjacent Campagnolo AE2 names a Record derailleur and Universal 51 brakes. The Zeus entry names no parts. [Trade booklet](https://ebykr.com/library/gazelle-locomotief-trade-prices-1972/#p3)
- **c.1972 Locomotief racing folder, p. 4.** Same AE2 Zeus wording and extras, without prices. Zeus parts are named only for frame fittings, the M.2 cross bike and the H track bike. [Locomotief folder](https://ebykr.com/library/locomotief-racing-folder-1972/#p4)
- **Race price booklet, 8 pp., archive estimate c.1972, [re-dated c.1969](#further-archive-and-parts-catalogue-search--2026-12-15).** Lists E, F, C, D, H, M, L and K but no AE2. Its Zeus crank, derailleur, seatpost, hub and Strada pedal items are surcharges on E and F builds, not AE2 equipment. [Race price booklet](https://ebykr.com/library/gazelle-racing-price-booklet-1972/)
- **Gazelle race-parts price lists, May 1969 and May 1971.** These are Gazelle's own dealer lists for road, track, stayer and cross parts. The 1971 list stocks Zeus parts without model names: a headset, a bottom bracket, a double down-tube shifter, a handlebar shifter, front and rear derailleurs, a seatpost, and a crankset in 47×53, 48×52 and 43×53 with 170–175 mm arms. Wheels are listed with Zeus low- and high-flange hubs. Neither list names a complete bike, so neither identifies AE2 equipment. They are component sources for Gazelle-stocked Zeus parts if a Zeus row is ever needed. [1969](https://drive.google.com/file/d/1gfURCiBRm5nRDbdng0xLJ4gj4UayFUNm/view) · [1971](https://drive.google.com/file/d/1FJxPfV-7vQuXKZQM-1JErVbLrRspbOGV/view), via the [Champion Mondial brochure index](https://www.gazellechampionmondial.nl/brochures.html). The June 1970 parts catalogue was read on 2026-12-15. [Zeus parts in the 1970 catalogue](#zeus-parts-in-gazelles-june-1970-race-parts-catalogue)
- **Delpher.** Newspaper searches for 1970–74 found only dealer adverts listing Gazelle and Zeus as brands (Derby Sport, Vlaardingen, April–May 1971) and team-sponsor news. A 1970–74 search for "Champion Mondial" found only a February 1973 RAI trade-show article without equipment. Delpher's periodical collection has no 1970s cycling magazine.

The Gazelle print sequence of 1971–73 is now exhausted for this question. The remaining lead is a period road test or review of 1971–73, which Delpher does not hold.

### Further archive and parts-catalogue search — 2026-12-15

No new fitment for 1594, 1605 or 1614. Specs 27661, 27820 and 27947 stay unlinked. No document below names the parts fitted to a complete AE2.

The documents are the remaining 1969–71 entries of the [Champion Mondial brochure index](https://www.gazellechampionmondial.nl/brochures.html). None has a text layer. They were read by OCR, with cover dates and the quoted AE2 lines checked on the page images.

- **1970 booklet `Race-fietsen, race-frames`, retail and trade editions, 8 pp. each.** The retail edition, p. 3, prints `AE2. Compleet Zeus`, ƒ 885,00 including B.T.W., with chrome fork ends (ƒ 33,75) and handlebar shifters (ƒ 37,50) as extras. The trade edition, cover `Handels prijzen excl. B.T.W.`, prints the same entry at ƒ 635,-- with extras at ƒ 22,50 and ƒ 25,--. Neither names a Zeus part on the AE2. The surcharge list for E.1 and E.2 offers a Zeus double crankset, Zeus derailleur, Zeus seatpost, Zeus low- and high-flange quick-release hubs, Zeus Strada pedals and two handlebar shifters for Campagnolo or Zeus derailleurs. The retail edition is the scan the archive lists as c.1970. Both covers carry a handwritten 1970 and neither edition prints a date. [Retail](https://drive.google.com/file/d/1_9Gsg2jh9K_lBpcsw9kattYRzmhalZSe/view) · [Trade](https://drive.google.com/file/d/1VkBoymW85sS3UIJ5ANGcVGus17RJlK1H/view)
- **Blue booklet `Gazelle race-fietsen`, 8 pp., re-dated c.1969.** The Champion Mondial index files this scan under 1969. The archive transcription estimates 1972 from a handwritten cover note. It prints E.1 at ƒ 469,00 including B.T.W., below the 1970 booklet's ƒ 520,00 for the same build, and lists no AE2. B.T.W. began on 1 January 1969, so the booklet dates from 1969 or early 1970. Its p. 7 prints `De racefietsen van de Willem II-Gazelleploeg zijn uitgerust met Zeus-onderdelen`, without naming parts. [Scan](https://drive.google.com/file/d/17ovhct7TJBG8CwhFtpZ3GgLiUuZ8trlS/view) · [Transcription](https://ebykr.com/library/gazelle-racing-price-booklet-1972/)
- **20 January 1971 list, Velorama copy, 9 pp.** Scan p. 2 carries a Zeus panel: `De racefietsen van de Gazelle ploeg 1971 zijn uitgerust met onderdelen Zeus`, listing derailleurs, crankset, headset, pedals, hubs, seatpost and brakes. It describes the team's bicycles by category and names no model. Scan p. 4 repeats `FIETS AE2, Compleet Zeus, met tubes Clement Criterium`. [Scan](https://drive.google.com/file/d/1DfiTrD3rqEwVjr-n-bqdkpjnZikVszmc/view)
- **1969 brochure and August 1969 letter.** The 1969 brochure has no AE2. It names Zeus only for frame fittings and E.2 and F.2 surcharges. Gazelle's letter of August 1969 to Harm Ottenbros announces a forthcoming model named Champion Mondial, without equipment. [Brochure](https://drive.google.com/file/d/192YV-4mcMBlrx2pyJLhbF3OFAxYxWhh8/view) · [Letter](https://drive.google.com/file/d/1nu91XaXCeVJDfzbkDiBwAMq3XjgHMA3f/view)
- **Two brochures indexed as 1970.** These are the same scans as the c.1972 Gazelle and Locomotief illustrated folders examined above. They add nothing.
- **Press.** *Wieler Revue* first appeared in 1977, so it cannot hold a 1971–73 test. No digitised run of *Wielersport* was found. Three further KB newspaper queries for 1969–75 returned no records: "Champion Mondial" with Zeus, Gazelle with "compleet Zeus", and Gazelle racefiets with Zeus Criterium.

#### Zeus parts in Gazelle's June 1970 race-parts catalogue

The [48-page catalogue](https://drive.google.com/file/d/0B32pci5b781hQVNwb2FLUUpfaTQ/view) prints `juni, 1970` on its covering letter, scan p. 2. It lists road, track, stayer and cross parts with dealer and advised retail prices, and names no complete bicycle. Several Zeus entries quote Zeus's own part numbers. These match the exploded-view numbers in Catálogo Zeus-102 of January 1973 (source 105), by scan page of `ZEUS_102.pdf`.

| Gazelle 1970 entry, scan page | Zeus numbers quoted | Catálogo 102 match | Existing row |
| --- | --- | --- | --- |
| `Derailleur onderdelen Zeus`, rear, p. 10 | 205, 206, 208, 210, 212, 213, 216–220 | Ref. 21 Criterium 69 rear, parts 201–225, p. 54 | 4870 |
| `Derailleur onderdelen Zeus`, front, p. 10 | 241, 244, 245, 246, 251, 240.5, 103 | Ref. 22 Criterium 69 front, p. 55 | 2681 |
| `Cranks Zeus`, p. 7 | 361 right, 362 left | Ref. 31 Criterium double, 361E and 362, pp. 60–61. Ref. 31.1 triple shares them | 2028 |
| Seatpost parts, p. 38 | 502–507 | Ref. 52 Criterium seatpost, 180 mm, p. 73 | 5946 |
| `Pedaalonderdelen Zeus`, p. 24 | 403, 404, 410, 411 | Shared by Ref. 41 Gran Sport and Ref. 42 Pista, pp. 71–72. Not distinguishing | None assigned |

The other 1973 derailleurs use different number series: Alfa Junior 2100–2128, Alfa 65 front 285–295 and Alfa 72 260–279. Only pulley bearing 208 is shared. See the [comparison with Zeus 101](#comparison-with-zeus-101) for the shared crank arms.

The catalogue sells the derailleurs as `Voor en achter geheel compleet`, front alone and rear alone, p. 8, without a model name. It lists complete cranksets in 47×53 and 48×52 with 170 mm arms and 43×53 with 170, 172.5 and 175 mm arms, p. 6. Hubs are high- and low-flange quick-release in 28 and 36 holes, p. 20. Seatposts are 27 mm long model and 27.2 mm, p. 37. The brake section, p. 25, stocks both `Alfa Zeus` and `Super Alfa Zeus` complete sets. It also lists a Zeus headset, bottom bracket, double down-tube shifter, handlebar shifter, chainrings, tools and wheels built on Zeus hubs.

**Result.** In June 1970 the Zeus derailleurs, crank arms and seatpost for which Gazelle stocked spares were the Criterium 69 rear and front, the Criterium crank and the Criterium seatpost. The brake model is open between Alfa and Super Alfa. A parts catalogue does not cover the AE2, so under the [bike-spec link rule](../../../audit-data-quality/SKILL.md#evidence-required-to-verify-a-bike-spec-link) it cannot verify a fitment on 1594, 1605 or 1614. It is a qualifying component source for Gazelle-stocked Zeus parts and narrows what a period test or build sheet should be checked against.

### AE2 dealer bulletins and period press

On 16 December 2026 the 1971–73 Gazelle inputs matched all 327 live specs. The three AE2 Zeus bikes each have Tyres, Groupset / Components and Extras. The only component link is the standard Clement tyre on 1594.

- **Gazelle Post**, the factory's dealer magazine. Searched the archive scans of [21](https://archief.gazelle.nl/detail.php?id=10480246), [22](https://archief.gazelle.nl/detail.php?id=10480367), [23](https://archief.gazelle.nl/detail.php?id=10492734), [24](https://archief.gazelle.nl/detail.php?id=10698736) and [25](https://archief.gazelle.nl/detail.php?id=10698832), January 1971 to December 1973. No AE2 equipment list surfaced. No. 22 scan p. 11 discusses Bert Boom's work in racing sales. No. 23 pp. 4–5 assign the Champion Mondial to Juncker. No. 24 scan p. 4 discusses Canada Dry team publicity.
- **Factory photographs and folders.** The [1973 RAI photo, object 008474](https://archief.gazelle.nl/detail.php?id=18854911) shows an upright bike with mudguards and a rack. The [1971 general folder, scan p. 7](https://archief.gazelle.nl/detail.php?id=19607988) offers a separate racing folder. The [1972 general folder, scan p. 14](https://archief.gazelle.nl/detail.php?id=19608889) identifies the upper racer as full Campagnolo and the lower bike as a G8 semi-racer. The racing folders and price sheets returned by the archive's AE2 and Zeus searches still give no model breakdown for the Zeus build.
- **Wielersport** (KNWU). Located print runs for [1971](https://www.boekwinkeltjes.nl/b/224309110/Wielersport-1971/) and [1972](https://www.boekwinkeltjes.nl/b/224309109/Wielersport-1972/) (40 issues each) and [1973, vol. 22](https://www.boekwinkeltjes.nl/b/201066935/Jrg-22-1973/). The listings do not expose the pages. Check issue indexes, road tests and advertisements if scans become available. Searches for Gazelle and Locomotief with AE2, AE.2, Compleet Zeus and the retail prices found no accessible period test or itemised dealer advertisement.

**Wielersport access check, 19 December 2026.** Delpher’s September 2023 title list records 319 issues of *Wielersport* from 1952–1960. Metamorfoze lists the same years for digitisation (entry 2178). Antiquariaat Kok lists a complete bound run with original covers, 1952–1979, stock no. 249651, which includes all three target volumes. Searches for a 1971–73 issue scan, an AE2 Zeus road test or an itemised Juncker dealer advert yielded no readable page identifying a fitted Zeus model. The contents of those print volumes remain unchecked. [Delpher title list, p. 11](https://delpher-cms.kb.nl/sites/default/files/2023-09/magazine-titles_20230920_11h30m_a099b.pdf#page=11) · [Metamorfoze list, p. 65](https://www.metamorfoze.nl/sites/default/files/documents/Tijdschrifttitels_geconserveerd_2018.pdf#page=65) · [Antiquariaat Kok sports catalogue](https://kok.nvva.nl/sport.htm)

**KB holdings for 1971–73.** The Dutch national library’s print record for *Wielersport* (ISSN 0167-0344, PPN 840920040) lists a continuous holding under shelfmark **T 12550** from vol. 12 no. 3 (1963) through vol. 34 no. 38 (1985), including vols. 20–22. The KB also catalogues a 2026 digitisation of vols. 10–34 (1961–85) under **PPN 461159481**. Its access note says the PDFs have been deposited in the digital repository and are not yet available, and cautions that some issues may be missing. The 1960 cutoff above applies to the earlier Delpher release. The print volumes provide a route to check the indexes and adverts before the later scans become accessible. No page from the target years was available for fitment verification in this check. [KB print holdings](https://resolver.kb.nl/resolve?urn=PPN:840920040) · [KB 1961–85 digital record](https://webggc.oclc.org/cbs/xslt/DB=2.37/PPN?PPN=461159481) · [KB reading-room requests](https://www.kb.nl/en/visitors-members/requesting-borrowing-renewing-and-referring-to-books)

#### Comparison with Zeus 101

The [Catálogo 101 scan](https://recordandobicicletaszeus.blogspot.com/p/zeus-catalogo-101-1970.html) (source 107) confirms the [June 1970 spares comparison](#zeus-parts-in-gazelles-june-1970-race-parts-catalogue) with one qualification. On printed pp. 10–15 the 361E/362 arms occur on Ref. 31 double, 31.1 triple **and 31.2 cyclocross**. Gazelle omits the E on 361. The arms alone cannot identify 2028. Page 8 confirms both Criterium 69 derailleur number sets (4870, 2681). On p. 25 parts 502–505 distinguish the Criterium clamp (5946) from Ideale, while 506–507 are shared. On pp. 23–24 the pedal bodies differ (401/402 Gran Sport, 421/422 Pista), but Gazelle's four spare numbers occur on both.

#### AE2 Zeus tyre options

The [1971 trade list, pp. 4 and 7](https://archief.gazelle.nl/detail.php?id=22927955) and [1972 retail list, pp. 2–3](https://archief.gazelle.nl/detail.php?id=22928084) offer road racers with optional 28 × 1 5/8 × 1 1/8 in. sprint tyres. The road-bike wording covers the AE2, as in the [1973 list, pp. 2–3](https://ebykr.com/library/gazelle-racing-retail-prices-1973/#p4), where the middle dimension changes to 1 1/2. The youth-bike size is separate. The option does not identify a tyre maker. The 1971 standard remains black 260 g Clement Criterium Cotone (8972), while the 1972 and 1973 standard entries specify tubulars only.

On 16 December 2026 the approved update appended the 1 5/8 option to Tyres 27660 (previously “Clement Criterium Cotone tubulars, black, 260 g”) and 27819 (previously “Tubulars included”). Both CSVs now include the option and its page reference. The 1971 generator rule keeps 8972 on the standard tyre. Spec 27946 retains the 1973 option.

Readback confirmed both changes and preserved the links and sources on all nine AE2 Zeus specs. Replaying the SQL affected zero rows. All 327 specs across the three catalogues matched the generator and all 14 test files passed.
