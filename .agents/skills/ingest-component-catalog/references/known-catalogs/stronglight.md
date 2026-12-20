# Stronglight catalogs processed so far

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated title and `France` prefix from 83 descriptions under brand 54.

- **Catalogue text kept verbatim, closing full stop added where missing:** 62 rows that read `Title, France. Text`.
- **Shortened title repeats:** 1895, 8802, 8803, 8804, 8805, 8806, 8810, 11311, 11312. These repeated the title without its code or parenthetical and were treated the same way.
- **Weight-only rows:** 1887, 1891, 1896, 1901, 3115, 3118, 3124, 5920. Each weight states its VeloBase basis where one was given.
- **Reworded by hand:** 1872 `727 g measured, crank arms only.` · 1892 `Cottered 5-pin cranks, square fluted, 21 oz pair; sold with single, double or triple chainwheels. 660 g measured, arms only.` · 1898 `Cottered 3-arm cranks, light section fluted, 18 oz pair; sold with single, double or triple chainwheels. 510.3 g (specified), crank arms only.` · 5919 `299 g measured, 26.2mm size.`

The 22 bare `Title, France` placeholders under brand 54 were left for catalogue text.

One guarded SQL file covered Michelin, Maillard, Stronglight and Simplex, with each update keyed to the exact old description. Readback against the pre-change snapshot matched all 83 rows for this brand, and replay changed 0. The longest description is 226 characters. 26 of the rows carry bike links. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after. The grouped, near and parenthetical duplicate reports for the brand were unchanged. The quality report kept zero errors; its only change was the cleared 255-character flag on Stronglight 3112. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals. All 14 tests passed.

Previous descriptions for restoration:

