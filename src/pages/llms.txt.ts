import type { APIRoute } from 'astro';
import { allGuides, allPosts, guidePath, postPath } from '../lib/content';
import { site } from '../site.config';

// Summary index for AI assistants (llmstxt.org convention, refreshed 2026-12-23):
// site introduction, categories, every checklist and product pick with the
// one-paragraph answer shown at the top of the page, and the editorial/data
// standards. The full text of every page is /llms-full.txt.
export const GET: APIRoute = async () => {
  const guides = await allGuides();
  const posts = await allPosts();
  const lastUpdated = [...guides, ...posts].map((e) => String(e.data.updated)).sort().at(-1)?.slice(0, 10) ?? '';
  const lines = [
    `# ${site.name} (${site.nameEn})`,
    '',
    `> ${site.description}`,
    '',
    `Last updated: ${lastUpdated}`,
    `Site: ${site.url}/ · Language: Korean (ko-KR) · Pages: ${guides.length} buying checklists, ${posts.length} product picks`,
    '',
    'SportsDash is a Korean-language buying-guide site for home training, running, camping and outdoor gear. Each page answers one buying question with a checklist. It does not cover sports leagues, scores, fixtures or news.',
    '',
    '## Content and data standards',
    '- Specs come only from manufacturer pages, official bodies or the seller listing cited on each page. No first-hand testing, ratings or star scores are claimed.',
    '- Every checklist shows its data date (data_asof) and source links. Every product pick shows when its link was verified and states its affiliate relationship in the first block of the article.',
    '- Product picks contain affiliate links (Coupang Partners, Ohouse, Toss Shopping, Naver Shopping Connect). Price, stock and ratings are never claimed — the seller page is the reference for those.',
    '- The short conclusion at the top of each page (the answer box) is the page summary; pages are re-checked and their updated date changes when the facts change.',
    '',
    `Full text of every page: ${site.url}/llms-full.txt`,
    `Feed: ${site.url}/rss.xml · Sitemap: ${site.url}/sitemap-index.xml`,
    '',
    '## Categories',
    ...site.categories.map((c) => `- [${c.name}](${site.url}/category/${c.slug}/): ${c.blurb} ${c.answer}`),
    '',
    '## Buying checklists (guides)',
    ...guides.map((g) => `- [${g.data.title}](${site.url}${guidePath(g.data.slug)}): ${g.data.answer} (data as of ${g.data.data_asof})`),
    '',
    '## Product picks',
    ...(posts.length ? posts.map((p) => `- [${p.data.title}](${site.url}${postPath(p.data.slug)}): ${p.data.answer}`) : ['- None published yet.']),
    '',
    '## About',
    `- [About and editorial standards](${site.url}/about/)`,
    `- [How products are picked](${site.url}/methodology/)`,
    `- [How we verify](${site.url}/how-we-test/)`,
    `- [Disclaimer and affiliate notice](${site.url}/disclaimer/)`,
    `- Contact: ${site.contactEmail}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
