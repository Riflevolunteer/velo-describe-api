# Avocet catalogs processed so far

Earlier Avocet evidence is recorded with the catalogues it came from in [cross-catalog-notes.md](cross-catalog-notes.md).

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated full title and country prefix from 36 descriptions under brand 3, across saddles, hubs, pedals, cranksets, headsets, bottom brackets, seat posts and tyres.

- **Catalogue text kept verbatim, closing full stop added where missing:** 4, 2936, 9117, 9118, 9119, 9120, 9121, 9892, 9893, 9897.
- **Leading weight moved behind the text:** 1453, 1454, 2937, 3189, 3191, 3669, 3670, 3671, 5251, 5252, 5253, 5254, 5255, 5256, 5258, 5724. An unbased weight reads `NNN g.` Where the text already ends with a different catalogue weight it reads `NNN g also recorded.` (5253, 5254, 5255, 5256 and 5258) or `NNN g (specified) also recorded.` (3669 and 5251). 3189 ends `525 g measured.`
- **Weight-only rows:** 3, 5246, 5247, 5248, 6719, 6720, 6721, 6722, 6723. The weight states its basis where VeloBase gave one, as in the Nitto, Idéale and Selle San Marco batches.
- **Wording beyond the prefix:** 5246 and 6721 had `Italy` where the other rows have `United States`, so each now starts `Made in Italy.` 5249 now reads `Listed in the 1991 Bianchi catalogue as Bianchi / Avocet Gelflex AR-20.`

The five bare `Title, Country` placeholders under brand 3 were left for catalogue text.

The guarded SQL, each update keyed to the exact old description, changed 36 rows and 0 on replay. Readback matched all 36, with the longest description at 206 characters. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after; 5249 and 5258 carry 11 and 10 links and their generator overrides are unaffected. The Avocet grouped, near and parenthetical duplicate reports were unchanged. The quality report was identical, with zero errors and no findings added or removed. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals.

Previous descriptions for restoration:

