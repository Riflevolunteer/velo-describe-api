# Brooks catalogs processed so far

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated full title and `England` prefix from 81 descriptions under brand 529.

- **Catalogue text kept verbatim:** 69 rows lost only `Title, England. ` from the front, and 36 of them gained a closing full stop.
- **Leading weight moved behind the text:** 5273, 5279, 5307. 5273 and 5279 end `450 g measured.` and `405 g measured.` 5307 ends with a listed imperial weight, so it reads `555 g also recorded.`
- **Weight-only rows:** 5298, 5299, 5301, 5309, 5316. The weight states its VeloBase basis where one was given.
- **Reworded by hand:** 5305, 5310, 5313, 9823. 5305 now starts `The B.15 Sports in 1950.` 5310 and 5313 keep their codes at the front as `B17N: narrow sports…` and `B17S: short sports…`, since the titles do not carry them. 9823 had no country and read as one sentence, so it now starts `Light with powerful saddle grip…` A word-level check confirmed that only the title and country were dropped.

The 20 bare `Title, England` placeholders under brand 529 were left for catalogue text.

The guarded SQL, each update keyed to the exact old description, changed 81 rows and 0 on replay. Readback matched all 81, with the longest description at 225 characters. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after; 5282, 5310, 5315 and 10057 carry 2, 11, 5 and 2 links and their generator overrides are unaffected. The Brooks grouped, near and parenthetical duplicate reports were unchanged. The quality report was identical, with zero errors and no findings added or removed. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals.

Previous descriptions for restoration:

