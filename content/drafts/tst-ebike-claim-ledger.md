# TST ebike buying guide — claim and evidence ledger

**Editorial checked date:** December 7, 2026 (`2026-12-07`). **LOCAL DRAFT ONLY.** Route: `/guides/how-to-choose-tst-ebike`; `type: guide`; `categoryId: tech`; `status: draft`; `publishedAt: null`; `isDemo: false`; author `duyan` / Duy An Tran. Nothing was imported to a database, published, deployed or tested on a road.

## Evidence boundary

This ledger is an editorial crosswalk, not a replacement for the original bytes. Catalog responses were captured under `tmp/task-tst-ebike/catalog/`; policy responses, extracts and manuals are under `tmp/task-tst-ebike/policies/`. The frozen selection is `tmp/task-tst-ebike/selection.json`. Policy raw/extract registry and quote validation are in `tmp/task-tst-ebike/policy-evidence.json`, `tmp/task-tst-ebike/policies/capture-index.json`, `tmp/task-tst-ebike/policies/verification.json` and `tmp/task-tst-ebike/policy-audit.md`.

The catalog capture records exact HTTP response hashes, selected variant IDs/SKUs, `available=true` and displayed amounts. Availability is a captured storefront state, not a reservation or completed checkout. The editorial date is not substituted for each response's `capturedAt`. Manufacturer figures remain attributed claims; Duyan performed no riding, assembly, range, speed, braking, charging, electrical, crash, weather or safety tests.

The fifth selection was revised before this draft: GT63 was excluded after the official storewide safety wording conflicted with its dirt-bike marketing. R2 replaced it. No GT63 claim is used in the guide. R2's compact recreational framing does not recommend off-road, jumping, stunt or sustained rough-terrain use.

## Affiliate, URL and image rules

- Owner-verified TST store ID: **7076077**, approved currency **USD**. This fact was supplied by the owner; no credentials or affiliate API was queried.
- Exact storefront CTA used by every pick: `https://tstebike.com/?ref=ieozupro` (lowercase `ref`, lowercase value).
- Product-level deep-link attribution is unverified. Pick URLs deliberately use the shared storefront, so the reader must search the exact model, variant and SKU after landing.
- Every official source URL in the draft is dated December 7, 2026 and carries the exact `?ref=ieozupro` suffix. CDN image URLs are media resources and do not carry a referral parameter.
- No coupon percentage, discount amount, unchanged checkout price or affiliate-price guarantee is made. The public code search returned no code-specific result; that is bounded NOT FOUND, not proof the code can never work.
- **OWNER-REPORTED AUTHORIZATION** to use, crop, edit and composite official TST product photography was confirmed December 7, 2026. No written license, named signer, independent clearance, perpetual grant or legal conclusion is asserted.
- Final hero: `/images/articles/how-to-choose-tst-ebike/hero-tst-ebike-composite.jpg`, SHA-256 `6fda03609cf08ad60fc646d4b0ef1f5ce876f28d54df5f47f56460b088b8dcb0`, 115390 bytes, 1600×1000 JPEG. Actual final pixels were read; the asset is a flat warm-paper composite with complete photographed Surfer, Buddy Pro and Carrier models, no room/street source boxes, title or badge overlays. The centered 16:9 crop remains within safe bounds. Different visual scales are editorial and not a size comparison.
- Exact `heroAlt`: `TST Surfer step-through, Buddy Pro folding and Carrier cargo e-bikes on a warm paper background`. Exact `heroCredit`: `Official TST product photography; composite by Duyan Blog.` Media caption guidance: `Cover image: TST Surfer 27.5-inch Step-Thru, TST Buddy Pro 20-inch Folding Ebike and TST Carrier 20-inch Cargo Electric Bike, arranged from official photographs under owner-reported authorization. This is a composite, not our product shoot, a bundle or a scale comparison. R9 and R2 are not pictured. Accessories shown in the Carrier photograph are not an inclusion guarantee.` **OWNER-REPORTED AUTHORIZATION** was confirmed December 7, 2026. No written license, named signer/licensor or independent legal clearance is asserted.
- Five exact merchant-alias thumbnails use `?width=240`, no `ref`, HTTP 200 and full decode per `tmp/task-tst-ebike/media-evidence.json`; all five names/variant IDs match the selected rows. Media evidence records the exact per-thumb SHA-256 and raw files. The merchant resource extension is not treated as response format; actual bytes were PNG/JPEG.