- **3** `Avocet Model II, United States, 315 grams`
- **4** `Avocet Model I, United States. Bottom bracket machined from bearing steel, races ground after hardening; English, French, Italian or Swiss cups; spindles No. 1-3 for single, double and triple, No. 4 for Stronglight and TA triples; 300 g.`
- **1453** `Avocet Racing, United States, 870 grams. Racing crankset with wing-section (not box-form) arms, satin finish, two chainrings 41-54T; right arm not machined for a third ring; 165, 170, 172.5 or 175 mm.`
- **1454** `Avocet Touring Triple, United States, 950 grams. Touring crankset with wing-section arms; the right arm is machined so a third ring (24-38T, even sizes) bolts to the spider: inner holes for 24-30T, outer for 32-38T; rings 41-54T; 165-175 mm.`
- **2936** `Avocet Model III, United States. Sealed headset with crossed roller bearings for heavy radial and axial loads; alloy with pressed-in steel races; four parts, no maintenance; English / Italian or French; 152 g.`
- **2937** `Avocet Model II, United States, 190 grams. Chromed headset with precision-ground races, holds adjustment through 360 degrees; stacks to the same height as Campagnolo; 30.2 mm head tubes; English, Italian or French threads.`
- **3189** `Avocet Model I (by Ofmega), United States, 525 grams (Actual). Forged alloy low-flange hubs, adjustable loose ball bearings, precision-ground races and cones, satin finish, 36 holes, 5- or 6-speed rear; 510 g a pair with skewers.`
- **3191** `Avocet Model II (low flange, by Ofmega), United States, 450 grams. Hubs with two removable, adjustable sealed cartridge bearings each; one-piece forged and machined shell; alloy QR ends; 28, 32 or 36 holes, 5 or 6 speed.`
- **3669** `Avocet Model I, United States, 332 grams (Spec). Forged alloy body with pressed-in steel races, black anodised drilled and tapped alloy cage with pick-up tang, ground steel spindle; 322 g listed.`
- **3670** `Avocet Model II, United States, 356 grams. Faceted body, detachable alloy cage, hardened and finely ground bearing surfaces, pressed-on dust caps removed by driving the centre bolt with an allen key.`
- **3671** `Avocet Model III Platform Pedal (by Ofmega), United States, 332 grams. High-density nylon aerodynamic body, detachable alloy cage; supplied toe clips attach flat and adjust both ways; steel or alloy clips. 9/16x20 English thread.`
- **5246** `Avocet Criterium, Italy, 370 grams (Actual)`
- **5247** `Avocet 40R, O2 Air, United States, 222 grams (Actual)`
- **5248** `Avocet Condor, United States, 385 grams (Actual)`
- **5249** `Avocet R20 GelFlex, United States; 1991 Bianchi catalogue also lists it as Bianchi / Avocet Gelflex AR-20.`
- **5251** `Avocet Racing III, United States, 290 grams (Spec). As the Racing II but with aluminium alloy rails; billed as the lightest saddle on the market, 270 g listed; men only.`
- **5252** `Avocet RS (Racing Special), United States, 345 grams. Top Avocet racing saddle for performance and style, textured buffalo cover only.`
- **5253** `Avocet Racing II, United States, 335 grams. Model II racing saddle: firmer anatomic nylon shell and denser pad for experienced riders; smooth black leather or buffalo; 350 g listed.`
- **5254** `Avocet Touring I (later), United States, 385 grams. Men's Model I touring saddle: wider, more thickly padded anatomic shell than the racing saddles, softer pad; 390 g listed.`
- **5255** `Avocet Touring II, United States, 405 grams. Men's Model II touring saddle: firmer shell and denser pad than the Touring I for longer rides; smooth black leather or buffalo; 390 g listed.`
- **5256** `Avocet Touring WI, United States, 385 grams. Women's Model I touring saddle, broader shell for the wider female pelvis, softer pad; 350 g listed.`
- **5258** `Avocet Racing I, United States, 400 grams. Model I racing saddle: anatomic nylon shell, softer and less dense pad, for beginning to intermediate riders; smooth black leather or buffalo; 380 g listed.`
- **5724** `Avocet (fluted), United States, 275 grams. Forged seat post with easily reached allen bolts and a clamp that wraps fully round the saddle rail; satin finish; 180 mm, 25.0-27.4 mm.`
- **6719** `Avocet FasGrip Criterium 20, United States, 270 grams`
- **6720** `Avocet FasGrip Criterium K20, United States, 260 grams`
- **6721** `Avocet FasGrip Criterium Tubular, Italy, 240 grams (Spec)`
- **6722** `Avocet FasGrip Time Trial 30, United States, 165 grams`
- **6723** `Avocet FasGrip Time Trial K20, United States, 258 grams`
- **9117** `Avocet Touring III, United States. Men's Model III touring saddle: the Touring II with aluminium alloy rails, 325 g; smooth black leather or textured buffalo.`
- **9118** `Avocet Touring WII, United States. Women's Model II touring saddle: broader shell, firmer shell and denser pad than the WI; 378 g.`
- **9119** `Avocet Racing IIT, United States. Racing II with a tension adjuster to tighten or slacken the shell on the rails; textured buffalo only, 380 g.`
- **9120** `Avocet Racing WI, United States. Women's Model I racing saddle, broader anatomic shell, softer pad; 359 g.`
- **9121** `Avocet Racing WII, United States. Women's Model II racing saddle, broader shell, firmer shell and denser pad; 330 g.`
- **9892** `Avocet Model I (high flange), United States. Loose ball bearing hubs, precision ground races, 36 holes for 5 or 6 speeds, 558 grams with skewers.`
- **9893** `Avocet Model III, United States. Competition low-flange hubs with magnesium shells, titanium axles and non-contact sealed bearings, 28, 32 or 36 holes, 340 grams with skewers.`
- **9897** `Avocet Seat Post, United States. One-piece forged aluminium post with allen bolts and a clamp that wraps the saddle rail, satin finish; 180 mm long, 25.0-27.4 mm; 235 g (26.6 mm).`
