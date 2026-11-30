---
id: SCH.object
kind: schema
entity: object
status: proposed
updated: 2026-11-10
required: [id, kind, status, updated, aliases]
aliases: [schema.object]
sources:
  - "[[proposals/kien-truc-framework|kien-truc-framework.md §4]]"
---
# schema · object

A meaningful object (recurring, symbolic, or evidence). **Location:** `world/objects/OBJ-NNN.md`, or inline in a setting when minor. **Id:** `OBJ-NNN`.

Sections: `identity` (what it is, whose at first) · `meaning` (what it carries; related axis or belief) · `exports`.

Where it appears, changes hands or changes meaning is an **event** (`changes`), not written here.

## Operators `agreed 01/12`

Used by generators ([workflow](../../docs/framework/workflow.md)). The `post` is the criterion of this tool.

| Operator | Does | pre | post |
| --- | --- | --- | --- |
| `Recur(ctx, at) Beat` | the object appears again | it exists at `ctx.Date` and is in the hands of someone present | it adds exactly one meaning not carried before |
