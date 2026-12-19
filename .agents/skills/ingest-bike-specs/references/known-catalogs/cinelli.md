# Cinelli catalogs processed so far

## Linked/unlinked spec audit — applied 2026-11-30, user approved

Audited all live Cinelli specs. Linked specs were checked for label/category
fit, maker/model agreement and date conflicts. Unlinked maker-and-model
values were checked against the DB and recorded decisions. Labels all match.
The maker mismatches are aliases (Concor is Selle San Marco, 3T is 3ttt).

- **1986 830 Victory 2279 and 840 SLX Competition 2298 `Regina ORO` chains:**
  1380 → NULL (source 45). The general Chains rule `regina oro` sent every
  plain Oro from 1985 to Oro BX 1380. Extra 50 Oro 1382 is documented to
  1992, so both fit. The Pinarello review reached the same conclusion for its
  1985 specs. The sheet prints `BX ORO` when it means BX: the 830 freewheel
  (2195) does, but the 840's plain `ORO 6-speed` freewheel is the standard
  2194. The rule's from-1985 entry is now null; no other loaded spec used it.
  This removes the two linked-date flags.
- **c. 1994 Genius Machine 20143 and Genius Soft Machine 20125:** `Shimano
  11/28 8-speed` NULL → 1203 CS-M737, renamed `Shimano Deore XT CS-M737 11/28
  8-speed`. Both bikes are Deore XT M737 builds with FH-M737 hubs. CS-M737's
  R group is 11–28T in Shimano's 1995 European catalogue (source 174).
- **c. 1994 Argento Vivo 20161:** `Shimano 11/28 7-speed` NULL → 12314
  CS-HG60-C STX Special Edition, renamed `Shimano STX S.E. CS-HG60-C 11/28
  7-speed`. Its group ac is 11–28T seven-speed in Shimano 1994 (source 173).
  The bike's brakes, front derailleur and hub already link to STX S.E. rows.
  This follows the Velociraptor CS-HG50-C precedent; generator entries are in
  `CINELLI_NAMED_FITMENTS`.
- **Left unlinked, no rows:** P.M.P. Titanio posts, Specialized Umma Gumma,
  Selcof Alloy/Nero, Bontrager saddles, 3T Procrom Ahead, FiR MT 222 and
  Mavic Ceramic. The 3T Pro Light bars were linked to 3ttt Prolight 13174 on
  2026-12-17.

Validation: the guarded SQL changed 5 rows and its rerun changed 0. The
regenerated 1986 and c. 1994 SQL reloaded with 0 changes. The 118-catalogue
comparison matched baseline (15 Huret losses, 0 changed). The integrity
report had 0 errors; only the two cleared date flags differed. All 14 tests
passed. To restore, reverse each guarded UPDATE and the generator entries.

## Generic linked wording — named or unlinked, applied 2026-11-30

Rule: a linked spec must name its part. 4 specs changed:
- **Named:** the 1994 Velociraptor cassette now reads `Shimano Alivio
  CS-HG50-C 11/28 7-speed` (8714, from Shimano SI-R110B). The Genius Strada
  and Supercorsa cassettes now read `Campagnolo Exa-Drive CS-18RE 13/23
  8-speed` (1186, the approved family match).
- **Unlinked:** the 1986 840 SLX Competition `Campagnolo SL` pedals (spec
  2292). The link to 4021 Super Record (3716) was a 1986 era pick from the
  bike's Super Record crank, post and headset. "SL" names the 1037/A Record
  Superleggeri (3709) equally well, so the pedal model is not identified.
  The generator key `'campagnolo sl'` is nulled.

The other flagged values (Cinelli 1/A, 1/E, X/A, Regina CXS, Clement 2001CF)
already name their part. `CINELLI_NAMED_FITMENTS` carries the changes, and the
comparison is unchanged from its baseline.

## 1986 Cinelli — `1986_cinelli_spec.csv` (7 bikes, 82 specs, 52 linked)

- Source location (added 2026-10-21): VeloBase CatalogScans/Cinelli `Cinelli_10_Speed_Drive.pdf`, listed there as "Cinelli Frames (mid-80's)" (791 KB; https://velobase.com/Pages/Resources/CatalogScans.aspx); the filename matches the one named below. The same folder has `Cinelli_Acccessories.pdf` and `Cinelli_Accessories_2.pdf` ("Cinelli Componets (mid-80's)"), not used.

- Source is Ten Speed Drive Imports' four-page US brochure
  (Cinelli_10_Speed_Drive.pdf), no printed date. Dated 1986 from "38
  years" after the 1948 founding and "Campagnolo's new Record Corsa road
  group". Transcribed by hand (2026-09-28). Bikes: 850 SLX Super Record
  Pro, 830 Victory, 840 SLX Competition, 860 Record Corsa (specified),
  Laser Road and Laser Track (prose only, Extras carries the disc-wheel
  note), and the SLX Super Corsa frameset as a Frameset-type row with
  sizes, both paints and the 5.5 lb weight; geometry in Extras. New bike
  brand created on load.
- Column layout (revised 2026-09-28 at user request): the "Groupset /
  Components" column was removed and its three values (Super Record,
  Victory, Record Corsa) fanned out into Front Derailleur, Rear
  Derailleur, Crankset, Seat Post, Brakes, Brake Levers and Pedals; the
  840's combined Derailleurs cell split likewise. The three loaded
  groupset rows were converted in place to Rear Derailleur rows
  (cinelli-groupset-convert.sql) so nothing was deleted; the label row
  stays for the 1983/84 Bianchi. Toe Clips, Spokes and Cable & Tape kept
  as plain text. Headset not fanned out (840 only).
- Fan-out picks (1986): Super Record rear -> 4001 2nd gen ver. 2 4152,
  brakes -> 4061 v2 583 (both existing Kalkhoff overrides year-ranged at
  1983/1984), levers -> 4062 post-83 231; Victory -> 2318 / 4168 / 0355
  1516 / 5764 / 415/102 590 / 235 / 405/000 3720; Record Corsa (C-Record)
  -> 2283 / 0102050 4096 / 1483 / A0R2 5738 / 0118065 212 / 305/501
  3693; Record Corsa brakes explicit null (Delta not shipping in 1986,
  groups delivered with SR brakes). New 'Brake Levers' override block and
  'brake lever(s)' LABEL_TO_CATEGORY mapping added.
- Era picks (1986): Super Record crank -> 1049/A 1509, headset -> 4041
  2968, SL pedals -> 4021 3716, seat post -> 4051/1 5761; Nuovo Record
  front 0104007 / rear v5 / hubs 1034 by matcher; Record hubs -> 1035
  3260 via the widened Hubs range (to 1987); Record SF -> C-Record 322/101
  3241; Victory SF -> 422 low flange 3281. Regina: CX and CXS chains ->
  1384; BX ORO -> 2195; CX 6-sp -> 2169; ORO 6-sp -> 2194 (CXS 7-sp has
  no row). Clement 2001 CF -> 6740. Cinelli 1/A -> 6489 winged C, 1/R ->
  6491. Concor Rolls -> 5563 Rolls, Concor SC -> 5547 Concor Supercorsa.
  Ambrosio Synthesis / Montreal Durex / Metamorphosis matched themselves.
- Override collision: Seat Posts 'campagnolo super record' (1981
  Kalkhoff -> 5759 two-bolt 4051, which ended 1980) ranged to
  { to 1980: 5759, from 1981: 5761 }; Kalkhoff bike_spec 780 re-pointed
  to 5761 by one-off UPDATE (kalkhoff-seatpost-fix.sql). Kalkhoff still
  57 links.
- Left unlinked: bare "Cinelli" bars, Almarc leather bar (no row),
  Alpina spokes, Bike Ribbon tape, Binda straps / toe clips, groupset
  cells, frame tubing.
- Regression: all other catalogs unchanged.

