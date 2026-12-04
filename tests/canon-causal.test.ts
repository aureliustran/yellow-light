import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Dựng một cây nhỏ, chạy LAW.check.causal trên đó, đọc báo cáo.
function run(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'canon-causal-'));
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  const spec = fs.readFileSync(path.join('docs', 'framework', 'relationships.md'), 'utf8');
  fs.mkdirSync(path.join(root, 'docs', 'framework'), { recursive: true });
  fs.writeFileSync(path.join(root, 'docs', 'framework', 'relationships.md'), spec);
  try {
    return execFileSync('node', ['scripts/canon-check.mjs', '--law', 'causal', '--no-write', '--all'], { env: { ...process.env, CANON_ROOT: root }, encoding: 'utf8' });
  } catch (e: any) {
    return String(e.stdout);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

const fm = (o: Record<string, string>) => '---\n' + Object.entries(o).map(([k, v]) => `${k}: ${v}`).join('\n') + '\n---\n# x\n';
const base = {
  'content/core/axes/AX1.md': fm({ id: 'AX1', kind: 'axis' }),
  'content/world/characters/a/CH.a.md': fm({ id: 'CH.a', kind: 'character' }),
  'content/world/characters/a/beliefs/B.a-001.md': fm({ id: 'B.a-001', kind: 'belief', character: '"[[CH.a]]"', axis: 'AX1' }),
  'content/world/characters/a/beliefs/B.a-002.md': fm({ id: 'B.a-002', kind: 'belief', character: '"[[CH.a]]"', axis: 'AX1' }),
  'content/storylines/PAST/PAST.md': fm({ id: 'PAST', kind: 'node', parent: '"[[TREE]]"' }),
  'content/storylines/ROM/ROM.md': fm({ id: 'ROM', kind: 'node', parent: '"[[TREE]]"' }),
  'content/storylines/README.md': fm({ id: 'TREE', kind: 'node' }),
  // lá quá khứ sinh B.a-001
  'content/storylines/PAST/PAST-001.md': fm({ id: 'PAST-001', kind: 'event', parent: '"[[PAST]]"', date: '"2013-11"', 'belief-out': '["[[B.a-001]] (new)"]' }),
};

test('causal: a present event caused by a past leaf via the belief it forms is clean, and the past belief is carried', () => {
  const out = run({ ...base, 'content/storylines/ROM/ROM-001.md': fm({ id: 'ROM-001', kind: 'event', parent: '"[[ROM]]"', date: '"2025-03"', beliefs: '["[[B.a-001]]"]', 'caused-by': '["[[PAST-001]] (via [[B.a-001]])"]' }) });
  assert.match(out, /LAW\.check\.causal\s+lỗi\s+0 · cảnh báo\s+0/);
  assert.doesNotMatch(out, /PAST\.R2/);
});

test('causal: a cause later than its effect, a cause that is a belief, and a cycle are errors', () => {
  const out = run({
    ...base,
    'content/storylines/ROM/ROM-001.md': fm({ id: 'ROM-001', kind: 'event', parent: '"[[ROM]]"', date: '"2012-01"', 'caused-by': '["[[PAST-001]]"]' }),
    'content/storylines/ROM/ROM-002.md': fm({ id: 'ROM-002', kind: 'event', parent: '"[[ROM]]"', 'caused-by': '["[[B.a-002]]"]' }),
    'content/storylines/ROM/ROM-003.md': fm({ id: 'ROM-003', kind: 'event', parent: '"[[ROM]]"', 'caused-by': '["[[ROM-004]]"]' }),
    'content/storylines/ROM/ROM-004.md': fm({ id: 'ROM-004', kind: 'event', parent: '"[[ROM]]"', 'caused-by': '["[[ROM-003]]"]' }),
  });
  assert.match(out, /ROM-001\.md.*xảy ra sau ROM-001/);
  assert.match(out, /ROM-002\.md.*là belief, cần event \/ node/);
  assert.match(out, /vòng nhân quả/);
});

test('causal: via a belief the effect does not use is a warning; a belief formed in PAST with no edge to the present is a note', () => {
  const out = run({
    ...base,
    'content/storylines/ROM/ROM-001.md': fm({ id: 'ROM-001', kind: 'event', parent: '"[[ROM]]"', date: '"2025-03"', beliefs: '["[[B.a-002]]"]', 'caused-by': '["[[PAST-001]] (via [[B.a-001]])"]' }),
  });
  assert.match(out, /WARN.*ROM-001\.md.*via B\.a-001: ROM-001 không dùng B\.a-001/);
  const lone = run(base);
  assert.match(lone, /INFO.*PAST-001\.md.*PAST\.R2: B\.a-001/);
});

test('causal: a node may cause an event and be caused by one, across storylines', () => {
  const out = run({ ...base, 'content/storylines/ROM/ROM.md': fm({ id: 'ROM', kind: 'node', parent: '"[[TREE]]"', 'caused-by': '["[[PAST-001]] (via [[B.a-001]])"]', beliefs: '["[[B.a-001]]"]' }) });
  assert.match(out, /LAW\.check\.causal\s+lỗi\s+0 · cảnh báo\s+0/);
});
