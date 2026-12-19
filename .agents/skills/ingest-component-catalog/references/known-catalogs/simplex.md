# Simplex catalogs processed so far

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated title and `France` prefix from 238 descriptions under brand 177.

- **Catalogue text kept verbatim, closing full stop added where missing:** 89 rows that read `Title, France. Text`.
- **Text joined to the prefix by a comma:** 87 rows that read `Title, France, text`. The text is unchanged apart from a capital on its first word and a closing full stop.
- **Leading weight moved behind the text:** 2573, 2574, 2577, 2586, 4564, 4569, 4632, 4633, 4655, 6197, 6234, 7279, 7280. The weight states its basis as in the earlier batches: `measured`, `average measured`, `(specified)`, or `also recorded` where the text already gives a catalogue weight.
- **Weight-only rows:** 1296, 1297, 2566, 2572, 2584, 4572, 4576, 4577, 4579, 4580, 4581, 4604, 4605, 4611, 4613, 4634, 4636, 4640, 4642, 4643, 4648, 5900, 5902, 6200, 6201, 6203, 6204, 6207, 6210, 6211, 6217, 6218, 6219, 6222, 6223, 6224, 6225, 6226, 6228, 6229, 6238, 6681. Each weight states its VeloBase basis where one was given.
- **Reworded by hand:** 2554 `155.9 g (specified), 1953 spec.` · 2587 `Super LJ, AV.326. Parallelogram front derailleur, forged anodised alloy body and links, 28/28.6mm hinged clip, double or triple, 20t inter-ring, 45t min big ring, gold or adjustable-spread cages, 115-120g. Peugeot to 1976.` · 4570 `240 g (specified), 270 g in GT version. T/SP 11402, GT/SP 11403 (270g, 38t, max 32t), hanger plate 5122/150.` · 4652 `Merged with SLJ5500 (version 1), 1979-1984. 219 g.` · 4654 `GT/SP 208g, 39t capacity, max sprocket 36t.` · 4657 `T/P 282g, 30t capacity, max sprocket 30t, P only.` · 6196 `84 g measured, without bolt.`

The 53 bare `Title, France` placeholders under brand 177 were left for catalogue text.

**4583 retitled on user decision, 2026-12-05.** `Simplex Prestige (variant version of AR637P/NI)` → `Simplex Prestige (AR 637 P / AR 637 NI)`. The c. 1971 catalogue (source 186, pp. 4–5) prints rear AR 637 P for standard fork ends and AR 637 NI for a gear hanger under `Prestige`. The user chose this form over `Simplex AR 637 P / AR 637 NI, Prestige` so that the eBay search text stays `Simplex Prestige`. The guarded update changed one row and 0 on replay. Search text, years, source and all 32 bike links are unchanged, and the row is still reached by the `simplex prestige` and `simplex prestige 10 speed` overrides, whose comments now carry the new title. App search for `Simplex Prestige` and for `637` returns the row. The quality report shows the same date-conflict finding for spec 7291 under the new title. To reverse, guard on the new title and restore the old one.

One guarded SQL file covered Michelin, Maillard, Stronglight and Simplex, with each update keyed to the exact old description. Readback against the pre-change snapshot matched all 238 rows for this brand, and replay changed 0. The longest description is 231 characters. 48 of the rows carry bike links. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after, apart from the 4583 title above. The grouped, near and parenthetical duplicate reports for the brand were unchanged. The quality report kept zero errors; its only change was the cleared 255-character flag on Stronglight 3112. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals. All 14 tests passed.

Previous descriptions for restoration:

