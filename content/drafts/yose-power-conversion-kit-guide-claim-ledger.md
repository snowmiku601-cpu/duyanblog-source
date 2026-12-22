# Claim ledger — Yose Power conversion kit guide

**Evidence date:** 2026-12-22. **Status:** ready to publish under OWNER-REPORTED AUTHORIZATION reaffirmed 2026-12-22 (originally confirmed 2026-12-08; no written license claimed). Local image SHA-256 values and draft hash are pinned below.

## GoAffPro provenance

- Tested storefront URL: `https://yosepower.com/?ref=zitakzlo` (lowercase referral token preserved).
- `tmp/task-bodywel-yose-compare/research/tracking-check.json`: GoAffPro HTTP 200; `visit_id=1691093114`, `cookie_duration=2592000` seconds (30 days).
- Partner note `NGUYENTHIDUYAN` / value `10` is not verified as a working checkout code. Article calls it optional and unverified; no discount promise.

## Six selected catalog records

All six source records below show product `available=true` and the sole/default variant `available=true` in the captured product JSON. Prices are EUR from the supplied dated capture.

| Product | Product ID / variant ID | SKU | Price | Availability |
|---|---:|---|---:|---|
| 36V 250W 28-inch rear cassette + 18Ah | 7559454195847 / 41008660676743 | 2120100215G-1 | €429.00 EUR | Available |
| 36V 250W 28-inch rear freewheel + 18Ah | 7844857151623 / 41756140208263 | 2120100223G | €425.00 EUR | Available |
| 36V 250W 26-inch front + 18Ah HL1 | 8037091901575 / 42345443491975 | 2120100224G | €429.00 EUR | Available |
| 36V 250W 28-inch Front R1 + 13Ah rear-rack battery | 7895286120583 / 41925123801223 | 2120100222G | €479.00 EUR | Available |
| 36V 350W 28-inch rear cassette + 13Ah | 8039171752071 / 42353621074055 | 2120100111G-1 | €399.00 EUR | Available |
| 36V 18Ah Hailong-MIX battery | 7857913954439 / 41794996043911 | 2120100240G | €239.00 EUR | Available |

Evidence: `tmp/task-bodywel-yose-compare/research/yp-rear28-cassette-18ah.js.json`, `yp-rear28-freewheel-18ah.js.json`, `yp-front26-18ah.js.json`, `yp-front28-r1.js.json`, `yp-rear28-350w-cassette-13ah.js.json`, and `yp-batt-36v-18ah.js.json`.

## Conflicts and traps surfaced

- `tmp/task-bodywel-yose-compare/extracted-specs.txt` lines 60–76: cassette 8/9/10-speed, 138 mm, 58 N·m versus freewheel 6/7/8/9-speed, 138 mm, 40 N·m. The €4 difference is €429 − €425; the listed torque gap is 18 N·m, 45% of 40 N·m. These are listing arithmetic, not tested output.
- Same file lines 52–58, 64, 70, 76: front 100 mm versus rear 138 mm; pedal sensor exclusion for Hollowtech II and Octalink; 350W rear kit claims 30–32 km/h versus ordinary EU 250W / 25 km/h restriction. Legal applicability must be checked; no certification asserted.
- Same file lines 64, 82: selected cassette 36V × 18Ah = 648 Wh nominal; standalone Hailong-MIX listing says 666 Wh. Standalone page specifies five gold-plated round contacts, not four pins, approx. 3.8 kg, 1000+ cycles claim and 42V 3A charger. The cycle-life statement remains a seller claim.
- `tmp/task-bodywel-yose-compare/extracted-specs.txt` lines 85–87: Berlin dispatch; policy says Germany 2–4 and other EU 3–5 working days; product pages state 4–8 outside Germany; 30-day conditional return with sale items excluded; both-way shipping costs/risk buyer-paid; 18-month motor/battery warranty, 12 months other kit parts; maximum three-day inspection; monthly charging during extended inactivity.
- `tmp/task-bodywel-yose-compare/research/yose-products.json`: filtering the captured product records for available variants and mid-drive titles/types found no matches; the captured in-stock response did not include mid-drive kits. This says nothing about whether Yose Power makes them elsewhere or at another date.
- The existing A3pro review is a separate product and dated review (5.8/10); it is linked but not duplicated. The six product records above exclude it.

## Draft file hash

- `content/drafts/yose-power-conversion-kit-guide.json`: `27317` bytes, SHA-256 `7bc19d9b7dbb21cbc9d12553e7ae2a7ecdb2e4909f772113911bb2c222dd336c`

## Local image hashes

- `public/images/articles/yose-power-conversion-kit-guide/hero-yose-kits-composite.jpg`: `177041` bytes (`1600×1000`), SHA-256 `322a95c35badc31f65e44b4704ff313364040f42a0dae6019278e50260cc3132`
- `public/images/articles/yose-power-conversion-kit-guide/anatomy-yose-kit-wiring.jpg`: `192382` bytes (`1600×900`), SHA-256 `c43db59cc291add2c0aa787be15b58ddb8d21fb91bd1687d8a9834978b823da3`
- `public/images/articles/yose-power-conversion-kit-guide/guide-yose-matrix.jpg`: `198788` bytes (`1600×900`), SHA-256 `21fa8a4e5b4c91f4ce16a9a83fb764258ccc4a0b29db6a1fc817c8d1df9ba1ab`
