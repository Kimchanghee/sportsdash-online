import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// 2026-12-13: AdSense was removed (old account) and rebuilt as a config-gated toggle so the
// account (withchcompany, ca-pub-4490818204529253) only needs ca-pub-… in site.json.
// 2026-12-25: the owner filled adsenseClient to apply for AdSense — tests now follow the setting:
//   adsenseClient empty => zero AdSense trace; set => account meta + pagead2 loader on every page.
// ga4Id follows the setting too: builds without PUBLIC_GA4_ID silently dropped the GA4 tag on 2026-12-25.
const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const ADS = String(site.adsenseClient || '');
const GA4 = String(site.ga4Id || '');

test('site.json: ga4Id is empty or a G- id; gscVerification stays empty; adsenseClient is empty or a ca-pub id', () => {
  assert.equal(typeof site.ga4Id, 'string', 'ga4Id must be a string in site.json');
  if (GA4) assert.match(GA4, /^G-[A-Z0-9]{6,}$/, 'ga4Id must be a valid GA4 measurement id');
  assert.equal(typeof site.gscVerification, 'string', 'gscVerification must be a string in site.json');
  assert.equal(site.gscVerification, '', 'gscVerification must stay empty until the owner fills it');
  assert.equal(typeof site.adsenseClient, 'string', 'adsenseClient must be a string in site.json');
  if (ADS) assert.match(ADS, /^(?:ca-)?pub-\d{10,20}$/, 'adsenseClient must be a valid publisher id');
});

test('layout renders AdSense only when adsenseClient is set', () => {
  const base = readFileSync('src/layouts/Base.astro', 'utf8');
  assert.match(base, /\{site\.adsenseClient && <meta name="google-adsense-account"/);
  assert.match(base, /\{site\.adsenseClient && \(\s*<script is:inline async src=\{`https:\/\/pagead2\.googlesyndication\.com/);
  // 광고단위는 조건부 컴포넌트로만 존재한다
  const slot = readFileSync('src/components/AdSlot.astro', 'utf8');
  assert.match(slot, /\{client && slot && \(/);
});

test('built pages follow the adsenseClient setting (no trace when off, meta+loader when on)', () => {
  for (const page of ['dist/index.html', 'dist/privacy/index.html']) {
    if (!existsSync(page)) continue;
    const html = readFileSync(page, 'utf8');
    if (!ADS) {
      assert.ok(!html.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'), page);
      assert.ok(!html.includes('name="google-adsense-account"'), page);
      assert.ok(!/class="ad-slot/.test(html), page);
    } else {
      assert.ok(html.includes(`name="google-adsense-account" content="${ADS}"`), page);
      assert.ok(html.includes(`pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}`), page);
    }
  }
});

test('built pages follow the ga4Id setting (no trace when off, gtag loader+config when on)', () => {
  for (const page of ['dist/index.html', 'dist/privacy/index.html']) {
    if (!existsSync(page)) continue;
    const html = readFileSync(page, 'utf8');
    if (!GA4) {
      assert.ok(!html.includes('googletagmanager.com/gtag/js'), page);
      continue;
    }
    // Base.astro builds the loader URL at runtime ('…gtag/js?id=' + ga4Id), so run the built inline script with a stub DOM.
    const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter((c) => c.includes('googletagmanager.com/gtag/js'));
    assert.equal(inline.length, 1, `${page}: exactly one GA4 snippet`);
    const loaded = [];
    const window = {};
    window.window = window;
    window.document = { createElement: () => ({}), head: { appendChild: (el) => loaded.push(el.src) } };
    runInNewContext(inline[0], window);
    assert.deepEqual(loaded, [`https://www.googletagmanager.com/gtag/js?id=${GA4}`], page);
    const configs = [...window.dataLayer].map((args) => [...args]).filter((args) => args[0] === 'config');
    assert.deepEqual(configs, [['config', GA4]], page);
  }
});

test('ads.txt is generated from the configured publisher id (empty while ads are off)', () => {
  assert.ok(!existsSync('public/ads.txt'), 'static ads.txt must not pin an old publisher id');
  const route = readFileSync('src/pages/ads.txt.ts', 'utf8');
  assert.match(route, /adsensePublisherId\(site\.adsenseClient\)/);
  if (existsSync('dist/ads.txt')) {
    const content = readFileSync('dist/ads.txt', 'utf8');
    if (ADS) assert.ok(content.includes(`google.com, ${ADS.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0`), 'dist/ads.txt');
    else assert.equal(content.trim(), '', 'dist/ads.txt must be empty while ads are off');
  }
});

test('privacy page does not describe an ad script state that no longer exists', () => {
  const privacy = readFileSync('src/pages/privacy.astro', 'utf8');
  assert.ok(!privacy.includes('site.adsEnabled'));
  assert.ok(!/광고 스크립트 상태/.test(privacy));
  // 2026-12-25: GA4 와 애드센스가 모든 페이지에 로드되므로 옛 '꺼짐' 문구가 돌아오면 안 된다.
  assert.ok(!privacy.includes('광고를 게재하지 않습니다'));
  assert.ok(!privacy.includes('기본적으로 꺼져 있으며'));
  assert.ok(privacy.includes('Google 애널리틱스'));
  assert.ok(privacy.includes('애드센스'));
});
