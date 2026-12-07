# Link evidence: triggerpoint-grid-1-foam-roller-black

- product.url: https://link.coupang.com/a/h0gf10zU6K?subid=sportsdash
- Issued: 2026-10-20T12:01:37Z via own Coupang Partners quicklink UI (간편 링크 만들기, 채널 기본값) from the exact source URL below. Not clicked/resolved. (Bare-URL restriction check at 12:00:21Z produced https://link.coupang.com/a/h0gaq2O4XI?subid=sportsdash, NOT used.)
- Partners restriction check: not restricted.
- Exact source: https://www.coupang.com/vp/products/37851417?itemId=139701034&vendorItemId=3299574201
- Native page observed 2026-10-20T12:01:05Z (21:01:05 KST, logged-in Aside browser). Final host www.coupang.com. Excerpt:

```
트리거포인트 그리드 1.0 폼롤러
585 개 상품평

500명 이상 만족했어요

34%
60,500원
39,600원
(1개당 39,600원)
고객님은
와우회원
으로
무조건 무료배송
무료반품
무료배송
내일(수) 10/21 도착 (2시간 58분 내 주문 시)
색상 × 사이즈 × 수량
블랙 × 33 x 14 cm × 1개
적립
최대 396원
쿠팡캐시 적립
· 쿠페이 머니 결제시
수량빼기
수량더하기
장바구니 담기
바로구매
지름: 14cm
길이: 33cm
형태: 원형
지압가능여부: 지압 가능
돌기 유무: 돌기
쿠팡상품번호: 37851417 - 139701034

---
필수 표기 정보

품명 및 모델명	[트리거포인트] 폼롤러 그리드 1.0	KC 인증정보	해당없음
크기, 중량	컨텐츠 참조	색상	컨텐츠 참조
재질	컨텐츠 참조	제품 구성	본품
필수 표기 정보 더보기
더보기
상품정보 더보기
다른 고객이 함께 본 상품
1
/4
트리거포인트 그리드 2.0 폼롤러, 블랙, 1개
87,110원
(1개당 87,110원)
100%
(252
```
- Screenshot: ops/evidence/triggerpoint-grid-1-foam-roller-black-native.png
- Stock: 장바구니 담기/바로구매 active, no sold-out marker; selected option 블랙 × 33 x 14 cm × 1개.

## Facts used (official, https://www.tptherapy.com/products/grid-1-0-foam-roller, read 2026-10-20)
- Item Dimensions 13.0" x 5.5" x 5.5"; "13 inches (33 cm)" (matches listing 길이 33cm, 지름 14cm)
- EVA foam over hollow core; water- and sweat-resistant, clean with mild soap and water
- GRID pattern: flat areas (palm), tubular ridges (fingers), dense nodules (fingertips)

## Omitted
- Load capacity: official 300 lb vs Korean importer/spofl 226kg -> omitted.
- Weight: not on official page (810g only in a blog) -> omitted.
- All efficacy wording on official page (circulation, recovery, mobility) -> not used.

## Re-check 2026-10-21 (routine 3CJqbDbHnE7Owmp9, logged-in Aside browser)

- checkedAt: 2026-10-21T13:14:16+09:00
- ordinary listing: https://www.coupang.com/vp/products/37851417?itemId=139701034&vendorItemId=3299574201
- page title: 트리거포인트 그리드 1.0 폼롤러 - 등/허리 | 쿠팡
- verifyTokens all present: 트리거포인트 그리드 1.0 폼롤러 / 블랙 × 33 x 14 cm × 1개 / 37851417 - 139701034
- not sold out (no 품절/판매종료 text); no access denial
- screenshot: ops/evidence/triggerpoint-grid-1-foam-roller-black-recheck-2026-10-21.png ; text: ops/evidence/triggerpoint-grid-1-foam-roller-black-recheck-2026-10-21.txt
- own Partners link not opened.

## Re-check 2026-10-22 (sportsdash routine, logged-in Aside browser, Coupang pacing acquire.mjs)

- checkedAt: 2026-10-22T13:06:24+09:00
- ordinary listing: https://www.coupang.com/vp/products/37851417?itemId=139701034&vendorItemId=3299574201
- page title: 트리거포인트 그리드 1.0 폼롤러 - 등/허리 | 쿠팡
- verifyTokens all present in product main area (title/option/buy-button block, before recommendations): 트리거포인트 그리드 1.0 폼롤러 / 블랙 × 33 x 14 cm × 1개 / 37851417 - 139701034
- not sold out (SOLD_OUT regex from shop-publisher lib.mjs: no match in main area or full page); 장바구니 담기/바로구매 present; no access denial
- screenshot: ops/evidence/triggerpoint-grid-1-foam-roller-black-recheck-2026-10-22.png ; text: ops/evidence/triggerpoint-grid-1-foam-roller-black-recheck-2026-10-22.txt
- own Partners link not opened.
