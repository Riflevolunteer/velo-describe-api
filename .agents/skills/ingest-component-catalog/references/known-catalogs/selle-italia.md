# Selle Italia catalogs processed so far

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated full title and `Italy` prefix from 15 Selle Italia descriptions under brand 570.

- **Catalogue text kept verbatim, closing full stop added where missing:** 9084.
- **Weight-only rows:** 5468, 5471, 5472, 5479, 5480, 5499, 5507, 5509, 5510, 5511, 5512. Each weight states its VeloBase basis, measured or specified, as in the earlier batches.
- **Wording beyond the prefix:** 5483 keeps its catalogue text and now ends `336 g measured.` 5486 read `295 grams,As weighed by me` and is now `295 g measured.` Seat post 5875 keeps its size as written: `192 g, 27.2-200mm.`

The 24 bare `Title, Italy` placeholders under brand 570 were left for catalogue text.

The guarded SQL covered both brands in one file, each update keyed to the exact old description. It changed 29 rows and 0 on replay. Readback matched all 29. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after. The grouped, near and parenthetical duplicate reports for both brands were unchanged. The quality report was identical, with zero errors and no findings added or removed. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals.

Previous descriptions for restoration:

- **5468** `Selle Italia 'Peugeot', Italy, 297 grams (Actual)`
- **5471** `Selle Italia Nitrox, Italy, 222 grams (Actual)`
- **5472** `Selle Italia Nitrox genuine gel, Italy, 245 grams (Actual)`
- **5479** `Selle Italia Campionissimo Fausto Coppi edition, Italy, 374 grams (Actual)`
- **5480** `Selle Italia Century, Italy, 235 grams (Actual)`
- **5483** `Selle Italia Criterium (Buffalo Leather), Italy, 336 grams (Actual). Padded buffalo Criterium; 320 g listed, 120 g lighter than the comparable Unicanitor.`
- **5486** `Selle Italia Daytona, Italy, 295 grams,As weighed by me`
- **5499** `Selle Italia Novus Carbon, Italy, 224 grams (Actual)`
- **5507** `Selle Italia TRiMatic, Italy, 340 grams (Actual)`
- **5509** `Selle Italia Turbo (early version), Italy, 342 grams (Actual)`
- **5510** `Selle Italia Turbo (perforated), Italy, 363 grams (Spec)`
- **5511** `Selle Italia Turbo - Bernard Hinault, Italy, 352 grams (Actual)`
- **5512** `Selle Italia Turbo - Bernard Hinault (v2), Italy, 372 grams (Actual)`
- **5875** `Flite Carbon, Italy, 192 grams, 27.2-200mm`
- **9084** `Selle Italia Superlight, Italy. Criterium saddle with an ergal rail instead of steel, 240 g, in smooth padded leather or padded buffalo; billed as the world's lightest saddle.`

## Aero II saddle — Bianchi fitments, 2026-11-27

