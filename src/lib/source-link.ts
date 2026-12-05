import providers from '../data/providers.json';

const AFF_HOSTS = new Set(
  Object.entries(providers as Record<string, { hosts?: string[] }>)
    .filter(([k]) => !k.startsWith('_'))
    .flatMap(([, v]) => v.hosts ?? []),
);

/**
 * 출처 링크의 rel/데이터 속성.
 * 제휴 호스트(link.coupang.com 등)로 가는 출처는 대가성 링크이므로 sponsored·nofollow 를 붙이고
 * data-product-link="source" 로 표시한다(게이트의 "태그 없는 제휴 링크" 검사 대상이 아니다).
 */
export function sourceLinkAttrs(url: string): Record<string, string> {
  let host = '';
  try { host = new URL(url).host; } catch {}
  return AFF_HOSTS.has(host)
    ? { rel: 'sponsored nofollow noopener', 'data-product-link': 'source' }
    : { rel: 'noopener' };
}