- **5268** `Brooks B10/2 Tourist, England. Four-wire Tourist saddle for heavier riders, extra-wide top, double-loop frame, black enamel; listed 2 lb in 1950 and 1959, 11½ x 9½ x 2½in.`
- **5269** `Brooks B130, England. Tension-coil saddle: girder bracket, two large closely wound rear coils (double compression springs), butt hide top; 11¾ x 9¼ x 3in, 4 lb 10 oz (1938). c. 1991: 210 x 280mm, black, chrome / enamel (BZL 347).`
- **5272** `Brooks B19 Champion Narrow (long), England. The B17 Champion Narrow on a lengthened frame, two-wire; 12½ x 6 x 2¾in, 1 lb 14 oz, enamel. 620g measured`
- **5273** `Brooks B27 Lightweight Champion (Standard), England, 450 grams (Actual). Standard-width two-wire sports saddle in best butt leather with copper rivets; stainless steel wires, heat-treated light-alloy frame; listed 1 lb 4 oz, 11 x 6½ x 3½in.`
- **5274** `Brooks B31, England. Three-coil saddle, best quality leather top, four-wire bracket, three large fine-pitch coils; 10½ x 8½ x 3¼in, 2 lb 4 oz, enamel. Ladies B31L with shortened top and turned-down peak`
- **5275** `Brooks B33 (double sprung), England. Heavy-duty saddle, lighter than the B90 models: six-wire bracket, double-loop front spring, stranded rear coils; 11½ x 9¼ x 4¼in, 3 lb 7 oz (1959).`
- **5276** `Brooks B33 (double sprung) - 1970s version, England. Triple-frame heavy-duty saddle for heavier riders; c. 1991: 235 x 292mm, black, enamel (BZL 256). 1,568 grams (Actual).`
- **5278** `Brooks B37 Lightweight Champion (Narrow), England. Narrow two-wire sports saddle in best butt leather with copper rivets; stainless steel wires, heat-treated light-alloy frame; listed 1 lb 3 oz, 11 x 6 x 3½in.`
- **5279** `Brooks B47 Lightweight Champion (Sprinter), England, 405 grams (Actual). Short two-wire sprinter in best butt leather with copper rivets; stainless steel wires, heat-treated light-alloy frame; listed 1 lb 2 oz, 11 x 4½ x 2½in.`
- **5282** `Brooks B66, England. Two-coil Tourist saddle, four-wire upswept bracket with patent tensioning adjustment, two rear coils; 2 lb 5 oz in 1950 and 1959. As the B66 Universal c. 1991: 210 x 260mm, black or antique brown (BZL 281 / 306); ladies B66S.`
- **5283** `Brooks B66S, England. Ladies version of the B66 Universal two-coil saddle, 210 x 235mm, black or antique brown on chrome (BZL 293 / 307).`
- **5285** `Brooks B72, England. Four-wire Tourist saddle, single-loop frame; listed 1 lb 11 oz in 1950 and 1959, 10½ x 8½ x 2½in; ladies version B72L. c. 1991: 210 x 260mm, black, chrome (BZL 291).`
- **5286** `Brooks B72L, England. Ladies version of the B72 four-wire Tourist saddle, single-loop frame, black enamel or chrome; 9¾ x 8¼ x 2¼in, 1 lb 10 oz.`
- **5287** `Brooks B73, England. Three-coil Tourist saddle, four-wire bracket, for heavy duty or touring; 2 lb 6 oz in 1950 and 2 lb 9 oz in 1959, 10½ x 8½ x 3½in; ladies B73L. c. 1991: 210 x 260mm, black, chrome (BZL 271).`
- **5288** `Brooks B90/3, England. Heavy-duty loop-front saddle, six-wire bracket, front loop spring and stranded rear coils; 4 lb 8 oz in 1950 and 4 lb 4 oz in 1959, 12 x 9½ x 4½in. c. 1991: 248 x 305mm, black, enamel (BZL 252).`
- **5289** `Brooks Countess, England. Ladies sprung saddle for ATB and hybrid bikes, 172 x 235mm, black top; frame black, yellow, red or purple enamel (BZL 354 / 355 / 356 / 357).`
- **5290** `Brooks Colt, England. Modern-styled leather saddle sold in a presentation box, 152 x 280mm; black or antique brown on enamel, honey on copper frame (BZL 304 / 303 / 311). 530 grams (Spec).`
- **5292** `Brooks Conquest, England. ATB saddle on a coil-sprung frame, 160 x 270mm, black top; frame black, yellow, red or purple enamel (BZL 336 / 337 / 338 / 353). 790 grams.`
- **5296** `Brooks Professional S (Small), England. Smaller Professional designed for women, 177 x 245mm; black or antique brown on chrome, honey on copper frame (BZL 313 / 314 / 310). 520 grams (Actual).`
- **5297** `Brooks Professional Select, England. The Professional with extra-large copper rivets and black rails, treated leather, steel back plate, sold in a gift box with a tin of Proofide; 540g. 548g (velobase).`
- **5298** `Brooks Release, England, 1,361 grams`
- **5299** `Brooks S22/1, England, 1,259 grams (Actual)`
- **5301** `Brooks Swift (Steel Rail), England, 495 grams (Spec)`
- **5302** `Brooks Swift (Ti Rail), England. Lightweight racing saddle with titanium undercarriage, the top of the range, 152 x 280mm; black or honey (BZL 360 / 361). 370 grams (Spec).`
- **5305** `Brooks B15 Champion (Standard), England; the B.15 Sports in 1950. Two-wire saddle, enamel or chrome frame; listed 1 lb 11 oz, 11 x 6½ x 3½in.`
- **5306** `Brooks B15 Champion (Narrow), England. Narrower B15 two-wire sports saddle, black enamel or chrome frame; 11 x 6 x 3¼in, 1 lb 10 oz.`
- **5307** `Brooks B15 Swallow, England, 555 grams. Cut-away two-wire sports saddle, chrome frame; listed 11 x 6 x 3¼in, 1 lb 9 oz.`
- **5308** `Brooks B17 Champion Flyer, England. Short two-wire sports saddle, chrome frame only; 11 x 5½ x 3in, 1 lb 10 oz.`
- **5309** `Brooks B17 Champion Lightweight, England, 570 grams (Actual)`
- **5310** `Brooks B17 Champion Narrow (B17N), England. Narrow sports two-wire saddle in best butt leather; listed 1 lb 10 oz in 1950, 11 x 6 x 3½in.`
- **5313** `Brooks B17 Champion Sprinter (B17S), England. Short sports two-wire saddle, enamel frame; listed 1 lb 7 oz in 1950, 11 x 4½ x 2½in.`
- **5315** `Brooks B17 Champion Standard, England. Sports two-wire saddle in best butt leather with copper rivets, enamel or chrome frame; listed 1 lb 12 oz in 1950. As the B17 Standard c. 1991: 170 x 280mm, black, enamel frame (BZL 211).`
- **5316** `Brooks B17 Champion Standard - Early, B17, England, 570 grams (Actual)`
- **5318** `Brooks B17 Competition Standard, England. Two-wire competition saddle with chamfered flaps, "polished" or "dressed" top, black enamel or chrome frame; 11 x 6½ x 3¼in, 1 lb 7 oz.`
- **8967** `Brooks B90/2 Heavy Duty, England. Heavy-duty loop-front saddle, six-wire bracket; listed 3 lb 12 oz in 1950 and 1959, 11½ x 9½ x 4½in.`
- **8968** `Brooks J3 Juvenile, England. Juvenile three-coil saddle with clip; listed 1 lb 10 oz in 1950, 9 x 6½ x 3½in.`
- **8969** `Brooks J5 Juvenile, England. Juvenile four-wire single-loop saddle; listed 1 lb 7 oz in 1950 and 1 lb 8 oz in 1959, 10½ x 6½ x 2in.`
- **9034** `Brooks B17 Competition (Campagnolo model), England. Competition saddle with an underframe made to suit the narrow-type Campagnolo seat pillar clip (the 1045 only), for more front-to-rear adjustment; chamfered flaps, chrome frame; 1 lb 3 oz.`
- **9035** `Brooks B15 Flyer, England. Short two-wire sports saddle, chrome frame only; 11 x 5½ x 3in, 1 lb 8 oz.`
- **9036** `Brooks B66 Champion, England. Two-coil sports tourist saddle, narrower race-shaped top like the B17, four-wire upswept bracket; 11 x 6½ x 2¼in, 2 lb 6 oz (1959). c. 1991: 172 x 275mm, black or antique brown (BZL 305 / 236); ladies B66 S Champion.`
- **9037** `Brooks B33/1, England. Heavy-duty saddle like the B33 but lighter and smaller; six-wire bracket, double-loop front spring, stranded rear coils; 3 lb 2 oz.`
- **9038** `Brooks B12, England. Saddle for rough roads and tracks, top slung on a hammock spring frame with front and rear loops; 11½ x 9¼ x 4¼in, 3 lb 9 oz.`
- **9039** `Brooks B22, England. Multi-mattress spring saddle in full girder frame, four-wire bracket with two rear coils, felt and rubber interlay, leathercloth top; chrome; 10½ x 9¼ x 3¼in, 3 lb 4 oz.`
- **9040** `Brooks B22L, England. Ladies version of the B22, same construction; chrome; 9 x 9¼ x 3¼in, 3 lb.`
- **9041** `Brooks J9 Juvenile, England. Juvenile mattress-spring saddle on a two-wire frame, felt and rubber interlay, light tan leathercloth top; chrome; 8¼ x 7 x 3¼in, 1 lb 10 oz.`
- **9789** `Brooks B66L, England. Ladies version of the B66 two-coil Tourist saddle, black enamel or chrome; 10 x 8¼ x 2⅜in, 2 lb 4 oz.`
- **9790** `Brooks B73L, England. Ladies version of the B73 three-coil Tourist saddle, four-wire bracket, black enamel or chrome; 9¾ x 8¼ x 3⅞in, 2 lb 6 oz.`
- **9791** `Brooks J4 Juvenile, England. Four-wire single-loop saddle with leather top for smaller children, chrome ⅞in clip, black enamel; 9 x 6½ x 3¼in, 1 lb 4 oz.`
- **9792** `Brooks J6 Juvenile, England. For older children, wider seat than the J5: best solid leather top on a four-wire single-loop bracket, chrome clip, black enamel; 10 x 8½ x 2½in, 1 lb 9 oz.`
- **9793** `Brooks B17 Champion Flyweight Flyer, England. The lightest Brooks saddle: special lightweight materials, non-rigid wire frame, B17 Champion Flyer shape and size, de luxe solid butt hide top, chamfered flaps, polished; 11 x 5¼ x 2⅝in, 1 lb 2 oz`
- **9794** `Brooks B17 Champion Flyweight Narrow, England. Recently introduced lightweight saddle with a slightly wider seat: B17 Flyweight Flyer specification at B17 Champion Narrow size, polished; 11 x 6 x 2⅝in, 1 lb 3 oz`
- **9795** `Brooks B11 Champion, England. Sports saddle for the fast tourist: unlooped four-wire frame for added resilience, super quality solid butt hide top; 11 x 6 x 2½in, 1 lb 8 oz, enamel`
- **9796** `Brooks B32, England. Light sports saddle shaped like the B17 Champion Narrow, best quality leather top, two-wire frame; 11 x 6 x 2⅝in, 1 lb 8 oz, enamel`
- **9797** `Brooks B5, England. Popular sports saddle, good quality leather top, two-wire Champion-type frame; 10¾ x 6 x 2¾in, 1 lb 7 oz, enamel`
- **9798** `Brooks B22 (sports), England. Low-priced sports saddle of the racing design, good quality leather top, two-wire frame; 10½ x 6 x 2⅝in, 1 lb 7 oz, enamel. Not the later B22 mattress saddle`
- **9800** `Brooks B75 / B75L, England. Three-coil roadster saddle for an upright position, three large fine-pitch coils, de luxe solid butt hide top, four-wire bracket; gents 10½ x 8½ x 3½in 2 lb 6 oz, ladies 9½ x 8½ x 3½in 2 lb 5 oz; enamel or nickel`
- **9801** `Brooks B2 / B2L, England. Three-coil saddle, good quality leather top, four-wire bracket; gents 10½ x 8½ x 3½in 2 lb 2 oz, ladies 9¾ x 8½ x 3¼in 2 lb 1 oz, enamel`
- **9802** `Brooks B21 / B21L, England. Low-priced three-coil saddle on a four-wire frame, good quality leather top; gents 10½ x 8½ x 3¼in 2 lb 2 oz, ladies 9¾ x 8½ x 3¼in 2 lb 1 oz, enamel`
- **9803** `Brooks B18 / B18L (four-wire), England. Single-loop four-wire saddle for riders who do not race and want less spring than a three-coil, de luxe solid butt hide top; gents 10½ x 8½ x 2¼in 1 lb 11 oz, ladies 9½ x 8½ x 2in 1 lb 10 oz, enamel`
- **9804** `Brooks B30 / B30L, England. Single-loop four-wire saddle, best quality leather top; gents 10½ x 8½ x 2¼in 1 lb 12 oz, ladies 9½ x 8½ x 2in 1 lb 8 oz, enamel`
- **9805** `Brooks B3 / B3L, England. Single-loop four-wire saddle, good quality leather top; gents 10½ x 8½ x 2in 1 lb 9 oz, ladies 9½ x 8½ x 2in 1 lb 8 oz, enamel`
- **9806** `Brooks B20 / B20L, England. Low-priced single-loop four-wire saddle, good quality leather top; gents 10½ x 8½ x 2in 1 lb 9 oz, ladies 9½ x 8½ x 2in 1 lb 8 oz, enamel`
- **9807** `Brooks B90/1, England. Smallest of the B90 loop-front comfort saddles: six-wire bracket, double loop front spring, stranded wire rear coils, de luxe solid butt hide top; 10¾ x 8¾ x 3½in, 3 lb 4 oz, enamel`
- **9808** `Brooks B35, England. Loop-front saddle, super quality leather top, six-wire bracket, double loop front spring, stranded wire rear coils; 11¾ x 9¼ x 3½in, 3 lb 8 oz; enamel, nickel or chrome`
- **9809** `Brooks B6, England. Low-priced loop-front comfort saddle, good quality leather top, four-wire bracket, single loop front spring, plain wire rear coils; 10½ x 8½ x 3¾in, 2 lb 6 oz, enamel`
- **9810** `Brooks B23, England. Loop-front saddle, good quality leather top, four-wire bracket, single loop front spring, plain wire rear coils; 12 x 8½ x 3¾in, 2 lb 4 oz, enamel`
- **9811** `Brooks B80, England. Release hammock saddle using over 6 feet of wire, for rough overseas roads: hammock spring frame with front and rear loops and auxiliary steadying springs, de luxe solid butt hide top; 11½ x 9¼ x 4in, 4 lb`
- **9812** `Brooks S25/NH, England. Narrowest spring-seat saddle: super quality butt hide top on a Suplex spring mattress, felt interlay, two-wire frame; 10¾ x 6¾ x 2¾in, 2 lb, enamel`
- **9813** `Brooks S30/N, England. Spring-seat saddle on a rigid girder frame, black weatherproof leathercloth top on a Suplex spring mattress, felt interlay; 10¾ x 7 x 3¼in, 2 lb 1 oz, enamel`
- **9814** `Brooks S20/2, England. Spring-seat saddle, girder bracket with three coil springs, black weatherproof leathercloth top on a Suplex spring mattress, felt interlay; 11 x 11 x 3¾in, 3 lb 12 oz; enamel or nickel`
- **9815** `Brooks S20/1H, England. Spring-seat saddle, four-wire bracket and three coil springs, super quality leather top over a Suplex spring mattress, felt interlay; 10½ x 8 x 3½in, 2 lb 10 oz, enamel`
- **9816** `Brooks S20/1, England. Spring-seat saddle, four-wire bracket and two coil springs, black weatherproof leathercloth top on a Suplex spring mattress, felt interlay; 10 x 8 x 3¼in, 2 lb 8 oz, enamel`
- **9817** `Brooks S30/1, England. Spring-seat saddle on a rigid girder frame, black weatherproof leathercloth on a Suplex spring mattress, felt interlay; 10¾ x 8½ x 3¼in, 2 lb 3 oz, enamel`
- **9818** `Brooks P205 / P205L, Plyflex, England. Weatherproof saddle, four-wire bracket, three large fine-pitch coils, Plyflex patent moulded multi-ply top on a stout leather foundation; gents 10¾ x 8½ x 3½in 2 lb 4 oz, ladies 9¾ x 8½ x 3¼in 2 lb 6 oz`
- **9819** `Brooks P208, Plyflex, England. Weatherproof saddle for carrier cycles: girder bracket, three large strong coils, Plyflex patent moulded multi-ply top on a stout leather foundation; 10¾ x 8½ x 3½in, 3 lb, enamel`
- **9820** `Brooks P209, Plyflex, England. Sports-type weatherproof saddle, two-wire frame, Plyflex patent moulded multi-ply top on a stout leather foundation; 11 x 6 x 2½in, 1 lb 11 oz, enamel`
- **9821** `Brooks P207, Plyflex, England. Weatherproof loop-front saddle, six-wire bracket, double loop front spring, stranded wire rear coils, Plyflex patent top; 11¾ x 9¼ x 3½in, 3 lb 10 oz, enamel`
- **9822** `Brooks P211, Plyflex, England. Weatherproof release hammock saddle as the B12, Plyflex patent moulded multi-ply top on a stout leather foundation; 11½ x 9¼ x 4in, 3 lb 12 oz, enamel`
- **9823** `Brooks patent seat pillar, light with powerful saddle grip, adjustable between forward and normal positions by turning it round. Nos. 1-5, 1 to 1 5/64in; No. 5 also printed as 1.072in, conflicting with the fraction. Length 9 or 12in.`
- **10057** `Brooks Professional, England. Butt-leather road saddle with normal-size copper rivets and chrome rails, 160 x 260mm; black or antique brown (BZL 220 / 323), dark brown only in 1981; 532g. The large-rivet version is the Team Professional.`
- **10058** `Brooks B66 S Champion, England. Ladies version of the B66 Champion two-coil saddle, 177 x 245mm, black or antique brown, chrome / enamel frame (BZL 329 / 330).`

