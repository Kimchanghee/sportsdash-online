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
const DIRECT_COUPANG = new Set(['www.coupang.com', 'm.coupang.com', 'coupang.com']);

/**
 * 제휴가 아닌 쿠팡 상품 페이지로 가는 출처는 앵커로 그리지 않는다(그 링크로 사면 수수료가 0이 된다).
 * 대신 "제목 (상품번호 …)" 텍스트로 남긴다 - 인용은 유지하고 누수만 없앤다.
 */
export function isDirectProviderUrl(url: string): boolean {
  let host = '';
  try { host = new URL(url).host; } catch { return false; }
  return DIRECT_COUPANG.has(host) && /\/vp\/products\//.test(url);
}

export function sourceProductId(url: string): string {
  return (String(url).match(/\/vp\/products\/(\d+)/) || [])[1] || '';
}

export function sourceLinkAttrs(url: string): Record<string, string> {
  let host = '';
  try { host = new URL(url).host; } catch {}
  return AFF_HOSTS.has(host)
    ? { rel: 'sponsored nofollow noopener', 'data-product-link': 'source' }
    : { rel: 'noopener' };
}
