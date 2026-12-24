import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// 2026-12-13: AdSense was removed (old account) and rebuilt as a config-gated toggle so the
// account (withchcompany, ca-pub-4490818204529253) only needs ca-pub-… in site.json.
// 2026-12-25: the owner filled adsenseClient to apply for AdSense — tests now follow the setting:
//   adsenseClient empty => zero AdSense trace; set => account meta + pagead2 loader on every page.
const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const ADS = String(site.adsenseClient || '');

test('site.json analytics slots stay empty; adsenseClient is empty or a ca-pub id', () => {
  for (const key of ['ga4Id', 'gscVerification']) {
    assert.equal(typeof site[key], 'string', `${key} must be a string in site.json`);
    assert.equal(site[key], '', `${key} must stay empty until the owner fills it`);
  }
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
});
