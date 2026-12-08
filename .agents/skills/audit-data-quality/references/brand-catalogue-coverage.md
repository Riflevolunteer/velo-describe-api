# Brand-first catalogue coverage pass

Start with one component maker and its documented range. Use this pass to find
missing or weakly evidenced component records, even if no bike spec mentions
them, and to decide which catalogue sections or sources to review next. Use the
[shared audit workflow](../SKILL.md#workflow) for any subsequent reconciliation.

1. **Set the scope and take a baseline.** Resolve the maker to `component_brand`
   IDs. Check aliases, co-branding and changes of ownership in the notes before
   including related IDs. Limit the pass by category, period or market when
   useful. Use `scripts/db-query.js` with read-only queries for `component_detail`
   rows by brand ID, with category, title, description, dates and `source_ref`.
   Use `scripts/duplicate-report.js --brand=<brand>` for identity candidates.
   Bike-spec links can show which decisions affect recorded builds.

2. **Map catalogue coverage.** Cross-check `data_source`, the relevant
   [catalogue notes](../../ingest-component-catalog/references/known-catalogs.md)
   and [past source hunts](../../ingest-component-catalog/references/source-hunts.md).
   Include sources that the notes document even when no current component row
   points to them. `source_ref` records the source of the last source-driven
   change and can miss sources that confirmed existing data. For each known
   document, identify its edition, market, model year or print date, source ID
   if registered, and the pages or categories available, reviewed and reconciled.
   Track scan availability and review progress independently. A complete scan
   can be unreviewed or partly reconciled. A partial scan can be fully reconciled
   for the pages held. Preserve unknown review status where the notes are silent.
   Compare dated covers, contents and pages to distinguish editions from mirrors.

3. **Identify gaps by category and period.** Compare the documented offerings
   with DB rows. Separate a named model or variant missing from the DB from an
   interval with little evidence. Flag weak descriptions, conflicting dates,
   uncertain variants and duplicate candidates. Record the printed model code
   or other distinguishing clue, source locator and affected row IDs where
   known. A missing source or catalogue listing alone cannot establish a
   missing product or the bounds of its manufacture.

4. **Review held material, then seek targeted sources.** Check available,
   unreconciled pages likely to answer the gaps before looking for missing
   pages, distinct editions, maker parts books, dealer lists or technical
   sheets. Check past hunts before repeating a search. Rank candidates by the
   gaps they could resolve, the specificity of the evidence, and access to
   legible pages. Treat a catalogue listing without readable pages as a lead.
   Apply the [component evidence rule](../SKILL.md#evidence-required-to-add-a-component)
   when judging whether a source can support a new row.

5. **Leave a ranked handoff.** For each action, name the gap and affected rows
   or range, the document and edition, what is already covered, the pages or
   sections to obtain or review, and the reason it comes next. Record verified
   coverage and source leads in the existing notes and keep only concrete open
   actions in `TODO.md`. The pass ends with findings and proposed actions.
   Use [ingest-component-catalog](../../ingest-component-catalog/SKILL.md) when
   the user requests reconciliation or ingestion of a specific source.
