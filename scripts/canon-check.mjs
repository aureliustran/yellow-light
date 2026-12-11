#!/usr/bin/env node
// canon:check v1 — bộ chạy luật cho content/ (xem content/proposals/kien-truc-framework.md §12).
// Không phụ thuộc gói ngoài. Quét content/**/*.md, chạy luật, sinh view.
//
//   node scripts/canon-check.mjs                    chạy mọi luật + sinh view
//   node scripts/canon-check.mjs --law resolve      chỉ một luật (khớp theo đuôi id)
//   node scripts/canon-check.mjs --target config    chỉ file dưới một đường dẫn
//   node scripts/canon-check.mjs --no-write         không ghi view
//   node scripts/canon-check.mjs --strict           cảnh báo cũng làm lệnh thất bại
//
// Luật cấu trúc ở đây là mã; B3+ chuyển thành file LAW.check.*.md trong content/rules/check/.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// CANON_ROOT: chạy trên một cây khác (bài kiểm dùng thư mục tạm).
const ROOT = process.env.CANON_ROOT ? path.resolve(process.env.CANON_ROOT) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');

// ---------- cấu hình ----------
// Thư mục đã chuyển sang khuôn mới: lỗi là error. Ngoài danh sách này (legacy) chỉ là warn.
const MIGRATED = ['config', 'schemas', 'guidelines', 'docs', 'world', 'core', 'storylines'];
const MIGRATED_FILES = ['GUIDELINES.md'];
// Không quét, hoặc không sinh cạnh.
const SKIP_DIRS = new Set(['.obsidian', '_views', '_archive', 'node_modules', '.git']);
const GENERATED = new Set(['symbols.md']);
// Thư mục mà liên kết treo không bị báo (tư liệu cũ).
const RESOLVE_EXEMPT = ['assets', 'kho'];
const PHASES = ['OPEN', 'P1', 'P2', 'BREAK', 'AFTER', 'POST'];
// Trường bắt buộc theo kind: đọc từ content/schemas/*.md (`entity`, `required`, `required-one-of`).
// Chỉ `schema` được khai sẵn ở đây để tự kiểm chính các file schema.
const REQUIRED_BY_KIND = { schema: ['id', 'kind', 'entity', 'status', 'updated', 'required'] };
const REQUIRED_ONE_OF = {};
const listProp = (v) => (v ? v.replace(/^\[|\]$/g, '').split(',').map((x) => x.trim()).filter(Boolean) : []);
const STATUSES = new Set(['page', 'locked', 'delegated', 'agreed', 'proposed', 'draft', 'raw', 'superseded', 'conflict', 'needs-decision']);
const STABILITY = { page: 6, locked: 5, delegated: 5, agreed: 4, proposed: 3, draft: 2, raw: 1, superseded: 0 };

// ---------- đối số ----------
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const FLAG = (name) => args.includes(name);
const ONLY_LAW = opt('--law');
const ONLY_TARGET = opt('--target');
const WRITE = !FLAG('--no-write');
const STRICT = FLAG('--strict');

// ---------- quét ----------
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), out); }
    else if (e.name.endsWith('.md')) out.push(path.join(dir, e.name));
  }
  return out;
}

function splitFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: null, body: text, bodyStart: 0 };
  return { fm: m[1], body: text.slice(m[0].length), bodyStart: m[0].split('\n').length - 1 };
}

function parseFm(raw) {
  const props = {};
  if (!raw) return props;
  const lines = raw.split(/\r?\n/);
  let key = null;
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) { key = kv[1]; props[key] = kv[2].trim(); continue; }
    const li = line.match(/^\s+-\s+(.*)$/);
    if (li && key) props[key] = (props[key] ? props[key] + ', ' : '') + li[1].trim();
  }
  return props;
}

const LINK_RE = /\[\[([^\]\n]+?)\]\]/g;
function parseLinkTarget(inner) {
  // bỏ khối giọng [[ht: … || …]] và nhãn [[CẦN CHỐT: …]] — không phải wikilink
  if (/^\s*[^\]|]*:\s/.test(inner) || inner.includes('||')) return null;
  const noAlias = inner.split('|')[0];
  const [target, heading] = noAlias.split('#');
  const t = target.trim();
  if (!t) return null;
  return { target: t, heading: heading ? heading.trim() : null, alias: inner.includes('|') };
}

function stripCode(body) {
  // thay code block và inline code bằng khoảng trắng cùng độ dài dòng để giữ số dòng
  return body
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length));
}