## Brooks range leaflet — June 1950 (ebykr.com, transcription of 3 panels)

- `data_source` label "Brooks range leaflet (June 1950)". Source:
  https://ebykr.com/library/brooks-1950-leaflet-the-finest-saddle-in-the-world-with-proofide-and-the-lightweight-champions/
  J. B. Brooks & Co. Ltd, Great Charles Street, Birmingham 3; folded range
  leaflet, printer code J.B.B./S/1/6/50 (June 1950), from the National Cycle
  Archive / Veteran-Cycle Club; ebykr "transcribed by eye" (a few illegible
  figures omitted). Read from the transcription, not the scan. Also lists
  Proofide leather dressing (1/- a tin), no category.
- Range: Lightweight Champions B.27 / B.37 / B.47 / B.57 (stainless wires on a
  heat-treated light-alloy frame, 1 lb 2 oz - 1 lb 4 oz, 40/- to 56/6);
  B.17 Champion Standard / 17N Narrow / 17S Sprinter, B.15 Sports; Tourists
  B.10/2, B.72 (+72L), B.66 (+66L), B.73 (+73L); heavy duty B.90/2, B.90/3;
  juveniles J.3, J.5. The Brooks "velobase" rows were all bare crawl entries.
- Adjusted (source_ref -> the new source, all brand 529, Saddles 17), old titles
  in brackets: 5273 "Brooks B27 Lightweight Champion (Standard)" [B27
  Champion Standard]; 5278 "...B37 Lightweight Champion (Narrow)" [B37
  Champion], year_from 1951 -> 1950; 5279 "...B47 Lightweight Champion
  (Sprinter)" [B47 Champion Sprint]; 5280 "...B57 Lightweight Champion (Super
  Sports)" [B57 Swallow; "Swallow" kept in the description]; 5268 "Brooks
  B10/2 Tourist" [B10], 1950 (judgment: the leaflet lists B.10/2, not B.10);
  5305 B15 Champion (Standard) year_from 1960 -> 1950 (judgment: the leaflet's
  B.15 Sports has no "Champion"); 5313 B17 Champion Sprinter year_from 1960 ->
  1950; 5315 B17 Champion Standard year_to 1898 -> 1984 and 5310 B17 Champion
  Narrow year_to 1910 -> 1977 and 5282 B66 year_to 1927 -> 1976 (these three
  year_to values come from our own bike specs 1973-84, not from this leaflet);
  5285 B72, 5286 B72L, 5287 B73, 5288 B90/3 (undated) set to 1950. Descriptions
  now carry construction and listed weights / sizes; velobase actual weights
  kept. search_text rewritten for the five retitled rows.
