---
id: GUIDE.task.sync-blueprint
kind: guide
status: draft
updated: 2026-11-10
sources:
  - "[[docs/framework/blueprints|docs/framework/blueprints.md]]"
---
# Task: sync a blueprint with its chapter

**Trigger:** after writing; after the author edits a chapter; `LAW.check.bp-drift` or `bp-anchor` reports.

## Steps
1. Read the chapter and its blueprint.
2. Update the blueprint to the chapter **as written**: scenes cut, added, reordered; events whose role changed; anchors (first sentence of each scene, verbatim).
3. Events that reached the page but are not in canon: list them in the blueprint's `gaps` (node + one line). Run `add-event` only for the node the task is about; the rest wait for the author or for migration. This keeps the read narrow.
4. Set `stage: synced` and `synced-hash` (format in `content/schemas/blueprint.md`).

## Output
A blueprint that tells the truth about the chapter.

## Checks
No `bp-anchor`, `bp-drift`, `bp-coverage` findings for this chapter.

## Stop and ask
Never edit the chapter to match the blueprint. New canon on the page goes to the author.

## First sync of already written chapters
Build the blueprint backwards from the text (scenes, events, anchors), then sync as above. If an older plan exists for the chapter (`content/proposals/*plan*`), read its part for this chapter and record every difference between plan and text in `gaps`; the text wins.

## Transitional
Until `content/plans/` exists, the blueprint is `content/proposals/BP.<edition>.<nn>.md` (see the transitional table in `content/GUIDELINES.md`).
