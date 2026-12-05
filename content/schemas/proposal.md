---
id: SCH.proposal
kind: schema
entity: proposal
status: proposed
updated: 2026-11-19
required: [id, kind, status, updated, touches]
aliases: [schema.proposal]
sources:
  - "[[proposals/kien-truc-framework|kien-truc-framework.md §13.6]]"
---
# schema · proposal

An unapproved proposal. **Location:** `content/proposals/<descriptive-name>.md` (folder was `de-xuat/` until 19/11); once merged, `proposals/_merged/`. **Id:** `PROP-NNN` in the frontmatter (the file keeps its descriptive name, recorded in `aliases` with the old `de-xuat/` path). Questions it raises are `Q-NNN`.

Header: `status` (`proposed` · `agreed` · `superseded`), `touches` (entities affected), `by` (session: arch, ROM, THR, PAST…).

Sections: `summary` (3 lines) · `options` (table: intervention level, gains, losses) · `recommendation` · `impact` (which earlier decisions change) · `questions` (new `Q-`). Optional, written when the proposal comes from the service ([workflow](../../docs/framework/workflow.md)): `dropped` (table: item, reason) · `trace` (one row per candidate).

Rule: a proposal is **never** a source of canon. When the author decides, the content goes into the target entities (with a `D-`), the file moves to `_merged/` and records `merged-into`.