const DOCS = path.join(ROOT, 'docs');
const files = [...walk(CONTENT).filter((p) => !GENERATED.has(path.relative(CONTENT, p).replace(/\\/g, '/'))), ...walk(DOCS)];
const items = files.map((abs) => {
  // content/ → đường dẫn tính từ content/; docs/ → giữ tiền tố docs/ (top = 'docs')
  const inDocs = abs.startsWith(DOCS + path.sep);
  const rel = (inDocs ? path.relative(ROOT, abs) : path.relative(CONTENT, abs)).replace(/\\/g, '/');
  const text = fs.readFileSync(abs, 'utf8');
  const { fm, body, bodyStart } = splitFrontmatter(text);
  const props = parseFm(fm);
  const base = path.basename(rel, '.md');
  const top = inDocs ? 'docs' : rel.includes('/') ? rel.split('/')[0] : '(root)';
  const id = props.id || (base === 'README' || top === 'posts' ? rel.replace(/\.md$/, '') : base);
  const title = (body.match(/^#\s+(.+)$/m) || [null, base])[1].trim();
  return { abs, rel, text, fm, body, bodyStart, props, base, top, id, title, hasFm: fm !== null };
});

for (const it of items) {
  if (it.props.kind !== 'schema' || !it.props.entity) continue;
  REQUIRED_BY_KIND[it.props.entity] = listProp(it.props.required);
  const one = listProp(it.props['required-one-of']);
  if (one.length) REQUIRED_ONE_OF[it.props.entity] = one;
}

// ---------- bảng tra ----------
const byKey = new Map(); // khóa → [item]
function reg(key, it) { if (!key) return; (byKey.get(key) || byKey.set(key, []).get(key)).push(it); }
for (const it of items) {
  reg(it.base, it); reg(it.id, it); reg(it.rel.replace(/\.md$/, ''), it);
  const al = (it.props.aliases || '').replace(/^\[|\]$/g, '').split(',').map((s) => s.trim()).filter(Boolean);
  for (const a of al) reg(a, it);
}
function resolve(target) {
  const direct = byKey.get(target);
  if (direct) return [...new Set(direct)];
  // khớp theo đuôi đường dẫn: lib/style/x ↔ content/lib/style/x.md
  const hits = items.filter((it) => it.rel.replace(/\.md$/, '').endsWith('/' + target) || it.rel.replace(/\.md$/, '') === target);
  return hits;
}
const migrated = (it) => MIGRATED.includes(it.top) || MIGRATED_FILES.includes(it.rel);
const sev = (it) => (migrated(it) ? 'error' : 'warn');

// ---------- trích liên kết ----------
for (const it of items) {
  it.links = []; // {target, heading, alias, line, where: 'fm:<prop>' | 'body', inTable}
  // frontmatter
  if (it.fm) {
    const fmLines = it.fm.split(/\r?\n/);
    let key = null;
    fmLines.forEach((line, i) => {
      const kv = line.match(/^([A-Za-z_][\w-]*):/);
      if (kv) key = kv[1];
      for (const m of line.matchAll(LINK_RE)) {
        const p = parseLinkTarget(m[1]);
        if (p) it.links.push({ ...p, line: i + 2, where: 'fm:' + key, inTable: false });
      }
    });
  }
  const clean = stripCode(it.body).split(/\r?\n/);
  clean.forEach((line, i) => {
    const inTable = /^\s*\|/.test(line);
    for (const m of line.matchAll(LINK_RE)) {
      const p = parseLinkTarget(m[1]);
      if (p) it.links.push({ ...p, line: it.bodyStart + i + 1, where: 'body', inTable });
    }
  });
}

// tham chiếu bằng đường dẫn: `tuyen/goc.md §2` và [text](x.md). Chỉ dùng cho đồ thị (cạnh 'ref'), không kiểm treo vì file cũ hay trỏ sai.
const REF_RES = [/`([A-Za-z0-9_.\/-]+\.md)(?:\s*§[^`]*)?`/g, /\]\(([^)\s#]+\.md)(?:#[^)]*)?\)/g];
for (const it of items) {
  it.refs = new Set();
  const text = it.body;
  for (const re of REF_RES) for (const m of text.matchAll(re)) {
    const t = m[1].replace(/^(\.\.?\/)+/, '').replace(/^(docs|content)\//, '').replace(/\.md$/, '');
    const hits = resolve(t);
    if (hits.length === 1 && hits[0] !== it) it.refs.add(hits[0]);
  }
}

// ---------- luật ----------
const findings = []; // {law, severity, file, line, msg}
const add = (law, severity, it, line, msg) => findings.push({ law, severity, file: it.rel, line: line || 1, msg });
const LAWS = [];
const law = (id, fn) => LAWS.push({ id, fn });

law('LAW.check.unique-id', () => {
  const ids = new Map();
  for (const it of items) {
    if (!it.props.id) continue;
    (ids.get(it.props.id) || ids.set(it.props.id, []).get(it.props.id)).push(it);
  }
  for (const [id, list] of ids) if (list.length > 1) for (const it of list) add('LAW.check.unique-id', sev(it), it, 1, `id "${id}" trùng với ${list.filter((x) => x !== it).map((x) => x.rel).join(', ')}`);
  const bases = new Map();
  for (const it of items) { if (it.base === 'README' || it.base === 'convert' || it.top === 'docs') continue; (bases.get(it.base) || bases.set(it.base, []).get(it.base)).push(it); }
  for (const [b, list] of bases) if (list.length > 1) for (const it of list) add('LAW.check.unique-id', 'warn', it, 1, `tên file "${b}" trùng với ${list.filter((x) => x !== it).map((x) => x.rel).join(', ')}`);
});

law('LAW.check.resolve', () => {
  for (const it of items) {
    if (RESOLVE_EXEMPT.includes(it.top)) continue;
    for (const l of it.links) {
      const hits = resolve(l.target);
      if (hits.length === 0) add('LAW.check.resolve', sev(it), it, l.line, `liên kết treo [[${l.target}]]`);
      else if (hits.length > 1) add('LAW.check.resolve', 'warn', it, l.line, `liên kết mơ hồ [[${l.target}]] → ${hits.map((h) => h.rel).join(', ')}`);
    }
  }
});

// Link markdown tương đối [x](a/b.md): chỉ kiểm ở phần đã chuyển (file cũ hay trỏ sai).
law('LAW.check.source-path', () => {
  // sources: mục viết dạng đường dẫn .md mà không phải liên kết thì phải trỏ tới file có thật (kể cả ngoài content/)
  for (const it of items) {
    if (!it.fm || it.top === '_archive') continue;
    const lines = it.fm.split(/\r?\n/);
    let on = false;
    lines.forEach((line, i) => {
      const kv = line.match(/^([A-Za-z_][\w-]*):/);
      if (kv) on = kv[1] === 'sources';
      if (!on || /\[\[/.test(line)) return;
      const m = line.replace(/^\s*-\s*/, '').replace(/^sources:\s*/, '').replace(/^"|"$/g, '').match(/^([^\s§(*"<]+\.md)\b/);
      if (!m) return;
      const tok = m[1].replace(/^content\//, '');
      const ok = resolve(tok.replace(/\.md$/, '')).length > 0 || fs.existsSync(path.join(ROOT, m[1])) || fs.existsSync(path.join(CONTENT, tok));
      if (!ok) add('LAW.check.source-path', 'warn', it, i + 2, `sources trỏ file không có: ${m[1]}`);
    });
  }
});

law('LAW.check.entity-file', () => {
  // belief và value là file riêng: tên file = id, id đúng khuôn, nhân vật khớp, mục lục (index) có liệt kê
  for (const it of items) {
    const kind = it.props.kind;
    if (kind !== 'belief' && kind !== 'value') continue;
    const P = kind === 'belief' ? 'B' : 'V';
    const m = it.props.id && it.props.id.match(new RegExp('^' + P + '\\.([a-z]+)-\\d{3}$'));
    if (!m) { add('LAW.check.entity-file', 'error', it, 1, `id "${it.props.id}" sai khuôn ${P}.<nhân vật>-NNN`); continue; }
    if (it.base !== it.props.id) add('LAW.check.entity-file', 'error', it, 1, `tên file "${it.base}" khác id "${it.props.id}"`);
    if (!new RegExp('\\[\\[CH\\.' + m[1] + '\\]\\]').test(it.props.character || '')) add('LAW.check.entity-file', 'error', it, 1, `character phải là [[CH.${m[1]}]]`);
    const idx = (it.props.index || '').match(/\[\[([^\]|#]+)/);
    const target = idx && resolve(idx[1].trim())[0];
    if (!target) { add('LAW.check.entity-file', 'error', it, 1, 'thiếu index trỏ tới mục lục của gói'); continue; }
    const need = kind === 'belief' ? 'definition' : 'statement';
    if (!new RegExp('^- \\*\\*' + need + ':\\*\\*', 'm').test(it.body)) add('LAW.check.entity-file', 'error', it, 1, `thiếu mục \`- **${need}:**\` trong thân file`);
    if (!target.links.some((l) => l.target === it.props.id)) add('LAW.check.entity-file', 'error', it, 1, `mục lục ${target.rel} không liệt kê ${it.props.id}`);
  }
});

