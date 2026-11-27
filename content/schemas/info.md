---
id: SCH.info
kind: schema
entity: info
status: locked
updated: 2026-11-13
required: [id, kind, domain, status, updated]
aliases: [schema.info]
sources:
  - "tác giả 13/11 (info: thông tin theo thực tế được đề cập trong truyện; domain; leaf là .md chứa thông tin; trace từ event, node, style để gợi ý)"
---
# schema · info

Info is **real-world information that the story mentions on the page** `locked 13/11`: the memes of Thuyên's time for a humor scene, the property market when he thinks of delivery drones, the supply and demand chapter of the economics textbook Nhi gives him. It is not research for writing (that is style, `lib/`) and not a lookup table (that is a store, `storage/`).

Info only records what is true outside the story. It never decides whether a scene uses it: whoever plans or writes the scene retrieves it and suggests it to the writer.

## Location and ids

```
info/<domain>/INFO.<domain>.md          domain file
info/<domain>/INFO.<domain>.<name>.md   leaf: one topic per file; a leaf may group many items of one topic (INFO.humor.meme)
```

## Domain file

Frontmatter: `id`, `kind: info`, `domain`, `status`, `updated`, and where the domain may be used, at least one of:

| Field | Meaning |
| --- | --- |
| `styles` | styles (`REG.*`, `TEC.*`, `PAT.*`) whose scenes may use it (humor: the humor styles) |
| `nodes` | nodes whose events may use it (economics: the node where the topic comes up) |
| `_archive/nguon-v2/characters.yaml` | characters who may say or think it |

A leaf inherits the domain's scope and may narrow it.

## Leaf

Frontmatter: `id`, `kind: info`, `domain`, `status`, `updated`, `sources` (real sources, checked). Body: one section per item, each with:

| Field | Meaning |
| --- | --- |
| `fact` | what it is, as in reality: meaning, origin, how people use it |
| `valid` | when it existed or was current (`from`, peak). Checked at writing time against the event's date on the story calendar (2024–2025): an item not yet valid is not removed, it waits for the timeline (`LAW.check.info-valid`, warning) |
| `valid-from` | `YYYY-MM`: the machine-readable start of `valid`; omitted while the date is not checked |
| `known-by` | who would know it (an age group, a circle, a reader of a book) |
| `seen-in` | where it has appeared on the page; generated from events' `info` field, plus legacy chapters written by hand |

## Retrieval

For an event: its resolved style and node chain, its participants and date → domains whose `styles`, `nodes` or `_archive/nguon-v2/characters.yaml` match → leaves whose `valid` is before the date and whose `known-by` fits the participants → suggestions, with how often each item has been used. Written into the event's resolved block. The writer's choice goes into the event field `info` (`[[INFO.humor.meme#six seven]]`). `LAW.check.info-valid` warns when an item's `valid-from` is later than the event's `date` (story calendar 2024–2025). The suggestion list in the resolved block waits for resolved blocks to exist (`docs/framework/storylines.md`).
