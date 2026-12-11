# Vredestein catalogs processed so far

## R. J. Chicken & Sons trade catalogue, Vredestein section — 7 November 1979 (Tyres_from_R_J_Chicken_catalogue_1979-11-07.pdf, 6 pp, scan, no text layer), data_source id 179

- Source: https://www.icenicam.org.uk/library/Vredestein/Tyres_from_R_J_Chicken_catalogue_1979-11-07.pdf
  (IceniCAM, found by browsing the folder listing; each company folder holds
  its own extract). The Vredestein section (cat. pp. 41-42) of the UK
  distributor R. J. Chicken & Sons Ltd's trade catalogue; the same 7 Nov 1979
  catalogue as Maillard (data_source 104), Selle Italia (176) and Sedis (177).
  PDF pp.: 1 catalogue index, 2 blank, 3 = cat. p. 41 (Slimline Sprint), 4 =
  cat. p. 42 (quote, Butilux tube, Vredestein / Weinmann rim), 5 = the pink
  trade price sheet (cat. p. 68, Vredestein covers and tubes bottom left),
  6 IceniCAM cover.
- Dated by filename (7 Nov 1979); a UK distributor listing is a first-
  appearance record, not a start date. The 700C size is flagged "NEW".
- Only one tyre: the Slimline Sprint, "the new concept high quality sports
  tyre", 27 x 1-1/4 x 1-1/16 (25-630), an ultra-lightweight narrow-section
  tyre for 14mm rims, ribbed racing tread, transparent gumwall sides, a body
  of long-fibre Egyptian cotton, 13oz, "no wider than a new penny", quoted
  as "thoroughly recommended for fast touring ... Cyclist Touring Club".
  Also sold as 28 x 1-5/8 x 1-1/16 (700C). Trade prices 2.55 per tyre in
  packs of 25 (both sizes); Butilux tubes 1.00 in packs of 20.
- Existing Vredestein rows before this pass (brand 660, both bare velobase,
  untouched): 6905 Fortezza TriComp (1980-90), 6906 Trimmer Cross (1970).
- Inserted (1979-1979, UUID source_id, source_ref 179, group_id NULL): 8771
  "Vredestein Slimline Sprint (27 x 1-1/4 x 1-1/16)" and 8772 "Vredestein
  Slimline Sprint (700C)", two rows because the sizes are different tyres
  (630mm and 622mm bead seat); search_text for both is "Vredestein Slimline
  Sprint".
- No existing rows updated, deleted or merged; no bike_spec links changed.
- Does not help link the kept Raleigh bikes: five specs name "Vredestein
  700 x 20C Racer High Pressure" (also "Racer HP"), which is not in this
  catalogue, so they stay unlinked until a source for that tyre turns up.
- Out of scope: Butilux inner tubes (presta, about 4oz; no Tubes category),
  the special thick rubber rim tape ("NEW"), the Vredestein / Weinmann rim
  photo (a joint-development caption with no model; see the Weinmann
  section of the same catalogue).

## Racer MK II dealer advert, 10 May 1989

