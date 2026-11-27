---
id: SCH.goal
kind: schema
entity: goal
status: proposed
updated: 2026-11-28
required: [id, statement, serves]
sources:
  - "[[docs/framework/storylines|docs/framework/storylines.md (10/11)]]"
---
# schema · goal

A goal of a node, decomposed down the tree. See [storylines](../../docs/framework/storylines.md#node).

**Location:** inline in the node file, section `goals`, heading `### <node>.G<n>` with block id `^G<n>`. **Id:** `<node>.G<n>` (`ROM.TN.G2`).

| Field | Meaning |
| --- | --- |
| `statement` | one sentence, Vietnamese |
| `serves` | one goal of the parent node; for a storyline root, one or more axes `AX` |
| `phase` | phases in which it is pursued |
| `done-when` | observable condition |

Generated: `served-by` (child goals and events; an event serving several goals counts for each, [relationships](../../docs/framework/relationships.md#goals-served-by-an-event-locked-2811)), coverage gaps (`LAW.check.goal-coverage`). An event links a goal as `[[<node>#^G<n>]]`.