- 2026-11-28: 1986 860 Record Corsa `Regina CXS 7-speed` spec 2309 linked to seven-speed CX-S component 12881. The earlier hold was based on the six-speed record 2169. [Freewheel evidence and validation](../../../ingest-component-catalog/references/known-catalogs/regina.md#seven-speed-cx-s--2026-11-28).


## 860 Record Corsa brake link — 2026-11-07

- User-approved inference: 1986 Brakes spec 2338 "Campagnolo Record Corsa"
  -> 583 "Campagnolo 4061, Super Record (v2)". Supersedes the explicit
  null recorded above. No component dates or descriptions changed.
- Original four-page Ten Speed Drive brochure re-read, especially PDF p. 3:
  https://velobase.com/CatalogScans/Cinelli/Cinelli_10_Speed_Drive.pdf
  The 860 names the Record Corsa road group; no separate brake model or
  dedicated 860 bike photograph is supplied. The red bicycle pictured
  above the 860 text belongs to the 840 SLX Competition section.
- Campagnolo 18 bis, printed p. 6, specifies Super Record-family brakes
  while the 315/101 brake set is unavailable. Primary catalogue text:
  https://ebykr.com/library/campagnolo-catalogue-18-bis/
- Choosing 583 follows the existing early C-Record convention used for
  De Rosa and Colnago; exact Cinelli caliper and reach remain inferred.
  Generator override is limited to year 1986 and bike "860 Record Corsa".
- Compared all 81 CSVs: only this brake link changed (6077 -> 6078 generated
  linked specs). Applied `/tmp/cinelli-1986-record-corsa-brake-link.sql`,
  one row affected, read-back confirmed 583, rerun affected zero rows.
  Live brake coverage 626 -> 627 of 1013 specs.

## c. 1994 Cinelli — `1994_cinelli_spec.csv` (loaded 2026-11-12)

- User selected the catalog posted as "1982 CINELLI CATALOG" at
  https://saarf.london/2012/08/22/1982-cinelli-catalogue/ . This heading is
  incorrect: spread 2 captions Seoul 1988 and spreads 9-10 mention the 1991
  Compasso d'Oro. The 1982 on the cover credits Mario Schifano's artwork.
  Working publication date 1994: the owner of an identical catalog labels
  its cover, Laser spread, pursuit-team spread and historical Supercorsa
  photo as 1994 at https://oli-roadworks.blogspot.com/2010/12/ . Stratos,
  ErgoPower, STX S.E. and 8-speed XT are consistent. No printed publication
  date found; retain this qualification when discussing the year.
- Source: 22 JPEG spreads; table is spread 12, Italian model descriptions
  spread 11, English spread 13, current model photos spreads 15-16 and
  19-21. Copies `/tmp/cinelli-1982-{1..22}.jpg`. Bilingual Italian/English;
  market not explicitly stated, so source country remains NULL.
- Eight eligible bikes: road Genius Strada, Supercorsa, Unica, Proxima;
  MTB Genius Soft Machine, Genius Machine, Argento Vivo, Velociraptor.
  Passatore explicitly described as a hybrid: excluded. Frameset-only
  pages 17-18/21, historical Supercorsa 1960 photo (spread 14), and Laser
  historical montage (spread 9) do not create additional bike rows.
- 19 existing labels, 145 specs, 43 component links. Prepared SQL:
  `/tmp/cinelli-1994-review.sql`; readable component-title summary:
  `/tmp/cinelli-1994-summary.txt`. User approved loading on 2026-11-12.
- Source separately names shifters, brake levers, brakes, both derailleurs,
  cranksets and pedals; no groupset fan-out added. RUOTA LIBERA is stored
  as Cassette for these 7-/8-speed freehub groups. ErgoPower specified in
  the model prose is carried on road Shifters; standalone brake-lever
  matches are blocked where an integrated control is meant.
- Era corrections: Record crank -> 7036 FC-01RE, not old 144-BCD 1496;
  Record/Chorus brakes -> 7076/7077 1994 dual-pivot; XT eight-speed group
  -> M737 crank 8669, front 2503, rear 8668, brakes 986, rear hub 3552.
  STX S.E. crank/rear/control -> 1843/4537/6369; no guessing later STX or
  Alivio rows dated 1995+. Chorus rear/post -> 7055/7041. Chorus ErgoPower
  -> 6345 EC-12RE CG; Veloce -> 6349. The Supercorsa Chorus controls
  and rear gear were later corrected in the [Supercorsa review](#supercorsa-component-link-review--2026-11-29).
- Variant judgments left unlinked: Record rear/ErgoPower (multiple
  contemporary variants; Record front linked 2026-11-15, below); Chorus front and Record/Chorus pedals; generic
  Mavic Ceramic; Shamal (the matcher picked a 1997-98 12-HPW row);
  Bontrager saddle with illegible suffix; Grammo Ahead (later 1996 row),
  Oyster (DB starts 1996), other ambiguous cockpit/saddle/tyre/cassette
  descriptions. Named Gamma rims use 4950 Gamma Strada, though its DB
  year_to is 1992; this catalog attests the name later, with no component
  date edits included in this draft.
- Table reread corrections: Genius Machine pedals read SPD 737 like Soft
  Machine, Proxima rim reads Gamma, Argento Vivo stem reads 3T Procrom
  Ahead. Velociraptor saddle suffix remains omitted; uncertainty is kept
  here rather than displayed as a bike spec.
- Regression: regenerated all 83 pre-existing CSVs, compared every spec
  tuple and component_id: all 18,125 existing specs unchanged. New-catalog
  generation and `node --check` / `git diff --check` pass.
- Loaded after user approval: one data_source, eight bikes and 145 specs
  inserted; 43 specs link to components. Second execution affected zero
  rows throughout. Read-back: 1986 = 6 bikes / 79 specs / 52 links;
  1994 = 8 bikes / 145 specs / 43 links. No component rows changed.

- Subsequent review: the Argento Vivo STX S.E. mappings above are not proven
  by coded original fitment. The 1994 Shimano catalogue identifies different
  Special Edition MC31-CH rear derailleur and crank candidates; the linked
  MC32 components and standard MC30 controls were reviewed again below. Shimano's
  October 1994 instructions attest FC-MC32 but do not identify Cinelli's
  parts or prove the MC32 1993 starts. [Evidence and live links](../../../ingest-component-catalog/references/known-catalogs/shimano.md#1994-full-catalogue-reconciliation--applied-and-validated-2026-11-23).

### Argento Vivo STX Special Edition and named parts — 2026-11-28

Re-read the [Cinelli specification table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) and [Argento Vivo photo, spread 20](https://saarf.london/wp-content/uploads/2012/08/20-8df3144fb4.jpg). The table names Shimano STX S.E. for the brakes, front derailleur and hubs and prints Shimano SPD M323 for the pedals. The printed bike catalogue gives no Shimano suffix codes for the three grouped specs. [Shimano's 1994 Special Edition listing, pp. 24 and 26](https://www.goatsurfer.com/assets/Shimano_1994.pdf) identifies the Chromica models and names PD-M323.

Applied four links on bike 1188, source 378. Brakes 20156 NULL → **12310** BR-MC30-CH / BR-MC31-CH, front derailleur 20158 NULL → **12308** FD-MC31-CH, pedals 20162 NULL → **8689** PD-M323 and Hubs 20165 NULL → **12312** FH-MC30-CH. The first, second and fourth are period groupset inferences. The current Hubs spec takes the rear freehub as in the catalogue's XT mappings. Shimano also lists HB-MC30-CH / HB-MC31-CH front hubs (12313), which would be represented separately in the future hub migration. PD-M323 matches the model printed by Cinelli and supersedes the earlier year-based NULL rule for this bike. The subsequent fitment review below covers the STX S.E. controls, rear derailleur and crank.

The guarded update affected four rows and replay affected zero. Live readback preserved original labels, values and source. The scoped generator entries resolved only these four differences across 118 catalogues, retaining the 15 unrelated Huret losses. All 14 test suites passed. To reverse, clear the four links guarded by their applied IDs and restore their earlier generator decisions.

The table also confirms `3T PROCROM AHEAD` and `FIR MT 222` on stem spec 20154 and rim spec 20166. No matching component records were found under the exact spellings or model variants. Read-only validation of a proposed pair of records under 3ttt / Stems and FiR / Rims, using the printed titles and source 378, found exactly the two expected simulated links. The user limited this pass to the four Shimano links, so the stem and rim proposal was closed. Live readback confirmed the four links and the NULL stem and rim specs. The pending insert SQL was removed.

#### Argento Vivo STX fitment comparison — 2026-12-02

Shimano’s dated parts sheets distinguish the 1994 Chromica Special Edition RD-MC31-CH from RD-MC32-SGS, even though both SGS assemblies share 32T maximum sprocket, 38T capacity and an inner cage plate. The photographed Cinelli crank still lacks readable model and tooth markings. A club’s photographed silver Argento Vivo has a suspension fork, different tyres and a different saddle from the catalogue bike. Its October 1996–July 1999 use dates and distant drivetrain view supply no factory codes for the c. 1994 build. A specimen could establish the factory cage length or crank configuration if its markings and original fitment are documented. [Shimano parts comparison](../../../ingest-component-catalog/references/known-catalogs/shimano.md#stx-mc32-dated-parts-and-specimen-comparison--2026-12-02) · [Cinelli catalogue photo](https://saarf.london/wp-content/uploads/2012/08/20-8df3144fb4.jpg) · [Club specimen](https://www.mtbcucuzzoli.it/potentimezzi_storico.html).

After the two MC32 date corrections, live readback confirmed the four existing links on the 1994 Argento Vivo. At that point, specs 20155 and 20157 linked to 6369, 20159 to 4537 and 20160 to 1843. All retain the catalogue’s `Shimano STX S.E.` wording.

**Applied 2026-12-06.** Cinelli prints `Shimano STX S.E.` separately for the shift controls, brake levers, rear derailleur and crank in the Argento Vivo column. Shimano’s 1994 Special Edition plate identifies the integrated ST-MC30-CH, RD-MC31-CH and FC-MC31-CH. Together the catalogues support those model families. Cinelli gives no rear cage length, tooth counts or crank guard configuration. [Cinelli factory table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Shimano Special Edition plate, PDF p. 7](https://www.goatsurfer.com/assets/Shimano_1994.pdf#page=7).

Live readback verified **20155/20157** from **6369 → 12309**, **20159** from **4537 → 12307** (covers GS and SGS), and **20160** from **1843 → 12311**. All retain the printed wording and source **378**. The importer reproduces the four links. SQL replay affected zero rows. The full catalogue comparison after the Cinelli and Bianchi corrections reproduced the 14 pre-existing differences.

## Velociraptor Alivio rear review — 2026-11-21, read-only

- Existing spec **20177**, source378, `Shimano Alivio`, remains NULL. Shimano's
  original1994 catalogue distinguishes contemporary **RD-MC10 resin** and
  **RD-MC11 aluminium plate bodies**; neither currently has a component row.
  This supersedes any reading of the earlier “no later Alivio” note as a
  unique missing model: adding either one without fitment evidence would guess
  between two genuine constructions.
- Rechecked table spread12 and model-photo spread20 in the original source
  linked above. No printed rear model code, and the available904px spread
  does not resolve the mechanism's plate body. Argento Vivo's separate crank
  close-up cannot identify the Velociraptor. No dates, values, links or matcher
  rules changed. The working catalogue year remains c.1994.
- [Maker specifications, construction test and remaining evidence](../../../ingest-component-catalog/references/known-catalogs/shimano.md#cinelli-alivio-first-generation-fitment--2026-11-21-read-only).
  Reopen only for a coded original specification or a detailed original-fitment
  photo, rather than repeating the same small scan comparison.
- The subsequent Shimano intake added both rear derailleur records. The [current Velociraptor review](#velociraptor-specification-and-link-review--2026-11-29) records the IDs and the remaining fitment ambiguity.

## Proxima 1/E stem link — 2026-11-13, user approved

- The c.1994 model table (source 378, spread 12) prints PIANTONE `CINELLI 1/E` for Proxima. Linked stem spec 20245 to existing component 6490 `Cinelli 1E`. Slash normalization produces `cinelli 1 e`, which needs its own generator key; added an override scoped to Proxima and working year 1994.
- Component 6490 year_to extended 1986 -> 1994 from this fitment, source_ref 1 -> 378; year_from 1980 retained. The catalogue date remains c.1994, not a printed publication year. No new component, title or description changes. Handlebar spec 20244 also prints 1/E but remains NULL: the stem row cannot identify a handlebar.
- Compared all 85 CSVs before/after: generated links 6330 -> 6331, only the Proxima stem mapping changes. Live DB snapshots across 18,283 specs confirm only 20245 changes from NULL to 6490; SQL rerun zero affected rows. Files: `/private/tmp/cinelli-proxima-1e/proposed.sql`, `before-generator.sql`, `after-generator.sql`, `generator.diff`, `before-links.tsv`, `after-links.tsv`.

## Unica / Supercorsa Giro d’Italia 26 links — 2026-11-13, user approved

See the [later suffix comparison](#giro-ditalia-suffix-comparison--2026-12-01) for the reading that calls the original clamp inference into question.

- Source 378, c.1994 model table: the two recorded `Giro d’Italia 26` handlebar specs match existing component 2800 `Cinelli 64 Giro D'Italia (26.0 clamp)`. Linked 20226 (Unica) and 20208 (Supercorsa), previously NULL. Added the exact normalized override `giro d’italia 26`, ranged to working year 1994. Earlier Giro variants are not used or merged.
- Component 2800 year_to extended 1990 -> 1994, source_ref 1 -> 378; retained year_from 1990. Catalogue working date is c.1994, not an original printed publication date. No new component, title, description or spec-value changes.
- All 85 CSVs compared: generated links 6331 -> 6333, only these two handlebar mappings change. Live snapshots across 18,283 specs confirm only 20208/20226 change from NULL to 2800. Repeated SQL affects zero rows; loaded generation is identical to the reviewed output. SQL/evidence: `/private/tmp/cinelli-giro26/` (proposed.sql, generator.diff, before/after-generator.sql, before/after-links.tsv).
- 2026-11-13 (user's call): Genius Machine / Genius Soft Machine "Shimano
  Deore XT" Shifters -> 6364 ST-M738 (8-speed 2-finger Rapidfire Plus shift /
  brake set, matching the 8-speed M737 crank / rear); was an explicit 1994
  null. Their Brake Levers follow through integratedBrakeLeverLink. Caveat:
  an ST-M737 7-speed control may also exist for 1994; the DB has no row.

## Velociraptor / Argento Vivo 3T bar links — 2026-11-13, user approved

- Source 378, c.1994 model table: Velociraptor "3T Extreme" -> 8307 3ttt CEXT, Extreme and Argento Vivo "3T Procompe"
  -> 8331 3ttt CPRO, MTB Procompe; each name matches one row. Bike-scoped 1994 overrides `3t extreme` / `3t procompe`,
  as the Giro d'Italia 26 and 1/E links above.
- Component year_to extended 1991 -> 1994 on both, source_ref 137 (3ttt c. 1991 Mathi catalogue, which titled / added
  them) -> 378; year_from kept (8307 1989, 8331 1991). No title or description changes.
- Generator links 6440 -> 6442, only these two handlebar mappings. Guarded SQL rerun affects 0 rows.
- Left: Genius Machine / Soft Machine "3T Pro Light" and Genius Strada "Cinelli Eubios 26" (no rows).
  **Later change, 2026-12-17:** both "3T Pro Light" specs (20117/20135) link to the new 3ttt Prolight 13174; see
  [link decisions](../link-decisions.md).

## Genius Strada Record front — 2026-11-15, user call

- Spec 20195 (1994 Genius Strada "Campagnolo Record") NULL -> 7059 FD-11SRE. The
  Campagnolo front derailleur audit ended FD-01SRE 2306 at 1992 (1993 Range: FD-11
  replaces FD-01), leaving 7059 the only 1994 Record road front; its note covers the
  FD-11FRE clip-on. FD override `'campagnolo record'` 1994 range null -> 7059.
- Supercorsa "Campagnolo Chorus" front (20213) stays null by decision: 7060 FD-11SCH
  and 2287 FD-02FCH adjustable clamp both fit 1994.
- Regenerated all 93 CSVs: only this link changed. Rerun affected 0 rows.

## Genius Strada component link proposal — 2026-11-29

Reviewed bike 1190 (source 378, c. 1994). Live readback found 18 specs and six component links. Cinelli prints the component names, but gives no codes for the individual Record parts. The model photo supports integrated levers and deep-section Shamal wheels. [Spec table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg), [model prose, spread 13](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg), [model photo, spread 15](https://saarf.london/wp-content/uploads/2012/08/15-bd4f5a0ba1.jpg).

| Spec | Proposed mapping | Evidence |
| --- | --- | --- |
| 20192 Shifters and 20194 Brake Levers | 6346 Campagnolo EC-22RE CG, Record Carbon | Period groupset inference. Campagnolo's 1994 parts book p. 22 names EC-22RE for Record, and the range catalogue describes the new carbon body. The earlier EC-12RE CG (6345) is still date-compatible in the DB. The two bike specs describe the same integrated control. |
| 20196 Rear Derailleur | 4136 Campagnolo RD-21RE, Record | Period groupset inference. The 1994 parts book p. 14 codes the Record rear RD-21RE, a stronger candidate than RD-11RE (4135, introduced in the 1993 range). No code is readable on the bike. |
| 20204 Tyres | 6880 Vittoria Corsa CX Servizio Corse | Cinelli specifies Vittoria CX tubular. The period listings index the standard Corsa CX to 6880, and list the silk Seta separately. The Cinelli table gives no size. [Vittoria reconciliation](../../../ingest-component-catalog/references/known-catalogs/vittoria.md). |
| 20203 Rims | 6962 Campagnolo Shamal (tubular), with a Wheelset spec label | The photo shows deep-section wheels, the table pairs Shamal with tubular tyres, and Campagnolo offers 16-spoke tubular and clincher assemblies. 6962 is in Wheel(sets), and the Rims label maps only to Rims. Before this update the database had no Wheelset label. Cinelli also prints Record hubs (20202 → 3265), but Campagnolo lists the standard Record hubs with 32/36 holes. Preserve the printed hub wording and reconcile the existing link against the Shamal assembly before treating both as independently verified fitment. |
| 20198 Cassette | 1186 Record Exa-Drive 8-speed, conditional on a family-level match | The 1994 parts book p. 52 lists CS-18RE in 13–23T (13/14/15/16/17/19/21/23). Cinelli gives maker, speed and ratio only. Campagnolo also lists a light-alloy option and a Veloce/Stratos 13–23T. The current 1186 description starts with a measured 13–21 example, so clarify the model family's listed ratios before linking. |

[Campagnolo 1994 parts book](https://ebykr.com/library/campagnolo-spare-parts-catalog-1994/), [Campagnolo 1994 range catalogue](https://ebykr.com/library/campagnolo-catalog-1994/).

- Pedals 20199 still need evidence distinguishing the Record PD-22REQR clipless (7068) from PD-02RE TBS quill (3696). The 1994 book lists both on pp. 49–50. Cinelli's photo shows the pedal edge-on and the table prints only the group.
- The initial lookup missed the accented Eúbios entry for Cinelli Eubios 26 (20190) and found no San Marco Rolls Tit. (20200) row. The first pass proposed records from Cinelli's table and prose. The later Eubios duplicate review documents the merge.
- Cork Ribbon (20205), Columbus Genius frame material (20188) and Columbus Genius fork (20189) can stay as text under the current category mappings.
- Existing crank link 20197 → 7036 is titled FC-01RE. The 1994 parts book p. 8 lists FC-11RE, for which no separate DB row was found. Compare the underlying assemblies and continuity before revising the record or the bike link.
- Existing brake link 20193 → 7076 matches the period Cam-Plus dual-pivot design. The 1994 parts book p. 26 gives BR-04RE for that design, a code to reconcile with the existing component record.

### Applied links — 2026-11-29

On user approval, linked Shifters 20192 → 6346, Rear Derailleur 20196 → 4136, Cassette 20198 → 1186, Wheelset 20203 → 6962 and Tyres 20204 → 6880. The cassette link identifies the Exa-Drive family. Its original 13/23 wording remains the evidence for the ratio. That link pass left Brake Levers 20194 unlinked. The subsequent merge is documented below. The source CSV was retained as supplied.

The guarded transaction added the Wheelset label at the Rims sort position and filled the five NULL links. Spec 20203 kept its ID, original raw label Rims, value and source. Readback confirmed 11 links across 18 specs. The replay affected zero rows. To reverse, clear the five component IDs with guards for the applied values and restore 20203 to Rims. Remove Wheelset only if nothing else uses it, and revert the corresponding generator mappings.

The generator comparison agreed with the live Genius Strada across all its specs. Across 118 loaded catalogues, the only differences were the same 15 pre-existing Huret mappings. All 14 test suites passed.

### Integrated Record controls — 2026-11-29

The user requested one entry for the Record Ergopower shifters and brake levers. The combined label is Shifting Brake Levers, at the Shifters sort position, on the linked row 20192 → 6346. The two original cells remain in the source CSV. The separate brake calipers remain a distinct spec.

The pre-merge rows below both belong to bike 1190 and source 378. To reverse the merge, restore the old label and timestamp on 20192, reinsert 20194 with its original ID, and revert the generator consolidation.

| Spec ID | Label ID and raw label | Value | Component ID | Previous updated_at |
| --- | --- | --- | --- | --- |
| 20192 | 46 Shifters | Campagnolo Record Ergopower | 6346 | 2026-11-29 09:33:22 |
| 20194 | 50 Brake Levers | Campagnolo Record | NULL | 2026-11-12 14:17:32 |

The guarded transaction created the canonical label, relabelled 20192 and removed the redundant row 20194. Live readback returned the combined control and the separate brakes. The bike now has 17 specs with 11 component links. Replaying the transaction affected zero rows.

The catalogue comparison found no Genius Strada differences after the merge and reproduced the same 15 unrelated mappings across 118 catalogues. All 14 test suites passed, including a regression test for the combined label and model scope.

On user request, renamed label 54 from Shifters / Brake Levers to Shifting Brake Levers to match the component category. Live readback confirmed the same spec ID, component link, raw label, sort position and provenance. The rename replay affected zero rows. All 14 test suites passed and the catalogue comparison returned the previous baseline.

### Hub, crank, brake and missing component reconciliation — 2026-11-29

Reviewed the six affected live specs on bike 1190 and the uses of components 3265, 6962, 7036 and 7076. The proposed fixes below were applied on user approval.

| Spec | Proposed fix | Evidence and limits |
| --- | --- | --- |
| Hubs 20202 | Clear 3265 and suppress that match for this bike in the generator. Keep the printed hub text and use the existing tubular Shamal Wheelset link 20203 → 6962 for the complete assembly. | Cinelli prints Record in the hub column and Shamal in the rim column. Its photo shows the deep-section, sparse-spoke complete wheels. Campagnolo's range lists Shamal as a designed 16-spoke assembly, while its ordinary road Record hubs have 32/36 holes. The 1994 parts book p. 43 codes those standard hubs HB-00RE and FH-00RE. The 1993 book p. 89 covers Shamal valve extensions, with no hub-shell code. The wheel catalogue offers steel and aluminium rear bodies, and Cinelli gives no distinguishing detail. The only other 3265 link is 1993 MG/Bianchi Team 1432, alongside FIR Pulsar rims, and is outside this correction. |
| Crankset 20197 | Add a 1994 Record FC-11RE component and repoint this bike after approval. Retain 7036 for FC-01RE, with 1992–1993 as its documented model-year span. | The 1992 range and 1993 parts book p. 17 name FC-01RE. The latter lists 165–180 mm arms and 52–56T outer rings. The 1994 book p. 8 names FC-11RE, with 170/172.5/175/180 mm arms and 52/53T outer rings matched to 39/41/42T inners. The drawings are similar, but no crosswalk establishes identical arms across the old and new spare codes. Treat FC-11RE as a separately coded assembly without claiming an all-new arm design. The 1995 book p. 7 introduces the low-profile FC-21RE with different arm codes, repeated in 1996. This is the only bike link to 7036. Cinelli prints only Record, so FC-11RE is a model-year inference. |
| Brakes 20193 | Retitle 7076 to Campagnolo BR-04RE, Record Cam-Plus dual-pivot. Keep the bike link, retain BR-14RE 578 as a separate later version, and correct its description of the 1994 brake as uncoded. | The 1994 parts book p. 26 gives BR-04RE. The 1995 book p. 40 gives BR-14RE and shows the Record marking with different arm callouts, BR-RE102/026 versus BR-RE002/001. The coded range supports 1994 as the documented BR-04RE model year. It does not establish when 1994 stock ceased to be sold. |
| Handlebars 20190 | Add Cinelli Eubios 26 under Cinelli (227), Handlebars (11), source 378, and link the exact value. | Cinelli prints Eubios 26 in the road handlebar row. Somec's 1998 anniversary catalogue names Eubios without the 26 suffix. The available Cinelli components photo page shows bars without model captions. Use the printed designation and c. 1994 fitment. Avoid importing a width, groove, weight or later Eubios variant from those sources. |
| Saddle 20200 | Add Selle San Marco Rolls Titanio under Selle San Marco (572), Saddles (17), source 378, and link the exact value. | Cinelli prints Rolls Tit. and identifies a San Marco titanium saddle in the model prose. The live titles include standard Rolls, Rolls Due, the tension-system variant and Rolls Ergo. The 2015 Selle San Marco range distinguishes Rolls Titanio by name but does not supply period specifications for this bike. Record c. 1994 fitment without borrowing later weights, SKU or construction details. |

[Cinelli table](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Cinelli model photo](https://saarf.london/wp-content/uploads/2012/08/15-bd4f5a0ba1.jpg) · [Cinelli model prose](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg) · [Campagnolo 1992 road range](https://ebykr.com/library/campagnolo-road-range-1992/) · [1993 parts book](https://www.bikecatalogs.com/document/2925) · [1994 range](https://ebykr.com/library/campagnolo-catalog-1994/) · [1994 parts book](https://ebykr.com/library/campagnolo-spare-parts-catalog-1994/) · [1995 parts book](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1995_Katalog%20nahradnich%20dilu%20Campagnolo.pdf) · [1996 parts book](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1996_Katalog%20nahradnich%20dilu%20Campagnolo.pdf) · [Somec 1998](https://somec.com/europademo/uploads/2021/10/07_somec_1998_25.pdf) · [Cinelli component scan lead](https://oli-roadworks.blogspot.com/2010/12/holiday-bonus-blog-1-catalogues.html) · [Selle San Marco 2015](https://www.ridebike.nl/images/files/4987-SanMarco_2015.pdf).

The registered Campagnolo sources 18, 20, 21 and 22 are range catalogues. The current provenance for 7036 is the 1996 guide (357), while the maker's 1992 and 1993 sources directly attest FC-01RE. Use the registered 1992 range or the coded 1993 parts book for that record. Register the relevant parts books separately when applying the coded changes. The database, source CSV and generator were untouched during this review.

The approved SQL registered the 1993, 1994 and 1995 parts books as sources 601, 602 and 603. It inserted FC-11RE 12882 (source 602), Eubios 26 12883 and Rolls Titanio 12884 (both source 378). Crank spec 20197 moved from 7036 to 12882, and bar and saddle specs 20190 and 20200 moved from NULL to 12883 and 12884. Hub spec 20202 moved from 3265 to NULL, with the Bianchi hub and Shamal wheelset links retained. The generator uses bike/year-scoped matches and an explicit NULL hub override. The prior missing-row decisions for the bars and saddle are superseded.

For restoration, FC-01RE 7036 moved from 1992–1996 to 1992–1993 and source 357 to 601. Brake 7076 previously held the title `Campagnolo Record dual-pivot brakes (1994, Cam-Plus)`, search text `Campagnolo Record dual-pivot brakes` and source 21. Its dates remain 1994–1995 and its source is now 602. Brake 578 changed from source 22 to 603 and formerly read `Campagnolo BR-14RE, Record (dual pivot with group name), Italy 1994 range: first Record dual-pivot (Cam-Plus) appeared uncoded in 1994; BR-14RE is the 1995 coded successor. 1995 range: dual-pivot 39-50 mm on Record and Chorus.` To reverse, restore these values and the old bike links, revert the generator decisions and remove the new records only after checking for other references.

The transaction inserted three sources and three components, updated three components and four bike specs, and affected zero rows on replay. Live readback confirmed 12 links across 17 specs, unchanged catalogue values and no new integrity findings. The generator comparison across 118 catalogues returned exactly the 15 pre-existing differences. All 14 test suites passed.

### Genius Strada Eubios 26 duplicate review — 2026-11-29

Source 378, Cinelli’s c. 1994 table, prints `Cinelli Eubios 26` under Curva and names a Titanio Grammo stem. The cockpit photo shows the bar installed and taped, with no readable diameter marking. Before the merge, 20190 was the only bike link to 12883, which recorded the c. 1994 fitment. No bike specs linked to 10707. Both rows are Cinelli Handlebars records without component images. The Cinelli-only comparison agreed with all 143 live spec mappings. [Cinelli specification table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Genius Strada cockpit, spread 15](https://saarf.london/wp-content/uploads/2012/08/15-bd4f5a0ba1.jpg).

Source 357, the March 1996 Guida ’96 p. 128, lists the unsuffixed Eúbios (10706), Eúbios 26.0 (10707), Eúbios 25 (10708) and Diet Eúbios (10253) separately. It gives 10707 an explicit 26.0 mm reinforced centre sleeve, anatomic 7075-T6 alloy bar, double cable groove, black or silver anodising, 40/42/44 cm options and 265 g at 42 cm. It explicitly expands the 25 suffix to a 25.4 mm centre. Specimen listings give both 26.0 and 26.4 mm Eubios clamp diameters. The catalogue bike is documented by the printed model name. The paired Grammo name also occurs on stems with different clamp diameters. [Guida ’96, p. 128](https://www.disraeligears.co.uk/site/00_main_images/la_bicicletta_guida_96_-_componenti_scan_25_main_image.jpg) · [26.0 mm Eubios specimen](https://art-bikes.com/parts/cinelli-eubios-handlebar/m236-ma3) · [26.4 mm Eubios specimen](https://www.velosaloon.com/products/cinelli-eubios-single-grooved-ergonomic-handlebar-in-size-42cm-c-c-and-26-4mm-clamp-size-from-the-1990s) · [Grammo specimens](https://velobase.com/Pages/ViewComponent.aspx?Enum=102&ID=6c629b81-b186-49c2-96d6-55dd4940ea15), [26.4 mm Grammo](https://www.sscycleworks.com/components/stem-cinelli-Grammo.html).

The two period model names support treating `Eubios 26` as shorthand for `Eúbios 26.0`. This is a catalogue identity inference. The c. 1994 source leaves the original bar’s width, finish and groove count unspecified.

On user approval, merged 12883 into 10707 and repointed 20190 and its bike/year-scoped generator override. The spec retains its exact printed value and source 378. The surviving component keeps source 357 and its 1996 technical specifications. Its documented year bounds are now 1994–1996, with the Genius Strada fitment recorded in the description. Live readback verified the surviving and adjacent records.

The guarded transaction updated one component, repointed one spec and retired one component. Replay affected zero rows. The integrity report found zero errors, all 14 test suites passed, and the generator comparison across 118 catalogues reproduced the same 15 existing differences.

For restoration, retired component 12883 had source ID `cdcb678f-deba-4fba-a7e2-8857bb64f7ee`, source 378, brand 227, category 11, title and search text `Cinelli Eubios 26`, 1994–1994 bounds, and description `Road drop handlebar listed as Eubios 26 on the Genius Strada.` Its group and image were NULL. Restore that row, repoint 20190 and the scoped override, and restore the spec timestamp `2026-11-29 10:49:49` if needed. On 10707, restore the start year to 1996 and remove the appended Genius Strada fitment sentence.

## Proxima component link proposal — 2026-11-29

Live bike 1193, source 378, c. 1994. The bike has 10 links across 18 specs. The original model description explicitly identifies Stratos Ergopower. The spec table independently names the drivetrain and other components. [Cinelli spec table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Proxima model prose, spread 13](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg) · [Model photo, spread 16](https://saarf.london/wp-content/uploads/2012/08/16-d124513913.jpg).

| Spec | Proposed action and evidence |
| --- | --- |
| Cassette 20252 | Add and link Campagnolo CS-8VL, Veloce / Stratos, 8-speed 13–23T. The 1994 parts book p. 53 gives the shared code and lists 13/14/15/16/17/19/21/23T. The 1994 product range places this group outside the Exa-Drive columns. Existing rows 1186 and 10510 describe Exa-Drive. The same evidence supports reviewing Unica 20234, which uses Veloce; the Genius Strada's Record fitment is a different case. |
| Saddle 20254 | Add and link Selle San Marco Tuono using Cinelli source 378. The table names it on Proxima and Unica (20236). It is more specific than the Proxima prose's general description of Cinelli equipment. The table gives no variant suffix, cover or rail specification. |
| Shifters 20246 and Brake Levers 20248 | Both currently link to 7072. Combine under Shifting Brake Levers if approved, keeping the separate Brakes link 20247 → 581. Campagnolo's parts book p. 25 names EC-02ST, which can be added to 7072. It also codes rear derailleur 7070 as RD-01ST (p. 16) and crank 7073 as FC-01ST (p. 11), with 52/53T outers and 39/42T inners listed on the drawing. Front 7071 supports family-level codes FD-01SST and FD-01FST / FD-02FST (p. 20). The model table does not select a mounting variant. The BR-02ST brake link and period QR pedal 7074 are supported. |
| Hubs 20256 | Record 3274 is a Stratos front hub specimen. Carry that link to Front Hub when the existing hub-position work supports the split. The range specifies a Stratos 8-speed, 130 mm rear hub, but the parts book's QR-ST 001 code identifies a skewer and the visible hub diagrams do not give a Stratos rear shell code. The catalogue text does not establish FH-00VL for the Proxima. |
| Handlebars 20244 | The Curva and Piantone cells each print Cinelli 1/E. Keep 6490 on the stem 20245. The 1991 Cannondale and 1992 Serotta catalogues identify 1/E as a stem and list bars separately, so the Proxima table's repeated label does not establish a specific bar model. |
| Seatpost 20255 | The table prints Miche Record for both Proxima and Unica (20237). Period-compatible Miche Competition 1601 (9168) and the fluted Record-style 5821 are separate candidates. No marked post or period crosswalk establishes the same identity. |
| Tyres 20258 | The scan prints Clément and `copertoncini` (clincher), with a small model number tentatively transcribed as 88. The word Competition in the current spec is unsupported. Obtain a sharper scan or marked tyre to establish the number before adding a record. Unica 20240 repeats the same wording. The existing Gamma Strada link 20257 → 4950 agrees with the clincher fitment. |

[Campagnolo 1994 parts book](https://ebykr.com/library/campagnolo-spare-parts-catalog-1994/) · [Campagnolo 1994 product range](https://ebykr.com/library/campagnolo-catalog-1994/) · [1991 Cannondale catalogue](https://sscycleworks.com/galleries/bike-museum/Cannondale-1991-catalog.pdf) · [1992 Serotta catalogue](https://www.mtb-kataloge.de/Bikekataloge/PDF/Serotta/1992.pdf).

Columbus Cromor frame and fork and Cork Ribbon tape can stay as text under the current spec taxonomy. No database, CSV or generator changes were made in this review.

The Cinelli handlebar lookup also surfaced a potential duplicate of the Genius Strada Eubios 26. The [Eubios duplicate review](#genius-strada-eubios-26-duplicate-review--2026-11-29) records the comparison. The Proxima’s printed bar remains Cinelli 1/E.

### Proxima cassette and saddle links applied — 2026-11-29

On user approval, added the shared 13–23T CS-8VL cassette 12885 (source 602, printed p. 53) and Selle San Marco Tuono 12886 (source 378, spread 12). Both are recorded for the c. 1994 fitment. The cassette spans Veloce and Stratos, so its group field is NULL. Proxima 20252 and 20254 moved from NULL to 12885 and 12886. The initial generator overrides were scoped to the Proxima and retained the Genius Strada's separate Record choice. Live readback confirmed the catalogue wording and provenance on both specs. The Unica links and Proxima Ergopower and Stratos updates were applied in the passes below.

The transaction inserted two components and updated two bike specs. The replay affected zero rows. To reverse, clear only the applied IDs on 20252 and 20254, restore their previous `updated_at` value `2026-11-12 14:17:33` if needed, revert the generator overrides, and remove the component records only after checking for other links.

Proxima now has 12 linked specs out of 18. The generator comparison across 118 catalogues returned the same 15 pre-existing differences. The quality report returned zero errors and the previous review totals. All 14 test suites passed.

### Tuono saddle fitment review — 2026-11-29

Reread the saddle row in spread 12. Unica and Proxima both print `SAN MARCO TUONO`. The adjacent Supercorsa and Genius Strada cells read Rolls and Rolls Tit. respectively. The live DB contains only two Tuono bike specs, both from source 378. Proxima 20254 already linked to 12886. Unica 20236 was NULL because the approved Proxima batch and its generator override were model-scoped. The only Tuono component row is 12886, already sourced to the same catalogue and described as fitment on both bikes. [Original specification table](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg).

On user approval, linked Unica 20236 → 12886 and added the exact 1994 Unica override alongside Proxima. Cinelli provides only the name Tuono, so the model title and c. 1994 attestation are retained. The table supplies no Line or Light Racing Pro suffix, construction, or rail specification.

The guarded update affected one row. Replay affected zero. Live readback confirmed both saddle links with their original wording and source. To reverse, clear 12886 only on 20236 and remove the Unica override. Its previous link was NULL and its previous `updated_at` was `2026-11-12 14:17:32`.

All 14 test suites passed. The catalogue comparison across 118 sources returned the same 15 pre-existing differences.

### Unica CS-8VL cassette review — 2026-11-29

The c. 1994 Unica (bike 1192, source 378) lists Campagnolo 13/23 8-speed on cassette spec 20234, previously NULL. The same column identifies Veloce Ergopower, derailleurs, crank and hubs. The parts book p. 53 prints CS-8VL for Veloce and Stratos and specifies 13/14/15/16/17/19/21/23T with the CS-301 lockring and CS-002 spacers. This is the assembly already recorded as 12885 and linked on Proxima 20252. The 1994 range distinguishes these sprockets from Exa-Drive. [Cinelli specification table](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Campagnolo 1994 parts book](https://ebykr.com/library/campagnolo-spare-parts-catalog-1994/) · [Campagnolo 1994 range](https://ebykr.com/library/campagnolo-catalog-1994/).

On user approval, linked Unica 20234 → 12885 and added the Unica/year override alongside Proxima. The selection is a period groupset inference because Cinelli prints maker, speed and ratio without the cassette code. The 1996 Veloce Exa-Drive 10510 and 1994 Record Exa-Drive 1186 have different sprocket profiles. The Supercorsa's Chorus fitment was later linked to the shared CS-18RE Exa-Drive family 1186. [Supercorsa cassette evidence](#supercorsa-component-link-review--2026-11-29).

The guarded update affected one row and the replay affected zero. Live readback verified the Unica link and preserved the original value and source. To reverse, clear 12885 only on 20234 and revert the Unica override. Its previous link was NULL and its previous `updated_at` was `2026-11-12 14:17:32`.

All 14 test suites passed. Catalogue regeneration across 118 sources returned the same 15 pre-existing differences.

### Proxima Shifting Brake Levers review — 2026-11-29

The Proxima's Shifters 20246 and Brake Levers 20248 are the only live links to Stratos Ergopower 7072. Both have catalogue source 378. Cinelli's model description names the Stratos Ergopower group and the Campagnolo parts book p. 25 confirms its integrated control is EC-02ST. BR-02ST is the separate caliper assembly on Brakes 20247 → 581. The database already has Shifting Brake Levers label 54 at the Shifters sort position. [Cinelli model description](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg) · [Campagnolo 1994 parts book](https://ebykr.com/library/campagnolo-spare-parts-catalog-1994/).

On user approval, retained row 20246 and its link to 7072 under label 54, removed redundant row 20248, and scoped the generator consolidation to the exact Proxima source pair. Both original cells remain in the CSV. The caliper row still links to 581. Retitled 7072 to Campagnolo EC-02ST, Stratos Ergopower and updated its description and search text. Parts-book source 602 attests the code. The 1994 bounds remain. No separate EC-02ST component row was found.

Before the merge, both control rows belonged to bike 1193, component 7072 and source 378.

| Spec ID | Label ID and raw label | Value | Previous updated_at |
| --- | --- | --- | --- |
| 20246 | 46 Shifters | Campagnolo Stratos Ergopower | 2026-11-12 14:17:33 |
| 20248 | 50 Brake Levers | Campagnolo Stratos | 2026-11-13 08:56:09 |

The previous component title was `Campagnolo Stratos Ergopower (1994)`, search text `Campagnolo Stratos Ergopower` and source 21. The previous description was `Campagnolo Stratos Ergopower (1994), Italy. 8-speed Ergopower controls, the only control offered for the group; techno-plastic body. Uncoded in the 1994 range catalogue.` To reverse, restore those fields, restore 20246 to label 46 with its previous timestamp, reinsert 20248 with the recorded fields, and revert the Proxima generator rules.

The guarded transaction relabelled one spec, removed one redundant spec and updated one component. Replay affected zero rows. Live readback confirmed the combined controls and separate calipers. Proxima now has 11 links across 17 specs. The database quality report returned zero errors.

All 14 test suites passed, including the combined control regression. The generator comparison across 118 catalogues reported the same 15 pre-existing differences.

### Proxima Stratos derailleur review — 2026-11-29

Both Proxima specs print Campagnolo Stratos. Rear 20250 links to 7070 and front 20249 to 7071. They are the only live links to those rows. Neither a separate RD-01ST row nor any of the three coded Stratos front rows appeared in the database lookup. Both components are dated 1994 and previously used the range catalogue source 21.

- Rear 7070: retitle to Campagnolo RD-01ST, Stratos and use the matching search text and parts-book source 602. The printed p. 16 drawing gives RD-01ST and calls out Stratos-specific RD-ST001/002/003 parts in a diagram shared with Athena and Veloce. The range confirms eight speeds, 28T maximum and 26T capacity. Preserve the existing component ID and link, with a scoped generator override to keep matching the printed groupset after retitling.
- Front 7071: retain the family title and fitment link. Add the three codes to the description from source 602. Printed p. 20 lists FD-01SST and FD-01/02FST, with a braze-on body and two band clamp options. The 1994 range lists braze-on, fixed 28.6 mm clamp and adjustable 29–33 mm clamp, with 14T capacity and 56T maximum ring. Cinelli's photo does not resolve the mounting hardware, so avoid assigning a single code to its fitment.

[Campagnolo rear drawing, p. 16](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1994_Katalog%20nahradnich%20dilu%20Campagnolo.pdf#page=17) · [Front drawing, p. 20](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1994_Katalog%20nahradnich%20dilu%20Campagnolo.pdf#page=21) · [1994 technical specifications](https://ebykr.com/library/campagnolo-catalog-1994/) · [Cinelli Proxima photo](https://saarf.london/wp-content/uploads/2012/08/16-d124513913.jpg).

On user approval, applied both metadata changes with source 602 and added the scoped rear mapping in the generator. The transaction affected two component rows, replay affected zero, and live readback verified both original bike links and 1994 date bounds.

All 14 test suites passed. The generator comparison across 118 catalogues returned the same 15 pre-existing differences.

For restoration, both old source references were 21. The old title and search text of 7070 were both `Campagnolo Stratos rear derailleur`. Its previous description was `Campagnolo Stratos rear derailleur, Italy. 8-speed, max sprocket 28, capacity 26; operating principles and new narrow rollers from the higher groups, self-lubricating bushes. OEM group, uncoded in the 1994 range catalogue.` The previous description of 7071 was `Campagnolo Stratos front derailleur, Italy. Clip-on 28.6 mm or adjustable 29-33 mm, capacity 14, max ring 56. Uncoded in the 1994 range catalogue.` Restore those fields and revert the rear generator override to reverse.

### Proxima Stratos crankset review — 2026-11-29

Proxima crankset spec 20251 prints Campagnolo Stratos and links to 7073, the only live link to that row. Before this update, row 7073 was titled Campagnolo Stratos crankset (1994), with 1994–1994 bounds and source 21. No separate FC-01ST row was found. The adjacent Veloce record 7062 represents FC-01VL.

The parts book p. 11 assigns FC-01ST to Stratos and gives distinct FC-ST170/172 and FC-ST270/272 arms in 170 and 172.5 mm lengths. The Veloce arms have FC-VL codes. The shared ring table lists 39/42T inners (FC-VL039/042) and 52/53T outers (FC-VL052/053). The product range lists 52/39T and 52/42T as Stratos catalogue pairs and cartridge bottom brackets. The 53T is documented as a shared spare. The 135 mm bolt circle already on 7073 is consistent with the shared Veloce rings and is not explicitly dimensioned in the cited tables. Cinelli gives no original ring pair, crank length or exact bottom bracket on this bike. [Campagnolo parts drawing, p. 11](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1994_Katalog%20nahradnich%20dilu%20Campagnolo.pdf#page=12) · [Campagnolo range technical table](https://ebykr.com/library/campagnolo-catalog-1994/) · [Cinelli specification table](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg).

On approval, retitled 7073 to Campagnolo FC-01ST, Stratos, set search text to `Campagnolo FC-01ST Stratos`, and changed the component source to parts-book source 602. The new description records the catalogue pairs and the shared 53T spare. Live readback verified the 1994 bounds, Cranksets category and Stratos group, and the original Proxima link 20251 → 7073 with bike source 378. The generator has a 1994 Proxima crankset override for the printed value. The guarded update affected one row and replay affected zero. The comparison across 118 loaded catalogues returned the same 15 pre-existing differences, and all 14 test suites passed.

To restore, set the component title to `Campagnolo Stratos crankset (1994)`, search text to `Campagnolo Stratos crankset`, source to 21 and description to `Campagnolo Stratos crankset (1994), Italy. 170-172.5 mm, 39 x 52, 135 BCD, cartridge bottom bracket only. Uncoded in the 1994 range catalogue.` Revert the Proxima crankset override.

## Supercorsa component link review — 2026-11-29

Bike 1191, source 378, working year c. 1994. The live bike had eight linked specs out of 18. The Cinelli-only generator comparison agreed across all 143 specs. Both model descriptions name Chorus Ergopower, and the specification table gives the separate component entries. [Spec table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Italian description, spread 11](https://saarf.london/wp-content/uploads/2012/08/11-5154281f05.jpg) · [English description, spread 13](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg) · [Model photo, spread 15](https://saarf.london/wp-content/uploads/2012/08/15-bd4f5a0ba1.jpg).

| Spec | Proposed change and evidence |
| --- | --- |
| Shifters 20210 and Brake Levers 20212 | Combine under Shifting Brake Levers and link to a new Chorus EC-02CH assembly, attested by the 1994 parts book p. 23, source 602. The assembly has Chorus-specific EC-CH001/002 blade references and shares many internals with Record. Both live rows point to 6345, EC-12RE CG, which also has two 1993 Bianchi links. Keep those outside this correction. The 1995 Chorus EC-12CHCG drawing is another assembly. |
| Brakes 20211 | Keep 7077 and identify it as Chorus BR-12CH Cam-Plus dual-pivot. The 1994 parts book p. 27 gives that code. 7077 has only this link and currently spans 1994–1996. The 1995 parts book p. 41 lists BR-22CH with revised part references. Use the 1994 attestation for BR-12CH and record the successor separately. |
| Rear derailleur 20214 | Add the separately coded 1994 Chorus RD-21CH, or use a verified alias if a component crosswalk establishes equivalence. The 1993 book p. 27 prints RD-11CH, the current 7055, with two other 1993 links. The 1994 book p. 15 prints RD-21CH, and the 1995 book p. 19 prints RD-31CH. The 1994 model is inferred from the catalogue year. |
| Crankset 20215 | Add the separately coded 1994 Chorus FC-11CH, or use a verified alias if a component crosswalk establishes equivalence. The 1993 book p. 18 shows FC-01CH with 39/40/41/42T inner options. Its DB row 1488 also supports three 1992–1993 bike links. The 1994 book p. 9 gives FC-11CH, 170/172.5/175 mm and 39/41/42T inner and 52/53T outer options. The 1995 book p. 9 gives FC-21CH with new arm references. Cinelli gives the group only. |
| Cassette 20216 | Link to 1186 at family level and document its shared CS-18RE assembly code. The 1994 parts book p. 52 lists Record, Chorus and Athena together, with a 13/14/15/16/17/19/21/23T option. The existing description’s 13–21T measurement is for a specimen. The range also lists a light-alloy option. Cinelli specifies maker, ratio and speed, so the standard Exa-Drive family is an inference. The existing Genius Strada link also uses that family. |
| Tyres 20222 | Link to Vittoria Corsa CX Servizio Corse 6880 using a Supercorsa/year-scoped branch of the existing Genius Strada override for the same wording. The table prints CX tubular; it supplies no nominal size. The period model evidence is the same as for the Genius Strada. |
| Stem 20209 | Link at model level to Oyster 6499 and extend its documented start from 1996 to the c. 1994 listing, preserving the 1996 guide specifications. The table explicitly names Oyster. Its original VeloBase specimen reports a 26.4 mm clamp, and a boxed Oyster is documented at 26.0 mm. The bike’s clamp size needs independent evidence and the model-level link should carry no clamp claim. |
| Saddle 20218 | Revisit the prior date-based hold for 5563 with the c. 1994 Cinelli attestation. The table explicitly prints Rolls and prints Rolls Tit. for the Genius Strada. Panasonic’s 1992 catalogue independently names the standard Rolls. Extend the documented range and link the standard model if approved. The Cinelli table leaves the upholstery, rails and weight unspecified. |
| Pedals 20217 | PD-22CH QR 3702 is the likely 1994 range match. The technical table marks only quick release under Chorus, and the 1993 product range attests that QR code. The 1993 parts book p. 86 also lists PD-02CH quill pedals (7042). The bike photo and Cinelli table leave the attachment type unresolved. Treat a QR link as an optional inference. |
| Front derailleur 20213 | Keep the earlier decision pending evidence of its mounting. The 1994 parts book p. 19 lists braze-on FD-11SCH and clip-on FD-01FCH / FD-02FCH. The image lacks a clear view of the mounting hardware. |
| Rims 20221 | Keep the rim identity open. The table gives Omega with Vittoria CX tubulars, and both model descriptions give Gamma for clincher tyres. The 1994 range lists two tubular Omega profiles, 4957 and 4961, and lists Gamma as a clincher (4950). Omega 19 4955 is a clincher. See the [period road test and rim markings](#supercorsa-omega-tubular-road-test--2026-12-04). |
| Handlebars 20208 | Recheck the previous 26.0 mm link to 2800. On enlarging the table, the suffix looks like 25 on both the Supercorsa and adjacent Unica cells. The CSV records 26 on both and the scan alone leaves the original diameter uncertain. Seek a clearer print or an original marking before changing the Supercorsa spec or its link. |
| Seatpost 20219 and hubs 20220 | Keep SP-CH 7041 and HB-00CH / FH-00CH 3250. The 1994 parts book pp. 54 and 44 gives those codes. The hubset link is a standard Chorus inference without a hole-count or freehub-body claim. |

Frame material, fork and Cork Ribbon remain descriptive text under the current labels.

[Campagnolo 1993 parts book](https://www.bikecatalogs.com/download/2925) · [1994 parts book](https://ebykr.com/library/campagnolo-spare-parts-catalog-1994/) · [1995 parts book](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/1995_Katalog%20nahradnich%20dilu%20Campagnolo.pdf) · [1994 range](https://ebykr.com/library/campagnolo-catalog-1994/) · [Oyster VeloBase specimen](https://www.velobase.com/Pages/ViewComponent.aspx?AbsPos=16&Enum=102&ID=0FB60505-429A-4947-82FC-7BED935726CE) · [Boxed Oyster](https://www.velosaloon.com/collections/all/products/nos-nib-cinelli-oyster-stem-in-size-130mm-and-26-0-clampsize-from-1997) · [Panasonic 1992 catalogue](https://www.panasonicbikemuseum.info/wp-content/uploads/Panasonic-Katalog-1992_DE.pdf).

### Supercorsa Omega tubular road test — 2026-12-04

Mark Riedy's *Bicycle Guide* road test, December 1994, p. 35, explicitly lists Campagnolo Omega tubular rims and 32-hole Chorus hubs on the Supercorsa. The 32-hole drilling also rules out the 36-hole Gamma listed by Campagnolo that year for this wheelset. Page 36 credits Bicycle Classics of Denver for the test bike. Its Clement Criterium Seta tyres, 1/A stem and Cobalto brakes differ from the Vittoria CX, Oyster and Chorus calipers in Cinelli's specification table. The review independently attests an Omega tubular build of the same model and period. The factory listing still gives Omega with Vittoria CX tubulars in the table and Gamma for clincher tyres in the model prose. [Road test spec box, p. 35](https://cimg6.ibsrv.net/gimg/bikeforums.net-vbulletin/1480x2000/bicycle_guide_dec_1994_road_test_cinelli_supercorsa_p35_965a6de0b96aa38f2cc813e04b5cf374426ee3f0.jpg) · [Test bike provenance, p. 36](https://cimg0.ibsrv.net/gimg/bikeforums.net-vbulletin/1460x2000/bicycle_guide_dec_1994_road_test_cinelli_supercorsa_p36_1d1f5a3037dc88fee3e8a33bb2c2641fc9b6e2b8.jpg) · [Cinelli table](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Italian prose](https://saarf.london/wp-content/uploads/2012/08/11-5154281f05.jpg) · [English prose](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg).

Campagnolo's 1994 technical table distinguishes the **20 mm Omega Hardox tubular (4957)** from the **19.5 mm Omega V Hardox tubular (4961)**. Both are listed at 395 g and 32 or 36 holes. Its rim illustration shows yellow-and-white Omega decals and green-and-white Gamma decals. Omega clinchers also use yellow, so a colour match would still need tyre-bed or profile evidence. The magazine's studio photo shows dark rims but leaves the decals and cross-section unreadable, as does Cinelli's own Supercorsa photo. A factory build sheet or an original wheel with a readable decal, visible tyre bed and cross-section can resolve the remaining fitment question. Read-only live verification found **20221** still unlinked and **20222** still linked to Vittoria CX tubular **6880**, both from source **378**. [Campagnolo rim illustrations](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1994-p15.webp) · [Campagnolo technical table](https://ebykr.com/wp-content/uploads/2026/11/ebykr-campagnolo-catalog-1994-p18.webp) · [Road test studio photo, p. 34](https://cimg5.ibsrv.net/gimg/bikeforums.net-vbulletin/1480x2000/bicycle_guide_dec_1994_road_test_cinelli_supercorsa_p34_215cee4a8fea488c1aa86a9fa5f6a8346d85e901.jpg) · [Cinelli model photo](https://saarf.london/wp-content/uploads/2012/08/15-bd4f5a0ba1.jpg).

### Giro d’Italia suffix comparison — 2026-12-01

Read the 904 × 702 pixel spread at native size and enlarged the `CURVA` row. Both Supercorsa and Unica appear to print `GIRO D’ITALIA 25`, with matching final glyphs in the two columns. The same row has `CINELLI EUBIOS 26` for Genius Strada. The printed row gives no unit or definition for the number. The 1995 Sutherland service table gives 26.4 mm as the Cinelli exception in its general clamp table. It has no Giro 25 entry and cannot identify either bike's clamp. The existing Oyster specimen is reported as 26.4 mm and the boxed Oyster recorded in the earlier review as 26.0 mm. Both model names therefore remain insufficient to choose a dimension for the Supercorsa. [Cinelli specification table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Sutherland's sixth edition, PDF p. 442](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=442)

Readback confirms 20208 and 20226 are the two links to 2800, and both store `Giro d’Italia 26` from source 378. This is a shared transcription question and the current 26.0 mm mapping remains unverified for both bikes. Check the printed suffix and the diameter independently before changing either link or the date attestation for 2800. Supercorsa rim spec 20221 still stores `Campagnolo Omega` with no component link. No database changes.

#### Giro d’Italia printed suffix and clamp evidence — 2026-12-04

The `CURVA` cells for Supercorsa and Unica both read `GIRO D’ITALIA 25`. Comparing the same typeface on spread 12, the final digit has the flat top and open upper-right side of the `5` in the Passatore tyre size `700X35`. The adjacent Genius Strada `EUBIOS 26` has a different final digit with a closed lower bowl. This comparison uses the existing scan and settles the transcription for the two cells. The table gives no unit or definition for the suffix. [Cinelli specification table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg).

Rivendell's February/March 1995 catalogue gives 26.4 mm as a general Cinelli road-bar clamp size on printed p. 25 and uses Cinelli No. 64 as a drop comparison on p. 26. It gives neither bike's build specification. Cinelli's current No. 64 reissue gives a 26 mm centre bulge and identifies itself as a reintroduced version. Neither source decodes `25` or verifies the clamp on the catalogue builds. The separate c. 1994 components catalogue is a search lead. The available Roadworks excerpts show the cover, opening spread and Grammo stem page. [1995 Rivendell catalogue](https://notfine.com/rivreader/RR01.pdf#page=26) · [Cinelli No. 64 reissue](https://cinelli-milano.com/products/cinelli-giro-ditalia) · [Roadworks catalogue excerpts](https://oli-roadworks.blogspot.com/2010/12/holiday-bonus-blog-1-catalogues.html).

Live readback confirms that specs **20208** and **20226** still store `Giro d’Italia 26` and are the only links to the 26.0 mm component **2800**, dated 1990–1994. The source CSV repeats `26` and the 1994 generator override maps that exact text to 2800. Proposed correction for review is to transcribe `Giro d’Italia 25` in both records and the CSV, clear the two size-specific links, and remove the exact-text override. Review 2800's 1994 end and source 378 against independent evidence because the date extension was based on those two readings. A period size key or a measured original cockpit is still needed to identify the clamp. This was a read-only database review.

#### Giro d’Italia correction and road test — 2026-12-05

The original factory spread shows the same `25` suffix in the Supercorsa and Unica `CURVA` cells. The December 1994 *Bicycle Guide* Supercorsa test independently names a 42 cm Giro d’Italia with a 100 mm Cinelli 1/A stem. That gives bar width and identifies the publication's build, which used a different stem from the factory table's Oyster and Unica's X/A. The test gives no clamp measurement. Rivendell still describes 26.4 mm as Cinelli's usual bar clamp in its summer 1996 component guide. This supplies a period comparison, with neither the factory fitment nor the `25` suffix identified at clamp level. [Factory table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [*Bicycle Guide*, p. 35](https://cimg6.ibsrv.net/gimg/bikeforums.net-vbulletin/1480x2000/bicycle_guide_dec_1994_road_test_cinelli_supercorsa_p35_965a6de0b96aa38f2cc813e04b5cf374426ee3f0.jpg) · [Rivendell summer 1996, PDF p. 35](https://notfine.com/rivreader/Catalogs/Rivendell%20Catalog%201996%20Summer.pdf#page=35).

**Applied and validated on approval, 2026-12-05.** Specs **20208** (Supercorsa, bike 1191) and **20226** (Unica, bike 1192) changed from `Giro d’Italia 26` → **2800** to `Giro d’Italia 25` with a NULL link. Both retain raw and canonical label `Handlebars` and source **378**. The two local CSV cells now match the factory text. The generator's explicit NULL decision covers the corrected wording, and a catalogue-scoped mapping handles older CSV copies with the previous transcription. The transaction restored **2800**'s prior year end and source after clearing its two links. [Component provenance](../../../ingest-component-catalog/references/known-catalogs/cinelli.md#giro-ditalia-260-mm-provenance-review--2026-12-05).

The transaction updated two specs and one component. Replay affected zero rows. Database and public API readback verified one handlebar spec on each bike and the restored component data. The comparison across 118 catalogues and 24,874 specs reproduced the 15 baseline differences. All 14 test suites passed and the integrity report found zero errors.

To reverse, check that both corrected specs still match by bike, exact value, label, source and NULL link. Restore their previous values and links together with the component fields documented above, and revert the corresponding generator and local CSV changes.

### Supercorsa links applied and validated — 2026-11-29

On user approval, added EC-02CH 12889, RD-21CH 12890 and FC-11CH 12891 as 1994 Chorus components from source 602. Spec 20210 moved from 6345 to 12889 and took canonical label 54, Shifting Brake Levers, with its original value, raw label and source. The redundant brake-lever entry 20212 was removed. The separate calipers 20211 still point to 7077, now identified as BR-12CH with 1994 bounds and source 602. BR-22CH is the separately coded 1995 successor. Rear derailleur 20214 moved from 7055 to 12890 and crankset 20215 from 1488 to 12891. The existing earlier Bianchi links to 6345, 7055 and 1488 were outside the transaction.

Linked cassette 20216 to 1186 (shared CS-18RE Exa-Drive), tyres 20222 to 6880 (Vittoria CX tubular from the table), stem 20209 to 6499 (Oyster) and saddle 20218 to 5563 (standard Rolls). All four were previously NULL. Cassette 1186 now cites source 602 for the shared code and 13–23T option, with the 13–21T measurement described as a Record specimen. Its existing Record group association and Genius Strada link were retained. Oyster 6499 starts in 1994 (formerly 1996), and Rolls 5563 ends in 1994 (formerly 1990). Both descriptions now cite the Supercorsa fitment and keep the existing component sources. This supersedes the earlier Supercorsa Rolls hold. The front derailleur, pedals and rims remain unlinked for the reasons above. The handlebar link awaits clearer evidence.

The guarded transaction inserted three components, updated four components and seven specs, and removed one redundant spec. Replay affected zero rows. The generator reproduces the model/year-scoped decisions from the original CSV. The live bike and local bike-detail API confirmed 11 of 17 specs linked, with one combined control entry and separate calipers. The comparison across 118 catalogues reproduced the same 15 pre-existing differences. The integrity report had zero errors and identical review findings. The Campagnolo near-duplicate scan surfaced no new candidate, and all 14 test suites passed.

For restoration, use the previous spec IDs and links above, change 20210 back to label 46 (Shifters), and reinsert 20212 with label 50, raw label `Brake Levers`, value `Campagnolo Chorus`, 6345 and source 378. The previous spec timestamps were `2026-11-12 14:17:32` except for 20212 at `2026-11-13 08:56:09`. Revert the generator changes and check for other references before removing the three new components. For 6499 and 5563, restore the previous bounds and remove the appended fitment sentence. For 1186 and 7077, restore source 357 and the following fields.

| Component | Previous title and search text | Previous description |
| --- | --- | --- |
| 1186 | `Campagnolo Record Exa-Drive (8sp)` / `Campagnolo Record Exa-Drive` | `Campagnolo Record Exa-Drive (8sp), Italy, 240 grams (Actual), 13-21sp 1994 range: Exa-Drive sprockets new for 1994, 12-26 T, Ni-Cr steel, CNC tooth timing; Super Record alloy option on Record and Chorus.` |
| 7077 (formerly 1994–1996) | `Campagnolo Chorus dual-pivot brakes (1994)` / `Campagnolo Chorus dual-pivot brakes` | `Campagnolo Chorus dual-pivot brakes (1994), Italy. Double-fulcrum caliper, 39-50 mm, hot-pressed alloy, self-lubricating bearings, adjustable return spring and rim balance, new wet blocks; replaces the BR-02CH Monoplaner.` |

## Velociraptor specification and link review — 2026-11-29

Bike 1189, source 378, working year c. 1994. The live bike has one link across 19 specs, and the generator matches all 142 live spec mappings in the Cinelli catalogue. Keep the proven 20171 → 8307 3ttt CEXT Extreme handlebar link. The frame and fork both print Columbus Thron. Both model descriptions identify the Extreme bar and Procrome stem and give Hardmat as the multilayer finish. [Cinelli spec table, spread 12](https://saarf.london/wp-content/uploads/2012/08/12-cfa226db33.jpg) · [Italian description, spread 11](https://saarf.london/wp-content/uploads/2012/08/11-5154281f05.jpg) · [English description, spread 13](https://saarf.london/wp-content/uploads/2012/08/13-0af7bdded2.jpg) · [Model photo, spread 20](https://saarf.london/wp-content/uploads/2012/08/20-8df3144fb4.jpg).

| Spec | Proposed link or decision |
| --- | --- |
| Brakes 20174 | Link to **12327 Shimano Alivio BR-MC10 / BR-MC11 / BR-MC15** at family level. Shimano's 1994 range lists these cantilever arms together. Cinelli gives the group, and the photograph supports cantilevers without distinguishing arms or front/rear codes. |
| Cassette 20179 | Link to **8714 Shimano CS-HG50-C**, with a scoped Velociraptor override. Shimano SI-R110B (May 1993) pairs first-generation Alivio and FH-MC10 with CS-HG50-C and specifies group ac 11/13/15/18/21/24/28T. The same coded DB row already documents the 11–28T option under 400CX/Acera-X. Add the Alivio application to the record while keeping the earlier and later evidence. Cinelli prints Shimano 11/28 7V without a cassette code. The same ratio on the Argento Vivo does not determine its STX S.E. cassette. |
| Hubs 20183 | **12330 FH-MC10 rear** and **12331 HB-MC10 front** are the common 1994 Alivio pair. Link 12330 under the current Hubs label, consistent with the existing rear-freehub convention. Preserve the front identification for the pending position-specific hub worklist. This is a groupset inference with no spacing, hole-count or axle variant claim. |
| Shifters 20173 and Brake Levers 20175 | Combine as **Shifting Brake Levers** without choosing a component ID. Both contemporaneous candidates are integrated: **12325 ST-MC10 Rapidfire L** and **12326 ST-MC11 Rapidfire Plus**. The photo and table give no reliable variant discriminator. |
| Front derailleur 20176 | Leave the choice open between **12323 FD-MC10** with painted steel and **12324 FD-MC11** with an aluminium rear band. Cinelli gives the group and the photo does not resolve the rear band or clamp. |
| Rear derailleur 20177 | **12321 RD-MC10** and **12322 RD-MC11** now exist following the Shimano intake. They have distinct resin and aluminium plate bodies respectively. Both meet the printed gearing, and the model photo cannot distinguish the construction. Keep the existing fitment evidence request. |
| Crankset 20178 | Leave the choice open between **12328 FC-MC10** with riveted rings and **12329 FC-MC11**. Both list 42/34/24T. The full-bike photo leaves the attachment details indistinct. The nearby crank close-up belongs to Argento Vivo. |
| Stem 20172 | Correct `3T Procurve` to **3ttt Procrome**. The table and both model descriptions agree on Procrome. Existing 6402 describes the road Pro Chrome with a 22.2 mm quill from Guida ’99. An MTB Pro Chrome specimen listing shows how the same name is used for a different stem. Propose a separate **3ttt Procrome MTB** fitment record from source 378, with the installed clamp, quill and extension unspecified. |
| Rims 20184 | Add **FiR MT 240** under existing brand FiR 18, Rims 16 and source 378, and link the printed value. No matching rim row or code alias was found. The table names the rim without giving diameter or drilling. Keep the current Rims label for this separately specified part. |
| Tyres 20185 | The scan reads **Sava Smoke** on comparison with the adjacent Panaracer Smoke entry. Treat this as a transcription correction from `Sava Snake` and use the printed brand. No Sava brand or tyre row was found. A new catalogue-sourced Sava Smoke record could support a link, with size, casing and any relation to Panaracer unspecified. No link to Panaracer 11368 is supported by the Cinelli wording. |
| Saddle 20181 and seatpost 20182 | The Bontrager suffix looks like `X 01` in the available table, but the model prose identifies the brand only. Leave the saddle open rather than using the Bontrager Ti 5540. `Selcof Nero` names a black Selcof post without a distinguishing model or diameter. |
| Pedals 20180 and trim 20186–20187 | The pedals are generic aluminium with toe clips. The table places Cinelli Gorb under `MANOPOLE` (grips), currently stored under Cable & Tape. Keep both as descriptive text. Correct the finish wording in Extras from Hardtrans to **Hardmat**, attested in both languages. |

The Shimano links are period groupset inferences. The catalogue-sourced rim and stem are identifiable at model level. [Shimano Alivio illustrations and specifications, pp. 30–31](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_94_august_1993_page_30.html) · [Shimano SI-R110B](https://si.shimano.com/en/pdfs/si/R110B/SI-R110B-000-00-ENG.pdf) · [MTB Pro Chrome specimen listing](https://www.ebay.ca/itm/304263259612).

### Velociraptor links applied and validated — 2026-11-29

Linked brakes 20174 to 12327 (Alivio cantilever family), cassette 20179 to 8714 (CS-HG50-C) and Hubs 20183 to 12330 (FH-MC10 rear). All three were previously NULL. Front hub 12331 is the documented counterpart for the future hub split. Cassette 8714 retains its dates, title, group and source 84. Its description and search text now include the 1994 Alivio application documented in SI-R110B.

Added two model-level records from Cinelli source 378 with c. 1994 fitment bounds, 3ttt Procrome MTB **12892** and FiR MT 240 **12893**. Linked them to stem 20172 and rims 20184. The road Pro Chrome record 6402 remains separate. The source supplied no dimensions for the new records.

Spec 20173 moved from label 46 to 54 (Shifting Brake Levers), keeping the `Shifters` raw label, `Shimano Alivio` value and source 378. Redundant spec 20175 was removed from the live bike. The component ID remains open between ST-MC10 and ST-MC11, enforced by a model/year-scoped NULL decision. The source CSV keeps both original control columns.

Corrected the live specs and the Velociraptor row in the gitignored CSV from `3T Procurve` to `3ttt Procrome`, `Sava Snake` to `Sava Smoke` and `Hardtrans` to `Hardmat`. Sava Smoke remains catalogue text. The live bike now has six linked specs out of 18.

The transaction inserted two components, updated one component and eight specs, and removed one redundant spec. Replay changed zero rows. The bike-detail response verified the new links, combined controls and corrected text. The generator matched the applied specs, and the comparison across 118 catalogues reproduced the 15 existing discrepancies. The integrity report found zero errors and the same review findings. The near-duplicate checks found no pair involving the two new records, and all 14 test suites passed.

For restoration, clear the five links applied above, revert the three corrected strings in the live specs and source CSV, restore label 46 on 20173 and reinsert 20175 with label 50, raw label `Brake Levers`, value `Shimano Alivio`, component NULL and source 378. The affected rows had the previous timestamp `2026-11-12 14:17:32`. On cassette 8714, remove the appended ` Also specified for 1994 Alivio (Shimano SI-R110B).` and restore search text `Shimano CS-HG50-C 400CX Acera-X`. Revert the generator entries and check for other references before deleting the two added components.

## Velociraptor rear derailleur source hunt — 2026-12-11, read-only

**MTB Timeline and museum record, 2026-12-19.** The indexed Cinelli page was readable. Its 1994 entry identifies a Deore LX RD-M560 on an Argentovivo. The linked Arnhem museum record confirms the model as Argentovivo, item 297, gives the year as tentative and leaves the rear derailleur field blank. The wiki’s 1994 catalogue link leads back to the Ben’s Cycle copy reviewed below. Neither lead identifies the Alivio derailleur on the Velociraptor. [MTB Timeline, 1994 Argentovivo](https://mtbtimeline.com/wiki/cinelli/start) · [Mountainbike Museum, item 297](https://mountainbikemuseum.nl/en/mountainbikes/cinelli-argentovivo-297).

La Bible du Vélo’s image `78.jpg` and Saarf’s spread 20 both show the same 904 × 700 catalogue scan. The Velociraptor is on the right, with a seat-cluster detail beneath it. The crank detail on the left belongs to the Argentovivo. Ebykr’s 348 × 206 model portrait crops the same full-bike photograph. None shows the rear derailleur body clearly enough to distinguish RD-MC10 from RD-MC11 for spec **20177**. [La Bible du Vélo booklet](https://labibleduvelocataloguescinelli.blogspot.com/p/cinelli-1992.html) · [Saarf spread 20](https://saarf.london/wp-content/uploads/2012/08/20-8df3144fb4.jpg) · [Ebykr model portrait](https://ebykr.com/wp-content/uploads/showroom/cinelli/1992/velociraptor.jpg).

**Catalogue transcription check, 2026-12-18.** [Ebykr's transcription of the Italian booklet](https://ebykr.com/library/cinelli-il-grande-ciclismo-booklet-1992/#p12) offers another accessible reading of the equipment table: its two Velociraptor derailleur entries say Shimano Alivio without MC10 or MC11. Ebykr attributes the scan to La Bible du Vélo, so this is another presentation of the existing booklet, not an independent coded build sheet. It does not distinguish the two rear models.

Spec **20177** (`Shimano Alivio`, source 378) stays NULL between **12321 RD-MC10** and **12322 RD-MC11**. Nothing was changed in the database, generator or CSV.

- **Period specimen photo.** Cicloposse, a Tuscan tour operator, says it began in 1994 with "10 hybrid bikes Cinelli brand, Velociraptor and Stratocaster". The firm's [20-year anniversary post](https://cicloposse.com/blog/moving-to-tuscany/) has a full-size drive-side photo captioned "Cinelli Velociraptor – 1994": [velociraptor.jpg](https://www.cicloposse.com/blog2/wp-content/uploads/2014/06/velociraptor.jpg), 1122×769, a scanned print. The purple frame carries the `VELOCIRAPTOR` top-tube decal. A rear rack and kickstand were added for rental, so the build may not be exactly as shipped.
- **What it shows.** The rear mechanism is about 20 px across. The silver cage with its cutouts is visible, and there is a dark area above it. In the Shimano 1994 catalogue, RD-MC10 has a black resin cover over its upper body, while RD-MC11's upper body is silver ([p. 30 illustration](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_-_94_august_1993_page_30.html)). At this scale, though, the dark area cannot be told apart from the dark CS-HG50-C sprockets behind it. The photo does not choose between MC10 and MC11. The chainrings are black. No silver FC-MC10 guard rim is clearly visible, but that is too indistinct to support a crankset (20178) decision either.
- **Other catalogue copies.** Ben's Cycle's [2012 post](https://benscycle.blogspot.com/2012/08/recent-scan-cinelli-frames-bicycles.html), which [The Radavist](https://theradavist.com/1994-cinelli-catalog-scans) also cites, embeds the 22-page Scribd copy [101857454](https://www.scribd.com/document/101857454). Its pages are 789×611, smaller than the 904 px Saarf spreads already checked, so it cannot show more detail.
- **Dead ends.** The mtb-timeline Cinelli wiki returns 403 to automated fetches and was not retried. The Equus Cinelli page has no 1990s catalogues. Web searches for the exact model name, the RD-MC10/MC11 codes, marketplace and forum listings, and a 1995 Cinelli catalogue found no other Velociraptor photo or coded specification.
- **Reopen with:** a sharper drive-side photo of an original Velociraptor, such as Cicloposse's original prints or another fleet photo; a Cinelli 1995 catalogue or price list that gives derailleur codes; or a period magazine test.