law('LAW.check.value-from', () => {
  // mỗi value có from (frontmatter) trỏ tới ít nhất một niềm tin có thật
  const beliefIds = new Set(items.filter((it) => it.props.kind === 'belief').map((it) => it.props.id));
  for (const it of items) {
    if (it.props.kind !== 'value') continue;
    const refs = [...(it.props.from || '').matchAll(/B\.[a-z-]+?-\d{3}/g)].map((m) => m[0]);
    if (!refs.length) add('LAW.check.value-from', 'error', it, 1, `${it.props.id} không có from trỏ tới niềm tin`);
    for (const r of refs) if (!beliefIds.has(r)) add('LAW.check.value-from', 'error', it, 1, `${it.props.id}: from trỏ niềm tin không có: ${r}`);
  }
});

law('LAW.check.belief-value', () => {
  // niềm tin không trỏ tới value (cả file belief lẫn mục lục niềm tin)
  for (const it of items) {
    if (it.props.kind !== 'belief' && !/\.beliefs$/.test(it.base)) continue;
    it.body.split(/\r?\n/).forEach((line, i) => {
      const m = line.match(/(^|[^A-Za-z0-9.])V\.[a-z-]+?-\d{3}/);
      if (m) add('LAW.check.belief-value', 'error', it, it.bodyStart + i + 1, 'niềm tin trỏ tới value (chỉ value được trỏ về niềm tin)');
    });
  }
});

law('LAW.check.method-from', () => {
  // hàm kiểu method phải trỏ về ít nhất một value có thật; type chỉ nhận innate | method
  const valueIds = new Set();
  for (const it of items) if (it.props.kind === 'value') valueIds.add(it.props.id);
  for (const it of items) {
    if (it.props.kind !== 'function' || !it.props.type) continue;
    if (!['innate', 'method'].includes(it.props.type)) { add('LAW.check.method-from', 'error', it, 1, `type "${it.props.type}" không hợp lệ (innate | method)`); continue; }
    const refs = [...(it.props.from || '').matchAll(/V\.[a-z-]+?-\d{3}/g)].map((m) => m[0]);
    if (it.props.type === 'innate') { if (refs.length) add('LAW.check.method-from', 'error', it, 1, 'hàm innate không sinh từ value, bỏ from'); continue; }
    if (!refs.length) add('LAW.check.method-from', 'error', it, 1, 'hàm method thiếu from trỏ về value');
    for (const r of refs) if (!valueIds.has(r)) add('LAW.check.method-from', 'error', it, 1, `from trỏ value không có: ${r}`);
  }
});

law('LAW.check.style-ref', () => {
  // map style ở đầu node / giao điểm phải trỏ tới style kind bundle có thật
  for (const it of items) {
    if (!it.props.style || !['node', 'intersection'].includes(it.props.kind)) continue;
    for (const m of it.props.style.matchAll(/(default|OPEN|P1|P2|BREAK|AFTER|POST)\s*:\s*([A-Za-z0-9.+-]+)/g)) {
      const hit = resolve(m[2])[0];
      if (!hit || hit.props.kind !== 'style' || hit.props.grain !== 'bundle') add('LAW.check.style-ref', 'error', it, 1, `style ${m[1]}: "${m[2]}" không phải register (style bundle) có thật`);
    }
  }
});

law('LAW.check.default-style', () => {
  // tình tiết rơi về R0 (REG.default): báo theo mức của node chủ ở giai đoạn của tình tiết
  const RANK = ['D', 'C', 'B', 'A', 'S', 'S+', 'SS', 'SS+', 'SSS'];
  const parentOf = (it) => {
    const raw = it.props.parent || '';
    const l = (raw.match(LINK_RE) || [])[0];
    const tgt = l ? parseLinkTarget(l.slice(2, -2)).target : raw.trim();
    return tgt ? resolve(tgt)[0] : null;
  };
  const styleMap = (it) => {
    const out = {};
    for (const m of (it.props.style || '').matchAll(/(default|OPEN|P1|P2|BREAK|AFTER|POST)\s*:\s*([A-Za-z0-9.+-]+)/g)) out[m[1]] = m[2];
    return out;
  };
  const has = (it, ph) => { const s = styleMap(it); return Boolean((ph && s[ph]) || s.default); };
  const levelOf = (it, ph) => {
    const w = parseWeight(it.props.weight);
    if (ph) return w[ph] || null;
    const vals = Object.values(w).filter((v) => RANK.includes(v));
    return vals.length ? vals.sort((a, b) => RANK.indexOf(b) - RANK.indexOf(a))[0] : null;
  };
  for (const ev of items) {
    if (ev.props.kind !== 'event') continue;
    if (ev.props.register && ev.props.register.trim() && ev.props.register.trim() !== 'none') continue;
    const ph = PHASES.includes(ev.props.phase) ? ev.props.phase : null;
    const owner = parentOf(ev);
    if (!owner) continue;
    let level;
    if (owner.props.kind === 'intersection') {
      if (has(owner, ph)) continue;
      const nodes = [...(owner.props.nodes || '').matchAll(LINK_RE)].map((m) => resolve(parseLinkTarget(m[1]).target)[0]).filter(Boolean);
      level = levelOf(owner, ph) || nodes.map((n) => levelOf(n, ph)).filter(Boolean).sort((a, b) => RANK.indexOf(b) - RANK.indexOf(a))[0] || null;
      add('LAW.check.default-style', 'warn', ev, 1, `giao điểm ${owner.id} chưa có style và tình tiết không khai register: node giữ nhịp quyết (levels luật 1); đừng để rơi về R0${level ? ` (mức ${level})` : ''}`);
      continue;
    }
    let cur = owner, found = false, guard = 0;
    while (cur && guard++ < 20) {
      if (has(cur, ph)) { found = true; break; }
      if (cur.id === 'TREE') break;
      cur = parentOf(cur);
    }
    if (found) continue;
    level = levelOf(owner, ph);
    const sevr = !level || level === 'pending' || level === 'none' ? 'warn' : RANK.indexOf(level) >= RANK.indexOf('S') ? 'error' : RANK.indexOf(level) >= RANK.indexOf('B') ? 'warn' : 'info';
    add('LAW.check.default-style', sevr, ev, 1, `rơi về R0 [[REG.default]]: ${owner.id}${ph ? ` ở ${ph}` : ' (chưa rõ giai đoạn, lấy mức cao nhất)'} ${level ? `có mức ${level}` : 'chưa có mức'}; đặt style cho tuyến hoặc node`);
  }
});