- Added (1950, brand 529, group NULL): 8967 Brooks B90/2 Heavy Duty, 8968
  Brooks J3 Juvenile, 8969 Brooks J5 Juvenile.
- Not touched / unresolved: ladies B66L and B73L (named only in passing, no
  rows); B66S (5283, undated, not in the leaflet); 5316 "B17 Champion Standard
  - Early, B17" (1930-40), 5309 Lightweight (1936) and the other B17 variants;
  the Brooks Professional / Team Professional rows (5303 dated 2000, 5304
  1981-2000) that the 1970s Raleigh specs link, which no source here dates.
- No Brooks catalogue for 1960-2011 was found. The labibleduvelocataloguesbrooks
  blog's links (cdn.brooksengland.com 1926, 1933, 1935, 1957, 2012-2015 PDFs)
  are dead (Brooks moved to Shopify). ebykr has Brooks catalogues 1890-1938,
  adverts 1947-59 and a one-page Bikecology 1981 retailer sheet. Rechecked
  2026-11-15: still no 1960-90 source. saddlewax.com once posted a 1971 Brooks
  price list and a 1973 Raleigh saddle catalogue, but only thumbnails survive on
  Wayback and the site is gone (see [source-hunts.md](../source-hunts.md) for the dead ends).

## Brooks "Cycle Saddles" leaflet — 1959 (bulgier.net, data_source 243)

- `data_source` label "Brooks Cycle Saddles leaflet (1959)", country GB. Source:
  http://bulgier.net/pics/bike/Catalogs/Brooks/1959_cs.pdf (2-page PDF of one folded
  leaflet, scans from Mark Bulgier's archive). J. B. Brooks & Co. Ltd, Great Charles
  Street, Birmingham 3; printer code JBB/S/1959. Prices pre-decimal (shillings).
  Read visually (no text layer); sizes and weights read off a small scan, fractions
  approximate. Also lists cycle bags (Millbrook ... Highbrook) and B2085 panniers: no
  category, not ingested.
- Range: B17 Standard / Narrow / Flyer / Sprinter / Competition / Swallow /
  Competition (Campagnolo model); B15 Standard / Narrow / Flyer / Swallow; tourists
  B66 Champion, B66, B72, B10/2, B73; heavy duty B90/2, B90/3, B33, B33/1, B12;
  mattress B22, B22L; juveniles J5, J9.
- New vs the June 1950 leaflet: the B17 / B15 Narrow-Flyer-Sprinter-Competition-Swallow
  family, the Campagnolo-model Competition, B66 Champion, B33, B33/1, B12, B22,
  B22L, J9. Gone: the B.27 / B.37 / B.47 / B.57 Lightweight Champions, J3, and the
  B66L / B72L / B73L ladies' variants (B22L is the only ladies' model listed).