Jan Terpstra’s cycle shop advertised the Vredestein **Racer MK II** as a replacement tyre in the *Leeuwarder Courant*, 10 May 1989, printed p. 27. Item 5 (“Leeuwarden”) in the centre-left column lists **28 × 1** and **28 × ¾**, normally **ƒ36.95 each**, on offer at **two for ƒ40**. The original print clearly reads **MK II**. Delpher’s OCR reads `MX II` and garbles the smaller fraction. Searching for the maker and Racer separately, then reading the page image, recovered the listing. [Original page](https://resolver.kb.nl/resolve?urn=ddd:010566953:mpeg21:p027) · [Dealer advert](https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:010566953:mpeg21:a0060).

The listing independently documents the second Racer generation. Gazelle’s Tour de l’Avenir sheet pairs the Racer’s **¾-inch** designation with **20-622**. Raleigh’s January 1988 UK *Lightweights* brochure, printed p. 11, supplies the **Racer II, 700 × 20C** wording for specs 17877, 17895, 17913 and 17931. Together these support review of the narrow MK II tyre for those four bikes. The advert gives no tread or sidewall specification. The earlier Racer HP fitments and the later Mk 3 each have separate evidence. The newspaper page, detail crop and Gazelle size reference are preserved in `bike_specs/_sources/vredestein-racer/`. [Gazelle size reference, scan 4](https://ebykr.com/wp-content/uploads/2026/11/ebykr-gazelle-racing-brochure-1988-p04-scaled.webp) · [Raleigh specification, spread 6](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1988.html).

### Reconciliation of the 20-622 Racer MK II

The live Tyres category (23) has four Vredestein (660) records: Fortezza TriComp 6905, Trimmer Cross 6906 and Slimline Sprint 8771/8772. The title and description search found no Racer II equivalent. The Jan Terpstra advert has no existing source registration. The prepared change registers it as a Dutch advertisement and adds one tyre using Raleigh’s title **Vredestein Racer II, 700 x 20C**, with the dealer’s **Racer MK II** wording and **28 x 3/4 (20-622)** in the description. The observed dates are 1988–89. The proposed links are 17877 (Record Ace Moderne), 17895 (Road Ace Select), 17913 (Team Competition) and 17931 (Corsa), all previously NULL and all from source 322. The separate 28 × 1 dealer size has no part in this reconciliation.

An in-memory generator comparison across 121 loaded catalogues and 25,397 specs produced exactly the four proposed links. Eight generic Peugeot and MBK tyre specs previously matched the proposed title on size alone in simulation. The generator now excludes the bare size. The five earlier Racer HP/High Pressure specs retain their NULL links. The other generator findings matched the baseline and all 14 tests passed. Live application is pending approval.

## Racer II and Dutch Racer fitment evidence — 2026-12-04

Printed p. 11 of the January 1988 UK Raleigh *Lightweights* brochure lists **Vredestein Racer II, 700 × 20C** for Record Ace Moderne, Road Ace Select, Team Competition and Corsa. Live readback found that wording on specs **17877, 17895, 17913 and 17931**, all with NULL links and source **322**. The German 1988 Raleigh catalogue's indexed OCR also contains the name, transcribed as `Racer Il`, and the word `reflektierend` in the tyre column. Its page scan was unavailable, so the OCR does not verify which version or row the reflective wording describes. [UK catalogue, spread 6, printed p. 11](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1988.html) · [German catalogue OCR](https://www.velopedia.online/Document/Show/1517).

The revised Dutch Gazelle racing brochure, attributed to about 1988, specifies **Vredestein Racer ¾″ (20-622)** wire-bead tyres for the Tour de l’Avenir on scan p. 4. Scan p. 6 names the Racer ¾″ on the Champion Mondial Race and as the clincher option for the E2 Sport. A dated Leo Smit advert for the Gazelle Race Trophy in the *Prins Hendrik Krant* of 14 September 1988, p. 2, specifies **Vredestein Racer**, 20 mm, wire bead and reflective sides. These Dutch sources document fitment at the Racer family level. The variant suffix and the link between Raleigh's Racer II and the Gazelle tyres remain unverified. [Gazelle scan p. 4](https://ebykr.com/wp-content/uploads/2026/11/ebykr-gazelle-racing-brochure-1988-p04-scaled.webp) · [Gazelle scan p. 6](https://ebykr.com/wp-content/uploads/2026/11/ebykr-gazelle-racing-brochure-1988-p06-scaled.webp) · [Leo Smit advert](https://cdnc.heyzine.com/files/uploaded/v2/3762ca833d990b3913335e95968410b24b7c62ed.pdf#page=2).

The live Vredestein component records cover Fortezza TriComp (6905), Trimmer Cross (6906) and the two Slimline Sprint sizes (8771/8772). The earlier UK Raleigh Racer HP/High Pressure fitments have five NULL links (4645, 4693, 6118, 6142, 6166). The shared size does not establish a cross-reference between those tyres, Racer II and the modern retailer's Mk 3 specimen. The IceniCAM Vredestein folder supplies the 1979 Chicken extract only. A seller listing for a 112-page R. J. Chicken components catalogue described as 1980s is a holder lead for a later edition. Its imprint, contents and tyre pages remain unverified. The [Jan Terpstra advert](#racer-mk-ii-dealer-advert-10-may-1989) subsequently supplied the second-generation dealer listing. No database changes. [IceniCAM Vredestein holdings](https://www.icenicam.org.uk/library/Vredestein/) · [R. J. Chicken catalogue holder lead](https://www.ebay.co.uk/str/recycleleicester/VINTAGE-RETRO-PARTS-GENERAL/_i.html?_pgn=2&store_cat=43632115011) · [Mk 3 specimen listing](https://www.pedalpedlar.co.uk/products/u-typ-r20v-vredestein-racer-mk-3-black-skin-vintage-700-x-20c-road-tyres).

**Follow-up, 2026-12-05.** Standard and extended web searches for `Racer II` with the 700 × 20C and 20-622 sizes returned only the Mk 3 and Volante retail listings. Ebykr's catalogue transcriptions add fitments at family level and no Racer II. These were read from the transcriptions and the scans were not opened. The UK Raleigh *Lightweight* catalogues for 1989 and 1990 print `700 x 20C reflective` with no maker or model, and the 1989 edition shows Vredestein in its supplier logo panel. The 1987 *Handbuilt Lightweights* and 1990 transcriptions do not contain the Vredestein name. The German Gazelle brochure of about 1989 gives `Vredestein Racer 1″` wire-bead tyres with reflective sidewalls for the Tour de l'Avenir and Stelvio, and the 1991 Gazelle *Raceframes* folder moves to `Vredestein Vuelta 1″ (25 mm)`. The recovered [1990 Brügelmann text](../source-hunts.md#brügelmann-missing-editions--2026-11-19-source-hunt) names Vredestein only as the tyre maker on three complete-bicycle pages and has no Racer entry. No later R. J. Chicken scan surfaced. No database changes. [Raleigh 1989](https://ebykr.com/library/raleigh-1989-lightweight-catalog/) · [Raleigh 1990](https://ebykr.com/library/raleigh-1990-lightweight-race-catalog/) · [Gazelle c. 1989](https://ebykr.com/library/gazelle-rennfahrrader-brochure-1989/) · [Gazelle 1991](https://ebykr.com/library/gazelle-raceframes-1991/).

## Racer family dating from Dutch newspapers — 2026-12-04

A Delpher newspaper search (KB SRU, `DDD_artikel`) found 33 articles matching `vredestein racer`. None contains `Racer II`, `Racer 2` or a Mk 2 form. The `vredestein and mk2/mk3` hits are share-price tables. The dated text gives the family sequence:

| Date | Source | Evidence |
|---|---|---|
| 26 Aug 1981 | [*Het Vrije Volk*](http://resolver.kb.nl/resolve?urn=ddd:010960931:mpeg21:a0299:ocr) | New Vredestein Racer wire-bead tyre in tubular sizes **20-622 and 25-622**, open sidewall, endorsed by Stichting Fiets |
| 2 Sep 1981 | [*Het Parool*](http://resolver.kb.nl/resolve?urn=ABCDDD:010847148:mpeg21:a0234:ocr) | Racer to come "soon in two sizes", with Weinmann A 125 Super X or 571 model S rim recommendations |
| 19 Oct 1981 | [*De Volkskrant*](http://resolver.kb.nl/resolve?urn=ABCDDD:010879825:mpeg21:a0125:ocr) | Tread given more rubber at the centre to reach about 4,000 km |
| 31 Aug and 10 Dec 1982 | *Limburgsch Dagblad* adverts ([Aug](http://resolver.kb.nl/resolve?urn=ddd:010592950:mpeg21:a0303:ocr), [Dec](http://resolver.kb.nl/resolve?urn=ddd:010593192:mpeg21:a0433:ocr)) | Maker advert: Racer 20-622 with Weinmann A 124 Super X, 25-622 with A 124/A 129 Super X |
| 1 Aug 1984 | [*Nieuwsblad van het Noorden*](http://resolver.kb.nl/resolve?urn=ddd:011011112:mpeg21:a0113:ocr) | Retail listing of Racer 28 × ¾ and 28 × 1 |
| 23 Jun 1990 | [*Algemeen Dagblad*](http://resolver.kb.nl/resolve?urn=KBPERS01:003090019:mpeg21:a00329:ocr) | Bike test: Racer tyres with reflective sidewalls |
| 30 Nov 1990 | [*Limburgsch Dagblad*](http://resolver.kb.nl/resolve?urn=ddd:010623945:mpeg21:a0040:ocr) | Retail listing of **Racer MK3**, separately from a reflective tyre (OCR `Traeer met reflectie`) |
| 24 Dec 1992 | [*Limburgsch Dagblad*](http://resolver.kb.nl/resolve?urn=ddd:010637443:mpeg21:a0052:ocr) | Retail listing of **Racer PRS** |

The 1981 launch and the Mk 3 listing by November 1990 leave room for a second generation in the 1988 Raleigh fitment, and the [May 1989 dealer advert](#racer-mk-ii-dealer-advert-10-may-1989) now documents it. The 20-622 size runs through the whole family, so size alone cannot identify Racer II. Web searches for `Racer II` and `Racer Mk 2` returned only car-tyre and modern bicycle pages. No database changes.