// event sinh từ service: proposal được trỏ tới phải có dropped và trace (hoặc candidates) (workflow.md#generated-by)
law('LAW.check.generated-by', () => {
  const has = (it, name) => new RegExp('^##\\s+(?:\\d+\\s*·\\s*)?' + name + '\\b', 'm').test(it.body);
  for (const it of items) {
    const g = it.props['generated-by'];
    if (it.props.kind !== 'event' || !g) continue;
    const ids = [...g.matchAll(/\[\[(PROP-\d+)[^\]]*\]\]/g)].map((m) => m[1]);
    if (!ids.length) { add('LAW.check.generated-by', 'warn', it, 1, 'generated-by không trỏ tới proposal nào'); continue; }
    for (const id of ids) {
      const pr = resolve(id)[0];
      if (!pr) continue; // LAW.check.resolve đã báo
      const miss = [!has(pr, 'dropped') && 'dropped', !(has(pr, 'trace') || has(pr, 'candidates')) && 'trace'].filter(Boolean);
      if (miss.length) add('LAW.check.generated-by', 'warn', it, 1, `${id} thiếu mục ${miss.join(', ')}`);
    }
  }
});
law('LAW.check.info-valid', () => {
  // tình tiết dùng một mục info mà ngày của tình tiết chưa tới valid-from của mục: cảnh báo (mục không bị xóa, chờ timeline)
  const sections = new Map(); // 'INFO.x#heading' → valid-from
  for (const it of items) {
    if (it.props.kind !== 'info') continue;
    let cur = null;
    for (const line of it.body.split(/\r?\n/)) {
      const h = line.match(/^##\s+(.+?)\s*$/);
      if (h) { cur = h[1]; continue; }
      const v = line.match(/^- \*\*valid-from:\*\*\s*(\d{4}(?:-\d{2})?)/);
      if (v && cur) sections.set(`${it.id}#${cur}`, v[1]);
    }
  }
  for (const ev of items) {
    if (ev.props.kind !== 'event' || !ev.props.info) continue;
    const d = (ev.props.date || '').replace(/^"|"$/g, '').match(/^(\d{4})(?:-(\d{2}))?/);
    for (const m of ev.props.info.matchAll(LINK_RE)) {
      const p = parseLinkTarget(m[1]);
      if (!p) continue;
      const target = resolve(p.target)[0];
      if (!target || target.props.kind !== 'info') { add('LAW.check.info-valid', 'error', ev, 1, `info trỏ tới thứ không phải info: [[${m[1]}]]`); continue; }
      if (!p.heading || !d) continue;
      const vf = sections.get(`${target.id}#${p.heading}`);
      if (!vf) continue;
      const evKey = `${d[1]}-${d[2] || '12'}`;
      if (evKey < (vf.length === 4 ? `${vf}-01` : vf)) add('LAW.check.info-valid', 'warn', ev, 1, `"${p.heading}" (${target.id}) chỉ có từ ${vf}, tình tiết ở ${ev.props.date}: chưa dùng được, chờ timeline`);
    }
  }
});

law('LAW.check.md-link', () => {
  const re = /\]\(([^)\s]+)\)/g;
  for (const it of items) {
    if (!migrated(it)) continue;
    const lines = stripCode(it.body).split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const m of line.matchAll(re)) {
        const t = m[1].split('#')[0];
        if (!t || /^[a-z]+:/i.test(t)) continue;
        if (!fs.existsSync(path.resolve(path.dirname(it.abs), decodeURIComponent(t)))) add('LAW.check.md-link', 'error', it, it.bodyStart + i + 1, `link treo (${t})`);
      }
    });
  }
});

law('LAW.check.schema', () => {
  for (const it of items) {
    if (!it.hasFm) {
      if (migrated(it)) add('LAW.check.schema', 'error', it, 1, 'thiếu phần đầu file (frontmatter)');
      continue;
    }
    const kind = it.props.kind;
    if (!kind) { add('LAW.check.schema', sev(it), it, 1, 'frontmatter thiếu `kind`'); continue; }
    const req = REQUIRED_BY_KIND[kind];
    if (!req) { add('LAW.check.schema', 'warn', it, 1, `kind "${kind}" chưa có schema (content/schemas/, trường entity)`); continue; }
    for (const k of req) if (!(k in it.props)) add('LAW.check.schema', sev(it), it, 1, `kind=${kind} thiếu trường \`${k}\``);
    const one = REQUIRED_ONE_OF[kind];
    if (one && !one.some((k) => k in it.props)) add('LAW.check.schema', sev(it), it, 1, `kind=${kind} cần một trong: ${one.join(', ')}`);
    const st = it.props.status;
    if (st && !STATUSES.has(st)) add('LAW.check.status', sev(it), it, 1, `status "${st}" không thuộc config/statuses.md`);
  }
});

law('LAW.check.status', () => {
  // locked/agreed dựa vào proposed trở xuống (qua basis, uses, parent): cảnh báo
  for (const it of items) {
    const my = STABILITY[it.props.status];
    if (my == null) continue;
    for (const l of it.links.filter((x) => /^fm:(basis|uses|parent)$/.test(x.where))) {
      const t = resolve(l.target)[0];
      const their = t && STABILITY[t.props.status];
      if (their != null && my >= 4 && their < 4) add('LAW.check.status', 'warn', it, l.line, `${it.props.status} dựa vào [[${l.target}]] đang ${t.props.status}`);
    }
  }
});