## Selected variants and raw hashes

All five selected rows below are from the frozen selection and were independently checked against captured HTML plus Shopify JSON/JS. Exact displayed amounts are USD sale-price observations on December 7, 2026.

| Rank / model | Selected variant / SKU / variant ID | Displayed USD | Availability | HTML SHA-256 | JSON SHA-256 | JS SHA-256 |
|---|---|---:|---|---|---|---|
| 1 Surfer | Light Green / EBike+RacK+Fender / `375-BLY22-T34K1G` / `44330552262949` | $899.00 | parent=true; selected=true | `5c8bc31c7e6e9090159e3054b7e25d20cefc72c8810a1f70ed29bb5cae5c8e3c` | `3def80a329d95765005814295783ca5656bc4fc9ae04a21feb2875aa050fb33e` | `2a28b4c28eeb1f4f6c9e6b751e6e3d167c5e2da35ed209f0eda9fdcecb2d6de8` |
| 2 Buddy Pro | Black / `375-BHY34-Q5023G` / `50732044353829` | $749.00 | parent=true; selected=true | `013b4823e0cefd52c02e6a12ea0506e23667014f4e3f95ec2dbe4afe824ffc44` | `9687393e3e24b7b511eefa2ea7e89374e674b5939d13d8a0178326c4b5016029` | `88630b81369d9e30832904b82b32a74f9c84dc4577639751a1e26b73faf3f7d0` |
| 3 Carrier | Black / `375-DIY35-S5024G` / `49705803874597` | $999.00 | parent=true; selected=true | `048ebb2fcdb93c38ea78c57012a598994f5d48c48d5a5c448d83f7599333f347` | `d47808491167a22bb5037671ea3bf7dfd6dc304faff570ed12d6c94d23ded579` | `5f1025a0b902a6365ea2083b392996a83bc9d22c19cf36b227329efaf80a8379` |
| 4 R9 | Yellow / Dual battery 130 Miles / `375-DAY52-N85R6G+161-ADY60-K7023` / `51668475052325` | $899.00 | parent=true; selected=true | `0a25f4a2e47bf4f1d1a60d19b1665daeefa9f083f72ce4ed0d5cdbdf9ea6ac28` | `0352054cbd9ea93ed4417c94e6676a73407cf5b78ed8ed78e2e36d9d77ece5da` | `0e1e9f97ec8cc3aa5089466819ef9de1c69e5cf6834fc94e05004681a8bac1f6` |
| 5 R2 | Black / `371-DNY65-J3001G` / `54377608282405` | $599.00 | parent=true; selected=true | `21cce4334bd24945a15d47210dcaf637ba3a8cd773198b5b81827b428eaff0e8` | `f48b2735b65aa6b0b3873b613e2ad6860d9f905e31ec2c2d9bda7e447d4c2df5` | `9b06998be0dbfe31d9dbe88ad624da15bb1ffc488342a5ced192475b75c43f36` |

Raw catalog response registry: `tmp/task-tst-ebike/catalog/capture-index.json`. Human-readable extracts: `surfer.text.txt`, `buddy-pro.text.txt`, `carrier.text.txt`, `r9-selected.text.txt`, and `r2.text.txt`. The old GT63 selection is excluded and is not an evidence source for this article.

## Model claim map

### 1. Surfer — step-through paved commuting

Source URL: `https://tstebike.com/products/tst-surfer-27-5-step-thru-commuter-ebike?ref=ieozupro`; raw files `catalog/surfer.html`, `surfer.json`, `surfer.js.json`; extract `catalog/surfer.text.txt`.

