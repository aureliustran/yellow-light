---
id: SCH.belief
kind: schema
entity: belief
status: agreed
updated: 2026-11-13
required: [id, character, cluster, status]
aliases: [schema.belief]
sources:
  - "[[proposals/kien-truc-framework|kien-truc-framework.md §5]]"
  - "hội thoại 10/11 (hai lớp, tham chiếu, ngộ nhận và diễn giải)"
---
# schema · belief

A belief (old `NT-`): what a character holds about self, others or the world, produced by personality meeting a wound, consumed by present events.

**Location:** one file per belief, `world/characters/<id>/beliefs/B.<id>-NNN.md` (file name = id) `locked 13/11`; the package file `CH.<id>.beliefs.md` stays as the **index** (clusters with their shared definition, `members`, merged or moved numbers). **Id:** `B.<character id>-<NNN>`, numbered within the character (`-`, not `:`: Obsidian reads `B.thuyen:024` as a URL scheme, 11/11) (adding a belief to one character never shifts another's numbers) `locked 11/11`; link `[[B.thuyen-024]]`. Old global codes: `BL-001…035` → `B.thuyen-001…035` (giữ số); `BL-040…045` → `B.nhi-001…006`; `BL-050` → `B.vu-001`; `NT-nn` kept as aliases.

## Place in the loop `locked 13/11`

A belief is the **conclusion a character draws after a result**: a claim about self, others or the world ("X is so"). It answers "what does that mean?". It can be false, which is why its definition says where it is half true. It is used **inward**: monologue and self-reflection. It changes only through reflection on a result (new belief, upgrade, or change).

It is **not** a value: a value is the criterion used before an action ("X is worth more than Y"). Boundary, tests and rules: [[docs/framework/model|model]] *Axis → belief → value*; `schemas/value.md`. A belief never links to a value.

**Designed from an axis.** The writer defines the axis; a belief is that axis bent by the character's personality and by the purpose the character is built for. `axis` is required. `PAST` writes the events in which the belief forms (`formed`); the present consumes it.

## Two layers `agreed 10/11`

| Layer | Required | Content |
| --- | --- | --- |
| **definition** | yes | What the belief means, from the author's side: the core proposition, why it is half true, what it protects, what it costs. May cite a reference (`ref`). No separate title or slogan line: the definition carries the meaning |
| **monologue** | optional | The belief described **as the character thinks it**, written only when the character sees it. A design tool: it tells the writer how the belief surfaces and is narrated in the story. Copying its words onto the page is optional. Field `seen`: `thay` (has words) · `nua` (surfaces, then denied) · `khong` (shows only in behaviour; no monologue). `seen` may change by phase |

The monologue keeps the **design register** (compound words, a complete chain of reasoning); it is **not** adjusted to the character's voice. Adapting it to the voice happens only when a scene is written `locked 10/11`.

Stages are the trace of the loop: each stage is one upgrade or change, and points to the event that produced it (`formed`). A monologue may have **stages**, each tagged with an age or phase:
- `ngo-nhan` (misconception): the child's conclusion, usually an accusation, drawn straight from the wound.
- `dien-giai` (interpretation): the same belief re-derived later through the objective lens, more general and more defensible.

`seen` describes **only what the character sees**. It never limits what the reader is told: a belief with `seen: khong` can still reach the reader through narration, details, behaviour, or another character's POV, under the hide-or-tell rules ([[LAW.disclosure.purpose]]) `agreed 10/11`.

An innate psychological effect that the character holds no thought about is **not a belief**: it goes to a function (`FN.*`) as a definition only.

## File shape `locked 13/11`

Frontmatter (`id`, `kind: belief`, `status`, `updated`, `character: [[CH.<id>]]`, `aliases` for old codes, `cluster: C<n>`, `axis`, `index: [[CH.<id>.beliefs]]`). Body: `# <id>`, then one bullet per field below (`definition`, `ref`, `deviation`, `seen`, `monologue`, `other-face`, `age`, `design`, `parent`, `origin`, `formed`, `consumed`, `status-note`). `cluster`, `axis` and `status` live in the frontmatter only. Checked by `LAW.check.entity-file`: file name = id, the index lists it, `definition` present, `axis` present (warning when missing).

## Fields

| Field | Meaning |
| --- | --- |
| `definition` | the definition layer, prose; its first sentence states the belief (used by tables and indexes) |
| `ref` | optional: `câu` (verbatim quote, with source and link checked) or `ý` (concept, author and work). Never copied onto the page; no character speaks it (same convention as `_archive/tuyen/goc.md` "Họ ý") |
| `deviation` | where the character bends the reference, and which personality trait does the bending |
| `seen` | `thay` · `nua` · `khong`, per phase if it changes |
| `monologue` | stages `ngo-nhan` / `dien-giai`, each with age or phase: the belief in the character's own thinking (design tool; on-page use optional) |
| `other-face` | what makes it false or void |
| `axis` | the axis `AX` it is designed from (required, at least one) |
| `age` | the age or phase at which it forms; names the row of the character's existential table (`CH.<id>.voice`, section `existential`) `locked 13/11`, replacing the old `EXL` step |
| `design` | why the belief exists in the building of the character: which axis is bent, which trait bends it, which arc or phase it serves `locked 13/11` |
| `parent` | for a tactic: the core belief it derives from |
| `cluster` | the cluster (`C<n>`) the belief answers; one primary cluster, others noted after it |
| `origin` | the past event that produced it (`[[PAST.T-031]]`); being replaced by `formed` as PAST is rewritten |
| `formed` | the PAST events in which the belief forms; one per stage when it is upgraded or changed `locked 13/11` |
| `status` | `config/statuses.md` |

`consumed-by` is generated from the `beliefs` field of events and nodes (a node or event may list many beliefs, [relationships](../../docs/framework/relationships.md#beliefs-in-nodes-and-events-locked-2811)); view: `_views/belief-usage.md`. A belief no event consumes is listed as *waiting*: a candidate for planning.

**Clusters** `agreed 10/11`: beliefs are grouped by the existential question the character answers, not by axis. Each cluster is a `## C<n> · <name>` section in the index file with `question`, `root`, `axes`, a shared `definition` and a `members` line (links, in age order); the members themselves are the belief files. A cluster may be definition-only (a question the character never asks, all `seen: khong`).

**Mirrors** `agreed 10/11`: a contrast between two characters' beliefs lives in the `mirror` section of their relationship node (e.g. [[ROM.TN]]), never inside either character's beliefs. A belief describes only its own side and does not link to the mirror; the mirror links to the beliefs.

A belief shared by several characters still has **one** owning character; others `uses` it.

## Operators `agreed 01/12`

Used by generators ([workflow](../../docs/framework/workflow.md)). The `post` is the criterion of this tool.

| Operator | Does | pre | post |
| --- | --- | --- | --- |
| `Turn(ctx, situation) Beat` | a wound or a result turns into this conclusion, in a new situation | formed before `ctx.Date` | all three present: half true, what it covers, what it costs |
