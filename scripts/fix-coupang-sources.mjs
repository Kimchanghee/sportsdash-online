// 출처(sources[])의 제휴 아닌 쿠팡 직링크를 같은 글의 제휴 링크(product.url)로 바꾼다.
//
//   node scripts/fix-coupang-sources.mjs            # 미리보기(파일을 쓰지 않음)
//   node scripts/fix-coupang-sources.mjs --apply    # 실제로 고침
//
// 왜: 출처 목록에 www.coupang.com/vp/products/... 직링크가 있으면 독자가 그 링크로 사도 수수료가 0이다
//     (2026-12-05 감사: sportsdash 26쪽). 제휴 링크로 바꾸면 인용은 그대로 두고 수수료 누수만 없어진다.
//
// 안전 규칙
//  - 같은 글의 product.url 이 제휴 호스트(link.coupang.com, coupa.ng)일 때만 바꾼다.
//  - 출처 URL 의 상품번호가 그 글의 상품( product.sourceURL 또는 ops/evidence 기록의 일반 상품 페이지 )과 같을 때만 바꾼다.
//  - 증거 파일이 product.url 을 담고 있으면 그 값을 정본으로 본다.
//  - 이미 제휴 링크인 출처, 다른 상품 인용, 확인할 수 없는 출처는 건드리지 않고 보고한다(두 번 실행해도 결과가 같다).
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const apply = process.argv.includes('--apply');
const AFF_HOSTS = new Set(['link.coupang.com', 'coupa.ng']);
const DIRECT_HOSTS = new Set(['www.coupang.com', 'm.coupang.com', 'coupang.com']);
const idOf = (u) => (String(u).match(/[?&]?vp\/products\/(\d+)/) ?? [])[1] ?? null;

const dir = join(root, 'src/content/posts');
const rows = [];
let written = 0;

for (const name of readdirSync(dir).filter((n) => n.endsWith('.md') && !n.startsWith('_'))) {
  const file = join(dir, name);
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) continue;
  let fm;
  try { fm = parseYaml(m[1]); } catch { continue; }
  const sources = Array.isArray(fm?.sources) ? fm.sources : [];
  const direct = sources.filter((s) => { try { return DIRECT_HOSTS.has(new URL(String(s.url)).host); } catch { return false; } });
  if (!direct.length) continue;

  const affUrl = String(fm?.product?.url ?? '');
  let affHost = '';
  try { affHost = new URL(affUrl).host; } catch {}
  if (!AFF_HOSTS.has(affHost)) { rows.push({ file: name, note: 'product.url 이 제휴 링크가 아니어서 건너뜀' }); continue; }

  let evidence = '';
  const ev = String(fm?.product?.evidence ?? '');
  if (ev && existsSync(join(root, ev))) evidence = readFileSync(join(root, ev), 'utf8');
  const known = new Set();
  const srcId = idOf(fm?.product?.sourceURL ?? '');
  if (srcId) known.add(srcId);
  for (const mm of evidence.matchAll(/https?:\/\/(?:www|m)\.coupang\.com\/vp\/products\/(\d+)/g)) known.add(mm[1]);
  const evidencePinsAffiliate = evidence ? evidence.includes(affUrl) : false;

  const edits = [];
  for (const s of direct) {
    const id = idOf(s.url);
    if (!id || !known.has(id)) { rows.push({ file: name, note: `상품번호 확인 불가 ${s.url}` }); continue; }
    if (!evidencePinsAffiliate) { rows.push({ file: name, note: `증거에 product.url 이 없어 건너뜀 (${ev || 'evidence 없음'})` }); continue; }
    edits.push({ from: String(s.url), to: affUrl });
  }
  if (edits.length) {
    // sources 블록 안에서만, `url: "..."` 값으로만 바꾼다. product.sourceURL(일반 상품 페이지)은 절대 건드리지 않는다.
    const fmText = m[1];
    const srcAt = fmText.search(/^sources:\s*$/m);
    const base = m.index + m[0].indexOf(fmText);
    if (srcAt < 0) { rows.push({ file: name, note: 'sources 블록을 찾지 못함' }); continue; }
    const after = fmText.slice(srcAt + 'sources:'.length);
    const nextKey = after.search(/\r?\n(?=[A-Za-z_]+:)/);
    const srcLen = nextKey < 0 ? after.length : nextKey + 1;
    const from = base + srcAt + 'sources:'.length;
    const to = from + srcLen;
    let block = text.slice(from, to);
    for (const e of edits) {
      const esc = e.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const needle = new RegExp(`(url:[ \\t]*["']?)${esc}(["']?)`, 'g');
      block = block.replace(needle, (_m, pre, post) => pre + e.to + post);
    }
    const next = text.slice(0, from) + block + text.slice(to);
    rows.push({ file: name, replaced: edits.length, productUrl: affUrl });
    if (apply) { writeFileSync(file, next); written++; }
  }
}

for (const r of rows) {
  if (r.note) console.log(`SKIP ${r.file} — ${r.note}`);
  else console.log(`FIX  ${r.file} — 출처 직링크 ${r.replaced}건 → ${r.productUrl}`);
}
const fixed = rows.filter((r) => r.replaced).reduce((a, r) => a + r.replaced, 0);
console.log(`\n출처 직링크 ${fixed}건 ${apply ? `${written}개 파일에 저장` : '교체 예정(dry run — --apply 로 저장)'}`);
