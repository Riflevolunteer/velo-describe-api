# Peugeot catalogs processed so far


## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited all live Peugeot specs (1970–89). Every link has the correct category.
Most date flags came from the W-suffix edition then held as 1987, or from 1988
Helicomatic and Rival fitments a year past their rows. The two French editions
were [re-dated on 2026-12-07](#french-w-suffix-and-no-suffix-edition-dating--2026-12-07). The Tange Falcon
headsets follow the recorded family-level policy. Maker mismatches are
aliases: Spidel for Simplex, Stronglight or Mafac; Atax for Philippe;
Normandy for Maillard; Ideale for Tron & Berthet. Changes:

- **1989 Aspin crank 17518** `Shimano Sport LX A 452, 42x52`: 1835 FC-A450 →
  1842 FC-A452 Sport LX. Shimano's Aug 1988 Exage manual separates Exage
  Sport (A450) from Sport LX (A452), and the printed code is A452. This
  supersedes the earlier "Sport LX → A450 series" override for the crank only.
  The Aspin parts printed A 450, A 453 or a shared code keep their links.
- **1988 VTT 4 L 'Alpine Express' 17006** `Sakae SP 452, alu, serrated`:
  NULL → 11342 SR SP-452, as the Raleigh Seneca and Falcon Terra Runner.
- **1987 US Cannon Ball Express seatpost 15901** `Suntour XC alloy, 300mm`:
  5935 SP-2000 XC (1984–85) → 5936 SP-XC00 XC 9000 (1987–91), the 1987
  SunTour post. User's call; this clears its date flag.
- **House tubulars unlinked:** 1977–78 `Peugeot Route tubulars` 9784, 9822,
  9841, 9936, 9973 and 10010 were unlinked from 6812, and 1983 UO 9
  `Challenge skinwall` 11710 from 6846. These were coverage-pass links from
  2026-10-26 to bare Velobase rows, before the 2026-10-31 rule that house
  tyres stay unlinked. Their generator keys are now null. The 1987 US
  Challenge gumwalls and all Trophy tubulars were already unlinked.

- **1987 US P8 Avoriaz crank 15797** `Nervar 2020 S sealed B.B.`: NULL →
  10980 Nervar 2020 at family level. The user's call supersedes the earlier
  null hold, which kept it open because "2020 S" might be a separate
  variant. The 1986 Avoriaz and 1987 Iseran Nervar 2020 cranks link 10980,
  and "S" is read as the sealed bottom bracket.

Validation: the guarded SQL changed 10 rows, plus 1 for 15797, and reruns
changed 0. The regenerated 1977 DE, 1978, 1983, 1987 US, 1988 and 1989 FR SQL reloaded with
0 changes. The comparison matched baseline, and the integrity report had 0
errors; the only difference is the cleared 15901 date flag. All 14 tests
passed.

## 1971–74 country and CSV split assessment — 2026-11-20

The existing FR assignment for these four sources was the user's call and is
unchanged. The source notes below identify the 1971 and 1972 transcriptions as
Dutch-market lists. The 1973 blog also includes a French index, but only Dutch
racing specifications were transcribed. In 1974 the six remaining CSV rows
are based on Dutch specifications; PA 60 and PX 60 each add explicitly labelled
French details in Extras. French-only sports rows were removed at the user's
request, and the French PX 60 derailleur differs from the Dutch one.

Splitting the present CSVs by row would therefore not separate all provenance:
two 1974 rows contain claims from both editions. Copying those rows into a
French file would incorrectly attribute the Dutch specifications to France;
the French index alone does not supply equivalent complete specifications.
A future edition-level correction would need separately transcribed French
rows and a plan for the mixed Extras and existing bike/spec source references.
The generator's source insert is keyed by label and its country update fills
only NULL, so a filename or map change alone cannot migrate existing records.
Assessment checked the four current CSVs and the catalogue notes; it did not
alter CSVs, database records or the prior country decision.

## 1979 Peugeot — `1979_peugeot_spec.csv` (29 bikes, 405 specs, 88 linked)

- A separate [1979 Peugeot brochure](https://cyclememory.org/doc/A-1-0000000356/A-1-0000000356.pdf), PDF p. 2, visibly confirms PY 10 CP's Spidel `compétition S7` headset. The separate 1980 maker listing names Stronglight S7; the model-level cross-brand identification remains an inference. [Headset evidence](../../../ingest-component-catalog/references/known-catalogs/stronglight.md#s7-headset-3123--earlier-peugeot-fitment-review-2026-11-27).

- Source: "Les Vélos, Cycles Peugeot 79", French home-market catalogue,
  13 pages, printed 01.79, hosted on Calameo
  (calameo.com/read/0000524380ae4a7030dbf). Calameo's viewer exposes a
  signed URL for page 1 only; the viewer manifest at
  d.calameo.com/pinwheel/viewer/book/get?bkcode=... returns
  X-Calameo-Hash-Path/Signature/Expires headers whose acl covers the
  whole folder, so all 13 p<N>.jpg (1684x1190) were fetched with that
  token. Pages saved in the scratchpad and bound to peugeot1979.pdf.
- Transcribed by hand 2026-09-28, French to English, maker/model names
  kept. Full 71-row transcription in the scratchpad
  (1979_peugeot_spec.with-children.csv); at the user's request the 26
  children's and 16 town/folding models were dropped before loading, so
  the CSV holds the lightweight range: 13 racing (PY 10 CP/LC, PX 10 C,
  PV 10, PS 10 L, PSN 10, PK 10, PKN 10/13, PF 10, PFN 10, PBN 10, H 10),
  4 cyclotouring (PK 60, P 60 M, PK 65, P 65 M), 6 sports (PX 8 M, PL 8 M
  5V/10V, PH 8 M 5V/10V, PA 55), 4 randonneur (PX 50 M, PL 50 M 5V/10V,
  PH 50), 2 tandems (TH 8, TM 8). "Même modèle" variants got their own
  rows with the parent spec copied. Sizes in cm as printed; no colours
  or weights printed. New bike brand on load.
- Generic values nulled (were matching named rows): Brakes "Side-pull"
  (Phillips), Rims "700C" (Diamant) and "350" (Araya TX-350), Saddles
  "Course" (Mercier Course).
- 1979 picks: Simplex SLJ 5500 CP -> 4651 v1; SX 410 T/TSP and "410 TSP"
  -> 4621 SX410 T; SX 100 T -> 4657; fronts SLJA/LJA 302 -> 2567 LJ A302,
  SX A 22 / SXA 22 -> 2577, SA 12 -> 2586; bare "Simplex" rear -> 4549
  brand row (7 bikes; no bare Simplex front row, left). Stronglight 105
  Bis matched itself (1880); 49 D -> 1895 Depose (as 1975 Motobecane),
  49 D triple -> 1893 49 Tri. Spidel 700 and Maillard 13-21 freewheels
  -> 2123 Maillard 700 6-sp; unnamed Maillard ratios -> 2110 brand row.
  Spidel 700 hubs -> 3591; Normandy (bare, dural, small flange) -> 3389
  Luxe Competition low flange; Maillard large flange -> 3391 Normandy
  high flange. Spidel competition brakes -> 1029 (made by Mafac);
  Weinmann 605 -> 1133 (1978-80); Mafac Competition (plain and
  "simplified") -> 825 later version; Racer -> 838; Raid -> 843; tandem
  cantilever -> 845. Spidel S7 headset -> 3123 Stronglight S7; its start was subsequently changed to 1979, provisionally based on the Peugeot transcription. [Source and limits](../../../ingest-component-catalog/references/known-catalogs/stronglight.md#s7-headset-3123--earlier-peugeot-fitment-review-2026-11-27). Lyotard course pedals were linked to 3815 460D; the review below supersedes this.
  Atax stem -> 6447 (1A style). Super Champion 700C -> 5176 Competition.
  Ideale 2002 and Michelin Elan matched themselves.
- Left unlinked: Weinmann 506 (no row), Peugeot Trophy hubs and Lightrace
  headsets (house names), bare "Mafac centre-pull" (Racer or
  Competition), Sedis chain, Gallet saddle, Atax course bars, Spidel 700
  pedals (three cage variants, no basis), Bluemel's, all pattern parts.
- Incident: PY 10 CP Extras was 292 chars; MySQL truncated it on insert
  and the NOT EXISTS key never matched, so the re-run inserted it again
  (rows 2563/2949). Value shortened to 249 in the CSV; the generator now
  truncates value_text to 255 with a warning so key and stored value
  agree; user ran peugeot-extras-fix.sql (rewrite 2563, delete 2949).
  A CSV rewrite of mine also duplicated the header as a data row for one
  generation; caught before load.
- Regression: all other catalogs unchanged.
- 2026-10-05 re-link pass reverses the Spidel call above: "Spidel 700
  dural course" (PY 10 CP, PY 10 LC) -> 3833 Spidel/Maillard 700 Black
  Alloy Cages. "Dural" rules out the steel-cage row and "course" the
  platform. The earlier Lyotard 460D inference is superseded by the review below.

- **1979 Lyotard review, applied 2026-11-24:** PX 10 C spec 2598 says “Lyotard dural course” and PV 10 Super Competition spec 2616 names Lyotard without a model. Neither establishes 460D; the 1976 Holdsworthy folio 64 describes 460D as double-sided, so the earlier quill inference is unsupported. Both links were cleared from 3815 to NULL and the generator keeps them unlinked. Readback confirmed both and the unchanged named Falcon 460D links 16270/16292; rerunning the guarded updates affected zero rows. Generator/live comparison found no gains or changed mappings and the same 15 pre-existing lost proposals across 118 catalogues. Restore 3815 only after checking current values and identifying evidence.

- 2026-10-08 (MAFAC 1976 component catalogue): Brake Levers override 'mafac course' -> 357 MAFAC Course 419 / 429, Competition, linking the TH 8 / TM 8 Tandem "Mafac course" specs (2934, 2946). The catalogue names a forged racing lever "poignée course"; the inference that this settles the exact 419/429 variant is superseded by the 2026-11-24 Mafac code and fitment review; 88 -> 90 linked. The tandems' brake row 845 was retitled "MAFAC Cyclo-Tandem" (1976-1979) in the same run.

- Handlebars (2026-10-10, after the ATAX / Guidons Philippe 1982 catalogue,
  data_source 157): 24 bar specs linked by bend name via overrides —
  Course / Course type / Course, dural / Dural course / Steel course / Atax
  course, dural -> 2901 Philippe Franco Belge 354; Helvetia type variants ->
  8502 Philippe Helvetia 303 / 304; Randonneur bend -> 8500 Philippe
  Randonneur 355. Only PX 10 C names ATAX; the others assume Peugeot's
  unbranded French bends are the Philippe ones. Tandems' "Course front,
  Tessinois rear" left unlinked.

## 1970 Peugeot — `1970_peugeot_spec.csv` (4 bikes, 57 specs, 12 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1970.html
  ("Catalogues Peugeot 1970 labibleduvelo (1)-(4).jpg", 714 px; no larger
  size is served). Dutch-market edition (prices in guilders, "PEUGEOT '70"
  cover); only four pages scanned: cover, accessories, the PA 10 E /
  PA 10 EH / P 10 spread and the PX 10 page. The page's "Bibibike.jpg" is
  the blog's YouTube banner, not catalogue. Translated from Dutch by hand.
- Bikes: PX 10 (Reynolds 531, f. 650), PA 10 E (Peugeot tubing, Nervex
  lugs, f. 348), PA 10 EH ("PA 10 E without gears": derailleurs None,
  single speed, f. 311), P 10 (f. 289). All white, 56 / 58 / 60 cm, racing
  pedals, toe clips and straps, bell and pump; prices in Extras.
- Overrides: FD 'simplex criterium' -> 2583 Prestige Criterium AV 223
  (1964-75; no other Criterium front before the 1977 LJ A200); crank
  'stronglight competition 45 52t' -> 1902 Stronglight 63 Super
  Competition; Brakes 'mafac racer' -> 838; freewheel 'cyclo competition
  5 speed 14 21t' -> 2088 Cyclo Competition 64 (5 speed). Headsets
  'stronglight competition' changed 3124 (V4 earlier, 1950-60) -> 3125
  (V4 later, 1960-80); see motobecane.md for the one-off re-link.
- Kept: 'brooks professional' -> 5303 Brooks Team Professional (velobase
  dates it 2000; the same saddle line under its later name, no 1970s
  plain Professional row; shared with 11 Raleigh / Falcon / Motobecane
  bikes).
- Left unlinked: Mafac Course brakes (no row), Altenburger Synchron (two
  logo variants), Simplex Competition 46/50 chainrings (Chainrings
  category, not reachable from Crankset), generic alloy / tubular cells.

## 1971 Peugeot — `1971_peugeot_spec.csv` (11 bikes, 134 specs, 22 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1971.html
  (12 pages "catalogues cycles Peugeot 1971 labibleduvelo (1)-(12).jpg",
  1415 px, PeugeotShow.com scans). Dutch-market "Peugeot Fietsen" price
  list, Cycles Peugeot Nederland NV, Haarlem (dealer stamp Epi Kuiper,
  Winschoten); prices in guilders incl. 14% BTW. Translated by hand.
- Full range transcribed (26 models, backed up in the scratchpad as
  1971_peugeot_spec.with-children.csv); at the user's request the 15
  children's and folding / town models were dropped before loading, as
  with 1979: P 8 EH (P 8 E without gears, 54 cm, "for about 12 years"),
  G 50 C / CD / E, G 45 C, G 40, F 50 E, F 45, F 40, RML, DA 22 E,
  RA 22 E, DA 40 E (Torpedo Duomatic), RA 40 E, PC.
- Loaded: Racing PA 10 E (now 52-60 cm, f. 368), PA 10 S (PA 10 E with
  a Stronglight BB and 45/52 chainset, f. 399), P 10 (f. 299), PX 10
  (f. 688); Sports PX 8 (Mafac Racer, Simplex hubs, stainless mudguards,
  36/50 mountain option), P 8 E, PE 41 (5-speed), PE 22 (single speed),
  PE 40 (F&S 3-speed); Ladies Sports PE 25 (3-speed derailleur option
  f. 249 noted), PE 45 (F&S 3-speed). Racing specs repeat 1970.
- Generator: LABEL_TO_CATEGORY 'hub' / 'hubs' now also match Geared
  Hubs (no other catalogue changed); new 'Geared Hubs' overrides
  'fichtel & sachs 3 speed' -> 2694 F&S 415 (caliper-braked bikes, so not
  the 515 coaster) and 'fichtel & sachs torpedo duomatic' -> 2700
  (Duomatic 102 & 101; only the dropped DA / RA 40 E used it). Nulls:
  Handlebars 'touring bend' (was GB Touring Bend), Pedals 'rubber block'
  (Roger Piel), Cranksets 'stronglight 45 52t' (1950 Stronglight 45).
  PX 10 crank override (Stronglight 63) extended to 1971.
- Left unlinked: Altenburger Synchron, Mafac Course, generic alloy /
  leather / tubular cells.

## 1972 Peugeot — `1972_peugeot_spec.csv` (11 bikes, 139 specs, 22 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1972.html
  (11 PeugeotShow scans, 7 GIF + 4 JPG). Dutch "Peugeot Fietsen '72",
  Cycles Peugeot Nederland (dealer stamp Jos. Nefkens & Zn., Amersfoort).
- Loaded the adult range only (user rule from 1971): Racing PA 10 E
  (54-60 cm, 45/52, f. 398), PR 10 (new: PA 10 E with Reynolds 531 frame,
  Stronglight BB and steel chainset, f. 470; replaces the 1971 PA 10 S),
  P 10 (f. 319), PX 10 (f. 748); Sports PX 8 (45/52, f. 342), P 8 E (45/52,
  f. 273), PE 41 (54 / 57 / 60 cm, f. 257), PE 22, PE 40 (F&S 3-speed,
  cable brakes); Ladies Sports PE 25 (3-speed derailleur option f. 269),
  PE 45. Not loaded: G 50 C / CD, G 45 C, G 40, RML, J 8 (youth, 11-14),
  NJ, DA 22 E / DA 40 E (take-apart), NS 22 / NS 40 / PNS (Nouveau Style
  small-wheel town bikes).
- Generator: Rear Derailleurs 'simplex criterium' ranged — 4644 (1965-70)
  to 1970, 4645 (1971-73) from 1971; the three 1971 rows were re-linked
  4644 -> 4645 with criterium-rear-fix.sql (3 rows). PX 10 Stronglight 63
  crank override extended to 1972.

## 1973 Peugeot — `1973_peugeot_spec.csv` (4 bikes, 60 specs, 14 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1973.html
  (7 images). Mixes two catalogues: the Dutch "Peugeot Fietsen '73"
  (cover + pp. 8-9 only, full specs, kg weights, guilder prices) and two
  pages of the French general catalogue (one line per model: Tourisme HA /
  PL / PRP, Randonneurs HA 50 / P 50 / PL 50 / PX 50 L, Sport HA 8 / P 8 /
  PL 8 / PX 8 L, Course PN 10 / P 10 / PA 10 L / PR 10 L / PX 10 L,
  Week-end, Nouveau Style, Jeunes gens, Juniors). Only the four Dutch
  racing bikes were loaded; the French index has no component specs and
  its P 10 would collide with the Dutch one.
- Bikes: P 10 (Bocama lugs, Prestige, Normandy high flange, 11.5 kg,
  f. 349), PA 10 E (Prestige front / Criterium rear, Stronglight steel
  cottered, Mafac Racer, f. 439), PR 10 (orange, Reynolds 531 / Nervex,
  Stronglight 49 D 45/53, 10.8 kg, f. 529), PX 10 (Simplex Super
  Competition / Super Criterium, Stronglight 93, Normandy Super
  Competition, Mavic Monthlery, Mafac Racer Professional, Brooks
  Professional or Ideale 90, 10.2 kg, f. 828).
- Overrides: The original high-flange Normandy hub override was superseded
  by the [quick-release hub review](#peugeot-quick-release-hubs-linked-to-3391--2026-12-11).
  Cranksets 'stronglight 49 d 45 53t' -> 1895 (as 1975
  Motobecane / 1979 Peugeot). Matcher: Stronglight 93 -> 1904, Mavic
  Monthlery -> 5093 (existing override).
- Left unlinked: Super Competition / Super Criterium, Mafac Racer
  Professional, Altenburger Synchron, Normandy Super Competition hubs,
  the either/or saddle.

## 1974 Peugeot — `1974_peugeot_spec.csv` (6 bikes, 86 specs, 31 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1974.html
  (12 images, loaded 2026-10-19). Mixes two catalogues, as 1973: the Dutch
  "Peugeot Modellen '74" (8 scans: cover, pp. 10-14, 18, 19; pp. 15-17 are not
  on the blog) with full specs, and 4 scans of the French general catalogue
  (bikeboompeugeot.com watermark) with one-line blurbs and no components.
- Dutch specs: P 10, PA 10 E (same page as P 10: the left box lists its extras,
  the right box is P 10's spec, as 1973), PR 10, PX 10 LE, PA 60 and PX 60
  (gentleman / gentleman luxe, loaded as Cyclotouring). No prices printed.
- French blurbs only: Sports HA 8, P 8, PL 8, PX 8 L were loaded on
  2026-10-19 as sparse rows (16 specs, 2 Mafac Racer links) and removed the
  same day at the user's request (bike_ids 439-442 deleted; rows are gone from
  the CSV, so a regenerate won't bring them back). Blurbs, if wanted again:
  HA 8 3-speed, side-pull, 700C; P 8 4 or 8-speed, rear carrier; PL 8 5 or
  10-speed, Mafac Racer, stainless fenders; PX 8 L 10-speed, Mafac Racer,
  dural large-flange QR hubs, stainless fenders. The French PX 60 text says
  Simplex Super Competition derailleur; the Dutch page says Super LJ and was
  kept. PA 60 / PX 60 kept the French wheel, seatpost and stem details in
  Extras.
- Not loaded: NSL 22 / NSL 40 / PNSL 22 (Nouveau Style town and folding,
  Dutch pp. 10-11) and the rest of the French index (Sports above, Randonneur HA 50 / P 50 /
  PL 50 / PX 50 L, Tourisme HA / PL / PRP, Course PN 10 / P 10 / PA 10 L /
  PR 10 L / PX 10 L, Week-end, Nouveau Style, Jeunes gens, Juniors). The
  Randonneur section is the obvious next candidate.
- Overrides added: Rear 'simplex criterium' 4645 range extended 1971-73 ->
  1971-74; Rear 'simplex super lj' -> 4650 SLJ5000 (1971-78; 4649 SX660 is
  undated); Front 'simplex super competition' -> 8794 (1971-75; also
  back-fills the 1973 PX 10 once that CSV is reloaded); Hubs 'normandy luxe
  competition quick release' -> 3389 (red label 1970-80; flange size not
  stated); Cranksets 49 D -> 1895 (as 1973) and Stronglight 99 -> 1906 (base
  row; "nieuwste model", drilled or plain not stated); Pedals Lyotard 45 CA
  -> 3811.
- CSV spellings: Ideale 2001 and Mavic Monthlery written without accents so
  the matcher and the existing 'mavic monthlery' -> 5093 override apply (that
  row is 1980-91, kept for consistency with 1973).
- Left unlinked: Mafac Competition (825-827) and Altenburger Synchron (511 /
  512) variants, Maillard 700 hub (3393 / 3394 flange not stated), Stronglight
  Competition 53 crank (no row), Super Champion rim, bare Philippe bars,
  Wolber Transalpino tyre, Simplex Competition seatpost.
- 1973 reloaded 2026-10-19 to back-fill the PX 10 front Super Competition
  link (1973 now 60 specs, 15 linked; no other changes).
- Superseded 2026-12-11 by the [1974 link review](#1974-link-review--2026-12-11):
  the Luxe Competition → 3389 override no longer applies to 1974, the
  Competition 53 crank is the misprinted 93 (1904), and the Maillard 700 hub
  stays NULL after the incidental 3393 link was cleared.

### 1974 Dutch P 10 hub identification

Bike **433**, hub spec **7656**, previously linked to **3391**. The P 10 specification on printed p. 12 names high-flange Normandy hubs and Simplex wheel releases. It offers a white 56, 58 or 60 cm bike with 45/52 rings and Altenburger Synchron brakes. The large photo is the P 10 and the inset is the PA 10 E. The front flange shows openings, but the shell lettering and the rear flange cannot be identified in this view. [Dutch model page](https://peugeotshow.com/images/1974_2.jpg).

The multilingual Peugeot dealer binder has a P 10 sheet with Altenburger brakes and a second sheet with Mafac S brakes. Both specify large flanges and hollow axles. On the Altenburger sheet, 94336 front and 94337 rear identify the quick releases on detail plate 15. The wheel assemblies are labelled **90544 front** and **90481 rear**. Neither sheet specifies a Normandy shell model. The binder covers additional frame sizes and its later inserts are undated. Its assembly numbers are leads for a dealer parts cross-reference to the Dutch build. The undated Dutch leaflet catalogued as 1974/75 lists PN 10 and PA 10 L on its racing panel. [Altenburger P 10 sheet](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Ed.%202-6/Peugeot%201974%20Master%20Catalog%20P10.jpg) · [Quick-release plate](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Ed.%202-6/Peugeot%201974%20Master%20Catalog%20Set%20Details/Peugeot%201974%20Master%20Catalog%20Ed2-6%20Set%20Details%20Pg15%20Ed2.jpg) · [Revised P 10 sheet](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Ed.%202-6/Peugeot%201974%20Master%20Catalog%20P10%202nd%20Ed.jpg) · [Dutch leaflet, PDF p. 4](https://www.bikecatalogs.com/download/5302#page=4).

The earlier audit asked for a view of the flange cutouts. Both **3391 Normandy** and **3390 Normandy Sport** have oblong cutouts. The specimen for 3390 carries the shell marking *Normandy Sport Made In France*. Aperture shape alone cannot select 3391. The [axle review below](#1974-dutch-normandy-axle-and-parts-key-review--2026-12-11) supersedes the provisional link to 3391. A Dutch P 10 parts key identifying the shell in the wheel assemblies, or a published close-up of a legible shell marking on that build, would distinguish the fitment. [3391 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=31C10CF5-C0D1-4D3F-A78D-AC48B38E61E1) · [3390 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=D031D554-0643-4D78-AE2F-D6C8BC5BD4A0).

### 1974 Dutch Normandy axle and parts-key review — 2026-12-11

The Altenburger P 10 dealer sheet has separate hub callouts under the
assembly numbers. Front wheel **90544** contains hub **18082** and rear
wheel **90481** contains hub **18083**. The [1972 hub plate, p. 82](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201972/Peugeot%201972%20Master%20Catalog%20Pg.82.jpg)
and [1974 hub table, pp. 25–27](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Assemblies%20Pg26.jpg)
both key these to axle assemblies and cones **V 18082 A/C** and
**V 18083 A/C**. The 1974 table keys rear hub **90548** to the
same **V 18083 A/C** service parts. The [PR 10 L dealer sheet](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20PR10L.jpg)
uses the same front hub and wheel but rear **90548** in wheel **90547**.
Peugeot's [1974 US PR 10 L page, p. 16](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201974%20USA%20Brochure/Peugeot%201974%20USA%20Brochure%20Page%2016.jpg)
also gives only Normandy, alloy, high flanges and quick release. The
service codes establish which parts to cross-reference, but neither dealer
table names the Maillard shell model.

The Maillard Sport technical pages give complete hollow axle **3110** and
cone **3304** at the front, and axle **3162** and cone **3354** at the rear.
Each exploded diagram is shared with the small-flange Atom Sport, so these
service parts would need to be paired with Peugeot's high-flange wheel
evidence. The BikeBoomPeugeot master index's 1973 volume is the Spanish
edition. The [Classic Rendezvous PR-10L history](https://classicrendezvous.com/country-of-origin/france/peugeot/px10-history/)
and a [period PR 10 specimen report](https://forum.tontonvelo.com/viewtopic.php?f=30&start=0&t=20583)
both point to Normandy Sport, but supply no Peugeot-to-Maillard code key
for the Dutch builds. [Maillard front plate](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=14) ·
[Rear plate](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=15) ·
[Peugeot dealer catalogue index](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogues.htm).

On 2026-12-14, a further search for the Peugeot hub numbers alongside
Maillard codes found no parts cross-reference or period model-specific view.
The previously noted [PR 10 specimen discussion](https://forum.tontonvelo.com/viewtopic.php?t=20583)
includes the owner's observation that its hubs have plain aluminium dust caps
like the Maillard plates and no engraving beyond Normandy. The bike's year and
original wheel fitment are not established by that discussion; it cannot
verify the Dutch catalogue builds or distinguish the candidate records. It
does show that a generic Normandy shell marking alone may not identify a
model. Seek a coded parts key or a published model-specific view showing a
feature independently established to distinguish the candidate hubs.

On 2026-12-18, a US distributor's parts page (Wheelgoods Corporation,
Minneapolis, p. 53, undated) was read. It lists the same 3110 and 3162
hollow axle sets under Atom, solid axle sets 3210 and 3262 and round-hole
bodies 3201 and 3251 under Normandy, and no Peugeot number, so it adds no
Peugeot-to-Maillard key. [Parts table](../../../ingest-component-catalog/references/known-catalogs/maillard.md#wheelgoods-corporation-parts-page).

**Applied and validated on user approval.** The [1979 distributor's p. 12](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_from_R_J_Chicken_catalogue_1979-11-07.pdf#page=4)
illustrates solid axles in the 460 g and 300 g listings used for
**3391**. The original [3391 specimen](https://www.velobase.com/CompImages/Hubs/B5828397-23EF-4BC8-8D0F-EF4F3277379B.jpeg)
also shows solid threaded axles. The distributor lists its separate
600 g hollow-axle pair (**8138**) lower down the page. Maillard's
[Sport technical pages, pp. 12–13](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=14)
show a slotted hollow-axle front **331.01** and rear **334.01** (**3390**),
with Maillard/Atom skewers in that printing. [Maillard's 1964 advertisement](https://ebykr.com/library/maillard-1964-04-advertisement-roues-libres-moyeux/)
and [Raleigh's 1973 US catalogue p. 10](https://ebykr.com/library/raleigh-1973-catalog-usa/#p10)
establish that Normandy Sport was available before 1974. A skewer brand
alone cannot distinguish the shells. The 1974 Dutch [P 10 / PA 10 E p. 12](https://peugeotshow.com/images/1974_2.jpg)
and [PR 10 p. 13](https://peugeotshow.com/images/1974_3.jpg) establish high
flanges and Simplex quick releases without a legible shell model. The
solid-axle link is unsupported, and the evidence does not yet select a
specific hollow-axle replacement.

Specs **7656**, **7669** and **7683** (bikes 433–435, source 219) went
from **3391** to NULL. Readback confirmed the wording, labels and source
were preserved. To reverse, restore 3391 under the same spec, bike, label,
source and wording guards with a NULL link, then remove the scoped
generator entry.
Other links already using 3391 are covered by the [quick-release hub review](#peugeot-quick-release-hubs-linked-to-3391--2026-12-11).

The guarded update affected three rows and zero on replay. The
generator/live comparison matched the baseline across 121 catalogues and
25,397 specs, including the same 14 Huret findings. The live integrity
report found zero errors, and all 14 test files passed.

### Dutch 1974 hub numbers by model — 2026-12-16

The two rear hub numbers occur **in the same parts catalogue**. The
[1972 P 10, p. 26](https://bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201972/Peugeot%201972%20Master%20Catalog%20Pg.26.jpg) lists **18083** in wheel **90481**.
The [PA 10, p. 23](https://bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201972/Peugeot%201972%20Master%20Catalog%20Pg.23.jpg) and [PR 10, p. 24](https://bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201972/Peugeot%201972%20Master%20Catalog%20Pg.24.jpg) both list
**90548** in wheel **90547**. All three use front **18082** in **90544**.
Peugeot labels the rear hub line *Moyeu*. The 1974 binder retains those
pairings on the [P 10](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Ed.%202-6/Peugeot%201974%20Master%20Catalog%20P10.jpg), [PA 10 L](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20PA10L.jpg) and [PR 10 L](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20PR10L.jpg).
The [second P 10 sheet](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Ed.%202-6/Peugeot%201974%20Master%20Catalog%20P10%202nd%20Ed.jpg) changes the release numbers from
94336/94337 to 103943/103487 while retaining both hubs. The [service
table, p. 26](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Assemblies%20Pg26.jpg) gives the same axle and cone for both rears.
It provides no basis for treating 90548 as a replacement for 18083.

The [Export 1972 PA 10 E, printed p. 33](https://bikeboompeugeot.com/Master%20Catalogs/Peugeot%201972%20Master%20Catalog%20UK/Peugeot%201972%20UK%20Master%20Catalog%20Pg26.jpg) also uses **18082/90548**.
Its caption identifies Mavic Sport **rims**. The separate [German PA 10/E
panel, scan 5](https://bikeboompeugeot.com/Brochures%20Germany/Peugeot%201972%20Germany%20Brochure/Peugeot%201972%20Germany%20Brochure%20Pg5.jpg) explicitly names Normandy Sport high-flange
hubs with Simplex releases and compares them with the PX 8/E. The
[export PX 8 E, printed p. 32](https://bikeboompeugeot.com/Master%20Catalogs/Peugeot%201972%20Master%20Catalog%20UK/Peugeot%201972%20UK%20Master%20Catalog%20Pg25.jpg) uses **18082/18083**.
The [German 1976 PA 10/LE flyer](https://bikeboompeugeot.com/Brochures%20Germany/Peugeot%201976%20Germany%20Brochures/Peugeot%201976%20Germany%20Flyer%20PA10LE,%20PX10LE.jpg) again names Normandy Sport
on a 45/52 build. Neither German description gives Peugeot hub numbers.

For the Dutch [P 10 and PA 10 E, p. 12](https://peugeotshow.com/images/1974_2.jpg), the PA inherits the
P 10 hub specification. The export PA plate gives a second rear code to
check. The Dutch page does not confirm a substitution. The [PR 10, p. 13](https://peugeotshow.com/images/1974_3.jpg)
also lacks a shell model. Without a Dutch parts key or a distinguishing
published detail, these comparisons cannot select **3390** over **8138**.
Live specs **7656/7669/7683** retain their text and NULL links under source
**219**. All 86 mappings in `1974_peugeot_spec.csv` matched the live database.

**Specimen lead, 2026-12-18.** A search-indexed [PR 10 restoration discussion](https://forum.tontonvelo.com/viewtopic.php?f=30&start=0&t=20583) describes high-flange Normandy hubs with natural aluminium dust caps and compares them with the Sport hubs on pp. 12–13 of the 1978 Maillard catalogue. The forum page itself was inaccessible in this search; the indexed text does not establish the bicycle's Dutch market, exact 1974 model year or original wheel fitment, and gives no Peugeot hub number. It is a lead for comparison, not evidence to select a component link for these Dutch builds.

#### 1974 Dutch hub follow-up — Raleigh axle sets and Dutch-language foldout, 2026-12-19

Raleigh Industries of America’s 1973 parts catalogue lists the 36-hole Normandy wide-flange quick-release front **331.01** with complete axle **3110**. For rear **334.01** it lists complete axle **3309**, bare axle **3157**, left cone **3353** and right cone **3354**. Maillard’s own Sport sheet for **334.01** also gives **3157** for the bare axle but specifies **3162** for the complete assembly and **3354** on both sides. A Dutch service key could therefore use either rear assembly number. The two catalogues do not establish that the assemblies are interchangeable. [Raleigh front, G-4](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=86) · [Raleigh rear, G-8](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=90) · [Maillard rear, printed p. 13](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=15).

Peugeot’s service table assigns both rear hubs **18083** and **90548** the same axle **V 18083 A** and cone **V 18083 C**. It gives no Maillard number or left/right cone distinction. The undated Dutch-language foldout attributed to 1974/75 also fails to identify these shells. Its racing panel describes high-flange quick-release hubs on the **PA 10 L**, gives frame and crank details for the **PR 10 L**, and assigns the explicit **Maillard 700** name to the **PX 10 L**. Live readback under source **219** confirmed specs **7656**, **7669** and **7683** still read `Normandy high flange, Simplex quick release`, each with a NULL component ID. BikeBoomPeugeot indexes a **1982/83 Nederland Parts & Accessories** catalogue, but shows only its cover. Its hub pages could be checked for the older service numbers if recovered. [Peugeot service table, p. 26](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Assemblies%20Pg26.jpg) · [Foldout, final panel](https://www.bikecatalogs.com/download/5302#page=4) · [Archive dating](https://www.bikeboompeugeot.com/Brochures%20Netherlands/Peugeot%201974%20Nederland%20Brochure/Peugeot%201974-1975%20Nederland%20Brochure.htm) · [Parts catalogue index](https://www.bikeboompeugeot.com/Parts%20and%20Accessories/Parts%20%26%20Accessories.htm).

### Peugeot quick-release hubs linked to 3391 — 2026-12-11

Live readback found the following specs still linked to **3391**. The
[1979 distributor plate, p. 12](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_from_R_J_Chicken_catalogue_1979-11-07.pdf#page=4)
shows the solid axles behind that record. Each model page below specifies
quick release. Maillard's [hollow-axle Sport 331.01/334.01, pp. 12–13](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=14)
(3390) and the distributor's 600 g high-flange Normandy pair (8138) have
the same basic configuration. The model pages give neither a shell code
nor a matching specification for the 600 g pair.
The [1975 PX 8 detail 2](https://peugeotshow.com/1975nl/1975nl_081.jpg)
shows a Simplex release and elongated front-flange cutouts. Both the
Maillard Sport drawings and the distributor's quick-release pair show
elongated cutouts. The Peugeot photo leaves the shell lettering unreadable.

| Source | Models and spec IDs | Model-page evidence |
| --- | --- | --- |
| 172 · 1973 Dutch brochure | P 10 **7580**, PA 10 E **7595**, PR 10 **7610** | [P. 8](https://peugeotshow.com/images/1973_2.jpg) specifies high-flange Normandy and Simplex releases on the P 10. The PA 10 E carries these over. [P. 9](https://peugeotshow.com/images/1973_3.jpg) repeats the specification for the PR 10. |
| 236 · 1975 Dutch brochure | P 10 **9456**, PR 10 **9470**, PX 8 **9534**, UO 8 **9576**, UE 18 **13238** | [P. 15](https://peugeotshow.com/1975nl/1975nl_15.jpg), [p. 14](https://peugeotshow.com/1975nl/1975nl_14.jpg), [p. 8 right](https://peugeotshow.com/1975nl/1975nl_082.jpg), [p. 12](https://peugeotshow.com/1975nl/1975nl_12.jpg) and [p. 11](https://peugeotshow.com/1975nl/1975nl_11.jpg) specify high-flange Normandy hubs and quick releases. The first four name Simplex. |
| 237 · 1976 Dutch brochure | P 10 **9588**, PR 10 **9602**, PX 8 **9665**, UO 8 **9707**, UE 18 **13253** | [P. 15](https://peugeotshow.com/1976nl/1976nl_15.jpg), [p. 14](https://peugeotshow.com/1976nl/1976nl_14.jpg), [p. 9](https://peugeotshow.com/1976nl/1976nl_09.jpg), [p. 13](https://peugeotshow.com/1976nl/1976nl_13.jpg) and [p. 11](https://peugeotshow.com/1976nl/1976nl_11.jpg) repeat the same distinctions. |
| 238 · 1977 German *Rennräder* | PS 10/E **9782**, PSN 10/E **9801** | [Scan 5](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjyZpYu7YQWfGJ0SwjBJDl54GiqgiBQFfB5h7MLDe4biwfeNViSU0PYwtwPqbtIo0V6c0dtPYf-lyPfGbc_SedGvq_t_m5n-p-KtV69NSgtZ5PIofJnTzScfz6x5Lb2XYTrFejtt37fEu_D/s1600/Cycles+Peugeot+1977+catalogues+labibleduvelo+%25285%2529.jpg) specifies high-flange Maillard Competition in dural with Simplex or Maillard quick releases. The PSN inherits the hubs. The Normandy name is on the freewheel line. The model photograph gives no readable label colour for 3384, the red-label high-flange record. |
| 239 · 1978 Dutch brochure | PA 10 LE **9934**, PAN 10 LE **9952**, PR 10 LE **10008**, PRN 10 E **10026**, PR 65 Lady **13290** | [Scans 2](https://peugeotshow.com/images/1978_2.jpg), [6](https://peugeotshow.com/images/1978_6.jpg) and [10](https://peugeotshow.com/images/1978_10.jpg) name high-flange Maillard Normandy Dural with Simplex SX releases. Scan 6 also shows a generic Maillard hub pair under a quick-release caption without a readable shell marking or model attribution. |
| 250 · 1980 Dutch brochure | PX 18 MC **13373**, PX 18 M **13393** | [P. 7](https://peugeotshow.com/1980nl/1980nl_07.jpg) names high-flange Maillard Normandy Dural with quick releases. The PX 18 M is the alternate handlebar build on the same page. |
| 254 · 1982 Dutch brochure | PX 8 M **11425**, PX 18 M **13600** | [P. 7](https://peugeotshow.com/1982nl/1982nl_07.jpg) specifies high-flange Maillard Normandy Dural with Simplex SX releases. [P. 6](https://peugeotshow.com/1982nl/1982nl_06.jpg) specifies the high-flange quick-release hubs for the PX 18 MC, carried over to the alternate PX 18 M. The prior audit cleared 3391 from the PX 18 MC itself (13580). |

**Applied and validated on user approval.** Cleared 3391 from the listed
specs and corrected the two German hub values from `High flange, Maillard Normandy, dural, quick release (Simplex or Maillard)`
to `High flange, Maillard Competition, dural, quick release (Simplex or Maillard)`.
Updated those two Hubs cells in `1977_peugeot_de_spec.csv`. The generator
preserves the wording correction for both older and revised copies of the
CSV and holds the audited quick-release values unlinked. To reverse, restore
3391 on the listed rows using the spec, bike, source, label, current wording
and NULL-link guards, restore the old German wording in the two specs and
CSV cells, and revert the matching generator entries.

The guarded update affected 24 rows and zero on replay. Readback verified
all links, wording, label fields and sources, with zero Peugeot specs
still linked to 3391. The generator/live comparison across 121 catalogues
and 25,397 specs returned the same 14 existing Huret findings as the
baseline. The live integrity report was unchanged with zero errors, and
all 14 test files passed.

### 1974 link review — 2026-12-11

**Applied and validated, user approved.** All 86 specs on bikes 433–438 were checked against the Dutch scans: [p. 13 PR 10](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhm5DdX3wyYV3IcRcYUYPgGIYOP7DrmEKeWApG4s82ahyphenhyphenkFkUaJ4T1oKKyQiX7nWyaTukoIlu21m06A9T2vyFd1_4UQ-8afpzmAVicktRz01j1uGp3j_DnTNQIhWXTClbImWt-oYZMeQ5pX/s1600/cycles+Peugeot+1974+%25283%2529.jpg), p. 14 PX 10 LE, p. 18 PA 60 and p. 19 PX 60, the blog's scans 7, 4 and 8, and on [PeugeotShow](https://peugeotshow.com/images/1974_4.jpg) at the same 707 px.

| Spec | Before → after | Evidence |
| --- | --- | --- |
| 7694 PX 10 LE crank | `Stronglight Competition 53, light alloy, 45/52T`, NULL → `Stronglight Competition 93, light alloy, 45/52T` → **1904** | P. 14 prints `Competition 53, lichtmetaal, 45 x 52 tands, spieloos`. The 1973 (7621) and 1975 (9481) Dutch PX 10 LE print Competition 93 in the same wording. Stronglight No. 53 **9501** (source 265) is a cottered steel 3-arm crank, contradicting alloy and cotterless. |
| 7700 PX 10 LE hubs | 3393 → NULL | `Maillard 700, speciaal gesmeed lichtmetaal`: no flange printed and none legible in the photo. The link was picked up from the 2026-10-21 override for other years. |
| 7713 PA 60 hubs | 3389 → NULL | `Normandy Luxe Competition met uitvalassen`. The p. 18 `Achternaaf met uitvalas` close-up shows a large flange with oblong cut-outs. No label colour is printed. |
| 7729 PX 60 hubs | 3389 → NULL | Same text; no flange or label visible on p. 19. |

The [axle and parts-key review](#1974-dutch-normandy-axle-and-parts-key-review--2026-12-11)
supersedes the provisional hub identification for P 10, PA 10 E and PR 10.

Checked and unchanged: the P 10 links (see the 2026-12-09 random audit) and Prestige/Criterium/Racer/Super Competition/49D/99/Lyotard 45 CA/Idéale 2001. Also unchanged: the Stronglight Competition headset 3125, Mavic Montlhéry Route 5093, and Super LJ named A500/5000. Mafac Competition stays on 825, the maintained Competition row, because the 827 early version is an undated VeloBase specimen. The Simplex Competition post, Wolber Transalpino tubulars, Super Champion and plain Mavic rims and Philippe bars stay text. The PA 10 E (7669) and PR 10 (7683) `Normandy hogeflens` links share the open P 10 hub question.

Validation: the guarded SQL affected 1 + 1 + 2 rows and its replay affected zero. Readback showed one crank spec on bike 436. The generator/live comparison matched the pre-change baseline (121 catalogues, the same 14 losses outside this catalogue). The quality report and all 14 test suites were unchanged. Scoped `PEUGEOT_NAMED_FITMENTS` entries hold the crank correction and the three NULLs. To reverse, restore the before values above and remove those entries.

## 1975 Peugeot — `1975_peugeot_spec.csv` (10 bikes, 147 specs, 50 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1975.html
  (20 PeugeotShow scans at 1600 px, "catalogues cycles peugeot 1975 (1)-(20).jpg",
  loaded 2026-10-20; the post also shows 12 sidebar images named 1.jpg-13.jpg that are
  not catalogue). Dutch "Peugeot Modellen '75", Cycles Peugeot Nederland N.V.,
  Veenendaal; unlike 1973 / 1974 there are no French pages, so the whole range has full
  specs, kg weights and frame heights; no prices printed. The blog order is shuffled
  (printed pp. 1-15 plus covers; p. 12 is a photo page). Country NL
  (`CATALOGUE_COUNTRY` `1975|peugeot`); the 1971-74 editions are FR by the user's call.
- Loaded (adult range, as 1971-74): Racing P 10 (Bocama lugs, 46/50T, f. 16-21T),
  PR 10 (Reynolds 531, Stronglight 49 D, 11 kg), PX 10 LE (9.9 kg, Super LJ, Competition 93
  crank, Maillard 700, Wolber Transalpino, Mavic Monthlery, Mafac Competition, Lyotard 45 CA);
  Cyclotouring PA 60 (Super Competition / Criterium, Dural 49D 40/50T, 13 kg) and PX 60
  (Reynolds 531, Super LJ, Competition 99, Philippe Dural, 10.7 kg); Sports PX 8, P 8 E,
  PL 8 (5-speed, rear derailleur only) and UO 8 (new: 15-speed trim bike, 36/45/52T x
  14-28T, 13.8 kg, 27 x 1 1/4). PA 60 tyre size read as 1 1/8 as in 1974 (the scan is
  ambiguous). The catalogue's "spieloos" after the chainring sizes (Dutch for play-free /
  pinless) was not carried over.
- Not loaded: NSL 22 / PNSL 22 (Nouveau Style family and folding), G 50 CD / G 50 C /
  G 46 C / G 42 / J 8 (children's and youth), PE 41 / PE 40 / PE 22 and PE 25 V / PE 25 /
  PE 46 / PE 45 (town models, the PE series is excluded as in 1971 / 1972), UE 18 loaded 2026-10-28
  (user's call: ladies' / mixte road and touring models are in scope). Ladies' 10-speed
  sports with fenders, chain guard and sports bars; printed p. 11 (blog scan (7)), Simplex Prestige, Normandy high-flange hubs,
  Mafac Racer, 40/50T x 14-28T, 16.0 kg, Schrader valves).
- Overrides: Rear Derailleurs 'simplex criterium' 4645 range 1971-74 -> 1971-75;
  Brakes 'altenburger synchron' 511 range 1970-74 -> 1970-75 (back-fills 2 specs on this
  catalogue); Cranksets 'stronglight 49 d light alloy 45 52t' and 'stronglight dural 49d
  40 50t' -> 1895 (as 1974), 'stronglight competition 93 light alloy 45 52t' -> 1904 (as the
  1973 PX 10), 'stronglight competition 99 40 50t' -> 1906 (as the 1974 PX 60); Tyres
  '27 x 1 1 4' -> null (the bare size otherwise matched 6786 Continental Cyclocross 27 x 1
  1/4 by substring, the only place it happened). The Lyotard 45 CA pedals are written as in
  1974 so the existing 3811 override applies (reflectors dropped from the text).
- Rear 'simplex prestige' -> 4583 (then dated 1971-74) and front -> 2583 (then dated 1964-75) are the
  same picks as 1974 and one year outside 4583's range.
- Left unlinked: Mafac Competition brakes (825-827 variants), bare Philippe bars, Simplex
  Competition seatpost, Maillard 700 hubs (3393 / 3394 flange not stated), Wolber
  Transalpino (1974 only in the DB's Wolber rows), generic frame / saddle / fender cells.
- Regression: every other catalogue's link count is unchanged. The comparison also showed
  two pre-existing drifts that the committed generator reproduces: 1974 Falcon generates
  27 linked against 25 in the DB, and 1990 Bianchi 189 against 191 (one-off SQL fixes the
  generator does not know about); 1984 / 1989 De Rosa are labelled "Derosa" in the file name
  but "De Rosa" in the DB, so a label-name comparison must handle that.

## 1976 Peugeot — `1976_peugeot_spec.csv` (10 bikes, 146 specs, 43 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1976.html
  (43 images, loaded 2026-10-20). Mixes two catalogues, as 1973 / 1974: the Dutch
  "Peugeot '76" (cover, pp. 2-15 and back cover, 1045 px PeugeotShow scans; plus the
  1 January 1976 Cycles Peugeot Nederland price list, dealer stamp J.W. v.d. Kieft,
  Barneveld) with full specs, kg weights and frame heights; and the French
  "Cyclotourisme et course" leaflet printed 4.76 (bikeboompeugeot.com watermark, 8
  scans: cover, PA 60 / PX 60, PY 60 P / PA 55 / PA 65, two photo pages, courses PN 10 -
  PY 10, PY 10 P with a development table, back). The other images are the poster, a
  French text page and cropped text snippets of the same leaflet. Country NL
  (`CATALOGUE_COUNTRY` `1976|peugeot`).
- Loaded (adult range, as 1971-75): Racing P 10 (40/50T, f. 14-21T, 11.5 kg), PR 10
  (Reynolds 531, Stronglight 49 D 42/52T, 11 kg), PY 10 (new: made-to-measure 12-speed
  "course professionnel", f. 2,090; the Dutch back cover is prose only, so its components
  come from the French leaflet's PY 10 P: Simplex Super LJ, Mafac 2000, Stronglight dural
  38-54T, Maillard 700 pedals, Ideale 2002 or leather, Simplex dural seatpost, 6-speed
  13-28T); Cyclotouring PA 60 and PX 60 (Ideale 80, Super Competition front, Criterium
  rear, 40/50T x 14-26T); Sports PX 8, P 8 E (40/50T, 14-26T), PL 8 (5-speed), UO 8.
- Not loaded: NSL 22 / PNSL 22; G 42 / G 46 C / G 50 C / G 50 CD / J 8 (children's);
  PE 40 / PE 41 / PE 25 / PE 45 / PE 46 (town); UE 18 loaded 2026-10-28 (as 1975; printed
  p. 11, blog scan "catalogues cycles peugeot 1976 (11)"; colours blue / white from the 1 January
  1976 price list, spec unchanged: Simplex Prestige, 40/50T x 14-28T, Normandy high-flange,
  Mafac Racer, 16 kg); the French-only PN 10, PA 10 L, PR 10 L, PX 10 L, PY 60 P, PA 55,
  PA 65 (blurbs that duplicate the Dutch names or are ladies' models).
- Overrides: Front 'simplex super competition' 8794 range -> 1971-76; Rear 'simplex
  criterium' 4645 -> 1971-76; Brakes 'altenburger synchron' 511 -> 1970-76; Cranksets
  'stronglight 49 d light alloy 42 52t' -> 1895; Saddles 'ideale 2002 or treated leather'
  -> null (either / or, as the 1973 PX 10 saddle); Brakes 'mafac 2000 anodised' -> 836 MAFAC
  2000 later version (1970-79; 835 and 837 are 1970-only variants).
- Left unlinked: Simplex Competition and Simplex dural seatposts, Maillard 700 pedals
  (four colour variants), Philippe Dural bars, generic frame / saddle / fender cells.
- Regression: all 46 other catalogues' link counts unchanged (Falcon 1974 and Bianchi 1990
  drift as noted under 1975).

### 1975–76 Dutch hub review — 2026-12-11

**Applied and validated on user approval.** Cleared the five component IDs
below. Live readback confirmed the spec values, labels and sources were
preserved. The scoped generator entries cover only these Dutch builds.

| Spec | Previous component ID | Catalogue evidence |
| --- | --- | --- |
| **9487**, 1975 PX 10 LE | **3393** | [Dutch p. 15, detail 1](https://peugeotshow.com/1975nl/1975nl_15.jpg) names the Maillard 700. The close-up shows the rear derailleur and freewheel, with the hub largely hidden behind the cluster. The front-hub flange is outside the detail photos. The [dated Dutch poster's racing panel](https://www.bikeboompeugeot.com/Brochures%20Netherlands/Peugeot%201975%20Nederland%20Brochure/Peugeot%201975%20Nederland%20Brochure%20Koers.jpg) also names the 700 without a flange specification. Both large-flange 3393 and low-flange 3394 remain candidates. |
| **9500**, 1975 PA 60 | **3389** | [Dutch p. 13](https://peugeotshow.com/1975nl/1975nl_13.jpg) names Normandy Luxe Competition with quick releases. The front flange appears large and cut out, but the rear shell is obscured and no label colour is legible. The [dated Dutch poster's Gentlemen panel](https://www.bikeboompeugeot.com/Brochures%20Netherlands/Peugeot%201975%20Nederland%20Brochure/Peugeot%201975%20Nederland%20Brochure%20Cyclotoerisme%20Gentleman.jpg) explicitly describes large-flange Normandy hubs for the PA 60. |
| **9518**, 1975 PX 60 | **3389** | [Dutch p. 13](https://peugeotshow.com/1975nl/1975nl_13.jpg) identifies the PX 60 as the cover bike and inherits the PA 60's hub specification. The [front cover](https://peugeotshow.com/1975nl/1975nl_01.jpg) clearly shows a large front flange with cut-outs, ruling out low-flange 3389. The [back cover](https://peugeotshow.com/1975nl/1975nl_16.jpg) hides the rear shell behind the cluster. No legible label establishes red-label 3384. |
| **9631 / 9649**, 1976 PA 60 / PX 60 | **3389** | [Dutch p. 3](https://peugeotshow.com/1976nl/1976nl_03.jpg) names Normandy Luxe Competition with quick releases on the PA 60 and carries the hub spec over to the unpictured PX 60. The PA 60 portrait suggests a large front flange but gives no reliable shell marking or rear flange. The [French Gentlemen leaflet, PDF pp. 3–4](https://www.bikecatalogs.com/download/5318#page=3) specifies large-flange 36-hole Luxe Compétition for the PA 60 and lists wheel refinements for the PX 60. Its French build details, including the PX 60's 12.5 kg weight versus the Dutch 10.7 kg, preclude using it to assign a Dutch hub variant. |

Source 236 covers bikes 530–532 and source 237 covers bikes 540–541. To
reverse, restore the IDs in the table under the same spec, bike, label,
source and wording guards with a NULL link, and remove the three scoped
generator entries. The guarded update affected five rows and zero on
replay. The generator/live comparison matched the baseline across 121
catalogues and 25,397 specs, including the same 14 pre-existing Huret
differences. The live integrity report found zero errors and all 14 test
files passed.

## 1977 Peugeot (DE) — `1977_peugeot_de_spec.csv` (12 bikes, 230 specs, 90 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1977.html (43
  images, loaded 2026-10-20). The post holds three catalogues: (1) the German-market
  "Peugeot Rennräder" (cover B. Thevenet, Tour winner '75 and '77, and Gregor Braun, 1976
  Sportler des Jahres; 8 pages at 740 px) with full component specs for the racing and
  training range, which is what was loaded; (2) the French home-market "Présence" brochure
  (bikeboompeugeot.com, ~25 images: PRN 10 with Michelin Elan TS, tourisme / randonneur /
  gentlemen / ladies / course one-line blurbs, PY 10 and PY 10 P with specs, PY 60 P, the
  French back page) which was NOT loaded (blurbs only; the only specs duplicate the German
  PY 10/CP); (3) the French "Tarif Bicyclettes" no. 327, 1 September 1977 (price list with
  colour codes: P 10 853 F, PR 10 L 1,345 F, PX 10 L 2,119 F, PY 10 C 2,907 F, PY 60 P
  3,714 F, ...), not loaded. Country DE through the filename token, label "1977 Peugeot
  (DE) catalogue" (the 1977 French brochure, if ever loaded, takes plain `1977_peugeot_spec.csv`
  with an `FR` entry in `CATALOGUE_COUNTRY`).
- Loaded (racing and training, as the German names give them): PY 10/CP "Prestige Peugeot"
  (12-speed, Reynolds 531 5/10, Simplex LJ 4000 CP / SLJA 522, Stronglight 105 Bis, D6
  titanium headset, Maillard 700 6-speed, 9-9.5 kg), PX 10/LE and PXN 10/E (Reynolds 531
  7/10, LJ 1000 T, Lyotard 45 CA, 10 kg), PS 10/E and PSN 10/E (Super Luxe, 3 x Reynolds, SX
  410 T, 10.5 kg), PR 10/LE (Luxe), PA 10/LE (Peugeot Allege, SX 810 T, Mafac-S), PN 10/LE
  (Mixed cranks, SX 100 T, PIVO stem), PRN 10/E and PRN 13/E (15-speed, 32/42/52T),
  PR 60/L (Gentlemen Cyclotouring, Bluemels mudguards and rack). The N / E variants carry
  the parent spec with 700C training rims (Rigida or Mavic) and Michelin Elan TS 700 x 25.
  A new Stem column was used (the earlier Peugeot CSVs had none).
- PR 65 loaded 2026-10-28 (ladies' 10-speed, Reynolds double-tube / mixte frame, 38/48T, fenders and
  rack; the page says "Ausstattung wie PR 60/L, jedoch:", so the row copies the PR 60/L and
  applies the frame, crank, 14-17-20-23-26T freewheel, sizes, colours and weight; pp. 36 of the scans, 53 and 57 cm, 11.5 kg, silver,
  bronze, matt black); the Radtouristik models mentioned on the PR 10/LE page (PX 8/E-D/SP,
  P 60, P 60/L, PA 55, P 65, P 65/L) which are in a separate German brochure not on the post.
- Overrides: Rear 'simplex lj 4000 cp' -> 4602 (1975-77), 'simplex lj 1000 t' -> 4600,
  'simplex sx 810 t' -> 4617 (DB title "SX810 T" has no space so the matcher misses it);
  Front 'simplex slja 522' -> 7283 (SLJ A522, dated 1978-84, one year early, the only row);
  Headsets 'stronglight d 6 titanium' -> 3116; Brakes 'mafac racer with course levers' -> 838;
  Pedals 'lyotard 45 ca dural with christophe toe clips and lapize toe straps' -> 3811;
  null: Pedals 'lyotard 36 rcm ...' (the matcher found the 1950-70 "Lyotard 36" row, a
  different model and era), Rims 'mavic sport or pellet record light alloy', Tyres
  'peugeot professionnel or clement criterium tubulars' (either / or).
- CSV edits: the PX 10/LE and PXN 10/E either/or freewheel ("Maillard Normandy ... or Cyclo
  Competition ...") was split so only the Maillard text is the Freewheel value and the Cyclo
  Competition alternative sits in Extras (otherwise it linked to 2086 Cyclo Competition).
- Left unlinked: Mafac Competition (825-827 variants), Stronglight 49 / TS / 105 cranks (no
  matching rows), Philippe Professionnel bars and Philippe-Peugeot stem, Maillard 700 and
  Normandy hubs and freewheels, Laprade 505 / San Marco / Simplex SLJ 4164 seatposts,
  Gourgaud Lightrace headset, Mavic Monthlery or Pellet Super Champion rims, Peugeot
  Trophy / Route tyres.
- Regression: all 47 other catalogues' link counts unchanged (Falcon 1974 and Bianchi 1990
  drift as noted under 1975).

## 1978 Peugeot — `1978_peugeot_spec.csv` (13 bikes, 236 specs, 120 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1978.html (54
  images, loaded 2026-10-20). Three catalogues on one post: (1) the Dutch "Peugeot '78"
  (Cycles Peugeot Nederland; cover "Perfectie op Maat sinds 1882", frame geometry diagram,
  16 spreads of prose specs with component weights in grams, and a comparison table for the
  Race / Gentleman / Lady range) which was loaded; (2) the French "Cycles Peugeot 78" (23
  pages of blurbs for PY 10 C / CP, PX 10 L, PS 10, PR 10 L, PA 10 L, P 10, PN 10 L), not
  loaded; (3) the French "Cycles Peugeot 1978" brochure (cover, PX 8 L "La Balade", mopeds
  such as the 103 SVL, ...), not loaded. Country NL (`CATALOGUE_COUNTRY` `1978|peugeot`).
- Loaded: Racing PA 10 LE / PAN 10 LE (Peugeot Allege 10/10, SX 810 T, Mafac-S, 10.8 kg),
  PS 10 / PSN 10 (Reynolds 531, 49D, SX 410 T, 10.6 kg), PR 10 LE / PRN 10 E (10.7 kg), PX 10
  LE (SLJ A502 / LJ 4000 CP, Maillard 700, Lyotard 65, Simplex SLJ 4160, 10.2 kg), PY 10 EC
  (12-speed, 105 Bis, Laprade 505, S5 headset, 10.1 kg), PY 10 CP (hand-built, Thevenet's
  bike, Reynolds 5/10, Laprade 606, titanium D6, 9.0 kg); Cyclotouring PA 60 (13 kg) and PR 60
  Gentleman (12.9 kg, Bluemels); Tandem TM 8 (mixed, Mafac Cyclo-Tandem, 49D, rear hub drum
  brake). The N / E variants (PAN, PSN, PRN) carry the parent spec with Mavic Module E rims
  and Michelin Elan / Elan TS clinchers. Component weights are summarised under "Weights:" in
  Extras so the component cells stay clean (the first draft had them inline and only 17 of
  218 specs linked; the verbose draft is in the scratchpad as 1978_peugeot_spec.verbose.csv).
- PR 65 Lady loaded 2026-10-28 (ladies' semi-racer, mixte, Reynolds 531 7/10, 38/48T x 14-28T,
  Simplex LJA302 / SX 410 T, Mavic Module E, Michelin Elan 1 1/16, Bluemels, rack; blog scan
  "cycles peugeot 1978 catalogues labibleduvelo (10)"; the
  [quick-release hub review](#peugeot-quick-release-hubs-linked-to-3391--2026-12-11)
  superseded the original hub link). Not loaded: the French-only P 10, PN 10 L, PX 10 L, PY 10 C
  (blurbs; the Dutch PX 10 LE and PY 10 EC cover them), PX 8 L and the mopeds.
- Overrides: Front 'simplex slja 502' -> 7281 (1978-81); Rear 'simplex lj 4000 cp' range
  extended with 1978-84 -> 4603; Seat Posts 'laprade 505' -> 5815, 'laprade 606' -> 5816 (both
  1970-79), 'simplex slj 4160' -> 7340 (1978); Hubs 'maillard 700 dural high flange simplex
  quick release' -> 3393 and '... low flange ...' -> 3394 (Professional large / low flange);
  Headsets 'stronglight d6 titanium' -> 3116, 'stronglight v4 competition' -> 3125; Cranksets
  'stronglight 49d 42 52t' -> 1895 (as 1973-77; the DB has no 1970s 49D row); Tyres 'michelin
  elan ts 28 x 1 1/16' -> 8789 (the Elan TS row is dated 1979, one year after this catalogue;
  a judgement); Rims 'rigida chrolux' ranged 1960-70 -> 5158 so the 1978 TM 8 stays unlinked.
- Left unlinked: Mafac Competition (825-827 variants), Mavic Module E (1975 rows only),
  Peugeot Route / Trophy / Professionnel tubulars, Philippe Professionnel and Atax bars,
  Gauthier Rilsan and San Marco saddles, Record du Monde and Pellet rims, Normandy
  Competition hubs, generic cells.
- Regression: all 48 other catalogues' link counts unchanged (Falcon 1974 and Bianchi 1990
  drift as noted under 1975).

## 1980 Peugeot — `1980_peugeot_spec.csv` (FR, data_source 249: 31 bikes, 476 specs, 94 linked) and `1980_peugeot_nl_spec.csv` (NL, data_source 250: 9 bikes, 175 specs, 69 linked)

- Sedis follow-up2026-11-21, applied and validated: duplicate1402 merged
  into8765, including the explicitly named1980–89 Peugeot fitments below.
  Four1980 NL treatment-only specs10547/13376/13396/13414 are now NULL;
  Delta treatment and fitted length do not identify Sedisport. This supersedes
  earlier1402 links in these historical ingestion notes; no dates, source
  attributions or CSV values changed.
  [Original pages, exact reconciliation and validation](../../../ingest-component-catalog/references/known-catalogs/sedis.md#sedisport-duplicate-and-fitment-reconciliation--2026-11-21-applied-and-validated).

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1980.html (63 images, loaded
  2026-10-22). Three catalogues on the post: (1) the Dutch "Peugeotboek voor totale fietsrecreatie,
  Kollektie 1980" (Cycles Peugeot Nederland b.v., Veenendaal; 38 PeugeotShow scans 840x1200 named
  "catalogues cycles peugeot 1980 labibleduvelo (N).jpg"; pp. 12 (PX 8 M) and 36 are not on the blog);
  (2) the French "Les vélos sport et course, Cycles Peugeot 1980" leaflet (AnyConv.com__1-16.jpg,
  bikeboompeugeot.com, 1000 px landscape panels) with full component specs, unlike the 1973-78 French
  blurbs; (3) "Les vélos enfants et juniors 1980" (AnyConv.com__17-26.jpg), children's, not loaded.
  FR is the plain file (`CATALOGUE_COUNTRY` `1980|peugeot`), NL uses the `_nl` filename token.
- FR loaded: Course PRO 10 (made to measure, Reynolds 5/10, all Spidel, options list in Extras), PY 10 S,
  PX 10 S, PV 10, PK 10, PKN 10, PKN 13, PF 10, PFN 10, PBN 10, PH 10, H 10 Helium; Cyclotourisme PF 60,
  P60M; Sport PX 8 M, PL 8 M-5v, PL 8 M, PH 8 M-5v, PH 8 M, H 8 Helium; Randonneurs PX 50 M, PL 50 M-5v,
  PL 50 M, PH 50 M; tandems TH 8, TM 8. No colours, weights or prices printed. "Même modèle" rows carry
  the parent spec.
- NL loaded: supersport PL 8 M; racing PBN 10, PFN 10, PKN 10, PVN 10, PY 10 LC (Spidel parts), with kg
  weights and colours. PBN 10 / PFN 10 exist in both editions as separate bikes.
- Ladies' / mixte models loaded 2026-10-28 (held out 2026-10-22, in scope since the 2026-10-28 rule):
  FR p. 11 panel: PF 65 "Lady" (Vitus 172, 18-speed triple) and P65M (mixte, SA 12 / SX 810 T, Helvetia
  bar); FR "Sport dames" panel: PX 18 M, PL 18 M, PH 18 M (mixte, Helvetia bars, fenders, rack; ladies'
  versions of the Sport PX 8 M / PL 8 M / PH 8 M); NL p. 7: PX 18 MC (race bar) and PX 18 M (430 mm Atax
  Helvetia bar -> 8502, new override); NL p. 8: PK 65 lady, one bike for the PK65C race / PK65T touring
  versions (bar and levers recorded as either/or, so unlinked). 8 bikes, 134 specs, 24 linked.
- Not loaded: NL PXN 10
  (prose only: 9.9 kg, full Reynolds 531 7/10, pearl white). Town: PE 46 M, PH 41 M, PX 41 M, the
  semi-sport VL 25 M / VL 22 M range. CPX 100-400 BMX; the Super Competition frameset (p. 27).
- Transcription: PVN 10 brakes printed "Mafac 605 side-pull" but the photo shows a Weinmann 605 caliper;
  stored as Weinmann 605, the misprint noted in Extras. PY 10 LC "Mafac side-pull LS2" stored as Spidel
  LS2 ("all parts Spidel"). PL 8 M rear derailleur was read as unnamed; superseded 2026-12-06, see the
  1980 Dutch PL 8 M derailleur line section. PRO 10 Extras shortened under 255.
- Overrides: fronts SJA 102 -> 2573, SJA 103 / "SJ 103" -> 2574, SXA22 -> 2577, Spidel SLJ A522 -> 7283;
  rears Spidel SLJ 5500 CP -> 7309, SX410T -> 4621, SX810T -> 4617, SX 410 GT SP -> 4620; brakes Spidel
  LS2 -> 834 MAFAC LS2, NL Weinmann 605 -> 1133, Weinmann 506 -> 7764, Mafac Competition anodised -> 825;
  Spidel D8 headset -> 3117 (row 1981-83); cranks NL Stronglight 104 -> 1878 (Peugeot logo, 1980; the
  matcher found the 1982 row 8811), 104 Bis -> 1879, 105 Bis -> 1880; bars Atax Franco Italia -> 2897,
  Atax race bend -> 2901; levers drilled Mafac Promotion -> 347 Perfo, Mafac Dural Course -> 357; pedals
  Lyotard 136 race -> 3801, Spidel 700 dural cage -> 3833, Lyotard 36 RCM -> null (as 1977); seatpost
  Simplex SJ4164 -> 5905 Spidel SLJ 4164; Sedissport 108 -> 1402; freewheels Maillard Normandy 5-speed
  -> 8125 (ranged 1979-82), Maillard 700 6-speed -> 2123; hubs NL plain Maillard Normandy Simplex SX ->
  8137 small flange Q/R (flange not stated, photos look small flange: a judgement), Normandy Competition
  -> 3389; tyres '650' -> null (matched Wolber 22 Racing Team 650), Elan TS folding -> 8789; rims 'mavic
  module e' range widened 1975-78 -> 1975-84 (row dates), Module E drilled -> 5087, Super Champion dural
  -> 5176.
- Left unlinked: Peugeot Trophy hubs and tubulars, Gallet 31 / 33 and San Marco luxe saddles, Laprade SR
  seatposts, Nervar 5570 crank, Rigida Chrolux (ranged to 1960-70), Mafac Course 2000 and plain Promotion
  levers, Maillard 700 hubs and pedals, Maillard Normandy 6-speed and wing-nut hubs, generic French cells.
- Regression: all 49 other catalogues' link counts unchanged.

### 1980 French PX 10 S handlebar — 2026-12-19

The PX 10 S column specifies “Guidon course Atax, cintre dural” and then describes the forged, anodised stem and recessed expander. Those latter details describe the stem. Neither the text nor its brake photograph identifies the handlebar bend. The nearby bicycle portraits are captioned PY 10 S and PV 10. [PX 10 S equipment sheet](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201980%20France%20Brochures/Peugeot_1980_French_Sport_Course_Brochure_PXPVPKText_BikeBoomPeugeot.JPG) · [1980 French brochure index and portraits](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201980%20France%20Brochures/Peugeot%201980%20France%20Brochures.htm).

The [Peugeot spare-parts index, p. 3](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201974/Peugeot%201974%20Master%20Catalog%20Ed.%202-6/Peugeot%20Pieces%20Detachees%20Bicyclettes%20Editions%20Tables%20Des%20Matieres%20Spreadsheet.pdf#page=3) lists PX 10 and PX 10 L without a PX 10 S entry. The [Philippe catalogue review](../../../ingest-component-catalog/references/known-catalogs/atax.md) distinguishes the Franco Belge 354 and Franco Italia 352. It gives no Peugeot fitment. A [FrenchWheels specimen](https://www.frenchwheels.com/shop/velos-de-course/velos-de-course-peugeot/velo-de-course-peugeot-px10s-nacre/) describes a Professionnel bar, but also lists a Spidel crank and Maillard 700 hubs where Peugeot prints Stronglight 106 and Peugeot Trophy. That listing cannot identify the original bar on the catalogue build.

Restored spec 10195 on bike 571 (source 249) from `Atax Philippe Franco Belge 354 course dural` (2901) to the CSV wording `Atax course dural`. Live readback confirmed one handlebar spec with that wording and a NULL component link. The approved update affected one row and zero on rerun. Across 25,944 specs in 127 catalogues, the generator comparison reproduced the 14 pre-existing differences.

## 1981 Peugeot — `1981_peugeot_spec.csv` (FR, data_source 251: 29 bikes, 428 specs, 69 linked) and `1981_peugeot_ch_spec.csv` (CH, data_source 252: 1 bike, 15 specs, 1 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1981.html (38 images named
  1.jpg-37.jpg and 1981_1.jpg, loaded 2026-10-22). Images 1-15: French "Les vélos sport et course,
  Peugeot 1981" leaflet (bikeboompeugeot.com, dealer stamp Ets Bulle, Dole), with per-model frame text
  (p. 5, plus "common to PRO 10 .. PFN 13": biconical seat stays, Simplex dropouts with screw stops,
  brazed guides / bosses / chain rest, Sedisport chain and 6-speed freewheel, dural rims and pedals) and a
  "Tableau récapitulatif" for the racing range (image 7: cranks, derailleurs, brakes, wheels, bars,
  saddle and post, gearing). 16-31: "Les vélos ville et campagne" and the children's range; 32-37 CPX and
  "Vélos cross" leaflet; none loaded. Image 38: Swiss German one-page "Rennvelos für höchste Ansprüche"
  (Cycles Peugeot DCF-DAC 02.81, printer Schraag, Valdoie): PY 10 S "Professionnel", pearl white, Fr.
  1680, 52-62 cm; loaded as CH at the user's call.
- FR loaded: racing PRO 10, PY 10 S, PX 10 S, PSV 10 (new: Super Vitus), PKN 10, PK 10, PFN 13, PFN 10,
  PF 10, PBN 10, PH 10; cyclotouring PF 60, P 60 M; sports PX 8 M, PL 8 M, PH 8 S, PH 8 M, PH 8 M 5V;
  randonneur PX 50 S, PL 50 M, PH 50 M; tandems TH 8, TM 8. Maillard Helicomatic rear hubs on PKN 10, PK 10,
  PSV 10, PF 10, PFN 10, PFN 13, PBN 10 (image 8).
- Ladies' / mixte loaded 2026-10-28 (as 1980): PH 15 (image 5 text, image 6 photo: ladies' racer, lugless,
  48 x 38T, Weinmann side-pull); "Sport dames" panel (image 12) PF 65 ("torpille" Vitus 172, triple),
  P 65 M, PX 18 M, PL 18 M, PH 18 M (mixte, Helvetia bars). 6 bikes, 79 specs, 6 linked (the leaflet
  names brands only); new Handlebars override bare 'helvetia' -> 8502 (1979-82).
- Not loaded: town (PX 40 M,
  PH 40 M, PH 22 M, PX 45 M, PH 45 M, PH 25 M, NS 640 / 622 / 540 / 522 ...), children's (M 23 S, Baby,
  CPX 12, CP 14, NJ, NC, RML, J 8 GL, J 8 GL 5, C 50 MDL ... C 32 C), CPX BMX.
- Overrides: Rear 'simplex s 061' -> 4616 Simplex S061 T (1981-90); Cranksets 'stronglight 104 bis 52 x
  42t' -> 1879; Headsets 'spidel d 8' -> 3117 (as 1980); Handlebars 'steel' -> null (PL 50 M matched Nitto
  B125, Steel). Matcher: Helicomatic -> 3387 (dated 1980), Stronglight 99 -> 1906, Weinmann 506 / 605,
  Spidel LS2 -> 834 via the 1980 overrides.
- Left unlinked: "Ensemble SLJ" derailleurs on PRO 10 / PY 10 S (no model numbers), bare Simplex SJA / SX,
  Atom 450 pedals (450RA / 450RN rows), Spidel 700 and Maillard 700 pedals, Maillard Trophy hubs, Gallet
  or San Marco saddles, the Swiss PY 10 S generic cells (Simplex Spidel, Spidel Competition side-pull,
  Super Competition tubulars).
- Regression: all 51 other catalogues' link counts unchanged.

## 1982 Peugeot — `1982_peugeot_spec.csv` (FR, data_source 253: 29 bikes, 471 specs, 100 linked) and `1982_peugeot_nl_spec.csv` (NL, data_source 254: 16 bikes, 277 specs, 101 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1982.html (59 images, loaded
  2026-10-22). Images 1-4: French "Gamme Plus" price flyer (prices at 1/3/82; Z 40, Z 45, Z 10 790 F,
  Z 8 870 F, Z 18; one-liners, not loaded at the user's call). Images 5-28: French "Peugeot 1982. Une
  bonne odeur de vélo." (bikeboompeugeot.com; image N = printed page N-4): sport et course pp. 3-8, ville
  et tourisme 9-11, cross 15-17, enfant 18-21, "Tableau récapitulatif des modèles course" pp. 22-23 (frame,
  fork, headset, crank, pedals, freewheel / wheels, Simplex derailleurs, saddle and post, bars, brakes,
  accessories for all 13 racing models). Images 29-59: Dutch "Peugeotboek voor totale fietsrecreatie,
  kollektie 1982" (PeugeotShow; image N = page N-28; Peugeot centenary "Eeuwfeest 100").
- PY 10 S bar / stem (2026-10-28): the summary table prints "CFC 80" on the bar line; stored as bar
  "Atax, anodised silver", stem "Atax CFC 80" (8512, as the PX 10 DU), misprint noted in Extras.
- FR loaded: racing PRO 10, PY 10 S, PX 10 DU (new: Vitus 979 Duralinox frame and fork), PX 10 S, PSV 10 S
  (Super Vitus 980), PF 10 S, PFN 10 S, PFN 13, PF 10, PFN 10, PBN 10 S, PH 10 S, P 10; cyclotouring PF 60;
  sports PX 8 S, PH 8 S, PH 8 M, PH 8M 5V, P 8; randonneur PX 50 S, PL 50 M, PH 50 M; tandems TM 8, TH 8.
  Racing rows = p. 4 common features + frame text + table row.
- NL loaded: semi-race PX 8 M (15.0 kg, 54-66 cm), PL 8 M; race PH 12 (new aerodynamic: Sakae Custom, SX
  660 / SJA 222 CX, CLB Competition, Ofmega pedals, Mavic Module E, 10.8 kg), PBN 10, PFN 10, PKN 10, PVN
  10, PXN 10 (full spec this year, 9.9 kg); lugless ("Peugeot Specials '82") H 10, PH 10, PH 10 S
  (Helicomatic), PH 8 M.
- Ladies' / mixte loaded 2026-10-28 (as 1980-81): FR p. 6 PH 15 (lugless 3-tube ladies' racer), p. 7 PX 18 S,
  PH 18 S, P 18 (mixte, Helvetia bars; P 18 names no derailleur, 5-speed like the P 8), p. 8 PF 65 ("torpille"
  Vitus 172); NL p. 6 PX 18 MC / PX 18 M (mixte PX 8 M; race bar or 430 mm Atax Helvetia), p. 19 PH 18 MC
  (mixte lugless PH 8 M), p. 20 PH 15 (spaced twin-tube ladies' racer, a different bike from the FR PH 15).
  9 bikes, 135 specs, 21 linked; new override 'dural helvetia type' -> 8502. "Simplex Prestige" fronts on the
  1982 NL bikes link provisionally to 2583 through an unranged override. See the
  [later catalogue comparison](#dutch-prestige-front-derailleur-comparison--2026-12-06).
- Not loaded: Town FR VX 45 MF, VX 40 MF, VL 25 M / VL 45 M / VL 40 M, PRP 20 M, PNS 55 S, NS 640 / NS 540, PX
  45 S, PH 45 M, PH 35 S, P 25, PH 40 M, PH 22 M; NL PH 46 M, PH 41 M, PX 18 MF, PX 41 MF (also the
  lugless PH 41 M / PH 46 M) and the "Tradition" sport range (pp. 8-11). Cross, children's, BMX, clothing.
- Transcription: NL PVN 10 / PXN 10 brakes printed "Mafac 605" again; no close-up this year, so stored as
  "605 side-pull" (unlinked) with the misprint noted. FR PY 10 S headset "Spidel 57" read as S7 and "SLJ
  550 CP" as the SLJ 5500 CP.
- Overrides: Rear S061 TSP -> 4616, SX 610 T / TSP -> 4631, SX 810 TSP and "810T" -> 4617, S001T -> 4647,
  Spidel SLJ 550 CP -> 7309; 'simplex prestige' rear ranged to <= 1979 (4583 is 1971-74; the NL PL 8 M
  stays unlinked). Front SJA 222 -> 2575, SJA 223 -> 2576, SJA 222 CX -> 2575, Spidel SLJA 422 -> 7263.
  Brakes Spidel LSX -> 823 MAFAC LSX, Weinmann 500 -> 8636 base row, bare Weinmann 605 -> 8642 (1978-84),
  Carrera 400 -> 1168; levers Weinmann 144-1 -> 7769, Carrera 400 -> 493 (No. 185). Cranks Spidel 107 ->
  1883 Stronglight 107; 'stronglight 104 anodised 45 x 52t 170 mm' ranged 1980-81 -> 1878, 1982 -> 8811.
  Headset 'spidel 57' -> 3123. Freewheels '600 sh 13 21' / '14 24' -> 8131 (600 SH 6-speed compact),
  '5 speed' -> null (matched Shimano F200). Handlebars 'race' -> null (matched Modolo Q-Race). Hubs
  'normandy luxe competition' was already a 1974 Motobecane override (3388) further down the Hubs block;
  a second copy of the key silently replaced it, so the two were merged into one ranged entry (to 1979
  -> 3388, from 1980 -> 3389 red label).
- CLB Competition (2026-10-28): the NL PH 12 "CLB Competition aerodynamic" had been linked to 608 (1950-70) by a
  substring match; cleared, and 'clb competition' ranged to <= 1979 / 'clb competition aerodynamic' -> null.
- Pedal follow-up, 2026-11-22: p. 22 names Spidel 700 RA for PRO 10 and PY 10 S.
  Live specs **11032/11053** link to **12238** after the [Maillard maker reconciliation](../../../ingest-component-catalog/references/known-catalogs/maillard.md#applied-1982-reconciliation--2026-11-22).
- Left unlinked: Atom 500 RA, Sakae SP 150, Lyotard 77R pedals; Lightrace headsets; Reydel
  Profil, Selle Italia CX, Royal 463/2 saddles; Solida 5270A, Sakae Custom cranks; Maillard Helicomatic
  and 6-speed Normandy freewheels; Maillard 700 SH hubs; CLB
  Competition (1950-70 rows), Ofmega pedals; Mafac Promotion levers (variants).
- Regression: all 53 other catalogues' link counts unchanged. A duplicate-key scan of COMPONENT_OVERRIDES
  found three older duplicates, left alone: Shifters 'suntour accushift plus x press' and 'suntour superbe
  pro', Pedals 'sr sp12 platform alloy'.

- SX660 follow-through verified 2026-11-17: 1982 NL PH12 rear spec 11465
  links to 4649, now `Simplex SX660, Super LJ`. Its photographed outer link
  carries SX 660; the earlier missing/undated-row hold above is superseded.
  See the [Simplex marking review](../../../ingest-component-catalog/references/known-catalogs/simplex.md#sx660-manufacturer-marking-review--2026-11-17-applied-and-validated).

## 1983 Peugeot — `1983_peugeot_spec.csv` (CA, data_source 255: 11 bikes, 133 specs, 43 linked) and `1983_peugeot_nl_spec.csv` (NL, data_source 256: 21 bikes, 182 specs, 25 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1983.html (33 PeugeotShow scans,
  loaded 2026-10-22). Images 1-10: bilingual English / French "Peugeot - Pleasure that lasts / Un plaisir
  qui dure", Velo Sport (1982) Inc., St-Georges-de-Beauce, Québec ("Made in Canada"; Peugeot under licence),
  one model per half page with a full component list and catalogue number (no. 401-490). Country CA, plain
  file name. Images 11-33: Dutch "Frans en vrij fietsen met Peugeot, kollektie 1983" (pp. 1-24): prose blurbs
  plus a small per-model table (frame sizes, colour, weight, freewheel, crankset); much thinner than the
  1980-82 Peugeotboek, loaded at the user's call because it is the only 1983 source for PY 10 FC, PSVN 10,
  PX 10 Du and P 12 E.
- CA loaded: PY 14 Professionnel (no. 448, 14-speed, Stronglight 107, SLJ 5500), PX 14 Super Competition
  (442), PB 12 Course (433, Reynolds 501), PK 12 Competition (437), PH 9 Challenge (429, Carbolite lugless),
  UO 12 Sprint (427), UO 9 Super Sport (408), UO 5 Club (401, Huret), PA 60 Nomade (474, 18-speed touring).
- NL loaded: semi-race PH 8 (lugless, Technyl chainrings), PL 8 M, PX 8 M; race P 10 S (new), H 10, P 12 E
  (new aerodynamic), PH 12, PBN 10, PKN 10, PFN 10, PSVN 10 (new, Super Vitus 980, Helicomatic, 9.9 kg), PVN
  10, PXN 10, PX 10 Du (new, Vitus Duralinox 979, 8.6 kg, to order), PY 10 FC (new, carbon fibre main tubes
  with Duralinox stays / fork / head tube, Stronglight 107 Ti, Ofmega Sintesi, Sedis Nickelée, 7.6 kg).
- Loaded 2026-10-28 (ladies' / mixte now in scope): CA PBL 12 Course (no. 434, staggered 54 cm ladies' PB 12,
  image 3) and UO 16C Sport (no. 405, 103 mixte, image 6); NL p. 9 PH 18 SC and the men's PH 8 S (missed by
  the first pass, on no list), p. 10 PH 18 C (mixte PH 8; the photo shows a raised sport bar), p. 11 PX 18 M
  (demi-course) / PX 18 MC (race bend), p. 15 PH 15 (spaced parallel-tube ladies' racer). 8 bikes, 80 specs,
  7 linked (the Dutch book prints prose and a small table only).
- Not loaded: CA UE 19 (mixte UE 6: flat bars; a ladies' / mixte model loads when its men's version is
  loaded, and the UE 6 isn't), C 46 Sprint Junior (24 in), VX 40 Classique (Sturmey 3-speed), TX 30
  Tourisme and UE 6 Sport (flat bars). NL the Tradition V 40/45 FC-RVS, VL 40/45 FC, V 22/25 M and PH 46 M / PH 41 M (town), CPX BMX.
- Overrides: Canadian derailleur suffixes read as the standard models: Rear 'simplex slj 5500 cp sp' ->
  7309, 'lj 4000 cp sp' -> 4603 (version 2, 1978-84), 'lj 1000 cp sp' -> 4646 (row 1975-81), 'sx 810 t p'
  -> 4617 (row 1977-81), 'sx 410 gt p' -> 4620; Front 'simplex sja 422' -> 7263 SLJ A422, 'sx a 32' ->
  2578 (row 1984-89, the only one), 'sx a 52' -> 2580; Brakes Weinmann 506 QR -> 7764, 605 QR -> 8642;
  Pedals 'lyotard 136r with reflectors' -> 12956 (supersedes 3801 in the [136R review](../../../ingest-component-catalog/references/known-catalogs/lyotard.md#remaining-peugeot-type-1-links-and-1979-motobécane-fitments--2026-12-06)); Cranksets Stronglight 104 bis (CA and NL wordings) -> 1879.
- Left unlinked: Maillard 700 / Trophy / alloy hubs, Professional 225 g and Challenge tubulars, Maillard 700
  7-speed freewheels, Huret Club (rows end 1980; 1984 Sachs Huret), Stronglight / Solida 5470 cranks,
  Maillard 700RN and 600 pedals, Lyotard 77R, Sedis Nickelée, CLB aero brakes, generic Dutch cells.
- Regression: all 55 other catalogues' link counts unchanged.

## 1984 Peugeot — `1984_peugeot_spec.csv` (FR, data_source 257: 32 bikes, 492 specs, 88 linked) and `1984_peugeot_gb_spec.csv` (GB, data_source 258: 11 bikes, 200 specs, 45 linked)

- Stronglight99 identity review,2026-11-21: factoryp.10 confirms plain slotted
  rings on PCA10/PCA15, supporting retained links12161/13761→1906. No date or
  DB change for those two bikes. After approval, separate1988 TM9G tandem16983
  changed1906→12225 Serie Tandem99, with existing component dates unchanged;
  see the [validated manufacturer and fitment comparison](../../../ingest-component-catalog/references/known-catalogs/stronglight.md#peugeot-99-fitment-reconciliation--2026-11-21-applied-and-validated).

- Solida follow-up,2026-11-21, user approved and validated: PH11 FR spec12070
  now links to12207 Solida5171; PH10LS FR12088 and GB12381/12399/12417 link
  to12208 Solida5271. The same application covers the coded1986–89 fitments
  in sources310/311/319/320. Existing dates, sources and CSV values are
  unchanged. [Original-page evidence, exact targets and validation](../../../ingest-component-catalog/references/known-catalogs/solida.md#5171-and-5271-reconciliation--2026-11-21-applied-and-validated).

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1984.html (40 images, loaded
  2026-10-22). Images 1-30: French "Peugeot Bicyclettes 1984, A la rencontre de la liberté"
  (bikeboompeugeot.com; image N = printed page N; dealer stamp 11/83, prices pencilled in). Racing pp. 4-7
  give frame / sizes and refer to the "Recapitulation table of racing models" pp. 22-23, printed in English
  (frame, fork, steering, crank, pedals, freewheel / wheels, derailleurs, post and saddle, bars, brakes,
  accessories; "6S SH" = 6-speed Maillard Helicomatic). Sport / touring / randonneur pp. 8-11 are prose.
  Images 31-40: UK "Cycles Peugeot 1984" brochure (bikeboompeugeot.com) with a "Detailed specification"
  table (image 39) for 11 models plus colour codes and sizes on the model spreads; GB via the filename token.
- FR loaded: racing PRO 10, PY 10 LS, PZ 10 (new: Campagnolo Super Record build, Reynolds 531 7/10), PY 10
  FC, PX 10 DU, PX 10 LS, PSV 10 L, PGN 10, PG 10 (tubular PGN 10), PH 12, PH 13, PH 11 (new: Peugeot BBT
  brazed butted tubing), PH 10 LS, PH 10 M, P 10 S, P 10 L; cyclotouring PCA 10 (Reynolds 501, Huret
  Duopar, CLB cantilevers, racks); sports PH 60 C (cycle computer in the stem), PX 8 L, PH 8 S, PH 8 M, P 8 L;
  randonneur PX 50 S, PL 50 M, PH 50 M.
- GB loaded: PY 10 FC 'Fibre de Carbone', PX 10 DU '979', PY 10 LS Professional, PS 10 L Roubaix (= the
  French PSV 10 L), PGN 10 US Routier (new, Reynolds 501 'Cromalloy M'), PGN 10 Paris-Nice, PH 11 Avance, PH
  10 LS Competition, PH 10 L Criterium, MB 1 Urban Express and MB 2 Canyon Express (Peugeot's first mountain
  bikes, chrome-moly TIG, SunTour, SR, Tange, Araya / Sumo).
- Ladies' / mixte loaded 2026-10-28: FR PH 15 T (p. 7 + recap table row 1: SXA32 / SX810T, Solida 38 x 48,
  Weinmann 500, "straight bend" = the Helvetia of the photo), PH 65 (p. 9, "torpille", flat bar; ladies' PH 60 C),
  PCA 15 (p. 10, "torpille" Reynolds 501; ladies' PCA 10), PH 18 S (flat bar), PH 18 M (Helvetia), P 18 L (p. 10),
  PX 18 L (p. 11, flat bar). 7 bikes, 91 specs, 10 linked.
- Not loaded: GB VH 35 S Classique Shopper (2-speed loop frame, basket) and PH 18 L Sapphire ("for
  shopping", dress guard, prop stand): town; GB PH 15 C Solitaire and P 15 C Lady Premiere: blurbs only, not
  in the spec table (as the men's P 10 L Premiere). Town FR VX 40 FC, VX 45 FC, VL 45 M, VL 40 M, V 25, PRP 20 M, PH 35 S, PX 45 S, PH 45 M,
  PH 40 M, P 45, P 25. Children's / cross / CPX BMX; GB C 50 CX, P 20, P 30. Track framesets CFP 11 / CFP 13
  (Columbus). GB P 10 L Premiere, P 10 S Talisman 12, PH 11 L, P 10 T (blurbs, not in the spec table).
- Overrides: run-together model numbers — Front 'simplex sja222' / 'sja222cx' -> 2575, 'slja422' -> 7263,
  'sxa32' -> 2578, 'sxa33' -> 7312; Rear 'sx610tsp' -> 4631, 'sx810tsp' -> 4617, 'sx061tsp' -> 4616,
  'sx410 gtsp' -> 4620, 'slj5500cp' -> 7309, 'slj6600tsp' -> 4655 SLJ6600 T, GB misprints 'slga550cp' ->
  7309 and 'slj660tsp' -> 4655; 'campagnolo 1020/a' -> 4126 Nuovo Record v4 (1982-84). Headsets
  'stronglight a9' -> 3112 (France locknut, 1984-85), 'stronglight b10' -> 3114. Rims 'super champion
  model 58 23 mm' -> 5178.
- Bare "Campagnolo" (PZ 10 headset and seat post): the existing overrides (headset 2959 for 1974
  Motobecane, post 5749 to 1985) now carry a `{ bike: 'PZ 10', id: null }` entry first, so only that
  Super Record bike is blocked. A year-based block was tried first and cost the 1983 Bianchi Campione del
  Mondo its seat-post link.
- Left unlinked at ingestion: Campagnolo 1052/1 front (rows 1960-77), Peyrard / Nervar 3020 and Solida 5371 (5171/5271 follow-up above)
  cranks, Maillard Palette CX 500 / 550, CX650, CX700, 700 pedals, Helicomatic freewheels, Atom and Maillard
  hubs, Lightrace headsets, Turbo / Tenor / Viscount Terra saddles, CLB brakes, Huret Duopar (variants), the
  MB parts (SunTour, SR, Tange, Araya, Sumo, VP), generic cells.
- Regression: all 57 other catalogues' link counts unchanged.

### 1984 PH 18 M Helvétia handlebar evidence — 2026-12-04

Printed p. 10 of the French brochure calls the PH 18 M bar a Helvétia type. The English-language edition uses Helvétia as the bar name. Both pages photograph the PCA 15 and PCA 10. Their ATAX attribution belongs to the stems on those two models. The 1983 French PH 18 M entry repeats the pattern wording, and the adjacent photo is labelled P 18 L. The 1985 Belgian brochure finally pictures the PH 18 M beside its French and Dutch Helvétia-type specs. The photo shows the swept bar with straight grip sections but supplies no readable marking or detail to identify the maker or material. [1984 French p. 10](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201984%20France%20Brochures/Peugeot%201984%20France%20Brochure%20Page%2010.jpg) · [1984 English p. 10](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201984%20France%20Brochure%20English%20Version/Peugeot%201984%20France%20Brochure%20English%20Version%20Pg10.jpg) · [1983 French p. 11](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201983%20France%20Brochure/Peugeot_1983_French_Brochure_Page11_BikeBoomPeugeot.JPG) · [1985 Belgian p. 11](https://www.bikeboompeugeot.com/Brochures%20Belgium/Peugeot%201985%20Belgium%20Brochure/Peugeot%201985%20Belgium%20Brochure%20Pg11.jpg).

The 1984 Dutch catalogue explicitly names an aluminium **ATAX Helvétia** on the **PX 18 M**. That model uses a 45/52T crank and centre-pull brakes. The same catalogue describes the Dutch **PH 18** with a generic demi-course bar and an ATAX alloy stem, and gives a 42/52T crank. The 1984 German **PH 18/M-D** likewise lists a flat bar with an alloy stem and gives 53 cm as its sole size. These sources distinguish the named Dutch PX fitment from the French PH 18 M's 36/48T and side-pull build. The Dutch PX listing independently attests the ATAX aluminium Helvétia in 1984, and the 1982 Dutch PX 18 M gives its width as 430 mm. The generic French wording leaves both supplier and material open. The 1985 parts catalogue is represented by a cover thumbnail in the available archive. [1984 Dutch PX 18 M](https://www.peugeotshow.com/1984nl/1984nl_08.jpg) · [1984 Dutch PH 18](https://www.peugeotshow.com/1984nl/1984nl_06.jpg) · [1984 German PH 18/M-D](https://www.bikeboompeugeot.com/Brochures%20Germany/Peugeot%201984%20Germany%20Brochure/Peugeot%201984%20Germany%20Brochure%20PH8,%20PH18.jpg) · [1982 Dutch PX 18 M](https://www.peugeotshow.com/1982nl/1982nl_06.jpg) · [Peugeot parts archive](https://bikeboompeugeot.com/Parts%20and%20Accessories/Parts%20%26%20Accessories.htm).

The 1984 French PH 18 M catalogue identifies the pattern. A Peugeot parts page keyed to this build or a published close-up with a readable mark could establish the maker.

**Applied and validated on user approval, 2026-12-04.** Cleared **13788 → 8502** (Philippe A303/D304 family). Readback verified one handlebar row on bike **816** with label **10**, raw label `Handlebars`, value `Helvetia type`, source **257** and a NULL component link. The generator places an explicit hold on the exact value for the 1984 PH 18 M ahead of the general override. The 1980, 1981 and 1985 French PH 18 M links **13365/13504/14208** and the maker-named Dutch PX 18 M links **13402/13609** still point to **8502**.

The guarded update affected one row, and replay affected zero. Before the database update, the generator comparison showed only the intended change over baseline. After application, the comparison across 118 catalogues and 24,870 specs reproduced the same 15 pre-existing differences. All 14 test suites passed. To reverse, guard on the spec and bike identity above and restore **8502** from NULL, then remove the scoped hold.

#### French Helvétia fitments across model years — 2026-12-06

The 1980 French *Sport Dames* panel gives a Helvétia-type bar on PX 18 M, PL 18 M and PH 18 M. The 1981 panel calls the bars Helvétia on all three, and the PH 18 M portrait shows grips and a short section of bar without a readable mark. French 1985 p. 11 again gives a Helvétia-type bar on PH 18 M. Its photograph confirms the shape and leaves the supplier open. The French tariff no. 346, 2 November 1984, lists PH18M under *Sport Dames* at 1559 F and supplies no handlebar specification. [1980 Sport Dames panel](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201980%20France%20Brochures/Peugeot_1980_French_Sport_Course_Brochure_SportHommesDames_BikeBoomPeugeot.JPG) · [1981 Sport Dames panel](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201981%20France%20Brochures/Peugeot%201981%20France%20Sport%20Course%20Brochure%20SportsDameRandonneurs.jpg) · [1981 PH 18 M portrait](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201981%20France%20Brochures/Peugeot%201981%20France%20Sport%20Course%20Brochure%20PH18M%20PX50S.jpg) · [1985 French p. 11](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201985%20France%20Brochure/Peugeot_France_1985_PH8M_P8L_PH50S_PH50M_PH18M_P18L_BikeBoomPeugeot.JPG) · [1984 tariff](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201984%20France%20Brochures/Peugeot%201984%20France%20Tariffs%20Front.jpg).

Cleared the links from French specs **13344/13355/13365** (1980, source **249**), **13483/13492/13504** (1981, source **251**) and **14208** (1985, source **308**) to **8502**. The 1984 French PH 18 M **13788** remains unlinked. The Dutch PX 18 M specs **13402/13609** still link to **8502** and explicitly name an ATAX Helvétia of 430 mm. The generic French bar values remain as printed in the catalogue and the generator holds them unlinked within these editions. A coded Peugeot parts page or readable maker marking in a published fitment would support an exact identification.

Live readback found one handlebar spec per affected bike and verified the saved text and sources. The first update affected seven rows and replay affected zero. The generator comparison across 118 loaded catalogues and 24,877 specs matched the baseline with the same 15 existing Huret differences. The integrity report matched the baseline with zero errors, and all 14 test suites passed. To restore, guard on the same bike, source, label, text and NULL link before setting those seven specs to **8502** and reverting their generator decisions.

### Peugeot 1974-78 unlinked-spec pass (2026-10-21)

Override-only pass, back-fill of NULL `component_id`; no new rows. Linked: Mafac Competition -> 825 (range 1971-80), Simplex LJA302 -> 2567, Philippe Professionnel -> 2895, Franco-Italia (incl. Atax-branded) -> 2897, Lyotard 136 Race -> 3801 (superseded for the four 1978 Dutch specs by the [136R review](../../../ingest-component-catalog/references/known-catalogs/lyotard.md#remaining-peugeot-type-1-links-and-1979-motobécane-fitments--2026-12-06)), Maillard 700 hubs -> 3393 / 3394, Normandy Sport -> 3390, Normandy -> 3391, Normandy Competition high flange -> 3384 (row has no years), Stronglight 105 -> 1880, 49 five-hole -> 1894, 49 triple -> 1893, 49D 40/50T -> 1895, Mavic Module E -> 5087 (row dated 1975), Maillard Normandy 5-speed freewheels 1977-78 -> 7240 (row dated 1978; 1979-82 is 8125). Same strings in the 1974 and 1975 catalogues picked up the Mafac and Maillard 700 hub links too.
Left unlinked on purpose or for lack of a DB row: Maillard 700 freewheels (nearest row 1980-82) and pedals (four variants), Mavic Monthlery, Pellet Record du Monde (only a 1970 Super Champion row), San Marco Gilux race, Gauthier Rilsan, Sedis 1977-78 chains (rows start 1979), Wolber Transalpino, Peugeot-branded tubulars, Simplex Super Competition front and 1978 Criterium rear, Stronglight TS cranks, Atax stems (rows 1980-82).
Peugeot linked after the pass: 1974 35/86, 1975 44/132, 1976 38/131, 1977 DE 71/210, 1978 99/218.

### Mavic rim links (2026-10-21)
"Mavic Monthlery, drilled for tubulars" (3 specs) -> 5093 Montlhéry Route, range 1970-80, as the 1973-75 picks (the Mavic catalogues list Route, Pro and Légère and the Peugeot text does not say which: a judgement). Peugeot 1978 now 102 / 218 linked. Also linked from other catalogues in the same pass: 1981 Bianchi "Mavic special sport" -> 5109, 1986 Raleigh "Mavic MA 40, hard anodized" -> 5077, 1987 Raleigh "Mavic M3CD ..." -> 5048. Left unlinked: Raleigh "Mavic Sprint" (no such row) and "Mavic Professional" (Montlhéry Pro 5092 or the 1970 Championnat du Monde Professionnel 5055), brand-only "Mavic" rims.

### Helicomatic freewheel links (2026-10-22)
The 1982-84 Peugeot catalogues print "Maillard Helicomatic ..." where the DB rows (from the 1982 Maillard "Freewheels" catalogue, data_source 103) are titled "600 SH" / "700 SH", so the matcher never connected them. Freewheels overrides, ranged 1980-84 (the rows are dated 1982 only): Helicomatic 6-speed wordings, "6-speed SH 13-21" and the Helicomatic cassette -> 8131 600 SH (6 speed compact), the Maillard catalogue's "original equipment model"; Helicomatic 5-speed -> 8130; "Maillard 700 SH 13-14-15-17-19-21" (1983 NL PX 10 Du) -> 8132. The two 1984 Raleigh Helicomatic Gold / Silver cells took 8131 too. Back-fill only: 1982 FR 82 -> 84, 1982 NL 59 -> 60, 1983 NL 19 -> 21, 1984 FR 56 -> 67, 1984 GB 45 -> 51, 1984 Raleigh 116 -> 118. Plain "Maillard Normandy 6-speed 14-24" stays unlinked (the only 6-speed Normandy row is the Normandy Sport).


### 1984 PCA 10 and PCA 15 CLB cantilevers — applied 2026-12-14

Printed p. 10 of the French brochure specifies `Freins CLB Cantilever sur
tasseaux brasés` for both the PCA 15 and the PCA 10. The racks hide the
brakes in both full-bike photos and in the PCA 10 rack inset. The text names
CLB's own catalogue designation, `Cantilever CLB`, and its brazed-boss
mounting. At family level that identifies the CLB catalogue cantilever,
now **603**. The clamp-mounted Utilitaire and the 1951 Cyclotouriste **604**
do not fit. On the user's request, **12167** (PCA 10) and **13766** (PCA 15)
were linked to 603 under a scoped 1984 generator override. The photos leave
the standard, MC or MB version unidentified. [French brochure p. 10](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1984.html) (image 10) ·
[CLB cantilever evidence](../../../ingest-component-catalog/references/known-catalogs/clb.md#promo-and-cantil-racer-specimen-comparisons--applied-2026-12-14).

## 1985 Peugeot — `1985_peugeot_spec.csv` (FR, data_source 308: 32 bikes, 437 specs, 31 linked)

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1985.html (31 images proxied from
  bibibike.forumserv.com, loaded 2026-10-30). Images 1-19: French "Bicyclettes Peugeot 1985" (image N = printed
  page N); image 20 is a 404 at the source (the forum host is gone), so the "tableau récapitulatif de la gamme
  course 85" the racing pages refer to is not available. Racing pp. 3-7, tandems p. 8, sport pp. 9-11, VTT p. 13,
  town pp. 15 / 17, juniors pp. 18-19. Specs are prose per model; part numbers mostly only in photo captions.
  Transcribed by a Sonnet subagent, spot-checked on pp. 3 and 5. Images 21-31: UK "Cycles Peugeot" brochure
  (22 models, b02 intro, b10 warranty): blurbs, colours and sizes only, no spec table, not loaded (as the 1984 GB
  blurb-only models); the transcription is in the session scratchpad only.
- Loaded: racing PY 10 FC, PRO 10, PY 10 M, PX 10 DU, PSV 10 M, PSN 10 M (PSV 10 M on Michelin BIB TS 20), PX 10 SH
  (new: Shimano 600 EX, RD 6207), PGN 10 M, PH 501 (new: Reynolds 501, Huret Rival), PH 11, PH 13, PH 10 LS, P 10 LS,
  P 10 S, P 10 L; tandems TM 9 G, TH 9 G; sport PX 80, PH 60, PH 65, PH 8 SL, PH 18 SL, PH 15 T, P 15, PH 8 M, P 8 L,
  PH 50 S, PH 50 M, PH 18 M, P 18 L; VTT 1, PMBF 1.
- Repairs: the p. 3 captions (Simplex SLJ 6600 TSP, Stronglight 107, Weinmann Carrera 400, Sella Italia Turbo) are
  page-level; applied to the featured PY 10 FC only (the 107 matches its titanium-axle text). PH 15 T / P 15 typed
  Sport (ladies). PH 501 crank: text says Nervar, caption Peyrard 3020 (kept "Nervar ... [?]"). PH 10 LS: text CLB
  brakes, caption Weinmann 500. Applied 2026-11-30: spec **14006** now reads `Weinmann 500 side-pull` → **8636**
  Weinmann AG 500 base row, and Extras **14007** adds `spec text says CLB alloy side-pull`; the caption is the photo evidence and the
  variant is not visible (generator `MAKER_SPEC_IDENTIFICATIONS`). PH 501 caption Peyrard 3020 stays text: no
  Peyrard component row exists.
- Not loaded: CFY 10 C carbon frameset (p. 3); town PH 45 S, PH 45, P 45, PVD 05, PH 40 M, PH 22 M, PVD 02 (p. 15),
  VH 35, V 35 BAC, VL 45 M, V 25, VH 30, PRP 20 M (p. 17); juniors J 8 GL, C 50 MDL, ZC 50 L, F 50 DL, ZF 46 L,
  C 50 CY, F 46 DL, P 351 / 401 / 501 SP, Lion 16, SCHT 16 (pp. 18-19).
- Overrides: Rear 'simplex slj 6600 tsp' -> 4655, 'shimano rd 6207' -> 4470; Cranksets 'shimano 600 ex alloy 42 x
  52t' -> 1798 FC-6207; Saddles 'sella italia turbo' -> 5508 (1980-90); Rims '700 c' -> null (was hitting 4989 Femco
  700 c); Helicomatic '6 speed 13 21' / '14 24' -> 8131 ranges extended to 1985. "Course type" / "Helvetia type"
  bars keep the 1979 overrides (2901 / 8502, rows dated 1979-82).
- Left unlinked: PGN 10 M "Weinmann 405 side-pull" (two rows, 491 and 1117, look like duplicates), Modolo, CLB,
  Solida / Nervar cranks, Mondialita saddles, Vitus 983 post, brand-only Simplex / Huret / Maillard / Stronglight.
- Regression: all 63 other catalogues' link counts unchanged.

## 1986 Peugeot — `1986_peugeot_spec.csv` (FR, data_source 309: 32 bikes, 428 specs, 81 linked) and `1986_peugeot_us_spec.csv` (US, data_source 310: 16 bikes, 310 specs, 81 linked)

- Orient Express rear-brake follow-up, 2026-11-15 (user approved): spec
  **22583 NULL -> 1058 CB-6600**, exact 1986 bike-scoped override. SunTour
  Inside Line Vol.5 No.2, Fall 1985 p.3 explicitly identifies XC Sport as
  CB-6600; the 1986 bike fitment extends its start **1987 -> 1986** and sets
  source_ref **91 -> 310** (year_to 1988 and description unchanged). No CSV
  or spec-value/ID changes; existing AT-50 front retained. All 93 loaded CSVs
  compared: only this link gained. Live readback and scoped integrity checks
  clean; SQL rerun zero changes; all nine test files pass. Source URLs,
  restoration baseline and the other unresolved halves are in cross-catalog
  notes and the component SunTour notes.

- Mavic hub follow-up, 2026-11-15 (user approved): US PX spec **14700**
  `Mavic 506 RD` **NULL -> 3397 Mavic 500 RD**; same correction on US 1987
  PX 10 spec **15661**. Original Peugeot US 1986 table image (18)/b18.jpg and
  US 1987 p.4 name 506 RD; Mavic 1986–87 p.16 identifies it as the 126 mm
  rear in the 500 RD family. Added exact bike/year Hubs overrides; no CSV,
  component/date/source or spec-ID changes. All 93 loaded CSVs compared:
  exactly these two links gained; live readback and scoped quality checks
  clean, rerun zero changes, all nine test files pass. Detailed source URLs
  and restoration values are in the component Mavic notes.

- Tyre follow-up (2026-11-09, done): original technical table image 6 confirms Hutchinson HP22 700 x 22 for P10LS / PH10LS and HP22 for PH13 / PH20M Jubilé (PH20M omits maker). Added 10972 HP22 (700 x 22C), 1982-1989 attested (earliest 700C proof Dawes 1982 p.18), source_ref 320, and linked 14337 / 14357 / 14377 / 14415. Generator entries bike/year scoped. The same row covers Mont Blanc 1989 NL below; 27-inch HP22 is a different size, not merged. Component Hutchinson notes preserve full source URLs and judgement.
- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1986.html (34 images, loaded 2026-10-30).
  Images 1-13 (1000 px, bikeboompeugeot.com watermark): French "Gamme Course" (a01 cover, a02-a05 photos with
  captions, a06-a07 racing spec table, a08 back cover) and sport / ville pages (a09 photo, a10 and a13 town, a11-a12
  sport, prose). Blogger "CATALOGUES CYCLES PEUGEOT 1986 (1-22)", no (16): (1)-(2) two Dutch "Racefietsen" pages (PY 10
  FC 4199,-, PX 10 SH Puymorens 1899,-; they cite "complete specificaties pag. 19-20", not present) — not loaded;
  (3)-(22) US "Peugeot 1986 Brochure" (www.PeugeotShow.com), contents p. 2, model pages, specification table on
  (18)-(21), warranty (22). Both transcribed by Sonnet subagents; a07 and US (18) spot-checked at full size.
- FR loaded: table PH 15 T, PH 153 T (ladies), P 10 L, P 10 S 'Avoriaz', P 10 LS, PH 10 LS, PH 13, PH 11, PH 20 M
  'Jubilé', PH 501 'Ventoux', PH 513 (new, Haubtmann 100 triple), PGN 10 M, GOLD (PGN 10 M in black with gold
  equipment, footnote (1)), PG 10 SH (new, Shimano 600 EX, clinchers), PSV 10 M, PX 10 SH 'Puy-Morens', PY 10 M, PRO 10,
  PY 10 FC 'Racing Team'; sport PH 8 SL, P 8 L, PH 8 M, P 18 L, PH 18 M, PH 18 SL, P 15, PL 65 / PL 60 'Force 8' (new,
  8-speed, bar-end shift), PH 65, PH 60, PXR 80 (new, Reynolds 501, cantilevers, racks), PX 80. Printed as-is and
  left unlinked: PSV 10 M headset "Shimano B 10" (Stronglight B 10 elsewhere in the table), PY 10 M front "Simplex
  SLJA 22". Subagent "[?]" marks dropped on P 10 S "Solida mixte" (as 1985), PH 11 chain "nickel-plated", post "fluted".
- US loaded: PZ 10 (Campagnolo Super Record, Reynolds 531 SL), PX (Columbus SLX, all Mavic 801 / 810 / 820 / 630 /
  310 / 350 / 360 / 410 / 640), PSN 10 Mont Cenis, Triathlon, PGN 10 Galibier, PH 501 Ventoux, PH 10 LE Tourmalet;
  sport P 8 / P 18 C Avoriaz, P 6 / P 16 Iseran, P 4 / P 14 Corbier (one table column per pair, split into two bikes
  with their own sizes; drop bars with foam covers per the photos); ATB Canyon, Orient, U.S. Express. Table quotes
  ('Michelin "Hi Lite Pro," 700 x 20c') and trailing full stops stripped in the CSV.
- Not loaded: FR town a10 (PH 40 M, PVD 02, PVD 40, PRP 20, PVD 05, P 45, PH 45, PH 45 S, PVD 45, PVC DT 'Dorotennis')
  and a13 (V 30 F, V 35 F, VH 35, VH 35 P, V 25 L, V 45); PGN 10 T 'Triathlon' (a03 caption, frame and fork only); the
  a11 PH 15 T prose (10-speed, 700 x 23) conflicting with its a06 table row (6-speed 14-28, 700 x 22 C). US CY10FC
  (carbon frameset, geometry only); commuting City / Urban Express, cruisers Pipeline 1 / 5, P 20 Folding; children's
  and BMX C 46 / M 46, CP 16, CP 20, CPX 50, CPX 99, CPX 100, Ranger Express.
- Overrides (US): 'mavic 801 rear' -> 4338, 'mavic 630 42 x 53' -> 1641, Deore XT front 2497 / Superplate rear 4489 /
  'xt shift levers' 6158, Campagnolo SR crank 1509, Victory crank 1516, 'campagnolo super light' pedals -> 3716 (the SR
  "Super Leggero"), 'cinelli 65 benotto tape' -> 2804, 'cinelli ir' -> 6491 1R, 'weinmann 506 alloy side pull' -> 7764,
  'stronglight a9 alloy' -> 3112, GP4 / MA 40 rims, Michelin Hi-Lite Comp 6835 / Pro 6836 / Road 9498, 'sedisport
  silver' -> 1402 (from 1980, as black), six bare "Helicomatic ..." wordings -> 8131 (1980-86). "Huret New Success"
  front / rear gain a 1985-86 range (8960 AV 66.3 D / 4402 AR 47.1 D) ahead of the 1987+ ARIS ranges.
- Overrides (FR): Simplex 'slja 422' 7263, 'slja 522' range to 1986, 'sx a 33' 7312, 'sxa32 (parallelogram)' 2578,
  's 061 tsp' / 's061t tsp' 4616, 'sx810 tsp' 4617, 'sx1t sp' 7308, 'sx440 gt sp' 4622 (v1 1985-86); 'stronglight a 9'
  3112, 'b 10' 3114; Shimano '600 ex 42 x 52 dural' 1798, 'new 600 ex' hubs 7551, PD-6207 3961, 'shimano br 6207' 970
  (BR-6207 family, after 2026-11-27 merge of the previously separate reach variants); Helicomatic 6-speed 13-21 / 14-24 and 5-speed 14-24 ranges to
  1986 plus the "zinc-plated" wordings. Seat Posts bare 'dural' -> null (was hitting 9962 Strata dural seat pillar;
  regression -1 on 1973 Zeus and -2 on 1984 Peugeot regenerations, neither link was in the DB).
- Left unlinked: Stronglight 200, Thun Coronado / Haubtmann / Nervar / Solida cranks, Maillard / Atom CX pedals,
  Weinmann 500 / 610 variants, CLB, Mondialita, Bador, Vetta, Italmanubri, Rigida, Atom / Maillard / Sanshin / Suzue
  hubs, other SunTour XC parts (see the Canyon Express brake update below), Sugino, Huret Club 2, brand-only cells. "Weinmann 405" (FR) takes 1117 by exact title; see the
  491 / 1117 duplicate lead in TODO.
- Regression: all other catalogues unchanged apart from the two bare-"Dural" seatpost drops above.

### Canyon Express XC brakes — 2026-12-16

The [US catalogue, p. 9](https://www.peugeotshow.com/1986us/1986us_09.jpg) shows three graduated holes between the roller and pivot on the front in “Canyon Brake” and on the near rear arm in “Canyon Brake and Crank”. [Page 17, Brakes row](https://www.peugeotshow.com/1986us/1986us_17.jpg) names XC Cunningham front and rear with XC power MTN levers, alongside the Orient Express's XC Sport rear. The [SunTour comparison](../../../ingest-component-catalog/references/known-catalogs/suntour.md#xc-and-xc-sport-in-1986--2026-12-16) identifies the CB-6100 arms and CB-6000 set (1052). The shared Brakes cell covers both positions. Preserve its lever wording.

**Applied and validated 2026-12-16 with user approval.** Extended 1052's year_to from 1985 to 1986 and changed source_ref from 518 to 310. The 1984 start and description are unchanged. Linked bike 896 Brakes spec 14946 from NULL to 1052 and added an exact 1986 Canyon Express override. The guarded update affected two rows and replay affected zero. Live readback confirmed the new values, Orient Express 22583 still on 1058 and Miyata 22585 still NULL. The preview gained only 14946. After application, comparison across 127 catalogues and 25,939 specs retained only the 14 pre-existing differences. All 14 tests passed.

## 1987 Peugeot — `1987_peugeot_spec.csv` (FR, data_source 311: 33 bikes, 651 specs, 152 linked) and `1987_peugeot_us_spec.csv` (US, data_source 312: 18 bikes, 340 specs, 108 linked)

**Re-dated 2026-12-07:** the French W-suffix edition described in this section is the 1988 range. Source 311 is now `1988 Peugeot catalogue` and its CSV is `1988_peugeot_spec.csv`. Entries below written before that date call it 1987. The US edition is unaffected. [Dating evidence](#french-w-suffix-and-no-suffix-edition-dating--2026-12-07).

- Rival photo follow-up 2026-11-17, **applied and validated, user approved**: original
  [US Ventoux p.11](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%2011.jpg)
  includes a dedicated white rear-derailleur close-up with limit screws below
  the outer plate and the compact cage, matching Sachs April 1986 AR 41.1 D.
  Corrected spec **15762**, bike **938**, **4401 -> 8957**, preserving exact value
  `Huret Rival, white`, source **312**, labels and component dates/definitions.
  This is identification from the photograph; the code is not printed in Peugeot's
  text. Exact bike/1987 Rear Derailleurs override added; other white Rivals remain
  unresolved. Fixed-snapshot comparison across all 96 loaded catalogues changes
  only that generated link; all tests pass. SQL changed one row, rerun zero;
  readback confirmed 8957 and unchanged source/text/labels. Quality checks found
  zero structural errors; live comparison across 96 catalogues leaves fifteen
  unresolved Rival losses, zero gains or changed targets. Completed TODO removed
  and temporary SQL cleaned. Detailed comparison, other reviewed
  pages, SQL status and restoration guards are in the Huret notes under
  **1987 US Ventoux detail recovered**. The 1987 US Comète page still omits its
  freewheel tooth range; no new ratio or generation inferred for that bike.

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1987.html (76 images, loaded 2026-10-30; a few
  proxy fetches failed first time and succeeded on retry). Images 1-26: French "Bicyclettes Peugeot 1987"
  (cycles-peugeot.com watermark), printed pp. 1-26 only: contents p. 2, Course photo pages pp. 3-18 with captions,
  spec tables "Course homme" / "Course dame" on images 19-20 (no printed page number) and "Demi-course" / "Randonneur"
  p. 26. Ville-Tourisme (p. 27) and Juniors (p. 39) are not scanned. Images 27-52: US brochure, one model per page with a
  spec sidebar (pp. 2-27). Images 53-76: Dutch "Kollektie 1987" — NOT loaded yet (left for a later session).
  Transcribed by Sonnet subagents; FR tables img 19 / 26 and US Tourmalet / Corbier sidebars spot-checked.
- New model codes end in "W" (PY CA W 'Chorus', A 500A W 'Galaxie'): printed, not a misread.
- Edition dating follow-up, 2026-11-23: [PeugeotShow's 1988 French collection](https://www.peugeotshow.com/1988fr.html) lists the same W-suffixed Chorus, Perthus, Puymorens, Dolomites and associated range that was loaded from the source filed as 1987. This is a conflicting archive attribution, not proof of the printed edition date. Check the original scan's imprint and compare the entire edition before changing bike years, links or source metadata. Shimano's October 1987 600 Ultegra launch brochure labels the 6400 range for 1988, and 1987 Puymorens hub spec 15055 is linked to component 3534 (starting 1988).
- Scan follow-up, 2026-11-23: The alternate archive's [p.19 table](https://www.peugeotshow.com/1988fr/1988fr_19.jpg) matches the loaded French CSV's W-suffix range and the Puymorens 6400, 13×24 and blue finish; this is the same table, not merely a similar model list. Its [front](https://www.peugeotshow.com/1988fr/1988fr_01.jpg) and [back](https://www.peugeotshow.com/1988fr/1988fr_48.jpg) covers show no legible year at this resolution. The original Blogger page remains accessible but its first, second, nineteenth and twenty-sixth image proxies returned 404. The alternate archive's 1988 label is still an attribution rather than a printed date. Seek an independently dated imprint or period price list for this edition before changing years; no DB, CSV or generator changes were made.
- Edition follow-up, 2026-11-24: [BikeBoomPeugeot's fuller scan](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201987%20France%20Brochure/Peugeot%201987%20France%20Brochures.htm) presents the same Chorus/Perthus/Puymorens range under 1987 but explicitly describes the date as a hypothesis for three undated brochures, based on comparison with other markets. Its [back cover](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201987%20France%20Brochure/Peugeot_1987_French_Brochure_BackCover_BikeBoomPeugeot.JPG) was inspected: the vertical production credits and company imprint do not give a visible publication year. The site's [tariff index](https://www.bikeboompeugeot.com/Tarifs/Tarifs.htm) ends at 1981, so it does not supply a 1987/1988 crosswalk. No independently dated imprint or relevant price list was recovered. Live source 311 has 33 bikes, all year_from 1987; changing the edition would therefore affect the entire loaded French range, not just Puymorens. Spec 15055's Shimano 6400 link to 3534 remains a date conflict against 3534's 1988 start; the 1987 launch brochure is for the 1988 range and neither proves this Peugeot edition's model year nor disproves the component identification. Preserve bike years, source, spec/link and component dates pending the missing edition evidence; no DB, CSV or generator changes.
- FR loaded: Chorus (Campagnolo Chorus), Perthus (Mavic), Santé (Shimano 5000), Puymorens (Shimano 6400), Dolomites
  (Triomphe / Victory), Savoie (Huret New Success ARIS), Aravis, Galibier, aluminium Galaxie / Comète / Cosmic, Aspin
  (105), Triathlon, Vanoise, Ventoux P 501B / P 501, Mont-Blanc, Saint-Bernard, Aubisque PE 10D / PE 10L, Avoriaz;
  ladies Cannes, Monaco, Cassis, Manosque, Lavandou; demi-course Bretagne, P 18SA W, Touraine, P 8SA W; randonneur
  Normandie (Deore), Anjou, Dauphiné.
- US loaded: PZ 10, PX 10, PSN 10 Mont Cenis, Triathlon, Galaxie, Comete, PH 501 Ventoux, PH 10 LE Tourmalet, P8 Avoriaz,
  P6 / P16 Iseran and P4 / P14 Corbier (one sidebar per pair; ladies' rows carry the men's weight, P16 has no sizes),
  Cannon Ball / Alpine / Canyon / Orient / US Express. Comete image is cut below SIZES (no colours).
- Not loaded (US): CY10FC carbon frameset, City Express (ATB-style commuter, judged city), Pipeline 1 / 5 cruisers,
  P20 folding, Exerciser, C46 / M46 juniors.
- Michelin follow-up (2026-11-14, user approved): re-read original US Mont Cenis
  p.5 and corrected spec 15681 / CSV Tyres cell from `Michelin "Hi Lite Pro",
  700x70C [?]` to `Michelin "Hi Lite Pro", 700x20C`. The old 70C was a transcription
  error, not a printed typo. CSV backup in `/private/tmp/michelin-review-2026-11-14/`;
  corrected bike/year-scoped generator override retains 6836. Michelin model/date
  updates are documented in the component Michelin notes and repository audit.
  All 86 CSVs compared: only this spec text changed, no component links. Live
  18,472-spec comparison likewise changes only 15681.value_text; SQL rerun zero.
- Repairs: FR brand capitals normalised to mixed case; "Huret 'New Success'" unquoted (so the 1987 ARIS range hits);
  P 18SA W sizes "50, 53 cm" (table prints 50-53; transcription had 63); US "Malliard" -> "Maillard"; Tourmalet
  shifter "[?]" dropped (SL-L422FA matches row 7555). Kept as printed with "[?]": Tourmalet derailleurs (illegible),
  Anjou last size / tyres / pedals (watermark), Canyon Express colour code.
  Mont Cenis's initially transcribed "700x70C" was corrected to the printed
  "700x20C" on 2026-11-14 (see Michelin follow-up above).
- Overrides (US): 105 SIS FD / RD / SL-1050, BR-1050 -> 953 (family, formerly 49 short reach), Deore XT M730 FD / RD / SL / FC / PD, SL-MT60,
  Weinmann 570 -> 1129, SP-6207, CN-6120 (range to 1987), Rigida 1521 -> 5154 AL 1521, Helicomatic wordings to 1987,
  "Huret ECO 5" (printed; = the 1986 Corbier's Eco S) -> front 8796 / rear 8485, "Shimano Z501, stem shifters" group cell
  -> FD-Z202 2542 / RD-Z501 4544 as 1986.
- Overrides (FR): Rival with part numbers "AV: 62-1D" -> 8961, "AR: 41-1D" -> 8957; plain Rival fronts -> 8488 keyed to
  Comète / Comete / Aravis / Galibier / US Ventoux (the 1987 Raleigh Rival fronts stay unlinked by decision); bare
  "Shimano 105" FD / RD bike-keyed to Galaxie -> 1050 SIS (existing key keeps Golden Arrow elsewhere); Shimano 6400 FD /
  RD / HP / hubs / BR / FC-BP / PD ranged from 1987 (rows dated 1988+); Santé FC / hubs; Deore MT60 FD / RD / FC; Chorus
  hubs 722/101 3249 for 1987, Chorus brakes range now from 1987, pedals 3700, aero post 5742; Triomphe crank 1515,
  Victory pedals 3720, "Victory, indexed" rear -> 4169 S3; Nuovo Record headset range to 1987 (2963); Stronglight A9H
  -> 3112; Simplex 6164 -> 5904; SX 440 GT/SP (and GR/SP misprint) -> 4622; Italia Turbo -> 5508; bare "Huret Eco" rear
  1987-90 -> 4399 Sachs Huret Eco 2490-01 (falls back to 4301 for earlier years, unchanged); Helicomatic ranges to 1987;
  straight 6-speed Maillard 700 -> 2114; "Weinmann 500, side-pull" blocked for 1987 (only hit is the 1970 variant);
  Normandie "Shimano Deore" chain -> null (hit was Deore LX). Added 2026-10-31: Canyon Express 'Shimano "New" Deore'
  brakes -> BR-MT60 978 (as the Colnago Deore SIS).
- Left unlinked: Solida / Peyrard 3020 / Stronglight 200 / Huret New Success cranks, Maillard CX pedals, CLB, Mondialita,
  Perrache Tenor, Altenburger 53 S3, Simplex SX 620 / 640 / 432 (no rows), Huret Club 2, Huret Rider 3 PL / GT/SP,
  Campagnolo Triomphe hubs (low / high flange not stated), Shimano 6400 cassette (6-speed; row is 7sp), New Deore M236
  / M535, the Deore XT / Deore cantilever + U-brake pair cells, US Shimano 105 hub pair cell, generic cells.
- Regression: all other catalogues' link counts unchanged.

### French W-suffix and no-suffix edition dating — 2026-12-07

**The two undated French adult brochures are loaded in the wrong order.** The W-suffix edition (source **311**, bikes 899–931, loaded as 1987) is the 1988 range. The no-suffix `Collection Bicyclettes, Gamme Adulte` (source **319**, bikes 969–1009, loaded as 1988) is the 1987 range. This supersedes the 2026-11-23 and 2026-11-24 holds above. **Applied and validated on user approval, 2026-12-07:** the bike years, source labels, CSV filenames, generator overrides and the source 319 `Shimano New 600` links. Notes in this and other files written before that date use the old years for both editions.

Dated evidence, all visually checked:

- **W suffix is the 1988 code.** The UK `Cycles Peugeot Mens Sports and Leisure Collection 1988` prints the year on its [front](https://www.peugeotshow.com/1988gb/1988gb_01.jpg) and [back](https://www.peugeotshow.com/1988gb/1988gb_36.jpg) covers. Its [p. 7 Aravis](https://www.peugeotshow.com/1988gb/1988gb_07.jpg) prints `Ref PXSHAW` and `Ref PXSHBW`. PeugeotShow's [page index](https://www.peugeotshow.com/1988gb.html) lists W refs through the range: PZISW, A400AW, P501BW, P10LSW, VTT6BW, VTT4BW. The carried-over carbon model on [p. 5](https://www.peugeotshow.com/1988gb/1988gb_05.jpg) keeps `Ref No PY10FC`.
- **The no-suffix codes are the 1987 codes.** The UK `Peugeot Men's Sports and Leisure Collection 1987` prints the year on its [cover](https://www.bikeboompeugeot.com/Brochures%20UK/Peugeot%201987%20UK%20Men%27s%20Sports%20Leisure%20Brochure/Peugeot%201987%20UK%20Men%27s%20Sports%20Leisure%20Brochure%20Front%20Cover.jpg). Its [p. 22](https://www.bikeboompeugeot.com/Brochures%20UK/Peugeot%201987%20UK%20Men%27s%20Sports%20Leisure%20Brochure/Peugeot%201987%20UK%20Men%27s%20Sports%20Leisure%20Brochure%20VTT4L%20Pg22.jpg) lists `VTT 4L "Alpine Express"` with a Stronglight 100 triple 28×38×48, 14×32 freewheel and Sakae SP 452 pedals. Source 319's `VTT 4 L 'Alpine Express'` has the same code, crank, freewheel and pedals. The UK 1987 [index](https://www.bikeboompeugeot.com/Brochures%20UK/Peugeot%201987%20UK%20Men%27s%20Sports%20Leisure%20Brochure/Peugeot%201987%20UK%20Men%27s%20Sports%20Leisure%20Brochure.htm) has PY10FC, A400, PZSIS, PE10LS, PGN10T, VTT4L, VTT24, CTB26 and TM9, with no W refs.
- **Dutch dated ranges agree.** The [Kollektie 1987 table, p. 22](https://www.peugeotshow.com/1987nl/1987_22.jpg) gives the Puymorens Shimano 600 EX throughout. Its Puymorens, Galibier, Triathlon, Cosmic, Ventoux, Mont Blanc, Tourmalet, Aubisque, Avoriaz, Tennis Club, Alpine Express and Crazy Horse are all in source 319. Tourmalet and Crazy Horse are absent from the W edition. The [Kollektie 1988 table](https://www.peugeotshow.com/1988nl/1988nl_22.jpg) prints `Shimano New 600 Ultegra` and `Shimano 105 New`.
- **Component timing.** The W table prints Shimano 6400 on the Puymorens. Shimano launched 6400 in October 1987 for 1988, so a 1987-season catalogue could not list it.
- **Code sequence.** Source 309 (1986) and source 319 share the older codes (PH 501, PHE 20, PX 80, PY 10 FC), and the [Dutch 1986 list](https://www.peugeotshow.com/1986nl.html) matches 309. The W edition and the dated 1989 Z edition (source 321, tariff of 3 July 1989) share the suffix scheme and the names Savoie, Aspin, Cannes, Monaco, Cassis, Lavandou, Bretagne, Touraine, Anjou and Dauphiné. The loaded order 309, W, 319, Z would switch the code scheme back and forth.
- **Archive attributions.** BikeBoomPeugeot presents its 1986, 1987 and 1988 labels for the three undated brochures as a [hypothesis](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201987%20France%20Brochure/Peugeot%201987%20France%20Brochures.htm) based on which has aluminium and carbon frames. The no-suffix [cover](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201988%20France%20Adult%20Brochure/Peugeot%201988%20France%20Brochure%20Front%20Cover.jpg) carries no year. PeugeotShow files the W edition as Collection 1988.
- **No-suffix p. 8.** The [Puymorens PX SIS caption](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201988%20France%20Adult%20Brochure/Peugeot%201988%20France%20Brochure%20PY10PC,%20PY10P,%20PXSIS.jpg) reads `Équipements SHIMANO NEW 600 SIS`. In a 1987 range that is the New 600EX SIS group. The photograph is too small to show Biopace rings or the rear hub type.

Applied changes:

1. **Years and sources.** Source 311 bikes 899–931 `year_from` 1987 → 1988 (33 rows). Source 319 bikes 969–1009 1988 → 1987 (41 rows). Source 311 is now `1988 Peugeot catalogue` and source 319 `1987 Peugeot catalogue`. Each citation names its CSV and the dating evidence. Old labels and citations were `1987 Peugeot catalogue` / `1987_peugeot_spec.csv` for 311 and `1988 Peugeot catalogue` / `1988_peugeot_spec.csv` for 319.
2. **CSVs and generator.** The two gitignored CSVs exchanged filenames. Every year-scoped override for the two editions moved with its bikes: the Helicomatic, Weinmann 500/570, CTA and PSC stem, SX 440 GT, Solida 5271, Stronglight 99, Santé and 6400 cassette, Hi-Lite Road, ARIS, New Success hub, Chorus hub, Galaxie 105, Manosque Rider and PXR 80 entries. The `shimano 6400` keys and the Chorus brake key now start in 1988. The Dolomites Nuovo Record headset keeps link 2963 through a bike-scoped 1988 entry. The Sakae SP 452 named fitment is keyed to `1987 Peugeot catalogue`. Two test files follow the new years.
3. **New 600 links on source 319.** PX SIS 'Puymorens' and PG SIS were linked to 6400 rows. Following the [1987 Miyata New 600EX links](miyata.md): rear 16491/16526 4466 → **4471** RD-6208, brakes 16496/16531 966 → **972** BR-6208, headset 16493/16528 3087 → **3090** HP-6207, pedals 16497/16532 3958 → **3961** PD-6207. Hubs 16486 (was 3534), freewheel 16488 (was 10971) and cranks 16490/16525 (were 1790) are now NULL. The table does not separate FH-6208 from a threaded rear, CS-6208-6 from MF-6208-6, or FC-6207 from FC-6207-BP.

Validation: both SQL files changed the expected 76 and 12 rows and zero on replay. Readback confirmed the years, labels and all twelve specs. The generator matches live links across 121 catalogues and 25,370 specs except the 14 existing Rival 4401 differences, the same eight as before in these two catalogues. The quality report has zero errors and 1,939 review findings, down from 1,963. All 14 test suites pass.

Remaining date flags on the two editions: 2114, 2314, 2963, 5764, 8130, 8131 and 8488 end before 1988 on the W edition. 3114 (ends 1986) flags on the 1987 edition.

To restore, set source 311 bikes back to 1987 and source 319 bikes to 1988, restore the old labels and citations, exchange the CSV filenames again, revert the generator and test changes, and return the twelve specs to the old IDs given in item 3.

#### Component bounds review — 2026-12-07

Every component linked from either edition was checked for a bound, source reference or description that rested on the old years. **Applied and validated on user approval, 2026-12-07:** 17 rows, one per component below.

| Component | Old | Applied | Basis |
| --- | --- | --- | --- |
| 4108 Chorus short cage | 1987–1991, source 311 | 1988–1991, source 112 | The [2026-11-15 move](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md) from 1988 and source 112 rested on the PY CA W 'Chorus' alone. Restores both values. |
| 565 Chorus Monoplaner | 1987–1993 | 1988–1993 | The April 1988 Chorus brochure set 1988. The row later carried 1987 with source 311, so the move came from the W edition. Source 471 stays. |
| 966 BR-6400-49 / -57 | 1987–1993, source 311 | 1988–1993, source 79 | The October 1987 600 Ultegra brochure launches 6400 for 1988, and the other 6400 rows start in 1988. Source 79 is the brochure the description cites, as on RD 4466 and FD 2478. The row's source before 311 is not recorded. |
| 1008 BR-5000-49 | 1987–1989, source 311 | 1988–1989, source 81 | The December 1986 Santé launch brochure has no brake. BR-5000 first appears in the December 1987 Complete Line, marked new. Source 81 matches the other second-series Santé rows. The earlier source is not recorded. |
| 7562 CS-5000 | 1987–1989 | 1988–1989 | Created as 1988 from the 1988 catalogues and moved to 1987 for the W Santé. FH-5000 is also new in December 1987. |
| 4561 Simplex Alpha T | 1987–1995 | 1988–1995 | The [2026-11-14 move](../../../ingest-component-catalog/references/known-catalogs/simplex.md) from 1989 rested on the Bretagne, P 18SA W, Touraine and P 8SA W. Description `1987 Peugeot bikes` → `1988 Peugeot bikes`. |
| 5384 Iscaselle Triathlon | 1988–1988 | 1987–1987 | Spec 16553 on the PG 10 T is the only dated evidence. |
| 8508 ATAX PSC | 1982–1988 | 1982–1987 | The 1988 end came from the `PSC BF` on the Saint-Bernard and Tourmalet (16737, 16754). |
| 10988 Maillard CXC 700 | 1984–1988 | 1984–1987 | The 1988 end came from the PY 10 FC (16459). |
| 12225 Stronglight Serie Tandem 99 | 1982–1988 | 1982–1987 | The 1988 end came from the TM 9 G (16983). |
| 1168 Carrera 400, 1888 Stronglight 190, 8507 ATAX ASC | source 319 | source 311 | The 1988 ends stand on W edition specs 15025; 15238, 15276, 15295; and 15004, 15024, 15045. Dates unchanged. |
| 4655 SLJ6600 T | `PY 10 FC 1985, 1986, 1988` | `PY 10 FC 1985-87 France, 1988 UK` | Description only. The 1988 end stands on the [UK 1988 p. 5](https://www.peugeotshow.com/1988gb/1988gb_05.jpg) carbon build, which lists SLJ 6600. |
| 4647 S001 T | `1988 PH 8 SL / PH 18 SL / PH 50 S, 1989 Dauphine` | `1987 PH 8 SL / PH 18 SL / PH 50 S, 1988-89 Dauphine` | Description only. |
| 6826 Michelin Select | `700 x 23C on 1987-88 Peugeot … and 1988 Peugeot` | `700 x 23C on 1987 Peugeot … and 1987 Peugeot` | Description only. The Tennis Club and PH 8 SL / PH 18 SL are 1987 bikes. |
| 2439 ARIS New Success | `Dated from 1987-89 Peugeot fitment only` | `Dated from 1988-89 Peugeot fitment and the 1987 Raleigh Randonneur` | Description only. The 1987 start now rests on Raleigh spec 8851, whose exact front variant is unresolved. |

Reviewed and left unchanged:

- **6836 Hi-Lite Pro** ends in 1988 on La Bicicletta Guida '88, its source before the [Michelin review](../../../ingest-component-catalog/references/known-catalogs/michelin.md).
- **7283 SLJ A522** keeps `Peugeot fitment 1977-88` on the UK 1988 p. 5 build. **1883 Stronglight 107** has a 1988 MBK link.
- **10971 CS-6400-6** starts in 1987 on Shimano's November 1987 R-3 service instructions. **2533 FD-5000** and **4534 RD-5000** start in 1987 on the December 1986 Santé brochure.
- **2286, 3249 and 5742** (Chorus front, hubs and seat post) start in 1987 and now have no link before 1988. No record ties those starts to either edition, so they are left alone.
- **8957 AR 41.1 D** keeps 1988 on W edition links and has source 537.
- The date flags listed above are existing open questions, not products of the re-dating. The [Huret notes](../../../ingest-component-catalog/references/known-catalogs/huret.md) hold 8488 at 1987, and the 600 SH end is the open Helicomatic question.

Validation: the guarded SQL changed 17 rows and zero on replay, and a before/after readback matched the table. The generator comparison is unchanged: 121 catalogues, 25,370 specs, zero gained or changed, and the same 14 Rival 4401 differences. The quality report has zero errors and 1,938 review findings, one fewer because 5384 no longer flags. All 14 test suites pass. Three generator comments on 7562, 8507 and 8508 now state the current bounds. To restore, return each row to its Old column; the four description edits reverse by exchanging the quoted phrases.

### 1987 US Comete catalogue comparison — 2026-12-06

Printed p. 9 names Huret Rival, six-speed Maillard Helicomatic and `Mondia Italia`. The Bike Catalogs PDF embeds the same 1,000 × 652 JPEG as BikeBoomPeugeot for this page, verified byte-for-byte. The silhouette shows the short rear cage and white saddle. The front cage and cable anchor, rear limit screws, freewheel body and saddle branding are indistinct. The close-up on p. 11 covers the Ventoux and identifies its own AR 41.1 D. The French A 400A W Comète table names `Mondialita cuir` and gives a 13–24T Helicomatic, but specifies a Stronglight 200 and a CTA stem where the US page names a Nervar 3020 and an Atax PSC 90. These details establish separate builds. The French wording supports the earlier Mundialita interpretation as a lead for the US saddle. The US page and the common spelling variants alone leave the exact saddle identity open. [US brochure p. 9](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%209.jpg) · [Bike Catalogs PDF, p. 9](https://www.bikecatalogs.com/download/3889#page=9) · [French A 400A W table](https://peugeotshow.com/1988fr/1988fr_19.jpg) · [US Ventoux, p. 11](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%2011.jpg).

**Applied and validated on user approval, 2026-12-06.** Cleared **15740 → 8131** (Maillard 600 SH), **15743 → 8488** (Rival 1086-00 front), **15744 → 4401** (Rival 2850-00 rear) and **15750 → 5497** (Selle Italia Mundialita). All four specs retain their printed values, labels, bike **937** and source **312**. The generator holds apply to the 1987 `Comete` and the exact printed values. The guarded transaction changed four rows and replay changed zero. Readback verified all 18 specs on the bike. The four changed rows received normal link-change timestamps. The generator comparison across 118 catalogues and 24,877 specs found the other 14 pre-existing Huret Rival differences and zero gains or changed targets. The quality report found zero structural errors, and all 14 test suites passed. To reverse a link, require the same bike, label, value and source and a NULL link before restoring the former ID, and remove its corresponding scoped hold once the exact fitment is verified.

## 1987 US Triathlon and Galaxie Shimano 105 hubs — 2026-12-04

The US brochure's [Triathlon p. 6](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%206.jpg) and [Galaxie p. 8](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%208.jpg) both print `HUBS Shimano Frt: FH1050 Rer: HB1050` and `FREE WHEEL Shimano MF-Z012`; the CSV matches. MF-Z012 (**7209**) is a threaded SIS freewheel. It fits the threaded HB-1050-R rear and cannot fit an FH-1050 freehub. Shimano made no FH front, and HB-1050-F is the front with either 105 rear. The printed front code is therefore a misprint for HB-1050-F, and the pair link to **3524** (HB-1050-R / HB-1050-F) is verified for specs **15698** and **15718**. The Triathlon derailleur inset shows a brown/gold sprocket cluster, consistent with MF-Z012's brown finish. Do not map either spec to FH-1050 **3523**. The generator override carries a comment pointing here; no DB change.

## 1988 Peugeot — `1988_peugeot_spec.csv` (FR, data_source 319: 41 bikes, 753 specs, 154 linked)

**Re-dated 2026-12-07:** the no-suffix edition described in this section is the 1987 range. Source 319 is now `1987 Peugeot catalogue` and its CSV is `1987_peugeot_spec.csv`. Entries below written before that date call it 1988, and its `Shimano New 600` is New 600EX, not 6400. [Dating evidence](#french-w-suffix-and-no-suffix-edition-dating--2026-12-07).

- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1988.html (loaded 2026-10-31). Two image sets:
  28 bibibike.forumserv.com images (all 404, no Wayback copy) and 29 Blogger images (1000 px, bikeboompeugeot.com
  watermark) of the French "Peugeot 1988": Sommaire p. 2 (Alu p. 3, Course p. 7, Demi-Course p. 17, Ville-Tourisme p. 21,
  VTT p. 27). Image N = printed page N up to 3, then image N = p. N+1 (p. 4 missing), and N+2 from image 20 (pp. 21 and
  27, the section openers, missing); image 29 is the back cover. Spec tables: alu p. 6, racing p. 15, sport p. 16,
  touring / tandem p. 20, ville p. 26, VTT p. 31; the other pages are photo captions. Transcribed by two Sonnet
  subagents; pp. 6, 15, 16, 20, 26 re-read at full size.
- Loaded: alu A 500 Galaxie (105 New), A 400 Comète (Rival), A 300 Cosmic; racing PY 10 FC Racing Team, PY 10 P Perthuis
  (printed "Perthuis"; 1987 was "Perthus"), PX SIS Puymorens and PG SIS (Shimano New 600 = 6400), PJ 10 B Mont Cenis,
  PG 10 T Triathlon, GOLD S Gold Spécial, PG 10 PB Aravis, PGN 10 P Galibier, PC 10 Mont Faron (table names blurred;
  names from the pp. 8-11 captions); sport PH 513, PH 501, PH 10 TC / PH 15 TC Tennis Club (drop bars, racquet carrier),
  PHE 20 / 13 / 10, PE 10 LS, PE 10 S1, ladies PH 153 T, PH 15 T, P 15; touring PH 50 S, PH 8 SL, PH 18 SL, P 8 LS,
  P 18 LS, PX 80, PXR 80; tandem TM 9 G; VTT 4 L, VTT 2 L, VTT 2 GP, VTT 2 LF, VTT HB, VTT FB; from the Ville table the
  drop-bar PH 60 'La balade' and its ladies' PH 65.
- Not loaded: Ville-Tourisme PRP 20, PVD 40 / 45 / 02 / 05, PVC DT Dorotennis, PH 46, V 45 LS, V 45 M1, V 25 L; Force 8
  PL 60 / PL 65 (loaded in 1986, but 1988 has flat dural bars + bar shifter: held out as hybrid, user's "load as is"
  2026-10-31); CTB 26 F Paris Express (ladies' all-terrain commuter with kickstand, as the 1987 US City Express); juniors
  VTT 24 Rocky Mountain, VTT 20 Ranger; TH 9 G (caption only, no table row).
- Repairs: "RL 6 V." moved out of rims cells (it is the 6-speed freewheel); PH 501 lugless; PH 15 T bars dural; PHE 20
  "Rival 62-1-D / 41-1-D" split front / rear; "Club 2/ECO" read front Club 2 / rear Eco as 1986-87; PH 50 S "S00 IT" ->
  S001T (as PH 8 SL); "New Succès" -> "New Success"; Helicomatic cells prefixed 5- / 6-speed from the printed 15 / 12 V.
  PY 10 FC rear printed "SLJ 66" kept as printed.
- Overrides: Shimano New 600 -> 6400 rows (RD 4466, BR 966, hubs 3534, HP 3087, FC 1790, PD 3958; 1988+ ranges);
  Shimano 105 NEW -> 1050 (FD 2462, RD 4449, BR 953, FC 1778); VTT 4 L bare "Deore XT" bike-keyed -> FD-M730 2499 /
  RD-M730 4491; Deore cantilever -> BR-MT60 978; 'simplex slj 66' -> 4655, 'slj a 522' -> 7283, 'sja 302' -> 2549 (row
  dated 1989-95); Rival 62-1-D 8961 / 41-1-D 8957; plain Rival fronts bike-keyed -> 8488 (Ventoux, PXR 80, Aravis,
  Galibier, Mont Faron) and 'rival pilot finish' (Comète); Thun Aero Coronado -> 1445; Helicomatic 1988 wordings ->
  8131 / 8130; Maillard 700 13x21 / 13x18 and ARIS New Success rear ranges extended to 1988; Hi-Lite Road 9498 / Pro
  6836; Rims bare 'alu' -> null (was hitting 10015 Rigi-Alu).
- Left unlinked: Mavic group cells, Maillard CX 500-700 pedals and hubs (no rows), Solida, Haubtmann, Stronglight 100 /
  200, plain Thun Coronado, Simplex SX 620 / 640 variants, Huret Club 2 rear-less cells, Weinmann 500, Altenburger S3,
  Mondia-Lita, Sakae, Sugino, Lee Chi, generic cells.
- Regression: all 69 other catalogues' link counts unchanged.

- **PXR 80 rear correction, applied 2026-11-15 (user approved):** spec **16963**,
  bike **1000**, source **319**, retains `Huret Rival` but its component link
  changed **4401 -> NULL**. Original p.20 specifies 50/40/30 and 14-28, requiring
  **34T** capacity; 4401 and the later short-cage 8957 are documented at 28T.
  Added an exact **PXR 80 / 1988** rear NULL override, preserving normal matching
  elsewhere. One DB row affected, rerun zero; source text/provenance and all
  other 21 Rival links verified unchanged. All 93 local CSVs / 20,600 generated
  specs compared unchanged (this spec already generated NULL from ambiguity);
  the explicit guard prevents future relinking. Tests pass. Need generation
  and cage evidence before selecting a replacement. Full source evidence,
  original values and validation are in the
  [Huret review](../../../ingest-component-catalog/references/known-catalogs/huret.md#generic-rival-bike-link-review--2026-11-15-pxr-80-correction-applied).

## 1989 Peugeot (NL) — `1989_peugeot_spec.csv` (NL, data_source 320: 17 bikes, 301 specs, 61 linked)

- Tyre follow-up (2026-11-09, done): original printed p.30 wheel table confirms Mont Blanc HP22 700 x 22C, two-tone with reflective sidewalls. Maker not printed; identified by HP22 code and the explicit Hutchinson 1982 / 1986 tables. Spec 17209 -> new 10972 HP22 (700 x 22C), with a 1989 Mont Blanc generator entry. HP22 no longer a source gap.
- Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1989.html (loaded 2026-10-31). 81 images: 48
  bibibike.forumserv.com (all 404, as 1988) and 33 Blogger (1140 px, PeugeotShow.com watermark; the last two URLs are the
  same file). It is the Dutch "Peugeot Cycles 1989" (Vanderhulst Nederland B.V., Veenendaal; guilder prices), NOT a French
  edition: plain names (Galibier, Aspin...) with no PY / PH codes. Image N = printed page N up to 10, then N+1 (p. 11, the
  Monaco caption, is missing). Sections Race pp. 2-7, Sport pp. 8-15, Stads pp. 16-21, ATB pp. 22-25, Jeugd pp. 26-29; one
  spec table on pp. 30-31 split across img29 (model, frame, headset, crank, pedals, wheels) and img30 (derailleur, saddle /
  post, bars, brakes, accessories, sizes, colour, weight), 35 rows in the same order. Transcribed by two Sonnet subagents;
  both table halves re-read at full size. Country NL via `CATALOGUE_COUNTRY` `1989|peugeot`; values translated to English.
- Loaded: race Galibier (Reynolds 531, Campagnolo Athena, 14-speed), Aspin (lugless 501, Exage Sport LX), Cosmic (Cégédur
  alu, printed "Cedegur"), Chamonix (HLE, Exage Sport LX), Mont Blanc (Sachs Rival Aris Index), Aubisque, Avoriaz (103
  Carbolite); sport Anjou (HLE Randonneur, 18-speed), Champagne (semi-race drop bars, fenders, rack; men's and ladies'),
  Monaco (steel race bars, Positron 10-speed), Touraine (race or touring bars); ATB Alpine Express, Europe Express, VTT
  Express, Fun Star, Hudson, US Express.
- Not loaded: city Tradition, Inspiration, Orleans, Opera (3-speed hubs), Toulouse, Nice, Deauville (Positron with drum
  brakes, kickstand / coat guard); Paris Express (Stads-ATB with fenders and kickstand, as the 1988 CTB 26 F); Versailles and
  Chambord ("specificaties op aanvraag", no table row); juniors Hawai, Formule I, Bahamas, San Diego, Caraibes, Leader, Miss
  Peugeot, Rapide, Mach III, Mach I; framesets Reynolds 653, Columbus SLX, Carbon Fiber. The CSV holds only the 17 loaded rows.
- CSV notes: Cosmic saddle maker blurred ("Blue (maker name blurred)"); Hudson tyre printed "26x200" (kept with a note);
  Hudson rear printed "R-552-0s"; Cosmic Helicomatic freewheel lists seven sprockets for a 12-speed bike.
- Overrides: Exage Sport LX -> A450 series (FD-A451-B 2526, RD-A450 4516, BR-A450 7211, FC-A450 1835, HP-A450 3106, PD-A450
  3976, hubs HB-A450 3575; the crank, derailleur and hub entries were [superseded on 2026-12-22](#aspin-and-chamonix-sport-lx-links--applied-2026-12-22)); Exage Mountain -> M450 / M451 (FD 7625, RD 7182, BR 7212, FC 1833, PD 7199); Europe Express Deore
  XT -> M730 (FD 2499 / RD 4491 bike-keyed, FC 1810, HB 3550, HP 7227, PD 3967, BR 981; the HP / PD ranges were merged into
  the existing 1990+ keys, a duplicate key would silently win); Sachs Rival -> ARIS Rival (FD 2440, RD 4417 dated 1990);
  Suntour XCM -> FD-XM02 2665 / RD-XM02 4793 (matcher had 4795, dated 1980); AX-55 -> 2459; R-552 -> 7605; Galibier bare
  Campagnolo hubs -> D300 Athena 3236 and seatpost -> C0R2 5742 (bike-keyed); Campagnolo 7 speed narrow 2075; Sachs-Maillard
  Aris (initially 2121, cleared for six-speed specs 17210 and 17286 on 2026-12-06); 1989 Helicomatic wordings except the Cosmic -> 8131; Hi-Lite Competition -> 6835; Mavic Oxygen -> M6 8150; "Turbo, white" -> 5508;
  Atax Philippe Tour de France -> 2902. Null: "Aero levers" (matcher hit Gipiemme), bare "Sachs-Huret" (Avoriaz), Monaco
  "Shimano Positron" (only row dated 1980-83).
- Left unlinked at ingestion (later resolutions recorded separately): Mavic 190 NE, Maillard CX 550, Lyotard 136 (two variants), CLB GL 47-60 (three specimen variants; Cosmic later linked to family 612), Simplex SX 640,
  Sachs-Huret Rider rear, Nervar white crank, Maillard Normandie hubs, generic Weinmann / Rigida / Lee Chi / San Marco cells.
- Regression: all 70 other catalogues' link counts unchanged.

### Aspin and Chamonix Sport LX links — applied 2026-12-22

The [22 December audit](cross-catalog-notes.md#chamonix-sport-lx-drivetrain-and-hubs) found the Dutch Aspin (bike 1011) and Chamonix (bike 1013) linked to Exage Sport parts where the table prints Sport LX, 14 speeds and a seven-sprocket cluster. Shimano's August 1988 line-up lists FC-A452, FD-A452, RD-A452 and FH-A450-6/7 for Sport LX. The user approved the correction, including the hubs.

| Spec (Aspin, Chamonix) | Printed value | Old link | New link |
| --- | --- | --- | --- |
| 17157, 17192 | `Shimano Exage Sport LX Biopace 42x52` | 1835 FC-A450 | 1842 FC-A452 |
| 17158, 17193 | `Shimano Exage Sport LX` (front) | 2526 FD-A451-B | 2534 FD-A452-B |
| 17159, 17194 | `Shimano Exage Sport LX` (rear) | 4516 RD-A450 | 4536 RD-A452 |
| 17155, 17190 | `Shimano Exage Sport` (hubs) | 3575 HB-A450-R / HB-A450-F | 3573 FH-A450-6/7 |

The guarded updates checked the spec, bike, source 320, printed value and old link. Readback confirmed the eight new links with values, labels and source unchanged, and a replay affected zero rows. The four generator overrides for these values now give the Sport LX records. Before the load the comparison across 129 catalogues proposed exactly these eight changes. After it the comparison returned to the 14 existing Huret Rival differences with zero changed. All 14 tests passed and the quality report found zero errors with its review findings unchanged. 3575 now has no bike links. The headset, brake and pedal links stay on the shared A450 records, and the French Aspin keeps the links for its printed codes. To reverse, restore each spec's old link guarded by the new one and revert the four overrides.

### Cosmic Helicomatic specification — 2026-11-22

The Dutch catalogue's [wheels table, p. 30](https://www.peugeotshow.com/1989nl/1989nl_30.jpg)
lists `13x14x15x17x19x21x24` for the Cosmic and specifies a Nervar 42×52
double. The [facing table, p. 31](https://www.peugeotshow.com/1989nl/1989nl_31.jpg)
calls the bike 12-speed. These statements do not establish a six- or
seven-sprocket model. With user approval, corrected live spec **17174**,
bike **1012**, source **320**, from six-speed Maillard 600 SH **8131** to NULL.
The scoped Cosmic/1989 generator override preserves the decision on reload.

The read-only rehearsal across 118 loaded catalogues and 24,829 specs found
one generator link change. After applying it, the full comparison returned
to the pre-change baseline of 15 existing link differences. The guarded SQL
changed one row and the rerun changed zero. Live readback verified the original
freewheel text and label, catalogue source, 12-speed gearing and 42×52 crankset.
The database quality report found zero structural errors and all 14 test suites
passed. Restore the previous mapping by guarding
on the same spec, bike, label, text and source with `component_id IS NULL`,
setting it back to **8131** and reverting the scoped override if justified
by new evidence. The Maillard acquisition task still needs a dated fitment
or spares source for the later 600 SH variants.

### 1989 Dutch Anjou wheel fitment review — 2026-12-11

Before correction, bike **1017**, source **320**, had hubs **17265 → 3387**, `Helicomatic, quick release`, and freewheel **17267 → 8131**, `Helicomatic 13-15-17-21-24-28`. The hub record describes the rear Sport 36-hole version, not a front-and-rear pair. The cluster record names six-speed 600 SH; the catalogue does not distinguish it from six-speed 700 SH. Both linked records end before 1989; the fitment does not establish a date extension. The [Dutch wheels table and drivetrain photo](cross-catalog-notes.md#links-flagged-for-review--2026-12-07) do not resolve these details. The [1990 dealer listing and maker comparison](../../../ingest-component-catalog/references/known-catalogs/maillard.md#1990-brügelmann-helicomatic-cluster-listing--2026-12-05) also lack an identifying model code. A search found an [index mentioning a 1989 touring-bike survey](https://www.rennrad-news.de/forum/threads/guylaine-reiser%C3%A4der-randonneure-infosammlung.177271/), but not the survey page; its market and equipment need checking before use. A [French owner's restored P 80 Z](https://www.velovintageagogo.com/t27763p25-peugeot-anjou-1989-p-80-z) is a lead only and has a replaced hub axle.

On user approval, cleared both links while retaining the source values and added 1989 Anjou-scoped generator holds. Readback confirmed both values, labels and source; the guarded update affected two rows and zero on replay. The comparison across 121 catalogues found only 14 existing Huret differences. The quality report found zero errors, and all 14 test suites passed. To reverse, restore the original component IDs and remove the two scoped holds.

Recovered both German-market *Radfahren Extra* articles from the forum index.
The [issue 2/89 survey, PDF p. 5](https://www.rennrad-news.de/forum/attachments/1989-markt%C3%BCbersicht-radfahren-extra-2-89-pdf.1005729/#page=5)
names Shimano Exage Mountain gears and brakes. The [issue 4/89 comparison,
printed p. 8](https://www.rennrad-news.de/forum/attachments/1989-vergleichstest-radfahren-extra-4-89-pdf.1005731/#page=3)
also describes an Exage-equipped test bike. The Dutch catalogue lists
Simplex derailleurs and Lee Chi brakes. The German test is evidence of a
different build and does not identify the Dutch Helicomatic wheels.

The French P 80 Z table also names Simplex derailleurs, but gives a
six-speed 14–28T cluster and no hub make. Its wheels cannot corroborate
the Dutch 13–28T Helicomatic build. A Dutch listing described an
anthracite 54 cm Anjou with Simplex, Stronglight triple, CTA stem and
Vetta racks, a closer match to the Dutch build. The listing has expired
and its surviving text gives no hub or cluster detail.
[French Randonneur table](https://www.peugeotshow.com/1989fr/1989fr_spec2.jpg) ·
[Dutch specimen listing](https://www.marktplaats.nl/v/fietsen-en-brommers/fietsen-racefietsen/m2455665668-peugeot-anjou-vintage-racefiets-54-cm-opknapper-schuurvondst).

The Elessar workshop photos show a Maillard-marked front hub, a bare
Helicomatic rear hub and the installed lockring on a blue Anjou. The
owner's later write-up links his road test under the **PX 80 W** model code.
The [W-edition review](#french-w-suffix-and-no-suffix-edition-dating--2026-12-07)
assigns that French range to 1988. Its Anjou uses a five-speed 14–28T
Helicomatic cluster and Weinmann cantilevers. The workshop photos are
a reference for the earlier build. The six-speed Dutch bike still needs
its own published hub and cluster details.
[Hub photos, frames 1655–1662](https://www.elessarbicycle.it/5210/) ·
[Installed lockring, frame 1484](https://www.elessarbicycle.it/lofficina-in-casa-capitolo-ventiquattro-rimozione-pacco-pignoni-e-ruota-libera/) ·
[Owner's build history and road-test link](https://www.elessarbicycle.it/passepartout/).

The Dutch catalogue's full rear-wheel photo shows spoke spacing consistent
with 36 spokes. The rack and stays obscure several nipples. The drivetrain
close-up leaves the shell and freewheel markings unreadable. The wheels
table gives 13–15–17–21–24–28T. Maillard's six-speed 600 SH catalogue example
uses 20T in the fourth position of a similar combination. The six-speed
700 SH parts chart permits the Dutch sequence, starting with SHF 13T and
SHB 15T followed by four SHA sprockets. Compatibility leaves the actual
fitment open. Readback confirmed both wheel links are still NULL.
[Rear wheel, p. 8](https://www.peugeotshow.com/1989nl/1989nl_08.jpg) ·
[Drivetrain, p. 9](https://www.peugeotshow.com/1989nl/1989nl_09.jpg) ·
[Wheels table, p. 30](https://www.peugeotshow.com/1989nl/1989nl_30.jpg) ·
[Maillard parts comparison](../../../ingest-component-catalog/references/known-catalogs/maillard.md#700-sh-sprocket-positions-and-dutch-anjou-comparison--2026-12-11).

**Dutch specimen and test search, 2026-12-14.** This read-only search
found no new Dutch-market evidence. Marktplaats returned no Anjou
bicycle for `peugeot anjou`, and 2dehands returned no results. Web
searches combining Anjou with Helicomatic, Dutch classifieds or the
Dutch magazines *Fiets* and *Op Pad* found no listing or test. The
Vélo Vintage Agogo search found only French threads, including the
P 80 Z thread above. Its specimen has a Sachs-Huret Classic 2000 rear
and Weinmann brake levers, and the owner reports a six-sprocket
Sachs-Maillard freewheel and `Maillard 89` hubs without tooth counts.
It does not match the Dutch Simplex/Lee Chi build.
[Forum search](https://www.velovintageagogo.com/search?search_keywords=anjou+helicomatic) ·
[P 80 Z thread, p. 1](https://www.velovintageagogo.com/t27763-peugeot-anjou-1989-p-80-z).

**Rear spoke count, 2026-12-16.** The [page 8 photograph](https://www.peugeotshow.com/1989nl/1989nl_08.jpg)
supports **36 rear spokes**. On the 1240 × 1741 scan, I marked 22 spoke
positions clockwise along the rim from (683, 1007) through the bottom to
(263, 657), measured from the top left. I skipped one position behind the
lower chain run. Fitting equally spaced points on a circle under perspective
gave about 1 pixel RMS error for 36 spokes, versus 6 for 32 and 3.5 for 40.
As a separate check, the 36-spoke fit predicted four positions on the upper
right at (630, 714), (658, 756), (679, 802) and (693, 852), each within
about four pixels of a visible spoke end. This establishes the likely count
on the pictured wheel without assuming the hub model.

The [Velosaloon listing](https://www.velosaloon.com/products/maillard-700-helicomatic-rear-hub-with-36-holes-from-1989)
also describes a 36-hole Helicomatic as a 700. Its
[importer advert](https://www.velosaloon.com/cdn/shop/files/Helicomatic.jpg?v=1731167808)
illustrates a 700 quick-release hub but gives no Anjou fitment. The
[page 9 close-up](https://www.peugeotshow.com/1989nl/1989nl_09.jpg) shows
the skewer nut and derailleur over the cluster, with no readable shell,
body or sprocket code. The Dutch dealer and regional newspaper search
found no matching build sheet or advert. [Het Fietsenstation 3697](https://fietsenstation.nl/fietsen/fiets/peugeot-anjou-damesfiets-3697)
is a three-speed women's bike. Live specs **17265** and **17267** on
bike **1017** still match the Dutch CSV and retain NULL links.

**Dutch dealer literature, 2026-12-19.** The Dutch catalogue names Vanderhulst Nederland B.V., Wageningselaan 10, Veenendaal, beneath the blank dealer stamp panel. This gives an imprint and address for identifying a Dutch dealer sheet. A search under the company name and address found no 1989 Anjou parts list. The separately indexed 36-page 1989 dealer catalogue is the US edition. Its last page gives the Cycles Peugeot USA warranty and Carlstadt, New Jersey headquarters. [Dutch back cover](https://www.peugeotshow.com/1989nl/1989nl_32.jpg) · [1989 dealer catalogue, PDF p. 36](https://www.bikecatalogs.com/download/3891#page=36).

The Anjou row on Dutch p. 30 specifies quick-release Helicomatic hubs and a 13–15–17–21–24–28T freewheel. Page 9 names Maillard among suppliers for the sport range, but the Anjou photograph shows no legible hub or sprocket code. Live readback under source 320 confirmed the catalogue values and NULL component IDs for hubs 17265 and freewheel 17267. [Dutch wheels table](https://www.peugeotshow.com/1989nl/1989nl_30.jpg) · [Sport range text and Anjou drivetrain](https://www.peugeotshow.com/1989nl/1989nl_09.jpg).

## 1989 Peugeot (FR) — `1989_peugeot_fr_spec.csv` (FR, data_source 321: 23 bikes, 435 specs, 81 linked)

- **Dauphine brake transcription, 2026-12-08.** The PH 50 Z row gives Altenburger S3 alloy side-pull brakes with double-lever racing grips. Hand rests are printed for the adjacent P 80 Z Anjou. Removed the copied words from spec **17733** and the matching CSV cell. Readback verified the in-place correction, with the component link still NULL pending a qualifying S3 parts source. [French Randonneur table](https://www.peugeotshow.com/1989fr/1989fr_spec2.jpg) · [Altenburger reconciliation](../../../ingest-component-catalog/references/known-catalogs/altenburger.md#applied-changes-and-validation).

- Source: https://www.peugeotshow.com/1989fr.html "Collection 1989 - France" (loaded 2026-10-31). 43 linked images
  (`1989fr/1989fr_NN.jpg`, 831-867 px): photo pages, spec tables spec1, spec2, spec4, spec6 and price lists tarif1 / tarif2.
  The page links spec2 twice (from the spec3 thumbnail); `1989fr_spec3.jpg` exists unlinked and holds the Course Homme
  continuation + Course Dame table; spec5 is 404. Table columns: Modèles | Cadre/Fourche | Tailles / Coloris | Direction |
  Pédalier | Roues | Transmission | Guidon | Freins | Pédales | Selle | Accessoires / Poids. Transcribed by two Sonnet
  subagents (verbatim French + English CSV); spec1-3 re-read at full size. Country FR through the `_fr` filename token
  (the Dutch edition is the plain `1989_peugeot_spec.csv`).
- Edition evidence, 2026-11-28. Peugeot's tariff No. 003 prints 3 July 1989 and lists C 531 HB Z Savoie on the first sheet and CY 80 B Z Cyclo on the second. The Cyclo table also dates its frame-size change to March/April 1989. The tariff identifies the bikes, and the technical tables supply the headset names. [Tariff first sheet](https://www.peugeotshow.com/1989fr/1989fr_tarif1.jpg) · [Tariff second sheet](https://www.peugeotshow.com/1989fr/1989fr_tarif2.jpg) · [Savoie specifications](https://www.peugeotshow.com/1989fr/1989fr_spec1.jpg) · [Cyclo specifications](https://www.peugeotshow.com/1989fr/1989fr_spec2.jpg)
- **Citation applied and validated on 2026-11-28.** Source 321 now includes the original `1989_peugeot_fr_spec.csv` filename, the tariff date and all four URLs above in a 248-character citation. Readback verified the complete citation and the existing label, type, FR market, 23 bike references and 435 associated specs. The guarded update affected one row and replay affected zero. To reverse, confirm the current citation matches the applied value before restoring `1989_peugeot_fr_spec.csv`.
- Loaded: spec1 Course Homme C 653 MAB Z Racing Team (Mavic group), C SLX CB Z Dolomites (Athena), C 531 SB Z Galibier
  (6400 Ultegra), C 531 HB Z Savoie (New Success), P SIS B Z Aspin (Sport LX A 450), P 513 B Z Vanoise, P 501 B Z Ventoux,
  PHE 20 Z Mont-Blanc, PE 13 D Z Saint-Bernard; spec3 PE 10 D Z Aubisque, P 10 S Z Avoriaz, P 10 SA Z Lautaret and Course
  Dame PE 15 B Z Cannes, PE 153 Z Monaco, PE 15 Z Cassis, P 15 Z Lavandou (ladies' sport frames, tessinois bars on the last
  three); spec2 Demi-Course P 8 LS Z Touraine, P 8 SA Z Bourgogne, P 18 LS Z Bretagne, P 18 SA Z Aquitaine (ladies',
  flat bars) and Randonneur CY 80 B Z Cyclo, P 80 Z Anjou, PH 50 Z Dauphine.
- Not loaded: P 80 S Z Vincennes (flat painted bars, 700 x 28C cross tyres, kickstand: hybrid, as the 1988 PL 60); spec4
  Fillette / Garçonnet (Miss 45 / 40 / 35, Mach 3 / 2 / 1, Pole-Position); spec6 Ville (Opéra, Élysée, Tradition VH 45 /
  VH 40, Orléans, Reims, Chartres) and Tourisme (PH 46 Chambord, PH 41 Fontainebleau, Langeais, Chenonceaux, Blois,
  Amboise, Cheverny: hub gears or 3 / 5 / single speed, raised or Dutch bars, mudguards, chain guards).
- CSV notes: Mont-Blanc front "AV: 62-1D" written "62-1-D"; Mont-Blanc has no colour printed; Cyclo 56 until 03.89,
  57 / 58 from 04.89; Saint-Bernard rear printed "501 GT/SP" and the Aubisque / Cannes / Cassis / Monaco rears "SOI T/SP" /
  "SOI GT/SP" kept as printed (unlinked).
- Overrides (1989-ranged unless noted): Galibier 6400 Ultegra -> FD 2478, RD 4466, BR 966, FC 1790, HP 3087, hubs 3534, PD
  3958, SL-6400 6144, cassette CS-6400-7 1199 (bike-keyed, in Freewheels: the Freewheel label resolves there); Aspin Sport
  LX A 450 / A 452 -> A450 rows (FD 7184, RD 4516, hubs 3573, BR 7211, FC 1835, HP 3106, PD 3976); Savoie New Success ->
  FD 2439, RD 4412 1st Gen., shifters 6110, Modolo Mach 1 877; Mont-Blanc 62-1-D -> 8961, Aris Rival 6-speed freewheel (initially 2121, cleared for spec 17575 on 2026-12-06);
  Dolomites Athena RL hubs -> 3236; SXA 32 / 33 -> 2578 / 7312; Foret rear -> SX Foret GT 4565; Dauphine "SO 01 T" -> S001
  T 4647 (as 1988); Sachs-Huret Eco SP -> 4399 (matcher hit Huret Eco 1980-86); Strong-Light A9 / A9H -> 3112; Mavic 630
  -> 1641; Mavic MA 40 -> 5077; "Turbo, white leather" -> 5508; Anjou "SX 440 GR/SP" reuses the 1987 misprint key (4622).
  Null: Dolomites "Athena synchro" shifters (matcher hit the 1992 Ergopower row); bare "700 x 25C" tyres, made global.
- Wolber fix: bare "700 x 25C" had linked the 1984 Peugeot FR PH 10 M / P 10 S / P 10 L and GB PH 10 L Criterium tyres
  to 9587 Wolber 700 x 25C Tandem; the global null plus a one-off UPDATE (bike_spec 12105, 12124, 12142, 12415) cleared them.
- Left unlinked: bare Mavic hubs / derailleurs, Maillard 700 7-speed freewheels and hubs, Maillard CX 500 / 550 / 700 SS
  pedals, Mondialita, GTI and Ideale saddles, Peyrard, Haubtman, Solida, generic cells.
- Regression: all other catalogues unchanged apart from the four 1984 Wolber rows above.

## Link pass from /linkCoverage — 2026-10-24

- 1982 (NL) "Sedisport, 114 links, Delta treated" (5) -> 1402 Sedis Sedisport Delta, as the 1980 108-link value. 1984 (FR 3, GB 2) bare "Turbo" saddle -> 5508 Selle Italia Turbo (ranged 1980-90). +10 links; no other catalogue changed.
- 1984 PCA 10: Front Derailleur "Huret Duopar" deleted (Duopar is a rear mech; the cell repeated the rear). CSV cell blanked (untracked).

## 1979 PK 10 and PKN equipment comparison — 2026-12-05

French p. 6 says the PKN 10 is the same model as the PK 10 with Michelin Elan tyres, and the PKN 13 is the PKN 10 with a Stronglight 49 D triple. The hub and handlebar wording comes from the shared PK 10 specification. The photo captioned PKN 10 shows small flanges, while the hub labels and bar markings are unreadable. The PK 10 text specifies a dural racing bar and gives neither maker nor code. Same-year PK 10 and PKN 13 already carry that generic bar wording. The sister-edition identification in the November 30 notes below was provisional for this French PKN 10. [French catalogue, printed p. 6](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201979%20France%20Brochures/Peugeot_1979_French_Full_Brochure_Page6_BikeBoomPeugeot.JPG).

The shared hub text specifies small-flange quick-release Normandy in dural. The dated R. J. Chicken distributor page separately offers standard **8137** and De-Luxe Competition **8136** in this construction. The latter has a stated 510 g weight for the pair. The French page gives neither grade, weight nor a readable label. The existing target **3389** represents a red-label low-flange front specimen. [R. J. Chicken parts catalogue, p. 3](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_from_R_J_Chicken_catalogue_1979-11-07.pdf#page=3) · [Red-label Normandy record](https://velobase.com/Pages/ViewComponent.aspx?id=76c3b1f9-f5b4-4862-8406-618ca5cb7f4f).

**Applied and validated, 2026-12-05.** Cleared hub links **2657/2673/2691 → 3389** with the original wording retained. Changed handlebar **2681** from `Atax Franco Italia 352 course, dural` → **2897** to `Course, dural` with a NULL link. Readback verified source **40** and one spec per affected label. The PFN 10 handlebar **2734 → 2897** and PSVN 10 hub **11817 → 3389** retained their links. To reverse, match the same row identities, applied values and NULL links before restoring **3389** on the three hubs and the previous text and **2897** on the PKN 10 handlebar. Revert the scoped generator entries together. [Batch validation](cross-catalog-notes.md#links-flagged-for-review--2026-12-03).

## PSVN 10 hub and PH 15 front derailleur evidence — 2026-12-05

**1983 Dutch PSVN 10, hub spec 11817.** Peugeot prints `Maillard Competition naven` for the hubs and `Maillard Helicomatic 13 x 14 x 15 x 17 x 19 x 21` for the freewheel. The dedicated Helicomatic lockring establishes the rear mounting system. The front has small flanges in the catalogue photograph, with an unreadable hub label. On the same page Peugeot names the ground axle cones on the PVN 10 and calls out 700 Pro hubs on the PXN 10 and PX 10 Du. The 1984 Dutch PSVN 10 repeats Helicomatic and the same six ratios on a chestnut-brown build. The adjacent PRO 10 entry distinguishes the Maillard 700 hubs from the Helicomatic system at the rear. [1983 Dutch catalogue, p. 18](https://peugeotshow.com/1983nl/1983nl_18.jpg) · [1984 Dutch catalogue, p. 9](https://peugeotshow.com/1984nl/1984nl_09.jpg) · [VAR tool 524](https://ebykr.com/library/var-tool-catalog/).

The previous target **3389** describes a red-label Luxe Competition front specimen. The earlier PSV 10 S comparison leaves the front grade uncertain. The rear grade and drilling are also unresolved, including whether it is the Sport 36-hole rear represented by **3387**. The exact freewheel series remains open under **11819**. [Red-label front specimen](https://velobase.com/Pages/ViewComponent.aspx?id=76c3b1f9-f5b4-4862-8406-618ca5cb7f4f).

**Applied and validated on approval, 2026-12-05.** The guarded update cleared **11817 → 3389**. Readback verified bike **680**, label **12** (`Hubs`), `Maillard Competition`, source **256**, a NULL link and one row for the label. Replay affected zero rows. The generator's scoped NULL override preserves that outcome on future imports. The live comparison across 118 catalogues and 24,870 specs returned the 15 baseline differences. The integrity report found zero errors and all 14 test suites passed. To reverse, restore **3389** only if the same row identity, wording, source and NULL link still match, and revert the scoped override.

**1982 Dutch PH 15, front spec 13634.** Peugeot prints `VOOR: Simplex Prestige` and gives a separate rear model, 810T. The H 10 on the same page pairs that same front wording with an S001T rear. The 1982 and 1983 Dutch photographs show the orange spaced-tube build, with the front derailleur code unreadable. The 1982 French page gives only the Simplex brand and a different chainring combination, 48×36 against 45×52 in the Dutch edition. [1982 Dutch catalogue, p. 20](https://peugeotshow.com/1982nl/1982nl_20.jpg) · [1983 Dutch catalogue, p. 15](https://peugeotshow.com/1983nl/1983nl_15.jpg) · [1982 French catalogue, p. 6](https://bikeboompeugeot.com/Brochures%20France/Peugeot%201982%20France%20Brochure/Peugeot%201982%20France%20Brochure%20Pg6.jpg).

Evian's No. 70 catalogue names the Prestige AV.223. No. 77's service table on printed p. 13 lists common parts **1922**, **1923** and **1928** for AV.223 and SA02. The shared hardware limits identification from the catalogue silhouette. Simplex's 1981 catalogue lists SA02 and SA12 separately. The existing **13634 → 2583** follows the prior decision to retain the unranged Prestige front record provisionally. A build-specific parts listing or a published photo with a readable model code could resolve the fitment. [Evian No. 70](https://ebykr.com/library/simplex-1970-catalog-evian-simplex-catalogue-no-70/) · [Evian No. 77](https://ebykr.com/library/simplex-1977-catalog-evian-simplex-catalogue-no-77/) · [Simplex 1981](https://ebykr.com/library/simplex-1981-catalog/) · [Earlier Prestige review](../../../ingest-component-catalog/references/known-catalogs/simplex.md).

## 1980 Dutch PL 8 M derailleur line — applied 2026-12-06

The Dutch PL 8 M page prints one derailleur line, `derailleur vóór: Simplex Prestige, gewicht 272 gram`. The weight belongs to the rear. S001 T/P Prestige **4647** is 272 g in the 1978 and 1981 Simplex lists, and the Prestige-type fronts are 144 g. Elsewhere in the same catalogue a weight is printed only for a rear, and the Prestige front is given by tooth capacity: PBN 10 prints `Vóór: Simplex Prestige, capaciteit 14 tands; achter: Simplex SX810T, capaciteit 30 tands`, and the five-speed PX 41 M prints `Derailleur: Simplex SX810T, gewicht 302 gram`. The 1982 Dutch edition repeats the build (Nervar 5570, 45 × 52, 15.5 kg, Mafac S) and prints the plural `derailleurs: Simplex Prestige`. Beside it the PX 8 M prints `Vóór: Simplex SA12, gewicht 144 gram; achter: Simplex SX810T, gewicht 302 gram`. The 1980 portrait shows black-bodied front and rear mechanisms. The French Sport table gives no derailleur for its PL 8 M and describes a different build, 700C with 40 × 50 rings. [1980 Dutch p. 11](https://www.peugeotshow.com/1980nl/1980nl_11.jpg) · [p. 10](https://www.peugeotshow.com/1980nl/1980nl_10.jpg) · [p. 28](https://www.peugeotshow.com/1980nl/1980nl_28.jpg) · [1982 Dutch p. 7](https://www.peugeotshow.com/1982nl/1982nl_07.jpg) · French Sport panel `AnyConv.com__13.jpg` on the [1980 blog post](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1980.html).

On the user's decision the line is read as covering both mechanisms. This supersedes the transcription note that the PL 8 M rear derailleur is not named. The CSV row gained `Simplex Prestige` under Rear Derailleur, and the generator's existing 1980–87 rear mapping produced one insert: spec **26895** on bike **595**, label **17**, `Simplex Prestige`, source **250**, linked to **4647**. Front spec **10549 → 2583** is unchanged and stays provisional with the other Prestige fronts. Replay affected zero rows. The scoped generator comparison shows 176 unchanged mappings, the integrity report has zero errors and no finding on 26895, and all 14 tests pass. To reverse, delete 26895 guarded by that bike, label, value and link, and blank the CSV cell.

The French 1980 table, as loaded, names the PBN 10 front `Simplex SA 12`, where the Dutch page says `Simplex Prestige` with a 14-tooth capacity. SA12 **2586** is a 14-tooth double front. This is a lead for the open [Prestige front question](#psvn-10-hub-and-ph-15-front-derailleur-evidence--2026-12-05), which also covers Dutch specs 10549, 10565 and 11447.

### Dutch Prestige front derailleur comparison — 2026-12-06

The 1980 Dutch PBN 10 page gives 45 × 52T, a five-sprocket freewheel and 14T front capacity. Its 1982 Dutch successor keeps the same chainrings and Prestige wording while changing to a six-sprocket freewheel and a different frame finish. The separate German PBN 10/D uses a 42 × 52T Stronglight TS and names only Simplex front and rear. The French SA12 listing also applies to a 42 × 52T build. January 1981 Simplex gives 14T to both SA02 and SA12, so the Dutch capacity cannot distinguish them. The PBN portraits leave the cable stop orientation and second adjustment screw indistinct. [1980 Dutch p. 28](https://www.peugeotshow.com/1980nl/1980nl_28.jpg) · [1982 Dutch p. 14](https://www.peugeotshow.com/1982nl/1982nl_14.jpg) · [German PBN 10/D panel](https://www.bikeboompeugeot.com/Brochures%20Germany/Peugeot%201979-1980%20Germany%20Brochure/Peugeot%201979%201980%20Germany%20Brochure%20PF10,%20PFN10,%20PBN10.jpg) · [Simplex January 1981, PDF p. 12](https://bulgier.net/pics/bike/catalogs/Simplex-81/Catalog_Jan_1981_R.pdf#page=12).

Dutch p. 7 explicitly labels the photograph as PX 8 M and lists the PL 8 M as unpictured. The PL 8 M paragraph gives `Simplex Prestige` under its differences from the PX 8 M, whose separate entry explicitly names SA12. The German PL 8 M/D panel gives a cottered crank and describes its equipment by reference to the German PX 8 M/D. Live readback confirmed eight Dutch 1980/82 front links to **2583** (10549/10565/11447/11482/11593/11608/11623/13634). Those links follow the earlier user decision to retain the Prestige row provisionally. Its live date range is 1964–1982. That range does not identify the individual builds. A Dutch parts list or a published close-up showing the adjustment screws and cable stop would allow more specific identification. [1982 Dutch p. 7](https://www.peugeotshow.com/1982nl/1982nl_07.jpg) · [1980 Dutch p. 11](https://www.peugeotshow.com/1980nl/1980nl_11.jpg) · [German PL 8 M/D panel](https://www.bikeboompeugeot.com/Brochures%20Germany/Peugeot%201979-1980%20Germany%20Brochure/Peugeot%201979%201980%20Germany%20Brochure%20PL8%20J8.jpg) · [Prestige link decision](../../../ingest-component-catalog/references/known-catalogs/simplex.md#prestige-front-override-decision--2026-10-28).

**2026-12-14, Dutch parts catalogue lead and PBN 10 code check.** BikeBoomPeugeot's parts index shows the cover of Peugeot's Dutch-market *1982/83 Catalogus Peugeot Fietsen*, labelled *Onderdelen/Accessoires/Prijslijst*. The index embeds an unlinked cover thumbnail. The interior pages are the next source to locate for a model-to-part cross-reference. [Parts index](https://www.bikeboompeugeot.com/Parts%20and%20Accessories/Parts%20%26%20Accessories.htm) · [Dutch cover](https://www.bikeboompeugeot.com/Parts%20and%20Accessories/Peugeot%201982-1983%20Nederland%20Parts%20Catalogue%20Front%20Cover%20Thumbnail.jpg).

The [1982 Dutch brochure, p. 14](https://www.peugeotshow.com/1982nl/1982nl_14.jpg) puts **SXA22** in the right-hand column under the unpictured **PFN 10** and gives **Simplex Prestige** in the separate **PBN 10** entry at lower left. This resolves the apparent SXA22 lead from the [PBN 10 forum discussion](https://www.velovintageagogo.com/t21097-derailleur-avant). The 1983 Dutch brochure adds a PL 8 M portrait, but its component detail and the PH 15 and PBN 10 portraits leave the cable stop and adjustment screws indistinct and give no front model codes. The earlier links to 2583 remain provisional. [1983 PL 8 M, p. 12](https://peugeotshow.com/1983nl/1983nl_12.jpg) · [PH 15, p. 15](https://peugeotshow.com/1983nl/1983nl_15.jpg) · [PBN 10, p. 17](https://peugeotshow.com/1983nl/1983nl_17.jpg).

## Generic linked wording — named or unlinked, applied 2026-11-30

Rule: a linked spec must name its part. Where recorded evidence identifies the
part, the generic catalogue wording is replaced by the part name and the link
stays. Where only a matcher assumption supported the link, it is cleared and
the catalogue text kept. 138 specs changed: 67 named and 71 unlinked. The
generator reproduces both through `PEUGEOT_NAMED_FITMENTS`, and the
generator/live comparison is unchanged from its baseline.

- **Handlebars.** Sister editions name the bar on the same model. The
  1979–80 PSN/PKN/PFN 10 `Course` bars were **relinked from 2901 to 2897**
  `Atax Franco Italia 352 …`, because the 1978, 1980 (NL) and 1982 copies
  print Atax Franco Italia. PX 8 M, PL 8 M and PX 18 MC (1980–83), plus the
  Atax-printed bars, read `Atax Philippe Franco Belge 354 …` (2901) from
  their `Atax race bend` sisters. Every other unbranded `Course`, `Course
  type`, `Dural course` and `Aluminium race bend` bar (55 specs) and the
  1974–76 PX 60 `Philippe Dural` (3, no model in any edition) are **unlinked**.
  The only basis for them was the assumption that Peugeot's unbranded French
  bends are Philippe's. The [1980 French PX 10 S review](#1980-french-px-10-s-handlebar--2026-12-19) supersedes the 354 attribution for that bike.
- **Unlinked, ambiguous:** 1979 `Maillard (dural) large flange quick
  release` hubs (3391 oblong-hole Normandy vs 8138 Normandy large-flange Q/R
  and 3393 700 Professional). Also `Super Champion … dural` rims (Competition
  vs the Record du Monde named elsewhere), `San Marco, dural/lightweight`
  posts (G.S. was an assumption), the 1980 `Simplex SLJ` lever (SLJ 5005–5008
  all fit) and the 1983 `Weinmann centre-pull, quick release` (CP 631/751 is
  also 1983).
- **Named from recorded evidence:** Spidel SLJ A522 / SLJ 5500 CP (1980
  editions print them) and Simplex Super LJ A500 / 5000. Sachs Huret Club AS
  (Eco S set) follows Huret's 1982 leaflet. Also Shimano FD-Z202 (Z501 group),
  Simplex SLJ 6164 / SX 1500 posts by group tier, Spidel SLJ 4164 fluted,
  SunTour SP-2000 XC, Mafac Course 130 (Dural Promotion, lever code 13x) and
  the MAFAC Cyclo-Tandem (user-approved 2026-11-07). The rest are Shimano 600
  Ultegra CS-6400-7 (Galibier group), Maillard 700 6-speed, CLB GL 47-60,
  Campagnolo Syncro II (Athena), Sachs Huret Rival ARIS Classic 3000 and
  Simplex SX Index. The misprints `Shimano B 10` and `Spidel 57` now read
  Stronglight B10 and Spidel S7.
- Values that already name the part were left as printed. These include
  code-spacing variants (SX 410 T, SJA 102), Mondia-Lita/Mondialita and
  Helicomatic (Maillard 600 SH).

## Judgement calls — 2026-10-30

- Seatposts: "Simplex aluminium" / "Simplex dural" picked by the bike's Simplex tier: 1982 / 1984 PX 10 DU (SX 610) -> 5901 SX 1500 (bike-keyed range); 1984 PY 10 LS, PRO 10, PY 10 FC (SLJ 5500 / 6600) -> 5904 SLJ6164. 1977 (DE) PS / PSN 10/E "San Marco, dural, 26.6mm" and 1978 PS / PSN 10 "San Marco, lightweight" -> 5882 G.S. earlier version (unnamed San Marco post taken as the plain G.S.). +9. Left: 1982 PH 12 "Simplex Dural, 24 mm", 1976 PY 10 "Simplex dural, anodised".
- Handlebars (2026-10-30): 1984 (GB) PGN 10 US Routier / Paris-Nice "CTA" -> 2782 ATAX CTA (Weinmann 506 with standard levers, so not the aero-cable CTA; steel would be named); 2782 dated 1984 on this catalogue. +2. 1970-76 "Racing bend" (13) left unlinked by decision: no maker printed, and 2901 Franco Belge 354 starts 1979.
- Freewheels and rims (2026-10-30): 1980 (NL) PKN / PVN 10 "Maillard Normandy 14-15-17-19-21-24" -> 8129 Normandy Sport 6-speed (same text as 1982; row redated 1982 -> 1980); 1984 (GB) PY 10 LS "Maillard 700 13-14-15-16-17-18" -> 2114 700 Course (straight block; row to 1984; the 1983 FR copy of the text is on a skipped bike); 1978 PA 10 LE "Record du Monde, drilled for tubulars" -> 5189 Super Champion Record du Monde. +4.
- Saddles (2026-10-30), left unlinked by decision: 1978 PS / PSN 10 "San Marco Gilux race" (GI-LUX 311 undated vs 312 from 1980); 1982 / 1984 "Selle Italia CX" (no row; Selle Royal CX only on a misprint).
- 2026-10-24 calls settled (2026-10-30): bare "Spidel SLJ" on the 1981 PRO 10 / PY 10 S and 1982 PRO 10 -> rear 7309 SLJ5500 CP, front 7283 SLJ A522 (the same models print SLJ 5500 CP / SLJ A522 in 1980; the 1982 PY 10 S front is the A422, so the front pick is the user's call); 1981 PK 10 / PKN 10 "Simplex SJA" -> 2573 SJ A102 (bike-keyed; both print SJA 102 in 1980). +8. Left unlinked by decision: 1981 PX 10 S / PSV 10 / PFN 13 "Simplex SJA", 1982 "Lightrace Luxe" headsets, 1983 "Maillard 700 Pro" hubs, 1982 "Mafac Promotion" levers. The 1980 PY 10 S "Spidel SLJ" shifter is untouched (no override in Shifters).
- 1985-86 link pass (2026-10-30): Shimano FD-Z202 -> 2542 and RD-Z501 GS -> 4544 (US Avoriaz, Iseran, City / U.S.
  Express wordings); Huret Rival front and the FR "Rival (set)" -> 8488 Rival 1086-00; Corbier "Huret Eco S" front ->
  8796 Huret Eco (front), rear moved 4301 -> 8485 Sachs Huret Eco S 2830-00 (one-off UPDATE, 2 specs); ATAX ASC stems
  -> 8507, "CTA, alloy, aero" -> 6452, "Atax, alloy, aero" -> 6449; "CTA, alloy, bike ribbon" bars -> 2782; Maillard
  700 Super Plus -> 2127, 5-speed 700 -> 2113; Weinmann 610 -> 1136, 500 with QR -> 1125; 1985 PY 10 FC / PRO 10
  "Simplex alloy, expander binder" -> 5904 (SLJ tier). +33: 1985 31 -> 33, 1986 FR 81 -> 84, 1986 US 81 -> 109. Left:
  Huret Club 2 (Club II 1978-80 vs Sachs Club 1984), Simplex SX 640 (no row), and the no-row parts listed above.

- 2026-11-06 crankset pass: 1989 Peugeot (FR) "TA alloy, cyclotouriste model, 32x42x52" -> 1856 Spécialités TA Cyclotouriste (1856 year_to 1983 -> 1989). +1. 1974 "Stronglight Competition 53, light alloy" left unlinked: 9501 Stronglight No. 53 (1974) now exists but describes chrome steel cranks.


## 1981 tandem brake links — 2026-11-07

- User-approved: TH 8 / TM 8 brake specs 10989 / 11000, "Mafac cantilevers
  front, Maillard drum rear", linked to 845 MAFAC Cyclo-Tandem (1964-1982).
- Original 1981 catalogue image 10 re-read: front Mafac cantilevers, rear
  Maillard drum; TM 8 is the same equipment in the men's/mixte frame.
  Source: https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1981.html
- Model identification is an inference: the same TH 8 / TM 8 explicitly
  specify Special Cyclo-Tandem brakes in 1980 and 1982. The 1981 wording
  does not name the model. The link represents the front Mafac brake;
  the full combined text retains the Maillard rear drum information.
- Generator override uses the exact normalized value, year 1981, and bike
  names TH 8 / TM 8. No component date changes. All 81 CSVs regenerated
  before/after: only these two links changed (6074 -> 6076 generated links).
- Applied `/tmp/peugeot-1981-tandem-brake-links.sql`: two rows affected;
  read-back confirmed both and rerun affected zero rows. Live Brakes
  coverage 623 -> 625 of 1013 specs.

## Puymorens six-speed Ultegra cassette links — 2026-11-09, user approved

- Specs **15057**, 1987 PX SIS W 'Puymorens', `6-speed, Shimano 6400 cassette, 13x24`, and **16488**, 1988 PX SIS 'Puymorens', `6-speed, Shimano New 600 SIS`, -> new component **10971 Shimano CS-6400-6, 600 Ultegra (6sp)**, dates 1987-1988. Both have FH-6400 hub links; 1988 is a group/freehub-based identification. Original spec text, Freewheel label and source_ref unchanged.
- Manufacturer evidence: R-3 service instructions (November 1987, source 372) name six-speed CS-6400; SL-BS50 S-1 instructions (September 1988, source 373) explicitly name CS-6400-6 with FH-6400-6 / FH-1051-6. URLs and component details are in Shimano catalogue notes. These replace the earlier missing-six-speed-row decision; seven-speed 1199 remains separate.
- Added bike/year-specific Freewheels overrides; applied `/private/tmp/cassette-review-2026-11-09.sql` with two Bianchi links and Mavic correction. All 81 CSVs compared: exactly four links changed, 6066 -> 6070. Rerun zero rows. Freewheel-label coverage **332/845 (39.3%)**.


## Maillard CXC pedal links — 2026-11-13, user approved

- Linked 69 existing NULL Pedals specs on 1984-1989 Peugeot bikes: CXC 500 x18 -> 10986; CXC 550 x38 -> 3828; CXC 650 x10 -> restored 3829; CXC 700 x3 -> 10988. Exact named CX/CXC values only; original spec text and bike-catalogue source_ref unchanged.
- Source 382 is the recovered undated Maillard manufacturer brochure, two original scans reposted at https://www.velovintageagogo.com/t12976-pedales-maillard-cxc . Integral-cage 500/550, separate-cage 600/650, sealed-bearing 700 and removable-cage 700 D are distinct models. Old generic CXC row 3828 identified as 550 by photo comparison; earlier wrongly merged 650 restored with its original GUID and 344g measured weight. Full component evidence and year qualifications are in component Maillard notes. CXC 600/700 D remain undated and gain no links.
- Added exact value/year-scoped generator overrides with one Falcon link in the same load (70 total). All 85 CSVs compared: 6333 -> 6403 links, exactly the 70 approved additions. Live read-back across 18,283 specs confirms the same changes and no other field updates. SQL rerun zero rows; npm test passed. SQL and exact spec IDs: `/private/tmp/maillard-cxc-review-2026-11-13/links.sql`, `plan.json`, `load-verification.json`. Plain Maillard 700 quill pedals, 700C / 700 SS and bare brand text retain their prior handling.
- 2026-11-13: 1982 TM 8 / TH 8 tandem Brake Levers "Mafac course (double
  cable on the right)" -> 357 MAFAC Course 419 / 429, as the 1979 tandems'
  "Mafac course"; the extra wording kept the existing override from matching. The 2026-11-24 Mafac review questions the exact 419/429 identification because the right lever has two cables; links remain pending a reviewed correction.
- 2026-11-13 Shifters sweep (user approved, judgement): 1987 PS 10B W
  'Savoie' "ARIS indexing" -> 6110 ARIS New Success (type 1), and 1989 Mont
  Blanc "Aris Index" -> 6108 Rival Aris Classic 3000, each matched to the
  bike's linked ARIS rear derailleur series. Bike-scoped overrides.
- 2026-11-13 Brakes sweep (user approved): 1982 NL PVN 10 / PXN 10 "605
  side-pull" -> 8642 Weinmann AG 605 (1978-86). The catalogue misprints
  "Mafac 605"; Mafac made no 605 and the 1980 photo shows a Weinmann 605.

## Selective front/rear brake specs — 2026-11-15 (approved plan, applied)

- Repaired five combined cells in 1986 US, 1987 US and 1989 NL CSVs using
  explicit Front Brake / Rear Brake columns. Both 1987 Cannon Ball Express
  brakes link to 981 / 982 and Alpine Express to 978 / 979, preserving printed
  M60 / M61 abbreviations for the Deore MT60 / MT61 models. 1986 Orient Express
  front -> 1003; SunTour XC Sport chainstay rear remains NULL.
- 1989 Alpine Express front -> 7212 BR-M450; rear stays NULL because the
  manufacturer offers BR-M452 / M453 U options without a code in the bike
  table. Europe Express front and rear remain NULL between Deore XT generations.
  No unspecified group-to-generation mapping was forced.
- Five original NULL Brakes rows replaced by ten position rows (six linked).
  Other Peugeot cells are unchanged. Original source text, retired/new IDs,
  exact repaired CSV values and regression/API validation are recorded in
  [cross-catalog notes](cross-catalog-notes.md), "Selective Front Brake / Rear
  Brake specs". Existing generic and frame-dependent cells retain Brakes.


## PA60 Criterium rear identity review — 2026-11-17

- Source239, 1978 Dutch brochure, original spread (BikeBoomPeugeot Pg8/Pg9):
  https://www.bikeboompeugeot.com/Brochures%20Netherlands/Peugeot%201978%20Nederland%20Brochure/Peugeot%201978%20Nederland%20Brochure.htm
  Pg8 explicitly says PA60 is derived from PR60 with listed differences,
  including front Super Competition and rear Criterium. The PR60 is explicitly
  SX410T; that code is not carried over to the PA60 because its rear is one
  of the listed differences. Pg9's complete bicycle is the gold PR60. The
  Pg8 generic derailleur close-up has no PA60 label or readable model code.
  Neither picture establishes which numbered Criterium was fitted to PA60.
- Live **10093** remains `Simplex Criterium`, NULL, source239. Keep the wording;
  do not identify it as AR637 NI 4645, extend that row's dates from this name,
  or insert a duplicate component from the generic label. The name's later
  use elsewhere in the Simplex range prevents a unique inference by name.
- A new image-search lead, OBAN Cycles' PA60 advertised as 1978,
  https://obancycles.fr/portfolio/pa60, explicitly describes a rebuilt urban
  gravel conversion, with 12 speeds, changed cockpit and restored equipment.
  It does not establish original 1978 NL rear fitment. The owner/forum leads
  found in the bounded search similarly lacked a coded, independently dated
  original 1978 NL configuration; no evidence from them was used for mapping.
- Existing rear `simplex criterium` override covers 1965-70 (4644) and
  1971-76 (4645), returning NULL outside those ranges. Checked actual matcher
  behaviour with a unique generic Criterium row, a unique AR637 NI row and
  both rows together: PA60/1978 stays NULL in every case. The prior 1976
  mapping remains 4645. No code, CSV or DB changes were necessary.
- This closes the generic TODO request as a reviewed leave-unlinked decision,
  not as a completed model identification. Reopen only with a PA60-specific
  period part-code crosswalk or demonstrably original 1978 NL specimen
  photographs identifying the mechanism and mounting; repeating the held
  name-only catalogue or a restoration listing cannot supply that evidence.
  Task-created downloaded HTML/scans were removed after recording these URLs.