- Adjusted (source_ref -> 243): year_to 1950 -> 1959 on 5268 B10/2 Tourist, 5285
  B72, 5287 B73, 8967 B90/2, 5288 B90/3, 8969 J5, 5275 B33 (double sprung);
  year_from 1960 -> 1959 on 5307 B15 Swallow and 5318 B17 Competition Standard;
  5308 B17 Champion Flyer and 5306 B15 Champion (Narrow) dated 1959-1959;
  descriptions rewritten on all of these and on 5282 B66 (years kept 1927-1976, 2
  bike specs linked). Where 1950 and 1959 differ the description names both (B73 2 lb
  6 oz / 2 lb 9 oz, B90/3 4 lb 8 oz / 4 lb 4 oz, J5 1 lb 7 oz / 1 lb 8 oz).
- Added (1959, brand 529, Saddles): 9033 B17 Swallow (group B17), 9034 B17
  Competition (Campagnolo model) (B17), 9035 B15 Flyer (B15), 9036 B66 Champion, 9037
  B33/1, 9038 B12, 9039 B22, 9040 B22L, 9041 J9 Juvenile.
- Judgement: 5318 "B17 Competition Standard" (decade-placeholder 1960) is taken as
  the 1959 B17 Competition; 5317 "B17 Competition" (1970) and 5319 "Keyhole Type" (1950)
  are left as other variants. B66 and B66 Champion are two saddles in the leaflet.
- Left alone: 5315 B17 Standard, 5310 B17 Narrow, 5313 B17 Sprinter, 5305 B15
  Standard (years already span 1959, size differences within reading error); 5286
  B72L (not listed in 1959, weak evidence); 8968 J3 (absent, already capped at 1950).
- Deleted (merge, user-approved 2026-10-21): 5277 "Brooks B33 (double sprung) - version 2" (1940-1950, source_ref 1, source_id 215A71A0-F1A3-4071-AF9D-EA75DF21F3BD, bare "England" description) into 5275 "Brooks B33 (double sprung)". It had no "version 1", the same dates and no bike_spec or COMPONENT_OVERRIDES references. 5276 (1970s version) kept.

## Brooks "Cycle Saddles" leaflet — 1957 (bulgier.net, data_source 283)

- `data_source` label "Brooks Cycle Saddles leaflet (1957)", country GB. Source:
  http://bulgier.net/pics/bike/Catalogs/Brooks/1957_cs.pdf (9-page PDF of one booklet). J. B. Brooks & Co.
  Ltd, Great Charles Street, Birmingham 3; printer code JBB/S/1957; same format as the 1959 leaflet (243).
  Prices pre-decimal. Also lists cycle bags (Millbrook ... Highbrook): no category, not ingested.
- Range: B17 Standard / Narrow / Flyer / Sprinter / Competition Standard / Swallow; B15 Standard / Narrow /
  Flyer / Swallow; B66 Champion; four-wire B10/2, B72 (+ B72L); three-coil B73 (+ B73L); two-coil B66
  (+ B66L); loop front B90/2, B90/3, B33, B33/1; hammock B12; juveniles J3, J4, J5, J6; mattress B22, B22L;
  juvenile mattress J9.
- vs 1959: no B17 Competition (Campagnolo model) yet; ladies B72L / B73L / B66L and juveniles J3 / J4 / J6
  still listed (gone by 1959).
- year_from 1959 -> 1957 (earlier move, 12 rows): 9033 B17 Swallow, 9035 B15 Flyer, 5308 B17 Champion Flyer,
  5306 B15 Champion (Narrow), 5307 B15 Swallow, 5318 B17 Competition Standard, 9036 B66 Champion, 9037 B33/1,
  9038 B12, 9039 B22, 9040 B22L, 9041 J9. No bike links.
- year_to -> 1957: 5286 B72L (was 1950, description now carries the 1957 size and weight), 8968 J3 Juvenile
  (was 1950; spec unchanged).
- New (4 rows, Saddles, no group): 9789 B66L and 9790 B73L (1950-1957; named in the June 1950 leaflet, specs
  from 1957), 9791 J4 Juvenile and 9792 J6 Juvenile (1957-1957).
- No change: the rest, whose years already span 1957 and whose specs match the 1959 text.

## Brooks "Saddle-Comfort" catalogue — c. 1938 (bulgier.net `1937_cy.pdf`, data_source 284)

