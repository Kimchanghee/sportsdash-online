// 2026-12-13 제휴 전환계획(스포츠대시): 예산 3단 표·소모품 주기·CTA 3개·sticky·/how-we-test 데이터 검사.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import plan from '../src/data/budget-plan.json' with { type: 'json' };

test('budget plan has the three approved tiers and every category', () => {
  assert.deepEqual(plan.tiers.map((t) => t.key), ['30', '50', '100']);
  const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
  for (const c of site.categories) {
    const row = plan.categories[c.slug];
    assert.ok(row, c.slug);
    assert.ok(row.rows.length >= 3, c.slug);
    for (const r of row.rows) for (const k of ['item', 't30', 't50', 't100']) assert.ok(r[k], `${c.slug} ${k}`);
    assert.ok(row.consumables.length >= 2, c.slug);
    for (const x of row.consumables) for (const k of ['part', 'cycle', 'sign']) assert.ok(x[k], `${c.slug} ${k}`);
  }
});

test('budget tables never carry a product price number', () => {
  const text = JSON.stringify(plan.categories);
  assert.ok(!/₩|\d[\d,]*\s*원/.test(text), 'price number found in budget plan');
  assert.ok(!/\$|USD/.test(text));
});

test('pick page renders budget, consumables, three distinct CTAs, one sticky bar and how-we-test', () => {
  const html = readFileSync('dist/picks/triggerpoint-mb5-massage-ball/index.html', 'utf8');
  assert.ok(/data-budget-table/.test(html));
  assert.ok(/data-consumables/.test(html));
  assert.ok(/href="\/how-we-test\/"/.test(html));
  const slots = [...html.matchAll(/<a\s[^>]*data-product-link="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ slot: m[1], text: m[2].replace(/<[^>]+>/g, '').trim() }));
  const bySlot = Object.fromEntries(slots.map((s) => [s.slot, s.text]));
  assert.ok(bySlot.inline && bySlot.mid && bySlot.end, JSON.stringify(bySlot));
  assert.equal(new Set([bySlot.inline, bySlot.mid, bySlot.end]).size, 3);
  assert.equal((html.match(/data-sticky-cta/g) || []).length, 1);
  assert.ok(/data-sticky-cta[\s\S]{0,600}data-close/.test(html));
});
