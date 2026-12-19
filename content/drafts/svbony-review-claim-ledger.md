# Claim Ledger — SVBONY SV580 80mm f/4.5 Petzval APO Astrograph Review

- **Audit date:** 2026-12-19
- **Article slug:** `svbony-sv580-astrograph-review`
- **Article type / category:** `review` / `tech`
- **Status:** `draft` (local source of truth; **OWNER-REPORTED AUTHORIZATION confirmed 2026-12-19**)
- **Draft path:** `content/drafts/svbony-sv580-astrograph-review.json`
- **Draft byte length:** `28835`
- **Draft SHA-256:** `0ce9b953bd2a815861a835a15dcd8e99e106b98b3d310a939101b1e2248f8798`

## 1. GoAffPro Offer Provenance (Verified 2026-12-19)

| Field | Verified Value | Notes |
| --- | --- | --- |
| Merchant | svbony | Approved offer (custom non-Shopify store `shop=cbooohkcbp`) |
| GoAffPro Store ID | `7143960` | Approved (`USD`) |
| Exact Storefront URL | `https://www.svbony.com/?ref=NGUYENTHIDUYAN` | **UPPERCASE** `ref=NGUYENTHIDUYAN` preserved verbatim |
| Cookie duration | `5184000` seconds (60 days) | Confirmed in captured `goaffpro-loader.js` |
| Live tracking `visit_id` | `1687569266` | Confirmed on 2026-12-19 |
| Partner coupon note | None (`null`) | Zero discount promises made |

## 2. Local Media Inventory & Owner-Reported Authorization

> **OWNER-REPORTED AUTHORIZATION (confirmed 2026-12-19):** All three local JPEG assets below were derived from official SVBONY product gallery images on `res.svbony.com/s_file/` under owner-reported authorization confirmed December 19, 2026. **No written image license, named signer, or independent legal clearance is claimed.** An approved affiliate partnership is not an image license.

| Role | Local Path | Dimensions | Bytes | SHA-256 |
| --- | --- | --- | --- | --- |
| Hero cover | `public/images/articles/svbony-sv580-astrograph-review/hero-svbony-review.jpg` | `1600 × 1000` | `121830` | `98d0165a5d2ac163b9685dca83146f321e1765c2c548f0909f61ea9c112adb16` |
| Optical & Mechanical Anatomy (in-body) | `public/images/articles/svbony-sv580-astrograph-review/anatomy-svbony-optics.jpg` | `1600 × 900` | `184654` | `ce7908b3fa89cf26454769dbacd08fb84e4217102b0e8cd64fb5a8b6a222a32f` |
| Dual Interface & Footprint detail (in-body) | `public/images/articles/svbony-sv580-astrograph-review/detail-svbony-kit.jpg` | `1600 × 900` | `227211` | `b207df444aea5621c22f1f3825f716fcf098048945a7ccd0775bdab3dc096df2` |

- **Remote pick thumbnail (single-asset Next.js `remotePatterns` allowlist):** `https://res.svbony.com/s_file/20260911/1_20260911174446_0638.webp` (clean native RGBA WebP without query parameters)

## 3. Claim-to-Evidence Provenance

| Claim / Specification | Exact Draft Value | Primary Evidence Capture (2026-12-19) | Scope / Caveat |
| --- | --- | --- | --- |
| Product & Variant Identity | SVBONY SV580 80mm f/4.5 Petzval APO Super ED Full-Frame Astrograph; variant `OTA`; SKU `F9395B`; product ID `1000822` | `tmp/task-berny-svbony-wtfudge/svbony/research/sv580-product.html` & `selection.json` | Imaging OTA only; no eyepiece, diagonal, tripod socket, camera, or EAF supplied |
| Price & Stock | `$1,699.99 USD`; page displays `In Stock`, available OTA swatch, Add To Cart; JSON-LD shows `InStock` and `1699.99 USD` | `sv580-product.html` | Dated storefront capture; not a completed cart transaction |
| Core Optical Formula | `80 mm` clear aperture, `360 mm` focal length, `f/4.5`, Sextuplet Petzval APO (`6 elements, including 2 ED elements`), `FCD100 Super ED` and `FMC` broadband coating wording, full-frame supported (`44 mm` in official diagram), `55 mm` back focus | `sv580-product.html` spec table + gallery diagrams | Manufacturer claims; zero bench interferometry, tilt, or star-field testing performed |
| Mechanical & Thread Specs | `Φ114 × 365 mm` fully retracted, Black Anodized + Sandblasted, Threaded (helical) focusing, `360°` stepless CAA with graduated scale, `M93 × 1` objective thread, `M76 × 1` main tube, `M48 & M54` camera adapters, built-in `2-inch` filter thread, `254 mm` Vixen dovetail + top handle + side Vixen shoe; `SV242 EAF Not Included` | `sv580-product.html` & `verified-live/gallery/sv580-*.webp` | Confirm compatible EAF bracket and exact back-focus reference plane before ordering spacers |
| Documented Omissions | OTA weight unpublished; no itemized box checklist in text; `530 × 380 × 230 mm` carrying case pictured without written inclusion confirmation; `Relevant Documents` explicitly reads "There are currently no documents available for this product"; no waterproofing/IP rating stated | `sv580-product.html` & `findings.json` | Document search limit — buyers advised to confirm weight and case inclusion in writing citing SKU `F9395B` |
| Shipping Contradictions & Remote Fee | Product/FAQ cites `3–7` or `4–9` business days; `/pages/shipping` states worldwide dispatch from Hong Kong, `DHL (7–15 days)` for `>2 kg`, Economy `25–45 days` / Expedited `15–25 days` `<2 kg`, and `about 30USD` DHL remote-area fee; JSON-LD `0.00 USD` rate is not a free-shipping promise | `tmp/task-berny-svbony-wtfudge/svbony/research/pages-shipping.html` & `sv580-product.html` | Reconciled explicitly without treating either window as a universal guarantee |
| Returns & Warranty | `30 days` DOA quality report for inspection/replacement; **`3 days`** photo + receipt proof window for outer-package transit damage; normal warranty repair/replacement return postage paid by buyer; links separate `/Warranties-Guarantee` page (not captured) | `tmp/task-berny-svbony-wtfudge/svbony/research/pages-return-exchange-policy.html` | Buyers advised to inspect outer carton immediately and request full warranty terms |
| Weighted Editorial Score | `(8.5×3 + 8.0×3 + 5.0×2 + 7.5×2 + 5.5×2) / 12 = 85.5 / 12 = 7.125 -> 7.1/10` | Editorial judgment per `/methodology` | Zero optical, star-field, or autofocus measurements |
