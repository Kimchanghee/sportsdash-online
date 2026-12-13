import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// 2026-12-13: AdSense was removed from the site entirely (loader, account meta and ad units),
// so the layout, config and components must not carry any AdSense wiring. ads.txt is kept.
test('no AdSense loader, account meta or ad slot is wired into the layout', () => {
 const config = readFileSync('src/site.config.ts', 'utf8');
 assert.doesNotMatch(config, /adsenseClient|adsEnabled/);
 const base = readFileSync('src/layouts/Base.astro', 'utf8');
 assert.doesNotMatch(base, /adsbygoogle|google-adsense-account|pagead2/);
 assert.ok(!existsSync('src/components/AdSlot.astro'));
 assert.ok(readFileSync('public/ads.txt', 'utf8').includes('pub-4490818204529253'));
});
test('built pages carry no advertising loader, account meta or ad slot', () => {
 const html = readFileSync('dist/index.html', 'utf8');
 assert.ok(!html.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'));
 assert.ok(!html.includes('name="google-adsense-account"'));
 assert.ok(!/class="ad-slot/.test(html));
});
test('privacy page does not describe an ad script state that no longer exists', () => {
 const privacy = readFileSync('src/pages/privacy.astro', 'utf8');
 assert.ok(!privacy.includes('site.adsEnabled'));
 assert.ok(!/광고 스크립트 상태/.test(privacy));
});