// Chỗ trống có chủ đích: mục `### <ID>` có dòng `- **gap:**`. Mọi nơi nhắc tới ID ấy (trừ dòng tiêu đề của chính nó) đều bị cảnh báo.
law('LAW.check.gap', () => {
  const gaps = new Map();
  for (const it of items) {
    const lines = it.body.split(/\r?\n/);
    lines.forEach((line, i) => {
      const h = line.match(/^###\s+([A-Za-z0-9.:\-]+)\s*$/);
      if (!h) return;
      let end = i + 1;
      while (end < lines.length && !/^#{2,3}\s/.test(lines[end])) end++;
      for (let j = i + 1; j < end; j++) {
        const g = lines[j].match(/^- \*\*gap:\*\*\s*(.*)$/);
        if (g) { gaps.set(h[1], { note: g[1].slice(0, 80), rel: it.rel, start: i, end }); break; }
      }
    });
  }
  if (!gaps.size) return;
  for (const it of items) {
    const lines = it.body.split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const [id, g] of gaps) {
        if (it.rel === g.rel && i >= g.start && i < g.end) continue;
        const note = g.note;
        if (new RegExp('(^|[^A-Za-z0-9-])' + id.replace(/[.:\-]/g, '\\$&') + '(?![0-9])').test(line)) add('LAW.check.gap', 'warn', it, it.bodyStart + i + 1, `nhắc tới ${id}: chỗ trống chưa định nghĩa (${note})`);
      }
    });
  }
});

law('LAW.check.table-pipe', () => {
  for (const it of items) for (const l of it.links) if (l.inTable && l.alias) add('LAW.check.table-pipe', sev(it), it, l.line, `bí danh trong ô bảng làm vỡ bảng: [[${l.target}|…]]`);
});

law('LAW.check.weekday', () => {
  const NAME = { T2: 1, T3: 2, T4: 3, T5: 4, T6: 5, T7: 6, CN: 0 };
  const re = /\b(T[2-7]|CN)\s+(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g;
  for (const it of items) {
    const lines = stripCode(it.text).split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const m of line.matchAll(re)) {
        const d = new Date(Date.UTC(+m[4], +m[3] - 1, +m[2]));
        if (d.getUTCMonth() !== +m[3] - 1) { add('LAW.check.weekday', sev(it), it, i + 1, `ngày không tồn tại: ${m[0]}`); continue; }
        if (d.getUTCDay() !== NAME[m[1]]) {
          const real = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getUTCDay()];
          add('LAW.check.weekday', sev(it), it, i + 1, `${m[0]} là ${real}, không phải ${m[1]}`);
        }
      }
    });
  }
});

law('LAW.check.level-parent', () => {
  // node con không vượt mức của cha (khi cả hai khai `weight: {P1: S, …}` ở frontmatter)
  const RANK = ['D', 'C', 'B', 'A', 'S', 'S+', 'SS', 'SS+', 'SSS'];
  const w = (it) => parseWeight(it.props.weight);
  for (const it of items) {
    if (it.props.kind !== 'node' || !it.props.parent) continue;
    const pl = (it.props.parent.match(LINK_RE) || [])[0];
    if (!pl) continue;
    const p = resolve(parseLinkTarget(pl.slice(2, -2)).target)[0];
    if (!p) continue;
    const mine = w(it), theirs = w(p);
    for (const ph of PHASES) if (mine[ph] && theirs[ph] && RANK.indexOf(mine[ph]) > RANK.indexOf(theirs[ph])) add('LAW.check.level-parent', sev(it), it, 1, `${ph}: mức ${mine[ph]} vượt mức cha ${theirs[ph]}`);
  }
});

