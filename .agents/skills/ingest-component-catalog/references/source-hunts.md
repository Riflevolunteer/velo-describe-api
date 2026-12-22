# Source-hunt log

What has been searched for missing catalogues and evidence, with dead ends, site methods and leads, moved from TODO.md on 2026-11-15. Check here before searching again: do not repeat a logged search without a new lead. Add new hunts here, or to the brand's `known-catalogs/<brand>.md` when they concern one brand; TODO.md keeps only what is still wanted and the next lead.

## Source leads retired from the worklist, 22 December 2026

The worklist review used the last recorded access and specimen checks. Earlier dated references to TODO describe the queue at the time of those checks. The missing evidence and unresolved identities remain in the catalogue notes.

| Reason for retiring a lead | Where to resume if evidence appears |
| --- | --- |
| The archive returned errors or preserved only thumbnails. | The [Velo-Pages album map](#velo-pages-maker-folders-unread-maillard-sanshin-and-sr-albums--2026-12-18) identifies the Maillard, SR and Sanshin files. The [Maillard box and leaflet notes](known-catalogs/maillard.md#600-cx-box-and-leaflet-recovery-22-december-2026) distinguish the packaging evidence from unread albums 69457 and 2111. The [Nervar plate map](#nervar-coded-crankset-pages--2026-12-03) and [Altenburger literature notes](known-catalogs/altenburger.md#early-literature-and-hub-source-check--2026-12-11) identify the missing plates. |
| The available route requires a purchase, member access, an archive visit or someone supplying pages. | The missing [1963 Holdsworthy pp. 64–87](#holdsworthy-1963-printed-pp-6488--source-search-2026-12-20), [Hörmann gear plate](known-catalogs/altenburger.md#hörmann-gear-page-and-altenburger-parts-plate--2026-12-16), [Gazelle periodicals](../../ingest-bike-specs/references/known-catalogs/gazelle.md#ae2-dealer-bulletins-and-period-press) and [Colnago magazine holdings](../../ingest-bike-specs/references/known-catalogs/colnago.md#superlativ-m11-magazine-indexes-and-xt-cage-details--2026-12-16) have edition and page or shelfmark details. |
| Multiple searches reached the same partial edition, cover or listing. | The [Brügelmann missing editions](#brügelmann-missing-editions--2026-11-19-source-hunt), [Weinmann rim sources](known-catalogs/weinmann.md#rim-source-search-and-dated-rim-codes--2026-12-18-read-only), [Italian Bianchi editions](../../ingest-bike-specs/references/known-catalogs/bianchi.md#1974-factory-catalogue-search--2026-12-04) and [Dutch Peugeot parts catalogue](../../ingest-bike-specs/references/known-catalogs/peugeot.md#1974-dutch-hub-follow-up--raleigh-axle-sets-and-dutch-language-foldout-2026-12-19) identify which pages or distinguishing details a new copy would need. |
| The comparison needs an owner’s new photograph, a measurement, disassembly, or a build sheet for which no copy is known. | The [bike-spec audit](../../ingest-bike-specs/references/known-catalogs/cross-catalog-notes.md#random-bike-spec-link-audit--2026-12-09) and individual brand notes retain spec IDs, candidate parts and the feature needed. Examples include the [Regina Gran Sport body hidden by the top sprockets](known-catalogs/regina.md#holdsworthy-1958-gran-sport-dealer-plate--2026-12-12) and the [Gipiemme crank and seatpost](known-catalogs/gipiemme.md#america-87-crank-and-quattro-seatpost). |

## eBay listings through the Browse API and other access routes — 2026-12-22

Site methods found during the Regina America code hunt. Results are in the [Regina notes](known-catalogs/regina.md#browse-api-listing-photographs-and-regina-ciclo-notices--2026-12-22-read-only).

- **eBay listings.** Item pages answer HTTP 403 to scripted requests. `GET https://api.ebay.com/buy/browse/v1/item/get_item_by_legacy_id?legacy_item_id=<item number>` with the app’s client-credentials token (scope `oauth/api_scope`, the token `index.js` already requests) returns the title, description, item specifics and every full-size photograph URL. Ended listings stay readable for a time and then answer error 11003. `item_summary/search?q=` with an `X-EBAY-C-MARKETPLACE-ID` header lists current listings per marketplace. Without a category filter a brand word such as Regina also returns motorcycle chains, so filter the titles. The local Node 16 has no `fetch`; use the `https` module.
- **Google Books.** When the Books API reports its daily quota exceeded, the older feed `https://www.google.com/books/feeds/volumes?q=<query>&max-results=20` still answers without a key and returns volume IDs, dates and text snippets.
- **Italian company dates.** The Gazzetta Ufficiale site serves full notices from 1986 onwards. Wage-support decrees (Serie Generale) and merger plans (Parte Seconda) name a company’s registered office, plants, fiscal code and dates of activity. A site-restricted web search on the company name finds them.

## Stronglight Flickr albums and other finding-aid rechecks — 2026-12-18

Rechecks of the finding aids behind the open Maillard, SR and Sansin wants, and an inventory of a Flickr account that a forum thread led to. Read-only. No database changes.

### Rechecks

- **Velo-Pages** is still down. The album pages 69457 and 32690 and the home page return HTTP 406 to a bare client and HTTP 500 to a request with browser headers. The [four unread albums](#velo-pages-maker-folders-unread-maillard-sanshin-and-sr-albums--2026-12-18) stay unread.
- **Bikalog** (`GET https://bikalog.org/api/catalog`) still lists 161 brands and 531 files, as on [2026-11-20](#bikalog-index-recheck-and-gringineercom-catalogue-posts--2026-11-20). Each file's identifier begins with its upload time, and the newest is 27 September 2021. The index is static. Do not recheck it for new uploads.
- **Internet Archive full-text search** returned nothing usable for the open SR codes. Queried as quoted phrases, alone and with bicycle terms: `SUC-310`, `SUC-T310`, `SAC-T310`, `SAC-100`, `FXC-T350`, `FXC-T301`, `AXC-T301`, `CRC-100`, `CXC-624`, `CTC-612`, `SRE-100`, `MTE-110`, `SC-713`, `SP-518`, `CPS-80`, `SR CR-E`, `SR CTR`, `Tall Cool One`, `Lowfat` and `SR Sakae` with catalogue terms. The hits were unrelated uses of the strings. `Sakae Ringyo` returns general books only, such as an edition of Sutherland's handbook and DeLong's Guide. Do not repeat for SR codes.
- **Cycling UK forum** now answers a request with a browser user agent. Thread 128616 was read in full and has no period Maillard scan beyond page 1: [review and Wheelgoods parts table](known-catalogs/maillard.md#cycling-uk-normandy-thread-and-wheelgoods-parts-page--2026-12-18).

### Stronglight Flickr account

The account [`stronglight`](https://www.flickr.com/photos/stronglight/albums/) holds 90 albums. Two were already registered: `MOTOBECANE CATALOG (c.1976)` (72157602026900257, source 430) and the 1978 US catalogue (72157714839758201, source 431). A third, the dealer edition 72157714828276637, is cited in the Motobécane bike notes. The rest had not been inventoried.

**Method.** The album list is at `/photos/stronglight/albums/` with `page2` to `page4`. An album page lists its first 25 photographs, and `/albums/<id>/page2` the next. Titles and photo numbers sit in the page source as JSON objects marked `photo-models`. A photo page, `/photos/stronglight/<photo id>/`, names its 1024 px image as `live.staticflickr.com/<n>/<photo id>_<hash>_b.jpg`. The account's search pages are built by script and list nothing in the static source.

| Album | Images | Assessment |
|---|---|---|
| [`Holdsworthy Cyclists' Aids _ 1960 Catalogue`](https://www.flickr.com/photos/stronglight/albums/72157629031544947/) | 44 | Complete scan acquired locally. The cover names The Holdsworthy Co. Ltd., London, and prices the 1960 edition at 3d. Stronglight enlarged and retouched the scans to remove stains and show-through, levelled the text and recoloured the backgrounds. [Page inventory and retrieval](#holdsworthy-1960-component-pages) |
| [`Specialites TA Catalogue #2`](https://www.flickr.com/photos/stronglight/albums/72157605260080501/) | 30 | Probably the held source 206. The cover and `PAGE 2` were viewed: road and track pedals 4690 and P 4690 on the page backing the index, the cover, index and pedal order recorded for source 206 in [ta.md](known-catalogs/ta.md). The pages were not compared one by one. The uploader dates it to the mid-1970s and before 1978, as it has no Tevano, which agrees with the c.1975 estimate. |
| [`Bikecology Catalog: Summer 1976`](https://www.flickr.com/photos/stronglight/albums/72177720304513497/) | 134 | The [inside cover](https://www.flickr.com/photos/stronglight/52568070847/) identifies the April 1976 fifth edition, source 244. Flickr fills a gap in the camping section. Both copies cover the full component section on printed pp. 1–55. See the [page comparison and insert inventory](known-catalogs/cross-catalog-notes.md#bikecology-fifth-edition-scan-comparison). |
| [`Sturmey-Archer Master Catalogue (1956)`](https://www.flickr.com/photos/stronglight/albums/72177720297011552/) | 153 | Not opened. The notes already reconcile the 1950s loose-leaf Master Catalogue from a copy dated 9 April 1957 ([sturmey-archer.md](known-catalogs/sturmey-archer.md)). This may be an earlier issue of the same binder. |
| `MOTOBECANE CATALOG (c.1974)` (72157602015920740) and `(c.1975)` (72157602014094812) | 13 and 17 | US bicycle catalogues, titles and album text read only. The c.1974 text places it after the 1973 Tour and notes no Team Champion specification. Sources 37 and 39 are VeloBase scans labelled 1974 and 1975 US catalogues with unconfirmed origin. Neither album was compared with them. |
| `VISCOUNT CATALOG (c.1975)` (72157602036281577) and `Viscount Road Test Report` (72157602027807254) | 11 and 7 | Bicycle literature, not opened. No Viscount bike brand is loaded. |
| `Bike World Magazine - August/September 1972` (72177720304014824) | 25 | Magazine issue, not opened. |
| `Poutrait-Morin catalogue (1985)` (72157630330714620) | 30 | Not opened. The maker of Zéfal pumps and Christophe toe clips, which have no component category. |
| `NERVEX (c.1958)` (72157601987782099) | 30 | Lug catalogue, out of scope. |

**Specimen albums**, photographs of parts in hand, not opened unless stated: `Maillard "Helicomatic" hub` and `NORMANDY Rear Hub - 1960s` (titles read, see the Maillard review), `CLB Alpes brake levers`, `HURET Derailleurs`, `MAFAC Brake Levers`, `LYOTARD Pedals`, `Lyotard model 460D pedals`, `UNIVERSAL mod. Super 68`, `UNIVERSAL Brake Levers`, `Gran Compe brake levers`, `STRONGLIGHT Model 54 Crankset`, `STRONGLIGHT - SPIDEL #651 Bottom Bracket`, `Specialites TA "Randonneur" chainring set`, `TA Professional 3-vis`, `Sturmey-Archer _ Hub Brakes`, `Bayliss Wiley axles`, `Dura-Ace Seatposts`, `Dura-Ace Stem`, `Suntour Cyclone GT rear derailleur`, `Bar End Shifters`, `Campagnolo Brakes`, `Campagnolo Pedals`, `Campagnolo Derailleurs`, `HANDLEBARS`, `Steel rims & wheels`, `Wrights Swallow Saddle` and `WITTKOP Saddle`. Open one when a specimen question for that part arises.

#### Holdsworthy 1960 component pages

On 18 December 2026 the album page supplied the first 25 images and its public Atom feed supplied the last 20, with printed p. 23 in both. All 44 distinct JPEGs decoded successfully. The copies of pp. 19–20 already held matched the downloads byte for byte. The complete scan is in `bike_specs/_sources/holdsworthy-1960/`: front and inside front covers, `printed-p01.jpg` through `printed-p40.jpg`, the unnumbered 26- and 27-inch gear table (album title “page 41”), and back cover. [Album](https://www.flickr.com/photos/stronglight/albums/72157629031544947/) · [Public album feed](https://www.flickr.com/services/feeds/photoset.gne?set=72157629031544947&nsid=11910102%40N08&format=atom) · [Printed index, p. 40](https://www.flickr.com/photos/stronglight/6762663343/)

| Printed pages | Contents checked against the scans |
|---|---|
| 17–19 | Bottom-bracket fittings and axles on p. 17, calipers and levers on pp. 17–18, pads, hoods and the Campagnolo double on p. 19. |
| 20–22 | Chainsets, rings and cranks on p. 20, chains and chainwheel bolts on p. 21, freewheels and removers on p. 22. The Regina Gran Sport entry distinguishes the body and second sprocket for a 13T top and explains the four-to-five-speed conversion. |
| 23–26 | Campagnolo, Benelux, Simplex and Huret gears, plus Sturmey-Archer hub gears on p. 25. The handlebars start on p. 25 and the stems on p. 26. |
| 27–29 | Headsets, hub sprockets and nuts on p. 27, followed by Campagnolo, F.B., British Hub, Racelite and Bayliss Wiley hub listings. |
| 30–36 | Lighting on p. 30, pedals on pp. 31–32, pumps on p. 33, rims on p. 34, saddles and seatposts on p. 35, straps and clips on p. 36. |
| 37–39 | D’Alessandro, Clement, Pirelli and Dunlop tubulars, followed by carriers and tyre sundries. |

The earlier reviews cover the [Campagnolo double on p. 19](known-catalogs/campagnolo.md#capped-pedal-eyes-in-the-1960-holdsworthy-catalogue) and the [Williams listings on p. 20](known-catalogs/cross-catalog-notes.md#holdsworthy-1960-williams-chainsets). The [full reconciliation of pp. 17–39](known-catalogs/cross-catalog-notes.md#holdsworthy-cyclists-aids-1959-and-1960--applied-and-validated-2026-12-18) compares every listing with the 1959 edition and the live rows, and records the applied changes.

## Holdsworthy 1963, printed pp. 64–88 — source search 2026-12-20

No scan of printed pp. 64–88 of the 1963 *Bike-Riders’ Aids* (source 682) was found online. One complete physical copy is on sale, and its listing shows p. 88.

**The held scan is the only digital copy.** `bike_specs/_sources/holdsworthy-1963/kilgariff-1963.pdf` (67 pages, 9,026,462 bytes, created 22 March 2007) is the file the [Kilgariff index](https://nkilgariff.com/cycling-aids-catalogs/) links, unchanged since August 2021, and the index holds no second 1963 file. The [V-CC Online Library catalogue as at 31 August 2026](https://v-cc.org.uk/library/) lists one `Holdsworth Aids Catalogue 1963 (8.8 MB)`, the same byte count, so the club’s scan stops at p. 63 too. The library itself is open to members only and was not entered. [Ebykr](https://ebykr.com/library/holdsworth-1963-aids-catalog/) enlarges the same file and marks it incomplete.

**Checked without result.** The Stronglight Flickr account (1960 edition only); the Bulgier directory (Holdsworth 1976 and 1982 only); the Internet Archive item search (no hit; the Wayback index was offline, and its one known capture of the Kilgariff file dates from 2023); web searches for the edition by title. Not readable: the Retrobike thread `holdsworth-little-blue-book-of-cycle-parts.423349` (bot check) and Velo-Pages (HTTP 406).

**Physical copies.**

| Copy | State on 2026-12-20 |
|---|---|
| [eBay UK 158298323164](https://www.ebay.co.uk/itm/158298323164), `Vintage bicycle Holdsworth Aids catalogue/booklet 1963` | Fixed price £14, listed 16 September 2026. Dealer stamp of A. F. Mills of Welling Ltd inside the cover; “a few loose pages”. The seven photographs show the covers, the inside cover with p. 1, p. 7, pp. 42–43 and p. 88 facing the gear table, so the copy runs to the end |
| Flickr, [Sludge G, photo 3882439398](https://www.flickr.com/photos/sludgeulper/3882439398) | Cover photograph of a copy the poster held; no inside pages |
| Amazon UK ASIN B00BBF34Y2, `Bike-Riders ‘Aids’ 1963 and 1964/5` | A 176-page bound pair, currently unavailable |

Other listings hold no 1963 copy: eBay UK lots 137468024721 (1954, 1961, 1966–7, 1969–70, 1975 and 1976) and 168304575798 (seven editions, 1964–76), and DVD 298636960777 (1961 and 1966 scans).

**Printed p. 88, read from the listing photograph** (kept as `bike_specs/_sources/holdsworthy-1963/ebay-158298323164-p88.jpg`): Constrictor wired-on tyres Brillani (11 oz, fine rib tread, 27 in only, 38/-) and Supalatti (11 oz, fine file pattern, 27 in only, 36/-), the Constrictor Non Blister tube, Carlton tyresavers and the Terry watch clip. The Constrictor tyres carry no row in any edition, so the page changes nothing.

**What the missing pages hold.** The 1963 index (scan p. 4) places head fittings on pp. 64–65, hub cogs and nuts on 65, hubs on 66–69, dynamo sets and lamps on 70–71, pedals on 72–74, pumps on 75, sprint rims on 76, wired-on rims on 77, saddles and seat pins on 78–79, tools on 80, toe clips and straps on 81, tubulars on 82–86 and tubular sundries on 87.

**Rows the pages would decide.** The 1962 and 1964–65 editions bracket them, so only a 1962 end or a 1964 start can move, by one year:

- End 1962 on source 673: Brampton Alatet **2942** and Continental **2944** headsets, Brampton B8 pedal **3681**, Constrictor Boaloy rim **13209**.
- Start 1964: Lyotard 45ter **3812**, Brampton 101 **13223**, the four Canetti tubulars **13224–13227** and the Clement silk tubulars **6748**, **8971**, **8970** and **6771**. The pages would also date the first listing of the Brooks B17 Professional, which is held without a row.

Canetti is in the list of imported makes in the 1963 foreword (scan p. 3) and nowhere in the 1962 edition, so the Canetti tubulars were probably first listed on the missing 1963 pages; the foreword names no model.

## Bikecatalogs additions and the Bulgier directory — 2026-12-18

Checked during the [Weinmann rim search](known-catalogs/weinmann.md#rim-source-search-and-dated-rim-codes--2026-12-18-read-only) for new accessible scans bearing on the open source wants. Read-only. No database changes.

- **Bikecatalogs.com brand index.** The home page links one page per maker (`/brand/<slug>`), each listing its documents (`/document/<id>`, file at `/download/<id>?download=1`). The site search route returns 404. Document numbers above about 5800 are recent additions, and several are PDF copies of Bulgier folders. It has no page for Weinmann, Alesa, Rigida, Nervar, Belleri, Altenburger, Maillard, Huret or KKT. Its SR, Regina, 3ttt, Edco and Nashbar pages list only editions already recorded, and the Gipiemme page has a 2009 catalogue alone. The Sansin page's one file (document 2249) is Catalog-3 of January 1981, a copy of the held source 233 from the same origin. The Sachs page adds only 1996 and 1997 magazine reviews of Centera, Neos and Quarz (documents 2610–2615), which were not opened. The Pélissier page holds the 1952 bicycle catalogue already checked and an undated brochure (document 5846), since read: it is the [Pélissier 2000 folder](known-catalogs/cross-catalog-notes.md#pélissier-maker-marks-193839-dealer-listing-and-2000-folder--2026-12-19).
- **Ten Speed Drive Imports `1988 Season Preview`** ([document 6158](https://www.bikecatalogs.com/document/6158), ten pages, from Bulgier's `tsd88` folder). All ten pages were read. It is a frameset and bicycle brochure for Guerciotti, Tommaso, Woodrup, Masi and Rossin, giving model names, tubing and paint options. It has no specification table and no component listing, so it does not serve the Ambrosio, Regina, Vittoria or Campagnolo wants. The 1983 catalogue (source 279) remains the only Ten Speed Drive component source.
- **Bulgier's catalogue directory** lists its folders and files openly at [bulgier.net/pics/bike/Catalogs/](http://bulgier.net/pics/bike/Catalogs/). It has no Weinmann, Alesa, Nashbar 1986, Euro-Asia or Ochsner folder. Folders opened:
  - `Tange/tange-catalog'81.pdf` is the 28-page *Tange Frame System* tubing, lug and fork-part catalogue, with no headsets: the tubing catalogue already ruled out for the Tange headset gap. Pages 1, 2, 14, 22 and 27 were viewed and show no printed date; 1981 is the folder's attribution.
  - `Regina_S.I.C.C._catalog_70s` is the Regina Extra catalogue `C/7 109/E`, the held source 117, in twelve images.
- **Bulgier folders matched to held sources by title, not opened:** `tsd82-83` (source 279), `Pelissier-52`, `Simplex-81` (`Catalog_Jan_1981_R.pdf`), `Edco-94-auf_Deutsch`, `3T` (1975 catalogue), `Brooks` (1937, 1957 and 1959 are sources 284, 283 and 243), `Cinelli` (1973), `Campagnolo`, `Dura-Ace-74`, `Bertin-Milremo`, `BikeWarehouse-80`, `Bikecology-81`, `PaloAlto-76` and `Brugelmann-76` / `Brügelmann-78`.
- **Bulgier folders not opened and not matched in the notes:** `ICS_parts` (10 images), `Hi-E` (a five-page brochure and an eight-image price list with hubs and wheels), `Mavic` (610 bottom-bracket manual; 635 triple crank diagram and specifications), `Brooks` 1920, 1926 and 1934 PDFs, `Cinelli` 1948 catalogue and 1969 Cupertino price list, `Var` (1980s tool catalogue), `Raleigh86-Ilkeston` (11 images), `Raleigh_pricelists` (1969 and 1973–79) and the `Old Advertisements` folder beside `Catalogs`. None is named by a current TODO want; open them when a want for those makers arises.
- **Internet Archive full-text search** (`https://archive.org/services/search/beta/page_production/?service_backend=fts&user_query=<phrase>`) answers quoted-phrase queries over scanned books and catalogues, including lending copies. It returned nothing for the Weinmann and Alesa rim codes.

## Velo-Pages maker folders: unread Maillard, Sanshin and SR albums — 2026-12-18

A web search for a 1983–89 Maillard hub sheet surfaced a Velo-Pages album that the notes did not record. The archived maker-folder listings then showed two more. None can be read at present: the live host returns HTTP 500 on every address, including the home page, and the Wayback Machine holds no capture of any of the four album pages or their full-size images. No database changes.

| Album (Velo-Pages item) | Folder | What is known | Relevant open want |
|---|---|---|---|
| `Maillard 600 CX hubset catalog (1985)` (**69457**) | Maillard / Atom / Normandy / LAM (78) | Four page images, copy credited to Christoph Ulbrich, both per the search index's copy of the album page. The only archived image is the 150 px thumbnail of item 69461. It shows a page headed `MOYEUX. HUBS. NABEN MAILLARD 600 CX` above a hub photograph and a block of text, so the leaflet is trilingual. Nothing else is legible, and the 1985 date is the album title's. | 600 CX and 500 CX hub order numbers, drilling and rear interface for 3392 |
| `Maillard brochure (11-1982)` (**2111**) | Maillard (78) | The 150 px thumbnail of item 2115 shows a `FREEWHEELS` page under the Maillard logo, with the boxed model layout of the held four-page freewheels brochure, source 103. The album title would date that brochure to November 1982. The held scan has no printed date, and the pages were not compared. | Print date of source 103 |
| `Sunshine / Sanshin catalog # 4` (**68915**) | Sunshine / Sanshin (142) | Title only. The held maker catalogues are Catalog-3 (January 1981) and No. 11 (December 1987), so No. 4 should fall between them. Whether it lists the ET series is unverified. | ET-Q / ET-QS suffix key |
| `Sakae-Ringyo (SR) - catalog # P-4 (1979)` (**69113**) | Sakae-Ringyo (95) | Title only. The folder also lists catalogue No. 19 (September 1983), item 58555, which is already recorded. | 1977–79 SI and SAX codes |

- **Folder listings.** The [catalogue index](https://web.archive.org/web/20241220175447/https://www.velo-pages.com/main.php?g2_itemId=27) links one folder per maker. Archived listings from August 2016: [Maillard, 78](https://web.archive.org/web/20160809/http://www.velo-pages.com/main.php?g2_itemId=78) · [Sakae-Ringyo, 95](https://web.archive.org/web/20160806/http://www.velo-pages.com/main.php?g2_itemId=95) · [Sunshine / Sanshin, 142](https://web.archive.org/web/20160809/http://www.velo-pages.com/main.php?g2_itemId=142) · [Fichtel & Sachs, 69526](https://web.archive.org/web/20160809/http://www.velo-pages.com/main.php?g2_itemId=69526). The Fichtel & Sachs folder holds only 1950 and 1952 brochures. The other Maillard entries are 1965–77 advertisements, the 1983 CXC pedals brochure (held, source 382) and a July 1983 Helicomatic advertisement (item 39565).
- **Thumbnails.** [600 CX leaflet page](https://web.archive.org/web/20160509043458/http://www.velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=69461&g2_serialNumber=2) · [Freewheels page](https://web.archive.org/web/20160509043419/http://www.velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=2115&g2_serialNumber=2).
- **Capture listing method.** The CDX index sorts query parameters, so a prefix query on `velo-pages.com/main.php?g2_itemId=<first digits>` lists album pages, slideshow feeds and `core.DownloadItem` image captures together. Image captures of 3–5 kB are 150 px thumbnails. The prefixes 6945, 6946, 6947, 211, 6891 and 6911 returned no album page and no larger image for these four albums.
- **Mirrors checked.** English, French and German searches for the 600 CX leaflet by its heading and by the holder's name returned the Velo-Pages album alone. The Wayback list of Velopedia cover previews (`velopedia.online/File/PreviewImage/`, 259 titles in 91 maker folders) has no Maillard, Atom, Sunshine, Sansin, Sakae, Weinmann, Nervar, Belleri, Philippe or Rigida title. Its Fichtel und Sachs folder lists only documents already recorded in [huret.md](known-catalogs/huret.md). The Internet Archive's metadata search has no *Japan’s Bicycle Guide* volume.
- **Holder.** Christoph Ulbrich is also the credited holder of the [Altenburger brochure](known-catalogs/altenburger.md#brand-coverage-audit--2026-12-08) in the same archive. The archived Velo-Pages home page prints the site owner's contact address.

Do not repeat the Wayback or mirror checks. Reopen when the Velo-Pages host answers again, or when the holder or site owner supplies the scans.

## SRAM 1999 drivetrain catalogue coverage — 2026-12-07

The live source registry has no SRAM or Grip Shift maker catalogue. SRAM brand 753 has the Plasma rear derailleur (11836) and five PC chains (11842–11846), all from La Bicicletta Guida '99 (source 353). Grip Shift brand 726 has the Pro shifter (11800) from the 1990 Branford Bike catalogue.

Disraeli Gears hosts the August 1998 [Dealer Technical Manual 1999](https://www.disraeligears.co.uk/site/sram_-_dealer_technical_manual_1999.html) and the separate [Spare Parts List 1999](https://www.disraeligears.co.uk/site/sram_-_spare_parts_list_1999.html). The manual's index includes ESP 9.0/9.0SL, Centera, Neos, Plasma and Quarz. The parts list indexes the rear derailleur range at scans 8–19 and includes models from the Sachs range. The user deprioritised SRAM catalogue work. The live check found zero bike specs linked to SRAM or Grip Shift brand records and zero naming SRAM or Grip Shift in their spec text.

The karstilo copy of the Spare Parts List was [reconciled on 22 December 2026](known-catalogs/huret.md#reconciliation-with-the-sachs-and-sram-rows-22-december-2026) and registered as source 691. The Dealer Technical Manual remains unread.

## Rear-derailleur source triage — 2026-11-26, read-only

Live database baseline: label `Rear Derailleur`, 1,296 specs, 289 NULL links. Text-based buckets, not component identities: Simplex 107, Huret/Sachs 56, Shimano 42, SunTour 31, Campagnolo 25, other/no maker 28; mixed-maker alternatives are counted once by first matching bucket. These include 75 bare `Simplex` and 18 values explicitly indicating none, fixed gear or not applicable. Counts are spec rows, not distinct bicycles or promised links. Existing decisions in `ingest-bike-specs/references/link-decisions.md#rear-derailleurs` hold generic values, variant ambiguities and conflicting original descriptions; do not infer a model from a maker name.

- **Shimano Light Action:** The [1984 L513 #E692A](https://www.disraeligears.co.uk/site/shimano_light_action_l513_series_exploded_view_-_e692a_september_1984.html) image names SS and GS, correcting the webpage metadata's GS/SGS claim. The [L514 SGS #U694A](https://www.disraeligears.co.uk/site/shimano_light_action_l514_sgs_exploded_view_-_u694a_september_1984.html) also was inspected. Miyata 1985 specs 21601, 21687 and 21579 were subsequently linked; see the Shimano notes. Spec 22220 L-525 SIS lacks a cage suffix and existing 4519/4520 distinguish cages.
- **Huret Driver:** The November 1982 Motobécane spares listing identifies stock 98354. The Driver row and the thirteen named 1979/1985 fitments were [applied and validated](known-catalogs/huret.md#huret-driver-entry-and-fitment-links--applied-2026-12-02). Eight exact `Huret Rival` values also require version-specific identification. Spec 16963 still needs evidence distinguishing AR 41.1 T from AR 41.3 T.
- **Simplex SX 620:** five unlinked 1987–88 values (three SX 620 TSP, two SX 620). The earlier search logged no maker SX 620 and the Simplex notes say the consulted catalogue lacked it. Seek a newly available 1987–88 maker sheet, coded specimen or Peugeot parts crosswalk before treating 620 as a 610/640 variant. The 75 bare Simplex values need bike-specific evidence rather than another general catalogue.
- **SunTour:** Quattro specs 7183/18469/19491 are Bianchi fitments with no known rear row; the [1990 Bianchi catalogue](https://www.bikecatalogs.com/download/2797) names the group but no derailleur code. SunTour notes record that the maker catalogue did not list Quattro; seek Bianchi OEM or marked original evidence. Seven 20424/20445 still needs identifying codes, and New Seven 19110 cannot be assumed RD-1900 from the name alone.
- **Other candidates:** c.1991 MBK `Sachs 2500` rear specs 26348/26364 still need distinguishing cage and body evidence. C147D spec 26380 links provisionally to Classic 2500 4405 on the [catalogue portrait and specimen comparison](../../ingest-bike-specs/references/known-catalogs/motobecane.md#mbk-course-c1991-catalogue-wide-link-review--2026-11-29). Two Peugeot 1987 `RD-M535` values 15912/15932 need original-source/model verification; later Shimano M535 controls are unrelated. Campagnolo Super Record and plain Shimano 600/Santé have documented generation/cage ambiguity, requiring original fitment evidence rather than more generic range lists.

No DB changes, SQL, or link decisions were made. Existing catalogue and source-hunt entries may already cover other named values; this is category triage and not a full component-by-component reconciliation.

## Dunlop Sprite coverage lead — 2026-11-25

Before application, coverage identified three unlinked Dunlop Sprite tyre specs: 7818, 7837 and 7856, all on 1970 Raleigh models. Visually inspected the original [1970 Boston edition specification table](https://labibleduvelocataloguesraleigh.blogspot.com/p/raleigh-1970.html), form 170 20M: Super Course DL-100, Grand Prix DL-115 and Record DL-130 all explicitly list Dunlop Sprite; their rims are 27 x 1¼ inches. The table does not specify tyre construction or sidewall. A separate [1970 US Raleigh brochure](https://www.sheldonbrown.com/retroraleighs/catalogs/Raleigh-Catalog-1970.pdf), form 17025M, printed p.7, calls the Grand Prix and Record Sprite gumwall; p.6 names only Dunlop for Super Course. Do not assume the separate brochure establishes Super Course's sidewall. The [1970 Sun catalogue](https://www.icenicam.org.uk/library/Sun/Cycles_catalogue_1970.pdf) independently lists Sprite skin-sided tyres with 27 x 1¼-inch rims and also a 26-inch fitment. A [1949 Dunlop advertisement](https://www.worldradiohistory.com/UK/Practical-Mechanics/40s/Practical-Mechanics-1949-08-S-OCR.pdf) distinguishes solo Sprite and Sprite Tandem; it does not establish which later construction the Raleigh specifications refer to. Before insertion, searches of all component titles for Sprite and tyre descriptions for Dunlop found no Sprite tyre: Dunlop Road Racing 6801 and Travail Dur 12546 are distinct named models. Do not assign nylon, tyre dimensions or sidewall to all three from these sources; 1970 is an attestation, not a production endpoint.

**Applied and validated, 2026-11-25:** Added solo Sprite family component 12685 (UUID `468C6585-7644-4505-AC1A-07C4E9FC207B`), brand 497, Tyres category 23, source 220; 1970–1970 records an observation rather than production endpoints. Linked the three previously NULL specs 7818, 7837 and 7856 to 12685. Readback confirmed the component and links; an identical rerun changed zero rows. Dunlop near-duplicate report found no pairs. Generator/live comparison across 118 loaded catalogues remained at zero gained or changed mappings and 15 pre-existing lost proposals; whole-database quality report found zero errors. To restore, check references before clearing those three links and deleting the new component only if unreferenced.

## Early component catalogues — source triage 2026-11-23

**Ingestion candidate, 2026-11-25:** [Holdsworthy Bike-Riders Aids 1969–70](https://ebykr.com/library/holdsworth-1969-70-aids-catalog/) is a dated multi-brand trade catalogue, with a [freely retrievable original PDF](https://nkilgariff.com/Aids%20Catalogs/Holdsworth%20Aids%20catalogue%201969-70.PDF) returning HTTP 200. Its index names brakes, cranksets, derailleurs, hubs, rims and tyres; selected Regina, Fiamme and Weinmann listings are visible in Ebykr's transcription. The source registry also contains Holdsworthy 1967–68, 1975, 1976 and 1981. Printed p.76 was previously used to compare Merton Super Coureur in the 1967 review; that is not a full reconciliation of this edition. The reviewed catalogue batches have been applied and validated; specimen-specific ambiguities are recorded in the cross-catalogue notes because retailer names do not always identify an individual specimen. The archive notes folded corners obscure part of p.82 and the gear table. See the 1969–70 section of cross-catalog notes for applied changes and evidence limits.

Live read-only baseline: selected numeric component starts through 1974, or an
early numeric end when the start was missing or nonnumeric. Prioritised records
whose `source_ref` is absent or points outside `catalogue` and whose trimmed
description is at most the title length plus 20 characters. These are review
signals. A catalogue `source_ref` can describe the last edit without supporting
the recorded start or end. Round decades and single-year ranges are review
candidates. Sampled original images and checked the live source registry. No
component, source or bike-link rows changed.

| Priority | Sources and row-level leads |
| --- | --- |
| **Sturmey-Archer** | The 1971 trade catalogue and targeted early hub evidence were reconciled and applied as sources 521/522. The [Sturmey-Archer catalogue notes](known-catalogs/sturmey-archer.md#applied-and-validated-2026-11-23) record the new models, the corrected FW/ASC/SW dates and the remaining specimen questions. The loose-leaf Master Catalogue still needs page-specific dating for its earlier variants. |
| **British Cyclo Gear Company** | [Maker catalogue sequence](https://www.disraeligears.co.uk/site/cyclo_gear_company_-_catalogues_etc.html) runs from the 1931 season through [628/G/S](https://www.disraeligears.co.uk/site/cyclo_benelux_catalogue_628gs.html), attributed to August 1962. Original 628/G/S cover retrieved and verified by its reference and Aston address. [No. 609 reconciliation](known-catalogs/cyclo-gear-company.md#catalogue-no-609-august-1960--applied-and-validated-2026-11-23) gives page evidence and validated results for the August 1960 Benelux range (source 523). Use 1937–55 editions for Standard hanger variants, Ace 4199, Oppy 4209 and Super Olympic 4213. Birmingham company 193 and French Cyclo 192 have separate notes. |
| **Simplex** | Existing sources 204/205/186 cover 1964, 1965 and attributed c.1971. The [1939 reconciliation](known-catalogs/simplex.md#le-simplex-catalogue-1939--applied-and-validated-2026-11-23) applied source 525 to the Route Léger, Grand Prix Duralumin and the 1938/1939 front designs, among other records. The [1949–50 parts booklet reconciliation](known-catalogs/simplex.md#pièces-détachées-194950--applied-and-validated-2026-11-23) applied source 526, including the early steel-pulley Tour de France and the distinct 1949 front designs. Use the [1950s tariffs and early-1960s literature](https://www.disraeligears.co.uk/site/simplex_-_catalogues_newsletters.html) for the later Tour de France variants, Juy 51/543/59/60/61 and Rigidex. |
| **Huret** | Existing source 95 is 1973. The [1966 maker catalogue](https://www.disraeligears.co.uk/site/huret_accessoires_de_haut_qualite_-_1966.html) p.3 gives Svelto 4294's family 3–6 speeds, 13–24T freewheel, 36–53T chainrings, steel ball-bearing pulleys and graphite Rilsan cage. Its 1965/1966 cage-parts table gives a way to check the specimen before attributing the version. P.4 identifies front ref. 600 for double/triple, cages and clamps by drawing and code (605 is 28 mm and 645 is 25.4 mm). Compare the cage and clamp against 2381/2382/2383. [1967–69 follow-on editions and earlier Tour de France leaflets](https://www.disraeligears.co.uk/site/huret_-_catalogues_newsletters.html) give further variant checks. |
| **CLB** | [Early catalogue source review](known-catalogs/clb.md#early-catalogue-sources--assessed-2026-11-23) records the January 1957 and attributed 1954 excerpts, the 1952 catalogue notice and the later leads. The [1957 reconciliation](known-catalogs/clb.md#spécialités-clb-january-1957--applied-and-validated-2026-11-23) applied source 524 to Cantilever Sport 1951 (604), Standard Mixte N.M. (638) and the early Guidonnet (252), among other records. Compare the 1966 and 1971 Racer advertisements with 632/633 by shape and reach. |
| **Super Champion** | The [February 1940 Catalogue C](https://www.disraeligears.co.uk/site/super_champion_catalogue_c_-_fevrier_1940.html) scan 2 directly shows the steel, cadmium-plated Course three-speed set with optional four-sprocket freewheel and separate shift fork and tensioner. Neither it nor the [1938 tariff](known-catalogs/super-champion.md#tarif-10-janvier-1938--review-2026-11-24) distinguishes the 4800/4801 knobs. The 1938, 1947 and [1950 editions](known-catalogs/super-champion.md#catalogue-général-1950--applied-and-validated-2026-11-25) have been reconciled. |
| **BSA / Favorit** | The [November 1934 BSA bicycle parts list](known-catalogs/bsa.md#bsa-bicycle-replacement-parts-list--november-1934-reconciled-2026-11-25) has been reconciled and applied; its pictured New Pattern Rat-Trap remains insufficient for a unique specimen crosswalk. The user declined ingestion of the [1968 Motokov parts album](https://sites.google.com/view/veloczechoslovakia/07) and its Czech-branded or unbranded components. The [specimen comparison](#favorit-motokov-component-comparison--2026-11-23) records the limits of matching its order codes to calipers 715/716 and rear 4231. The same archive lists the Eska/Favorit/Velamos parts book, the Favorit P-W-B fitting sheet and an export range attributed to c.1970. Do not propose further Motokov ingestion under the current scope. |
| **Weinmann / Nervar** | The [early 999 review](known-catalogs/weinmann.md#early-vainqueur-999-source-review--2026-11-23) records the limits of the 1958 advert and 1963 importer catalogue for 1105/1106. For Nervar, [May 1971 maker advert](https://ebykr.com/library/nervar-1971-advertisement-jeux-de-pedalier/) and [illustrated trade plate](https://ebykr.com/library/le-cycle-1971-05-quelques-productions-nervar/) show Star, Dural five-bolt and steel types; the [specimen comparison](#nervar-early-crank-specimen-comparison--2026-11-23) records its identity limits. The [VeloBase catalogue index](https://www.velobase.com/Pages/Resources/CatalogScans.aspx) points to Nervar 1974 at Velo-Pages item 5766. The [2026-12-04 archive check](#nervar-coded-crankset-pages--2026-12-03) mapped its 36 pages, but only thumbnails are archived and the live site refuses automated requests. This is an earlier range source lead alongside the existing later Peugeot/Motobécane spares search. |

### Favorit Motokov component comparison — 2026-11-23

**User-directed removal, 2026-11-24:** The user does not want unbranded or Czech-branded components from this catalogue. Removed source 545 and the five catalogue additions: 12467 (`f35539f2-7ffc-4625-b001-b127722176d5`), 12468 (`c9625478-01a7-46b2-9fae-b9716b60d4d7`), 12469 (`0985e06c-44cf-4ea1-a05d-f534749c38b7`), 12470 (`4ff71f5e-c4d0-42c6-a231-d7e2cc068258`) and 12537 (`f5d39f73-6730-41bd-85f3-36fd708b6e27`). Their prior descriptions and reasons for insertion are recorded below as historical evidence, not current database state. The proposed Velo brand correction and family rows were discarded without application; pre-existing 2102 retains its independently evidenced source-1 description correction. Before deletion, all five had zero bike-spec links and no generator overrides; source 545 had no bike or bike-spec references. Readback found no surviving component, source or dangling bike/spec reference, and a rerun deleted zero rows. Generator/live comparison across 118 catalogues and 24,829 specs retained zero gains or changed mappings and the 15 pre-existing lost proposals.

**Historical album review, 2026-11-24:** Motokov lists components for several Czech bicycle makes, with exporter orders that do not establish the manufacturer or an unnumbered specimen crosswalk. The archive provides the album scans and its errata. The user declined the catalogue and its associated Velo proposals; no future ingestion of its unbranded or Czech-branded components is planned. The historical comparisons below preserve evidence relevant to prior database decisions.


The remaining inventory was assessed by category: headset/bar/stem orders (images 25–32), cranksets and sprockets (36–43), chains and pedals (45–50), rims and hubs (55–69), brakes (73–78), saddles and posts (81–84). Exporter codes, dimensions or generic drawings alone do not establish a brand or an unnumbered specimen crosswalk; the exceptions already represented and the reviewed specimen limitations are recorded below. Image 56 also lists smaller 24-, 22-, 20-, 18- and 16-inch rims, with no manufacturer marking. Frames, forks, spare parts, hardware and accessories have no assigned component category or fall outside this ingestion scope. Motokov's image 45 explicitly permits Velo, Favorit or ČZ chain markings, so its order numbers cannot safely be attributed to one marque. Image 84's two post diameters are not labelled by location. Additional unresolved bilingual print differences: hub 3 51 06 gives 36 spoke holes in English and 35 in German (the appendix changes construction, not this count); rear hub 3 52 21 gives 9.525 × 25 versus × 26 axle thread; coaster 3 53 04 gives 9.525 × 26 versus 9.252 × 26. No amendment resolves these differences. The retained images and transcription were removed after the user declined the catalogue.

**Lever-operated front applied, 2026-11-24:** Album image 52 illustrates a Favorit-marked directly lever-operated front derailleur, order 030.350.000 / 3 46 10, with 28 mm clamp. The existing Favorit fronts 2346 and 2347 are cable-operated; no matching code or lever-operated Favorit title was found in the live database. Approved and inserted component 12537, UUID `f5d39f73-6730-41bd-85f3-36fd708b6e27`, category Front Derailleurs, brand Favorit, source 545; manufacturer is not asserted and 1968 is inferred album attestation, not production limits. Readback confirmed the fields and zero linked specs; rerun affected zero rows. Favorit near-duplicate report returned zero pairs before and after. A read-only simulation before insertion produced identical generator findings; post-load comparison across 118 catalogues and 24,829 specs retained zero gains or changed mappings and the 15 pre-existing lost proposals. The record and source were subsequently removed as described above.

**1964 advertisement comparison, 2026-11-24:** The original [Le Cycle October 1964 p.54 advertisement](https://ebykr.com/wp-content/uploads/2026/10/ebykr-1964-le-cycle-favorit-advertisement-pedales-roue-libre-p54-scaled.webp), retrieved via [Ebykr](https://ebykr.com/library/favorit-1964-advertisement-pedales-roue-libre/), advertises Favorit pedals, a single-sprocket freewheel, coaster hubs and chains under “fabrication” and the ČZ logo. The freewheel resembles the single-speed example in Motokov image 44, but the ad does not give an order code, tooth count or legible Velo marking. Thus it establishes ČZ manufacture of the advertised Favorit range, not a unique crosswalk to one of the album's six single-speed orders or proof that every Velo-marked item was made by ČZ. A separate [1952 ČZ advertisement](https://ebykr.com/library/favorit-1952-advertisement-moyeu-chaines-cz/) identifies Velo and Favorite as chain names; it does not establish Velo freewheel manufacture. Keep 2102 and the single-speed family attribution as recorded below; no database change is justified by this comparison.

**Sport 06, applied 2026-11-24:** Album image 81 lists Sport 06, order 200.621.000 / 3 62 04, as single-layer leather; the illustrated Sport saddle on the page is marked 05, not 06. The [specialist component archive](https://sites.google.com/view/veloczechoslovakia/04) associates Sport 06 with Favorit but does not establish its physical manufacturer or independently confirm the inferred album date. Sport 05 (formerly 12468) is a separately listed laminated model. Approved and inserted component 12469, UUID `0985e06c-44cf-4ea1-a05d-f534749c38b7`, source 545; its 1968 bounds represent catalogue attestation, not known production limits. Readback verified the row and zero bike links; rerun affected zero rows. Favorit near-duplicate report found no pairs. Generator comparison across 118 catalogues retained the prior 15 lost proposals with no gains or changed mappings. The record and source were subsequently removed as described above.

**Special 04, applied 2026-11-24:** Album image 81 lists Special 04, order 302.622.000 / 3 62 02, with laminated leather; the image does not distinguish it from the separately listed Special 03. The [specialist archive](https://sites.google.com/view/veloczechoslovakia/04) associates 04 with Favorit without establishing its manufacturer. A [marked Special 04 specimen](https://aukro.cz/favorit-f12-sedlo-special-04-r-v-1972-vc-zamku-a-sedlovky-7051557591) has three top holes and a Special 04 side mark, unlike the smooth, Favorit-marked [PWB Special 5348 specimen](https://www.velobase.com/CompImages/Saddles/9FAC399E-A726-4C65-A30E-5D4FFD52C9E8.jpeg). Approved and inserted component 12470, UUID `4ff71f5e-c4d0-42c6-a231-d7e2cc068258`, source 545; inferred 1968 is catalogue attestation rather than production limits. Readback verified the row and zero bike links; rerun affected zero rows. Favorit near-duplicate report found no pairs. Generator comparison across 118 catalogues retained the prior 15 lost proposals with no gains or changed mappings. The record and source were subsequently removed as described above.

Full album inventory, 2026-11-23: the [Motokov parts album](https://photos.google.com/share/AF1QipPYH-S3fBbR_0_BD13Y-3vMFbNFSu6RdPL7llqoeN6uqfHUl1-RT1A8VdwpmRCc2w?key=alZCNkJkd1Bpc3hpY0daQWlBWUZSaTZLTWxxbkNn) was downloaded and all 109 album images visually inventoried. Back-cover `Sg 6 70493-68` supports the archive's 1968 attribution, not a printed full date; the loose-leaf appendix has no independent date. The appendix (images 2–5) expressly applies to Eska, Favorit and Velamos and corrects, among other entries, handlebars, front hubs and freewheels. Motokov is the exporter; order codes do not by themselves establish component manufacturer. Image 45 says chains may be marked Velo, Favorit or ČZ. Images 51–52 depict Favorit-marked controls, with two differently coded rear derailleurs but no unambiguous crosswalk from the single rear image to either code. Image 75 has SPECIAL centre-pull front/rear codes but no matching specimen crosswalk for 715/716. The image 59 front hub 3 51 15 quick-release description is corrected from centric to eccentric in the appendix; 3 51 02 and 06 are corrected from welded to assembled, and 3 51 07/09 to 36 holes. The transcription and page images were retained during the review and removed after the user declined the catalogue. Live queries found no bike specs mentioning Favorit, Eska, Velamos or Motokov, no matching catalogue source and no exact title matches for sampled catalogue codes. The Favorit near-duplicate report returned zero pairs. This is an inventory and partial baseline, not a full code-by-code database diff; no DB or source changes were made.

**Front-hub transcription recheck 2026-11-24:** Images 057–058 and errata image 004 were checked together. The correction for 3 51 09 covers both 36 spoke holes and a 7.938 × 26 thread, replacing the English 16 holes and × 25; 3 51 08 and 3 51 22 have 126 mm axles. For 3 51 38, the English 125 mm and German 126 mm measurements are axle lengths, not fork spacing; the errata confirms 126 mm, and both language columns state 88 mm fork spacing. For 3 51 11 the English 36-hole and German 26-hole values conflict and the errata does not resolve them. These exporter orders do not establish the manufacturer or a crosswalk to Eska hub 3305, so no component change follows. The retained inventory was corrected. Live name/code searches found no entries for Special 03, Elastik 08, Continent 10 or Tourist Special 09; lack of a title match alone does not establish brand or exclude an unnumbered duplicate. Favorit near duplicates remain zero; generator/live baseline remains 118 catalogues, 24,829 specs, no gains or changed mappings and 15 existing lost proposals.

**Reconciliation started 2026-11-24:** A live title/description search for all 201 distinct dotted nine-digit codes in the working transcription returned no matches; this does not rule out unnumbered matches or prove a new identity. The existing Eska high-flange hub 3305 and Favorit components are mostly uncoded and require specimen comparisons. Visually checked images 057–058: 3 51 11 has 36 holes in English and 26 in German; 3 51 38 has a 125 mm axle in English and 126 mm in German, with the latter supported by appendix 004. Image 057's corrected 3 51 07/09 hole counts and 3 51 08/22 axle lengths must use the appendix. Further complete assembly reconciliation and manufacturer attribution remain open; no database changes made. That historical inventory is superseded by the user-directed removal above.

Image 52's Favorit-marked paired clamp-on levers 302.362.000 / 3 46 02 have a broad visual resemblance to the [existing 6025 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=2F6994D9-A84F-45D6-A3F2-58434DCC1360); compare the clamp, lever ends and tension hardware before attributing the catalogue number or proposing enrichment. A visual family resemblance alone does not prove a unique crosswalk.

2026-11-24 comparison: the catalogue image and the 6025 specimen photo both show a paired clamp and patterned lever faces. A subsequently recovered [side view](https://www.velobase.com/CompImages/Shifter/B29CA9BF-8EA4-40F7-93CC-9AFFB310E59B.jpeg) shows the specimen's pale tension knob and slotted screw, but the catalogue drawing does not clearly establish the knob construction or the specimen's cable and clamp dimensions. Keep the code-to-specimen match unresolved pending marked packaging or a manufacturer crosswalk.

**Additional specimen comparisons 2026-11-24:** Album image 52 identifies cable-operated front 030.351.000 / 3 46 11 with a 28 mm clamp. [2347's main image](https://www.velobase.com/CompImages/FDerailleur/D3311D07-BA1D-4365-8861-0912ED1ED9D3.jpeg) and [rear view](https://www.velobase.com/CompImages/FDerailleur/C976B52D-52F8-41E8-AE68-40AA22177B8D.jpeg) resemble the catalogue's Favorit-marked front in cage profile, clamp and vertical spring/screw. The catalogue order number and 2347's F291700-2 code have no documented crosswalk, and the images alone do not exclude a similar revision. Do not assign the code or change dates without a marked assembly or parts crosswalk. The [Eska 3305 specimen](https://www.velobase.com/CompImages/Hubs/F25AF606-76F4-4805-B556-7234370529E4.jpeg) contains high-flange hubs with wing nuts; album image 59 shows a similar bolted high-flange front 300.420.000 / 3 51 01, but neither a code nor axle, flange and spacing measurements identify that specimen with it. Do not assign the catalogue identity or 1968 date from visual resemblance alone. No database changes.

**Further category reconciliation 2026-11-24:** Album image 31 depicts a Favorit-marked duralumin quill stem beside a grouped table of four codes, 306.230.000, 412.230.000, 308.230.000 and 320.230.000. Image 30 gives their common 22 mm quill and 24 mm clamp, but the illustration does not identify which code is depicted. A live search found no Favorit/Czech stem by title, brand or description. Approved and inserted one *illustrated family* row, component **12467**, UUID `f35539f2-7ffc-4625-b001-b127722176d5`, source **545**, without assigning an individual code or reach; 1968 is a catalogue attestation inferred from the back-cover print code. Source 545 is `Motokov bicycle parts album (circa 1968)`, citation https://sites.google.com/view/veloczechoslovakia/07, images 30–31; country unknown. A read-only simulation adding the candidate to the generator's component snapshot across 118 loaded catalogues / 24,829 specs produced identical findings, including the same 15 existing lost-link proposals. Post-load comparison retained that summary; there were no loaded specs mentioning Favorit, Motokov, Eska or Velamos. The Favorit duplicate report found no stem candidates before or after. Readback verified the new row and source, zero linked specs; rerun inserted zero rows. The record and source were subsequently removed as described above.

For the remainder reviewed: the image 39 fluted double crank resembles 1563, but the code, ring teeth and revision are not established; 1562's raised rings are not visible on that image. Image 44's Velo-marked freewheel resembles 2102 but does not distinguish the six order configurations; appendix 003 adds a blackened finish to groups 302.320.000 and 302.321.000. The image 46 racing pedal has a different cage from 3735. Image 81's Special saddle illustration does not identify 03 versus 04 or crosswalk to 5348; image 75's lever resembles 293 without a coded match. Image 84 prints seatpost diameters without identifying their locations. Appendix 004 changes rim 3 50 41 to 26 × 1½ × 1⅝ and coaster 3 53 02 axle thread to 9.525 × 26; 3 53 25 and 3 53 05 are supplied without an assembly spanner. Rear hub 3 52 12 prints 122 mm English versus 120 mm German; coaster 3 53 15 prints 158 versus 148 mm axle length, unresolved in the correction sheet. No exact specimen matches or database changes were established in these comparisons.

**Sport 05, applied 2026-11-24:** Album image 81 identifies and pictures Sport 05, order 304.620.000 / 3 62 03, with laminated leather top. The [specialist archive](https://sites.google.com/view/veloczechoslovakia/04) associates Sport 05 with Favorit but does not establish its physical manufacturer; its 1970s–80s dating is not independent confirmation of this album's inferred 1968 date. A [Sport 05 specimen](https://cdn.myshoptet.com/usr/www.kolaprokola.cz/user/shop/orig/7413_sedlo-favorit-sport-05.jpg) has a broader ventilated top, distinct from the [PWB 5348 specimen](https://www.velobase.com/CompImages/Saddles/9FAC399E-A726-4C65-A30E-5D4FFD52C9E8.jpeg). Live saddle searches found no Sport 05. Approved and inserted component **12468**, UUID `c9625478-01a7-46b2-9fae-b9716b60d4d7`, source 545, retaining maker uncertainty and 1968 as catalogue attestation only. Readback confirmed all fields and zero linked specs; rerun inserted zero rows. Simulating the title in a read-only snapshot and the actual post-load comparison across 118 catalogues / 24,829 specs preserved the existing 15 lost proposals with no gains or changes. Favorit duplicate report found no saddle candidates. The record and source were subsequently removed as described above.

Image 44 separately depicts a Velo-marked single-speed freewheel; existing Favorit Velo 2102 is multispeed, but the image does not establish which of the listed single-speed variants it is, or whether Favorit manufactured it. The proposed family row was discarded at the user's request. The illustration of single lever 020.361.000 / 3 45 03 resembles 6028, but does not establish its knob or code and cannot date that specimen. Image 25's headset has no maker crosswalk to 2993. The bar erratum for 3 33 11 cannot safely be applied to the 522 mm 3 33 21. Image 29 identifies stem 612.230.000 as 3 34 41, but image 30 assigns it 3 34 46 and assigns 3 34 41 to 400.230.000; retain the conflict. None of these comparisons justifies another database change.

**Velo freewheel 2102 attribution correction applied 2026-11-24:** The [original VeloBase record](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=11&Enum=114&ID=AA91A5B8-120E-4D50-865E-6A73F67FFB63) states that its Favorit attribution derives from bicycle fitment and that the freewheel is not marked Favorit. Its [specimen image](https://www.velobase.com/CompImages/Freewheels/A9587A10-3FE8-4C84-947E-DB8310CA4059.jpeg) shows Velo and Made in Czechoslovakia, and the listing specifies four sprockets. Motokov image 44 lists Velo-marked freewheels but does not prove a model crosswalk or manufacturer. Updated the description to preserve that qualification; retained title, brand, dates and source 1. The old description was `Favorit Velo, Czechoslovakia`; restore only with a current-value guard. The guarded update affected one row, readback matched, and rerun affected zero rows. The proposed single-speed entry was subsequently discarded at the user's request.

The [Motokov parts album](https://photos.google.com/share/AF1QipPYH-S3fBbR_0_BD13Y-3vMFbNFSu6RdPL7llqoeN6uqfHUl1-RT1A8VdwpmRCc2w?key=alZCNkJkd1Bpc3hpY0daQWlBWUZSaTZLTWxxbkNn), indexed as 1968 by [VeloCzechoslovakia](https://sites.google.com/view/veloczechoslovakia/07), has `-68` in its back-cover print code; the loose sheets themselves have no explicit publication date. Album image 75 (zero-based index 74), section 3 60 00, illustrates SPECIAL centre-pull front **030.520.000 / 3 60 51** with a headset cable stop and rear **030.521.000 / 3 60 52** with seat-clamp cable stop. It also separately lists a duralumin brake lever and cables. Image 51 (index 50), section 3 45 00, illustrates a parallelogram rear with **030.341.000 / 3 45 10** and separately lists **304.341.000 / 3 45 11** for a touring double with a large chainwheel difference; it does not clearly crosswalk the pictured mechanism to one code.

[715](https://www.velobase.com/Pages/ViewComponent.aspx?ID=69AC2095-5BB6-402F-9999-4D8CA2F283F9) and [716](https://www.velobase.com/Pages/ViewComponent.aspx?ID=7AAB6601-2593-4D46-B531-5CEBCCA0949D) both resemble the pictured Special centre-pull family, but the catalogue's ordering numbers do not establish either specimen's F-2048/6-2 or F2671/6-2 marking, reach or distinction; no individual date or merge follows. [4231](https://www.velobase.com/Pages/ViewComponent.aspx?ID=3F9ADE43-B852-4F8E-AD45-E974A77922A3) has a three-hole outer plate where the catalogue drawing has a solid, ribbed plate; the illustration does not securely date that specimen or identify it as either order number. Seek coded original packaging, marked specimens or a maker crosswalk with reach and plate construction.

Live records 715 (1960–1970), 716 (1960–1980) and 4231 (1970–1970) all use source 1 and have no bike links. The Favorit near-duplicate report returned zero pairs. No database changes made.

### Nervar coded crankset pages — 2026-12-03

**18 December 2026.** A second public post by the same contributor identifies a copy of the Sport plate for the cottered and cotterless versions. The post returned HTTP 403 on download, so the printed page and arm codes remain unverified from that copy. The 1973 Raleigh parts-book download also failed before yielding the A-11 drawing. [Windsor Carrera thread, post 2](https://www.bikeforums.net/classic-vintage/1304825-windsor-carrera-refurb.html)

**Scan recovery and dated Star fitment, 2026-12-07.** The *Observer & Eccentric*, 1 May 1975, printed p. 7B (PDF p. 21), advertises an unnamed ten-speed racing bicycle with Nervar Star cotterless alloy cranks. The scan shows that the two bicycle illustrations above it belong to other products. The racing-bike entry has no crank drawing, model code or distinguishing markings, so it attests U.S. retail fitment of the Star family in 1975 without dating specimen 1675 or identifying the MD5D or 1002. The original scanned page is preserved locally at `bike_specs/_sources/nervar/observer-eccentric-1975-05-01-p7B.pdf`. [Dated advertisement](https://archive.cantonpl.org/observer/1975/05_May%201975/05-01-1975.pdf#page=21).

The CABE has two further maker-plate leads under the same poster as the Star scans. The Louison Bobet thread, post 6, labels attachment **1890631** as a three-arm cottered chainset without guard. The Raleigh Super Course thread, posts 7–8, reproduces a plate with the same filename as attachment **1920307**, alongside the poster's proposed **63–66** identification. The matching filename suggests the same plate, with its edition and printed codes still to verify against 1667/1668. The Bianchi thread, post 2, adds a Nervar Sport plate as attachment **1956272**. Its 1974 date comes from the poster and its page number is unverified. The older Star attachments **919823/919824** and the Sport download returned HTTP 403, the three-arm attachments could not be retrieved, and the live Velo-Pages album returned HTTP 500. The indexed posts identify copies to seek from the contributor or from an accessible mirror. They supply no verified factory crosswalk. [Louison Bobet post](https://thecabe.com/forum/threads/info-and-advice-on-my-louison-bobet-bicycle-completed.229959/) · [Raleigh Super Course posts](https://thecabe.com/forum/threads/raleigh-super-course.232330/) · [Sport plate](https://thecabe.com/forum/attachments/nervar-sport-chainset-catalogue-page-1974-jpg.1956272/) · [Star plates, post 6](https://thecabe.com/forum/threads/1972-sport-tourer-custom-six-speed.144389/post-966036).

Recovered original Nervar factory plates for **1004** (printed p. 24) and **1005** (p. 26) from the two image attachments in the Bike Forums chainring thread. Both pages specify 170 mm light-alloy five-pin cranks, a 117 mm axle and 46–54T outer rings. The 1004 has a 38–48T inner range. The 1005 has a 32T or 36T inner ring and a visibly separate circle of inner-ring fasteners. The scans supply the model distinction and carry no date. *Sutherland’s* sixth edition independently lists a 50.4 mm five-pin mounting circle for 1004 and 1006. The cover, remaining parts pages and edition date of the Velo-Pages catalogue are still wanted. [1004 factory plate](https://cimg4.ibsrv.net/gimg/bikeforums.net-vbulletin/1237x1747/peyrard_nervar_star_5_pin_chainset__f8eea9bb6e989b383611e0657cba7a03c34b613d.jpg) · [1005 factory plate](https://cimg6.ibsrv.net/gimg/bikeforums.net-vbulletin/1237x1747/peyrard_nervar_star_5_pin_chainset_tourist__96e21c440e1adaa11589230f8b3ddf6ed047a56c.jpg) · [Sutherland’s five-pin table](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf#page=51).

**Archive recovery attempt, 2026-12-04.** The Wayback Machine holds the [album page](https://web.archive.org/web/20111012042949/http://www.velo-pages.com/main.php?g2_itemId=5766) and [slideshow feed](https://web.archive.org/web/20111109104438/http://www.velo-pages.com/main.php?g2_view=slideshow.SlideshowMediaRss&g2_itemId=5766), both captured in 2011. The album is titled `Nervar catalog (1974)`, was uploaded on 07/01/2009 and holds 36 images at 1237 × 1747 px: front cover, inside front cover, Pages 01–32, inside back cover and back cover. The 1974 date is the uploader's title. The cover thumbnail reads `NERVAR` / `un nouveau progrès technique…` and shows no date. Page items run from 5767 (cover) in steps of three, so Page *n* is item 5775 + 3(*n* − 1). The Bike Forums 1004/1005 plates have the same 1237 × 1747 size and printed pp. 24 and 26, which suggests the album numbers match the printed numbers. On that basis, the 2014 forum's Star double is Pages 20–21 (5832/5835), its five-pin double Pages 24–25 (5844/5847) and its triple Pages 28–29 (5856/5859). The archive keeps only 150 px square thumbnails, which are unreadable. No full-size `DownloadItem` capture exists for the page items. The live site returned Mod_Security `406 Not Acceptable` to automated requests. A browser attempt on 2026-12-05 also failed.

**Archive recheck, 2026-12-05.** The live site now returns HTTP 500 for every address tried, including the home page. The Wayback Machine has the [Page 20 item page](https://web.archive.org/web/20111109043019/http://www.velo-pages.com/main.php?g2_itemId=5832) from 2011. It embeds a 453 × 640 resized image as item 5834 and links the full size through `g2_imageViewsIndex=1`. The archive returned 404 for item 5834, for the full-size view and for a direct download of item 5832. Its only image captures in the album's range are the 150 px thumbnails 5833, 5842 and 5851. An extended web search found no other copy of the catalogue. Bike Forums refused automated requests for four Nervar threads that may hold further plates (1289711, 1284542, 860831 and 1175889). The subsequent thread checks below cover these four leads.

**Dated Star code fitments, 2026-12-05.** The 1982 Puch Austro-Daimler specification sheet prints `CRANKS: Nervar Star 1002 drilled`, 42/53, for the Olympian and `CRANKS: Nervar Star 1004`, 41/52, for the SLE. Both halves of the sheet were read visually. The SLE column starts at the foot of the lower half and continues at the top of the next column in the upper half. The catalogue's Olympian text calls the crank melt forged and drilled. These are bicycle-maker fitments in a dated U.S. catalogue. They show 1004 current in 1982 under the Star name and record a drilled 1002 that the dealer listings above do not have. They carry no drawing, so they do not match any specimen to a code. [Upper half](https://ebykr.com/wp-content/uploads/2026/11/ebykr-puch-austro-daimler-1982-catalog-p14.webp) · [Lower half](https://ebykr.com/wp-content/uploads/2026/11/ebykr-puch-austro-daimler-1982-catalog-p15.webp) · [Catalogue](https://ebykr.com/library/puch-austro-daimler-1982-catalog/).

**Five-pin assembly review, 2026-12-06.** Factory pp. 24 and 26 identify complete 1004 and 1005 doubles, respectively. Both drawings show similar fluted arms with short Nervar script. The 1004 takes a 38–48T inner ring. The 1005 takes a 32T or 36T inner ring and shows a separate circle of fasteners for it. The French specifications give 170 mm arms and a 117 mm axle for both. The 631/633 specimens below lack the original ring or arm details needed to identify a complete set.

Registered the undated factory catalogue as source **626** and added **12954** (Nervar 1004, p. 24) and **12953** (Nervar 1005, p. 26). Live readback confirmed the ring ranges, 170 mm arms and 117 mm axles, with both production dates open. Neither row has a linked bike spec. Reapplying the SQL inserted zero rows, and the Nervar duplicate report flagged neither new ID. The before-and-after generator comparison matched across all 25,258 bike specs, including the same 14 pre-existing differences.

Puch’s 1982 SLE specification of 41/52T falls within the 1004 ranges. Its printed p. 8 portrait and the Olympian portrait on p. 6 show the complete bicycles, but the arm markings cannot be read. The previous edition gives the SLE a three-pin 42/52T crank and calls the Olympian crank a five-pin 42/53T without a code. Use the 1982 table for that edition only. The 1982 Olympian supports 1002 as a fitment. A component listing for the drilled 1002 is still needed to create a catalogue record. [1982 SLE portrait](https://ebykr.com/wp-content/uploads/2026/11/ebykr-puch-austro-daimler-1982-catalog-p09.webp) · [1982 Olympian portrait](https://ebykr.com/wp-content/uploads/2026/11/ebykr-puch-austro-daimler-1982-catalog-p07.webp) · [1981 catalogue, printed pp. 4–5](https://ebykr.com/library/austro-daimler-puch-1981-catalog/).

[Crank identification thread 1289711](https://www.bikeforums.net/classic-vintage/1289711-what-type-crankset.html), post 3, links directly to album items 5832 and 5835. Both still depend on Velo-Pages. The later-type photograph is a specimen comparison. The [chainring thread](https://www.bikeforums.net/classic-vintage/1295629-nervar-54t-chainring-options.html) hosts the readable pp. 24 and 26 above, but its adjacent parts-table images are links to Velo-Pages items 5847 and 5853. A [French randonneuse discussion](https://www.velovintageagogo.com/t6903-randonneuse-650b-metropole-paris-st-etienne#114068) also links back to the album, item 5865.

**Nervar source checks, 2026-12-06.** Three forum leads can be retired from the search for factory plates.

- The indexed posts 1–13 of *Nervar brand alive?* discuss modern six- and seven-speed freewheels. Post 3 describes a rider’s 128 mm Star crank, and post 5 links to a Decathlon freewheel. None of those posts supplies a crank catalogue plate. [Thread 1284542](https://www.bikeforums.net/classic-vintage/1284542-nervar-brand-alive.html).
- In *Nervar Crankset*, the owner identifies the Nervar as a replacement on a 1984 Gitane Interclub. Post 1 links to Gitane’s catalogue for the original Stronglight crank. Post 7 links to a VeloBase specimen, and the photos illustrate riders’ cranks. [Thread 860831](https://www.bikeforums.net/classic-vintage/860831-nervar-crankset.html).
- *Nervar Components* concerns removal of a freewheel. Post 3 links to the existing early Star specimen and post 5 illustrates the freewheel. The thread supplies no factory crank plate. [Thread 1175889](https://www.bikeforums.net/general-cycling-discussion/1175889-nervar-components.html).

Raleigh’s U.S. catalogue filed as 1972 specifies a steel Nervar 40/52T crankset on the Grand Prix DL115. The adjacent Record DL130 column says only Nervar steel, and the Super Course DL100 column specifies Stronglite 40/52T. The Grand Prix tooth counts agree with the 02F double in the 1973 service book. Neither table identifies the Grand Prix spider as plain or fluted, or gives a 133/135 arm code. Live readback confirmed **1667** (plain spider) and **1668** (fluted spider) each have dates 1960–1970 and zero bike links. The Grand Prix table supports the family fitment only. [Raleigh specification table, PDF p. 7](https://www.sheldonbrown.com/retroraleighs/catalogs/Raleigh-Catalog-1972.pdf#page=7) · [Raleigh parts book, PDF p. 21](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=21).

The shared arm shape does not identify which set a loose 631/633 pair came from. **1672** has script and a tapered flute like those on both factory plates. Its 48/32T rings are replacements from T.A. **1673** has block lettering inside the flute and **1674** shows only a 52T ring. Keep those specimen records distinct pending an original matched ring set, marked packaging or an arm-and-ring parts key. [1672 specimen](https://www.velobase.com/CompImages/Crankset/E9E89402-C554-49D2-97FB-3162CAAD3244.jpeg) · [1673 specimen](https://www.velobase.com/CompImages/Crankset/3C950EE3-E623-4ED5-9E0A-59FE8EC7518E.jpeg) · [1674 specimen](https://www.velobase.com/CompImages/Crankset/412ABE6A-BD70-4AEA-BDA6-C0255B0C69BD.jpeg).

Evian–Simplex No. 77 is a British dealer catalogue from the National Cycle Archive and Veteran-Cycle Club scan. Ebykr dates it circa 1977. The cover gives the catalogue number and refers back to 1974 sales. The review focused on the Nervar assembly illustrations on printed pp. 77–80 (archive scans 79–82). [Catalogue and cover](https://ebykr.com/library/simplex-1977-catalog-evian-simplex-catalogue-no-77/).

| Printed page | Dealer listing | Component comparison |
|---|---|---|
| [77](https://ebykr.com/wp-content/uploads/2026/11/ebykr-simplex-1977-catalog-evian-simplex-catalogue-no-77-p79.webp) | Sport set 41080 with steel square-taper arm refs **156/158**, 170 mm, 117 mm axle ref. 917 and 42/52T Dural 601 rings | Exact comparison for **1671**, currently 1970–70 with VeloBase provenance. The cottered Sport 155 **1670** and three-pin steel specimens **1667/1668** are separate. |
| [78](https://ebykr.com/wp-content/uploads/2026/11/ebykr-simplex-1977-catalog-evian-simplex-catalogue-no-77-p80.webp) | **1011**, three-arm Dural square taper, 170 mm arms, 42/52T rings and a 121 mm axle in the boxed British set | A numbered component source for reviewing a 1011 proposal. The [1979 Motobécane spares book](https://forum.tontonvelo.com/viewtopic.php?t=53482), printed pp. 9–10, lists 117 mm for its own 1011 package. Keep both configurations attributed to their sources. |
| [79](https://ebykr.com/wp-content/uploads/2026/11/ebykr-simplex-1977-catalog-evian-simplex-catalogue-no-77-p81.webp) | **Star 1000** with arm refs 630/632, 170 mm, 115 mm axle and plain 42/52T 601 rings | The long, pointed inset with `NERVAR STAR` along the arm and five-arm spider match the later **1676** specimen. STC's dated 1978 p. 10 separately lists Star 1000. **1675** has the earlier short script by the axle and remains unresolved at generation level. [1676 specimen](https://www.velobase.com/CompImages/Crankset/61D70573-2930-4018-91AE-2553465BB3F1.jpeg) · [1675 specimen](https://www.velobase.com/CompImages/Crankset/708DDBE6-6C87-40F5-A6FD-0A441FD78681.jpeg) · [STC comparison](known-catalogs/cross-catalog-notes.md#stc-1978--full-component-inventory-and-reconciliation-applied--2026-11-22). |
| [80](https://ebykr.com/wp-content/uploads/2026/11/ebykr-simplex-1977-catalog-evian-simplex-catalogue-no-77-p82.webp) | **Star OR 1001** with drilled bronze/gold 6011 rings | The parts list explicitly shares the arms, axle and hardware with 1000. The code identifies the supplied ring configuration, so the same crank arms alone cannot identify an OR set. |

The new pages support guarded catalogue updates for Sport 156 and later Star, plus a code-level review of the identified assemblies. The 1971 comparison below still applies to the unresolved early specimens. This pass used public API readback and changed no database rows or bike links.

**Applied and validated, 2026-12-03.** Visual checks of printed pp. 77–80 confirmed the table above. The Star 1000 arm inset, `NERVAR STAR` along both arms, the five-arm spider and the plain rings match the 1676 specimen photo. The Motobécane *catalogue pièces détachées* 1979, n° 51196, printed p. 9 (PDF p. 11), lists `Jeu de pédalier Nervar 1011` with a 117 mm square-taper axle, PD 20939. [Spares catalogue thread](https://forum.tontonvelo.com/viewtopic.php?t=53482). Registered Evian–Simplex No. 77 as source **618**: `catalogue`, label `Evian-Simplex Catalogue No. 77 (c. 1977)`, GB.

| Row | Previous | Applied (source 618) |
|---|---|---|
| 1671 | `Nervar Sport 156 (steel, square taper)`, 1970–1970, source 1, the 217-character description from the 2026-11-24 update | Same title. 1970–1977. 244-character description adding chrome-plated arms, refs 156/158, boxed set 41080, axle 917 and Dural 601 42/52T rings. |
| 1676 | `Nervar Star (later version)`, search `Nervar Star`, 1970–1970, source 1, `Nervar Star (later version), France` | `Nervar Star 1000 (later version)`, search `Nervar Star 1000`, 1970–1978. The 1978 end comes from the dated STC listing, source 463. 223-character description with refs 630/632, set 41202, 115 mm axle 615, plain 601 rings and the 6011-ring OR 1001 option. |
| 1654 | `Nervar (3-pin, aluminum)`, search `Nervar`, no dates, source 1, `Nervar (3-pin, aluminum), France` | `Nervar 1011`, search `Nervar 1011`, 1977–1979. 238-character description with refs 101/102, set 41102, 121 mm axle 921, rings 953/966 and the Motobécane 117 mm package. |

The 1654 identification was user-selected from visual evidence. Its three alloy arms, long recessed `NERVAR` panel and three-bolt rings with separators match the p. 78 drawing. Its only visible arm stamp is unreadable at the photo's 550 px resolution, so the specimen carries no code confirmation. Specimen 1653 has the later stylised-N logo and remains a separate row, linked to the 1974 Peugeot Grand Touring. The 1001 OR set shares the 1000 arms, so the plain-ring 1676 specimen is the 1000 configuration and no OR row was added. Specimens 1672–1674 remain distinct from the 1004/1005 factory plates, for the reasons given above.

Guards covered ID, current title and current dates. The first load inserted one source and changed three rows. Replay affected zero rows. No bike spec or generator override references 1654, 1671 or 1676, and the generator comparison across 118 catalogues was unchanged. All 14 tests passed. The quality report found zero errors and 1,977 review findings. The one fewer than before is 1654 leaving `incomplete_dates`. Nervar near-pair and parenthetical reports found zero pairs. To reverse, restore the previous values above, guarded by the applied values. Remove source 618 only after a reference check.

#### Motobécane Star service listing and album leads — 2026-12-08

Visually checked the cover and printed pp. 176 and 178 of Motobécane's *Tarif général pièces de rechange* no. 7177, dated November 1982. Page 176 prices complete Nervar Star assembly **94392** and 170 mm right and left arms **94393** and **94394** separately. Page 178 lists Star rings **94533** (38T), **94534** (50T) and **94535** (53/54T). The numbers identify Motobécane service stock. The pages give no factory assembly code, supplied tooth pairing, drilling, bolt circle or arm illustration. The tooth counts occur in both the plain **601** and drilled **6011** ring ranges in Evian–Simplex No. 77. This establishes Star service availability in 1982 and adds a parts cross-reference to seek, while the drilled **1002** fitment in the 1982 Puch specification table remains a separate lead. [Dated cover](https://motobecane.s3.eu-west-1.amazonaws.com/document/telechargement/tg1982.pdf#page=1) · [Assembly and arms, PDF p. 178](https://motobecane.s3.eu-west-1.amazonaws.com/document/telechargement/tg1982.pdf#page=178) · [Rings, PDF p. 180](https://motobecane.s3.eu-west-1.amazonaws.com/document/telechargement/tg1982.pdf#page=180) · [Evian–Simplex No. 77, printed p. 27](https://ebykr.com/library/simplex-1977-catalog-evian-simplex-catalogue-no-77/).

The *L’Officiel du cycle* Salon reports document Peyrard exhibiting a patented crimped three-arm crank in 1951 and bringing out a design with five crimped attachments in 1952. The notices give no factory numbers or Nervar drawings. They establish the earlier construction history without dating the **1667/1668** specimens. A February 2019 Bike Forums post links Velo-Pages item **5805**, corresponding to p. 11 under the archived album's page sequence, as a Nervar chainset illustration. The original did not open, and Wayback's availability lookup found no snapshot for the linked URL. CABE attachment **1890631** still returned HTTP 403. These are leads for a holder who can supply the plain and fluted three-arm plates. [1951 report, p. 103](https://ebykr.com/library/lofficiel-du-cycle-1951-10-06-equipements-outillages-1951-52/) · [1952 report, p. 123](https://ebykr.com/library/lofficiel-du-cycle-1952-09-20-equipements-outillages-1952-53/) · [Bike Forums link to item 5805](https://www.bikeforums.net/classic-vintage/1165970-motobecane-nomade-1971-i-think.html).

The indexed Raleigh A-11 page retains the **MD5D** listing, but the PDF download and archive lookup did not yield the drawing for a visual comparison. The live **1675** record still reads *Nervar Star (earlier version)*, 1970–1970, source 1. The specimen photo shows short script beside the axle and a long unlettered arm recess. Exact 1002, MD5D, 631/633 and 133/135 identities remain open. The live `/linkCoverage?unlinked=50` shortlist names other Nervar configurations (1020, 5570 and Biorythme). No database changes. [Raleigh A-11](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=22) · [1675 specimen](https://www.velobase.com/CompImages/Crankset/708DDBE6-6C87-40F5-A6FD-0A441FD78681.jpeg).

### Nervar early crank specimen comparison — 2026-11-23

**Dealer parts evidence, 2026-12-05.** The 1973 Raleigh Industries of America parts book lists a 6½-inch steel three-pin right arm **33R** (Raleigh stock **134242**) and a steel square-fitting, BSA-thread left arm **44L** (**134244**). It separately lists the 6½-inch alloy Star right arm **MD5D** (**134271**) and the Star left arm (**134272**). Its chainring pages list the Nervar steel three-pin **02F** double (40/52T, stock **134245**) and **072F** triple (40/47/52T, **134246**), as well as 40T and 52T Nervar alloy rings and Star axle **115** (68 × 120 mm). These are U.S. service listings. The page transcription identifies the labelled drawings. Visual comparison requires a retrievable copy of the scan. The steel left arm has a square fitting. Both VeloBase specimens are cottered and described with French pedal threads. The 33R entry gives no crosswalk to VeloBase's plain-spider **133** (1667) or fluted-spider **135** (1668). Matching the 1973 MD5D service arm to short-script specimen **1675** requires a coded drawing or a marked original. [Raleigh catalogue imprint](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=1) · [Crank listing, A-11](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=22) · [Ring and axle listing, A-9](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=20) · [Three-pin double and triple, A-10](https://threespeedhub.com/wp-content/uploads/2013/06/Raleigh-Parts-and-Accessories-1973-US.pdf#page=21) · [1667 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=E6B1C8A0-DD57-49C0-9F83-3CC8069E8AFD) · [1668 specimen](https://www.velobase.com/Pages/ViewComponent.aspx?ID=5B6F0651-4BAF-4C02-9B22-77A022A10D9F).

Evian–Simplex No. 70, printed p. 87, separately offers chrome-plated steel cranksets **2223** (three-arm 48T × 3/32″) and **2224** (fixed 48T × 1/8″). The entries give dealer codes without maker arm numbers or crank illustrations. The Velo-Pages album still failed in a browser, and the two publicly indexed CABE attachments attributed to the 1974 maker catalogue (919823/919824) were inaccessible. A Bike Forums post points to a March 1971 Schwinn Sports Tourer bulletin naming Nervar as an alternate to T.A., but the bulletin image was also inaccessible. The live rows for 1667/1668 still end in 1970, early Star 1675 is still 1970–1970, and later Star 1000 1676 is 1970–1978. The new listings establish dated family availability, with specimen-level dating still dependent on a plate or marked original. No database changes. [Evian–Simplex No. 70](https://ebykr.com/library/simplex-1970-catalog-evian-simplex-catalogue-no-70/) · [CABE Star page lead](https://thecabe.com/forum/threads/1972-sport-tourer-custom-six-speed.144389/) · [Schwinn bulletin lead](https://www.bikeforums.net/classic-vintage/932373-what-your-favorite-square-taper-crankset-6.html).

**Catalogue recovery attempt, 2026-11-25:** VeloBase still indexes the [1974 catalogue](https://www.velobase.com/Pages/Resources/CatalogScans.aspx) at Velo-Pages item 5766, but the live item and Wayback retrieval were inaccessible in this search; neither an archived copy nor a complete mirror was recovered. The [2026-12-04 check](#nervar-coded-crankset-pages--2026-12-03) later found the archived album index, but not the full-size pages. A [2014 Bike Forums post](https://www.bikeforums.net/classic-vintage/976497-need-help-determining-spindle-length-please.html) preserves six individual Velo-Pages links: items 5835/5832 for an illustrated five-arm Star double, 5847/5844 for a five-pin double and 5859/5856 for a five-pin triple, as described by the poster. The linked pages did not open, so these labels and the edition date remain unverified; the item IDs are useful targets for a future accessible archive. A [Flickr search result](https://www.flickr.com/photos/tags/crankarm/) attributes code 1004 to a specimen compared with VeloBase 631/633 type 1, citing the 1974 catalogue, but this is a secondary claim, not a readable coded maker plate or a demonstrated crosswalk for component 1672. A [forum account of a 1974 Raleigh](https://www.bikeforums.net/classic-vintage/838939-raleigh-doesn-t-match-catalog-so-what-else-new.html) describes a Nervar Star on a serial-dated bicycle with changed chainrings; it does not establish the exact specimen generation or original crank fitment. No code, date, merge or DB change is supported. Recover the source images or a coded original plate before revisiting the specimen identities.

**Nervar Sport follow-up, 2026-11-24 — applied and validated:** A [forum post](https://thecabe.com/forum/threads/bianchi-just-got-it-but-what-is-it.235170/) includes an attachment attributed by its author to a 1974 maker catalogue; direct image retrieval returned HTTP 403, so its page, date and model codes have not been visually verified. Another [forum thread](https://thecabe.com/forum/threads/1972-sport-tourer-custom-six-speed.144389/) has two Star-page attachments likewise attributed to 1974. These are partial leads, not recovery of the complete catalogue. Existing VeloBase records [Sport 155](https://velobase.com/Pages/ViewComponent.aspx?Enum=115&ID=bf5907f7-7f70-419f-9d02-f73957e3e6b1) (1670) and [Sport 156](https://velobase.com/Pages/ViewComponent.aspx?AbsPos=1671&Enum=115&ID=BCA532EE-CF83-4C3A-B041-6EBF826CAA1D) (1671) each describe a double with steel arms/spider, 170 mm arm length, 128 mm bolt circle, fluted arms/spider, alloy rings and French or English pedal threads. They distinguish cottered 155 from square-taper 156. Their listings attribute left arms 157/158 to the 1974 catalogue, but these are not independently verified from the inaccessible scan. The approved guarded updates enriched the two bare descriptions from existing source 1; no source registration, year changes, links, inserts or deletes. The old descriptions were `Nervar Sport 155 (steel, cottered), France` and `Nervar Sport 156 (steel, square taper), France`. Readback confirmed the descriptions (213 and 217 characters), unchanged years, source and search text; rerunning affected zero rows. Nervar near duplicates returned zero pairs. Bike-spec values mentioning Nervar were checked; none identifies Sport 155 or 156 sufficiently for a new link. The 1974 maker-catalogue recovery and the earlier uncoded specimen questions remain open.

[Le Cycle no. 119, May 1971, p.17](https://ebykr.com/library/le-cycle-1971-05-quelques-productions-nervar/) illustrates a Dural Star double or triple (38–54T, 170 mm), a Dural 5 Vis double or triple (32–54T, 170 mm), and a three-arm steel 40/52T double with guard. The [maker advertisement, p.10](https://ebykr.com/library/nervar-1971-advertisement-jeux-de-pedalier/) also identifies Star competition and touring cranks, and five-arm steel cranks. Neither gives codes for these drawings.

Compared the original VeloBase main photos of [1667](https://www.velobase.com/Pages/ViewComponent.aspx?ID=E6B1C8A0-DD57-49C0-9F83-3CC8069E8AFD), [1668](https://www.velobase.com/Pages/ViewComponent.aspx?ID=5B6F0651-4BAF-4C02-9B22-77A022A10D9F), [1672](https://www.velobase.com/Pages/ViewComponent.aspx?ID=DA2726F5-9529-49BD-9C20-5D242D8FF54B), [1673](https://www.velobase.com/Pages/ViewComponent.aspx?ID=CF9EFBC6-1A9D-40D3-AD5B-11E2BC53A628), [1674](https://www.velobase.com/Pages/ViewComponent.aspx?ID=F75F169E-1452-4475-A0F2-BA65051205CF), [1675](https://www.velobase.com/Pages/ViewComponent.aspx?ID=CAD0F492-E656-4517-BC15-8471D4B26C89) and [1676](https://www.velobase.com/Pages/ViewComponent.aspx?ID=728F3AAF-6D9D-465E-B583-2F25ED36A040). Steel 1667 has plain arms on its spider, whereas the illustrated three-arm crank has recessed lines on its arms, more like 1668; the illustration does not establish a unique specimen identity. 1672–1674 have separate five-bolt spiders attached near the axle, broadly resembling the 5 Vis drawing, but the plate does not distinguish their specimen variants or confirm 631/633 codes. Star 1675 resembles the illustrated fluted arm and script; 1676 has different arm lettering. Neither illustration establishes a unique generation crosswalk or dates the individual specimen. The 1978 Star 1000 comparison is recorded in [cross-catalog notes](known-catalogs/cross-catalog-notes.md). Do not extend individual dates or merge these records on the illustrations alone. A coded dated maker plate or original dated fitment distinguishing the spider and arm markings is needed.

Live baseline: 1667 and 1668 are 1960–1970; 1672 is 1960–1970; 1673, 1675 and 1676 are 1970–1970; 1674 has no dates. All use source 1 and none has bike links. The Nervar near-duplicate report returned zero pairs; no DB changes made.

### Super Champion Course specimen comparison — 2026-11-23

[Catalogue C, February 1940, scan 2](https://www.disraeligears.co.uk/site/super_champion_catalogue_c_-_fevrier_1940_scan_2.html) offers a steel, cadmium-plated Course three-speed set with spoke protector and freewheel; a four-sprocket freewheel is optional. The illustration shows a separate fork and tensioner but does not establish the lever-knob variant. [VeloBase 4800](https://www.velobase.com/Pages/ViewComponent.aspx?ID=D27C8286-7AB3-4FBD-8F32-46EB62E774B1) describes a rounded lever knob, while [4801](https://www.velobase.com/Pages/ViewComponent.aspx?ID=1ECCD35D-A5A8-442E-8034-ECBABAC062DE) has a flattened marked knob and is described as aluminium. The 1940 drawing does not securely identify either specimen, and its steel description does not establish the material of 4800. VeloBase's 1937 maker tariff image lists Standard Course in steel and aluminium bronze, but does not provide a lever-variant crosswalk. The archive's [1938-labelled catalogue](https://www.disraeligears.co.uk/site/super_champion_presente_ses_modeles_1938.html) provides pages 10–16; p.14 mentions Course capacity, while p.13 refers to a deadline in October 1939, making the edition date uncertain. Neither available page establishes a variant match. No date extension, merge or database change is justified without a dated original fitment or maker illustration showing the distinguishing knob and associated mechanism. Both records currently have 1936–1936 and VeloBase source 1; the VeloBase listings themselves show 1936–unknown. The brand's parenthetical duplicate report returned no candidates; this is not proof of distinct identities.

**Course follow-up, 2026-11-24:** Inspected all eight pages of the [February 1937 Super Champion Alcyon leaflet](https://www.disraeligears.co.uk/site/super_champion_-_alcyon_leaflet_1937.html). Its dated tariff repeats Standard Course in steel and aluminium bronze and separately lists Compétition in duralumin and aluminium bronze, but neither it nor the other pages shows an identifiable Course lever/mechanism. The [1937 Wonder bicycle](https://teob.dk/en/bikes/wonder-saint-etienne/) has a dated receipt, but its account says a later derailleur was replaced with period-correct parts during restoration; the present gear cannot independently date its configuration to the original bike. Neither establishes 4800 or 4801; retain the hold. No database changes.

**Course follow-up, 2026-12-03:** Compared Disraeli Gears' [Super Champion document index](https://www.disraeligears.co.uk/site/documents_-_super_champion.html) with these notes and checked the uncited maker items most likely to depict a Course. The [February 1937 Dilecta leaflet](https://www.disraeligears.co.uk/site/super_champion_-_dilecta_leaflet_1937.html) has a frontal 1937 Circuit du Morbihan finish photo on scan 1, a references page listing patented features on scan 2, rider portraits and a 1936 *palmarès* on scan 7. It shows no visible mechanism or lever. The Leducq, Olympique and Tendil leaflets of the same date use the same template and list the same five models. The [1938 postcard](https://www.disraeligears.co.uk/site/super_champion_-_postcard_1938.html), headed *Champion de France et du Monde 1937–1938*, names "Course" and "Compétition" as fork-type sport models without an illustration. These sources attest the Course family name only, and the hold remains. Uncited leads remain in the index: dated 1936–37 race photos (Speicher, Aerts, Meulenberg, Maes and Lapébie), French registered design 26299-001 and the 9 March 1936 *L'Auto* Route-Utilitaire notice. Use a photo only if it shows the lever knob at legible size.

### Super Champion 1936 and 1946 catalogue review — 2026-11-24

Inspected all eight scans of the [1936 Olympique leaflet](https://www.disraeligears.co.uk/site/super_champion_-_olympique_leaflet_1936.html); scan 2 states the 1936 season and scan 8 lists six unnumbered derailleur models: Utilitaire, Standard Course, Compétition, Touriste Standard, Touriste Luxe and Professionnel. The tariff identifies materials, finishes, supplied freewheel and guards; four-sprocket options are listed for models other than the three-speed-only Utilitaire. Standalone three- and four-speed freewheels have no crosswalk to existing marked specimens 2251–2253. The tariff does not illustrate either Course lever, so 4800/4801 remain on hold. Professionnel cannot securely be equated with the later Tour de France specimen 4806 from this tariff alone.

Applied and verified 1936 source 554: added Utilitaire 12525, Touriste Standard 12526 and Touriste Luxe 12527 and enriched 4799 Compétition. Its previous description was `Super Champion Competition, France`, 1932–1936, source 1; years remain unchanged. The Touriste finish distinguishes Standard (cadmium-plated) from Luxe (chrome-plated). Catalogue-only year 1936 is an attestation, not a proven production start or end. Readback matched all four changes and an idempotency rerun affected zero rows.

Inspected all four scans of the [January 1946 provisional catalogue](https://www.disraeligears.co.uk/site/super_champion_catalogue_provisoire_-_janvier_1946.html). Scan 1 identifies Sport 46 Dural as new; scan 2 lists Sport Léger and the separately priced tandem version; scan 3 lists Mondial, front derailleurs for solo and tandem, freewheels (crossed out on this copy), and the Tour de France's wartime production interruption; scan 4 lists steel and light-metal rear hubs for Nivex dropouts. Fittings, spare parts and chain rests are outside component categories. The provisional catalogue calls the single-pulley model Mondial without a 45 suffix or drawing; a precise match to 4803 is not established. Likewise the uncoded front models cannot be confidently matched to generic 2666, and the marked freewheel specimens cannot be identified from the crossed-out listing.

Applied and verified 1946 source 555: added Sport Léger Tandem 12528 and Nivex rear hubs 12529 (steel) and 12530 (light alloy); enriched Sport 46 Dural 4809 and changed its weak 1940–1940 dates to 1946–1946 because the catalogue calls it new; enriched Sport Léger 4810 and extended its end attestation from 1940 to 1946. Before images: 4809 `Super Champion Sport 46 Dural, France`, 1940–1940, source 1; 4810 `Super Champion Sport Leger, France`, 1940–1940, source 1. The sparse Sport 46 4798 may overlap 4809, but its identity is not established by the catalogue name alone; no merge was made. Tour de France 4806, 1937–1950, is not capped because the interruption does not show whether production resumed before 1950. Readback matched all changes; an idempotency rerun affected zero rows. The post-load brand-scoped near-duplicate report returned zero pairs, and the potentially overlapping names were also reviewed manually. No bike-spec links exist for the nine added or changed components; the source does not establish new links.

**Later-source leads, 2026-11-24:** The [1 October 1947 catalogue](https://www.disraeligears.co.uk/site/super_champion_-_catalogue_1er_octobre_1947.html) and the February 1949 catalogue have since been read and reconciled; [review and specimen comparison](known-catalogs/super-champion.md#1947-and-1949-catalogue-review--2026-11-24) supersedes the earlier source-only assessment. The photographed Sport 46 4798 and Dural 4809 have different guide-pulley arrangements and are retained as distinct configurations; no Sport Luxe crosswalk is established. The [3x7 overhaul guide](https://sheldonbrown.com/Sachs3x7Overhaul.pdf) illustrates an alloy 3x7 hub, but does not identify it as MH-2101 or establish its match to Sachs specimens 2698/3507; it is useful background, not a model-code crosswalk. The previously reviewed 1937 Brooks and Ritchey catalogues remain insufficient for the specific holds recorded in their brand notes.

**Early derailleur source leads, 2026-11-24:** The dated [10 January 1938 Super Champion tariff](https://www.disraeligears.co.uk/site/super_champion_-_tarif_10_janvier_1938.html) and its supplement have since been reconciled and applied; the [catalogue comparison](known-catalogs/super-champion.md#tarif-10-janvier-1938--review-2026-11-24) supersedes the initial sample. The [February 1935 leaflet](https://www.disraeligears.co.uk/site/super_champion_-_leaflet_1935.html) is a separate three-scan earlier source, indexed for Standard, Luxe and a new Touriste; the archive describes the latter's chainstay-mounted tension arm. The 1935 leaflet has not been fully reconciled in this pass. The [1949 Holdsworth catalogue](https://ebykr.com/library/holdsworth-1949-aids-catalog/), folios 5–6, is a newly accessible dealer source naming Cyclo Standard, Oppy, Super Olympic and Ace, and Osgear Professional. The Super Olympic listing describes a single-roller three- or four-speed but has no identifying gear illustration on those folios, so it does not resolve 4213/4214 alone. A [forum post](https://forum.tontonvelo.com/viewtopic.php?t=9695) supplies three period-document fragments; the inspected illustration shows Tour de France, not an identifiable Course lever, and the other fragments show freewheel combinations and production claims. The initial source hunt made no DB changes.

**Cyclo 1949 advertisement, 2026-11-24:** The original November 1949 advertisement has been inspected and compared with pedal 3731 and Super Olympic specimens 4213/4214. The [advertisement review](known-catalogs/cyclo-gear-company.md#cycling-advertisement-november-1949--applied-2026-11-24) records the applied pedal update and the unresolved derailleur distinction. The five-scan [1948 Cyclo catalogue](https://www.disraeligears.co.uk/site/cyclo_catalogue_-_1948.html) is now accessible: scan 2 illustrates Standard and Super Olympic, though its Super Olympic illustration also appears in the 1949 material and does not alone distinguish 4213/4214. Disraeli Gears dates it to 1948.

The [52/A and 1948 comparison](known-catalogs/cyclo-gear-company.md#spares-fixed-selling-prices-ref-52a--comparison-2026-11-24) records the reviewed diagrams, complete offerings and remaining specimen distinctions. No database changes were proposed.

**1950 Salon lead, 2026-11-24:** The [Salon report and 1935 leaflet review](known-catalogs/super-champion.md#1950-salon-report-and-february-1935-leaflet--batch-applied-2026-11-24) records the applied Super Mondial 4811 comparison and other changes. The [remaining report inventory](known-catalogs/super-champion.md#remaining-salon-entries--applied-and-validated-2026-11-24) has been reconciled and applied.

**1935 Super Champion source check, 2026-11-24:** All three [leaflet scans](https://www.disraeligears.co.uk/site/super_champion_-_leaflet_1935.html) were reviewed; [comparison and identity limits](known-catalogs/super-champion.md#1950-salon-report-and-february-1935-leaflet--batch-applied-2026-11-24). No database changes are proposed from this leaflet.

**1994 Sachs German price-list fragment, 2026-11-24:** [MTB-News attachment](https://www.mtb-news.de/forum/attachments/sachs-1994-zubehoer-preisliste-12-jpg.2248244/) is a readable maker price-list p.12, printed valid from 01/94. Its Sachs 5000 MTB group lists CS-50-7128 as a seven-speed brown 11–28T cassette, plus full suffixes and order numbers for group components. This is relevant to CS-50 12497, whose 1994 English catalogue source 552 is blurred, but the page does not itself prove that the 5000 cassette and the 3x7 listing are the identical configuration. The rest of this price list and its cover are not recovered here. No DB changes.

**Holdsworthy 1967–68 source lead, 2026-11-24:** The [Bike-Riders Aids catalogue](https://ebykr.com/library/holdsworth-1967-68-aids-catalog/) has 45 accessible scanned spreads; its cover is transcribed as 1967–8. Visually inspected [scan 43, printed p.82](https://ebykr.com/wp-content/uploads/2026/11/ebykr-holdsworth-1967-68-aids-catalog-p43-scaled.webp): it lists Elvezia, ribbed, 14 oz, without a model number. The already-ingested 1976 Palo Alto catalogue calls Elvezia 75 a lighter, changed-tread successor to an older Elvezia, but neither listing by itself identifies the 1977 maker-leaflet construction behind 6752 or resolves its overlap with 9903. [Scan 19, printed pp.34–35](https://ebykr.com/wp-content/uploads/2026/11/ebykr-holdsworth-1967-68-aids-catalog-p19-scaled.webp) illustrates Universal 131/133 and a Vainqueur 999; the 131/133 listing was already assessed for Bianchi 6595 in [Universal notes](known-catalogs/universal.md). The small 999 photograph does not clearly show the spring or identify 1106. A [first reconciliation batch](known-catalogs/cross-catalog-notes.md#holdsworthy-bike-riders-aids-196768--first-batch-applied-2026-11-24) is applied; further component comparisons remain open.

**BSA follow-up, 2026-11-24:** The [1939 Holdsworth catalogue, folio 63](https://ebykr.com/library/holdsworth-1939-aids-catalog/) lists BSA pedals in several widths and finishes and gives 15 oz for a 3¾-inch pair; it does not illustrate or code the BSA model. An Online Bicycle Museum result identifies a [1938 BSA catalogue pedal page](https://onlinebicyclemuseum.co.uk/1938-bsa-gents-golden-key/?tax=tour&tid=64), but the page could not be retrieved for visual inspection. Neither source establishes which cage belongs to 3682 or 3683; retain the hold for a legible illustration or dated original. No database changes.

### BSA rat-trap cage distinction — 2026-11-24

The [BSA pedal page](https://onlinebicyclemuseum.co.uk/wp-content/uploads/2014/09/1938-BSA-OPPERMAN-3.jpg), hosted in the museum's [1937 Gold Medal article](https://onlinebicyclemuseum.co.uk/1937-bsa-gents-gold-medal-bicycle/) under a 1938 catalogue heading, illustrates and labels a rounded-end Lightweight Rat-Trap and a rectangular Racer type. The named designs correspond to the BSA-pierced, rounded-end [3682 specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=B9B7007F-B2BE-4AD8-AA1D-BD716854217D) and the rectangular BSA-pierced [3683 specimen](https://velobase.com/Pages/ViewComponent.aspx?ID=CD23BBAF-3F5F-4DB6-923E-036CFD993C30), respectively. This supersedes the inconclusive 1934 comparison below; keep them separate because the source distinguishes their cage styles. Its table lists chrome-plated 3¾-inch Racer pedals 1-7661 RH and 1-7662 LH; the specimen's size is not established, so do not assign those exact codes to it. The page itself has no visible imprint; 1938 is the museum's attribution. Neither this crosswalk nor the current evidence establishes production endpoints, so the live 1930/1930 fields and source 1 were not changed. No DB changes.

### BSA rat-trap pedal comparison — 2026-11-23

The [BSA replacement parts list](https://www.icenicam.org.uk/library/BSA/Bicycles_parts_list_1934-11-01.pdf) cover dates its prices to 1 November 1934; printed p.1 limits the parts to bicycles in the 1933 and subsequent ranges. Printed p.35 (PDF p.37) pictures a “New Pattern Rat-Trap Pedal” with pierced BSA lettering and a rounded outer end, but does not assign the pictured pedal a code or give its size. The adjacent table and part numbers concern rubber pedals, not the illustrated rat-trap. [3682](https://www.velobase.com/Pages/ViewComponent.aspx?ID=B9B7007F-B2BE-4AD8-AA1D-BD716854217D) has pierced letters and a rounded outer cage, a plausible visual match; [3683](https://www.velobase.com/Pages/ViewComponent.aspx?ID=CD23BBAF-3F5F-4DB6-923E-036CFD993C30) has a rectangular cage and different openings. The small source image cannot establish a coded or unique match to 3682, and no change to either record is justified on this image alone. Both live records have 1930–1930 and VeloBase source 1; VeloBase lists them as late 1930s–unknown. Seek an original dated pedal or clearer maker catalogue identifying its cage and part number. No DB rows changed.

The [1947 UK Raleigh catalogue](https://threespeedhub.com/wp-content/uploads/2013/04/Raleigh-Catalog-1947-UK.pdf)
calls FW a new offering on printed p.2 and shows the hub, ratios and Flick
trigger on p.24. The [Halfords accessories catalogue indexed as 1960](https://www.icenicam.org.uk/library/Halford/Accessories_1960.pdf)
still lists FW on printed p.21, alongside AW, AM, FM, AG and FG, plus Benelux
Mark 7 and T.D.C./Simplex freewheels. Sturmey-Archer Heritage's chronology
attributes the FW to 1945 and its 1946 instructions are independently indexed
by Iceni CAM. These findings prompted the review of row 2729. Beardshaw's
production record and the later 1973 US trade listing are reconciled in the
[brand notes](known-catalogs/sturmey-archer.md#earlier-date-and-specification-evidence).

Campagnolo also ranks high in the live screen. Its existing pre-1975
[maker catalogue work](known-catalogs/campagnolo.md) makes it a comparison
backlog before another broad hunt. Already-processed multi-brand material
includes [Falcon 1970](known-catalogs/cross-catalog-notes.md#falcon-lightweight-cycles-parts-catalogue--1970-uk-importer-data_source-352)
and [Brügelmann 1972](known-catalogs/cross-catalog-notes.md#brügelmann-radsport-shop-catalogue--1972-rennrad-geschichtende-data_source-400-2026-11-14).
The latter has family-level Simplex Critérium/Prestige and Huret Svelto that
were left as version matches to resolve. No catalogue availability date alone
establishes a full production range.

## Accessible archive inventory — 2026-11-23

Read-only archive and repository-note check for component catalogue candidates:

- [WTB 1994 catalogue and price list](https://www.gringineer.com/blogs/default-blog/1994-wilderness-trail-bikes-catalog-and-price-list): subsequently downloaded, reconciled and applied as source 519; see the [WTB catalogue notes](known-catalogs/wtb.md#1994-components-catalog-and-price-lists--applied-and-validated-2026-11-23).
- [Spin 1997 catalogue](https://www.gringineer.com/blogs/default-blog/1997-spin-catalog): reconciled and applied as source 520; see [catalogue notes](known-catalogs/spin.md#1997-spin-catalogue--applied-and-validated-2026-11-23).
- [Mavic 2009 Bike Systems ES](https://www.bikecatalogs.com/document/5801): subsequently obtained, reconciled and applied as source 568; see the [Mavic notes](known-catalogs/mavic.md#2009-bike-systems-source-assessment--2026-11-25).
- Older partial descriptions for OMAS, Rivendell No.4, Nashbar Spring 1988, STC 1978, Campagnolo February 1987 and Shimano 1989–92 are superseded by later full in-scope reconciliations in their catalogue notes. Branford 1990 and the 1994/95 and 1995/96 editions are also reconciled. No database query, page transcription, source registration or ingestion was performed in this inventory.

## WTB 1994 catalogue — applied 2026-11-23

The [catalogue and price-list photographs](https://www.gringineer.com/blogs/default-blog/1994-wilderness-trail-bikes-catalog-and-price-list) were downloaded and readable. The cover prints 1994 Components Catalog; the two separate WTB price lists also print 1994. The separate Specialized tyre list is undated and a separate letter is dated 15 June 1993; neither dates the other documents. The threaded bottom bracket page says available early 1994.

The user-approved changes were applied and validated as source 519; see the [WTB catalogue notes](known-catalogs/wtb.md#1994-components-catalog-and-price-lists--applied-and-validated-2026-11-23) for the inventory, old values, identity limits and validation. The undated Specialized sheet and the American Classic post were not included in the approved change set.

## Spin 1997 wheel catalogue — applied 2026-11-23

The [Spin catalogue](https://www.gringineer.com/blogs/default-blog/1997-spin-catalog) has a cover explicitly printed 1997 and four readable interior/back images. Spin is identified as Innovations in Composites, Inc.; it is not the existing Spinergy brand. Three-spoke hollow carbon-fibre/nylon composite wheels use replaceable 6061-T6 aluminium rims. The catalogue lists ATB front and eight-speed rear with 23mm rims and natural or optional ceramic braking surfaces; 650C road front and eight-speed Ultegra-body rear with 20mm rims; BMX Expert and Pro with 1.50in and 1.75in rims and modular flip-flop hubs. Hub construction and bearing details are in the catalogue notes. Ceramic is retained as an option rather than duplicated rows; individually fitted hub parts and replacement rims are not presented as independently sold products.

The approved source 520, brand 770 and six wheel records were applied and validated. See [Spin catalogue notes](known-catalogs/spin.md#1997-spin-catalogue--applied-and-validated-2026-11-23) for inventory, identity decisions and validation.

## Holdsworth 1949 Aids to Happy Cycling — source assessment 2026-11-25

The [24-page 1949 retailer catalogue](https://ebykr.com/library/holdsworth-1949-aids-catalog/) has a dated cover, a page-by-page transcription and a linked [original PDF](https://nkilgariff.com/Aids%20Catalogs/Holdsworth%20Aids%20Catalogue%201949.PDF), which returned HTTP 200. Retailer listings do not automatically resolve specimen identities. The source was registered as 569 and reconciled in two applied batches; the [catalogue notes](known-catalogs/cross-catalog-notes.md#holdsworth-aids-to-happy-cycling-1949--first-batch-applied-2026-11-25) record the changes and remaining evidence limits.

## Log

### Bike-link source priorities — 2026-11-21 (read-only)

**Motobécane tariff no. 7177 assessment, 2026-11-25:** The [general spares tariff](https://www.tobeconline.fr/assets/tarif_general_pieces_rechange_1982.pdf) is dated November 1982 on its cover and includes old as well as current stock; stock references are Motobécane order numbers. Visually checked PDF pp.115–116, 178, 192, 194, 207 and 218, plus the cover, guided by text-layer searches across the file; this is a targeted review, not a complete 224-page transcription or proof of absence. Printed p.113 lists a Nervar **2020 assembly** 36616 and right/left arms 36629/36630; existing 10980 already begins 1982. Printed p.216 lists **3020 chainrings** 98863–98871 in 52, 50, 48, 46, 45, 44, 42, 40 and 38 teeth, plus bolt 98872. It establishes 3020-labelled replacement rings in 1982, not by itself the complete 3020 assembly or the 170 mm / 42×52 configuration of 10981, whose 1983 start remains to be compared with independently dated assembled fitment evidence. The same page lists reference 98853 as **six-speed 600 SH, 13–22 teeth**; this supports 1982 availability of that configuration, not later availability or every intermediate sprocket. Existing 8131 already starts in 1982. Printed p.114 has an uncoded six-speed Hélico; p.190 has Maillard 700 kits and replacement sprockets; p.192 has uncoded six-speed Maillard 700 freewheels. Printed p.176 separately lists Nervar 1011 and Star assemblies and arms, and p.205 lists a Nervar 1010 assembly, without enough construction or fitment detail to equate them to other coded specimens. The checked passages do not establish Solida 5270A/5371/52D or Lightrace. Search/OCR absence elsewhere is not conclusive. Targeted online searches did not yield a later dated 600 SH parts list or Solida construction key. No DB/source/link changes; retain the later-source hunt and the separate 3020 assembly-date comparison.

The [98838 assembly follow-up](known-catalogs/motobecane.md#nervar-complete-assembly-stock-98838--2026-12-02) checks the preceding tariff page and compares its order numbers with the May 1985 illustrated parts book.

**Kalloy SP-248 fitment review, 2026-11-25:** The original 1993 Bianchi USA catalogue names Kalloy SP-248 for Virata (PDF p.18), Denali (p.24), Grizzly and Peregrine (p.25), and Project 7 (p.28). These are the five existing NULL seatpost specs 1533, 1635, 1652, 1669 and 1754. The 1992 Cannondale R800 page described below independently names SP-248 and says cold forged. No model number is printed for generic Kalloy micro-adjust fitments, and neither source establishes diameters, length or production endpoints. Applied and validated: component 12580 (`F09AF547-EE70-44E6-8067-D7A587C03D3D`), category Seat Posts, brand Kalloy 622, observed 1992–1993, description Cold-forged seatpost, source 563 (1992 Cannondale). Added category-brand 18/622 and linked the five formerly NULL specs to 12580. Bianchi source 47 supplies the 1993 fitment observations. The 1992/1993 dates are observations, not production endpoints. Readback confirmed the component and all five links; rerun affected zero rows; Kalloy near-duplicate report found no pairs; whole-database quality remained at zero errors and unchanged review findings. Generator/live comparison remained at zero gained or changed and 15 pre-existing lost proposals: the exact title matches without an override. For restoration, confirm current references before clearing only those five links and deleting the component, and remove the category relation and source only if unused.

**Rigida / Kalloy / Vredestein source check, 2026-11-25:** The publicly retrievable [1992 Cannondale catalogue](https://vintagecannondale.com/year/1992/1992.pdf) has `1992` on its cover. Visually checked PDF p.31 / printed p.32: the R800 specification explicitly names **Kalloy SP-248, cold forged**. This supersedes the earlier statement below that no period SP-248 source had been found. This is a dated bicycle-maker fitment page, not a Kalloy range catalogue, and does not establish diameter, length, clamp construction, weight or production endpoints. It is a new coded lead for the five unlinked 1993 SP-248 specs; a live exact-title search found no SP-248 component. Reconcile the source and the 1993 original fitments before proposing a row and links; do not transfer present-day retail specifications to the 1992 part. Targeted searches for Rigida Jade/Saphir and Vredestein Racer II did not yield a newly available maker/dealer page or coded period specimen; the [May 1989 dealer advert](known-catalogs/vredestein.md#racer-mk-ii-dealer-advert-10-may-1989) subsequently resolved the Vredestein source gap. No DB, source or link changes.

**Belleri 2016 / Philippe stem source check, 2026-11-25:** Located the [Motobécane general spare-parts tariff no. 7177, November 1982](https://www.tobeconline.fr/assets/tarif_general_pieces_rechange_1982.pdf), covering bicycles, motorised machines and horticultural equipment. Visually checked its printed p.179 (PDF p.181): Motobécane reference **94647** is an engraved Belleri handlebar, with no maker model or construction key. Printed p.183 (PDF p.185) lists Philippe stems under Motobécane references **95159–95164**, with lengths 70, 80, 90, 100, 120 and 130, plus separate polished and anodised Belleri stems. These are Motobécane spares numbers, not manufacturer model numbers; neither page identifies Belleri 2016, calls the Philippe stem Professional, or gives bicycle-model fitments. The tariff is a useful dated source lead but not the requested crosswalk; only these two pages were visually checked, not the 224-page tariff as a whole. Its text layer also suggests Nervar 2020 crank arms and 3020 chainrings, which require original-page verification and separate reconciliation. The existing 1981–83 Motobécane US fitment tables name Belleri 2016 and Professional, without distinguishing construction. No manufacturer sheet or coded original fitment for either target surfaced in targeted searches, and no DB, source or link changes were made. Seek a manufacturer model sheet or an illustrated Motobécane parts catalogue linking its stock references to the specific bicycle and maker codes; do not infer identity from a shared maker or the tariff's stock numbers.

**Belleri Competition follow-up, 2026-11-26:** The [1979 US Motobécane catalogue](https://www.velobase.com/CatalogScans/Motobecane/1979_Motobecane_catalog.pdf), specification table, names an alloy Belleri Competition handlebar and stem on the Grand Record, matching unlinked specs 23793 and 23794. The previously found [1981 Sur Mesure excerpt](https://vintageracingbicycles.de/wp-content/uploads/2022/04/Sur-Mesure-1981.pdf), printed p.77, also names an anodised Belleri Competition racing bar and stem on the C7. Neither identifies a maker code or provides a distinguishing view establishing whether either item matches the existing unnamed Belleri specimens; the shared name does not establish identical versions across the two fitments. Source 455 already represents the 1979 catalogue; the 1981 excerpt is not registered. Existing Belleri near-duplicate report returned no pairs, but the report does not compare uncoded specimen identities to a catalogue-only name. No component, source or link changes; seek a coded maker sheet or original fitment showing the relevant bar and stem markings and construction. A [forum discussion](https://www.velovintageagogo.com/t26038-belleri) reproduces a purported 1972 Belleri advertisement and notes several visually similar marked stems, but its images could not be inspected in this pass; do not infer a marking chronology from the discussion.

**Belleri advertisement recovered, 2026-12-02.** The original display advert in the forum lead is legible. It prints **BELRI**, **Nouveautés 1972**, and the manufacturer name **Tubes et chromes Belleri**. It advertises lightweight Italian and Franco-Belgian racing bends plus recessed-expander stems in lengths 65, 85 and 105. The artwork shows the bar and stem, and the lower right carries a *Le Cycle* advertising mark. The crop supplies no issue number or printed page. It independently documents the shapes and recessed-expander offering in the 1972 range. The source gives no 2016 or Competition designation and no cross-reference to the 1979/1981 bikes or to the Philippe stems. Continue to seek a coded comparison for those exact items. [Original advert image](https://i.servimg.com/u/f46/18/51/47/06/screen10.jpg) · [Scan holder’s post](https://www.velovintageagogo.com/t26038-belleri).

**1979 Motobécane spares book, stems and bars, 2026-12-04.** The *Pièces de rechange bicyclettes* catalogue 1979, n° 51196, has a printed index on p. 2. It lists *Potence de guidon* on p. 14 and *Cintre de guidon* on p. 15 (PDF pp. 16–17; printed page = PDF page − 2). Both pages were read visually at 300 dpi, and each dot was checked against its column header. The columns are French type codes, and the catalogue prints no code-to-name legend. [Spares catalogue thread](https://forum.tontonvelo.com/viewtopic.php?t=53482).

| Printed page | Entry, PD number | Type columns |
|---|---|---|
| 14 | `Potence dural course anodisée Belleri φ 25` Lg 90 / 100 / 120, **11563 / 11663 / 11863** | C41 (all three lengths) |
| 14 | `Potence dural course anodisée Philippe CF` 90 / 100 / 120, all printed as **103063** | CF 90: T3, C31, C5. CF 100: RH5, RD5, T3, C31, C5. CF 120: C5. |
| 15 | `Cintre course dural type Italien anodisé φ 23,5 Belleri`, **105446** | C41 |
| 15 | `Cintre course dural Philippe professionnel anodisé φ 22,5 Larg 420`, **105046** | C5 |
| 15 | `Cintre course dural gravé φ 23,5`, **8346**, unbranded | TR2, T3, MC1, C2, C31 |

This is the first numbered source to give the Motobécane Philippe stem a maker designation, **CF**. In the [1982 ATAX/Philippe catalogue](known-catalogs/atax.md), source 157, a `C` suffix marks a hex-socket expander (PSC, POC, PRC). Its forged race stem is the **CFC** family, row **8512**, with 70–125 mm extensions. That makes the 1979 CF a plausible plain-expander form of the same family. This is an inference from the code pattern; neither source shows a CF stem. The bar entry names Professionnel, the model of **2895** (Philippe Professionnel 351, 1970–1982). The printed φ 22,5 differs from the 23.5 mm tube of every other dural racing bar on the page and from 2895's 23.5 mm. Treat it as printed, possibly a misprint.

**CF follow-up, 2026-12-05:** Targeted English and French web searches for Philippe CF, CFC and ATAX stems returned generic or unnumbered stems and unrelated uses of CF. No maker page or marked CF specimen was found to test the inferred relationship to 8512; revisit with a newly accessible coded catalogue or specimen. No database changes.

**Belleri, CF and 3020 second pass, 2026-12-05:** An extended French search for a Belleri catalogue or the Competition and 2016 references returned only marketplace listings. Ebykr's transcriptions add two more bicycle-maker fitments without model codes: the 1983 Cannondale ST-500 brochure has `Belleri, Randonneur, anodized, engraved`, and the 1986 Cannondale catalogue has `Belleri, alloy, Cannondale engraved`. The recovered [1984 and 1990 Brügelmann text](#brügelmann-missing-editions--2026-11-19-source-hunt) has no Belleri entry and no Philippe or ATAX stem listing. For Nervar 3020, an extended search found owner descriptions only, and Ebykr's transcriptions of the 1981 and 1982 U.S. Motobécane catalogues print 1020 and 2020 alone, as already loaded. No assembled 3020 dated 1982 or earlier surfaced. No Solida key or Lightrace code was found. No database changes. [Cannondale 1983](https://ebykr.com/library/cannondale-sport-touring-brochure-1983/) · [Cannondale 1986](https://ebykr.com/library/cannondale-catalog-1986/).

The spares book alone did not establish model-name equivalence across markets. The initial cockpit comparisons suggested C5 against the U.S. Le Champion and C41 against the U.S. Grand Record. The recovered French catalogue shows different frame materials and equipment across those builds. The U.S. catalogue directly supports the reviewed Le Champion bar links to **2895**. [French and U.S. comparison](../../ingest-bike-specs/references/known-catalogs/motobecane.md#1979-french-catalogue-and-dated-retail-tariff) · [Le Champion bar review](../../ingest-bike-specs/references/known-catalogs/motobecane.md#le-champion-philippe-professionnel-bar-review--2026-12-04).

**French catalogue recovered.** The public Calaméo scan shows C5, C41 and C31 under their type codes and includes the separately dated **1 May 1979** tariff. C41’s catalogue text names the forged, anodised **Belleri Competition** stem. The spares table above supplies the matching C41 stock numbers **11563 / 11663 / 11863** and 90 / 100 / 120 mm lengths. Its C41 bar entry identifies PD **105446**, anodised Italian bend. The French brochure leaves the bar model unnamed, so the U.S. Competition bar and 2016 identities still need a cross-reference. On C5, the brochure names the forged, anodised **Philippe Professionnel** stem and the spares table calls it **CF**. The C5 cockpit photograph shows the clamp profile without a legible code or a clear view of the expander, leaving the CFC relationship to **8512** open. Live title and description search found no Belleri Competition stem row by name, with forged candidates **6467–6469** still identified by construction alone. The comparison provides a basis for testing those specimens against the C41 stem. [C5 photo and text](https://www.calameo.com/read/000052438b1be575166eb?page=9) · [C41 and C31 specifications](https://www.calameo.com/read/000052438b1be575166eb?page=11) · [Tariff course table](https://www.calameo.com/read/000052438b1be575166eb?page=14).

**Live coverage source triage, 2026-11-25:** `/linkCoverage?unlinked=50` and read-only grouped bike-spec queries identify priorities below; counts are unlinked spec rows for the exact quoted values, not guaranteed link gains. The report's `source_hunt` and `override` hints are heuristic, and generic values and reviewed ambiguities do not establish an identity. No DB or matcher changes.

- A 1979–82 KKT maker/OEM code key or coded original must distinguish **RT-E1** from RT-E and RT-E II: ten 1979–82 Miyata pedal specs remain unlinked. Panasonic's 1985 fitments do not prove the alias; see [KKT review](known-catalogs/kkt.md#panasonic-identity-review--2026-11-18-read-only).
- A 1981–83 Belleri maker or Motobécane parts sheet showing **2016** bend construction could address six unlinked handlebar specs; a named **Philippe Professional** stem is insufficient to pick a model for twelve 1975–83 specs. Seek a period coded crosswalk or original fitment, not a bare name. The held [1982 ATAX/Philippe catalogue](known-catalogs/atax.md) covers numbered stems and bends, but does not establish those stem fitments; the held 1982 Brügelmann bar entry is generic.
- A 1980–85 Rigida maker/dealer rim sheet naming **Jade** and **Saphir** could distinguish three and two 1981 unlinked specs respectively. The 1979 Motobécane list identifies 13/20, not these models; seek a new public scan or holder, including a newly accessible Kitching/Freewheel catalogue, rather than rechecking exhausted sources.
  **2026-12-01 worklist check:** Kalkhoff’s Saphir specs 772/789 both link to existing AVA Saphir 4939 at model level. The Jade sourcing action remains open for 12914, which has Kalkhoff fitment and a marked specimen. [Kalkhoff reconciliation](../../ingest-bike-specs/references/known-catalogs/kalkhoff.md#1981-catalogue-wide-component-link-review--applied) · [Retained component provenance](known-catalogs/cross-catalog-notes.md#retained-component-provenance-check--2026-12-01).
- A 1992–94 Kalloy model sheet could identify **SP-248** (five 1993 seatpost specs). The [Jan Terpstra replacement tyre listing](known-catalogs/vredestein.md#racer-mk-ii-dealer-advert-10-may-1989) identifies Vredestein Racer MK II in both period sizes.
- A 1984–85 Sansin OEM parts key could distinguish **ET-QS** (three 1985 hub specs) from ET-Q; 1981 and 1987 maker catalogues and Panasonic fitments do not establish the suffix crosswalk. The existing Peugeot/Motobécane spares action already covers Solida 52D and Nervar 1020, and the parked 1986–92 Brügelmann action is another potential multi-brand source. Do not treat its existence as proof that any particular model appears.

**Peugeot/Motobécane spares search, 2026-11-25:** Searches for French bicycle parts lists and the specific 600 SH, 5270A, 5371 and 52D codes did not locate a newly posted qualifying spares list. Ebykr's [MBK Motobécane Course-Training catalogue](https://ebykr.com/library/mbk-motobecane-catalog-course-training/), posted 3 November 2026, is a 12-page bicycle catalogue from an older Bulgier scan, not a spares key. Its undated edition mentions the 1984 Tour de Romandie; Ebykr consequently describes it as 1984 or later, not a securely dated 1984 edition. Its page 10 transcription lists six-speed Maillard SH without the 600 code, and a Solida crank without a model code; page 11 lists five-speed Hélico without 600 SH. These generic labels cannot date either 600 SH variant or identify the requested Solida construction. The [Maillard PDF](https://leblogduvelovintage.art.blog/wp-content/uploads/2022/09/maillard-1-1.pdf) lists both 600 SH speeds, but this is not evidence of later availability beyond the already reconciled 1982 listing without an independently established later edition. A [seller's Peugeot PH13 listing](https://vendre-son-velo.com/occasion/rare-peugeot-de-course-1984/) names Solida 5371, but its modern used-bike description does not establish original fitment or a construction key. No DB, source or link changes; retain the existing search for a newly available dated parts list or maker key.

**Motobécane 1979 spares follow-up, 2026-11-24:** The complete [parts catalogue no. 51196](https://forum.tontonvelo.com/viewtopic.php?t=53482) was previously used for the Rigida review; this follow-up checked the indexed crank, bottom-bracket, hub and freewheel tables rather than claiming a new full ingestion. Printed p.9 lists Nervar 1011 bottom-bracket fittings with 117 mm square-taper spindle, chromed cups and lockring; p.10 identifies 170 mm duralumin square-taper 1011 crank arms, the right with three attachments, for bike columns RH5 and RD5. Page 12 lists a 48T dural single ring in the same bike columns, a fitment association rather than an assertion that this is the only 1011 configuration. Motobécane PD stock numbers are not automatically maker codes. Page 17 identifies Normandy/Atom hubs by construction and Pélissier 1000; p.30 identifies Maillard 700 six-speed, but neither establishes 600 SH. Pages 10–12 do not name 1020, 5270A, 5371 or 52D. A live bike-spec search found four unlinked Nervar 1020 road double specs (23949, 24157, 24390, 24669) and no named 1011 spec; the 1011 table does not establish a 1020 crosswalk. Only the relevant tables were sampled; other pages have not been ruled out. No database or source changes.

**Motobécane 1981 Sur Mesure source check, 2026-11-24:** The eight-page [Bicyclette à la carte excerpt](https://vintageracingbicycles.de/wp-content/uploads/2022/04/Sur-Mesure-1981.pdf) has a 1981 cover and printed pp. 75–81. Printed p.81 identifies the PA1 track base model's Nervar 1020 as a five-arm crankset with a single 50T ring and 170 mm arms. This attests the name and track configuration in the cited edition, but does not establish spider, axle, material or a crosswalk to the unlinked road double 1020 specifications. Printed pp.80–81 list Lightrace headsets without model codes, so neither identifies 3032 or 3033. Printed p.78 lists Maillard 700 Or Sprint with 13–18T six-speed configuration; p.79 lists 700 Course and 700 professionnel hubs without further model codes. This is an excerpt of complete-bike fitments, not a component parts key; do not infer production endpoints or create component links from generic fitment. Live title search found no Nervar 1020 component. The existing parts-list hunt remains open; no DB or source changes.

Reviewed live unlinked specs, candidate component identities, the explicit
leave-unlinked registry and linked-date findings against the acquisition backlog.
This is source triage: no DB/source/date/link/CSV/matcher edits or SQL proposal.
Generic maker/material/size descriptions and reviewed ambiguity are not promised
link gains. Re-query coverage for current counts rather than treating the older
priority lists below as current inventories.

**First reconciliation: SR coded Raleigh hubs.** The newly working Headbadge
endpoint supplies original 1986 tables; the 1985 Sheldon scan is also readable.
CRH-310, CRH-301, MTH-100 and MTH-100SD are now supported by inspected bicycle-maker
tables, without waiting for a complete SR No.19–23 catalogue. See the
[page/code ledger and exact spec IDs](known-catalogs/sakae-ringyo.md#raleigh-coded-hub-source-recovery--2026-11-21-read-only).
The [applied reconciliation and validation](known-catalogs/sakae-ringyo.md#raleigh-coded-hub-reconciliation--2026-11-21-applied-and-validated)
supersede the comparison/proposal-only status: four code-specific records
12202–12205 and the supported bounded links are applied. Generic SR hubs and front/rear mixtures
need their own identity evidence. This supersedes the earlier SR-hub “nothing
period found” status below, not the parked full-range catalogue hunt.

**Second reconciliation: Strong NS-3 seatpost.**
The [applied NS-3 reconciliation and validation](known-catalogs/strong.md#ns-3-reconciliation--2026-11-21-applied-and-validated)
supersede the acquisition/proposal-only status. Original Miyata1987 and
Bianchi1990–92 fitment pages are now checked; the accessible Kuwahara table
also distinguishes NS-3C. Component12206, source504 and the supported named
fitment links are applied; the unnamed Micro specimen has no proven NS-3 crosswalk. The original
Kuwahara pages are bicycle-maker fitment evidence, not a Strong range catalogue.
The earlier403 Retrobike Specialized1991 lead now has an accessible German
catalogue alternative with a visually verified NS-3 table; edition equivalence
is not assumed. Source URLs, exact targets and specimen limits are in the brand
notes. This supersedes the old Strong NS-3 source-gap note below.

**Solida coded cranks.** The
[applied 5171/5271 reconciliation and validation](known-catalogs/solida.md#5171-and-5271-reconciliation--2026-11-21-applied-and-validated)
supersede the comparison/proposal-only status: the original Peugeot fitments
and generic specimens are checked, components12207/12208 and the supported
exact links are applied. Existing technical source 489 is reused. Other codes
still require separate evidence; no full Solida maker catalogue was recovered.

The technical table is a 122mm/five-arm key, not evidence of availability
in1995 or a way to distinguish the generic1851 specimen from either model.
Keep5270A,5371/S371,52D,520,5470,100/101,2000 and the MBK32D/55D/75D codes
separate pending their own evidence. Nervar1020/3070/5570 need separate keys;
2020S may instead require reconciliation with existing2020 component10980.
The earlier failed broad Solida/Peugeot spares hunts remain valid; the technical
table is an additional usable lead, not a recovered1980s maker catalogue.

**High-value source still wanted — Tange headset code/construction key.**
Prioritise the identity of TH-108 (1989–90 Bianchi), maker attribution for
TH-305C (1990 Bianchi), and the MES/MES-1, Unique FE/X and Falcon/New Falcon
crosswalks. A target-year component sheet could also supply construction and
dimensions for TH-305, AW27, MX 600M and 230 SLP. The 1986/88 Tange frame
catalogues cover tubing and frame parts. Reopen the broad hunt for a new
headset-page lead.

The [applied Tange fitment review](known-catalogs/tange.md#coded-headset-fitments--applied-and-validated-2026-11-21)
records the Peugeot, Bianchi, Miyata and Motobécane equipment tables used
for six new headset rows and 22 links.

Live follow-up confirmed 22 links to those components, the three unlinked
TH-108 specs (7033/18526/18631) and the six unlinked Bianchi H.L. spec IDs
in the handlebar follow-up below. Keep TH-305C's root-code attribution
provisional and preserve the separate MES and Falcon identities pending a
maker crosswalk. The H.L. Dirtdrop and MTB-110 need a coded sheet or original
specimen that distinguishes them from Nitto and SR. Revisit HTI/VP pedals
and H.L., Kalloy, Kusuki and ITM bars/stems when an applicable period
maker or importer sheet or a coded original fitment becomes available.

**Date/identity evidence, distinct from new links.** Maillard 600 SH 8130/8131
have linked 1988-and-later fitments beyond their stored 1987 end; seek a coded
later Sachs-Maillard/Peugeot offering and distinguish Helicomatic variants
before changing bounds or mappings. Stronglight A9 locknut row 3112 likewise
needs an A9/A9H and locknut-construction key for its 1987–89 Peugeot links;
the [1986 catalogue review](known-catalogs/stronglight.md) explicitly left these
bike-derived conflicts outside its scope. A date warning is not evidence that
the existing variant is correct. The Sedis1402/8765 identity/treatment review is
now [applied and validated](known-catalogs/sedis.md#sedisport-duplicate-and-fitment-reconciliation--2026-11-21-applied-and-validated);
it does not require another source hunt.

**Lower immediate bike-link return:** the
[Tioga1989/1991 component reconciliation](known-catalogs/tioga.md#19891991-component-reconciliation--2026-11-21-applied-and-validated)
is applied and validated; the live remaining text in scope is generic “Tioga sealed”
headsets, not named Farmer John/Mud Dawg/Surefoot/City Slicker gaps. KKT RT-E1
has an existing reviewed RT-E/RT-EII identity hold; do not present it as a fresh
easy model addition. UK contact-only acquisition and paid Yaesu remain deferred.
Source URLs/pages and unresolved comparisons are retained here; disposable
downloads, audit snapshots and renders were removed after documentation checks.

### Gringineer component maker leads — triage 2026-11-20

**Titec follow-up applied and validated:** the [full reconciliation, exact changes and validation](known-catalogs/titec.md#1997-maker-catalogue-and-dealer-sheet--applied-and-validated-2026-11-20)
supersedes the Titec sample-only assessment below. Source499 supports four
description enrichments and19 additions12171–12189; existing dates and all
bike mappings are unchanged, and the rerun affects zero rows. The illustrated maker catalogue
confirms the stored185g/115g road-stem weights; its dealer sheet conflicts.
**Specialized/Ringlé follow-up applied and validated, 2026-11-21:**
[Specialized1989](known-catalogs/specialized.md#components-1989--applied-and-validated-2026-11-21)
uses source500:15 existing description updates and nine additions12190–12198.
[Ringlé1995](known-catalogs/ringle.md#racing-components-1995--applied-and-validated-2026-11-21)
uses source501:six existing updates and road Zooka12199. Existing dates/links
are unchanged. Full117-catalogue mapping findings and whole-DB quality findings
are unchanged; both reruns affected zero rows. TriCross/bar and exact Bubba
cap-identity limits remain in the brand notes. This supersedes the inventory/
proposal-only status; original source/specimen comparisons are preserved there.
**Paul variants applied and validated,2026-11-21:** [Powerglide/Love Lever result and evidence](known-catalogs/paul.md#powerglide-and-love-lever--applied-and-validated-2026-11-21)
supersedes its acquisition/proposal-only status. Three existing retitles/
clarifications and Love Lever additions12200/12201 are applied; sources502/503.
A newly recovered internally1996
maker booklet gives175g for medium Powerglide and110g per pair for the revised
brass-pivot Love Lever; the green brochure gives167g for medium Powerglide.
Branford's199g/pair and stainless pivots were verified in the original scan.
The dated1996 sheet separately offers standard/23mm LP levers. Existing
dates and bike links are unchanged. Actual mappings across117 loaded catalogues and
whole-DB quality findings are unchanged; the full SQL rerun affects zero rows.

**Paul 1996 remaining components applied and validated, 2026-11-22:** the
maker catalogue's remaining in-scope pages were reconciled as source 502;
eight new components and the preserved identity/measurement limits are in the
[catalogue notes](known-catalogs/paul.md#1996-maker-catalogue-remaining-components--applied-and-validated-2026-11-22).
Do not re-offer this edition as unread.

Historical acquisition triage: read-only follow-up to the four unopened posts below. All four
posts and their original image links are accessible. Selected scans were
downloaded and visually inspected; this is acquisition/quality triage, not a
full page inventory, component reconciliation or ingestion. No dates, DB
records, sources, CSVs or matcher rules changed; no SQL prepared.

At that acquisition baseline the source-label search found no Specialized, Ringlé, Titec or Paul maker
catalogue registration. Existing Branford sources471/473–475 and Guida353/357
already support some related records; the maker pages should supplement that
evidence, not cause duplicate components or silently replace edition-specific
specifications. Model-title checks are a baseline, not proof that every named
offering needs a new row.

| Source / accessible image set | Visually checked and dating limits | Specific research value / next comparison |
| --- | --- | --- |
| [Specialized 1989 Components](https://www.gringineer.com/blogs/default-blog/1989-specialized-components-catalog): featured cover plus7 body images, `Speccomp1989_0001.jpg`–`_0008.jpg` | Cover explicitly says1989 Components. Checked0001,0002,0004,0008: cover, tyre tables, shoes/bags and address back cover. Remaining four images not visually inventoried; physical completeness not certified. | Manufacturer tyre specifications distinguish sizes and belt options.0002 explicitly separates Fat Boy from Fat Boy/K4; its TriCross is700x35C or27x1-3/8, not automatically the26in9909. Compare with10230 and edition-specific tyre rows before extending identities. |
| [Ringlé 1995 Racing Components](https://www.gringineer.com/blogs/default-blog/1995-ringle-racing-components-catalog): featured `img-2349-1_0ecc2423-1ac6-49ef-be43-0dbbdd937aea.jpg` plus11 body photos, `img-2350-1.jpg`–`img-2360-2.jpg` | Checked cover2349, intro/Twiststix2350, Zooka Clamp-On2355 and back2360. Cover prints1995; back copyright is1994 and shows1994 sponsored teams. These are distinct document facts, not a reason to relabel the edition1994. Other eight photos not visually inventoried. | Maker Zooka construction and reference-weight/configuration evidence for12049, supplementing Branford473. Intro says products have undergone revisions: do not assume identical construction from an unchanged model name. Full remaining product inventory still needed. |
| [Titec 1997 catalogue and dealer sheet](https://www.gringineer.com/blogs/default-blog/1997-titec-catalog): featured `titec1997_0001.jpg`,13 body scans `_0002.jpg`–`_0014.jpg`, and `Image_20260828_0003.jpg` | Checked cover0001, intro0002, downhill0003, technical0014 and the dealer sheet. Cover has97; dealer list explicitly says1997 (small revision imprint not relied upon). Ten intervening catalogue images not visually inventoried. | Strongest immediate comparison: model-specific seatpost alloys/lengths/weights, road stem specifications and saddle variants versus six existing Titec rows. Exact sampled differences below. |
| [Paul catalogue and dealer sheet, attributed1997](https://www.gringineer.com/blogs/default-blog/1997-paul-component-engineering-catalog-and-price-sheet): featured `paul1997_0002.jpg` plus body0003,0001,0004,0005 | All five posted images visually inspected. Green brochure panels include brakes, hubs, front/rear derailleurs, levers, accessories and company history. No independent1997 imprint established on those panels. Dealer sheet0005 expressly dates itself **15September1996**; retain it as separately dated evidence. Completeness of the physical brochure is not established. | Named Powerglide cage configurations and weights can be compared with4369/4370; standard Love Lever versus Love Lever LP must be distinguished before matching12027. Other named brakes/hubs/409 are acquisition candidates, requiring alias/category/generation reconciliation before any proposal. |

**Titec acquisition-stage comparisons (subsequently reconciled above).** The original
[1997 dealer sheet](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/Image_20260828_0003.jpg?v=1787968843)
is a compact maker specification source, not just a seller description:

- Al-235 is350mm,235g and butted2014; live11612 combines a1996 guide's270mm
  offering with a1999 guide's350mm/7075-T6 specification. Determine whether
  these are versions of one named model, or a source/transcription conflict;
  the1997 page does not justify overwriting either guide's claim.
- C-191 is350mm/191g and is listed separately from C-222350mm/222g and Carbon
  Road270mm/184g. Live11613 combines270mm/180–190g and350mm/200g from the
  guides. The maker list supplies a useful intermediate specification and
  prevents treating all carbon posts as C-191.
- The Berserkr saddle range distinguishes ST, CX, TI, KTI and DH-KTI. KTI is
  257g on this list; live11679 KTI is198g from Guida357. Check construction,
  weighing basis and edition before calling either number an error.
- Road titanium stems are separately listed as Ahead145g and quill175g;
  live11831/11830 are115g/185g from Guida353. Check configuration and the
  illustrated catalogue pages rather than copying a new weight into the old
  row. Off-road stems are a separate section, not road aliases.
- Live11858 titanium seatpost has no explicit counterpart in the sampled
  dealer list. Its absence there does not disprove the guide offering.

**Other directly useful evidence:**

- [Specialized tyre table0002](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/Speccomp1989_0002.jpg?v=1794971462)
  lists unbelted Fat Boy26x1.25/375g,26x1.95/695g and24x1.25/335g separately
  from Fat Boy/K4,26x1.25/420g. Current11351 describes the unbelted1.25
  offering. Keep casing/bead/belt distinctions explicit; K4 is not a synonym
  for every Fat Boy and these differences do not establish a duplicate.
- [Ringlé Zooka2355](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/img-2355-1.jpg?v=1764983061)
  specifies a machined hollow7075-T6 body, internal steerer binder, removable
  bar mount, titanium fasteners and a reference180g at135mm/0deg/1in.
  Compare12049's configurations against this maker page; do not treat180g
  as a weight for every Zooka length/diameter.
- [Paul technical panel0003](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/paul1997_0003.jpg?v=1791647833)
  prints Powerglide167g for the medium cage, with42/36/27T long/medium/short
  capacities. Existing4369's195g and4370's early-version label are insufficient
  to identify either with that pictured generation. The
  [separately dated dealer sheet0005](https://cdn.shopify.com/s/files/1/0661/0501/6425/files/paul1997_0005.jpg?v=1791647921)
  lists standard and LP Love Levers separately and identifies LP's23mm pull
  for Motolite. Do not overwrite the older199g/pair12027 with a different
  generation or an unclear single/pair weight from the brochure.

Live readback covered all rows under Specialized53, Paul463 and Ringlé763,
plus the six Titec-titled records. Focused checks found no bike links on the
13 sampled comparison records (4369/4370,9909/10230,11351,11612/11613/11679,
11830/11831/11858,12027/12049). This does not claim an all-brand link audit
or demonstrate an immediate wrong bike mapping. No duplicate merge or new
component count is proposed. TODO replaces the completed unopened-post triage
with the specific remaining maker-page comparisons. Task-created HTML, image
downloads, review copies and the temporary image index were removed after
preserving source URLs and the exact inspected filenames here.

### Bikalog index recheck and gringineer.com catalogue posts — 2026-11-20

- **Bikalog** (`GET https://bikalog.org/api/catalog`, 161 brands, 531 files):
  nothing for the open wants (Bianchi 1974–77 / 1979–80 / 1994–99, Brügelmann,
  Gipiemme, Vittoria, Yaesu, SR, Dia-Compe, Sedis, Nashbar/QBP/J&B). Files not
  named in these notes: Raleigh `raleigh-1982-racers.pdf`, `raleight-1983.pdf`,
  `raleigh-1984-racers.pdf`, `raleight-1984-us-leaflet.pdf`, Michelin
  `michelin01.pdf` (2001) and Campagnolo `campagnolo-1992-rims.pdf`; the DB
  already holds 1982–84 GB Raleigh and 1992 Campagnolo Rims Range sources, and
  the files were not opened.
- **Velopedia Brügelmann 1990:** the legacy index and Show/2071 URLs still
  return 404. The current site is a script-rendered application behind a
  visitor session check; its catalogue list was not queried.
- **gringineer.com** (Shopify blog, 61 articles in `sitemap_articles_1.xml`;
  only the 1989 Bianchi post was recorded before). Page photographs or scans
  on `cdn.shopify.com`, fetched without restriction:
  - [1990 Bianchi](https://www.gringineer.com/blogs/default-blog/1990-bianchi-catalog),
    16 images: the catalogue already loaded as source 168, with both halves of
    the specification table. Used for the 1990 date review.
  - [1991 Bianchi](https://www.gringineer.com/blogs/default-blog/1991-bianchi-catalog)
    (9 images) and [1992 Bianchi](https://www.gringineer.com/blogs/default-blog/1992-bianchi-catalog)
    (12 images): Bianchi USA editions with specification blocks beside each
    model. The [full 24-page copies and model inventory](../../ingest-bike-specs/references/known-catalogs/bianchi.md#1991-and-1992-us-catalogue-inventory--2026-11-21)
    establish the chronology, scope and differences from the loaded
    Japanese editions. The 1992 US Ocelot has Shimano 100GS and a 13–28T
    seven-speed cassette. The 1993 US table gives a six-speed freewheel.
  - [1987](https://www.gringineer.com/blogs/default-blog/1987-bianchi-mtb-catalog)
    and [1988](https://www.gringineer.com/blogs/default-blog/1988-bianchi-mtb-catalog)
    Bianchi MTB catalogues, 5 images each: not opened; mountain bikes.
  - [1989 Tioga ATB parts](https://www.gringineer.com/blogs/default-blog/1989-tioga-atb-parts-catalog)
    (15 scans) and [1991 Tioga ATB parts](https://www.gringineer.com/blogs/default-blog/1991-tioga-atb-parts-catalog)
    (7 scans), both posted 2026-10-10. All22 scans inventoried2026-11-20:
    1989 has printed pp1–14/back cover, with five named tyre models on pp7–8;
    1991 is the Avenger Oversize supplement, pp1–6/back cover, with no tyres.
    Neither recovers the missing1992 tyre pages. [Page ledger, live
    reconciliation and construction/weight findings](known-catalogs/tioga.md#1989-catalogue-and-1991-avenger-supplement--identity-research-2026-11-20).
  - [1995 Ritchey](https://www.gringineer.com/blogs/default-blog/1995-ritchey-catalog),
    14 scans: the one page viewed is a complete-bike page (Crazy Pete), so
    this looks like the bicycle catalogue, not a component crosswalk.
  - [1987 Ritchey Super Comp](https://www.gringineer.com/blogs/default-blog/1987-ritchey-super-comp),
    checked2026-11-20: an owner's bike/restoration post, not a period catalogue.
    It explicitly describes fitting a1984 Annapurna handlebar and retaining
    its controls/grips; it is not factory-fitment proof for the1987 model.
    Removed from the unopened component-catalogue triage action.
  - Specialized1989 components, Ringlé1995, Titec1997 and the Paul material
    attributed1997 were subsequently [triaged from original maker scans](#gringineer-component-maker-leads--triage-2026-11-20).
    Trek / Klein / Specialized / other bike catalogues remain unopened.


### Vittoria maker catalogues — source review 2026-11-20

**Subsequent reconciliation applied and validated:** [full inventory, exact changes and validation](known-catalogs/vittoria.md#fet-kyokuto-19851987--reconciliation-prepared-2026-11-20). Sources487/488; nine existing component updates and four Miyata links. Exact readback, zero-change rerun and full mapping comparison passed. This supersedes the acquisition-triage-only status below.

The original read-only acquisition review concerned the TODO's **1982–93
tyre-maker catalogue** gap. No maker catalogue from that interval was recovered;
that acquisition pass made no SQL, source, DB, CSV or matcher changes. Its
registry baseline had no Vittoria- or FET/Kyokuto-labelled source. Sources259/262 are the
1985/86 and1988 *La Bicicletta* buyers' guides, not maker catalogues.
Later guides and Branford also provide evidence: this supersedes the old
2026-11-13 shorthand below that there was no clincher source at all. Oscar X
11791 and Flash M(21mm)11792 already have Branford1990 evidence; the missing
source is a period maker range/model crosswalk, not an entirely undocumented
brand. Olympic versus Olimpionico10562 remains unresolved.

**Usable fallback: FET Kyokuto importer scans, not manufacturer catalogues.**
Their KKT-pedal relevance was rejected on2026-11-16; their Vittoria pages were
visually reviewed here for a separate purpose. These scans are freely readable:

- [1985 Vol.3 landing page](https://cyclespeugeot.web.fc2.com/reminiscence/kyokuto85.html),
  printed **pp.24–25**, [full-resolution spread](https://cyclespeugeot.web.fc2.com/catalog/kyokuto85/img-325190032-0013.jpg).
  Tyres, three rims and accessories. The tyre listings are tubulars, not a
  clincher range. The **CG-PRO,420g,32/36holes** label led to the
  **CS-Pro9241** correction in the applied reconciliation above. The tyre label
  **Corsa CM,240g** needs comparison with the existing bare Corsa9247 and
  coded Corsa rows, not automatic insertion. The scan is explicitly listed
  as1985; the prior review also read its1April1985 price statement.
- [1987 Vol.4 landing page](https://cyclespeugeot.web.fc2.com/reminiscence/fet_kyokuto_119.html),
  **Vittoria No.1 / image26**, [tyre page](https://cyclespeugeot.web.fc2.com/catalog/fet_kyokuto_119/26.jpg),
  and **Vittoria No.2 / image27**, [accessories](https://cyclespeugeot.web.fc2.com/catalog/fet_kyokuto_119/27.jpg).
  Edition year is the scan owner's attribution; the page itself prints Vol.4.
  No.1 is explicitly headed **Tubular tire**. Its photographed/listed families
  include Corsa CG/CX and silk versions, CX26, Super Pavé CG, Special Pro,
  Pro L Slick, Juniores26/24, Nuovo Pro, Mondiale ribbed/mixed and Sport PE.
  No.2 is clothing, bottle, tyre cover, valve/repair/glue equipment.

**Acquisition-stage candidates (baseline before application):**

| Printed evidence | Then-current row / comparison |
| --- | --- |
| 1987 Sport PE,330g | **6901**, undated and description only “Vittoria Sport PE, Italy”: useful dated model/weight evidence. |
| 1987 Pro L Slick,280g | **6899**,1990–1990,240g(actual): compare identity, size and weighing basis; retain catalogue versus measured weights explicitly rather than overwrite240 with280. |
| 1985 CG-PRO rim,420g,32/36holes | **9241 CS-Pro**,1985,420g: verify the maker label/alias against the existing Guida evidence. |
| 1985 Corsa CM,240g | Compare **9247** and other coded Corsa rows; distinct code alone does not yet establish a new identity. |

These were acquisition-triage candidates. The subsequent reviewed/applied
reconciliation linked above resolves this importer work; it does not close the
1982–93 maker/clincher gap or the Olympic crosswalk.

**Checked archive/search limits:** [VeloBase's catalogue index](https://www.velobase.com/Pages/Resources/CatalogScans.aspx)
and [MTB-Kataloge](https://www.mtb-kataloge.de/) have no Vittoria entry in their
retrieved indexes. [BikeCatalogs' Vittoria index](https://www.bikecatalogs.com/brand/vittoria)
lists only2009. [Ebykr's catalogue archive](https://ebykr.com/catalog-archive/)
returns already-known Palo Alto1976 and Ten Speed Drive1983 importer material,
not a period Vittoria maker catalogue. Broad English/Italian catalogue/brochure
searches returned later tyre catalogues, race-winner histories, shoe catalogues,
NOS specimens and the unrelated derailleur maker. In particular the SJS
`Vittoria_Tubular%26Tyre_Instructions.pdf` is a **2010** catalogue: older dates
in its winner list do not date the document. The TobecOnline “Les Catalogues”
1991–93 search hit is in the Motobécane/MBK catalogue thread with no Vittoria
mention, so it is not a verified Vittoria source. No new period maker-scan or
confirmed holder lead emerged. A newly available period maker scan or
confirmed shareable copy would reopen the broad clincher review. The
specific Olympic/Olimpionico crosswalk remains in the tyre worklist.

The acquisition images were consumed by the completed reconciliation and
removed with its SQL/comparison scratch files after validation. Original scan
URLs and the full inventory remain above and in the linked Vittoria notes.

### Branford remaining editions — downloaded and triaged 2026-11-19

**1987 fragment subsequently ingested, 2026-11-19:** [Applied reconciliation, full inventory and evidence limits](known-catalogs/cross-catalog-notes.md#branford-1987-component-fragment--reconciliation-2026-11-19), source **475**. All 12 pages triaged, ten component pages visually read; 67 listing mentions support 36 existing-row updates, no new component rows. Exact readback and zero-change rerun passed. All 23,380 bike specs and the 108-catalogue generator report remain unchanged; no new duplicate pair or date conflict. The attributed dating is retained, with a printed “New for1987” lever description as corroboration. The three held Branford editions below are now reconciled.

**Subsequent 1994/95 reconciliation, 2026-11-19:** [Applied reconciliation, inventory and page ledger](known-catalogs/cross-catalog-notes.md#branford-199495-component-inventory--visually-reviewed-2026-11-19). Cover and eligible component boxes visually read on pp.20–22,24–27,44,46; p.45 is tyre care. This supersedes the acquisition-stage OCR-only qualification for those boxes. User-approved application is validated as source474:17 additions12071–12087,23 updates,Kingsbury766 and three category registrations. Exact readback and zero-change rerun passed; every bike spec/generated mapping is unchanged. The original PDF remains available.

**Subsequent 1995/96 reconciliation, 2026-11-19:** [applied and validated after approval](known-catalogs/cross-catalog-notes.md#branford-199596-component-catalogue--applied-and-validated-2026-11-19), source473: 49 additions **12022–12070**, 55 updates, four makers and ten category/brand registrations. Readback and the zero-change rerun passed; all bike mappings are unchanged. Actual eligible listings are pp.20–29; p.30 is tyre care and p.48 is the index, not a component matrix. This supersedes the OCR-only/no-SQL qualification below for 1995/96. The subsequent1994/95 reconciliation is linked above; the attributed 1987 reconciliation is also linked above.

Read-only source and component-coverage triage, at the user's request for more
Branford catalogues to ingest. **Components only; no bikes.** All three
remaining links in the former owner's [archive](https://timslife.com/brancat/PDF_Catalogs.php)
download successfully as valid PDFs. At that acquisition-triage baseline, only
Branford1990 source471 was registered; the subsequent 1995/96 application is
linked above. No new source registration, SQL, DB write, CSV or matcher change
was made in the original triage.

| Edition / direct original | PDF pages / bytes | Dating and verified scope |
| --- | --- | --- |
| [Archive-attributed1987 fragment](https://timslife.com/brancat/Catalogs/bb1987.pdf) | 12 / 3,781,926 | Photocopied component pages, no cover; first page prints13 and has a handwritten “Branford Bike1987 catalog pages” annotation. Archive and handwriting attribution, not an independently printed edition imprint. |
| [1994–1995, Vol.18 Issue2](https://timslife.com/brancat/Catalogs/bb18-2_1994.pdf) | 48 / 50,075,372 | Cover explicitly prints1994–1995 and order-through31December1995. |
| [1995/96, Vol.19 No.2](https://timslife.com/brancat/Catalogs/bb19-2_1995.pdf) | 48 / 57,698,585 | Cover explicitly prints1995/96 and order-through31December1996. |

Retained original scans for the completed reconciliations linked above:
- /tmp/branford-edition-triage-20261119/bb1987.pdf
- /tmp/branford-edition-triage-20261119/bb18-2_1994.pdf
- /tmp/branford-edition-triage-20261119/bb19-2_1995.pdf

PDF metadata creation dates in2026 concern digitisation, not the original
catalogue dates. Both48-page PDFs have substantial searchable OCR layers.
The1987 layer is noisier but selected scans are readable. Visually inspected:
1987 PDF1(hubs) and10(posts);1994–95 PDF1(cover) and27(specialty parts);
1995/96 PDF1(cover),20(cranks/BBs) and27(rims/wheels). Other coverage below
comes from page-by-page OCR/index triage, **not a full visual transcription**.
Use PDF page numbers in a future inventory until printed folios are checked.

**Historical first recommendation:1995/96 (now applied above).** Its main component block is PDF20–30:
cranks/BBs, headsets, brakes, pedals, saddles/posts, bars/stems, hubs/cassettes,
rims/wheels and tyre tables. Strongest sampled missing-maker/model-title
candidates are Kooka ATB Racing cranks and titanium BB(PDF20), Ringlé
SuperBubba/SuperEight hubs(PDF26 OCR), and Ritchey ProLite steel/Ti BBs
(PDF20). Kooka has170/175mm replaceable-spider I-beam arms,390g/pair;
the separate BB is rifle-drilled titanium with three bearings,170g.
Ritchey ProLite has7075 cups/sealed cartridges,195g steel or150g Ti, which
must be compared with the distinct Logic Pro/Comp/WCS rows8412–8414.

Spinergy Rev-X front/rear clincher/tubular listings on PDF27 provide earlier
evidence than the1999 Spox/Strada/SuperStiff/X-Light rows11950–11957. They
are **not automatically new identities**: establish version/family overlap
before adding or extending any row. The same page contains Mavic road/ATB
rims and Campagnolo Shamal/Vento/Bora; their existing dated variants need
configuration checks, not blanket duplicate insertion.

**Second:1994–95, historical acquisition triage (now superseded by the inventory above).** OCR identifies the main component material at PDF20–27
and tyre tables at44–46. Visually checked PDF27 has Kingsbury aluminium/Ti
seatposts, Top Line Road and ATB Super-Light/Heavy-Duty cranks, Onza Buzz Saw
stainless chainrings and distinct road/ATB Grip Shift compatibility options.
Kingsbury has no current maker/model-title match. Topline Road2006 exists;
the separately described ATB models merit comparison. PDF25 OCR also names
Profile Hammer road bars, Pursuit stem, Breeze and AeroIIXL clip-ons.
Hammer/Pursuit have no current maker/model-title match; existing Breeze10713
(1996) and AeroII11802(1990) require variant/date checks. Those PDF25 names
remain OCR leads until the individual scan boxes are visually reconciled.

**Historical third recommendation:archive-attributed1987 (now applied above).** A compact, mostly component-only fragment,
with hubs, freewheels/chains, brakes, cranks, pedals, derailleurs, headsets,
posts and shifters. Likely value is earlier availability/specification evidence
for already represented Campagnolo/Shimano and American Classic products.
PDF10 explicitly offers American Classic200/280mm posts at150/180g, versus
then-current11793's1988–1990 attestation and later200/300mm specifications.
Keep the lengths/weights by edition; do not silently turn280 into300.
PDF2 OCR names Maillard700 Super Course6/7-speed, potentially relevant to
generic Course Super2125–2127, but no maker-code/variant crosswalk is yet
established. Shop stock codes are not manufacturer model numbers.

Accent-insensitive live title/maker checks across11,085 components found no
Kooka, Kingsbury/Kingsbery, Onza Buzz Saw, Ringlé hubs, Profile Hammer/Pursuit
or Ritchey ProLite BB title. These are **triage candidates, not a proven
insertion count**. The complete next pass must search aliases, part numbers,
existing generations and specifications before proposing changes. This
triage demonstrates no new bike-link resolution and does not authorize a load.

Disposable OCR, renders, snapshots and download helpers were removed after
recording this evidence; the three PDF originals remain for the pending
inventories. No full visual reading, SQL preparation or ingestion was claimed by that acquisition triage; subsequent inventory/application stages are linked above.

### Branford and Colorado Cyclist online scans recovered — 2026-11-19

The Branford tyre tables have subsequently been fully read and
[reconciled, applied and validated](known-catalogs/cross-catalog-notes.md#branford-tyre-tables-reconciliation--applied-2026-11-19):
source471, Oscar X11791 and Flash M21mm11792, ten existing-row updates and
the1989 Bianchi Mondiale Oscar X link18354. All other bike mappings are unchanged.
This supersedes the p.23 OCR-only qualification below for those tyre pages;
the remaining pages now have a
[full component reconciliation applied and validated](known-catalogs/cross-catalog-notes.md#branford-complete-component-catalogue--applied-and-validated-2026-11-19).
The remaining component pass added11793–11819 and updated30 existing rows, with
no new bike links or mapping changes. The acquisition-stage triage below is historical.

The original acquisition stage involved no DB queries/writes, source registration,
component diff, SQL, bike CSV or generator changes. **Recovered source:
Branford Bike Spring/Summer 1990.** This is a freely downloadable period
retailer catalogue with specifications, not a contact-only holding.

**Branford:** former owner Tim Brockett's [paper-catalogue archive](https://timslife.com/brancat/PDF_Catalogs.php)
provides a new concrete lead. The live HTML lists four PDF links, despite prose
referring to five complete catalogues and a printer's proof; do not invent
unlinked editions from that introductory text.

| Edition / direct file | Acquisition status |
| --- | --- |
| [1987 photocopied pages](https://timslife.com/brancat/Catalogs/bb1987.pdf) | Ingested as source475 after the full inventory;36 updates, no additions. Archive/handwritten1987 attribution, with printed New for1987 corroboration; no cover. See the [applied reconciliation](known-catalogs/cross-catalog-notes.md#branford-1987-component-fragment--reconciliation-2026-11-19). |
| [1990 Spring/Summer](https://timslife.com/brancat/Catalogs/bb1990-01.pdf) | Downloaded, 78,878,255 bytes, 36 PDF pages: 32-page catalogue plus four service/chart/order pages. Cover explicitly prints 1990 Spring/Summer. |
| [1994/1995, volume 18 no.2](https://timslife.com/brancat/Catalogs/bb18-2_1994.pdf) | Downloaded48-page PDF; cover/date range visually verified and component sections triaged. See the [current triage](#branford-remaining-editions--downloaded-and-triaged-2026-11-19). |
| [1995/1996, volume 19 no.2](https://timslife.com/brancat/Catalogs/bb19-2_1995.pdf) | Components [applied and validated](known-catalogs/cross-catalog-notes.md#branford-199596-component-catalogue--applied-and-validated-2026-11-19), source473; 48-page original retained. |

1990 PDF retained at
`/tmp/branford-acquisition-20261119/branford-1990-spring-summer.pdf`
as the acquired source for review/application. `pdfinfo` reports 36 unencrypted pages;
`pdftotext` yields a substantial OCR layer. Poppler warns “Invalid number of
shared object groups” but text extraction and sampled page rendering succeed.
The cover and printed/PDF pp.19 and22 were visually checked. OCR/index triage
identified these targets; it is **not** a complete visual inventory:

- p.12: American Classic hubs/skewers/200mm and300mm posts; Profile Aero Pro SP
  post; Aerosport carbon bars/post. Dimensions/weights in OCR need visual checks.
- pp.15–18: Campagnolo Record C, Croce/Chorus, Chorus Graphite/Athena and Shimano
  Dura-Ace/600 Ultegra, per the catalogue index; not visually reconciled.
- p.19 (visually verified): Profile Aero I, Aero II clip-on, Aero III, Dave Scott
  Pro and Swift Shift; Cinelli64/65/66/67/LA84 bars and1-A/2-A/XA stems, with
  widths, weights and dimensions. LA84's retailer SKU is CI-62: do not treat a
  shop stock code as an independently established maker model number.
- p.20 saddles/pedals; p.21 freewheels/chains; pp.24–25 rims/handbuilt wheels,
  per index/OCR. p.24 names Sun Metal Mistral, ASSOS and Campagnolo rims.
- pp.22–23 tyre tables have been read and reconciled as recorded above. p.22
  confirms Continental, Vittoria and Wolber model/weight/width/pressure rows:
  Vittoria Mondiale290g, Olympic310g, Special Pro230g, Special Pro26in210g,
  Corsa CX/CG240g, Oscar X195g and Flash M215g. CX/CG shares a table row;
  do not infer the two tyres are aliases. p.23 was visually verified and gives
  casing construction, prices and the CX-front/CG-rear recommendation. Retailer specs attest
  sale/configuration in1990, not manufacturing boundaries or maker confirmation.
- pp.1–11 and26–36 were only text/index-triaged, apart from the cover; clothing,
  frames, accessories, service and charts are outside this first component pass.

**Colorado Cyclist:** the [public thread1316218](https://www.bikeforums.net/classic-vintage/1316218-colorado-cyclist-catalog-1988-a.html)
posted by shdwfx on2November2025 supplies eight readable sheets. All eight
original PNGs were downloaded and visually inspected. The poster calls it1988;
sheet5 prints prices/offer through20January1989 and sheet8 calls a bike a best
buy of1988. There is no separately verified dated edition imprint: retain
**attributed1988**, with the printed January1989 offer deadline, pending exact
dating. Do not use “new” captions to set introduction years.

Retained originals `/tmp/colorado-cyclist-acquisition-20261119/pages/01.png`
through `08.png` and bound deliverable
`/tmp/colorado-cyclist-acquisition-20261119/colorado-cyclist-attributed-1988.pdf`
(eight pages in posted order). No printed page numbers were identified:
references below are **bound PDF sheet numbers**, not invented catalogue pages.

| Sheet | Readable contents |
| --- | --- |
| 1 | Cover/bike photographs. |
| 2–3 | Bike fitting, Cinelli64/66 discussion and custom-build substitution policy. |
| 4–5 | Masi, Tommasini, Gios and Vitus frames; geometry/custom-build group tables; offer deadline20January1989. |
| 6 | Tyres, freewheels, chains, bars/stems, levers, seatposts, brakes, saddles; individual/group price table. TTT Model84/Record and computer-ready stem, ModoloEquipe bar, American Classic200/300mm posts, Dia-CompeAGC-251 lever. Codes/configurations need comparison before row changes. |
| 7 | Wheel matrix: ArayaCTL370/CT19, Campagnolo Lambda/Omega/VictoryStrada, MavicMA40/Open4CD/GL330/Mach2CD, MatrixISOAero, WolberTXAero; Mavic556RD/PhilWood and other hub columns. |
| 8 | Nishiki Altron/Linear clearance bikes, ShimanoPD-7401 and LookPP-76; computers. |

**Component reconciliation applied/validated2026-11-19, source472:** all eight sheets
were reviewed for component evidence. User explicitly excludes loading bikes.
[Applied component changes and validation](known-catalogs/cross-catalog-notes.md#colorado-cyclist-components--applied-and-validated-2026-11-19).
Four additions and14 updates passed readback/idempotency checks, with no bike
load or mapping changes. Do not repeat this inventory as an unread-source acquisition.

Original PNG URLs, in bound order:

1. https://cimg4.ibsrv.net/gimg/bikeforums.net-vbulletin/1082x1412/screenshot_2025_11_02_at_12_36_44_pm_5bce9c09412991509d01c2d171dc80abcabe9337.png
2. https://cimg5.ibsrv.net/gimg/bikeforums.net-vbulletin/1084x1408/screenshot_2025_11_02_at_12_36_56_pm_22d62f76ff55287683ea9c16d6a729d8dcf1030a.png
3. https://cimg6.ibsrv.net/gimg/bikeforums.net-vbulletin/1088x1414/screenshot_2025_11_02_at_12_37_05_pm_bcb2363ae94935aca6664fde1a68aa840d899b65.png
4. https://cimg8.ibsrv.net/gimg/bikeforums.net-vbulletin/1078x1398/screenshot_2025_11_02_at_12_37_16_pm_144d8189f14f2ff92e1562b2d58b8bf79728c018.png
5. https://cimg9.ibsrv.net/gimg/bikeforums.net-vbulletin/1088x1406/screenshot_2025_11_02_at_12_37_30_pm_4984d4e056d5e1222903fa3de43a880ca309113c.png
6. https://cimg0.ibsrv.net/gimg/bikeforums.net-vbulletin/1084x1408/screenshot_2025_11_02_at_12_37_40_pm_ba4c247466da20debb0db477430f8f134c108017.png
7. https://cimg2.ibsrv.net/gimg/bikeforums.net-vbulletin/1084x1408/screenshot_2025_11_02_at_12_37_48_pm_7cd2990cf32793dba0792b0a0c1798fefad794fe.png
8. https://cimg3.ibsrv.net/gimg/bikeforums.net-vbulletin/1086x1406/screenshot_2025_11_02_at_12_37_58_pm_d19a9fcd61666d7d141ee6c37ccee70e0970d601.png

This supersedes the earlier “no Colorado Cyclist scans found” status for this
specific recovered item. It does not establish a complete multi-edition archive.
Fresh QBP/J&B searches found no downloadable period catalogue; patent citations
and sales listings are not recovered scans. Treat additional Nashbar, QBP, J&B
and Colorado Cyclist editions as acquisition opportunities if a new period
scan surfaces, with the checked editions and leads recorded here.
No outreach, purchase or login was needed.

### Peugeot/Helium tariffs — all pages reviewed 2026-11-19

This supersedes the earlier HTML-only/unopened status. All eight public original
JPEGs were downloaded and visually read, then bound into two four-page PDFs.
These are French-market **complete-bicycle tariffs**, with a small amount of
bike equipment detail, not manufacturer component/spares catalogues.

| Printed identity | Forum | Original JPEGs, pages1–4 |
| --- | --- | --- |
| Cycles Peugeot Tarif Bicyclettes no.332, **7November1979** | https://www.velovintageagogo.com/t29374- | https://i.servimg.com/u/f21/19/39/72/05/img_2284.jpg through img_2287.jpg |
| Cycles Peugeot Tarif Bicyclettes no.334, **2June1980** | https://www.velovintageagogo.com/t29375- | https://i.servimg.com/u/f21/19/39/72/05/img_2288.jpg through img_2291.jpg |

Both list Peugeot and Helium complete models, colours, frame sizes, speed counts,
wheel sizes and French-franc prices. Road listings include Reynolds/Vitus frame
descriptions and some named tyres (Michelin Elan, and Wolber Sport in1979).
Blumel guards and generic quick-release/drum-brake details also occur.
**No Maillard, Solida/Nervar or Lightrace component model/part-number evidence
was found.** Bike model codes and generic speed counts do not identify those
components. No component reconciliation or additional bike-ingestion task is
justified by the spares hunt alone.

Retain acquired bike-reference deliverables in
`/tmp/peugeot-tariff-acquisition-20261119/`:
originals `1979/01.jpg`–`04.jpg` and `1980/01.jpg`–`04.jpg`;
`peugeot-helium-tariff-1979-11-07.pdf` and
`peugeot-helium-tariff-1980-06-02.pdf`. Both PDFs validate as four pages.
HTML and disposable renders/OCR were removed after recording evidence.
The outstanding spares hunt requires a newly posted spares list, not rereading
these tariffs or another contact-only proposal.

### Free online source recovered: Cologne component report — 2026-11-19

Subsequently [reconciled, applied and validated](known-catalogs/cross-catalog-notes.md#cologne-press-report-reconciliation--applied-2026-11-19): source470, two description enrichments and Bouchet Manolo11790/maker724; existing dates and all bike mappings unchanged. Acquisition-only status below records the earlier recovery stage.

User constraint: UK archive visits/contact-only holdings are not achievable;
prioritise freely retrievable online scans. The Warwick/Otley acquisition
recommendation below is withdrawn as an active next step. No contact or payment
was made. The exact holdings remain reference evidence for a future public scan.

Followed the recorded **unopened** Velo Vintage à Gogo lead rather than repeating
an exhausted hunt. [Thread12991](https://www.velovintageagogo.com/t12991-salon-du-cycle-cologne-1984-campaclbhuret-etc)
now supplies **three readable, directly downloadable original scans**, printed
pp.58–60. This supersedes the earlier “images missing/not opened” status. Poster
cyfac30 (23October2019) identifies the source as **Miroir du Cyclisme1984**.
The images do not show an issue number, cover or dated imprint: preserve1984
as the poster's attribution, not an independently verified publication date.
The text describes the Cologne show and cites IFMA1982 as preceding prototypes;
that does not by itself establish the exact issue/date.

| Printed page / bound PDF page | Original image | Readable contents |
| --- | --- | --- |
| 58 /1 | https://i.servimg.com/u/f74/18/87/10/01/numzor45.jpg | CLB Space Line launch text, patented synchronization/hollow axle, polyurethane cover, hard slate anodising,90g caliper and38–47mm; Weinmann Delta531Pro centre-pull,41–53mm,about185g, standard/recessed fixing; Bouchet Manolo pedal mechanism; VK foot protectors. |
| 59 /2 | https://i.servimg.com/u/f74/18/87/10/01/numzor43.jpg | Huret New-Success and long-cage group descriptions and Rival long-cage group photograph; IMB two-part hub, Continental belt-drive prototype and Swingbike coverage. |
| 60 /3 | https://i.servimg.com/u/f74/18/87/10/01/numzor44.jpg | Huret Duopar/Pilot/Rival/Rider continuation; Campagnolo new Record ensemble and five rim models,700C20/22mm,275–330g; Look first safety pedal description, ball/needle bearings, aluminium/white epoxy,275g; DealDrive mechanism. |

These are contemporary press-report scans, **not a recovered manufacturer
catalogue**, and do not replace coded maker sheets. They provide a concrete
online source to reconcile, particularly SpaceLine635 and Delta531Pro, but no
component identity/date change is inferred merely from a “new” caption or a
family resemblance. First compare against existing sources and confirm the
magazine issue/date before proposing any later year_from move. No DB queries,
source registration, SQL, CSV or generator edits in this recovery.

Retained originals:
`/tmp/online-source-triage-20261119/cologne1.jpg`, `cologne2.jpg`, `cologne3.jpg`.
Retained bound deliverable:
`/tmp/online-source-triage-20261119/cologne-1984-component-report.pdf` (three
pages, ordered58/59/60). All three originals were opened and read; the bound
PDF was validated with pdfinfo. HTML downloads were discarded after recording
URLs and attribution here. The reconciliation is now applied (see above);
retain the acquired scans/PDF as source deliverables.

Also resolved the current canonical URLs and original image links for1979/1980
Peugeot/Helium tariffs:
`https://www.velovintageagogo.com/t29374-` and `/t29375-`; four originals each
at `https://i.servimg.com/u/f21/19/39/72/05/img_2284.jpg` through`img_2291.jpg`.
The initial HTML-only review is superseded by the
[complete eight-page tariff review](#peugeothelium-tariffs--all-pages-reviewed-2026-11-19)
above: dated bike tariffs recovered, without the wanted component part numbers.
Fresh Nashbar/Freewheel public-PDF searches produced no additional downloadable
component catalogue; do not substitute the referenced1991/92 clothing patent
citations or Nashbar house-bike history for a recovered component source.

### Kitching and Freewheel holdings verified — 2026-11-19 (acquisition only)

**User decision, 2026-11-19:** UK archive/contact-only acquisition is not available to the user. The physical holdings and unsent request below are reference evidence, not an actionable recommendation. Do not ask the user to visit or obtain these copies; revisit only if a directly retrievable online scan appears. This supersedes the proposed Warwick request and its TODO has been removed.

Reopened the specifically unread Otley inventory and Warwick catalogue records,
not the exhausted forum/image searches. **No component catalogue scan acquired,
outreach sent, purchase made or DB data changed.** Read-only live gap review
confirmed named Viscount2285/2296/Terra, RigidaChrolux/Jade/Saphir and BrooksB15/
CR3 targets; generic maker/material/house prose is not automatically resolvable.

**Warwick now supplies verified archive references, not just forum testimony:**

| Record | Public/legacy reference | Confirmed holdings |
| --- | --- | --- |
| [Freewheel NCM/1/1402](https://mrc-catalogue.warwick.ac.uk/records/NCM/1/1402) | MSS.328/M/1396 | Spring1980, Spring1981, annual1982/1983,1984, annual1985,1986/1987/1988 and no.12Summer1990. |
| [Distributors F NCA/4/4/2/4](https://mrc-catalogue.warwick.ac.uk/records/NCA/4/4/2/4) | MSS.328/N2/2/4/1-2 | Part1: Spring1979 and annual1982–88. Part2:1989–90,1990,1993 and later2002/2005 volumes; also unrelatedFrey1982?. |
| [Kitching NCM/1/1403](https://mrc-catalogue.warwick.ac.uk/records/NCM/1/1403) | MSS.328/M/1397 | c.1950s accessory list; c.1970 handbook;1971 price/spares/stockist list;1981 Cycleparts International Handbook;1984 clothing and accessories/tubulars/sundries catalogues. |

All three records say access **Open**, but return `digitisation:null`,
`altDigitisation:null`, empty `publicAttachments` and no finding-aid downloads.
This establishes physical catalogue holdings, **not accessible public scans**.
Kitching's date summary saysc.1950s–1983 while its description explicitly lists
1984 booklets; retain that metadata discrepancy. Its1984 accessories/tubulars
book may duplicate held source261, so prioritise the1981 handbook and1971 list
rather than request another1984 copy blindly.

The previously blocked Warwick pages are readable via their own public API:
`https://mrc-catalogue.warwick.ac.uk/api/catalogues/mrc/public/descriptions?locatorRef=NCM%2F1%2F1402`
(replace locatorRef with encoded target). Public Freewheel search:
`/api/catalogues/mrc/search/public/records/default/all?q=Freewheel&limit=30`.
Endpoints were identified in the page's public client, not guessed private APIs.
This supersedes earlier notes that record1403 exposes only an unread session shell.
Warwick's Sachs-Huret, Sachs and Maillard files found with the same search on
2026-12-22 are listed in the [Maillard notes](known-catalogs/maillard.md#archive-access-and-online-search-for-sheets-9001-9011-and-9021-dfe-22-december-2026-read-only).

**Otley:** [library inventory](https://www.otleycycleclub.co.uk/images/cms/sI_Nm4Di3tLc.pdf)
has a working text layer; all7 pages were read with pdftotext. This supersedes
the earlier image-only/un-OCR'd limitation. It explicitly locates1970
EverythingCycling at entrance cabinet5/shelves2–4, and early-kit-catalogue/
cycle-trading folders in cabinet6/shelves2–3. It does not list individual1980s
catalogue years or Freewheel. The [club's library page](https://www.otleycycleclub.co.uk/groups/club/ron-kitching-library-at-clubhouse-1687364496)
separately confirms late1980s Kitching display copies and directs enquiries to
JohnBarnett/TrevorHowe through the club. Do not turn that broad statement into
confirmed1985–89 edition holdings.

The old broken ClassicLightweights article has a working
[canonical URL](https://www.classiclightweights.co.uk/restoration/ron-kitching-catalogues-everything-cycling-aids-to-happy-cycling/).
SteveGriffith's2020 account describes1983 as the last full catalogue, followed
by a mail-order phase. This is secondary history, not proof later booklets did
not exist. Reframe the old1984–89 full-catalogue target accordingly. Exact-edition
Freewheel1985/1987 public-PDF searches found no new downloadable component scans;
no old403 forum thread or saddlewax thumbnail hunt was repeated.

**Best next acquisition:** request Freewheel1985–88 rim/saddle pages first,
using the two exact Warwick references above; extend to1989–90 if necessary.
These are confirmed holdings but their component contents have not been seen.
Kitching1971/1981 are secondary targets for earlier Brooks evidence. The official
[MRC contact page/news](https://warwick.ac.uk/services/library/mrc/news/?newsItem=8ac672c49e390bec019e4b1b12ef7096)
confirms `archives@warwick.ac.uk` (checked2026-11-19).

#### Ready-to-send request — not sent

Subject: Freewheel equipment guides and Ron Kitching component pages

Hello, I am researching vintage bicycle component identification. Your records
NCM/1/1402 (MSS.328/M/1396) and NCA/4/4/2/4
(MSS.328/N2/2/4/1-2) list Freewheel guides for1985–88 and later1989–90 volumes.
Could you confirm whether digital copies already exist, or whether you can
supply images of their contents/index and the rim and saddle pages? I am
particularly looking for Rigida Chrolux/Jade/Saphir rims and Viscount2285/2296/
Terra saddles. Covers/imprints would help verify the exact editions.

As a secondary enquiry, NCM/1/1403 (MSS.328/M/1397) lists the1971 Kitching
spares/price list and1981 Cycleparts International Handbook. Do these have Brooks
saddle pages, particularly B15 orCR3? Please advise availability, page references
and any copying charges before making paid copies. Thank you.

The exact product names above are search targets, not a claim they appear in
those books. No fees approved. Task downloads/clientHTML/JSON/text were removed
after recording URLs, references, edition lists and retrieval method here.

### Named brake and Sedis follow-up — 2026-11-19 (read-only)

- **CLB:** all six unique original photos in eBay 305827471354 inspected,
  including the previously unread GL-family exploded page. GL47.60 parts are
  now readable, but the self-adhesive badges do not establish exact identity
  with inset-badge row 614, and no white 1989 fitment is shown. Competition
  **46.57 / set 101250** is distinct from GL47.60 and old Competition 608.
  The conventional lever 843 does not identify the Peugeot PH12 aero assembly.
  Seller year 1980 remains only a lower limit from the legal page's May 1980
  reference. [Photo inventory and codes](known-catalogs/clb.md#catalogue-photo-review--ebay-305827471354-2026-11-19-read-only).
- **Alpha-5000:** original 1987 Bianchi PDF p.14 names BRS/aero brakes without
  a SunTour maker; a specimen visibly marked **DIA-COMPE / α-5000** supplies
  the missing maker identification. No existing Alpha-5000 brake row found;
  Alpha II is separate. Later Sutherland sixth-edition/1995 chart gives model
  400, not a period manufacturer code confirmation. [Evidence and proposed
  reconciliation](known-catalogs/dia-compe.md#alpha-5000-brake-identity--2026-11-19-read-only).
- **Altenburger:** newly read [Pro Velo no.7](https://provelo.fahrradzukunft.de/pdf/pro-velo-07.pdf),
  imprint December **1986** (PDF p.3), printed pp.10–11/PDF pp.12–13, describes
  an asymmetrical-pivot **Monolever** prototype, planned early-1988 launch. It
  does not print S3/53S3 or identify Peugeot's 1987–89 brake fitments; do not
  map that prototype or its projected date onto specs **15633/16861/17733**.
  The [December Altenburger coverage audit](known-catalogs/altenburger.md#brand-coverage-audit--2026-12-08)
  verifies the three fitment tables and adds a 1990 technical source for SC 18/70, with the S3 cross-reference still open.
- **Later technical comparison:** [Sutherland sixth edition](https://paulinoposada.github.io/bike/documents/epdf.pub_sutherlands-handbook-for-bicycle-mechanics.pdf),
  copyright 1995/PDF p.3, has multiple Chang Star “500” families on PDF p.400:
  **CT500** (43–57mm), **Gran Star 500 / GS500-160** (47–57mm), **Pro-Star
  500 / P500** (43–57mm). Bare Chang Star 500 spec **1384** does not select
  one. Lee Chi's multiple cantilever constructions (PDF p.390) do not identify
  uncoded Peugeot fitment; its side-pull chart (p.403) does not resolve them.
  CLB's chart (p.401) keeps Competition46–57 and GL47.60 separate. Modolo's
  chart (p.404) does not give Quattro or Start; do not substitute Q-Exe by name.
- **Other hunts:** targeted maker/model/catalogue searches for Modolo Quattro
  (specs **7180/18466/19487**) and Start (**1304**), Altenburger S3/53S3,
  Lee Chi Peugeot cantilevers, Chang Star 500/cantilever and Polygon AF-500
  (**1364**) found no new readable period maker/importer model key. Bianchi's
  1987 table already attests Start anodised aero kit, Polygon AF-500 QR/hooded
  levers and Chang Star 500 QR/extensions/hoods; it does not select caliper
  variants or supply their maker codes. Seller labels, restored bikes and
  modern forum hierarchies were not used as period specification evidence.
- **Sedis:** the named remaining case is silver Sedis Color **9719**, not a
  general absence of Sedicolor in 1977–78: 8764 already covers 1976–80 and
  1978 Motobecane 23165 is linked. No new period silver-finish/model crosswalk
  found. Plain 108/110-link Peugeot entries remain intentionally unidentified.
  [Current baseline and limits](known-catalogs/sedis.md#peugeot-197778-chain-evidence-review--2026-11-19-read-only).

This evidence review made no DB, source, CSV or generator writes. The
[Alpha-5000 reconciliation](known-catalogs/dia-compe.md#alpha-5000--applied-2026-11-19)
has since been applied. Live follow-up confirmed that the sampled Modolo,
Altenburger, Polygon and Chang Star specs remain unlinked, as does silver
Sedis Color spec 9719. Reopen these cases with a new period sheet or coded
original fitment. For Lee Chi and CLB, use the distinguishing construction
and aero-lever evidence above. For 9719, require a period silver-finish/model
crosswalk.
Task-owned downloads/renders removed after recording their source URLs.

- **Sedis/OMAS readable-source review — 2026-11-18:** no repeat of exhausted Velo-Pages thumbnail/CDX queries. **OMAS alternate manufacturer scans recovered** from [Classic Rendezvous, 26-page PDF](https://classicrendezvous.com/wp-content/uploads/2023/05/O.M.A.S.pdf) and four 2000 px [Frameteller image copies](https://www.frameteller.it/author/manuel/page/6/). PDF p.6 matches the 101/S/475 g page content formerly represented only by image 12999 and now exposes readable axle-material captions. Other hub/headset/crank/wheel pages are readable. CR labels the PDF early 1980s; Frameteller captions 1978, credits CR and also mentions 1980. No printed date or exhaustive 28-item album crosswalk established: do not claim a proven complete 1978 edition. [OMAS recovery notes](known-catalogs/omas.md#readable-alternate-catalogue-scans-recovered--2026-11-18) record URLs, dimensions, hash and retained recovered files in `/private/tmp/sedis-omas-recovery-20261118/`. This supersedes the general OMAS statement below that a new readable source is still needed; precise edition/coverage review remains. **Sedis May 1971 remains unrecovered**: targeted exact-edition/French-chain/archive/holder searches found no new readable copy or confirmed holder; the 1979 Chicken section, modern industrial catalogues and unrelated older adverts are not substitutes. [Sedis search limits](known-catalogs/sedis.md#may-1971-recovery-search--2026-11-18-no-new-readable-copy). Recovery-only: no DB work, source registration, outreach or purchase. Disposable HTML/renders removed; requested OMAS documents retained.


- **Dia-Compe March 1989 guide recovered in part, 2026-11-17:** user-supplied
  [eBay 144913620478](https://www.ebay.com/itm/144913620478) has seven original
  photographs, including the rear imprint **Mar.1989**. Read cover, p.1,
  pp.2–3 (p.3 clipped), pp.9–10 and pp.15–18. Missing pp.4–8/11–14 are not
  recovered. This supersedes any general claim that no 1987–93 maker evidence
  is available, while leaving the other logged sources/evidence gaps open.
  [Reconciliation and applied changes](known-catalogs/dia-compe.md#march-1989-product-guide--ebay-144913620478-applied-2026-11-17)
  document the dated AC250S/BL08 evidence for the 1989 Bianchi Axis/Volpe and
  existing AD-990 specimen correction. Applied on user approval as source 447,
  15 existing-row updates, 15 additions (11530–11544) and two bike links;
  actual mapping/quality comparison and zero-change rerun passed. No purchase
  or seller contact. **984D follow-up,2026-11-21:** re-reading the already-held
  p.18 maker system chart verified984D as a separate Advantage ZAOH model;
  [one new component and two explicit Bianchi links were approved, applied and validated](known-catalogs/dia-compe.md#984d-maker-identity-and-bianchi-links--2026-11-21-applied-and-validated).
  No missing pages were recovered and no984/984D alias is proposed.
  Revisit the remaining pp.4–8/11–14 and the clipped right edge of p.3 if an
  original scan or extra holder photos become available. The seven known photos
  have been processed.

- **Stronglight / OMAS recovery resumed, 2026-11-17:** the earlier
  `/private/tmp/velo-pages-unread-2026-11-17/` cache no longer exists; historical
  retention statements below describe the original session, not current files.
  Recovered Stronglight 11510/11513/11516/11519/11522/11525 from their 2021
  display captures and OMAS 12999 from the recorded 2016 capture. All seven
  manufacturer pages visually read; no new full-resolution source found or
  claimed. [Stronglight inventory and applied changes](known-catalogs/stronglight.md#recovered-catalogue-attributed-1958--applied-and-validated-2026-11-17)
  record source **444**, three crank description enrichments and three new
  chainring identities **11527–11529**, applied after user approval. Exact
  readback and zero-change SQL rerun passed; the actual comparison over all
  21,196 loaded CSV specs matches the baseline with no new mapping differences.
  Duplicate reports have no new candidate. [OMAS identity review](known-catalogs/omas.md#identity-decision)
  records 101/S, 101S/A and 101S/P without inferring axle material or equating
  the 475g heading with titanium-axle 3450. No OMAS DB changes. Removed
  this task's recovered scans, SQL, scripts and preflight after validation;
  source/page evidence and old/new values remain in brand notes. The separate Dura-Ace EX and Detto Pietro reviews were completed on 2026-11-18, below.

- **Palo Alto identity follow-through, 2026-11-17:** original retailer pages
  and the complete local Regina C-78 scan resolve standard Black / undrilled
  Oro / drilled Record Oro as 1376/1382/1381. Corrected 1391's titanium-pin
  claim and added the Record Oro alias to 1381; filled three confirmed 1978
  Bianchi chain links. Maker No.59 p.4 identifies Palo Alto's Cyclone II
  top-mount levers as existing 6282 LD-2300. Named narrow Super Champion
  Gentleman 5183 and later Model 58 5178 are already covered. No new sources,
  components or dates. [Evidence, remaining limits and validation](known-catalogs/cross-catalog-notes.md#palo-alto-identity-review--applied-and-validated-2026-11-17).
  The complete `Downloads/Campagnolo_other_Vintage_Catalogs/1978ReginaExtra.pdf`
  fills missing Wayback pages of existing 138. The later
  [Regina construction review](known-catalogs/regina.md#palo-alto-oro-freewheel-construction--2026-11-22-applied-and-validated)
  reconciles the splined Oro bodies. The
  [clincher profile review](known-catalogs/cross-catalog-notes.md#palo-alto-clincher-identities--2026-11-22-applied-and-validated)
  reconciles the standard-width Super Champion and Fiamme Yellow Label tyres.
  No repeat broad source hunt is justified by this review. Removed this task's
  scratch downloads/renders/SQL/comparisons after validation; original user
  Downloads files and maintained CSVs preserved.

- **Bikalog Campagnolo 2001 completed, 2026-11-17:** the range catalogue, Spare Parts & Tools book and short Record2000 introduction are reconciled and ingested as sources **441–443**. Added **40 components**, enriched/dated **93 existing rows**, and retained distinct 2001 nine-speed indexing, Ultra-Drive and Pro-Fit Plus generations. The earlier steel-axle Proton is positively attested in the 1999 guide; the coded 2001 alloy-axle version is distinct. Full inventory, old/new fields, unresolved identities and validation are in [Campagnolo notes](known-catalogs/campagnolo.md#bikalog-campagnolo-2001-range-and-parts-books--applied-and-validated-2026-11-17). Exact readback, zero-change reruns and unchanged actual generator/live comparison passed; no new duplicate/cosmetic pair or bike writes. Task-created downloads/SQL/extraction/validation scratch files removed; original user-provided press PDF preserved. These Campagnolo sources are no longer unread; IRC was subsequently processed as source450; see [IRC notes](known-catalogs/irc.md#applied-and-validated--2026-11-18).

- **Simplex/Barelli recovered adverts completed, 2026-11-17:** all ten scans visually read and archive titles checked. Barelli sources **439/440** enrich existing Supreme alloy/stainless rows **3673/3676**; readback, zero-change rerun and unchanged generator/live comparison passed. No new component identities, dates or bike links. [Barelli inventory and applied details](known-catalogs/barelli.md#velo-pages-supreme-pedal-adverts-and-flyer--applied-and-validated-2026-11-17). Simplex adverts contain no sufficiently distinguishing part codes; the uncoded seat-post advert's 9oz was not assigned to an ambiguous existing row. [Simplex evidence and retained decisions](known-catalogs/simplex.md#velo-pages-adverts--reviewed-2026-11-17-no-db-changes). Removed both sets' reviewed downloads and task metadata/SQL/comparison files; other brands' pending recovery files remain. Do not re-offer these advert sets as unread.

- **Remaining recovered SunTour scans reviewed/ingested, 2026-11-17:** all eleven adverts and the Cyclone Mark-II front manual in the recovered 12410–12470 cluster are now reviewed. Sources **437 / 438** enrich Cyclone rear **4735** and Superbe Pro pedals **4009 / 4010**; no new identities, date changes or bike mapping differences. The other scans supply corroboration, duplicated creative or uncoded family instructions; full inventory, archive date qualifications, retained catalogue conflicts and validation are in [SunTour notes](known-catalogs/suntour.md#remaining-recovered-velo-pages-suntour-adverts-and-manual--applied-and-validated-2026-11-17). Readback and zero-change rerun passed; removed the remaining SunTour image downloads and task SQL/metadata/comparison scratch files. This closes the recovered SunTour advert backlog; other SunTour source gaps in TODO remain separate.

- **SunTour Winner article ingested, 2026-11-17:** Sean Morris, *Anatomy Of A Winner*, January 1976 p.27 (recovered image 12413) is now **article source 436**. Enriched existing **2229 / 8075 / 8255 / 8256** with bearing-adjustment and cog/body construction details; no new identities, changed dates or bike links. Fully read article evidence, manufacturer-range qualifications, previous descriptions and validation are in [SunTour notes](known-catalogs/suntour.md#anatomy-of-a-winner--january-1976-article-applied-2026-11-17). Readback, zero-change rerun and unchanged generator/live comparison passed. Removed article SQL/comparison scratch files and the recovered 12413 image after validation. The other SunTour scans were subsequently reviewed and their scratch files removed in the entry above; do not re-offer this cluster as unread. Other brands' recovered files/capture inventories remain for pending review.

- **Velo-Pages Wayback recovery, 2026-11-17 (read-only):** recovered and JPEG-validated 44 images from the unread component clusters; no DB changes in this initial recovery. The original temporary recovery directory is no longer available; subsequent reviews and source links are recorded below. CDX `collapse=urlkey` inventories covered both host variants through canonicalisation. The broad image query used `main.php*` plus a whole-parameter item-ID filter, including optional trailing parameters; prefix queries `main.php?g2_itemId=1297` and `...=130` checked the OMAS neighbourhood. Small captures were excluded from downloads; byte size alone was only triage, with actual JPEG dimensions checked after download.
  - **OMAS album 12973**, [archived index](https://web.archive.org/web/20100213060626/http://www.velo-pages.com:80/main.php?g2_itemId=12973), lists 28 items (covers and printed pp.1–24). Only printed **p.4**, image **12999**, survived at readable display size in the checked catalogue range: **456×640**, [2016 capture](https://web.archive.org/web/20160602080025id_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=12999&g2_serialNumber=2). Visually read: **MOZZI serie BIG SLIDING, ART.101/S**, **101S/A front**, **101S/P rear**, printed **475 g** heading. It is a numbered hub/service-parts page; do not assume it identifies the unnumbered Bikecology sealed hubs. Other recovered catalogue image addresses are thumbnail-sized in the CDX inventory, not readable page scans. The album supplies the 1978 attribution; this page has no independently established printed year. Items 13068/13074 are outside the catalogue and must not be counted as its surviving pages. Do not repeat these thumbnail queries. Readable alternate pages were subsequently recovered on 2026-11-18 from Classic Rendezvous/Frameteller; see the newer recovery entry above for the remaining edition/coverage qualification.
  - **Shimano Dura-Ace EX brochure:** originals **6973 / 6977**, both **1275×1650**, plus their **6975 / 6979** 495×640 display copies recovered. Both original sheets fully read; inventory in [Shimano notes](known-catalogs/shimano.md#dura-ace-ex-introduction-brochure--wayback-read-2026-11-17). Neighbour **6982** is a separate *Bicycle System Components* cover, not a third EX brochure sheet. The archive's 1978 attribution is not a printed date on these two sheets.
  - **Stronglight 1958:** six display scans **11510 / 11513 / 11516 / 11519 / 11522 / 11525**, each **492×640**, recovered. Sampled 11510 is printed p.2, **49D cotterless dural crank/double-chainwheel** with specification text. Archived HTML for original page item11508 confirms the album title and a former 1200×1560 option; that option's existence does not establish an archived original. Subsequently all six pages inventoried and reconciled as source444; three description enrichments and chainring rows11527–11529 applied and validated in the review above. Reviewed image downloads removed after validation.
  - **SunTour:** recovered **12410 / 12413 / 12416 / 12431 / 12434 / 12437 / 12440 / 12446 / 12449 / 12455 / 12458 / 12467 / 12470**, long edge640. This is a mixed document cluster, not one March1975 advert: 12410 advertises the March16–19,1975 National Bicycle Show; **12413** is Sean Morris, *Anatomy Of A Winner*, **January1976 p.27**, a Winner freewheel service article; 12416 is a Cyclone advert and12431 a range advert. **Subsequently all reviewed and supported changes ingested as sources436–438**, with full inventory in SunTour notes and the later entries above. Images removed after validation; page-level identification is complete for the recovered cluster.
  - **Detto Pietro, reviewed 2026-11-18:** recovered and visually reviewed 6606 (Art.10 Allievi), 6609 (Special 72), 6612 (Art.6 Grand Sprint), 6613 and its smaller duplicate 6615 (Art.120 Rinforzo Acciaio), 6618 (Art.7/3), 6621 (Art.7 Coppi), 6624 (accessories), and 6638 (Art.35 / 35/2 / 35/4). The shoe pages are footwear, including Special 72 with a movable shoe plate. 6624 shows Art.191 home/shop bike support, 192 and 193 car roof racks, and 194 folding ball-bearing training rollers. None belongs to the live component categories, checked 2026-11-18; no component rows or DB changes. Example [6624 capture](https://web.archive.org/web/20101130063837id_/http://velo-pages.com/main.php?g2_view=core.DownloadItem&g2_itemId=6624&g2_serialNumber=2); other item IDs use the same archive DownloadItem address and serial 2. This is triage of recovered pages, not a claim about the complete catalogue. Task downloads discarded after review.
  - **Simplex adverts:** **25482 / 25488 / 25489 / 25493 / 25496** recovered. **Barelli adverts:** **26607 / 26611 / 26614 / 26615 / 26619** recovered; the maker's product name is Supreme (supersedes the initial sampling note's Superme transcription). **Subsequently all ten reviewed**, with supported Barelli enrichment applied as sources439/440; see the completed entry above and brand notes. Dates remain archive attributions, not independently printed publication dates. Reviewed downloads removed after validation.
  - **Sedis:** VeloBase's catalogue index locates album **6165**, whose archived title is *Sedis catalog (05-1971)*. Its 16 items are covers and printed pp.1–12: originals 6172 / 6176 / 6179 / 6182 / 6185 / 6188 / 6191 / 6194 / 6197 / 6200 / 6203 / 6206 / 6209 / 6212 / 6215 / 6218. The initial `61` prefix query timed out; the narrower whole-parameter range query succeeded with 17 small captures: every listed item's thumbnail (original+1), plus 6175. Downloaded 6175 and product-page thumbnail 6198 are both **150×150**. No product-page original/display image appeared. A new readable scan/holder is needed; archive attribution alone does not verify the contents or printed date. Discarded the two dimension-check thumbnails after recording this result.

- **Tioga 1992 broader inventory applied and validated, 2026-11-17:** user-approved load added **11466–11486**, enriched headsets **10837–10841**, added five category associations and corrected source362 citation. Exact readback passed, rerun changed zero rows and actual generator/live comparison reproduced the saved baseline with no mapping impact. See [inventory and applied result](known-catalogs/tioga.md#broader-1992-inventory--applied-and-validated-2026-11-17). **Printed tyre pp.20-25 are missing**: PDF p.20 is printed19 introduction, PDF p.21 is printed26 Disk Drive. The [alternate mtb-kataloge PDF](https://mtb-kataloge.de/Bikekataloge/PDF/Tioga/Tioga92.pdf) has the same gap. No complete hub/rim range survives; Disk Drive is a conversion kit. Surefoot-6 was subsequently resolved from bike-catalogue evidence; see the Tioga notes. Broader surviving sections are now processed; recover tyre pages only from a genuinely different complete scan/holder. Task scratch files removed after validation.

- **Michelin sheets applied and validated, 2026-11-17:** full visual read identifies Harfa-Harryson's Polish sheet 1 with printed New '99; sheet 2 is a separately laid-out Polish Wildgripper range table with a 1998 Bibendum emblem but no publication date/issuer. Supersedes the earlier sampling-only qualification for Michelin. User-approved load added sources **434/435** and tyres **11447–11465**, six attested in 1999 and 13 with NULL dates; no existing-row/bike changes. Exact readback passed, rerun changed zero rows, and actual generator/live comparison leaves all loaded mappings unchanged. See [the inventory, codes and applied result](known-catalogs/michelin.md#wildgripper-polish-productrange-sheets--applied-and-validated-2026-11-17). IRC was subsequently reviewed; see [IRC notes](known-catalogs/irc.md). Task scratch files removed after validation.

- **Source-hunt prioritisation refresh, 2026-11-17** (proposal only; existing notes/TODO reviewed, no live coverage baseline or DB changes).
  - Historical status: the IRC catalogue was subsequently read and reconciled; see [IRC notes](known-catalogs/irc.md). Statements below describing it as unread are superseded.
  - Completed existing-source component work: **La Bicicletta Guida '99 remaining-entry reconciliation is applied and validated** (source353;198 additions/18 updates; [result](known-catalogs/cross-catalog-notes.md#guida-99-remaining-entries--applied-and-validated-2026-11-19)). The1996 pass3 was subsequently applied; see [catalogue notes](known-catalogs/cross-catalog-notes.md#guida-96-pass-3--applied-and-validated-2026-11-18). IRC was subsequently processed as source450; its cover explicitly prints KATALOG1999. Campagnolo 2001 and the short Record2000 introduction were subsequently processed as sources441–443; Michelin as434/435 and Tioga surviving sections against362. Do not offer those processed sources as unread. Guida is a coverage/enrichment candidate, not a demonstrated fix for the main 1980s unlinked specs. Direct PDF links and inspection limits are in the free shortlist below; Tioga and Guida inventories are in their existing catalogue notes.
  - For the existing 1980s gaps, the stronger source targets remain **Ron Kitching / Freewheel** (Rigida, Viscount, Brooks) and **1982-89 Peugeot / Sachs-Maillard dealer material** (Maillard hubs/freewheels, Solida/Nervar, Lightrace). Neither is a recovered catalogue ready to load. Yaesu acquisition remains deferred; SR full-catalogue recovery remains parked pending a new free scan/holder lead.
  - Exclude Panaracer (now source 433), Universal “1996” (bike advert) and **Fiamme c.1985 (already processed; see fiamme.md)** from unread component proposals. The older velo-pages unread-cluster list below incorrectly retained Fiamme; removed it in this refresh. Tioga 1992 does not contain Surefoot-6, and later tyre sheets do not establish earlier Panaracer Comp/Kevlar identities.
  - A brief web check found no new usable Tioga 1993 or Fiamme recovery lead; no new download/contact/acquisition. Bikalog PDFs could not be opened by the web reader in this refresh, so availability/content claims rely on the recorded earlier inspections rather than a fresh PDF check. No repeat broad hunt is warranted from these results.

- **Free component-catalogue shortlist, 2026-11-17** (user prefers free component catalogues over bike fitment and paid acquisition; no DB changes).
  - Downloaded the live Bikalog index and the PDFs below; all seven downloads succeeded. Sampled their text and checked the Campagnolo 2001 and Panaracer covers visually. This corrects the earlier availability-only shortlist: an archive label/PDF response does not establish catalogue contents or publication date.
  - **Campagnolo 2001 range catalogue**, [40-page PDF](https://bikalog.org/api/view/Campagnolo/2001/campagnolo-2001.pdf), and **2001 Spare Parts & Tools Catalogue**, [104-page PDF](https://bikalog.org/api/view/Campagnolo/2001/campagnolo-2001sp.pdf): **subsequently fully reconciled and loaded as441/442**, with the short2000 brochure as443. This supersedes the sampling-only status; see the completed entry above and Campagnolo notes. Not unread candidates.
  - **Panaracer USA 1997 brochure**, [2 scan-sheet PDF](https://bikalog.org/api/view/Panaracer/1999/panaracer99.pdf), incorrectly indexed 1999. Copyright 1997 and body text “For 1997”; readable manufacturer panels include Mach-SK / Mach-SS, DusterPro and Smoke/Dart discussion, with size/construction/weight tables. **Subsequently inventoried, user-approved, applied and validated 2026-11-17 as source 433**; see [Panaracer notes](known-catalogs/panaracer.md#panaracer-usa-tyre-and-rim-brochure-1997--applied-and-validated-2026-11-17). It is no longer an unread candidate. The full read supports continuation of the existing Smoke/Dart model families to 1997; 1997 construction figures do not establish earlier Comp/Kevlar configurations.
  - **Campagnolo Record 10-speed introduction**, [5-page PDF](https://bikalog.org/api/view/Campagnolo/2000/campagnolo-2000-record10spd.pdf): **subsequently processed as443** in the2001 reconciliation. Its Exa-Drive MK2 naming refines three earlier cassette titles; its chain specifications establish C10 attestation before2001. No longer unread.
  - **Universal “1996” rejected from component shortlist:** [1-page PDF](https://bikalog.org/api/view/Universal/1996/Universal-1996_0.pdf) is a complete-bike range/advertising sheet (R314, R320, R525 etc.), not Universal brake-maker evidence. Do not offer it again as a component catalogue or use it for the Bianchi 130/131 gap.
  - **Michelin / IRC indexed 1999:** [Michelin, 2 sheets](https://bikalog.org/api/view/Michelin/1999/michelin.pdf) and [IRC, 4 sheets](https://bikalog.org/api/view/IRC/1999/irc99.pdf) are Polish-language tyre product sheets with technical tables (Michelin Wildgripper; IRC Mythos XC / XC Slick and other MTB tyres). **Michelin subsequently fully read and loaded as sources 434/435**, with dating/issuer distinctions above; no longer unread. **IRC was subsequently fully read and loaded as source450**: its cover prints KATALOG1999, with an SSC Wrocław contact imprint; SSC's precise publisher/distributor role remains unproven. See [IRC notes](known-catalogs/irc.md#applied-and-validated--2026-11-18). Neither tyre set is now unread.
  - **Held manufacturer alternative, subsequently processed:** Tioga 1992 surviving broader sections were inventoried and loaded on user approval (see tioga.md and the applied entry above). Its tyre product pages are missing and remain a source gap; Surefoot-6 is absent from this scan but was subsequently resolved from bike-catalogue evidence. Free 1997–2001 alternatives likewise have no demonstrated high yield against the main 1980s bike-link gaps.

<a id="yaesu-holdings"></a>

- **Yaesu / Cycle Sports annual acquisition hunt, 2026-11-17** (web and one downloaded page excerpt; no DB changes).
  - **No complete readable annual recovered.** Followed the previously recorded Yahoo items `k1229435739`, `j1229439680`, `m1243968957` and their Letao mirrors; the web reader could not retrieve those item pages. Additional indexed leads: Yahoo `t1232849459` (1990; HTTP 403), Letao/Yahoo `w1198853127` (1985 manual; cache miss), Mercari `m47870833803` (edition not established; cache miss). Yahoo/Mercari search snippets show copies, including 1984/85, but their cached prices and availability were not verified. English/Japanese searches for scans/PDFs, exact titles and model/maker combinations found excerpts and physical holdings, not a full scan. Do not repeat these broad searches without a new holder, listing with interior images or digitisation lead.
  - **New confirmed institutional holder: Bicycle Culture Center (BCC), Tokyo.** Its [official Japanese holdings PDF](https://cycle-info.bpaj.or.jp/file_upload/100082/_main/100082_01.pdf), section BDC 741, printed pp.161/163 (PDF pp.162/164; footer 2026/8/1), lists:
    - **ALL CATALOG 84/85**, November 1984 supplement, 405 pp, registration **25661** (old 100025).
    - **最新パーツカタログと整備マニュアル**, November 1985 supplement, 257 pp, **25737** (old 100101).
    - **実用カタログ’87 世界の部品＆用品完全ガイド**, **November 1986** supplement, 337 pp, **25667** (old 100031). The model-year title is not a 1987 publication date.
    - **自転車 Gear Catalog ’89**, November 1988 supplement, 322 pp, **25683** (old 100047); ALL CATALOG 1990, April 1990, 258 pp, **25699** (old 100063).
    - Earlier 1976/77, 1978/79, 1980/81 and 1982/83 editions are also listed, so this holder can support a later focused Miyata pedal review if access is obtained.
  - **Access route:** [BCC membership/access rules](https://cycle-info.bpaj.or.jp/assembly/) permit member reading and paid copies, prohibit camera/phone photography and do not offer book loans. They do not establish remote copying availability. [Official enquiry page](https://cycle-info.bpaj.or.jp/inquiry/); published contact `bccask@jifu.jp`. No enquiry sent or purchase made. First request should establish whether contents/index and the SR/Sakae, Tange headset, MKS pedal and Kusuki bar/stem listings can be supplied as permitted copies, and obtain a quote; exact target models remain in TODO. Prioritise 84/85 and the 1985 manual for earlier Miyata gaps, ’87 for the mid-1980s SR/Tange range; the contents of those target sections are unverified.
  - **Recovered/read excerpt, not a catalogue load:** [Silicate melt's Victory article](https://note.com/silicate_melt/n/n6ad523e5a7e3) reproduces several attributed ’87 pages. Its rear-derailleur spread, printed p.20 and facing page, was downloaded and visually inspected: [original image](https://assets.st-note.com/img/1734239010-95zL3H4MY2Uv0roitcu8DQWh.png). It shows Campagnolo, Mavic and Simplex entries with model names, weights/capacities and yen prices, confirming useful inventory detail. The visible Simplex SX entries include SX610T / SX630GT / SX410T; this spread does **not** establish the wanted SX620. No SR/Tange/MKS/Kusuki pages recovered and no component identity/date changes proposed. The disposable local image was removed after recording its URL.
  - **Other holder lead:** the same blog author and note.com/oldbicycle/n/n9dd22c31c1b3 quote the ’87 issue; neither offers a full scan. Cycle Field **November 2017** p.7 advertises 80/81, 82/83, 84/85, ’87 and the 1985 manual ([PDF](https://cyclefield.net/wp-content/uploads/2021/01/CF1711.pdf)); historical stock evidence only, not current availability. BCC is the stronger verified holder route.
  - **Worklist review, 2026-11-22:** rechecked the BCC inventory and the [SR No.19 crank-page pointer](https://www.bikeforums.net/classic-vintage/992537-did-sakae-ever-produce-forged-triple-crankset-1980s.html). The pointer still leads to the previously checked Velo-Pages item 58573 without a readable public copy. The named SR Raleigh hub gaps were resolved from original fitment tables. Keep the catalogued holdings and copy terms here for future access, with paid acquisition deferred and no current free scan to retrieve.

- **Koga-Miyata 1986 / Trek 1987 bar and stem fitment review, 2026-11-18 (read-only):** visually checked the [Koga-Miyata manufacturer brochure](https://www.koga.com/files/7/0/4/Koga_Brochure_1986.pdf) pp.16 and 19, the [Trek 1987 brochure](https://bikalog.org/api/view/Trek/1987/trek-1987.pdf) PDF pp.13–14, and the [US Miyata 1986 spec table](https://sscycleworks.com/galleries/bike-museum/1986-miyata-catalog-compressed.pdf) p.23. Neither Koga nor Trek bikes are loaded. These are bike fitment attestations, not complete manufacturer part specifications or production boundaries.
  - Koga Adventure / Adventure-Lady p.16 lists **SR MTB-204** aluminium ATB handlebar. At initial review, loaded 1985 Miyata Terra Runner OR spec **21658** (`SR MTB-204 Alloy`) and 1986 Falcon K2 spec **16365** (`SR MTB-204`) were NULL; the subsequent approved load links them below. Existing SR MTB-200 **11327** and steel MTB-301 **11326** are different codes, not substitutes.
  - Koga Terrarunner-E p.19 lists **Kusuki BMT-3-26** aluminium ATB handlebar and **Kusuki Rockey-2** aluminium ATB stem. The US Miyata Trail Runner p.23 independently prints **Kusuki BMT-3-26 Alloy** and **Kusuki Rocky 2 Alloy Black**; loaded specs **19013/19014** were initially NULL and were subsequently linked below. The same maker, generation number, material and paired handlebar strongly support Rockey-2 / Rocky 2 as spelling variants, while not proving every similarly named stem is identical. Kusuki BMT-II-26B **11332** is steel and a different model. Peugeot Orient Express spec **14964** `Rocky II, alloy` does not state a maker; do not assign Kusuki from the name alone. Raleigh Seneca **8537** is explicitly Kusuki **Rocky III adjustable**, not Rocky 2.
  - Trek p.13 lists **SR MTB-209** alloy bars and **SR New FX-200** forged single-clamp ATB stems on **8000XT and 8000**. Page 14 lists **SR New MTB-210**, 25.4 x 650mm alloy, and the same **SR New FX-200** stem on the **850**. The 830 and 800 instead list **H.L. MTB 210** bars, and the 830 has an H.L. MTS-108 stem: the shared 210 number does not prove H.L. and SR bars are the same product. Preserve maker qualifiers in any future rows/mappings.
  - The initial live search covered titles, descriptions, maker/category aliases and bike specs; no Trek/Koga loaded fitments can be backfilled. H.L. remains separate and Peugeot's maker-free Rocky II unresolved. Existing broad maker-source hunt remains separate.

- **Koga-Miyata / Trek bar and stem changes applied and validated, 2026-11-18:** user-approved load registered sources **451** (Koga-Miyata 1986) and **452** (Trek 1987), then inserted **11690** SR MTB-204 (1985–86), **11691** Kusuki BMT-3-26 and **11692** Kusuki Rockey-2 (1986), **11693** SR MTB-209, **11694** SR MTB-210 and **11695** SR FX-200 (1987). Year values record observed availability, not proven endpoints. Rockey-2's description preserves the Miyata Rocky 2 spelling. Guarded updates linked 21658/16365 -> 11690, 19013 -> 11691 and 19014 -> 11692; all four were previously NULL. No other bike writes, deletes, merges or existing date changes.
  The generator now scopes the four mappings to the named bikes/years and explicitly keeps H.L. MTB 210 and maker-free Rocky II unresolved; tests cover those cases and Rocky III. Exact readback confirmed the six IDs, descriptions, sources and four links; rerun affected zero rows. Kusuki/Sakae merge and near reports found no candidates. Actual generator/live comparison across 98 catalogues and 21,382 specs exactly matched the pre-load baseline, including 15 unrelated Huret Rival 4401 lost matches; the pre-load simulation had predicted exactly the four approved NULL-to-model gains. The full test suite passed. Task SQL, patches and comparison scratch were removed after validation. For reversal, restore the four affected specs to NULL and remove the six rows only after rechecking references; remove the two new sources only if unused.

- **Catalogue shortlist review, 2026-11-17** (proposal/evidence only; no DB changes or new link-count baseline).
  - **First component reconciliation: Koga-Miyata 1986.** New direct manufacturer-hosted copy: [21-page PDF](https://www.koga.com/files/7/0/4/Koga_Brochure_1986.pdf), downloaded and visually checked. Printed/PDF p.16 Adventure explicitly lists SR MTB-204 aluminium bar and MTS-120 aluminium stem; p.19 Terrarunner-E explicitly lists Kusuki BMT-3-26 aluminium ATB bar and **Rockey-2** aluminium ATB stem. This supersedes the earlier text-layer-only qualification for p.19 below. The targeted identities and links were subsequently applied as recorded above. Fitment evidence does not establish manufacturing boundaries. The remaining catalogue has not been inventoried in this review.
  - **Second targeted read: Trek 1987, pp.13-14**, already identified below for SR MTB-209, New MTB-210 and FX-200. Its PDF could not be fetched by the web reader today; these remain earlier recorded leads, not newly verified pages. [Trek 1985 All-Terrain](https://bikalog.org/api/view/Trek/1985/85All-Terrain.pdf) was downloaded and its p.4 scan checked: MTB-301, MTB-100 Cro-Moly, MTB-304 Alloy and MTS-110 Single Clamp are explicit; MTB-301 already has row 11326. The headsets here are Trek Pro / Tange Levin, not the wanted TH-305 / MES / Unique codes. Use 1985 for corroboration/current-row reconciliation, without promising new gap links.
  - **Best broader acquisition targets remain** Cycle Sports/Yaesu parts annuals c.1983-88 (SR, Tange, MKS, Kusuki) and Ron Kitching Everything Cycling 1984-89 / Freewheel 1983 (Rigida, Viscount, Brooks). No new scan recovered or contact made. Warwick [NCM/1/1403](https://mrc-catalogue.warwick.ac.uk/records/NCM/1/1403) resolves with the Kitching distributor-catalogue title but the web response exposes only its session shell; holdings/years remain unverified. Existing holder/auction leads below still require acquisition or a human enquiry.
  - **Bike-loading alternatives already identified:** Panasonic USA 1985-89 (transcribed, component pass substantially processed; see Panasonic notes). These are manufacturer bike catalogues, not unread component catalogues. La Bicicletta’s May 1984 racing-bike buyer’s guide is excluded by the user’s 2026-11-19 rule against bikes from distributor/retailer catalogues or mixed-brand buyer’s guides. Panasonic brand treatment and normal scope/CSV review remain pending. The user excluded Nashbar house-brand bikes on 2026-11-18; retain its catalogues as manufacturer-component evidence (Spring 1988 components are source 422).
  - **Deprioritise for present gaps:** the verified Universal 1996 and Panaracer/Michelin/IRC 1999 downloads are later evidence with no established overlap with the main 1980s gaps. Full SR No.19/23 recovery stays parked. Schwinn 1985 CXC-T310 was subsequently verified on the original printed p.31 via Fleet Velo on 2026-11-19; the acquisition gap is closed and component 12094 was added with source 476 after approval. See the [SR printed-specification review](known-catalogs/sakae-ringyo.md#schwinn-1985-cxc-t310-printed-specification--2026-11-19-applied).

- **Dealer / distributor / mail-order catalogue hunt 1984-92, 2026-11-16** (web, no DB writes; looking for multi-brand catalogues to cover the 1985-92 Taiwanese / Japanese and UK gaps that the held 1972-84 US retailers and Brügelmann 1972-88 do not reach).
  - **Found and sampled: Bike Nashbar Spring 1988 catalogue, 68 pp** (© 1988 Bike Nashbar, Youngstown OH). Linked from the "Bike Nashbar" post at whentriathlonwasbetter.com/blog/bike-nashbar (formerly thestreakpodcast.com). Google Drive file id `1a93988JbJO2Sn9v8pOBZB5U4Z4plTAdh`. Plain `curl -L -A "Mozilla/5.0" "https://drive.google.com/uc?export=download&id=<id>"` returns the 44 MB PDF: a ScanSnap scan from 2024 with no text layer. `pdftoppm -r 75` is readable for running text; use 150-170 dpi crops for tables and bike specs. Components loaded 2026-11-16 as data_source 422 (see `cross-catalog-notes.md`); the house bikes are not loaded. Pages 35-53 and 57-66 were read, but only for gap matches; pp. 1-34, 36, 38, 40, 54-56, 59-61, 65 and 67-68 were only glanced at or are accessories. Hits against the current gaps:
    - **p.53 seatposts:** Sakae Custom P5 (SR-P5), "melt-forged, fluted pillar and micro-adjust clamp", 6 mm Allen bolt, 195 mm, 270 g, 25.0-27.2. This matches the wording of the 1987 Raleigh "Sakae fluted alloy with single Allen bolt" posts. Also Sakae MTE Mountain (SR-MTE), 300 mm, 275 g.
    - **p.52 stems and bars:** Sakae Royal II stem (SR-RY, 135 mm, 290 g); CTS, AH and MTS ATB stems; World Custom bar (SR-WC, five widths with weights); Sakae ATB bars (SR-MTB, aluminium / Cr-Mo); Modolo Professional bar and stem.
    - **p.44-46 pedals and cranks:** SR Silstar 100AL / 100BL, Sakae Road SP-102, SP-519, Sharktooth SP-122; Sakae SX triple / double (SR-FCSXT / FCSXD) and FX cranks with chainring and BB codes; Sugino Aero Tour, 75 and Cycloid; MKS RX-1.
    - **p.37 bike spec (Road Alpha 5000):** MKS AR-3 pedals; SR CT-P5E seatpost; Dia-Compe G-400N and AC-250 Aero levers; Tange Levin CDS headset; SunTour Alpha 5000. pp.35 and 39 (Tour XCD 6000, City Alpha 5000, Aero Sprint 5000) carry similar full specs.
    - **p.48 brakes:** Dia-Compe 500 GX and **730 GX** (long reach, 52-72 mm), Royal Gran Compe; a brake chart with reach and weight.
    - **p.50 saddles:** Vetta "Maxi Anatomic" smooth leather (VA-225), ATB VA-300, Racing VA-200, Smooth / Suede Anatomic VA-205 / 215; Selle Italia Turbo variants.
    - **p.66 tyres:** a table with weight, PSI and TPI: Specialized **Crossroads II**, **Ground Control S**, Ground Control, Hardpack, Fat Boy, Turbo S / LR / R-K4 / VS / VR, Touring II / X / K4; IRC All-Terrain and **Triathlon**; Michelin Select / Hi-Lite Road / Comp / Pro / Super HD; Ritchey Force; Avocet.
    - **p.64 rims:** Nashbar house rims (UC13, US13, US14, UT17, UA20, UC19), Wolber Type 58 and Arc-en-ciel, Matrix ISO, Campagnolo Omega / Aero / Delta / Crono / Strada.
    - Not present: H.L., Kalloy, VP, CST, Kusuki, Rigida, Viscount, Vredestein, ITM, Ofmega.
  - **Performance Bicycle, recovery completed 2026-11-18:** [Fall/Winter 1985–86](https://www.bikeforums.net/classic-vintage/1214636-performance-fall-winter-1985-86-a.html) now yields twelve valid/readable catalogue photographs from posts 1/8, including the printed dated cover and component pp.32/35/37–43. A 12-sheet PDF and all original JPEGs are retained. This supersedes the four-unrecovered-image/403-only status; it is still a partial catalogue. [Exact inventory, original URLs, retained files and limits](known-catalogs/cross-catalog-notes.md#performance-bicycle-shop-fallwinter-198586--readable-pages-recovered-2026-11-18). The recovery did not establish a full scan; missing-page acquisition needs a new scan or confirmed holder. [Component reconciliation applied and validated](known-catalogs/cross-catalog-notes.md#performance-fallwinter-198586-reconciliation--applied-2026-11-18), source 462; source/model recovery limits remain as recorded.
  - **Ron Kitching "Everything Cycling" 1984-89:** no scans online. classiclightweights ?p=10736 (catalogue article) returns HTTP 500. The Otley Cycle Club page (otleycycleclub.co.uk/groups/club/ron-kitching-library-at-clubhouse-1687364496) says "the final few Ron Kitching Everything Cycling catalogues from the 1980s are on display" in its Ron Kitching Library; ask John Barnett or Trevor Howe through the club contact form. The page also links Warwick MRC record `mrc-catalogue.warwick.ac.uk/records/NCM/1/1403/` (not yet read). The library-list PDF `images/cms/sI_Nm4Di3tLc.pdf` is image-only and was not OCR'd. Retrobike threads 159101 / 21901 and post 3161021 return 403.
  - **Freewheel (UK) 1983-93:** retrobike post 3405983 ("1989 Freewheel Catalogue"), a thread said to hold the 1987 pages, and post 3198951 (1983 Ridgeback / Ritchey pages) all return 403. One retrobike member reports a whole 1983 catalogue scanned at Warwick MRC, available on request. Another member was selling summer / winter 1992 and 1993 catalogues. The bikeradar thread 12680050 refused connection. The Warwick MRC cycling research guide does not mention Freewheel or Kitching. Contact: archives at warwick.ac.uk.
  - **No scans found:** QBP (founded 1981; a "35 Years of the QBP Catalog 1981 to 2016" retrospective is mentioned on wereldfietser.nl p=274227, unread), J&B Importers (eBay sales of a 155-page edition, undated, and 2002 only), Seattle Bike Supply, Colorado Cyclist, Rose Versand (catalogue began 1982; not on velopedia.online), Staiger (now Winora-Staiger), and a Taiwan Bicycle Exporters' Guide 1988-90 (only a TBEA statistics book, undated, at the MATRADE library).
  - **Blocked for scripts:** the bikeforums "Official Vintage Bicycle Manufacturer Catalog List" (p=21881195 and later posts) and retrobike thread 431743 "1980s bike catalogs" return 403. The disraeligears home page renders empty. Its [La Bicicletta index](https://www.disraeligears.co.uk/site/documents_-_la_bicicletta.html), checked 2026-12-14, lists Guida editions '85/86, '88, '96 and '99 only. It holds no '87 or '89–'95 Guida. Its 1989–93 magazine items are brand articles only.

- **Gap-catalogue triage, 2026-11-16** (web, no DB writes).
  - **New lead, not yet read: Panasonic bike catalogues on panasonicbikemuseum.info.** The site has 20 catalogues: USA 1977, 1979-89 and PICS 1988 / 1989, EU 1989, DE 1990 / 1992 / 1993 / 1995, NL 1991. List them from `/wp-sitemap-posts-pbvm_catalog-1.xml`; images are at `/wp-content/uploads/<name>.jpg`; plain curl works. Spec tables are about 1170 x 1600 px and sharp. Sampled pages: 1987 USA pp. 28-29 (`1987catSpecs1Page28.jpg`, `...Specs2Page29.jpg`, `...Specs3Page30.jpg`) and 1986 USA p. 30 (`panda28.jpg`; the 1986 spec pages look like `panda26`-`panda30`). They print codes for many open gaps: SR CRE-100 and CT-P5E posts (separate from CT-P5 and CT-P6C), SAC-310, CTC-5SG, CTC-504 and CXC-300 cranks, SR CTB bar, MTB-100 / MTS-100; Kusuki WP-B, WPR-B, KD-LB, BMT-24, S-WIN-AH, WIN Σ and RK-3; Sansin ET-Q and CE-60 hubs; Shimano Light Action L523 / L525 / L532 S.I.S. rears with Z202 / Z204 / Z206 fronts, Z501, Z401 stem shifters and Z570 brakes; Dia-Compe 630N, 500N, QS500N and No. 981; MKS AR-2, AR-8, RT-7 and Esquartz 107; SR SP-250 / SP-467; Ukai 20A rims; Araya SS-45 / SP-30 / RM-25; Panaracer Apex, IBEX and Light Extra tyres; Tange Levin and Nova headsets. These are bike-fitment tables, not maker specifications. Use them for dates and as original-scan proof that a code exists (better than the ebykr Fuji / Schwinn transcriptions). They can also be loaded as a new bike brand (`ingest-bike-specs`). **USA 1985-89 read and matched the same day:** see [panasonic.md](../../ingest-bike-specs/references/known-catalogs/panasonic.md). Not read: 1977-84 and the 1989 EU / 1990-95 European editions.
  - **Brügelmann 1986-87 and 1989-92: no full scans recovered in the 2026-11-16 review.** Later [1990 archive and 1992 page/holder leads](#brügelmann-missing-editions--2026-11-19-source-hunt) supersede the blanket no-online-source claim. rennrad-news thread 136208 is a 2015 eBay sale (Brügelmann 1980, Staiger Hauptkatalog 1983, Sachs Typblattsammlung) and has no scans. Thread 99574, pages 1-7 all read: the only scans are the 1980 (dead dl.dropboxusercontent link) and the held 1985 / 1988 Dropbox sets. The Google Drive links in #102 / #110 are 2006-10 editions and return "not found". Holders, if someone asks: Christoph68 (#36, every edition 1972-90), aledran (#118, 1984 / 1987 / 1989 originals, offered selected pages), Kuwaharalynx (#25, 1988-98, 2012). Do not re-check either thread.

- **Unhunted-brand sweep, 2026-11-13** (web, no DB writes; Rigida, Viscount, Ofmega, Vittoria / Panaracer, plus Velo Vintage à Gogo t6476). Scratch copies under the session scratchpad (`hunt-rigida-viscount/`, `hunt-ofmega-tyres/`, `t6476/`); not kept.
  - **t6476 is a dead lead**: Motobécane "Catalogue pièces de rechange Vélos-Cross" no. 7176, Sept 1982, 13 legible scans (800 px). BMX / youth models only (MX 252 / 152 / 102, BX 20 / 14, VX 601 / 50, MX 32 / 21, 41 MX), Motobécane part numbers with generic text; only maker names are Maillard Helico rear hub / sprocket, a Shimano RD and a Selle Royal saddle. Do not re-check.
  - **Rigida: no catalogue.** New dated evidence: **Motobécane "Pièces de rechange bicyclettes" 1979, n° 51196** (Tonton Vélo f=8 t=53482, 88 MB PDF attachment id=419434, 3057 px scans; an earlier edition than held source 381): p.28 "Roue 700 C jante Rigida 13/20 dural à pneu moyeu Normandy à blocage" (PD 28083), p.20 a bare "Jante 700 C dural à pneu 36 trous Rigida", so 13/20 = 1320 attested 1979 (no weight). Bikecology 1981 (ebykr) names 13-20, the narrower 13-19 and "Rigida Alu"; Bike Warehouse 1980 (held) has RI-1320-Z, 13 mm double-wall. Nothing for Chrolux / Jade / Saphir. Eliminated: IceniCAM library (no Rigida / Viscount / Kitching / Freewheel / Holdsworth folders), labibleduvelo (no Rigida or Viscount blog), bikalog, velovintageagogo (search + all f28 titles), Tonton Vélo f=8 (all titles; t20999 is an early steel-rim advert), ebykr full text. Browser-only: classicrendezvous Rigida page (AL-1320 photo), bikeforums 591298 / 1149705 / 763100.
  - **Viscount: no catalogue.** Fuji 1989 (ebykr) "Viscount 2296 vinyl" on the Thrill 24, dating 2296 to 1989; Fuji 1987-90 and Puch 1986 / 1988 (ebykr) give other numbers (2216, 2218, 2222, 2026, 2200, 2325, 2827, SOFlex, Emerald, "anatomic"), Bianchi 1987 "Viscount Nuovo". eBay titles confirm "Terra" / "Terra Nova" as Viscount MTB saddles (undated, Taiwan). Nothing names 2285. **Best lead for Viscount and Rigida: the 1984-89 Ron Kitching "Everything Cycling" catalogues** (the June 1984 accessories / tubulars edition is held as data_source 261 and lists no Rigida / Viscount; no 1985-89 edition scanned online; retrobike threads 159101 (a member has Spring 1989 and a 1984 set + 1985 price list) and 21901; Otley Cycle Club holds the Ron Kitching library; Warwick Modern Records Centre holds Freewheel catalogues; retrobike 435965 "1983 Freewheel catalogue"). Needs a person to ask / visit.
  - **Ofmega: the 1985 / 1988 La Bicicletta Guida componenti are already held** (259 / 262, Ofmega rows loaded both times). Note the '88 scans on disraeligears are now 1560 px (the 2026-10-23 read had ~436 px), so the fine print can be re-read if a Guida '88 value needs it. **New: Ofmega "Gruppo Squadra" brochure, 8 pp, "PRINTED IN ITALY 1988"** (https://www.disraeligears.co.uk/site/ofmega_-_gruppo_squadra.html; distributor F. Tagliabue, Milano): 2000 Mistral crank 610 g, 2250 SQ BB 310 g, 5020 SQ Premier Squadra RD 210 g (index prints "0520 SQ"), 5120 SQ FD 90 g, 5224 / 5225 levers 70 g/set, 6000 SQ hubs 520 g, 2620 Mistral pedals 360 g, 8010 SQ headset 120 g. Already reconciled 2026-11-13 (source 384): descriptions and dates corrected, three component rows added, no bike links; see [Ofmega notes](known-catalogs/ofmega.md). Also on disraeligears, unread: Bicisport Apr 1985 "Il nuovo gruppo Ofmega" test, La Bicicletta Apr / May 1984 Mistral adverts; equusbicycle `components/Ofmega.jpg` (undated c. 1984-86, 612 px, codes 0520 Premier / 2660 Sintesi / 0505 Mistral). Still unsourced: "Vantage Quattro", "Super Corsa MC-130", "Nuovo Mondial" (the guides spell it Mundial). Browser-only: classicrendezvous (bot wall), bikeforums 182250.
  - **Ofmega advert/test update, 2026-11-18:** the formerly unread April 1984 Mistral advert, May 1984 Mistral technical article (pp.70–71, not another advert), and April 1985 **Premier** test (pp.106–107) were recovered at 1560 px and read visually. The Mistral article distinguishes normal/long parallelogram links and describes resin pedals, BB and cartridge-bearing hubs; Premier supplies a 350 g shifting-set weight and 30T maximum sprocket. No new codes or definitive VeloBase generation crosswalk. [Direct scans, findings and reconciliation targets](known-catalogs/ofmega.md#mistral-advert-and-period-tests-recovered--2026-11-18-read-only). No DB changes; the equusbicycle image is a separate, still-unread lead.
  - **Vittoria: tubulars covered by 259 / 262; no clincher source 1982-93** (Rally, Competizione, Techno, Randonneur, Zaffiro). IceniCAM has a 1954 cutting only; disraeligears' Vittoria items are the derailleur maker.
  - **Panaracer / Panasonic: little.** panasonicbikemuseum.info has the USA catalogues' "Tires and Tubes" pages for 1982 (`/wp-content/uploads/1982TiresTubes.jpg`) and 1983 (`1983tiretubes.jpg`), ~970 px: P-230 / P-270 / P-300 tubulars, Racing Extra, Skin Side, Gumwall with weights / PSI / sizes, but no model names (no Tour Guard, Super Sport etc.); the 1979 / 1981 / 1985 / 1986 US tyre tables and the 1989-95 EU catalogues were read 2026-11-16 (results in ingest-bike-specs panasonic.md). bikalog `panaracer_asb.pdf` is German c. 1996-97 (too late). Browser-only: retrobike 461262.

- **Tange headset source gap (last broad hunt 2026-11-13):** no target-year headset catalogue recovered in that search. See the [Yaesu and SR holdings review](#yaesu-holdings) for access and the [SR reconciliation](known-catalogs/sakae-ringyo.md#raleigh-coded-hub-reconciliation--2026-11-21-applied-and-validated) for completed fitments.
  - **Tange:** no 1980s headset catalogue found. The held Ron Kitching June 1984 (source 261) p.49 has "TANGE head fittings": New Levin all-steel, 15 x 5/32" caged balls, 155 g (TGE A4445) and Levin Alloy, alloy / steel races, road or track, 90 g (TGE A4449). None of the gap codes. Schwinn 1985-88 transcriptions (bikehistory.org) give fitment only: Tange L2, Ritzy, New Falcon (1985), Roller 2000 alloy (1986), Falcon alloy sealed (1988). VeloBase `Tange_1988.pdf` (40 pp, title-dated) and the undated "Tange Frame System" (c. 1983, Wayback os2.dhs.org/~john/catalogs/tange-catalog.pdf) are tubing / lugs / forks, no headsets. Scribd 69092782 "Tange Headsets" is late 1990s or later (threadless, Techno Glide).
  - **Best paid lead for both SR and Tange:** Cycle Sports (Yaesu) annual parts directories with weights and yen prices, on Yahoo Auctions Japan: 実用カタログ'87 (~340 pp; k1229435739), 最新パーツカタログと整備マニュアル Nov 1985 (j1229439680), オールカタログ1990 (258 pp; m1243968957), also 1992-94. Would have to be bought; no seller photo showed the Tange / SR pages.
  - **Browser-only, unchecked:** retrobike "Tange Catalogues" archive category (/archive/categories/tange-catalogues.370/, 403 to script), bikeforums Tange Falcon / Niagara threads, classicrendezvous.
  - **Remaining Tange fitment review:** inspect original 1985-87 Trek (vintage-trek), Puch (ebykr) and Panasonic (panasonicbikemuseum) tables. SR findings and checked Fuji pages are in the separate SR worklist below.
  - **Historical eliminated Tange leads, do not repeat without new evidence:** VeloBase tubing catalogues; disraeligears (no Tange page); mtbtimeline, tangeseiki.jp and tange-design.com history pages; Internet Archive and closed Yahoo Auctions searches. TH-305, TH-108, MX-600M, 230 SLP and Unique Loose-Proof searches found retail/eBay listings, not a period headset catalogue. Earlier SR negative results are consolidated in the SR notes.

- **MKS / Kusuki catalogue hunt, 2026-11-16** (web, no DB writes; for unlinked 1979-87 Miyata pedals, bars and stems). No period MKS edition other than held Edition 11 (source 340) and no Kusuki catalogue of any year found. English, Japanese (三ヶ島 / 楠木 / クスキ) and VeloBase searches return only the current MKS 2024 (59th edition) catalogue and shop listings. Dead ends: rabbits301.com 2025-01-13 "三ケ島製ペダルカタログの検証" (modern folding-pedal review, no catalogue); VeloBase Palo Alto 1984 shop catalogue (text layer gives only "SR Laprade" posts, no MKS / SR codes / Kusuki). Lead: corsa2003.livedoor.blog 1012736 says Kusuki bars appear in Cycle Sports "オールカタログ 76/77", which confirms those annual all-catalogues cover Kusuki (and MKS / SR); the 1983-88 issues are the single best target (paid, Yahoo Auctions Japan / Mercari).

- **H.L. handlebar source follow-up, 2026-11-20:** visually checked the previously identified [Rivendell summer 1998 catalogue](https://notfine.com/rivreader/Catalogs/Rivendell%20Catalog%201998%20No%204%20Summer.pdf), PDF p.30 / printed p.28. Its Priest bar is explicitly made by Hsin Lung in Taiwan, 54cm wide, 360g, with a 25.4mm clamp; the seller describes its earlier Bridgestone XO-3 use. It gives no maker code or crosswalk to the 1989 Bianchi bars. Existing **2817 Cinelli Priest** is a separate maker attribution; same retail name does not establish identity or warrant a merge. The [May 1994 Bridgestone BOBCat](https://notfine.com/rivreader/BOB-Gazette/BOB%20Gazette%206.pdf) separately offers a Nitto Dirt Drop and a Hsin Lung Moustache; do not transfer the Nitto maker to the Bianchi H.L. Dirt Drop. Live specs **18673/18694** name H.L. Dirtdrop and remain unlinked; **18652** explicitly names Nitto and links to 8607. Bianchi **18569/18590/18611/18632** name H.L. MTB-110 and remain unlinked. No maker code or construction crosswalk was found for these exact fitments. No DB changes. Reopen those identities for a coded maker sheet or original fitment/specimen that distinguishes H.L. from Nitto/SR.

- **Handlebar catalogue hunt, 2026-11-13** (web, no DB writes; European and Taiwanese / Japanese targets from the Handlebars section). No maker catalogue found for ITM (any year), H.L. / Hsin Lung, Kusuki, Kalloy, SR 1989-92, or 3ttt / Cinelli 1985-94. Scratch copies under the session scratchpad (`hunt-bars-eu/`, `hunt-bars-asia/`); not kept.
  - **New multi-brand source: Brügelmann (Frankfurt) mail-order catalogues.** Retailer listings, not maker catalogues. **Ingested 2026-11-14:** 1972-1982, 1985 and 1988 (data_source 388-400; see `cross-catalog-notes.md`). No ITM, H.L. or Kusuki in any of them; added 3ttt Coppi / Motta, Pivo Professional / Standard bars, Almarc leather-covered bar, 3ttt Campione / Elegance stems. Open: full 1986-87 and 1989-92 editions; see the [2026-11-19 source hunt](#brügelmann-missing-editions--2026-11-19-source-hunt) for the 1990 archive lead and 1992 partial page. [Cobra saddle brand review and six additions applied and validated, 2026-11-19](known-catalogs/cross-catalog-notes.md#cobra-saddle-brand-and-versions--2026-11-19-applied). [Titan/Bleu SSC review, 2026-11-19](known-catalogs/mavic.md#brügelmann-titan-and-bleu-ssc--2026-11-19-applied): blue 8153 now starts in 1977, applied and validated; the grey offering needs a coded/specimen crosswalk. [Hutchinson Krono 9267/6810 date/source corrections applied and validated 2026-11-19](known-catalogs/cross-catalog-notes.md#hutchinson-krono-attribution--19791981-versus-1985-read-only-review-2026-11-19).
    - **1972-82:** PDFs at https://www.rennrad-geschichten.de/google81f6dbe480740ded-html/alte-kataloge/br%C3%BCgelmann/ (`/app/download/...pdf` 302 to jimcontent CDN, `curl -L`); 84-164 pp, ~2352x3487, sharp. Year printed on the cover for 1975 and 1979 only; other years from the site's file names. 1975 scan is upside down; 1981 / 1982 PDFs give xref warnings but render. Bar pages: 1975 p.22 / 1976 "PIVO PROFI-Rennbügel mit langer Manschette", 25 clamp (best match for the 1975 Motobecane "Pivo Professional"), plus T.T.T. Anquetil / Merckx / Coppi / Motta / Superleggero and Cinelli Giro / Merckx / Poulidor / Pista / Sprint, all 26; 1979 p.24 / 1980 p.25 generic French "Pivo - Guid - Philippe o.ä." 25 / 420 and a "Profi" version; **1981 p.24 "ALMARC" box: T.T.T. Merckx bar on REKORD-78 stem, LEDERUMNÄHT** (leather-sewn), 90-130 mm stems, 99.90 DM (dates the 1986 Cinelli "Almarc leather covered" style to 1981); 1982 p.25 "Pivo, Philippe, Guid, Belleri oder ähnlich" (only Belleri mention, generic), leather Merckx bar for TTT "2000" stem, TTT Aero "NEU!", Superleggera 400 / 420 / 440. 1977 and 1978 downloaded but unread. No ITM in 1975-82 pages read; no Franco Belge.
    - **1985 (cover "AUSGABE 1985") and 1988 (uploader's label):** Dropbox folder https://www.dropbox.com/sh/x646ycsiuna0k8l/AADpyJvsSwygU-eMF94Zv29Na?dl=1 (231 MB zip, 20 section PDFs, 150 ppi spreads ~2450x1750), linked from rennrad-news thread 99574 p.5 #92 (the #82 link is dead). 1985 p.81: **3ttt "MOD. COMPETIZIONE" Merckx bend 400-440, 26 clamp** (bears on the 1987 / 1991-92 Bianchi Competizione cells), Superleggera 250 g, TdF 405 / 415, leather bar for TTT 2000, Aerodinamica, Cinelli Poulidor / Merckx / track. 1988 pp.119-121: 3ttt Merckx 370-460 with dimension box (D158 R118 X65 Y52, 26 clamp, 120 mm sleeve), 3ttt leather bar with Typ 2000 stem, "Cinelli VIP-Garnitur" (Strada-Extra stem, leather-sewn Merckx bar, 269 DM; nearest to Almarc for 1986-88, name not printed). Only bar pages read. Later years (1986-87, 1989-92) are where an ITM listing would most likely appear; no complete target-year scan was recovered in the 2026-11-19 hunt; the 1990 archive lead and partial 1992 page are recorded below.
  - **Bar fitment evidence (dated bike catalogues, not maker specs; script-fetchable):**
    - Koga-Miyata 1986 (https://bikalog.org/api/view/Koga%20Miyata/1986/koga-1986.pdf): p.16 Adventure "SR, MTB-204" bar, SR MTS-120 stem; p.19 "Kusuki, model BMT-3-26" bar and "Kusuki, model Rockey-2" stem. Both pages have since been visually checked in the manufacturer-hosted copy, above.
    - Trek 1985 All-Terrain (`/api/view/Trek/1985/85All-Terrain.pdf` p.4, "© 1985"): SR MTB-301, MTB-100 Cro-Moly, MTB-304 alloy, MTS-110 stem. Trek 1984: MTB-100 / MTS-100; Trek 1983: MTB 200. Trek 1987 (`trek-1987.pdf` pp.13-14): SR MTB-209 alloy, "SR New MTB-210 25.4 x 650mm", FX-200 stem.
    - Fuji (ebykr transcriptions, not checked against scans): 1988 Edition No. 18 "MTB 110 AL tapered alloy" (Sundance / Suncrest) and "Kusuki WPB alloy" (Tiara), Kusuki Win stems; 1989 "MTB 110 bulge type" (Suncrest / Cadenza), Sakae CMB 200 / 300 modolo type; 1991 H.L. Competition / Sport bulge tapered (no codes). Maker not printed for MTB-110, but the codes match the Bianchi "MTB-110" / "MTB Bulge" cells.
    - Kuwahara 1990 / 1991 (bikalog): WIN Rocky-7 / 7S / 78 stems; 1991 SR MTB-427 titanium 560 mm, FMB-240DM. Claud Butler 1991 Kalloy SP240 / SP242; Kona 1991-92 SP-242 / SP-243 (no SP-248 anywhere). Nishiki 1987 / Proflex 1991 / Puch 1988 name Hsin Lung / HL bars and stems without codes.
  - **Still not found anywhere:** H.L. DR-8 / DR-9 / Dirtdrop / semi-rise / HS-P; SR MTB-220 / 224 / 227, CTB, CTR, CTSD; Kusuki KR-LB / SMC-F; ITM Mondial / Krono / Italia aero; 3ttt special mod. Colnago; Franco Italia; ATAX CTA randonneur; CMC-709 / MS-710. A real H.L. catalogue probably needs an offline Taipei Cycle Show guide or Taiwan Bicycle Exporters' Guide.
  - **Dead ends, do not re-check:** SR Catalog #19 on velo-pages Wayback (only 150 px thumbnails; full-size item pages 404); velo-pages albums (no ITM or Cinelli; 3ttt only 1973-78 and 1986; ATAX only a 1985 seatpost flyer); labibleduvelocataloguescinelli "CINELLI 1992" (= held c. 1994 source 378, the blog dates it 1992), "1988" and "LASER" (magazine items); labibleduvelocatalogues3ttt (logo only); labibleduvelo subdomains itm / 3t / philippe / atax / guidons / milremo / pivo / peugeot / colnago (404); retrobike Wayback index (no ITM / Cinelli / 3ttt beyond held), thread 404238 (= Mathi c. 1991), 1985 Overburys flyer; itm.it Wayback (2001+ only, no Mondial / Krono); mtbtimeline (no H.L. / Kusuki / Kalloy pages); bmxmuseum reference search and /catalogs (404); HL Corp site (history from 1991, empty downloads); archive.org (Hsin Lung patents only); velopedia.online; mtbr Power Bulge thread (paywalled; points at the held 1993 SunTour p.17); Japanese / Chinese searches (栄輪業, サカエ, クスキ, 信隆 型錄). Poor OCR, read by eye if needed: bikalog Trek 1988-90, GT 1990-93, Diamondback 1991 spec tables. Not reached: bici-epoca and other Italian forums, tonton-velo, velovintageagogo, steelvintage, Colnago archives (retrobike archive 866, 1992 Colnago), bikalog Bianchi year pages.

- **Brake catalogue hunt, 2026-11-07** (no DB writes during that hunt): then-named gaps included Dia-Compe 984 / 984D (plain 984 subsequently resolved by source448; both984D links applied2026-11-21 using source447 p.18), Modolo Quattro (3, 1989-91 Bianchi) / Start (1, 1987), CLB GL 47-60 (2, 1989 Peugeot) / Competition-aerodynamic (1982-84), Altenburger S3 / 53 S3 (3, 1987-89 Peugeot), Lee Chi (5, 1988-89 Peugeot), Chang Star (3), Polygon AF-500 and SunTour Alpha-5000 (1 each). Shimano reach choices and mixed front/rear cells remain identification/schema questions.

  - **CLB catalogue listed as 1980, partial original photos**: https://www.ebay.com/itm/305827471354. Initially inspected only the contents/legal page and Competition 46.57 page. **Superseded by the six-photo review on 2026-11-19 above**, which also reads the GL exploded page. [Current inventory, direct image URLs and dating/identity limits](known-catalogs/clb.md#catalogue-photo-review--ebay-305827471354-2026-11-19-read-only). No full catalogue acquired.
  - **Dia-Compe 1990 MTB brochure, ©1989 — applied source 448**: https://www.ebay.com/itm/800322888787, seller title "Vintage NOS 1989/90 Dia-Compe Mountain Bike Brake Brochure!". Direct US/UK/indexed listing requests and Yomla mirror returned 403; web opens failed. **User subsequently supplied five original photos on 2026-11-17:** cover, back panel and overlapping interior views. Back explicitly says “For 1990” and ©1989. Read: 286 / 986 X-1, 984, XCExpert, XCMaster, XCT and part of the Short Stop panel; [applied inventory, validation and restoration data](known-catalogs/dia-compe.md#mtb-brochure--ebay-800322888787-photo-inventory-reviewed-2026-11-17). User approved six new components, four enrichments and one exact 1989 Bianchi Axis 984 link; applied and validated with no unintended mapping changes. This supersedes the earlier unrecovered/seller-dated status. The Short Stop captions were resolved from the original photo and source 447 p. 18 on 2026-11-21. [Caption reconciliation](known-catalogs/dia-compe.md#short-stop-caption-follow-up--2026-11-21). This brochure does not print984D; both D-suffix specs were subsequently linked to distinct12226 using source447 p.18, applied2026-11-21. BL-08 / 250S were resolved independently by source447 (March1989 Product Guide).
  - **Modolo 1988 page checked**: https://labibleduvelocataloguesmodolo.blogspot.com/p/modolo-1988.html is one magazine photo/caption of a Hydromax hydraulic brake (`/tmp/modolo-1988-scan.jpg`), not a full catalogue and no Quattro / Start evidence. Existing 1990 catalogue and c. 1979 leaflet remain the useful held sources. No usable period catalogue found this pass for Altenburger S3, Lee Chi cantilevers, Chang Star 500, Polygon AF-500 or Alpha-5000 brakes.
  - **Held-source review completed 2026-11-12**: Dia-Compe DC400N / QS400N are explicitly separate models in Products 1986 printed p.4 (source 209); two exact rows and two links loaded on user approval (see [Dia-Compe notes](known-catalogs/dia-compe.md)). Universal 130 / 131 are both front options, so the Bianchi wording still needs identification. See "Open: held-source follow-ups" below; no new catalogue hunt is needed to establish these model specifications.

- **Priority list for link coverage (2026-11-01)**. Ranked by unlinked specs that name a model (brand-only and size / finish text excluded). Counts are specs, not distinct values:
  1. **Maillard / Sachs-Maillard 1982-89** (~240 in the earlier count): **CXC pedal source recovered 2026-11-13**, and loaded on user approval: 70 exact links (see [Maillard notes](known-catalogs/maillard.md)). Two readable brochure scans survive in [Velo Vintage à Gogo t12976, post 12](https://www.velovintageagogo.com/t12976-pedales-maillard-cxc); the Velo-Pages album is no longer required to establish CXC 500/550/600/650/700/700 D specifications. The hub and freewheel gaps remain: Atom / 700 / Normandy dural hubs and 700 Pro / SH freewheels, almost all 1982-89 Peugeot. Peugeot spares binder, Gazettes and Tonton Vélo eliminated 2026-11-12 (see below); retrobike 459549 checked 2026-11-15 (it only repeats CXC brochure p.2, already held).
  2. **Solida and Nervar cranks 1982-89** (~70): Solida 5270A / 5271 / 52D / 520, Nervar 5570 (2020 / 3020 done 2026-11-12), Peugeot and Falcon. A French crankset catalogue or a Peugeot spares list would settle most of them. **Hunt 2026-11-15, nothing found** (web, no DB writes). Live unlinked count: ~66 Solida / Nervar Crankset specs, of which ~26 name a model (Solida 5271 x7, 5270A x5, 5371 / S 371 x3, 52D x3, 520 x2, 5470, 100, 101 (1986 Falcon), 2000 fibreglass; Nervar 5570 x2); the rest are generic material / tooth text, and the DB has no numbered Solida rows (only 1850-1854 generic). Searches for Solida 5270 / 5271 / 5371 / 52D and Nervar 5570 return only retail listings and forum guesses (bikeforums: 5271 = the double, triple code unknown; Velo Collective: Gitane used a Solida 5170). No labibleduvelo Solida or Nervar blog (404). Solida was reportedly taken over by Stronglight, but the Stronglight catalogues have no Solida pages: n° 22 / 25 / 26 / 27 and the Sept 1986 catalogue (source 413, ingested 2026-11-15; see stronglight.md) all held. Remaining bet: a Peugeot dealer spares list (pièces détachées) from 1982-89, or a Solida leaflet.
  3. **Shimano general catalogues 1979-80, 1983 and 1985** (~175 specs, mixed): 600 / 600 AX, 'Z' series, UG chains, AL 11 / SIS freewheels on 1981-87 Raleigh, Kalkhoff and Peugeot. Also clears the BB gaps below. Searched 2026-11-01, no full-line 1983 or 1985 catalogue online: disraeligears 1980s index (only the Oct 1983 600 EX and Jan 1985 Dura-Ace brochures, plus instruction manuals and Shimano World 8/4), labibleduvelo Shimano blog (1981 / 1982 / 1985 (one image) / 1986 only; 1981 already used), VeloBase (1982 zip, 1983 3-speed hub PDF, velofilie 1984 dealer catalogue, probably our June 1984 copy), equusbicycle, oldschoolracing.ch and mombat (spec timelines, no scans); bikeforums' catalogue list thread 403s to bots. disraeligears "Shimano Technical Information - Deore XT" (Dec 1983) read 2026-11-01, data_source 344, descriptions only. The June 1984 dealer catalogue already spans the 1983-85 groups, so the remaining Shimano gaps are mostly ambiguous spec text, not a missing source.
  4. **Atax / Philippe / CTA stems, bars and posts 1977-88** (~60 with Peugeot-Atax): mostly unnamed models ("Atax, light alloy, Allen clamp"), so a catalogue only helps if the Peugeot spec text can be matched to a model by its bolt / clamp. Low yield per page.
  5. **Rigida rims 1978-89** (~30): 1320, Chrolux, Jade, Saphir.
  6. **Viscount saddles 1984-90** (~25): 2285, 2296, Terra / MTB anatomic (Bianchi, Raleigh, Falcon, Peugeot).
  7. **Lyotard 1977-89** (~20): 136, 45 CA, 77R, 90. 77R sourced and linked 2026-11-12; 90 still unsourced.
  8. Smaller: Ofmega 1981-90 (~30: Premier, Super Corsa MC-130, Nuovo Mondial, Gran Premio pedals), Kusuki bars / stems 1985-89 (~17), Vittoria / Panaracer tyres 1982-93 (~32), Gipiemme 1978-90 (~19), Regina chains (~14), Brooks 1970s (B15, CR3: 7).
  - Not worth a catalogue: Raleigh house parts (~190: Maes / Italienne bars, Raleigh/SR cranks, house tyres; same policy question as the no-house-brand-tyre rows decision); 3ttt Colnago "special" / "pantographed" text (~70); Simplex, Sedis, Mavic, Campagnolo, CLB brand-only text.

- **Peugeot spares list / French forum hunt, 2026-11-12** (web, no DB writes):
  - **bikeboompeugeot Master Catalogs**: the newest is the 1974 "Pièces Détachées Bicyclettes" binder with loose-page Editions 2-6; the latest models are PY10C / PY10CP, and the Tonton Vélo thread that supplied the tables (t=3451) is titled "Catalogue pièces 1974 > 1978". Model pages have part-number callouts and a one-line fitment caption naming makers only ("moyeux Maillard, pédales Maillard", "direction Stronglight"), no models. Nothing for the 1982-89 Maillard / Solida / Nervar or 1977-84 Lightrace gaps; do not re-check. **Peugeot Gazettes** on bikeboompeugeot are 1938 / 1939 / 1955 / 1956 only; dead lead.
  - **Tonton Vélo is scriptable** (plain curl with a browser UA works; earlier notes assumed otherwise). Crawled all 2027 topic titles of "Catalogues, publicités et documents anciens" (f=8). Gap-brand hits: MAILLARD 1978 catalogue (t=7509, posted Dec 2011 by Ti Claude: 31 scans Scan10004-10034 plus the Le Cycle no. 58 freewheel advert already held as source 50; checked 2026-11-12, it is the same M. Maillard, Incheville cycle-fittings catalogue as held source 49 and the likely origin of its "1978" identification; no 1980s content, do not re-check. Only unused detail: Maillard 700 hub refs 2291.01 / 2098.01 front, 2099.01 / .03 / .04 and 2292.01 / .03 / .04 rear (5-speed 122/34, 5/6-speed 122/36, PRO 126/36), added to rows 3393 / 3394 the same day), MAILLARD 1980 Helicomatic dépliant (t=12672), Stronglight 1982 (t=1617, = held n° 26), Simplex 1981 / Huret 1980 (held equivalents), "Manivelles SOLIDA" (t=53140: a c. 1940-50 postcard, useless), LYOTARD 1981 pedal advert (t=6468) and LYOTARD "1977" catalogue (t=605). No Maillard CXC / Sachs-Maillard, Nervar, Atax, Rigida, Viscount or Lightrace catalogue. Forum keyword search ORs terms and returns bike threads; not useful.
  - **Lyotard catalogue, Tonton Vélo t=605** (`download/file.php?id=143859`, 4 pp PDF, German / English export edition, dated "1977" by the poster; printer mark "IQ (77) 30.06.15", (77) is likely the Loire phone prefix, not a year). It lists REF. 77 R, 136 R, 5 R, 25 R, 25 A, 99 R, 460 A, 36 / 36 RCM, 3 R / RB / RN, 66 R, 88 R, 75 R, 82 (340 g), 65 / 65 N (367 g, 90 mm), 23 piste, 45 CA / 45 CAN (309 g, 88 mm), 79 (280 g, 88 mm), PL 200 (280 g), 460 D (324 g, 91 mm) and 460 D BMX (black / red / gold / blue), all 9/16" and 14 x 1.25. The BMX range argues for c. 1980-82 rather than 1977; the 1981 French advert (t=6468, file id 38687) repeats the 460 D / 23 / 79 / 65 specs and weights word for word. **Applied 2026-11-12** (see [Lyotard notes](known-catalogs/lyotard.md)): data_source 380, new row 10979 Lyotard 77R, 3 links. Optional follow-ups: rows for 25R / 25A / 3R / 66R / 75R / 88R / 77RN / 45 CAN / 65 N / PL 200 / 460 D BMX (no specs name them; PL 200 vs 3823 "LA PL 2000" unresolved); years for undated 3817 5R / 3822 99 / 3800 MB 23TF. The 1977 Peugeot "45 CA or Atom 600" either/or stays unlinked. Lyotard 90 (12407, 1984) is not in this catalogue.

- **Velo Vintage à Gogo probe, 2026-11-12** (web, no DB writes). velovintageagogo.com (Forumactif) is scriptable with plain curl; topic titles crawled for "Vieux papelards" (f28, 387 topics) and "Matos vintage" (f22, 681). Images are on i.servimg.com (send a velovintageagogo referer).
  - **Ingested 2026-11-12 (data_source 381, see [Motobécane notes](known-catalogs/motobecane.md)): Motobécane dealer spares catalogue, "séries courses", May 1985** (t26128 "extrait catalogue officiel MOTOBECANE Agent séries courses mai 1985", poster MAFAC 2000; 40 scans `https://i.servimg.com/u/f70/20/23/69/69/<id>.jpg`, ids 20231584-20231631 with gaps; a few look duplicated; pp. 28-29 also posted alone in t26131 / t26132). Contents page lists Pédalier acier p.10, **Pédalier NERVAR 2010-2011 p.11, NERVAR 2020-3020 p.14** (exploded views, "ensemble 3020 Lg 170 BSC 42x52", dural chainring tables 46-52T, 170 mm 9/16" and 14 x 1.25 cranks); stems **Atax ASC 75 / 90 / 105, PSC 90** and **CTA 90 / 110** dural Ø25 (with bike-model fitment grid); Maillard 700 PF hubs, Atom Sport hub, Hélicomatic Sport 36T hub; **Maillard 700 Helicomatic (SHA-SHF sprockets) and 700 Compact (MS/MT/MB/MR/MA sprockets, French 34.7 x 1 or BSC body) 6/7-speed freewheels**; Rigida 13/20 rim, Arc-en-ciel tubular rim; Huret Rider / Rival, Simplex SX 610/SP; LAM / Weinmann levers, Weinmann 405 brakes; "Aéro" / "RS Aéro" saddles; Hutchinson / Michelin Elan / Wolber Strada tyres; Sedisport chain; pedals p.16. Dated 1985 evidence for the Nervar 2020 / 3020 gap (~12 Peugeot specs), Atax stems, Maillard 700 Compact (2112 / 2124 end 1982) and Helicomatic. **Remaining:** the non-illustrated 1983-87 editions MAFAC 2000 says he has (not posted); Thun Beta II crankset and Bardon / Thun headsets not added (no brand rows, no specs). The same poster says he has the non-illustrated 1983-87 editions; also t6476 Motobécane spares "Vélos-Cross" 1982 (13 servimg images, f37/16/33/76/87/motobe*.jpg).
  - **Shop price lists (corroboration only)**, t12990 from Miroir du Cyclisme: La Roue d'Or 1982 (MdC no. 326: Ofmega Compétition crankset, Gipiemme Cronos Aéro, Ofmega Sintési pedals, CLB Professionnel, Galli Critérium) and Barelli, Croix, April 1984 (**Spidel CXC D pedals 275 F**, a dated 1984 attestation for the CXC range; Stronglight 106 / 107, Modolo Speedy / Equip noirs, Huret Jubilee / Duopar / Success, Wolber / Barum / Hutchinson tubulars).
  - Checked, nothing usable: t29770 (just a link to velo-pages), t1065 (Tange tubing chart copied from equusbicycle), t10111 (Nervar triple discussion, photos only), t21465 (Lyotard dating chat). The former unopened/missing-image status for t12991 and t29374/t29375 is superseded by the Cologne recovery/application and full tariff review above. t26131 / 26132 are a subset of t26128. No Maillard CXC / Sachs-Maillard or Solida catalogue found.
  - **t946 "catalogue PEUGEOT 1984" checked 2026-11-13**: 21 servimg scans (800 px, `https://i.servimg.com/u/f81/17/89/24/41/<name>.jpg`: catalo10, pub_ca10, py10fc10, page_310 ... page_211, dernie10; posted May 2013 by caskaboulon). It is the same French "A la rencontre de la liberté" 1984 catalogue as held data_source 257 (cover identical; p. 23 racing recap table matches row for row), at lower resolution than the labibleduvelo copy. Nothing new; do not re-check. (Tonton Vélo has no topic 946; the "t946" lead was always Velo Vintage à Gogo.)

- **velo-pages.com** (Gallery2 photo site) was 500ing site-wide on 2026-10-17, so only the Wayback copy is usable; method: CDX-search the domain for archived images over ~15 KB, cluster by `g2_itemId`, resolve the title from the nearest archived HTML page. Fiamme 1985 is processed (source 383; see fiamme.md). **The 2026-11-17 recovery above supersedes the former unread manufacturer-cluster list:** it records recovered SunTour, Detto Pietro, Shimano EX, Stronglight, Simplex, Barelli and OMAS material, the fully read EX sheets and the Sedis thumbnail limit. Falcon Merckx brochure 1973 (album 27333) is loaded as source 445, nine bikes; see the bike Falcon notes for evidence and validation. The 1974 sales-literature album 27335 is an ordinary Model 76 press sheet already covered by the Falcon load. Bottecchia album 27995 recovered and loaded as source 446: printed US edition III, September 1972 (archive attribution 1973); see the bike Bottecchia notes. Original Plastic Bike 1973 (~27603-27639) remains unread; user declined an active task. Magazine features and restoration or for-sale photo sets are corroboration only, not manufacturer catalogue evidence. Modolo 1979 and 1983 brochures and the 1977 Lyotard album remain thumbnail-only in the earlier checks.

- **VeloBase catalogue archive** (velobase.com/Pages/Resources/CatalogScans.aspx, `DownloadFile.aspx?Path=...`): remaining unused items are the Stronglight no. 24 (1978), no. 27 (1984) and 1958 catalogues (no download link on VeloBase, only velo-pages / Wayback), the "MAFAC 1970's Catalog" PDF (checked: it is the c. 1976 ebykr catalogue, nothing new).

- **"1984 SR Bicycle manual.pdf"** (radiolabworks.com/bikes/catalogs/, linked from the VeloBase catalogue page): checked 2026-10-30, not a Sakae Ringyo parts catalogue. It is the owner's manual of the Windsor Enterprises (National City, CA) "SR" 12-speed and motocross bicycles: assembly, adjustment, torque and gear chart, no part numbers or component specs (Tange-marked seat clamp and wrench only as illustrations). Nothing for the SR / Sakae 1983-87 seatpost and stem gap; do not re-check.
- **Reminiscence Part 33 "Tange industries in 1986"** (http://cyclespeugeot.web.fc2.com/reminiscence/tange86.html, 17 spreads `../catalog/tange86/tange8601-17.jpg`, 720 px): checked 2026-11-16, a frame-components catalogue like the 1988 one. The contents list tubing, frame order systems, lugs, fork crowns, forks, frame fittings and MTB frame components, with no headsets, so nothing for TH-305 / TH-108. Do not re-check. The same index (`reminiscencebyenglish.html`) has no Ariake, Kashimax, Kusuki or MKS catalogue; its component items not referenced in our notes are SunTour 1990 / 1991 / 1992 and Fukaya 1980 (Sansin 1981 `sanshin81` is already source 233, via the cyclotourist mirror). **FET Kyokuto 1985 / 1987** (`kyokuto85`, 19 images, "Cycle Best Goods Master Catalogue Vol. 3", prices as of 1 April 1985; `fet_kyokuto_119`, 42 images `../catalog/fet_kyokuto_119/01-42.jpg`, Vol. 4, owner says 1987) were read 2026-11-16. Despite the name they are **importer** catalogues (Campagnolo, Cinelli, De Rosa, Vittoria), not KKT / Kyokuto pedals, with no KKT product at all; so KKT RT-E1 (x10, 1979-82 Miyata), RMX and TP Alloy stay open. Their pedals are Campagnolo C-Record / SR / SL / R / Victory / Triomphe with part numbers and yen prices only. Do not re-read for KKT.
- **"Tange_1988.pdf"** (VeloBase, 40 pp): checked 2026-10-30, it is the Tange Frame Components System catalogue (frame tubing sets, lugs, dropouts, crowns, Fusion / Unicrown forks, brazed frame fittings), printed 1988. Contents run to Frame Fitting (p. 35) with no headsets, stems or seatposts, so nothing for the TH-305 / TH-108 / MX 600M / Levin headset gap; do not re-check.

- **Palo Alto status checked 2026-11-17:** the 1976, 1978–79, 1979–80, 1981/82 and c.1983–84 catalogues are already ingested as sources 245/292/293/248/294. Subsequent [identity work](known-catalogs/cross-catalog-notes.md#palo-alto-identity-review--applied-and-validated-2026-11-17) resolves the chain crosswalk, Cyclone II levers and named clinchers; remaining work concerns splined Oro bodies and earlier unnamed clinchers. Maxy II is the separate Bikecology second-source gap, not material found in the 1978–79 Palo Alto pass. Do not repeat a broad catalogue ingestion or a logged source hunt without new evidence.
- **Source-gap sweep 2026-10-30** (no new loads): equusbicycle "Misc. Tange" is tubing and fork sheets only (no headsets, so TH-305 / TH-108 / MX 600M / Levin stay open); web searches for Tange headsets, an SR 1983-87 catalogue and a Shimano 1983 / 1985 dealer catalogue found nothing. The VeloBase catalogue page also lists velo-pages items (Wayback only): OMAS catalog (1978) for the OMAS sealed hubs, Fiamme Catalog 1985, Nisi flyer (1980), Modolo brochure (1979), Sedis catalog (1971). The then-open Palo Alto chain-name question is superseded by the 2026-11-17 construction review above: Record Oro is drilled gold 50 Record 1381. Weight comparisons alone were inconclusive and are not the identity basis.
- **Fiamme catalog (1985), velo-pages album 1398** (2026-10-30): the Wayback copy of the album page lists 20 items (cover plus pages 01-19); the page items are 1400 1405 1408 1411 1414 1417 1420 1423 1426 1429 1432 1435 1438 1441 1444 1447 1450 1453 1456 1459; the album listing links their THUMBNAIL items (page + 1: 1401 1406 ...) and the page view loads the display image (page + 2: 1402 1407 1410 1413 1416 1419 1422 1425 1428 1431 1434 1437 1440 1443 1446 1449 1452 1455 1458 1461). 2026-10-30: the Archive went "Temporarily Offline" twice, and a clean CDX query for 1402 returned no captures (these albums are often thumbnails-only: first run asked for the thumbnail ids and found nothing larger). Re-try `scripts/velo-pages-wayback.sh <out-dir> 1402 1407 ...` when it is stable and expect that nothing may be recoverable when it is back (it checks for the offline page and 429s, spaces and retries, and keeps only real JPEGs); then read the pages and reconcile with the Fiamme rims (4992-5006, 9191 etc.) and the Super Champion clinchers. **Recovered 2026-11-13: 19 of 20 display images, 449 x 640, Dec 2010 / May 2011 captures** (all but 1407, page 2, which has no capture). The earlier empty results were the script's exact-URL prefix query missing the archived `&g2_serialNumber=2` parameter, fixed the same day. Spec boxes are legible at that size (p. 8: 01 Ergal 280 g, 04 Ergal Iride 360 g, 632 mm, holes, eyelets, use). **Ingested 2026-11-13** (data_source 383): 14 rows updated, 3 added (Prestige, Explorer, 85 Sport), 4995 retitled Progetto Corse; see component `known-catalogs/fiamme.md`. Other albums on the VeloBase catalogue page: OMAS catalog (1978) item 12973, Modolo Brochure (1979) item 5745, Nisi advertising flyer (1980) item 83, Sedis catalog (1971), Regina catalog (1978).
- **Maillard 1980s hunt (2026-10-30), nothing found**: target is 71 unlinked 1980-87 (mostly Peugeot) specs: CX 500 / 550 / 650 / 700 pedals x40, Atom 500 RA and Normandy dural hubs x21, 700 Pro / SH freewheels x8 (DB Maillard sources stop at the 1978 fittings, c. 1982 freewheel and 1979 R. J. Chicken catalogues). Checked with no Maillard catalogue: disraeligears 1970s / 1980s / 1990s document indexes (derailleur-only site), the labibleduvelo brand blogs (Benotto, Campagnolo, Colnago, Modolo, Regina, Brooks, Peugeot, ... and "divers": revues 1976-82, prix 1984; no Maillard / Sachs-Maillard blog), bikeboompeugeot Parts & Accessories (1963 / 1967 only) and Tarifs (bike price lists), the VeloBase catalogue list, and web searches (only eBay / shop listings: CXC 650 is 354-375 g, 9/16"). Not yet tried: French forums (tontonvelo, velo-vintage), retropeugeot, Peugeot "Gazettes" on bikeboompeugeot, and a Sachs-Maillard 1985-87 freewheel / hub leaflet. mombat.org (VeloBase's SunTour MTB link) is now behind a bot wall.
- **Source-gap sweep 2026-11-01** (web, no loads; for the 2026-11-01 link pass "No row" list): nothing period found for Simplex SX 620 rear (the SX 640 turned up later the same day: disraeligears specimen page `simplex_640_1st_style` and its Cycling 21 Nov 1985 article, data_source 341), Nervar 2020 / 3020 (~12, 1984-89 Peugeot), Solida 52D, SR CRH-310 hubs (5, 1986 Raleigh; SR 1983-87 gap), MKS AR-3 (6, 1987-89 Raleigh), Strong NS-3 (3, 1990 Bianchi), Vredestein Racer II (4, 1988 Raleigh). Searched French forums (tontonvelo, velovintageagogo), bikeforums, retrobike, VeloBase, Japanese-language searches. Corroboration only: Flickr user "stronglight" (1980s Peugeot part photos with spec captions: "Nervar 2020" 122 BCD, "Solida 2070" on a 1986 P4); bikalog.org Raleigh 1984 Racers PDF prints "Vredestein Racer High Pressure"; pedalpedlar sells NOS "Vredestein Racer Mk 3". Not yet tried: Google Books snippets of 1986-88 French magazine price lists (Le Cycle, Vélo Magazine), retropeugeot, Peugeot "Gazettes", Wayback mks-pedal.co.jp, Yahoo Auctions Japan for 三ヶ島 カタログ, retrobike Shimano 1993 gallery.
- **Source-gap sweep 2026-11-02** (web, no loads; for the 2026-11-02 tyre / bar / rim / saddle / stem / seatpost passes): SR findings superseded by the [2026-11-15 SR review](known-catalogs/sakae-ringyo.md#mid-1980s-source-gap-review--2026-11-15-read-only). No period catalogue found for H.L. DR-8 / DR-9 bars (a retrobike dirt-drop thread says the 1988 Bianchi Axis used a Nitto Dirtdrop), Kalloy SP-248 / SP-251 (current listings only; SP-248 is the single-bolt "Uno"), Ukai 20A / LA-14 (forum guesses; Ukai left US parts distribution from autumn 1987). mtbtimeline.com/wiki/sr/start checked 2026-11-06 (loads now): it is SR Bicycles of San Diego, a 1983-85 bike importer "not related to" Sakae Ringyo, with bike photos only; the wiki's search has nothing for MTS-131, AEROX, CPS or Kusuki (MTE-300 / Sakae only in passing on bike pages: MTE-100 post, MTS-100 slingshot). Do not re-check.

- **Maillard CX pedals (2026-11-01 hunt)**: one lead, velo-pages album 30117 "L'accélération CXC" pedal brochure (velo-pages dates it 1983; 4 pp, 1687 x 1200): cover 30120, pp. 30124 / 30127 / 30130; p. 3 (30127) shows four pedals with captions, likely the CXC 500 / 550 / 650 / 700 range. Automated fetches are blocked (406 / 500) and Wayback has thumbnails only: download in a browser (`main.php?g2_view=core.DownloadItem&g2_itemId=30127`, also 30124 / 30130). Period listings say "CXC 550 / 650 / 700" (the Peugeot "CX" is the same range); CXC 550 aero 379 g without clips (bicyclist.cc). Retrobike thread 459549 "Maillard / Spidel 700D CXC" is a dead lead: its image is CXC brochure p.2 (650 / 700 / 700 D), already held as source 382 (checked 2026-11-15; do not re-check). Unchecked: velopedia.online 1986 German Peugeot brochure (Document/Show/1531, now 404). Nothing found for a 1985-88 Sachs-Maillard catalogue, "palette" versions, Atom 500 RA, 650 alloy or 700 SS.
- **Maillard / Sachs-Maillard / Spidel hunt, 2026-11-15** (web, no DB writes): still no 1983-89 Maillard or Sachs-Maillard hub / freewheel catalogue. Already held or checked: disraeligears Sachs-Huret documents index (its only 1985-89 items are the April 1986 Sachs Kettenschaltungen flyer, held per huret.md, and Ricci '89, read per galli.md); the borgercompagnie "Maillard 1982 freewheel" PDF (= held c. 1982 Freewheels catalogue; site now returns HTTP 500). German "Sachs Gesamtkatalog 1987/88" and French "Sachs-Maillard catalogue moyeux / roues libres" searches return only retailer listings. **New corroboration, Tonton Vélo t=10923 "SPIDEL"** (`download/file.php?id=71574`, 1700 x 1208, undated Spidel 700 group box with captions; `id=74807`, Le Cycle no. 119, early 1986, p.35 "Un mariage réussi"): the 700 group box lists Maillard-made **Spidel 700 PJ hubs 36T 6V 34.7 or Hélicomatic**, **Spidel 700 RA pedals**, **Spidel 700 steel freewheel 6V 13/18, 34.7 or Hélicomatic**, Spidel type 106 crankset 42 x 52 L170 with axle 65, Spidel A9 headset, C 100 brakes / levers, SLJ A 522 front, SLJ 5500 CP/SP rear, SLJ 5057 B levers, SLJ 4164 A post. Le Cycle 119 says the 600 group has Maillard "diabolo" pedals and a Stronglight B10 headset. These attest that the parts existed and how they were grouped, with no weights or specifications. Possible use: the unlinked Peugeot "Spidel 700 RA" pedals (see peugeot.md). The thread's FlyerJuzan.pdf is a book advert; ignore it. Remaining lead: a Sachs-Maillard 1987-89 dealer leaflet.
  - **700 RA lead checked 2026-11-17:** attachments 71574 and 74807 are different group illustrations. The explicitly labelled 700 RA colour board is undated; Le Cycle no.119 p.35 does not label its pictured pedal 700 RA. No supported cage-material/specimen crosswalk; Peugeot specs remain NULL. Do not repeat this attachment check without new evidence. [Detailed review](known-catalogs/maillard.md#spidel-700-ra-group-box-review--2026-11-17-read-only).
- **La Bicicletta remaining-brand status, checked2026-11-19:** Guida'96 source357 pass3 was applied/validated2026-11-18 (89 components); it is no longer pending. Guida'99 source353 now has its remaining-entry reconciliation [applied and validated](known-catalogs/cross-catalog-notes.md#guida-99-remaining-entries--applied-and-validated-2026-11-19);198 additions/18 updates, no bike-mapping changes. [Current recommendation check and access evidence](known-catalogs/cross-catalog-notes.md#guida-99-remaining-brand-backlog-check--2026-11-19). Historical skipped counts are not a forecast of new rows.
- **Other La Bicicletta items on disraeligears** (found 2026-11-04, none recorded before): Gipiemme adverts Apr / May / Jul 1984 (same text, show a "Los Angeles 1984" crankset and name the 1984 range, no codes), May 1984 racing-bike buyer's guide (12 scans; excluded from bike ingestion by the user on 2026-11-19), and single brand adverts 1985-93. No componenti guide earlier than '85/86 exists there.
- **VP Components pedals c. 1984-90** (9 unlinked specs; VP not in component_brand, so the brand row is needed first): 1989-90 Bianchi "H.K. VP-230 / VP-330 (x3) / VP-331 (x2) / VP-333 / VP-382S / VP-389" and 1984 Peugeot "VP500, chrome-moly axles". The Guida '96 only lists the later VP 161 clipless pedal; it does not identify these1980s VP models. Wanted: a VP (Taiwan) pedal catalogue or importer page from c. 1989-90.
  **2026-11-20 focused check:** live bike-spec lookup finds the nine Bianchi entries still unlinked (7042, 7228, 18514, 18535, 18577, 18598, 18619, 18702, 18723), as well as Peugeot 12465. The previous nine excludes the Peugeot entry. Searches for the paired model codes and bicycle pedals returned no usable period model sheet; results for VP-330 were dominated by an unrelated musical instrument. These names alone do not establish the maker, construction or a safe component identity. Revisit when a period pedal sheet or coded original specimen provides a crosswalk.
- **Lightrace / Gourgaud headsets 1977-84** (~19 Peugeot specs: "Lightrace Luxe" x7, "Lightrace" x5, "non-loosening" x3-4, "competition", "Gourgaud Lightrace" x2; DB has only 3032 Grand Luxe, undated, and 3033 Super, 1984). Searched 2026-11-06, nothing found: French / English web ("jeu de direction" + Gourgaud, Luxe / Grand Luxe, "indéréglable" + Peugeot, labibleduvelo / tontonvelo / velo-vintage). Corroboration only: pedalpedlar.co.uk lists a 1970s steel 1" Lightrace (161 g); a bikeforums post (17352599) calls it a copy of a Stronglight model. Best lead: a dated Peugeot spares list (pièces détachées, c. 1979-84), which would also help the Maillard / Atom gaps.
- **Shimano XT crankset review, 2026-11-12**: the FC-M700 insertion task was incorrect. The held June 1984 combination chart specifies existing FC-6206 (1797) for XT; its printed gearing does not establish the 1985 Raleigh Crested Butte 46/36/26 crank [3564]. See held-source follow-ups below. Do not create FC-M700 from the group name. **Update 2026-11-20:** 3564 linked to Tourney XT 2004 from specimen evidence ([Raleigh crank review](../../ingest-bike-specs/references/known-catalogs/raleigh.md#crank-evidence-review--2026-11-20-crested-butte-applied)).


- **bikalog.org** (catalogue index: GET https://bikalog.org/api/catalog returns JSON by brand; files at /api/view/<Brand>/<Year>/<Filename>): no SR / Sakae. Bike catalogue leads not yet loaded: Koga Miyata 1980-2001 (one per year, none loaded), Nishiki 1987, Motobecane 1984, Raleigh 1991, Colnago 1989 C35. **Bianchi checked 2026-11-17:** the indexed 1986 road PDF is already loaded as 1988 US, distinct from the loaded 1986 German sheets; the 1985 PDF is a five-page English introductory/photo fragment without spec tables, distinct from the loaded 1985 Japan sheet. Seek missing specification pages rather than another import of these files; [edition evidence](../../ingest-bike-specs/references/known-catalogs/bianchi.md#bikalog-19851986-backlog-check--2026-11-17). Component review status: Campagnolo 2001 and the separate Record2000 introduction are processed as441–443; Panaracer/Michelin are loaded, Universal1996 was rejected as brake-maker evidence, and [IRC](known-catalogs/irc.md#applied-and-validated--2026-11-18) is loaded as source450 (confirmed against the live DB on 2026-11-19). Shimano 1982 / 1989 / 1991-99 and Campagnolo 1991-94 are already represented in the processed notes; a different host alone does not make an unread catalogue.
  - **Historical availability check, 2026-11-15 — superseded by the inspected free-component shortlist above (Panaracer loaded; Universal rejected):** the following four remaining URLs returned HTTP 200, `application/pdf` and a PDF signature. At that check, none had matching source rows in the live DB or PDF filenames in the repository; no catalogue files saved during the availability check. Available: [Universal 1996](https://bikalog.org/api/view/Universal/1996/Universal-1996_0.pdf) (indexed MTB; contents not inspected), [Panaracer 1999](https://bikalog.org/api/view/Panaracer/1999/panaracer99.pdf), [Michelin 1999](https://bikalog.org/api/view/Michelin/1999/michelin.pdf), [IRC 1999](https://bikalog.org/api/view/IRC/1999/irc99.pdf). These extend later component evidence; overlap with current 1980s bike-link gaps is not established. Next for the remaining unread candidates: choose one, download/read and reconcile before proposing DB changes. The Campagnolo 2000/2001 alternatives were subsequently processed as441–443; this availability check is historical.
- **Tange headsets 1984-90** (~20 named specs: TH-305 / TH-305C / TH 305 x13 on 1984-90 Bianchi / Peugeot, TH-108 x3, MES Sealed x4 (1986 Miyata), Unique / Unique X "Loose-Proof" / Unique FE x5 (1988-89 Raleigh), 230 SLP (1987 Peugeot), MX 600M (1984 Peugeot); plus ~20 bare "Tange"). Searched 2026-11-06, nothing found: English web (catalogue, TH-305 by name), Japanese (タンゲ ヘッドパーツ カタログ), VeloBase index (Tange items are tubing / frame only: Frame System, Tubing Catalog, Tubing 1988, Tubing 1997). Only current Levin CDS / NJS / MX320 retail listings and one eBay "1988" Levin NJS. Best remaining bet: a 1985-90 US distributor or shop catalogue reselling Tange headsets (the loaded Palo Alto / Bike Warehouse ones are 1978-84 and have none of these).
- **Dia-Compe 1987-93**: the original 2026-11-06 lever hunt is partly superseded by source 447, March 1989 Product Guide, applied 2026-11-17: Bianchi BL-08 aero [18718] and 250S aero [18697] are now linked; see [Dia-Compe notes](known-catalogs/dia-compe.md). The 1986 Miyata GX-400 Aero [18835] and Raleigh DC 630 [8432] still need suitable evidence; a 1989 attestation alone does not establish 1986 availability. Original web/VeloBase/Internet Archive searches found no new catalogue. Retrobike thread 306479 "Dia-compe catalog" (year unknown) and thread 361996 (XE01 cantilevers; poster reports holding a 1992 catalogue) still returned 403 on 2026-11-17; two targeted Wayback CDX queries returned empty arrays. Reminiscence's c.1994 guide is already source 218, not a new catalogue. User selected the separate eBay MTB brochure 800322888787 above as the current recovery target.
- **Brooks 1960-90 hunt, 2026-11-15** (web, no DB writes; targets B15 x4 on 1970-72 Raleigh [7819 9403 8977 8958], CR3 x3 on 1978-79 Raleigh Record [5941 5961 8163], and dates for 5303 / 5304 / 5310 / 5315 / 5282 / 10057, about 70 links). Nothing usable recovered. Only leads: saddlewax.com (now dead, domain for sale) had a "1971 Brooks price list", a "1973 Raleigh saddle catalog" and a 1952 catalogue; Wayback holds only the pages' thumbnails (`Brooks_1971_cat_p1-214x300.jpg`, `Raleigh_Saddle_Catalog_1973_cvr-300x223.jpg`), not the scans or the 1971 page itself. Dead ends, do not repeat: ebykr Brooks archive (stops 1959, plus the held Bikecology 1981 sheet); VeloBase catalogue index (no Brooks; its Raleigh "Dealer #1-3" zips are a 1950s Raleigh/Rudge/Humber spare parts list, pre-decimal); Museum Wales 2000.114/1-2 (1950s photocopies); bikeforums threads 403 to scripts. Next bet: a 1970s UK retailer catalogue listing the Brooks range (Ron Kitching volumes other than the held 1984 accessories book, Holdsworthy, Freewheel), or the saddlewax owner's scans.
- **Gipiemme 1982 hunt, 2026-11-15** (web, no DB writes; targets the 1982 Battaglin Gipiemme Sprint seatposts [12939 12958 20101], Sprint 610 rear [12956], Vuelta Cronospecial headset [20097], Modolo Spidi / Professional brakes [12940 20102 12902]). **New source: the maker's own archive, https://gipiemme.com/en/catalog/** (PDFs `wp-content/uploads/2023/11/GIPIEMME-Catalogo-<year>.pdf`: 1979, 1982, 1984, 1987, 1987-MINI, 1989, 1989-Forcellini, 1991, 1994-2018; `NISI-Catalogo-1975 / 1977 / 1980 / 1985.pdf`). Its "1982" file (14 pp) is the c. 1986-87 "8 times world champions" catalogue already held as `data_source` 270 (post-1984 100AA / 800AES codes), mislabelled like velo-pages' copy; the "1979" file is a 3-page Special / Dual-Sprint brochure (one photo spread, no codes, same era as binder 202). No 1982 evidence, so the targets stay unlinked. Rest of the archive compared 2026-11-16 (results in gipiemme.md): "1984" = 269 and "1991" = 288 (same pages, nothing new); the cover-dated 1995 catalogue is the only new dated source. Note for the Sprint 610 rear: retail listings use "Sprint 610" for brake calipers, so the Battaglin derailleur cell may be a misprint.
- **Tioga 1993 components:** the earlier Surefoot-6 source gap and four unlinked Bianchi specs were resolved using 1993 Bianchi and attributed 1994 GT evidence; [applied component and links](known-catalogs/tioga.md#surefoot-6-evidence-and-links--2026-11-20-applied). The 1992 tyre pages remain a separate gap.
- **Bianchi catalogue gaps** (checked 2026-11-04; 1991 / 1992 JP loaded, see bianchi.md): 1974-77 and 1979-80, nothing found (web, VeloBase, ebykr incl. its media API, Bulgier via Wayback: Bianchi-81 / 81a / 81c / 88 are the loaded 1981 / 1982 / 1988 US copies, 81b is the 1981 Reparto Corse process brochure with no specs, 2velo, labibleduvelo). The [2026-11-21 Bianchi source review](../../ingest-bike-specs/references/known-catalogs/bianchi.md#199499-catalogue-source-review--2026-11-21) supersedes the 1994–99 results from this earlier search. Also on labibleduvelo: 1943 (3 pages, ~745 px) and 1947 (1 page); ebykr 1912 (34 pages, legible, very early).
- **Campagnolo catalogue gaps** (checked 2026-11-01; mainly for dating, Campagnolo specs are mostly linked): 1976-81 (between 17a, 1975, and the 1982 USA catalogue; e.g. the only Super Record hub rows are the 1974-75 Ti-axle ones, so 1976 Raleigh / 1984 De Rosa "Super Record" hubs stay unlinked) and 1983-84 (50th anniversary, early Victory / Triomphe). Lesser: 1956-59, 1961-66, 1969-70, 1996-99 and 2001 onward (1996 partly covered by La Bicicletta Guida '96, data_source 357, 2026-11-04, uncoded; the 2000 parts book is processed); the 1990 GB range brochures are thumbnails without part numbers. Also on disraeligears, unrecorded: a May 1984 La Bicicletta Victory advert with a range table (Super Record / Nuovo Record corsa + pista, Victory corsa + leisure, Gran Sport corsa, Triomphe corsa + leisure), evidence for 1984 on those rows.
  - **Victory advert recovered/read 2026-11-18:** the May 1984 La Bicicletta advert and derailleur close-up promote Victory Leisure and give the named-group range table, without component codes/capacities. The subsequent coded-leaflet and specimen comparison identified 4172's early plastic-insert configuration; its title, description, group and start date were corrected and validated. The initial later-looking interpretation is superseded. [Applied comparison and evidence](known-catalogs/campagnolo.md#victory-leisure-4172-style-comparison--2026-11-18-applied-and-validated). Acquisition and the early-specimen correction are complete; later LX reconciliation remains in TODO.
- **Windsor 1979** (radiolabworks.com, 7 pp): a bike catalogue for a Mexico City brand, low link yield, not ingested.
- **Ariake saddles 1979-86** (hunted 2026-11-16, web only, no DB writes). The targets are about 52 unlinked 1979-86 Miyata specs: 77-17, 77-17-IS, 77CP-DX, 77P-17, 80N-DX, 77NP-DX, 77AP-DX and 77C-DX; at the time of this hunt, only Jaguar 5233 and Jaguar II 5234 had rows. English and Japanese searches (アリアケ / 有明 サドル カタログ, "Jaguar II" 77, bikeforums) found no maker or dealer catalogue. They found only resale listings (Kijiji, eBay "Jaguar 7378", Cicli Berlinetta "Jaguar 2 Koga Miyata suede" NJS) and VeloBase's bare Jaguar / Jaguar II pages. Reminiscence (`reminiscencebyenglish.html`) has no Ariake catalogue, and the held Nashbar 1988 and Bike Warehouse 1980 notes do not name Ariake. Remaining paid / offline lead: the Cycle Sports (Yaesu) parts annuals already listed for SR / Tange. The fitment-only proposal was source-checked, approved and applied 2026-11-17 as components 11428–11435; see the [Ariake review](../../ingest-bike-specs/references/known-catalogs/miyata.md). The 50 supported specs are linked; the two frame-dependent alternatives remain NULL. The lack of a maker source does not establish aliases to Jaguar II.

**Gipiemme follow-up, 2026-12-03.** The [Battaglin model sheets and portrait comparison](../../ingest-bike-specs/references/known-catalogs/battaglin.md#gipiemme-sprint-seatposts-and-marostica-rear-derailleur--2026-12-03) resolve the brake-versus-derailleur reading and support preparing links from the three photographed Sprint seatposts to 600DD and from the Marostica rear derailleur to 800DS. [Numbered Gipiemme references](known-catalogs/gipiemme.md#battaglin-sprint-model-cross-reference--2026-12-03).

### Ebykr archive sweep for held identities — 2026-12-06

Checked previously unused Ebykr library documents against held items, from the archive's transcriptions unless a scan is cited in the linked notes. The archive's maker filter, `https://ebykr.com/catalog-archive/?em=<maker>`, lists period advertisements that the main index omits. Results:

- **Sturmey-Archer KB-4 2730 / KS5 2731:** the transcriptions of the September 1931 `K` and `K.C.` hub catalogue and the catalogue attributed to about 1939 give no legend for the `KB-4` or `KS5` markings.
- **Cinelli `Giro d'Italia 25`:** the Manubri folder, the two catalogues attributed to about 1975 and the Laser catalogue attributed to about 1988 list the Giro d'Italia bend by model number and width. None keys a `25` suffix.
- **Idéale Elaedy/Nortex crosswalks:** the Tron & Berthet spare-parts tariff prices rails, crescents, tension parts and chariots. It lists no saddle model numbers.
- **CLB Course CS1/CS2:** the October 1955 *L'Officiel du cycle* advertisement labels a small outline lever drawing `COURSE C.S 2`; the same label is broken in the November 1954 printing. The 1950, 1952, 1953 and 1957 advertisements show no coded lever.
- **Super Champion Course 4800/4801:** the 1934, 1935, 1938, 1949 and 1951 advertisements name Professionnel, Grand Sport, Mondial, Sport, Tour de France and O.E. types. None is a drawing labelled Standard Course.
- **Simplex Rigidex 35:** the November 1953 and November 1954 *L'Officiel du cycle* advertisements name no Rigidex model. See also the [British price list check](known-catalogs/simplex.md#rigidex-fitment-and-specimen-follow-up--2026-12-02).
- **Huret 600 2382 and Svelto 4294:** the October 1966 *Le Cycle* advertisement draws the Allvit and Svelto rears only; the 1961 and 1957 items show no 600 front.
- **1988 Raleigh Randonneur 18061:** the archive transcribes the 1988 Lightweights specification table as illegible at its scan size.
- **1983 Team Miyata 21800:** the archive's 1983 Miyata catalogue text gives no speed count for the model.

### US magazine road-test routes for held fitments — 2026-12-15

Checked three routes to period US magazine tests for the held Bianchi Nyala and Project 5, Miyata 1000 and Ridge Runner, Motobécane Team Champion and Peugeot Galibier fitments. None produced a readable test.

- **Google Books.** The public volume feed returns no *Bicycling* or *Bicycle Guide* issue for these models, and the magazine search page needs a browser. The only relevant hits are the *Consumers Index to Product Evaluations* volumes for 1991 and 1992, which index product tests by magazine issue. They were not opened.
- **Bike Forums "Road Test/Bike Review" threads.** The series reproduces *Bicycle Guide* and *Bicycling* tests. Search results name the 1986 *Bicycling* Buyers' Guide threads `1220210` (five racing models, pointing to a five-touring-model thread) and `1220566` (six ATB models), without listing the touring or ATB bikes. The site refuses automated requests and the Wayback Machine holds no capture of `1220210`. The searches surfaced no thread title naming a held model.
- **Jim Langley's 1991–99 *Bicycling* specification archive.** Its [index](https://jimlangley.net/bicycle_spec/bikelist.html) covers only bikes the West Coast office tested. The Bianchi entries are Osprey in the 1991–93 set and Milano, Veloce and Eros in the 1994–99 sets. It has no Nyala, Project 5, Bottecchia, Cinelli Velociraptor or Colnago Superlativ.

Reopen with a browser-readable copy of the two 1986 Buyers' Guide threads or the *Consumers Index* entries.

## Brügelmann missing editions — 2026-11-19 source hunt

**Replacement Velopedia table check, 2026-12-11.** The 1990 and 1984 scans are not in the current public table, so its page-preview route cannot reach them. With the user's approval, free-text searches of `/table/get/data` were run for `Brügelmann`, `Brugelmann`, `Bruegelmann` and `Fahrradwelt`. They returned no Brügelmann record. The matches were an ILO 1953 list and Kettler, KTM and Bikedrive brochures. The free search also covers the recognised text. `Ultegra` (11 records), `Helicomatic` (5) and `New Success` (23) matched no document over 254 pages. The largest was a five-page 1990 Rowona item. Sorted by add date, the table holds 2,152 public records. The newest was added on 8 January 2025, before both Brügelmann scans were added to the old site on 11 March 2026. The old `/veloTable` address now loads only as an in-app route. A full listing of the table to check every page count was refused by the permission classifier and was not run. Reopen this lead when a 2026-added Velopedia record appears in the public table or another copy of the scans surfaces.

**1990 component page map, 2026-12-07.** The [archived Velopedia record](https://web.archive.org/web/20260615024457/https://www.velopedia.online/Document/Show/2280) yielded 589 page blocks. The following are one-based scan positions sampled from the recognised text, for locating component listings when the images surface.

| Component section | Sample scan positions |
|---|---|
| Wheels, tyres and rims | 65 (wheels), 70 (Continental Grand Prix), 80 (Michelin Hi-Lite Road), 150 (Mavic tubular rims) |
| Brakes, chains and bars | 120 (Weinmann Alpha), 160 (D.I.D. Sport chain), 180 (DH Bar) |
| Hubs and saddles | 195–196 (hubs), 200 (hub parts, printed p. 201), 235 (Idéale saddles) |
| Shifting and drivetrain | 250 (Sachs Rival and New Success), 251 (Sturmey-Archer five-speed, printed p. 252), 255 (Bullet shifter), 285 (triple cranks), 306 (Helicomatic clusters, printed p. 307) |

On scan 306 the OCR gives a six-sprocket progression with 13 twice and a decrease from 20 to 13. The printed tooth counts, stock codes and table alignment still need the images. The archived record embeds the text and links to a separate public preview. The [Rennrad-Geschichten download collection](https://www.rennrad-geschichten.de/google81f6dbe480740ded-html/alte-kataloge/br%C3%BCgelmann/) stops at 1982. No 1990 interior images were recovered or component changes applied in this pass.

**1990 and 1984 text recovered, 2026-12-05.** The Wayback Machine holds the old Velopedia pages for both of Heinz Fingerhut's Brügelmann scans, and each archived page embeds the catalogue's complete recognised text. The scans themselves were not recovered.

| Edition | Archived page | Velopedia record | Cover |
|---|---|---|---|
| 1990 | [Document 2280, captured 15 June 2026](https://web.archive.org/web/20260615024457/https://www.velopedia.online/Document/Show/2280) | 589 pages, added 11 March 2026, preview 56,6 MiB | [Archived preview](https://web.archive.org/web/20260503123258/https://velopedia.online/File/PreviewImage/Br%C3%BCgelmann/Radsport%20Br%C3%BCgelmann%20Katalog%201990): `Fahrrad Brügelmann`, `Fahrradwelt '90`, `596 Seiten` |
| 1984 | [Document 2281, captured 15 June 2026](https://web.archive.org/web/20260615024531/https://www.velopedia.online/Document/Show/2281) | 278 pages, added 11 March 2026 | [Archived preview](https://web.archive.org/web/20260613180901/https://velopedia.online/File/PreviewImage/Br%C3%BCgelmann/Radsport%20Br%C3%BCgelmann%20Katalog%201984): `Radsport Brügelmann`, `1984` |

Both covers were viewed. The 1990 cover matches the copy photographed by the Rennrad-News holder. The text sits in the page's `recognizedText` block, with a form feed between PDF pages. The 1990 text states that prices hold until March 1991. Its printed page number is the PDF page plus 1 at printed pp. 197–307 and plus 7 by printed p. 519, which accounts for the 596 printed against 589 scanned pages. The text is machine OCR with misread digits, so it locates entries and does not verify them. The archive has no capture of either preview PDF. The live site still returns 404 for the old document addresses. Its replacement catalogue table was not queried in this pass because the permission classifier refused a direct request to the table's data endpoint.

A targeted search of the 1990 text for the open source-acquisition names found one relevant entry, the [Helicomatic cluster listing](known-catalogs/maillard.md#1990-brügelmann-helicomatic-cluster-listing--2026-12-05) on printed p. 307. It has no Pro Chrome or Procrome, Jade, Saphir, Belleri, Solida, Lightrace, ET-Q or Racer II. Vredestein appears only as the tyre maker on three complete-bicycle pages and Nervar only as an ATB triple on two bicycles. The one 3ttt stem named in the passages checked is Campione. The 1984 text has no Vredestein, Jade, Saphir, AVA, Nervar, Belleri, Sansin or KKT. ATAX appears in the Peugeot bicycle descriptions on PDF p. 254. The page assessment below corrects the initial Helicomatic search. Other Velopedia documents may be recoverable the same way from their old `Document/Show` numbers. 1986–87, 1989 and 1991–92 remain unrecovered.

**1984 text assessment, 2026-12-06.** The archived record contains 278 page blocks. PDF pp. 4–19 cover tyres and fittings, 20–31 brakes and controls, 36–39 rims, 44–47 chains and aero parts, 55–63 bars, hubs and pedals, 68–83 saddles and shifting, and 88–111 spokes, headsets, cranks, bottom brackets, clusters and wheels. Tools and frames follow. Further parts diagrams appear on pp. 213–215, complete bicycles from p. 242, and BMX and mountain-bike material near the end. PDF p. 212 gives a price guarantee to 15 June 1984 for the gold-finish range. These are scan-page locators. Column order and some digits are unreliable in the OCR. [Archived 1984 catalogue text](https://web.archive.org/web/20260615024531/https://www.velopedia.online/Document/Show/2281)

PDF p. 102 splits the Helicomatic name across lines and directs the reader to p. 105. That page lists seven narrow six-speed options, a lockring and key, followed by separate 700 Compact, 700 Course Dural and 700 Sprint Dural sections. The 1985 scan, printed p. 143, confirms the sequence and distinguishes complete clusters from spare sprockets. PDF p. 93 calls the SR-Sakae cranks Junior, Amateur and Super without the sought maker codes. Use the [dated hub and freewheel comparisons](known-catalogs/maillard.md#brügelmann-dealer-listings-for-600-and-700-hubs-and-700-freewheels--2026-12-06) for the live record decisions.

**Distinguishing-evidence check, 2026-12-05.** Both texts were then searched for the names and codes in TODO's distinguishing-evidence list. Three entries bear on open items: the [Sturmey-Archer five-speed hub](known-catalogs/sturmey-archer.md#1984-and-1990-brügelmann-five-speed-listings--2026-12-05) in both editions, the [Shimano Ultegra dust rings](known-catalogs/shimano.md#hb-6400-f-axle-assembly-comparison--2026-12-04) in 1990 and the [Sachs ARIS groups](known-catalogs/huret.md#1990-brügelmann-sachs-group-listing--2026-12-05) in 1990.

Five further entries name a listed part and add nothing to the notes. The 1984 text lists Clément track tubulars as `Typ -1-` to `Typ -3-` and `Typ -RECORD-`, with `Typ -3- SETA` at 175 g on PDF p. 9, the weight already on 8970, and no type 9. It has Weinmann Vainqueur 999 in two reaches on PDF p. 22, Stronglight A9 headsets on PDF p. 89, Pelissier sealed-bearing high-flange hubs on PDF p. 60 and the `Lyotard 136 R` reflector pedal on PDF p. 62. The 1990 text reads that pedal as `135 R` on PDF p. 213. None prints a maker code or marking.

Neither text has Fiamme, Canetti, Elvezia, Durex, Comp 240, Comp GP, Rigidex, Svelto, Duopar, Avant, Classic 3000, Superbe, Super Mighty, Ritchey, ACRT, Airone, Helvetia, Twinshift, A9H, DC400, HB-CE60 or the SunTour PT, PN and PS freewheel codes. Regina BX appears in 1990 as stock freewheels with no bicycle fitment. Shimano RX100 and SunTour XCD appear only in complete-bicycle specifications, without GS or model codes. Smoke, Omega, California, Olympic and Giro d'Italia match unrelated goods. CLB entries cover the Compact, CLB 2, Pro and Omega brakes and no GL or Course model.

**Current Velopedia search, 2026-12-03.** Searched the replacement [public catalogue table](https://velopedia.online/veloTable) for `Brügelmann`, `Brügelmann Katalog`, `Bruegelmann` and `Radsport Brügelmann`. The broad accented search returned an ILO record through its text. No Brügelmann catalogue record or page preview surfaced. The older 589-page catalogue entry remains a metadata lead for the 1990 edition.

**Targeted recovery check, 2026-11-25:** No complete target edition or dated component page was recovered. The [2019 holder thread](https://www.rennrad-news.de/forum/threads/suche-alte-br%C3%BCgelmann-kataloge.99574/page-6) repeats aledran's offer to photograph selected 1987/1989 pages, but does not confirm present possession; post 120 independently says charlys-world had a 1992 copy and would lend it for scanning. This too is a historical claim, not a current holder or scan. A 2019 post 108 refers to 1992/1998 catalogue pages for a Basso Loto, but the forum output identifies an attachment without establishing its contents or a date: it is not a recovered component page. The [2024 1990 cover photograph](https://www.rennrad-news.de/forum/attachments/1456031/) came from a [sale offer](https://www.rennrad-news.de/forum/threads/biete-alte-r%C3%A4der-rahmen-teile.55505/page-9575), so that copy's current location is unconfirmed. The search-indexed [Velopedia list](https://velopedia.online/Document/Index/84?isDesc=False&page=746&sortField=Country) shows two 589-page 1990 metadata records, attributed to Karl-Friedrichs Marks in 2020 and Heinz Fingerhut in 2026; indexed metadata does not show whether these are independent scans. The legacy index and [related-document page](https://www.velopedia.online/Document/Show/2071) failed direct retrieval during this check, and the indexed references do not establish restored access. The [joglo 1992 page](https://www.mtb-news.de/forum/t/suche-basso-katalog-wo-rocky-mountain-und-aspen-mtbs-drin-sind-vielen-dank.999888/) remains the previously inspected undated Basso crop, not a component table. No contact, purchase, database change or source registration; retain the recovery action for an accessible dated scan or component pages.

**Follow-up 2026-11-23:** Targeted web searches for 1986–87 and 1989–92
found no additional directly retrievable full scan. In a [2019 forum post](https://www.rennrad-news.de/forum/threads/suche-alte-br%C3%BCgelmann-kataloge.99574/page-6),
aledran said they had original 1987 and 1989 catalogues but lacked time to
digitise them fully. This is a historical holder lead, not evidence of current
possession or a public scan. A separate [2023 MTB-News sale](https://www.mtb-news.de/forum/t/mtb-kataloge-zeitschriften-bruegelmann-workshops-bike-news.976542/)
lists a 1989 copy as sold; it does not establish a current holder or an
available copy. The previously noted 1990 and 1992 leads remain unverified for
complete scans. No contacts or database changes were made.

Scope: the existing acquisition action for **1986–87 and 1989–92**.
No complete missing edition was recovered, and no DB/source rows were changed.
Two new leads replace the earlier blanket statement that these years are not
online; neither is a full, dated component source ready for ingestion.

- **1990 — newly identified archive holding, scan not recovered.**
  Velopedia's [indexed legacy catalogue list](https://velopedia.online/Document/Index/84?isDesc=False&page=746&sortField=Country)
  describes **Brügelmann Katalog, 1990, 589 pages**, source **Heinz Fingerhut**,
  added **11 March 2026**. Its indexed
  [Speed-Tec 1994 page](https://www.velopedia.online/Document/Show/2071)
  independently includes “Radsport Brügelmann Katalog 1990” among related
  documents, with the same page count. These are archive metadata, not a
  visually verified cover or recovered product pages. The old index and Show
  URLs returned HTTP 404 when fetched directly. The current
  [Velopedia site](https://velopedia.online/) works, but its public catalogue
  search returned zero rows for the exact Brügelmann brand filter
  (public parameter id 2349) and the ASCII spelling Bruegelmann. The legacy
  index carries a technical/data-loss warning; this does not establish the
  cause of this particular missing entry. The old test-host URL failed TLS
  hostname verification and was not pursued. Next useful trigger: a restored
  public 1990 entry or a confirmed freely shareable copy associated with that
  named holding. No complete file, preview PDF or current document ID was found.
- **1990 — independent copy confirmed, 2026-11-22.** Rennrad-News
  [post 27 by erni65, 5 June 2024](https://www.rennrad-news.de/forum/threads/klassiker-des-monats-juni-2024.194033/page-2)
  described a complete copy with order form. The thread's [printed p. 48](https://www.rennrad-news.de/forum/attachments/1450672/)
  shows the Chambéry 1989 World Championships article. The same holder's
  [posted cover photograph](https://www.rennrad-news.de/forum/attachments/1456031/)
  identifies `Fahrradwelt '90` and prints `596 Seiten`. Keep this cover
  figure distinct from the archive's count of 589. The photograph and
  editorial page confirm the edition, with current availability and the
  component pages still to verify.
- **1992 — readable partial page and a new potential holder.**
  MTB-News [thread 999888, post 6 by joglo, 7 July 2025](https://www.mtb-news.de/forum/t/suche-basso-katalog-wo-rocky-mountain-und-aspen-mtbs-drin-sind-vielen-dank.999888/)
  attributes a Basso Rocky page to the 1992 Brügelmann catalogue.
  The [original attachment 2195736](https://www.mtb-news.de/forum/attachments/1751870791918-png.2195736/)
  was downloaded and visually inspected: a legible **780 × 612** crop showing
  Basso Rocky frames and a retailer order/price block. It supplies neither a
  printed edition year, cover, page number, contents nor the wanted component
  tables. Keep 1992 as the poster's attribution until a cover/imprint or other
  primary dating is supplied. The image demonstrates access to a page, not
  possession of the whole catalogue. The adjacent Von Hacht image and Guida
  1992 excerpt are different publications. No bikes or frames were ingested.
  A dated complete copy or dated component pages from this lead would be useful.
- **Other years / eliminated matches:** no new directly retrievable complete
  1986, 1987, 1989 or 1991 scan surfaced in the German/English, umlaut/ASCII,
  year-specific and PDF searches. Search results chiefly recirculated the
  already processed 1972–82 site and 1985/1988 sets. The previously exhausted
  Rennrad-News threads 99574/136208 were not reread. MTB-News sale thread
  687021 lists Brügelmann 1993/1994, with 1991/92 referring to Rose; thread
  923000 says its catalogues were sold. A Kleinanzeigen search snippet for a
  ten-catalogue lot did not expose verifiable target editions or a recoverable
  item page, so it is not an acquisition-ready source. Do not repeat these
  broad searches without a new scan, restored archive entry or confirmed holder.
- A later public archive check found [Bike Catalogs document 6074](https://www.bikecatalogs.com/document/6074),
  identified by the archive as a 1976 extract. Velopedia's current
  Brügelmann free-text result was an ILO catalogue from 1953. Neither
  resolves the 1990 holding or the dated 1992 component pages.
- **Housekeeping:** the existing TODO was narrowed to the remaining recovery
  actions and linked here. No contacts, purchases or membership registrations
  were made. Task-only HTML, public client/search responses and the reviewed
  image were discarded after recording the URLs and limitations.
