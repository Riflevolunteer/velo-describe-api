# Selle San Marco catalogs processed so far

Earlier Selle San Marco evidence is recorded with the catalogues it came from in [cross-catalog-notes.md](cross-catalog-notes.md).

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated full title and `Italy` prefix from 31 saddle and seat post descriptions under brand 572.

- **Catalogue text kept verbatim, closing full stop added:** 9292–9305 and 9772.
- **Weight-only rows:** the weight now states its basis, as in the Nitto and Idéale batches. Measured: 5534 (319 g), 5538 (212 g), 5544 (355 g), 5549 (387 g), 5551 (395 g), 5553 (412 g), 5558 (383 g), 5571 (260 g) and 5880 (360 g). Average measured: 5543 (166.5 g) and 5547 (335 g). Specified: 5569 (420 g). 5570 reads `200 g (specified), 208 g measured.` and 5881 reads `About 235 g.`
- **Wording beyond the prefix:** 5549 lost the contributor's `measured by me`. Seat posts 5882 and 5883 read `298 g measured, 26.2mm diameter.` and `286 g measured, 26.2mm diameter.`, taking the old `for 26.2mm` as the post diameter.

The 22 bare `Title, Italy` placeholders under brand 572 were left for catalogue text.

The guarded SQL, each update keyed to the exact old description, changed 31 rows and 0 on replay. Readback matched all 31, with the longest description at 145 characters. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after; 5544, 5547, 5553 and 9772 carry 3, 4, 5 and 1 links. The San Marco near and parenthetical duplicate reports returned no pairs. The quality report was identical, with zero errors and no findings added or removed. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals. The old text of 5543 and 5547 has a non-breaking space before `(avg)`.

Previous descriptions for restoration:

- **5534** `Selle San Marco Aero Progressive, Italy, 319 grams (Actual)`
- **5538** `Selle San Marco Integra, Italy, 212 grams (Actual)`
- **5543** `Selle San Marco Concor Light Carbon (K652 Karbonio), Italy, 166.5 grams (avg)`
- **5544** `Selle San Marco Concor Profil, Italy, 355 grams (Actual)`
- **5547** `Selle San Marco Concor Supercorsa, Italy, 335 grams (avg)`
- **5549** `Selle San Marco Concor Supercorsa Laser, Italy, 387 grams (Actual), measured by me`
- **5551** `Selle San Marco Concor Supercorsa Sprint, Italy, 395 grams (Actual)`
- **5553** `Selle San Marco Corsaire 313, Italy, 412 grams (Actual)`
- **5558** `Selle San Marco Lady Anatomica 375, Italy, 383 grams (Actual)`
- **5569** `Selle San Marco Stop, Italy, 420 grams (Spec)`
- **5570** `Selle San Marco Strada Titanium (Lemond badge), Italy, 200 grams (Spec), Actual 208g`
- **5571** `Selle San Marco Supercorsa (no Concor), Italy, 260 grams (Actual)`
- **5880** `Selle San Marco (fluted), Italy, 360 grams (Actual)`
- **5881** `Selle San Marco Aero, Italy, 235 grams, approximately`
- **5882** `Selle San Marco G.S. (non fluted; earlier version), Italy, 298 grams (Actual), for 26.2mm`
- **5883** `Selle San Marco G.S. (non fluted; later version), Italy, 286 grams (Actual), for 26.2mm`
- **9292** `Selle San Marco Concor Profil SL, Italy. Alloy frame, calf cover, 260g`
- **9293** `Selle San Marco Concor Confort, Italy. Chromed steel frame, calf cover, 350g`
- **9294** `Selle San Marco Concor Confort SL, Italy. Alloy frame, calf cover, 250g`
- **9295** `Selle San Marco Concor Supercorsa SL, Italy. Alloy frame, suede calf cover, 240g`
- **9296** `Selle San Marco Concor Bufalo, Italy. Chromed steel frame, buffalo-hide cover, 360g`
- **9297** `Selle San Marco Concor Bufalo SL, Italy. Alloy frame, buffalo-hide cover, 260g`
- **9298** `Selle San Marco Concor Max, Italy. Chromed steel frame, suede calf cover, 400g; the wider Concor with extra-thick foam, for riders around 6ft 2in / 210 lb (Concor Maxi in 1981-83)`
- **9299** `Selle San Marco 511/9, Gi-Lux Superlusso, Italy. Steel frame, suede calf cover, 385g`
- **9300** `Selle San Marco 511/S/SL, Gi-Lux Superlusso Superleggera, Italy. Alloy frame, suede calf cover, 305g`
- **9301** `Selle San Marco Gi-Lux Lusso, Italy. Steel frame, suede calf cover, 390g`
- **9302** `Selle San Marco 510/S, Prestige, Italy. Steel frame, calf cover, 390g`
- **9303** `Selle San Marco 510/9/SL, Prestige Superleggera, Italy. Alloy frame, suede calf cover, 305g`
- **9304** `Selle San Marco G.S. Lusso, Italy. Forged alloy seat post, 300g`
- **9305** `Selle San Marco Corsaire, Italy. Alloy seat post, 280g`
- **9772** `Selle San Marco Concor Junior, Italy. The Concor shape scaled to about two thirds for younger racers, black suede`
