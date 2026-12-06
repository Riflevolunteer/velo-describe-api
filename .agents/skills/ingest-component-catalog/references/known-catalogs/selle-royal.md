# Selle Royal catalogs processed so far

Earlier Selle Royal evidence is recorded with the catalogues it came from in [cross-catalog-notes.md](cross-catalog-notes.md).

## Description cleanup — 2026-12-05

**Applied and validated on user approval, 2026-12-05.** Removed the repeated full title and `Italy` prefix from 14 Selle Royal descriptions under brand 571.

- **Catalogue text kept verbatim, closing full stop added where missing:** 5531, 9286, 9287, 9288, 9289, 9290, 9291.
- **Weight-only rows:** 5522, 5523, 5524, 5525, 5526, 5528, 5532. Each weight states its VeloBase basis, measured or specified, as in the earlier batches.
- **Linked rows:** 5524 and 5525 carry 4 and 2 links.

The 4 bare `Title, Italy` placeholders under brand 571 were left for catalogue text.

The guarded SQL covered both brands in one file, each update keyed to the exact old description. It changed 29 rows and 0 on replay. Readback matched all 29. Titles, search text, years, sources, categories, groups and bike-link counts were identical before and after. The grouped, near and parenthetical duplicate reports for both brands were unchanged. The quality report was identical, with zero errors and no findings added or removed. The bike-link comparison across 24,876 specs was identical, with zero gained or changed mappings and the same 15 pre-existing lost proposals.

Previous descriptions for restoration:

- **5522** `Selle Royal Contour Superleggero, Italy, 293 grams (Actual)`
- **5523** `Selle Royal Prestige, Italy, 280 grams (Actual)`
- **5524** `Selle Royal CX, Italy, 362 grams (Actual)`
- **5525** `Selle Royal Dolphin, Italy, 370 grams (Actual)`
- **5526** `Selle Royal Dual Suspension No Slip Cover, Italy, 322 grams (Actual)`
- **5528** `Selle Royal Sprint (v1, Suede), Italy, 388 grams (Actual)`
- **5531** `Selle Royal Super Contour, Italy. Anatomic saddle; light version 260 g, and an Exclusive version covered in pale deerskin`
- **5532** `Selle Royal Superleggero, Italy, 265 grams (Actual)`
- **9286** `Selle Royal Contour, Italy. Anatomically shaped leather-covered saddle, 390g; also with a light ergal frame, 290/310 g`
- **9287** `Selle Royal 488/S Uomo, Italy. Leather-covered men's saddle, 455g`
- **9288** `Selle Royal 488/S Donna, Italy. Leather-covered women's saddle, 398g`
- **9289** `Selle Royal Comfort, Italy. Leather-covered saddle, 398g`
- **9290** `Selle Royal 6270, Italy. Royalskin-covered saddle, 470g`
- **9291** `Selle Royal Aeroyal, Italy. Nylon saddle, 480g`

## March 1991 Bottecchia fitments

Page 4 lists the CX saddle on the Tour (spec 27328). Component 5524 now spans 1980–1991, previously 1980–1988. Its source changes from 262 to 629. [Catalogue and verification](../../../ingest-bike-specs/references/known-catalogs/bottecchia.md#italian-catalogue-march-1991--the-professional-bike).