- **1296** `Simplex Competition (double, alloy), France, 235 grams (Spec)`
- **1297** `Simplex Competition (double, steel), France, 413.45 grams (avg)`
- **1298** `Simplex Touriste, France. 5-pin steel double chainwheel, 1/2 x 3/32in: outers 44-50T, inners 28-40T.`
- **2549** `Simplex SJ A302, France. Double front derailleur for the Vallée set, 14t, ref 10539, 125g (1989); velobase 120g (Spec).`
- **2554** `Simplex Competition (LE SIMPLEX Bte SGDG; stop knob on upper shaft; metal top knob), France, 155.9 grams (Spec), 1953 spec`
- **2564** `Simplex LJ A100, France. Parallelogram front derailleur, Delrin body, anodised alloy links, 28/28.6mm hinged clip, double or triple, 14t inter-ring, 42t min big ring, adjustable-spread cage option, 116g`
- **2565** `Simplex LJ A200, France. Parallelogram front derailleur, Delrin body, chromed steel links and cage, 28/28.6mm hinged clip, double or triple, 14t inter-ring, 42t min big ring, 137g`
- **2566** `Simplex LJ A200 Criterium (CPSC version), France, 139 grams`
- **2572** `Simplex Randonneur 22D (later version; straight lever), France, 157 grams (Spec)`
- **2573** `Simplex SJ A102, France, 115 grams (avg), light alloy housing/clip, double/triple, 14t inter-ring, clamp-on 28-28.6mm`
- **2574** `Simplex SJ A103, France, 126 grams (Spec), light alloy housing/clip, double/triple, 24t inter-ring, clamp-on 28-28.6mm`
- **2575** `Simplex SJ A222, France. Double front derailleur, 14t, for brazed tunnel 4123 on 28/28.6mm tube, bare cable only; CX aero option (adapter 4580, boss 4587). 108g (Sep 1981, 1982), 126g (1984).`
- **2576** `Simplex SJ A223, France. Triple version of SJ A222, 24t, for brazed tunnel 4123 on 28/28.6mm tube, CX option (shim 4580). 119g (Sep 1981, 1982, 1984); velobase 126g.`
- **2577** `Simplex SX A22, France, 118 grams (Actual), Delrin housing, steel clip, double/triple, 14t inter-ring, clamp-on 28-28.6mm`
- **2578** `Simplex SX A32, France. Double front derailleur, Delrin and steel, 14t, clamp 25.4/28/28.6mm, with or without outer casing, 117g (1984); velobase 123g. 1989 refs: 10500 standard, 10503 black, 10517 grey, 10502 white. Variants: white. Peugeot from 1983.`
- **2580** `Simplex SX A52, France. Push-rod front derailleur, chromed LUXE finish, Delrin housing, hinged clip 25.4/28/28.6mm, double/triple, 14t inter-ring (46t min), large-capacity cage option 24t (50t min), braze-on tunnel 4123; 130g, 131g (Spec)`
- **2582** `Simplex Alpha, France. Dated from the 1989 Peugeot Touraine fitment only (no Alpha front in the 1989 Simplex catalogue).`
- **2583** `Simplex Prestige Criterium AV 223, France. AV 223 double ring and AV 323 triple ring front changers for 28mm tubes (clamp housing C 252, brazed-on C 253); screw 1928 replaced by 24 converts a 223 into a 323. 144 grams (Actual)`
- **2584** `Simplex Prestige Senior AV 223, France, 121 grams (Spec)`
- **2585** `Simplex SA02, Serie SA, France. Push-rod (va-et-vient) front derailleur, Delrin housing, zamak clip, chromed steel cage, 25.4/28/28.6mm; 14t inter-ring (46t min big ring), large-capacity cage option 24t (50t min); 142g, 143.5g (avg). Peugeot to 1982.`
- **2586** `Simplex SA12, Serie SA, France, 144 grams (Spec), Delrin housing, zamak clip, double only, 14t inter-ring, horizontal twin-adjust. Peugeot fitment to 1982.`
- **2587** `Simplex SLJ A500 (Super LJ, AV.326), France. Parallelogram front derailleur, forged anodised alloy body and links, 28/28.6mm hinged clip, double or triple, 20t inter-ring, 45t min big ring, gold or adjustable-spread cages, 115-120g. Peugeot to 1976.`
- **4550** `Simplex (like Cyclo; chainstay mount), France, "Le Simplex Type Route" 1928-35 pricing: 2-speed 87fr, 3-speed 110fr, 4-speed 120fr (complete with freewheel); 3 fixation options: axle-mount, braze-on frame, clamp-on collar`
- **4551** `Simplex (like Cyclo; hanger mount), France, "Le Simplex Type Route" 1928-35 pricing: 2-speed 87fr, 3-speed 110fr, 4-speed 120fr (complete with freewheel); 3 fixation options: axle-mount, braze-on frame, clamp-on collar`
- **4558** `Simplex Selection Standard (Super Simplex Competition), France, "Super-Simplex": parallelogram-arm fork separated from tendeur (tensioner), adjustable arm travel, ratchet anti-return`
- **4561** `Simplex Alpha T, France. Rear derailleur, 30t, max sprocket 24 or 28t (screw J), indexed 5-6 or non-indexed 3-7, 240g (1989), 242g measured. Refs T/P 10071, T/SP 10074; white 10073/10076, black 10072/10075. Alpha T/P on 1987 Peugeot bikes.`
- **4564** `Simplex SX Vallee T, France, 270 grams (Spec), SX Vallée T/SP 10111, 271g, 28t, max 28t, patented cable routing, indexed 5-7`
- **4565** `Simplex SX Foret GT, France. Slant-parallelogram rear derailleur, patented cable routing, anti-wear coating, indexed 5-7, GT/SP ref 10116, 40t capacity, max sprocket 34t, 313g (1989).`
- **4569** `Simplex Fun Bike SX GT, France, 317 grams (Spec), GT/SP 10117, 313g, 40t, max 34t, Teflon-coated, internal pivot fixing`
- **4570** `Simplex S002 T, France, 240 grams (Spec), 270 g in GT version, T/SP 11402, GT/SP 11403 (270g, 38t, max 32t), hanger plate 5122/150`
- **4572** `Simplex S007 T, France, 257 grams (Spec)`
- **4575** `Simplex AR 306, Prestige Cadet, France. Rear derailleur for children's bikes: 6T capacity, 2-3 speeds, 1/8in chain, fits all standard dropouts. Right control 2335 C (28mm clamp) or 2540 C (brazed-on), cable 2334 (117cm), sheath 594 (107cm)`
- **4576** `Simplex Prestige Promotion, France, 158 grams (Spec)`
- **4577** `Simplex Prestige Criterium (earlier version), France, 152 grams (Spec)`
- **4578** `Simplex AR 532, Prestige Criterium (later version), France. Extra-light Criterium version of the AR 532 P (normal dropouts) and N (special dropouts): 32T capacity, 2-5 speeds, 3/32in or 1/8in chain. 155g`
- **4579** `Simplex Raidexport 32 (version 1), France, 260 grams (avg)`
- **4580** `Simplex Raidexport 32 (version 2), France, 240 grams`
- **4581** `Simplex Raidexport 32 (version 3), France, 263 grams (Spec)`
- **4583** `Simplex Prestige (variant version of AR637P/NI), France. AR 637 P fits standard fork ends, AR 637 NI every fork end with a gear hanger; 37T capacity (Holdsworthy 1976: 32T range, double-tension springs), 3-6 speed; levers 2950-2954. 246 g (Actual)`
- **4599** `Simplex LJ2000 GT, France. Long-cage rear derailleur with offset upper body for short-chainstay frames, black anodised alloy, SP direct mount (Braun relay 3898 option), 14-36, 36x54, 40t, 298g; 280g (Actual)`
- **4600** `Simplex LJ1000 T, France. Rear derailleur, T/SP, 30t capacity, max sprocket 30t. 257g (1975), 245g (1978, one figure for CP and T), 255g (1981).`
- **4601** `Simplex LJ2000 T, France. Rear derailleur with offset (deporte) upper body for short-chainstay frames, black anodised alloy, chain guide, SP direct mount (Braun relay 3898 option), 14-30, 32t (26t / 14-24 with guide), 290g; 279g`
- **4602** `Simplex LJ4000 CP (version 1), France. Lightweight Delrin rear derailleur, anodised alloy cage, chain guide, SP direct mount (Braun relay 1645L option), 14-26, 28t capacity (26t / 14-24 with guide), 173g; 173.5g (avg)`
- **4603** `Simplex LJ4000 CP (version 2), France. Delrin and light alloy rear derailleur, CP/SP, 26t capacity, max sprocket 30t (1984). 177g (1978, one figure for CP and T), 170g (Sep 1981, 1984); velobase 183g (Spec).`
- **4604** `Simplex LJ4000 CP (version 3), France, 181 grams (Spec)`
- **4605** `Simplex LJ4000 T (version 3), France, 184 grams (Spec)`
- **4610** `Simplex S005, Composit, France. Delrin rear derailleur for small-wheel cycles, Braun hanger via relay 2645 (9.5/10mm axle; 2645E for 8mm), 3-6 speed, 14-32 freewheel, 18t total capacity, 255g`
- **4611** `Simplex S007 GT, France, 268 grams (Spec)`
- **4613** `Simplex Selection Professionnel, France, 257 grams`
- **4614** `Simplex SJ810 GT, France. Long-cage rear derailleur, 39t capacity, max sprocket 36t. GT/P 330g (1978), 332g (1981); GT/SP 296g (1981, printed as GT/P in 1984); 328.5g avg measured.`
- **4615** `Simplex S0, France. Entry rear derailleur. 1978: S0/P 243g, 25t. 1979: S0/P (8mm axle option), S0/SP. Jan 1981: S0/P 246g, 26t, max 28t; S0/SP 216g; S0 E/P 246g, 15t, max 24t. Sep 1981: S0/P 250g, 28t.`
- **4616** `Simplex S061 T, France. Double-sprung rear derailleur, 30t capacity, max sprocket 30t, 3-6 speed. T/P 287g (Sep 1981, 1982, 1984), T/SP 251g (Sep 1981).`
- **4617** `Simplex SX810 T, France. Rear derailleur, Delrin/alloy cage, 30t capacity, max sprocket 30t. T/P 302g (1981); T/SP (no claw, for frames with a derailleur hanger) 266g (1981), matching velobase 266g (Spec).`
- **4618** `Simplex SX100 GT, France. Delrin long-cage rear derailleur, Braun hanger via relay 3887 (SP direct-mount option), 3-6 speed, 14-36 freewheel, 36x54, 40t total capacity, 299g`
- **4619** `Simplex SX200 T, France. Delrin rear derailleur, polished alloy outer link with decorative plate, chain guide, Braun relay 3887 (SP option), 14-30, 30t total capacity, 278g`
- **4620** `Simplex SX410 GT, France. Long-cage rear derailleur, 39t capacity, max sprocket 36t. GT/P 336g (Sep 1981, 1984), GT/SP 300g (Sep 1981).`
- **4621** `Simplex SX410 T, France. Rear derailleur, 30t capacity, max sprocket 30t. T/P 311g (1978), 315g (1981); T/SP 279g (Sep 1981, printed as T/P in 1984).`
- **4622** `Simplex SX440 GT, France. Long-cage rear derailleur, alloy and steel, friction; 75 mm pulley centres; 287g measured. Early samples Z2 inside outer plate, later SIMPLEX outer (VeloBase v1-v3 merged). Peugeot GT/SP fitment 1986-89.`
- **4625** `Simplex SX440 T, France. Short-cage rear derailleur, inline parallelogram, top normal, alloy and steel, max sprocket 28t, friction; 240-257g measured, 260g spec. Also all-white (city group with CLB, Nervar, Lyotard). VeloBase v1/v3 merged.`
- **4629** `Simplex SX610 GT, France. Long-cage rear derailleur, 38t capacity, max sprocket 34t (36t in 1984). GT/P 332g (Sep 1981, 1982, 1984), GT/SP 296g (Sep 1981).`
- **4631** `Simplex SX610 T, France. Rear derailleur, 28t capacity, max sprocket 28t. T/P 311g (Sep 1981, 1982), T/SP 275g (Sep 1981, printed as T/P in 1984).`
- **4632** `Simplex SX630 GT, France, 297 grams (Spec), SX 630 GT/SPMB (Mountain Bike range), 300g, light alloy, 38t capacity, max sprocket 34t`
- **4633** `Simplex SX630 T, France, 246 grams (avg), T/SP 217g, all light alloy, 28t capacity, max sprocket 28t`
- **4634** `Simplex Tour de France (3 point star badge on pivot, SIMPLEX JUY Bte SGDG, plastic pulleys), France, 224 grams (Spec)`
- **4636** `Simplex Tour de France (made in Germany), France, 223 grams (Actual)`
- **4640** `Simplex Tour de France (SIMPLEX MADE IN FRANCE, steel pulleys), France, 227 grams (Spec)`
- **4642** `Simplex Tour de France (wreath badge, SIMPLEX JUY Bte SGDG; plastic pulleys), France, 215 grams (Actual)`
- **4643** `Simplex Tour de France (wreath badge, SIMPLEX, plastic pulleys), France, 368.5 grams (Spec)`
- **4644** `Simplex Criterium, France. Prestige Criterium rear derailleur, grand luxe, for special dropouts (relay 2546 for standard ones): AR 537 NI in 1965 with 37T capacity, 3-5 speeds, 3/32in or 1/8in chain; AR 637 NI later`
- **4645** `Simplex AR 637 NI, Criterium, France. Rear derailleur, professional racing series, 37-tooth capacity, for 3 to 6-speed freewheels and 3/32in or 1/8in chains, fits every fork end with a gear hanger; sold with clip-on levers 3005 / 3006 / 3007.`
- **4646** `Simplex LJ1000 CP, France. Rear derailleur, CP/SP, 26t capacity, max sprocket 24t; won the 1975 Tour de France. 253g (1975), 245g (1978, one figure for CP and T), 240g (1981); 237g measured.`
- **4647** `Simplex S001 T, Prestige, France. Rear derailleur, 30t capacity, max sprocket 30t. T/P 272g (1978, 1981), T/SP 236g for frames with a hanger (1981); 268g measured. Peugeot fitment to 1989 (1988 PH 8 SL / PH 18 SL / PH 50 S, 1989 Dauphine).`
- **4648** `Simplex Selematic 5, France, 525 grams (Actual)`
- **4650** `Simplex SLJ5000, France. Forged anodised alloy rear derailleur, SP direct mount (Braun relay 1645PL option), silver or gold; CP/SP 26t/24t, T/SP 30t/30t, GT/SP 39t/36t (1975 GT: 40t). CP 231g, T 235g, GT 238g (1975); 230g (1978)`
- **4652** `Simplex SLJ5500 GT, France, 219 grams, merged with SLJ5500 (version 1), 1979-1984, 219 grams`
- **4653** `Simplex SLJ6000 T, France. Super LJ for short-chainstay frames, offset upper body, anodised alloy, chain guide, 3-7 speed, 32t capacity / 14-30 (26t / 14-24 with chain guide); 241g (1975), T/SP 238g`
- **4654** `Simplex SLJ6600 GT, France, 208 grams, GT/SP 208g, 39t capacity, max sprocket 36t`
- **4655** `Simplex SLJ6600 T, France, 204 grams, T/SP 195g, 22t capacity, max sprocket 24t. Peugeot fitment to 1988 (PY 10 FC 1985, 1986, 1988).`
- **4656** `Simplex SX300 T, France. Delrin rear derailleur, chromed LUXE finish, chain guide, Braun relay 3887 or SP direct mount, 14-30, 30t total capacity, 292g with hanger; 279g (Actual) direct-mount`
- **4657** `Simplex SX100 T, France, 282 grams, T/P 282g, 30t capacity, max sprocket 30t, P only`
- **4658** `Simplex SX110 T, France. Rear derailleur, 30t capacity, max sprocket 30t. T/P (integral claw, standard dropouts) 282g (1978), 283g measured; T/SP (no claw, for frames with a hanger) 246g (Sep 1981), approx. 248g measured.`
- **4659** `Simplex SX2, France. Economy rear derailleur, Delrin pivot housings, all-black or all-white, 32t capacity, max sprocket 30t, 205g; matching model 32 front. 174g measured.`
- **4660** `Simplex SX500 CP, France. Lightweight Delrin rear derailleur, anodised alloy cage, chain guide, SP direct mount (Braun relay 1645L option), 14-26, 28t capacity (26t / 14-24 with guide), 176g; 163g (Actual) without chain guide`
- **5900** `Simplex (black & gold badge) variation 1, France, 337 grams (Actual)`
- **5901** `Simplex SX 1500, France. Dural fluted seat post, 200mm, 26-27.2mm; 280g (1981), 283g (1984) in 26.6mm; velobase 268g.`
- **5902** `Simplex (blue label), SLJ, France, 244 grams (Spec)`
- **5904** `Simplex SLJ6164, France. All dural fluted seat post, 230mm, 25-27.2mm, 291g in 26mm (1984, 1989); 296g measured. Successor to SLJ4164.`
- **6196** `Simplex (large plastic finger pads with cross-hatching), France, 84 grams (Actual), without bolt`
- **6197** `Simplex single, France, 46.5 grams (avg). Variants: J. SIMPLEX on washer; SIMPLEX D on washer.`
- **6200** `Simplex double (both levers on right), France, 70 grams (Spec)`
- **6201** `Simplex double (both levers on right), France, 80 grams (Spec)`
- **6203** `Simplex Cadet, France, 30 grams (Spec)`
- **6204** `Simplex Cross Commande (friction), France, 82 grams`
- **6207** `Simplex Click Shift Lever, France, 306 grams (Spec)`
- **6209** `Simplex S3448, France. Delrin twin down-tube levers with square finger pads, clip 28/28.6mm (S3449 for 25.4mm), 71g (1984).`
- **6210** `Simplex SJ (1st type), France, 71 grams (Spec)`
- **6211** `Simplex SJ (3rd type), France, 65 grams (Spec)`
- **6212** `Simplex SJ6311, France. Twin down-tube levers, clip 28-28.6mm, adjustable friction, 105.5g (1984); painted Zamac and steel (1984), chromed Zamac, ref 11353 (1989).`
- **6216** `Simplex SXP 4506, France. Twin stem levers, clip 22mm (SXP 4504 for 20.7mm, 4505 for 21.2mm), 89g (1982), 86g (1984).`
- **6217** `Simplex SXP (white), France, 70 grams`
- **6218** `Simplex SXP-L (stem mount), France, 154 grams (Actual)`
- **6219** `Simplex Alpha, France, 72 grams (Actual)`
- **6222** `Simplex Criterium (2nd type with S wing logo and cable housing adjusters), France, 77 grams (Spec)`
- **6223** `Simplex Criterium (3rd type with SIMPLEX wing logo), France, 70 grams (Spec)`
- **6224** `Simplex Criterium (5th type with S logo), France, 104 grams (Spec)`
- **6225** `Simplex Prestige (1st type, single), France, 31 grams (Spec)`
- **6226** `Simplex Prestige (3rd type, stem mount), France, 62 grams (Spec)`
- **6227** `Simplex Prestige (3rd type, single), France. 2335 right control (cable 2334 1.17m, sheath 594) and 2336 left control (cable 2338 0.70m, sheath 1786), 28mm clamp; Type, Luxe and Critérium versions. 36 grams (Spec)`
- **6228** `Simplex Prestige (5th type with cable housing stop), France, 80 grams (Spec)`
- **6229** `Simplex Prestige (6th type with cable housing adjusters), France, 82 grams (Spec)`
- **6231** `Simplex MB2600, France. Mountain Bike thumb lever RH (MB2601 LH), painted Zamac, ratchet friction, bar clamp 22-23.8mm, 90g each (1984).`
- **6234** `Simplex SLJ (1st type, double), France, 94 grams (Spec). Silver or gold anodised.`
- **6238** `Simplex SLJ (3rd type, S logo on band), France, 71.67 grams (avg)`
- **6239** `Simplex SLJ5057, France. Forged alloy retrofriction twin down-tube levers, clip 28/28.6mm, 88g (1984).`
- **6240** `Simplex SLJ5057 (black anodized), France. Forged alloy retrofriction twin down-tube levers, clip 28/28.6mm (SLJ5047 for 25.4mm), 88g (Sep 1981, 1982).`
- **6681** `Simplex Guidonstop, France, 496.1 grams (Spec)`
- **7263** `Simplex SLJ A422, France. Double front derailleur, 14t, for brazed tunnel 4123 on 28/28.6mm tube; CX aero option (adapter 4580, boss 4587). 108g (Sep 1981, 1982, 1984). Peugeot fitment to 1986 (PRO 10).`
- **7264** `Simplex SLJ A423, France. Triple version of SLJ A422, 24t, for brazed tunnel 4123 on 28/28.6mm tube, CX option (shim 4580). 119g (Sep 1981, 1982).`
- **7266** `Simplex SXP 4557/4558, France, stem mount with ATAX lever supports, Delrin lever, simple friction, adjustable cable-housing stop (pair: 4557 left, 4558 right)`
- **7267** `Simplex SXP 4555/4556, France, stem mount with ATAX lever supports, Delrin lever, simple friction, non-adjustable cable-housing stop (pair: 4555 left, 4556 right)`
- **7268** `Simplex SXP L 4543/4542, France, stem mount with ATAX lever supports, light-alloy dressed lever, simple friction, non-adjustable cable-housing stop (pair: 4543 left, 4542 right)`
- **7269** `Simplex SXP 4541/4540, France, stem mount with ATAX lever supports, light-alloy lever, simple friction, non-adjustable cable-housing stop (pair: 4541 left, 4540 right)`
- **7277** `Simplex SLJ6000 GT, France. Super LJ for short-chainstay frames, offset upper body, long anodised alloy cage, 39t capacity (1975: 40t), 3-7 speed, max sprocket 36t; 244g (1975), GT/SP 250g`
- **7278** `Simplex LJ4000 T (version 2), France. Delrin and light alloy rear derailleur, Delrin cage, T/SP, 30t capacity, max sprocket 30t, 3-7 speed. 177g (1978, one figure for CP and T), 179g (1981).`
- **7279** `Simplex SX A23, France, 130 grams, Delrin housing, steel clip, double/triple, 24t inter-ring, clamp-on 28-28.6mm`
- **7280** `Simplex SX A53, France, 142 grams, Delrin housing, steel clip, double/triple, 24t inter-ring, braze-on tunnel 4123 only`
- **7282** `Simplex SLJ A503, France. Triple front derailleur (aka Super LJ 503), anodised light alloy housing and clip, silver or gold, 24t, clamp 28-28.6mm, 122.5g`
- **7284** `Simplex SLJ A523, France. Triple front derailleur (aka Super LJ 523), anodised light alloy, silver or gold, 24t, bare cable only; brazed tunnel 4123 (1978-81), clamp 28-28.6mm (1984). 125g in all catalogues.`
- **7285** `Simplex S3950, France, RH, clip fixing down tube 28/28.6mm (also 3953 for 25.4mm tube, 2953/2953G braze-on boss 599 RH/LH), Zytel lever, steel clip, adjustable friction, 47g`
- **7286** `Simplex S3951, France, LH, twin clip fixing down tube 28/28.6mm (also 3955 for 25.4mm tube), Zytel lever, steel clip, adjustable friction, 51g`
- **7287** `Simplex S3952, France, twin lever, clip fixing down tube 28/28.6mm (also 3954 for 25.4mm tube), Zytel lever, steel clip, adjustable friction, 80g; numbered 3962 (28/28.6mm) in 1975`
- **7288** `Simplex S2954, France, LH lever, down tube, perforated clip, for frame with R/H lever boss already brazed-on, Zytel lever, adjustable friction, 44g`
- **7289** `Simplex SP3510, France, RH lever, clip fixing to stem 22mm (also 3956 for 20.7mm, 3957 for 21.2mm), Zytel lever, adjustable friction, sold as S 3956 (20.7) / S 3957 (21.2) / S 3510 (22), Delrin, 48g`
- **7290** `Simplex SP3511, France, twin levers, clip fixing to stem 22mm (also 3958 for 20.7mm, 3959 for 21.2mm (Jan 1981 poster misprint 3599)), Zytel lever, adjustable friction, sold as S 3958 (20.7) / S 3959 (21.2) / S 3511 (22), Delrin, 82g`
- **7291** `Simplex SJ6010, France, RH, clip fixing down tube 28/28.6mm (also 6015 for 25.4mm tube), light alloy lever, 40g, adjustable friction`
- **7292** `Simplex SJ6011, France, twin lever, clip fixing down tube 28/28.6mm (also 6016 for 25.4mm tube), light alloy lever, 65g, adjustable friction`
- **7293** `Simplex SJ6013, France, braze-on boss 599 (french frames) RH (also 6014 LH; boss 4294 italian frames: 6020 RH, 6021 LH), light alloy lever, 23g, adjustable friction`
- **7294** `Simplex LJ4010, France, RH, clip fixing down tube 28/28.6mm (also 4013 for 25.4mm tube), Delrin lever, 51g, retrofriction`
- **7295** `Simplex LJ4012, France, twin lever, clip fixing down tube 28/28.6mm (also 4014 for 25.4mm tube), Delrin lever, 88g, retrofriction. A later Simplex catalogue gives 89g. VeloBase dates it 1975-83.`
- **7296** `Simplex LJ4084, France, braze-on boss 599 (french frames) RH (also 4085 LH; boss 4294 italian frames: 4411 RH, 4412 LH), Delrin lever, 35g, retrofriction`
- **7297** `Simplex SLJ5005, France, RH, clip fixing down tube 28/28.6mm (also 3939 for 25.4mm tube), forged light alloy anodized lever, 54g, retrofriction; the 2nd-type SLJ lever with a nub on the bottom of the barrel, 55g (Spec).`
- **7298** `Simplex SLJ5007, France, twin lever, clip fixing down tube 28/28.6mm (also 3940 for 25.4mm tube), forged light alloy anodized lever, 94g, retrofriction; the 2nd-type SLJ lever with a nub on the bottom of the barrel, silver or gold, 95g (Spec).`
- **7299** `Simplex SLJ5008, France, braze-on boss 599 (french frames) RH (also 5009 LH; boss 4294 italian frames: 5025 RH, 5026 LH), forged light alloy anodized lever, 38g, retrofriction`
- **7300** `Simplex SXP 4189, France, RH lever, stem fitting 20.7-22mm, light alloy lever, Delrin housing, adjustable friction, without click`
- **7301** `Simplex SXP 4190, France, twin lever, stem fitting 20.7-22mm, light alloy lever, Delrin housing, adjustable friction, without click`
- **7302** `Simplex SXP-L 4191, France, RH lever, stem fitting 20.7-22mm, light alloy lever, Delrin housing, adjustable friction with clicking, luxe`
- **7303** `Simplex SXP-L 4192, France, twin lever, stem fitting 20.7-22mm, light alloy lever, Delrin housing, adjustable friction with clicking, luxe`
- **7304** `Simplex SLJ2615, France, handlebar control lever (Cross-Commande), RH fitting (also 2615G LH), light alloy, retrofriction, supplied with 3637L demultiplicator relay w/ LH tunnel, 82g each; 154g (Spec) pair`
- **7305** `Simplex SLJ4164, France. All dural fluted anodised seat post, silver or gold, 25.5-27.2mm. 188mm, 193g (1978); 190mm, 196g in 26.6mm (1981); SLJ4164A 240mm. 1979 shafts 4163 195mm / 4163A 247mm.`
- **7306** `Simplex DP210, France. Steel double chainwheel, 3 arms, detachable, 3/32in chain, 45-53t (1964, 1978: 45-52t). Rings 645-650, 1137, 999, 653; spider 992b for 5-arm cranks, elbow arm 998 for small-offset ones; riveted sets DP330 / 340 / 350. 430g (45x52).`
- **7307** `Simplex DP211, France. Dural double chainwheel, 3 arms, detachable, 3/32in chain, 45-53t (1964, 1978: 45-52t). Rings 645b-650b, 1137b, 999b, 653b; spider 992b for 5-arm cranks, elbow arm 998 for small-offset ones. 235g (45x52).`
- **7308** `Simplex SX1 T, France, Bronze range, T/P 200g, Delrin & steel, top pivot fixed/bottom sprung, 30t capacity, max sprocket 24t (30t via adjusting screw), also SP. Peugeot fitment 1986 (P 10 L, PH 20 M).`
- **7309** `Simplex SLJ5500 CP, France, 1981 & 1984 catalogs: CP/SP 183g, forged light alloy, double-sprung, 26t capacity, max sprocket 30t, fitted to 1979 Peugeot PY 10 CP/LC; Peugeot fitment to 1986 (PRO 10, PY 10 M).`
- **7310** `Simplex SLJ5500 T, France, 1981 & 1984 catalogs: T/SP 192g, forged light alloy, double-sprung, 30t capacity, max sprocket 30t`
- **7311** `Simplex SLJ5500 GT/SP, France, 1981 & 1984 catalogs: GT/SP 201g, forged light alloy, double-sprung, 39t capacity, max sprocket 36t`
- **7312** `Simplex SX A33, France. Triple version of SX A32, Delrin and steel, clamp 25.4/28/28.6mm, 132g; 24t capacity (1984), 20t (1989). 1989 refs: 10510 standard, 10520 black, 11405 grey, 10511 white.`
- **7313** `Simplex SJ A103 MB, France, Mountain Bike range, 126g, light alloy & steel, for triple chainwheel, 24t capacity, clamp 28/28.6mm, with or without outer casing`
- **7314** `Simplex S3445, France, 43g, RH clip down tube 28/28.6mm (S3447 for 25.4mm; braze-on S3443 RH / S3444 LH), Delrin, adjustable friction`
- **7315** `Simplex SP2466, France, 44g, RH clip to stem 22mm (SP2467 for 20.7mm), Delrin, adjustable friction`
- **7316** `Simplex SP2468, France, 75g, twin levers clip to stem 22mm (SP2469 for 20.7mm), Delrin, adjustable friction`
- **7317** `Simplex SX8811, France. Delrin twin down-tube levers, clip 28/28.6mm, adjustable friction, 60g (1984); single RH SX8810.`
- **7318** `Simplex SX8820, France, 19g, RH braze-on boss (also SX8821 LH, 19g), Delrin, adjustable friction`
- **7319** `Simplex SJ6320, France. RH braze-on lever (SJ6321 LH), Zamac and steel, 42.5g. 1984: Silver Sport, painted, adjustable friction. 1989: chromed, simple friction, refs 11350/11351.`
- **7320** `Simplex SJ6211, France, Silver Touring, 110g, twin levers clip down tube 28-28.6mm, painted Zamac lever & steel, rubber-covered, adjustable friction`
- **7321** `Simplex SJ6220, France, Silver Touring, 46g, RH braze-on boss (also SJ6221 LH), painted Zamac lever & steel, rubber-covered, adjustable friction`
- **7322** `Simplex SXP 4503, France. RH stem lever, clip 22mm (SXP 4501 for 20.7mm, 4502 for 21.2mm), Delrin and steel, adjustable housing stop, adjustable friction, 32g (1984).`
- **7323** `Simplex SLJ5068, France. Forged alloy retrofriction RH braze-on lever (SLJ5069 LH) for Italian bosses 4294/4561, 35g (Sep 1981, 1984). 1989 refs 11015/11016.`
- **7324** `Simplex SLJ5001 CP, France, 1979 parts book: CP/SP, shares body 3936 and pivot bolts with the SLJ5000 line (SLJ5500 uses body 4416)`
- **7325** `Simplex SLJ5001 T, France, 1979 parts book: T/SP, shares body 3936 and pivot bolts with the SLJ5000 line (SLJ5500 uses body 4416)`
- **7326** `Simplex SLJ5001 GT, France, 1979 parts book: GT/SP, shares body 3936 and pivot bolts with the SLJ5000 line (SLJ5500 uses body 4416)`
- **7327** `Simplex SX A12, France. Push-rod front derailleur, double stops, hinged clip (1975: 25.4/28/28.6mm; 1978: 25.4mm only), 14t inter-ring (46t min big ring), large-capacity cage option 24t (50t min), 130g`
- **7328** `Simplex SX A42, France, 14t double, 28-28.6mm tube (specify 25.4mm), 119g`
- **7329** `Simplex SX A43, France, 24t triple, 28-28.6mm tube (specify 25.4mm), 119g`
- **7330** `Simplex LJ A303, France, 24t triple, 28-28.6mm tube, 116g (triple version of LJ A302)`
- **7331** `Simplex LJ A322, France, 14t double, 28-28.6mm tube, sideways action for tunnel 4123, 120g`
- **7332** `Simplex LJ A323, France, 24t triple, 28-28.6mm tube, sideways action for tunnel 4123, 120g`
- **7333** `Simplex SX3612, France, RH lever, clip down tube 28/28.6mm (SX4005 for 25.4mm, SX3008 braze-on RH), lever zamak (1975) / dural (1978), 60g`
- **7334** `Simplex SX3613, France, twin lever, clip down tube 28/28.6mm (SX4007 for 25.4mm), lever zamak (1975) / dural (1978), 104g`
- **7335** `Simplex SX3614, France, LH lever on double clip 28/28.6mm (SX4006 for 25.4mm, SX3008G braze-on LH), lever zamak (1975) / dural (1978), 64g`
- **7336** `Simplex LJ4001, France, Delrin retrofriction lever LH on double clip 28/28.6mm (LJ4015 for 25.4mm, LJ4085 braze-on LH); numbered LJ4011 in 1975, 63g`
- **7337** `Simplex SLJ5006, France, alloy retrofriction lever LH on double clip 28/28.6mm (SLJ3941 for 25.4mm, SLJ5009 braze-on LH), silver or gold, 67g`
- **7338** `Simplex DP213, France, steel, double ring, 5-pin detachable, 28-50t, 3/32in chain, Touriste, sold as 213-214. Rings 694-696, 644, 643 (28-40t), 691-693, 1138 (44-50t); riveted sets DP400 48x36, DP410 48x38, DP420 48x40. 405g (28x50)`
- **7339** `Simplex DP215, France, dural, double ring, 5-pin detachable, 28-50t, 3/32in chain, Touriste. Rings 694b-696b, 644b, 643b (28-40t), 691b-693b, 1138b (44-50t). 195g (28x50)`
- **7340** `Simplex 4160, France, all dural seat pillar (not fluted), 188mm (4160A 240mm), 197g, 25.5 and 26-27.2mm`
- **7341** `Simplex SLJ5055, France, retrofriction lever RH, clip down tube 28/28.6mm (SLJ 5045 for 25.4mm), forged anodised alloy, 51g; replaces SLJ5005`
- **7342** `Simplex SLJ5058, France, retrofriction lever RH for braze-on boss 599 (SLJ 5059 LH), forged anodised alloy, 35g; replaces SLJ5008`
- **7343** `Simplex SXP 4562, France, RH stem lever 22mm (4564 for 21.2mm, 4566 for 20.7mm), non-adjustable housing stop, light alloy lever, Delrin housing`
- **7344** `Simplex SXP 4563, France, twin stem lever 22mm (4565 for 21.2mm, 4567 for 20.7mm), non-adjustable housing stop, light alloy lever, Delrin housing`
- **7345** `Simplex FW200, France, 20in BMX front wheel, glass-fibre polyamide 6/6, light alloy hub, axle 125 or 132mm (92 or 96mm over locknuts), 1400g; pair PW200; yellow/red/blue/black/white`
- **7346** `Simplex RW200, France, 20in BMX rear wheel, glass-fibre polyamide 6/6, light alloy hub, freewheel thread 34.7x1.00 ISO or 1.37x24 BSA, axle 150 or 156mm (110 or 120mm over locknuts), 1438g; pair PW200`
- **7347** `Simplex FW201, France, 20in BMX front wheel with drum brake, glass-fibre polyamide 6/6, light alloy hub, axle 125 or 132mm (92 or 96mm over locknuts), 1596g; pair PW201; five colours`
- **7348** `Simplex RW201, France, 20in BMX rear wheel with drum brake, glass-fibre polyamide 6/6, freewheel thread 34.7x1.00 ISO or 1.37x24 BSA, axle 150 or 156mm (110 or 120mm over locknuts), 1640g; pair PW201`
- **7349** `Simplex SX650, France, Touring set, ref 11406, slant parallelogram, double-sprung, light alloy and steel, 300g, 38t, max 32t, indexed 5-6 / non-indexed 3-7`
- **7350** `Simplex SX A202, France, Touring set, ref 11407, double, 14t, half-collar 28-28.6mm, light alloy and steel, 123g`
- **7351** `Simplex SX A203, France, Touring set, ref 11408, triple, 20t, half-collar 28-28.6mm, light alloy and steel, 140g`
- **7352** `Simplex SJ A303, France, Forêt set, ref 10599, triple, 20t, 28-28.6mm, anti-wear coated light alloy, 145g`
- **7353** `Simplex SJ A Fun Bike, France, Fun Bike set, ref 11409, triple, 20t, 28-28.6mm, Tennifer-treated cage, 145g`
- **7354** `Simplex SX5810, France, SX 58 series, RH clip 28mm (SX5822 LH), acetal resin, adjustable friction; black 11330/11334, white 11340/11344`
- **7355** `Simplex SX5811, France, SX 58 series, twin clip 28mm, acetal resin, adjustable friction; black 11331, white 11341`
- **7356** `Simplex SX5820, France, SX 58 series, RH braze-on (SX5821 LH), acetal resin, adjustable friction; black 11332/11333, white 11342/11343`
- **7357** `Simplex SXP5803, France, SX 58 series, RH stem clip 22mm, acetal resin, adjustable friction; black 11312, white 11319`
- **7358** `Simplex SXP5806, France, SX 58 series, twin stem clip 22mm, acetal resin, adjustable friction; black 11315, white 11322`
- **7359** `Simplex SJ6310, France, SJ 63 series, RH clip 28mm (SJ6322 LH), chromed Zamac, simple friction; refs 11352/11354`
- **7360** `Simplex MB2700, France, RH handlebar thumb lever (MB2701 LH), acetal resin; refs 11264/11265`
- **7361** `Simplex SX Index, France, indexed push-pull levers, acetal resin, black/white/grey: RH braze-on 11450-2, RH clip 28mm 11430-2, RH 22mm 11410-2, twin 28mm 11440-2, twin 22mm 11420-2, LH braze-on 11333/11343/11455`
- **7362** `Simplex IR8020, France, IR 80 indexed push-pull lever, RH braze-on (IR8021 LH), black; refs 11500/11505`
- **7363** `Simplex ERGO 2900, France, ERGO 29 indexed push-pull lever under 22mm bar, RH (ERGO 2901 LH), aluminium and resin, adjustable position; refs 11510/11511`
- **7364** `Simplex Free Style Mod 300, France, 20in freestyle wheel, glass-fibre polyamide 6/6, high-range hub`
- **7365** `Simplex Free Style Mod 400, France, 20in freestyle wheel, glass-fibre polyamide 6/6, economical hub`
- **7366** `Simplex 5/6-speed index freewheel, France, 5 or 6 speed, 14x24, 14x28 or 14x32, 5.45mm pitch for indexing`
- **7367** `Simplex S002 GT, France, GT/SP ref 11403, double articulation, 270g, 38t capacity, max sprocket 32t, indexed 5-6 / non-indexed 3-7, hanger plate 5122/150 for stamped dropouts`
- **8353** `Simplex SX200 GT, France. Delrin long-cage rear derailleur, polished alloy outer link with decorative plate, Braun relay 3887 (SP option), 14-36, 36x54, 40t total capacity, 286g`
- **8354** `Simplex SX300 GT, France. Delrin long-cage rear derailleur, chromed LUXE finish, Braun relay 3887 (SP option), 14-36, 36x54, 40t total capacity, 300g`
- **8355** `Simplex SX400 T, France. Rear derailleur with polished alloy body, chain guide, Braun relay 3887 (SP option), 14-30, 30t total capacity, 307g`
- **8356** `Simplex SX400 GT, France. Long-cage rear derailleur with polished alloy body, Braun relay 3887 (SP option), 14-36, 36x54, 40t total capacity, 315g`
- **8357** `Simplex SX500 T, France. Lightweight Delrin rear derailleur, anodised alloy cage, chain guide, SP direct mount (Braun relay 1645L option), 14-30, 30t total capacity, 179g`
- **8358** `Simplex SX500 GT, France. Lightweight Delrin long-cage rear derailleur, anodised alloy cage, SP direct mount (Braun relay 1645L option), 14-36, 36x54, 40t total capacity, 182g`
- **8359** `Simplex LJ1000 GT, France. Long-cage version of the LJ1000, polished alloy, SP direct mount (Braun relay 1645L option), 14-36, 36x54, 40t total capacity, 265g`
- **8360** `Simplex LJ3000 T, France. Rear derailleur with polished alloy body, chain guide, SP direct mount (Braun relay 1645 option), 14-30, 30t total capacity, 284g`
- **8361** `Simplex LJ3000 GT, France. Long-cage rear derailleur with polished alloy body, SP direct mount (Braun relay 1645 option), 14-36, 36x54, 40t total capacity, 292g`
- **8362** `Simplex LJ4000 T (version 1), France. Lightweight Delrin rear derailleur, anodised alloy cage, chain guide, SP direct mount (Braun relay 1645L option), 14-30, 30t total capacity`
- **8363** `Simplex LJ4000 GT (version 1), France. Lightweight Delrin long-cage rear derailleur, anodised alloy cage, chain guide, SP direct mount (Braun relay 1645L option), 14-36, 36x54, 40t total capacity, 184g`
- **8368** `Simplex RS 3, France, chromed steel riveted double chainwheel, standard 3-arm fixing, 46x49, 46x50, 47x50, 45x52, 47x52 (1965: 46x49, 47x50, 47x52, sold as DP330 / 340 / 350 in 1964); 380g (46x50)`
- **8369** `Simplex VS 3, France, chromed steel bolted double chainwheel, standard 3-arm fixing, 44x46 (1965: 46x49, 47x50, 47x52); 300g`
- **8370** `Simplex RS 5, France, chromed steel riveted double chainwheel, standard 5-arm fixing, 36x45 to 47x52 (1965: 48x36, 48x38, 48x40, sold as DP400 / 410 / 420 in 1964); 445g (47x50)`
- **8371** `Simplex 3 VS 3, France, chromed steel bolted triple chainwheel, standard 3-arm fixing, 44x47x50, 45x48x52, 46x49x53; 580g (45x48x52)`
- **8375** `Simplex SLJ 3639, France, Super LJ light-alloy seat post, polished tube and cradle, forged chromed clamps, 188mm (3639A 240mm), 26 to 27.2mm, silver or gold, 244g (26.8mm); aka TS3640, black & gold badge`
- **8793** `Simplex AR 513, Mini-Prestige, France. Rear derailleur, 13-tooth capacity, no front changer, for mini-cycles, play-bikes, hi-risers and juvenile cycles; fork-end bracket 3197 for 9.5mm hub axles, 3197 E for 8mm; Stick-shift levers 2960 / 3003`
- **8794** `Simplex AV 3, Super-Competition, France. Front changer for double and triple rings in the professional racing series with the Criterium, 37-tooth capacity; clip-on levers 3005 / 3006 / 3007`
- **8833** `Simplex 2337 / 2532, Prestige twin control, France. Coupled right and left controls (2532 A / 2532 C from 1965) on one double clamp, 28mm, cables 2334 / 2338, sheaths 594 / 1786; 1964 Luxe with tunnel clamp 2113, Criterium with 2343 relay`
- **8834** `Simplex 2346 / 2540, Prestige brazed-on controls, France. Right 2346 (1964) / 2540 A and left 2346 G (1964) / 2540 GA brazed-on controls, on base 599; the left 2346 G uses parts 2323 G and 2281 B`
- **8835** `Simplex T.S. 530, France. Seat post in seven diameters: 26, 26.2, 26.4, 26.6 (1965), 26.8, 27 and 27.2mm`
- **8837** `Simplex 2530 / 2531, Prestige controls, France. Right 2530 A / C and left 2531 A / C clamp controls, 28mm (left 2541 A for 26-28mm); cables 2334 (117cm) and 2338 (70cm, 2330 on the 2541 A), sheaths 594 and 1786; C versions are grand luxe`
- **8838** `Simplex VS 5, France, chromed steel bolted double chainwheel, standard 5-arm fixing, 46x49, 47x50, 47x52`
- **9692** `Simplex AR 642 P, Maxi-Prestige, France. Long-cage, wide-range Prestige for 5/6-speed freewheels: 14-34T freewheel, 22T chainwheel difference, standard forkends only; 10 3/4 oz. Sold as "Simplex Maxi" on the 1973-76 Raleigh Gran Sport DL 160.`
- **10052** `Simplex SX640 T, France. Racing rear derailleur, standard cage, max sprocket 28t, T/SP direct-mount version; concealed rear pivot, die-cast alloy housing, stainless-steel inner cage plate, Zytel pulleys, 7-speed. 263g measured.`
- **10053** `Simplex SX640 GT, France. Long-arm (GT) version of the SX640 for triples, GT/SP direct-mount version; concealed rear pivot, die-cast alloy housing, stainless-steel inner cage plate, Zytel pulleys, 7-speed. 440 / 640 range 260-290g, 28-40t capacity.`
- **10054** `Simplex SX2000, France. Seat post with black flutes and cradle support, 26.4 / 26.8 / 27.2mm, 220mm long, 290g.`