The [c.1983 Bianchi catalogue](https://bikalog.org/api/view/Bianchi/1983/bianchi-1983.pdf) names Selle Italia Aero II on the Professional; the [1985 Japan range sheet](https://ebykr.com/library/bianchi-1985-japan-range-sheet/), p.2, names it in the Speciale-II and Rekord 26 columns. The original 1985 table image was visually checked. These are bicycle-maker fitment sources, not Selle Italia technical sheets: neither establishes cover, rails, dimensions, weight or complete production dates. No existing Selle Italia Aero or Aero II saddle record was found in the live category.

Added component 12753 `Selle Italia Aero II`, brand 570, category 17, group NULL, source 42, UUID `d6261672-aeab-4115-a691-a905410d8af8`; description `Aero II bicycle saddle; construction and dimensions not established.` and 1983–85 catalogue attestations, not asserted production endpoints (1983 edition is approximate). Linked specs 927 (Professional, source 42), 5752 (Speciale-II) and 5803 (Rekord 26), both source 144, from NULL to 12753; original values retained. Added scoped generator rules. Readback confirmed all links and sources, SQL replay changed zero rows, link-decision test passed, Selle Italia near-duplicate report found no pairs, and the 118-catalogue comparison retained only the 15 unrelated pre-existing Huret losses with no gains or changed mappings. To reverse, set the three specs to NULL guarded by 12753, remove the scoped overrides and delete 12753 after checking for further links.

## R. J. Chicken & Sons trade catalogue, Selle Italia section — 7 November 1979 (Saddles_from_R_J_Chicken_catalogue_1979-11-07.pdf, 8 pp, scan, no text layer), data_source id 176

- Source: https://www.icenicam.org.uk/library/Selle_Italia/Saddles_from_R_J_Chicken_catalogue_1979-11-07.pdf
  (IceniCAM). An excerpt of the UK distributor R. J. Chicken & Sons Ltd's
  trade catalogue (tel. Watford 33027), the same 7 Nov 1979 catalogue as the
  Maillard section (data_source 104, see `maillard.md`). PDF pp.: 1 catalogue
  index (Sella Italia = cat. pp. 35-38), 2 blank, 3-6 = cat. pp. 35-38, 7 =
  the pink trade price sheet (cat. p. 68: Sedis chain, Sella Italia, Steco,
  Vredestein, Weinmann), 8 IceniCAM cover. Pages spell it "Sella Italia";
  the logo says "Selle Italia".
- Dated by filename (7 Nov 1979). A distributor's catalogue is a UK
  first-appearance record, not a start date: models may predate it abroad.
  "NEW" flags on the range intro, Condor, Anatomic, Lady and Criterium;
  Superleggera "Introduction late 1978".
- First Selle Italia source: all 57 prior rows (brand 570; 52 saddles, 5 seat
  posts) were bare velobase. **No part numbers**, models by name only; the
  price sheet gives pack size and trade price in decimal pounds
  (e.g. Grand Prix 0.95, T.I. 1.50, Sprint 3.07, Condor 4.50, Anatomic 5.55,
  Lady 5.91, Criterium 7.50, Superleggera 11.00; Condor seat pin 3.25,
  Competition seat pin 5.30).
- Updated, source_ref -> 176: 5494 retitled (see below); 5481 Condor saddle
  NULL -> 1979-1979 (352g Actual kept; catalogue 350g); 5485 Criterium
  (Suede) year_to -> 1979 (340g); 5502 Sprint suede description only (years
  1970-80, 418.5g avg kept); 5504 Superleggera NULL -> 1978-1979 (215g;
  introduced late 1978); 5501 RS year_from 1980 -> 1979 (price sheet only:
  "R.S." buffalo grain on nylon base); 5876 Condor seat pin year_to -> 1979
  (catalogue 250g replaced the unflagged velobase 260g); 5877 Condor
  (fluted) seat pin NULL -> 1979-1979 (catalogue: "also available with
  fluted stem").
- **Retitle**: 5494 "Sella Italia Grand Prix T.I." (1970, velobase) ->
  "Selle Italia Grand Prix"; search_text now "Selle Italia Grand Prix". The
  catalogue has Grand Prix (black plastic, bag loops, junior and adult) and
  T.I. (black vinyl, padded) as separate models, so the velobase row looked
  like two merged; T.I. inserted as its own row. year_from 1970 kept.
- Inserted (1979-1979, UUID source_id): 8758 T.I., 8759 Anatomic, 8760 Lady
  (saddles); 8761 Competition seat pin (title "Selle Italia Competition",
  matching the existing "Selle Italia Condor" seat pin row).
- Matched with no change: none; deleted: none. 5481 has 1 bike_spec link
  (update only, no impact).
- Left alone (absence from one catalogue is weak evidence): 5484 / 5483
  Criterium Leather / Buffalo Leather (1970), 5493 Grand Prix Professional
  (1960-70, a different, leather model), 5878 Condor fluted capped top.
- Not inserted, price sheet only (title + trade price, no spec): "CX"
  Nabuk leather on nylon base (10.50), "Gran Premio" padded saddle (1.90),
  "Superleggera Special" alloy with Allen-key nose adjustment (13.50),
  tourist anatomics "Gents Sports" / "Ladies" (2.05) and "Unisex, 2 coil"
  (2.40), "Gran Premio" alloy seat pin 26.4/26.8/27.0/27.2 (0.74).
- Out of scope: Sedis chain, Steco carriers, Vredestein covers and tubes,
  Weinmann brake sets / stirrups / levers on the price sheet (trade prices
  only, no specs); other brands on the index page.
- Unresolved: whether the page's Allen-key Superleggera is the price
  sheet's "Superleggera Special" (the plain 11.00 model is then a separate
  variant; row 5504 describes the page's version); 5494's retitle rests on
  the catalogue listing Grand Prix and T.I. separately.