- Exact selected title/variant, price, SKU, ID and availability are pinned in the selected-variant table above. Extract anchors: `surfer.text.txt` L120–142; raw JSON/JS variant records; HTML response hash above.
- Guide claims `1000 W peak`, `48V 15Ah/720Wh`, `65-mile maximum-range claim`, `400 lb maximum load`, `27.5 × 2.25-inch tires` and `71.32 lb vehicle-table weight`. Extract anchors: L151–174 (headline/box); L331–361 (vehicle table); L400–412 (box). The `71.32 lb` value is specifically the vehicle table, not the conflicting lifestyle value.
- Guide preserves conflicts: HTML/description torque `70 Nm` versus `45 Nm`; `720 Wh` versus a description pairing `960 Wh` with the same 48V/15Ah; `71.32 lb` versus `58.86 lb`; range wording mixing 65 miles, 60–80 km and pure-electric claims. Extract anchors: L157–158, L216–222, L243–248, L331–361. These are conflicts, not editorial resolution.
- NOT FOUND in selected evidence: continuous/rated motor wattage and independent UL documentation. No review star count or customer testimonial became a guide score.

### 2. Buddy Pro — folding storage and transport

Source URL: `https://tstebike.com/products/tst-buddy-pro-20-folding-ebike?ref=ieozupro`; raw files `catalog/buddy-pro.html`, `buddy-pro.json`, `buddy-pro.js.json`; extract `catalog/buddy-pro.text.txt`.

- Exact selected title/variant, price, SKU, ID and availability: `buddy-pro.text.txt` L120–138; JSON/JS records; raw hashes above.
- Guide records a folded-dimension conflict rather than adopting the FAQ figure. Same-page marketing `buddy-pro.text.txt` L238/L253 gives **35.9 × 27.6 × 38.8 inches**, while FAQ L287 gives **58.7 × 11.2 × 31.1 inches**. Original HTML L4395/L4402 versus L4547. No settled folded fit is asserted; obtain the current drawing before a trunk/closet decision.
- Guide claims `750 W rated / 1500 W peak`, `48V 15Ah`, `65-mile maximum-range claim`, `500 lb total bike+rider+cargo wording`, `20 × 4-inch tires` and `71.87 lb`. Extract anchors: L272–287 (FAQ); L305–335 (vehicle table). The 500 lb wording is total bike, rider and cargo, not a separate rider/cargo allowance.
- Guide preserves conflicts: Shopify description says 1000 W versus current FAQ 750 W rated/1500 W peak; FAQ charge time 3–4 hours versus vehicle table 4–5 hours; lifestyle/full-suspension copy versus front-suspension wording; headline load versus detailed total-load definition. Extract anchors: L200–221, L272–304, L305–335.
- NOT FOUND: explicit Wh value and independent UL documentation. The manual's 18+ wording is not turned into a universal legal age rule; it remains a model instruction in the policy ledger.

### 3. Carrier — cargo and grocery hauling

Source URL: `https://tstebike.com/products/tst-carrier-20-cargo-electric-bike?ref=ieozupro`; raw files `catalog/carrier.html`, `carrier.json`, `carrier.js.json`; extract `catalog/carrier.text.txt`.

- Exact selected title/variant, price, SKU, ID and availability: `carrier.text.txt` L120–138; JSON/JS records; raw hashes above.
- Guide claims `1300 W peak rear-hub motor`, `60-mile maximum-range claim`, `450 lb maximum load`, `20 × 3-inch tires`, `48V 15Ah battery` and `90.39 lb vehicle-table weight`. Extract anchors: L174–195; L302–333. No continuous motor rating or explicit Wh value is adopted.
- Guide preserves accessory conflict: headline lists six free cargo accessories, while the box list omits most of them. Extract anchors: L138–162 versus L371–383. The `kid-safe passenger setup` marketing claim at L222–227 is not independent child-seat, age or loading evidence; selected evidence does not establish definitive rear-rack/child-seat limits.
- NOT FOUND: continuous/rated motor wattage, explicit Wh value, independent UL record and definitive passenger limits. The guide therefore says to confirm supplied parts and passenger setup in writing.

### 4. R9 — dual-battery longer leisure rides

Source URL: `https://tstebike.com/products/tst-r9-dual-battery-1500w-long-range-full-suspension-moped-style-electric-bike?ref=ieozupro`; selected raw files `catalog/r9-selected.html`, `r9.json`, `r9.js.json`; extract `catalog/r9-selected.text.txt`.

