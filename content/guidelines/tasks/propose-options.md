---
id: GUIDE.task.propose-options
kind: guide
status: draft
updated: 2026-12-01
sources:
  - "_archive/nguon-v2/quy-trinh.md §4.2, §4.3"
---
# Task: propose options

**Trigger:** "nghĩ cách xử lý …", "có những hướng nào cho …", "dựng kho cho …", "thiết kế sự kiện …".

## Input
The problem; the entities it touches (find them by id).

## Steps
Method: GUIDELINES rule 10 and [workflow](../../../docs/framework/workflow.md).

1. Write the **effect** in one or two lines before reading material.
2. Read only the entities the problem touches, plus their laws (`rules-for` view), open questions on them, and the published chapters around the date. Split the author's input into **decisions** (recorded verbatim through `record-decision`) and **materials** (ideas, references: candidate parameters, never a template to fill).
3. Pick or draft a generator for the effect (`engine/`; a new one is `proposed`). Run the service with its default algorithm ([workflow](../../../docs/framework/workflow.md#service-agreed-0112): dispatch, the enumerate funnel, select by ordered criteria, one choice plus the most different alternative per slot). Its budget is a ceiling, not a quota.
4. Write `proposals/PROP-NNN.md` (schema `proposal`): problem; options (intervention level, light to very strong, stays one axis), each with gains and losses; which decisions each option touches; which options exclude each other; a recommendation; `dropped` (what, why); `trace`; questions for the author as new `Q-`.
5. For character or register work, use the skills `den-vang-nhan-vat`, `den-vang-van-phong`; for causal changes across many chapters, `den-vang-tong-hop-cot-truyen`.

## Output
One proposal file; new `Q-`.

## Checks
Every option names the decisions it touches; there is a recommendation; a `trace` and a `dropped` section exist (or the proposal says why nothing was dropped); no input list is mapped one to one onto slots without a stated reason; no canon file was changed.

## Stop and ask
Always: a proposal ends with the author. Decisions they give during the work go through `record-decision` at once, never stay inside the proposal. Corrections change the work (generator, parameters, choice), never become a scoring table.
