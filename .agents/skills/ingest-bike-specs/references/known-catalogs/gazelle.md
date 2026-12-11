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