- **150** `Stronglight 700a, France. One-piece sealed-bearing bottom bracket (700A), drilled steel axle, 118.5mm double / 124mm triple; threads 35x100, 1.370x24F, 36x24F. 262g catalogued; 290g (Actual) with steel bolts and washers.`
- **151** `Stronglight 700t, France. One-piece sealed-bearing bottom bracket (700T), drilled titanium axle, 118.5mm double / 124mm triple; threads 35x100, 1.370x24F, 36x24F. 212g.`
- **153** `Stronglight No. 34, France. Light bottom bracket set with hollow axle for cotters (16mm / 5/8"), drilled through, ground bearing surfaces, lightened cups; axle lengths 125, 127, 130, 132 and 135mm; threads 35x1, 1.370x24F. 285g.`
- **155** `Stronglight Competition ref. 65 (cup-and-spindle), France. Set JPCOMP: ground cups 661 / 671, lockring 681, hollow tapered-square axle AX65; 35x100, 35.5x100, 1.370x24F, 36x24F; axle 113-125.5mm, 130mm tandem / TS triple. 262g.`
- **1317** `Stronglight 63, France. Inner chainring no. 63 of the 93 and 49 cranksets: 38, 40, 42, 44, 45, 46, 47 and 48T for 2.38 chain.`
- **1319** `Stronglight Aero Delta, France. Solid-disc outer chainring with star cut-out, paired with the Stronglight 107 crank; silver or black. Pictured on the 1986/87 MBK Tri-Delta.`
- **1322** `Stronglight Type 49, France. Outer chainring of the 49 crankset (no. 49 in catalogue no. 22, replacing ring no. 12; no. 490 in no. 25): 46, 48, 49, 50, 51, 52 and 53T for 2.38 chain.`
- **1872** `Stronglight (3 arm steel, cottered), France, 727 grams (Actual), crank arms only`
- **1875** `Stronglight 100 LX, France. Crankset ST 100 LXD (double) / LXT (triple): arms 167.5-172.5mm, hand-polished, anodised, Luxe mark; BL61/62 bolts, JP65 BB, BL64 chain guide; 86mm BCD, rings 28-54T. 540g single, 582g double, 664g triple; 914g / 980g with BB.`
- **1876** `Stronglight 101, France. Touring double crankset ST101D, anodised light alloy: forged high-tensile 170mm arms crimped onto a five-arm star, 122mm BCD, rings 38-53T for 2.38 chain; BL61E/62E bolts, JPTOUR BB; chainguard PCFV52 / PCFV48 optional. 892g.`
- **1877** `Stronglight 103, France. Double crankset, anodised light alloy: one-piece 170mm arms with lateral offset for foot clearance, rings 38-40-42-45-46-48-50-52-53T for 2.38 chain, sport bottom bracket, glass-fibre chainguard optional. 918g.`
- **1879** `Stronglight 104 bis, France. The 104 crankset with perforated 105 bis chainrings.`
- **1880** `Stronglight 105 Bis, France. Anodised, perforated crankset, double or triple, with or without chain guard: arms 165-180mm, rings 37-56T for 2.38 chain; track version 165-170 with 46-53T. 908g; 1023g with guard; 870g or 775g super-light.`
- **1883** `Stronglight 107, France. Aerodynamic road and track crankset ST 107D / ST 107RHD (hour-record): forged arms 165-182.5mm, 144mm BCD, rings 41-56T for 3/32 chain; track ring 1070, 46-52T. 610g double (884g with BB, 810g with 700T); 635g measured.`
- **1884** `Stronglight 107 (triple), France. Road crankset ST 107T: arms 165-182.5mm, 144mm BCD; third ring 28-30-32-36T on pins (1982), 28-38T on BL106T bolts at 86mm BCD (1986); axle 65 (123 or 125). 644g; 944g with bottom bracket, 884g with 700T.`
- **1887** `Stronglight 185, France, 610 grams`
- **1889** `Stronglight 200 LX, France. Double crankset ST200LXD, anodised light alloy, hand-polished arms with lateral offset, marked Luxe, 167.5-172.5mm; 122mm BCD, rings 38-53T for 2.38 chain; BL61/62 recessed bolts, JP65 BB, BL64 chain guide. 880g.`
- **1891** `Stronglight 390, France, 710 grams (Actual)`
- **1892** `Stronglight 45 Competition, France, 660 grams (Actual), arms only. Cottered 5-pin cranks, square fluted, 21 oz pair; sold with single, double or triple chainwheels.`
- **1893** `Stronglight 49 Tri, France. Triple crankset, with or without chain guard: arms 165-175mm, rings no. 99 (28-48T) with special outer ring 490 TRI (48-50-52T). The 49 bis tri option is anodised with perforated rings. 975g.`
- **1894** `Stronglight 49A, France. Double or triple crankset, arms 165-175mm; the 49 bis option is anodised, perforated. Rings 1055 / 490 (46-53T; 48-53T in no. 26), 895g. Catalogue no. 22 (1974): new model with Intraviss bolts, rings no. 63 and no. 49, 810g.`
- **1895** `Stronglight 49D, France. Forged, hardened light-alloy cotterless cranks, double or track; 6.5, 6.75 or 7in, British pedal thread. Outer ring 12, inner 12 bis; exposed fixing screws. DEPOSE lettering includes incised variants (merged 1912).`
- **1896** `Stronglight 49D (Marque Deposee), France, 579 grams (avg)`
- **1897** `Stronglight Diamant No. 52, France. 3-pin cranks marked "Made by Stronglight": half-hard steel (R 60 kg), joggled 3-arm star, half gear-case clearance, 100mm bore, 170mm only. 680g per pair.`
- **1898** `Stronglight Standard No. 54 (Single), France, 510.3 grams (Spec), crankarms only. Cottered 3-arm cranks, light section fluted, 18 oz pair; sold with single, double or triple chainwheels.`
- **1899** `Stronglight Competition No. 55, France. Solid-forged high-resistance steel, heavy-section 3-arm cottered cranks for single or double rings; 6.5, 6.75 or 7in. About 20oz per pair of arms. Chromed steel double chainwheel, 1/2x3/32, 45-54T; about 16oz.`
- **1901** `Stronglight 57 Super Competition Track, France, 488 grams`
- **1904** `Stronglight 93, France. Double crankset: light-alloy cranks and rings, chrome-nickel steel axle, recessed Intraviss bolts, taper square. Arms 165-180mm, rings 38-56T for 1/2x3/32 chain. 850g complete; Velobase lists 626g. Variants: Gold Anodized.`
- **1905** `Stronglight 93 Piste, France. Track version of the 93 crankset, listed as available alongside the road series.`
- **1906** `Stronglight 99, France. Touring crankset with non-perforated, slotted rings, double or triple; the 99 bis is the perforated version. Intraviss bolts, arms 165-175mm, rings 28-56T. 800g double, 850g triple; 540g (Actual) arms and 48/30 rings, no BB.`
- **1907** `Stronglight 99 (new style, drilled), France. The 99 Bis double crankset: anodised, perforated rings and milled inner arm face, hollow taper-square axle, hex-socket bolts. Arms 165-175mm, rings 28-54T for 2.38 chain, with or without chain guard. 900g.`
- **1909** `Stronglight 99 BIS NM, France. Touring crankset for climbing, perforated rings 28-54T, double or triple, with or without chain guard; arms 165-175mm, new model only in 170mm; axle 118 or 125mm. 944g double, 1000g triple.`
- **1910** `Stronglight Delta, France. Professional team crankset ST DEL TAD (double) / TAT (triple): arms 167.5-175mm, polished; 130mm BCD with carbon-fibre ring carrier, 48-56T outer, Zicral 39-47T inner; triple inner 26-32T on 74mm BCD. 644g double, 702g triple.`
- **1914** `Stronglight Touring Sport, France. 3-arm touring and sport crankset ('T.S.'), 170mm one-piece arm fitting steel 255 or dural 352 double chainwheels; axle ref. 330 (122mm). The Touring Sport Bis is the perforated-ring version.`
- **1915** `Stronglight Touring Sport Bis, France. 3-arm crankset, perforated rings, double or triple: 170mm one-piece arm fitting steel 255 or dural 352 double chainwheels; rings 452 bis 46/48/50/52T, 252 bis 36/38/40/42/45T; axle ref. 330 (122mm). 920g.`
- **1916** `Stronglight 107 Pista, France. Track crankset ST 107 S / ST 107 RHS (hour-record type): arms 165-182.5mm, 144mm BCD, BL78/79 bolts; track rings 46-52T for 1/8 chain, hour-record solid or lightened rings 48-56T for 3/32 or 1/8.`
- **3112** `Stronglight A9 (Stronglight France on locknut), France. Light-alloy silver anodised needle-bearing headset (20 needles of 2.5mm, polyamide cage), used in professional racing; parts 903-909 (908 Ø27, bis Ø26.5, ter Ø26.4). 78g; 82g in the 1985-89 brochure.`
- **3114** `Stronglight B10 (Stronglight Spidel on locknut), France. Extra-light needle-bearing headset: threaded parts in light alloy, the rest black grained Delrin; parts 903 and 1005-1008 plus 909 (1008 Ø27, bis Ø26.5, ter Ø26.4), 20 needles of 2.5mm. 66g.`
- **3115** `Stronglight B10 Bernard Hinault (Stronglight B-Hinault on locknut), France, 68 grams (Actual)`
- **3116** `Stronglight D6 Extra Leger, France. Extra-light anodised headset: parts 606 and 608 high-tensile steel, the rest light alloy with steel race inserts; refs 603-608 (608 Ø27 or 608 bis Ø26.5), 25x100 or 1"x24F, ball cages 3.96. About 125g.`
- **3117** `Stronglight D8 Extra Leger, France. Professional extra-light headset, light alloy with steel inserts, silver anodised; refs 803-808, ground bearings with 4.76mm balls, 25x100 or 1"x24F. 137g with balls.`
- **3118** `Stronglight JDX94, France, 122 grams`
- **3119** `Stronglight P3 (earlier version, four pin round locknut), France. Extra-light headset with micrometric adjustment, nickel-chrome steel hardened and ground after hardening; refs 103-108. 120g catalogued; 113.4g.`
- **3120** `Stronglight P3 (later version, octagonal locknut), France. Extra-light headset, nickel-chrome steel specially hardened and ground after hardening; refs 303 (octagonal locknut) and 104-108, 25x100 or 1"x24F. About 120g.`
- **3122** `Stronglight S5 Super Competition, France. Special-steel headset; refs 503-508 (508 Ø27 or 508 bis Ø26.5), 25x100 or 1"x24F, ball cages 3.96. 225g in no. 22; 210g (190g with alloy 603 / 604) in no. 25; 210g (avg) measured.`
- **3123** `Stronglight S7 Super Competition, France. Special-steel headset, deluxe chrome polish; refs 703-708, ground bearings with 4.76mm balls, 25x100 or 1"x24F. 192g with bearings.`
- **3124** `Stronglight V4 Competition (earlier version, two pin locknut), France, 170.1 grams`
- **3125** `Stronglight V4 Competition (later version, octagonal locknut), France. Competition headset with V-type bearings, nickel-chrome case-hardened steel, refs 303-308, 25x100 or 1"x24F. 185g catalogued, 210g measured.`
- **3126** `Stronglight X12, France. Headset JD X12 with needle bearings fitted in opposition, used by professional teams. 106g catalogued, 120g (avg).`
- **3127** `Stronglight Delta, France. Sealed headset JDDELTA, silver anodised light alloy with silk-screen marking, black anodised anti-friction washer, three nitrile seals (both cones and locknut), clearance groove in locknut; stack 39mm. 92g (86g Spec).`
- **3128** `Stronglight C11 Super Competition, France. Extra-light needle-bearing headset JDC11: all parts black grained acetal (Delrin), white optional; stack 43mm. 59g catalogued; 60g.`
- **3592** `Stronglight Delta, France. Sealed-bearing competition hubs MFR Delta (front, 100mm) and MRR Delta (rear, 126mm); 28/32/36 holes of 2.5mm, thread 34.7x100 or 1.375x24F. 475g (Spec), advertised on box.`
- **3995** `Stronglight PR300, Pista, France. Aerodynamic pedal, glass-fibre / polyamide body, high-tensile heat-treated steel axle, combined ball and needle bearings, sealed; 9/16x20F or 14x125. 255g pair catalogued; 251g (Actual).`
- **5919** `Stronglight (fluted), France, 299 grams (Actual), 26.2mm size`
- **5920** `Stronglight (two-bolt aero; quill style), France, 340 grams (Actual)`
- **5921** `Stronglight Delta, France. Aerodynamic seatpost TSDELTA, monobloc Calypso-type alloy, forged moving parts, two 7mm hex-socket bolts, 42mm rail spacing, 210mm; polished, silver anodised or black epoxy; 25-27.4mm. TSDELTAEX for alloy frames.`
- **8802** `Stronglight 300 LX, France. Crankset ST 300 LXD (double) / LXT (triple): arms 167.5-175mm, polished, anodised and marked Luxe. 130mm BCD, rings 39-53T, triple inner 26-32T on 74mm BCD. 686g double, 702g triple.`
- **8803** `Stronglight Bio Strong 400 LXT, France. MTB crankset ST 400 LXT BIO: arms 170 and 172.5mm, thread 9/16 x 20F, oval rings 28/38/48T.`
- **8804** `Stronglight 100 LX tandem, France. Tandem crankset ST 100 LXTD (double) / LXTDT (triple): arms 167.5-172.5mm, cross-over rings 28/30/32/34T.`
- **8805** `Stronglight 107 tandem, France. Tandem crankset ST 107 TDD (double) / TDT (triple): arms 165-182.5mm, cross-over ring 42T.`
- **8806** `Stronglight JP Delta 1, France. All-threaded bottom bracket set JPDELTA1, recommended for light-alloy frames.`
- **8807** `Stronglight JD X12 VTT/MTB, France. Mountain-bike headset derived from the road JD X12, needle bearings. 136g.`
- **8808** `Stronglight MR Delta VTT/MTB, France. Mountain-bike sealed-bearing hubs MFR Delta VTT (front, 100mm) and MRR Delta VTT (rear, 126mm); 36 holes, thread 1.375x24F. 495g.`
- **8809** `Stronglight TS 200, France. Seatpost, monobloc Calypso-type alloy, 8mm hex-socket bolt with notched adjustment, 42mm rail spacing, 200mm long, moving parts and grooves black epoxy; diameters 25.2-27.4mm (c. 1985), 24-27.4mm (1986).`
- **8810** `Stronglight TS 300, France. Mountain-bike seatpost, 300mm long, diameters 25.2-27.4mm in 0.2mm steps.`
- **8811** `Stronglight 104, France. Touring crankset, double or triple, anodised light alloy, one-piece 170mm arm: rings 48/50/52/53T (double) or 38/40/42/45T (triple) for 2.38 chain; the 104 bis has perforated 105 bis rings. 949g double, 1013g triple.`
- **9079** `Stronglight 105, France. New for 1976: the model 93 with a satin finish and cut-out (lightened) chainrings that interchange with the 93; 925 g complete with standard bottom bracket (863 g with the 651, 787 g with the 650).`
- **9500** `Stronglight 93 Tri, France. Triple version of the 93: light-alloy cranks and rings, chrome-nickel steel axle, recessed Intraviss bolts; arms 165-180mm, three rings 38-56T for 1/2x3/32 chain (development 3 to 10 metres). 900g complete.`
- **9501** `Stronglight No. 53, France. Forged heat-treated 3-arm cranks, half gear-case clearance, 100mm centring, deluxe chrome; 170mm only. 540g.`
- **9502** `Stronglight 255, France. Steel double chainwheel, 3-pin bolted take-down, 100mm bore, deluxe chrome: inner no. 355 (36, 38 or 39, 40, 42, 45, 47T; 39 in no. 22, 38 in no. 25), outer no. 455 (46, 48, 50, 52T) for 1/2x3/32 chain. 420g.`
- **9503** `Stronglight 253, France. Steel 3-arm chainring with double chain rest, 100mm bore, deluxe chrome, for 1/8 and 3/32 chain: 46, 48, 50, 52T in no. 25; 46, 47, 48, 49, 50, 52T in no. 22. 230g.`
- **9504** `Stronglight 106 (triple), France. The 106 with a third ring 28-30-32-36T on pins, five-arm anodised cranks 165-182.5mm, axle 65 (123 or 125). 918g with bottom bracket, 844g with 700T.`
- **9505** `Stronglight 330, France. Sport or touring bottom bracket set (JPTOUR in 1986): forged, case-hardened and tempered steel axle AX330 with tapered square ends, heat-treated steel cups CF331 / CR332 / CE333. Threads 35x100, 1.370x24F, 36x24F.`
- **9506** `Stronglight 600, France. Monobloc bottom bracket, heat-treated high-tensile steel axle, lateral chain-line adjustment, for double or triple chainwheels; shells 35x100, 1.370x24F, 36x24F. 312g.`
- **9507** `Stronglight Cyclo-Cross, France. One-piece high-tensile light-alloy cranks, 170mm, rings 45-48-50-52-53T for 2.38 chain with double light-alloy chainguard. 1114g with balls.`
- **9508** `Stronglight BMX, France. One-piece light-alloy cranks, 170mm, rings 40-42-45-46T for 2.38 or 3.17 chain; clear, blue, red or gold anodised. 864g with balls.`
- **9956** `Stronglight No. 97, France. Cotterless bottom bracket with axle fixing screws, on the No. 34 cups and lockring; axles 127, 130, 132 or 134mm.`
- **11311** `Stronglight 100, France. Standard crankset ST100D (double) / ST100T (triple), anodised light alloy, vibration-polished arms with lateral offset, 170mm only; 86mm BCD, rings 28-54T for 2.38 chain; BL61E/62E bolts, JPTOUR BB. 914g double, 980g triple.`
- **11312** `Stronglight 200, France. Standard double crankset ST200D, anodised light alloy, vibration-polished arms with lateral offset, 170mm only; 122mm BCD, rings 38-53T for 2.38 chain; BL61E/62E bolts, JPTOUR BB; chainguard PCFV52 / PCFV48 optional. 880g.`
- **11313** `Stronglight JP65 (luxe), France. Luxury bottom bracket set JP65: forged, case-hardened, tempered, zinc-plated and ground steel axle AX65; polished heat-treated steel cups CF66 / CR67 / CE68. Specified for the 100 LX and 200 LX cranksets.`
- **11314** `Stronglight TS 80, France. Seatpost, monobloc Calypso-type light alloy, 8mm hex-socket bolt with notched adjustment, 42mm rail spacing, 180mm long; head and grooves fine sandblasted. Diameters 24-27.4mm.`
- **11315** `Stronglight Delta, PRDELTA, France. Aerodynamic pedal, polished anodised light-alloy body, high-tensile heat-treated steel axle, combined ball and needle bearings, sealed; for clips and straps; 9/16x20F or 14x125. 310g pair.`
- **12225** `Stronglight Serie Tandem 99, France. Double/triple tandem set; left crank has right-hand pedal thread. Front axle 118.5mm; rear axle 118.5mm double/125.5mm triple. Right cranks threaded for relay rings (standard 99: 32T). No.27, p.7.`

## Delta 158 and A9 3112 description and evidence review — 2026-12-01

**Delta bottom bracket 158.** The August 1982 catalogue no. 27, printed
p. 11, shows the adjustable one-piece assembly and labels the double-threaded
shell **700** and the fully threaded shell **701**. The September 1986
catalogue, scan 9, reproduces the lower comparison photo with the same arrows
and labels the two shells **JPDELTA** and **JPDELTA1**, respectively. Both
list drilled T titanium or A steel axles, 118.5 mm for doubles and 124 mm for
triples, and approximate weights of 224 g and 288 g. This supports a
1982–1986 documented range for the double-threaded assembly. The fully
threaded **8806 JPDELTA1** has its own record. The 700A and 700T specimen
records **150/151** carry different weight specifications and were outside
the duplicate review.
[1982 maker catalogue, p. 11](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj5AdBXYbsiLhw5RGn4Yos4eCmU1ZSnN8JAQfJ2he885KV1h8r255T3tRfxssl0W0KOFVCDQ1A03-0hXgCxlfWcGq3k-TrIJqSr32w64oqvbIlb2MYaIkkDqfH5ne1zTYSPqf7Okuf0Pxk/s1600/STRONLIGHT+1984+%252811%2529.jpg) ·
[September 1986 maker catalogue, scan 9](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgD3-WdvaKqBlRUEUUAHKMgPl_xMHaip3-K2TGtxISOviY4SQF5ZVPivNgl64ug6VblKARD10VLHyHHzOmR7h-i9-yXnj5410qOtrsGbYa_61TaBclYgw3wZPAqVWt_8juzhav2iVoaKgc/s1600/STRONLIGHT+1986+%25289%2529.jpg).

