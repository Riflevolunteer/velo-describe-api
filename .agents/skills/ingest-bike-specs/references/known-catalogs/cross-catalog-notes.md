# Cross-catalog notes catalogs processed so far

## Bike brand coverage and factory catalogue leads — 2026-12-11

A live read of the bike tables confirmed that Fuji, Bridgestone, Specialized,
Trek, Cannondale, Gitane, Dawes, Mercier and Giant have no loaded bike rows.
The first [Gazelle catalogue and insert](gazelle.md#champion-mondial-catalogue-and-german-insert-c1982)
were subsequently loaded on 2026-12-11. Schwinn coverage is the 1971 US
Hawaii edition. Panasonic, Nishiki and Koga-Miyata are already deferred in
[TODO.md](../../../../../TODO.md#bike-catalogues-deferred-at-user-request).

| Brand | First factory source to assess | Evidence |
| --- | --- | --- |
| Fuji | [c.1984 US range, Edition No. 14](https://ebykr.com/library/fuji-1984-catalog/) | Individual build lists from printed p. 6 on, including Track, Opus III, Team Fuji and the touring range. The archive estimates the year. |
| Specialized | [1984 US catalogue](https://ebykr.com/library/specialized-catalog-1984/) | Model-by-model component tables for Allez, Allez SE, Sequoia, Expedition and Stumpjumper builds. |
| Bridgestone | [1992 US catalogue](https://www.sheldonbrown.com/bridgestone/1992/1992.pdf) | Road and mountain model pages and specification tables. The [archive](https://www.sheldonbrown.com/bridgestone/index.html) also lists 1982 and 1985–94 editions. |
| Cannondale | [1986 US catalogue](https://ebykr.com/library/cannondale-catalog-1986/) | Model-specific component lists for SR racing, ST touring and SM mountain bikes. |
| Trek | [1984 racing brochure](https://www.vintage-trek.com/images/trek/1984Trek1Racing.pdf) and [1988 factory brochure](https://media.trekbikes.com/image/upload/v1779307134/1988_Trek_Brochure.pdf) | Factory racing material and a later edition with model specifications and geometry. |
| Dawes | [1984 catalogue, PDF p. 16](https://dawescycles.wordpress.com/wp-content/uploads/2019/03/1984-dawes-cat-vcc-library.pdf#page=16) | Side-by-side specifications include Imperial, Renown, Super Galaxy and Galaxy. |
| Schwinn | [1985 US lightweight catalogue](https://bikehistory.org/catalogs/1985.html) | Detailed build lists including Super Le Tour, Le Tour and Traveler. The [1978 catalogue](https://bikehistory.org/catalogs/1978.html) offers Paramount road, touring and track coverage. |
| Gazelle | [c.1982 Champion Mondial brochure](https://ebykr.com/library/gazelle-racing-brochure-1982/) | Named Campagnolo Record build on the AA frame and a separate cyclocross build. The scan also includes a German insert. |
| Giant | [1994 German Cadex, PDF p. 14](https://www.mtb-kataloge.de/Bikekataloge/PDF/Giant/Giant_Cadex.pdf#page=14) | Coded component table for mountain builds including CFM 2–4. |
| Gitane and Mercier | [Gitane 1984 archive entry](https://labibleduvelocataloguesgitane.blogspot.com/p/gitane-1984.html), [Gitane Criterium catalogue page](https://felixwong.com/2010/12/84-gitane-criterium/#from-a-1984-gitane-catalog), [Mercier 1977 scan listing](https://www.bikecatalogs.com/document/3692) | Check completeness, legibility and market before transcribing either marque. |

## Random bike-spec link audit — 2026-12-22

One read-only live query drew ten bikes with at least one linked spec using `EXISTS` and `ORDER BY RAND() LIMIT 10`, then joined every linked spec on those bikes. The table gives bike IDs and spec ID → component ID, in bike-ID order. All ten bicycle catalogues were read for this round. Of 51 links, 41 are supported at the linked model or period-group level and ten need review. A second live read matched all 51 recorded spec and component ID pairs. The audit was read-only.

| Bike and source | Supported links and identification | Links needing review |
| --- | --- | --- |
| **647** · 1982 Peugeot TM 8, France. [Brochure, printed p. 8](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3rdnZgqPc4LieRFZaC9SMrps4GLz1dyJajfR14oJois9dQIHLsBY_zjf5CJDXBOKaYPv6JQp-8I2x00km_zEzF_l-5WsJ6tg9p-P88FJD9lKDcmpERENaFyRAKBOT8X3goKfyznVbJfgE/s1419/12.jpg) | 11401→845 MAFAC Cyclo-Tandem. The TM 8 text gives `Cantilever MAFAC spécial tandem` front and rear, with the Maillard Ø 80 drum at the rear. 845 is the Mafac tandem cantilever record and its range ends in 1982. | — |
| **668** · 1983 Peugeot UO 5 Club, Canada. [Bilingual brochure, Club UO 5 panel, no. 401](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgyKdrJW_RTa7n5oGDQV4sk0Ao5cfMrWB3yfRmqyHcnBUEDBpeo47Mx16oKvUO_UNSEVw9eGsBcihjrwFfAIE1bX3jXkRRSPcKUjK9VUMqZr7_4IXwnMMP4HRfR83ved6ohcLPfjpMSUQ9t/s1600/catalogues+v%25C3%25A9los+peugeot+1983+%25286%2529.jpg) | 11724→2379 Huret Club front, 11725→4399 Eco rear, 11728→10979 Lyotard 77R. The panel prints `Huret derailleur: f.: Club; r.: Eco` and `Lyotard 77R pedals with reflectors`. Huret sold the Club II as plain Club from 1982. | — |
| **677** · 1983 Peugeot PBN 10, Netherlands. [Kollektie 1983, p. 17](https://www.peugeotshow.com/1983nl/1983nl_17.jpg) | 11792→6834 Michelin Elan. The PBN 10 text ends `lichte Michelin Elan banden`. | — |
| **758** · 1982 Battaglin Arena, Italy. [Portrait, scan 6](https://ebykr.com/wp-content/uploads/2026/11/ebykr-battaglin-catalog-about-1981-p06-scaled.webp) and [equipment sheet, scan 7](https://ebykr.com/wp-content/uploads/2026/11/ebykr-battaglin-catalog-about-1981-p07-scaled.webp) | 12917→2367 and 12918→4259 Cronospecial derailleurs, 12921→870 Modolo Kronos, 12924→9227 Nisi Ekip, 12927→6491 Cinelli 1/R, 12929→6885 Vittoria C.S., 12930→1384 Regina CX, 12932→5544 Concor Profil. The sheet names each. The portrait shows the pantographed 1R, dark anodised rims and `PROFIL` on the saddle. 12922→3747 is the user's choice from the printed `Cronospecial/Special` pair. The portrait shows plain silver pedal bodies without the black cage of the Special quill pedal. | **12919→1587**, **12920→5791** and **12931→2194**. [Resolved](#arena-crankset-seatpost-and-freewheel): crank relinked to 1586, seatpost retained, freewheel cleared. |
| **924** · 1988 Peugeot P 15 W Lavandou, France. [W-edition table, Course dame, last row](https://www.peugeotshow.com/1988fr/1988fr_20.jpg) | 15487→8765 Sedisport, 15489→2379 Huret Club 2, 15490→4399 Eco, 15495→8636 Weinmann 500. The row prints `chaîne SEDISPORT`, `HURET AV: CLUB 2 AR: ECO` and `WEINMANN 500 à tirage latéral`. | — |
| **1013** · 1989 Peugeot Chamonix, Netherlands. [Portrait, p. 6](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvWEIFgof8W9zZDgLhc-B31jna3uOTtM6jm07CUIv0q1uHCU-03Ln7oTVrEFoxtj-x-AnrltzEM-jlL7Cf3AMsB2PQ7Ss-3HQsp83-fV8-aZhGioxRwlcKhUVuDpV8oIW4_X5SYEM2x3Am/s1600/cycles+peugeot+1989+%25286%2529.jpg), [table, p. 30](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVfV5g58jYXj7gx0tUDSWd8R9G7le1QK62X5sIU12n2Ogdw8igwewkmIZ4ku9p7xOMR4TZLx1F8Glu_k1uCP64QS5-sqeGhwIi6rxUGke-WKYRztWyjI4tj2O7fLBPKvCEtH8SrSVx8dx8/s1600/cycles+peugeot+1989+%252830%2529.jpg) and [p. 31](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVKCZcBfnTwRfXzm6vAmyESiKLavlgxrErbmjuZZ8-2u_GUSUFn13LYBDNV_YBs2BxbuJR4X-2Jm1yUhAseJdfpUGUpXyuK6Qp72P8djBqum76J3Z2qtN_gF_tyKENn_EwUfwcfUQKuDOo/s1600/cycles+peugeot+1989+%252831%2529.jpg) | 17196→3106 HP-A450, 17199→7211 BR-A450 and 17201→3976 PD-A450. Shimano's Sport LX row lists these three codes. 17198→6452 ATAX CTA. The row prints `CTA stuurpen` and the portrait shows the low forward extension. | The follow-up moved **17190** to 3573, **17192** to 1842, **17193** to 2534 and **17194** to 4536. See [Chamonix](#chamonix-sport-lx-drivetrain-and-hubs) and the [applied correction and readback](peugeot.md#aspin-and-chamonix-sport-lx-links--applied-2026-12-22). |
| **1400** · 1982 Motobécane Super Mirage, US. [Table, PDF pp. 14–15](https://www.bikecatalogs.com/download/3789#page=15) | 24345→2603 Compe V front, 24346→4707 VX-GT rear, 24347→6265 LD-1900, 24348→7813 six-speed Perfect, 24349→8765 Sedisport, 24352→7928 Weinmann 256, 24356→5861 CT-P6. The row names each, including `VX (LD 1900) downtube shifters`, `SUN TOUR PERFECT, 6 cogs` and `CTP6 alloy seat post`. The A 256 reading follows the [rim review](../../../ingest-component-catalog/references/known-catalogs/weinmann.md#rim-identity-review--2026-12-05-applied-and-validated). | — |
| **1456** · 1986/87 MBK Tri-Delta, France. [Spread 1](../../../../../bike_specs/sources/motobecane_mbk_1987_1990/1986_1987_mbk/1986-87-s1.jpg) | 26879→1319 Stronglight Aero Delta. The photograph shows the solid outer ring, the star cut-out and four legible `STRONGLIGHT` legends. | **26878→4655**. The Tri-Delta text names no derailleur. The stored wording comes from the Pro Race text on the facing page. The photograph shows a silver short-cage rear with a wide cable loop and no legible marking. The link rests on resemblance to the Pro Race, as its [provisional entry](motobecane.md#provisional-links-and-source-evidence) records. **Kept, 2026-12-23:** the enlarged photograph shows the SLJ 6600's black-ringed pivot caps, dropped body and hoop cage, which together exclude the other Simplex models compared. [Review](motobecane.md#tri-delta-pictured-rear-derailleur--link-kept-2026-12-23). |
| **1535** · 1991 Bianchi Eros, US. [Eros panel, PDF p. 16](https://www.bikecatalogs.com/download/2798#page=16) | 26606→1007 BR-A550, 26607→446 BL-A550, 26609→3977 PD-A550 and 26615→3579 RX100 hubs. 26608→1807 FC-M550-SG and 26610→2491 FD-M550 for the printed Deore LX 48/38/28T Superglide crank and Deore LX SIS Hyperglide derailleurs. 26618→7614 CN-UG50 for `Shimano Uniglide 50`. 26620→4922 Araya 20A. | **26611→4483** and **26617→7567**. Bianchi prints neither the cage length nor a cassette code. Shimano's [1991 mountain table](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=27) pairs CS-HG70 with Deore DX and LX. That copy has no RX100 column for the freehub's own cassette. GS is the user's [provisional choice](bianchi.md#eros-shimano-drivetrain-link-review--2026-11-28) between GS and SGS. **26617 kept, 2026-12-23:** Shimano's 1991 European manual, p. 40, lists CS-HG70 as the RX100 cassette beside FH-A550 and prints its E group as 12-14-16-18-21-24-28T. [Review](bianchi.md#eros-cassette--link-kept-2026-12-23). |
| **1611** · 1973 Gazelle E.2, Netherlands. [Retail price list, printed p. 2](../../../../../bike_specs/sources/gazelle_1973/retail-prices.pdf#page=4) | 27910→1080 Universal 51, 27912→1895 Stronglight 49D, 27920→9581 Super Champion Professional. E.1 lists `Universal 51 remmen` and `Super Champion Professional velgen`. E.2 inherits them and changes to `crankstel 49D Stronglight`. | — |

### Chamonix Sport LX drivetrain and hubs

The Chamonix row prints `Shimano Exage Sport LX` for the headset, crank, pedals, derailleurs and brakes, and gives 14 speeds with a seven-sprocket 13–24T cluster on `Shimano Exage Sport naven`. The page 6 text repeats Sport LX. The portrait shows a white rear derailleur, white crank arms with bright rings and white pedals.

Shimano's August 1988 Exage manual separates Sport LX (model A452/A450-B) from Exage Sport (A450/A451). Its Sport LX row lists RD-A452, FD-A452, FC-A452, BR-A450, FH-A450-6/7 with CS-1000-6/7, front HB-A450, PD-A450 and HP-A450. The boss-type HB-A450 rear with the MF-Z012 freewheel appears in the Exage Sport row only. [Road line-up, p. 9](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_09_main_image.jpg) · [p. 10](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_10_main_image.jpg).

| Spec | Linked record | Sport LX record | Comparison |
| --- | --- | --- | --- |
| 17192 crank | 1835 FC-A450, steel titanium-grey rings | 1842 FC-A452, alloy rings | The French Aspin crank 17518 was moved to 1842 on the printed `A 452`. |
| 17193 front | 2526 FD-A451-B, Cosmos Blue | 2534 FD-A452-B | — |
| 17194 rear | 4516 RD-A450, six-speed, Cosmos Blue | 4536 RD-A452, six- and seven-speed, blue-grey or pearl white | The Chamonix has seven sprockets and a white derailleur. |
| 17190 hubs | 3575 HB-A450-R / HB-A450-F with MF-Z012 | 3573 FH-A450-6/7 with front HB-A450 | The table calls the cluster a freewheel. The six-speed MF-Z012 does not fit its seven sprockets. |

The Dutch Aspin (bike 1011) has the same wording two rows above and the same four links on specs 17155 and 17157–17159. The French Aspin prints `A 450` for both derailleurs and its links follow those printed codes. The `Exage Sport LX → A450 series` override in the [1989 Dutch notes](peugeot.md#1989-peugeot-nl--1989_peugeot_speccsv-nl-data_source-320-17-bikes-301-specs-61-linked) produced all eight links. All eight were [corrected on 2026-12-22](peugeot.md#aspin-and-chamonix-sport-lx-links--applied-2026-12-22).

### Arena crankset, seatpost and freewheel

Resolved on 2026-12-22: [evidence and validation](battaglin.md#arena-crank-special-seatposts-and-regina-oro-freewheels--2026-12-22).

- **Crankset 12919.** Relinked from 1587 to 1586, and later the same day to 1596 when 1586 was [merged into it](../../../ingest-component-catalog/references/known-catalogs/gipiemme.md#600100m-under-both-names-and-the-three-row-merge--2026-12-22). The sheet prints `Gipiemme Cronospecial` and the portrait shows the fluted arm and slotted spider and rings of the fully milled crank. The 100AA plate in Gipiemme’s October 1984 catalogue has a plain arm and unslotted spider.
- **Seatpost 12920.** Link to 5791 retained, with Giro d’Italia 12901 and Super Pista 12975. The binder’s 700116/2 plate is headed «special» and pictures the fluted silver shaft and black clamp seen in the portraits.
- **Freewheel 12931.** Cleared with 12893, 12912, 12950, 12969 and 20112. Neither the sheets, the portraits nor the price list give a sprocket count for `Regina Oro`.

### Transcription check

Super Mirage freewheel 24348 was stored as `14/17/20/23/26/32`. The audit read the fifth sprocket as 28. A measured comparison with the known 6s and 8s in the table confirmed 28 on 2026-12-23, and the spec was corrected. The 1983 spec 24707 reads 26 on its own table and is unchanged. The link does not depend on the reading. [Method, results and validation](motobecane.md#super-mirage-cluster-reading--2026-12-23).

## Random bike-spec link audit — 2026-12-19

One read-only live query drew ten bikes with at least one linked spec using `EXISTS` and `ORDER BY RAND() LIMIT 10`, then joined every linked spec on those bikes. The table gives bike IDs and spec ID → component ID, in bike-ID order. All ten bicycle catalogues were read for this round. Of 64 links, 52 are supported at the linked model or period-group level. Twelve need review, including two that cover only part of a shared spec and one conflicting model suffix. A second live read matched all 64 recorded spec and component ID pairs. The audit was read-only.

| Bike and source | Supported links and identification | Links needing review |
| --- | --- | --- |
| **52** · 1975 Motobécane Grand Record, US. [Table, PDF p. 15](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=15) and [portrait, printed p. 9](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=11) | 3929→3125 Competition headset, 3930→2895 Philippe Professional, 3932→7929 Weinmann 999 QR, 3933→2297 and 3934→4125 Nuovo Record front and rear, 3938→3665 Atom 700 pedals, 3984→6752 Elvezia tubulars. The table names each and the inset identifies the drivetrain. The derailleur versions follow the 1975 range. The octagonal headset follows the [period V4 decision](motobecane.md#grand-record-stronglight-competition-headset--2026-12-04). | — |
| **157** · 1985 Raleigh Teton, US. [Mountain Tour specification grid, bottom right](https://www.sheldonbrown.com/retroraleighs/catalogs/1985/images/specifications.jpg) | 3624→2641 SunTour Seven front, 3627→661 Dia-Compe 981 cantilevers, 3629→13144 SR SP-518 nylon-blend pedals. | Cleared **3625→4702**. The Teton requires 34T total capacity and SunTour rates the Honor at 30T. The published portrait does not resolve “HR”. [Teton evidence and live readback](raleigh.md#1985-us-teton-rear-derailleur--2026-12-19). |
| **263** · 1983 Raleigh Winner 5 & 10, GB. [Winner portrait and table, pp. 14–15](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf#page=14) | 5009→4399 Huret Eco rear. Both builds have the Eco gear and a five-sprocket 14–26T cluster. | The front changer fits the pictured ten-speed double only. The five-speed has one 48T ring, or 46T on the 47 cm frame. **5008→8796** was cleared after the cage review. [Applied ten-speed qualification and readback](raleigh.md#1983-winner-front-derailleur--2026-12-19). |
| **524** · 1971 Raleigh International DL 170, US. [Carlton folder, p. 4, International column](https://www.kurtkaminer.com/1971raleighcarcat_us_04_lg.jpg) | 9376→7929 Weinmann 999 QR, 9377→1496 Campagnolo 44/52T road double, 9386→2297 and 9387→4125 Nuovo Record derailleurs. The Record 1049 crank identification follows the [period parts list](https://www.campyonly.com/history/catalogs/catalog_16.pdf#page=6) and the 144 mm version in the range in 1971. Raleigh prints the tooth counts and maker. | The follow-up verified **9382→3260** from the chartreuse bike’s visible large flange. Cleared **9384→5303** and **9385→5749** and restored the printed seatpost specification. [Cover, dealer plates and live readback](raleigh.md#1971-us-international-dl-170-hubs-saddle-and-seatpost--2026-12-19). |
| **571** · 1980 Peugeot PX 10 S, France. [Sport et Course, PX 10 S column](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201980%20France%20Brochures/Peugeot_1980_French_Sport_Course_Brochure_PXPVPKText_BikeBoomPeugeot.JPG) | 10189→8765 Sedisport, 10190→1882 Stronglight 106 double, 10191→2573 Simplex SJA 102, 10192→4621 SX 410 TSP, 10197→8642 Weinmann 605 side-pull. All five are named in the PX column. | Cleared **10195→2901** and restored `Atax course dural`. The equipment sheet specifies Atax and duralumin, and the adjacent portraits show other models. [PX 10 S evidence and live readback](peugeot.md#1980-french-px-10-s-handlebar--2026-12-19). |
| **774** · 1987 Colnago Superissimo SLX S.R., Italy. [Frame scan 4 and complete-bike scan 17](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html) | 13180→7012 braze-on Super Record front (SLX frame specifically has the boss), 13181→4152 rear, 13182→1509 fluted double, 13183→5761 post, 13184→583 brakes, 13185→231 levers, 13186→3709 pedals. These use the [December 1986 Super Record group bill](https://ebykr.com/library/campagnolo-catalogue-18/#p6), including standard steel-spindle 1037/A pedals. Scan 17 names the black engraved Mod. 84 stem 13188→8296, Fossati Racing Cromo chain 13189→1361, Everest Nova Cromo freewheel 13190→9145 and black Metamorphosis Servizio Corse rims 13191→4899. | — |
| **1294** · 1987 Miyata Trail Runner. [ATB table, PDF p. 28, Trail Runner column](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2087.pdf#page=28) | 22328→3020 sealed Hatta Vesta, 22330→4523 M-531 SIS rear (48/38/28 × 14–30 requires 36T capacity), 22331→6127 MS55 SIS shifters, 22332→7209 Z-012 six-speed, 22334→1776 FC-B124 Biopace triple, 22337→8441 Araya 7S, 22339→448 AT-50 brake levers. | **22329→2543** retains the documented long cage under the corrected FD-Z204 / FD-Z204-GS family title. **22340→9003** now covers the QR front only. The nutted rear (27974) is unlinked. The same split was applied to Sky and Terra Runner. [Shimano cage specifications and Sansin axle table](miyata.md#1987-us-trail-runner-front-derailleur-and-hub-axles--2026-12-19). |
| **1485** · c.1979 Pinarello Treviso. [Treviso panel, image 3](../../../../../bike_specs/sources/pinarello_1979/3.jpeg) | 25817→4085 Nuovo Gran Sport 3500 rear, 25859→209 standard Nuovo Gran Sport levers and 25860→3688 Gran Sport 3700 pedals, on the printed road group and corresponding short-cage rear, external-cable levers and quill pedals in the portrait. | Follow-up verified **25855→2276** and **25857→5734** at the period-group level using the five-arm Gran Sport plate and numbered road-group list. [Treviso comparison and live readback](pinarello.md#treviso-gran-sport-front-derailleur-and-seatpost--2026-12-19). |
| **1527** · c.1991 MBK C477 Super Record. [C477 portrait](../../../../../bike_specs/sources/mbk_course_c1991/catalo13.png) and [equipment table, C477 column](../../../../../bike_specs/sources/mbk_course_c1991/catalo21.png) | MBK explicitly lists Athena headset 26447→2952, brakes 26450→558, 170 mm 42/52 crank 26451→1479, toe-clip pedals 26452→3690 and both derailleurs 26459→2281 and 26460→4092. The portrait shows the silver double build. The table names Open 4CD rims 26455→5097 and Turbo saddle 26457→5508. | Cleared **26454→3236** and **26458→5736**. MBK identifies Athena equipment but gives neither the rear hub interface nor the seatpost revision. [C477 evidence and verified corrections](motobecane.md#c477-super-record-athena-hubs-and-seatpost--2026-12-19). |
| **1598** · 1971 Gazelle/Locomotief Crossfiets M.2, Netherlands. [Trade list, printed p. 13, right side of PDF p. 8](../../../../../bike_specs/sources/gazelle_1971/trade-prices.pdf#page=8) | 27726→1895 Stronglight 49D arms on a TA cross chainwheel, 27736→6730 Clement 48 front and 27737→6736 Campestre rear. The M.2 listing gives the two glued tubulars separately and assigns their positions. | — |

## Random bike-spec link audit — 2026-12-09

A live read selected ten bikes at random (`ORDER BY RAND() LIMIT 10`) from bikes with at least one linked spec. Each bike had one entry in the draw. All 60 linked specs are listed below as spec ID → component ID. The tables and model photographs were checked against the stored component identities. Where a bicycle catalogue names a group, a period maker table can identify the component family if its options all belong to the linked record.

| Bike ID, edition and source ID | Fitments supported at the linked record’s level | Published fitment evidence |
| --- | --- | --- |
| **390** · 1990 Bianchi Nyala, US, **168** | **7016→11074** XCT brakes, **7017→11072** XCT front, **7019→6305** X-Press controls, **7020→11076** SR XCT 48/38/28T crank, **7023→1419** black AP10 chain, **7028→8444** silver MP-22 rims. | Nyala row across [Bianchi pp. 21–22](https://www.bikecatalogs.com/download/2797#page=21) and the [SunTour XCT table](https://www.disraeligears.co.uk/site/00_main_images/suntour_bicycle_equipment_catalog_1990_-_page_17_main_image.jpg). |
| **408** · 1971 Peugeot P 10, **170** | **7329→511** Synchron brakes, **7330→2583** Prestige double front, **7331→4583** Prestige rear family. The center P 10 block names both families. The illustration is labelled PA 10 E. | [Dutch list, scan 7](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJSgDwJlal7PpFrBPiDFBSUtYk0so4Gku9eIV4sjpd88IeAWPsm-4r6UXisseM1EZDwjWe58Tw3Xz2DSr6RxabiuGQi_FpJEwLCgqxfNUmknwweCuQAC4viQ7YsEBCpW86mG91JUZLX3vd/s1600/catalogues+cycles+Peugeot+1971+labibleduvelo+%25287%2529.jpg) and [Simplex c. 1971, Prestige component crosswalk](../../../ingest-component-catalog/references/known-catalogs/simplex.md). |
| **433** · 1974 Peugeot P 10, **219** | **7648→511**, **7649→2583**, **7650→4583**. The right-hand P 10 specification gives Synchron, Prestige and a 45/52 double. The left-hand box gives the PA 10 E upgrades. As for 1971, the contemporary Simplex listing identifies AV 223 for a double and the Prestige AR 637 rear family. Both rear mountings share 4583. | [Dutch brochure, printed p. 12](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhm5DdX3wyYV3IcRcYUYPgGIYOP7DrmEKeWApG4s82ahyphenhyphenkFkUaJ4T1oKKyQiX7nWyaTukoIlu21m06A9T2vyFd1_4UQ-8afpzmAVicktRz01j1uGp3j_DnTNQIhWXTClbImWt-oYZMeQ5pX/s1600/cycles+Peugeot+1974+%25282%2529.jpg). |
| **507** · 1980 Raleigh Superbe, US, **229** | **9045→6694** fluted forged Superbe stem, **9047→1988** Superbe 42/52T 170 mm crank, **9049→7820** Ultra 6 narrow chain, **9052→8262** Superbe small-flange 36-hole QR hubs, **9055→5933** fluted 27.0 mm post, **9056→2645** Superbe front. | [Superbe column, printed p. 24](https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-24.jpg) and [contemporary SunTour crosswalk in the 3 December audit](#random-bike-spec-link-audit--2026-12-03). |
| **694** · 1984 Peugeot PH 12, **257** | **12031→6830** Michelin BIB TS 20 (maker in the table footnote), **12034→2575** SJA 222 CX (the CX option on the A222 record), **12035→4649** SX 660, **12042→10986** Maillard Palette CX 500. Peugeot uses CX for the maker’s CXC pedal. | [PH 12 row and footnote, p. 22](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhLg2A1iu4ODuva-sar8iFwgkBMpWgoaEDHerXsoziGIjpQ-FTqqZGPnjk7s9Q0pLwCGdqf1D3u-BTIhfAnoETbqfGHQGCu9yoRFfNRhPP01OfAqhzBg9JsW2QPR1eUH6WnJh5NPZB9B0ZB/s1410/22.jpg) and [continuation, p. 23](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgx_nBojYtshPcjT_RQtxDq5brjRBByRcNjmgQRZYOQYkzVmJ9Rgt4l_BriOtQffiz6-CuCEn-K0-JN5Zc-NADdV0wch6zcX0Ef9cAzIbFSyX97butzW8ba1HVlBCIb1Suw6pYgkF7mVk4V/s1420/23.jpg). |
| **901** · 1988 Peugeot PX SB W Santé, France, **311** | **15034→3580** Shimano 5000 hubs, **15036→7562** matching seven-speed 13–24 cassette, **15038→1841** FC-5000 Biopace 42/52, **15039→2533** FD-5000, **15040→4534** RD-5000, **15043→3107** HP-5000, **15045→8507** ATAX ASC, **15046→1008** BR-5000, **15047→3958** Shimano 6400 pedals with toe clips, **15048→5508** white leather Italia Turbo, **15049→5904** Simplex 6164. | [W-edition table, Santé row](https://www.peugeotshow.com/1988fr/1988fr_19.jpg). |
| **1017** · 1989 Peugeot Anjou, Netherlands, **320** | **17274→6452** alloy CTA stem. The Anjou row specifies CTA for the stem as well as the randonneur bar. The portrait shows the low forward extension on the 1980s configuration. | [Anjou spread, pp. 8–9](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhwS9lXMtU6T3q7dSilijD1Rd6AwWMkRTd8FBCKrdNTBJstq6QI1mLd-RjmO5ACXjuB7TSF8GVitXokWzeIQ27pqiTIXzJZatVR_GLamymW9DGS8Q7T240ft6AVUEiv2-EvAhtUlHQDj9hG/s1600/cycles+peugeot+1989+%25288%2529.jpg) and [equipment table, p. 31](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVKCZcBfnTwRfXzm6vAmyESiKLavlgxrErbmjuZZ8-2u_GUSUFn13LYBDNV_YBs2BxbuJR4X-2Jm1yUhAseJdfpUGUpXyuK6Qp72P8djBqum76J3Z2qtN_gF_tyKENn_EwUfwcfUQKuDOo/s1600/cycles+peugeot+1989+%252831%2529.jpg). |
| **1090** · 1989 Bianchi Alante, US, **325** | **18634→7592**, **18635→7635**, **18636→7634**, **18637→7636**, **18638→7638** are the Exage Country M250 brake, front, rear, SIS shifters and 48/38/28 crank. **18646→8444** is the Araya MP-22. The BR-M250 record also covers its subsequent 300LX use. | [Alante row, p. 18](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2487-2.jpg?v=1764982612) and [Shimano Exage Country lineup, p. 12](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_12_main_image.jpg). |
| **1184** · 1991 Colnago Superlativ 91 Oversize, **377** | The right-hand page specifies the XT STI group. **20081→7577** shifters and **20087→7577** brake levers share the integrated Rapidfire record covering all three listed controls. Shimano lists **20082→2501** FD-M735 and **20084→7578** FC-M730-SG for the group. | [Colnago scan 10](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUQFnnlQjuACTw2OJoJyctergJRHkywQMcwnCLvzEzmjQj8wAO6PASkxwC4BWGa55EMY2RuRu42BRjCA3nuw8sEp9YPveFItZV1CykVMbm1-OJDO4fndww6xTD2O73Vn839tx7lrfGswEB/s1600/Colnago+catalog+1991+%252810%2529.png) and [Shimano’s 1991 MTB component table](https://vintagecannondale.com/cannondale/shimano/Shimano91e.pdf#page=27). |
| **1383** · 1980 Motobécane Team Champion, US, **456** | **24021→2963** 1039 road headset, **24029→8764** Sedicolor chain, **24030→1509** 4030 road double set with the 1049/A crank, **24031→3709** 1037/A pedals, **24032→5180** Arc en Ciel rims, **24034→3259** 1034 small-flange hubs. | [Team Champion column, PDF p. 7](https://www.bikecatalogs.com/download/3787#page=7). |

### Fitments needing distinguishing evidence

| Spec → component | Evidence and remaining question |
| --- | --- |
| **7022→1216**, Nyala cassette | The Nyala row specifies black, seven speeds, 14–28T and K.K. hubs. The displayed S7 code is more specific than the bike catalogue. The family record covers S7 and K7. The [existing cassette review](bianchi.md#s7--k7-cassette-record-1216-fitment-review--2026-11-29) records the OEM parts list needed. |
| **7656→3391**, 1974 P 10 hubs | Printed p. 12 specifies high-flange Normandy hubs and Simplex releases. The [axle and parts-key review](peugeot.md#1974-dutch-normandy-axle-and-parts-key-review--2026-12-11) cleared the link to the solid-axle record. |
| **17265→3387**, **17267→8131**, Anjou hubs and freewheel | The table gives QR Helicomatic hubs and a six-sprocket 13–15–17–21–24–28 cluster. It does not identify the front hub or the rear hub’s Sport drilling. The drive-side photograph shows the sprockets but lacks the body detail needed to distinguish 600 SH from six-speed 700 SH. The 1989 fitment alone cannot extend either component’s dates. [Wheels table, p. 30](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVfV5g58jYXj7gx0tUDSWd8R9G7le1QK62X5sIU12n2Ogdw8igwewkmIZ4ku9p7xOMR4TZLx1F8Glu_k1uCP64QS5-sqeGhwIi6rxUGke-WKYRztWyjI4tj2O7fLBPKvCEtH8SrSVx8dx8/s1600/cycles+peugeot+1989+%252830%2529.jpg) · [Drivetrain detail, p. 9](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglTRN3hhDdEdFF0MxazS_nEEQMJoFPxXbYiVJFgcFgKW1RZXXlTZAiBJCOxIjqDf7l7aT1NhnGEk3wHP0DN2aV6x8llNLRJlitChWdyBNdfL75HZZ_16GXx6aywUBni5gZVwT9TyfCT0TG/s1600/cycles+peugeot+1989+%25289%2529.jpg) · [Maillard body comparison](../../../ingest-component-catalog/references/known-catalogs/maillard.md). |
| **20083→4493**, **20086→985**, **20088→3968**, Superlativ rear derailleur, brakes and pedals | The XT chart offers two RD-M735 cage capacities, both BR-M734 and BR-M732 cantilevers, and PD-M737, M735 and M730 pedals. Colnago’s photograph and text establish the group and cantilevers. They leave cage length, brake-arm profile and pedal model unresolved. Seek a detailed published drive-side and brake view or a coded build list. |
| **24024→582**, **24026→2299**, **24027→4125**, Team Champion brakes and derailleurs | The table specifies 4061 with recessed nuts and drilled levers. Both brake-generation records cover 4061 and the revision boundary is provisional. The shared derailleur line specifies Nuovo Record. The [model photo on PDF p. 5](https://www.bikecatalogs.com/download/3787#page=5) does not resolve the front band and cage openings or the rear spring and rivets. The [Team Champion review](motobecane.md#team-champion-campagnolo-variant-check--2026-12-11) cleared these three provisional links. |

Fifty links are supported at the model or family level represented by the linked record. Ten need more specific fitment evidence. This read-only audit made no database, CSV or matcher edits.

## Random bike-spec link audit — 2026-12-07

A live MySQL `ORDER BY RAND() LIMIT 10` draw sampled bikes with at least one
non-NULL component link. This audit read the applicable model pages, tables
and photographs for all 10 bikes and checked **84 linked specs**. It verified
**60** at the level represented by their component records and flagged **24**
for variant evidence or correction. Rows are sorted by bike ID. Each pair
is `bike_spec_id→component_id`. The audit was read-only.

| Bike and catalogue source ID | Verified links and identifying detail | Published fitment |
| --- | --- | --- |
| **114** · 1993 Bianchi Project 5 (US), **47** | **1763→10839** Tioga Expert-CR, **1766→7713** Exage ES Rapidfire Plus, **1767→1002** Exage ES M-System calipers, **1764→7712** Exage ES top-pull family (FD-M521), **1765→7711** Exage ES Dual SIS rear family, **1768→1834** Exage ES 46/36/26T SG-X, **1775→7574** HG50 chain and **1777→5197** Ukai CR-700. Shimano p. 31 keys each Exage ES device and its options. | [Bianchi US, PDF p. 28](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=28) · [Shimano 1993, p. 31](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_-_93_page_031_main_image.jpg) |
| **469** · 1986 Raleigh Portage (US), **223** | **8254→8234** SR CT alloy stem, **8262→6158** Deore XT shift levers (since [corrected to SL-Z408 6195](#1986-portage-headset-rear-derailleur-and-shifter-check--2026-12-11)), **8263→980** XT cantilevers, **8260→2497** M700 front for the named XT group with the printed 48/38/28T standard triple, and **8266→3922** SR SP100 alloy quill within the linked family. | [Raleigh US, pp. 6 and 30](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1986.html) · [Shimano M700 references](../../../ingest-component-catalog/references/known-catalogs/shimano.md) |
| **556** · 1977 Peugeot PR 60/L (DE), **238** | The PR 60/L inherits the PR 10/LE specification except where its own panel lists substitutions. **9904→838** Mafac Racer calipers, **9905→2577** SX A22, **9906→4621** SX 410 T, **9908→1914** three-arm 170 mm Stronglight TS, **9911→3808** Lyotard 36 RCM and **9917→6834** Michelin Elan 700 × 25 from the PR 60/L panel itself. | [Peugeot Rennräder, German scan 6](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1977.html), page headed PR 10/LE with PR 60/L at bottom |
| **707** · 1984 Peugeot PX 50 S (FR), **257** | **12238→8130** Maillard five-speed Helicomatic 14–24T. The catalogue supplies maker, system, speed and range and the service chart identifies the five-speed configuration as 600 SH. | [Peugeot France, p. 11](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1984.html) · [Sutherland's, printed p. 141](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=141) |
| **774** · 1987 Colnago Superissimo SLX S.R. (IT), **285** | **13188→8296** black engraved Mod. 84, **13189→1361** Fossati Racing Cromo chain, **13190→9145** Everest Nova Cromo freewheel and **13191→4899** black Ambrosio Metamorphosis Servizio Corse. Colnago names Super Record and the shared illustration shows side-pulls, external brake housing, a traditional alloy post and fluted double. Campagnolo's contemporary group sheet keys **13184→583** 4061-family calipers, **13185→231** 4062 levers, **13181→4152** 0102018 rear, **13182→1509** 1049/A double and **13183→5761** 4051/1 post. | [Colnago Catalogo generale 1987, scan 17](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html) · [Campagnolo No. 18, December 1986, pp. 6, 55–57](https://ebykr.com/library/campagnolo-catalogue-18/) · [Fossati and Everest names](colnago.md) |
| **887** · 1986 Peugeot PGN 10 Galibier (US), **310** | **14766→2782** alloy CTA bars with the external cable routing visible, **14767→6452** aero CTA stem, **14768→1117** Weinmann 405 side-pulls, **14760→8765** silver Sedisport, **14769→3828** Maillard CX 550 aero pedals, **14756→5087** 700C Mavic E rims and **14758→6835** 700 × 20C Michelin Hi-Lite Comp. | [Peugeot US, model and detail photos p. 6](https://www.peugeotshow.com/1986us/1986us_06.jpg) · [Galibier specification table, archive scan 16](https://www.peugeotshow.com/1986us/1986us_16.jpg) |
| **1030** · 1989 Peugeot C 531 HB Z Savoie (FR), **321** | **17507→877** Modolo Mach I, **17503→8765** nickel-plated Sedisport, **17508→3828** Maillard CX 550 and **17509→5497** white Mondialita/Mundialita. | [Peugeot France, specification sheet 1](https://www.peugeotshow.com/1989fr/1989fr_spec1.jpg) |
| **1102** · 1986 Miyata 1000 (US), **349** | **18887→3090** sealed New 600 EX headset, **18890→6195** SL-Z408, **18898→980** XT cantilevers, **18888→2497** XT-GS front within the M700 record's scope, **18889→4489** XT-SP rear, **18894→1797** 600 EX 50/44/28T Biopace triple, **18893→7232** silver/black 600 UG chain, **18895→3928** SR SP-155 and **18900→3601** Gyro-Master series, with 36/40-hole configuration in the bike spec. | [Miyata US, PDF p. 22](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf#page=22) · [Shimano and Sansin crosswalks](miyata.md#1986-miyata--1986_miyata_speccsv-18-bikes-395-specs-131-linked) |
| **1137** · 1991 Bianchi Proto (JP), **358** | **19362→560** C-Record aero brakes, consistent with the Record Delta family in Campagnolo's January range, **19365→2283** C-Record front family, **19363→1482** contemporary C-Record double 53/42T, 170 mm, **19371→12881** seven-speed Regina CX/CX-S 13–21T, **19368→5503** Selle Italia Super Turbo and **19373→6880** Vittoria Corsa CX. The bike table and period Regina comparison support the CX-S link. | [Bianchi Japan, Proto portrait p. 2](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0211.jpg) · [Spec p. 8](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0811.jpg) · [Spec p. 9](https://2velo.com/wp-content/uploads/2014/03/1991-catalog-p0911.jpg) · [Campagnolo Record, January 1991](https://ebykr.com/library/campagnolo-catalog-1991/#p6) · [Regina evidence](bianchi.md#proto-rear-cluster-and-us-rims--2026-11-28) |
| **1503** · c. 1987 Pinarello Piccolo (US), **495** | The catalogue specifies the Piccolo as the 26-inch-wheel version of the Dolomite with the new 105 SIS group and pictures the matching drivetrain, pedals and exposed brake housing. **26098→406** BL-1050, distinguished from the aero BL-1051 by that external housing, **26093→2462** FD-1050 family, **26094→4449** RD-1050, **26095→1778** FC-1050 and **26099→3953** PD-1050. | [Pinarello GITA catalogue, p. 3](https://bikalog.org/api/view/Pinarello/1987/pinarello-1987.pdf#page=3) · [Shimano SLR service sheet](https://si.shimano.com/en/pdfs/si/P-28/SI-P-28-000-00-ENG.pdf) · [Shimano model crosswalk](../../../ingest-component-catalog/references/known-catalogs/shimano.md) |

### Links flagged for review — 2026-12-07

| Bike and link at time of audit | Evidence and follow-up |
| --- | --- |
| Project 5 **1774→1195**, cassette | Bianchi gives a seven-speed 13–30T Hyperglide cassette and names HG50 for the chain. Shimano's group chart points to CS-HG50. Both candidates share the G gearing and silver replacement parts. Seek the model code or a clear view of the original mixed finish. [Catalogue and parts-sheet comparison](bianchi.md#1993-us-project-5-cassette-evidence--2026-12-07) |
| Portage **8269→3154** headset, **8261→4490** rear derailleur | Raleigh specifies a sealed Tange Levin and Deore XT. The photograph cannot distinguish MTB-225 from the Levin CD or identify the RD-M700 linkage and cage version. Seek headset cup lettering and a clear derailleur outer-body/cage view. A later check [verified the headset and ruled out the Superplate](#1986-portage-headset-rear-derailleur-and-shifter-check--2026-12-11), then verified the second-style 4490 from the same photograph. [Raleigh US, pp. 6 and 30](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1986.html) · [Period Levin CD listing](https://ebykr.com/parts/tange-levin-cd-sealed-headset-miyata-alumitech-1987/) |
| PR 60/L **9910→7240** freewheel, **9915→3390** hubs | Inherited text gives Normandy five-speed 14–17–19–21–24T. Both standard **8125** and Sport **8126** later list that ratio. The catalogue gives no evidence for the chain guard or sealed bearings on the 1978 record **7240**. The 9910 link was [cleared after review](#galibier-superissimo-and-pr-60l-corrections--applied-2026-12-07). High-flange Normandy Sport QR hubs are specified, but the small PR 60/L photograph leaves the 3390 oblong apertures unclear. The 9915 hub link was later [verified from Maillard's own drawings](#pr-60l-normandy-sport-hub-flange-check--2026-12-11). [German scan 6](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1977.html) · [Maillard catalogue records](../../../ingest-component-catalog/references/known-catalogs/maillard.md) |
| Superissimo **13180→2313** front derailleur, **13186→3716** pedals | The group sheet gives clip-on 0104010 as standard, and p. 23 also offers braze-on 0104011. The shared Super/Superissimo portrait cannot establish the specific SLX mount. The December 1986 group bill specifies **1037/A**, corresponding to **3709** with a steel spindle. The bike lists Super Record without a pedal code, and the shared portrait cannot verify the titanium spindle on **3716**. The 13186 link now uses [the contemporary standard group specification](#galibier-superissimo-and-pr-60l-corrections--applied-2026-12-07). The 13180 front was relinked to braze-on **7012** on 2026-12-11. The 1987 Superissimo SLX frameset page specifies a brazed-on boss ([frameset evidence](colnago.md#super-record-front-derailleur-mount-198688--applied-2026-12-11-user-approved)). [Colnago scan 17](https://labibleduvelocataloguescolnago1.blogspot.com/p/colnago-1987.html) · [Campagnolo No. 18, pp. 6 and 23](https://ebykr.com/library/campagnolo-catalogue-18/) |
| Galibier **14761→11312**, crankset | The table abbreviates it to Stronglight 200, 42 × 52, but the dedicated model page calls it 200 Deluxe. The September 1986 maker catalogue distinguishes standard ST200D **11312** from hand-polished Luxe ST200LXD **1889**. Spec 14761 now [links to 1889](#galibier-superissimo-and-pr-60l-corrections--applied-2026-12-07). [Peugeot US, p. 6](https://www.peugeotshow.com/1986us/1986us_06.jpg) · [Stronglight maker catalogue and component crosswalk](../../../ingest-component-catalog/references/known-catalogs/stronglight.md#stronglight-catalogue-printed-september-1986-22-scans-labibleduvelocataloguesstronlightblogspotcom-data_source-413-2026-11-15) |
| Galibier **14765→3112** headset, **14762→8960** front derailleur, **14763→4402** rear derailleur, **14759→8131** freewheel | Peugeot prints alloy A9 without the locknut marking. The photo shows the New Success derailleurs but does not establish the AV 66.3 D clamp over AV 66.4 D or the short AR 47.1 D over AR 47.1 T. The six-speed silver 13–15–17–19–21–24T Helicomatic wording does not distinguish 600 SH from 700 SH. The 14759 freewheel link was [kept on 2026-12-11](#1986-galibier-helicomatic-cluster-check--2026-12-11) under the maker's original-equipment designation. [Peugeot US, p. 6](https://www.peugeotshow.com/1986us/1986us_06.jpg) · [Spec table](https://www.peugeotshow.com/1986us/1986us_16.jpg) |
| Savoie **17504→3112** headset, **17501→6110** shifters, **17499→2439** front derailleur, **17500→4412** rear derailleur, **17495→3509** hubs | A9H remains a distinct printed designation and the existing locknut review is open. The table specifies indexed New Success with a seven-speed 13–24T threaded freewheel. It does not establish the MA85.5/4E lever pair, the particular New Success front construction, the short AR 47.2 D cage or the early 126 mm low-flange rear hub rather than other New Success configurations. [Peugeot France sheet 1](https://www.peugeotshow.com/1989fr/1989fr_spec1.jpg) · [A9H review](../../../ingest-component-catalog/references/known-catalogs/stronglight.md#peugeot-a9h-specification-and-savoie-specimen--2026-12-04) · [New Success component evidence](../../../ingest-component-catalog/references/known-catalogs/huret.md). The 17495 hub link was [verified on 2026-12-14](#1989-savoie-new-success-hub-check--2026-12-14). |
| Miyata 1000 **18892→2217** freewheel, **18902→11337** saddle | The sealed 14–28T New 600 EX cell leaves MF-6207 and MF-6208-6 **2218** unresolved. The friction SL-Z408 works with either. The catalogue specifies Vetta Maxi Crosta, a split-leather cover. The saddle link was cleared on 2026-12-08. [Miyata source comparison and distinguishing features](miyata.md#1986-us-1000-freewheel-and-saddle-evidence--2026-12-07) · [Applied saddle correction](miyata.md#vetta-maxi-saddle-links-and-date-evidence--2026-12-08) |
| Proto **19367→5970** shifters, **19366→4133** rear derailleur, **19364→3693** pedals, **19369→5737** seatpost, **19370→3241** hubs | Bianchi names C-Record. The table contrasts with other rows which explicitly name Syncro, but plain friction, Doppler and Syncro cannot be resolved here. The portrait does not show the rear pivot, adjuster or finish clearly enough for R010. Toe clips are visible, but the pedal model is unclear. Campagnolo offers a 130 mm and a standard 180 mm post, and both small- and large-flange threaded hubs. The 7-speed Regina establishes a threaded rear, with flange and seatpost length unresolved. A later review [relinked the pedals to 7023 and the seatposts to 5738, cleared the shifter links and retained the rear derailleur and hubs](bianchi.md#japanese-proto-and-x-4-c-record-pedals-seatpost-and-shifters--applied-and-validated-2026-12-15). [Bianchi Japan, pp. 2, 8 and 9](https://2velo.com/bianchi-bicycle-catalog-90s/) · [Campagnolo Record, January 1991](https://ebykr.com/library/campagnolo-catalog-1991/#p6) |

### Galibier, Superissimo and PR 60/L corrections — applied 2026-12-07

| Spec | Catalogue wording | Previous link | Applied link |
| --- | --- | --- | --- |
| **14761**, 1986 US Peugeot Galibier crankset | The model page says Stronglight 200 Deluxe. The specification table gives 42 × 52T. | **11312**, standard ST200D | **1889**, Stronglight 200 LX (ST200LXD) |
| **13186**, 1987 Italian Colnago Superissimo SLX S.R. pedals | Colnago specifies the original Super Record group. Campagnolo No. 18, p. 6 lists 1037/A in the standard group and offers 4021 on request. | **3716**, titanium-axle Campagnolo 4021 | **3709**, Campagnolo 1037/A, inferred from Campagnolo's standard group bill |
| **9910**, 1977 German Peugeot PR 60/L freewheel | The PR 10/LE equipment specification used by the PR 60/L gives a five-speed Maillard Normandy with 14–17–19–21–24T. That ratio also appears in the standard and Sport listings. | **7240**, Normandy with sealed bearings and chain guard | **NULL**, retain the five-speed Normandy gearing text |

The catalogue-scoped generator mappings match the applied links. The guarded
update affected three rows and replay affected zero. Live readback verified
the three component IDs and the existing spec IDs, labels, wording and source
references. The comparison across 121 loaded catalogues and 25,363 specs
matched baseline, including the 14 pre-existing discrepancies. The integrity
report found zero errors and cleared the date conflict on spec 9910. All
14 test files passed. To restore the previous links, guard on the spec IDs,
source references and applied link values above, then remove the three
generator entries and the PR 60/L reviewed-unlinked registry entry.

### PR 60/L Normandy Sport hub flange check — 2026-12-11

This read-only check verified spec **9915**, `High flange Maillard Normandy
Sport Dural quick release (Simplex or Maillard)`, against **3390** Normandy
Sport (high flange, oblong holes). The PR 60/L photograph does not need to
show the flanges. Maillard's own drawings show that the Normandy Sport
large-flange quick-release hub has elongated cut-outs, front and rear.

- **Maillard cycle-fittings catalogue (source 49, externally dated 1978).**
  The `Moyeux Sport` pages draw `NORMANDY SPORT, GRANDES JOUES / LARGE
  FLANGES`, front **réf. 331.01** and rear **réf. 334.01**. Both have
  elongated flange cut-outs, `NORMANDY` lettering on the barrel and an
  M.M. Atom quick release. The small-flange quick-release hub on the same
  page is the Atom Sport (7243). [Front, printed p. 12](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=14) ·
  [Rear, printed p. 13](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_catalogue.pdf#page=15).
- **R. J. Chicken, 7 November 1979 (source 104).** Printed p. 12 describes
  the Normandy large-flange range with `Elongated flange cut-outs`. Its
  photograph shows the same oblong openings on the `NORMANDY L/F Q/R` pair.
  The separately listed Normandy de-Luxe competition hub on p. 13 also has
  elongated cut-outs. The PR 60/L identifies Sport in its text. [P. 12](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_from_R_J_Chicken_catalogue_1979-11-07.pdf#page=4) ·
  [P. 13](https://www.icenicam.org.uk/library/Maillard/Cycle_fittings_from_R_J_Chicken_catalogue_1979-11-07.pdf#page=5).

The named model, flange size and quick release identify 3390, and no
round-hole Normandy Sport large-flange variant is listed. The link stands and
no database, CSV or generator change was needed. The drawings support the
link at model level, not the exact shell fitted to any particular 1977 bike.

### 1986 Portage headset, rear derailleur and shifter check — 2026-12-11

This read-only check used Josh Capps's published restoration of a 1986 US
Portage on Simplicity Vintage Cycles. The bike has the catalogue's sage and
Quicksilver finish, 555 frame and fork, SR AXC triple, 650B Araya rims with
36/40 spokes, Daido gold and black chain and SR SP-100 pedals. The restorer
replaced the saddle, tyres and bar wrap, so each original part below is
judged only from what the photographs show. [Restoration post](https://simplicityvintagecycles.com/2016/03/27/1986-raleigh-portage/) ·
[Raleigh US, p. 6](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1986.html).

| Spec and current link | Published view | Result |
| --- | --- | --- |
| **8269→3154** headset, `Tange Levin sealed` | [Photo 08](https://simplicityvintagecycles.com/wp-content/uploads/2016/03/raleigh_portage_08.jpg) shows a chrome lower cup with a black band reading `…D MECHANISM` and `MTB-2?5`. That matches the band and lettering on the [VeloBase MTB-225 specimen](https://www.velobase.com/CompImages/Headsets/469FB7D8-41AF-4228-AD4C-A07B78BCC815.jpeg) and differs from the Levin CD's grey `LEVIN CD TANGE` cups. The restorer lists it as Tange MTB-225, and the 1985 Portage spec **4015** prints `Tange Levin MTB-225 sealed headset`. | Verified. The link stands. |
| **8261→4490** rear derailleur, `Shimano Deore XT` | [Photo 13](https://simplicityvintagecycles.com/wp-content/uploads/2016/03/raleigh_portage_13.jpg) gives a clear view of a deer-head RD-M700 on the Suntour dropout. The cage has the slotted outer plate and the chain runs straight to the upper pulley, with no Superplate arch or `SUPER PLATE SYSTEM` disc as on the [VeloBase M700-SP specimens](https://www.velobase.com/Pages/ViewComponent.aspx?ID=02F91C5B-C4BC-4A13-B17E-DE448780C7A2). | This rules out **4489**. The view still cannot select **4488** or **4490**, because neither record states what changed in the second style. VeloBase gives 4490 only a 1985–86 date and weights. Its single [loose specimen](https://www.velobase.com/CompImages/RDerailleur/72019B09-4BF3-4D09-B3C3-EABD86B19806.jpeg) and the [4488 specimens](https://www.velobase.com/Pages/ViewComponent.aspx?ID=2EDA0B89-6B14-4308-875B-21AD8F25CEED) show no feature that is documented as a discriminator. |
| **8262→6158** shift levers, `Shimano Deore XT` | [Photo 07](https://simplicityvintagecycles.com/wp-content/uploads/2016/03/raleigh_portage_07.jpg) shows Shimano-lettered friction levers on down-tube braze-on bosses, with no readable model code. The restorer lists them as Z408 down-tube shifters. The 1985 Portage spec **3377** prints `Shimano Z408 down tube` → **6195**. | The link is not supported. **6158** SL-M700 is a 22.2 mm thumb shifter, which does not fit the Portage's randonneur drop bar. The 2026-12-07 audit accepted the group name without checking the lever type. |

The specimen's lever is consistent with **6195** SL-Z408, which is the
same-model 1985 fitment and dated 1980–87. However, the 1986 table names
only the group and no code is visible on the levers. A correction to 6195
would rest on that inference. The alternative is NULL with the Deore XT
wording kept.

**Applied 2026-12-11, user's call.** Spec **8262** moved from **6158** to
**6195** SL-Z408. The printed `Shimano Deore XT` wording and source 223 are
kept. The generator's `shimano deore xt` Shifters entry has a
Portage-only 1986 range ahead of the 1986 SL-M700 range, so the 1986
Crested Butte (flat bar, spec 8505) keeps 6158. The guarded update affected
one row and replay affected zero. Readback confirmed 8262 → 6195 with the
original label, value and source. The comparison across 121 loaded
catalogues and 25,397 specs returned to its baseline of 14 pre-existing
Huret Rival differences, with no changed links. The integrity report found
zero errors and all 14 test files passed. To restore the previous link,
guard on spec 8262, source 223, the Deore XT wording and component 6195,
set it back to 6158, then remove the Portage range from the generator entry.

**Rear derailleur version check, 2026-12-11, read-only.** The VeloBase
version 2 record documents a specimen comparison of the two RD-M700 styles.
The owner has a first style stamped 84 and a second style stamped 85. The
second style deletes the Centeron lever and drops the lettering on the pivot
bolts and the `SHIMANO` stamp on the upper knuckle. Its cage plate has a
built-in mud guard for the lower pulley and a shorter section above the upper
pulley. The barrel adjuster is fixed rather than pivoting, and it has one
ring around the lower knuckle instead of two.
[Disraeli Gears' 1983 first-style specimen](https://disraeligears.co.uk/site/shimano_deore_xt_derailleur_m700_1st_style.html)
shows the contrast: `SHIMANO PAT. PENDING` around both pivot caps, the
Centeron lever and a single long slot in the outer cage plate.
[VeloBase version 2](https://velobase.com/Pages/ViewComponent.aspx?ID=6589c75c-a4cf-4171-b065-8ac9ce47cd27).

Portage photo 13 matches the second style. Both pivot caps are plain chrome
with no lettering, and the upper knuckle carries no `SHIMANO` stamp. There
is no Centeron lever at the cable clamp, and the barrel adjuster is fixed in
line at the B-knuckle. The outer cage plate has two separate slots, as on the
VeloBase version 2 specimen. **8261 → 4490 is verified**, and the link stands.
The second style's 1985–86 dates fit the 1986 bike, but the photo cannot rule
out a later replacement derailleur of the same type.

### 1986 Galibier Helicomatic cluster check — 2026-12-11

This read-only check sought a view or parts list separating the 600 SH (**8131**)
from the 700 SH (**8132**) on the 1986 US PGN 10 Galibier freewheel spec
**14759**. Sutherland's handbook tells them apart by body and sprocket family: the
700 SH has the SHC body and SHA/SHB/SHD sprockets, and the 600 SH takes MH outer
sprockets. Nothing below shows either mark.

- The catalogue's model portrait on p. 6 renders the cluster only a few pixels
  across. The specification table prints the speed count, ratios and finish only.
- [Pedal Room 1986 PGN-10](https://www.pedalroom.com/bike/1986-peugeot-pgn-10-51696)
  is a burgundy bike with a `PGN10M58` frame label. The owner lists a `Maillard hub
  (helicomatic)` and `Maillard freewheel (13-24t)`, agreeing with the catalogue range.
  The drive-side photo shows a six-sprocket Helicomatic cluster, but no body or
  sprocket marking is legible. It also has Sachs Huret Rival derailleurs and a
  Sugino crank rather than the US table's New Success and Stronglight 200, so it
  cannot stand for the catalogue build.
- Web searches for 1985–86 Maillard literature, a Peugeot US parts list, and
  600 SH or 700 SH identification guides found only forum discussion of hub
  bearings and parts supply.

**Decision: 14759 → 8131 stands.** The c. 1982 Maillard freewheel catalogue
(data_source 103) calls the 600 SH the original-equipment model and the 700 SH the
racing model. The generator already applies that rule to bare `Helicomatic` six-speed
wording in the 1982–89 Peugeot catalogues. The 700 SH row is dated 1982–83 only.
A readable SHC body or SHA/SHB/SHD sprocket mark on an original Galibier would
reopen the link. No database changes.

### 1989 Savoie New Success hub check — 2026-12-14

Hub spec **17495** (1989 French C 531 HB Z Savoie, bike 1030, source 321) is verified at **3509**, Sachs-Maillard New Success, the early road threaded rear hub. No database change was needed.

- **Bike source.** The [Savoie page, p. 9](https://www.peugeotshow.com/1989fr/1989fr_09.jpg) prints "14 vitesses à indexation AR. Série Sachs-Huret ARIS New Success". Its [specification table](https://www.peugeotshow.com/1989fr/1989fr_spec1.jpg) gives Sachs-Huret New Success hubs and a seven-speed 13×24 New Success freewheel, so the rear takes a threaded freewheel. The front-fork inset shows a low-flange hub. The rear inset shows the cluster and ARIS rear derailleur but hides the rear flange and spacing.
- **Maker range.** The c. 1989 trilingual ARIS road brochure (source **538**, scans 6–13) offers a single road threaded New Success rear: the 126 mm, 32- or 36-hole low-flange hub, with separate six- and seven-speed freewheel spacing. That is 3509. The [component notes](../../../ingest-component-catalog/references/known-catalogs/huret.md#new-success-hub-configurations--2026-11-16-review) list the other New Success rears in the database, and none fits a 1989 road bike with a freewheel: the 1996 130 mm eight-speed 11427, the 130/135 mm ATB freewheel hub 12456, and the 1994–95 cassette hubs.
- **Scope.** The photo cannot read the front hub's markings, so it does not move the 1990 start of front hub 12433. The 1987 six-speed Savoie (15096) is outside this check, because source 538 is attributed to c. 1989.

## Random bike-spec link audit — 2026-12-05, second round

The sample used MySQL `ORDER BY RAND() LIMIT 10` on live bikes with at least one non-NULL component link. The table records the draw order and the bike catalogue source ID. All 74 linked specs were checked against the same-model, same-market catalogue. Every source was read visually in this pass. Three links were corrected on user approval and are recorded [below](#road-ace-and-signature-2-corrections--applied-2026-12-05).

| Bike and catalogue source ID | Supported links | Published fitment |
| --- | --- | --- |
| **332** · 1984 De Rosa C Record, **146** | **5984→4899** and **5986→1384**, printed on the order card as `Cerchi "Ambrosio Metamorphosis"` and `Catena "Regina CX-S"`. The card prints `Gruppo Campagnolo "C-Record"`, which carries **5971→2283**, **5972→4096**, **5973→1483**, **5976→5969**, **5977→3693**, **5978→2954** and **5979→3241** at group level, as in the [earlier De Rosa review](derosa.md). The p. 4 studio photograph shows exposed-cable side-pull calipers, drilled levers and an aero seat post, supporting **5974→583**, **5975→231** and **5980→5738**. | [De Rosa order card, p. 5](https://ebykr.com/wp-content/uploads/2019/11/ebykr-1984-de-rosa-catalog-page-5.png) and the p. 4 photograph in the [same catalogue](https://ebykr.com/library/de-rosa-c1984-catalog-c-record-professional-six-day-track-order-cards/) |
| **1268** · 1983 Team Miyata, **406** | **21790→3105**, **21792→4509** and **21799→997**, each printed `Dura-Ace EX`. **21793→1210** `Dura-Ace EX UG Gold 13-22 teeth` under `Cluster`, beside a `Dura-Ace EX Freehub`. **21794→7472** `Dura-Ace UG Nickel finished`, **21795→1826** `Dura-Ace AX 52 x 42 teeth`, **21796→3973** `Dura-Ace AX (D.D.)`, **21798→5069** `MAVIC GP-4`, **21803→2878** `NITTO 55F` under the [recorded 55F decision](miyata.md) and **21804→6678** `Dura-Ace AX stem`. See the hub flag below. | [Miyata 1983, PDF p. 6, printed p. 4](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=6) |
| **1347** · 1972 Bottecchia Gran Turismo (US), **446** | **23324→4120** `CAMPAGNOLO GRAN TURISMO with derailleur - 10 speed`. **23330→3233** `CAMPAGNOLO NUOVO TIPO, large flange, quick release`. The round-hole selection stays provisional, as [already recorded](bottecchia.md). | [September US catalogue, p. 4](https://web.archive.org/web/20110522004035im_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=28006&g2_serialNumber=2) |
| **1512** · c. 1990 Pinarello Treviso Chorus, **497** | **26210→2286**, **26211→4108**, **26212→1487**, **26213→5742**, **26214→565**, **26215→220** and **26216→3700**. The text prints `GRUPPO: Campagnolo Chorus` in four languages. The photograph shows Monoplaner calipers, white-hooded levers, a short-cage rear and an aero seat post. The pedals rest on the group text alone. | `bike_specs/sources/pinarello_1990/pinarello-c1990-17pages.pdf`, PDF p. 8 |
| **491** · 1987 Raleigh Road Ace 12 (GB), **224** | **8709→3090** `Shimano 600EX Light Alloy Sealed Mechanism`, **8711→8234** `Sakae Custom Light Alloy`, **8713→972** `Shimano 600EX QR; Recessed Fitting Calipers and Hooded Alloy Levers`, **8716→1798**, **8719→3961**, **8721→5382** `ISCA Tornado Blue Nabuk Suede leather cover` and **8723→3539** `Shimano 600EX Small Flange QR Light Alloy` with a printed cassette. The single Derailleur cell, `Shimano 600 EX with SIS index system levers`, carries **8712→6149**, **8714→2481** and **8715→4471**. The FD-6207 and RD-6208 codes in the stored values are not printed. The cluster and chain were corrected. | [Raleigh UK Lightweights, p. 14](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1987_3.html), image `1987raleighcat_uk_14_lg.jpg` |
| **1045** · 1989 Peugeot P 10 SA Z Lautaret (FR), **321** | **17783→4399** `AR: ECO SP` and **17786→8765** `Chaîne SEDISPORT`. | [Peugeot France, specification sheet 3](https://www.peugeotshow.com/1989fr/1989fr_spec3.jpg) |
| **595** · 1980 Peugeot PL 8 M (NL), **250** | **10546→8125** `freewheel: Maillard Normandy 14 × 17 × 19 × 21 × 24` and **10552→844** `Mafac S, centre-pull, Dural gesmeed`. See the front derailleur, bar and pedal flags below. | [Peugeot Netherlands, p. 11](https://www.peugeotshow.com/1980nl/1980nl_11.jpg) |
| **384** · 1990 Bianchi Signature 2 (US), **168** | **6893→7577** and **6896→7577**: the brakeset cell prints `2 finger` and the derailleur cell `Hyperglide Rapidfire`, and ST-M091 is the two-finger unit. **6897→7578** `Shimano Deore XT 48/38/26T Superglide`, **6900→7566** `Shimano CN-HG90 silver`, **6901→5508** `Selle Italia Turbo`, **6902→5892**, **6903→3551** `Shimano Deore XT 32H` with a seven-speed cassette, and **6906→8384** `Ritchey Megabite Overdrive 26x2.0"`. The handlebar link was cleared. See the group-level flags below. | [Bianchi US, PDF pp. 21–22](https://www.bikecatalogs.com/download/2797?download=1#page=21) |
| **909** · 1987 Peugeot A 300A W Cosmic (FR), **311** | **15196→9498** `Pneus MICHELIN Hi-lite Road 700 x 20 C`, **15197→8131** `R.L. 6 v. 13 x 24 Hélicomatic`, **15198→8765** `chaîne SEDISPORT`, **15201→10052** `AR: SX 640`, the T version used for doubles in the [Simplex notes](../../../ingest-component-catalog/references/known-catalogs/simplex.md), and **15207→3828** `MAILLARD CX 550`. | [Peugeot France, p. 19](https://www.peugeotshow.com/1988fr/1988fr_19.jpg) |
| **512** · 1980 Raleigh Gran Sport (US), **229** | **9148→2245** `Raleigh/Sun Tour Perfect 5 Speed 14-34T`. **9156→2603** and **9157→4705** from `Raleigh/Sun Tour VGT (Rear), Raleigh/Sun Tour Compe V (Front)`. | [Raleigh US, p. 24](https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-24.jpg) |

### Links flagged for review — 2026-12-05, second round

| Bike and link at time of audit | Evidence and open question |
| --- | --- |
| 1983 Team Miyata **21800→3569** hubs | The model page gives a Dura-Ace EX Freehub and gold 13–22T sprockets. The same-edition frame chart specifies 126 mm rear over-locknut spacing, which rules out the 120 mm FH-7250 five-speed. The six-speed FH-7260 and Direction FH-7261 both fit that spacing. The live FH-7260 link remains provisional pending a view of the flange or spoke-head pattern. [Frame chart and Shimano comparison](miyata.md#team-miyata-rear-spacing-and-cassette-classification--2026-12-06). |
| 1980 Peugeot PL 8 M (NL) **10549→2583** front derailleur | The page prints `derailleur vóór: Simplex Prestige, gewicht 272 gram`. That weight is the S001 T/P Prestige rear figure recorded on **4647**. The AV 223 front on 2583 is 144 g measured. The PE 46 M page of the same catalogue prints `derailleur achter: Simplex Prestige`. The line may mislabel the rear or merge both mechanisms. The stored value omits the weight and the bike has no rear spec. Resolved 2026-12-06: the line is read as covering both mechanisms and rear spec **26895 → 4647** was added; see the [PL 8 M derailleur line](peugeot.md#1980-dutch-pl-8-m-derailleur-line--applied-2026-12-06). |
| 1980 Peugeot PL 8 M (NL) **10551→2901** bar and **10554→12956** pedals | The page prints `Atax racebocht 420 mm` and `Lyotard 136 race met reflector`. Neither Philippe nor 354 is printed, and the pedal text does not separate 136R type 1 from type 2 **3802**. The bar identification remains open. The 6 December [136R review](../../../ingest-component-catalog/references/known-catalogs/lyotard.md#136r-pedal-fitments--2026-12-06) resolved the pedal at model level. |
| 1990 Bianchi Signature 2 **6889→7579** headset, **6892→983** brakes, **6894→2501** front, **6895→4493** rear, **6898→3968** pedals and **6899→1202** cassette | The audit flagged group-level wording and overlapping model years. The [portrait read](bianchi.md#1990-signature-2-portrait-read--2026-12-05) verified the SGS rear **4493** and a front cantilever. The [Rapidfire drivetrain review](bianchi.md#1990-signature-2-rapidfire-drivetrain--2026-12-06) supports FD-M735 **2501** and CS-HG90 **1202** from the complete 1990 XT STI configuration. The front brake retained **983** on **6892**. The rear brake **26897**, headset **6889** and pedals **6898** now have [reviewed NULL links](../link-decisions.md#bianchi-signature-2-brakes-headset-and-pedals). |
| 1987 Raleigh Road Ace 12 **8718→7563** cassette, after correction | CS-6208-6 is dated 1988 only, from the 1988 Shimano listing. The 1987 fitment precedes that start. Shimano listed the FH-6208 freehub as new in August 1986. Resolved 2026-12-06: the August 1986 FH-6208-R entry lists the printed 13–21T set, and 7563 now starts in 1987; see the [Shimano notes](../../../ingest-component-catalog/references/known-catalogs/shimano.md#cs-6208-6-start-year-from-the-august-1986-fh-6208-r-listing--applied-2026-12-06). |
| 1983 Raleigh Road Ace 12 **4660→7450** chain, outside the sample | The stored value is `Shimano Uniglide, Black/Silver`, and 7450 has black and brown plates. It shared the generator key with the 1987 bike. CN-6120 **7473** is the black and satin-nickel Uniglide chain current in 1983. The 1983 table was not re-read because the archive refuses automated requests. Resolved 2026-12-06: ebykr's copy confirms the wording, CN-6200 **1407** fits it as well as 7473, and the link was cleared; see the [Road Ace chain links](#1983-and-1984-road-ace-chain-links-cleared--applied-2026-12-06). |

### Road Ace and Signature 2 corrections — applied 2026-12-05

The user approved three link changes from this round.

| Spec | Printed text | Old link | New link | Reason |
| --- | --- | --- | --- | --- |
| **8718**, 1987 Road Ace 12 | `Shimano 600EX Cassette. 13-14-15-17-19-21T, Silver` | 2218 MF-6208-6 | **7563** CS-6208-6 | The table prints a cassette, and the hubs link to the FH-6208 freehub pair 3539. 2218 is a threaded freewheel. 7563 is the six-speed 600EX cassette for FH-6208. |
| **8717**, 1987 Road Ace 12 | `Shimano Uniglide Black/Silver` | 7450 CN-UG20 | NULL | 7450 has black and brown plates. CN-6208 **7232**, narrow, and CN-6120 **7473**, standard width, both have black and silver plates. The table does not say narrow. |
| **6890**, 1990 Signature 2 | `ITM Pro` for bar and stem | 2854 ITM ITALIA-Pro (black) | NULL | The Signature 2 is a mountain bike with Deore XT and 26 × 2.0 tyres. 2854 is a road drop bar. No ITM mountain bar is recorded for 1990. |

Generator overrides now match: `shimano 600ex cassette 13 14 15 17 19 21t silver` returns 7563 for 1987, `shimano uniglide black silver` returns NULL for 1987 and keeps 7450 for the 1983 Road Ace, and `itm pro` returns NULL. The guarded update changed three rows and the replay changed none. Readback confirmed the three links and unchanged spec text. The 118-catalogue comparison covered 24,876 specs with no gained or changed mappings and the same 15 existing Huret losses. The quality report has no errors. It lists spec 8718 as a Freewheel label on a cassette and as a date conflict against 7563's 1988 start. All 14 tests pass. To reverse, restore 8718 to 2218, 8717 to 7450 and 6890 to 2854, guarded by the new values, and restore the three overrides.

### 1983 and 1984 Road Ace chain links cleared — applied 2026-12-06

The held re-read used ebykr's copy of the 1983 Racers catalogue, which serves its scans to automated requests. The [1983 table, printed p. 5](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1983-raleigh-racers-catalog-p05.webp) prints the Road Ace 12 chain as `Shimano Uniglide, Black/Silver`, as stored. The [1984 table, printed p. 5](https://ebykr.com/wp-content/uploads/2026/08/ebykr-1984-raleigh-catalog-p05-scaled.webp) prints `Shimano Uniglide, Silver/Black` for the same model. Both specs were linked to CN-UG20 **7450**, which has black roller plates and brown pin plates.

Shimano's January 1982 catalogue ([bikalog copy](https://bikalog.org/api/view/Shimano/1982/shimano-1982.pdf)) lists two Uniglide chains with black roller plates and satin nickel pin plates: `SHIMANO-600 EX UG Chain Model CN-6200` on printed p. 25 (PDF p. 27) and `SHIMANO-600 UG Chain Model CN-6120` on printed p. 30 (PDF p. 32). The same page gives CN-6110 golden pin plates and CN-UG20 brown. The 600 AX ensemble on printed pp. 17–19 and the 600 AX row of the AX system chart (PDF p. 39) include no chain, so Shimano assigns neither chain to the group fitted to both bikes. CN-6120 **7473** and CN-6200 **1407** both fit Raleigh's wording.

| Spec | Printed text | Old link | New link |
| --- | --- | --- | --- |
| **4660**, 1983 Road Ace 12, source 133 | `Shimano Uniglide, Black/Silver` | 7450 CN-UG20 | NULL |
| **6085**, 1984 Road Ace 12, source 148 | `Shimano Uniglide, Silver/Black` | 7450 CN-UG20 | NULL |

**Applied at the user's request to fix a held item.** The generator overrides `shimano uniglide black silver` (1983) and `shimano uniglide silver black` now return NULL. Before application the 118-catalogue comparison isolated these two specs beside the 15 existing Huret differences. The guarded update cleared both links and the replay changed none. Readback confirmed NULL links, unchanged text, label 37 and sources. 7450 keeps three links: the 1978 Record FFS/PPS **5956**, the 1983 Silhouette **4886** and the 1987 Brava **1297**. The comparison then covered 24,877 specs with no gained or changed mappings and the same 15 Huret losses. The quality report has zero errors and all 14 tests pass. To reverse, restore 7450 on both specs, guarded by NULL and the printed text, and restore the two overrides.

**Europa 12.** The [1983 table, printed p. 12](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1983-raleigh-racers-catalog-p12.webp) prints `Tange MA 60`, `Weinmann 500 Alloy with Extension Levers and Black Cutaway Hoods`, `Sun Tour Volante Alloy Rear Gear. Compe V Front. Alloy Ratchet Levers`, `Sun Tour Perfect 6 Speed. 14-15-17-19-21-24T` and `Sedisport Narrow`. These match the stored values behind links **4899**, **4903**, **4904**, **4905**, **4907** and **4908**, which completes the 5 December sample.

**1987 Road Ace chain.** Shimano's August 1986 catalogue, source 74, has an SIS Combination Chart on [scan 3](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1986_scan_03_main_image.jpg). Its 600EX SIS row groups SL-6208, RD-6208, FH-6208 and MF-6208 with `Chain: Shimano UG*, Sedisport*`, the asterisk marking a recommendation, and a note reserves the narrow-type CN-7400 for Dura-Ace 7-speed systems. The [January 1988 dealer catalogue](https://www.velofilie.nl/_downloads/6009f1a13354ec9f4235cda128b4f923#page=145) chart, PDF p. 145, recommends `Shimano UG or Narrow UG Chain` for every six-speed SIS group, and its chain page (printed p. 133) lists CN-6208 as the only 600EX chain. Shimano therefore named no chain model for the six-speed 600EX SIS freehub. Spec **8717** stays unlinked between CN-6208 **7232** and CN-6120 **7473**, as recorded in the [link decisions](../link-decisions.md#chains).

## Random bike-spec link audit — 2026-12-05

The read-only sample used MySQL `ORDER BY RAND() LIMIT 10` on live bikes with at least one non-NULL component link. The table records the draw order and the bike catalogue source ID. All 47 linked specs were checked against the same-model, same-market catalogue or advertisement. Nine sources were read visually in this pass. The 1983 Raleigh scan refused automated requests, so the Europa 12 was checked against the earlier hand transcription. The audit supported 40 links and flagged 7. Each pair is `bike_spec_id → component_id`.

| Bike and catalogue source ID | Supported links | Published fitment |
| --- | --- | --- |
| **1130** · 1978 Falcon Black Diamond Model 70 (GB), **351** | See brake flag below. | [Falcon range leaflet, p. 1](https://falconrestorebike.wordpress.com/wp-content/uploads/2022/02/1978-1.jpg) |
| **928** · 1987 Peugeot P 8SA W (FR), **311** | **15565→2578** Simplex SX A32 and **15566→4561** Alpha T/P, both printed in the Transmission cell. | [Peugeot France, p. 26](https://www.peugeotshow.com/1988fr/1988fr_26.jpg), the same table in the alternate archive |
| **971** · 1988 Peugeot A 300 Cosmic (FR), **319** | **16428→9498** Michelin Hilite Road, **16430→8765** Sedisport, **16432→2578** SX A32, **16433→10052** SX 640 TSP, **16440→3828** Maillard CX 550, which the [maker's CXC listing](../../../ingest-component-catalog/references/known-catalogs/maillard.md) names CXC 550. | [Peugeot France, p. 6](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1988.html), fifth image |
| **390** · 1990 Bianchi Nyala (US), **168** | **7016→11074** XCT cantilever, **7017→11072** XCT front, **7019→6305** AccuShift Plus X-Press, **7020→11076** XCT 48/38/28T, **7023→1419** AP10 black, **7028→8444** Araya MP-22 silver. | [Bianchi US, PDF pp. 21–22](https://www.bikecatalogs.com/download/2797?download=1#page=21) |
| **1195** · c. 1991 De Rosa Extra-Light TIG, **379** | **26838→560** Delta brakes, **26839→2283** braze-on C-Record front, **26840→4133** rear, **26841→1482** crankset, **26842→3694** SGR pedals. The photograph shows the triangular Delta covers and the clipless pedal body with Campagnolo script, and the text names Campagnolo. The advertisement is undated, so the rear's R010 generation rests on the archive's c. 1991 date. [Earlier visual review](derosa.md#c-1991-advertisement-component-link-review--2026-11-29). | [De Rosa advertisement](https://ebykr.com/wp-content/uploads/2019/11/ebykr-1991-de-rosa-ad.png) |
| **1060** · 1988 Raleigh Randonneur (GB), **322** | **18053→3154** Tange MTB 225, **18054→5048** Mavic M3CD hard anodised, **18055→3392** Maillard 600CX sealed, **18057→6826** Michelin Select 700 × 28C, **18062→4487** Deore SIS rear, **18063→1810** FC-M730 Biopace 48/38/28, **18065→3952** PD-T100, **18066→5295** Brooks Professional pre-softened. The Key Features text repeats the hubs, rims, tyres, chainset and pedals by name. | [Raleigh UK, printed pp. 10–11](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1988.html), `Raleigh1988-6.jpg` |
| **1181** · 1991 Colnago Master Ibex Smeraldo 91, **377** | **20030→7577** and **20036→7577** STI controls, **20031→2501** FD-M735, **20033→7578** FC-M730 family, **20034→5892** SP-M730. The text names the group as `Shimano Deore … XT-STI (Shimano Total Integration)` with cantilever brakes and prints no model codes. These rows are the only Deore XT entries for their positions in 1991. | [Colnago, scan 09](colnago.md#1991-catalogue-wide-component-link-review--2026-11-29) |
| **38** · 1974 Motobécane Nomade (US), **37** | **3674→2583** and **3675→4583**. The table prints `SIMPLEX PRESTIGE — stem shifter` in one Derailleur row. Both rows are the Prestige family entries for 1974. | [VeloBase catalogue scan, printed p. 11](https://velobase.com/Pages/Resources/CatalogScans.aspx), `1974_Motobecane_catalog.pdf` |
| **362** · 1981 Bianchi Rekord “W” Strada (US), **165** | **6582→1376** Regina Extra 50 Corsa. The table prints `Regina extra super Corsa. 1/2" x 3/32"`, the wording verified for the Rekord “M” Strada in the [2 December audit](#random-bike-spec-link-audit--2026-12-02). | [Bianchi US, PDF p. 4](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf#page=4) |
| **258** · 1983 Raleigh Europa 12 (GB), **133** | **4899→3144** Tange MA 60, **4903→8636** Weinmann 500, **4904→2603** Compe V, **4905→4708** Volante, **4907→8765** Sedisport, **4908→7813** Perfect six-speed 14–24T, the range listed for PN-6000. Checked against `1983_raleigh_spec.csv` only in this pass; verified against the printed table on [2026-12-06](#1983-and-1984-road-ace-chain-links-cleared--applied-2026-12-06). | [Raleigh UK Racers, Retrobike archive](https://www.retrobike.co.uk/archive/1983-raleigh-racers-catalogue.1133/), not read in this pass; [ebykr copy, printed p. 12](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1983-raleigh-racers-catalog-p12.webp) read 2026-12-06 |

### Links flagged for review — 2026-12-05

| Bike and link at time of audit | Evidence and open question |
| --- | --- |
| 1978 Falcon Black Diamond 70 **19283→7929** brakes | The leaflet prints `Alloy Centre Pull Brakes with dual safety Levers` and names no maker. The stored value adds Weinmann Vainqueur 999 from the 1974 and c. 1982 Falcon books and an owner's inventory. Those are other editions and an owner account, so this edition does not verify the maker. [Falcon link review](falcon.md#1978-component-link-review--applied). Resolved 2026-12-06: Falcon's 17 January 1977 price list and an undated range folder with the leaflet's panel print Weinmann centre-pull brakes on Models 70 and 71; see the [Falcon evidence](falcon.md#black-diamond-and-olympic-weinmann-centre-pull-evidence--2026-12-06). |
| 1988 Peugeot A 300 Cosmic **16429→8131** freewheel | The table prints `RL 6 V. Hélicomatic zinguées`. It names neither 600 SH nor 700 SH, and 8131 ends in 1987. This is the open Helicomatic question already in TODO. [Maillard retail evidence](../../../ingest-component-catalog/references/known-catalogs/maillard.md#post-1987-helicomatic-retail-search--2026-12-04). |
| 1990 Bianchi Nyala **7022→1216** cassette | The table prints a black 14–28T seven-speed cassette and K.K. hubs. The S7 or K7 code is the open question already in TODO. [Cassette fitment review](bianchi.md#s7--k7-cassette-record-1216-fitment-review--2026-11-29). |
| 1988 Raleigh Randonneur **18061→2496** front derailleur | The table has one `Derailleur` row, `Shimano Deore SIS Indexed`, and the text says a Deore indexed derailleur is fitted. Neither names the front mechanism, and the portrait is too small to show it. The inferred FD-MT60 link was [cleared after the UK catalogue review](raleigh.md#uk-touring-hub-and-derailleur-decisions--2026-12-06). |
| 1991 Colnago Master Ibex Smeraldo 91 **20032→4493** rear derailleur, **20035→985** brakes and **20037→3968** pedals | The group name leaves the rear cage open between RD-M735-SGS and RD-M735-SS **4494**, the cantilever open between BR-M734 and BR-M732 **983**, and the pedal open between PD-M735, PD-M730 **3967** and PD-M737 **7666**. The [December review](colnago.md#c35-gold-and-master-ibex-smeraldo-fitments--2026-12-06) cleared all three period defaults. |

Three description points came out of the reading and were left unchanged. Michelin Select **6826** lists only 20-622, while Raleigh prints 700 × 28C. Maillard 600 CX **3392** carries a sentence about the 1989 Randonneur in place of a hub description. Simplex **4583** is titled as a variant of AR 637 P/NI and serves as the Prestige family row. The audit made no changes to live data, source CSVs or matcher overrides.

**Follow-up, 2026-12-05.** The Select description now lists the three catalogue sizes ([Michelin notes](../../../ingest-component-catalog/references/known-catalogs/michelin.md#description-cleanup--2026-12-05)) and 4583 is retitled `Simplex Prestige (AR 637 P / AR 637 NI)` ([Simplex notes](../../../ingest-component-catalog/references/known-catalogs/simplex.md#description-cleanup--2026-12-05)). The 600 CX sentence stays until a maker hub source is found ([Maillard notes](../../../ingest-component-catalog/references/known-catalogs/maillard.md#description-cleanup--2026-12-05)).

## Random bike-spec link audit — 2026-12-04

The read-only sample used MySQL `ORDER BY RAND() LIMIT 10` on live bikes with at least one non-NULL component link. The table records the draw order and the bike catalogue source ID. All 59 linked specs were checked against the same-model, same-market catalogue, with maker literature used for model-code crosswalks. The audit verified 45 links and flagged 14 where the published evidence supports a family or partial fitment but leaves the database variant uncertain. Each pair is `bike_spec_id → component_id`.

| Bike and catalogue source ID | Verified links | Published fitment |
| --- | --- | --- |
| **816** · 1984 Peugeot PH 18 M (FR), **257** | See handlebar flag below. | [Peugeot France, p. 10](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1984.html) |
| **1112** · 1986 Miyata Sport 10 (US), **349** | **19109→2641** SunTour Seven front, **19111→6288** UB-10 stem, **19116→10832** MKS RT-7 pedal, **19118→8422** Araya 15 rim, **19119→959** Z-720 brakes within the Z-series row, **19125→7894** SR 7D-701 handlebar. The table distinguishes the Seven front from the New Seven rear. The Seven front is FD-1400 in [SunTour catalogue 61](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_no_61.html). | [Miyata US, PDF p. 23](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf#page=23) |
| **729** · 1988 Colnago Super Krono 26–28 Santé, **264** | **12590→6190** SL-5000, **12591→2533** FD-5000 family, **12593→1841** FC-5000, **12595→1008** BR-5000-49, **12599→8296** black engraved 3ttt Mod. 84, **12600→9481** black Ambrosio Aerodynamic tubular 26-inch front and 28-inch rear. The table shows Santé or Chorus and lists carbon discs as an alternative wheelset. [Shimano Santé brochure](https://www.disraeligears.co.uk/site/shimano_sante_-_brochure.html) · [3ttt catalogue notes](../../../ingest-component-catalog/references/known-catalogs/3ttt.md) · [Colnago rim reconciliation](colnago.md). | [Colnago, PDF p. 18](https://bikalog.org/api/view/Colnago/1988/colnago-1988.pdf#page=18) |
| **1090** · 1989 Bianchi Alante (US), **325** | **18634→7592** BR-M250, **18635→7635** FD-M250, **18636→7634** Exage Country rear family, **18637→7636** SL-M250, **18638→7638** 28/38/48T crank, **18646→8444** Araya MP-22. Shimano identifies BR-M250 in the Exage Country group before the 300LX use featured in the component title. [Shimano Exage dealer lineup, p. 12](https://www.disraeligears.co.uk/site/00_main_images/shimano_-_the_new_system_component_family_for_every_riding_style_page_12_main_image.jpg) · [Shimano catalogue notes](../../../ingest-component-catalog/references/known-catalogs/shimano.md). | [Bianchi US specifications, p. 18](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2487-2.jpg?v=1764982612) |
| **1429** · c.1984–85 Motobécane C441 (FR, loaded as 1985), **461** | **24913→1117** Weinmann AG 405, **24917→8765** Sedisport, **24918→10981** Nervar 3020 40/52, **24919→10985** Maillard RA-500. | [Course-Training, PDF p. 10](https://www.bikecatalogs.com/download/3792#page=10) |
| **359** · 1981 Bianchi Rekord 748 (US), **165** | **6526→1083** Universal 77 with lightened levers, **6529→2182** Regina Extra Oro five-speed 14–22, **6530→1382** Regina Extra 50 Oro, **6532→3750** Gipiemme Dual Sprint family, **6533→5109** Mavic Spéciale Sport 28-inch tubular. The table explicitly gives Extra Oro and 14–22 for the 748. The plain Extra 14–28 fitments on the Rekord Stradas have their own [evidence review](#bianchi-and-raleigh-guarded-corrections--applied-2026-12-02). | [Bianchi US, PDF p. 4 table and p. 3 portrait](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf#page=4) |
| **1098** · 1986 Miyata 912 (US), **349** | **18801→3090** HP-6207 sealed headset, **18802→2481** FD-6207, **18807→7232** CN-6208 silver/black, **18808→1799** FC-6207-BP Biopace 52/42, **18809→3961** PD-6207 sealed, **18811→5192** Ukai 20-A 700C, **18815→5475** Turbo Triathlon, **18816→5927** SP-K post, **18818→12923** Sakae Aerox AE stem. [Shimano New 600EX brochure](https://www.disraeligears.co.uk/site/shimano_new_600_ex_-_brochure.html) · [FD-6207 service sheet](https://si.shimano.com/en/pdfs/si/N-85A/SI-N-85A-000-00-ENG_JPN_GER_FRA.pdf) · [PD-6207 instructions](https://si.shimano.com/en/pdfs/si/N-31A/SI-N-31A-000-00-ENG.pdf) · [Sakae catalogue notes](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md). | [Miyata US, PDF p. 22 table and p. 7 portrait](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf#page=22) |
| **1279** · 1983 Miyata 90 (US), **406** | **22006→3144** Tange MA-60, **22007→2620** SunTour AR FD-2500, **22008→4723** AR-GT / aR II RD-4400, **22009→6283** LD-1000, **22013→10831** MKS 33, **22015→9543** Araya Model 5 27×1¼. The SunTour catalogue crosswalk gives the AR and aR II model codes and the LD-1000 lever. [SunTour catalogue 61](https://www.disraeligears.co.uk/site/suntour_bicycle_equipment_catalog_no_61.html). | [Miyata US, printed p. 15, PDF p. 17](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf#page=17) |
| **657** · 1982 Peugeot PH 8 M (NL), **254** | **11578→8765** Sedisport by name in the PH 8 M table. | [Peugeot Netherlands, p. 19](https://www.peugeotshow.com/1982nl/1982nl_19.jpg) |
| **1037** · 1989 Peugeot P 8 SA Z Bourgogne (FR), **321** | **17633→2578** SX A32 and **17634→4561** Alpha T/P. The latter occurs within the grouped row that includes reference 10071 T/P and 10074 T/SP. [Simplex 1989 catalogue](https://www.disraeligears.co.uk/site/simplex_-_catalogue_1989.html). | [Peugeot France, second specifications sheet](https://www.peugeotshow.com/1989fr/1989fr_spec2.jpg) |

### Links flagged for review — 2026-12-04

| Bike and link at time of audit | Evidence and open question |
| --- | --- |
| 1984 Peugeot PH 18 M **13788→8502** handlebar | The French table specifies a Helvétia pattern. ATAX/Philippe illustrates the Helvétia A303 steel and D304 range, which 8502 groups, but the Peugeot table leaves the maker open. A marked bar visible in a same-model publication or a Peugeot parts sheet would establish the maker. [ATAX/Philippe 1982](https://classicrendezvous.com/country-of-origin/france/french-parts/atax-philippe/atax-1982-catelog/). |
| 1986 Miyata Sport 10 **19113→7813** and 1983 Miyata 90 **22010** freewheels (cleared 2026-12-04) | The Sport 10 specifies SunTour Perfect six-speed 14–28. The 90 prints PT6S at the same range. Univega prints PT-6000 at 14–28 and 14–32, while Miyata's 1987 foldout prints PT-6000 and PN-6000 for different bikes with the same finish and 14–30 range. The four PT-coded links to the PN-6000/PS-6000 row were cleared on 2026-12-04 because SunTour No. 61 uses PT for separate models and prints no PT-6000. The exact Sport 10 code remains open. [Miyata freewheel comparison](miyata.md#pt6s-and-pt-6000-freewheel-evidence--2026-12-04). |
| 1988 Colnago Super Krono Santé **12596→447** brake levers | The group name establishes Santé. Shimano offered the standard BL-5001 in 447 and the short-reach BL-5002 in 7216. The shared catalogue image does not resolve blade reach or show the code. The exact link was cleared in the [Colnago follow-up](colnago.md#1988-super-krono-santé-brake-lever-evidence--2026-12-04). [Shimano August 1988, pp. 7–8](https://ebykr.com/library/shimano-complete-line-catalog-1988/). |
| c.1984–85 Motobécane C441 **24922→3387** hubs | Hélicosport is printed in the combined hubs field. The dealer parts material supports 3387 as a 36-hole quick-release rear, while the bike table gives neither the drilling nor the front model. Verify those details before applying a positional split to the C441. See the [four-model hub pilot](motobecane.md#front-and-rear-hub-pilot--2026-12-01). **2026-12-04 check:** the [PDF p. 5 portrait](https://www.bikecatalogs.com/download/3792#page=5) (150 ppi scan) neither resolves the rear drilling nor shows a front hub marking. Its insets cover the saddle, seat post and fork, and the table names no front model. Unresolved. |
| 1981 Bianchi Rekord 748 **6525→6404** stem, **6527→2299** front and **6528→4125** rear derailleur | `T.T.T. Rekord` with sizes leaves the stem revision open. The Campagnolo Nuovo Record group specification leaves the front band and rear generation open. The portrait does not show a band or rear rivet and spring details clearly enough to distinguish the narrow-band front or v3 rear. The [6 December review](bianchi.md#professional-and-rekord-748-component-review--2026-12-06) cleared these three provisional links. [Campagnolo Olympic 1982, PDF p. 11](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf#page=11) · [Campagnolo catalogue 17a, PDF p. 9](https://www.campyonly.com/history/catalogs/catalog_17a.pdf#page=9). |
| 1986 Miyata 912 rear derailleur/shifters **18803/18804** and cluster/hubs **18806/18813** | The December 6 review cleared all four links. The catalogue specifies the group and gearing. The published photo leaves the indexing version and rear mount unresolved. [Catalogue review and previous IDs](miyata.md#new-600ex-drivetrain-fitments-6-december-2026). |
| 1983 Miyata 90 **22017→8873** brake levers | Miyata specifies hooded 164 and the photo suggests an auxiliary blade. Bridgestone's captioned 164 photo shows an unhooded assembly with an extension, while Dia-Compe specifies a hooded, drilled 161G main lever plus a 166 extension for 164G. The blade face or a code is still needed to verify the precise fitment. [Miyata lever comparison](miyata.md#90-brake-lever-164-and-164g-evidence--2026-12-04). |
| 1982 Peugeot PH 8 M **11585→12956** pedals | The 6 December [136R review](../../../ingest-component-catalog/references/known-catalogs/lyotard.md#136r-pedal-fitments--2026-12-06) resolved this link. The model page identifies the 136 with reflectors. |

The Sport 10 specifications document Araya 15 in 27×1¼. That size was missing from component 8422 at the time of the audit and was added in a [verified description update](../../../ingest-component-catalog/references/known-catalogs/araya.md#araya-15-27-inch-fitment--2026-12-04). The Alante documents early BR-M250 use as Exage Country, supported by Shimano's own lineup and recorded in a [verified description update](../../../ingest-component-catalog/references/known-catalogs/shimano.md#br-m250-exage-country-description--2026-12-04). The audit made no changes to live data, source CSVs or matcher overrides.

## Rigida / AVA rim fitment audit — 2026-12-03, two corrections applied

Scope: every bike spec linked to a Rigida or AVA row or naming either brand, 109 specs in all. The 4 Raleigh AVA values are stems. The linked rim specs use six rows: Rigida 1320 27-inch **9894**, 1320 700C **9895**, AL 1521 **5154**, AL 1622 **5155**, Jade **12914** and AVA Saphir **4939**. Every generator override for these values was checked.

- **1320 wheel size.** Rows 9894 and 9895 differ only in wheel size, so each linked 1320 spec was paired with its own catalogue's tyre cell. Motobécane 1978–84 links to 9894 carry 27-inch tyres: 27×1-1/4, 27×7/8 or 27×1. Falcon 1986 x6, Motobécane 1979 Grand Record and Le Champion, 1980 Grand Record, 1982–83 Grand Record, 1985 C150/C150 DA, 1986 C153S/C352E and Peugeot 1986–87 PH 501/PH 10 LE link to 9895 with 700C tyres. All are supported.
- **1985 C221, spec 24972, unlinked (user decision).** Table p. 10 and the portrait caption, p. 6, `Jante en alliage léger RIGIDA 13x20 œilletée et pneu MICHELIN ÉLAN`, give no wheel size, while C150/C150 DA print `700C HP 22`. The spec was changed from 9895 to NULL, consistent with the existing 1981 Grand Record hold, spec 24200 with `Clement Gentlemen` tyres. The override now has a scoped null for C221.
- **1989 EC185 Mirage 8, spec 26138, linked (user decision).** The Programm 89 sheet prints `Laufräder: RIGIDA-Felgen 13/20 700c, INOX-Speichen, vorn und hinten ATOM-Naben` ([sheet](https://www.rennrad-news.de/forum/attachments/843314/)). **9895** was extended from a 1987 end to 1989 on this dated fitment, keeping source 312, and the spec was linked through a scoped `rigida 13 20 700c` override.
- **AL 1521/1622.** The 1985 Motobécane Mirage `Rigida 27 inch alloy (15/21)`, 1986 Raleigh Technium 480 `Rigida 1521` and 1987 Peugeot P8 `Rigida 1521` link to 5154. The 1986 Peugeot P 8/P 18 C `Rigida 1622, alloy, 27 x 1 1/4"` link to 5155. All print the model code and are supported.
- **Kalkhoff Jade/Saphir.** Specs 806/840/857 `Rigida Jade` → 12914 and 772/789 `Rigida Saphir` → 4939 keep their [recorded evidence](kalkhoff.md#1981-catalogue-wide-component-link-review--applied). The crosswalk rests on the industrial-archive account of Rigida's 1965 control of AVA's maker and on AVA-marked Jade specimens. No period document naming both brands for one model was found. AVA Jade retail listings describe a 700C tubular, 28 or 32 holes, 750 g, which agrees with Kalkhoff's tubular use. That is specimen and retail evidence, not a component source. Brügelmann 1981 pp. 11–13 list only Mavic and Fiamme tubular rims beside three Rigida clinchers, so it does not list Jade or Saphir.
- **Unchanged holds.** Bare or size- and model-less values remain unlinked, including `Rigida 700C`, `Rigida alloy`, `Rigida Dural` and `Rigida chrome-plated`. The 1986 KC152/KC152D Mirage II specs print `Rigida 13/20 alloy` with generic `Hochdruck-Pneus` and no size. Peugeot `Rigida or Mavic` alternatives, Chrolux variants without a dated row, SHC 500 and CTX 10 have no matching row.

Validation: one component and two specs changed on the first load, and replay affected zero rows. Before the load, the generator comparison showed only the EC185 gain and the C221 loss. After it, the comparison returned to baseline: zero gained or changed and the 15 pre-existing Huret losses. The quality report found zero errors and 1,977 review findings, with no new date conflict. The Rigida near-pair report found zero pairs and all 14 test suites passed. To reverse, restore 9895's 1987 end, return 26138 to NULL and 24972 to 9895 with guards on their current links, and restore the two override entries.

## Shimano Altus derailleur fitment audit — 2026-12-03, no changes

Scope: every front or rear derailleur spec linked to one of the 19 Altus derailleur rows, naming Altus, or using an Altus model code (`AT10`–`AT20`, `CT10`–`CT92`, `EF-100/110`, `DH-100/110`). Twelve specs qualify. The `AT-50` hits are cantilever brakes and levers, outside derailleur scope. Each value was checked visually against its source scan.

| Specs | Bike | Printed text | Link | Result |
|---|---|---|---|---|
| 1560 / 1561 | 1993 Bianchi Europa, source 47, PDF p. 22 | `Shimano AT10 SIS` | 7721 FD-AT10/AT11 / 7720 RD-AT10, Altus A10 | Supported by the model code. Both rows cover the cage and clamp variants that the text leaves open. |
| 1713 / 1714 | 1993 Bianchi Nyala, PDF p. 26 | `Shimano CT10 Dual SIS Rapidfire Plus` | 7732 FD-CT10 / 7731 RD-CT10, Altus C10 | Supported by the model code. |
| 1730 / 1731 | 1993 Bianchi Ocelot, PDF p. 26 | `Shimano CT20 SIS Thumb shifter` | 7739 FD-CT20 / 7738 RD-CT20-GS, Altus C20 | Supported by the model code. |
| 23776 / 23777 | 1979 Motobécane Grand Sprint, source 455, p. 14 table and p. 9 portrait | `Front and Rear SHIMANO 'Altus LT'` | 2485 EF-110/FD-AT12 / 4477 DH-110/RD-AT12, Altus-LT | Supported by the named model. |
| 23965 / 23966 | 1980 Motobécane Grand Sprint, source 456, PDF p. 7 table | `SHIMANO ALTUS LT front and rear, downtube shifters` | 2485 / 4477 | Supported by the named model. |
| 23652 / 23653 | 1979 Motobécane Nomade Sprint, source 455, p. 3 portrait and p. 13 table | Portrait `Shimano "ALTUS ST/RS" with stem shifters`. The table reads `Front: SHIMANO ALTUS ST/RS`, then a malformed `Rear: stem shifters`. | NULL / NULL | **User decision 2026-12-03: keep both unlinked.** |

Nomade Sprint reasoning: Altus-ST has a front, EF-100 2484, and a rear, DH-100 4476. Shimano-RS DH-500/510, 4443, is a rear only. `ST/RS` could name an Altus-ST front with an RS rear, or two alternative rears with the front unnamed. The main photo shows a short-cage rear too small to distinguish DH-100 from DH-500, and the crank close-up crops off the front derailleur. Disraeli Gears' RS12 page describes RS as a Skylark-derived steel rear with the Centeron lever on the outer plate. A legible close-up showing that body, or the Altus-ST body, would reopen the rear decision. The existing scoped null overrides already encode this hold. No other bike spec lists Altus derailleurs by code without the Altus name. The audit made no CSV, live-spec, link or generator changes.

## Random bike-spec link audit — 2026-12-03

This was a read-only draw from live bikes with at least one non-NULL `bike_spec.component_id`. The bikes sampled on 2026-12-02 were excluded. The draw took 10 bike IDs with MySQL `RAND(20261203)` and audited all 48 links on them. The audit verified 36 links and flagged 12. The 1979 PKN 10 brake link 2683 → 825 is counted as verified at family level, with the caveat given below. Three read-only agents checked the bike catalogue pages and the maker evidence. Two of their claims were spot-checked against the live rows and the Peugeot notes. The bike catalogue supplies the fitment evidence in every case. The table keeps the draw order and uses `bike_spec_id → component_id`.

| Bike | Verified links and evidence | Bike catalogue |
| --- | --- | --- |
| **1435** · c.1985 Motobécane BC121 (FR) | **25019→2379** Huret Club, **25020→12928** Driver at model level, **25023→10984** Nervar 2010. The table prints HURET CLUB, HURET DRIVER and NERVAR 2010 40-52 dents. The p. 9 caption reads `Ensemble pédalier NERVAR 2010 … chromé mat`. The maker evidence is the Huret New 82 sheet 6, the Club 1000-01/1001-01 listing, and the Motobécane tariff 7177 p. 211 Driver entry. [Huret New 82, sheet 6](https://www.disraeligears.co.uk/site/00_main_images/huret_-_new_82_scan_6_main_image.jpg) · [Tariff 7177 p. 211](https://motobecane.s3.eu-west-1.amazonaws.com/document/telechargement/tg1982.pdf#page=213). 10984 starts in 1985 and the catalogue is only dated c.1984–85, so a confirmed 1984 date would conflict. | [Specs PDF p. 10, portrait p. 9](https://www.bikecatalogs.com/download/3792) |
| **1387** · 1981 Motobécane Mirage (US) | **24089→8796** Eco front, under the set convention, **24090→4399** Eco rear, **24097→6834** Elan. The table prints HURET ECO, DOWN-TUBE SHIFTERS and MICHELIN ELAN 27 x 1. The p. 4 inset shows an Eco-type rear. The front in the photo is too small to identify. Sources: [Huret c.1980 English catalogue](http://cyclespeugeot.web.fc2.com/reminiscence/huret1980s.html) · [Michelin trade papers](https://www.icenicam.org.uk/library/Michelin/). | [Specs PDF p. 15, portrait p. 4](https://www.bikecatalogs.com/download/3788) |
| **191** · 1979 Peugeot PKN 10 | **2674→6834** Elan, **2677→2577** SX A22, **2678→4621** SX410 T. The TSP is a hanger option on the same row. **2683→825** Mafac Compétition centre-pull is supported at family level. Its "later version" holds by date only, because early 827 is an undefined 1970-only row. The PKN 10 text reads "Même modèle que PK 10 mais … Michelin Elan". Other sources: the [Simplex 1979 parts book](https://www.disraeligears.co.uk/site/simplex_derailleurs_-_pieces_detachees_1979.html) and [Mafac c.1976](https://ebykr.com/library/mafac-1976-catalog-brakes-accessories/). | Calameo `0000524380ae4a7030dbf`, p. 4 ([peugeot.md](peugeot.md)) |
| **898** · 1986 Peugeot U.S. Express | **14978→2542** FD-Z202, **14979→4544** RD-Z501 family, **14980→7164** SL-MT50. The cell reads "Shimano Z-501 rear, Z-202 front, MT-50 thumb shifters". The 2542 title's `-HS` suffix is a velobase leftover that Shimano does not print. That is a title question, not a fitment gap. Sources: [Shimano January 1986, scan 18](https://www.disraeligears.co.uk/site/00_main_images/complete_line_of_shimano_system_components_january_1986_scan_18_main_image.jpg) · [Shimano June 1984 p. 59](https://www.disraeligears.co.uk/site/00_main_images/shimano_bicycle_system_components_1984_page_59_main_image.jpg). | [US table](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1986.html) |
| **922** · Peugeot PE 15T W 'Cassis' (FR, loaded as 1987) | **15448→8765** Sedisport, **15450→2578** SX A32, **15456→8636** Weinmann 500 side-pull. The row prints `SEDISPORT`, `SIMPLEX AV: SX A32` and `WEINMANN 500 à tirage latéral`. Sources: [Simplex 1984](https://www.disraeligears.co.uk/site/simplex_-_loisirs_detente_1984.html) and [1989](https://www.disraeligears.co.uk/site/simplex_-_catalogue_1989.html), and [Weinmann October 1981](https://labibleduvelocataloguesweinmann.blogspot.com/p/weinmann-1981.html). | [PeugeotShow 1988fr p. 20](https://www.peugeotshow.com/1988fr/1988fr_20.jpg) |
| **680** · 1983 Peugeot PSVN 10 (NL) | **11816→5087** Module E, **11818→6830** BIB TS-20, **11820→1877** Stronglight 103 45×52T. The page prints Module-E with grey satin finish. The row describes a polished finish, but that is a description question, not a different row. Sources: [Mavic c.1980 p. 2](https://www.disraeligears.co.uk/site/mavic_-_catalogue_1980.html) · [Stronglight No. 27](https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1984.html). | [1983nl p. 18](https://www.peugeotshow.com/1983nl/1983nl_18.jpg) |
| **507** · 1980 Raleigh Superbe (US) | **9045→6694** RS-1000, **9047→1988** CW-1000 42/52T 170 mm, **9049→7820** UC-6000, **9052→8262** RH-1000 small flange QR, **9055→5933** SP-1000 fluted 27.0, **9056→2645** FD-1500. FD-1500 was the only Superbe road front until Superbe Pro FD-2000 appeared in No. 59, October 1981. The p. 24 table names each part. [SunTour April 1979, printed pp. 7–9 and 19](http://cyclespeugeot.web.fc2.com/catalog/suntour79/9.jpg). | [Raleigh 1980 US p. 24](https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-24.jpg) |
| **803** · 1982 Peugeot PH 15 (NL) | **13635→4617** SX810 T, the only 810 "T", printed `halflichtgewicht Simplex 810T`, and **13638→8636** Weinmann 500 forged dural. Source: [Simplex September 1981](https://www.disraeligears.co.uk/site/simplex_-_derailleurs_specialites_1981.html). | [1982nl p. 20](https://www.peugeotshow.com/1982nl/1982nl_20.jpg) |
| **52** · 1975 Motobécane Grand Record (US) | **3930→2895** Philippe Professionnel 351 at model level. **3932→7929** Weinmann 999 QR. **3933→2297** 1052/1, the only front row covering 1975. **3934→4125** Nuovo Record v3, by period. **3938→3665** Atom 700. **3984→6752** Clement Elvezia; 9903 starts in 1976. The table prints each name and the p. 11 inset is captioned Campagnolo Nuovo Record. Spec 3929 was moved to the flagged links below. Sources: [Stronglight No. 22](https://labibleduvelocataloguesstronlight.blogspot.com/p/stronlight-1974.html) · [Campagnolo 17a](https://www.campyonly.com/history/catalogs/catalog_17a.pdf) · [Clement 1977](http://cyclespeugeot.web.fc2.com/reminiscence/clement1977.html). | [VeloBase PDF p. 15, portrait p. 11](https://velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf). The scan prints no year. |
| **1327** · 1978 Motobécane Mirage (US) | **23022→7929** Weinmann Vainqueur 999 QR. **23024→2603** Compe V 5-hole: the scan 05 photo shows a front cage with five graduated holes. The spec scan reads `SUN TOUR 'Compe V' VGT`. Source: [SunTour '76](https://www.disraeligears.co.uk/site/suntour_76_products.html). | [Specs scan 12](https://live.staticflickr.com/65535/50040395532_79869f1eaa_k.jpg) · [caption scan 05](https://www.flickr.com/photos/stronglight/50039590638/) |

### Links flagged for review — 2026-12-03

| Bike and link at time of audit | Finding and next check |
| --- | --- |
| Cassis **15447→8131** and PSVN 10 **11819→8131** freewheels | This is the same gap as Comete 15740. The pages print only "Hélicomatic" or "Maillard Helicomatic". The six-speed Helicomatic came as both 600 SH 8131 and 700 SH 8132, and the ratios do not distinguish them. The PSVN 10 is a race bike with a 13–21T cluster, which makes 700 SH at least as plausible. If the Cassis edition is really 1988, it also falls after 8131's 1987 end. Seek a Peugeot parts or price list, or a legible body or sprocket-code view. |
| PSVN 10 **11817→3389** hubs | The Dutch catalogue gives `Maillard Competition naven` and identifies the rear mounting system through the Helicomatic freewheel entry. The 1984 Dutch edition repeats the system. The previous target represents a red-label front specimen and the front marking remains unreadable. **Unlinked 2026-12-05** with the original wording retained. [December 5 evidence and validation](peugeot.md#psvn-10-hub-and-ph-15-front-derailleur-evidence--2026-12-05). |
| PH 15 **13634→2583** front | The 1982 Dutch sheet gives `VOOR: Simplex Prestige` with an 810T rear. Evian's service table shows shared hardware between AV.223 and SA02. The link to the unranged Prestige record is provisional pending a model-keyed parts sheet or readable front model code. [December 5 evidence](peugeot.md#psvn-10-hub-and-ph-15-front-derailleur-evidence--2026-12-05). |
| PKN 10 **2673→3389** hubs | The page prints `Normandy dural petits flasques à blocage rapide`, with no Luxe, Competition or label colour. 8136 and 8137 are candidates, and the 1976 decision already refuses to infer label colour from the family name. |
| PKN 10 **2681→2897** handlebar | The 1979 page prints only `Guidon course. Cintre dural`. The stored `Atax Franco Italia 352 course, dural` and its link were carried over from the 1978, 1980 NL and 1982 editions. That renaming is recorded in [peugeot.md](peugeot.md). Seek a 1979 source naming the bar on this model. |
| Superbe **9057→4760** rear | In 1980 SunTour sold both RD-2100 Superbe and RD-3100 Superbe Pro, and both bodies are lettered SUPERBE. Raleigh's "Superbe" calipers on the same bike were Superbe Pro, the only SunTour calipers then, so the plain name does not rule out Pro parts. The [2026-12-04 review](raleigh.md#1980-superbe-rear-derailleur-evidence--2026-12-04) found no catalogue, advert or test that resolves it, and the two rears share the same published capacity. **Unlinked 2026-12-04.** |
| Superbe **9048→2240** freewheel | The table prints `Ultra 6 13-24T`. NW-6500 New Winner is the only 13T-top Ultra-6 freewheel in April 1979, but row 8260, US-6000 Winner Ultra-6, also starts at 13T. The 1980 dealer drawing identifies a New Winner body. 8260 was restored to its maker-verified 1978 availability on 2026-12-04, and the exact Raleigh fitment remains provisional. [Dealer catalogue comparison](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#winner-ultra-6-dealer-listings--2026-12-04). **Unlinked 2026-12-06.** [Applied correction](#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06). |
| Grand Record 1975 **3929→3125** headset | The table gives the Competition name. The side view on printed p. 9 cannot establish the octagonal locknut. The link is kept on period maker evidence, since Stronglight catalogue no. 22 (c. 1974) lists only the octagonal V4. [December 4 headset decision](motobecane.md#grand-record-stronglight-competition-headset--2026-12-04). |
| Grand Record 1975 **3935→2044** freewheel | The page prints `ATOM 14-26`. The target claims five speeds and silver cogs, but the p. 11 inset cluster looks dark; 2043 is the black-cog version. The 2026-10-08 pass already recorded nothing in the text to choose on. |
| Grand Record 1975 **3942 → NULL** saddle | Cleared the Team Professional link (5303). The portrait leaves rivet size unresolved, so the spec retains the printed Brooks Professional name. [Grand Record rivet comparison](motobecane.md#1975-grand-record-brooks-professional-rivets) |
| Mirage 1978 **23025→4705** rear | The page prints `VGT`. The target claims RD-1500, version 2. The [Mirage cage comparison](motobecane.md#1978-mirage-vgt-pulley-cage-comparison--2026-12-04) documents the 4902’s triangular opening and the RD-1500’s solid rib. The catalogue photograph resolves only the lower guard shared by both. The reported VC stamp on a flat-cage specimen also weakens the original year-based assignment. **Unlinked 2026-12-04** with the other four 1978 VGT rears (no maker-dated V-GT row for 1978). |
| Mirage 1978 **23026 → 7796** shifters | Corrected from 6263 to the 1978 LD-1300 record. The Mirage photograph shows the black-capped PUB-10, and SunTour’s catalogue supplies the model-year order number. [Mirage lever comparison](motobecane.md#1978-mirage-pub-10-stem-shifters--2026-12-04) |

**December 5 follow-up applied on approval.** Cleared the links for the 1975 Grand Record freewheel, the three 1979 Peugeot PK/PKN hub specs and the PKN 10 handlebar. Restored `Course, dural` on the handlebar. The guarded update affected five rows and zero on replay. Live readback verified all five values, links and sources, with one spec per affected label on each bike. The generator comparison across 118 catalogues and 24,870 specs reproduced the 15 baseline differences. The integrity report found zero errors and all 14 test suites passed. [Grand Record evidence and restoration](motobecane.md#1975-grand-record-atom-freewheel-finish--2026-12-05) · [Peugeot evidence and restoration](peugeot.md#1979-pk-10-and-pkn-equipment-comparison--2026-12-05).

## Random bike-spec link audit — 2026-12-02

Read-only draw from live bikes with at least one non-NULL `bike_spec.component_id`. Drew 10 distinct bike IDs using MySQL `RAND(641879493)` and audited all 64 links on those bikes. The table preserves the draw order and uses `bike_spec_id → component_id`. Verified links are supported at the model or family level represented by their target. Maker component catalogues cross-reference model designations and distinguish variants. The bicycle catalogue supplies fitment evidence in every case. The audit verified 47 links and flagged 17, including two that apply only to the 10-speed build of a shared 5/10-speed bike record. The recorded spec and component IDs reconcile one-to-one with the live sample.

| Bike | Verified links and evidence | Bike catalogue |
| --- | --- | --- |
| **1022** · 1989 Peugeot Europe Express (NL) | **17359→7227** HP-M730 headset, **17356→2499** FD-M730 family, **17357→4491** six-speed RD-M730 family, **17355→1810** FC-M730 28/38/48T Biopace triple, **17363→3967** PD-M730 pedal. The table names XT by position and specifies an 18-speed build. The portrait shows the parallelogram-shaped, toothed pedal cage. Shimano's six-speed XT listing identifies both derailleur families, and the complete-line parts pages identify the XT headset, Biopace crank and PD-M730 pedal. [Shimano August 1988, Deore XT spread](https://ebykr.com/library/shimano-complete-line-catalog-1988/). | [Portrait p. 24](https://www.peugeotshow.com/1989nl/1989nl_24.jpg) · [Specifications pp. 30](https://www.peugeotshow.com/1989nl/1989nl_30.jpg), [31](https://www.peugeotshow.com/1989nl/1989nl_31.jpg) |
| **50** · 1975 Motobécane Grand Touring (US) | **3903→6263** SunTour 3080 PUB-10, **3892→7929** Weinmann 999 centre-pull QR family, **3893→4704** SunTour 4902 V-GT Luxe, **3896→9562** Takagi Tourney guarded 40/52T alloy cotterless double, **3897→3662** Atom 440 with reflectors. The table names the stem-mount Power shifter, brake, rear derailleur, guarded double and pedal. The portrait has a labelled V-GT Luxe close-up and shows the alloy ring guard. SunTour's 1975 range identifies the stem-mounted twin Power lever and the 4902. Miyata's period table independently prints the Takagi name for the matching 40/52T Tourney configuration. [SunTour '75 Products](https://www.disraeligears.co.uk/site/suntour_75_products.html) · [Miyata DX-T specification](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1974%20Miyata%20Catalog.pdf#page=3). | [Portrait, printed p. 7](https://www.velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=9) · [Specifications, PDF p. 15](https://www.velobase.com/CatalogScans/Motobecane/1975_Motobecane_catalog.pdf#page=15) |
| **262** · 1983 Raleigh Wisp 5 & 10 (UK) | **4988→4399** Huret Eco rear family. The derailleur cell names Eco gear for the shared model, and the two chainset descriptions establish the 5- and 10-speed versions. Huret's period catalogue identifies the plain Eco rear family. [Huret September 1983, p. 13](https://www.disraeligears.co.uk/site/00_main_images/huret_derailleurs_-_speedometers_1983_scan_13_main_image.jpg). | [Racers, p. 15](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf#page=15) |
| **361** · 1981 Bianchi Rekord “M” Strada (US) | **6565→1376** Regina Extra 50 Corsa chain. Bianchi specifies Regina Extra Super Corsa in 1/2 × 3/32 inch. Regina's race-service case names Supercorsa type 50 and the later C-78 catalogue calls the standard chain 50 Corsa. [Regina catalogue, pp. 2 and 6](https://ebykr.com/library/regina-extra-catalog-about-1975/) · [C-78 notes](../../../ingest-component-catalog/references/known-catalogs/regina.md). | [Specifications, PDF p. 4](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf#page=4) |
| **937** · 1987 Peugeot Comete (US) | **15747→8508** Atax PSC 90, **15748→1129** Weinmann 570, **15742→10981** Nervar 3020, **15741→8765** silver Sedisport, **15749→3828** Maillard CXC 550, **15739→6826** Michelin Select 700×20C. The page names all six and prints the Maillard pedal as CX 550. The Maillard pedal brochure gives its full model designation. [Maillard CXC brochure, 500/550 page](https://i.servimg.com/u/f61/20/03/68/88/cxc110.jpg). | [US brochure p. 9](https://www.bikeboompeugeot.com/Brochures%20USA/Peugeot%201987%20USA%20Brochure/Peugeot%201987%20USA%20Brochure%20Page%209.jpg) |
| **1499** · 1985 Pinarello Triathalon Victory (GITA) | **26048→235** Victory brake levers, **26043→2318** Victory front family, **26044→4168** short-cage Victory rear, **26045→1516** Victory 0355 crank, **26056→2194** Regina Oro six-speed, **26049→3720** Victory 405/000 pedals, **26046→5764** Victory/Triomphe seatpost family. The spec panel names Victory Pantograph and Regina Oro six-speed. The portrait shows the compact rear cage, fluted seatpost and matching Victory hardware. Campagnolo lists the common crank and pedals for Corsa and Leisure and illustrates the short Corsa rear next to the long Leisure rear. [Campagnolo 18 bis, printed pp. 10, 12, 18, 20–21 and 50](https://ebykr.com/library/campagnolo-catalogue-18-bis/). | [GITA portrait, PDF p. 14](https://bikalog.org/api/view/Pinarello/1985/pinarello-1985.pdf#page=14) · [Specifications, PDF p. 15](https://bikalog.org/api/view/Pinarello/1985/pinarello-1985.pdf#page=15) |
| **800** · 1982 Peugeot PX 18 MC (NL) | **13585→2586** Simplex SA12, **13586→4617** Simplex SX810T, **13583→8765** Sedisport Delta, **13582→8125** five-speed Maillard Normandy. The model caption names both derailleur codes, the chain and treatment, and the Normandy 14–17–19–21–24T sequence. The merged Sedisport row covers the named chain. [Sedisport identity review](../../../ingest-component-catalog/references/known-catalogs/sedis.md). | [NL brochure p. 6](https://www.peugeotshow.com/1982nl/1982nl_06.jpg) |
| **1525** · c.1991 MBK C227 Mirage | **26418→1007** BR-A550 brake family, **26427→2531** FD-A550 family, **26428→4532** RD-A550 family, **26419→1838** FC-A550 Biopace 42/52T, **26420→3977** PD-A550 pedals, **26422→3579** HB-A550-F/FH-A550 QR hub pair. MBK specifies RX100 in each of the six corresponding cells along with side-pull brakes, SIS derailleurs, Biopace rings, toe clips and QR hubs. Shimano's RX100 page cross-references the A550 families and hub pair. [Shimano 1991, p. 40](https://www.disraeligears.co.uk/site/shimano_bicycle_system_component_-_91_page_40.html). | [Course brochure, back-cover table, C227 column](https://i.servimg.com/u/f19/16/02/76/63/catalo21.png) |
| **260** · 1983 Raleigh Medale 5 & 10 Mens (UK) | **4947→4399** Huret Eco rear family. The catalogue calls out Huret Eco gear and specifies a five-speed cluster for the men's model in both builds. The portrait shows a rear derailleur and the period Huret plain Eco listing supplies the family code. [Huret September 1983, p. 13](https://www.disraeligears.co.uk/site/00_main_images/huret_derailleurs_-_speedometers_1983_scan_13_main_image.jpg). | [Racers, portrait and specifications p. 12](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf#page=12) |
| **87** · 1987 Bianchi Brava (US) | **1282→3083** HP-1050 headset, **1285→7888** SR CTD handlebar, **1291→6130** SL-1050 shifter family, **1284→953** BR-1050 brake family, **1289→2462** FD-1050 family, **1290→4449** RD-1050, **1287→1778** FC-1050 with 52/42T Biopace, **1297→7450** CN-UG20 Uniglide II, **1288→3953** PD-1050, **1292→5497** Mundialita, **1298→11359** IRC Triathlon. The table names New 105 by position, gives the Biopace rings, and prints SR CTD, Shimano UG-2, Mundialita and IRC Triathlon 20C. Shimano's New 105 range supplies the 1050 model crosswalk and the 1982 book identifies UG-II as CN-UG20. [Shimano August 1986, New 105](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_august_1986.html) · [Shimano 1982, printed p. 30](https://ebykr.com/library/shimano-catalog-1982/). | [US equipment table, PDF pp. 14](https://velobase.com/CatalogScans/1987Bianchi.pdf#page=14), [15](https://velobase.com/CatalogScans/1987Bianchi.pdf#page=15) |

### Links flagged for review

| Bike and link at time of audit | Finding and next check |
| --- | --- |
| Europe Express **17352→3550** hubs | The QR XT entry covers both wheels and its target is HB-M730 front only. Shimano pairs it with FH-M730 for the standard six-speed set, but the Peugeot cluster entry gives a different tooth sequence from the stock set in the Shimano book. Retain the front evidence for a position-specific mapping and establish the original rear attachment before assigning a rear code. **2026-12-04 check:** the NL p. 24 portrait and its cluster inset (image 24 on the [source page](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1989.html)) show a six-sprocket cluster behind a derailleur guard and spoke protector, but no lockring or hub body. The table's 14-17-20-24-28-32 sequence fits both an FH-M730 Uniglide cassette (12–16T top, 13–32T) and the threaded MF-Z012's 1989 sprocket ranges, so it does not identify the attachment. Unresolved. |
| Grand Touring **4001→5204** rims | Weinmann H.P., knurled sides and 27×1¼ inch are printed. Seek the rim number, width or dimpled spoke bed to distinguish 210 H.P. from the period 256 Alesa H.P. candidate. [Weinmann US catalogue](https://labibleduvelocataloguesweinmann.blogspot.com/p/weinmann-1975.html). **Resolved 2026-12-06:** the Weinmann catalogue's p. 11 prints `Knurled sides` on the `210 H. P.` entry only and names the other rim `256 Alesa H. P.`; the link and the matching Grand Jubilé link 4003 stand. See the [rim wording comparison](motobecane.md#1975-grand-touring-and-grand-jubilé-weinmann-hp-rims--2026-12-06). |
| Wisp **4987→8796** and Medale **4946→8796** front derailleurs | Both shared bike records include single-chainring five-speed versions. Scope the front spec to the 10-speed versions. Raleigh names the Eco group, and Huret also lists both the spring push-plate CPSC front represented by 8796 and a regular Club/Eco front. Verify the push-plate construction before choosing the exact front row. [Huret Eco/Club comparison](../../../ingest-component-catalog/references/known-catalogs/huret.md). |
| Rekord “M” Strada **6564→8171** freewheel | **Ratio conflict.** Bianchi prints Regina Extra five-speed 14–28T. Regina's catalogue p. 5 lists a separate close-ratio Scalare body and its 13–17T example. Target 8171 represents the documented 13–17T and 13–19T Scalare combinations. The standard five-speed arrangement allows the required endpoints on the maker sprocket chart. Standard Corsa 2174 is a candidate, with a 1970–78 range and no 14–28T example in its description. Check 1981-era standard Extra versus Extra BX evidence before repointing. The earlier exact 14–28T generator key recreated 8171. [Regina, p. 5](https://ebykr.com/library/regina-extra-catalog-about-1975/). |
| Comete **15743/15744** derailleurs, **15740** freewheel and **15750** saddle | **Unlinked 2026-12-06.** The US page prints Rival for both derailleurs, six-speed Maillard Helicomatic for the cluster and Mondia Italia for the saddle. The silhouette cannot distinguish the Rival generations, 600 SH from 700 SH or identify saddle branding. [Applied catalogue comparison](peugeot.md#1987-us-comete-catalogue-comparison--2026-12-06). |
| Triathalon Victory **26047→590** brakes | The GITA sheet identifies the Victory group and the portrait shows its side-pulls. Campagnolo 18 bis pp. 46 and 50 list 415/001 and 415/102 as normal and Allen-bolt sets. The portrait does not show the mounting nuts. Verify the mounting or use a supported Victory-family target. |
| Triathalon Victory **26051→6404** stem | Pinarello names the pantographed Record and the portrait shows the engraving. The view does not settle the clamp and expander details distinguishing silver AR and AR84. Review a coded list or clearer cockpit view for the exact target. [3ttt product sheets](https://www.scribd.com/document/1065289415/3ttt-Catalog-1986). |
| PX 18 MC **13589→2901** handlebar | P. 6 gives a lightweight 420 mm Atax bend and its portrait shows the cockpit without a model marking. The existing named-fitment override expands the name to Philippe Franco Belge 354. A matching 420 mm width and a race-bend description in a sister edition do not establish that code. Check an explicit 354 marking or a same-model catalogue cross-reference. [Peugeot named-fitment decisions](peugeot.md#generic-linked-wording--named-or-unlinked-applied-2026-11-30). |
| PX 18 MC **13593→12956** pedals, **13580→3391** hubs | P. 6 and the Lyotard export catalogue support the 136R pedal family. The pedal photograph does not settle type 1 versus 3802, type 2. The hub text establishes Normandy Dural high flange and QR. The front hub image does not resolve the cut-outs well enough to choose the oblong-flange 3391 over the less specific Normandy 8138 candidate. The 6 December [136R review](../../../ingest-component-catalog/references/known-catalogs/lyotard.md#136r-pedal-fitments--2026-12-06) resolved the pedal link. Seek a closer hub flange view. [Lyotard export catalogue](https://forum.tontonvelo.com/download/file.php?id=143859) · [Maillard hub catalogue notes](../../../ingest-component-catalog/references/known-catalogs/maillard.md). |
| C227 Mirage **26421→7567** cassette | The back-cover table only specifies seven speeds and 13–23T. Shimano prints that combination for its RX100 CS-HG70, but the hub takes UG/HG and the bike catalogue omits a cluster maker or code. The earlier [MBK provisional mapping](motobecane.md#sixteen-provisional-links-applied) supplied the CS-HG70 wording now in the spec. Verify the cassette and original text before treating the code as confirmed. **Unlinked 2026-12-06** with the three comparable MBK cassettes. [Applied corrections](#catalogue-wording-for-the-superbe-krono-and-mbk-clusters--applied-2026-12-06). |
| Brava **1286→8234** stem, **1294→3524** hubs | SR Custom is printed without the CT code or a clear view of the clamp. The stem family remains provisional. The hub line and N105 silver 14–24T cluster entry identify Shimano 105, but both conventional HB-1050-R and FH-1050-6 are documented with HB-1050-F. The combined hub link claims the conventional rear. Seek rear attachment evidence and retain the confirmed front identity for any split. **2026-12-04 check:** the US table (PDF p. 15) prints `Hubset and spokes: Shimano N105, Asahi stainless` and `Freewheel and chain: Shimano N105 silver 14-24T, Shimano UG-2`. That column header is shared by Regina freewheels and other clusters, so it does not establish a threaded rear. The PDF p. 9 portrait is embedded at 100 ppi and does not resolve the rear hub. Unresolved. **2026-12-06:** hubs resolved in favour of the conventional rear; Shimano listed the 1987-season FH-1050 cassette in black with no 14–24T standard set. See the [Brava rear hub note](bianchi.md#1987-brava-rear-hub-attachment--verified-2026-12-06). [Sakae Custom comparison](../../../ingest-component-catalog/references/known-catalogs/sakae-ringyo.md#cts-road-and-cos-350-follow-up--2026-11-28) · [Bianchi's parallel 600 hub case](bianchi.md#limited-and-squadra-600-hubfreewheel-ambiguity--review-2026-11-27). |

### Six exact fitments reviewed on 2026-12-06

The live database and generator preserve the catalogue wording for these four bikes with all six exact component links cleared. The earlier audit rows record the links at the time of sampling.

| Catalogue and specs | Display and link decision |
| --- | --- |
| [1980 Dutch Peugeot PL 8 M, p. 11](https://www.peugeotshow.com/1980nl/1980nl_11.jpg), 10551, and [1982 Dutch Peugeot PX 18 MC, p. 6](https://www.peugeotshow.com/1982nl/1982nl_06.jpg), 13589 | Restore the CSV wording `Atax race bend, 420 mm` from `Atax Philippe Franco Belge 354 race bend, 420 mm` and clear 2901. Both catalogue descriptions identify the maker and width. The specific 354 attribution came from a sister edition. |
| 1982 PX 18 MC, hubs 13580, same page | Keep `Maillard Normandy dural high flange, quick release` and clear 3391. The portrait does not distinguish the oblong holes on 3391. A second large-flange QR record, 8138, describes a specific 600 g pair. |
| [1985 GITA Pinarello Triathalon Victory, pp. 14–15](https://ebykr.com/library/pinarello-1985-gita-catalog-sheets/), brakes 26047 and stem 26051 | Keep `Campagnolo Victory` and `TTT Record Pantograph`. Clear 590 (415/102 Allen-bolt mounting) and 6404 (AR). The specifications and portrait establish neither mounting nut nor the Record stem’s clamp and expander. The catalogue explicitly names Mod. 84 for the Treviso models on pp. 11 and 13. |
| [1987 Bianchi Brava US equipment table, p. 15](https://velobase.com/CatalogScans/1987Bianchi.pdf#page=15), stem 1286 | Keep `SR Custom` and clear 8234. The table omits the CT code and the portrait does not show the under-lock clamp needed to verify it. |

The approved transaction updated six live specs. Readback confirmed the text above and six NULL links. Replaying the transaction affected zero rows. Comparison of all 25,261 specs across 120 loaded catalogues reproduced exactly the 14 pre-existing discrepancies. All 14 tests passed.

### Catalogue wording for the Superbe, Krono and MBK clusters — applied 2026-12-06

Re-read the original specification pages and cleared six provisional model links. The available pages give enough information to preserve the specs as text.

| Bike and spec | Previous linked component | Catalogue evidence and live value |
| --- | --- | --- |
| 1980 Raleigh US Superbe **9048**, source **229** | **2240** NW-6500 | Printed p. 24 gives `Sun Tour Ultra 6 13-24T`. A period dealer specifies New Winner in this range, and the earlier US-6000 **8260** also accepts these endpoints. The Raleigh table gives no body code. Preserve the value with a scoped NULL override. [Raleigh p. 24](https://theheadbadge.com/wp-content/uploads/Raleigh-1980-US-24.jpg) · [Dealer comparison](../../../ingest-component-catalog/references/known-catalogs/cross-catalog-notes.md#winner-ultra-6-dealer-listings--2026-12-04). |
| 1993 Bianchi US Krono / Chorus **1460**, source **47** | **5976** Chorus graphite friction shifters | PDF pp. 12–13 show the downtube lever on the bike and print `Campagnolo Chorus 8-speed` and `Downtube shift levers` in the combined drivetrain field. The photo leaves the pivot markings and indexing mechanism unresolved. The 1993 Campagnolo parts list includes a separate SL-01 SFR friction assembly, without a cross-reference to the Bianchi build. Preserve `Campagnolo Chorus 8-speed Downtube shift levers` with a scoped NULL override. [Bianchi USA PDF, p. 13](https://cdn.shopify.com/s/files/1/0786/6705/5385/files/1993_Bianchi_catalog_-_USA.pdf?v=1751937419#page=13) · [Campagnolo 1993 parts catalogue](https://ebykr.com/library/campagnolo-spare-parts-catalog-1993/). |
| c. 1991 MBK C207/C207D Trainer **26389/26405** and C227 Mirage/C387 Mirage Pro **26421/26437**, source **498** | **1195** CS-HG50 on the Trainers and **7567** CS-HG70 on the two Mirages | The back cover gives the same seven-speed 13–23T cell in all three model columns. Shimano groups and hub descriptions make both previous IDs plausible for their respective builds. The table gives no cassette brand or code. Restored `7-speed 13-23T` on all four specs and retained the Cassette label and `Roue libre` raw label. The maintained CSV already contains the original wording. [MBK back-cover specification table](https://i.servimg.com/u/f19/16/02/76/63/catalo21.png). |

The guarded update changed six existing rows and replay changed zero. Readback confirmed the six NULL links, original IDs and provenance, and one row per affected bike and label. The generator comparison over 118 loaded catalogues and 24,877 specs returned the baseline's 15 unrelated Huret findings and zero other mismatches. The quality report returned zero errors and cleared the Krono linked-date finding. All 14 test suites passed.

For restoration, check that each row still has the values above and a NULL link before restoring the previous ID. The old MBK values were `Shimano CS-HG50 7-speed 13-23T` on 26389/26405 and `Shimano CS-HG70 7-speed 13-23T` on 26421/26437. Restore the prior scoped generator decisions only if qualified bike-specific evidence identifies the model.

### Bianchi and Raleigh guarded corrections — applied 2026-12-02

| Bikes and live spec IDs | Before | Applied |
| --- | --- | --- |
| 1981 Bianchi Sprint/81 **6547** (bike 360), Rekord “M” Strada **6564** (361) and Rekord “W” Strada **6581** (362) | Freewheel label 36 and raw label `Freewheel`, `Regina Extra 14-28, 5-speed` → Scalare **8171**, source **165** | `Regina Extra 14-28, 5-speed`, component link NULL. |
| 1983 Raleigh Medale 5 & 10 Mens **4946** (bike 260) and Wisp 5 & 10 **4987** (262) | Front derailleur label 16 and raw label `Front Derailleur`, `Huret Eco` → **8796**, source **133** | `Huret Eco (10-speed only)`, component link NULL. |

**Bianchi.** The 1981 US specification table prints the same plain Regina Extra five-speed 14–28T for the Sprint/81 and both Rekord Stradas. The Super Turismo separately names Oro. Regina's p. 5 shows a dedicated body for the close-ratio Scalare and the standard five-speed arrangement permits 14–28T. Raleigh's US parts book catalogues a standard Regina Extra 14–28T as stock 190102, which keeps Corsa **2174** a candidate. The live 2174 record covers 1970–78 and lists four other combinations. Specimen listings attributed to 1981 suggest Corsa and Extra BX overlapped. Bianchi gives the range without the intermediate sprockets or a body identifier. Leave the exact replacement open and keep the source wording. [Bianchi specifications, PDF p. 4](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf#page=4) · [Regina catalogue, printed p. 5](https://ebykr.com/library/regina-extra-catalog-about-1975/) · [Raleigh US Parts and Accessories, H-18](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=111) · [Corsa specimen](https://www.velosaloon.com/products/regina-cosa-5-speed-freewheel-with-14-28-teeth-and-english-thread-from-1981) · [Extra-BX specimen](https://www.velosaloon.com/products/nos-regina-extra-bx-5-speed-freewheel-with-14-26-teeth-and-french-thread-from-1981) · [Extra-BX range examples](https://velobase.com/Pages/ViewComponent.aspx?ID=b2a410fd-0bcd-48d2-993d-e946f7c2568b).

**Raleigh.** The Medale and Wisp equipment tables name Huret Eco gear and give a 52/42T double for the 10-speed build and a single ring for the five-speed build. The front spec can carry that scope without splitting each bike record. The Raleigh scans leave the distinguishing front push-plate construction open. The Huret records for the spring push-plate front **8796** and regular Club/Eco **2379** remain candidates. The shared rear spec on each bike continues to use the Eco family link. [Raleigh Racers, printed pp. 12 and 15](https://ebykr.com/library/raleigh-1983-racers-catalog/) · [Huret Eco and Club evidence](../../../ingest-component-catalog/references/known-catalogs/huret.md).

**Applied with user approval.** The guarded UPDATE checked spec and bike IDs, title, year, brand, label, raw label, source, former value and former link. It also checked for conflicting spec values on each bike. It affected five rows and affected zero on replay. The generator blocks the 14–28T Scalare override and qualifies the Raleigh front text on the two named 1983 models. When checking for duplicates, the generator recognizes both the original and qualified Raleigh wording. To restore, guard against the applied values and NULL links, reinstate the old values and IDs in the table, and reverse the generator changes.

Live readback confirmed the five expected values and NULL links, the spec and bike sources, the unchanged Raleigh rear links **4947/4988→4399**, and one row per affected bike and label. The patched generator agreed with all five updated rows. Its comparison across 118 loaded catalogues and 24,866 specs reproduced the 15 existing unrelated differences, with zero gains, target changes, missing rows or ambiguous rows. All 14 test files passed.

**Raleigh advertising follow-up, 2026-12-04.** Raleigh’s *Number One* advert of 29 October 1983 names the Wisp and confirms that it was sold with five or ten speeds. The indexed page text does not identify the front derailleur. The photograph was recovered and inspected in the December 6 review below. The 13 August 1983 trade list confirms the catalogue page and dealer price for the 10-speed Wisp and Medale, with no component list. Live readback confirmed **4946 / 4987** still read `Huret Eco (10-speed only)` with NULL links. [Number One advert](https://www.worldradiohistory.com/UK/Number-One/1983/No1-1983-10-29-OCR.pdf#page=27) · [Raleigh trade price list](https://ebykr.com/library/raleigh-1983-trade-price-list-august/).

**Raleigh front-mechanism search, 2026-12-05.** An independently hosted copy of the [1983 racers catalogue, PDF pp. 12 and 15](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf#page=12), repeats Huret Eco without a front model code; it does not distinguish 8796 from 2379. A [10-speed Wisp sale listing](https://www.undergroundbicycles.co.uk/bicycles/raleigh-wisp-blue) and a [1983 Medale sale listing](https://www.bikebarnworkshop.co.uk/product-page/1983-raleigh-medale-randonneur) are possible specimen leads, but neither listing establishes an original, identifiable front mechanism. A separately documented [Wisp](https://2manybikesblog.wordpress.com/2015/12/13/raleigh-wisp/) is a 1985 five-speed with one chainring and cannot identify the 1983 ten-speed front. These leads do not meet the published fitment evidence rule; retain the existing NULL links and seek a coded parts list or identifiable period close-up.

**Advert and catalogue photographs, 2026-12-06.** The complete 29 October 1983 *Number One* spread shows the flat-bar Estelle on PDF p. 27 and the drop-bar Wisp on p. 28. The Wisp has a single chainring and a bare seat tube above it. Raleigh advertised both gear counts, but photographed the five-speed. The Wisp portrait in *Racers* p. 13 also shows the single ring. The men's Medale on p. 12 has a front mechanism, but its small side view leaves the inner push plate indistinct. The ten-speed front specs **4946/4987** therefore retain their existing wording and NULL links. A coded ten-speed parts list or a published ten-speed photograph showing the plate would distinguish the two Huret variants. [Archived advert, PDF pp. 27–28](https://web.archive.org/web/20240205141751id_/https://www.worldradiohistory.com/UK/Number-One/1983/No1-1983-10-29-OCR.pdf#page=27) · [Raleigh Racers, pp. 12–13](https://www.jordan-maynard.org/wp-content/uploads/2019/09/Raleigh-catalogue-1983-Racers-V-CC-Library.pdf#page=12).

Bianchi's US brochure shows the Rekord M on PDF p. 2 and the Sprint/81 and Rekord W on p. 3. All three are whole-bike portraits. The caption ties the W's basic equipment to the M's. The drivetrain detail below the W belongs to the top model, identified by its Super Record derailleur. None of the three portraits shows a readable freewheel code or the body detail needed to distinguish standard Extra/Corsa from Extra BX. Keep **6547/6564/6581** at the Regina Extra five-speed 14–28T identification printed on p. 4. A model-specific build list or identifiable freewheel body in a published fitment view would justify reopening. [Bianchi US brochure, PDF pp. 2–4](https://bikalog.org/api/view/Bianchi/1981/bianchi-1981.pdf#page=2).

Live readback confirmed all five catalogue values and NULL links under sources 133 and 165. The generator agreed with all 565 specs across the two catalogues, with zero missing or ambiguous records.

## Brake reach linking review — 2026-11-27

At the start of this review the database mixed reach-specific brake rows with combined family rows. [Shimano service instructions](https://si.shimano.com/en/pdfs/si/P-28/SI-P-28-000-00-ENG.pdf) distinguish BR-1050-49 and BR-1050-57; DB 953/954 were separate before the merge below. DB 966 combines BR-6400-49 and -57. [Campagnolo 1982 catalogue p. 36](https://www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf) distinguishes 2040 52 mm from 2040/1 47 mm, and 4061 52 mm from 4061/1 47 mm. The codes signify different calipers, not interchangeable names; an uncoded group name alone does not choose between them.

Examples of the original mixed decisions: Raleigh Professional Mk V 8055/9026 explicitly says short reach and originally linked 575, whereas 1981 Professional 9339 lacks reach but also originally linked 575; all now link to combined post-CPSC family 572. Raleigh Triathlon 12 spec 8690 explicitly names Shimano type 57 and originally linked 954; other BR-1050 links to 953/954 omitted reach, including 1987 Peugeot US Galaxie 15729 (code BR-1050 without suffix) and 1988 Raleigh Quadra 17952 (Shimano 105). Those BR-1050 rows are now merged as described below. 1986 Peugeot 14512/14548 give BR-6207 without a reach suffix; they link 970, now the combined BR-6207 family after the subsequent 2026-11-27 merge. Earlier link decisions leave 1986 Miyata New 600 EX unlinked because both BR-6207 and BR-6208 are plausible; the reach merge does not resolve that model ambiguity. Check each bike catalogue for further evidence before altering other links.

Recommended rule for discussion: link a specific reach when the catalogue, part code or sufficiently distinctive fitment evidence identifies it; otherwise link a clearly labelled model-family record covering both reaches if one exists, or leave unlinked until a family record or evidence is available. Preserve distinct short/long component rows. Using wheel size or racing geometry alone is an inference, not a conclusive reach measurement. No database or generator changes made in this preliminary review. Decide whether family rows are desired before designing their relationships and checking the broader affected inventory.

**2026-11-27 user direction:** identify combined records and split reach variants for consistency. Live inventory found Shimano 972 BR-6208, 966 BR-6400, 1001 BR-A250, 1000 BR-A350, 7211 BR-A450, 7571 BR-A500, 1007 BR-A550 and 7552 BR-Z575/Z645, plus SunTour 8041 BA-BE00-S/N. The first seven Shimano families have 40 linked bike specs in total; 7571, 7552 and 8041 have none. The 1990 Shimano Tourney 1015 also combines BR-TC10/TC30 and two reaches, but the available record doesn't establish which reach belongs to which code; hold pending maker evidence. A reach range such as 47–57 mm in one caliper is its adjustment range, not two variants.

**Subsequent user decision:** combine short- and long-reach versions within the same brake model and generation. The earlier split proposal is withdrawn; the already-combined records above remain appropriate. Record the reach-specific codes and dimensions in the family description, and preserve any explicit bike-spec reach wording. Do not combine merely similar codes or different generations without evidence.

**First merge applied 2026-11-27:** Shimano BR-1050-49 953 and BR-1050-57 954 → survivor 953 `Shimano BR-1050, 105`, retaining both reach ranges and the 49-type weight qualification. Source 74 and [Shimano's instructions](https://si.shimano.com/en/pdfs/si/P-28/SI-P-28-000-00-ENG.pdf) support the family; both records had 1986–89 dates. Repointed four 954 bike links to 953, preserving Raleigh Triathlon 12 spec 8690's explicit type-57 wording, and linked previously NULL 1986 Motobécane C153S Jubilé Sport spec 25210 to the family. Updated generator overrides and added a test for specified and unspecified reach. Readback showed 15 links to 953 and no 954 row; replay affected zero rows. The 118-catalogue comparison retained only the 15 unrelated pre-existing Huret losses; the link-decision test passed and the Shimano parenthetical duplicate report found no candidates. Earlier split SQL was discarded.

Restoration: survivor 953 previously `Shimano BR-1050-49, 105 (short 49 type)`, description `Shimano BR-1050-49, 105 (short 49 type), Japan. SLR side-pull, thrust bearing, Teflon pivot washer, spring sleeve, one-piece low-profile shoe, light alloy, 39-49mm, 335g (F and R) (Aug 1986, new). 326 / 328g measured.`, search `Shimano BR-1050-49 105`, source 74. Retired 954 had title `Shimano BR-1050-57, 105 (long 57 type)`, description `Shimano BR-1050-57, 105 (long 57 type), Japan. SLR side-pull, thrust bearing, Teflon pivot washer, spring sleeve, one-piece low-profile shoe, light alloy, 47-57mm; use with BL-1050 / BL-1051 and SLR outer cable (Aug 1986, new).`, search `Shimano BR-1050-57 105`, source 74, UUID `662D6C01-095B-4AC5-9EA6-F0FAA35F923C`, brand 51/category 3/group 42 and years 1986–89. Restore 954 and repoint specs 8690/17952/17970/18114, set 25210 back to NULL, restore 953 fields and corresponding overrides if superseded.

## Bike source scope — user decision 2026-11-19

Do not ingest bikes from distributor or retailer catalogues or mixed-brand buyer’s guides. These sources remain usable for component evidence. The user removed the La Bicicletta May 1984 racing-bike buyer’s guide from the worklist under this rule. Manufacturer bike catalogues hosted by archives such as Bikalog remain in scope.

## Freewheel identification policy — 2026-10-28

The user declined maker-plus-speed-count defaults such as Maillard 5-speed
1979-82 -> 8125 because they guess the model. Leave tooth-range-only, brand-only
and unresolved either/or specs unlinked until evidence identifies a model.

## Nuovo Record rear-derailleur ranges (corrected 2026-09-27)

While reading this catalog the DB's own dating for the 1020/A rows came up:
v3 1970-1981, v4 1982-1984, v5 1985-1987. The ranges set during the 1983
Bianchi work (v3 to 1973, v4 1974-77, v5 from 1978) contradicted that and
had moved Motobecane 1974/75 to v4 and Bianchi 1983/84 to v5. Ranges now
follow the DB dates; a one-off UPDATE moved 12 rows back (Motobecane → v3,
Bianchi 1983/84 → v4). Lesson: when ranging an override, read the DB rows'
year_from/year_to first rather than reasoning from memory.

## Label normalization (done 2026-09-27)

The ten catalogs had minted 49 labels, ~15 of them wording variants. Merged
to 29 canonical labels with one global display order:

- `LABEL_ALIASES` in the generator maps header variants to canonical labels
  at read time (Frame/Frame Type/Frame Details → Frame Material; Brakeset →
  Brakes; Chains/Chain Type → Chain; Cranksets → Crankset; Freewheels/Gear
  Cluster → Freewheel; Saddles → Saddle; Seat Posts → Seatpost; Stems →
  Stem; Tires/Tire Configuration → Tyres; Wheel Rims & Spokes/Wheels →
  Rims; Shifters/Levers → Shifters; Extras No Charge/Included Accessories/
  Standard Equipment/Miscellaneous → Extras; Haken → Toe Clips). CSVs were
  not edited; `bike_spec.raw_label` keeps the original header.
- `LABEL_ORDER` sets `sort_order` (frame → drivetrain → contact points →
  wheels → extras); the generator now emits an UPDATE so existing labels
  realign on any run.
- One-off SQL repointed 247 bike_spec rows and deleted the 18 emptied label
  rows. Cassette stays distinct from Freewheel; "Other Features" (1940
  Bianchi frame notes) is not Extras; "Groupset / Components" (1984) kept.
- Side effect: two values now sit under mapped categories and link —
  1975 Motobecane "REGINA ORO 13-21" (Gear Cluster → Freewheel, existing
  override) and 1983 Bianchi Professional "Suntour" shifters → the brand-level
  SunTour shifter row.

All ten catalogs in bike_specs/ are loaded. Next catalogs will most likely
need: their own year ranges on the Campagnolo/Shimano group overrides, and
the label normalization above.

## Bare-brand exact-match bug and one wrong override (fixed 2026-09-29)

A user noticed a 1979 Peugeot's rear derailleur spec showed as an "1920
Simplex" — clearly wrong. Root cause: `matchComponent`'s exact-title-match
branch ran *before* the "single-word title is a brand-only catch-all"
substring guard, so a bare CSV value like `"Simplex"` (catalog names only
the brand, no model) would exact-match any `component_detail` row also
titled exactly `"Simplex"` — including bare-brand placeholder rows with a
bogus specific year, with zero year filtering (year ranges are only
honored inside `COMPONENT_OVERRIDES`/`resolveOverride`).

Same audit found one more real instance and one look-alike that turned out
to be a different bug entirely:

- **Simplex, Rear Derailleurs** (component_id 4549, wrongly dated
  1920-1920): 7 rows, all 1979 Peugeot. Added `'simplex': null` to
  `COMPONENT_OVERRIDES.Rear Derailleurs`; one-off `UPDATE` set those 7
  `bike_spec.component_id` back to NULL (run and discarded, not kept in
  the repo — the fix that matters is the override).
- **Shimano, Chains** (component_id 1403, wrongly dated 1980-1980): 2 rows,
  1987 Bianchi. Added `shimano: null` to `COMPONENT_OVERRIDES.Chains`, same
  one-off unlink.
- **Nisi, Rims** (component_id 5123, wrongly dated 1980-1980) — NOT the
  same bug. This was a deliberate `'nisi ava sprint alloy'` override that
  just pointed at the wrong one of two identically-titled bare "Nisi" rows;
  5124 (dated 1970-1980, covers the 1973 Raleighs that use this value) was
  sitting unused. Retargeted the override to 5124; one-off `UPDATE`
  repointed the 2 already-loaded rows.

Broader finding, acted on 2026-09-30: 397 `component_detail` rows across the
whole DB were bare single-word (brand-only, no model) titles; only 7 were
linked to any `bike_spec` row (Maillard/Freewheels, Iris/Chains,
Renold/Chains, AVA/Rims, Simplex/Freewheels, SunTour/Shifters, Nisi/Rims —
checked and fine on years at the time). The other 390 were unused
velobase-crawl artifacts, some carrying the same "bogus specific year"
shape as the bugs above, sitting dormant until some future catalogue's
bare-brand value happened to exact-match one.

Deleted (one-off, run and discarded, not kept in the repo): the 390 unused
rows, plus a knock-on check on the 119 `component_brand` rows that then had
zero `component_detail` rows left (e.g. Acme, Aironi, SelleRoyal — distinct
from brands like Agrati or Astros that also had a bare row but kept other
real components, which were left untouched). Those 119 brands' scaffolding
was cleaned up too: 2 `component_group` rows scoped to them (verified zero
surviving component links first) and 129 `category_brand` rows. Verified
before running: zero `bike_spec` references on the 390, and none of their
ids appeared in `COMPONENT_OVERRIDES` (`scripts/generate-bike-update-sql.js`).

The 7 linked rows turned out, on a second look, to be the same bare-brand
mismatch as the Simplex/Shimano fixes above — the earlier audit only
checked years, not whether the link made sense at all. Each of the 29
`bike_spec` rows pointing at them carries a generic `value_text` (a chain
pitch, a freewheel gear-count range, or just the bare brand name again,
e.g. "Iris 1/2 x 3/32", "Maillard 14-15-17-19-21-24", "Suntour") with no
matching specific model row elsewhere in the DB to relink to instead — so
unlinked (`component_id` -> NULL, `value_text`/`raw_label` untouched) and
deleted the 7 rows themselves (one-off, not kept in the repo). None of
these 7 brands (AVA, Iris, Maillard, Nisi, Renold, Simplex, SunTour) lost
their brand row — each still has other real component_detail rows. No new
`COMPONENT_OVERRIDES` entries were needed: the current substring guard in
`matchComponent` already stops a single-word title from matching inside a
multi-word value, and the one bare-value case (a catalog literally saying
just "Suntour") now correctly resolves to "ambiguous, no match" against
SunTour's ~65 real model rows instead of the wrong bare placeholder.

Related cleanup, same day: 6 more `component_detail` rows were a brand plus
"unknown"/"(unknown)" with no real model attested — Falco Unknown
(Brakes), GIOS Unknown (Pedals), OMAS unknown freewheel hubs with ti axle
(Hubs), Altenburger unknown (Rims), Bianchi (unknown) (Hubs), SunTour
(unknown) (Front Derailleurs). None had `bike_spec` references or appeared
in `COMPONENT_OVERRIDES`, so deleted outright (one-off, not kept in the
repo). Falco, GIOS, and the *component*-brand Bianchi (distinct from the
`bike_brand` Bianchi used for actual bikes — separate table, separate id
space) had zero other `component_detail` rows once these were gone, so
purged those 3 `component_brand` rows and their 7 `category_brand` rows
too; no `component_group` rows were scoped to them. OMAS, Altenburger, and
SunTour kept their brand rows since each has plenty of other real
components.

Full-DB sweep, same day: checked for referential orphans across
component_detail/component_group/category_brand/component_brand/bike/
bike_spec/data_source - none found (every FK-shaped reference resolves).
Two things did turn up:

- **26 exact-duplicate `component_detail` rows** (25 groups - 24 pairs and
  one triple - identical on brand_id/category_id/title/year_from/year_to/
  description, both/all from the velobase crawl crawled twice): deleted
  the redundant copy of each, keeping whichever side already carried any
  `bike_spec` link or `COMPONENT_OVERRIDES` reference (Union 486 id 1427,
  Sturmey Archer id 3593, Shimano CN-7401 Dura-Ace chain id 1414, Mavic
  MA 40 id 5077) or a set `group_id` (Stronglight 107 Pista id 1916) where
  that differed between the two. One-off, not kept in the repo.
- **One junk `component_group` row**, id 248, titled literally "do not
  know", scoped to Campagnolo, zero `component_detail` rows in it -
  deleted.

`data_source` id 50 (Le Cycle magazine no. 58 Maillard ad, see below) had
zero rows pointing at its `source_ref` at the time - not a stray row, just
a citation whose 4 affected rows (2112, 2113, 2114, 2120) still carried the
generic velobase-crawl `source_ref=1` rather than this ad. Backfilled: all
4 repointed to `source_ref=50`, since this ad is what actually set/corrected
their current years, not the crawl.

Separately: the "Other/Unknown" brand (id 561) had one Tyres component,
Cyclepro Discovery (6840) - zero `bike_spec` references, not in
`COMPONENT_OVERRIDES`, deleted along with the `category_brand` row linking
that brand to Tyres. Initially left the brand in place (still had a
Saddles entry, Bualto B17, 5437) - then removed that too on request, same
checks (zero `bike_spec` references, no override), which left the brand
with zero components; purged the brand (561) itself and its remaining
Saddles `category_brand` row. No `component_group` rows were scoped to
it. "Other/Unknown" no longer exists anywhere in the DB.

Found via a user spot-check on Assos/Bottom Brackets: a brand doesn't need
to be fully orphaned (the earlier 119-brand sweep's bar) to leave
scaffolding behind - a brand that *partially* survived (some categories
still have real components) can still have a `category_brand` row for a
category whose only entry was a bare/unknown placeholder deleted earlier.
`index.js`'s `/brandsbycategory` uses `category_brand` to populate the
app's per-category brand picker, so a dangling row shows a brand with
nothing to actually select. Swept the whole table for this: 116
`category_brand` rows across ~90 brands had zero `component_detail` rows
for that brand+category combo (Assos/Bottom Brackets, Assos/Cranksets,
Assos/Pedals among them) - deleted all of them. Ran ad hoc, not kept in
the repo.

## Generic "Shimano 600" / "600 SIS" / "Tourney" links (fixed 2026-10-02)

- Found while ingesting the Shimano 1977/1978 component catalogues: bare
  values had substring-matched 1970s rows. 1981 Kalkhoff Amateur 05 S,
  Touring 05 S, Touring 55 S "Shimano 600" rear derailleur (bike_spec
  833/884/901) and 1987 Bianchi Limited/Squadra "Shimano 600 SIS" rear
  (1250/1270) -> 4461, a velobase "Shimano 600" that is really the
  1975-78 DC-200; 1987 Limited/Squadra "600 SIS" shifters (1251/1271) ->
  6138 bare "Shimano 600" (1970-80); 1987 Strada "Shimano Tourney" rear
  (1390) -> 4539 DB-300 (1975-76).
- Fixed with a one-off UPDATE (the back-fill never overwrites a link) and
  matching overrides: 1981 Kalkhoff rear -> no link (RD-6100 600 vs
  RD-6200 600EX and cage length are undecidable from the catalogue);
  1987 "600 SIS" rear -> 4471 RD-6208 600EX (SIS), front (1249/1269,
  previously unlinked) -> 2481 FD-6207 600EX, shifters -> no link (no
  clear SIS lever row); Strada Tourney rear -> no link (only 1970s Tourney
  rows exist). Overrides: Rear Derailleurs 'shimano 600' [to 1978 ->
  4462 DC-200, from 1979 -> null], 'shimano 600 sis' 4471, 'shimano
  tourney' null; Front Derailleurs 'shimano 600' [to 1978 -> 7435 EC-600,
  from 1979 -> null] (needed because the component pass retitled EC-600
  "Shimano EC-600, Shimano-600", which the matcher would otherwise hit
  for 1981 Kalkhoff), 'shimano 600 sis' 2481; Shifters 'shimano 600 sis'
  null.
- **Matcher fix:** resolveOverride returned undefined for a ranged entry
  with no matching year, so it fell through to the substring matcher,
  contrary to the COMPONENT_OVERRIDES comment ("no matching range means
  no link"). It now returns null. Regenerating all 15 catalogues before
  and after gave identical links, so nothing else changed.
- Regression check also showed about 40 pre-existing generator/DB
  differences (Super Record brakes 582 vs 583, C Record / Veloce /
  Record Pista resolving to nothing, rims/chains/freewheels that would
  gain links on reload), caused by earlier component retitles and
  inserts. These don't affect the DB unless a catalogue is reloaded;
  left for a separate pass.

## Stale bare-brand overrides nulled — 2026-10-02

- Regenerating 1979 Peugeot, 1973 Raleigh / Zeus and 1975 Falcon showed 28
  "new" links. All pointed at bare-brand rows deleted on 2026-09-30
  (f9b86f2): 2110 Maillard, 1369 Iris, 1393 Renold, 2225 Simplex, 4937 AVA,
  5124 Nisi. Their overrides were never removed, so any back-fill would have
  written dangling component_ids. Not loaded; the 11 override entries now
  map to `null` (do not link). Link counts after regeneration match the DB:
  Peugeot 83, Raleigh 43, Zeus 29, Falcon 17. No other override points at
  a missing row.


## Re-link sweep across all loaded catalogues (2026-10-05)

Regenerated all 14 loaded CSVs and diffed each generated link against the
DB's (bike, label, value) -> component_id. Linked specs 878 -> 894 of 2,790;
afterwards generator and DB agree exactly (0 differences). No spec rows
inserted.

- **Regressions from component-side renames/merges** (DB kept the right
  link, but a fresh reload would lose it): the "Campagnolo <part no>,
  <name>" retitles put a part number between brand and model, so bare
  values no longer substring-match. Overrides added: Brakes 'campagnolo
  veloce' -> 587, Headsets 'campagnolo veloce' -> 2970, Rear Derailleurs
  'campagnolo c record' -> 4096 (1987 Bianchi). Headsets 'campagnolo record
  pista' became ambiguous when 7024 A0D0P (1987-91) was added; now ranged
  (to 1985 -> 2966 1040, from 1987 -> 7024). Bottom Brackets 'zeus criterium
  (e)' -> 188 after row 186 was merged into it (component catalogue dedupe,
  2026-10-04).
- **Stale links fixed by one-off UPDATE** (loaded before the year-ranged
  Super Record overrides existed; back-fill never overwrites): 1983/84/87
  Bianchi Brakes "Campagnolo Super Record" 582 (4061 v1) -> 583 (v2), 4 rows;
  1984/87 Bianchi Rear Derailleur "Campagnolo Super Record" 4149 (PAT. 80)
  -> 4152 (2nd gen ver. 2), 2 rows. 1983 RD stays 4149 per the override.
- **New links**: 1973 Zeus BB/Pedals "Zeus Pista" and Tyres "Zeus-2000
  Imperforable Tubulars" matched on their own after the Zeus catalogue 102
  renames/inserts (187, 4056, 8148). Overrides: 1973 Raleigh 'campagnolo
  pista 49t' -> 1505, '13 24t regina oro 6 speed' -> 2194; 1974 Motobecane
  'weinmann 500 side pull' -> 1122 (only pre-1980 Weinmann 500 variant);
  1983 Bianchi Hubs 'campagnolo tipo' -> 3230 (only Nuovo Tipo row in range);
  1985 Raleigh 'shimano deore xt alloy cantilever' -> 980 (BR-MC70,
  1983-86); 1993 Bianchi 'campagnolo veloce 53 39t' -> 7062, the "AT10-X"
  spelling of the existing AT10 crank/FD/RD overrides (7724/7721/7720), and
  Record + Chorus 8-speed Ergopower -> 6345 EC-12RE CG (its description says
  it was fitted to both groups in 1993).
- Removed a dead duplicate Headsets 'campagnolo record' key (the later
  ranged entry already won, same row for 1975 Motobecane).
- **Left unlinked on purpose**: of 662 distinct unlinked component values
  only ~90 had any same-brand candidate. Skipped generic values ("Alloy",
  "Course levers", bare "Sedis"/"Simplex"/"Suntour"), models with no DB row
  (Dia-Compe 161/164, Shimano CN-HG20, L512SGS), and variant choices the
  catalogue text can't settle: 3ttt Competizione (Merckx vs Gimondi), 1981
  Kalkhoff "Shimano 600" FD/RD (600 vs 600 AX), Superbe Pro FD (clamp vs
  band), Weinmann 999 De Luxe "or Universal 61", Simplex Prestige stem
  shifter (only stem-mount row is 1964-65).

## 2026-10-05 re-link pass (no new CSV)

- Swept every unlinked spec under a mapped label for same-category rows
  sharing brand + model words: ~120 specs had any candidate, and only 5
  could be justified (GB Forged stem, Spidel 700 dural pedals, Nervar
  cotterless crank; see raleigh/peugeot/motobecane). The remainder are
  models with no DB row (ITM 200/201/Mondial, Rigida Jade/Saphir, Kusuki
  WP-B/WIN, SR SP-153/CT-P5E, Kalloy SP-248, 600 AX headset/BB/chain,
  Hyperglide 8-speed) or unresolvable variant choices (Normandy alloy
  hubs, Super Champion rims, Mafac course levers, Regina Oro, Mavic
  Monthlery). Coverage now needs component catalogues, not overrides.
- This pass excluded the 1940 Bianchi CSV, which was still in bike_specs/
  after that catalogue was deleted (a bare generator run would have
  reloaded it). Baseline without it reproduced the DB exactly (2790 specs,
  894 linked) before the overrides; 899 after. The CSV has since been
  removed from bike_specs/, so a bare generator run is safe again.

## Bike spec text truncation — 2026-11-22

The generator/live comparison warned about three values longer than
`bike_spec.value_text` (255 characters). A live query for values at the limit
returned these same three specs, each stored as the first 255 characters of
its local CSV value. All three are unlinked and have catalogue provenance.

| Catalogue CSV | Bike and spec | CSV length | Details lost in storage |
| --- | --- | ---: | --- |
| `1978_peugeot_spec.csv`, source 239 | PR 65 Lady, Extras 13294 | 291 | Crankset 650 g, rims 410 g and tyres 400 g. The stored value ends in `Cra`. |
| `1987_raleigh_spec.csv`, source 224 | Royal 18, Frame Material 8820 | 266 | Chain hook. |
| `1987_raleigh_spec.csv`, source 224 | Randonneur 18, Frame Material 8843 | 291 | Chain hook and chainstay spoke holders. |

The complete CSV transcriptions supplied the missing text. The original scans
are identified in the [1978 Dutch Peugeot](peugeot.md) and
[1987 UK Raleigh](raleigh.md) notes. Before the repair, the generator compared
using the truncated values, so all three still paired with their live specs.

### Applied and validated — 2026-11-22

Condensed only the three affected cells in the local CSVs so all recorded
details fit in the existing field. Applied a guarded text update to the
matching live rows, retaining their IDs, labels, provenance and NULL links.

| Spec ID | Exact stored replacement | Characters |
| --- | --- | ---: |
| 13294 | Sports carrier, bell, pump, rear fender reflector, stem-mounted Simplex Dural click levers, ladies' mixte semi-racer. Weights: frame 2000 g, fork 900 g, front derailleur 14T cap./118 g, rear 30T cap./299 g, crankset 650 g, rims 410 g, tyres 400 g. | 247 |
| 8820 | Reynolds 531 Special Tourist tubing throughout, Shimano forged ends, short-point Super Leger lugs. Brazed-on cantilever brake/gear lever bosses, top-tube cable guides, twin bottle mounts, 1 pump peg behind head tube, chain hook. | 228 |
| 8843 | Reynolds 531 Special Tourist tubing throughout, Shimano forged ends, short-point Super Leger lugs. Brazed-on cantilever brake/gear lever bosses, top-tube cable guides, twin bottle mounts, 1 pump peg behind head tube, chain hook, chainstay spoke holders. | 253 |

For rollback, the previous saved values of 8820 and 8843 were identical:
`Reynolds 531 Special Tourist frame tubing throughout, Shimano forged ends and short point Super Leger lugs; brazed-on fittings include cantilever brake bosses, gear lever bosses, top tube cable guides, twin bottle mounts, single pump peg behind head tube,`.
For 13294 the previous saved value was
`Sports carrier, bell, pump, reflector on rear fender; Simplex Dural click shift levers on the stem; semi-racer, mixed ladies' model; Weights: Frame Material 2000 g, Fork 900 g, Front Derailleur 14T capacity, 118 g, Rear Derailleur 30T capacity, 299 g, Cra`.

Exact readback confirmed all three rows and one spec per affected bike and
label. The guarded update affected three rows, then zero on rerun. The full
comparison across 118 loaded catalogues and 24,829 specs differed only by
the disappearance of the three truncation warnings. The quality report
returned zero structural errors and the same review counts.

## Freewheel-label quality flags — 2026-11-20

Read-only live review of all 35 `broad_freewheel_label` candidates: four
Raleigh track entries (318, 4066, 4272, 7889) link to Campagnolo single
sprocket 6380; the other 31 point to cassette-category components. The raw
labels are `Freewheel` or `Freewheels` in the stored specs, and the generator
deliberately permits these cross-category overrides. The label flag alone does
not establish an incorrect link or justify replacing the catalogue heading.

Several values explicitly say fixed, cassette or freehub, including Raleigh
4066/4272/7889, Raleigh 4661/6086 and Miyata 20322/20489. Raleigh 6086's
apparent seven-sprocket list is already reviewed in the Raleigh notes: preserve
the printed text and 600 AX family link. Peugeot 15057/16488's six-speed
CS-6400-6 identification is separately documented in Peugeot notes. These are
examples of evidence, not a fresh model-level verification of every link.

Other values name a series, gearing or group rather than a specific cassette
code; their label crossing alone cannot prove the linked model. The later
[Grizzly catalogue comparison](bianchi.md#grizzly-cassette-stock-number-and-hub-review--2026-11-22)
supports Bianchi **19547 → 1222** through the shared SunTour stock number and
the listed 12–28T ratio. No labels, links, CSVs or generator rules were changed.
Revisit the other identities when their specific maker code, original fitment
or construction evidence becomes available.

### Follow-up: catalogue headings and Aero Miyata — 2026-11-23

The live report still lists 35 crossings: four fixed sprockets and 31 cassettes. Stored `raw_label` is the CSV header, not necessarily the original catalogue header. The [1990 Bianchi US specification table](https://www.bikecatalogs.com/download/2797?download=1), PDF pp. 22–23, uses a combined **Freewheel / Chain** heading for fixed gears and entries explicitly called cassettes. The Grizzly and Project 7 entries 6941/6920 do not themselves say cassette, although their 12–30T seven-speed SunTour XC-Pro group suggests it; a heading alone does not identify the mechanism or code.

One identity warrants a separate review: the [1982 Miyata specification table](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf) calls Aero Miyata's cluster Dura-Ace EX UG gold and lists seven sprockets, 13/14/15/16/17/18/20; its hub is Dura-Ace AX Freehub. Spec **20825** links to **1210 Dura-Ace EX**, whose [VeloBase specimen](https://www.velobase.com/Pages/ViewComponent.aspx?AbsPos=1209&Enum=123&ID=895AD560-F1AC-46B5-AECE-22AFBE449B71) is described as six-speed. This raises a specific configuration question, not proof of incompatibility or an error in Miyata's catalogue: [1981 Koga-Miyata](https://www.koga.com/files/2/0/4/Koga_Brochure_1981.pdf) itself lists seven-speed Dura-Ace EX cassettes, and the maker evidence for AX hub 3567 records a seven-speed freehub. Determine whether 1210 represents a six-speed specimen or a broader EX family and identify the AX/EX sprocket crosswalk before proposing a relink or new row. No labels, links or dates changed.

**Focused follow-up, 2026-11-23:** 1210's original VeloBase record explicitly identifies an FH-7260-associated six-cog, gold 13–23 specimen, with the same 220 g and range retained in the live row; it is therefore not documented as a seven-speed assembly. Miyata specifies seven cogs and an AX Freehub, and existing 3567 describes Shimano FH-7370 as seven-speed. A [1984 Shimano instruction](https://si.shimano.com/de/pdfs/si/N-72/SI-N-72-000-00-ENG_GER.pdf) distinguishes EX sprockets and spacers from later FH-7400 SIS parts, but does not establish the AX/EX seven-speed assembly's identity. Common sprocket compatibility alone does not make a six-cog specimen the same assembly. Recommend a reviewed **20825: 1210 → NULL** and a bike/year-specific NULL generator override; retain Miyata's printed EX wording and existing AX hub link. Do not invent a cassette code. Five other specs remain on 1210: 20636, 20846 and 21098 explicitly list six sprockets/speeds; 21776 and 21793 give ranges only and need separate evidence before any change. No DB or generator change was made in this read-only review.

**Applied and validated, 2026-11-23, user approved:** spec 20825, bike 1222, label 36, source 403, changed 1210 → NULL with exact old-value guards; restore 1210 only deliberately under the same identity guards. The matching Freewheels override is NULL for Aero Miyata / 1982. Printed value, label and source remain unchanged; hub spec 20833 remains on 3567 and the other five links to 1210 remain unchanged. One row changed and the identical SQL rerun changed zero. Across 118 catalogues / 24,829 specs, the only proposed change before application was 20825; afterward the generator/live comparison exactly matched the original 15 pre-existing findings. The seven-speed identity remains unresolved pending coded original fitment or a maker crosswalk.

#### Aero Miyata cassette configuration — applied 2026-11-28

The [1982 Miyata technical specifications, PDF p. 13](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/1982%20Miyata%20Catalog.pdf#page=13), source 403, list Shimano Dura-Ace EX UG gold with **13/14/15/16/17/18/20T** under Aero Miyata and a Dura-Ace AX Freehub in the hub row. The adjacent Team Miyata column lists six sprockets. The 1982 source defines a distinct seven-speed cassette configuration even though it gives no Shimano order code. Live Shimano cassette and freewheel searches by Dura-Ace/EX, hub model and tooth sequence found no compatible record. The six-speed specimen 1210 retains its five live links.

**Applied and validated on user approval.** Inserted **12880**, `Shimano Dura-Ace EX Uniglide (7-speed 13–20T)` (UUID `d3b2bdb3-aaef-4f0b-9673-799dc9d6849c`), Shimano brand 51, Cassettes category 4, Dura-Ace EX group 55 and source 403. The 1982–1982 bounds are the catalogue attestation. The description records the gold finish, the seven sprockets and the advertised AX Freehub pairing. Updated spec **20825** from NULL to 12880 and made the same change to its Aero Miyata/1982 generator override. Readback confirmed the sole link to 12880, the spec's original wording, source and `Freewheel` label, and hub spec 20833 → 3567. The [1983 Aero Miyata catalogue](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2083.pdf) gives 13–20T endpoints without the intermediate tooth counts, so spec 21776 retains its existing 1210 link. The new record supersedes the provisional NULL mapping from November 23.

The guarded SQL replay changed zero rows. To reverse, restore spec 20825 and its scoped override to NULL, then check references before removing 12880 by ID and UUID.

Before applying the link, the comparison across 118 catalogues and 24,829 specs proposed only 20825 → 12880. After applying it, the report matched the baseline with the same 15 pre-existing discrepancies. The database quality report returned zero errors and one additional broad `Freewheel` label review because the historical label now links to a cassette. The Shimano cassette near-duplicate check found zero pairs. All 14 test suites passed.

## 2026-10-08 link-gap pass via /linkCoverage (no new CSV)

- `/linkCoverage` (index.js) now reports link rates overall, per spec
  category (weakest first, with the ten non-linkable labels split out), per
  brand, brand x category, and the most common unlinked values per
  category. Use it instead of scripting against the bike endpoints.
- Worked the five weakest categories (Handlebars, Tyres, Rims, Brake Levers,
  Freewheel) from its unlinked-value list against the current
  component_detail rows. 14 new override links (see raleigh / motobecane /
  bianchi), plus the 2 overrides from 38d64d9 that had never been loaded.
  1,204 -> 1,220 of 3,973 (30.3% -> 30.7%; 40.3% of linkable specs).
  Handlebars 9.5 -> 11.1%, Tyres 12.8 -> 14.7%, Rims 18.9 -> 19.7%,
  Freewheel 21.5 -> 26.7%, Brake Levers unchanged at 20.8%.
- Method: regenerate all 20 CSVs before and after, diff the summarizer's
  "Linked specs" sections; the only differences were the intended rows.
  Load was back-fill only (0 inserts, 16 bike_spec UPDATEs).
- Pattern worth keeping: fixed track cogs are Single Sprockets rows, but the
  CSV label is Freewheel, so they link through `COMPONENT_OVERRIDES.Freewheels`
  pointing at a Single Sprockets id (the matcher only searches the label's
  own category). Same trick as the Road Ace 600AX cassette.
- Side effect of the load: `bike_spec_label` "Brake Levers" sort_order moved
  50 -> 55 because it was not in `LABEL_ORDER` (unlisted labels get a
  trailing slot after Extras). Fixed the same day: added it to `LABEL_ORDER`
  directly after 'Brakes', regenerated and reloaded, so it now sorts
  between Brakes and Front Derailleur and the labels after it shifted down
  one.
- What is left in these categories is almost entirely generic text ("Light
  Alloy", "14-28T", "Course levers", bare brands) or models with no DB row
  (lists in the brand files). Next gains need component catalogue ingests
  (ITM, Kusuki, Rigida, Araya, Ukai, FIR, Dia-Compe racing levers, Vittoria,
  Panaracer), not overrides.

## Super Record ranges widened for a 1979 catalogue (2026-10-08)

Ingesting the 1979 Colnago sheets (first pre-1980 catalogue with bare
"Campagnolo Super Record" group values) showed two overrides were anchored
on their first user rather than on the DB dates:

- Rear Derailleurs 'campagnolo super record' started at `{ to: 1983 -> 4149 }`,
  the PAT. 80 row dated 1980 only; a 1979 bike would have inherited it.
  Now `{ to: 1979 -> 4148 1st gen (1974-79) }, { 1980-83 -> 4149 }, { from
  1984 -> 4152 }`. 1981 Kalkhoff unchanged.
- Brake Levers 'campagnolo super record' was a flat 231 (post-'83 shield
  hoods, 1983-87) from the 1986 Cinelli work. Now `{ to: 1982 -> 232 pre-'83
  globe hoods (1974-83) }, { from 1983 -> 231 }`. 1986 Cinelli unchanged.
- Added 'campagnolo record' entries (Front/Rear Derailleurs, Brake Levers,
  Seat Posts) ranged on the Nuovo Record generations, because the bare
  value otherwise either fails (ambiguous) or, for levers, exact-matches a
  1994 row titled just "Campagnolo Record". Same shape as the existing
  'campagnolo nuovo record' entries.

Regression over all 20 loaded catalogues: one change, the 1982 Raleigh Gran
Sport brakes (see raleigh.md), which was a missing link, not a moved one.

## Multi-word brand names from the filename (2026-10-09)

`FILENAME_PATTERN` allows only letters in the brand token, and
`parseFilename` capitalised it, so `1984_derosa_spec.csv` loaded as brand
"Derosa" with a "1984 Derosa catalogue" source. Added `BRAND_NAMES` in the
generator (token -> display name, currently `derosa` -> "De Rosa") and
fixed the loaded rows by one-off UPDATE. Any future brand whose name has a
space or internal capital (Bottecchia is fine; "Le Cyclo", "Dawes Galaxy"
style names are not) needs an entry there before its first load, since
bike_brand.title and the data_source label both derive from it and a
mismatch on re-run mints a duplicate brand.

## C-Record overrides ranged (2026-10-09)

Bare "Campagnolo C-Record" values were linked by flat overrides to the
first-generation rows (RD 4096 0102050 1985-86, crank 1483 1985-86, levers
212 0118065 1985-86, shifters 5970 Retro-Friction 1987-91) whatever the
catalogue year. Ranged on the DB dates for the 1989 De Rosa:

- Rear Derailleurs: to 1986 -> 4096; 1987-89 -> 4098 A010 Corsa Record 2nd
  gen; from 1990 -> 4133 R010.
- Cranksets ('campagnolo c record' and the 1987 Bianchi 'campagnolo c
  record 53 42t'): to 1986 -> 1483; from 1987 -> 1482.
- Brake Levers: to 1986 -> 212; from 1987 -> 214 Corsa Record (Power Grade).
- Shifters: to 1986 -> 5969 C-Record Friction; from 1987 -> 5970.
- New: Brakes 'campagnolo c record delta' -> 560 Delta C-Record (1986-93).

Loaded rows moved by one-off UPDATE: 1987 Bianchi Mondiale / X4 RD and
crank (4 rows), 1984 De Rosa shifters (1 row). The 'campagnolo c record
180' (1986 Colnago) and 'campagnolo record corsa' (1986 Cinelli) keys stay
flat on the first-generation rows: both catalogues are 1986.


## Same value linked on some bikes, NULL on others — 2026-10-20

Query: `GROUP BY label, value_text HAVING linked > 0 AND unlinked > 0` over
`bike_spec`. Eight mixed values; three were gaps, five are deliberate.

Fixed (7 rows, guarded NULL-only UPDATEs; overrides extended so a regenerate
agrees with the DB):
- Stem 'new 3ttt record alloy' (1976 Raleigh Professional Mk IV) -> 6416:
  range 1975 -> 1975-76, the 1976 catalogue repeats the 1975 text.
- Front Derailleur 'raleigh sun tour compe v' (1979 Raleigh Grand Prix, Super
  Grand Prix, Record Ace) -> 2603: range 1977-78 -> 1977-79, as 1978.
- Chain 'sedisport' (1987 Raleigh Sirocco 12, Ventura 12, Record Ace 12) ->
  1402: new override from 1980. Two rows now exist (8765 Sedis Sedisport,
  1979; 1402 Sedisport Delta, 1980), so the matcher calls the bare value
  ambiguous and nulls it, while the 1984 Raleigh and 1987 Bianchi links to
  1402 pre-date 8765. 1402 kept for 1980+ on the grounds that Delta replaced
  the plain Sedisport; earlier years keep the matcher result. "Sedisport
  Black" (1987 Raleigh tourers) is a different string and stays unlinked.

Deliberate, left mixed: Gran Sport front 1973 Bianchi (row dated 1978-85),
Positron rear 1978 Raleigh (row dated 1980), Campagnolo / Campagnolo Record
seatposts 1993 Bianchi (row ends 1985), HG 13-23T 7-speed cassette on the 1990
Bianchi Alfana (only the Virata is CS-HG90).

## Near-match audit: same part with extra words, linked on one bike only — 2026-10-20

The exact-text audit above (same `value_text`) missed values that differ by a
qualifier, e.g. 1987 Raleigh Maverick 18 Pro headset "Tange MTB-225 fully
sealed" (NULL) vs Randonneur 18 "Tange MTB 225" (-> 3154). The matcher only
links when a whole component title fits inside the value, so trailing words
("fully sealed", "DT", "alloy", a colour) block it. Search: per label, an
unlinked value that contains a linked value (same label, one component id,
linked year range covering the bike's year). 17 rows fixed with ranged
overrides and guarded UPDATEs:
- Headsets 'tange mtb 225 fully sealed' -> 3154; 'shimano 600 alloy' (1986
  Prestige / Competition) -> 3090.
- Brakes 1986 Portage 'shimano deore xt cantilever with gumhoods' -> 980;
  1986 Sportif / Pursuit / Record DC630N wordings -> 8083 (the 1985 pick);
  1973 / 1974 Peugeot 'mafac racer professional' / 'mafac racer forged' -> 838.
- Shifters 1986 Pursuit 'shimano z401' and Olympian 'z401 stem mount' -> 6194;
  Alyeska 'shimano z408 dt' -> 6195.
- Chains 1987 Maverick 'suntour z' -> 7821; 'sedisport black' (1987 tourers)
  and 'sedisport gold' (1983 Team Replica) -> 1402, as bare 'sedisport' 1980+.

Left unlinked on purpose (judgment, say if you disagree): brand-only
"Selle Royal ..." saddles (only the bare brand row exists); "Sedisport
Narrow" (1983) and "Sedisport 270 black" (1990 Bianchi), which may be a
different chain; Marathon "Shimano 401" (not stated as Z401); values that
lack the brand or model of the linked sibling ("14-22", "Large flange quick
release", "Wide Flange Alloy", "Course with toe clips and straps", "27 x
1-1/4 alloy 36 hole", "Weinmann 700C Alloy", "Forged dural, anodised, hidden
expander"); "3ttt Competizione" vs "...Aero"; plain "Engraved Italienne
Alloy Bend" (Raleigh's own, not the SR Custom bar); 600 AX shifters vs 600EX.

Huret New Success (1987 Raleigh Randonneur 18), added the same day: three
specs linked from the DB rows alone: rear 4412 Sachs Huret ARIS New Success
1st Gen. (the only New Success row dated 1987; 4402 is 1985, 4403 the 1980
touring), front 2439 ARIS New Success (the only New Success front, undated),
shifters 6110 ARIS New Success (type 1, 1987-90; 6111 has the same title and
looks like a duplicate to merge on the component side). The 1985 Sachs-Huret
catalogue that might date these is not retrievable (see huret.md). The Zenith /
Granada "Huret Rival" front stays unlinked: the Rival fronts are dated 1980,
1984, 1989 and 1990, none 1987.


Brooks saddles (2026-10-20): 1987 Raleigh Randonneur 18 "Brooks Professional,
honey finish, pre-softened" -> 5295 Brooks Professional pre-softened, via a
1987-90 ranged Saddles override. The row is dated 2000 (velobase), treated as a
misdate; the saddle is in the 1987 catalogue itself. The Brooks saddle rows are
all velobase with one-year or no dates (Team Professional 2000, B17 Champion
Standard 1898, B17 Narrow 1910, many NULL), so 1970s Raleigh links to
5303 / 5304 / 5310 / 5315 sit on rows whose years contradict the bike. No
Brooks catalogue covering 1960-2011 was found: the blog's cdn.brooksengland.com
PDFs (1926, 1933, 1935, 1957, 2012-2015) are dead (Brooks moved to Shopify;
Wayback not retrievable from here), ebykr has Brooks catalogues 1890-1938 plus
a one-page Bikecology 1981 retailer sheet. Still unlinked on purpose: "Brooks
CR3" (no row), "Brooks B-15" (Champion Standard / Narrow / Swallow ambiguous),
"Brooks Professional or Ideale 90", generic "Brooks leather" / padded vinyl.

## Link pass after the 2026-10-21 component catalogue ingests

- Regenerated every catalogue and compared link counts with the DB; checked the remaining
  unlinked specs against the brands just ingested (Brooks, Bikecology 1976 / 1980, Palo Alto
  1976 / 1981, Bike Warehouse 1978).
- Linked (guarded UPDATE on bike_spec_id, NULL only; overrides added so regeneration agrees):
  1977 Peugeot (DE) "Michelin Elan TS 700 x 25 ..." -> 8789 (4; 8789 year_from 1978 -> 1977),
  1984 Raleigh "Michelin 27" x 1-1/8" Club Tourist" -> 8788 (3; year_to 1983 -> 1984), 1983
  Raleigh "Sedisport Narrow" -> 1402 (3; same rule as bare "Sedisport"), 1985 Bianchi Strada
  "Dia-Compe 500G" -> 9106 (1; matcher exact title, no override).
- Blocked with null: Tyres "High Pressure Gumwall" (1975-76 Raleigh, would hit 9101 IRC High
  Pressure Gumwall) and Pedals "Lyotard 45 CA or Atom 600 ..." (1977 Peugeot DE, either/or;
  would hit 9085 Lyotard 45 although the 45 CA is 3811).
- Left: Brooks B15 (1970-72 Raleigh, Standard vs Narrow), "Ideale 2002 or treated leather",
  brand-only Unicanitor / HKK / SEDIS / Hutchinson Silk / Super Champion values.
- Known drift, not chased: 1978 and 1979 Peugeot and 1990 Bianchi have 2-3 more links in the
  DB than a regeneration produces (harmless; the back-fill never unlinks).

## SR / Sakae model-number links (2026-10-22)
After re-checking SR Catalog No. 18 (data_source 92, already ingested): Pedals 'sr sp100al alloy' (1979 Raleigh Super Course) and 'sr sp100 alloy quill' (1986 Raleigh Portage, row ends 1982) -> 3922 SP-100AL Silstar; 'sakae sp 150' (1982 Peugeot PX 10 DU / PX 10 S / PSV 10 S) -> 3925 SP-150 (row 1970-80, the only one). Seat Posts: 1986 Raleigh "SR CTP-5 / CPT-5 / Laprade CTP5" -> 5857 CT-P5 (later version, 1980-82, over the 5858 early version). CT-P5E / CPT5E cells left unlinked (no E row). Back-fill only: 1979 Raleigh 33 -> 34, 1982 Peugeot 84 -> 87, 1986 Raleigh 82 -> 86. Most other unlinked SR specs are mid-80s numbering (SAC 310, CRH-310, CXC-624, MTH-100, SP-452 / 518, CLE-100, MTB-224) that needs a later SR catalogue, or generic "SR alloy" text.

## Duplicate override keys and the Stronglight 105 ambiguity (2026-10-23)
A full regeneration after the 2026-10-23 component loads reproduced every DB link except 8, which
is the "known drift" noted above (1978 / 1979 Peugeot, 1990 Bianchi). Two causes:
- **Duplicate keys in `COMPONENT_OVERRIDES`.** A JS object literal keeps the *last* entry for a
  repeated key, silently. Shifters had `'suntour accushift plus x press'` twice: an unscoped 1990-92
  -> 6312 entry for the 1990 Bianchi Nyala / Osprey, then a later bike-scoped entry for Project 7 /
  Grizzly that replaced it, so Nyala / Osprey no longer linked on regeneration. Merged into one
  bike-scoped list with all four bikes. Two more duplicates found by scanning the object (no link
  change, both removed): Shifters `'suntour superbe pro'` (ranged 1983-86 -> 6301, then an unranged
  6301; only 1985 / 1986 bikes use it) and Shifting Brake Levers `'sr sp12 platform alloy'` (3924
  twice). Scan for this after adding overrides: the same key under one category never errors.
- **New-row ambiguity.** The six 1977-79 Peugeot "Stronglight 105 Bis ..." cranksets matched both
  1880 Stronglight 105 Bis and 9079 Stronglight 105 (added 2026-10-21 from the Palo Alto 1976
  catalogue), so the matcher refused to pick. Added ranged 1970-82 -> 1880 overrides for the five
  value spellings. A row added by a component catalogue can make an older bike value ambiguous
  this way; regenerate and diff links after big component loads.
- After the fix a regeneration matches 3354 specs, equal to the DB. Remaining difference: 1981
  Bianchi Super Leggera "Clement Criterium cotton tubular 28"" is 6745 in the DB, but the override
  (and the 2026-10-20 Clement 1977 record) says 8972 Criterium Cotone; the one-off UPDATE moving it
  was never applied (the back-fill only fills NULLs). Applied 2026-10-23: bike_spec 6517 -> 8972, and
  8972 year_to 1977 -> 1981 (source_ref 165, 1981 Bianchi catalogue). DB and regeneration now agree.

## Wrong-part pass from /linkCoverage era check — 2026-10-24

- Headsets: "Campagnolo Record" / "Campagnolo Nuovo Record" / bare "CAMPAGNOLO" went to 2959 "1039, Gran Sport / Record" (1956-60). Overrides now range it: 2959 to 1959, 2963 "1039, Record Strada" 1960-85. 4 specs relinked (1974 / 1975 Motobecane Le Champion and Team Champion, 1983 Bianchi Tipo Corsa).
- Hubs: Campagnolo Gran Sport went to 3256 "1006 Gran Sport" (1950-55), chosen when it was the only Gran Sport hub. Now 9212 "Gran Sport (1980s)" (La Bicicletta Guida '85/86). 6 specs relinked (1978-81 Raleigh Competition GS, 1983 Bianchi Campione del Mondo, 1985 Bianchi Squadra).
- Brand-only links removed, as for the Kalkhoff Union / Selle Royal: 1987 Bianchi Sport SX "DID" chain (bare D.I.D row 1355) and 1973 Falcon Super Tourist 82 / 83 "Sturmey-Archer 3-speed" hubs (bare 1950 Sturmey Archer row 3593); both keys set to null.
- Found by listing links whose bike year is more than 4 years outside the part's dates. Most other hits are velobase's single-year decade dating ("1980" for the 1980s). Part dates corrected from that catalogue evidence (same day): Stronglight 49D 1895 to 1936-1979 (1973-79 Peugeot / Motobecane), Brooks Team Special 5304 from 1971 (1971-76 Raleigh), Mavic Montlhery Route 5093 from 1973 (1973-74 Peugeot), Ofmega 3150 Ambassador 9159 1978-85 (1978 Bianchi), Campagnolo 1052/SR 2313 from 1975 (1975-76 Raleigh, 1978 Bianchi). That October 24 Super Record inference was superseded on 2026-11-20: the original 1975/76 Raleigh p.3 close-ups show the solid-cage 1052/1, so specs 4261/7878 now link to 2297 with an exact bike/year rule. The 2313 start date remains unverified; see the [applied fitment review](../../../ingest-component-catalog/references/known-catalogs/campagnolo.md#early-fitment-follow-up--2026-11-20-applied-and-validated).

## Framesets removed — 2026-10-27 (user decision)

- Deleted 23 frameset bikes (76 bike_spec rows, 1 component link: Cinelli 165's
  headset -> 2968): Colnago 1979 290 Nuovo Mexico; Colnago 1986 309 Super, 310
  Superissimo SLX, 311 Mexico, 312 Regal, 313 Master, 314 Krono CX; Colnago 1988
  744 Carbon Volo, 745 Master, 746 Masterpiù, 747 Master Krono 26"-28", 748
  Special Krono 26"-28", 749 Conic SLX Total Spiral, 750 Esamexico, 751
  Superissimo SLX, 752 Super, 753 Super Sprint Frameset, 754 Duall, 755 Master
  Mountainbike; Cinelli 1986 165 SLX Super Corsa Frameset; Bianchi 1990 401
  Mondiale Frameset; De Rosa 1989 336 Professional SLX ("frameset or complete
  bicycle", bars / stem / rims / tyres only, user chose to remove) and 337 Pista.
  Found by category (Frameset / Road (Frameset) / Time Trial Frameset / Track
  frameset / Road Racing frameset) and title; nothing else referenced them.
- The rows stay in the six CSVs, so all 23 titles are in `NON_ROAD_SKIP`
  (keyed by display brand: '1989|de rosa'); re-generating each catalogue shows
  them in the "Skipped" line. The 1987 Colnago framesets were never loaded.
- Framesets are now out of scope in the skill's step 0.

## Ladies' / mixte scope check — 2026-10-28

After ladies' and mixte road / touring models were put in scope (SKILL.md scope check), every brand's notes
were checked for models held out under the old rule. Only Peugeot had any (1975-84, 42 bikes loaded; see
peugeot.md). Raleigh prints its ladies' versions in the gents' spec columns: loaded combined as "... & DL
100L" in 1974-76, and inside the 1972 Record DL 130 (saddle "Leather-Racing (gents), Mattress (ladies)") and
1987 Ventura 12 (Gents + Lady's) rows; the 1971 DL-115L / DL-130L and 1973 DL 100L appear only in the text.
Raleigh 1983 Medale 5 & 10 Ladies, Colnago 1986 Lady Sport and Falcon 1973-74 Models 69 / 71 were already
loaded. Battaglin Turismo (mixte city) and Falcon 83 / 89 (utility, deleted with their men's 82 / 88) stay out.

## Campagnolo brand-only spec links removed — 2026-11-08

- Specs containing only Campagnolo no longer infer a component model from era or other groupset parts. Replaced six explicit overrides with null: hubs, brakes, headsets, cranksets, pedals and seatposts. Named values such as Campagnolo Record, Nuovo Record and Chorus retain their existing mappings.
- Applied /tmp/campagnolo-brand-only-unlink.sql: 25 guarded updates clear component_id only, preserving catalog text and provenance. Previous links (bike_spec_id -> component_id): 306 -> 5749, 325 -> 5749, 344 -> 5749, 965 -> 5749, 1465 -> 7041, 2347 -> 573, 2356 -> 3708, 3763 -> 2963, 5069 -> 573, 5078 -> 3708, 7758 -> 3708, 7763 -> 5749, 7777 -> 3708, 7782 -> 5749, 8902 -> 5749, 8921 -> 5749, 8940 -> 5749, 9361 -> 3708, 9380 -> 3708, 12517 -> 3708, 12528 -> 5749, 17137 -> 3236, 17150 -> 5742, 19232 -> 1496, 19236 -> 3708. Rollback: /tmp/campagnolo-brand-only-rollback.sql; full before-state: /tmp/campagnolo-brand-only-before.tsv.
- All 81 CSVs regenerated before and after (1052 bikes, 17711 specs). Exactly 25 mappings became NULL, all on the complete value Campagnolo; every other spec and mapping unchanged. Generated links 6090 -> 6065. Comparison: /tmp/compare-campagnolo-links.js and /tmp/campagnolo-brand-only-generation-diff.json. Database readback confirmed zero remaining linked brand-only Campagnolo specs.
- This supersedes previous brand-only Campagnolo inferences in the individual catalog notes, including the Motobecane headset correction recorded on 2026-10-24 above.

- 2026-11-13: integrated brake/shift levers. 16 Brake Levers specs on bikes
  whose Shifters link to a Shifting Brake Levers row were unlinked (1991 Colnago
  Dura-Ace 8V STI x4, 1991-92 MTB DX / XT / LX / 400 STI, 1994 Cinelli
  Stratos / Chorus / Veloce Ergopower and STX S.E.). Linked to the shifter's
  component by a one-off UPDATE (16 rows) and the new generator fallback.
- 2026-11-13 follow-up: the 1990 Bianchi Signature 2 / Peregrine "2 finger"
  Brake Levers moved 430 BL-M732 / M733 -> 7577 and 425 BL-MT63 -> 6359. Their
  Rapidfire shifters are the ST-M091 / ST-M071 2-finger shift / brake pairs
  (pair weights 550 g / 535 g), and the DB has no shift-only pods of that era.
  Bike-scoped 1990 override ranges; the BL ranges stay for thumbshifter bikes.
- 2026-11-13 Brake Levers sweep: 194 of 356 unlinked. Linked 7 more (1982
  Peugeot tandems -> 357, 1986 Raleigh Pursuit -> 8872, 1994 Cinelli XT
  Shifters + Brake Levers -> 6364); 6419 -> 6426 generator links. The rest:
  ~150 generic or brand-only cells, earlier deliberate nulls (1989 Bianchi,
  1982 Mafac Promotion, 1991 Centaur, 1994 Record / Alivio), and parts with no
  DB row (Ofmega Super Competizione, Spidel professional, Universal AER levers,
  Dia-Compe GX-400 Aero, Shimano Z-324, AT 90, AL 11, Chang Star).
- 2026-11-13 Shifters sweep: 190 of 374 unlinked. Linked 11 (1993 Bianchi
  Rapidfire Plus x8 and Veloce Ergopower, 1987 / 1989 Peugeot ARIS);
  generator links 6426 -> 6437. Held: 1991 Colnago 8V Syncro / Centaur /
  Olympus (earlier decision: no 8-speed rows), 1985 Raleigh "PUB-M". The
  rest are generic, earlier nulls, or parts with no right-era DB row
  (SunTour Hero / DLN / 1986 Cyclone variants, Shimano Z105 / Z501 stem /
  EM-30 / EM-50 / GMG, Simplex Prestige stem, Ofmega, AL 11). Two 1983
  Bianchi Shifters cells read "Campagnolo (Super Record) brake levers":
  probably a column slip, worth checking against the catalogue.
- 2026-11-13 Brakes sweep: 377 of 1049 unlinked. Linked 3 (1982 Peugeot 605
  x2 -> 8642, 1974 Motobecane Grand Record -> 7929); generator 6437 -> 6440.
  The 8 mixed front / rear cells (cantilever + U-brake etc.) are planned as a
  Front Brake / Rear Brake split in TODO.md. The rest are generic, earlier
  deliberate nulls, or parts with no / ambiguous rows.


## Selective Front Brake / Rear Brake specs — 2026-11-15 (approved plan, applied)

Implemented the 2026-11-13 plan with explicit position columns in
`1986_peugeot_us_spec.csv`, `1987_peugeot_us_spec.csv`, `1989_peugeot_spec.csv`
(NL), `1989_raleigh_spec.csv` and `1986_miyata_spec.csv`. Only eight combined
Brakes cells were emptied and split; blank position columns create no specs on
other bikes. Shared descriptions ("Cantilever front and rear", "Dural front/rear
CLB", "Weinmann 610/750") remain a single Brakes spec.

Both position labels match the Brakes category. Order: Brakes -> Front Brake
(label 51, order 8) -> Rear Brake (52, order 9) -> Brake Levers. Existing label
IDs/titles are unchanged; 21 later orders moved by two. Position hints accept
front/frt and rear/rer; ordinary Brakes cells do not auto-split. Exact bike/year
overrides preserve printed wording, including Peugeot's BR M60 / M61
abbreviations, identified as Deore BR-MT60 / MT61.

Original values and retired/new IDs for restoration:
All original rows below had label_id 18, raw_label Brakes and component_id NULL.
Replacements have raw_label Front Brake / Rear Brake and retain source_ref.
To reverse, restore the old rows from this table, retire only their new rows,
and revert the eight CSV cells/overrides. Restore BR-M451's old values from the
Shimano notes. CSVs are gitignored; this table also records their repaired values.

| Bike ID / bike | Source | Retired spec / original Brakes value | New Front Brake spec / value / component | New Rear Brake spec / value / component |
| --- | --- | --- | --- | --- |
| 897: 1986 Peugeot Orient Express | 310 | 14965: SunTour XC Sport, chainstay mount rear, Shimano AT-50 front with AT-50 levers | 22582: Shimano AT-50 front with AT-50 levers -> 1003 | 22583: SunTour XC Sport, chainstay mount rear -> NULL |
| 945: 1987 Peugeot Cannon Ball Express | 312 | 15897: Shimano "New" Deore XT, Frt: BR M730 cantilevers, Rer: BR M731 U brake | 22588: Shimano "New" Deore XT, Frt: BR M730 cantilevers -> 981 | 22589: Shimano "New" Deore XT, Rer: BR M731 U brake -> 982 |
| 946: 1987 Peugeot Alpine Express | 312 | 15917: Shimano Deore, Frt: BR M60 cantilevers, Rer: BR M61 U brake | 22586: Shimano Deore, Frt: BR M60 cantilevers -> 978 | 22587: Shimano Deore, Rer: BR M61 U brake -> 979 |
| 1021: 1989 Peugeot Alpine Express | 320 | 17345: Shimano Exage Mountain; rear U-brake | 22590: Shimano Exage Mountain -> 7212 | 22591: Shimano Exage Mountain; rear U-brake -> NULL |
| 1022: 1989 Peugeot Europe Express | 320 | 17362: Shimano Deore XT; rear Deore XT U-brake | 22594: Shimano Deore XT -> NULL | 22595: Shimano Deore XT; rear Deore XT U-brake -> NULL |
| 1069: 1989 Raleigh Ozark | 323 | 18220: Shimano M454 cantilever front, M451 'U' brake rear | 22596: Shimano M454 cantilever front -> 999 | 22597: Shimano M451 'U' brake rear -> 7213 |
| 1070: 1989 Raleigh Chinook | 323 | 18237: Shimano M350 cantilever front, M450 'U' brake rear | 22592: Shimano M350 cantilever front -> 7214 | 22593: Shimano M450 'U' brake rear -> NULL |
| 1105: 1986 Miyata Ridge Runner | 349 | 18966: DIA COMPE NGC 982 front, SUNTOUR XC rear | 22584: DIA COMPE NGC 982 front -> 697 | 22585: SUNTOUR XC rear -> NULL |

Evidence and unresolved identifications:

- Original 1989 Raleigh UK Lightweights, printed pp.14-15, scans
  `Raleigh Lightweights 1989-page-013.jpg` and `...014.jpg`, re-read at
  https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1989.html :
  Ozark explicitly names M454 front / M451 U rear. BR-M451 availability was
  extended 1988 -> 1989, source_ref 48 -> 323, on that exact fitment evidence;
  no other component fields changed. The manufacturer chart's omission alone
  does not establish discontinuation. Chinook really prints M350 front / M450 U
  rear: link the front; keep the rear NULL because BR-M450 is a cantilever.
  Do not silently substitute M451 or link the U description to 7212.
- Original 1989 Peugeot NL table pp.30-31, image `cycles peugeot 1989 (31).jpg`,
  re-read at https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1989.html :
  Alpine Express specifies Exage Mountain front / Exage Mountain U rear;
  Europe Express specifies Deore XT with Deore XT U rear. No exact codes.
- Shimano Exage sales manual printed 08.1988, source 78, pp.11-12, re-read at
  https://www.disraeligears.co.uk/site/shimano_-_the_new_system_component_family_for_every_riding_style.html :
  Exage Mountain offers BR-M450 cantilever and BR-M452 / M453 U options.
  Alpine front -> 7212; rear NULL between 7628 / 976. The old plan's M451
  suggestion is not established for this bike. Europe Express front/rear stay
  NULL between BR-M730 / M732 and BR-M731 / M733 generations. Unnumbered group
  text does not justify the old plan's automatic 983 / 984 picks.
- At the split, the 1986 Orient Express SunTour XC Sport chainstay rear and
  Miyata Ridge Runner SunTour XC rear still needed exact model evidence. The
  follow-up below now identifies Orient Express's CB-6600; Ridge Runner remains
  unresolved. Do not choose older CB-6100 solely from XC wording.
- Other source records: Peugeot US 1986/1987 (310/312, original pages in Peugeot
  notes), Miyata 1986 (349, SS Cycleworks PDF pp.22-23 in Miyata notes).
  Generic cantilever/drum cells and frame-dependent 1987 Raleigh Zenith/Granada
  610/733 cells were not split.

Validation:

- All 93 CSVs compared with the same read-only component snapshot: generated
  specs 20,592 -> 20,600; generated links 7,303 -> 7,313. Exactly eight NULL
  Brakes specs replaced by sixteen position specs (ten linked, six NULL), with
  zero other mapping changes. Every unrelated CSV field compared equal.
- Guarded transaction: two labels inserted, 21 display orders adjusted, one
  component year/source update, sixteen specs inserted, eight exact old NULL
  specs deleted only after both reviewed replacements existed. Rerun: zero
  changes for every statement. No foreign keys reference the retired specs.
- Full live snapshots: every unrelated spec, bike, source, brand and component
  unchanged; only component 7213 year_to/source_ref changed. Live total specs
  20,592 -> 20,600 and links 7,331 -> 7,341 (distinct from generator counts).
  Brakes now 736/1,148; Front Brake 7/8; Rear Brake 3/8. Combined brake scope
  746/1,164 versus 736/1,156 before. Keep older whole-DB snapshots historical.
- Deployed `/bikedetail`: all eight bikes and two unsplit controls checked,
  including a 1987 Raleigh frame-variant bike. Correct labels, order, values,
  links and no duplicate Brakes rows. Existing client BikeDetailScreen / SpecRow
  render returned labels and optional links dynamically; no API/client change
  or store build needed. No device screenshot taken.
- `npm test` passes, including category isolation, unchanged shared cells,
  position hints, scoped overrides and unresolved-match protection. Temporary
  SQL, snapshots, comparison output/helpers, page scans and CSV backups are
  removed after validation; original values and decisions are retained above.

### Remaining split-brake evidence review — 2026-11-15 (read-only)

Live baseline: six NULL position specs on five bikes, IDs **22583, 22585,
22591, 22593, 22594, 22595**. No DB, CSV or generator changes made in this
review. This supplements the original split; it does not reverse its
deliberate NULLs without evidence.

- **Orient Express 1986 rear, 22583:** newly recovered manufacturer evidence
  identifies the named XC Sport roller cam as **CB-6600**, existing **1058**.
  SunTour *Inside Line*, **Vol.5 No.2, Fall 1985**, printed pp.1–3, hosted by
  MOMBAT: [cover](https://mombatbicycles.com/85XCSport1.jpg),
  [p.2](https://mombatbicycles.com/85XCSport2.jpg),
  [p.3](https://mombatbicycles.com/85XCSport3.jpg). All three visually checked.
  P.3 explicitly names **CB-6600 Roller Cam Power Brakes**, internal coil
  spring rather than the XC external bow spring, Delrin rollers and extra
  pad-height adjustment. It names the separate **CB-6700 levers**. This
  establishes the code independently of the bike's group wording or year.
  Existing 1058 is titled XC Sport 7000, but the same CB-6600 code/construction
  was already announced before 1986. Reviewed repair, subsequently applied:
  **22583 NULL -> 1058** with
  exact 1986 Orient Express override; **1058 year_from 1987 -> 1986**,
  source_ref **91 -> 310**, using the existing 1986 Peugeot fitment as
  positive availability evidence. Keep year_to **1988**, description and all
  other fields. Do not use the pre-release announcement alone as proof of
  commercial availability in 1985. The bulletin is not yet registered in
  data_source (queried for Inside Line/85XCSport); evidence URLs live here and
  in SunTour notes. Application and validation are recorded below.
- **Ridge Runner 1986 rear, 22585:** re-read source 349's [original PDF](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf),
  PDF/printed p.11: prose names SunTour XC and the photo shows the brake at
  the **seatstays**. A larger render/crop does not establish the spring/roller
  construction or model marking. The new bulletin explicitly distinguishes
  original XC external-bow construction from XC Sport internal coil springs;
  obtain a sharper original-bike brake view before choosing **1052 CB-6100**
  versus **1058 CB-6600**. Retain NULL and do not assume the Orient match also
  applies here.
  **2026-11-21 correction after a sharper scan:** VeloBase's
  [first-half original scan](https://velobase.com/CatalogScans/Miyata1986_01-12.pdf)
  has a 2550×3300, 300dpi image for printed p.11. It shows the rear brake
  **under the chainstays**, correcting the seatstay claim above. The
  [Rag and Bone copy](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf)
  uses a smaller 1158×1598 image for this page. The larger drive-side view
  still hides the spring/roller assembly; mounting position does not separate
  CB-6100 from CB-6600. Spec22585 remains NULL, with no date/mapping changes.
  No further hunt task added. Temporary downloads/crops were removed.
- **Europe Express 1989 front/rear, 22594/22595:** inspected original source
  320 model photo and rear-brake detail, `cycles peugeot 1989 (24).jpg`,
  [catalogue host](https://labibleduvelocataloguespeugeot1.blogspot.com/p/peugeot-1989.html).
  Printed p.24 explicitly describes a *shark vin* (chainstay protector), and
  the close-up shows a Deore XT U-brake. Neither readable model marking nor a
  source-backed unique generation distinction was established. Keep NULL
  between **981/983 BR-M730/M732** front and **982/984 BR-M731/M733** rear.
  A 2026 auction of a claimed-original 1989 Europe Express describes M730
  front, but is not factory evidence for this Dutch catalogue bike; do not
  treat drivetrain codes, a seller's originality claim or a Shark Fin/Tooth
  accessory alone as brake-generation proof.
- **Alpine Express 1989 rear, 22591:** source 320 printed p.22 / image (22)
  confirms the bike photograph and Exage Mountain fitment, but its side view
  does not establish the rear code. The Aug 1988 manual offers M452/M453;
  keep that ambiguity open. Do not exclude **7213 BR-M451** solely because
  it was omitted from that manual: the separate original 1989 Ozark fitment
  already proves later availability. Need an Alpine-specific marking or
  parts list before choosing 7213 / 7628 / 976.
- **Chinook 1989 rear, 22593:** an independent complete scan of the same
  [Raleigh manufacturer catalogue](https://ebykr.com/library/raleigh-1989-lightweight-catalog/)
  confirms the table still says M450 U and the model prose says U rear.
  This confirms the printed contradiction, not the intended correction.
  Shimano's [BR-M451 service sheet](https://si.shimano.com/en/pdfs/si/P-94/SI-P-94-000-00-ENG.pdf)
  names BR-M451 with BL-M450 levers; that is a possible source of family/code
  confusion. The [later Chinook review](raleigh.md#1989-chinook-rear-u-brake--2026-12-07) found Raleigh’s shared-brake statement and resolved the link to BR-M451 while preserving the printed value.

Retrieval limits: Retrobike's XT 1989 PDF and direct shell downloads of
Shimano's BR-M733 drawing returned 403; the Shimano drawing remained available
through the document browser. Do not repeat the same blocked downloads without
a new retrieval lead. Task-created scans, renders and HTML were removed after
recording URLs/pages; the SQL retained for approval was removed after the
application below.

### Peugeot Express brake source hunt — 2026-11-22

- **Alpine Express 22591:** the French [1989 Adult VTT brochure, scan 5](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201989%20France%20Adult%20VTT%20Brochure/Peugeot%201989%20France%20Adult%20VTT%20Brochure%20Pg5.jpg)
  shows the pink/grey VTT 4B Z with 18-speed Exage Mountain. The Australian
  [1988–89 catalogue, p.13](https://www.bikeboompeugeot.com/Brochures%20Australia/Australia_1988_1989_Page_13.jpg)
  lists Exage Trail at the front and a U-brake at the rear for VTT 4BW,
  without a caliper code. It also specifies different hubs and tyres from
  the [Dutch build](https://www.peugeotshow.com/1989nl/1989nl_22.jpg).
  The [pink/grey owner example](https://www.velovintageagogo.com/t21485-peugeot-alpine-express-1989)
  reports the same Maillard Diabolo hubs and Mavic Oxygen rims as the Dutch
  catalogue, and its [side photo](https://i.servimg.com/u/f88/17/13/45/36/img_2028.jpg)
  shows a chainstay-mounted silver rear brake. Its model stamp and the
  assembly around both pivots are obscured. Current candidates remain
  BR-M451, BR-M452 and BR-M453. A stamped caliper on a matching original
  build or a coded Peugeot parts list would identify the fitment.
- **Europe Express 22594/22595:** the [French 1989 catalogue, scan 6](https://www.bikeboompeugeot.com/Brochures%20France/Peugeot%201989%20France%20Adult%20VTT%20Brochure/Peugeot%201989%20France%20Adult%20VTT%20Brochure%20Pg6.jpg)
  explicitly specifies the pink/purple VTT 6B Z with 21-speed Deore XT II.
  The [Australian p.13](https://www.bikeboompeugeot.com/Brochures%20Australia/Australia_1988_1989_Page_13.jpg)
  lists 18-speed XT, a Deore XT front brake and a rear U-brake for VTT 6BW,
  without brake model codes. The [Dutch p.24](https://www.peugeotshow.com/1989nl/1989nl_24.jpg)
  shows the silver/grey 18-speed build and its rear brake detail. The side
  view shows the chain deflector and Deore XT lettering but leaves the
  model stamp and the area spanning the two brake bosses out of view.
  Shimano's [XT II brochure](https://www.goatsurfer.com/assets/Shimano_1989.pdf)
  specifies the BR-M733 Power Plate. The earlier [BR-M731 parts sheet](https://manualzz.com/doc/53869025/shimano-br-m731-rem--u-rem--exploded-view)
  also lists a Shark Tooth, so the accessory is insufficient to identify
  the generation. A [German specimen listing](https://www.kleinanzeigen.de/s-anzeige/peugeot-europe-express-reynolds-531-mtb-xt-m-730-732-retro-26-/3054158711-217-7701)
  reports BR-M731 and Rigida CTX-500 wheels. The Dutch table specifies
  CTX 10 rims and the listing gives no factory provenance for the brake.
  A coded Dutch parts list or stamped calipers on a matching original
  build would distinguish the candidates.

No DB, CSV or linking rule changes were applied in this hunt.

### Miyata and Peugeot brake fitment evidence — 2026-12-07

- **1986 Miyata Ridge Runner rear (22585).** The Dutch Koga-Miyata Ridgerunner specification independently names an XC centre-pull under the chainstays, paired with the same NGC-982 front. The Dutch build has its own finish and equipment, and its catalogue photograph appears to show a rear brake on the seatstays. The Dutch text gives neither a brake code nor a spring description. For the US build, seek a published close-up showing the original XC CB-6100's external bow spring or the XC Sport CB-6600's internal coil assembly. [Koga-Miyata Dutch catalogue, p. 18](https://www.koga.com/files/7/0/4/Koga_Brochure_1986.pdf#page=18) · [Miyata US catalogue, p. 11](https://velobase.com/CatalogScans/Miyata1986_01-12.pdf#page=11) · [SunTour Inside Line, Fall 1985, p. 3](https://mombatbicycles.com/85XCSport3.jpg).
- **1989 Dutch Peugeot Alpine Express rear (22591).** The Dutch table and portrait show the chainstay-mounted Exage Mountain U-brake on the pink/grey build. US p. 17 also specifies an SLR U-brake, Maillard Diabolo hubs, Mavic Oxygen rims and the same six-sprocket sequence. The listed US colour and tyres differ from the Dutch table, and the US brake detail shows the front caliper. Shimano pairs BR-M451 with the SLR-capable BL-M450 lever in P-94 and lists both BR-M452 and BR-M453 for SLR in R-57, so the US wording does not select a rear code. A legible rear caliper stamp or a Dutch parts list is needed. [Dutch model page](https://www.peugeotshow.com/1989nl/1989nl_22.jpg) · [Dutch specification, pp. 30](https://www.peugeotshow.com/1989nl/1989nl_30.jpg) and [31](https://www.peugeotshow.com/1989nl/1989nl_31.jpg) · [US catalogue, p. 17](https://ebykr.com/wp-content/uploads/2026/11/ebykr-peugeot-catalog-1989-us-p17.webp) · [Shimano BR-M451 instructions](https://si.shimano.com/en/pdfs/si/P-94/SI-P-94-000-00-ENG.pdf) · [Shimano SLR compatibility, R-56](https://si.shimano.com/en/pdfs/si/R-56/SI-R-56-000-00-ENG.pdf) and [R-57](https://si.shimano.com/en/pdfs/si/R-57/SI-R-57-000-00-ENG.pdf).
- **1989 Dutch Peugeot Europe Express brakes and hubs (22594/22595/17352).** The period *Vélo Vert* range list distinguishes VTT 6 BW with XT from VTT 6 BZ with 21-speed XT II. The French Peugeot ad pictures the 6 BZ. US p. 14 specifies the XT II build with an SLR front cantilever and a seven-speed 13–30T Hyperglide cassette. The Dutch table gives 18 speeds, XT and six sprockets at 14–32T. The UK 1988 Montana VTT6BW shares the six-speed endpoints and shows similar rear-brake hardware, but its close-up leaves the gap between brake bosses obscured too. Shimano's 1989 German catalogue lists BR-M730 and BR-M731-A under six-speed XT, and BR-M732 and BR-M733 under XT II. The Dutch photographs do not establish the caliper codes or show enough of the rear assembly to confirm the BR-M733 booster across the bosses. Seek a front caliper marking, a view of both rear pivots and the bridge between them, or a coded Dutch parts list. The cluster inset still leaves the rear attachment unresolved. [Vélo Vert range list](https://forum.tontonvelo.com/download/file.php?id=112779&mode=view) · [French advertisement](https://forum.tontonvelo.com/download/file.php?id=112778&mode=view) · [US catalogue, p. 14](https://ebykr.com/wp-content/uploads/2026/11/ebykr-peugeot-catalog-1989-us-p14.webp) · [Dutch portrait and details, p. 24](https://www.peugeotshow.com/1989nl/1989nl_24.jpg) · [UK Montana, p. 19](https://www.peugeotshow.com/1988gb/1988gb_19.jpg) · [Shimano 1989, PDF p. 11](https://vintagecannondale.com/cannondale/shimano/Shimano89e.pdf#page=11) · [BR-M733 parts drawing](https://si.shimano.com/en/pdfs/ev/BR-M733-0907/EV-BR-M733-0907A.pdf).

**Ridge Runner follow-up, 2026-12-14 (read-only).** The [ragandbone copy of the 1986 US catalogue, PDF p. 11](https://www.ragandbone.ca/PDFs/Miyata%20Catalogue%20PDFs/Miyata%20Catalogue%2086.pdf#page=11) embeds a 1158 × 1598 image, lower resolution than the 300 dpi VeloBase original already reviewed. Its copy reads "Suntour XC brake, the strongest yet devised for a mountain bicycle". There is no brake on the seatstays, and the chainstay rear is hidden behind the chainrings and crank. The "XC Sport, chainstay mount rear" wording of linked spec 22583 belongs to the 1986 US Peugeot Orient Express (source 310), not to this Miyata catalogue, so the two specs do not form a contrast within one catalogue. Web searches for a 1986 magazine test of the Ridge Runner found only owner and forum posts, which include Koga-Miyata accounts of U-brakes. No 1986 SunTour catalogue is registered between Edition No. 63 (c. 1985) and the 1987 dealer catalogue, and searches found none. A 1986 SunTour range listing would show whether CB-6100 XC was still offered alongside CB-6600 XC Sport. No database changes.

Live readback confirmed NULL for the four brake specs and **17352 → 3550**, the existing HB-M730 front-hub link on the combined hubs spec. No database, CSV or generator changes were made.

### Ridge Runner rear brake and 1986 XC availability — 2026-12-16

The [1986 XC comparison](../../../ingest-component-catalog/references/known-catalogs/suntour.md#xc-and-xc-sport-in-1986--2026-12-16) answers the availability question from 14 December. The original XC and XC Sport were both offered that season. The previous 1985 end date for 1052 cannot rule out CB-6100 on the Ridge Runner.

The US [Miyata table, p. 23](https://velobase.com/CatalogScans/Miyata1986_13-24.pdf#page=11) gives XC for the rear brake. The adjacent Terra Runner's XC-Sport designation belongs to its derailleurs. In the [300 dpi portrait, p. 11](https://velobase.com/CatalogScans/Miyata1986_01-12.pdf#page=11), the near arm appears edge-on below the chainstay and runs behind the chainring. Neither its spring nor the hole count between pivot and roller is readable. A face-on view from below could distinguish the three holes of the original XC from the two on XC Sport even if the spring is hidden. Live readback confirmed 22585 unlinked and the Orient Express rear 22583 linked to 1058.

### Orient Express CB-6600 application — 2026-11-15, user approved

- Existing Rear Brake spec **22583**, bike **897**, label **52**, source
  **310**, exact value `SunTour XC Sport, chainstay mount rear`: component_id
  **NULL -> 1058**. Added the exact **1986 Orient Express** generator override.
  Preserved source/value/spec ID, CSVs and the already-linked AT-50 front.
- Component **1058** year_from **1987 -> 1986**, source_ref **91 -> 310**;
  year_to **1988**, title, description, source_id and all other fields unchanged.
  To restore, set spec component_id back to NULL only guarded by its current
  1058, identity/value/source; restore component year_from/source_ref to 1987/91
  guarded by the new 1986/310 and unchanged 1988 end. No component insert/merge.
- Actual generator comparison through integrated matching across **93 loaded
  CSVs / 20,600 specs**: exactly this one NULL -> 1058 mapping changed;
  generated links **7,326 -> 7,327**. `bike-update.sql` was untouched. The
  earlier review's other five NULL halves remain NULL in both generated and
  live data. Verified the new override does not apply to other bikes or years.
- Guarded transactional SQL affected **one component and one spec**; rerun
  affected **zero**. Live readback confirms 1986–1988, both source references
  310, one Rear Brake spec and correct target. Consistent-snapshot quality
  checks found **zero findings** on 1058 and all its linked specs. `npm test`
  passed all nine test files and `git diff --check` passed. Temporary SQL,
  comparison script and snapshots removed after validation.

## TODO link drift review — 2026-11-17

Bounded review of the open generator/live-DB drift task, using the maintained
reports and existing catalogue decisions. Initial review made no DB writes; the two
subsequently approved backfills are recorded below. No component definition/date
changes. Baseline quality report at 08:31 UTC: zero structural errors;
1,948 review findings (1,563 incomplete dates, 326 linked date conflicts, 35 broad
Freewheel labels and 24 descriptions at the field limit). These are dated findings,
not proof that all stored identities are correct.

Generator corrections:

- Enforced existing NULL decision on Peugeot PX 10 saddle **7624**, `Brooks
  Professional or Ideale 90`; added NULL guards on Zeus Z 66 tyre **44**,
  `D'Alessandro Super-Cross Tubulars`, and Falcon chain specs **16332 / 16352**,
  `Black`. Reasons are in `../link-decisions.md`. Suppressing these proposed
  matches preserves the stored NULLs; no links were deleted.
- Restored reviewed 1987 Peugeot tyre mappings: **15097, 15118, 15138, 15157,
  15177, 15196, 15216, 15235, 15254, 15273, 15292 -> 9498 Hi-Lite Road**;
  **15699 -> 6836 Hi-Lite Pro**; **15719 -> 6835 Hi-Lite Comp**. Exact wording
  and 1987 scope distinguish these from the broader `Michelin Hi Lite` **10530**,
  which made substring matching ambiguous. Existing Peugeot 1987 FR/US notes
  record the named tyre identifications and source tables; no new model inferred.
- Restored **2294 -> 4913 Ambrosio Montreal Durex**, exact 1986 Cinelli 840
  SLX Competition wording. The original Cinelli notes explicitly record the
  Durex match; broader `Ambrosio Montreal` **10606** must not displace it.
- Restored **18750 -> 5899 Shimano SP-7200, Dura-Ace EX**, 1986 Team Miyata.
  Later bike-scoped overrides omitted 1986, forcing NULL despite the prior
  stored pick. Added 1986 to the existing Team Miyata range; other bikes remain
  excluded. See Miyata's original 1986 pp.22-23 transcription/decisions.

Validation: compared every loaded local CSV against one fixed read-only DB
snapshot (96 catalogues, 21,176 uniquely paired specs). Exactly 19 generated
mappings changed: four unsupported proposals became NULL; fifteen previously
stored/reviewed links were reproduced again. Findings went from six gains / 33
losses to two gains / 18 losses; zero changed targets, missing identities or
ambiguous identities. Every remaining finding was identical to baseline.
`npm test` passed all eleven test files, including regression cases for unique
wrong candidates, broader competing titles and bike/year scope. SQL generation
was not invoked; existing `bike-update.sql` was not overwritten.

At the initial review, remaining losses were unresolved identity questions;
subsequent approved removals are recorded below:

- **16 generic Huret Rival rear specs on 4401**: 13958, 14439, 14782, 14801,
  15123, 15143, 15182, 15744, 15762, 8783, 8806, 16412, 16584, 16604, 16624,
  16662. The subsequent US Peugeot reviews moved Ventoux **15762** to **8957**
  and cleared Comete **15744**. The other fourteen retain their links pending
  distinguishing evidence. [Ventoux evidence](../../../ingest-component-catalog/references/known-catalogs/huret.md#1987-us-ventoux-detail-recovered--2026-11-17-correction-applied) · [Comete evidence](peugeot.md#1987-us-comete-catalogue-comparison--2026-12-06).
- **12943**, 1982 Battaglin Alessandro `Nisi Corsa`: 5131 versus later 10608
  Corsa Toro constructions; plain Corsa does not establish eyelets/construction.
  Subsequent source review below led to the approved 5131 -> NULL correction.
- **19546**, 1991 Bianchi Grizzly `SunTour XC-Pro`: stored 3628 is a threaded
  rear freewheel hub, whereas this bike's cluster is mapped as a cassette.
  Subsequent source review below led to the approved 3628 -> NULL correction;
  the cassette mapping itself is inferred, not independent mechanism evidence.

Two NULL backfills **applied 2026-11-17, user approved**:

- **59 -> 11136**, Zeus Z 59, `D'Alessandro Mondiale Tubulars`: exact named
  model, compatible 1973 availability (Brügelmann 1973, source 399); no competing
  Mondiale component row. Bike provenance is Zeus No.102 (1973), source 33.
- **18873 -> 11151**, 1986 Miyata Pista, `SUGINO Astron track 50 teeth`:
  implements the existing Astron generator/catalogue decision and pending Nashbar
  follow-up. The row already spans 1981-1986; no date extension required.

The guarded transactional SQL changed exactly two `bike_spec` rows; its second
run changed zero. Readback confirmed spec **59**, bike **4**, source **33**,
Tyres `D'Alessandro Mondiale Tubulars`, changed **NULL -> 11136**; spec **18873**,
bike **1101**, source **349**, Crankset `SUGINO Astron track 50 teeth`, changed
**NULL -> 11151**. Sources, text, labels, bikes and component dates/definitions
were preserved. Specs **44 / 7624 / 16332 / 16352** remain NULL.

Restoration, only if deliberately justified: set each component link back to
NULL guarded by the same spec/bike/source/label/exact text, expected current
component (11136 or 11151), and bike title/year (Z 59/1973 or Pista/1986).

Post-application quality check at **08:39 UTC**: zero structural errors and the
same 1,948 review findings by check. All 96 loaded catalogues / 21,176 specs
compared: 21,158 unchanged, zero gains or changed targets, and the same 18
unresolved losses listed above; no missing or ambiguous identities. Completed
backfill tasks removed from TODO, including the older Zeus candidate entry.
SQL and all task scratch files removed after validation.

### Next drift questions — 2026-11-17, link removals applied

Re-read original Bianchi p.9, SunTour 1990 p.10 and Battaglin Alessandro sheet;
source URLs and identity/restoration details are in `bianchi.md` (Grizzly hub
review) and `battaglin.md` (Nisi Corsa review). **User approved and applied**:
**19546: 3628 -> NULL** and **12943: 5131 -> NULL**.
No numbered replacement is established. In particular, Grizzly's stored cassette
link is an inference, so it cannot justify choosing a specific freehub.

Added scoped NULL guards for Grizzly/1991 `SunTour XC-Pro` hubs and
Alessandro/1982 `Nisi Corsa` rims, with normal matching preserved outside each
bike/year. Regression tests cover a unique candidate and scope boundaries.
Fixed read-only snapshot comparison across 96 loaded catalogues / 21,176 specs
was identical before/after: zero gains or changed targets, 18 unresolved losses,
no missing/ambiguous identities. `npm test` passed all eleven test files.
Read-only preflight matched exactly the two intended rows with the complete
SQL guards before application. Generator SQL was not invoked.

Checked all generic Rival bikes' stored gearing: no further proven capacity
conflict; six have incomplete tooth ranges. Exact follow-ups recorded in Huret
notes and TODO; no generation/cage identification made and no Rival links changed.

Guarded transactional SQL changed exactly two `bike_spec` rows; rerun changed
zero. Readback confirmed both NULLs, original values/labels/sources, and Grizzly
cluster 19547 still on 1222. Restoration details and old links are recorded in
the brand notes above; restore only if deliberately justified by new evidence.

Post-application quality check at **08:47 UTC**: zero structural errors and the
same 1,948 review findings by check (1,563 incomplete dates, 326 date conflicts,
35 broad Freewheel labels, 24 descriptions at limit). All 96 loaded catalogues /
21,176 specs compared: 21,160 unchanged, zero gains or changed targets, and
16 remaining losses, all generic Rival rears; no missing/ambiguous identities.
Completed application task removed from TODO; the actual identity evidence
still needed remains open. SQL and all task scratch removed after validation.

## Maker-only bike spec link audit — 2026-11-30

A read-only database snapshot found 53 linked maker-only specs across 30 bikes,
17 spec catalogue sources and seven bike brands, out of 9,153 linked specs.
The scan matched the complete value against stored maker names and known
aliases, allowing case, punctuation, spacing and accent differences. Manual
review excluded 11 Mundialita saddle specs because that is the model name in
their context. Three Unicanitor saddle specs (3980, 19235, 22994 → 5326) name
the saddle line and were kept outside the maker-only count.

Every one of the 53 links was reproduced by the current generator with an
empty list of component-title candidates. The explicit overrides run before
the maker-only substring guard added in `b839fe9`. Exact title matches also
precede that guard. Regeneration only backfills NULL component IDs, so a
generator correction alone cannot clear links already stored. Of these 53
specs, 38 carry a November 29 update date. The stored IDs corroborate that
the Falcon reviews restored six `Campagnolo` links cleared on November 8
(2347, 2356, 5069, 5078, 19232, 19236). Older examples include the 1993
Bianchi Rohloff chain override from `e4c24a4`.

| Bike brand | Affected spec IDs and current component IDs |
| --- | --- |
| Bianchi | 1006/1085 → 5883, 1435/1469/1486 → 1396 |
| Colnago | 5566 → 1065, 5567 → 474 |
| De Rosa | 6033 → 6881 |
| Falcon | 2347/5069/23216 → 573, 2354/2400/2457/5076/5120 → 6487, 2356/5078/19236/23208/23224 → 3708, 5070 → 2297, 5071/19230 → 4125, 5119 → 2801, 19141 → 6488, 19232 → 1496 |
| Kalkhoff | 827/878/895 → 3391, 830 → 5553, 844/861 → 8264, 845/862 → 4014, 881/898 → 5529 |
| MBK | 25381 → 3112, 25382 → 1168, 25384 → 1883, 25389 → 585, 25390 → 2314, 25392 → 1515, 25393 → 3719, 25394 → 5764, 25395 → 3277, 26383/26399/26415 → 7569 |
| Peugeot | 7689/9476 → 2895, 13929 → 3961, 14530 → 386 |

Existing catalogue notes document materially different levels of identification.
The 1989 De Rosa photograph shows both Corsa CX and Squadre Prof markings for
spec 6033. The 1981 Kalkhoff saddle spec 830 prints Selle Royal while the bike
photo shows a Corsaire saddle, and the review describes the linked Selle San
Marco as a possible supplied variant. The 1986–87 MBK Pro Race brake spec 25382
prints Weinmann, and the review says the MBK source leaves Carrera 400 versus
600 unresolved. The 1978 Falcon pedal spec 19236 also has two documented cage
variants. [De Rosa evidence](derosa.md#1989-catalogue-component-link-review--2026-11-29) · [Kalkhoff provisional links](kalkhoff.md#provisional-links-applied) · [MBK fitment evidence](motobecane.md#provisional-links-and-source-evidence).

Apply the [maker-only spec rule](../link-decisions.md#maker-only-bike-specs)
when reviewing corrections. A supported family name does not by itself
identify the particular variant linked today. This audit made no changes to
live data, generator mappings or catalogue CSVs.

### Corrections applied — 2026-11-30

On user approval, a guarded transaction updated all 53 spec IDs above. The
six rows below received model or family wording in `value_text`, and four
retained their links. Readback verified all values and links, with the existing
spec IDs, raw labels and source references preserved. The printed cells remain
in the catalogue CSVs. Replaying the identical update affected zero rows.

| Spec IDs | Printed cell | Applied spec and link | Basis |
| --- | --- | --- | --- |
| 2347, 5069 | Campagnolo | Campagnolo Record 2040 / 2040/1 → 573 | The named Nuovo Record build and shared photograph support the pre-CPSC Record caliper family. Record 573 covers both reaches. [1974 Falcon review](falcon.md#1974-catalogue-component-link-review--2026-11-29) |
| 19141 | Cinelli | Cinelli 1A (early version) → 6488 | Falcon's own 1970 parts catalogue pairs CS.1/A with the Model 76's documented Giro d'Italia bar, consistent with the photo. [Falcon parts catalogue, p. 10](https://falconrestorebike.wordpress.com/wp-content/uploads/2023/07/1970-falcon-parts-catalogue.pdf) |
| 6033 | Vittoria | Vittoria Corsa CX Squadre Prof → 6881 | Both marks are readable in the catalogue close-up. [De Rosa review](derosa.md#1989-catalogue-component-link-review--2026-11-29) |
| 881, 898 | Selle Royal | Selle Royal Sprint → NULL | The Touring photos show Sprint. They do not distinguish the v1 and v2 shells. [Kalkhoff review](kalkhoff.md#provisional-links-applied) |

The other 47 specs kept their printed wording and their links were cleared.
The Falcon assumptions
depend on nearby catalogue editions, period group defaults or parts with
unresolved variants. This includes the 1973/1978 derailleur specimens and
1037 versus 1037/A pedal cages. Kalkhoff hub photos show flange features shared
by competing models. Its SunTour group crosswalk leaves pedal and hub alternatives,
and the Amateur 05 S saddle photo conflicts with the table. The Raid's Universal
hardware resembles the International but lacks a readable model marking or rear
caliper view. MBK's Stronglight, Weinmann and Campagnolo links rely on similar
builds, and its Shimano headset links rely on group charts without identifying
marks on the bikes. The older Bianchi and Peugeot links rely on era, other
equipment or neighbouring catalogue examples. [Falcon reviews](falcon.md#1973-catalogue-component-link-review--2026-11-29) · [Colnago Raid](colnago.md#1986-raid-component-link-review--2026-11-29) · [MBK evidence](motobecane.md#provisional-links-and-source-evidence).

The generator checks maker-only values before overrides, exact matches and
integrated brake-lever fallback. The documented model names above are scoped
to source, bike, label and original cell. An import counts the printed and
expanded values as the same existing spec. The Mundialita and Unicanitor
saddle names keep their existing catalogue mappings.

Compared the generator before and after across 118 loaded catalogues and
24,866 specs. Exactly the 53 reviewed rows changed. With the proposed values
and links on a local copy of the database snapshot, the generator/live report
returned the same 15 pre-existing link losses and no missing, changed-target
or ambiguous rows. All 14 Node test files passed. MySQL EXPLAIN accepted the
update and a read-only preflight matched the exact 53 old rows with no duplicate
target values. After application, live comparison across the same 118
catalogues and 24,866 specs reproduced the 15 pre-existing link losses. None
involved this change. The maker-only scan of 9,104 linked specs found zero
maker-only values and confirmed the 14 Mundialita and Unicanitor saddle
links. Integrity reported zero errors. Linked-date conflicts fell from 167
to 166 and the other review counts stayed the same. All 14 Node test files
passed after application.

To restore deliberately, use the original component IDs in the audit table
above and the printed values in the six-row correction table. The other 47
values stayed as printed. Guard the update by spec ID, source, current value
and current link. Revert the matching generator corrections if restoring live
data.

## Bikes described by groupset alone

On 13 December 2026 the live catalogue had 27 rows labelled `Groupset / Components`. To find bikes where that was the only drivetrain and brake identification, we also searched original labels and group terminology in free text and inspected builds without substantive crank, brake, control, derailleur, pedal, hub, chain or sprocket specs. Frame, wheel, tyre and accessory details can coexist with a groupset-only drivetrain. Five Pinarello rows retain a groupset raw label but now describe rear derailleurs. The 1984 Bianchi Nuovo Racing says “Not Specified” in its groupset field. Neither kind belongs on this list.

| Bike ID | Edition and build | Group spec ID and displayed value | Research result |
| --- | --- | --- | --- |
| 1594 | 1971 Gazelle AE2 Zeus, Dutch trade | 27661 · Zeus | Clement Criterium Cotone tyres known. Seek a labelled AE2 Zeus build sheet or contemporary test. |
| 1605 | 1972 Gazelle AE2 Zeus, Dutch retail | 27820 · Zeus | Tubulars supplied. The illustrated folder covers several builds. |
| 1614 | 1973 Gazelle AE2 Zeus, Dutch retail | 27947 · Zeus | Tubulars supplied. The Zeus advertisement and frameset options do not identify the installed parts. |
| 367 | 1982 Bianchi Super Leggera, US | 6641 · Campagnolo Nuovo Record and Super Record | Seven photographed or printed component descriptions added. |
| 370 | c.1988 Bianchi C-4 Project, US | 6666 · Campagnolo C-Record | Seven photographed component descriptions added. Wheelset spec 6665 identifies both Ambrosio by Logos discs and links the front to 6951. |

[Gazelle edition evidence](gazelle.md#ae2-zeus-equipment-search) · [Applied Bianchi specifications and source photographs](bianchi.md#super-leggera-and-c-4-project-catalogue-photographs)

For a subsequent pass on **partially specified** bikes, the Gazelle AE2 Campagnolo (1593, 1604, 1613) already has a Record rear derailleur and Universal 51 brakes. The 1982 Racetandem (1584) already has several component descriptions alongside its Galli group. A separate problem is identical group text copied into individual fields, for example Bottecchia Professionale 1345. Those cases need a comparison with what the bike catalogue actually specifies for each field.
