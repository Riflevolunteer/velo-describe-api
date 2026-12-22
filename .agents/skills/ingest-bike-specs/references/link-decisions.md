# Bike spec link decisions

Leave-unlinked calls and reviewed-but-not-linked cases for `bike_spec.component_id`, moved from TODO.md on 2026-11-15. Each records why a spec stays unlinked (several rows fit, era unclear, either/or cell, maker-only text, user's call). Do not relink these without new evidence; record a reversal here when one is made. Open source gaps and candidates stay in TODO.md; per-catalogue mappings stay in `known-catalogs/<brand>.md`.

`/linkCoverage` hides reviewed decisions listed in `REVIEWED_UNLINKED` (`link-decisions.js`) or recorded as `id: null` generator overrides; when adding a leave-unlinked decision here, add its registry entry (label, stored value, bike/year scope, reason, this file's heading anchor) or a null override in the same change.

General rule: brand-only, size/material-only, either/or and house-part specs can correctly remain unlinked. Do not infer a model from bare `Campagnolo`.

## Raleigh UK touring bikes

Keep the 1988 Randonneur front derailleur **18061** and 1989 Royal rear hub **26898** unlinked. The UK catalogue identifies no separate front derailleur on the Randonneur. A front-mechanism code or identifiable UK model photograph would resolve it. The Royal’s cassette fits both FH-1050-6 and FH-1051-6/7. A build sheet or view identifying the rear freehub body would distinguish them. The shared front hub is identified on **18267**. [Catalogue evidence and applied changes](known-catalogs/raleigh.md#uk-touring-hub-and-derailleur-decisions--2026-12-06)

## 1989 Dutch Peugeot Anjou wheels

The Dutch photo supports 36 rear spokes. Keep **17265** unlinked because neither hub model is identified and **3387** describes only a rear hub. Keep **17267** unlinked independently until published evidence distinguishes the six-speed 600 SH from the 700 SH. [Evidence and applied corrections](known-catalogs/peugeot.md#1989-dutch-anjou-wheel-fitment-review--2026-12-11).

## Colnago Competition Gold and Ibex Smeraldo

Keep Competition Gold pedals **19786** and Smeraldo rear derailleur **20032**, brakes **20035** and pedals **20037** unlinked. The Competition photo shows the Dura-Ace version. The Ibex photo accompanies three different groups. A version-specific parts list or identifiable published view of the pedal, cage or brake arms would permit a model link. The earlier C35 cockpit, Syncro and brake decisions still apply. [Catalogue spreads and component alternatives](known-catalogs/colnago.md#c35-gold-and-master-ibex-smeraldo-fitments--2026-12-06)

Keep Superlativ 91 Oversize rear derailleur **20083**, brakes **20086**, and pedals **20088** unlinked until a coded build list or published detail view distinguishes the XT variants. [Evidence and applied corrections](known-catalogs/colnago.md#superlativ-91-xt-fitment-follow-up--2026-12-11).

## Fitment-only component removals

Keep the approved fitment-only specs as catalogue text. A new component record requires a verified component catalogue, technical specification or advertisement identifying the model or configuration. Existing generator overrides for the retired components return NULL within their original scopes. [Shared evidence requirement](../../audit-data-quality/SKILL.md#evidence-required-to-add-a-component) · [Removal scope and live validation](../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#fitment-only-removal-applied-and-validated).

## Maker-only bike specs

User direction, 2026-11-30: when evidence identifies the fitted component,
name it in the displayed bike spec and link it, retaining the original
catalogue wording and provenance. If the evidence identifies only the maker,
retain the maker as plain text and leave `component_id` NULL. Apply this rule
to explicit overrides as well as automatic matches. Details and the live
rows affected are in the [cross-catalogue audit](known-catalogs/cross-catalog-notes.md#maker-only-bike-spec-link-audit--2026-11-30).

## Bianchi Signature 2 brakes, headset and pedals

On the 1990 US Signature 2, keep rear brake **26897**, headset **6889** and pedals **6898** unlinked. Shimano offered two rear brakes compatible with Linear Response, three XT headset sizes and two XT pedal models. The front cantilever is visible in the catalogue and links to BR-M732 on **6892**. Revisit the rear with a view of its arms and pivots, the headset with a steerer measurement or code, and the pedals with a view of the cage and clip mount, or use a factory parts list giving those codes. [Catalogue photographs, model alternatives and live validation](known-catalogs/bianchi.md#1990-signature-2-rapidfire-drivetrain--2026-12-06).

## 1983 Dutch Peugeot PSVN 10 hubs

Keep hub spec **11817** as `Maillard Competition` with a NULL link. The term covers both hubs, and the catalogue identifies the Helicomatic rear system without giving the exact front and rear variants. The scoped generator override records the decision. [Fitment evidence and validation](known-catalogs/peugeot.md#psvn-10-hub-and-ph-15-front-derailleur-evidence--2026-12-05).

## c. 1994 Cinelli Giro d’Italia handlebars

Keep Supercorsa and Unica specs **20208/20226** as `Giro d’Italia 25` with NULL links. The catalogue gives no size unit or key for `25`. The generator records the unlinked decision until a fitment source identifies the clamp. [Factory table and validation](known-catalogs/cinelli.md#giro-ditalia-correction-and-road-test--2026-12-05).

## Colnago-specific OEM specs

The user declined catalogue-specific component records for the 1979 3ttt
Colnago special bars and stems and the 1991 Fantastic and Superlativ
Oversize stems and seatposts. Keep the 18 specs as catalogue text. The
catalogues give OEM designations and leave the underlying part models open.
[Spec IDs and catalogue evidence](known-catalogs/colnago.md#original-proposals).

## 1991 Colnago catalogue — applied review, 2026-11-29

The C35 Gold shifters remain open because the gold group wording supplies
no sprocket count. The Krono Concor-or-Rolls alternatives, unnumbered
cockpits, bare road rim/tyre makers and uncoded MTB saddles and tyres stay
open at model level. Keep Olympus pedals and Topazio front derailleur and
pedals open pending part evidence. Competition Gold brake spec **19784**
was cleared from **579** because the group wording gives no model and the
photo shows the Shimano build. [Catalogue-wide review](known-catalogs/colnago.md#1991-catalogue-wide-component-link-review--2026-11-29).

## 1991 Colnago C35 Collection C-Record Gold — applied review, 2026-11-29

Keep shifters **19747**, handlebars **19755** and stem **19756** unlinked.
The catalogue gives no Syncro insert or 3ttt model code. The earlier
museum C35 identifies the handlebar family and shows Gold Cobalto brakes.
The first review cleared Gold Delta **579** from spec **19752**. The
catalogue-wide review identified the side-pull on the covers and linked
Cobalto Gold **12899** provisionally after approval. The later [fitment-only removal](#fitment-only-component-removals) retired 12899 and cleared the Collection brake link. [First fitment review](known-catalogs/colnago.md#1991-c35-collection-c-record-gold-component-link-review--2026-11-29) · [Catalogue-wide fitment evidence](known-catalogs/colnago.md#1991-catalogue-wide-component-link-review--2026-11-29).

## 1974 Falcon catalogue — applied review, 2026-11-29

- The `Campagnolo 10-speed` changers on Models 94, 78 and 80 stay unlinked. The named Sport crank on Models 94 and 80 leaves several period changer combinations open. Model 84's photographed control is too indistinct to assign the catalogue-standard 1014/1a shifter.
- Renolds chain specs **2352** and **2398** stay unlinked. The trade listing gives a 3/32 in width, and the surviving Renold Elite row does not establish fitment. The range leaves the generic and uncoded equipment open as documented in the review. [Falcon catalogue review](known-catalogs/falcon.md#1974-catalogue-component-link-review--2026-11-29).

## 1988 Colnago Super Sprint International — read-only review, 2026-11-29

Keep the group-derived shifters, derailleurs, seatpost, brakes and levers
unlinked on bike 741. The same photograph appears on the adjacent Super Sprint
page, which specifies a different group. Keep the signed cockpit and San Marco
saddle unlinked pending model-level fitment evidence. The black 3ttt AR84N is a
stem candidate and the pictured saddle reads Concor. [Fitment review](known-catalogs/colnago.md#1988-super-sprint-international-component-link-review--2026-11-29).

## Pinarello 1985 GITA — applied catalogue review

Preserve Montello's Super Record4000F-or-Record group alternative as NULL in
all seven derived specs. Track group does not supply fitted brakes/derailleurs;
Gipiemme track parts without version codes stay NULL. Treviso N.R. has explicit
Record SL pedals and SR chainrings, not titanium SR pedals. Super Record Special
brake 25996 links to family 583 without asserting reach or pantograph decoration.
Hold out-of-range NR levers/cotton tyres, generic Vittoria Sport, Ambrosio Montreal,
plain Oro chains, rim alternatives and CXS7 freewheel without inventing variants.
Applied/validated 2026-11-20; see [full evidence and mappings](known-catalogs/pinarello.md#1985-gita-catalogue--applied-and-validated-2026-11-20).

## Pinarello circa 1982 — applied catalogue review

Expand the printed groups into individual specs, preserving Titanio and x3
qualifiers. Explicit NULL guards initially held the x3 drivetrain and qualified-group
brakes/rears; Prestige S 25877, Tre Cime 25892 and Super Record Special 25907
brakes now link to family 582, with generation provisional because the catalogue
date is approximate.
Italia's Gran Sport crank stays NULL without BCD/configuration evidence.
Record rear on Treviso is explicitly printed, overriding the Gran Sport group.
Generic/alternative tyres, saddles, bars, rims and ambiguous freewheels remain
text. Applied/validated 2026-11-20; see the [mapping and evidence review](known-catalogs/pinarello.md#circa-1982-ingestion--applied-and-validated-2026-11-20).
Subsequent Tre Cime photo review supports front 25888→2313, approved/applied and
validated on 2026-11-20; the brake was subsequently linked at family level as
above. The rear, crank and other holds remain; see [photo evidence and validation](known-catalogs/pinarello.md#tre-cime-photolink-follow-up--2026-11-20-applied-and-validated).

## 1974 Dutch Peugeot hubs — 2026-12-11

Keep the printed values and leave **7700** PX 10 LE `Maillard 700, special forged light alloy, quick release` and **7713/7729** PA 60 / PX 60 `Normandy Luxe Competition, quick release` NULL. The page states no Maillard 700 flange (3393 large vs 3394 low). The Luxe Competition text gives no label colour, and the PA 60 rear-hub close-up shows a large flange, so the low-flange 3389 is wrong for it. A legible label view could support the high-flange red-label 3384. Scoped `PEUGEOT_NAMED_FITMENTS` NULL entries hold these. [Evidence and applied change](known-catalogs/peugeot.md#1974-link-review--2026-12-11).

Keep **7656/7669/7683** P 10 / PA 10 E / PR 10 `Normandy high flange,
Simplex quick release` unlinked. The sources behind 3391 show solid axles.
The Dutch catalogue and Peugeot dealer material establish the quick-release
configuration, but the current evidence does not identify the Maillard
shell. [Parts-key evidence and live validation](known-catalogs/peugeot.md#1974-dutch-normandy-axle-and-parts-key-review--2026-12-11).

## 1975–76 Dutch Peugeot hubs — 2026-12-11

Keep the printed hub values and leave **9487**, **9500**, **9518**, **9631**
and **9649** unlinked. The 1975 PX 10 LE names Maillard 700 without a
distinguishing flange. The 1975 PX 60 cover shows a large flange, ruling out
low-flange 3389. The PA 60 and PX 60 pages specify Normandy Luxe Competition
but lack legible shell labels for the exact fitments. Scoped
`PEUGEOT_NAMED_FITMENTS` entries preserve these decisions. [Catalogue evidence
and live validation](known-catalogs/peugeot.md#197576-dutch-hub-review--2026-12-11).

## Peugeot high-flange quick-release hubs — 2026-12-11

Keep the audited 1973 and 1975–82 quick-release specs unlinked. Record
3391 represents solid axles. The Dutch pages identify high-flange
Normandy without the shell model or a matching specification for the
600 g pair. The 1977 German PS 10/E and PSN 10/E (**9782/9801**) instead
name high-flange Maillard Competition and give no shell label colour.
[Catalogue pages, affected specs and live validation](known-catalogs/peugeot.md#peugeot-quick-release-hubs-linked-to-3391--2026-12-11).

## 1980 US Motobécane Team Champion

Retain the Campagnolo 4061 wording with hidden nuts (**24024**) and the
Nuovo Record derailleur wording (**24026/24027**) with NULL links. The
catalogue establishes the set and family. The model image leaves the
caliper revision, front clamp and cage, and rear pivot hardware unclear.
[Fitment evidence and validation](known-catalogs/motobecane.md#team-champion-campagnolo-variant-check--2026-12-11).

## 1987 US Peugeot Comete — 2026-12-06

Keep the catalogue values and leave the component links NULL for the two Rival derailleurs (**15743/15744**), six-speed Maillard Helicomatic (**15740**) and Mondia Italia saddle (**15750**). Use a published close-up or coded listing for this US build to distinguish the exact parts before assigning an ID. [Catalogue evidence and live readback](known-catalogs/peugeot.md#1987-us-comete-catalogue-comparison--2026-12-06).

## MBK Catalogue 1988 (FR) — applied link review, 2026-11-20

The [applied 2026-11-29 catalogue-wide review](known-catalogs/motobecane.md#mbk-1988-catalogue-wide-component-link-review--2026-11-29)
supersedes the original 105 brake and New 600 EX holds where component
identity is supported. The two New 105 brake specs now link to merged
BR-1050 row 953. It also records the applied 570 Prestige and 913 crosswalks,
the provisional links and the evidence needed for the remaining holds.

Scope `1988_mbk_spec.csv`, source 482 (applied; held values read back NULL); registry entries in `link-decisions.js`, scoped NULL
overrides in the generator. Reviewed and deliberately left unlinked:

- **Shimano New 600 EX** (Super Record II C656, Team Champion C456): brakes,
  freewheel, chain and hubs remain NULL on both bikes. C456's rear
  derailleur and crank also lack distinguishing evidence. The six-speed
  indexed Biopace portrait supports the provisional C656 rear and crank,
  and both builds link to the shared 6207 headset, front and pedal.
- **Huret Rival** front/rear (Super Mirage, Mirage 18, Mirage, Ranger MT40): this
  is the open Rival 1086-00 / AV 62.1 D / AR 41.1 D / ARIS Rival identity question
  in TODO. Super Mirage's **Huret Rider** front is a 42-52 double, and 8962 is
  the triple AV 62.1 T: NULL, as for the 1987 Manosque.
- **Stronglight 100, 30-40-50** (Grand Touring): 11311 ST100T or 1875 100 LX
  (the Peugeot 1986-88 triples use 1875). **Huret Duopar Eco**: 4276 or 4400.
- **Aris Rival / Aris New Success freewheels**. Identify the speed and range
  from the exact fitment. The pictured 2211 is six-speed with a 13T top cog and
  2121 is seven-speed. For the 1989 Dutch Peugeot 14–24T stacks (17210 and 17286)
  and the French Mont-Blanc 13–24T stack (17575), retain the catalogue spec
  without a component link. [Specimen evidence and applied corrections](../../ingest-component-catalog/references/known-catalogs/huret.md#sachs-maillard-aris-six--and-seven-speed-freewheels--2026-12-06).
- **3TTT Grand Prix** bars: CGP 2768, Grand Prix 2nd version 2761 or Record
  Grand Prix 2769.
- **Wolber Corsa tubulars** (Pro Racer): 6911 is the specific Corsa 80.
  **Helicosport** hubs: as the 1986/87 JO392 hold. **Shimano Deore XT** brakes:
  BR-M730 or M731. Hubs: no M730 pair row; 3551 is the 1989 M732. **Shimano 600**
  MTB headset: generation not printed.

## MBK Course et Loisir 1986/87 — applied partial ingest, 2026-11-19

- C662CA SuperRecord's maker-only Campagnolo hubs/brakes/seatpost/derailleurs/
  crank/pedals do not identify a SuperRecord component group. Its Maillard700
  freewheel lacks speed/variant. Retain these as literal unlinked text.
- JO392's plain Stronglight200 does not distinguish standard11312 from
  200LX1889. Sealed HélicoSport does not establish3387's QR/36-hole/5–6-speed
  version. Scoped NULLs preserve those holds; do not copy the German1986C502
  crank decision into this separate brochure.
- ProRace's singular Simplex6600Aéro derailleur has no stated front/rear
  position. Keep its printed identity in Groupset/Components text. Bare
  Stronglight crank/headset, Weinmann brakes and Mavic rims lack models.
- Tri-Delta has no printed named component specifications; SuperMirageC352's
  short paragraph does not inherit the separately headed JO392 equipment.

Applied as reviewed, source477; all held values read backNULL.
[Source, supported links and completed validation](known-catalogs/motobecane.md#mbk-198687-partial-road-ingest--applied-2026-11-19).
The [applied 2026-11-29 catalogue-wide review](known-catalogs/motobecane.md#mbk-198687-catalogue-wide-component-link-review--2026-11-29)
supersedes the original Pro Race label and uses scoped links supported by the
portraits and comparative sources. The exact C662CA rear, Pro Race rim and
JO392 hub remain open, with their original text retained. The Tri-Delta's
pictured outer chainring is linked to **1319** Stronglight Aero Delta from the
photograph ([2026-11-30 pictured-part links](known-catalogs/motobecane.md#tri-delta-pictured-chainring--applied-2026-11-30)).

## German Motobecane 1986 — prepared link review, 2026-11-19

- EXD102 Super-Tour `Sportsattel` / English `Sport saddle` is generic and stays NULL. Translation alone exposed substring candidate 8860; there is no maker/model evidence for that identity. Scoped bike/year exclusion preserves the reviewed decision.

Applied as reviewed on2026-11-19, source465; all deliberately unlinked values read backNULL.

- C662E SuperRecord's printed CampagnoloTRIUMPH equipment means Triomphe, not a SuperRecord group. The initial front/LX and hub-flange holds are superseded by the [applied 2026-11-19 re-review](known-catalogs/motobecane.md#1986-german-105-and-triomphe-link-corrections--applied-2026-11-19): standard double front 2314 and pictured low-flange hubs 3277 are linked and verified. Rear first-style/S3 and the bare Turbo saddle still lack distinguishing evidence and remain NULL.
- C502 LeChampion's uncoded HuretNewSuccess fitment does not establish the exact AV66.3D/AR47.1D pair versus other documented versions. Explicit scoped NULLs suppress the current automatic picks8960/4402. Its bare StronglightA9 does not supply locknut/version evidence; its unqualified MichelinHi-Lite does not select Comp/Pro/Road or the1996 HiLite10530.
- C153S JubiléSport's **Shimano105NEW** was initially held across categories. The [applied 2026-11-19 re-review](known-catalogs/motobecane.md#1986-german-105-and-triomphe-link-corrections--applied-2026-11-19) identifies the named New 105 family as the 1050 series, attested in Shimano's August 1986 catalogue: HP-1050, FC-1050, FD-1050 and RD-1050 are linked and verified. A later 2026-11-27 merge combined BR-1050-49 and -57 into family 953, and brakes spec 25210 is now linked there despite the unspecified reach. The six-speed cassette and combined MICHELIN/HUTCHINSONHP22 tyre wording remain NULL.
- C352E Super-Mirage's HuretPILOTE/RIVAL wording lacks explicit front/rear assignment. KC152/KC152D's bareHuret does not supply a model, and their Rigida13/20 lacks a tyre diameter selecting700C versus27-inch; keep thoseNULL. ThunBetaII has no suitable identified row. No hub maker is inferred from C352E's cluster-only Naben line.
- Plain/compound Atom/Normandy, uncoded HelicoSport/HelicoSeal variants, unqualified Maillard700/700SH clusters, WeinmannA129 finish/version, Symetric cosmetic variants, unnumbered cantilevers, generic/tandemTA cranks and unidentified house equipment remain literal text. New source/variant evidence is required before choosing a component; this review does not create a generic rematching task. Since 2026-12-15 the EXD102 Super-Tour `WEINMANN Symetric` spec 25320 links to family row 8339, after the label rows were [merged](../../ingest-component-catalog/references/known-catalogs/weinmann.md#symetric-label-colours-on-stamped-specimens--merge-applied-2026-12-15).

[Loaded catalogue, source pages and validation](known-catalogs/motobecane.md#german-1986-catalogue--dating-and-source-verification-2026-11-18).

## Performance 1985–86 component follow-through (2026-11-18)

The Dia-Compe 730G evidence, originally added as **11696** and since merged into family **9106**, does not identify the bare 730 Miyata values as G,
establish 730G=730GX, or make 1964 Dia-Weinmann 8929 / steel 7300 in 8097 suitable.
Keep those current NULL links. The later Ofmega CX cartridge-hub evidence for
9161 does not bridge its construction back to the 1981–82 Motobecane CX hub
specs; keep them NULL. Existing 500G 9106 links remain correct. No bike links
changed during the applied Performance component reconciliation.
[Source evidence and validation](../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#performance-fallwinter-198586-reconciliation--applied-2026-11-18).

## Panasonic-informed identities (reviewed 2026-11-18)

Keep these current NULL links until new distinguishing evidence appears:

- Kusuki WP-RB **22446/22468** versus WPR-B 11330; Sigma **21489** versus
  WINΣ 11334; bare Raleigh WIN / WIN AH versus S-WIN-AH 11333 / WINΣ 11334;
  brandless 1980 S-WIN-AH / S-WIN60-AH and 1981–82 Silver Win AH versus 11333.
  Matching use, similar spelling and common material do not establish those aliases.
  KR-LB, BMTL-II-26FE, RK-90 and SMC-F likewise lack exact model evidence;
  Rocky III is not the documented Rockey-2. Generic Kusuki values lack a model.
- Sugino **21583 TGT-LP** is not established as plain TGT. Preserve its
  explicit NULL generator key after the applied 11336→1967 GT/TGT merge.
- Dia-Compe **21277/21297 PN-280** and **21319 PN-281** lack a manufacturer
  PN/DC prefix crosswalk. Panasonic's numbered 280/281 confirms families only.
  The 1980–85 Dia-Compe 730 specs lack a generation bridge to 1964 row 8929;
  Weinmann 8637 and steel 7300 in 8097 are unsuitable alternatives.
- KKT **RT-E1** (ten 1979–82 Miyata specs) is not explicitly equated to
  RT-E 3773. Panasonic prints RT-E and RT-E II separately. Both
  [comparison pedals](../../ingest-component-catalog/references/known-catalogs/kkt.md#rt-e-stamps-and-the-rt-e-ii-box--2026-12-16)
  carry the same RT-E stamp, including the pair shown with an RT-E II box.
  Keep the specs unlinked pending evidence specific to E1. The 1980 Miyata
  chart's OCR-normalized codes need original evidence.
- Sansin **3448/3468/3488 ET-QS** is not proven identical to Panasonic's
  ET-Q merely because both are sealed quick-release hubs.

These are completed review decisions, not pending generic rematching tasks.
[Exact IDs, scan pages, exclusions and evidence needed](known-catalogs/panasonic.md#remaining-identity-review--2026-11-18-read-only).
The Sugino GT/TGT duplicate correction was subsequently applied and validated:
[11336 consolidated into 1967](known-catalogs/panasonic.md#sugino-gttgt-consolidation--applied-and-validated-2026-11-18).

## 1979 US Miyata catalogue review

The [applied fitment review](known-catalogs/miyata.md#1979-catalogue-wide-component-link-review--2026-11-30)
records the ten links to existing components and the 912 cassette
reclassification. The user left the HKK Blue Sky Pierced chain 20280,
Panaracer Tubular 230 tyre 20283, YFC saddle 20288, Dia-Compe 500 brake 20432,
and MKS QR-K1 pedals 20387 as unlinked catalogue text.

## Miyata 912 cross-edition review — 2026-11-30

Keep the 1986 912 rear derailleur, shifters, cluster and hubs unlinked (18803, 18804, 18806, 18813). The owner photographs document one bicycle. The catalogue leaves the control version and rear attachment unresolved. For the 1987 Carbon Tech 1000, Omnium and 912, retain the explicitly specified SIS controls and leave the cluster/hub pairs 22092/22100, 22157/22164 and 22178/22186 unlinked. Revisit on a coded published build sheet or a distinguishing published view. [Catalogue evidence and previous links](known-catalogs/miyata.md#new-600ex-drivetrain-fitments-6-december-2026).

Keep the 1986 912 brakes (18812) unlinked. The printed New 600 EX designation covers multiple calipers. The 1983 912 cluster 21851 is a 600 EX cassette (1200). Keep the exact hub 21859 unlinked pending rear-flange evidence. Keep the 1982 912 cluster 20909 and hub 20917 unlinked pending evidence of the rear mount. [912 catalogue comparison](known-catalogs/miyata.md#1982-and-1983-912-rear-assemblies). The early CT-P5 variants (20500/20689/20920) still need distinguishing evidence.
The 1987 912 rim 22183 links to the independently advertised Wolber Super
Champion Alpine 700C (12926) on a photographed decal match. The T430-marked rim has a
different decal. [Catalogue and maker evidence](known-catalogs/miyata.md#fitments-to-hold)
· [Original-part photos and validated links](known-catalogs/miyata.md#912-original-part-photo-follow-up--2026-12-01).

## 1987 Miyata nutted rear hubs

For Sky Runner, Terra Runner and Trail Runner, retain the printed rear RE-60 wording with a NULL link. Sansin lists RE-60 as quick release and assigns the nutted hub a separate RX-60 code. Miyata specifies a rear nut without identifying the RX model. [Hub and axle evidence](known-catalogs/miyata.md#1987-us-trail-runner-front-derailleur-and-hub-axles--2026-12-19).

## Miyata Team hub, Model 90 lever and Sport 10 freewheel

Leave the 1983 Team Miyata hub (21800) and Model 90 lever (22017) unlinked. A published view of the rear flange or a published identification of the main lever on the specific bar configuration would distinguish the variants. Retain the 1986 Sport 10 freewheel (19113) on the Perfect 6-Speed family (7813). Keep the PT-coded specs 21970, 21990, 22010 and 22310 unlinked pending a manufacturer or dealer cross-reference. [Fitment decisions and sources](known-catalogs/miyata.md#us-team-90-912-and-sport-10-fitment-decisions--2026-12-07).

## 1986 Peugeot Orient Express Rocky II stem

Spec **14964**, `Rocky II, alloy`, remains unlinked: its bike catalogue cell
does not name the maker. Kusuki Rockey-2 / Rocky 2 is supported on other 1986
Koga and Miyata bikes, but that does not identify Peugeot's stem. Seek maker
or marked-specimen evidence before linking. Raleigh Seneca's explicitly Kusuki
Rocky III adjustable is a separate model. [Fitment review](../../ingest-component-catalog/references/source-hunts.md#log).

## Material-only seatposts (reviewed 2026-11-18)

Generic `Aluminium` does not identify a seatpost model. The Guida '96 pass 3
simulation found 15 1982–84 Peugeot values that would otherwise substring-match
the proposed unnamed Titec aluminium post; an explicit generator guard keeps
them unlinked. Named Titec values remain eligible for model matching.

Maker plus material is treated the same way: 1989 Peugeot (NL) Cosmic `Atax alloy`
(spec 17185) was unlinked from 8528 on 2026-11-20 by the user's call, matching the
unlinked 1986–87 Peugeot `Atax, alloy, micro-adjust` posts. 8528 is a specific
pillar listed as new in ATAX's 1982 catalogue. Relink only with a model name,
code or photo identifying the post.

## 1989 Bianchi Dia-Compe 984D (reviewed 2026-11-17)

- Former hold: Forte **18613** and Volpe **18717**, `Dia-Compe 984D`, were left NULL. The US
  1990 MTB brochure (©1989), source 448, explicitly describes **984**, with
  Ratchet Dial and Rotational Dish adjustments, but does not print **984D** or
  establish that the D suffix is interchangeable. It supports Axis **18696**
  `Dia-Compe 984` -> new **11549**, applied on user approval; it does not
  support extending that link to the D-suffix specs. The maker/model hold is
  resolved below. [Original evidence](../../ingest-component-catalog/references/known-catalogs/dia-compe.md#mtb-brochure--ebay-800322888787-photo-inventory-reviewed-2026-11-17).
- **2026-11-21 approved, applied and validated:** source447,
  March1989 guide p.18, separately lists984D in Advantage ZAOH and984 Ratchet.
  Bianchi's original table explicitly names984D on both bikes. Added
  distinct **12226 984D** and both NULL→12226 links; do not reuse11549 or treat
  D as an alias. This supersedes the NULL hold above. Full comparison and
  quality checks passed; rerun zero changes. [Applied change and validation](../../ingest-component-catalog/references/known-catalogs/dia-compe.md#984d-maker-identity-and-bianchi-links--2026-11-21-applied-and-validated).

## 1991 Bottecchia Champion du Monde

Keep Xenon sprocket and hub specs **27337–27338** unlinked. The 14-speed
double accepts either of the seven-speed Xenon rear wheel configurations,
and the published photo leaves the sprocket interface unidentified.
[Catalogue comparison](known-catalogs/bottecchia.md#champion-du-monde-xenon-fitments--2026-12-07).

## 1991 Bottecchia Europa 95

Keep the GPX crank, sprocket and hub specs **27368–27370** unlinked. The
published bike photo supports a GPX double with seven rear sprockets.
The maker lists two crank generations with similar construction and the
same 13–24T sequence for both rear interfaces. The bike photo leaves the
crank marking and rear interface unresolved.
[Catalogue comparison](known-catalogs/bottecchia.md#europa-95-gpx-crankset-sprockets-and-hubs--2026-12-07).

## Bottecchia US September 1972

- Keep generic Simplex/Unica and unnamed equipment unlinked. [Source and applied mappings](known-catalogs/bottecchia.md).
- On user approval, linked Professionale hubs 23299 to the Record 1035 high-flange pair (3260) and seatpost 23298 to the standard Record 1044 (5749). The February Bottecchia photo supports the high-flange hub. The seatpost remains a provisional fitment from Campagnolo's road group listing. [Professionale fitment review](known-catalogs/bottecchia.md#professionale-hub-and-seatpost-fitment-review--2026-11-28).
- On user selection, linked Giro d’Italia front 23307 to Record 1052/1 (2297) and rear 23308 to plain steel Record 1020 (4131). The rear is provisional because its recorded end year is 1970 and the bike catalogue was printed in 1972. Campagnolo's Record group also used the Nuovo Record 1020/A (4125). [Fitment review](known-catalogs/bottecchia.md#giro-ditalia-derailleur-fitment-review--2026-11-28).
- On user approval, linked Giro d’Italia hub spec 23315 to the maker's standard Nuovo Tipo 1253 round-hole pair (3233) as a provisional fitment. Bottecchia names large-flange quick-release Nuovo Tipo, and the photo does not distinguish it from the kidney-bean 1253 specimen (3232). [Hub fitment review](known-catalogs/bottecchia.md#giro-ditalia-hub-fitment-review--2026-11-28).
- On user approval, linked Gran Turismo hub spec 23330 to the standard Nuovo Tipo 1253 round-hole pair (3233) as a provisional fitment. Front spec 23323 is NULL. Valentino 2050 (2316) is a plausible front companion to the named Gran Turismo rear. [Gran Turismo fitment review](known-catalogs/bottecchia.md#gran-turismo-front-derailleur-and-hub-fitment-review--2026-11-28).
- On user approval, linked Lady Special front spec 23353 to the maker's Valentino Extra front companion 2050 (2316) and hubs 23360 to the standard Nuovo Tipo 1253 round-hole pair (3233). Both links infer fitment from the maker listings. [Lady Special fitment review](known-catalogs/bottecchia.md#lady-special-front-derailleur-and-hub-fitment-review--2026-11-28).
- On user approval, linked Special front spec 23338 to the Valentino 2050 (2316) and hub spec 23345 to the standard Nuovo Tipo 1253 round-hole pair (3233), matching the Lady Special. [Special fitment review](known-catalogs/bottecchia.md#special-front-derailleur-and-hub-fitment-review--2026-11-28).

## Ariake frame-dependent saddles (reviewed 2026-11-17)

1987 Raleigh Zenith / Granada brake specs 8781 / 8804 likewise retain the
combined source text and NULL component link: Gents has 610 front and rear,
Lady's has 610 front and 733 rear. A rear link requires a frame qualifier;
see the Raleigh catalogue notes for the decision and source.

- 1982 Miyata 110 spec 21066 prints `ARIAKE 77-17, quilted vinyl top,
  padded; 81-L for ladies` (PDF p.15, source 403). 1983 Miyata 90 spec 22019
  prints `ARIAKE 77-17 (81L for Mixte)` (p.17, source 406). Each stored bike
  spec spans frame-dependent alternatives; keep the full text and component NULL.
  A single 77-17 link would omit the ladies'/mixte alternative. Exact generator
  NULL guards prevent that substring match. No separate 81-L row or speculative
  split is needed for this review. See known-catalogs/miyata.md for source URLs.

## Bianchi Rekord 748 and Professional — 2026-12-06

Leave the 1981 Rekord 748 stem and front/rear derailleurs (6525/6527/6528) and the c. 1983 Professional crankset and six-speed New Winner freewheel (924/26896) unlinked. Each catalogue identifies the family. The linked review records the features needed for an exact match and the four former component IDs. [Catalogue pages and validation](known-catalogs/bianchi.md#professional-and-rekord-748-component-review--2026-12-06).

## 1981 Bianchi Universal brake codes (reviewed 2026-11-17)

- Super Turismo spec **6595**, `Universal ART. 130/131`, remains NULL. The
  source scan confirms that wording, but Universal labels 130 and 131 as two
  front options; a period retailer instead offers 131/133 as its front/rear set.
  Do not guess a positional split, correct the source to 131/133, or map it to
  unnumbered Sport specimen 1069 / 1071 from arm lettering alone. Revisit with
  Bianchi-specific parts/correction evidence or original marked/measured calipers.
  See component `known-catalogs/universal.md` for the source scans and distinction.

## Nashbar follow-through on Miyata (reviewed 2026-11-17)

- GX-400 Aero lever **18835** is not caliper series 8082 / 678. Its matching
  GX-400 caliper spec 18834 is already linked; keep the lever NULL pending a
  lever code/source. DC-983D brakes **22360 / 22462** are not established aliases
  of bare 983 row 662 by the 1988 Nashbar source. Retain both NULL until a D-code
  crosswalk is found. See component cross-catalog-notes.md, Nashbar follow-through.

## 1984 Motobecane (loaded 2026-11-16)

- Citation cleanup applied and validated 2026-11-17: clean `Huret Duopar Eco` values for
  Super Mirage **22811** and City-Becane **23182** retain scoped NULL guards.
  Interclub front **22829**, clean `CLB cantilever`, never links to **604**, the
  1951 Cyclotouriste model. Since 2026-12-14 it links to the catalogue cantilever
  **603**, as do Peugeot PCA 10/PCA 15 **12167**/**13766**; see the
  [CLB evidence](../../ingest-component-catalog/references/known-catalogs/clb.md#promo-and-cantil-racer-specimen-comparisons--applied-2026-12-14). Mirage
  hubs **22738** remain NULL; its p.7 caption names Maillard and front quick
  release without identifying a numbered hub. Page evidence belongs in the
  catalogue notes/ignored page column, independently of these link decisions.
- City-Becane (bike 1335, loaded 2026-11-17): the p.9 portrait
  identifies Duopar Eco, while p.10 says Duopar/Club. Keep rear spec 23182 NULL until
  4276 / 4400 are reconciled; the explicit NULL guard prevents a unique 4276
  substring match from choosing prematurely. The front plain Club uses the
  existing Club II 2379 crosswalk. Weinmann 431 26×1.75 remains NULL: row 7780
  is documented as BMX with no 26-inch size crosswalk. Generic cantilevers,
  ratchet shifter, maker-only saddle and unnamed tyre model remain unlinked.
- Le Champion LC40/LC41 and Prolight PL40/PL41 list alternative rim/tyre
  packages. Preserve both in each spec and leave NULL; the single Module E or
  Michelin BIB TS20 substring is not a link for the whole combined value.
- Team Champion `Cinelli Giro d’Italia 66`, `Stronglight D 9`, `Simplex 6600`
  and `Mavic SSC black` remain NULL: contradictory bar name/code, no D9 row,
  unspecified rear cage and a wrong-era plain SSC row respectively. Prolight
  `Simplex 610` does not distinguish T/GT. Do not infer these variants from year.
- Le Champion Atom 77 is six-speed; row 8127 is five-speed and generic 7233
  is a single-speed freewheel. Both are unsuitable. Grand Touring and Super
  Mirage print 34T Helicomatic clusters; 8131 documents a 32T maximum.
- Grand Touring Stronglight 99 is a triple; do not use double row 1906.
  Super Mirage's portrait explicitly says Duopar Eco, but 4276 / 4400 need
  identity reconciliation before a link. Plain Huret Duopar on Grand Touring
  and Interclub does not establish the titanium/Eco variant. Huret S PP,
  Challenger S. and bare Rival fronts also need clearer variant evidence.
- Grand Jubilee and Jubilee Sport print Michelin BIB TS23 **27x1**; 6831 is
  700x23C. Retain the source wording and leave NULL pending evidence of the
  27-inch fitment or a catalogue correction. Brand-only, generic/house parts,
  unnamed shifters, unspecified Maillard hubs/freewheels, RS saddles and
  Michelin-or-Hutchinson tyres stay unlinked. No model inferred from fitment.
- Interclub's combined rear Weinmann 999 and Maillard drum cannot have one
  component link. Its combined front/rear tandem crank and bar specs stay NULL.
  See [catalogue notes](known-catalogs/motobecane.md#1984-uk-distributor-edition--loaded-2026-11-16)
  for evidence, applied links, availability updates and retained source files.

## Mixed calls (2026-10-30)

- Decided 2026-10-30, leave unlinked: 1982 Peugeot "Lightrace Luxe" headset (7; only 3032 Lightrace Grand Luxe, undated, and 3033 Super, 1984); 1981 Peugeot "Simplex SJA" front on PX 10 S, PSV 10, PFN 13 (3; neighbour years disagree: 102 / 222, triple 103 / 223); 1983 Peugeot "Maillard 700 Pro" hubs (3; large vs low flange, neighbour years do not say); 1982 Peugeot "Mafac Promotion" levers (3; four variants); 1990 Bianchi "Sedisport 270 black" (2; no 270 row).

## Freewheels / cassettes

- **1982 Battaglin `Regina Oro`**, specs **12893/12912/12931/12950/12969/20112**. Leave unlinked. The sheets, portraits and 1981–82 price list give no sprocket count, and five-speed Extra Oro 2182 and six-speed Oro 2194 both cover the year. The links to 2194, including the earlier user selection on the Vuelta, were cleared on 2026-12-22. Reopen with a published sprocket count or ratio for a named model. [Evidence](known-catalogs/battaglin.md#arena-crank-special-seatposts-and-regina-oro-freewheels--2026-12-22).

- **1987 US Bianchi silver freewheels.** Leave X4 **1116** and Mondiale,
  Super Leggera, Trofeo and Nuovo Alloro **1136/1196/1216/1236** unlinked
  unless bike-specific evidence gives the sprocket count. The 13–23T range
  alone cannot select six-speed CX or distinguish five- from six-speed
  Synchro. Plain BX 2161 lacks the indexed designation.
  [Catalogue wording and correction review](known-catalogs/bianchi.md#1987-bianchi-silver-freewheels--2026-12-16)

- **1985 Bianchi Alloro (US), 27041.** Keep `Regina Corsa 14-24T, 6 speed` unlinked.
  Row eight of the US specification spread names the model and gearing. “Regina black”
  identifies the chain. The freewheel entry gives no finish or body identifier to
  resolve the standard six-speed 2175 and the Corsa specimens 2163/2164.
  [Corsa catalogue and specimen evidence](../../ingest-component-catalog/references/known-catalogs/regina.md#five--and-six-speed-cx-and-other-freewheel-findings)

- Keep the 1977 German Peugeot PR 60/L freewheel spec **9910** as plain text. The inherited specification gives the Normandy five-speed and 14–17–19–21–24T ratios. The standard and Sport listings share that combination and the catalogue gives no evidence for the shield and sealed bearings on **7240**. [Catalogue review](known-catalogs/cross-catalog-notes.md#links-flagged-for-review--2026-12-07).

- **1980 Raleigh Superbe 9048** and **c. 1991 MBK Trainer/Mirage 26389/26405/26421/26437**. Keep the printed six-speed 13–24T Ultra 6 and seven-speed 13–23T cluster values unlinked. The Raleigh page leaves the body unidentified, and MBK gives no cassette model. Reopen with a bike-specific coded specification or an identifiable original published fitment. [Catalogue evidence and applied corrections](known-catalogs/cross-catalog-notes.md#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06).

- **1980 Raleigh Super Course**, spec **9108**. The link to Perfect Ultra-6 **7812** was cleared on approval on 2026-12-05. Both the Perfect and New Winner Ultra-6 bodies accept the printed endpoints. The bike-scoped override leaves `Sun Tour Ultra 6 14-28T` unlinked. [Factory tables and validation](known-catalogs/raleigh.md#ultra-6-freewheel-fitment-evidence--2026-12-05).

- Leave 1975 Motobécane Grand Record spec **3935** unlinked. The catalogue photo shows dark Atom cogs and leaves the body marking unresolved between the standard black Atom and Atom 66. [Catalogue and specimen comparison](known-catalogs/motobecane.md#1975-grand-record-atom-freewheel-finish--2026-12-05).

- **1981 Bianchi Sprint/81 and Rekord Stradas**, specs **6547/6564/6581**. Retain the printed Regina Extra 14–28T five-speed and leave the link NULL. The ratio rules out Scalare 8171. Standard Extra/Corsa and Extra BX remain possible. Reopen on a build list or a published view identifying the fitted freewheel body. [Catalogue evidence and applied correction](known-catalogs/cross-catalog-notes.md#bianchi-and-raleigh-guarded-corrections--applied-2026-12-02).

- **1987 Bianchi Limited and Squadra**, specs **1256/1276**: N600 does not identify MF-6208-6 or rule out a cassette. Links cleared; bike-scoped NULL overrides retain the decision. The Squadra's printed 24–24T is preserved with an as-printed qualifier. [Evidence](known-catalogs/bianchi.md#squadra-freewheel-source-text--review-2026-11-27).
- **1990 US Bianchi Nyala, spec 7022.** Keep the printed black SunTour AccuShift Plus 14–28T seven-speed cassette unlinked. The K.K. hubs and visible cluster provide no model code, and 1216 records 12T or 13T top cogs. Standard XCT freewheel 2233 has a 13T top in every listed seven-speed combination. [XCT order number and ratios](known-catalogs/bianchi.md#nyala-cassette-and-xct-freewheel-order-number--2026-12-12) · [Applied correction](known-catalogs/bianchi.md#nyala-data-quality-review--2026-12-11).

- **1982 Aero Miyata, spec 20825:** the 1982 catalogue specifies a seven-sprocket Dura-Ace EX Uniglide cassette. The [fitment-only removal](#fitment-only-component-removals) retired 12880 and restored the scoped NULL override. [Evidence](known-catalogs/cross-catalog-notes.md#aero-miyata-cassette-configuration--applied-2026-11-28).

- **1989 Peugeot Cosmic (NL), spec 17174:** preserve the printed seven
  sprockets and contradictory 12-speed gearing with a double crank. The
  specific six-speed link **8131** was cleared with user approval. A scoped
  generator override keeps the freewheel text unlinked until an original
  fitment resolves the discrepancy. [Catalogue evidence](known-catalogs/peugeot.md#cosmic-helicomatic-specification--2026-11-22).

- **1991 Bianchi US**, source **508**: Equinox 12–28T is an Accushift Plus
  seven-speed offering with an unspecified mechanism. Keep it as catalogue text.
  Volpe spec 26535 links to 7994 on user approval. Its Sansin AE-60 hub supports a
  threaded freewheel, with 7994 favoured by the X-1 group and 13–30T gearing.
  [Volpe fitment review](known-catalogs/bianchi.md#volpe-shifters-crankset-and-freewheel-fitment-review--2026-11-28).
  Ocelot spec 26802, Nyala spec 26782 and Ibex spec 26762 link to **7994** by user-approved
  XCU/XCM/X-1 group inferences. Bianchi omits the mechanism, finish and model code for those builds.
  Grizzly spec 26680 links to **1222** using SunTour's documented XC-Pro
  12–28T cassette option. Its broad Freewheel label preserves the original
  heading. [Grizzly fitment evidence](known-catalogs/bianchi.md#grizzly-cassette-stock-number-and-hub-review--2026-11-22).
  Axis and Sika explicitly say cassette. Pista explicitly says 16T fixed
  gear. [Edition evidence and mappings](known-catalogs/bianchi.md#1991-us-import-applied-and-validated)

- **1989 Bianchi Sport SX, spec 18494:** `Shimano silver 13-24T 7-speed` is printed as a cassette alongside RM-50 hubs and Sport LX SIS. Shimano and the 1989 Fuji catalogue support CS-1000-7 **12237** as the leading candidate. Keep the bike/year-scoped NULL guard pending a Bianchi-specific code. [Bianchi cluster review](known-catalogs/bianchi.md#cluster-review--2026-11-20).

- Decided 2026-10-30, leave unlinked: Atom 13/26 6 speed, 1981 Raleigh Professional [9341] (2050 black vs 2051 silver cogs, colour not printed); Shimano Gold 13/28 with 600 EX, 1981 Raleigh Criterium [9285] (no Gold freewheel row).
- The 1986 Cinelli 860 Record Corsa `Regina CXS 7-speed` spec 2309 was held because 2169 describes six speeds. Applied and verified the link to seven-speed CX-S component 12881 on 2026-11-28. [Regina evidence](../../ingest-component-catalog/references/known-catalogs/regina.md#seven-speed-cx-s--2026-11-28).

## Seatposts

- The 1971 US Raleigh International DL 170 seatpost (9385) stays unlinked as `Campagnolo 27.2mm`. Raleigh gives no model code. [Catalogue evidence](known-catalogs/raleigh.md#1971-us-international-dl-170-hubs-saddle-and-seatpost--2026-12-19).

- 1991 Bianchi US Axis, Volpe, Peregrine and Sika specs 26511, 26532, 26698 and 26718 retain `SR Tall Cool One` without a component link. The Bianchi catalogue gives the family name only. SR distinguishes TCO and TCO Sport, and the later MTE-315 listing has a specific set of diameters. [Catalogue comparison](../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-seatposts--catalogue-reconciliation-2026-11-28).

- 1987 Bianchi Mondiale, corrected table value `Gipiemme Cronosprint anodized` (spec 1133):
  NULL replacing the incorrect C-Record link 5737, applied/validated 2026-11-17. Source 46,
  PDF p.15, names no code. 5789 600BA, 5790 600CA Aero and 5788 600DD remain plausible; the p.4
  complete-bike photo / group prose does not establish a numbered Cronosprint variant. The
  existing bare Cronosprint mapping on Giro / Super Leggera is a separate prior decision.

- Leave unlinked: the three plausible Peugeot Spidel links; 1980 Peugeot "SR Laprade, fluted, lightweight" (five SR Laprade rows: 5857 / 5858 / 5859 / 5860 / 5862); Peugeot "Stronglight" / "Strong alloy" text (8, maker only); 1986 Falcon "Suntour QR-120" (a seat bolt, not a post).

## Rims

- **Mavic Module E and E2, 2026-12-11.** The 84–85 catalogue distinguishes the polished E2 (5089) from silver-anodised E2 Argent (5090). The 1983 Bianchi Nuovo Racing and Rallye (917/955), five 1985 US Bianchis (27013/27032/27050/27069/27089) and 1982–83 US Motobécane Prolights (24531/24631) name the E2 family without identifying the finish. The 1982 French Peugeot PFN 10 S (11143) and 1983 Dutch PSVN 10 (11816) specify anodised and grey satin Module E, respectively, which do not establish the polished configuration (5087). All eleven specs retain the published wording and NULL component links. The four previously linked Bianchi and Peugeot specs were cleared on user approval and verified in the live database. [Maker and bike evidence](../../ingest-component-catalog/references/known-catalogs/mavic.md#polished-clincher-reconciliation--2026-12-11).

- **Weinmann codes in Motobécane US tables (2026-12-05):** `S571` / `S 571` links to 7777 `571 S` for 1980–82 and `A256` / `A 256` links to 7928 `256` for 1981–83; the tables print the letter first, as with `A 124`. The French C231 `Weinmann S571` (24954) stays unlinked because that catalogue is undated. Raleigh `716E` and Peugeot `425 X` link to 12947 and 12948. [Evidence and validation](../../ingest-component-catalog/references/known-catalogs/weinmann.md#rim-identity-review--2026-12-05-applied-and-validated).

- Applied/validated 2026-11-17, **user approved**: 1982 Battaglin Alessandro
  spec **12943**, `Nisi Corsa`, unlinked **5131 Corsa Toro (no eyelets) -> NULL**.
  Original Alessandro sheet prints no Toro/code/eyelet construction. Scoped
  Alessandro/1982 NULL override now prevents that unsupported assignment from
  recurring if 5131 becomes the only candidate. Need a numbered parts list or
  identifiable original rim; see Battaglin's Nisi Corsa review.

- 1987 Bianchi X4 `Bianchi Speciale` (spec 1119): corrected wording applied/validated 2026-11-17,
  NULL retained. Source 46 PDF p.15 and p.4's Bianchi Black and Silver Pro prose name
  a house rim, without identifying a Campagnolo maker/model. Do not infer one from C-Record.

- Leave unlinked (several rows fit): Miyata "ARAYA 16-B" (four 16B rows); 1989 Bianchi "Campagnolo Omega Super hard anodized" (4957 / 4961 / 4958 all cover 1989); 1989 Bianchi Campione d'Italia "Ambrosio Elite anodized" (Extra Elite / Super Elite / Aero Elite); "Araya RM alloy" (RM series); 1989 Peugeot "Mavic 190 NE" (DB has 190FB and 195NE); 1988 Peugeot "Mavic 400" x2 (model not identified); 1989 Bianchi "Crono 700 and Hypothesis 26" (two rims in one cell); Raleigh 1989 "Alesa alloy / hollow section" (12) and "Nisi Sprint / High Pressure" (maker, no model).
- The 1991 Japanese Bianchi Trofeo's `Ambrosio Elite, anodised` spec 19499 links to Super Elite 4909 on user approval. The choice is inferred from related Bianchi catalogue builds. [Fitment evidence and validation](known-catalogs/bianchi.md#trofeo-freewheel-and-rims-fitment-review--2026-11-28).
- Leave the 1986 Colnago Raid's `Ambrosio Elite Aero, black anodized` spec 5573 and the Gentleman Sport and Lady Sport's `Ambrosio Elite Aero, white` specs 5590 and 5608 unlinked. Colnago specifies tubulars for all three, and component 4890 is a grey clincher. [Raid fitment review](known-catalogs/colnago.md#1986-raid-component-link-review--2026-11-29) · [Gentleman Sport and Lady Sport fitment review](known-catalogs/colnago.md#1986-gentleman-sport-and-lady-sport-rim-review--2026-11-29).
- Keep 1994 Cinelli Supercorsa rim spec **20221** unlinked. Its Vittoria CX tubular tyre excludes the Omega 19 clincher (4955). Both the Omega 20 (4957) and Omega V (4961) came in tubular versions. Revisit if a factory build sheet specifies the profile or an identifiable original wheel shows it. [Factory table, road test and rim specifications](known-catalogs/cinelli.md#supercorsa-omega-tubular-road-test--2026-12-04).
- Also several rows fit: 1991-92 Bianchi Proto / X-4 "Campagnolo Sigma" (4; tubulars 4970 Sigma Strada, 7032 Sigma 20 Strada, 7031 Sigma Pave, 4969 Sigma Crono all cover 1991). Either/or and two-rim cells stay unlinked: "Campagnolo Victory or Ambrosio Metamorphosis" (Victory Strada vs Crono also open), "Mavic Monthlery / Sport or Pellet", "Martano Strada (tubular) / Araya 20A smoked", "FIR Tour or Ambrosio Giro d'Italia". Still no row: Araya RM-18T, Ukai LA-14 / EX-17 / 22A / 7Z, Weinmann Aero, Sumo 7X / 14F, Rigida Jade / Saphir / CTX 10, Velotech, FiR Mase Lega / MT 222. The Velociraptor MT 240 stays unlinked after the [fitment-only removal](#fitment-only-component-removals) retired 12893. [Cinelli fitment evidence](known-catalogs/cinelli.md#velociraptor-specification-and-link-review--2026-11-29).
- The 1987 Peugeot Savoie spec 15095 and the other 1987 Miyata Alpina
  entries 22097, 22205 and 22227 remain unlinked pending a match to the
  plain Alpine decal or the T430 marking on an original rim.
  [912 decal comparison](known-catalogs/miyata.md#912-original-part-photo-follow-up--2026-12-01).
- The four 1991 Colnago Krono spoked Ambrosio Aero specs now link provisionally to Aerodynamic tubular **9481**. The catalogue's front and rear wheel sizes resolve the earlier hold among **4892 / 9481 / 9482**. [Colnago fitment evidence](known-catalogs/colnago.md#1991-catalogue-wide-component-link-review--2026-11-29).

## Hubs

- The 1982 Battaglin Arena hub spec **12923** was unlinked from 3348 (400BB) on 2026-12-08. The catalogue names Cronospecial and shows a low-flange front hub consistent with both 400BB and 600160. [Fitment review](known-catalogs/battaglin.md#cronospecial-headsets-arena-hubs-and-alessandro-minisprint--2026-12-08).

- Leave 1979 French Peugeot PK 10, PKN 10 and PKN 13 hub specs **2657/2673/2691** unlinked. Their shared wording fits both standard and De-Luxe small-flange Normandy quick-release hubs. [Catalogue comparison](known-catalogs/peugeot.md#1979-pk-10-and-pkn-equipment-comparison--2026-12-05).

- Genius Strada (c. 1994) spec 20202 retains the printed Campagnolo Record wording. Its link to standard hubset 3265 was cleared because the bike uses the complete 16-spoke tubular Shamal assembly linked to 6962. [Cinelli reconciliation](known-catalogs/cinelli.md#hub-crank-brake-and-missing-component-reconciliation--2026-11-29).

- **1987 Bianchi Limited**, spec **1254**: Shimano N600 does not distinguish HB-6207 threaded hubs from the FH-6208 freehub family. Link cleared; bike-scoped NULL override retains the decision. [Evidence](known-catalogs/bianchi.md#limited-and-squadra-600-hubfreewheel-ambiguity--review-2026-11-27).

- **1991 Bianchi US Axis**, spec **26512**, links to **12229** FH-XC00-7.
  Bianchi lists XC-Comp 36H and a seven-speed 12–28T cassette. SunTour's 1991
  maker page lists the corresponding freehub. The later FH-XC02-7 is row
  7982. [Edition evidence](known-catalogs/bianchi.md#1991-us-component-follow-up--applied-and-validated)

- Reviewed2026-11-21: Raleigh1986 Portage **8259** (`SR alloy, sealed LF QR
  36° / rear:40°`), Marathon **8402** (`SR alloy QR sealed36°`) and Pursuit
  **8422** (SR alloy front / steel CP rear) remain unlinked. Portage resembles
  the1985 MTH-100 configuration, but its1986 table omits a model code;
  Marathon's sealing/QR/drilling likewise do not identify CRH-310. Pursuit
  combines different front/rear materials without a model identification for
  either half. Do not carry a neighboring bike's code or a prior year's model
  into these cells. Revisit only with a coded original fitment or a maker/parts
  crosswalk. [Source ledger and applied coded-only links](../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#raleigh-coded-hub-reconciliation--2026-11-21-applied-and-validated).

- Applied/validated 2026-11-17, **user approved**: 1991 Bianchi Grizzly
  spec **19546**, `SunTour XC-Pro`, unlinked **3628 HB-XP00-R -> NULL**.
  The former link specified a threaded rear freewheel hub. Original Japanese table p.9
  prints the group name, without a front/rear code. The later
  [stock-number comparison](known-catalogs/bianchi.md#grizzly-cassette-stock-number-and-hub-review--2026-11-22)
  supports **19547 → 1222** and shows that the cassette fits both catalogue
  freehub generations. The scoped Grizzly/1991 NULL override preserves the
  unresolved hub identification.

## Saddles

- The 1971 US Raleigh International DL 170 saddle (9384) stays unlinked as `Brooks Professional`. The cover does not resolve the rivet size. [Catalogue evidence](known-catalogs/raleigh.md#1971-us-international-dl-170-hubs-saddle-and-seatpost--2026-12-19).

- **Vetta Maxi Crosta:** the 1986–87 US Miyata 1000 and Ridge Runner
  saddle specs 18902, 18969, 22276 and 22422 retain their catalogue
  wording with NULL links. The finish and series are unspecified, so
  the generator guards the value against Maxi Anatomic 11337.
  [Miyata catalogue evidence](known-catalogs/miyata.md#vetta-maxi-saddle-links-and-date-evidence--2026-12-08).

- **Idéale 2001 rail material:** the 1978 STC catalogue lists both steel and titanium versions. Generic specs 3961, 7697, 7712, 7727, 9484, 9499, 9515, 9741, 9760, 10042, 10099 and 22975 do not establish rail material. The user chose to assume the steel-railed version for these generic values, retaining links to 5599; this is an assumption, not evidence of each original fitment. Titanium row 12269 remains distinct. A proposed family-level record and repointing was reviewed but not applied. Live readback confirmed the 12 links, and the generator baseline matched them across 118 catalogues; the Idéale near-duplicate report found no pairs. No production start date is implied by the 1978 titanium attestation. [Catalogue reconciliation](../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#stc-1978--full-component-inventory-and-reconciliation-applied--2026-11-22).
- 1980 Motobecane US: SuperLeggera suede/Anatomique/Italia Competition lack a safe variant identification. Cinelli66 logo and SuperRecord post bolt generations overlap; unnumbered Vainqueur/GranSport/600EX brakes, Selecta I/T wording, mixed crank/pedal equipment and Shimano400/800 fitments remain unresolved. Paris-Roubaix does not establish cotton6762; SuperGentlemen clincher text does not identify tubular8974. See the brand's1980 entry; these are recorded decisions, not automatic sourcing tasks.
- 1979 Motobecane US: suede SuperLeggera does not establish smooth-leather5504; Criterium leather/Anatomic coverings remain unresolved. SuperGentleman700C fitment does not establish tubular8974 or justify a date extension. Four generic Safety levers values are guarded against CLB247; Grand Touring SL against black1975 variant2617. AltusST/RS (both derailleurs kept unlinked by user decision 2026-12-03; [Altus audit](known-catalogs/cross-catalog-notes.md#shimano-altus-derailleur-fitment-audit--2026-12-03-no-changes)), CycloneGT front body, Team Champion generic Record rear, 600X/GranSport/4051 brakes, CTP5 and six-speed Uniglide remain unresolved; see the brand's1979 review. No speculative date changes or variant links.
- 1975 Motobécane US Grand Record saddle **3942** stays unlinked. The printed `BROOKS PROFESSIONAL` and the catalogue portrait leave rivet size unresolved. [Grand Record saddle comparison](known-catalogs/motobecane.md#1975-grand-record-brooks-professional-rivets)
- c.1977 Motobecane US: Grand Record Brooks Professional remains NULL without rivet/version evidence. Mirage/Super Mirage/Grand Touring VGT Luxe stays NULL across the 1976/1978 generation-date gap; no date extension inferred. Le Champion Record racing brakes lack reach/CPSC version, and Le Champion/Team Champion generic Campagnolo posts lack Record/Super Record identification. Alternatives and generic values remain text; detailed source/mapping evidence in the Motobecane catalogue notes.
- c.1973 Motobecane US: Grand Touring table/portrait disagree on padded versus Ideal 80 saddle and SunTour VGT versus Huret Lux rear. Preserve both attributed values with NULL links. Mirage Simplex Prestige front/rear lacks variant evidence; three Stronglight Competition headsets lack locknut evidence; Grand Record/Le Champion Brooks Professional lacks Team Professional rivet evidence. Scoped NULL guards preserve these decisions without changing other catalogue mappings. Revisit only with distinguishing edition-specific evidence.
- Guard added 2026-11-17: 1973 Peugeot PX 10 spec **7624**, `Brooks Professional
  or Ideale 90`, stays NULL under an explicit generator override. This enforces
  the existing either/or decision even when Brooks Professional 10057 is the
  sole substring candidate; it does not choose one of the alternatives.

- Leave unlinked: the Colnago Concor family (decided 2026-10-30); 1987 Peugeot Galaxie "Mondial silver" (Mundialita or an Iscaselle Mondial); the 1993 Bianchi house saddles (9200 supersoft, Hi-density, Gelfoam); 1982 Peugeot "Ideale 'Donna'" (no Donna row); "Viscount mtn / MTB anatomic" (5, maker only).
- Left by user's call: 1994 Cinelli Genius Machine / Soft Machine "Bontrager Titanio" (5540 Selle San Marco Bontrager Ti is dated 1990 only). Either/or cases include "Selle Italia Super Turbo or Turbo", "Brooks Professional or Ideale 90" and "Ideale 2002 or treated leather". No row: Bontrager E 40, Isca Record Lycra / Competition / Nabuk, Raleigh G.T. Mk IV / Mk V, Selle Royal Racing / Leather Racing.
- The approved links to Selle San Marco Rolls **5563** supersede the holds on the four 1991 Colnago Conic SLX builds and the c. 1994 Cinelli Supercorsa. The Krono Concor-or-Rolls wording still leaves the choice open. [Colnago fitment evidence](known-catalogs/colnago.md#1991-catalogue-wide-component-link-review--2026-11-29) · [Supercorsa fitment evidence](known-catalogs/cinelli.md#supercorsa-component-link-review--2026-11-29).
- Decided 2026-10-30, leave unlinked: Brooks B-15 / B15, 1970-72 Raleigh Super Course / Gran Sport [7819 9403 8958 8977] (every B15 row is 1950s-dated; needs a 1970s Brooks catalogue); bare "Concor" (16), "Concor Moda" (4) and "Concor in MODA grid colours" (3), 1986-88 Colnago: Concor is a family by 1985 (Supercorsa, Profil, Max, Bufalo, Confort, SL versions), not one model.
- Decided 2026-10-30, leave unlinked: San Marco Gilux race, 1978 Peugeot PS / PSN 10 [9987 9968] (5555 GI-LUX 311 undated, 5556 GI-LUX 312 from 1980); Selle Italia CX / Sella Italia CX, 1982 / 1984 Peugeot [11116 12301] (no Selle Italia CX row; 5524 Selle Royal CX only if the maker is misprinted).

## Stems

- The 1991 Bianchi US Axis and Volpe `SR 90 degree` specs 26502 and 26523 stay unlinked. The later Sakae catalogue gives a 90° angle for both MTS-301 and the hinged CTS-320. Bianchi names no model. [Catalogue comparison](../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-stems--catalogue-reconciliation-2026-11-28).

- 1983 Bianchi generic `TTT` stems 912/938/963/976/989/1003 and 1984 Tipo Corsa / Super Leggera stems 1054/1067 stay unlinked by user decision; maker and Bianchi engraving do not establish a particular model. [1983 evidence](known-catalogs/bianchi.md#1983-bianchi--1983_bianchi_speccsv-9-bikes-118-specs-51-linked); [1984 evidence](known-catalogs/bianchi.md#1984-bianchi--1984_bianchi_speccsv-6-bikes-77-specs-24-linked).

- Falcon–Merckx c.1973 models 100/102/104: bare `Cinelli` stays NULL; no stem model is specified. Scoped guards preserve other Falcon choices. [Brochure evidence](known-catalogs/falcon.md#eddy-merckx-brochure-c-1973--loaded-2026-11-17).

- Leave unlinked: "CTA" on the 1989 Peugeot Alpine Express / VTT Express MTBs (6452 is the aero road CTA); "Atax or CTA" (6, either / or).
- Left by user's call: 1994 Cinelli "Cinelli Grammo Titanio Ahead" (2; 6497 Grammo Titanium 1993-2000 covers the year but is undifferentiated, 10137 Road Ahead starts 1996). No row for 3T Procrom Ahead. The Velociraptor's transcribed 3T Procurve was corrected to 3ttt Procrome and linked to MTB record 12892. Road Pro Chrome 6402 remains separate. [Velociraptor fitment review](known-catalogs/cinelli.md#velociraptor-specification-and-link-review--2026-11-29). 1991 Bianchi "Nitto Dynamic III" stays on its do-not-link override (bianchi.md).
- Decided 2026-10-30, leave unlinked: Sakae RY / RY 70 mm / RY 80-90 mm, 1985 Bianchi Randonneur 700 / Rekord 26 / Speciale-II [5779 5796 5746] (only 1974 RY-70 / 90 / 110 and 1982 RY2 rows); TTT Grand Prix, 1970-71 Raleigh Professional Mk II / III [7753 9356] (only 1960 / 1964 / undated Gran Prix *Special* rows).

## Handlebars

- Keep the 1980 French Peugeot PX 10 S handlebar (10195) unlinked as `Atax course dural`. The equipment sheet identifies the maker and material but gives no bend name or number. [PX 10 S catalogue evidence](known-catalogs/peugeot.md#1980-french-px-10-s-handlebar--2026-12-19).

- Keep 1983 Miyata 90 spec **22021** unlinked. Its combined specification names the SC-713 for the drop-bar build and a Northroad bend for the mixte. [Model 90 catalogue table, PDF p. 17](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=17).

- Leave 1990 Bianchi Signature 2 spec **6890** unlinked as `ITM Pro`. It is a mountain-bike bar, and the only candidate, 2854 ITM ITALIA-Pro (black), is a road drop bar. [Evidence](known-catalogs/cross-catalog-notes.md#road-ace-and-signature-2-corrections--applied-2026-12-05).
- Leave 1979 French Peugeot PKN 10 spec **2681** unlinked as `Course, dural`. The edition shares the generic PK 10 bar specification. [Catalogue comparison](known-catalogs/peugeot.md#1979-pk-10-and-pkn-equipment-comparison--2026-12-05).

- Proxima (c. 1994) handlebar 20244 prints the same Cinelli 1/E designation as stem 20245. Other period catalogues identify 1/E as a stem and list the bar separately. Leave the bar unlinked. [Proxima fitment review](known-catalogs/cinelli.md#proxima-component-link-proposal--2026-11-29).

- 1983 Bianchi Eco Pista `TTT` handlebars 1004 stay unlinked by user decision; the catalogue names the maker without a model. Campione del Mondo has no handlebar spec in the source or database. [Catalogue evidence and validation](known-catalogs/bianchi.md#1983-bianchi--1983_bianchi_speccsv-9-bikes-118-specs-51-linked).

- 1990 Bianchi US `SR MTB-224 Power Bulge` links to 12826. The 1991 Japanese `Sakae MTB-220` and `Sakae MTB-227` specs link to 12825 and 12827 respectively, superseding the earlier hold for lack of exact records. [Sakae catalogue and fitment evidence](../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-mtb-handlebars--catalogue-reconciliation-2026-11-28).

- **Nitto Miyata review, 2026-11-20:** B-105F specs 22104/22168/22190 stay
  unlinked pending a maker suffix/model crosswalk to B105 2889. Do not strip F
  globally or conflate B105 with Mod. 55. The scoped MDL-55/55F extension to
  Mod. 55 was approved, applied and validated; [evidence and limits](../../ingest-component-catalog/references/known-catalogs/nitto.md#miyata-mod-55-linking-follow-through--2026-11-20-applied-and-validated).

- Leave unlinked: 1975 Motobecane Grand Touring Randonneur bend and Tandem combined front/rear cell; the two 1986 Cinelli Almarc bars (11171 Almarc is a 1980-81 3ttt Merckx / Rekord-78 set, not these).
- "MIYATA SIGNATURE Alloy" (4) is a house bar: leave. Leave unlinked: Miyata "SR RANDONNEUR Alloy" (3; RN-L / RN-S / RND / WR, nothing to choose on); 1989 Peugeot Cosmic "Franco Italia" (Philippe 2897 1970-82 or Milremo 2868 1984); 1989 Peugeot Anjou "CTA alloy randonneur bars" (2782 ATAX CTA is a racing bend); 1978 Peugeot "Atax Philippe, demi-course" (no demi-course row). Miyata CTSD specs 19079/22490 stay unlinked after the [fitment-only removal](#fitment-only-component-removals) retired 12744. [Verified Miyata tables](../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#ctsd-handlebar--applied-2026-11-25).
- Leave unlinked: "3ttt / TTT Competizione" (1987, 1991-92 Bianchi; three bends), 1991-92 Bianchi "ITM Mondiale" (3; 9198 Mondial 90/A ends 1990 and names a model the cell does not), 1981 Bianchi "T.T.T. Rekord".
- Linked 2026-12-17: the c. 1994 Cinelli Genius Machine and Genius Soft Machine "3T Pro Light" bars (20117/20135) to 3ttt Prolight 13174, added from the [Guylaine component lists](../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#guylaine-handlebar-and-stem-lists--applied-and-validated-2026-12-17).
- Decided 2026-11-30: a linked spec must name its part. Where evidence identifies the part, the generic catalogue value is rewritten to name it (the printed CSV value is kept and mapped through `<BRAND>_NAMED_FITMENTS` in the generator). Otherwise the link is cleared. All catalogues were reviewed on 2026-11-30: [Falcon](known-catalogs/falcon.md#generic-wording-named-from-evidence--applied-2026-11-30), [Peugeot](known-catalogs/peugeot.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30), [Raleigh](known-catalogs/raleigh.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30), [Miyata](known-catalogs/miyata.md#generic-linked-wording-review--2026-11-30-no-changes), [Motobecane and MBK](known-catalogs/motobecane.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30), [Bianchi](known-catalogs/bianchi.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30), [Colnago](known-catalogs/colnago.md#generic-linked-wording--named-applied-2026-11-30), [Battaglin](known-catalogs/battaglin.md#generic-linked-wording-review--2026-11-30-no-changes), [Cinelli](known-catalogs/cinelli.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30), [Pinarello](known-catalogs/pinarello.md#generic-linked-wording-review--2026-11-30-no-changes), [Kalkhoff](known-catalogs/kalkhoff.md#generic-linked-wording--named-applied-2026-11-30) and [De Rosa](known-catalogs/derosa.md#generic-linked-wording--named-applied-2026-11-30).
- Decided 2026-11-30: unbranded Peugeot "Course" / "Course type" / "Dural course" / "Aluminium race bend" bars are unlinked unless a sister edition of the same model names the bar; see [Peugeot generic linked wording](known-catalogs/peugeot.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30).
- Keep the French Peugeot Helvétia handlebar wording unlinked for 1980 **13344/13355/13365**, 1981 **13483/13492/13504**, 1984 **13788** and 1985 **14208**. The French catalogues identify the bend. The Dutch PX 18 M specs **13402/13609** name the ATAX bar and retain their links. [Catalogue comparison and scoped decisions](known-catalogs/peugeot.md#french-helvétia-fitments-across-model-years--2026-12-06).
- Decided 2026-10-30, leave unlinked: "Racing bend" / "Racing bend, light alloy", 1970-76 Peugeot x13 [7368 7507 7571 9539 9567 9698 9670 7274 7258 7314 7299 7448 7433] (no maker printed; 2901 Franco Belge 354 starts 1979); T.T.T. Record Competizione, 1978 Bianchi Campione del Mondo CX [12513] (DB splits it by bend: 2752 Gimondi / 2750 Merckx / 2777 TdF; none printed).

## Tyres

- The bare size `700 x 20C` identifies no tyre model. Keep Peugeot specs 17458, 17477, 17496, 17516, 17535 and 17554 and MBK specs 26360 and 26376 unlinked. Adding the Vredestein Racer II title exposed these size-only substring matches in simulation. [Racer II reconciliation](../../ingest-component-catalog/references/known-catalogs/vredestein.md#reconciliation-of-the-20-622-racer-mk-ii).

- **1986 German Bianchi Specialissima X4, spec 18313.** Keep `Vittoria Corsa CC tubulars` unlinked. The German sheet prints CC and no existing tyre identifies that suffix. The former link to Corsa 9247 discarded it. [X4 catalogue check](known-catalogs/bianchi.md#specialissima-x4-corsa-cc-tyre-6-december-2026).

- **Applied and validated (2026-11-20):** scoped Miyata model/weight mappings for
  Corsa-CG240g specs21081/21421→9428, Modiale290g21102→6891 and
  Pista-CS150g21461→9433. [Vittoria inventory, evidence and validation](../../ingest-component-catalog/references/known-catalogs/vittoria.md#bike-link-follow-through-and-validation).

- Guard added 2026-11-17: 1973 Zeus Z 66 spec **44**, `D'Alessandro Super-Cross
  Tubulars`, stays NULL. The existing 11138 `D'Alessandro Super` is a grooved/mixed
  tread tubular; no recorded evidence establishes Super-Cross as that model.
  A substring alone does not justify dropping the Cross qualifier. Revisit with
  an explicit maker model crosswalk or identifiable original fitment evidence.

- **Intentional unlinked Ritmo identification (2026-11-14):** Raleigh
  specs 4536 / 4621 / 4669 name plain Clement Ritmo, without evidence identifying
  LTX 55 (6767). LTX 55 is a real photographed marking, but the Ten Speed Drive
  1983 page used for its dates/255 g construction describes only plain Ritmo.
  Unsupported links cleared and generator override set to null; 6767's
  unsupported catalogue dates/construction withdrawn, photographic source restored.
  [Evidence](../../ingest-component-catalog/references/known-catalogs/clement.md).
  Need dated LTX 55 evidence and independent Raleigh fitment identification;
  do not extend its dates from the plain name.
- **Intentional unlinked identification:** 1983 Bianchi Super Pista spec 1023
  prints only Clement Pista; Guida distinguishes Pistard from numbered Pista
  tyres. Unsupported 6765 link cleared and override set to null on 2026-11-14.
  Need a model code, casing/weight or independent fitment evidence to identify it.
  [Evidence](../../ingest-component-catalog/references/known-catalogs/clement.md).
- **Tyre groups kept separate (2026-11-14 review, no merges):**
  Groups kept separate: Schwalbe Blizzard Pro 10225/10227/10541/10542 (TPI/bead),
  Vredestein Slimline Sprint 8771/8772 (630/622 mm), Clement Seta 8970/6769
  (track/less identified), Vittoria Record 9062/9067 (tubular/clincher),
  Specialized TriCross 9909/10230 (generation), Schwalbe Stelvio 10228/10229
  (wheel size), Dourdoigne 11144/11145 (weight configuration).
- Generic and house-part tyre strings remain plain text. 61 Colnago Gommitalia/GommaItalia specs
  lack sufficient model identification; their volume does not justify default links.
- Decided 2026-10-30, leave unlinked: Clement silk tubulars, extra-light, 1978 Bianchi Specialissima Barcellona [12481] (three road Seta Extra rows: 6738 / 8971 / 6761); Hutchinson Silk, 1971-72 Raleigh Professional / Pro Track x3 [9364 8919 8900] (no row fits: 9050 is a 1976-78 track tyre, 9266 is 1985).
- Decided 2026-10-30, leave unlinked: Vittoria Seta / Seta original, 1985 Bianchi Super Leggera / Centenario [5693 5677] (three road Corsa Seta variants: 9248 / 9429 / 6877); Wolber Rallye, 1984 Bianchi Nuovo Racing [1036] (Rallye 19 / 20TKS / 22 / 23); Dunlop High Pressure Road Racing, 1970 Raleigh Gran Sport [7799] (6801 is 1940-60); IRC "Roadlite Ex" / Roadlite 100PSI skinwall, 1986 Raleigh Prestige / Technium 480 [8184 8325] (9099 is a 1978 27in Road Lite Z).

## Pedals

- Genius Strada (c. 1994) spec 20199 prints only Campagnolo Record. The period parts book offers both PD-22REQR clipless (7068) and PD-02RE TBS quill (3696). The model photo does not distinguish the two. [Cinelli fitment review](known-catalogs/cinelli.md#genius-strada-component-link-proposal--2026-11-29).

- **Bianchi SR Lowfat and SR Lowfat Pro (reviewed 2026-11-28):** Leave 1991 US Axis 26506, Sika 26713 and Equinox 26485 and 1993 Grizzly 1650 unlinked. The SR catalogues identify several numbered Lowfat pedals. None of these four Bianchi values gives a model code. The separate 1991 Japanese Sika specification explicitly prints MTP-126 and links to 9755. [Sakae pedal evidence](../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#1994-pedals--catalogue-reconciliation-2026-11-28).

- 1979 Peugeot PX 10 C spec 2598 and PV 10 Super Competition spec 2616: leave unlinked. The catalogue gives Lyotard and, for the PX, dural racing use, but no model; the previous 460D links were cleared. See the [Peugeot review](known-catalogs/peugeot.md).

- Rechecked 2026-11-18: STC p.18 explicitly identifies Maillard 700 RC as
  chrome-steel cage and RN as black aluminium cage, but does not name RA or
  establish RA/RN equivalence. The later RA recovery below supersedes this
  evidence limit. **Applied and validated:** restored unbadged Maillard
  RN 3830 for coded specs 11640/11651, narrowed 3827 to its silver specimen
  and cleared fifteen unsupported family-only links. Explicit NULL generator
  decisions prevent uncoded 700 / `super light` / toe-clip wording from choosing
  a cage variant. Keep Spidel-badged specimens separate; silver finish does not
  establish RC or RA.
  [Exact applied set](../../ingest-component-catalog/references/known-catalogs/maillard.md#maillard-700-colour-merge-reconciliation--2026-11-18-applied-and-validated).
  [New primary evidence and exact source lead](../../ingest-component-catalog/references/known-catalogs/maillard.md#spidel-700-stc-codematerial-review--2026-11-18-read-only).

- Peugeot 1981 PRO 10/PY 10 S `Spidel 700` (**10671/10691**) stays unlinked.
  The racing table gives the family and the range text says dural, which
  fits natural RA and black RN. The 1981 generator decision preserves both
  NULL links. Peugeot 1982 **11032/11053** explicitly name the natural-finish
  aluminium 700 RA and now link to **12238**. Candidate silver specimen **3827**
  retains its provisional identity. The previously recorded explicit-dural
  links to **3833** remain in place.
  [Maker material table and live reconciliation](../../ingest-component-catalog/references/known-catalogs/maillard.md#spidel-700-ra-maker-material-table--2026-11-22).

- Most unlinked values are toe-clip / reflector text ("Course with toe clips and straps" 17, "Sports pedals with reflectors" 10), Raleigh house pedals (717, 501, 917, "Raleigh ball bearing"), the Maillard CX / Atom source gap (see source hunts) and Colnago group fan-out ("Shimano AL 11", "Shimano Santé"): leave.
- Leave unlinked (several rows fit or either / or): 1972 Raleigh "Campagnolo Pista" (3711 / 3715, both 1971+); 1980 Raleigh "Sun Tour Superbe" (PL-1000 Custom or PL-4000 Pro); 1981 Peugeot "Atom 450" x2 (450RA or 450RN); Bianchi "Ofmega Pista" (Master or Mistral Pista). 1987 Bianchi Pista hubs 1174 "Ofmega Competizione Pista" and 1990 / 1991 US Pista hubs 7128 / 26820 "Ofmega Pista 36H" unlinked from 3445 on 2026-11-30 (maker + "Pista" only; 3445 has no catalogue evidence). The 1985 Bianchi Competizione pedal specs 5749/5800 link to Ofmega 9600 (8783), verified against the [November 1985 Italian buyer's guide](../../ingest-component-catalog/references/known-catalogs/ofmega.md#competizione-9600-model-code-verified--2026-12-01). The 1982 Battaglin Arena 12922, Giro d'Italia 12903 and Super Pista 12976 "Gipiemme Cronospecial / Special" specs link 3747 by user selection; 3747 Cronospecial and 3752 Special are distinct alternatives.

## Shifters

- **1993 Bianchi Krono / Chorus 1460.** Keep the printed Chorus drivetrain and downtube lever wording unlinked. The photo shows lever position. A coded build sheet or identifiable original published close-up is needed to assign an indexed or friction model. [Catalogue evidence and applied correction](known-catalogs/cross-catalog-notes.md#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06).

- Sachs Rival ATB brochure review, 2026-11-19: added 11706 MA82.8G is explicitly
  a six-speed handlebar indexed lever, MA82.9G its left friction control and
  MA82.10G an Orbit-hub alternative. Champagne spec17290's `Aris Index; thumb
  shifters on the ladies' model` supplies no maker code or matching system
  configuration, so keep it NULL. The 1987 Raleigh black-ratchet Rival values
  likewise do not identify these indexed ATB controls. No generator/link change
  was needed; the [applied specimen comparison](../../ingest-component-catalog/references/known-catalogs/huret.md#rival-atb-versus-rival-7000classic--2026-11-19-applied-and-validated)
  records the distinctions from the later Classic/Rival controls.
- Sachs Huret compatibility review 2026-11-16: manufacturer sheets 501.1 DFE
  and 510.8 D establish that 6110's MA85.5E right lever selects six or seven
  speeds; MA85.4E left is retro-friction. Supersedes the earlier seven-speed-only
  concern. Retain Peugeot 15103 / 17501. Raleigh 8849's six-speed range is
  compatible, but its ratchet wording does not establish the exact ARIS lever;
  retain the existing link pending code/photographic evidence. See the
  [sources and retrieval limits](../../ingest-component-catalog/references/known-catalogs/huret.md#new-success-shifter-sixseven-speed-compatibility--2026-11-16-review).
  Subsequent maker/specimen/owner-photo comparison still does not identify
  Raleigh's right-lever code or selector; retain 8849's current link pending
  new distinguishing material. See the [follow-up](../../ingest-component-catalog/references/known-catalogs/huret.md#raleigh-shifter-and-front-provenance-follow-up--2026-11-16).
- Most unlinked values are generic or system text ("Simplex" 8, "stem shifters" 6, "Handlebar stem power shifters" 8, the 1983-84 Raleigh "Direct Fit / Clip Fit / Alloy Ratchet Levers", "SIS levers", "Aris Index"): leave.
- 1989 Bianchi Brava "SunTour GPX AccuShift" 18449 links to the 6286 SL-GP00-B/C family after the mount-variant merge; the catalogue does not establish the mount and the model is inferred from the period.
- Leave unlinked (several rows fit): 1983-84 Raleigh "Shimano 600 AX Top Mounted Direct Fit Levers" x2 (SL-6310 or SL-6311 braze-on); 1986 Raleigh "Suntour Cyclone" (6278 / 7826 / 6279); 1989 Bianchi "SunTour XCE-4050" (6285 SL-4050 is titled Edge, the road group); 1987 Raleigh "Huret Rival ... black ratchet levers" (6108 is the indexed Aris); 1974 Motobecane "Simplex Prestige stem shifter" (stem row 6226 is 1964-65).

## Brake Levers

- Keep 1991 US Bianchi Osprey spec **26732** unlinked. The catalogue identifies a Shimano two-finger SLR lever. BL-M451-A is a candidate from the LX dealer manual, and Shimano also offered BL-MT63 and BL-M733 two-finger levers. The catalogue photo gives no distinguishing marking. The generator preserves the printed text and NULL link for this model and edition. Revisit if a published parts list names the lever or a published view distinguishes the blade or clamp. [Catalogue, dealer manual and specimen comparison](known-catalogs/bianchi.md#osprey-brake-lever-clamp-comparison--2026-12-04).

- Leave the 1988 Colnago Super Krono Santé brake lever spec **12596** unlinked. The catalogue names `Shimano Santé`, and the shared portrait gives no lever marking or reach that distinguishes BL-5001 from BL-5002. [Fitment evidence and scoped override](known-catalogs/colnago.md#1988-super-krono-santé-brake-lever-evidence--2026-12-04).
- Genius Strada (c. 1994) brake lever spec 20194 was combined with shifter spec 20192 under Shifting Brake Levers. The combined row links to the Record Ergopower assembly 6346. [Cinelli fitment review](known-catalogs/cinelli.md#integrated-record-controls--2026-11-29).
- Proxima (c. 1994) brake lever spec 20248 was combined with shifter spec 20246 under Shifting Brake Levers. The combined row links to the EC-02ST Stratos Ergopower assembly 7072. [Cinelli fitment review](known-catalogs/cinelli.md#proxima-shifting-brake-levers-review--2026-11-29).

- Linked 1983 Bianchi Super Leggera spec 986 to the Campagnolo Super Record 4062 family (231) on user approval. Bianchi names engraved levers with the Super Record brakeset, and Campagnolo identifies 4062 as the matching control. The later non-Ergopower record (10507) is an unsuitable match. [Catalogue review](known-catalogs/bianchi.md#super-leggera-brake-lever-label-review--2026-11-28).

- Applied on user approval, 2026-11-17: 1989 Bianchi Axis spec **18697**
  `Dia-Compe 250S aero` -> **275 AC250S/BRS300**; Volpe **18718**
  `Dia-Compe BL-08 aero` -> **11536 BL08/BL08C**. Printed March 1989 maker
  guide, pp.1–2 (source 447), names both codes. Exact value overrides apply
  only in 1989. This supersedes the earlier 250S no-row decision; do not use
  AC250/AGC250 instead. [Evidence](../../ingest-component-catalog/references/known-catalogs/dia-compe.md#march-1989-product-guide--ebay-144913620478-applied-2026-11-17).

- Most unlinked Peugeot values name no model ("Double levers" 21, "Course levers" 13, "Weinmann" 8, "CLB" 7, "Drilled course levers with rubber hoods" 7, the 1987-88 "Road grips, double lever" strings): leave.
- 1979–1980 Peugeot tandem "Mafac course" x4, 1980 / 1982 Peugeot NL "Mafac Dural Course, drilled, rubber hoods and adjusters" x5, and 1982 Peugeot "Mafac course (double cable on the right)" x2: unlinked from 357 because the texts do not identify coded 419 / 429; the last also specifies a twin-cable lever. See Mafac catalogue notes. Leave unlinked: 1989 Bianchi Sport SX 18488 "Shimano Sport LX aero" (BL-A451 444 or short aero BL-A452 445; [review](known-catalogs/bianchi.md#1989-bianchi--1989_bianchi_speccsv-19-bikes-398-specs-167-linked)); 1982 Peugeot "Mafac Promotion" x3 (344 / 345 / 346 plus the dural Promotion = Course 130 decision) and "Mafac, drilled" x2; 1989 Bianchi "SunTour XCE-4050" (455 is the Edge road lever); 1986 Raleigh "DC 630/165 (racing); DC 630/135 (touring)" (two levers in one cell).

## Chains

- Keep the 1982 Battaglin Campagnolo and Super Pista `Regina Record` specs
  (12892/12984) and the German Bianchi Rekord 920 `Regina Silver` spec
  (18328) unlinked. The sheets and bike photographs leave the chain
  variants unresolved. The Vuelta selection (20111 → 1381) applies only
  to that bike. [Regina fitment evidence](../../ingest-component-catalog/references/known-catalogs/regina.md#bike-links-and-identity-decisions).

- Leave 1987 Raleigh Road Ace 12 spec **8717** unlinked as `Shimano Uniglide Black/Silver`. CN-6208 7232 and CN-6120 7473 both have black and silver plates, and the table does not say narrow. CN-UG20 7450 has brown pin plates. Shimano's August 1986 and January 1988 SIS charts recommend a Shimano UG chain for six-speed 600EX SIS without naming a model. Reopen only for a Raleigh parts list or other Raleigh source that prints the chain code or `narrow`. [Evidence](known-catalogs/cross-catalog-notes.md#road-ace-and-signature-2-corrections--applied-2026-12-05) · [SIS charts](known-catalogs/cross-catalog-notes.md#1983-and-1984-road-ace-chain-links-cleared--applied-2026-12-06).
- Leave 1983 and 1984 Raleigh Road Ace 12 specs **4660** and **6085** unlinked as `Shimano Uniglide, Black/Silver` and `Shimano Uniglide, Silver/Black`. CN-6120 7473 and CN-6200 1407 both have black roller plates and satin nickel pin plates in Shimano's January 1982 catalogue, which assigns no chain to the 600 AX group. Reopen only for a Raleigh source that prints the chain code. [Evidence](known-catalogs/cross-catalog-notes.md#1983-and-1984-road-ace-chain-links-cleared--applied-2026-12-06).
- Applied and validated2026-11-21: ordinary named Sedisport fitments use
  **8765**; duplicate1402 was merged into it. Delta is a shared pin treatment,
  not another model. Cleared1980 Peugeot NL specs **10547/13376/13396/13414**
  because their original pages supply only treatment/length or maker,
  treatment and length. Explicit NULL overrides prevent the two value keys
  from selecting Sedisport after deduplication. Do not infer4D or Pro either.
  [Original pages, retained identity and validation](../../ingest-component-catalog/references/known-catalogs/sedis.md#sedisport-duplicate-and-fitment-reconciliation--2026-11-21-applied-and-validated).

- Reviewed 2026-11-19: 1977 Peugeot silver **Sedis Color 9719** remains NULL:
  the 1979 importer sheet's gold/dark-blue 4DS does not establish that finish.
  Plain 1977–78 Sedis 108/110-link entries likewise do not identify 4D from
  dimensions or installed length alone. Sedicolor 8764 already covers 1976–80;
  do not treat named 1978 Motobecane 23165 (already linked) as a gap.
  [Evidence limits](../../ingest-component-catalog/references/known-catalogs/sedis.md#peugeot-197778-chain-evidence-review--2026-11-19-read-only).

- Confirmed and applied 2026-11-17: 1981 Canadian Raleigh Professional chain
  **9342**, `Regina D'Oro ½" x 3/32"`, NULL→**1382 Extra50 Oro**. Original
  panel and pre-BX ordinary Oro identity support the link; exact-value,
  Professional/1981-only override. [Evidence and validation](known-catalogs/raleigh.md#1981-professional-regina-chain--applied-and-validated-2026-11-17).

- Confirmed and applied 2026-11-17: 1978 Bianchi **12482 / 12503**,
  `Regina Extra Oro 50 Record, lightened` →**1381 50 Record**; **12523**,
  `Regina Extra Super Corsa Oro` →**1382 50 Oro**. Original Bianchi scans
  and maker/retailer construction evidence distinguish drilled gold Record
  from ordinary undrilled Oro. Exact-value 1978-only overrides supersede the
  earlier ambiguity; no generic Oro/Record fallback. See the
  [evidence and validation](known-catalogs/bianchi.md#1978-regina-chain-identities--2026-11-17-applied-and-validated).

- Decided 2026-11-17: 1986 Falcon Sierra / Everest specs **16332 / 16352**,
  `Black`, stay NULL. Colour alone establishes neither maker nor model. An
  explicit Chains `black` NULL guard prevents the unique substring candidate
  **10740 Sachs SC 40 Black** (1996) being assigned to these 1986 bikes.
  Named chains such as SC 40 Black remain matchable by their actual names.

## Crankset

- Applied/validated 2026-11-17, user approved: 1987 Bianchi X4 /
  Mondiale crank specs **1107 / 1127**, `Campagnolo C Record 53/42T`,
  **1482 -> NULL**. Source 46 pp.4/15 gives no distinguishing generation marking;
  source 414 still shows early engraved-shield 1483 in February 1987. Year and
  ratio cannot select between 1482/1483. Scoped generator guards prevent
  relinking; live rows are NULL and SQL rerun changes zero. Reopen only with original
  fitment markings or a Bianchi parts crosswalk. See the
  [Bianchi evidence](known-catalogs/bianchi.md#1987-crank-generation-links--2026-11-17-applied-and-validated).

- Most unlinked Peugeot values are material / tooth text ("Dural square taper, 42 x 52T", "Steel, 46T") or the Solida / Nervar source gap (priority list item 2); most Raleigh values are the house "Exclusive Alloy Cotterless" and "Raleigh/SR alloy 5 pin" sets: leave.
- Leave unlinked: 1990 Bianchi "SR alloy XCT/GXC 48/38/28T" (8004 CW-XT01 XCT is 1992 and "GXC" is unexplained; not applied 2026-11-02); Motobecane "T.A. PROFESSIONAL" x2 (TA 1690 / 1693 / Professional 3-arm); 1986 Peugeot "Thun Coronado" (1444 / 1445 / 1446); 1987 Peugeot "Mavic anodised" (630 or 635).
- The 1993 US Grizzly's Sugino Mighty crank spec 1649 links to 8912 on approval. The earlier hold relied on the 1995-only dates of the MTB Mighty rows. Kona's 1993 Explosif catalogue attests the XP member of 8912, and Sugino lists XP in Bianchi's gearing. The fitment is inferred at the crank family level. [Fitment review](known-catalogs/bianchi.md#1993-us-grizzly-sugino-mighty-crankset-review--2026-11-28).

## Brakes

- Keep the 1986 US Miyata Ridge Runner rear brake **22585** unlinked. Both SunTour XC 1052 and XC Sport 1058 were available. The side view hides the spring and the holes between the roller and pivot. [Fitment and period comparison](known-catalogs/cross-catalog-notes.md#ridge-runner-rear-brake-and-1986-xc-availability--2026-12-16).

- 1981 Kalkhoff Touring 05/55 S specs 873/890 retain the compound
  CLB/Weinmann 506 text with NULL links. Amateur 56 S spec 856 records the
  conflicting table and photo-caption evidence with a NULL link. [Kalkhoff catalogue review](known-catalogs/kalkhoff.md#1981-catalogue-wide-component-link-review--applied).

- Keep 1980 US Raleigh Superbe brake spec 9046 (`Sun Tour Superbe side pull`) unlinked pending a coded original fitment or a specification with distinguishing reach or construction. The wording leaves the Superbe caliper model open. See the [SunTour specimen review](../../ingest-component-catalog/references/known-catalogs/suntour.md#superbe-cb-3100cb-4100-brake-identity-review--2026-11-27).

- Applied/validated 2026-11-17, user approved: 1989 Bianchi Tangent Brakes
  spec **18675**, `SunTour XC-9010`, **1055 -> NULL**. Source325 table p.18
  names the group for the combined brakes. SunTour Edition No.89 printed
  p.25 (PDF p.26) identifies 1055 CT-XC10 as rear-only SE, alongside standard
  CT-XC00 (1054). Neither code identifies the whole combined cell. Preserve
  wording and leave NULL; Tangent/1989 generator guard prevents relinking.
  See [SunTour evidence and validation](../../ingest-component-catalog/references/known-catalogs/suntour.md#xce-crank-dating-and-tangent-brake-link-review--2026-11-17-applied-and-validated).

- Most unlinked values are type or maker text ("Mafac centre-pull" 17, "Weinmann side-pull" 13, "Cantilever" 7, "Weinmann" 6, the Raleigh "Weinmann Alloy Side Pull with Extension Levers" and "Raleigh/Weinmann alloy centerpull" strings): leave.
- Leave unlinked: 1986 Miyata "SHIMANO New 600 EX" x2 (BR-6207 or BR-6208 remains uncertain despite the reach-family merge); 1982 Battaglin "Gipiemme Modolo Professional" (880 v1 1976-80 or 892 v2 1985); 1987 Peugeot "Dia Compe G.500 Q.R." (678 G-N series or 9106 500G); 1982 Peugeot "Mafac Competition Sport" x2 and 1970-72 "Mafac Course" x3; 1981 / 1984 Peugeot "CLB Competition" (608 is 1950-70); remaining front/rear MTB halves are listed in the brake-identification worklist above. Battaglin Alessandro 12940 and Vuelta 20102 "Gipiemme Modolo Spidi" link to 886 by user-selected Speedy inference.
- **1989 Dutch Peugeot CLB brakes:** Cosmic spec 17182 explicitly names GL and links to family 612. Mont Blanc spec 17219 `CLB 47-60, white` also links to 612 as an inference from the catalogue and the white specimen. The badge and release variants 613–615 remain unresolved. [Evidence](../../ingest-component-catalog/references/known-catalogs/clb.md#mont-blanc-gl-family-link--applied-2026-11-28).

## Rear Derailleurs

- Keep the 1985 US Raleigh Teton rear derailleur spec **3625** (`SunTour HR`) unlinked. Its 34T drivetrain exceeds the Honor RD-1100’s 30T capacity, and Raleigh’s portrait leaves the rear model unresolved. [Teton catalogue evidence](known-catalogs/raleigh.md#1985-us-teton-rear-derailleur--2026-12-19).

- The 1990 Bianchi Nyala rear derailleur spec 7018 `SunTour XCT` stays unlinked. The catalogue photo shows direct mounting and a long cage. The seven-speed drivetrain does not distinguish RD-XT00-GXB from RD-XT10-GXB in the 1990 listings. Reopen with a marked original fitment or a period model crosswalk. [SunTour evidence](../../ingest-component-catalog/references/known-catalogs/suntour.md#xct-fitment-and-1991-technical-chart-follow-up--2026-11-28).

- c.1979 Pinarello: the groupset expansion (applied/validated 2026-11-20) supersedes the initial
  generic-group-only treatment; follow the Colnago/Cinelli seven-category split.
  Preserve Record Special's mixed-group wording and leave those parts unlinked;
  Prestige/Super Record rear generation remains unresolved; their brakes and
  Record Special's Super Record brakes now link to family 582, without asserting reach.
  Makerless Super Leggera saddles stay NULL (not Iscaselle 5375). Unspecified
  Regina Oro/Sestupla, Mavic OR/Legger Special/Servizio Corse,
  Cinelli Special and Campionissimo remain unresolved as detailed in
  [Pinarello notes](known-catalogs/pinarello.md#circa-1979-ingestion--applied-and-validated-2026-11-20).
  Prestige freewheel spec **25801** links to seven-speed Titall **2201**.
  The scoped override uses the catalogue wording `Regina Extra Tital 7 rap.`
  for the 1979 Prestige. Live readback verified the link on 2026-12-11. [Titall evidence](../../ingest-component-catalog/references/known-catalogs/regina.md#five--and-six-speed-cx-and-other-freewheel-findings).

- Applied/validated 2026-11-17, user approved: generic 1980–1983
  `Campagnolo Super Record` / `Super Rekord` does not identify the late
  first-generation PAT.80 specimen 4149 rather than second-generation 4151.
  **4149 → NULL** for specs **782 / 985 / 6492 / 6647 / 12880**;
  782 remains NULL; subsequent judgment calls select second-generation
  4151 for Battaglin 12880 and Bianchi Super Corsa 6492 / 6647 and Super Leggera 985 despite the unresolved catalogue generation. Reopen the remaining case with
  original fitment markings/photos or a period parts crosswalk. See the
  [specimen review](../../ingest-component-catalog/references/known-catalogs/campagnolo.md#super-record-and-early-campagnolo-specimen-review--2026-11-17).

- Reviewed 2026-11-17: **1978 Peugeot NL PA60 rear 10093**, `Simplex Criterium`,
  deliberately remains NULL. The original PA60 specification names no code;
  the full-bike photograph is the PR60, while the separate generic derailleur
  close-up is not identified as PA60 fitment. Criterium alone does not prove
  AR637 NI (4645) or a later LJ model. Existing year-ranged override already
  blocks 1978, including when only one candidate remains; 1976 mapping stays.
  Reopen with an original PA60-specific part-code document or a demonstrably
  original, sufficiently detailed 1978 NL specimen. Restored examples do not
  supply that evidence. See [source review](known-catalogs/peugeot.md#pa60-criterium-rear-identity-review--2026-11-17).

- Superseded 2026-11-16 (user approved): the 1989 Bianchi Forte / Volpe "XCE-4050" specs now link to the XE45 series. SunTour Edition No. 89 (the 1989 line, source 427) prints XCE 4050 as RD-XE45-GXB 11395, FD-XE45-GXH 11396, SL-XE45 11397, BL-XE45 11398, CW-XE45 11401 (48 / 38 / 28T, as Forte's crank) and HB-AT45 hubs 11403. The earlier unlink only rejected the 1990 XE00 and 1992 XE01 rows.
- 1987 Bianchi Sport SX Alpha-5000 brake **1324 resolved 2026-11-19**: corrected unsupported SunTour maker to `Dia-Compe Alpha-5000 Balance Response System with aero levers`, linked to new brake **11710**. [Applied evidence and validation](../../ingest-component-catalog/references/known-catalogs/dia-compe.md#alpha-5000--applied-2026-11-19). The original Bianchi cell omits SunTour; a specimen is marked DIA-COMPE / α-5000. The aero-lever model remains unspecified. Crank **1327**, `SunTour Alpha-5000 52/42T`, remains NULL and unchanged: the SunTour sources establish no matching crank identity and this brake review does not resolve it. Its hubs already link to Sansin RE-60a9010 and its front derailleur to FD-5000-SS11418.
- 1989 Peugeot (NL) VTT Express "Suntour XCM" front / rear: FD-XM34-GXH 11411 and RD-XM34-GXB 4795 (XCM 3040 in Edition No. 89). XM00 / XM02 (2665 / 4793) start in 1990.
- Miyata Omnium / 912 gearing and GMG shifters do not establish RD-6207 versus RD-6208. New Seven does not yet identify RD-1900. Generic Positron remains deliberately unlinked, including the 1983 Raleigh Silhouette.
- Leave unlinked (variant or era unclear): 1986 Miyata "SHIMANO New 600 EX" x2 (RD-6207 short / GS, or RD-6208 SIS); 1988 Colnago Super Krono Santé 12592 and 1988 Raleigh Record Ace Moderne 17882 (RD-5000 and RD-5001 both cover 1988); 1984 Peugeot "Huret Duopar" x2 (4302 titanium standard cage, 4400 Eco or 8173 titanium long cage); 1982 Battaglin "Gipiemme Sprint 610"; 1989 Peugeot "Simplex SOI T/SP" x3 / "SOI GT/SP" / "501 GT/SP" / "T/SP" (maybe S001N T / S002 GT misprints); 1988 Peugeot "Simplex SX A430 GT/SP" x2 (no SX430; SX440 GT v3?); 1981 Raleigh "Sun Tour V.T." (VX-T 4773?); 1986 Falcon "Suntour MT Tech" (4712 / 7785 / 4711); 1986 Miyata "SUNTOUR New SEVEN" (RD-1900 ends 1985); 1981 Peugeot "Simplex SX"; 1986 Colnago "Shimano Deore"; 1978 Peugeot "Simplex Criterium", 1978 / 1989 "Shimano Positron", 1986 Raleigh "Suntour Cyclone" (existing nulls).

- The 1988 Colnago Masterpiù Santé rear derailleur spec **12643** links provisionally to **4535** on approval. Shimano's 1988 Santé documentation supports the group default and supersedes the earlier hold for this bike. [Fitment review](known-catalogs/colnago.md#1988-masterpiù-santé-component-link-review--2026-11-29).

## Front Derailleurs

- **Early Campagnolo Super Record fronts, reviewed 2026-12-06.** Colnago Mexico Oro **5257** and Mexico **5313** link to the four-hole Record **2295** shown in their catalogue insets. The original text remains on all seven specs. The Barcellona **12484** scan shows a clamp but leaves the cage openings and the arm finish unresolved. The 1981 US Super Corsa **6491** portrait looks at the derailleur almost end-on. The catalogue portraits of the Kalkhoff Professional 13 S **781** and Pinarello Prestige and Super Record **25843/25861** leave the hole layout and linkage finish indistinct. Those five links were cleared and generator holds were added. [Colnago evidence and readback](../../ingest-component-catalog/references/known-catalogs/campagnolo.md#early-super-record-front-fitments-and-dates--2026-12-06) · [1978 Barcellona, image 2](https://labibleduvelocataloguesbianchi.blogspot.com/p/bianchi-1978.html) · [1981 Bianchi US portrait](https://saarf.london/wp-content/uploads/2014/02/pg21.jpg) · [Kalkhoff, PDF p. 3](https://velobase.com/CatalogScans/kalhoff_prospekt_81.pdf#page=3) · [Pinarello, scans 1 and 4](http://bulgier.net/pics/bike/Catalogs/Pinarello79/).

- **1983 Raleigh Wisp, men's Medale and Winner**, specs **4987/4946/5008**. Store `Huret Eco (10-speed only)` on each shared 5/10-speed bike record. The catalogue identifies the 10-speed build's double chainset and leaves the regular Club/Eco versus spring push-plate front unresolved. Keep the front link NULL. Reopen on a coded ten-speed parts list or a published view of its front push plate. [Catalogue evidence and applied correction](known-catalogs/cross-catalog-notes.md#bianchi-and-raleigh-guarded-corrections--applied-2026-12-02). [Winner plate and validation](known-catalogs/raleigh.md#1983-winner-front-derailleur--2026-12-19).

- The 1990 Bianchi Axis CSV's `SunTour XCD Top Pull` stays unlinked under a
  bike/year-scoped override. The boxed FD-XD10-GXH identifies **2662** as
  bottom-pull. The US catalogue's p. 22 prints top pull for the Axis without
  a model code. Verified there was no corresponding live spec to update.
  [SunTour verification](../../ingest-component-catalog/references/known-catalogs/suntour.md#xcd-front-fd-xd10-gxh-identification--applied-and-validated-2026-11-22).

- Rival front review 2026-11-16: retain the existing links while seeking
  code/construction evidence. PXR 80 **16962** needs a triple/cage check:
  its 30/40/50 rings require 20T, while manufacturer sheets conflict on
  1086-00 (26T in 1981, 16T in 1983). Neither an automatic unlink nor a
  repoint to double 8961 is justified by that conflict alone. The other five
  1988 flagged fronts have 42/52 doubles. See the
  [Rival evidence review](../../ingest-component-catalog/references/known-catalogs/huret.md#rival-fronts-1086-00--av621d--2026-11-16-evidence-review).
- Sachs Huret audit 2026-11-16: retain the four Rider-double NULL guards
  (15470, 17763, 17782, 17858); AV 62.1 T 8962 is the triple configuration.
  The 1990 service chart supports AV 69/2 **12978** as a candidate for the
  Peugeot doubles. Exact fitment remains unverified. [Rider double service code](../../ingest-component-catalog/references/known-catalogs/huret.md#rider-double-service-code--2026-12-07).
  The six 1988 Rival front links on 8488 remain identity reviews, not evidence
  to widen dates automatically; see the [brand audit](../../ingest-component-catalog/references/known-catalogs/huret.md#sachs-huret-brand-quality-audit--2026-11-16-read-only).
- Leave: bare "Simplex" (1979-89 Peugeot), other brand-only text, "None" / fixed gear and prose ("Huret or Simplex parallelogram", "Wide Ratio, indexed shift", "Shimano SIS indexed"): leave.
- 1981 Kalkhoff spec IDs 832/883/900 and 833/884/901 link provisionally to
  Shimano 600 FD-6100 (7435) and RD-6100 (4462) after user approval.
  The plain 600 wording and pictured short cages favour those rows. [Kalkhoff catalogue review](known-catalogs/kalkhoff.md#1981-catalogue-wide-component-link-review--applied).
- Leave unlinked (variant or era unclear): 1981 Peugeot "Simplex SJA" x3 (SJ A102 / A103 / A222 / A223); 1986 Peugeot "Simplex SLJA 22" (SLJ A422 or A522); 1984 Raleigh "Suntour Cyclone II" and "Sun Tour Cyclone II GT Wide Ratio" (FD-2300 or FD-2400); 1986 Raleigh "Suntour Cyclone" (existing null); 1987 Raleigh "Suntour Mountech" and 1986 Falcon "Suntour MT Tech" (FD-2700 v1 / v2, both dated 1984-85); 1989 Bianchi "SunTour GPX" (GP00-SSB braze-on or -SSH clamp); 1986 Miyata "SUNTOUR Sprint" (FD-3900 Sprint starts 1987; would need a year_from move); 1974 Raleigh "Campagnolo Super Nuovo Record, 12 speed" (the group wording leaves the front variant unverified); 1984 Peugeot "Campagnolo 1052/1" (2297 ends 1977; the 1984 clip-on is 2300); 1986 Falcon "Shimano 'Z'" x4 (Z202 / Z204 / Z206); 1988 Colnago "Shimano AL 11 SIS" (the catalogue gives no model code and the earlier FD-AL11 record ends in 1987, see the [fitment review](known-catalogs/colnago.md#1988-master-mountainbike-al-11-sis-component-link-review--2026-11-29)); 1986 Colnago "Shimano Deore" (DE10 or M700).
- SunTour a-3000 fronts (reviewed 2026-11-16): Sutherland's 6th ed., PDF pp.217–218, confirms FD-3000-SS / GT / GX. VeloBase identifies 2611 as GT and 2612 as GX; 2600 lacks a precise code, and its sole photo does not establish SS. 1987 Miyata Triton front 22519 stays NULL pending an SS specimen/drawing crosswalk to 2600. The DB's 1980 dates came from VeloBase's `1980's`, not a dated 1980 source; do not use those dates to infer a separate generation. See the [SunTour front review](../../ingest-component-catalog/references/known-catalogs/suntour.md#alpha-3000-front-identification--2026-11-16).
- Other SunTour: 2618 Vany, 2619 a-4050 undated (0 links); 2652 / 8268 Superbe Pro mounting (open item below).
- Huret: the 1986-88 plain "Huret Rival" fronts on 8488 Rival 1086-00 (1982-87; six 1988 links outside its dates) belong to the open 8961 / 8488 Rival question below, not a date widening; 1984 Raleigh "Huret ECO-S" fronts -> 8489 Club AS (the Eco S set's front, recorded); 2386 / 2377 undated VeloBase rows (0 links).
- Simplex: 2583 Prestige Criterium AV 223 unranged override (user decision 2026-10-28, simplex.md); Simplex Foret front (2, no row), "Simplex SJA" x3, "SLJA 22", SX 432 (recorded above).
- Campagnolo: the 1973 Falcon Model 76 now links to Record 1052/1 from its model-specific Nuovo Record evidence. Other bare "Campagnolo" Falcon values still lack that identification. The 1974 Raleigh SNR and 1984 Peugeot 1052/1 remain open as above. For the 1991 Colnago Topazio "Centaur 8V" (20048), only the Century grey row 2285 exists and the standard-finish second-generation Centaur front is a source gap. [Falcon review](known-catalogs/falcon.md#1973-catalogue-component-link-review--2026-11-29).

## Bottom Brackets

- Leave unlinked: 1973 Zeus Z 66 "Zeus Ciclo-Cross" (the "Ciclo-Cross" chainguard came on both the Criterium 2027 and the Gran Sport 2030 cranks, so the BB could be 188 Ref.33 or 190 Ref.34).
- Removed 1981 Kalkhoff BB specs 835/852/869/886/903. Their Sakae chainring
  counts are retained under Crankset. [Kalkhoff catalogue review](known-catalogs/kalkhoff.md#1981-catalogue-wide-component-link-review--applied).

## 1978 Motobecane US catalogue (loaded 2026-11-17)

- Hold SR SI5SD2 / AX5SD2 / SAX5RG2 unlinked: no exact AH/E or early5RG2
  crosswalk. Takagi TourneySP is not assumed plain Tourney9562; SRP3 is not
  assumed CT-P3. Lyotard36R/45A and OlympicRacing64 lack supported exact
  configurations; bare KKT stays text.
- Le Champion/Team Champion Maillard Atom700/Racing alloy clusters are
  five-speed in printed gear tables: never link **7233**, a single freewheel.
  Maillard/Maeda alternatives remain combined and NULL.
- Sprintour's plain Shimano600 does not establish6100 versus6200 Arabesque.
  UniglideGold chains lack a code; do not inherit1990 CN-UG30. CinelliRecordI
  stem lacks a code/logo crosswalk; Campagnolo alloy posts do not distinguish
  1044/4051. ItaliaCriterium skin leather does not distinguish buffalo/other
  leather versions; LeaderII lacks a row. PelletArc-En-Ciel needs an explicit
  maker crosswalk. Generic house parts stay text. See the Motobecane notes
  for source and approved/proposed status; these NULLs do not authorize inserts.

## Circa 1976 Motobecane catalogue (loaded 2026-11-17)

- Grand Record's `NORMANDY LUXE Competition` does not establish a gold/red
  label: hold NULL rather than extending gold-label 3388's dates from the
  family name. Team Champion's `REGINA ORO 13-21` does not establish six-speed
  2194; hold NULL pending speed/configuration evidence. These guards are scoped
  to 1976 and their respective bikes; older catalogue decisions remain intact.
- Preserve Grand Jubile's Huret Jubile / SunTour Cyclone GT rear and
  Stronglight 49D / SR AX5 crank alternatives without selecting one. Preserve
  Atom/Maeda freewheel and Union/Lyotard pedal alternatives likewise. Bare
  SR AX5 does not select AX-5LA / MA / RG / SD variants; Tourney / Tourney
  Luxe, Olympic pedals and Philippe Professional stems lack sufficient
  model/configuration evidence for a link. Generic/house parts, plain Sedis,
  unnumbered Super Champion/Weinmann rims and SR alloy posts remain text.
  These are intentional unresolved identifications, not component inserts.

## Headsets

- The 1982 Battaglin Giro d’Italia, Arena and Alessandro specs **12897/12916/12935** were unlinked from 9137 (500AA) on 2026-12-08, consistent with the existing Vuelta **20097** decision. The catalogue’s `Gipiemme Cronospecial` wording and photographs leave 600180 versus 500AA unresolved. [Fitment review](known-catalogs/battaglin.md#cronospecial-headsets-arena-hubs-and-alessandro-minisprint--2026-12-08).

- Reviewed2026-11-21:1988 MBK C757 Prolight **25428** and C354 Super Mirage
  **25554**, `Tioga sealed`, remain NULL. Original Tioga maker pages identify
  several sealed headset models/configurations; maker plus sealing does not
  select Master, Expert, Beartrap, MTB-I/II or an Avenger model. The applied
  component additions do not resolve these generic cells.
  [Configuration evidence and live validation](../../ingest-component-catalog/references/known-catalogs/tioga.md#19891991-component-reconciliation--2026-11-21-applied-and-validated).

- **Tange Unique:** keep "Unique X Loose-Proof" (1988 Raleigh Ozark II, 1989 Touriste) and "Unique FE" (1988 Raleigh Ritmo) unlinked. The 1989 Ozark / Chinook "Unique Loose-Proof" specs also stay unlinked after the [fitment-only removal](#fitment-only-component-removals) retired 11346, the bare Unique model from a Nashbar complete-bike listing.

- Brand-only text: "Stronglight" 7 (1985 Peugeot), bare "Tange" ~20, Bianchi "GPM, alloy", 1993 Bianchi "AheadSet" 3 / "Mavic headset": leave.

## 1981 Motobecane US (reviewed 2026-11-18)

- Source457, specification tables PDF pp.14–15. [Catalogue evidence and validation](known-catalogs/motobecane.md#1981-us--loaded-and-validated-2026-11-18).
- Interclub SunTour Perfect lacks a speed/model variant; suppress the accidental six-speed YE match2241. Weinmann610 plus Atom drum is compound rear equipment and stays unlinked; MAFAC cantilever front is supported separately. Prolight Simplex6000 lacks T/GT distinction. Grand Jubile's explicitly printed front SX410GT/SP is retained but names a rear code, so no front identity is inferred. Campagnolo1020 and Simplex6000 rear-only cells do not supply missing front model names.
- Grand Record Rigida13/20 lacks wheel size; do not infer700C9895 from the preceding year's catalogue. Shimano600EX brakes lack reach; GranSport cranks/brakes, Cinelli66 and SuperRecord post lack distinguishing versions. SuperGentlemen and ParisRoubaix tyre descriptions lack safe construction/version attribution. No guessed variant links.
- Retain unresolved printed SR/Nervar crank codes, Selecta-like equipment, Belleri2016 and Professionnel bars/stems, SRCustom/house stems/posts, unnumbered Vainqueur and731 brakes, S571/A256 rims, Shimano400/600/800 mixed hubs, unnumbered Normandy/Atom hubs, generic levers, black/Uniglide chains, uncoded freewheels, house saddles and tyres as faithful text. Existing candidates do not establish the exact printed identity/configuration; maker, broad model family or year alone does not settle these. The scoped NULLs prevent current speculative automatic hits; these decisions do not create new hunt tasks.

## 1982 Motobecane US (reviewed 2026-11-18)

- Source458; [catalogue evidence and validation](known-catalogs/motobecane.md#1982-us--loaded-and-validated-2026-11-18), specifications PDF pp.14–15, portraits pp.3–13.
- Preserve conflicting Grand Record SX610SP/Simplex6000 rear and Profil HuretAero/AdamasAX front/rear as unlinked text. Explicit NULLs prevent either half from silently winning. Randonnee and MirageSport uncoded Rival do not distinguish the recorded overlapping fronts/rears. GrandTouring DuoparEco remains NULL across4276/4400; Challenger front lacks the bracket/variant evidence, so suppress the wrong-era2388 automatic hit.
- GrandJubilee front SX610GT/SP and LeChampion front Record1020 explicitly reproduce rear-model codes printed for front/rear together; neither establishes a front variant. Prolight Simplex6000 and TeamChampion6600 do not distinguish T/GT rears or model-level fronts. NomadeII HonorGT lacks an established crosswalk to the unqualified Honor row. JubileeSport explicitly says SunTour BlackLine; do not assume BlueLine identities from BL alone. Generic braze-on/ratchet/stem shifter descriptions, UB10 spelling and generic drilled/safety brake levers remain text.
- ModuleE2 lacks polished/Argent finish evidence, so no choice between5089/5090. Black-anodized SSC is not the1986 base5114 row; no assumed Bleu/Argent version. Unspecified SuperGentleman construction does not justify8974 with its limited1977 attestation. Michelin BIB25/BIBSport text lacks an exact model/configuration crosswalk. Unspecified CampagnoloRecord and Maillard700Professional hubs lack flange evidence; CampagnoloRecord pedals lack1037/1037A identity. OfmegaCX hub is not silently mapped to the1985 sealed-bearing row. AdamasAX crank has contemporary variants; no inferred code. Compound tandem rear brake remains one unlinked value. CTP5 without explicit Laprade naming, SimplexFlx post, Turbo saddle, Belleri/Philippe/house bars/stems, unnumbered DiaCompe/Vainqueur/501 brakes, SR/Nervar1020 crank codes and unnumbered clusters remain faithful text without guessed variants. No automatic new hunt tasks arise from these decisions.

## 1983 Motobecane US Volume 2 (reviewed 2026-11-18)

- Source459; [catalogue evidence and validation](known-catalogs/motobecane.md#1983-us-volume-2--loaded-and-validated-2026-11-18), specification tables PDF pp.14–15 and portraits pp.3–13.
- GrandRecord SX610SP/Simplex6000 rear conflict and Mirage SN5DX/Shimano-marked crank photo stay in source text with scoped NULLs. MirageSport uncoded HuretRival System front/rear, GrandTouring Challenger front and DuoparEco rear lack distinguishing variant evidence; suppress the wrong-era2388 Challenger automatic hit. GrandJubilee front SX610GT/SP and LeChampion front Record1020 repeat rear codes printed for both positions and do not establish a front model. Prolight6000 and TeamChampion6600 lack T/GT or front-version evidence. Explicit1983 SunTourBlueLine is supported separately; no1982BlackLine assumption carried over.
- Keep unknown finish/variant cases unlinked: ModuleE2 polished versus Argent; black SSC versus the wrong-era1986base; SuperGentleman construction; BIB25/BIBSport tyre crosswalks; CampagnoloRecord/Maillard700Professional hub flange; Record1037/1037A pedals; OfmegaCX hub versus1985sealed-bearing row; CTP5 without explicitLaprade, Simplex post, Turbo/Profil and house saddles, Belleri/Philippe/house bars/stems,501/731/Vainqueur/house Weinmann brakes and generic levers. Uncoded Maillard clusters, Solida/Nervar1020/SR crank details and generic rim descriptions do not select precise rows. Tandem rear610plusAtom drum remains compound text. These deliberate decisions do not create new source-hunt tasks.

## 1985 Motobecane general catalogue (reviewed 2026-11-18)

- Source460, marketunconfirmed; [catalogue evidence and validation](known-catalogs/motobecane.md#1985-six-page-general-catalogue--loaded-and-validated-2026-11-18), tablep.6 and portraitspp.2–5.
- Mirage's uncoded HuretRival system does not resolve overlapping front/rear variants. GrandRecord Campagnolo shift levers lack mount/code, despite the explicit Triomphe group, so remainNULL. Lower-model generic stem shifters, dual-control levers, unnumbered Weinmann sidepulls, chrome rat-trap pedals, house bars/headsets/saddles/posts and unnamed tyre/rim families remain text. GrandRecord forged-alloy levers are linked233 using its explicitly fullTriomphe brake/group evidence, not lever material alone.
- Nomade ThunBetaII has no suitable named DB row; do not substitute AeroChampioni/Coronado/Revolution. LeVelo Solida-by-Stronglight **steel cotterless** does not identify a generic Solida construction variant. MaillardCompact13–22 lacks a coded freewheel model; unnumbered Maillard5/6speed clusters likewise remain unlinked. Mirage Atom/Maillard sealed small-flange and other generic hubs do not identify a precise model. MichelinHiRise text does not identify a safe model row; generic Michelin/Hutchinson tyres and unnumbered Weinmann/Rigida rim variants stay text. These decisions do not create new hunt tasks without a concrete new evidence lead.
- GrandRecord WolberArc-en-Ciel345g/700C uses the existing manufacturer-backed SuperChampion crosswalk5180; WolberCorsa265g matches contemporary Corsa806911, not270gTeamCorsa. MirageRigida15/21 explicitly identifiesAL15215154. Cosmosalloy9204 is the existing1985generic alloy row, not the later named Super. Keep source marketNULL until catalogue-specific distribution evidence supports an edition country; archive metadata alone was not used.

## Sedisport / Delta terminology review — 2026-11-20

[Period packaging and technical evidence](../../ingest-component-catalog/references/known-catalogs/sedis.md#sedisport--delta-treatment--period-evidence-2026-11-20)
supersede earlier rationales distinguishing ordinary Sedisport 8765 from 1402
solely by explicit Delta treatment. Delta is a shared pin treatment, so it also
does not identify Sedisport from maker-only values. The scoped review is now
[applied and validated](../../ingest-component-catalog/references/known-catalogs/sedis.md#sedisport-duplicate-and-fitment-reconciliation--2026-11-21-applied-and-validated):
1402 merged into8765, named links consolidated, and four treatment-only Peugeot
links cleared. Preserve independently established Pro/code/construction differences.

## Motobecane France Course-Training c.1984–85 (reviewed 2026-11-18)

- Source461, FR; [evidence and validation](known-catalogs/motobecane.md#france-course-training-c-198485--loaded-and-validated-2026-11-18). Provisional database year1985 is an index only; no exact publication year or component-date move established from this undated source.
- Unqualified StronglightA9 cannot distinguish France/Spidel locknuts over the approximate interval; Simplex6600aero front/rear and SLJpost lack generations, C551SR610-SP is not silently rewrittenSX610T/GT, HuretRival lacks distinguishing versions, and TT21Challenger/Duopar lack construction/cage evidence. Generic CourseDural must not map to Philippe354; MavicSSC must not map to the1986base row. ExplicitNULLs preserve these calls.
- The named Huret Driver rear specs and the 1979 US Nomade now link to **12928** at model level. The 1982 Motobécane spare-parts tariff identifies stock **98354**, and the bike tables name Driver. [Evidence and applied links](../../ingest-component-catalog/references/known-catalogs/huret.md#huret-driver-entry-and-fitment-links--applied-2026-12-02).
- Keep generic stem/lever/bar/brake/pedal/saddle/post descriptions and unnumbered Maillard/Atom/Helico/SH clusters plain text. MaillardSH does not choose600SH versus700SH; Helicosport5speed is not a six-speed cluster. ShimanoAdamas and ThunBetaIISpécial lack exact DB variants; TAProfessionnel tandem wording does not choose a crank layout. Corsa/ClémentCriterium tyre families lack exact construction; generic Record and alloy/chrome rims lack model evidence. Source oddities TT21duplicatedAR rim prefixes and CT2/CTM2literal650½B remain intact. These accepted unresolved values do not automatically create new hunt tasks.
- Named exact links use period-existing identities: Nervar2010/2011/2023/3020, Stronglight103/107double, SJA222braze-on, LapradeCTP5 versusCTP5E, codeSR100BL, MaillardRA500, explicit1320with700C tyres and named Helicosport. NKnickel Sedisport remains8765 without inferred Delta treatment. The double/triple107 and CT-P5/CT-P5E differences do not support merges.
- For the positional hub pilot on D21, DM21, CT2 and CTM2, keep `Front Atom` unlinked. The catalogue names the maker alone and gives no flange or model identifier for choosing Atom 3183 or another front hub. The printed `rear Helicosport` retains the supported rear hub link to 3387. [Pilot scope](known-catalogs/motobecane.md#front-and-rear-hub-pilot--2026-12-01).

### c.1987 Pinarello ingestion — applied 2026-11-20

Tre Cime Victory front 26070 now links to 2318 following the February 1987
maker and GITA photo review. Bare Syncro cannot distinguish8812/5973/5971;
suppress automatic Syncro II5971. Prologo TTT aero
bars lack version evidence; suppress2745 (only1982 attestation).105 brakes
lack reach, posts unidentified;600 crank/lever/post versions unspecified.
Ofmega/TTT/Nisi/Vittoria maker-only values stay text. These NULL decisions
create no new source-hunt tasks. See [validated catalogue notes](known-catalogs/pinarello.md#circa-1987-gita-catalogue--applied-and-validated-2026-11-20).

### 1989 Motobecane EC185 Mirage 8 ingestion — applied 2026-11-20

Sakae CAC single50T does not select the complete crank code; loaded CAC variants
are1982-only. Huret-Rival SDS8/8 rear and handlebar indexed lever lack a unique
code/generation crosswalk. Rigida13/20 700C candidate9895 ends1987; no date
extension inferred. Generic Atom hubs, saddle, alloy post/stem, bars/headset,
touring levers and uncoded13–32T cluster remain text. These deliberate unlinked
values do not create source-hunt tasks. See [validated catalogue evidence](known-catalogs/motobecane.md#1989-programm-89-mirage-8-sheet--applied-and-validated-2026-11-20).

### c.1990 Pinarello ingestion — applied 2026-11-20

C-Record group-only seatposts cannot distinguish130mm5737 from long5738;
scoped Montello Record/Noir NULLs. Noir title does not identify Century parts.
Athena levers retain standard211/Compact7026 ambiguity. Ultegra7V supports
6400-series FD/RD/brakes, but not crank/lever/pedal/post configuration.1057V
cannot select1051 versus105SC1055 generation; no date expansion or seven-speed
code inference. NisiLaser lacks eyelet/configuration evidence;5136 ends1988,
5137 undated.3TRecord lacks bend/version; generic Italia/Vittoria/Regina/ACI
and alternative maker values stay text. No automatic hunt tasks arise.
See [validated catalogue evidence](known-catalogs/pinarello.md#circa-1990-catalogue--applied-and-validated-2026-11-20).

### MBK Course c.1991 ingestion — applied 2026-11-20

Keep the C477 Athena hub and seatpost specifications (26454 and 26458) unlinked until model-specific evidence identifies the rear hub interface or the seatpost revision, respectively. [C477 evidence and live readback](known-catalogs/motobecane.md#c477-super-record-athena-hubs-and-seatpost--2026-12-19).

The [applied catalogue-wide review of 2026-11-29](known-catalogs/motobecane.md#mbk-course-c1991-catalogue-wide-link-review--2026-11-29)
links the later-loaded RT00 derailleurs and the 300EX pedals, and records
the applied provisional links and the corrected 190 BE transcription.
The user declined new New Carrera, Rush and SHC 500 component records.
Their fourteen specs remain unlinked.

Original ingest decisions follow. The 2026-11-29 review supersedes the
holds for the approved targets. 3tttCriterium stems6425 end1980: scoped NULLs for C387/C477/C977. Sachs2500
front/rear and genericTourney lack exact fitment codes; rear4405 has unspecified
dates/configuration and is not assumed to cover double/triple alike. SunTourRT
loaded generation is1992-only; no date expansion from an attributedc.1991 source.
1055 brake 26434 now links to the BR-1055 49/57 family 960 without asserting reach;
300EX pedals lack a unique loaded identity; Croce pedals
have several clip configurations. RigidaSHC500, Rush rims, generic tyres/hubs,
NewCarrera/Turbo/TurbogelAstral saddles, SR crank and alloy parts lack sufficient
model/configuration evidence. Uncoded clusters remain under literal Freewheel
header with NULL links; Shimano freehub matching does not establish a cassette
code. No speculative component creation or date edits. See [validated catalogue evidence](known-catalogs/motobecane.md#mbk-course-c1991--applied-and-validated-2026-11-20).

### 1987 Miyata Dura-Ace rear hubs and clusters

For the Carbon Tech 5000, Carbon Tech 3000 and Team Miyata, retain the catalogue wording for the rear hub and 13–21T cluster with no component assignment in the generator. Shimano offered that exact gearing on both FH-7400-7 and MF-7400-7. Revisit these six assignments if a model-specific parts list or published view identifies the rear mounting system. [Model chart, maker comparison and live correction status](known-catalogs/miyata.md#seven-speed-dura-ace-on-the-1987-carbon-tech-and-team-bikes)

### Pinarello Victory, Bianchi Brava and Dutch Peugeot fitments reviewed on 2026-12-06

Keep the catalogue text with an empty component link for the 1985 Triathalon Victory brakes and stem, 1987 Brava stem, 1982 Dutch PX 18 MC hubs and handlebars, and 1980 Dutch PL 8 M handlebars. Revisit an individual fitment if a published illustration or parts list distinguishes its variant. [Catalogue evidence and exact decisions](known-catalogs/cross-catalog-notes.md#six-exact-fitments-reviewed-on-2026-12-06).

## Bottecchia Italian catalogue, March 1991

- Competizione uses the seven-speed CS-HG70 cassette (**27353 → 7567**) and toe-clip PD-1055 pedals (**27355 → 3955**). Preserve `Ruota libera` as the cassette's raw label. [Fitment evidence](known-catalogs/bottecchia.md#competizione-cassette-and-pedals--2026-12-07).
- Tour's seven-speed Chorus build supports the threaded 722/101 hubset
  (**27322 → 3249**, applied). The front changer mount, shifter mechanism
  and freewheel model remain unresolved. [Fitment evidence](known-catalogs/bottecchia.md#tour-chorus-fitments--2026-12-07).

Maximum's page 3 photo identifies Century derailleurs, Delta brakes and
crankset, and SGR-1 clipless pedals. Its 2×8 Record system identifies the
Syncro levers and cassette hubset at family level. The exact sprocket
variant for **27288** remains unlinked. [Photo and group-table evidence](known-catalogs/bottecchia.md#maximum-record-fitments--2026-12-07).

Team 92's 16-speed group and the p. 3 photo support the RN500 / 54.01D
rear, 8-speed ARIS Plus levers and Thun road double. Keep 27299, 27302,
27304 and 27305 unlinked pending original-fitment evidence for the front
mount, caliper hardware, freewheel body and ratio, and hub model. Both
wheels have 36 spokes in the factory photograph. The matching 1993
drilling alone cannot establish the 1991 hub order. [Wheel count and Sachs orders](known-catalogs/bottecchia.md#team-92-wheel-drilling--2026-12-19).
The unqualified
Time pedal text leaves the model unclear. [Team 92 evidence](known-catalogs/bottecchia.md#team-92-new-success-fitments--2026-12-07).

Use the group designation for each category the complete-bike panel lists. Keep Modolo T-Eit and QT-Exe under their printed categories. T-Eit on the bars cannot identify a particular stem. The plain Supercomp tyre entry omits the H.D. marking. Retain Blaze at the printed family level on the Giro d’Italia. [Model-by-model source and fitments](known-catalogs/bottecchia.md#italian-catalogue-march-1991--the-professional-bike).

### Gazelle AE2 Zeus, 1971–73

Keep the Zeus groupset text on 27661, 27820 and 27947. Gazelle’s spares identify parts it serviced, and team publicity describes sponsored bikes. Neither identifies individual parts installed on the retail AE2 Zeus. Handlebar shifters were optional. Require an edition-specific test, catalogue or advertisement identifying the build and the part before splitting out a component. [Dealer bulletins, catalogue checks and press leads](known-catalogs/gazelle.md#ae2-dealer-bulletins-and-period-press).

### Gazelle Champion Mondial, c.1982

On AE2 front spec 27468 the clip and three-hole Record plate are visible, but both 2299 and 2300 fit the published code. The applied correction retains the family and clears the variant link. On track hub specs 27515/27529 only the front 1036/A is identifiable. Keep the rear open and the set-level component unlinked. On Crossfiets 27507 retain the Arius perforated saddle description. The [July 1982 fitment evidence](known-catalogs/gazelle.md#aero-super-record-front-derailleur) resolves the date question for Aero 27544 and supports the verified link to 7012. [Photos, source comparisons and review status](known-catalogs/gazelle.md#model-and-component-audit-12-december-2026).

### 1991 Japanese Bianchi Proto and X-4 shifters — applied 2026-12-15

Shifter specs 19367/19385 print `Campagnolo C-Record` with a seven-speed
Regina freewheel. Campagnolo's January 1991 Record table lists only
eight-speed Syncro, and the 400 px portraits do not resolve the lever, so
friction 5969, Doppler 5970, Syncro II 5971 and eight-speed 12900 remain
possible. Keep the text unlinked. This does not create a source-hunt task.
[Evidence](known-catalogs/bianchi.md#japanese-proto-and-x-4-c-record-pedals-seatpost-and-shifters--applied-and-validated-2026-12-15).

### 1991 Colnago C-Record 8V pedals — applied 2026-12-15

Pedal specs 19835/19850/19987 carry only the fanned-out group wording
`Campagnolo C-Record 8V Syncro`. Colnago prints no pedal wording for the
Campagnolo builds and the spreads show one unlabelled bike per model.
Campagnolo's January 1991 Record page offers the Triple Bearing toe-clip
pedal 7023 and clipless SGR-1 3694, and the 305/501 3693 was still fitted
c. 1990. Keep the text unlinked. This does not create a source-hunt task.
[Evidence](known-catalogs/colnago.md#group-only-c-record-seatposts-and-1991-8v-pedals--applied-and-validated-2026-12-15).

### Gazelle 1975 Dutch general catalogue

The Tandem T3 key gives a Sturmey-Archer three-speed rear hub without a model. Keep the value unlinked, including the generic Sturmey Archer hub 3593. The Sprinter Race gives no identifying Belleri bar marking, Normandy hub label or flange drilling, or Simplex Prestige model code. Retain the maker and family wording. The brake wording supports Altenburger Centrepull 510. [Gazelle model and page evidence](known-catalogs/gazelle.md#1975-dutch-general-catalogue-import)