## Rigidex specimen identification — 2026-12-02

Applied and validated the four Rigidex corrections on 2026-12-02. The specimen evidence resolves the identities left open in the 1953–54 and 1960 reviews. The update retained each recorded year range and switched 4553 to catalogue source 566. The photographed Rigidex 35 variants retain source 1.

| Row | Evidence and applied update |
| --- | --- |
| **4553**, plastic pulleys, wreath badge | The photographed instructions name **Rigidex 30 D**. The wreath end cap, toothed pulley, rounded lower chain guide and two-bolt hanger agree with the 1960 maker drawing. Retitled to `Simplex Rigidex 30 D (plastic pulleys, wreath logo, solid hanger)` and added **AR.194**, 30T capacity, and the listed 3/4-speed 1/8-inch and 4/5-speed 3/32-inch options to the description. The options apply to the model range. The exact photographed chain width is unverified. [Specimen with instructions](https://www.velobase.com/CompImages/RDerailleur/E15C9A1F-155F-4BE0-A627-1472E086A554.jpeg) · [1960 maker catalogue, p. 4](https://www.disraeligears.co.uk/site/00_main_images/simplex_-_changements_de_vitesses_page_4_main_image.jpg) |
| **4554**, plastic pulleys, three-point badge | The photographed box and undated fitting sheet both say **Rigidex 35**. The set includes a solid two-bolt hanger, toothed plastic pulleys, an external tension spring and a clamp-on lever. Added those details to the description. The fitting sheet lists several chain and speed configurations. [Box, leaflet and specimen](https://www.velobase.com/CompImages/RDerailleur/C2202BC6-426A-4BEC-A42C-F9535FAFC321.jpeg) |
| **4556**, steel pulleys, slotted hanger | The close-up from former row **4555**, merged into 4556 on 2026-10-06, shows **RIGIDEX 35** stamped on the upper pulley cage. Its box carries the same name. The separate instruction sheet visible in the picture says Grand Tourisme, which helps explain the competing attribution in the survivor's VeloBase notes. The slotted two-bolt hanger and rounded lower chain guide are visible. Added the cage stamp and retained the legacy 411.1 g listed weight. The original poster compared the specimen to a Grand Tourisme bracket for Monobloc frame ends 407/408. The Rigidex hanger code remains unverified. [Cage stamp](https://www.velobase.com/CompImages/RDerailleur/903025F0-44D9-4D8E-B2E9-1F89BCA5DBBA.jpeg) · [Box and leaflet](https://www.velobase.com/CompImages/RDerailleur/23FA41B8-618A-4FAA-A587-0FE5B6A01191.jpeg) · [October merge record](cross-catalog-notes.md#duplicate-merge-across-velobase-heavy-brands-2026-10-06) |
| **4557**, steel pulleys, solid hanger | The upper cage carries the **RIGIDEX 35** stamp. The full view shows smooth steel pulleys, a rounded lower chain guide, a solid two-bolt hanger and an external tension spring. Added those details to the description. [Cage stamp](https://www.velobase.com/CompImages/RDerailleur/EACFAD3D-423D-4A36-BFE1-FFF6B160C11E.jpeg) · [Full specimen](https://www.velobase.com/CompImages/RDerailleur/A115AAC8-6242-4BD7-A5BC-5D6D04AF76A5.jpeg) |

The French registration filed **17 April 1953** shows the slotted two-bolt hanger, pierced upper cage and rounded lower guide seen together on the 4556 variant. The filing calls it a rear gear change for bicycles. It establishes that the geometry was documented by April 1953, and the matching specimen carries the model stamp. A model-labelled sales or fitment source was still needed to move the recorded 1954–58 years. Superseded on 2026-12-14: the 1953–54 range sheet (source 533) moved 4556 to a 1953 start; see the early rear derailleur follow-up below. The November 1951 *Le Cycle* Rigidex drawing shows a more angular lower guide. The October 1953 *Le Cycle* Grand Tourisme drawing also shows a slotted hanger and rounded guide, and the Grand Tourisme fitting sheet calls its standard hanger 652. Shared geometry alone leaves the model and the earlier 407/8 attribution uncertain. The dated 1960 AR.194 listing applies to the 30 D. [INPI design 46818-001](https://www.disraeligears.co.uk/site/french_registered_design_46818-001_-_simplex.html) · [1951 Rigidex drawing](https://www.disraeligears.co.uk/site/le_cycle_november_1951_-_image_of_simplex_rigidex.html) · [1953 Grand Tourisme drawing](https://www.disraeligears.co.uk/site/le_cycle_october_1953_-_image_of_simplex_grand_tourisme.html) · [Grand Tourisme fitting sheet](https://www.disraeligears.co.uk/site/simplex_-_notice_de_montage_du_modele_grand_tourisme_2nd_style_scan_1.html)

For rollback, each old description was its title followed by `, France`. Row 4556 also ended in `, 411.1 grams (Spec)`. The old 4553 title was `Simplex Rigidex 30 (plastic pulleys; wreath logo; solid hanger)` and its search text was `Simplex Rigidex 30`. Rows 4553/4554 were 1958–1961 and 4556/4557 were 1954–1958. All four previously cited source 1 and held no bike links or generator ID overrides.

Live readback confirmed all four descriptions, the 4553 title, search text and source, and zero bike links to the affected records. The guarded SQL updated four rows and zero on rerun. The three Rigidex 35 rows remain distinct by pulley construction and hanger. The Simplex near report returned only the existing Simplex/Spidel SX440 T pair. The quality report found zero errors. Across 118 loaded catalogues, the generator comparison found no new or changed mappings and the same 15 pre-existing Huret Rival discrepancies. No loaded bike spec named Rigidex or AR.194.

### Rigidex fitment and specimen follow-up — 2026-12-02

Peugeot's 1952 French catalogue identifies the **PL 40** and **PL 45** touring bicycles with a three-speed Simplex **Type Rigidex** on scan p. 5. The back-cover imprint ends in **12-51**, documenting the printing date. The three-quarter views on pp. 4–5 show the fitted units but do not resolve the mount, pulley material or a `30`/`35` designation. This attests the Rigidex family fitment by December 1951, with the variant unresolved. [Fitment specification](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1952-peugeot-catalog-p05.webp) · [Bike photographs](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1952-peugeot-catalog-p04.webp) · [Imprint](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1952-peugeot-catalog-p18.webp).

The owner of a Follis attributed to 1953 describes its derailleur as original. Their photographs show a slotted two-bolt `JUY SIMPLEX` hanger, a rounded lower chain guide, smooth metal ball-bearing pulleys and an upper cage stamped `TYPE RIGIDEX`. This geometry closely matches 4556 and the April 1953 registration. The photographed section of the stamp gives no `35`, and the owner's dating and originality have no independent confirmation here. The archived 4556 photo shows `RIGIDEX 35`, with the same hanger and guide features. The comparison narrows what to look for in a dated, variant-specific source. [Owner's account](https://restoringvintagebicycles.com/2016/06/05/simplex-bellcrank-derailleurs/) · [Hanger and lower guide](https://i0.wp.com/restoringvintagebicycles.com/wp-content/uploads/2016/06/2016-06-03-001-copy.jpg) · [Follis cage stamp](https://i0.wp.com/restoringvintagebicycles.com/wp-content/uploads/2016/06/2016-06-03-007-copy.jpg) · [4556 cage stamp](https://www.velobase.com/CompImages/RDerailleur/903025F0-44D9-4D8E-B2E9-1F89BCA5DBBA.jpeg).

**British price list and leaflet check, 2026-12-06.** Le Derailleur Simplex Limited's Price List No. 24, dated 1 February 1957 on p. 3, prices the rear gears sold in Britain: Tour de France, Tour de France De Luxe `with NYLON ROLLERS`, Juy-51, Juy-543 and 303 Tourist, each boxed or as a mechanism only. The Tour de France is offered in 2, 3 and 4 speeds for 1/8 inch chain and 4 and 5 speeds for 3/32 inch. No Rigidex model is named, so the list does not date 4554/4556/4557. The British 303 Tourist leaflet attributed to about 1956 describes a gear that hooks into the fork end with one screw. Its fitting drawing reads `TYPE RIGIDEX 35`, correcting the archive transcription of the cage mark. See the comparison below. The 1957 listing is later than the recorded 1955 end of Tour de France rows **4639** and **4641**; the list does not say which stamp or pulley variant it sold. Read from the archive's transcriptions. [Price List No. 24](https://ebykr.com/library/simplex-1957-catalog-price-list-no-24/) · [303 Tourist leaflet](https://ebykr.com/library/simplex-1956-leaflet-tourist-303-gear/).

### Rigidex 35 cage marks and Peugeot stock 120 A

The undated Simplex *Tourist-303* fitting leaflet shows both `TYPE RIGIDEX 35` and `303 T` on the outer cage of tension arm **1853**. The earlier Tourist specimen **4573** carries both marks. The 303 hooks into the fork end with one fixing screw and uses spring **1499** around the pivot. The boxed Rigidex 35 **4554** and steel-pulley **4557** both have a solid two-bolt hanger and a long external spring. The cage stamp alone therefore cannot date either complete assembly. With the mount established, toothed plastic pulleys distinguish 4554 and smooth steel pulleys distinguish 4557. [Simplex fitting drawing, scan 3](https://www.disraeligears.co.uk/site/00_main_images/simplex_tourist_303_-_instructions_scan_3_main_image.jpg) · [Exploded drawing, scan 2](https://www.disraeligears.co.uk/site/00_main_images/simplex_tourist_303_-_instructions_scan_2_main_image.jpg) · [4573 cage marks](https://www.velobase.com/CompImages/RDerailleur/0FEBBA13-D733-46A2-8E9A-ECC5F6ED18C9.jpeg) · [4554 boxed assembly](https://www.velobase.com/CompImages/RDerailleur/C2202BC6-426A-4BEC-A42C-F9535FAFC321.jpeg) · [4557 assembly](https://www.velobase.com/CompImages/RDerailleur/A115AAC8-6242-4BD7-A5BC-5D6D04AF76A5.jpeg)

Peugeot’s January 1952 parts catalogue, p. 45, identifies the illustrated slotted two-bolt hanger **S.479** as the short adjustable Monobloc hanger for the **Simplex Grand Tourisme**. It lists pulley assemblies **S.875** for three speeds and **S.874** for four. The plate supplies no hanger or pulley reference for the Rigidex fitted to the PL 40 and PL 45 in the bicycle brochure. [January 1952 title page](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201952/Peugeot%201952%20Master%20Catalog%20Title%20Page.jpg) · [Grand Tourisme parts, p. 45](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201952/Peugeot%201952%20Master%20Catalog%20Pg.45.jpg)

Peugeot’s 1961–62 parts catalogue (October 1962) lists stock **120 A** for the three-speed Simplex Rigidex on both the **PL 40** and **PX 45**, with a 16/19/22-tooth freewheel and 3.30 mm chain. The 1963–64 edition lists a Simplex Prestige **V 18477** on both models. This narrows the search for 120 A to the earlier parts lists. The 1961–62 entries omit the model suffix and pulley construction, so a Peugeot-to-Simplex parts reference or labelled 120 A assembly is still needed to identify the variant. [1961–62 PL 40, p. 3](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201961-1962/Peugeot%201961-1962%20Master%20Catalog%20Pg3.jpg) · [1961–62 PX 45, p. 13](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201961-1962/Peugeot%201961-1962%20Master%20Catalog%20Pg13.jpg) · [1963–64 PL 40, p. 3](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201963-1964/Peugeot%201963-1964%20Master%20Catalog%20Pg3.jpg) · [1963–64 PX 45, p. 13](https://www.bikeboompeugeot.com/Master%20Catalogs/Master%20Catalogue%201963-1964/Peugeot%201963-1964%20Master%20Catalog%20Pg13.jpg)

## Changements de Vitesses — 1960 source assessment 2026-11-25

[Disraeli Gears lists](https://www.disraeligears.co.uk/site/simplex_-_changements_de_vitesses.html) 16 pages and a separately scanned insert, attributed to 1960. Printed p. 2 describes the 1958–59 season; p. 16 independently confirms the booklet's 1960 date. [P. 6](https://www.disraeligears.co.uk/site/00_main_images/simplex_-_changements_de_vitesses_page_6_main_image.jpg) illustrates Competition 15 D AV.201, Randonneur 22 D AV.206 and LJ 23 double AV.207 / triple AV.208 front changers.

**Full-source inventory, 2026-11-25:** The [back cover](https://www.disraeligears.co.uk/site/00_main_images/simplex_-_changements_de_vitesses_page_16_main_image.jpg) explicitly prints `Année 1960`, confirming the edition date and superseding the preliminary attribution limit above. All 16 pages and the separately scanned insert were inspected. The insert bears no independent date and its association with the 1960 booklet is not established. Printed p. 7 explicitly lists Competition **DP.210 steel / DP.211 duralumin** and Touriste **DP.213/214 steel / DP.215 duralumin**; existing coded records 7306/7307/7338/7339 previously started in 1964 and were corrected as recorded below. The 1960 maker page supports an earlier attestation without proving exact production beginnings or changing the later edition specifications. These four records have no bike links or generator ID overrides. Photographs of the 2562/2563 LJ 23 specimens differ in cage construction but do not independently establish which is the pictured 1960 double AV.207 or triple AV.208; retain their individual dates pending a specimen crosswalk. The high-flange 3584, low-flange 3585 and seatpost 5900 have plausible visual similarities to pp. 10–11, but the photos do not confirm the catalogue's flange construction, measurements or saddle attachment. Do not assign the descriptions without that evidence.

**Chainrings applied and validated, 2026-11-25:** Registered catalogue source **566** and changed `year_from` 1964 → 1960 for **7306 DP210, 7307 DP211, 7338 DP213 and 7339 DP215**, retaining all descriptions and `year_to` values (1981/1981/1978/1978 respectively). Each previously cited source **204** (the 1964 maker catalogue), which remains the evidence for details from that edition; the source change records the 1960 attestation. Readback matched the four updates and their zero bike links; guarded rerun changed zero rows. Quality report found zero errors, the Simplex near-duplicate report retained the same unrelated SX440 T pair, and generator/live comparison found no gains or changes and the same 15 pre-existing Huret Rival losses across 118 catalogues.

**Controls applied and validated, 2026-11-25:** Printed p. 7 shows paired right/left frame controls for a rear derailleur and LJ 23 front changer; the [6199 photograph](https://www.velobase.com/CompImages/Shifter/AAE1392E-F307-4D4E-9199-D2D4A71B9ED6.jpeg) shows the corresponding paired clamp, cross-hatched blades and wing screws. Enriched **6199** while retaining its 1959–1960 dates and legacy 83 g specified weight. Its old description was `Simplex LJ23 (alloy levers with cross-hatched pads), France, 83 grams (Spec)`, source 1. Printed p. 12 distinguishes fixed left brake grip **PT 250 G / GA**, right double-effect combined control **PT 250 D / DA**, and right triple-effect **PT 251 D / DA**, in 23.5 / 22 mm bar sizes, with chrome presentation. Added these as **12605–12607**, respectively, and added Simplex associations for Brake Levers and Shifting Brake Levers. The drawings do not independently establish material; years represent 1960 catalogue attestation. Readback matched all four rows and source 566; rerun changed zero rows. Quality report found zero errors, the Simplex near report retained only the pre-existing SX440 T pair, and generator/live comparison had no gains or changed mappings and the same 15 earlier Huret Rival losses. The p. 12 standalone twist shifters are compared with the 1949 controls below.

**Twist controls applied and validated, 2026-11-25:** The [1949 parts booklet p. 6](https://www.disraeligears.co.uk/site/le_simplex_pieces_detachees_1949-50_page_6.html) depicts the single spiral cable drive of standard 12407 and the short 12408, which shares its mechanism. The [1960 p. 12](https://www.disraeligears.co.uk/site/simplex_-_changements_de_vitesses_page_12.html) separately describes PT 239 / 239 A with one shuttle and a trigger and PT 240 / 240 A with two shuttles. These double-effect configurations differ from the 1949 single-drive controls; they are offered in 22 / 23.5 mm sizes, with 95 mm grip or 110 mm on request. Applied **12608** (PT 239 / 239 A; UUID `b7d82e7f-6b31-429c-bc25-ff19efa6815e`) and **12609** (PT 240 / 240 A; UUID `fc5448fa-2ed1-459d-936d-1d3acc5152ef`), both source 566, with 1960 catalogue attestation. Readback verified both and their zero bike links; rerun changed zero rows. Quality report found zero errors, Simplex near report retained the one pre-existing SX440 T pair, and generator/live comparison retained no gains/changes and the same 15 prior Huret Rival losses. The single-effect PT 238 / 238 A may overlap 12407 or 12408; the source does not establish an internal parts crosswalk, so retain the existing identities pending one.

**Specimen comparison, 2026-11-25:** Pp. 4–6 show coded Juy 59, Juyrecord 60, Rigidex 30 D, Tour de France 15 D, 303 Tourist and Randonneur 22 D assemblies, but do not establish the version-specific badge, pulley, cage or mounting crosswalks needed to retitle or redate existing specimens 4553/4554/4556/4557, 4574, 4594–4597, 4634/4642 or 2570–2572. Their recorded ranges already include 1960 except the earlier Rigidex 35 specimens. The 1960 Rigidex 30 D listing is no proof that those 35 specimens continued. The separate Junior 4 D sheet describes AR.150, a two-speed child-bike derailleur, and its optional two-position handlebar control; neither is securely identified with an existing row. Its undated freewheel is 16/20T and 32 × 1.00, but the sheet does not establish the maker of the freewheel or its identity with the generic Simplex 2226. The Junior records use a separate source with unknown years.

**Undated Junior insert applied and validated, 2026-11-25:** Registered separate source **567**, `Simplex Junior 4 D insert (undated)`, and added **12610** AR.150 Junior 4 D rear derailleur (UUID `9748bf9a-4829-4b1a-8958-2462f30e4366`) and **12611** its optional two-position handlebar control (UUID `22dbd49d-e9dd-487c-9a39-c9672298d073`). Both year bounds remain NULL because the sheet's connection to the 1960 printing is unconfirmed. Existing Cadet control 6203 is visibly different. Readback confirmed both records, source and zero bike links; rerunning the SQL changed zero rows. The quality report found zero errors, Simplex's near-duplicate report retained only the existing SX440 T pair, and generator/live comparison found no gains or changes and the same 15 pre-existing Huret Rival losses across 118 loaded catalogues.

## 1953–54 Juy 51 and parts review — applied and validated 2026-11-23

The printed [1953–54 range sheet, scan 1](https://www.disraeligears.co.uk/site/simplex_-_changements_de_vitesses_et_specialites_pour_cycles_et_motos_1953-1954_scan_1.html) depicts the complete Juy 51 with a 20T total capacity including 10T at the chainset, twin articulations, oil-bath sliding mechanism and ball-bearing pulleys. The marked pivot and construction of specimen 4591 match the drawing. Applied year_to 1951 → 1953, the archive's attribution, and enriched its description; its old description was `Simplex Juy 51, France, 425.2 grams (Spec)`, source 1. The 425.2 g figure is retained as legacy evidence; the new catalogue source is 533. Unmarked 4592 is not established as the same variant. Neither has bike links or a generator ID override. Readback verified the 213-character description and source, and a repeat SQL run changed no rows. Generator/live comparison across 118 loaded catalogues returned the same 15 previously recorded Huret discrepancies, with no gains or changed mappings; the Simplex near report found only the unrelated SX440 T pair.

The [1953–54 parts booklet](https://www.disraeligears.co.uk/site/simplex_-_pieces_detachees_1953-1954.html) p.6 illustrates Tour de France carrier 859b and cage plates 883/858. Its JUY markings resemble 4639, whose dates already cover 1953, but the drawing does not resolve that specimen's pulley material. The earlier LE SIMPLEX markings of 4635 and the winged marking and toothed dark pulleys of 4641 do not establish exact matches. P.8 distinguishes Rigidex bicycle hanger 1078 from cyclomoteur hanger 1176; its exploded drawing is the cyclomoteur version, and it does not identify specimens 4553/4554/4556/4557 as 30 or 35. Seek coded specimens or a parts crosswalk before changing those identities or dates. These parts listings do not alone establish dates of complete assemblies.

**Parts and specimen follow-up, 2026-11-24:** The searchable [Kruse 1960 dealer catalogue, printed p.120](https://schmalenstroer.net/books/Alte%20Kataloge/Josef_Kruse_Paderborn_1960.pdf) lists Tour de France carrier 859b, plates 883/858, 900 pulleys for 1/8-inch chain and 899 for 3/32-inch; it distinguishes 923b and 924b sliding axles for the respective chains. The [Hörmann catalogue attributed to about 1954, printed p.40](https://ebykr.com/library/hormann-1954-racing-catalog/) gives the same numbered assembly and distinguishes touring hanger 378 from racing/sport hanger 829. These are dealer service crosswalks, not evidence that 4635, 4639 or 4641 has a particular numbered pulley or original assembly, and neither establishes pulley material. The [858 plate photograph](https://www.flickr.com/photos/stronglight/35555241466) is described by its owner as dimensionally matching a plate marked for five-speed 2.38 mm chain; it is not tied to any of the three DB specimens. The Kruse and Hörmann text was consulted through searchable transcriptions, not newly checked against page images.

For Rigidex, [French registered design 44011-001](https://www.disraeligears.co.uk/site/french_registered_design_44011-001_-_simplex.html) is attributed by the archive to October 1951; its identification as Rigidex 30 rather than 35 is explicitly tentative. A [forum result](https://www.bikeforums.net/classic-vintage/1189909-vintage-follis-resto-project-2.html) reports a specimen stamped Rigidex 35, but the page could not be retrieved for a comparable view. Neither resolves 4553/4554/4556/4557. For 4552 the [Route Léger comparison](https://www.disraeligears.co.uk/site/simplex_route_leger_1937_version_with_fixation_nouvelle_derailleur.html) independently acknowledges that the 1939 aluminium Luxe and Grand Prix differences are unclear; it does not identify the unmarked specimen. No coded 286/287 control or matching complete 4613 assembly was recovered. The prewar and postwar Tour de France designs remain distinct; no identity, date, merge or DB change is justified. Live readback confirmed the affected rows' recorded values.

### Tour de France 23X parts key — 2026-12-02

The undated British Simplex spares catalogue **23X**, attributed to c. 1956 by the archive, gives a colour key on p. 2. Red marks 3-speed 1/8-inch parts, green 4-speed 3/32, black 4-speed 1/8, and blue 5-speed 3/32. Unmarked parts can serve all configurations for the model, and shared parts can carry multiple colours. The p. 3 Tour de France table lists separate transverse shafts **923B** (3-speed 1/8), **924B** (4-speed 3/32), **928B** (4-speed 1/8), and **927B** (5-speed 3/32). The wide and narrow rollers **900** and **899** are shared across speed counts. The right cage plates **883** and **883 Ter** each also appear in multiple columns. The parts key distinguishes the shaft or the combination of colour and part number needed for an exact comparison. [Colour key, p. 2](https://www.disraeligears.co.uk/site/00_main_images/simplex_-_spares_catalogue_no_23x_page_2_main_image.jpg) · [Tour de France table, p. 3](https://www.disraeligears.co.uk/site/00_main_images/simplex_-_spares_catalogue_no_23x_page_3_main_image.jpg).

The public API and corresponding specimen galleries were checked for **4635**, **4639** and **4641**. The outer marks and smooth pulleys do not resolve the configurations on 4635 and 4639. The photo of 4641's inner plate has a faint marking that appears to begin `4 V`. A clearer photo is needed to read the full stamp, including the chain width. The pictured toothed pulleys cannot establish the original configuration because the spares table does not specify their material and the gallery notes a possible replacement. Keep the existing individually documented identities and seek readable markings or identified shafts. [4635 inner view](https://velobase.com/CompImages/RDerailleur/47B07AE8-A721-4545-B66E-818CADCAD91D.jpeg) · [4639 inner view](https://velobase.com/CompImages/RDerailleur/B329FA66-E539-48D8-964C-9BB8ABAB482C.jpeg) · [4641 inner stamp](https://velobase.com/CompImages/RDerailleur/F0A75CB6-A908-4A1B-99EA-D6DB54EDF10E.jpeg).

### Tour de France retail dates and specimen markings — 2026-12-06

Visually checked the 1 February 1957 date on Price List No. 24, scan 3, and the rear derailleur entries and drawing on scan 4. The British importer sold both the standard Tour de France and the De Luxe with nylon rollers, as complete transmissions and as mechanisms. The standard entry does not specify pulley material. The single family illustration does not give a readable cage stamp or distinguish the two versions. [Dated price-list page](https://www.disraeligears.co.uk/site/simplex_price_list_no_24_scan_3.html) · [Rear derailleur entries](https://www.disraeligears.co.uk/site/simplex_price_list_no_24_scan_4.html).

The importer’s undated Tour de France leaflet, attributed to about 1957 by the archive, shows the 859b arm, 883/858 cage plates and smooth No. 900 rollers on scan 2. The latter have no material callout. Scan 3 depicts JUY and Bte S.G.D.G. markings consistent with the 4639 family. Scan 4 explains that a 4-speed plate marked `chaîne 2,38` takes 3/32-in chain and one marked `Chain 3` takes 1/8-in chain. The faint 4641 plate photo does not securely resolve that distinction. Its toothed rollers also differ from the illustrated smooth rollers and may be replacements. [Exploded view](https://www.disraeligears.co.uk/site/simplex_-_model_tour_de_france_scan_2.html) · [Fitting drawing](https://www.disraeligears.co.uk/site/simplex_-_model_tour_de_france_scan_3.html) · [Cage-stamp key](https://www.disraeligears.co.uk/site/simplex_-_model_tour_de_france_scan_4.html).

Live readback showed **4639** (JUY-marked, steel pulleys) at 1947–1955 and **4641** (plastic pulleys) at 1952–1955, both with VeloBase provenance and no bike links. The later plastic-pulley rows **4642** and **4643** already span 1957. The price list establishes UK retail availability of the family and nylon option in 1957. The dated source does not identify either of the two earlier specimens, so retain their current bounds pending a dated variant match. No database edits.

### Early rear derailleur evidence follow-up — 2026-12-07

| Records | Evidence and decision |
| --- | --- |
| **4635, 4639, 4641** | Rechecked the galleries by specimen UUID. The inner plate on **4641** reads `4 vit` in the enlarged view. The chain-width digits remain indistinct, and the side view shows an assembled mechanism with the transverse shaft enclosed. Record a four-speed **cage** and flag the possible replacement pulleys. The gallery showing a clearly specified 2.38 mm width is for the different wreath-badge specimen **4642**. The available 4635 and 4639 views give no readable speed or width stamp or shaft code. [4641 inner plate](https://www.velobase.com/CompImages/RDerailleur/F0A75CB6-A908-4A1B-99EA-D6DB54EDF10E.jpeg) · [4641 gallery](https://www.velobase.com/Pages/ViewComponent.aspx?Enum=108&ID=3A1A0875-8AD7-4627-B54B-6AFAA79F4BCA) · [4642 gallery](https://www.velobase.com/Pages/ViewComponent.aspx?Enum=108&ID=06070CA5-F48A-4273-B416-F1EC5E284D91) |
| **4639, 4641** | British catalogue p. 4, attributed to 1954, shows the standard Tour de France with carrier 859b, plates 883/858, smooth roller 900 and bracket 829. Its illustration is also reproduced in the 4639 gallery, whose fitted-bike photo has no date or originality information. The catalogue supports the 4639-style construction within the existing range and lists both widths for four speeds. The January 1952 *Le Cycle* drawing shows a chainstay-mounted assembly, and the September 1958 drawing shows a wreath badge and a toothed roller. Neither drawing identifies the 4641 assembly or extends the 4639 date. [1954 catalogue, p. 4](https://www.disraeligears.co.uk/site/simplex_1954_-_catalogue_page_4.html) · [4639 fitted view](https://www.velobase.com/CompImages/RDerailleur/659A85F3-9044-45BC-B2EC-149DEB000B84.jpeg) · [January 1952 drawing](https://www.disraeligears.co.uk/site/le_cycle_january_1952_-_image_of_simplex_tour_de_france_chainstay_mount.html) · [September 1958 drawing](https://www.disraeligears.co.uk/site/le_cycle_september_1958_-_image_of_simplex_tour_de_france.html) |
| **4552** | The specimen shows a two-bolt slotted hanger, smooth steel pulleys and a D-shaped lower guide. The named Luxe and Grand Prix Duralumin share p. 3's layout and mount options. Page 11 gives the Luxe a chromed body 110 and fork 272 and gives the Duralumin its own 110B/272B hardware. The photos leave those materials and variant-specific parts unresolved. [Specimen](https://www.velobase.com/CompImages/RDerailleur/CB2EE038-D021-438F-AE4E-28736D152D24.jpeg) · [1939 catalogue, p. 3](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue_page_3.html) · [1939 parts tariff, p. 11](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue_page_11.html) |
| **4613** | Scan 4 of a French sales leaflet advertising the 1937 illustrated catalogue explicitly names the **Sélection Professionnel** and specifies a chain release and three-speed freewheel. The labelled box shows the same layout, with a chainstay shift fork, a separate crank-area tensioner and the same 112 mm callout as the leaflet illustration. This confirms that the Professionnel was sold with a chain release. The 1939 insert calls its version **Sélection Tour de France**, specifies chrome parts and keys release lever 286, adjuster 287 and cable yoke 293. The boxed 4613 photos lack a verifiable match to the complete coded control, so the exact 1939 crosswalk and any extension of 4613's 1936–1938 range remain open. [Circa-1937 leaflet, scan 4](https://www.disraeligears.co.uk/site/simplex_-_leaflet_1937_scan_4.html) · [Box](https://www.velobase.com/CompImages/RDerailleur/B3DF7007-99B0-4DFE-B51E-99088EB8C86F.jpeg) · [Boxed hardware](https://www.velobase.com/CompImages/RDerailleur/A2A4190F-392E-4189-8AA8-070164F7DDD0.jpeg) · [1939 insert drawing](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue_insert_side_1.html) · [Insert parts tariff](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue_insert_side_2.html) |
| **4554, 4556, 4557** | The British catalogue's rear-gear listings on pp. 2–6 cover Juy 51, standard and two-speed Tour de France, and Grand Tourisme. On p. 5 the caption quoted in the 4556 gallery identifies the illustrated **Grand Tourisme hanger as 652** and **407/408 as the Monobloc frame ends** shown on p. 13. That identifies the part in the catalogue illustration and leaves the exact Rigidex hanger code unverified. A Dutch owner reports a long-spring Rigidex 35 on a mid-1950s Locomotief, without a verified fitting date or a close-up. A 1952 French Simplex catalogue is listed in a 2001 reprint inventory as covering Rigidex and remains a lead for variant-specific dating. [British catalogue, pp. 5 and 13](https://www.disraeligears.co.uk/site/simplex_1954_-_catalogue_page_5.html) · [Fork-end drawings](https://www.disraeligears.co.uk/site/simplex_1954_-_catalogue_page_13.html) · [Locomotief owner report](https://forum.oudefiets.nl/viewtopic.php?p=7901#p7901) · [1952 catalogue reprint listing](https://groups.google.com/g/rec.bicycles.marketplace/c/zqO4LmYJiJA) |

Applied and validated both corrections on 2026-12-07. Row **4613** now documents the separate shift fork and rigid tensioner, chain-release control and three-speed freewheel. It retains the legacy 257 g figure and cites the newly registered French leaflet, source **633**. Its old description was `257 g.` with source 1. Row **4641** now documents the four-speed plate marking, the possible replacement pulleys and the unresolved chain width and shaft. Its old description was `Simplex Tour de France (SIMPLEX; plastic pulleys), France`. Specimen source 1 still applies.

Live readback matched both updates. The guarded rerun affected zero rows, and the quality report found zero errors. The Simplex near-duplicate report returned the existing Simplex/Spidel SX440 T pair. Neither updated record has bike links or generator ID overrides, and the loaded rear derailleur specs contain no named fitments for either record. The matching inputs are identical because the generator reads component IDs, titles and categories.

**Tarif No 18 price lists, checked 2026-12-11, no change:** I read the maker's covering letter, which dates [Tarif No 18](https://www.disraeligears.co.uk/site/simplex_-_tarif_no_18_1953.html) to **1 October 1953**, and all eight scans of the companion [Tarif Pièces Détachées 1953–54 No 18](https://www.disraeligears.co.uk/site/simplex_-_tarif_pieces_detachees_no_18_1953-1954.html). The agent tariff, scan 2, lists rear derailleurs by speed and chain width only:

- Tour de France AR 60–66, plus the chain-release **Luxe à détension** AR 67/68 in 4- and 5-speed 2.38 mm;
- Juy 51 Type spécial Professionnel AR 70–72;
- Grand Tourisme Monobloc AR 75–82;
- **Rigidex Monobloc** AR 90–96, with a chainstay clamp available on request.

No Rigidex 30 or 35 name appears. The parts list gives a single bicycle Rigidex hanger, **1078**, and a separate long moped hanger, **1176**. Rigidex pulleys 903 B and 904 B, and the shared 899/900, are listed by chain width with no material. So the lists date Rigidex sales to October 1953, but they do not separate 4554, 4556 or 4557, the slotted and solid hangers, or plastic and steel pulleys. The Tour de France entries give no markings or pulley material that would tie 4635, 4639 or 4641 to a variant. The DB has no Tour de France Luxe row, and no loaded bike spec names a Luxe or Rigidex rear derailleur; the "Simplex luxe" values are 1980s Peugeot shifters. A web search for a dated 1952 Simplex catalogue or a dated variant-specific Rigidex 35 listing found only undated sale listings and forum threads.

**1953–54 range sheet, Rigidex drawing — applied and validated 2026-12-14.** The cover of the four-scan maker sheet *Changements de vitesses et spécialités pour cycles et motos* prints **1953-1954**. The Dijon address block confirms it as an Établissements "Le Simplex" L. Juy publication. Scan 3 labels a **Dérailleur arrière Type "Rigidex", "Vélo" ou "Cyclomoteur"**, and its drawing shows three features:

- a two-bolt hanger with a slot below the bolts;
- an opening in the upper cage;
- a rounded triangular lower chain guide.

That combination is the 4556 geometry of the April 1953 registered design. It differs from the solid hanger of 4557 and from the more angular guide in the November 1951 drawing. The drawing shows no `35` stamp, and the pulley material cannot be determined from it. The Grand Tourisme drawing on scan 2 shares the hanger and guide shapes. The sheet is still the model-labelled, print-dated sales source the 4556 review asked for.

Proposal: move **4556** `year_from` from 1954 to 1953 and set `source_ref` to the already registered sheet, source **533**. Before the change, 4556 was 1954–1958 with source 1 and no bike links.

Applied on user approval. The guarded UPDATE set `year_from` 1953 and `source_ref` 533 on 4556, and affected one row. Rerunning it affected zero rows. Readback confirmed 1953–1958 with source 533. The quality report found 0 errors. To reverse, set `year_from` 1954 and `source_ref` 1 where 4556 is 1953 and source 533. 4554 and 4557 are unchanged. Keep 4557 and 4554 unchanged, since the drawing does not show their solid hanger or plastic pulleys. [Cover, scan 1](https://www.disraeligears.co.uk/site/simplex_-_changements_de_vitesses_et_specialites_pour_cycles_et_motos_1953-1954_scan_1.html) · [Rigidex, scan 3](https://www.disraeligears.co.uk/site/simplex_-_changements_de_vitesses_et_specialites_pour_cycles_et_motos_1953-1954_scan_3.html) · [Grand Tourisme, scan 2](https://www.disraeligears.co.uk/site/simplex_-_changements_de_vitesses_et_specialites_pour_cycles_et_motos_1953-1954_scan_2.html)

### Sélection Tour de France in the 1938 Terrot leaflet

The Terrot–Simplex leaflet places the **Sélection Tour de France** name in the 1938 range, a year before the coded insert. The range panel prints 1928–1938, and the team panel prints 1938. Scan 3 offers the Standard three-speed without a chain guide for 69 francs. The Tour de France has a guide and adjustable chain tension, priced at 85 francs with three speeds or 105 with four. The drawing gives the same 112 mm dimension seen on the Professionnel box. The panel also cites patent 739662, filed by Lucien Juy in 1932. The shared dimension and patent reference cannot identify the individual control parts. The two original Terrot scans are retained in `bike_specs/_sources/simplex-terrot-1938/`. [Range panel, scan 3](https://www.disraeligears.co.uk/site/simplex_-_terrot_leaflet_1938_scan_3.html) · [Dated team panel, scan 4](https://www.disraeligears.co.uk/site/simplex_-_terrot_leaflet_1938_scan_4.html) · [French patent record](https://patents.google.com/patent/FR739662A/fr)

The Antonin Magne postcard repeats the earlier 1937 catalogue offer and the Professionnel price of 84 francs. Its product panel and the boxed specimen identify the Professionnel configuration. The 1939 tariff distinguishes Tour de France lever **286** from Standard lever **289**, and keys **287** to the release adjustment screw and **293** to the release cable yoke. The loose hardware in the 4613 photo overlaps at the control. A view of the assembled lever, adjuster and yoke, or a parts sheet keyed to the Professionnel, would test whether the two names used the same hardware. The shared three-speed option alone fits both models. [Postcard reverse](https://www.disraeligears.co.uk/site/simplex_-_antonin_magne_postcard_1938_scan_2.html) · [Boxed hardware](https://www.velobase.com/CompImages/RDerailleur/A2A4190F-392E-4189-8AA8-070164F7DDD0.jpeg) · [1939 drawings](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue_insert_side_1.html) · [1939 parts tariff](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue_insert_side_2.html)

Live readback on 18 December 2026 confirmed **4613** as Sélection Professionnel, 1936–1938, source 633, with zero bike-spec links. The evidence dates the Tour de France offering separately and leaves the Professionnel identity and date range intact.

## Pièces Détachées, 1949–50 — applied and validated 2026-11-23

All eight pages of the [French maker booklet](https://www.disraeligears.co.uk/site/simplex_-_pieces_detachees_1949-50.html) were read at full resolution. P.1 prints `1949–50`, and pp.3–4 identify the 1949 front designs. The import uses source **526**, `Simplex Pièces Détachées (1949–50)` (FR). The new records use 1949 as the documented year. Service listings supply construction and compatibility evidence. An end of production remains unverified for the illustrated specimens.

| Pages | Existing ID | Applied reconciliation |
| --- | --- | --- |
| 1, 6, 8 | 4635 | The early steel-pulley Tour de France has the appropriate `LE SIMPLEX` marking, curved plates and early claw construction. Add 883/858 cage plates, removable claw 829 and optional special frame end 880. P.1 distinguishes five service configurations, 3/4 speeds for chaîne 3 and 3/4/5 for chaîne 2. Retain the existing 1947–49 dates. |
| 3–4 | 2551 | `Simplex Competition (LE SIMPLEX Bte SGDG; no stop knob on upper shaft; metal top knob)` → `Simplex Tour de France Front Derailleur (1949 Competition lever type)`. Pivoted lever 1140, metal knob 960 and fork 1130 correspond to the specimen. Clamp and braze-on versions each accept the optional cable drive with stop assembly 1730. Retain 1949–55. |
| 5 | 2568 | The Type 39 Luxe matches cage 455, body 477 and the continuing cable model. Add complete clamp 466 and braze-on tab 367. Keep the 1939 drawing's limits, chainline and weight context and retain the existing 1939–55 range. Previous source 525 remains the earlier evidence for this design. |
| 3 | 1295 | `Simplex (6 bolt)` → `Simplex Double Chainrings (6-bolt, 990 couplers)`. The three separate two-bolt bridges and ring slots match. Rings 645–650 correspond to 45–50T, with offset bridges 998 and a three-arm adapter 992 for a five-attachment crank. The date changes from undated to 1949–49 as design evidence. The photographed packaging does not establish the specimen’s manufacture year. |

| Pages | Category | Added ID | Evidence |
| --- | --- | --- | --- |
| 2, 6 | Rear Derailleurs | 12405 | Grand Tourisme with fork 510/510B, long external spring 160 (389 tandem), and standard two-bolt Monobloc hanger 652. The alternative mount options include the earlier hanger 479. This is the coded 1949 assembly. The 1939 Grand Prix Duralumin 4590 has fork 272B and earlier body hardware, and the Tourist 303 rows use a different pull-chain mechanism. |
| 3–4 | Front Derailleurs | 12406 | 1949 Randonneur with model-specific fork 1130B and common 1140 lever mechanism. Clamp or braze-on, with optional cable stop 1730. The earlier 2548 and 2569 Randonneur specimens and Tour de France 2581 use the long-rod mechanism. |
| 6 | Shifters | 12407, 12408 | Standard Poignée Tournante uses full-length grip 1520, barrel 1514 and spiral drive 1706. The Poignée Spéciale Course uses short grip 1525 and barrel 1515. The booklet provides cable and housing lengths for rear derailleurs, both cable-operated front designs and tandem use. |

Rows 1295, 2551 and 4635 previously cited VeloBase (source 1). Their previous descriptions repeated their old titles followed by `, France`. The 2551 record also carried `, 156 grams (Spec)`. The parts booklet does not give that figure, so the weight is retained here as legacy evidence. The old search texts for the two retitled rows were `Simplex` (1295) and `Simplex Competition` (2551). Row 2568 previously cited source 525 and described its low mount, two independent limits, clamp or braze-on, 300 g with lever, 42–48T outer-ring installation data and 48 mm tandem chainline.

The 4640 specimen has the earlier pinned cage plates, 4639 has the `SIMPLEX JUY` marking, and 4559 and 4641 have the different wing logo or cage and pulley details. The p.1 drawing does not establish those variants' dates. The p.2 round-paddle lever resembles 6197, but the specimen's cap inscription and tightening bar differ from the `LE SIMPLEX DIJON` cap and optional wing screw shown. The new clamp 598 and braze-on base 599 differ from the prewar control fittings documented for 12404. Hold a separate frame-control row pending an exact specimen match. The p.5 1720 Fourchette-Carter fits the 1949 mechanism, but the drawing shows only the lower lever, so it cannot date the full 2552/2553 assemblies. The related 1297 bridge-type rings have different markings and conflicting steel/alloy identification. The 1294 integrated five-arm rings and 1298 Touriste are distinct.

Pp.6–8 include coaster-brake chain guides, Compétition and Randonneur quick-release fittings, dropouts, hardware and service boxes. The hub shells illustrate attachment of the quick-release hardware. The booklet gives no model identification for a complete hub.

Live readback matched all eight approved records. The full SQL rerun changed zero rows. The bike-link report matched the baseline across 118 catalogues and 24,829 specifications, with the same 15 prior discrepancies. The title groups around the early front 2551 and six-bolt rings 1295 narrowed after their identifications. There were no new near or parenthetical-name pairs. The steel-pulley 4635 and the separate JUY-marked 4639 and pinned-cage 4640 are recorded as reviewed variants.

## Le Simplex catalogue, 1939 — applied and validated 2026-11-23

The [French maker catalogue](https://www.disraeligears.co.uk/site/simplex_1939_-_catalogue.html) prints 1939 on p.1. Twelve pages and both sides of the archived insert were checked. The insert itself is undated. Page 9 corroborates its Type 38 coverage with 1938 and 1939 mounting diagrams and explicit instructions to specify which front derailleur is being serviced. The import uses source **525**, `Le Simplex catalogue (1939)` (FR).

| Pages | Record | Applied reconciliation |
| --- | --- | --- |
| 2–3, 11 | 4606 Route Léger | Specimen arm is marked Route Léger and has the two smooth steel pulleys, cam and D-shaped lower cage. Add the standard narrow three-speed package and optional four/five-speed variants. Its own detached hanger is unidentified. |
| 2–3, 9, 11 | 4607 Route Léger Monobloc | The two-bolt bracket and oval adjustment slot match adjustable hanger 479 for Monobloc dropout 411. The fixed 406 is drawn separately. Add the external spring, smooth pulleys and package options. |
| 2–3, 11 | 4590 Grand Prix Duralumin | The specimen is stamped Grand Prix Duralumin. The catalogue places this in the Route Extra-Léger range and keys alloy fork 272B and body 110B (three-speed or four-speed with narrow chain). |
| 4, 9 | 2568 `Simplex Luxe or Type 39` → `Simplex Type 39, Luxe Front Derailleur` | Low mount, slotted fork 455, two independent travel stops and tandem 48 mm chainline. 300 g including lever. Retain the existing 1939–1955 bounds. |
| 9 and insert | 2546 `Simplex (Standard or Grand Prix Duralumin)` → `Simplex Type 38 Front Derailleur (Standard or Grand Prix Duralumin)` | The reference artwork matches the tall triangular cage and cable approaching from below. The insert sells clamp, fixed braze-on and adjustable braze-on versions, in solo or tandem form. Extend the earlier front’s documented `year_to` 1938 → 1939. Retain the legacy 1934 start. |
| 6–7, 11 | 4586 and 4587 Champion du Monde | Update both single-pulley steel variants with the oil-bath mechanism, independent limits, 8T rear spread and 24T maximum. The catalogue quotes 350 g with control, excluding freewheel. Retain 4587’s separately reported 214 g and its slotted claw. The mount code is unresolved for that specimen. |
| 6–7, 11 | 4588 Champion du Monde Extra Leger | Specimen stamping matches the Extra-Léger. Catalogue weight is 300 g with control, excluding freewheel. Preserve the separately reported 177 g. |
| Insert | Added 12403 Sélection Standard, rigid bayonet tensioner | A height-adjustable rear shift fork with a separate rigid crank-area tensioner, spoke guard and narrow three-speed freewheel. The earlier boxed 4558 uses an articulated, spring-hinged tensioner and parallelogram shift fork. Its 1934–35 dates and retrospective source 54 remain separate. |
| 3–4, 7, 11 | Added 12404 469 Single Frame Control | P.11 sells a complete round-head lever. 469 identifies the 26–28 mm band, with other clamps 428/474/492/495, braze-on options and twin coupling bands. The later 6197, 6200 and 6201 specimens have different lever or body shapes. |

The eight updated rows previously cited VeloBase (source 1). Their old descriptions were the old titles followed by `, France`, with `, 214 grams (Spec)` for 4587 and `, 177 grams (Spec)` for 4588. The original search texts of the two retitled fronts were `Simplex` (2546) and `Simplex Luxe or Type 39` (2568). Both added rows use 1939 as their documented availability year.

The catalogue’s separate Luxe price column and chrome-series parts establish a Route Extra-Léger Luxe offering. Unmarked Grand Prix Type 4552 has a structurally related two-bolt mount, so an exact Luxe identification needs a marked part or material crosswalk. The insert’s prewar Sélection Tour de France uses a chain-release mechanism and separate fork/tensioner. The boxed Sélection Professionnel 4613 has a related rigid tensioner and possible auxiliary connection. A drawing or coded lever must distinguish the 286/287 chain-release assembly before creating a new row or extending 4613. The postwar Tour de France rows 4635/4639/4640/4641 use a different architecture and should be checked against the 1949–50 parts book.

The 1939 Universel-Caoutchouté roller 488 with tread 489 is a separate accessory. The fit note excludes loose tread 439 from the Route Léger and Champion du Monde because of the resulting diameter. The Petit Tendeur is a stand-alone chain tensioner. The unnumbered narrow freewheel is documented as part of the derailleur package, with a patented freewheel option, optional four/five-speed variants and a separate rigid coaster-brake setup. Pages 8–9 and 11 also cover frame fittings, tools, mounts and service parts.

Live readback matched all ten approved rows. The full SQL rerun changed zero rows. Bike link comparisons matched the baseline across 118 loaded catalogues and 24,829 specifications, with the same 15 prior discrepancies. The duplicate report flagged 4558/12403 as different generations, consistent with their different tensioners and shift forks. The old 2545/2546 title grouping disappeared after assigning Type 38. The only near pair remains the unrelated Simplex/Spidel SX440 T.

## Velo-Pages adverts — reviewed 2026-11-17, no DB changes

User requested ingestion of the five recovered adverts. All five were visually read, their archived page titles checked, and the relevant existing component families queried. Dates below are Velo-Pages attributions, not printed dates independently established from the sheets. No model reference is readable in these adverts, so pictured parts alone do not establish a numbered identity or production boundary.

| Recovered image / archived page | Archive attribution | Evidence and decision |
| --- | --- | --- |
| 25482 / [25480](https://web.archive.org/web/20111101000000/http://www.velo-pages.com/main.php?g2_itemId=25480) | May 1972 | Rear derailleur, twin down-tube controls and pushrod front illustrated. General quality promotion; no numbered model, weight or capacity. No new row or change to the numbered Prestige/SX/LJ families. |
| 25488 / [25486](https://web.archive.org/web/20111101000000/http://www.velo-pages.com/main.php?g2_itemId=25486) | June 1974 | Racing photograph with rear/front derailleurs and twin controls. The diagrams corroborate the period range but do not distinguish cage, mounting or model-code variants sufficiently for updates. |
| 25489 / [25489](https://web.archive.org/web/20111101000000/http://www.velo-pages.com/main.php?g2_itemId=25489) | December 1974 | Presidio Bicycle Shop advert: uncoded Simplex seat post, **9oz**, US$18. Non-fluted pillar drawing and generic name do not uniquely distinguish 8375 SLJ3639, uncoded 5902 SLJ or other earlier posts; do not convert the advertised weight into an exact manufacturer figure for a chosen row. No inferred 1974 start or merge. |
| 25493 / [25491](https://web.archive.org/web/20111101000000/http://www.velo-pages.com/main.php?g2_itemId=25491) | April 1977 | Leisure/touring range promotion: rear/front derailleurs, controls, QR skewers and seat post. Components have no printed model references or quantitative specifications. QR hardware is outside supported component categories. |
| 25496 / [25494](https://web.archive.org/web/20111101000000/http://www.velo-pages.com/main.php?g2_itemId=25494) | April 1978 | Touring transmission photograph and general range/capacity marketing. No exact numbered model/configuration established; no capacity or date copied to a particular row. |

Compared the numbered LJ1000/LJ4000/SLJ5000, SX A52, SLJ A500 and S3952 families, plus all existing Simplex seat-post rows. Retained the maker-catalogue identifications and descriptions; no independently supported additions, corrections, source-reference replacements or bike mappings arose. No SQL or new source row was needed solely to record generic corroboration. This closes these five adverts' unread work; reopen a component identification only with new distinguishing evidence. Removed the recovered images and task metadata after recording the source locations. The decisions do not create additional source-hunt tasks.

## Prestige front override decision — 2026-10-28

The user retained the unranged `simplex prestige: 2583` front override, including
1970–82 specifications that ran beyond the date range recorded at the time.
Live readback on 2026-12-06 gives 1964–1982. The date range alone cannot identify
the later fronts. See the [Dutch fitment comparison](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#dutch-prestige-front-derailleur-comparison--2026-12-06) and the [applied 1980 rear decision](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#1980-dutch-pl-8-m-derailleur-line--applied-2026-12-06).

### AV.223 chain guards and triple parts — 2026-12-06

The 1964 maker catalogue, printed p. 2, specifies a 28 mm clamp for the changer and calls **C 252** and **C 253** optional chain guards (`carter`), respectively clamped and brazed to the frame. The 1970 Evian–Simplex trade catalogue repeats the triple-conversion parts on pp. 16 and 23. The exploded drawing labels the alternative screw **24** and traverse shaft **1922.T**, replacing **1928** and **1922**. The fitting sheet's reference to screw 24 is an adjustment instruction for the triple model. The 1970 parts diagram identifies both conversion parts. These are description corrections for **2583**, independent of the later Dutch fitment question. [1964 maker p. 2](https://cyclespeugeot.web.fc2.com/catalog/simplex64/1964_simplex_03l.jpg) · [1970 p. 16](https://ebykr.com/wp-content/uploads/2026/11/ebykr-simplex-1970-catalog-evian-simplex-catalogue-no-70-p18.webp) · [1970 p. 23](https://ebykr.com/wp-content/uploads/2026/11/ebykr-simplex-1970-catalog-evian-simplex-catalogue-no-70-p25.webp) · [Fitting sheet](https://ebykr.com/library/simplex-prestige-637-instructions/).

**Applied and validated on 2026-12-06.** Registered [Evian-Simplex Catalogue No. 70 (March 1970)](https://ebykr.com/library/simplex-1970-catalog-evian-simplex-catalogue-no-70/) as source **623** and updated **2583** from source **204** to **623**. The revised description reads `AV 223 double and AV 323 triple for 28 mm seat tubes. Optional chain guards C 252 (clamp-on) and C 253 (braze-on). The 1970 triple conversion uses screw 24 and shaft 1922.T in place of 1928 and 1922. 144 g measured.`

The transaction inserted one source and updated one component. A replay affected zero rows. Live readback confirmed the 1964–1982 date range and the same 53 linked bike-spec IDs. The quality report had zero errors. The link comparison reproduced the 14 pre-existing Huret proposals across 24,877 specs, with no new differences. All 14 tests passed.

To reverse the component change, guard on **2583**, source **623** and the exact revised description, then restore source **204** and `AV 223 double ring and AV 323 triple ring front changers for 28mm tubes (clamp housing C 252, brazed-on C 253); screw 1928 replaced by 24 converts a 223 into a 323. 144 grams (Actual).`

## Simplex "Dérailleurs - spécialités" catalogue (24 images, September 1981, via disraeligears.co.uk)

- `data_source` 58. Source:
  https://www.disraeligears.co.uk/site/simplex_-_derailleurs_specialites_1981.html
  (images `00_main_images/simplex_-_derailleurs_specialites_1981_*_main_image.jpg`:
  front_cover, inside_front_cover, page_1..page_20, inside_rear_cover,
  rear_cover; printed page N = page_N). Dated by "Printed in France -
  09-1981 - Imp. Gougenheim-Lyon" on the contents page. Eight months
  after the January 1981 poster, same printer. The most complete Simplex
  spec catalogue: every model has a weight, capacity and max sprocket,
  and P/SP options are given with their own weights.
- **Key finding: SX610's old "version 1/version 2" weights were P vs
  SP.** Here SX610 T/P is 311g and T/SP 275g; GT/P 332g and GT/SP 296g.
  That confirms the follow-up merges 4630 -> 4631 and 4628 -> 4629.
- **The 1984 catalogue's "/P" weights are SP weights on some rows:**
  SX410 "T/P" 279g, SX610 "T/P" 275g and SJ810 "GT/P" 296g all match this
  catalogue's SP versions. It isn't systematic (1984's SX410 GT/P 336g and
  SX610 GT/P 332g are correct P weights), so notes were appended to 4621,
  4614 and 4631 rather than rewriting the 1984 labels.
- **SP 3959 settles the 21.2mm twin stem lever:** printed SP 3959 here
  (and S 3959 in 1978), so the January 1981 poster's "SP 3599" was a
  misprint. 7290's "3599 for 21.2mm" was corrected to "3959 for 21.2mm
  (Jan 1981 poster misprint 3599)".
- vs January 1981: new are SX610 T/GT, S061 (with T/SP 251g), SJ A222/223
  and SLJ A422/423 with CX options, the renumbered SLJ 505x levers
  (lighter than the 500x they replace: 5055 51g vs 5005 54g, 5058 35g vs
  5008 38g), and SX P 4562/4563 and 4503/4506. Gone are SX100 T, SLJ6000
  T/GT and SLJ5000 (DB year_to values already at or below 1981).
- year_from moved down to 1981: 2575 SJ A222, 2576 SJ A223, 7263 SLJ
  A422, 7264 SLJ A423, 7322 SXP 4503, 7323 SLJ5068. Each got a short "Sep
  1981" note.
- Enriched: 4631 SX610 T, 4629 SX610 GT (answers its "version pictured
  unconfirmed" note), 4616 S061 T (first SP weight), 4620 SX410 GT, 4658
  SX110 T, 6240 SLJ 4th type (SLJ 5057 twin 88g confirmed), plus the
  1984-label notes on 4621/4614.
- New (7341-7344, 1981-1981): SLJ5055, SLJ5058, SXP 4562, SXP 4563. The
  SLJ 5057 twin needed no new row (6240 holds the ref).
- Left unresolved: 4615 S0 is at 233/255 chars, so this catalogue's S0/P
  figures (250g, 28t/28t, vs January's 246g, 26t/28t) weren't added.
  No deletes, and no bike-linked rows changed years.

## Simplex "Derailleurs" catalogue, English edition (6 scans, July 1978, via disraeligears.co.uk)

- `data_source` 57. Source:
  https://www.disraeligears.co.uk/site/simplex_-_derailleurs_1978.html
  (images `00_main_images/simplex_-_derailleurs_1978_scan_N_main_image.jpg`,
  N = 1-6; scans 2-4 and 5-6 are two spreads). Dated by the imprint
  "Printed in France - 07-1978 - Imp. Gougenheim - Lyon". The earliest
  dated Simplex source for the 1970s-80s range.
- Spec catalogue, items numbered 1-68: weights, capacities, tube sizes,
  model refs. Its own key: P = "fit rear fork end without hanger", SP =
  "with hanger" (frame meaning, as in the 1981 poster). It also notes the
  C.P.S.C.-compliant 5mm allen cable-grab screw 4082 on all rear mechs.
- vs September 1979: here but gone by 1979 are SX A12 (25.4mm), SX
  A42/A43, LJ A302/A303, LJ A322/A323, the S stem levers sold as
  S3956/S3958, the dural SX3612-3614 levers, and DP213/215. Not yet here:
  SLJ5500, SLJ5001, SLJ6600, SX A52/53, SJ A102/103, which supports their
  1979 starts. SLJ5000 is still current with CP/T/GT cages.
- year_from moved down to 1978 (26 rows): 7306/7307 DP210/211, 7281-7284
  SLJ A502/503/522/523, 7279 SX A23, 7277 SLJ6000 GT, 7305 SLJ4164,
  7285-7288 S3950/3951/3952/S2954, 7289/7290 SP3510/3511, 7294-7296
  LJ4010/4012/4084, 7297-7299 SLJ5005/5007/5008, 7300-7303 SXP
  4189/4190 and SXP-L 4191/4192, 7304 SLJ2615. Most also got short
  "1978 catalog:" notes (silver/gold options, "without click" vs "luxe",
  SLJ4164's 188mm/193g).
- 7289/7290 SP3510/SP3511 were sold in 1978 as S 3956/3957/3510 and S
  3958/3959/3511 (same part numbers, S prefix), noted on each. Two
  corrections there:
  - Lever material: the 1981 pass wrote "light alloy lever", but the
    poster's shared Series S/SP header says "lever member Zytel" and 1978
    says Delrin. Replaced with "Zytel lever".
  - The 21.2mm twin is "SP 3599" in the 1981 poster (7290 already said so)
    and "S 3959" in 1978. Both kept at the time; the September 1981
    catalogue later showed SP 3959, so 3599 was a poster misprint (see
    that section).
- Enriched only (years already covered 1978): 4615 S0 (243g, 25t, P
  only), 4647 S001 T, 4657 SX100 T, 4658 SX110 T, 4621 SX410 T (T/P 311g;
  the 1981 poster says 315g), 4614 SJ810 GT (GT/P 330g), 4646/4600 LJ1000
  CP/T (245g), 4603/7278 LJ4000 CP v2/T v2 (177g), 4650 SLJ5000 (230g,
  all three cages' capacities), 2567 LJ A302. The 1978 catalogue prints
  one weight per CP/T pair (items 8 and 9), so the LJ1000 and LJ4000
  notes say "(one figure for CP and T)"; the first pass had appended it
  as if it were model-specific.
- New (14 rows, 7327-7340, all 1978-1978): front SX A12, SX A42, SX A43,
  LJ A303, LJ A322, LJ A323; shifters SX3612, SX3613, SX3614, LJ4001
  (LH double clip, missing from the 1981 LJ set), SLJ5006 (LH double
  clip, likewise); chainrings DP213/DP215 (5-pin, 28-50t); seat post
  4160 (all dural, not fluted, 197g; no unnumbered DB seat post matches).
- No deletes. Rows with bike links (2567, 2577, 2586, 4621, 4657) already
  covered 1978, so no override years were affected.
- Out of scope: QR SLJ/SX 3607, demultiplicator 3637L, cable clips and
  tunnels, dropouts, seat bolt 3649A, chainguards C1 A/C2 A, tensioners
  T 232/234, spoke disc. Item 53 prints "SLJ 4146 A (240 mm)", a likely
  misprint for SLJ 4164 A.

## Simplex "Dérailleurs - Pièces Détachées" parts book (20 pages, September 1979, via disraeligears.co.uk)

- `data_source` 56. Source:
  https://www.disraeligears.co.uk/site/simplex_derailleurs_-_pieces_detachees_1979.html
  (images `00_main_images/..._front_cover_main_image.jpg` and
  `..._page_N_main_image.jpg`, N = 2-20; PDF page N = printed page N).
  Dated by the page-20 imprint "Nouvelle Imprimerie Dijonnaise. Printed
  in France. Septembre 1979". The earliest dated Simplex source we have
  for the 1970s-80s range.
- Exploded parts diagrams only: no weights, capacities or prices. Its
  evidence is which model refs and P/SP/CP/T/GT variants existed by
  September 1979. Sub-part numbers were not ingested.
- Range shown: rear S0, S001, SX100 (T/P only), SX110, SX410 T/GT, SX810,
  SJ810 GT, LJ1000 CP/T, LJ4000 CP/T, SLJ5001 CP/T/GT, SLJ5500 CP/T/GT,
  SLJ6000 T/GT; front SA02/12, SX A22/23/52/53, SJ A102/103, SLJ
  A502/503/522/523; shifters "Manettes" S/SJ/LJ/SLJ families (no model
  refs, so they can't pin a row), SXP 4189/4190, SXP-L 4191/4192, SLJ2615;
  DP210/211 chainrings; SX 1500 and SLJ4164/4164A seat posts. Out of
  scope: T 232/234 chain tensioners, relay 3637L, SLJ/SX 3607 QR, tunnels
  4123/4124, dropouts, chainguards C1/C2.
- vs the January 1981 poster: SLJ5001 and S0 are here but SLJ6600 and the
  numbered S/SJ/SLJ shifter refs aren't; SX100 GT is in neither.
- year_from moved down to 1979 (the book predates the 1980/1981 starts the
  poster passes gave them): 7279 SX A23, 7280 SX A53, 7281 SLJ A502, 7282
  SLJ A503, 7283 SLJ A522, 7284 SLJ A523, 7300/7301 SXP 4189/4190,
  7302/7303 SXP-L 4191/4192, 7304 SLJ2615, 7306/7307 DP210/211, 7305
  SLJ4164, 5901 SX 1500, 7310 SLJ5500 T, 7311 SLJ5500 GT/SP, 7277 SLJ6000
  GT. 7306/7307 enriched with the interchangeable-ring refs by tooth count
  and the 992b 5-arm spider; 7305 with the 1979 shaft lengths (4163 195mm
  / 4163A 247mm, vs 190/240mm in 1981).
- 4615 "SO" (1970-1970, bare) retitled "Simplex S0" (digit zero, as in
  S001/S005/S007) and extended to 1981, enriched with this book's S0/P
  and S0/SP and the 1981 poster's panel-2 specs (S0/P 246g, S0/SP 216g,
  S0 E/P 246g). The 1981 year_to comes from the poster, which the 1981
  pass had missed for this row.
- New: 7324-7326 SLJ5001 CP / T / GT (1979-1979, Super LJ group). They
  share body 3936 and pivot bolts with the SLJ5000 line (4650, 1971-78),
  while SLJ5500 uses body 4416, so they're read as the last SLJ5000
  update rather than a new line. Kept as separate rows rather than
  folded into 4650.
- Merged/deleted: 2592 "Super LJ 503 (triple; first version)" (velobase,
  bare, undated, `86E493E0-2A15-4108-A63E-8196137F5684`) -> 7282 SLJ
  A503, which took its Super LJ group and an "aka Super LJ 503 (triple)"
  note. Same pattern as the 2593/2594 -> 7284 merge.
- Left alone: 4618 SX100 GT (1975-81, velobase) is absent from both this
  book and the 1981 poster (both show SX100 T/P only), which is weak
  evidence on its own. 2589 "Super LJ" (bare, generic) is too generic to
  map.
- The override comment on `'simplex sx 410 tsp'` ("TSP variant not in
  DB") is still right: this book shows SX 410 T/SP, but P/SP pairs share
  one row (4621).

## Simplex "New Generation" & Selematic brochure (6 pages, 1982)

- Small single-product-line brochure (not a full-line catalog): the
  Selematic pressure gear-changer plus the "new generation" SJ/SLJ
  derailleurs and SXP/SLJ shifters. Printed 09-1982 per the back-cover
  imprint. Scan, no text layer.
- Rear derailleurs: S061 T/P, SX610 T/P, SX610 GT/P, SLJ6600 T/SP, SLJ6600
  GT/SP already/partly in the DB.
  - 4654 "SLJ6600 GT (long cage)": year_to 1980 -> 1982 (catalog postdates
    it; weight matches exactly, 208g both).
  - 4630 "SX610 T (version 1)": had no weight, catalog gives 311g -
    appended.
  - 4628 "SX610 GT (version 1)", 4655 "SLJ6600 T (version 1)": years
    already compatible (1982 within range); left alone (4655's catalog
    weight, 195g, differs from the DB's 204g by a small margin - ordinary
    measurement variance on a hand-weighed vintage part, not treated as a
    different SKU).
  - New: S061 T/P (7262) - no match anywhere in the DB. 287g, capacity
    30/30 teeth, T/SP fork-end fitting. Single-catalog attestation,
    year_from = year_to = 1982.
- Front derailleurs: SJ A222/A223 already in the DB but dated 1984-1985;
  this 1982 brochure predates that.
  - 2575 "SJ A222", 2576 "SJ A223 (triple)": year_from 1984 -> 1982.
    Catalog also carries fitting/capacity detail (Ø28/28.6mm down tube,
    brazed tunnel 4123, 14/24-tooth capacity) the DB description lacked -
    appended. Catalog's weights (108g/119g) differ from the DB's 126g
    spec on both - noted in the appended text, not overwritten.
  - New: SLJ A422 (7263), SLJ A423 triple (7264) - no match at all in the
    DB (a separate SLJ-series-compatible SKU from SJ A222/223, identical
    weight/capacity/fitting). Single-catalog attestation, year_from =
    year_to = 1982.
- Shifters (SXP 4506, SLJ 5057, SXP 4557/4558, SXP 4555/4556, SXP L
  4543/4542, SXP 4541/4540), resolved on a follow-up pass: only one had a
  confident match - SLJ 5057's 88g is exact against `Simplex SLJ (4th
  type, black anodized)` (6240, also 88g), both retro-friction down-tube
  levers, so appended the part-number note to that row's description
  rather than retitling. The other 5 had no weight in the catalog and
  outnumber the DB's 4 unnumbered SXP "type" buckets, so inserted as new,
  distinctly-specced rows instead of forcing an uncertain match: SXP 4506
  (7265), SXP 4557/4558 (7266), SXP 4555/4556 (7267), SXP L 4543/4542
  (7268), SXP 4541/4540 (7269) - all `source_ref` 51, year_from = year_to
  = 1982.

## Simplex "Derailleurs" fold-out poster catalog (16 panels, January 1981, via disraeligears.co.uk)

- Dated precisely by the printer's credit line on the last panel:
  "Printed in France - Imp. Gougenheim - Lyon - January 1981". Spec-sheet
  style catalog (weight/housing material/capacity/fitting tables per
  model ref) across Rear/Front Derailleurs, Shifters, Seat Posts and a
  chainring line - 45 rows touched in total (9 Rear Derailleurs, 12 Front
  Derailleurs, 20 Shifters, 2 Seat Posts, 2 Chainrings).
- Convention followed throughout: P vs SP (standard fork end vs
  with-hanger) and L/R lever pairs are folded into one row's description,
  matching how existing sibling rows already did it (e.g. 4658 "Simplex
  SX110 T" already notes both its fork-end weights in one row) - not
  split into separate rows. A genuinely different cage/capacity (GT =
  long cage) gets its own row, matching existing SX410 T vs SX410 GT
  (long cage).
- Years extended: 4657 "SX100 T" and 4658 "SX110 T" (year_to 1980->1981),
  4600 "LJ1000 T" (year_to 1970->1981, a big jump but the catalog
  attests the same identifiable part still current), 5901 "SX 1500" seat
  post (year_to 1980->1981).
- Enriched (catalog detail folded in even though years already agreed):
  4614 "SJ810 GT" (P/SP weight split), 4646 "LJ1000 CP", 4647 "S001 T,
  Prestige (version 2)" (its missing with-hanger weight), and all 6
  matched Front Derailleur rows (2585 SA02, 2586 SA12, 2577 SX A22, 2580
  SX A52, 2573 SJ A102, 2574 SJ A103) - the DB's bare descriptions lacked
  housing material, fixing-clip material, and chainring compatibility
  that the catalog gives for every model.
- New rows - Rear Derailleurs: "SX810 T" (no `SX810` row existed at all),
  "SLJ6000 GT (long cage)" (only the 26t plain `SLJ6000` existed), "LJ4000
  T (version 2)" (the `LJ4000 CP` line has v1/v2/v3 but `LJ4000 T` only
  had v3 - a gap this catalog's 1981 attestation fills, dated to the same
  1978-1984 window as CP's v2). Front Derailleurs: "SX A23"/"SX A53"
  (triple versions of A22/A52), and the entire **SLJ A** series
  (SLJ A502/503/522/523) - none existed. Seat Posts: "SLJ4164" - only a
  **Spidel**-branded `Spidel SLJ 4164, Serie Sport Ref 01` existed
  (same OEM-rebadge pattern as other Spidel/Simplex rows), no plain
  Simplex-brand row. Chainrings: "DP210"/"DP211" (steel/dural 3-arm
  detachable double chainwheel, 45-53t) - nothing like it existed.
  Shifters: **all 20** model refs (Série S/SP/SJ/LJ/SLJ down-tube and
  braze-on-boss levers, SXP/SXP-L stem levers, SLJ2615 handlebar control
  lever) - none matched any existing DB row, including the DB's bare
  "type"-generation Shifters placeholders, which are mechanically
  stem-mount rather than this catalog's down-tube clip/braze-on series.
- One case deliberately left as new inserts rather than reinterpreting an
  existing row: 4651 "SLJ5500 (version 1)" is dated 1979-1984 at 219g,
  but this catalog's three SLJ5500 variants (CP/SP 183g, GT/SP 201g,
  T/SP 192g) are all 20-35g lighter - too big a gap for measurement
  noise, so treated as a separate lighter sub-line rather than asserting
  they're the same casting as "version 1". **Correction (1984 pass):**
  those three inserts never actually landed in the DB; they were added
  by the 1984 pass below (7309-7311, dated 1981-1984).
- Panel 16 is a separate 1928-1935 historical facsimile insert bundled
  into this 1981 catalog (race palmarès by year, plus original "Le
  Simplex Type Route"/"Super-Simplex" pricing) - handled as its own pass,
  not part of the above. Scan quality is poor (the site's own caption:
  "poorly printed and of limited utility"), so only two clearly legible
  matches were actioned: 4550 "Simplex (like Cyclo; chainstay mount)" and
  4551 "(...; hanger mount)" (both bare, 1928-1950) enriched with "Le
  Simplex Type Route"'s 1928-35 pricing (87/110/120fr for 2/3/4-speed)
  and its three fixation options; 4558 "Simplex Selection Standard (Super
  Simplex Competition)" (bare, dated exactly 1934-1935) enriched with the
  "Super-Simplex"'s separated parallelogram-arm/tensioner mechanism.
  "Le Simplex Type 38" and "Le Simplex Type Tour de France 34" have no
  DB match and the surrounding print was too degraded to transcribe
  confidently - left unresolved rather than guessed.

## Simplex catalogue (20 pages, 1989, via disraeligears.co.uk)

- `data_source` 59. Source:
  https://www.disraeligears.co.uk/site/simplex_-_catalogue_1989.html
  (images `00_main_images/simplex_-_catalogue_1989_page_N_main_image.jpg`,
  N = 1-20; printed page N = page_N, pages 2 and 19 blank). Dated by the
  page-18 imprint "Photos: Christian Morel - Garnier imprimeur conseil -
  Dijon/France - 1989". Trilingual FR/EN/DE. The company had moved to
  Marsannay-la-Côte. First Simplex catalogue with 5-digit ordering refs
  (10071, 11402...) alongside model names. All rear mechs are usable
  non-indexed (3-7 speed) or indexed (5-6, or 5-7 on the slant
  parallelograms).
- vs 1984: the range is almost entirely replaced (no Bronze/Silver/Gold
  tiers, no SX410/610/630, S061, SLJ5500/6600, SLJ A fronts, SX 88xx, SP
  246x). Carried over: SX A32/A33 (A33 now 20t capacity, was 24t),
  SJ6320/6321, SJ6311, SLJ5068/5069, SLJ6164. MB2700/2701 replace the
  1984 MB2600/2601.
- year_to moved to 1989: 2578 SX A32, 7312 SX A33, 7319 SJ6320, 7323
  SLJ5068, 5904 SLJ 6164. year_from moved down to 1989: 4561 Alpha T,
  4569 Fun Bike SX GT, 2549 "Simplex 302" (the catalogue's SJ A302,
  Vallée set, 125g; noted, not retitled).
- Enriched (refs/weights/capacity appended): the above plus 4570 S002 T
  (T/SP 11402, GT/SP 11403), 4564 Vallee (T/SP 10111, 271g), 4565 SX
  Foret GT (GT/SP 10116, 313g), 6212 SJ 2nd type (SJ6311 chrome 11353),
  2579 SX A32 white (10502).
- New (18 rows, 7349-7366, all 1989-1989): rear SX650 (Touring, 300g);
  front SX A202, SX A203, SJ A303, SJ A Fun Bike; shifters SX5810,
  SX5811, SX5820, SXP5803, SXP5806 (SX 58 series, acetal), SJ6310 (SJ 63
  chrome collar), MB2700, SX Index (one row listing the colour/fitting
  refs), IR8020, ERGO 2900 (left-hand refs folded into the right-hand
  rows); Wheel(sets) Free Style Mod 300 / Mod 400; Freewheels "5/6-speed
  index freewheel" (5.45mm pitch, no model name in the catalogue).
- Retitled (follow-up): 4564 "Vallee" -> "SX Vallee T", the catalogue's
  SX Vallée T/SP, to match 4565 "SX Foret GT" / 4568 "SX Foret T"
  (accents dropped as in those rows).
- Added (follow-up): 7367 "Simplex S002 GT" (GT/SP 11403, 270g, 38t,
  max 32t), giving the long cage its own row per the T/GT convention. It
  had only been mentioned inside 4570 S002 T's description, which was
  left as is. Dated 1989-1990; the 1990 year_to follows 4570, whose
  velobase text also covers the GT version.
- Merged/deleted (the catalogue shows one Alpha T sold in three colours
  and one SX Forêt GT, so the bare velobase "version" rows weren't
  independently attested):
  - 4562 "Alpha T (version 2)" (bare, 1990,
    `05F54A27-064B-484C-A00E-86889E77909F`) and 4563 "Alpha T (version
    3)" (bare, 1990, `E41C2843-A92D-4B08-B4DA-8D29849ACBCD`) -> 4561,
    retitled "Simplex Alpha T", now 1989-1995.
  - 4566 "SX Foret GT (version 2)" (1990, 315g,
    `F7030D7D-730B-460F-9F47-5A298518ACCA`) and 4567 "SX Foret GT
    (version 3)" (bare, 1990, `9163A732-22B9-4C5F-94D7-D2652ECDDF32`) ->
    4565, retitled "Simplex SX Foret GT", now 1989-1990.
- Left alone: 4568 SX Foret T (1990; the catalogue shows only GT), 2582
  "Simplex Alpha" front (bare, undated; no Alpha front in this
  catalogue), the 651 rows and the 6219-6221 Alpha shifters (1990s). The
  chain on page 12 has no model name and was not added. Out of scope:
  bosses 5482/4294, collars 3604/3594/2112, cable guide 5244, gear guard
  5799, seat-post QR 11099 and bolt 3649, and the page-15 spare parts
  (hanger plates 5122/150 and 46000/150, pulley 2648/150, Fun Bike pivot
  2551/122, Alpha index adjuster 11400/000).

## Simplex "Loisirs... détente" catalogue (20 pages, September 1984)

- `data_source` 55. Source: `~/Downloads/Simplex/scan0001-0020.jpg`
  (printed page N = scan(N-1) for pages 6-19, e.g. page 7 = scan0006);
  complete copy at
  https://www.disraeligears.co.uk/site/simplex_-_loisirs_detente_1984.html
  (images `..._loisirs_detente_1984_{front_cover,inside_front_cover,page_1..20,inside_rear_cover,rear_cover}_main_image.jpg`).
  Dated by the rear-cover edge imprint "Conception et réalisation
  Gougenheim imprimerie publicité Lyon - Printed in France 09/84". The
  local scan clipped it and was first misread as "1?/84"; the
  disraeligears copy shows it in full. Corroborated by the president's
  foreword ("By 1984..."). Bilingual FR/EN spec-sheet catalogue organised
  by range: Bronze, Silver Sport/Touring/"Mountain Bike", Gold
  Racing/Touring, plus QR/seat posts, braze-ons and dropouts (out of
  scope).
- Page 20 (BMX wheels, missing from the local scan) was ingested from
  the disraeligears copy: new Wheel(sets) rows 7345 FW200 (front, 1400g),
  7346 RW200 (rear, 1438g), 7347 FW201 (front with drum brake, 1596g)
  and 7348 RW201 (rear with drum brake, 1640g). All are 1984-1984,
  `source_ref` 55, glass-fibre polyamide 6/6 with light-alloy hubs and
  five colours. Pair refs PW200/PW201 are noted in the descriptions
  rather than given their own rows. These were the first Simplex
  Wheel(sets) rows in the DB.
- New vs 1981/82: the first Simplex MTB group (SX 630 GT/SPMB, SJ A103
  MB, MB 2600/2601 thumb shifters), SX 1 T/P, SX A32/A33, SX 630 T/SP,
  Delrin SX 88xx / S 344x / SP 246x levers, Zamac SJ 62xx/63xx levers,
  SLJ 5068/5069, SLJ 6164 seat post (successor to 1981's SLJ4164).
  Dropped: LJ1000, SX100/110, SLJ6000 GT, SA02/12, SX A22/23/52/53, SLJ
  A502/503/423, most SXP stem levers, Selematic. Their DB year_to values
  were already at or below 1983, so nothing needed capping.
- Years extended to 1984: 4655 SLJ6600 T (v1), 4654 SLJ6600 GT, 7263 SLJ
  A422, 7304 SLJ2615, 5901 SX 1500. 5904 SLJ 6164 was undated, now
  1984-1984.
- Enriched only (capacity/weight/fitting appended, years unchanged):
  4614, 4620, 4621, 4631, 4629, 4632, 4633, 4603, 2578, 2575, 2576.
  Catalogue part numbers appended to unnumbered rows: 6209 "Zytel levers,
  square finger pads" = S 3448 (71g exact), 6212 "SJ (2nd type)" = SJ 6311
  (105g), 6231 "MB Silver Range" = MB 2600/2601 (180g = 2x90g), 6239 "SLJ
  (4th type)" = SLJ 5057 (the 1984 photo shows a silver lever, not 6240's
  black anodized one, so 6240's years were left alone).
- Left ambiguous: SX 610 GT/P at 332g matches 4628 v1's weight but
  4629 v2's years. Noted on 4629 only.
- New (16 rows, 7308-7323): SX1 T; SLJ5500 CP / T / GT (version 1)
  (1981-1984, see the 1981 correction above; GT is "version 1" because
  4652 is the 1985-90 "version 2"); SX A33; SJ A103 MB; shifters S3445,
  SP2466, SP2468, SX8811, SX8820 (+8821 LH), SJ6320 (+6321 LH), SJ6211,
  SJ6220 (+6221 LH), SXP 4503, SLJ5068 (+5069 LH).
- Bike override repointed (follow-up pass): `'simplex slj 5500 cp'` in
  `generate-bike-update-sql.js` 4651 -> 7309, and bike_spec 2553/2572
  (1979 Peugeot PY 10 CP / PY 10 LC, "Simplex SLJ 5500 CP") moved with
  it. That moved 7309's year_from 1981 -> 1979, on the 1979 Peugeot
  catalogue's evidence (data_source 40, a bike catalogue, not this one).
  4651 "SLJ5500 (version 1)" now has no bike links.
- Retitled: 4616 "SO61 T" -> "S061 T" (letter-O typo); 4655 "SLJ6600 T
  (version 1)" -> "SLJ6600 T" (there was no version 2 row); 4620 "SX410
  GT (long cage)" -> "SX410 GT"; 4654 "SLJ6600 GT (long cage)" ->
  "SLJ6600 GT"; 7277 "SLJ6000 GT (long cage)" (1981 pass) -> "SLJ6000
  GT", search_text updated too (the 1981 insert had baked the suffix
  into it). Its description also said "1981 catalog: T/SP 250g", but
  panel 5 of the poster gives SLJ 6000 T/SP 238g and GT/SP 250g, so
  corrected to "GT/SP 250g". 4653 "SLJ6000" (238g) -> "SLJ6000 T" to
  pair with 7277, since 238g is exactly the poster's T/SP; also
  enriched with the poster's T/SP spec (26t capacity, max sprocket 24t).
  4652 "SLJ5500 GT  (version 2)" (stray double space) -> "SLJ5500 GT";
  7311 "SLJ5500 GT (version 1)" -> "SLJ5500 GT/SP" (the catalogue name),
  since the "version 2" it was numbered against is gone. The two GT rows
  are now told apart by name and weight (7311 1981-84 at 201g, 4652 at
  219g).
- Merged/deleted (follow-up pass, at the user's call): 4651 "SLJ5500
  (version 1)" (velobase, 1979-1984, 219g, no cage type,
  `B35882D6-65CE-43AC-B68E-B329887D1C77`) -> 4652 "SLJ5500 GT", now
  1979-1990. The two velobase rows shared the same 219g, which matches
  no SLJ 5500 in the 1981 or 1984 catalogues (183/192/201g). Its bike
  links had already moved to 7309.
- Deleted (follow-up pass, not catalogue-driven): 4609 "S005, Composit"
  (velobase, bare, `7184D8BF-4731-40BE-AF44-5BCCC0EECF1D`), an
  exact-title, same-years duplicate of 4610, which keeps its 255g spec.
  4612 "S007 T" (velobase, bare, `0A3F1654-775B-4724-AB13-B1F598160104`)
  -> 4572 "S007T" (same 1991-1995, keeps its 257g spec); the titles
  differ only by a space. 4572 then retitled "S007 T" to match 4611 "S007
  GT". 4647 "S001 T, Prestige (version 2)" -> "S001 T, Prestige" (no
  version 1 row existed; 4582 "Prestige (variant version of AR637P/NI)",
  1974, may be what it was numbered against, but nothing links them);
  also added the 1981 poster's T/P weight (272g), which the 1981 pass
  had skipped, next to its T/SP 236g.
- Merged/deleted (follow-up pass, not catalogue-driven): 4582 "Prestige
  (variant version of AR637P/NI)" (velobase, bare, 1974,
  `D357B3A8-5CCF-47F2-9F0A-A7FE9038E6CD`) -> same-titled 4583 (246g,
  6 bike links, the `'simplex prestige'` override). 4583's year_to moved
  1972 -> 1974; the override comment was updated to match.
- Reworded 4617 "SX 810 T" and 4658 "SX110 T" hanger text. **Gotcha:**
  "hanger" means opposite things in the two sources. The 1981 poster's
  "Fits fork end: with hanger" (SP) describes the *frame* (the dropout
  has a hanger, so the derailleur has no claw and is ~36g lighter);
  velobase's "with/without hanger" describes the *derailleur* (its own
  claw). The velobase text was correct all along. A first pass misread
  it as an error and "fixed" both rows into the poster's meaning, which
  then read backwards. Final wording names the claw explicitly:
  4617 "266 grams (Spec), SP version (no claw, for frames with a
  derailleur hanger)"; 4658 "283 grams (Actual) with integral claw
  (standard dropouts), approx. 248 g without (SP, for frames with a
  hanger)". 4656 "SX300 T" (direct attachment 279g, with hanger 292g)
  is consistent and was left alone. 4647 "S001 T, Prestige" carried the
  poster's own phrasing ("T/SP (with hanger) 236g"); reworded to "T/SP
  (for frames with a hanger) 236g". Read "hanger" in any source by which
  part it belongs to before treating weights as contradictory.
- Merged/deleted (none had bike_spec links or overrides):
  - 7262 "S061 T/P" (1982 pass, `cccbde79-bd11-11f1-a2df-02fea3763e8d`)
    -> 4616. The 1982 pass missed the match because of the SO61 typo.
    Both rows were 287g.
  - 7276 "SX810 T" (1981 pass, `8acf1f80-bd18-11f1-a2df-02fea3763e8d`)
    -> 4617 "SX 810 T" (same 266g T/SP). 4617 also took its SX group.
  - 2588 "Super LJ A 522" (velobase,
    `3475EE29-C9B1-4A25-BC95-9BF6B7434423`) -> 7283 "SLJ A522", same
    114g. 7283 is now 1980-1984 in the Super LJ group.
  - 2593 "Super LJ 523 (triple)" (`6897DE83-CFB2-42F8-81B6-BD286984FF44`)
    and 2594 "Super LJ 523 (triple; second version)"
    (`D286DD35-9F7C-4CDA-8114-32536EED7089`), both bare velobase rows
    dated 1980, -> 7284 "SLJ A523", now 1980-1984. Nothing distinguished
    the "second version".
  - 7265 "SXP 4506" (1982 pass, `1d2bc191-bd12-11f1-a2df-02fea3763e8d`,
    89g) -> 6216 "SXP (2nd type; stem mount)", whose 86g matches the 1984
    catalogue exactly.
  - 6214 "Simplex (Delrin)" (velobase, bare, 1984-1985,
    `2328F219-60B4-40BD-BF62-038E49A9369A`) -> 7317 "SX8811", on a
    follow-up pass at the user's call (it could equally have been SP
    2468). 7317 took its year_to, now 1984-1985.
  - 4628 "SX610 GT (version 1)" (velobase, 1981-1983, 332g,
    `82D7087F-50FC-424E-B57B-79B9947EFFA0`) -> 4629 "SX610 GT (version
    2)", on a follow-up pass at the user's call: the 1984 catalogue's
    332g GT/P matched v1's weight but v2's years, so the split wasn't
    supported. 4629 is now 1981-1985 and retitled "Simplex SX610 GT"
    (dropped "(version 2)").
  - 4630 "SX610 T (version 1)" (velobase, 1981-1983, 311g; source_id
    not captured before the delete, so it's recoverable only from an RDS
    snapshot or a re-crawl) -> 4631, retitled "Simplex SX610 T", now
    1981-1985. Merged at the user's call despite the weight evidence
    for two versions (1982 brochure 311g = v1, 1984 catalogue 275g = v2);
    both weights are kept in 4631's description. If a later catalogue
    makes the v1/v2 distinction matter, split again on weight.
- BMX wheels page: resolved later from the disraeligears copy (see the
  top of this section).


## Simplex Product Sheets (40 sheets, September 1975, velo-pages.com via Wayback)

- `data_source` 140, label "Simplex Product Sheets (September 1975)".
  Source: velo-pages.com album "Simplex - Product Sheets (09-1975)",
  items 20404-20648 (sheet N front/back = consecutive items, 3 apart;
  slideshow feed `g2_view=slideshow.SlideshowMediaRss&g2_itemId=20404` only
  returns 25 items, so the list came from the CDX index). 81 page images:
  34 at full res (1275x1800, item serial 3) and the rest at 453 px (item+2
  serial 2); every page legible. Caution: item+3 serial 2 is the *next*
  sheet's thumbnail, not this one's. French, one sheet per model (photo,
  construction table, weight, CPSC note / exploded view, options,
  capacities). Imprint "Imp. Gougenheim Lyon", no printed date; the LJ1000
  sheets say "Vainqueur du Tour de France 1975", so after July 1975, which
  fits velo-pages' 09-1975. Now the earliest dated Simplex source.
- Range: front S A02, SX A12, SX A52, LJ A100, LJ A200, SLJ A500; rear
  S005, S001 T, SX100 T/GT, SX200 T/GT, SX300 T/GT, SX400 T/GT, SX500
  CP/T/GT, LJ1000 CP/T/GT, LJ2000 T/GT, LJ3000 T/GT, LJ4000 CP/T/GT (LJ4000
  T front sheet not archived, back only, so no weight), SLJ5000 CP/T/GT,
  SLJ6000 T/GT; shifters S, SX, retrofriction LJ and SLJ, SLJ 2615
  cross-commandes; chainrings RS 3, VS 3, RS 5, 3 VS 3 (chromed steel
  standard), DP210/211 "Compétition", 213-214 / DP215 "Touriste"; SLJ seat
  post 3639 / 3639A. Out of scope: chainguards C1 A / C2 A, dropouts
  3480-81 / 3755-56 / 881-881B / 1600-1601 / fork ends 932-933, seat bolt
  3649, SX / SLJ QR sets, collars 2111 / 2112 / 3591L-3604L, papillon P560,
  tensioners T 232 / 233 / 234, cable oiler, spoke protector PR, gear
  tables.
- year_from moved down to 1975: front 7327 SX A12, 2580 SX A52; rear 4647
  S001 T, 7277 SLJ6000 GT; shifters 7285-7290 S3950/3951/3952/S2954,
  SP3510/3511, 7333-7335 SX3612-3614, 7294/7295 LJ4010/4012, 7336 LJ4001,
  7297/7298/7337 SLJ5005/5007/5006, 7304 SLJ2615; chainrings 7306/7307
  DP210/211, 7338/7339 DP213/DP215.
- year_to moved up to 1975: 2587, 4601 LJ2000 T, 4599 LJ2000 GT.
- Retitled (old titles kept for matching): 2587 "Simplex Super LJ A500
  AV.326" (double space) -> "Simplex SLJ A500" (AV.326 kept in the
  description); 4599 "Simplex LJ 2000 GT" -> "Simplex LJ2000 GT" (matches
  4601 LJ2000 T).
- Descriptions rewritten / enriched (source_ref -> 140): 2585 SA02, 2564 LJ
  A100, 2565 LJ A200, 4610 S005, 4618 SX100 GT (confirms it existed, which
  the 1979 / 1981 sources didn't show), 4619 SX200 T, 4656 SX300 T, 4660
  SX500 CP, 4646 / 4600 LJ1000 CP / T (1975 weights 253g / 257g alongside
  1978 / 1981), 4602 LJ4000 CP v1, 4650 SLJ5000 (CP 231g / T 235g / GT
  238g), 4653 SLJ6000 T (241g, 32t). Per-edition specs named where they
  differ: SX A12 clamps (1975 three sizes, 1978 25.4mm only), SX3612-3614
  lever material (zamak 1975, dural 1978), SLJ6000 / SLJ5000 GT capacity
  (40t 1975, 39t later).
- Renumbered parts (no new row): 1975's twin S lever 3962 is 7287 S3952
  (same 3954 for 25.4mm); 1975's LJ 4011 / 4015 is 7336 LJ4001 (1978 lists
  LJ4015 under it).
- New (16 rows, all 1975-1975): rear 8353 SX200 GT, 8354 SX300 GT, 8355 /
  8356 SX400 T / GT, 8357 / 8358 SX500 T / GT, 8359 LJ1000 GT, 8360 / 8361
  LJ3000 T / GT, 8362 / 8363 LJ4000 T / GT (version 1, alongside 4602 CP
  v1); chainrings 8368 RS 3, 8369 VS 3, 8370 RS 5, 8371 3 VS 3; seat post
  8375 SLJ 3639.
- Merged/deleted (user decision, no bike links or overrides on either):
  6213 "Simplex Cross Commande (retro-friction)" (velobase, 1975-1990,
  154g Spec, `6CC22B39-1076-4E00-97F5-5E6C3065D7ED`) -> 7304 SLJ2615 (the
  sheets' "Cross-Commandes SLJ à rétrofriction"; 154g kept as the pair
  weight, against 80-82g per lever; velobase's 1990 end not adopted, as
  the 1989 catalogue doesn't list it); 5903 "Simplex Ref. TS3640 (black &
  gold badge), SLJ" (velobase, 1960-1970, 244g Spec,
  `B946CD53-67AD-4379-B0ED-0C837CCF2F5F`) -> 8375 SLJ 3639 (same 244g;
  "aka TS3640, black & gold badge" kept; 1960-1970 dropped, since Super LJ
  dates from c. 1971).
- Not touched: 2586 SA12 (absent here, weak evidence alone); 2566 LJ A200
  "Criterium (CPSC version)" (every 1975 sheet already claims CPSC
  conformity, so the "CPSC version" split is doubtful but not resolvable
  from these sheets); 4657 SX100 T (bike override `'simplex sx 100 t'`
  unaffected).

## Simplex "Derailleurs" catalogue, English edition (c. 1971, "Lucien Juy") — velo-pages.com via Wayback, data_source id 186

- Source: velo-pages.com Gallery2 items 19978, 19988, 19991, 19994, 19995,
  19997, 20000, 20003, 20006 (the TODO's "Simplex catalog (1971), ~19978-20006,
  9 images"), read through the Wayback Machine. Landscape pages, 640x503 (19995
  is 1575px). Cover and pp. 2-8 of an English edition; undated, 1971 comes from
  the album title. pp. 9-11 (Click-shift and Stick-shift levers, handlebar
  controls) were not archived. The catalogue covers derailleurs and levers only.
- Page map: 19978 cover, 19988 p. 2 "Criterium" and "Super-Competition"
  (professional racing series, 37-tooth capacity, 3 to 6-speed freewheels, 3/32
  or 1/8in chains), 19991 p. 3 compositions and references, 19994 p. 4
  "Prestige", 19995 / 19997 p. 5 Prestige compositions (the same page twice),
  20000 p. 6 chain guards CP 249 / 252 / 253 and Prestige spare parts, 20003 p.
  7 fitting diagrams, 20006 p. 8 "Mini-Prestige".
- Parts: rear AR 637 NI "Criterium"; rear AR 637 P (standard fork ends) and NI
  (gear hanger) "Prestige"; rear AR 513 "Mini-Prestige" (13-tooth capacity, no
  front changer, mini-cycles / play-bikes / hi-risers, fork-end bracket 3197
  for 9.5mm axles and 3197 E for 8mm); front AV 3 "Super-Competition"; front
  AV 223 (double) and AV 323 (triple) "Criterium" and "Prestige" (screw 1928
  replaced by 24 converts a 223 into a 323, 28mm); Criterium clip-on levers
  3005 right, 3007 double, 3006 left with double clip; Prestige levers 2950
  right, 2953 right braze-on, 2952 double, 2951 left on double clip, 2953 G left
  braze-on, 2954 left on perforated clip (26 / 28mm); Mini-Prestige Stick-shift
  2960 (28mm clip), 3003 (22mm), 2961 braze-on, 3004 head-set fitting.
- Diff on 2026-10-17: the DB already had the Criterium and Prestige rows with
  years that include 1971, from the 1975-1989 catalogues (data_source 51, 54-59,
  140), so this is the earliest Simplex catalogue held. Updated (descriptions
  only, source_ref -> 186): 4645 Simplex Criterium (1971-73, was a bare
  "Simplex Criterium, France"), 4583 Prestige (variant of AR637P/NI), 2583
  Prestige Criterium AV 223 (measured weights kept).
- Inserted (1971-1971, UUID source_id, group_id NULL): 8793 AR 513 Mini-
  Prestige (Rear Derailleurs), 8794 AV 3 Super-Competition (Front Derailleurs).
- Left alone: the Criterium lever types (6222 2nd, 6223 3rd 1970, 6224 5th 1972-
  78, the 4th type 1971 is not a row), the Prestige 5th type lever 6228
  (1969-72), Click Shift 6207 and Stick Shift 6205 (1971).
- Does not fill the gaps that motivated it: no Competition crankset (5 bikes),
  no Competition seat post (4), no "Super Criterium" or "Prestige stem shifter"
  by those names; those are not in the archived pages and the catalogue has
  no cranksets or seat posts.
- Out of scope: chain guards CP 249 / 252 / 253, clip-on cable stops and
  tunnels 2112 / 2113, lever bosses and spare parts.

## VeloBase archive copies: `Simplex_1982.pdf` and `Simplex.zip` (checked 2026-10-18, no rows changed)

- Both are duplicates of catalogues already ingested; nothing was loaded and
  `source_ref` is unchanged everywhere.
  - `Simplex_1982.pdf` (6 pages) is the same September 1982 "New Generation"
    and Selematic brochure as the entry above (`data_source` 51). A fresh
    diff found every part present with matching weights and years
    compatible (S061 4616, SX610 4629/4631, SLJ6600 4654/4655, SJ A222/223
    2575/2576, SLJ A422/423 7263/7264, SXP 4506 6216, SLJ5057 6240, SXP
    4557/4558 to 4541/4540 7266-7269).
  - `Simplex.zip` (`scan0001-0020.jpg`) is the same 20 scans as the
    September 1984 "Loisirs... détente" catalogue (`data_source` 55);
    spot-checked rows (SX630, SX1, SJ A103 MB, S3445, SP2466/2468, SX8811/
    8820, MB2600, SX1500, SLJ6164) all exist with 1984 dates.
- Left alone, by choice: Selematic rows 4648 and 6230 end in 1981 although
  the 1982 brochure shows the Selematic on sale (a one-year extension with
  no part number); SLJ A423 (7264) ends 1982 while SLJ A422 runs to 1984.
- Still unresolved: no Simplex source on hand has a Competition crankset or
  seat post (the 1982 leaflet and 1984 catalogue list no cranks, and the
  only seat posts are SX1500 and SLJ6164). Those specs need a
  COMPONENT_OVERRIDES decision or an earlier Simplex source.

## Simplex "Prestige" catalogue (6 pages, 1964, Reminiscence Part 84) — data_source id 204

- `data_source` 204, label "Simplex Prestige catalogue (1964)". Source:
  http://cyclespeugeot.web.fc2.com/reminiscence/simplex64.html, JPGs
  `catalog/simplex64/1964_simplex_01l-06l.jpg` (1280 px wide; read from the
  full-size `l` versions, the bound PDF is too small to read part numbers).
  French leaflet, Simplex, 75 rue Général-Fauconnet, Dijon, export card
  A-349-6, "Printed in France 1964". Cover + printed pp. 1-5 (the scan puts p. 5
  before p. 4): Prestige AR 532 P / N rear (p. 1), AV 223 front and left /
  twin controls (p. 2), clamp and brazed-on mounting (p. 3), Compétition and
  Touriste double chainrings, chain tensioners and tools (p. 4), dropouts,
  T.S. 530 seat post, skewer BR 540 and wing nuts (p. 5). The Reminiscence text
  says the Prestige here has a different mechanism from the 1965 catalogue's.
- Updated (all `source_ref` -> 204): 7306 DP210, 7307 DP211, 7338 DP213, 7339
  DP215 `year_from` 1975 -> 1964 (the Compétition 3-arm and Touriste 5-arm
  chainwheels, same ring numbers 645-650 / 1137 / 999 and 694-696 / 644 / 643
  / 691-693 / 1138 as the 1975 sheets; descriptions gain the 998 elbow arm and
  the riveted sets DP330 / 340 / 350 (46x49, 47x50, 47x52) and DP400 / 410 /
  420 (48x36, 48x38, 48x40)); 2583 Prestige Criterium AV 223 (description:
  clamp housing C 252, brazed-on C 253, superseded by the [later parts correction](#av223-chain-guards-and-triple-parts--2026-12-06)); 6227 Prestige 3rd type single
  (description: 2335 right and 2336 left controls with cables / sheaths; **a
  judgement** that the 36 g single is these two); 4578 retitled **"Simplex
  Prestige Criterium (later version)" -> "Simplex AR 532, Prestige Criterium
  (later version)"** (search_text "Simplex Prestige Criterium" -> "Simplex AR
  532 Prestige Criterium"; the 155 g extra-light Criterium version of the AR
  532 P / N; years 1963-64 kept).
- New (3 rows, 1964-1964): 8833 "Simplex 2337, Prestige twin control" (coupled
  controls, ARV 755, Type / Luxe / Criterium), 8834 "Simplex 2346 / 2346 G,
  Prestige brazed-on controls" (base 599), 8835 "Simplex T.S. 530" (seat post,
  diameters 26-27.2 mm, no weight).
- **Part-number reading:** the first chat listing had the controls as 3335 /
  3336 / 3337 (misread at 475 px); the 1280 px scans give **2335 right, 2336
  left, 2337 twin**, brazed-on 2346 / 2346 G. Clamps 2111 (cable-stop), 2112
  (stop), 2113 (tunnel), relay 2343 with cable 2344, base 599, collier 2269.
- Not added: the **AR 532 P / N Type and Luxe** standard rear derailleur (32T,
  2-5 speeds, 2.38 or 3.17 chain; N fitted with 1645 for Simplex dropouts
  1600/1601, 1611/1611 G, 1752/1753; P with 2295 for 881 / 881 B), by decision:
  the velobase "Prestige Promotion" (4576, 158 g, 1964), "Cadet" (4575,
  1964-66) and "Senior" front (2584) may be those versions, undecided. Also
  not added: dropouts and fork ends (1752/1753, 881/881 B, 1611/1611 G,
  1600/1601, 932/933), skewer BR 540, wing nuts, chain tensioners T 232 / 233 /
  234, spanners 270 / 275 (no category).
- Bike links: none of the rows changed here are referenced by overrides or
  `bike_spec`, apart from 2583 (24 specs, years unchanged). Still unlinked and
  not helped: "Simplex Competition" seat post (4 bikes, 1970-73; T.S. 530 is
  not named Competition) and the "Simplex Competition 46/50T / 45/52T"
  cranksets (5 bikes, 1970-72; DP210 / 1297 are chainwheels, so a
  COMPONENT_OVERRIDES call into the Cranksets category is still open).

## Simplex "Dérailleurs" Catalogue 195, October 1965 (Reminiscence Part 51) — data_source id 205

- `data_source` 205, label "Simplex Catalogue 195 (October 1965)". Source:
  http://cyclespeugeot.web.fc2.com/reminiscence/simplex65.html, JPGs
  `catalog/simplex65/1965simplex01l-08l, 10l` (720 px pages, "copied from
  copies"; 09 exists on the server but is unlinked and a near-duplicate of 10,
  not used). "Division Cycle", Lucien Juy, Dijon. Cover; p. 2 Prestige
  Critérium (grand luxe) AR 537 NI rear and AV 223 / 323 fronts with controls
  and the ARV 760 / 860 sets; p. 3 Prestige AR 537 P and NI, AV 223 / 323,
  ARV 760 / 860; p. 4 Prestige Cadet AR 306 and mounting; p. 5 double
  chainwheels and tensioners; p. 6 dropouts, T.S. 530, BR 540, CP 252 / 253;
  pp. 7-8 AV 223 / 323 assembly notice. **p. 10 is a later photocopy printing**
  (Critérium AR 637, controls 4006 C / 4007 C, sets ARV 860 / 960): not used for
  1965; it may be what the velobase "Criterium" shifters 6222 / 6223 (1967-70)
  are, which nothing dates, so left alone.
- Updated (all `source_ref` -> 205): 4575 retitled **"Simplex Prestige Cadet" ->
  "Simplex AR 306, Prestige Cadet"** (`search_text` "Simplex Prestige Cadet" ->
  "Simplex AR 306 Prestige Cadet"; 6T, 2-3 speeds, 1/8in chain, controls
  2335 C / 2540 C; years 1964-66 kept); 4644 "Simplex Criterium" 1965-70
  description only (Critérium AR 537 NI in 1965, AR 637 NI later; not
  retitled because the span covers both; the `simplex criterium` override
  still points at it); 8368 RS 3, 8369 VS 3, 8370 RS 5 `year_from` 1975 ->
  1965 (R.S.3 and R.S.5 sizes are the 1964 DP330 / 340 / 350 and DP400 / 410 /
  420, noted in the descriptions; 8371 "3 VS 3", the triple, is not in
  1965); 8835 T.S. 530 `year_to` 1965, now seven diameters (26.6 appears in
  1965; the 1964 leaflet has six); 8833 retitled **"Simplex 2337, Prestige
  twin control" -> "Simplex 2337 / 2532, Prestige twin control"** and 8834
  **"Simplex 2346 / 2346 G, Prestige brazed-on controls" -> "Simplex 2346 /
  2540, Prestige brazed-on controls"** (both `year_to` 1965, `search_text`
  rewritten; 2532 A / C is the 1965 coupled control, 2540 A / GA the 1965
  brazed-on right / left).
- New (3 rows, 1965-1965): 8836 "Simplex AR 537 P / AR 537 NI, Prestige" (37T,
  3-5 speeds, group 227; no velobase twin: Promotion 4576 is 1964 only and
  Cadet is the AR 306), 8837 "Simplex 2530 / 2531, Prestige controls" (right
  2530 A / C, left 2531 A / C, 2541 A for 26-28 mm), 8838 "Simplex VS 5"
  (bolted 5-arm double, 46x49 / 47x50 / 47x52).
- Not changed: DP210 / 211 / 213 / 215 (identical to 1964, years already cover
  1965), 2583 AV 223, 6227 3rd type single, 2584 Senior front, 4576 Promotion,
  4578 Criterium later version (all consistent with their years). Out of
  scope: dropouts and fork ends, BR 540 skewer, clamps 2111 / 2112 / 2113 /
  2208, relay 2343, CP 252 / 253, tensioners T 232 / 233 / 234, tool 0 280,
  spoke guard 2585.
- Control numbers 1964 -> 1965: Prestige right 2335 -> 2530 (2335 C is then the
  Cadet's right control), left 2336 -> 2531, coupled 2337 -> 2532, brazed-on
  2346 / 2346 G -> 2540 A / 2540 GA; the assembly notice still shows 2336 /
  2337 / 2354. The AR 532 P / N (1964) is replaced by the 37T AR 537 P / NI;
  the 1964 AR 532 P / N standard row stays unadded (undecided).

## Cycling magazine, 21 November 1985, "Simplex go for new smoother profile" (1 page, via disraeligears.co.uk) — data_source 341

- Source: https://www.disraeligears.co.uk/site/cycling_21st_november_1985_-_simplex_go_for_new_smoother_profile.html
  (main image 1560 x 1099, legible); the disraeligears specimen page `simplex_640_1st_style.html` (introduced
  "1985?", 263g, 46mm pulley centres, top normal, sprung B pivot, friction, alloy knuckles and outer plate, steel
  inner plate and cage) is linked to it. UK news item, country GB.
- Content: two new rear ranges "likely to be fitted to 1986 models", 440 and 640, each standard or long-arm GT;
  concealed rear pivot, die-cast alloy housing, reinforced stainless inner cage plate, Zytel rollers; 260-290g;
  7-speed; capacities 28-40t; max sprocket 28t on the 640 racing model, 34t on the 440GT; ~£10; with model 302
  and 303 front changers. Economy SX2 rear redesigned (black or white, Delrin pivots, 205g, 32t capacity, 30t max)
  with model 32 front and twin levers (~£4). SX2000 seatpin (black flutes, cradle, 26.4 / 26.8 / 27.2mm, 220mm,
  290g, ~£8). No SX 620 (5 Peugeot 1987-88 specs stay unlinked).
- Added (1986-1989 unless stated): 10052 Simplex SX640 T, 10053 Simplex SX640 GT, 10054 Simplex SX2000 (Seat
  Posts, 1986-1986).
- Changed: 4659 SX2 year_from 1990 -> 1986, description from the article (174g measured kept); 2549 SJ A302
  year_from 1989 -> 1986 and 7352 SJ A303 1989 -> 1986 (the article says "model 302 and 303 front changers",
  not "SJ A"; 2549 was already linked by a 1988 Peugeot "SJA 302"). SX440 rows (1985-88, velobase) agree, unchanged.
- Bike links +14 (1986-89 Peugeot): T x11, GT x3 (PH 513 / P 513 Vanoise triples). Peugeot prints GT only on
  triples and T / TSP on doubles, so the plain "SX 640", "white SX 640" and "SX 640 Triathlon, white" doubles
  went to the T (inference). Overrides in Rear Derailleurs, 1986-89.

- 2026-11-14 (rear derailleur date audit, user approved): 4561 Alpha T
  year_from 1989 -> 1987. The 1987 Peugeot (FR) catalogue prints "Simplex Alpha
  T/P" on Bretagne / P 18SA W / Touraine / P 8SA W, which is the row's own T/P
  10071 ref. source_ref stays 59; the description notes the 1987 fitment.
  **Superseded 2026-12-07:** that catalogue is the 1988 range, so 4561 now starts in 1988 and its description says
  1988. 4655 and 4647 descriptions follow the corrected years. [Bounds review](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#component-bounds-review--2026-12-07).

## Rear derailleur audit fixes — 2026-11-15 (user approved; audit items 1, 3, 4)

- `year_to` widened from explicit Peugeot model prints (fitment evidence, not a production claim, as 4561 Alpha T on
  2026-11-14); `source_ref` unchanged, fitment appended to each description: 4647 S001 T, Prestige 1987 -> 1989 (1988 PH 8
  SL / PH 18 SL / PH 50 S "S001T", 1989 Dauphiné "SO 01 T"; the 1989 catalogue lists S002 only); 7308 SX1 T 1984 -> 1986
  (1986 P 10 L, PH 20 M "SX1T/SP"); 7309 SLJ5500 CP 1984 -> 1986 (1986 PRO 10, PY 10 M); 4655 SLJ6600 T 1984 -> 1988
  (PY 10 FC 1985, 1986, 1988).
- 4649 "SLJ SX660, Super LJ": NULL dates -> 1982-1984 from the 1982 / 1984 Peugeot PH 12 "SX 660" only. The
  identity question left open here was subsequently resolved from the actual SX 660 maker stamping in the
  2026-11-17 review below; no SX610/SLJ6600 cross-identification was made.
- 4645 retitled "Simplex Criterium" -> "Simplex AR 637 NI, Criterium" (`search_text` "Simplex AR 637 NI Criterium";
  description lead updated). 4644 keeps "Simplex Criterium" (1965-70 spans AR 537 NI and AR 637 NI).
- Validation: 6 guarded updates, rerun 0. All 93 CSVs regenerated before/after: output identical (no mapping change).
  `quality-report` has no findings on the six rows (8 date flags and the 4649 missing-date flag cleared).

## SX440 version-row merge — 2026-11-15 (user approved)

- Evidence: the six VeloBase pages (read 2026-11-15) have no "differences" text or photo captions; only logo markings
  differ (GT v1 "Z2" inside the outer plate and "Made in France" inner, v2 / v3 "SIMPLEX" outer; T v3's only text is
  "Variant locations for 'Simplex' on derailleur"). The T v3 white page repeats T v1's 240 / 257 g weights. Cycling,
  21 November 1985 (source 341) describes one 440 range (standard and long-arm GT). Disraeli Gears has no SX440
  specimen page (guessed URLs 404). Same basis as the 1989 Alpha T / SX Foret merges.
- Survivors (IDs, UUIDs and `source_ref` 1 kept): 4622 "Simplex SX440 GT (version 1)" 1985-86 -> "Simplex SX440 GT"
  1985-89 (1989 Peugeot Anjou "SX 440 GR/SP" fitment); 4625 "Simplex SX440 T (version 1)" 1985-86 -> "Simplex SX440 T"
  1985-88. Descriptions rewritten from the VeloBase data (cage, markings, weights, all-white city group).
- Retired (deleted): 4623 GT v2 1986-87 (`A6B17180-5977-41DC-BDE2-2283ABA56CBF`), 4624 GT v3 1987-88
  (`81A9DC2A-92DB-41C5-BFAB-E0259BB0C7B8`), 4626 T v3 1987-88, 260 g spec (`D2010942-2CBA-423A-B98C-A250663F90BB`),
  4627 T v3 white 1987-88 (`3AC13803-8615-4F1B-BD42-C6042EBEF7A8`). Their old titles were the version labels; old
  descriptions were bare title + country + weight.
- Links: spec 16733 (1988 Peugeot PHE 13 "SX 440 GT") 4624 -> 4622; generator `'simplex sx 440 gt'` 1988 -> 4622.
  4622 now has 8 links (1986-89 Peugeot), 4625 none.
- Validation: 1 + 2 + 4 rows as planned; rerun 0; no dangling references. All 93 CSVs regenerated: only the PHE 13
  mapping changed (4624 -> 4622), matching live. The six SX440 date flags cleared; scoped `duplicate-report` no longer
  lists SX440 pairs (component_detail 10399 -> 10395).

## Rear derailleur provenance switch — 2026-11-15 (user approved)

- `source_ref` 1 (VeloBase) -> the last Simplex catalogue to change the row (ingestion order on 2026-10-01: 1984 (55),
  then July 1978 (57), then September 1981 (58)): 4620 SX410 GT, 4629 SX610 GT, 4631 SX610 T -> 58 (enriched by the
  Sept 1981 pass); 4621 SX410 T -> 58 (Sept 1981 added its 1984-label note); 4603 LJ4000 CP (version 2) -> 57 (last
  enriched by the 1978 pass). Descriptions unchanged: their dated weights distinguish editions.
- Kept on VeloBase: 4652 SLJ5500 GT (its 219 g matches no 1981 / 1984 SLJ 5500; changed only by follow-up merges), the
  SX440 survivors 4622 / 4625 (VeloBase data only), and the bare pre-1975 specimen rows. 57 Simplex rear rows remain
  VeloBase-sourced.
- Validation: 5 rows, rerun 0; all 93 CSVs regenerated with identical output; `quality-report` exit 0.

## Front derailleur audit fixes — 2026-11-15 (user approved; audit items 1-5)

- Generator: FD `'simplex super competition'` 8794 range 1971-76 -> 1971-80 (8794 AV 3 has run 1971-80 since the 1980
  cross-catalogue pass); spec 10092 (1978 Peugeot PA 60) NULL -> 8794.
- Merged/deleted: 2589 "Simplex Super LJ" (VeloBase, bare, undated, group 229,
  `F5E8D89F-54E0-45A5-8039-8CC8B535D9AB`) -> 2587 SLJ A500, the "Super LJ, AV.326" front of the 1975 product sheets.
  Its 5 links (1974-76 Peugeot PX 10 LE / PX 60 / PY 10, all doubles) moved; 2587 `year_to` 1975 -> 1976 (1976 PY 10
  fitment); new FD override `'simplex super lj'` 1973-76 -> 2587 (the bare title had matched 2589 by exact title).
  This supersedes the 1979 parts-book note that 2589 was "too generic to map". The pending photo check of 2590 / 2591
  identifies two Super LJ layouts, both distinct from the documented A500/A503 catalogue rows 2587 / 7282: the
  front-control-arm specimen (VeloBase GUID `9d15e353-44a5-4cff-a9f0-9bfead23cd7b`) has a riveted front cable arm
  and hollow clamp axle serving as a cable guide; the rear-control-arm specimen (GUID
  `139ea311-999c-4590-a89c-c7f5a143991a`) has a riveted rear arm and an integrated cable stop. Both pages describe
  Super LJ construction variants, not the A500/A503 model designations; retain the specimen rows without merging.
  The VeloBase page itself cautions that these are one of several variations. Evidence: [front-arm specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=9d15e353-44a5-4cff-a9f0-9bfead23cd7b),
  [rear-arm specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=139ea311-999c-4590-a89c-c7f5a143991a),
  [A500 AV.326](https://velobase.com/Pages/ViewComponent.aspx?ID=741d2375-64f3-469c-9dea-7720ac4af7ed),
  and [A503](https://velobase.com/Pages/ViewComponent.aspx?ID=3475ee29-c9b1-4a25-bc95-9bf6b7434423).
- Dates from explicit Peugeot model prints (fitment evidence; `source_ref` unchanged, fitment appended): 2578 SX A32
  `year_from` 1984 -> 1983; 2585 SA02 and 2586 SA12 `year_to` 1981 -> 1982; 2567 LJ A302 1978 -> 1979; 7263 SLJ A422
  1984 -> 1986; 7283 SLJ A522 1978-84 -> 1977-88. 2582 "Simplex Alpha" NULL -> 1989-1989 (1989 Touraine only).
- Title: 2545 gained its closing bracket ("... alloy knob, Italian made)"); description "..., Italian made, Italy" ->
  "... alloy knob), Italy".
- Validation: 15 rows as planned (6 spec, 9 component updates, 1 delete); rerun 0; no dangling references. All 93 CSVs
  regenerated: only the 5 Super LJ links (2589 -> 2587) and the PA 60 back-fill changed. `quality-report` has no
  findings on the touched rows. Simplex front specs 241 / 313 linked (was 240).


## SX660 manufacturer-marking review — 2026-11-17, applied and validated

User approved the metadata correction; applied and read back on 2026-11-17.
Task-created SQL and marking photographs were removed after readback, mapping
comparison and the zero-change rerun; the source image URLs below retain evidence.

- The original specimen's **outer link visibly carries SX 660**, above the
  orange Simplex badge. The reverse photograph reads PRESTIGE SIMPLEX /
  SUPER L.J. These are markings on the part, independent of the contributor's
  combined model field SLJ SX660. They establish SX660 as an actual marked
  model; a missing listing in the held retail catalogues does not justify
  changing it to SX610 or SLJ6600. Super LJ remains supported as the inner
  marking, rather than as an inferred SLJ6600 part-number prefix.
  Original reference:
  https://www.velobase.com/Pages/ViewComponent.aspx?ID=A0D293F5-0F66-4B70-8857-1EF38057E2CD
  Outer marking photo:
  https://www.velobase.com/CompImages/RDerailleur/8A370844-710B-4E59-91E4-03BD230C70C6.jpeg
  Inner marking photo:
  https://www.velobase.com/CompImages/RDerailleur/936D29C5-CFB5-4A30-8FB5-F195F344D17C.jpeg
- Applied row **4649** title `Simplex SLJ SX660, Super LJ` ->
  `Simplex SX660, Super LJ`; search_text `Simplex SLJ SX660 Super LJ` ->
  `Simplex SX660 Super LJ`. Retain original GUID
  `A0D293F5-0F66-4B70-8857-1EF38057E2CD`, source_ref1, group229, brand177,
  category15, NULL image, actual 266g and fitment-derived 1982-1984 dates.
  New description:
  `Short-cage friction rear derailleur with cable adjuster. Outer link marked SX 660 / Simplex; inner link marked PRESTIGE SIMPLEX SUPER L.J. 266g actual. Dated from Peugeot PH12 fitment.`
  Old description for restoration:
  `Simplex SLJ SX660, Super LJ, France, 266 grams (Actual). Dated from 1982 / 1984 Peugeot PH 12 fitment only.`
  Restore only title, search text and description on this GUID if needed.
- Keep the independent SX610 and SLJ6600 records; this review establishes
  the specimen's own code, not a model crosswalk, capacity or production
  boundary. Do not copy another model's catalogue capacities or weight.
  Existing PH12 specs **11465** (1982 NL/source254) and **12035** (1984 FR/
  source257) already print SX 660 / SX660 and link to 4649. Both stay linked;
  no source CSV edits or generator changes are needed.
- Pre-application validation: simulated the retitle against live component
  and brand rows over **96 CSVs / 21,176 generated specs**. Zero changes to
  spec content or mappings, including the two PH12 links. These are generated
  counts, not live coverage. Description is below 255 characters. Expected
  one component UPDATE, no inserts, deletes, dates, groups or link changes.
  Application affected exactly one component. Readback checked every field
  on 4649 against the approved row and confirmed all fields on 4654/4655
  unchanged. PH12 links 11465/12035 remain 4649. Rerun affected zero rows.
  Post-application reconstruction of the original title versus the live
  component set over all 96 CSVs / 21,176 generated specs found zero spec
  content or mapping changes.
- PA60 front **10092** remains linked to AV3 8794; rear **10093**,
  `Simplex Criterium`, remains NULL. The separate period-source review on
  2026-11-17 records it as deliberately unlinked, not an AR637 NI identity.
  See [PA60 evidence and reopening criteria](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#pa60-criterium-rear-identity-review--2026-11-17).
