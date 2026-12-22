# Component catalogs processed so far

One entry per catalog: source, what it added or dropped versus the previous
printing, and exactly which `component_detail` rows changed. Keep evidence,
old/new values and validation results in these notes, following the
[shared quality process](../../audit-data-quality/SKILL.md). Prepared and applied
SQL stays in the temporary scratchpad and is not retained in the repository.

Split by brand to keep each run's context small — **read only the brand
file(s) relevant to the catalog you're ingesting**, not all of them:

- [known-catalogs/bsa.md](known-catalogs/bsa.md) — BSA bicycle replacement parts list, November 1934 (source 565)
- [known-catalogs/altenburger.md](known-catalogs/altenburger.md) — Altenburger coverage audit, German dealer plates, Synchron and Brillant variants, and Peugeot S3 fitments
- [known-catalogs/brooks.md](known-catalogs/brooks.md) — Brooks (1 entry)
- [known-catalogs/ideale.md](known-catalogs/ideale.md) — Ideale saddles, brand 580 Tron & Berthet (1 entry)
- [known-catalogs/campagnolo.md](known-catalogs/campagnolo.md) — Campagnolo (includes 2000 parts book and 2001 range/parts reconciliation, sources 441–443)
- [known-catalogs/shimano.md](known-catalogs/shimano.md) — Shimano (30 entries)
- [known-catalogs/suntour.md](known-catalogs/suntour.md) — SunTour (34 entries)
- [known-catalogs/simplex.md](known-catalogs/simplex.md) — Simplex (1939 French catalogue and 1949–50 parts booklet, sources 525–526, and later ranges)
- [known-catalogs/barelli.md](known-catalogs/barelli.md) — Barelli Supreme pedals, Velo-Pages adverts and flyer (sources 439/440)
- [known-catalogs/weinmann.md](known-catalogs/weinmann.md) — Weinmann (8 entries)
- [known-catalogs/maillard.md](known-catalogs/maillard.md) — Maillard (4 entries)
- [known-catalogs/huret.md](known-catalogs/huret.md) — Huret / Sachs-Huret and Sachs, including the [1995 Dutch Programma ’95](known-catalogs/huret.md#sachs-programma-95-dutchbenelux-edition--applied-and-validated-2026-12-07) (source 638) and [SRAM’s 1999 spare-parts list](known-catalogs/huret.md#reconciliation-with-the-sachs-and-sram-rows-22-december-2026) (source 691)
- [known-catalogs/le-cyclo.md](known-catalogs/le-cyclo.md) — Le Cyclo (3 entries)
- [known-catalogs/cyclo-gear-company.md](known-catalogs/cyclo-gear-company.md) — British Cyclo Gear Company and Benelux (No. 609, August 1960, source 523)
- [known-catalogs/sturmey-archer.md](known-catalogs/sturmey-archer.md) — 1971 British trade catalogue and early hub production records
- [known-catalogs/fiamme.md](known-catalogs/fiamme.md) — Fiamme (1 entry)
- [known-catalogs/galli.md](known-catalogs/galli.md) — Galli (5 entries)
- [known-catalogs/look.md](known-catalogs/look.md) — Look (4 entries)
- [known-catalogs/universal.md](known-catalogs/universal.md) — Universal brakes (1 entry)
- [known-catalogs/clb.md](known-catalogs/clb.md) — CLB (January 1957 catalogue excerpts, source 524; 1989 brochures, post-May-1980 technical catalogue; attributed-1984 catalogue 668 and Professionnel brochure 669)
- [known-catalogs/cinelli.md](known-catalogs/cinelli.md) — Cinelli (4 entries)
- [known-catalogs/sakae-ringyo.md](known-catalogs/sakae-ringyo.md) — Sakae Ringyo / SR (9 processed entries; Fuji 1989 SR models applied, source 412; Panasonic USA 1985-89 CT-P5E and 12 rows, sources 417-421)
- [known-catalogs/peugeot.md](known-catalogs/peugeot.md) — Peugeot (1 entry)
- [known-catalogs/dia-compe.md](known-catalogs/dia-compe.md) — Dia-Compe (6 entries)
- [known-catalogs/nisi.md](known-catalogs/nisi.md) — Nisi rims (2 entries, c. 1977 and c. 1985 catalogues, sources 415 / 416)
- [known-catalogs/zeus.md](known-catalogs/zeus.md) — Zeus (9 entries)
- [known-catalogs/mavic.md](known-catalogs/mavic.md) — Mavic catalogues and technical manuals, including the 2002 Technical Manual (source 628) and 2009 Bike Systems (source 568)
- [known-catalogs/regina.md](known-catalogs/regina.md) — Regina (3 entries)
- [known-catalogs/3ttt.md](known-catalogs/3ttt.md) — 3ttt (5 entries)
- [known-catalogs/mafac.md](known-catalogs/mafac.md) — MAFAC (6 catalogues: c. 1976, 1964, 1978, 1979 poster, 1980, c. 1982)
- [known-catalogs/ritchey.md](known-catalogs/ritchey.md) — Ritchey (4 entries; 2000 applied, source 411)
- [known-catalogs/araya.md](known-catalogs/araya.md) — Araya (1 entry)
- [known-catalogs/ta.md](known-catalogs/ta.md) — Spécialités TA (1 entry)
- [known-catalogs/sugino.md](known-catalogs/sugino.md) — Sugino (2 entries)
- [known-catalogs/gb.md](known-catalogs/gb.md) — GB / G.B. Cycle Components (4 entries)
- [known-catalogs/atax.md](known-catalogs/atax.md) — ATAX / Guidons Philippe (1 entry)
- [known-catalogs/avocet.md](known-catalogs/avocet.md) — Avocet (1 entry)
- [known-catalogs/nitto.md](known-catalogs/nitto.md) — Nitto (3 entries)
- [known-catalogs/mks.md](known-catalogs/mks.md) — MKS / Mikashima pedals (2 entries: c. 1985 edition, Panasonic 1985-86 PB-20)
- [known-catalogs/kusuki.md](known-catalogs/kusuki.md) — Kusuki bars and stems (1 entry: Panasonic USA 1985-89 fitment, sources 417-421)
- [known-catalogs/lyotard.md](known-catalogs/lyotard.md) — Lyotard pedals (1 entry, c. 1977-81)
- [known-catalogs/motobecane.md](known-catalogs/motobecane.md) — Motobécane dealer spares catalogues (1 entry, May 1985; Nervar, Maillard, Atax and others)
- [known-catalogs/laprade.md](known-catalogs/laprade.md) — Laprade (1 entry)
- [known-catalogs/michelin.md](known-catalogs/michelin.md) — Michelin (1983 leaflet and earlier lists; Polish Wildgripper 1999/undated sheets, sources 434/435)
- [known-catalogs/irc.md](known-catalogs/irc.md) — IRC Polish-market 1999 catalogue, applied and validated (source 450)
- [known-catalogs/ofmega.md](known-catalogs/ofmega.md) — Ofmega (1 entry)
- [known-catalogs/sedis.md](known-catalogs/sedis.md) — Sedis (1 entry)
- [known-catalogs/selle-italia.md](known-catalogs/selle-italia.md) — Selle Italia (2 entries)
- [known-catalogs/selle-royal.md](known-catalogs/selle-royal.md) — Selle Royal (1 entry)
- [known-catalogs/selle-san-marco.md](known-catalogs/selle-san-marco.md) — Selle San Marco (1 entry)
- [known-catalogs/pearl-izumi.md](known-catalogs/pearl-izumi.md) — Pearl Izumi Flolite 100/200/300 saddles, source 462; distinct from LF Pearl
- [known-catalogs/vittoria.md](known-catalogs/vittoria.md) — Vittoria FET Kyokuto1985/1987 sections, sources487/488; applied and validated
- [known-catalogs/clement.md](known-catalogs/clement.md) — Clement (2 entries)
- [known-catalogs/sansin.md](known-catalogs/sansin.md) — Sansin / SunShine hubs (2 entries)
- [known-catalogs/wolber.md](known-catalogs/wolber.md) — Wolber (1 entry)
- [known-catalogs/wtb.md](known-catalogs/wtb.md) — Wilderness Trail Bikes 1994 components and price lists (source 519)
- [known-catalogs/swallow.md](known-catalogs/swallow.md) — Swallow Montello tubular tyre, Nashbar Spring 1988 (source 422)
- [known-catalogs/vredestein.md](known-catalogs/vredestein.md) — Vredestein (1 entry)
- [known-catalogs/hutchinson.md](known-catalogs/hutchinson.md) — Hutchinson HP22 (1982 / 1986 / 1989 bike catalogue evidence)
- [known-catalogs/panaracer.md](known-catalogs/panaracer.md) — Timbuk II fitment evidence; Panaracer USA 1997 tyre/rim brochure (source 433)
- [known-catalogs/solida.md](known-catalogs/solida.md) — Solida5171/5271, components12207/12208, applied and validated; Peugeot fitments,122mm technical key and unnamed-specimen limits
- [known-catalogs/strong.md](known-catalogs/strong.md) — Strong NS-3 seatpost12206/source504, applied and validated; Miyata/Bianchi fitments and NS-1/NS-3C identity limits
- [known-catalogs/stronglight.md](known-catalogs/stronglight.md) — Stronglight; includes recovered c. 1958 pages, source 444
- [known-catalogs/super-champion.md](known-catalogs/super-champion.md) — Super Champion derailleur leaflets and catalogues
- [known-catalogs/super-champion.md](known-catalogs/super-champion.md#tarif-10-janvier-1938--review-2026-11-24) — Rex derailleur range in the 1938 Super Champion tariff
- [known-catalogs/omas.md](known-catalogs/omas.md) — OMAS Big Sliding hubs and wheelsets, including the 1985 and 1988 Tunturi listings
- [known-catalogs/gipiemme.md](known-catalogs/gipiemme.md) — Gipiemme (10 entries)
- [known-catalogs/takagi.md](known-catalogs/takagi.md) — Takagi (1 entry)
- [known-catalogs/tange.md](known-catalogs/tange.md) — Tange (1 entry)
- [known-catalogs/kkt.md](known-catalogs/kkt.md) — KKT / Kyokuto (1 entry)
- [known-catalogs/cross-catalog-notes.md](known-catalogs/cross-catalog-notes.md) — notes spanning multiple brands: multi-brand retailer and importer catalogues (La Bicicletta Guida '96 and '99, Brügelmann 1972-82 / 1985 / 1988, Palo Alto, Bikecology, Holdsworth, Cyclo-Pedia, Ron Kitching, Ten Speed Drive, Bike Warehouse, Bike Nashbar No. 27 (1983) and Spring 1988, Falcon 1970 parts), La Bicicletta guides, dedupe passes, velobase title-fixup conventions
- [known-catalogs/roto.md](known-catalogs/roto.md) — Roto (1 entry)
- [known-catalogs/modolo.md](known-catalogs/modolo.md) — Modolo (3 entries, c. 1979, March 1986, 1990)
- [known-catalogs/tioga.md](known-catalogs/tioga.md) — Tioga1992 components (source362);1989/1991 reconciliation applied and validated (sources505/506), with configuration distinctions retained; missing1992 tyre pages documented
- [known-catalogs/titec.md](known-catalogs/titec.md) — Titec 1997 maker catalogue/dealer sheet; source499, applied and validated
- [known-catalogs/specialized.md](known-catalogs/specialized.md) — Specialized 1989 Components; source500, applied/validated, existing dates preserved
- [known-catalogs/spin.md](known-catalogs/spin.md) — Spin 1997 composite wheels, source 520
- [known-catalogs/ringle.md](known-catalogs/ringle.md) — Ringlé 1995 Racing Components; source501, applied/validated, separate road Zooka
- [known-catalogs/paul.md](known-catalogs/paul.md) — Paul Powerglide/Love Lever variants; sources502/503, applied/validated, existing dates preserved
- [known-catalogs/ukai.md](known-catalogs/ukai.md) — Ukai / Yanagihara Industrial rims (1 entry, 1980)
- [known-catalogs/hsin-lung.md](known-catalogs/hsin-lung.md) — Hsin Lung Priest handlebar, Rivendell No.4 (source 490)
- [known-catalogs/willow.md](known-catalogs/willow.md) — Willow chainrings, Rivendell No.4 (source 490)
- [known-catalogs/edco.md](known-catalogs/edco.md) — EDCO touring group (source 409); September 1994 Renn-Gruppe applied and validated (source 486)

When a new brand shows up for the first time, create
`known-catalogs/<brand-slug>.md` for it (title `# <Brand> catalogs processed
so far`, same entry format as the others) and add a line to the list above.
When recording a run, append to the one brand file it belongs to — don't
touch the others.
