import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Dựng một cây nhỏ, chạy LAW.check.cardinality trên đó, đọc báo cáo.
function run(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'canon-card-'));
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  const spec = fs.readFileSync(path.join('docs', 'framework', 'relationships.md'), 'utf8');
  fs.mkdirSync(path.join(root, 'docs', 'framework'), { recursive: true });
  fs.writeFileSync(path.join(root, 'docs', 'framework', 'relationships.md'), spec);
  try {
    return execFileSync('node', ['scripts/canon-check.mjs', '--law', 'cardinality', '--no-write', '--all'], { env: { ...process.env, CANON_ROOT: root }, encoding: 'utf8' });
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
  'content/world/characters/b/CH.b.md': fm({ id: 'CH.b', kind: 'character' }),
  'content/world/characters/a/beliefs/B.a-001.md': fm({ id: 'B.a-001', kind: 'belief', character: '"[[CH.a]]"', axis: 'AX1' }),
  'content/world/characters/a/beliefs/B.a-002.md': fm({ id: 'B.a-002', kind: 'belief', character: '"[[CH.a]]"', axis: 'AX1' }),
  'content/world/characters/b/beliefs/B.b-001.md': fm({ id: 'B.b-001', kind: 'belief', character: '"[[CH.b]]"', axis: 'AX1' }),
  'content/storylines/N/N.md': '---\nid: N\nkind: node\nparent: "[[TREE]]"\n---\n# N\n',
  'content/storylines/README.md': fm({ id: 'TREE', kind: 'node' }),
  'content/storylines/N/N.A/N.A.md': fm({ id: 'N.A', kind: 'node', parent: '"[[N]]"', participants: '["[[CH.a]]"]', axes: '[AX1]', beliefs: '["[[B.a-001]]", "[[B.a-002]]"]' }) + '\n### N.A.G1 · một\n\n### N.A.G2 · hai\n',
};

test('cardinality: a node and an event may use many beliefs; an event may serve two goals of its owner', () => {
  const out = run({ ...base, 'content/storylines/N/N.A/N.A-001.md': fm({ id: 'N.A-001', kind: 'event', parent: '"[[N.A]]"', serves: '["[[N.A#^G1]]", "[[N.A#^G2]]"]', beliefs: '["[[B.a-001]]", "[[B.a-002]]"]' }) });
  assert.match(out, /LAW\.check\.cardinality\s+lỗi\s+0 · cảnh báo\s+0/);
});

test('cardinality: serving a missing goal, a goal of another node, or nothing is an error', () => {
  const out = run({
    ...base,
    'content/storylines/N/N.B/N.B.md': fm({ id: 'N.B', kind: 'node', parent: '"[[N]]"', participants: '["[[CH.a]]"]', axes: '[AX1]' }) + '\n### N.B.G1 · một\n',
    'content/storylines/N/N.A/N.A-001.md': fm({ id: 'N.A-001', kind: 'event', parent: '"[[N.A]]"', serves: '["[[N.A#^G9]]"]' }),
    'content/storylines/N/N.A/N.A-002.md': fm({ id: 'N.A-002', kind: 'event', parent: '"[[N.A]]"', serves: '["[[N.B#^G1]]"]' }),
    'content/storylines/N/N.A/N.A-003.md': fm({ id: 'N.A-003', kind: 'event', parent: '"[[N.A]]"' }),
  });
  assert.match(out, /N\.A-001\.md.*không có mục tiêu N\.A\.G9/);
  assert.match(out, /N\.A-002\.md.*không phải node chủ/);
  assert.match(out, /N\.A-003\.md.*thiếu serves/);
});

test('cardinality: a node belief must belong to a participant', () => {
  const out = run({ ...base, 'content/storylines/N/N.C/N.C.md': fm({ id: 'N.C', kind: 'node', parent: '"[[N]]"', participants: '["[[CH.a]]"]', axes: '[AX1]', beliefs: '["[[B.b-001]]"]' }) });
  assert.match(out, /N\.C\.md.*B\.b-001 của CH\.b, không phải người tham gia/);
});