The [verified 1938 spring-seat heights](#1938-spring-seat-heights--2026-11-28) supersede the earlier hold recorded in this section.

**Unverified heights removed, 2026-11-25:** With user approval, removed the unsupported 1938 height fractions from S25/NH 9812 (10¾ × 6¾ × 2⅞ to 10¾ × 6¾ inches) and S20/2 9814 (11 × 11 × 3⅜ to 11 × 11 inches). The 1937 values below do not establish the 1938 heights. Two guarded updates affected two rows; readback confirmed the descriptions, unchanged 1938 dates and source 284; rerun affected zero. To restore the former claims, verify the current descriptions before reinstating the old fractions. Seek a legible 1938 original before adding verified heights.

**Sharper-scan hunt, 2026-11-25:** Rechecked the public [Ebykr List 265 second edition](https://ebykr.com/library/brooks-1938-catalog-saddle-comfort-list-no-265-2nd-edition/), archive and model guide, the [Bike Catalogs Brooks index](https://www.bikecatalogs.com/brand/brooks), and the [IceniCAM document index](https://www.icenicam.org.uk/download/infolist.pdf), plus text and image searches for the two model codes. Ebykr states it holds the missing pages but the online selection still omits the spring-seat table and individual model descriptions; its 1938 S25/NH model-guide entry has no measurements. The 1939 Claud Butler catalogue names S25/NH as a fitment but gives no measurements. IceniCAM lists Brooks 1932 and 1965 catalogues, not an online 1938 copy; the Bike Catalogs index lists 1937 but no 1938 edition, and direct retrieval of its index was unavailable to the web tool. No sharper 1938 copy or independent transcription of printed pages 27–29 was found. Live readback still records 2⅞ in for 9812 and 3⅜ in for 9814; these are unverified 1938 fractions and are not confirmed by the 1937 dimensions. No database changes were made. Reopen on a new legible scan or accessible dated original.

**1938 scan availability, 2026-11-24:** The [Ebykr List 265 second-edition scan](https://ebykr.com/library/brooks-1938-catalog-saddle-comfort-list-no-265-2nd-edition/) identifies its copy as clearer but states that the remaining pages are held in its collection and are not reproduced; the published selection omits the spring-seat table and model pages. It therefore cannot settle the two 1938 height fractions. No database changes made; a scan of printed pages 27–29 remains needed.

**1937 spring-seat source comparison, 2026-11-24:** The maker's [1937 catalogue, printed p.13](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1937-brooks-catalog-plyflex-p209-and-suplex-s25-pp12-13-2095px.webp), lists S25/NH as 10¾ × 6¾ × 2¾ inches, 1 lb 13 oz; [p.24](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1937-brooks-catalog-suplex-s20-and-b66-champion-pp24-25-2095px.webp) lists S20/2 as 11 × 11 × 3¾ inches, 3 lb 14 oz. The same models and construction appear in the 1938 scan, but their listed weights differ (2 lb and 3 lb 12 oz). These earlier dimensions support checking the disputed 1938 fractions but do not independently establish unchanged 1938 dimensions. The 1938 source remains too blurred for a confident height reading; no database change was made.

**Remaining leather-table check, 2026-11-24:** Compared the remaining 1938-derived dimensions of B31 5274, Flyweight Narrow 9794, B11 9795, B32 9796, B90/1 9807, B35 9808 and B80 9811 with the printed [1938 catalogue](http://bulgier.net/pics/bike/Catalogs/Brooks/1937_cy.pdf), pages 4, 6, 9, 13, 20–23. They agree with the live descriptions; no changes were needed. Other descriptions spanning editions use later specifications: for example B17 Flyer 5308 agrees with the [1957 catalogue](http://bulgier.net/pics/bike/Catalogs/Brooks/1957_cs.pdf), PDF page 3, rather than the 1938 dimensions. A difference between editions alone is not a transcription error. The individual leather values corrected in earlier checks are recorded below. The two spring-seat height fractions remain unresolved because the 1938 scan is blurred; the [1933 catalogue](https://ebykr.com/library/brooks-1933-catalog-saddles-and-riding-kit-for-cyclists-and-motor-cyclists-list-no-168/) lists S20/2 as 11 × 11 × 3¾ inches but does not independently verify the 1938 dimension.

**Leather dimensions applied, 2026-11-24:** The maker's [catalogue](http://bulgier.net/pics/bike/Catalogs/Brooks/1937_cy.pdf), printed pages 8–9 (PDF page 6), lists B19 as 12½ × 6 × 2¾ inches, Champion Swallow as 11¼ × 6 × 3 inches, and sports B22 as 10½ × 6 × 2⅝ inches. Corrected 5272 B19 height from 2⅞, 9033's 1938 Champion Swallow length from 11½, and 9798 B22 length from 10¾. All retain source 284 and zero bike links; 9033 retains its separate later 11-inch dimension. The 11¼ reading supersedes the earlier 11½ transcription in the range notes below. Three guarded updates affected three rows; readback matched, rerun affected zero, and the quality report found zero errors. To restore, verify the current descriptions before replacing dimensions with the old values above. The remaining leather-table review is not complete.

**Spring-seat review, 2026-11-24:** Compared the six live spring-seat descriptions 9812–9817 with the maker's [catalogue](http://bulgier.net/pics/bike/Catalogs/Brooks/1937_cy.pdf), printed pages 27–29 (PDF pages 15–16). The stated weights and construction agree, as do the dimensions of S30/N (9813), S20/1H (9815), S20/1 (9816) and S30/1 (9817). S25/NH (9812) and S20/2 (9814) height fractions are too blurred in this scan to distinguish reliably from the live 2⅞ and 3⅜ inches; a sharper original is needed before correcting them. No database changes were made. The remaining leather-table review is separate.

**B6 and B23 corrections applied, 2026-11-24:** The [printed leather table, page 4](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1938-brooks-catalog-summarised-data-all-leather-saddles-pp4-5-3375px-scaled.webp), lists B6 as 10½ × 8½ × 3¾ inches and B23 as 12 × 8½ × 3¾ inches. Corrected descriptions 9809 and 9810 from widths of 8¼, and 9809 from height 3¼. Both remain 1938–1938, source 284, with no bike links. Two guarded updates affected two rows; readback matched, rerun affected zero rows, and the quality report found zero errors. To restore, verify the current descriptions first and replace those dimensions with the original values above. Other leather and spring-seat records remain to be checked; descriptions derived from later editions may legitimately differ.

**Patent seat pillar 9823, corrected 2026-11-24:** [Printed page 7](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1938-brooks-catalog-champion-flyweight-flyer-and-seat-pillar-pp6-7-3405px-scaled.webp) lists No. 5 as 1 5/64 inches or 1.072 inches. The fraction equals 1.078125 inches, so the printed decimal is inconsistent; 1 1/16 equals 1.0625 and is listed separately as No. 4. Corrected the description to preserve both conflicting No. 5 forms rather than treating 1 1/16 as the maximum. The guarded update affected one row, readback verified the 233-character description, unchanged dates and source 284, and zero bike links; rerun affected zero rows. The quality report found zero errors. Restore only if the current description still matches the corrected value. Original description: `Brooks Patent Seat Pillar, England. Seat pillar with a powerful grip on the saddle, lighter than the standard pattern, adjustable to a forward racing or normal position by turning it round; Nos. 1-5, 1in to 1 1/16in (1.072in), 9 or 12in long`.

**Weatherproof dimension check, 2026-11-24:** Visually compared the maker's [printed pages 34–35](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1938-brooks-catalog-weatherproof-plyflex-saddles-pp34-35-3391px-scaled.webp) with live descriptions 9818–9822. P205 and P205 Ladies, P208, P209, P207 and P211 dimensions and weights agree with the printed model descriptions; no DB changes are needed for these fields. This does not complete the separate spring-seat or remaining leather-table review.

**B18 Champion dimension correction applied, 2026-11-24:** The [List 265 second edition scan, printed page 4](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1938-brooks-catalog-summarised-data-all-leather-saddles-pp4-5-3375px-scaled.webp), lists B18 Champion and Champion L as 11 × 6¾ × 2 and 10¾ × 6¾ × 2 inches respectively, both 1 lb 10 oz. The fractions were checked on the scan: the page's web transcription renders the width as 6¼ and is not reliable for this small type. Corrected 9799 from 6⅝ to 6¾ for both; its previous 255-character ending was a complete weight phrase, so truncation was not established. The guarded update affected one row, readback verified the 208-character description, unchanged dates and source 284, and zero bike links; rerun affected zero rows. The quality report returned zero errors. Restore only if the description still matches the applied value. Original description: `Brooks B18 Champion / B18 Champion Ladies, England. Sports saddle shaped like the B17 Standard on a single-loop four-wire frame for long-distance touring, de luxe solid butt hide top, chamfered flaps; gents 11 x 6⅝ x 2in, ladies 10¾ x 6⅝ x 2in, 1 lb 10 oz`.

**1938 dimensions applied, 2026-11-24:** Compared the printed table on page 4 and the larger Flyweight text on [page 6](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1938-brooks-catalog-champion-flyweight-flyer-and-seat-pillar-pp6-7-3405px-scaled.webp) with source 284 records. Corrected 9793 Flyer width 5½ → 5¼; 9797 B5 height 2⅝ → 2¾; 9800 B75 gents width/height 8¼/3¼ → 8½/3½ and ladies length/width/height 9¼/8¼/3¼ → 9½/8½/3½; 9801 B2 gents height 3¼ → 3½ and ladies width 8¼ → 8½; 9802 B21 ladies width 8¼ → 8½; 9803–9806 ladies B18, B30, B3 and B20 length/width 9¾/8¼ → 9½/8½. Nine guarded updates affected nine rows; readback matched and confirmed source 284, lengths under 255 and zero bike links; rerun affected zero rows. Quality report found zero errors. Fractions are small and the web transcription has errors; use the printed scan. To restore, check the current description still matches the corrected values above before restoring the old text below.

- **9793:** `Brooks B17 Champion Flyweight Flyer, England. The lightest Brooks saddle: special lightweight materials, non-rigid wire frame, B17 Champion Flyer shape and size, de luxe solid butt hide top, chamfered flaps, polished; 11 x 5½ x 2⅝in, 1 lb 2 oz`
- **9797:** `Brooks B5, England. Popular sports saddle, good quality leather top, two-wire Champion-type frame; 10¾ x 6 x 2⅝in, 1 lb 7 oz, enamel`
- **9800:** `Brooks B75 / B75L, England. Three-coil roadster saddle for an upright position, three large fine-pitch coils, de luxe solid butt hide top, four-wire bracket; gents 10½ x 8¼ x 3¼in 2 lb 6 oz, ladies 9¼ x 8¼ x 3¼in 2 lb 5 oz; enamel or nickel`
- **9801:** `Brooks B2 / B2L, England. Three-coil saddle, good quality leather top, four-wire bracket; gents 10½ x 8½ x 3¼in 2 lb 2 oz, ladies 9¾ x 8¼ x 3¼in 2 lb 1 oz, enamel`
- **9802:** `Brooks B21 / B21L, England. Low-priced three-coil saddle on a four-wire frame, good quality leather top; gents 10½ x 8½ x 3¼in 2 lb 2 oz, ladies 9¾ x 8¼ x 3¼in 2 lb 1 oz, enamel`
- **9803:** `Brooks B18 / B18L (four-wire), England. Single-loop four-wire saddle for riders who do not race and want less spring than a three-coil, de luxe solid butt hide top; gents 10½ x 8½ x 2¼in 1 lb 11 oz, ladies 9¾ x 8¼ x 2in 1 lb 10 oz, enamel`
- **9804:** `Brooks B30 / B30L, England. Single-loop four-wire saddle, best quality leather top; gents 10½ x 8½ x 2¼in 1 lb 12 oz, ladies 9¾ x 8¼ x 2in 1 lb 8 oz, enamel`
- **9805:** `Brooks B3 / B3L, England. Single-loop four-wire saddle, good quality leather top; gents 10½ x 8½ x 2in 1 lb 9 oz, ladies 9¾ x 8¼ x 2in 1 lb 8 oz, enamel`
- **9806:** `Brooks B20 / B20L, England. Low-priced single-loop four-wire saddle, good quality leather top; gents 10½ x 8½ x 2in 1 lb 9 oz, ladies 9¾ x 8¼ x 2in 1 lb 8 oz, enamel`

- `data_source` label "Brooks Saddle-Comfort catalogue (1938)", country GB. Source:
  http://bulgier.net/pics/bike/Catalogs/Brooks/1937_cy.pdf (21-page PDF of a 36-page booklet, two printed pages
  per scan). J. B. Brooks & Co. Ltd, Criterion Works, Birmingham 3. The file name says 1937, but a customer letter
  on p. 7 is dated 25 February 1938 and pp. 32-33 tell the year-distance record that ended 31 December 1937, so
  it was printed in 1938 or later. Summary tables of all leather (p. 4), spring-seat (p. 27) and weatherproof
  (p. 33) saddles with weights, sizes, finishes and prices; the rest is essays and testimonials.
- Earliest Brooks catalogue in the log. Range: sports B17 Champion Standard / Narrow / Flyer / Sprinter, B17
  Champion Flyweight Flyer / Flyweight Narrow ("recently introduced"), Champion Swallow (patent), B19 Champion
  Narrow, B15 Champion, B11 Champion, B32, B5, B22 (sports), B18 Champion (+ Ladies), B66 Champion (+ Ladies);
  three-coil B75, B73, B31, B2, B21 (+ L each); four-wire B18, B72, B30, B3, B20 (+ L each); loop front B90/1 /
  2 / 3, B35, B33, B6, B23; hammock B80, B12; tension coil B130; juvenile J3, J4, J5; spring seat S25/NH, S30/N,
  S20/2, S20/1H, S20/1, S30/1; weatherproof Plyflex P205 (+ L), P208, P209, P207, P211; Patent Seat Pillar
  ("introduced"), Nos. 1-5.
- year_from moved earlier to 1938 (16 rows): 5285 B72, 5287 B73, 8967 B90/2, 5288 B90/3, 5313 B17 Sprinter,
  5305 B15 Champion, 8968 J3, 8969 J5, 5286 B72L, 9790 B73L (all 1950); 9791 J4, 9038 B12, 9036 B66 Champion,
  5308 B17 Champion Flyer, 9033 B17 Swallow (all 1957); 5275 B33 (1940). 9033 is a judgement: the 1938 "Champion
  Swallow" (11¼ x 6 x 3in, 1 lb 9 oz; corrected transcription above) is taken as the same saddle as the 1957 B17 Swallow; its description names both.
- NULL -> 1938-1938 with descriptions: 5269 B130, 5274 B31. Descriptions only: 5272 B19 Champion Narrow (years
  1923-1939 kept), 9036 B66 Champion (ladies' version noted).
- New (31 rows, ids 9793-9823, all 1938-1938, no group; ladies' variants share the gents' row): B17 Champion
  Flyweight Flyer, B17 Champion Flyweight Narrow, B11 Champion, B32, B5, "B22 (sports)", B18 Champion / B18
  Champion Ladies, B75 / B75L, B2 / B2L, B21 / B21L, "B18 / B18L (four-wire)", B30 / B30L, B3 / B3L, B20 /
  B20L, B90/1, B35, B6, B23, B80, S25/NH, S30/N, S20/2, S20/1H, S20/1, S30/1, P205 / P205L Plyflex, P208, P209,
  P207, P211 Plyflex (Saddles), Brooks Patent Seat Pillar (Seat Posts).
- Kept apart on purpose: the 1938 sports B22 is a different saddle from the 1957 mattress B22 (9039, not
  extended); the sports "B18 Champion" and the four-wire "B18" are two lines in the price table, so two rows;
  5271 B18 Messenger (later model), 5282 B66 / 9789 B66L (1938 lists only the B66 Champion Ladies), 5309 B17
  Champion Lightweight (1936, not the Flyweight), 5298 Release and 5299 S22/1 left alone.

### 1938 spring-seat heights — 2026-11-28

Extracted the embedded images directly from the [registered Brooks catalogue](http://bulgier.net/pics/bike/Catalogs/Brooks/1937_cy.pdf#page=15), source 284, and compared enlarged crops of the summary table on printed p. 27 (PDF p. 15) and the model entries on printed p. 28 (PDF p. 16). In both places the height fractions match the ¾ glyph in the S25/NH length and width. The table repeats 3¾ for all three S20/2 finishes and defines height as the distance from the centre of the clip bolt to the seat surface. These direct 1938 readings supersede the earlier hold and the discarded 2⅞ and 3⅜ figures. The 1937 catalogue agrees on the heights and gives different weights.

Applied and verified on 2026-11-28. Two guarded updates changed two descriptions. Live readback confirmed the dimensions below, 1938–1938 dates, source 284 and zero bike links on both rows. Replaying the SQL affected zero rows. The before and after mapping reports matched across 118 catalogues and 24,829 specs. The database quality reports matched with zero errors, and all 14 test suites passed. To reverse the description changes, verify the applied values before restoring the previous text.

| Component | Previous text | Applied text |
| --- | --- | --- |
| 9812 Brooks S25/NH | `10¾ x 6¾in` | `10¾ x 6¾ x 2¾in` |
| 9814 Brooks S20/2 | `11 x 11in` | `11 x 11 x 3¾in` |

## Brooks "The Finishing Touch for Every Bicycle" brochure, "A Sturmey Archer Product" — c. 1991-95 (seller photos, data_source 345)

- `data_source` label "Brooks The Finishing Touch for Every Bicycle brochure (c. 1991-95)", country GB. Source: 3
  seller photos (BikeRecyclery.com listing, 1200 x 800 webp, in ~/Downloads/brooks): cover, centre spread (17
  models photographed with captions), back page "Technical Specifications" (type, breadth x length, top colour,
  frame / finish, BZL article numbers). Undated: "making saddles by hand for more than 125 years" (Brooks 1866 ->
  1991+), Sturmey-Archer Ltd Nottingham tel 0602- (became 0115 in April 1995), Sturmey-Archer (Europa) B.V.
  Amsterdam. year_to extensions use 1991, the earliest year the print date allows. Article numbers are small
  print at 1200 px; a digit may be misread.
- Range: B17 Standard (BZL 211); Professional (220 / 323); Professional 'S' (313 / 314 / 310); Team Professional
  (232 / 324 / 312); Colt (304 / 303 / 311); Swift, titanium (360 / 361); Conquest (336-338 / 353); Countess
  (354-357); B66 Universal (281 / 306); B66 S Universal (293 / 307); B66 Champion (305 / 236); B66 S Champion
  (329 / 330); B72 (291); B73 (271); B33 (256); B90/3 (252); B130 (347).
- Changed (source_ref -> 345, descriptions with size / colours / BZL numbers): year_to -> 1991 on 5315 B17 Champion
  Standard (1984; the brochure's "B17 Standard"), 5296 Professional S (1990), 5290 Colt (1979), 5292 Conquest
  (1990), 5289 Countess (1990), 5282 B66 (1976; the "B66 Universal"), 9036 B66 Champion (1959), 5285 B72 (1981),
  5287 B73 (1959), 5276 B33 1970s version (1970), 5288 B90/3 (1959), 5269 B130 (1938). Dated 1991-1991 (were
  undated): 5302 Swift (Ti Rail), 5283 B66S. 5303 Team Professional description only (years 1970-2000 kept).
  Retitled: 5289 "Brooks Brooks Countess" -> "Brooks Countess" (search_text too).
- Added: 10057 Brooks Professional (1981-1991; normal rivets, 160 x 260; the 1981 Bikecology sheet, data_source
  227, already separates Professional normal rivets from Professional Select large rivets), 10058 Brooks B66 S
  Champion (1991).
- Bike links: generator overrides 'brooks professional' and 'brooks professional leather' ranged (to 1980 -> 5303,
  from 1981 -> 10057); specs 9329 (1981 Raleigh Competition GS) and 18260 (1989 Raleigh Randonneur) relinked
  5303 -> 10057. 9347 (1981 Raleigh Professional "large head rivets") stays on 5303.
- Judgement / unresolved: 1938 / 1959 -> 1991 jumps assume continuous production (B73, B90/3, B66 Champion, B130;
  the 1991 B130 "double compression springs" may be a reissue of the 1938 girder saddle); B33 extended on 5276 (1970s
  version) not 5275 (1938-59); 5301 Swift (Steel Rail) not in the brochure, left undated; the 1970s "Brooks
  Professional" on Raleighs stays on 5303 Team Professional (Holdsworth 1975 "B17 Professional" has large rivets).

## Holdsworthy 1964–65 saddle listings (2026-12-20)

**5318** B17 Competition Standard now ends in 1967: the dealer’s B17 Competition entry is unchanged from 1959 to 1967–68, which settles the 1967–68 choice between 5317 and 5318. **5313** Sprinter and **9034** Competition (Campagnolo model) end in 1964. B17 Professional is first listed in 1964–65 and stays held between 5303, 10057 and 5297. Evidence and validation: [Holdsworthy 1964–65 reconciliation](cross-catalog-notes.md#holdsworth-bike-riders-aids-196465-head-fittings-to-tyres--applied-and-validated-2026-12-20).
