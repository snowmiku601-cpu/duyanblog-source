# Claim ledger — Yose Power kit vs Bodywel e-bike

**Evidence date:** 2026-12-22. **Status:** ready to publish under OWNER-REPORTED AUTHORIZATION confirmed 2026-12-22 for Bodywel and reaffirmed 2026-12-22 for Yose Power (originally confirmed 2026-12-08; no written license claimed). Local image SHA-256 values and draft hash are pinned below.

## GoAffPro provenance

- Yose tested storefront: `https://yosepower.com/?ref=zitakzlo` (lowercase). `tmp/task-bodywel-yose-compare/research/tracking-check.json` records HTTP 200, `visit_id=1691093114`, `cookie_duration=2592000` seconds (30 days).
- Bodywel tested storefront: `https://bodywel.com/?ref=NGUYENTHIDUYAN` (uppercase). Same capture records HTTP 200, `visit_id=1691093033`, `cookie_duration=604800` seconds (7 days).
- No Bodywel coupon. Yose partner note `NGUYENTHIDUYAN` / value `10` is optional and unverified at checkout; it is not counted as a discount.

## Selected variants and price record

- **Yose cassette conversion kit:** product `7559454195847`, variant `41008660676743`, SKU `2120100215G-1`, €429.00 EUR, available true. Source: `tmp/task-bodywel-yose-compare/research/yp-rear28-cassette-18ah.js.json`.
- **Bodywel T16 Pro no-rack Black:** product `7415432740954`, variant `41738860363866`, SKU `L-T16PRO-BK`, €419.99 EUR, available true. Source: `tmp/task-bodywel-yose-compare/research/bw-t16pro.js.json` and `extracted-specs.txt` lines 19–39.
- **Bodywel F20 Pro Green:** product `7567200616538`, variant `42237346414682`, SKU `L-F20PRO-GN`, €789.99 EUR, available true; “Preorder” and “Add to Cart” both appear in product text. Black sibling is variant `42237346447450`, SKU `L-F20PRO-BK`, €789.99 EUR, available true. Source: `tmp/task-bodywel-yose-compare/research/bw-f20pro.js.json` and `extracted-specs.txt` lines 2–16.
- **F20 warranty fact:** `tmp/task-bodywel-yose-compare/research/bw-warranty-alt.html` lines 3313, 3318, 3324–3326: motor, controller and battery rows list one year; battery clause says new replacement eligibility within 180 days, and later wording is unclear. Frames are two years in the warranty page’s main clause.
- **A3pro context, dated separately:** `tmp/task-bodywel-yose-compare/research/yose-products.json` contains product `8095342461063`, variant `42652474212487`, SKU `2120100290G`, available true, €459.00 EUR at the December 22 catalog capture (compare-at €469.00). The existing article `content/drafts/yose-power-a3pro-28-inch-conversion-kit-review.json` records €469.00 EUR on December 8, 2026 and the article's own 5.8/10 verdict. The two snapshots are not merged into a single current price claim.

## Contradictions and arithmetic

- **Yose:** `tmp/task-bodywel-yose-compare/extracted-specs.txt` lines 60–70 lists cassette 58 N·m versus freewheel 40 N·m and 8/9/10-speed cassette versus 6/7/8/9-speed freewheel; price gap €4.00 EUR, claimed torque gap 18 N·m (45% of 40 N·m). `yp-rear28-cassette-18ah.js.json` records 138 mm and PAS non-fit notes. `yp-batt-36v-18ah.js.json` gives a 666 Wh seller figure while 36V × 18Ah = 648 Wh label arithmetic.
- **T16:** `extracted-specs.txt` lines 29–38 and `bw-t16pro.js.json`: 36V 10Ah = 360 Wh nominal by arithmetic, while product badge says “250Wh”; range text says up to 50 km in one area and 45 km in another; payload areas show 120 kg / 265 lb and 100 kg. No range test is claimed.
- **F20:** `extracted-specs.txt` lines 7–15: 48V × 20Ah = 960 Wh nominal; 39.35 kg and 86.76 lb; 110 km versus 90 km; 120 kg paired with 165.35 lb even though 120 kg ≈264.6 lb; conflicting 172×60×138 cm versus imperial lengths/heights and 22.4 versus 27.6-inch handlebar entries.
- **Cost per nominal Wh:** Yose kit €429.00 / 648 Wh ≈ €0.66 EUR/Wh; T16 €419.99 / 360 Wh ≈ €1.17 EUR/Wh; F20 €789.99 / 960 Wh ≈ €0.82 EUR/Wh. Yose's standalone 666 Wh seller listing would give €0.64 EUR/Wh for the kit price if used as the divisor, but the article retains both source bases. These are not tested usable energy; donor and labor costs are excluded from kit arithmetic.
- Price differences: €429.00 − €419.99 = €9.01; €789.99 − €429.00 = €360.99; €789.99 − €419.99 = €370.00; rack T16 option is €479.99, €60 above the no-rack listing.

## Policy contrast captured

- `tmp/task-bodywel-yose-compare/extracted-specs.txt` lines 41–44, `bodywel-refund.html`, `bodywel-shipping.html`, and `bw-warranty-alt.html`: UK/EU warehouse free-shipping wording; Hong Kong return address; 15-day wording, sale-item exclusion and separate EU 14-day cooling-off paragraph; two-year frame, one-year electronics, and battery replacement within first 180 days wording.
- `extracted-specs.txt` lines 84–87, `yose-shipping.html`, `yose-refund.html`, `yp-warranty-alt.html`: Berlin dispatch; policy says 2–4 working days Germany / 3–5 other EU while product listings say 4–8 outside Germany; 30-day policy excludes sale items; both-way return shipping and transit risk buyer-paid; motor/battery 18-month product terms, other parts 12 months; three-day inspection and monthly charge instruction.
- These summaries do not decide statutory rights for a specific purchase. The article calls for transaction-specific clarification rather than legal conclusions.

## Draft file hash

- `content/drafts/yose-power-kit-vs-bodywel-ebike.json`: `26466` bytes, SHA-256 `486e7ebff6290d94cc1295918c2b8545a83735a37606084d5e06ea274d2bcf36`

## Local image hashes

- `public/images/articles/yose-power-kit-vs-bodywel-ebike/hero-yose-vs-bodywel.jpg`: `211945` bytes (`1600×1000`), SHA-256 `3d3a46acfd6fc41887a8314aaeb1bc0448a0dd05eb94754874a1766a32ffc5a5`
- `public/images/articles/yose-power-kit-vs-bodywel-ebike/compare-yose-vs-bodywel-grid.jpg`: `211167` bytes (`1600×900`), SHA-256 `a6b109be598aa726e36c368c055709096349eb5177157c2825cd3ea23189379e`
- `public/images/articles/yose-power-kit-vs-bodywel-ebike/compare-total-cost-legal.jpg`: `216018` bytes (`1600×900`), SHA-256 `6a854f8191b2a3befdb46efe374f09d578319af978bb4f84b42f811670486d5b`