- Exact selected title/variant, price, SKU, ID and availability: extract L140–170, L192–213; selected raw hashes above. The generic `$699` passage at L218–221 is a single-battery promotion and is not assigned to the selected dual-battery SKU.
- Guide claims `2000 W peak / 750 W rated`, `48V 30Ah/1440Wh`, `130-mile maximum-range claim`, `450 lb maximum load`, `20 × 4-inch tires` and `96.5 lb`. Extract anchors: L287–312 (selected comparison); L329–357 (specification table). These are manufacturer-page claims, not tests.
- Guide preserves motor conflict: feature/FAQ says mid-drive at L255 and L384–385, while specification table says hub motor at L342–343. It does not select one architecture. It also notes merchant model-year naming and other page content that says 1500 W peak; no cross-variant transfer is made.
- NOT FOUND: independent UL record, independently tested range and definitive motor architecture. The manual filename's `1500W` is not used as a rating; help-page/current heading and manual scope are revision warnings.

### 5. R2 — compact-wheel recreational trips

Source URL: `https://tstebike.com/products/tst-r2-1500w-fat-tire-off-road-electric-bike?ref=ieozupro`; raw files `catalog/r2.html`, `r2.json`, `r2.js.json`; extract `catalog/r2.text.txt`.

- Exact selected title/variant, price, SKU, ID and availability: extract L140–155; JSON/JS records; raw hashes above.
- Guide claims `1500 W peak`, `80 Nm`, `48V 15Ah/720Wh`, `65-mile maximum-range claim`, `450 lb maximum load`, `16 × 4-inch tires`, `1–5 pedal-assist levels` and `69.45 lb`. Extract anchors: L159–184 (specification); L271–302 (vehicle table). The current captured charger text is the literal `54.6V 1.5V` at L301–302; it is not rewritten as an amp rating or imported into the article.
- Guide preserves the use conflict: R2 product text uses off-road wording at L160, L182–184 and L231–239, while storewide safety text says no jumping, rough terrain, sustained off-road or stunt riding. The article uses only a compact recreational job, recommends none of those prohibited uses, and requires route/legal confirmation.
- NOT FOUND: continuous/rated motor wattage, public-road legal class, independent UL documentation and an exact current serial manual in the selected evidence. Product weight is now FOUND as 69.45 lb and is not called missing.

## Policy, safety and care claims

### Shipping

Official source URL: `https://tstebike.com/pages/shipping-policy?ref=ieozupro`; raw `policies/shipping.html` SHA-256 `64b31d6b48a9dd64bb9fa55f69037f42a82c2abcc04c427070ffc372f91d3908`; extract `shipping.txt` SHA-256 `b0bff01b2d7e6a9482a5d94e6a3f3564d56f612923a5f9d6c8aa97337c68376c`.

- `shipping.txt` L2–6: 3–5 working-day estimate; continental United States; remote/isolated limits; no New York State, Alaska or Hawaii. `faq.txt` L39–42 separately excludes Alaska, Puerto Rico and Hawaii and gives other estimates. The guide calls these estimates and exclusions, never nationwide delivery or guaranteed arrival.
- `shipping.txt` L9–16 and L21–23: signed-but-not-received report window, three-day damage/contact wording, loss investigation up to 15 days, carrier/delay clauses. No fixed universal shipping fee, all-state eligibility, PO/APO/FPO or DC coverage was found.

### Returns and refund conflicts

Official source URL: `https://tstebike.com/pages/return-refund?ref=ieozupro`; raw SHA-256 `80fc3829f43e3ab8b9480f687aed8fa22c0b596574bc3c45a67216e3a0818efc`; extract SHA-256 `23bc98f92d97ad989328d0df5e374922a0dee2dfaf826be10be8a02cc507acb7`.

- `returns.txt` L27–44: unused ≤14 days, buyer pays return freight; days 15–30 adds 30% restocking; ridden change-of-mind marked not eligible; verified quality issue ≤14 days and <10 miles gets possible replacement/refund with TST freight/handling.
- L49–56: contact/authorization/photos; unauthorized parcels may be refused; refund 10–15 business days after inspection.
- L76–78 and L89–99: retain original packaging; contents/receipt; lower clauses say 5-day refunds, 20% after 14 days, used <10 miles within 30 days and up to 35% fee, 72 hours after processing and conflicting RMA language. The guide reports the conflict and promises no free trial, free return, or paid-return outcome.

### Warranty conflicts