// Số lượng liên kết: đọc bảng registry trong docs/framework/relationships.md (giữa <!-- cardinality:start --> và :end).
function parseRange(s) {
  const m = (s || '').trim().match(/^(\d+)(?:-(\d+|N))?$/);
  if (!m) return null;
  return { min: +m[1], max: m[2] === undefined ? +m[1] : m[2] === 'N' ? Infinity : +m[2] };
}
function cardinalityRows() {
  const spec = items.find((it) => it.rel === 'docs/framework/relationships.md');
  const block = spec && spec.body.match(/<!-- cardinality:start -->([\s\S]*?)<!-- cardinality:end -->/);
  if (!block) return [];
  return block[1].split(/\r?\n/).filter((l) => /^\|/.test(l) && !/^\|\s*(from|---)/.test(l)).map((l) => {
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    const out = c[3].match(/^(\S+)(?:\s*\((\w+)\s+(\S+)\))?/);
    return { from: c[0], field: c[1], to: c[2].split('/').map((x) => x.trim()), out: parseRange(out[1]), when: out[2] || null, outWhen: out[3] ? parseRange(out[3]) : null, in: parseRange(c[4]), scope: c[5], severity: c[6], check: c[7] };
  });
}
// mục tiêu đích của một tình tiết: [[X#^G2]] → { file: X, goal: 'X.G2' }
const fieldTargets = (it, field) => {
  const links = it.links.filter((l) => l.where === 'fm:' + field);
  if (links.length) return [...new Map(links.map((l) => [l.target + '#' + (l.heading || ''), l])).values()];
  const raw = (it.props[field] || '').replace(/^\[|\]$/g, '').replace(/"/g, '');
  return [...new Set(raw.split(',').map((x) => x.trim()).filter(Boolean))].map((t) => ({ target: t, heading: null, line: 1 }));
};
const isPast = (it) => it.rel.startsWith('storylines/PAST/');
law('LAW.check.cardinality', () => {
  const rows = cardinalityRows().filter((r) => r.check === 'machine' && r.out);
  const parentItem = (it) => { const l = fieldTargets(it, 'parent')[0]; return l ? resolve(l.target)[0] : null; };
  const hasGoal = (file, gid) => new RegExp('^###\\s+' + gid.replace(/\./g, '\\.') + '\\b', 'm').test(file.body);
  for (const r of rows) {
    const reverse = new Map();
    for (const it of items) {
      if (it.props.kind !== r.from || it.id === 'TREE') continue;
      if (r.from === 'node' && r.field !== 'parent' && /\[\[TREE\]\]/.test(it.props.parent || '')) continue; // gốc storyline
      if (r.from === 'node' && r.field === 'parent' && /\[\[TREE\]\]/.test(it.props.parent || '')) continue;
      const targets = fieldTargets(it, r.field);
      const range = r.when === 'PAST' && r.outWhen && it.props.kind === 'event' && isPast(it) ? r.outWhen : r.out;
      if (r.field === 'serves' && !targets.length) {
        const owner = parentItem(it);
        const ownerHasGoals = owner && /^###\s+\S+\.G\d+\b/m.test(owner.body);
        add('LAW.check.cardinality', ownerHasGoals ? 'error' : 'warn', it, 1, ownerHasGoals ? 'thiếu serves: tình tiết phải phục vụ ít nhất một mục tiêu của node chủ' : `thiếu serves (node chủ ${owner ? owner.id : '?'} chưa có goals)`);
        continue;
      }
      if (targets.length < range.min || targets.length > range.max) add('LAW.check.cardinality', r.severity, it, 1, `${r.field}: ${targets.length} liên kết, cần ${range.max === Infinity ? `≥${range.min}` : range.min === range.max ? range.min : `${range.min}-${range.max}`}${range === r.outWhen ? ' (PAST)' : ''}`);
      for (const t of targets) {
        const hit = resolve(t.target)[0];
        if (!hit) continue; // LAW.check.resolve đã báo
        if (!r.to.includes(hit.props.kind)) { add('LAW.check.cardinality', 'error', it, t.line, `${r.field}: [[${t.target}]] là ${hit.props.kind || 'không rõ loại'}, cần ${r.to.join(' / ')}`); continue; }
        const key = hit.id + (r.field === 'serves' && t.heading ? '#' + t.heading : '');
        reverse.set(key, (reverse.get(key) || 0) + 1);
        if (r.scope === 'owner-goal') {
          const owner = parentItem(it);
          const g = (t.heading || '').match(/^\^?G(\d+)$/);
          if (!owner || hit !== owner) add('LAW.check.cardinality', 'error', it, t.line, `serves: [[${t.target}]] không phải node chủ (${owner ? owner.id : '?'}); phục vụ mục tiêu node khác thì là lá của giao điểm`);
          else if (!g) add('LAW.check.cardinality', 'error', it, t.line, `serves: viết [[${owner.id}#^G<n>]]`);
          else if (!hasGoal(owner, `${owner.id}.G${g[1]}`)) add('LAW.check.cardinality', 'error', it, t.line, `serves: ${owner.id} không có mục tiêu ${owner.id}.G${g[1]}`);
        }
        if (r.scope === 'participant') {
          const ch = fieldTargets(hit, 'character')[0];
          const parts = fieldTargets(it, 'participants').map((p) => p.target);
          if (ch && !parts.includes(ch.target)) add('LAW.check.cardinality', 'error', it, t.line, `beliefs: ${hit.id} của ${ch.target}, không phải người tham gia của ${it.id}`);
        }
      }
    }
    if (r.in && r.in.min > 0) for (const it of items) if (r.to.includes(it.props.kind) && !(reverse.get(it.id) >= r.in.min)) add('LAW.check.cardinality', 'warn', it, 1, `chưa đủ ${r.in.min} ${r.from}.${r.field} trỏ tới`);
  }
});

// Mạng nhân quả (docs/framework/relationships.md, "Causal network"): `caused-by` khai ở phía kết quả (event hoặc node),
// trỏ tới nguyên nhân (event hoặc node, bất kể storyline), kèm `via` là niềm tin hoặc value cạnh mang đi:
//   caused-by: ["[[PAST.T.Q1-021]] (via [[B.thuyen-033]])", "[[ROM.TN]]"]
// Phía `causes` sinh tự động (view _views/causal.md), không viết tay.
const CAUSAL_RE = /\[\[([^\]\n|#]+)(?:#[^\]\n|]*)?(?:\|[^\]\n]*)?\]\](?:\s*\(via\s+((?:\[\[[^\]\n]+\]\][\s,]*)+)\))?/g;
function causalOf(it) {
  const raw = it.props['caused-by'];
  if (!raw) return [];
  const lineOf = (t) => (it.links.find((l) => l.where === 'fm:caused-by' && l.target === t) || { line: 1 }).line;
  return [...raw.matchAll(CAUSAL_RE)].map((m) => ({ target: m[1].trim(), via: m[2] ? [...m[2].matchAll(/\[\[([^\]\n|#]+)/g)].map((v) => v[1].trim()) : [], line: lineOf(m[1].trim()) }));
}
// thời điểm của một event: date hoặc span → {start, end} dạng YYYY-MM-DD để so chuỗi
function timeOf(it) {
  const raw = (it.props.date || it.props.span || '').replace(/"/g, '');
  const ds = [...raw.matchAll(/(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/g)];
  if (!ds.length) return null;
  const fmt = (m, end) => `${m[1]}-${m[2] || (end ? '12' : '01')}-${m[3] || (end ? '31' : '01')}`;
  return { start: fmt(ds[0], false), end: fmt(ds[ds.length - 1], true) };
}
const idsOf = (it, field) => new Set(fieldTargets(it, field).map((t) => (resolve(t.target)[0] || {}).id).filter(Boolean));
const causalEdges = [];
law('LAW.check.causal', () => {
  const L = 'LAW.check.causal';
  const graph = new Map(); // id kết quả → [item nguyên nhân]
  for (const it of items) {
    if (!['event', 'node'].includes(it.props.kind)) continue;
    for (const e of causalOf(it)) {
      const c = resolve(e.target)[0];
      if (!c) continue; // LAW.check.resolve đã báo
      if (!['event', 'node'].includes(c.props.kind)) { add(L, 'error', it, e.line, `caused-by: [[${e.target}]] là ${c.props.kind || 'không rõ loại'}, cần event / node`); continue; }
      if (c === it) { add(L, 'error', it, e.line, 'caused-by: không thể tự gây ra chính mình'); continue; }
      (graph.get(it.id) || graph.set(it.id, []).get(it.id)).push(c);
      const vias = [];
      const tc = timeOf(c), te = timeOf(it);
      if (tc && te && tc.start > te.end) add(L, 'error', it, e.line, `caused-by: [[${c.id}]] (${tc.start}) xảy ra sau ${it.id} (${te.end}); nguyên nhân không được muộn hơn kết quả`);
      if (!e.via.length) add(L, 'info', it, e.line, `caused-by: [[${c.id}]] chưa ghi via (niềm tin hoặc value cạnh này mang đi)`);
      for (const v of e.via) {
        const b = resolve(v)[0];
        if (!b) continue;
        if (!['belief', 'value'].includes(b.props.kind)) { add(L, 'error', it, e.line, `via: [[${v}]] là ${b.props.kind || 'không rõ loại'}, cần belief / value`); continue; }
        vias.push(b.id);
        const has = (x) => idsOf(x, 'belief-out').has(b.id) || idsOf(x, 'beliefs').has(b.id) || idsOf(x, 'values').has(b.id);
        if (!has(c)) add(L, 'warn', it, e.line, `via ${b.id}: nguyên nhân ${c.id} không sinh hay dùng ${b.id}`);
        if (!has(it)) add(L, 'warn', it, e.line, `via ${b.id}: ${it.id} không dùng ${b.id}`);
      }
      causalEdges.push({ cause: c, effect: it, via: vias });
    }
  }
  // vòng: mạng nhân quả phải không có chu trình
  const state = new Map(); // 1 đang thăm, 2 xong
  const reported = new Set();
  const visit = (id, stack) => {
    state.set(id, 1);
    for (const c of graph.get(id) || []) {
      if (state.get(c.id) === 1) {
        const cyc = [...stack.slice(stack.indexOf(c.id)), c.id];
        const key = [...cyc].sort().join('|');
        if (!reported.has(key)) { reported.add(key); add(L, 'error', items.find((x) => x.id === id), 1, `vòng nhân quả: ${cyc.join(' ← ')}`); }
      } else if (!state.get(c.id)) visit(c.id, [...stack, c.id]);
    }
    state.set(id, 2);
  };
  for (const id of graph.keys()) if (!state.get(id)) visit(id, [id]);
  // PAST.R2 bằng máy: niềm tin sinh ở PAST cần ít nhất một cạnh via nó, từ PAST tới một event hoặc node ngoài PAST
  const carried = new Set(causalEdges.filter((x) => isPast(x.cause) && !isPast(x.effect)).flatMap((x) => x.via));
  const formedInPast = new Map();
  for (const it of items) if (it.props.kind === 'event' && isPast(it)) for (const id of idsOf(it, 'belief-out')) if (!formedInPast.has(id)) formedInPast.set(id, it);
  for (const [id, ev] of formedInPast) if (!carried.has(id)) add(L, 'info', ev, 1, `PAST.R2: ${id} sinh ở đây nhưng chưa có cạnh nhân quả via ${id} tới hiện tại`);
});

// view: cạnh nhân quả đã khai, và gợi ý (lá PAST sinh B × event hiện tại dùng B, chưa có cạnh)
function writeCausal() {
  const rows = causalEdges.map((x) => `| \`${x.cause.id}\` | \`${x.effect.id}\` | ${x.via.length ? x.via.map((v) => '`' + v + '`').join(', ') : '—'} |`);
  const declared = new Set(causalEdges.flatMap((x) => (x.via.length ? x.via : ['']).map((v) => `${x.cause.id}|${x.effect.id}|${v}`)));
  const formers = new Map(), users = new Map();
  for (const it of items) {
    if (it.props.kind !== 'event') continue;
    if (isPast(it)) for (const b of idsOf(it, 'belief-out')) (formers.get(b) || formers.set(b, []).get(b)).push(it.id);
    else for (const b of idsOf(it, 'beliefs')) (users.get(b) || users.set(b, []).get(b)).push(it.id);
  }
  const sugg = [];
  for (const [b, fs] of [...formers].sort()) for (const f of fs) for (const u of users.get(b) || []) if (!declared.has(`${f}|${u}|${b}`)) sugg.push(`| \`${f}\` | \`${u}\` | \`${b}\` |`);
  const out = ['# causal network (SINH)', '', 'Sinh bởi `npm run canon:check` từ trường `caused-by` (khai ở phía kết quả) và `belief-out`, `beliefs` của tình tiết (docs/framework/relationships.md, *Causal network*). Không sửa tay.', '',
    '## Cạnh đã khai', '', '| Nguyên nhân | Kết quả | via |', '| --- | --- | --- |', ...(rows.length ? rows : ['| — | — | — |']), '',
    '## Gợi ý', '', 'Lá PAST sinh niềm tin B × tình tiết ngoài PAST dùng B, chưa có cạnh `caused-by` via B. Chọn cặp nào thật sự giải thích cho nhau rồi khai ở phía kết quả.', '',
    '| Lá PAST (sinh) | Tình tiết (dùng) | Niềm tin |', '| --- | --- | --- |', ...(sugg.length ? sugg : ['| — | — | — |']), ''].join('\n');
  fs.mkdirSync(path.join(CONTENT, '_views'), { recursive: true });
  fs.writeFileSync(path.join(CONTENT, '_views', 'causal.md'), out);
}

// view: niềm tin được node, tình tiết nào dùng (consumed-by) và sinh ra (formed qua belief-out)
function writeBeliefUsage() {
  const use = new Map();
  const push = (b, k, v) => { const e = use.get(b) || use.set(b, { nodes: [], events: [], formed: [] }).get(b); e[k].push(v); };
  for (const it of items) {
    if (!['node', 'event'].includes(it.props.kind)) continue;
    for (const t of fieldTargets(it, 'beliefs')) { const b = resolve(t.target)[0]; if (b && b.props.kind === 'belief') push(b.id, it.props.kind === 'node' ? 'nodes' : 'events', it.id); }
    if (it.props.kind === 'event') for (const t of fieldTargets(it, 'belief-out')) { const b = resolve(t.target)[0]; if (b && b.props.kind === 'belief') push(b.id, 'formed', it.id); }
  }
  const beliefs = items.filter((it) => it.props.kind === 'belief').sort((a, b) => a.id.localeCompare(b.id));
  const code = (xs) => (xs.length ? xs.map((x) => '`' + x + '`').join(', ') : '—');
  const rows = beliefs.map((b) => { const e = use.get(b.id) || { nodes: [], events: [], formed: [] }; return `| \`${b.id}\` | ${code(e.nodes)} | ${code(e.events)} | ${code(e.formed)} | ${e.nodes.length + e.events.length ? '' : 'chờ'} |`; });
  const out = ['# belief usage (SINH)', '', 'Sinh bởi `npm run canon:check` từ `beliefs` của node, tình tiết và `belief-out` của tình tiết (docs/framework/relationships.md). Không sửa tay. "chờ": chưa node hay tình tiết nào dùng.', '',
    '| Niềm tin | Node (beliefs) | Tình tiết (beliefs) | Sinh ra ở (belief-out) | |', '| --- | --- | --- | --- | --- |', ...rows, ''].join('\n');
  fs.mkdirSync(path.join(CONTENT, '_views'), { recursive: true });
  fs.writeFileSync(path.join(CONTENT, '_views', 'belief-usage.md'), out);
}

function parseWeight(raw) {
  const out = {};
  if (!raw) return out;
  for (const m of raw.matchAll(/(OPEN|P1|P2|BREAK|AFTER|POST)\s*:\s*([A-Za-z+]+|none|pending)/g)) out[m[1]] = m[2];
  return out;
}

// ---------- chạy ----------
const active = LAWS.filter((l) => !ONLY_LAW || l.id.endsWith(ONLY_LAW) || l.id === ONLY_LAW);
for (const l of active) l.fn();
const inTarget = (f) => !ONLY_TARGET || f.file === ONLY_TARGET || f.file.startsWith(ONLY_TARGET.replace(/\/?$/, '/'));
const shown = findings.filter(inTarget);

// ---------- view: symbols.md ----------
function oneLine(it) {
  const m = it.body.split(/\r?\n/).map((s) => s.trim()).find((s) => s && !s.startsWith('#') && !s.startsWith('|') && !s.startsWith('>') && !s.startsWith('```') && !s.startsWith('-'));
  const t = (m || it.title).replace(/\s+/g, ' ');
  return t.length > 140 ? t.slice(0, 137) + '…' : t;
}
function writeSymbols() {
  const rows = items
    .filter((it) => it.hasFm && it.props.id)
    .sort((a, b) => a.props.id.localeCompare(b.props.id))
    .map((it) => `| \`${it.props.id}\` | \`${it.props.kind || ''}\` | \`${it.props.status || ''}\` | \`${it.rel}\` | ${oneLine(it).replace(/\|/g, '/')} |`);
  const legacy = items.filter((it) => !it.hasFm).length;
  const out = [
    '# symbols (SINH)', '',
    'Sinh bởi `npm run canon:check`. Không sửa tay. Mã → file → một câu. Mã viết trong backtick để file này không tạo cạnh trong đồ thị.', '',
    `Có phần đầu (frontmatter): ${rows.length} file. Chưa chuyển sang khuôn mới (legacy): ${legacy} file.`, '',
    '| Mã | Loại | Trạng thái | File | Tóm tắt |', '| --- | --- | --- | --- | --- |', ...rows, '',
  ].join('\n');
  fs.writeFileSync(path.join(CONTENT, 'symbols.md'), out);
}

// ---------- view: graph.json + graph.html ----------
const LAYERS = {
  docs: 'spec', guidelines: 'spec',
  config: 'foundation', schemas: 'foundation', core: 'core', rules: 'rules', lib: 'lib', engine: 'engine', world: 'world',
  storylines: 'storylines', plans: 'plans', canon: 'canon', proposals: 'proposals', 'de-xuat': 'proposals',
  audits: 'audits', assets: 'assets', kho: 'assets', tuyen: 'storylines',
};
const LAYERS_POSTS = { vercel: 'posts-vercel', legacy: 'posts-legacy' };
function buildGraph() {
  const nodes = items.map((it) => ({
    id: it.id, path: it.rel, title: it.title, layer: it.top === 'posts' ? (LAYERS_POSTS[it.rel.split('/')[1]] || 'crosspost') : (LAYERS[it.top] || 'legacy'), kind: it.props.kind || '',
    status: it.props.status || '', weight: parseWeight(it.props.weight), effective: it.props.effective || '',
  }));
  const idOf = new Map(items.map((it) => [it, it.id]));
  const seen = new Set();
  const edges = [];
  for (const it of items) for (const l of it.links) {
    const t = resolve(l.target)[0];
    if (!t || t === it) continue;
    const type = l.where.startsWith('fm:') ? l.where.slice(3) : 'link';
    const key = `${idOf.get(it)}→${idOf.get(t)}→${type}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push({ s: idOf.get(it), t: idOf.get(t), type });
  }
  for (const it of items) for (const t of it.refs) {
    const key = `${idOf.get(it)}→${idOf.get(t)}→ref`;
    if (seen.has(key) || seen.has(`${idOf.get(t)}→${idOf.get(it)}→ref`)) continue;
    seen.add(key);
    edges.push({ s: idOf.get(it), t: idOf.get(t), type: 'ref' });
  }
  return { generated: new Date().toISOString().slice(0, 10), phases: PHASES, nodes, edges };
}
function writeGraph() {
  const g = buildGraph();
  fs.mkdirSync(path.join(CONTENT, '_views'), { recursive: true });
  fs.writeFileSync(path.join(CONTENT, '_views', 'graph.json'), JSON.stringify(g, null, 1));
  const tpl = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'graph-template.html'), 'utf8');
  fs.writeFileSync(path.join(CONTENT, '_views', 'graph.html'), tpl.replace('/*__GRAPH_DATA__*/null', JSON.stringify(g).replace(/</g, '\\u003c')));
  return g;
}

if (WRITE && !ONLY_LAW && !ONLY_TARGET) {
  writeSymbols();
  writeBeliefUsage();
  writeCausal();
  const g = writeGraph();
  console.log(`views: symbols.md · _views/causal.md (${causalEdges.length} cạnh nhân quả) · _views/graph.json (${g.nodes.length} nút, ${g.edges.length} cạnh) · _views/graph.html`);
}

// ---------- báo cáo ----------
const order = { error: 0, warn: 1, info: 2 };
shown.sort((a, b) => order[a.severity] - order[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);
const byLaw = {};
for (const f of shown) (byLaw[f.law] ||= { error: 0, warn: 0, info: 0 })[f.severity]++;
const LIMIT = FLAG('--all') ? Infinity : Number(opt('--limit') || 40);
let printed = 0;
for (const f of shown) {
  if (printed >= LIMIT) break;
  console.log(`${f.severity.toUpperCase().padEnd(5)} ${f.law}  ${f.file.startsWith('docs/') ? '' : 'content/'}${f.file}:${f.line}  ${f.msg}`);
  printed++;
}
if (shown.length > printed) console.log(`… còn ${shown.length - printed} mục (dùng --all hoặc --limit N)`);
console.log('\nTổng theo luật:');
for (const l of active) { const c = byLaw[l.id] || { error: 0, warn: 0, info: 0 }; console.log(`  ${l.id.padEnd(26)} lỗi ${String(c.error).padStart(3)} · cảnh báo ${String(c.warn).padStart(3)}${c.info ? ` · ghi chú ${c.info}` : ''}`); }
const errors = shown.filter((f) => f.severity === 'error').length;
const warns = shown.filter((f) => f.severity === 'warn').length;
console.log(`\n${items.length} file · ${errors} lỗi · ${warns} cảnh báo`);
process.exit(errors > 0 || (STRICT && warns > 0) ? 1 : 0);