Applied and validated on user approval. Set **158** to **1982–1986** from
two NULL date bounds and saved the 252-character description below. Readback
confirmed source **267** and zero bike links. To reverse the correction,
verify the applied dates and description, then restore both dates to NULL
and the previous description.

- Previous description: `Stronglight Delta (titanium axle), France. Adjustable one-piece bottom bracket shell, lateral chain-line adjustment, patented seal, drilled titanium (T) or steel (A) axle: 118.5mm double, 124mm triple; 35x100, 1.370x24F, 36x24F. 224g titanium, 288g steel.`
- Applied description: `One-piece bottom bracket with lateral chainline adjustment and patented seal. Double-threaded 700 / JPDELTA shell. Drilled T titanium or A steel axle, 118.5 mm double or 124 mm triple. Threads 35×100, 1.370×24F, 36×24F. Approx. 224 g Ti or 288 g steel.`

**A9 headset 3112.** Catalogue no. 27, printed p. 9, confirms the 20 needles
of 2.5 mm in a detachable polyamide cage, the three 908-series fork-cone
diameters and the approximate 78 g headline weight. The September 1986
catalogue still lists approximately 78 g under **JDA9**. The undated
*Les voies de la performance* brochure, PDF p. 8, gives 82 g for
**JD A9**. The existing description's two weights and ending are supported.
This check supplies no new evidence for the 1989 A9H fitment or its naming.
Live readback shows source **413** and 32 bike-spec links.
[1982 maker catalogue, p. 9](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6GhDxy3oaIiDCvX1muwDwEVbCXW1s5nJyZuKEoyjiWlk_2-ZNYADYqaX7ksHYgyiMmSAqqQ93J_Hxpaaa5y_UuldSIVVcLkbjfV1S3GoXmVliqvNU4yZ_4HPG2GYkWgiwQkrYfecXXag/s1600/STRONLIGHT+1984+%25289%2529.jpg) ·
[September 1986 maker catalogue, scan 13](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7xylO9K2ulF0I6DKtfJxlOYy99bFEhf2UMEJ6euHTKQ1SkL6i7pBcsibEHoL4Sw7vyIuT4ho3MUttV5qXx79LnwZnLrbYHD5AOqrSui02-cLOtRBEGG8nOqd1f0IHGH9UadZdvhSOMbU/s1600/STRONLIGHT+1986+%252813%2529.jpg) ·
[Maker brochure, PDF p. 8](https://velobase.com/CatalogScans/Stronglight/Stronglight_1980s.pdf#page=8).

## S7 headset 3123 — earlier Peugeot fitment review 2026-11-27

The [1980 Dutch Peugeot catalogue](https://www.peugeotshow.com/1980nl.html), [PY 10 LC page](https://www.peugeotshow.com/1980nl/1980nl_32.jpg), visibly specifies `Stronglight S7` and says the components are Spidel, attesting that headset by model year 1980. The 1979 French Peugeot catalogue was previously transcribed from its page images as `Spidel S7 competition` for PY 10 CP and PY 10 LC (source 40); see the [Peugeot source notes](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#1979-peugeot--1979_peugeot_speccsv-29-bikes-405-specs-88-linked). A [Scribd OCR copy](https://ro.scribd.com/doc/19690592/Peugeot-Catalogue-1979) reads the relevant code as `57`, which cannot independently distinguish S7 from an OCR error; the original 1979 viewer pages could not be reopened for a fresh visual check. A [seller's 1979 PY10 CP](https://upcycles.cc/products/peugeot-py10-cp-prestige-peugeot-road-bike-53cm-1979) reports a Stronglight S7, but the bicycle has been restored and does not establish an original fitment.

Applied on user approval: changed 3123 year_from 1981 → 1979 based on the prior Peugeot transcription, supported by the clearly printed 1980 Stronglight S7 name. This is a model-name identification and catalogue attestation, not a proven production start or proof of the headset's detailed hardware in 1979. All four bike links, description, source 195 and 1983 end year remain unchanged. Readback confirmed the date and links; SQL replay changed zero rows, link tests passed, and the 118-catalogue comparison retained only 15 pre-existing unrelated Huret losses. To reverse, restore year_from 1981 after checking current fields and links. The subsequent 1979 brochure check is recorded below.

Subsequent source recovery: the separate [Peugeot 1979 `Les vélos et les cyclos` brochure](https://cyclememory.org/doc/A-1-0000000356/A-1-0000000356.pdf), cover printed `Cycles Peugeot 79`, PDF p. 2, visibly specifies the PY 10 CP with Spidel equipment and a `compétition S7` headset. This independently confirms the 1979 Peugeot model reading; the 1980 Dutch catalogue explicitly names Stronglight S7. Their correspondence is a model/group inference, and the brochure does not establish the hardware of the original 3123 specimen or an absolute introduction date. No DB change.

## 2001 Titanium cassette — 2026-11-21 (applied and validated)

The bilingual [Stronglight Road/MTB catalogue](https://www.disraeligears.co.uk/site/stronglight_-_catalogue_2001.html)
prints 2001 on its cover. The cassette is pictured with Century and Rockstrong
on pp. 11 and 13. The matching [Century](https://www.disraeligears.co.uk/site/00_main_images/stronglight_catalogue_2001_page_023_main_image.jpg)
and [Rockstrong](https://www.disraeligears.co.uk/site/00_main_images/stronglight_catalogue_2001_page_024_main_image.jpg)
tables both specify 11–32T, all-titanium sprockets, spider mounting and 220 g.
The [specimen behind component 1213](https://www.velobase.com/Pages/ViewComponent.aspx?ID=F6DE2886-2CD8-40B6-A13B-A7E98D0FDE11)
has the same gold-coloured stack and lockring. Its
[manufacturer box](https://www.velobase.com/CompImages/Cassette/06AAFE0D-3979-4B28-86FD-E903E4E1BB20.jpeg)
explicitly confirms nine speeds, Shimano compatibility and titanium sprockets.
The box leaves the ratio unstated. The 11–32T and 220 g figures describe the
catalogue offering. Other reported ratios or measured weights do not establish
the specimen's tooth count, catalogue revisions or production endpoints.

Live baseline: 1213 is the only Stronglight cassette, with both bounds NULL,
description `Stronglight Titanium, France`, source 1 and zero bike links.
The approved load registered source 507 with market NULL and updated 1213
in place to 2001–2001 as an availability attestation. It retained the specimen
GUID and title. The applied description is `9-speed Shimano-compatible
cassette with titanium sprockets. The 2001 catalogue lists an 11–32T spider-mounted
version at 220 g for Century and Rockstrong.`

Readback verified source 507, both dates, the description and zero bike
links. Scoped near-duplicate and parenthetical-name checks found no pairs.
The generator comparison reproduced all 24,479 mappings and the same 15
pre-existing lost proposals. The guarded rerun changed zero rows. To restore,
set the previous description and date bounds above and source_ref to 1.
Remove source 507 only after verifying it has no remaining references.

## Peugeot 99 fitment reconciliation — 2026-11-21 (applied and validated)

Existing TODO scope: Peugeot1984 PCA10/PCA15 specs12161/13761 and Peugeot1988
TM9G spec16983, initially all linked to the ordinary99 row1906. Applied after
user approval on2026-11-21; existing component dates remain unchanged.

**PCA10/PCA15 identity resolved: keep1906.** The original Peugeot1984
[catalogue](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1984.html),
printedp.10 / Blogger `10.jpg` (source257), includes both model portraits,
a crank inset beside PCA15 and a crank/generator inset beside PCA10. The
rings show the plain elongated slots and large spoke-adjacent holes, without
the extra rows of small drilled holes on the Bis. Compare Stronglight
[no.22](https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1974.html),
printedp.4, scan5 (source265), explicitly labelled99 triple, against
[no.27](https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1984.html),
printedp.7, scan7 (source267), explicitly labelled99BIS. The plain-ring
configuration agrees with1906; no reason to switch to1908/1909.

An owner's [PCA10 photo thread](https://www.velovintageagogo.com/t24916-peugeot-pca-10-1984)
corroborates the construction in a clear
[crank close-up](https://i.servimg.com/u/f47/20/38/88/69/20230623.jpg), but
does not independently prove originality or the bike year. The factory page
supplies the fitment evidence. Keep1906's1974–1983 range and existing source459
unchanged at the user's request; the two1984 linked-date flags remain visible.
This resolves the requested identity check without pretending those dates
establish a production end.

**TM9G: applied the separate Serie Tandem99 configuration.** Stronglight
no.27, printedp.7 (source267, AOUT1982 imprint), explicitly lists
`SERIE TANDEM 99`, double or triple, below the ordinary99Bis. Its construction
is distinct: a left crank with right-hand pedal thread; front axle118.5mm;
rear axle118.5mm double /125.5mm triple; right cranks threaded for relay rings,
standard99 relay32T. The ordinary99 crankset row1906 does not represent this
complete tandem arrangement.

Peugeot's [1988 catalogue](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1988.html)
(source319), printedp.19 / Blogger `18.jpg`, shows the TM9G tandem with its
two crank positions and relay chain; printedp.20 / `19.jpg` explicitly lists
`Dural STRONGLIGHT99 42X52` on TM9G. The print omits `Serie Tandem`, so the
fitment identification combines the explicit99 model with the tandem
configuration. It does not infer a new model from dates or tooth count.

Applied inventory:

| Category | ID/title | Evidence and bounds | Change |
| --- | --- | --- | --- |
| Cranksets |12225 Stronglight Serie Tandem99 (stored title `Stronglight Serie Tandem 99`) | No.27p.7 plus Peugeot1988pp.19–20;1982–1988 are positive attested catalogue bounds, not a manufacturing start/end claim. Superseded 2026-12-07: that Peugeot edition is 1987, so the row ends in 1987 ([bounds review](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#component-bounds-review--2026-12-07)) | One new tandem configuration;16983 changed1906→12225 |

Brand54, category7, groupNULL, primary source267; UUID
`a32de027-623d-4ad2-9fa3-fbec9f05b071`. Description233characters:
`Stronglight Serie Tandem 99, France. Double/triple tandem set; left crank has right-hand pedal thread. Front axle 118.5mm; rear axle 118.5mm double/125.5mm triple. Right cranks threaded for relay rings (standard 99: 32T). No.27, p.7.`

Duplicate review:1323/1324 are Chainrings(category5), not cranksets.
1907/1908/1909 are the ordinary perforated99Bis configurations;1913 is the
steel cottered tandem. Existing100LX tandem8804 and107 tandem8805 are
different maker models. None represents the named99 tandem set; no merge,
rename or existing date move. Reused sources267/319. The post-load Stronglight
duplicate report identifies no pair involving12225; the ordinary99/Bis and
double/triple configurations remain separate.

Guarded SQL inserted exactly one component and corrected one link; the same
SQL rerun inserted/updated zero rows. Readback confirmed12225's UUID,
brand54/category7/source267,1982–1988 bounds and233-character description.
Spec16983 now links to12225 with its source/value unchanged. Spec16983's
old identity: bike1001 TM9G/1988, label38, source319, exact value
`Stronglight 99 dural, 42x52`, component1906. Restoration after review: repoint
only this same identity from12225 back to1906; remove the inserted component
only with its UUID guard and after checking every DB reference is clear.
PCA10/PCA15 stay1906, and every existing component date/source is preserved.

Validation before review: consistent read-only snapshot with the hypothetical
new row and exact TM9G/value/1988 override across117 loaded catalogues /
24,479specs. Exactly one changed mapping,16983:1906→12225; zero gains or new
losses, no missing/ambiguous identities. The same15 pre-existing lost Huret
Rival proposals remain. `node --check` and description-length check pass.
Post-application comparison across the same117 catalogues /24,479specs:
zero gained/changed mappings, no missing/ambiguous identities and the same15
pre-existing lost Huret Rival proposals. Whole-database quality reports zero
errors; reviews2004→2003 and linked-date conflicts263→262. The only removed
finding is16983's former1988-versus1906(ends1983) conflict. No new finding was
introduced; table counts are unchanged except component_detail+1.
Live PCA10/PCA15 specs12161/13761 remain1906, including their existing dates,
values and catalogue sources. The completed Stronglight TODO was removed,
with no new task added. Task-created scans, SQL, simulation and validation
files were deleted after readback and idempotency validation.

## Recovered catalogue attributed 1958 — applied and validated 2026-11-17

Six recovered English-language display scans, printed **pp. 2–7**, 492×640.
The pages do not print a year; **1958 is the Velo-Pages album attribution**,
not an established introduction or discontinuation date. Registered source
**444**, label `Stronglight catalogue (c. 1958, Velo-Pages attribution)`,
country FR. This is a partial catalogue: no claims from missing
pages or absence comparisons with later full ranges.

| Page / image ID / Wayback capture | Category | Printed inventory and reconciliation |
| --- | --- | --- |
| 2 / 11510 / 20210818101734 | Cranksets | **49D**, forged hardened light-alloy cotterless cranks and dural double chainwheels; double or track, British pedal threads, 6½, 6¾ or 7in. Enrich existing **1895** with family construction, keeping its incised DEPOSE variant note; no marking/date inference for separate **1896**. |
| 2, 6 / 11510, 11522 / 20210818101734, 20210818105850 | Chainrings | **No.12** outer, 49/50/51/52T, supplied with screws; **No.12 bis** inner, 44/45/46/47/48T, without screws; ½×3/32 chain. Both missing. Later **1322 Type 49** explicitly replaces no.12 in catalogue no.22; **1317 No.63** is a later inner with another range. Preserve those rows separately. |
| 3 / 11513 / 20210818101836 | Bottom Brackets | Cotterless axle table: **32C** single 113mm, **32R** double 120mm, **97** double 117mm, **97 TRI** triple 125.5mm. The supplied double uses 32R; single/triple alternatives are noted in prose. Existing **9956 No.97** is a complete BB set with 127–134mm axles from source 297; this axle-only page does not establish matching complete-kit identity or justify changing its dates/specification. |
| 4–5 / 11516, 11519 / 20210818101853, 20210818102042 | Cranksets | **Type 57 Super-Competition**, independently interchangeable five-bolt rings, 6½, 6¾ or 7in; complete assembly about 28oz. Enrich **1900**, preserving measured 575g for 170mm/50–47T, bolts included, dust caps excluded. Page 5 is an assembly drawing. No explicit track variant: **1901** unchanged. |
| 4, 6 / 11516, 11522 / 20210818101853, 20210818105850 | Chainrings | **Type57**, dural, inner/outer interchangeable; 40 and 44–54T for ½×3/32 chain, five special screw/washer/bush sets per assembly. Missing; one interchangeable-ring identity, no invented inner/outer variants or maker part number. |
| 7 / 11525 / 20210818105939 | Cranksets | **Competition No. 55**, solid-forged high-resistance steel, heavy-section 3-arm cottered arms for single/double chainwheels, 6½, 6¾ or 7in; about 20oz/pair. Steel double chainwheel 45–54T, about 16oz, also fits No. 54. Enrich **1899**; replace duplicated 567g Spec with maker 20oz. The mere No. 54 mention does not establish another version or date. |

Out of component scope: extractor tools, fitting instructions, loose screw,
washer and bush refs 10 /12ter /57, and service hardware. The six images
include all recovered pages; no headset page or complete No.34 BB page.
Archived image URL template (substitute capture and ID from table):
`https://web.archive.org/web/<capture>id_/http://www.velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=<ID>&g2_serialNumber=2`.

### Applied change set and restoration values

**Applied after user approval.** Guarded transaction inserted one source,
updated three descriptions and inserted three chainrings. New ring dates
1958–1958 mean archive-attributed attestation only. Existing titles,
search_text, dates, IDs and bike links are unchanged on existing rows.
Source references **1→444** on 1895 / 1899 / 1900. Old descriptions for restoration:

- **1895 old**, source1: `Stronglight 49D (Depose), France. Variants: DEPOSE lettering incised (merged 1912).`
- **1899 old**, source1: `Stronglight Competition No. 55, France, 567 grams (Spec), Crankarms Only`
- **1900 old**, source1: `Stronglight 57 Super Competition, France, 575 grams (Actual),for 170 length, 50/47 Chainrings, with bolts but without dust caps`

Applied descriptions:

- **1895:** `Stronglight 49D, France. Forged, hardened light-alloy cotterless cranks, double or track; 6.5, 6.75 or 7in, British pedal thread. Outer ring 12, inner 12 bis; exposed fixing screws. DEPOSE lettering includes incised variants (merged 1912).`
- **1899:** `Stronglight Competition No. 55, France. Solid-forged high-resistance steel, heavy-section 3-arm cottered cranks for single or double rings; 6.5, 6.75 or 7in. About 20oz per pair of arms. Chromed steel double chainwheel, 1/2x3/32, 45-54T; about 16oz.`
- **1900:** `Stronglight 57 Super Competition, France. Cotterless alloy cranks with five-bolt independent, interchangeable inner/outer rings, 40 and 44-54T for 1/2x3/32 chain; 6.5, 6.75 or 7in. About 28oz complete; 575g measured, 170mm, 50/47T, bolts but no dust caps.`
- **11527**, `Stronglight No. 12, Type 49D outer chainring`: `Dural outer chainring for Stronglight Type 49D double chainwheels, 1/2x3/32 chain; 49, 50, 51 or 52T. Supplied with fixing screws; ring-to-crank screw/bush ref. 10, ring-to-ring screw/washer/bush ref. 12 ter.`
- **11528**, `Stronglight No. 12 bis, Type 49D inner chainring`: `Dural inner chainring for Stronglight Type 49D double chainwheels, 1/2x3/32 chain; 44, 45, 46, 47 or 48T. Supplied without screws; ring-to-ring fixing set ref. 12 ter.`
- **11529**, `Stronglight Type 57 chainring`: `Dural chainring for Stronglight Type 57 Super Competition cranks, five-bolt fixing; inner and outer rings interchangeable. For 1/2x3/32 chain; 40, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53 or 54T; five special fixing sets per assembly.`

All three new rows: brand 54, category 5 Chainrings, group NULL, dates
1958–1958, source 444. Source UUIDs respectively
`64114c96-64ef-4c1f-822b-879ce750d375`,
`5449e76e-9eb5-4fc2-bc33-f09d408fc518`,
`cb325f31-e8ef-4781-92b3-0bd8db58b379`.

Updated descriptions are 239 / 249 / 255 characters; new descriptions 208 / 167 / 232,
all within 255. New titles/search_text generated with maintained search-text
helper; stable UUID load keys and brand/category/title guards on inserts.
Stronglight exact duplicate report has only configuration/generation/variant
pairs; near report has no candidates. Do not merge 49D marking variants.
Full prospective matcher comparison adds the three chainring identities in
memory: **21,196 comparisons, no changed findings or mappings**; baseline has 15
unrelated existing losses, no gains/changed mappings. Related live bike review
finds no supported new link; the either/or 1976 Motobécane 49D/AX5 remains unlinked.

Validation: live field-by-field readback matches all six intended changes;
every other Stronglight/OMAS field and row matches the preflight snapshot.
Actual post-load comparison matches the prospective result and baseline
across all 21,196 loaded-CSV comparisons. Existing 15 unrelated losses remain;
no new gains, losses, changed mappings or bike writes. Exact and near duplicate
reports match the pre-task candidates; no new merge candidate. Changed rows'
brand/category/source references and description lengths pass integrity checks.
Rerunning all nine SQL statements changes zero rows. Removed the completed
TODO action and task-created scans, SQL, scripts and preflight snapshot after
validation. Source/page URLs and full old/new values are retained here.

### 57 Super Competition description cleanup — 2026-12-04

The previous description for **1900** repeated the title and reached 255 characters. The maker catalogue gives the crank lengths, interchangeable rings and approximate 28 oz complete-set weight. VeloBase records 575 g for one 170 mm set with 50/47T rings, bolts and no dust caps. [Maker catalogue p. 4](https://web.archive.org/web/20210818101853id_/http://www.velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=11516&g2_serialNumber=2) · [Measured specimen](https://velobase.com/Pages/ViewComponent.aspx?id=e606468b-0afb-49f2-bed8-6b296fea207d).

Applied description `Cotterless alloy cranks in 6.5, 6.75 or 7 in. Five bolts secure interchangeable inner and outer rings (40T, 44-54T) for 1/2 x 3/32 in chain. About 28 oz complete per catalogue. A 170 mm 50/47T set weighed 575 g with bolts and no dust caps.`

The guarded update affected one row and replay affected zero. Live readback verified the 239-character description, 1957–1963 dates, source 444 and zero bike links. The database quality report found zero errors and the length flag for 1900 cleared. To reverse, guard on the applied value and restore the 255-character description in the [November catalogue update](#applied-change-set-and-restoration-values).

## A9 3112 fitment and date review — 2026-11-25 (applied and validated)

Before the update, live readback showed 3112 as the `Stronglight France` locknut specimen, 1982–1986, source 413, source_id `258187AB-51E4-4370-940F-4DD06A434D4C`; 3113 is the `Stronglight Spidel` locknut specimen, 1982–1984, source 282. 3112 has 32 linked specs: eight 1984, six 1986, seven 1987, nine 1988 and two 1989; none is linked to 3113. 1987–89 links comprise Peugeot and two 1988 MBK bikes.

The [MBK 1988 catalogue](../../../ingest-bike-specs/references/known-catalogs/motobecane.md#19871990-catalogue-recovery--2026-11-19), whose rear panel explicitly prints Edition 01/88, names Stronglight A9 for C658 Pro Racer and C659 Super Record in the photographed road specification table (source 482, specs 25446 and 25482). That directly attests A9 fitment in 1988 but does not show a locknut marking or bearing construction. The [Peugeot 1989 French collection](https://www.peugeotshow.com/1989fr.html), source 321, gives A9 for Cyclo spec 17693 and A9H for Savoie spec 17504; the year is the archive's edition attribution, not an independently verified imprint. The roughly 1989 [Harry Quinn brochure](https://ebykr.com/library/harry-quinn-1989-brochure/) also names A9 but neither dates the printing exactly nor identifies the locknut. The Peugeot W-suffix 1987/1988 French edition itself has a [separate unresolved attribution](../../../ingest-bike-specs/references/known-catalogs/peugeot.md).

**Applied with user approval:** extended 3112 `year_to` from 1986 to 1988, treating the MBK A9 as the same early A9 family represented by the France-marked specimen. This is an inference, not proof of that exact locknut. Its existing source, description, 1982 start and links remain unchanged. The update resolves 1987–88 numerical date flags but does not independently verify any A9H-to-France-locknut fitment or the meaning of H; the 1989 flags remain. A9H, plain A9 and the other locknut specimen must not be merged or reidentified solely on name. The current maker's [2024 catalogue](https://stronglight.com/wp-content/uploads/2024/07/Catalogue-2024_Web.pdf) gives A9 ball bearings, unlike the early needle-bearing row, so it does not establish continuing manufacture of that exact construction.

Validation: exact-value guard selected one row; the approved update changed one row and rerunning changed zero. Readback confirmed 1982–1988, unchanged description, source 413 and 32 bike links. Generator/live comparison before and after matched over 24,829 specs: zero gained or changed mappings and the same 15 pre-existing lost proposals. Data quality remained at zero errors; the 16 date flags for 1987–88 disappeared and the 1989 Savoie 17504 and Cyclo 17693 flags remain. Before-image above; restore 1986 only after checking later evidence and the current row. Task-only SQL and snapshots removed after validation.

**1989 Peugeot date follow-up, 2026-11-28.** Peugeot's price list No. 003 explicitly prints **3 July 1989**. It lists C 531 HB Z Savoie on the first sheet and CY 80 B Z Cyclo on the second, matching the exact model codes in the two specification tables. Cyclo's own table also dates a frame-size change to March/April 1989. This independently confirms the 1989 range date and the period use of A9 and A9H as Peugeot specification names. The photographs show the fitted headsets with no readable locknut lettering, and the tables give neither bearing construction nor an explanation of A9H. Live readback confirms both specs still point provisionally to 3112 (1982–1988, source 413). The source 321 citation now includes the tariff and specification pages. The exact fitments and component dates remain open. [Peugeot source notes](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#1989-peugeot-fr--1989_peugeot_fr_speccsv-fr-data_source-321-23-bikes-435-specs-81-linked) · [Tariff first sheet](https://www.peugeotshow.com/1989fr/1989fr_tarif1.jpg) · [Tariff second sheet](https://www.peugeotshow.com/1989fr/1989fr_tarif2.jpg) · [Savoie specification](https://www.peugeotshow.com/1989fr/1989fr_spec1.jpg) · [Cyclo specification](https://www.peugeotshow.com/1989fr/1989fr_spec2.jpg)

### Cyclo CY 80 B Z specimen — 2026-12-01

The owner of a Peugeot Cyclo matching the CY 80 B Z catalogue model reports that its parts are original except for the mudguards and front rack. The photographs show the Cyclo graphics, Simplex Forêt rear derailleur and Maillard 700 front hub called out in Peugeot's specification. The closest headset view gives the silver threaded upper stack profile but leaves the locknut lettering unreadable. The photographed frame's production date lacks a serial readback. Seek a close-up of the locknut on this specimen or the second Cyclo mentioned by the owner. Live readback confirmed Cyclo **17693** and Savoie **17504** still link provisionally to **3112**. The Savoie's A9H designation still needs its own evidence. [Owner's specimen thread](https://www.velovintageagogo.com/t9663-peugeot-cyclo-c-y-80bz) · [Headset photograph](https://i.servimg.com/u/f62/19/91/66/13/dsc_5316.jpg) · [France-marked comparison specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=258187AB-51E4-4370-940F-4DD06A434D4C).

### Peugeot A9H specification and Savoie specimen — 2026-12-04

The photographed Savoie matches the 1989 **C 531 HB Z** in its violet-to-yellow finish, Reynolds 531 frame, Sachs-Huret New Success ARIS 2×7 and Modolo Mach I brakes. The dealer describes it as original and restored. The pictured Turbo saddle differs from the specified Mondialita, so the headset's installation history remains unverified. [Peugeot model page](https://www.peugeotshow.com/1989fr/1989fr_09.jpg) · [Peugeot specification](https://www.peugeotshow.com/1989fr/1989fr_spec1.jpg) · [Dealer gallery](https://www.jolivelo.com/produkt/vintage-rennrad-peugeot-savoie-lila-gelb-555cm/).

The headset close-ups show a domed locknut with wrench flats, flats on the adjustable race and rounded silver cups. Both the France-marked **3112** and Spidel-marked **3113** A9 specimens share that visible profile. The Savoie photos leave the locknut text unreadable and the bearings concealed. A view down onto the locknut shoulder, where the reference specimens carry their markings, would allow a direct comparison. [Savoie close-up](https://www.jolivelo.com/wp-content/uploads/2026/10/Vintage-Rennrad-Peugeot-Savoie-gelb-lila-77.jpg) · [Second angle](https://www.jolivelo.com/wp-content/uploads/2026/10/Vintage-Rennrad-Peugeot-Savoie-gelb-lila-83.jpg) · [France-marked specimen](https://velobase.com/CompImages/Headsets/FCD53DB9-0BFC-42D0-A08D-DFE7D285B760.jpeg) · [Spidel-marked specimen](https://velobase.com/CompImages/Headsets/5D2239ED-9E62-42DA-9F65-37D414F8C60C.jpeg).

Peugeot's earlier W-suffix French road table also prints **A9H** for PS 10B W Savoie, PG 10B W Aravis, PG 10 W Galibier, A 500A W Galaxie and A 400A W Comète. The five separate rows establish repeated use of the designation and give other specimens to look for. The edition year remains disputed. Stronglight's period leaflet uses **JD A9** and gives no A9H code. Read-only database verification found eleven Peugeot specs with the exact A9H spelling variants across sources **311**, **319** and **321**, all linked to **3112**. Both 1989 links (**17504**, **17693**) remain provisional against 3112's 1982–1988 date range. The locknut and the meaning of H still need direct evidence. [W-suffix table](https://www.peugeotshow.com/1988fr/1988fr_19.jpg) · [Peugeot edition evidence](../../../ingest-bike-specs/references/known-catalogs/peugeot.md#1987-peugeot--1987_peugeot_speccsv-fr-data_source-311-33-bikes-651-specs-152-linked-and-1987_peugeot_us_speccsv-us-data_source-312-18-bikes-340-specs-108-linked) · [Stronglight leaflet, PDF p. 8](https://velobase.com/CatalogScans/Stronglight/Stronglight_1980s.pdf#page=8).

### Galibier A9 and PGN 10 M B10 comparison — 2026-12-08

The 1986 US PGN 10 Galibier table specifies an alloy Stronglight A9.
The `PGN Brake` close-up on printed p. 6 shows the lower headset cup
in silver. The full-bike portrait leaves the upper locknut lettering
unreadable. The French *Gamme Course* table attributed to 1986 specifies
Stronglight B10 and Simplex derailleurs on the PGN 10 M, with Gold
listed as a finish variant. The 1985 Paris Salon report separately
names a black B10 on Gold Spécial. These sources distinguish the
documented US A9 build from the French B10 listing.
[US spec table](https://www.peugeotshow.com/1986us/1986us_16.jpg) ·
[US brochure, printed p. 6](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201986%20USA%20Brochure/Peugeot%201986%20USA%20Brochure%20Page%206.jpg) ·
[French *Gamme Course*, spec table 2](https://bikeboompeugeot.com/Brochures%20France/Peugeot%201986_1987%20France%20Brochure/Peugeot_France_Gamme_Course_Brochure_Specs2_BikeBoomPeugeot.JPG) ·
[*Le Cycle*, Paris Salon preview, printed p. 9](https://img1.wsimg.com/blobby/go/008b0b29-a35a-400f-b4a0-6bc53e2d3076/downloads/nouveaut%C3%A9s%20v%C3%A9lo%20course%20Le%20Cycle%2010-85.pdf?ver=1698322479952#page=3).

Stronglight catalogue no. 27, p. 9, shows silver anodised alloy on
the A9 and grained black Delrin with alloy threaded parts on the B10.
Both drawings give the locknut **903** and bearing assemblies **909**.
The September 1986 catalogue's **JDA9** photo shows `STRONGLIGHT`
legible on the facing part of the shoulder. The reverse side is out of
view. A Spidel stamp alone leaves the model open. The 1983 Trek 720 and
760 specifications list Stronglight Spidel alloy headsets, and the
June 1983 *Bicycling* 720 test confirms the Spidel roller-bearing
construction without giving a model code.
[Stronglight catalogue no. 27, p. 9](#delta-158-and-a9-3112-description-and-evidence-review--2026-12-01) ·
[September 1986 maker catalogue, scan 13](#delta-158-and-a9-3112-description-and-evidence-review--2026-12-01) ·
[Trek 1983, Part II, specifications](https://www.smontanaro.net/vintage-trek/images/trek/83brochurePart2.pdf#page=8) ·
[*Bicycling*, June 1983, printed p. 144](https://www.smontanaro.net/vintage-trek/images/trek/Bicycling720June83.pdf#page=4).

A modern burgundy PGN specimen labelled `PGN10M58` on the frame
has black cups and a silver locknut with `SPIDEL` visible, consistent
with a B10. The photos leave the cup material unverified. The owner
lists a different crank and rear derailleur from the US spec, and
the original build and market are undocumented.
The similar burgundy bicycle in the Sussmann gallery also shows black
cups, with no legible shoulder stamp. The specimen photos guide the
search for a marked original. For US spec **14765**, seek a
contemporary published or traceably original view showing both the
cup and the locknut shoulder.
[PGN10M58 frame label](https://www.pedalroom.com/p/1986-peugeot-pgn-10-51696_12.jpg) ·
[Spidel shoulder and cups](https://www.pedalroom.com/p/1986-peugeot-pgn-10-51696_6.jpg) ·
[Sussmann cockpit](https://chrissussmann.com/wp-content/uploads/2013/04/bar.png).

Live readback confirmed **14765**, Savoie **17504** and Cyclo **17693**
still link to **3112**. The France-marked **3112** and Spidel-marked
**3113** A9 records are distinct, as is the Spidel-marked B10 **3114**.
The US catalogue establishes the A9 model but leaves the locknut
variant unverified. No source in this pass expands the A9H suffix or
identifies the 1989 locknuts. The generator comment's expansion of
`H` as `Headset` remains unverified. Read-only review.

### Later catalogue and A9H specimen hunt — 2026-12-14

This read-only hunt looked for a 1987–89 Stronglight catalogue and for
A9H specimens. It found neither a dated post-1986 maker catalogue nor
any other source naming A9H.

- **Maker catalogues.** The blog's Stronglight pages run 1958, 1974,
  1978, 1980, 1982, 1984 and 1986. VeloBase's Stronglight index lists
  1958, no. 24 (1978), no. 26 (1982), no. 27 (1984) and the undated
  `Stronglight_1980s.pdf` as "Stronglight Catalog (mid-late 80's?)".
  [VeloBase index](https://velobase.com/Pages/Resources/CatalogScans.aspx?Brand=afe15a8a-0e14-4f7c-9694-8db17db88e12).
- **VeloBase's "1987 Stronglight catalog".** The A9 pages for **3112**
  and **3113** say the A9 appears in "the 1984, 1986, and 1987 Stronglight
  catalogs", with the locknut marked `Stronglight` only. The B10 page
  says the B10 is absent from the 1987 catalogue. VeloBase neither links
  nor titles a 1987 edition. Its content matches the undated
  *Les voies de la performance* brochure (source **194**), which lists
  JD A9, omits the B10 and shows `STRONGLIGHT` on the locknut. The
  "1987" citation most likely refers to that brochure. It is not an
  independent 1987 source. Its date is the contributor's attribution,
  so source 194 keeps its 1985 floor.
  [France-marked A9](https://velobase.com/Pages/ViewComponent.aspx?ID=258187ab-51e4-4370-940f-4dd06a434d4c) ·
  [Spidel-marked A9](https://velobase.com/ViewComponent.aspx?ID=C91D7284-2D32-4473-B5A1-29D41568EB13) ·
  [B10](https://velobase.com/ViewComponent.aspx?id=7fd2b402-3de2-4b94-a0ef-98a0235165f7).
- **UK Aravis is out of scope.** Peugeot's UK 1988 *Professional Range*
  page, posted by an owner who restored a 1988 Aravis to it, gives a
  Shimano 105 headset for the Aravis Racing (PXSHW / PXSBW). UK-market
  Aravis specimens therefore cannot stand in for the French W-suffix
  PG 10B W Aravis with A9H. The second 1988 Aravis thread on Retrobike
  documents a non-original rebuild with a Tange Falcon headset.
  [Owner thread with brochure page](https://www.retrobike.co.uk/threads/peugeot-aravis-1988.497331/) ·
  [Rebuild thread](https://www.retrobike.co.uk/threads/1988-peugeot-aravis.178887/).
- **Forums.** Web searches of Tonton Vélo and Vélo Vintage Agogo for
  `A9H` returned only general A9 threads. A Bike Forums thread on
  Stronglight needle-bearing headsets (1137326) returned HTTP 403.

Live readback on 2026-12-14 confirmed **14765** (`Stronglight A9,
alloy`), Savoie **17504** (`Strong-Light A9H`) and Cyclo **17693**
(`Strong-Light A9`) still link to **3112**. No DB change.

## Stronglight "Les voies de la performance / The road to performance" brochure (12 pages, c. 1985-89, VeloBase archive)

- `data_source` 194, label `Stronglight "Les voies de la performance"
  brochure (c. 1985-89)`. Source: velobase.com/Pages/Resources/CatalogScans.aspx,
  `Stronglight/Stronglight_1980s.pdf` (download path
  `%2fCatalogScans%2fStronglight%2f...`; the bare `%2fCatalogScans%2f...`
  path returns an HTML error page, not the PDF). Bilingual FR/EN leaflet,
  Haubtmann-Stronglight, 54 bd Fauriat, St-Etienne; pages 1-3 and 10-11 are
  photos. **Undated.** The 8-digit phone number "77 25 48 68" is the format
  France adopted in October 1985, and the Delta line and VTT/MTB variants
  fit the mid-late 1980s, so 1985 is used as a floor, never a later guess.
- Listed: cranksets Delta (ST DEL TAD / TAT), 107 (ST 107D / T / RHD /
  S / RHS), Bio Strong 400 LXT (ST 400 LXT BIO), 300 LX (ST 300 LXD / LXT),
  100 LX (ST 100 LXD / LXT), tandem ST 100 LXTD / LXTDT and ST 107 TDD /
  TDT; bottom brackets JPDELTA1, Delta adjustable (Ti or steel axle), JP
  651 / JP 650 sealed; headsets JD Delta, JD X12 (+ VTT/MTB), JD A9; hubs MR
  Delta (MFR / MRR) and MR Delta VTT; seatposts TS 200 and TS 300 (VTT).
  The cover also shows a 200 LX crank arm with no page.
- Rows updated (12, `source_ref` 194): `year_to` -> 1985 on 1883 "107", 1884
  "107 (triple)", 1916 "107 Pista", 156 "Competition ref. 650", 157
  "Competition ref. 651", 3127 "Delta" headset, 3112 "A9 (Stronglight France
  on locknut)" and 3592 "Delta" hub; descriptions only on 1910 "Delta" crank
  (702 g measured = catalogue triple), 1875 "100 LX", 158 "Delta (titanium
  axle)" (224 g Spec = catalogue) and 3126 "X12". No titles changed, so no
  `search_text` rewrites.
- Rows inserted (9, 1985-1985, `source_ref` 194): 8802 300 LX, 8803 Bio
  Strong 400 LXT, 8804 100 LX tandem, 8805 107 tandem, 8806 JP Delta 1
  (JPDELTA1, group 61), 8807 JD X12 VTT/MTB, 8808 MR Delta VTT/MTB, 8809 TS
  200, 8810 TS 300 MTB.
- Judgement calls:
  - 156 / 157 were matched to JP 650 / JP 651 by ref number and axle
    material; catalogue weights (199 g, 272 g) differ from the DB's measured
    190 g and 238 g, which were kept alongside. The weakest match.
  - A9 variants: only 3112 ("Stronglight France on locknut") was extended;
    3113 ("Spidel on locknut") left alone because the brochure locknut photo
    reads STRONGLIGHT.
  - 1875, 158 and 3126 had null years and kept them (a 1985 year_from would
    be false precision).
  - TS 200 / TS 300 might be one of the 1980-dated seatposts 5918-5921
    (aero, fluted, two-bolt aero, Delta); nothing in the brochure decides
    it, so they went in as new rows.
- Left alone: 80, 185, 190, 390, Ironlight cranks, JP1000 BB, Delta pedal,
  the three chainrings (107 Outer, Aero Delta, BioStrong) and the 200LX
  crank 1889 (cover photo only). Hub 3592 keeps `year_from` 1980, which is
  almost certainly too early for the Delta line (DB crank 1910 starts 1985);
  a brochure cannot move a start date earlier.
- Unresolved / next: `Stronglight/Stronglight_no26.zip` in the same archive
  (presumably Catalogue no. 26, 1982) is unread and is the best source for
  the 1970s cranks (93, 99, 105 bis, 106) and headsets (P3, V4, S5, D6, S7;
  note the S7 override in `generate-bike-update-sql.js` says a catalogue shows
  it in 1979 while the DB has 1981-83). The VeloBase index also names
  Stronglight no. 24 (1978), no. 27 (1984) and a 1958 catalogue, but only
  the 1980s PDF and no. 26 zip have download links. The velo-pages "Stronglight
  catalog (1958)" (~11505-11526, 6 images) is now reconciled; see the applied change set above.

## Stronglight "Catalogue n° 26" (16 scans, 1982, VeloBase archive)

- `data_source` 195, label `Stronglight Catalogue no. 26 (1982)`. Source:
  `Stronglight/Stronglight_no26.zip` (scans `01_front_cover.jpg` ..
  `16_RearCovers.jpg`, credited "Bob Hanson, Albuquerque, 2008"). Bilingual
  FR/EN, Etablissements Verot-Perrin, 54 bd Fauriat, Saint-Etienne, phone
  "(77) 25-48-68" (old 6-digit format, so pre-Oct 1985). **Undated; 1982 is
  the VeloBase index title** ("no. 26 (1982)", between no. 24 (1978) and no.
  27 (1984)), which the contents fit: D8 and S7 headsets current, the 700T /
  700A monobloc BB flagged "Nouveau modele", the 99 bis NM flagged "new
  model only in 170". Cranks, BBs, headsets, tandem diagram and tools only.
- Listed: cranksets 106, 104 (+ 104 bis), 99 bis NM (and 99 with
  non-perforated rings), TS bis, 105 bis, 49, 49 Tri; BB sets 65, 34, 700T /
  700A monobloc, 650 / 651 sealed; headsets D8, S7, P3, V4 Competition;
  tandem series (sets 49 or 99 NM, a drive-side diagram, no part number).
  Out of scope: extra-light screws 59 D-60 D / 61 D-62 D / 61 D-74 D,
  grease, cap, tools 82-94, 220/221, 710, 720, 730.
- Rows updated (17, `source_ref` 195). `year_to` -> 1982: 1882 "106", 1909
  "99 BIS NM", 1906 "99", 1915 "Touring Sport Bis" (was 1970), 1880 "105
  Bis", 1894 "49A" (was 1970), 1893 "49 Tri" (was 1970), 155 "Competition
  ref. 65", 3125 "V4 Competition (later version)". Description only: 1879
  "104 bis", 150 "700a", 151 "700t", 153 "No. 34", 157 "Competition ref.
  651", 3117 "D8", 3123 "S7", 3120 "P3 (later version)". Weights matching
  the DB exactly: 99 bis NM 944 g, 105 bis 908 g, 49 Tri 975 g, 49A 895 g,
  TS bis 920 g, S7 192 g. No titles changed, so no `search_text` rewrites.
- Row inserted: 8811 "Stronglight 104" (1982-1982, cranksets), the plain
  104; the DB only had 104 bis (null years) and "104 (Peugeot logo)" 1878
  (1980), which was left alone.
- Edition difference: 157 (651 BB) is 275 g here and 272 g in the 1980s
  brochure (`data_source` 194); both are named in its description and the
  measured 238 g was kept.
- Judgement calls and open items:
  - 1894 "49A" was extended to 1982 on its 895 g weight match alone; the
    catalogue calls the part simply "49".
  - 1907 "99 (new style, drilled)", 1908 "99 (new style, triple)" and 1909
    "99 BIS NM" may be the same part (bis = perforated rings). Not
    merged; the catalogue cannot decide it and bike links were not checked.
  - Null years kept null on 150, 151, 153, 1879 (700T / 700A are "new
    model" here, so a 1982-ish start is plausible but not stated).
  - The S7 headset: the DB's 1981-83 agrees with this catalogue. The
    `generate-bike-update-sql.js` comment "catalogue shows it 1979" is not
    supported by no. 26 (probably an earlier edition) and was left as is.
  - Absent from no. 26 and so unchanged: D6 (3116, 1977-80), S5 (3122,
    1973-80), 561 (154), 107 / 185 / 190 / 390 / Ironlight cranks (later or
    not listed), 1878 104 (Peugeot logo), 1914 Touring Sport, 105 ter, 63
    and earlier cranks, P3 Tandem, JDX94.
  - Catalogues no. 24 (1978), no. 27 (1984) and a 1958 catalogue are named on
    the VeloBase index but have no download link; the velo-pages "Stronglight
    catalog (1958)" (~11505-11526, 6 images) is now reconciled; see the applied change set above.

## Stronglight "Catalogue n° 22" (19 scans, c. 1974, labibleduvelocataloguesstronlight.blogspot.com)

- `data_source` 265, label `Stronglight Catalogue no. 22 (1974)`, country FR. Source:
  https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1974.html (Blogger images
  `CATALOGUES STRONLIGHT 1974 (1)..(19)`, 1237 x 1582; the "(N)" in the URL is encoded as `%2528N%2529`,
  so a regex on it picks up a stray "28" prefix). FR / EN / DE / ES. Title page prints "catalogue n° 22"
  and no year; **1974 is the blog page title**, fitting between no. 24 (1978) and earlier. Scan N is
  printed page N-1 from scan 3 on. Read 2026-10-24.
- Listed: cranksets 99 (double 800 g, triple 850 g, "nouveau 99", slotted rings), 93 (double 850 g, also
  a track version; 93 Tri 900 g), type 49 "nouveau modele" with Intraviss bolts (810 g; rings no. 63
  38-48T, no. 49 46-53T, replacing ring no. 12), forged 3-arm 53 (540 g), 3-pin "Made by Stronglight"
  52 (680 g pair); chainwheels 255 (355 / 455) and 253; bottom bracket no. 34 (285 g); headsets S5
  Super Competition (503-508), P3 (103-108), V4 Competition (303-308). Cotterless axle length table
  (113 P / 118.5 C / 120.5 R / 124 S / 125.5 T), tools 82-85 and loose bolts / cups: out of scope.
- Rows inserted (4, 1974-1974, `source_ref` 265): 9500 93 Tri, 9501 No. 53, 9502 255, 9503 253.
- Rows updated (10, `source_ref` 265): 153 No. 34 (years 1975 -> 1974-1982, no. 26 also lists it),
  1897 Diamant No. 52 (`year_to` 1950 -> 1974; 680.4 g Spec = catalogue 680 g pair, so dropped),
  1905 93 Piste (`year_to` 1970 -> 1974, from "also exists in a track version"), descriptions only on
  1904 93, 1907 / 1908 99 new style (drilled / triple), 1317 "63", 1322 "Type 49", 3122 S5, 3119 P3
  (earlier version). 1894 49A description names both editions (810 g 1974 new model, 895 g no. 26) and
  keeps `source_ref` 195. No titles changed, so no `search_text` rewrites.
- Judgement calls and open items:
  - **Corrected by n° 25 (2026-10-24):** n° 22's 99 has slotted, non-perforated rings, so it is the plain
    1906 "99" (800 g / 850 g now on 1906); the "new style, drilled / triple" rows 1907 / 1908 are the
    perforated 99 Bis (900 g / 972 g, n° 25). My first match put the n° 22 spec on 1907 / 1908.
  - 1874 "93 Pista" (id 1874, source_id 24293C73-3E73-44F9-8378-1C194DE531D3, bare Velobase row, no years,
    no links) was merged into 1905 "93 Piste" (the catalogue says "version piste") and deleted 2026-10-24.
  - 1880 "105 Bis" starts 1970 in the DB, but n° 22 has no 105 and Palo Alto 1976 (row 9079) calls the
    105 "new for 1976". Not changed (`COMPONENT_OVERRIDES` pins 1880 to 1970-82 for the 1977/78
    Peugeot specs); needs a decision and a matching override change.
  - 1895 49D (Depose) 1936-79 is the earlier exposed-bolt 49 that n° 22 says the new model replaces;
    its `year_to` is probably too late but absence caps nothing.
  - Absent from n° 22 and unchanged: 104, 105 bis, 106, TS bis, D6 (3116, 1977-80), D8, S7, 700 / 650 /
    651 BBs, 49 Tri 1893 (listed in no. 26).
  - V4 later version 3125 matches n° 22 exactly (303-308, 185 g), no change; the earlier two-pin V4
    (3124, ends 1960) is consistent.

## Stronglight "Catalogue n° 25" (25 scans, c. 1980, labibleduvelocataloguesstronlight.blogspot.com)

- `data_source` 266, label `Stronglight Catalogue no. 25 (1980)`, country FR. Source:
  https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1980.html (Blogger images
  `CYCLES STRONLIGHT 1980 (1..25)`, 1600 x 1133 landscape). FR / EN / DE / ES, Etablissements
  Verot-Perrin, tel (77) 25-48-68 (6-digit), printed by J. Haubtmann. Title page prints "catalogue n° 25"
  and no year; **1980 is the blog page title**, between n° 24 (1978) and no. 26 (1982). Scan N is
  printed page N-1 from scan 3 on. Read 2026-10-24.
- Listed: cranksets 105 Bis (908 g, 1023 g with guard, super-light 870 / 775 g), 99 Bis (900 / 972 g),
  49 (rings 1055 / 490, 895 g), 49 Tri (975 g), TS Bis (920 g), No. 52, tandem series (diagram only);
  Coffret Luxe kit (105 / 99 / 49 / T.S.); axle 65 and 65 cups, 34, 650 (199 g, "nouveaute") and 651
  (275 g); chainwheels 255 (355 / 455) and 253; headsets D6, S5, P3 (octagonal locknut 303), V4. Out
  of scope: extra-light screws 59D-74D, sealing sleeve, tools 82-94, cap.
- No rows inserted. Rows updated (15, descriptions): 1880 105 Bis, 1893 49 Tri, 1915 Touring Sport Bis,
  1907 / 1908 (99 Bis double / triple), 155 ref. 65, 1322 Type 49 (ring 490), 3116 D6, 3120 P3 later
  version `source_ref` 266; 1906 99 (n° 22 spec moved here, `source_ref` 265). `year_to` -> 1980: 1897
  No. 52, 9502 255, 9503 253 (255 / 253 keep `source_ref` 265, 1897 is 266). 1894 49A (195), 3122 S5
  (265) name both editions. No titles changed, so no `search_text` rewrites.
- Edition differences recorded inline: 255 inner ring 36-39-40 (n° 22) vs 36-38-40 (n° 25); 253 teeth
  46-47-48-49-50-52 vs 46-48-50-52; 49 ring 490 46-53T vs 48-53T in no. 26; S5 225 g (n° 22) vs 210 g /
  190 g with alloy 603 / 604 (n° 25); axle 65 S length 124 (n° 22) vs 123 (n° 25).
- Judgement calls and open items:
  - 650 / 651 are marked "nouveaute" but Palo Alto 1976 (row 9079) already cites them, so 156 / 157
    (1970-85) were not touched.
  - Absent from n° 25, no change: 93 / 93 Tri / No. 53 (1904 stays 1967-1980; n° 24, 1978, is not in
    our sources), 104 (1878, 8811), 106 (1882), 107, D8, S7 (consistent with their 1981 start).
  - Years that look too early and were left: 1893 49 Tri (absent from n° 22, present 1980), 1909 99 BIS NM
    (the 1980 99 Bis is the lighter pre-NM version), 1882 106 (absent 1974 and 1980, in no. 26), 1880 105 Bis.
  - Coffret Luxe names "105 / 99 / 49 / T.S." as families, too loose to extend 1914 Touring Sport or 9079.
  - Rings 1055, 452, 252 and the dural double chainwheel 352 are only described as crank parts; no rows.
- Follow-up 2026-10-24: 1914 "Touring Sport" (the plain-ring TS; 1915 is the perforated TS Bis) extended
  1970-1970 -> 1970-1980 (`source_ref` 266) because nine 1977-78 Peugeot specs ("Stronglight TS, 42/52T",
  "three-arm cranks 170mm", "40/50T") name it and n° 25's Coffret Luxe lists "T.S." in 1980. Those nine
  specs are now linked to 1914 and the three values are in `COMPONENT_OVERRIDES` (Cranksets, 1977-1980).
  1914's `year_from` 1970 is a velobase decade value and n° 22 (1974) does not list the TS, so a later
  start is likely, but no catalogue attests a start year.

## `year_from` moves (2026-10-24, first use of the "DB year_from is earlier than the evidence" rule)

Velobase decade-bucket `year_from` 1970 moved later on catalogue / bike evidence; `source_ref` left as is. Old value 1970 on all
seven, so to revert set `year_from = '1970'`.

| Row | Moved to | Evidence |
|---|---|---|
| 1906 "99" | 1974 | n° 22 (1974) calls it the "nouveau 99"; earliest linked bike 1974. |
| 1880 "105 Bis" | 1976 | Palo Alto 1976 (row 9079) "new for 1976"; absent from n° 22; earliest Bis bike 1977. |
| 1893 "49 Tri" | 1977 | Absent from n° 22 (1974), in n° 25 (1980); earliest linked bike 1977. |
| 1882 "106" | 1980 | Absent from n° 22; earliest linked bike 1980 (12 bikes 1980-84). n° 25 (1980) omits it, which conflicts with those bikes. |
| 1909 "99 BIS NM" | 1982 | No. 26 calls it the "new model"; nothing earlier lists it; no linked bikes. |
| 1907 / 1908 "99 (new style, drilled / triple)" | 1980 | Absent from n° 22, first listed in n° 25; weak, n° 24 (1978) not in our sources. |

Not moved: 156 / 157 (650 / 651: n° 25 "nouveaute" vs a 1976 citation, conflict); 1914 Touring Sport (no attested start year).
The generator's overrides for 1880 and 1893 still start at 1970 but only resolve 1977-79 bikes, so they agree.

## Stronglight "Catalogue n° 27" (16 scans, printed August 1982, labibleduvelocataloguesstronlight.blogspot.com)

**Delta 158 description check, 2026-11-24:** Compared the live 255-character description with [catalogue no. 27, printed page 11](https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1984.html). The one-piece adjustable shell, patented seal, drilled titanium or steel axle, 118.5 mm double and 124 mm triple lengths, three thread sizes and 224 g / 288 g weights agree with the printed French and English specifications. The description ends in a complete sentence; reaching the column limit does not establish truncation. The page also lists shell references 700 and 701 and optional lighter fixing bolts; their omission is not evidence of a truncated sentence. No database change made. This check does not establish continuity of production or independently establish the Delta naming crosswalk.

- `data_source` 267, label `Stronglight Catalogue no. 27 (1982)`, country FR. Source:
  https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1984.html (Blogger images
  `STRONLIGHT 1984 (1..16)`, 1128 x 1600 portrait). FR / EN / DE, joint Stronglight and Spidel branding,
  Etablissements Verot-Perrin, tel (77) 25-48-68. **The back cover prints "AOUT 1982"** (Imprimerie J. Haubtmann,
  photographers Coussirat and Delpech); the blog title and the VeloBase index both say 1984, so the printed date wins.
  Scan 1 cover, 2 title page, then scan N is printed page N. Read 2026-10-24.
- Listed: cranksets 107 (+ Tri), 106 (+ Tri), 103, 101, 99 Bis (+ Tandem 99 diagram), Cyclo-Cross, BMX; bottom
  brackets 330 (sport / touring), 65 (competition), 650 / 651, adjustable one-piece shell (700 double-threaded /
  701 fully threaded; Ti axle 224 g, steel 288 g, "T" or "A"), monobloc 600 (312 g); needle-bearing headsets A9
  (78 g, parts 903-909) and B10 (66 g, parts 903 / 1005-1008). Out of scope: sealing sleeve, chain line table, tools
  22 / 85 / 90 / 91 / 93-96 / 720 bis / 710 / 730, extra-light bolts 590D / 591D / 61D / 62D.
- Compared with no. 26: the whole Super Competition headset line (D6, S5, S7, D8, P3, V4) is gone, replaced by the
  needle-bearing A9 and B10; also gone: 105 Bis, 104, 49, 49 Tri, Touring Sport Bis, 255, 253. New pages: A9 and B10,
  Cyclo-Cross, BMX, 600, 330.
- Rows inserted (5, 1982-1982, `source_ref` 267): 9504 106 (triple), 9505 330, 9506 600, 9507 Cyclo-Cross, 9508 BMX.
- Rows updated (8, `source_ref` 267): `year_from` 1984 -> 1982 on 3112 A9 (France locknut) and 3114 B10 (Spidel locknut),
  because the catalogue is earlier than the DB's dates (old values 1984); `year_to` 1980 -> 1984 on 1877 103 (n. 27 lists
  it in 1982 and two linked bikes are 1983-84; the 1984 rests on those bikes) and 1980 -> 1982 on 1876 101; descriptions on
  1883 107 (884 g / 810 g with bottom bracket added to the 610 g crank-only), 1884 107 (triple), 1909 99 BIS NM (axle 118 /
  125), 158 Delta (the adjustable shell, 224 g / 288 g, is the same as n. 27's "boitier de pedalier reglable"; the 700T /
  700A rows 151 / 150 are 212 g / 262 g and stay separate). No titles changed, so no `search_text` rewrites.
- Judgement calls and open items:
  - n. 27's 99 Bis weighs 944 g / 1000 g, which is the 99 BIS NM (1909) of no. 26, not the 900 g / 972 g of n. 25
    (1907 / 1908). 1907 / 1908 therefore keep 1980-1980 and were not extended.
  - No. 26 is labelled 1982 in `data_source` 195 from the VeloBase index title; with n. 27 printed Aug 1982, no. 26 is
    probably 1981 or earlier. Not relabelled.
  - 330 and 600 have no weight or year evidence beyond 1982 (1982-1982 is the weakest of the inserts).
  - Absent from n. 27 and not capped (one catalogue's absence): 105 Bis, 49, 49 Tri, Touring Sport Bis, 255, 253,
    D6, S5, S7, D8, P3, V4. 3113 A9 (Spidel locknut) and 3115 B10 Bernard Hinault are not shown in n. 27 and unchanged.
  - 104 is mentioned only as "same fixing diameter as 101 and 103"; no page, no row change.

## Classic Rendezvous Stronglight page (updated 6.1.2009): Catalogue n° 27 and n° 26 scans with "Nouveautés" leaflets, data_source 282, 2026-10-27

- Source: https://classicrendezvous.com/country-of-origin/france/french-parts/stronglight/ — a gallery
  (Mod. 49, 57 "intro 1957", 63, 93, 99, 105 bis, P3; a 1962 Cycling quote) plus 32 catalogue scans
  `stronglight_1..32.jpg`, 560-575 x 768. Scans 1, 3-16 = Catalogue n° 27 (Aug 1982, already source 267;
  scan 2 an alternate cover); scans 17-32 = Catalogue n° 26 (already source 195). The only new material
  is three leaflets bound into this n° 26 copy (not in the VeloBase copy): "Nouveautés 1981 — Pédalier
  107 aérodynamique" (884 g, 810 g with 700T), "Nouveauté 1982 — Jeu de direction A9" (78 g, locknut photo
  reads "STRONGLIGHT SP..."), and a 106 Tri / adjustable 700 BB page (specs as n° 27). data_source 282
  "Stronglight 'Nouveautés 1981' / 'Nouveauté 1982' leaflets, bound into Catalogue no. 26 (Classic
  Rendezvous copy)", country FR.
- year_from moved later (old values for reverting): 1883 107, 1884 107 (triple), 1916 107 Pista 1980 ->
  1981; 1885 107 (variation 2, velobase) 1980-1980 -> 1981-1981. Evidence: the leaflet's "Nouveautés 1981",
  and n° 25 (c. 1980) omits the 107; earliest linked bike 1982. The `'spidel 107 aerodynamic'` override
  has no year range.
- year_from moved earlier: 3113 A9 (Spidel locknut, velobase) 1984 -> 1982, on the partly visible
  "STRONGLIGHT SP..." locknut in the 1982 leaflet photo (weakest call here).
- No inserts, deletes or description changes; leaflet weights already match the rows. Gallery photos
  carry no new codes or dates.

## LX range on 1986-88 Peugeot bikes (2026-11-01, no new source)

- Peugeot prints the mid-80s LX cranks without "LX": "Stronglight 200 ..." (15 specs, 1986-88, anodised / white /
  polished / deluxe, 42x52) and the triples' "Stronglight 100 ..." (3, 1987-88, incl. "R 100 30x40x50" on the 1987
  P 513 Vanoise, "R" unexplained).
- 1889 "Stronglight 200LX" (velobase 733B703D-7B83-4937-BD5F-B72F1B6C010F, was 1980-1980, source_ref 1) retitled
  "Stronglight 200 LX" (search_text rewritten), described, 1985-1988, `source_ref` 194. year_from moved later:
  the full crank ranges of n° 25 (c. 1980), n° 26 (1982) and n° 27 (Aug 1982) have no LX model; earliest
  attestation is the c. 1985 brochure cover (200 LX arm). year_to from the 1988 Peugeot catalogue.
- 1875 "Stronglight 100 LX" (years were NULL) dated 1985-1988: brochure floor as the 300 LX sibling, plus the
  dated 1987-88 Peugeot triples (ST 100 LXT).
- Links +18 via Cranksets overrides (1986-88).

## 1912 Stronglight 49D (DEPOSE) incised lettering merged (2026-11-06, crankset duplicate pass)

- 1912 "Stronglight Stronglight 49D (DEPOSE) incised lettering" (VeloBase 0A84EDC5-3DB0-4B18-B4B0-A434E5DF550B, empty page, no specs) deleted into 1895 "Stronglight 49D (Depose)"; incised lettering noted as a variant on 1895. 1896 "49D (Marque Deposee)" stays a reviewed dating-marking row.

## Stronglight catalogue, printed September 1986 (22 scans, labibleduvelocataloguesstronlight.blogspot.com), data_source 413, 2026-11-15

- Label `Stronglight catalogue (September 1986)`, country FR. Source:
  https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1986.html (blog title "STRONLIGHT 1986"; Blogger
  images, `/s1600/` gives 1162-1193 x 1600). FR / EN / DE. Back cover (scan 21) imprint "Imprimerie J. Haubtmann - 42270
  St-Priest-en-Jarez, Septembre 1986", photographers Coussirat and Delpech; Stronglight, 54 bd Fauriat, BP 222, 42005
  St-Etienne, tel 77 25 48 68, Spidel logo; COBAPRESS precision forging. No catalogue number printed. Scan order: 1 cover,
  2 photo, 3 "Le pédalier" intro, 4 chain-line / thread table, 5 107 + 107 Tri, 6 101, 7 100, 8 200, 9 Delta adjustable BB,
  10 JPTOUR / JP65 / JPCOMP / JP650 / JP651 / sealing sleeve, 11 "La direction" photo, 12 headset stack table, 13 Delta +
  A9, 14 B10 + C11, 15 seatpost photo, 16 TS Delta / TS 200 / TS 80, 17 tools photo, 18 OT710 / OT730, 19 tools CL85-96,
  OT22, 720 bis, extra-light bolts BL590D / 591D / 61D / 62D, 20 PRDELTA / PR300 pedals, 21 back cover, 22 photo.
  Out of scope: tools, bolts, sealing sleeve, chain-line table (113 piste ... 134.5 MTB axles).
- Compared with source 194 (c. 1985-89 brochure): new here are the standard (non-LX) 100 and 200, the 101, the
  JPTOUR / JP65 / JPCOMP cup-and-cone sets, the C11 headset ("nouveau, extra-léger"), TS Delta and TS 80 posts and the
  needle-bearing pedals ("nouvelle gamme"); the Delta headset is also marked "nouveau, étanche". Absent here (no caps
  applied): Delta crankset, 300 LX, Bio Strong 400 LXT, the 100 LX / 107 tandems, JD X12 / X12 VTT, Delta hubs, TS 300.
- Rows inserted (5, 1986-1986, `source_ref` 413): 11311 100 (ST100D / ST100T, standard, 170mm, vibration-polished,
  914g / 980g), 11312 200 (ST200D, standard, 880g), 11313 JP65 (luxe), 11314 TS 80, 11315 Delta pedal PRDELTA (steel
  axle, 310g / pair; 3994 "Delta Titanium" velobase row kept separate).
- Rows updated (16, `source_ref` 413): `year_to` -> 1986 on 1876 101 (was 1982), 1884 107 triple, 1916 107 Pista,
  156 JP650, 157 JP651, 8806 JPDELTA1, 3112 A9 (France locknut), 3127 Delta headset, 8809 TS 200 (all were 1985),
  9505 330 (was 1982), 155 Competition 65 (was 1984); descriptions rewritten on 1876, 1884 (third ring 28-36T on pins
  in 1982, 28-38T on BL106T bolts at 86mm in 1986), 1916, 1875 100 LX, 1889 200 LX, 9505, 155, 3127, 3128 C11 (59g),
  3995, 5921, 8809 (diameters 25.2-27.4mm c. 1985, 24-27.4mm in 1986). No titles changed, so no `search_text` rewrites.
- `year_from` moved later (old values for reverting): 3995 PR300, Pista 1980 -> 1986 (velobase decade value; the catalogue
  calls the needle-bearing pedals a "nouvelle gamme"); 5921 Delta seatpost 1980 -> 1986 (velobase decade value; absent
  from source 194, which lists TS 200 / TS 300; earliest attestation this catalogue). Both `year_to` 1980 -> 1986. No
  links or overrides on either.
- Judgement calls: JPTOUR = 9505 "330" (axle AX330, cups CF331 / CR332 / CE333) and JPCOMP = 155 "Competition ref. 65"
  (axle AX65, cups 661 / 671 / 681), codes put in descriptions, not titles. 1875 / 1889 weights 914g / 980g / 880g
  read as "with BB", as established for the 107 (884g vs 610g crank-only). The catalogue's 100 / 200 shows only silver
  anodised finishes; white is not attested. 3128 keeps its velobase "Super Competition" title (not printed here).
  3112 A9 was linked on 1987-89 Peugeots beyond its then 1986 `year_to`; the later A9 review above extends it to 1988.
- Peugeot links (user decision 2026-11-15): only the 1986 US catalogue contrasts wording ("Stronglight 200, deluxe" on
  the Triathlon vs plain "Stronglight 200, 42 x 52" on PGN 10 Galibier / PH 501 Ventoux), so those two plain specs
  (bike_spec 14761, 14780) moved 1889 -> 11312; override `'stronglight 200 42 x 52'` now 1986-1986 -> 11312. The other
  13 "200" specs (1986 FR "anodised", 1987 plain / "White", 1988 "anodised" / "polished" / "white") and the three
  1987-88 "100" triples stay on 1889 / 1875 LX as before: standard vs LX is undecided for them.

### Competition No. 55 on the 1971 Gazelle F.2

Component 1899 formerly ended in 1969. The March 1970 Evian catalogue pictures Type 55 crank arms on printed p. 37. The January 1971 Gazelle trade list specifies the steel No. 55 on the complete F.2 on printed p. 5. On 12 December 2026 the approved correction extended documented availability to 1971, retained the 1950 start and source 562, and linked F.2 spec 27690 to 1899. The production end remains unknown. [Gazelle evidence and live validation](../../../ingest-bike-specs/references/known-catalogs/gazelle.md#applied-corrections-for-the-1971-and-1982-builds).

## No. 63P added and No. 54 extended — 2026-12-20

Holdsworthy lists the No. 63P, the 63 crank for a single Piste ring, from the 1964–65 edition (p. 49) to 1969–70 (p. 43): new row **13229**, 1964–1969. It follows the 57P **1901**, which ends in 1963. Standard No. 54 **1898** now ends in 1966, its last listing (1966–67 p. 48). Evidence and validation: [Holdsworthy 1964–65, brackets to stems](cross-catalog-notes.md#holdsworth-bike-riders-aids-196465-brackets-to-stems-and-latest-introductions--applied-and-validated-2026-12-20).
