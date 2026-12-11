# Catalogs processed so far

One entry per CSV. Records the source-data repairs (which live only in the
gitignored CSV) and the linking decisions, so they don't get re-litigated.
Link counts are as of the last load; regenerate to confirm.

Split by bike brand to keep each run's context small — **read only the
brand file(s) relevant to the catalog you're ingesting**, not all of them.
Cross-cutting fixes (matcher bugs, label normalization, DB-wide cleanups
that touched more than one brand) live separately:

- [known-catalogs/bianchi.md](known-catalogs/bianchi.md) — Bianchi (13 entries)
- [known-catalogs/battaglin.md](known-catalogs/battaglin.md) — Battaglin (1 entry)
- [known-catalogs/bottecchia.md](known-catalogs/bottecchia.md) — US September 1972 and Italian March 1991
- [known-catalogs/raleigh.md](known-catalogs/raleigh.md) — Raleigh (8 entries)
- [known-catalogs/motobecane.md](known-catalogs/motobecane.md) — Motobecane and MBK (including the partial MBK 1986/87 road edition and later source leads)
- [known-catalogs/kalkhoff.md](known-catalogs/kalkhoff.md) — Kalkhoff (1 entry)
- [known-catalogs/cinelli.md](known-catalogs/cinelli.md) — Cinelli (1 entry)
- [known-catalogs/colnago.md](known-catalogs/colnago.md) — Colnago (2 entries)
- [known-catalogs/derosa.md](known-catalogs/derosa.md) — De Rosa (1 entry)
- [known-catalogs/falcon.md](known-catalogs/falcon.md) — Falcon, including Eddy Merckx c.1973 (source 445)
- [known-catalogs/gazelle.md](known-catalogs/gazelle.md) — c.1982 Champion Mondial catalogue and German insert
- [known-catalogs/peugeot.md](known-catalogs/peugeot.md) — Peugeot (5 entries)
- [known-catalogs/zeus.md](known-catalogs/zeus.md) — Zeus (1 entry)
- [known-catalogs/schwinn.md](known-catalogs/schwinn.md) — 1971 US Hawaii catalogue and factory equipment sheets
- [known-catalogs/nishiki.md](known-catalogs/nishiki.md) — US 1987 catalogue assessed; ingestion pending
- [known-catalogs/pinarello.md](known-catalogs/pinarello.md) — c.1979, c.1982 and 1985 GITA loaded; 1970–1990 sources
- [known-catalogs/miyata.md](known-catalogs/miyata.md) — Miyata (9 entries)
- [known-catalogs/cross-catalog-notes.md](known-catalogs/cross-catalog-notes.md) — matcher/override bugs, label normalization, DB-wide dedupe sweeps (7 entries)

When a new bike brand shows up for the first time, create
`known-catalogs/<brand-slug>.md` for it (title `# <Brand> catalogs processed
so far`, same entry format as the others) and add a line to the list above.
When recording a run, append to the one brand file it belongs to; put
anything that affects the matcher/generator globally or touches multiple
brands' existing links in `cross-catalog-notes.md` instead.
