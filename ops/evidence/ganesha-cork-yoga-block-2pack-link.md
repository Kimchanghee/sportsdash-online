# Link evidence: ganesha-cork-yoga-block-2pack

- product.url: https://link.coupang.com/a/h25DU1hxgy?subid=sportsdash
- Issued: 2026-10-22T04:55:55Z (13:55:55 KST) via own Coupang Partners quicklink UI (간편 링크 만들기, 채널 기본값) from the exact source URL below. Not clicked/resolved.
- Partners restriction check: not restricted (no "제한" message; 파트너스 URL shown immediately).
- Exact source: https://www.coupang.com/vp/products/2299429443?itemId=29197875085&vendorItemId=96118379660
- Native page observed 2026-10-22T04:53:26Z (13:53:26 KST, logged-in Aside browser, ordinary coupang.com product page, Coupang pacing helper acquire.mjs used before every load). Final host www.coupang.com. Page title: "가네샤요가프랍스 가네샤 요가 블럭 - 요가블록 | 쿠팡". Product main-area excerpt:

```
가네샤요가프랍스 가네샤 요가 블럭
206 개 상품평
새벽도착 / 무료배송 / 무료반품
색상 × 사이즈 × 수량
Cork × 14 x 22.8 cm × 2개
장바구니 담기
바로구매
운동 부위: 전신
색상계열: 그레이계열
Global Trade Item Number: 842515114991
쿠팡상품번호: 2299429443 - 29197875085
---
필수 표기 정보: 품명 및 모델명 가네샤요가프랍스 가네샤 요가 블럭, Cork, 14 x 22.8 cm, 2개 / KC 인증정보 해당없음 / 크기·중량 컨텐츠참조, 업체미제공 / 색상 혼합색상 / 재질 컨텐츠참조 / 제품 구성 가네샤요가프랍스 가네샤 요가 블럭, Cork, 14 x 22.8 cm, 2개
```
- Full text: ops/evidence/ganesha-cork-yoga-block-2pack-native.txt (overwritten by the 14:02 re-check text below). Screenshot: NOT captured — page.screenshot timed out (browser CDP capture timeout) on three attempts in two separate tabs; text evidence only.
- Stock: 장바구니 담기/바로구매 present in main area; SOLD_OUT regex (shop-publisher lib.mjs) no match anywhere on page. Selected option: Cork × 14 x 22.8 cm × 2개 (Rocket, 새벽도착).
- verifyTokens (all in product main area): "가네샤요가프랍스 가네샤 요가 블럭" / "Cork × 14 x 22.8 cm × 2개" / "2299429443 - 29197875085"
- Listing attribute oddity: option says Cork, but attribute rows say 색상계열 그레이계열 and 필수표기 색상 혼합색상 -> article tells buyer to confirm option name Cork; no colour claim beyond Cork.

## Facts used
Manufacturer page read 2026-10-22: https://ganeshayogaprops.com/153?idx=149 ("[가네샤요가프랍스] 더 가네샤 코르크 요가블럭 3.5인치")
- 상품정보 제공고시: 품명 the ganesha cork yoga block / 크기 14 * 22.8 * 8.5cm / 색상 cork / 재질 cork 100% / 출시 2019 / 제조자 엔씨엔스페이스 주식회사 / 제조국 China / 품질보증 구매일로부터 1년
- 무게 0.75kg (product option area)
- Manufacturer claims (attributed in article as 제조사 설명): renewable cork, natural friction and sweat absorption for stable grip, firm support.
- Manufacturer product image (g06): 3.5inch = 8.5cm thick / 14cm; 4inch = 10cm thick / 15cm. 4-inch page: https://ganeshayogaprops.com/153/?idx=205
- Listing agrees: 14 x 22.8 cm, Cork.

## Omitted / not claimed
- 4-inch length and weight: not confirmed -> table says 표시 없음 / 확인하지 않음.
- Blog-measured weight (771.8g) -> not used; manufacturer 0.75kg only.
- KC: manufacturer notice blank, listing 해당없음 -> not mentioned.
- GTIN 842515114991 on listing not cross-checked -> not used.

## Rejected candidates (same session)
- SOTO ST-310 regulator stove listings (search 2026-10-22T04:50Z): no Rocket/clear importer listing; seller/overseas listings with long delivery and gas-appliance KC status unclear -> not chosen (no product page or link opened).
- Manduka yoga block listings: overseas listings with ambiguous options (e.g. "B 4" x 6" x 9"", "상세페이지 참조") -> not chosen.

## Re-check 2026-10-22 14:02 KST (before queueing)

- checkedAt: 2026-10-22T14:02:03+09:00 (fresh tab, acquire.mjs GO 05:01:41Z)
- verifyTokens all present in product main area: 가네샤요가프랍스 가네샤 요가 블럭 / Cork × 14 x 22.8 cm × 2개 / 2299429443 - 29197875085
- not sold out (SOLD_OUT regex no match in main area or full page); 장바구니 담기/바로구매 present; no access denial
- screenshot attempt failed again (CDP capture timeout); text saved to ops/evidence/ganesha-cork-yoga-block-2pack-native.txt
- own Partners link not opened.

## Re-check 2026-10-24 (sportsdash routine, logged-in Aside browser, Coupang pacing acquire.mjs)

- checkedAt: 2026-10-24T10:58:09+09:00 (acquire.mjs GO 01:58:03Z)
- ordinary listing: https://www.coupang.com/vp/products/2299429443?itemId=29197875085&vendorItemId=96118379660
- page title: 가네샤요가프랍스 가네샤 요가 블럭 - 요가블록 | 쿠팡
- verifyTokens all present in product main area (title/option/buy-button block, before recommendations): 가네샤요가프랍스 가네샤 요가 블럭 / Cork × 14 x 22.8 cm × 2개 / 2299429443 - 29197875085
- not sold out (SOLD_OUT regex from shop-publisher lib.mjs: no match in main area or full page); 장바구니 담기/바로구매 present; no access denial
- Rocket listing (새벽도착/무료배송), coupon shown. Selected option Cork × 14 x 22.8 cm × 2개; attributes still list 색상계열: 그레이계열 (manuscript already tells buyer to check). GTIN 842515114991. Native screenshot captured this time (was missing on 2026-10-22).
- screenshot: ops/evidence/ganesha-cork-yoga-block-2pack-recheck-2026-10-24.png ; text: ops/evidence/ganesha-cork-yoga-block-2pack-recheck-2026-10-24.txt
- own Partners link not opened.


## 2026-10-24 13:00 KST routine recheck
- Observed: 2026-10-24T13:02:43.943+09:00
- Exact source URL: https://www.coupang.com/vp/products/2299429443?itemId=29197875085&vendorItemId=96118379660
- All verifyTokens matched; selected option purchase controls present. No affiliate link opened.
- Text: ops/queue/evidence/ganesha-cork-yoga-block-2pack-recheck-20261024-1300.txt
- Screenshot: ops/queue/evidence/ganesha-cork-yoga-block-2pack-recheck-20261024-1300.webp