Official URL: `https://tstebike.com/pages/warranty?ref=ieozupro`; raw SHA-256 `4c10fe108b8821de92904c290cfcb4beb22350ed2a18a5862156d0bc5f213d9f`; extract SHA-256 `06bdbe2009e7bbe398fc71f87e0dbf9c4c2340bacdb4a247f2f1818539a026e8`.

- `warranty.txt` L8–39: dedicated page lists motor/battery/electronics generally one year (battery excludes normal degradation), frame two years and shorter periods for some components.
- `returns.txt` L62–74: return-page summary lists frame one year and battery/electronics six months; `warranty.txt` L60–75 lists water, misuse, unauthorized modification, abnormal/continuous off-road, jumping, stunt/aggressive riding, heavy rain, submersion, improper assembly and incompatible accessories among exclusions.
- `warranty-guide.txt` (registry source `warranty-guide`) describes two-year component claims. The guide says coverage is unresolved across official surfaces and requests model/serial-specific written terms; no blanket one- or two-year battery promise.

### Assembly and manuals

Official setup URL: `https://tstebike.com/pages/help-center?ref=ieozupro`; raw help SHA-256 `811681e22477dadf73cb5c205cf6ba545890c0b01b2d4c7cae2c2e02a3389565`; extract SHA-256 `2e1df69f1e1eb1ebafa37809f4d899600ee158320da887e9e0646bc6b18e00f2`.

- `faq.txt` L22–23 and `safety.txt` L11: partially assembled; use official guides or professional assembly. `assembly-guide.txt` L17–31 lists unpacking, front wheel, handlebar, seat, pedals, accessories and pre-ride checks. The article does not say tool-free or safe-by-default.
- `policies/manual-visual-excerpts.md` is the visual evidence source for manuals. Surfer/Flyer, Carrier, Buddy Pro and R9 manual p5 excerpts say the supplied or serial-specific approved charger, cool/dry/ventilated indoor hard surface, no cover/liquid. Buddy manual p4 recommends a reputable mechanic check even for experienced assembly. These instructions are kept model-scoped.
- `policies/manual-visual-excerpts.md` and the root manual-pixel audit record direct rendered-page review for all five selected model manuals, including R2. The article uses only the shared approved/original-charger, dry, ventilated, hard-surface and no-cover precautions where supported, and transfers no model-specific temperature or storage number to another bike. The R2 manual is included in the direct review; its exact current serial instructions remain controlling.
- Generic charger article URL: `https://tstebike.com/blogs/best-ebikes/e-bike-charger-compatibility-voltage-and-connector-arent-enough?ref=ieozupro`; extract `charger-compatibility.txt` L4–9, L20–32: exact battery/charger match; never use universal or modified equipment; never charge while sleeping or away. Generic CPSC capture is separate authority context, not a TST certification.
- Generic battery-damage URL: `https://tstebike.com/blogs/best-ebikes/signs-an-e-bike-battery-should-not-be-charged?ref=ieozupro`; `battery-damage.txt` L6–26: swelling, cracks, leaks, unusual heat, smoke, hissing, odor, damaged pins, water/impact or recall are stop-use/contact-support signs. The article avoids DIY fire handling directions.

### Legality, road use and certification

Official safety URL: `https://tstebike.com/pages/safety-disclaimer?ref=ieozupro`; raw SHA-256 `8f2e2b397f8e28543d1991ac3597d4c64edf3306a5ed4d141d7b4182cc4891a4`; extract SHA-256 `7ca3cc9655729a50ddf8586a6712368b877a334ebbb09a068e5fcc7d3b5ecf38`.

- `safety.txt` L3–18: obey traffic/local rules; helmet/age language is merchant wording, not universal law; battery/electrical components are not waterproof; professional assembly is suggested; no jumping, rough terrain, sustained off-road or stunt use. The article does not certify any class, road, path, age or safety outcome.
- Policy audit records CPSC bicycles context, merchant 1500W guides, SGS/`c us803623` marketing and bounded UL search. No exact five-model UL2849/UL2271 certificate, issuer record or public-road homologation was verified. Certification and legality are expressly NOT VERIFIED/NOT FOUND, not declared absent.

### Coupon and terms

