---
id: SCH.store
kind: schema
entity: store
status: locked
updated: 2026-11-13
required: [id, kind, status, updated]
aliases: [schema.store]
sources:
  - "tác giả 13/11 (storage là kho thuần túy; từ điển Hà Tĩnh là điển hình)"
---
# schema · store

A store is a **pure lookup table** `locked 13/11`: data that laws and styles consult so the words on the page are right. It is not chosen per scene and carries no rule of its own. The Hà Tĩnh dictionary is the model case.

**Location:** `storage/STO.<name>.md`, one store per file. **Id:** `STO.<name>`; the old file name goes in `aliases`.

## Shape

Frontmatter: `id`, `kind: store`, `status`, `updated`, `aliases`, `used-by` (generated, optional). Body: one or more tables; **one entry per row**. A row may carry its own status (`chốt dd/mm`).

## Rules

1. A store holds data, not rules. How the data must be used is a law that points to the store with `data: [[STO.<name>]]`; the store never points back.
2. A store holds no story facts about one scene or one pair of characters; those live in the node (`relation`, `state`).
3. Not `config/` (framework parameters) and not `info/` (real-world information mentioned on the page, chosen per scene).