Official search URL: `https://tstebike.com/search?q=NGUYENTHIDUYAN&type=page%2Carticle%2Cproduct&ref=ieozupro`; captured search returned HTTP 200 and “No results could be found” (`coupon-search.txt` L1). No code value, percentage, expiry, eligibility, stacking or transaction result was verified. `terms.txt` L19–25 and L86–89 allow price/promotion changes and require coupon application before order completion. The guide makes no coupon or affiliate-price promise.

## Internal-link proof

Lead's `tmp/task-tst-ebike/lead/live-internal-links.json` records December 7, 2026 HTTP 200, exact canonical and `notFound=false` for all six prose destinations used in the guide: `/methodology`, `/affiliate-disclosure`, `/guides`, `/tech`, `/guides/how-to-choose-aosu-security-cameras`, `/best/best-fanttik-tools`. Original HTML files and SHA-256 values are retained in the same lead folder. This is bounded GET proof, not full route/browser QA.

## NOT FOUND and non-claims register

- No road, range, speed, brake, assembly, charging or fire testing.
- No exact public-road legal class, path permission, registration or homologation for any selected model.
- No exact selected-model UL2849/UL2271 certificate or issuer-directory record.
- No reconciled Surfer torque/Wh/weight wording, Buddy Wh/charge-time wording, Carrier rated power/Wh/accessory/passenger limits, R9 motor architecture, or R2 rated power/legal class.
- No universal replacement charger, numeric temperature or storage interval is established across all five models. Directly read selected manuals share indoor/cool/dry/ventilated hard-surface charger wording; confirm the current model/serial instructions, especially original-only warnings for R9 and R2.
- No controlling return fee, used-bike eligibility, refund time or warranty duration across conflicting official pages.
- No fixed shipping price, all-state eligibility, remote-area approval, or guaranteed delivery date.
- No verified coupon value, discount, expiry, stacking or unchanged checkout price.
- No independent safety, fire, crash, weather, battery-life, range or performance conclusion.

## QA and ownership

The policy verifier reported **169 checks, 0 failures** in `tmp/task-tst-ebike/policies/verification.json`; its raw capture and extract hashes are independently retained. The draft remains unpublished and untested against a database or running route. The author released incomplete finalization to lead. Lead corrected final cover parity, attended-charge source attribution, JSON syntax/format and the recursive reading estimate; the hostile reviewer owns the final per-field claim map and semantic recheck. No full guide-route or browser QA is claimed.

## Lead final integration addendum

- Final five-model draft contains 41 blocks; 3769 repository estimator words, 19 minutes. Exact hero caption begins with the final media caption including the Carrier-accessory inclusion caveat; owner-reported authorization date is December 7, 2026. Lead and hostile reviewer read the actual final JPEG bytes, not a filename/DOM inference.
- Raw Shopify `.js` endpoint responses are stored as `.js.json` to reflect their JSON content and prevent ESLint parsing captured data as JavaScript. The six file renames preserve every original byte and SHA256; source URLs/timestamps remain in capture-index.json. No evidence content was re-fetched or rewritten to pass lint.
- `catalog/build-evidence.mjs` now verifies literal/structured anchors and real selected-option hostile controls. The earlier malformed selection trailing comma and incorrect parent-availability/control checks were fixed in the task-local instrumentation. Policy finalizer:169/169; original policy/PDF bytes unchanged.
- Lead directly read all five model manual p5 rendered pages, including R2 p2/p5, recorded in `policies/lead-manual-pixel-audit.md`. R9/R2 warnings require original chargers; replacement wording remains conditional on the exact latest manual and manufacturer. Numeric R2 storage/charging ranges were not inspected or borrowed.
- The potentially contradictory overnight charging blog is not a guide source. The article instead cites the independent CPSC source below, which says be present and never charge while asleep/away. Merchant compatibility/damage guidance and original manual precautions are model-scoped.
- CPSC source: https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Micromobility-Information-Center ; raw `tmp/task-tst-ebike/policies/cpsc-micromobility.html` SHA256 `9f53e19dbf6a62ad8de359ecda0acc00623451cf82cf28fb2ce2807ea47068a4`, extract L28–32. Government navigation is not referral-modified.
- Independent claim map: `tmp/task-tst-ebike/author/claim-map.json`; exact final draft hash and current raw/extract quotes are checked by the new offline gate. No claim of completion substitutes for the actual final verification logs.
