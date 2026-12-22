/** Deterministic offline READ-ONLY integrity gate — Yose Power kit vs Bodywel e-bike comparison.
 * Exercises actual content-schema, InlineText, DirectAffiliateButton, AffiliateDisclosure,
 * seo/buildMetadata, JsonLd, Sharp decode, and Next matchRemotePattern.
 * No network, DB, Prisma, dotenv, secret reads, or file writes.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { isDeepStrictEqual as equal } from "node:util";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = {
  slug: "yose-power-kit-vs-bodywel-ebike",
  category: "tech",
  section: "Tech",
  yoseHost: "yosepower.com",
  yoseRef: "zitakzlo",
  yoseStore: "https://yosepower.com/?ref=zitakzlo",
  bodywelHost: "bodywel.com",
  bodywelRef: "NGUYENTHIDUYAN",
  bodywelStore: "https://bodywel.com/?ref=NGUYENTHIDUYAN",
  draftPath: "content/drafts/yose-power-kit-vs-bodywel-ebike.json",
  ledgerPath: "content/drafts/yose-power-vs-bodywel-claim-ledger.md",
  draftBytes: 26466,
  draftSha: "486e7ebff6290d94cc1295918c2b8545a83735a37606084d5e06ea274d2bcf36",
  blockCount: 29,
  wordCount: 2916,
  minutes: 15,
  thumbs: [
    {
      idx: 23,
      store: "https://yosepower.com/?ref=zitakzlo",
      ref: "zitakzlo",
      url: "https://cdn.shopify.com/s/files/1/0378/5506/8295/files/E-Bike_Conversion_Kit_36V_250W_28_Rear_Motor_Kit_for_Cassette_with_36V_18Ah_Battery_and_Charger-1_eaac853e-48c6-4f8f-b91d-abf747c4a862.jpg?v=1782805359&width=600",
    },
    {
      idx: 22,
      store: "https://bodywel.com/?ref=NGUYENTHIDUYAN",
      ref: "NGUYENTHIDUYAN",
      url: "https://cdn.shopify.com/s/files/1/0642/5296/9050/files/9_865b6dac-831c-4754-971d-1f40ec7de0c4.png?v=1787120304&width=600",
    },
    {
      idx: 21,
      store: "https://bodywel.com/?ref=NGUYENTHIDUYAN",
      ref: "NGUYENTHIDUYAN",
      url: "https://cdn.shopify.com/s/files/1/0642/5296/9050/files/4_3.png?v=1787121152&width=600",
    },
  ],
  images: [
    {
      path: "/images/articles/yose-power-kit-vs-bodywel-ebike/hero-yose-vs-bodywel.jpg",
      w: 1600,
      h: 1000,
      bytes: 211945,
      sha: "3d3a46acfd6fc41887a8314aaeb1bc0448a0dd05eb94754874a1766a32ffc5a5",
    },
    {
      path: "/images/articles/yose-power-kit-vs-bodywel-ebike/compare-yose-vs-bodywel-grid.jpg",
      w: 1600,
      h: 900,
      bytes: 211167,
      sha: "a6b109be598aa726e36c368c055709096349eb5177157c2825cd3ea23189379e",
    },
    {
      path: "/images/articles/yose-power-kit-vs-bodywel-ebike/compare-total-cost-legal.jpg",
      w: 1600,
      h: 900,
      bytes: 216018,
      sha: "6a854f8191b2a3befdb46efe374f09d578319af978bb4f84b42f811670486d5b",
    },
  ],
  requiredTokens: [
    "2120100215G-1",
    "L-T16PRO-BK",
    "41738860363866",
    "L-F20PRO-GN",
    "42237346414682",
    "€429.00 EUR",
    "€419.99 EUR",
    "€479.99 EUR",
    "€789.99 EUR",
    "€9.01 EUR",
    "€360.99 EUR",
    "€370.00 EUR",
    "€60.00 EUR",
    "648 Wh",
    "666 Wh",
    "360 Wh",
    "250Wh",
    "960 Wh",
    "€0.66 EUR/Wh",
    "€0.64 EUR/Wh",
    "€1.17 EUR/Wh",
    "€0.82 EUR/Wh",
    "39.35 kg",
    "165.35 lb",
    "264.6 lb",
    "Hong Kong",
    "Berlin",
    "180 days",
    "€459.00 EUR",
    "€469.00 EUR",
    "December 8, 2026",
    "5.8/10",
    "ref=zitakzlo",
    "ref=NGUYENTHIDUYAN",
  ],
};

let checks = 0;
let failures = 0;
let networkAttempts = 0;
function check(name, ok, detail = "") {
  checks++;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}

const bytes = (f) => readFileSync(path.resolve(ROOT, f));
const text = (f) => bytes(f).toString("utf8");
const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const sha1 = (b) => createHash("sha1").update(b).digest("hex");
const parseUrl = (s) => {
  try {
    return new URL(s);
  } catch {
    return null;
  }
};
const visible = (v) =>
  typeof v === "string"
    ? v
    : Array.isArray(v)
      ? v.map(visible).join("\n")
      : v && typeof v === "object"
        ? Object.entries(v)
            .filter(([k]) => !["url", "imageUrl", "href", "src", "type"].includes(k))
            .map(([, x]) => visible(x))
            .join("\n")
        : "";

function reading(v) {
  const skip = new Set(["url", "href", "src", "alt", "credit", "id", "image"]);
  const n = (x) =>
    typeof x === "string"
      ? x.split(/\s+/).filter(Boolean).length
      : Array.isArray(x)
        ? x.reduce((s, c) => s + n(c), 0)
        : x && typeof x === "object"
          ? Object.entries(x).reduce((s, [k, c]) => s + (skip.has(k) ? 0 : n(c)), 0)
          : 0;
  const words = n(v);
  return { words, minutes: Math.max(1, Math.min(600, Math.round(words / 200))) };
}

function bareStringsValid(d) {
  return (
    Object.entries(d)
      .filter(([k, v]) => typeof v === "string" && !["deck", "tldr"].includes(k))
      .every(([, v]) => v.length <= 191) &&
    d.heroAlt.length <= 125 &&
    d.tags.every((t) => t.length <= 191) &&
    d.blocks
      .filter((b) => b.type === "sources")
      .every((b) => b.items.every((s) => s.label.length <= 191))
  );
}

function secureUrl(s) {
  const x = parseUrl(s);
  if (!x || x.protocol !== "https:" || x.port || x.username || x.password || x.hash || /\s|\\/.test(s)) return false;
  return s.startsWith(`https://${x.hostname}/`);
}

function exactRef(s, host, ref) {
  const x = parseUrl(s);
  if (!secureUrl(s) || x.hostname !== host) return false;
  const pairs = x.search.slice(1).split("&").filter(Boolean);
  const refs = pairs.filter((p) => {
    try {
      return decodeURIComponent(p.split("=")[0]).toLowerCase() === "ref";
    } catch {
      return true;
    }
  });
  return refs.length === 1 && refs[0] === `ref=${ref}` && x.searchParams.getAll("ref").length === 1 && pairs.length === 1;
}

const currencyClean = (s) => !/[$£¥]|\b(?:USD|GBP|CAD|AUD|JPY|RMB|CNY)\b/i.test(s);
const HANDS = [
  /\b(?:we|I|Duyan|our team)\s+(?:personally\s+|actually\s+)?(?:tested|handled|bought|measured|used|rode|ridden|charged|weighed|braked|installed|tried)\b/,
  /\bin our (?:tests|testing|lab|ride test|road test)\b/,
  /\bour (?:test results|hands-on testing|ride results|range test)\b/,
];
const PRICES = [
  /\b(?:referral|affiliate)(?: code| links?)?[^.!?;]{0,90}\b(?:does not|do not|doesn't|don't|won't|will not|never) (?:change|affect|increase|raise|alter)s?\b[^.!?;]{0,60}\b(?:price|prices|cost|costs)\b/,
  /\b(?:at )?no (?:extra|additional) (?:cost|charge)\b/,
  /\b(?:the )?price (?:you pay )?(?:is|will be|stays|remains) (?:the )?(?:same|unchanged)\b/,
  /\b(?:guaranteed|guarantees?)\s+(?:10%|discount|checkout price|saving|savings)\b/,
];
function affirmatives(v, patterns) {
  return v
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .filter((s) => !s.endsWith("?"))
    .flatMap((sentence) =>
      patterns.flatMap((p) =>
        [...sentence.matchAll(new RegExp(p.source, "gi"))]
          .filter((m) => {
            const prefix = sentence.slice(0, m.index).slice(-90);
            return !/\b(?:no|not|nor|never|without|zero|cannot|can't|did not|didn't)\b/i.test(prefix);
          })
          .map((m) => m[0]),
      ),
    );
}
function forbiddenLd(v) {
  return (
    !!v &&
    typeof v === "object" &&
    Object.entries(v).some(
      ([k, x]) =>
        /^(?:aggregateRating|review|reviewRating|ratingValue|reviewCount|offers)$/i.test(k) ||
        (k === "@type" &&
          [x].flat().some((t) => /^(?:Product|Review|AggregateRating|FAQPage|Offer|AggregateOffer)$/i.test(String(t)))) ||
        forbiddenLd(x),
    )
  );
}
function anchors(html) {
  return [...html.matchAll(/<a\b([^>]*)>/g)].map((m) => {
    const a = Object.fromEntries(
      [...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2].replaceAll("&amp;", "&")]),
    );
    return { ...a, rel: (a.rel ?? "").split(/\s+/) };
  });
}
function exported(m, pred) {
  for (let i = 0; i < 4; i++) {
    if (pred(m)) return m;
    m = m?.default;
  }
  throw Error("Missing actual TypeScript export");
}

async function main() {
  globalThis.fetch = () => {
    networkAttempts++;
    throw Error("Offline gate forbids network");
  };
  process.env.TSX_DISABLE_CACHE = "1";

  check("draft and ledger exist", existsSync(path.resolve(ROOT, C.draftPath)) && existsSync(path.resolve(ROOT, C.ledgerPath)));
  const draftBytes = bytes(C.draftPath);
  const raw = draftBytes.toString("utf8");
  const ledger = text(C.ledgerPath);
  check(
    "draft has no UTF-8 BOM, no mojibake, and matches pinned byte count + SHA-256",
    !(draftBytes[0] === 0xef && draftBytes[1] === 0xbb && draftBytes[2] === 0xbf) &&
      !/Ã|Â£|â€/.test(raw) &&
      draftBytes.length === C.draftBytes &&
      sha256(draftBytes) === C.draftSha,
    `${draftBytes.length} B | ${sha256(draftBytes)}`,
  );

  const d = JSON.parse(raw);
  const blocks = d.blocks;
  const body = blocks.filter((b) => b.type !== "sources").map(visible).join("\n");
  const editorial = [d.title, d.deck, d.tldr, d.heroAlt, d.heroCredit, visible(d.tags), body].join("\n");

  check(
    "unpublished versus metadata, real author, null reviewer, dated 2026-12-22 and tech category",
    d.type === "versus" &&
      d.slug === C.slug &&
      d.categoryId === C.category &&
      d.status === "draft" &&
      d.publishedAt === null &&
      d.isDemo === false &&
      d.authorSlug === "duyan" &&
      d.authorByline === "Duy An Tran" &&
      d.reviewerSlug === null &&
      d.lastReviewedAt === "2026-12-22T00:00:00.000Z" &&
      !d.scores,
  );
  check(
    "title <=60 without exclamation; deck dated; VARCHAR(191) and heroAlt<=125 bounds",
    d.title.length <= 60 && !d.title.includes("!") && d.deck.includes("December 22, 2026") && bareStringsValid(d),
  );

  const est = reading(blocks);
  check(
    "exact block count, recursive word count and readingMinutes parity",
    blocks.length === C.blockCount && est.words === C.wordCount && est.minutes === C.minutes && d.readingMinutes === est.minutes,
    `${blocks.length} blocks; ${est.words} words -> ${est.minutes} min`,
  );

  check(
    "honest opening warning callout links A3pro review, owner-reported auth confirmed 2026-12-22, zero pending text",
    blocks[0]?.type === "callout" &&
      blocks[0].variant === "warning" &&
      blocks[0].text.includes("zero hands-on") &&
      blocks[0].text.includes("December 22, 2026") &&
      blocks[0].text.includes("/reviews/yose-power-a3pro-28-inch-conversion-kit-review") &&
      blocks[1]?.type === "paragraph" &&
      blocks[1].text.startsWith("Cover image:") &&
      blocks[1].text.includes("OWNER-REPORTED AUTHORIZATION was confirmed December 22, 2026 for Bodywel") &&
      d.heroCredit.includes("Duyan Blog") &&
      !/\b(?:Publication hold|pending|planned)\b/i.test(editorial),
  );

  const imageBlocks = blocks.filter((b) => b.type === "image");
  const picks = blocks.filter((b) => b.type === "pick");
  const faqs = blocks.filter((b) => b.type === "faq");
  const sources = blocks.filter((b) => b.type === "sources").flatMap((b) => b.items);

  check(
    "two in-body 16:9 image blocks (grid + total-cost diagram) carry clean attribution credits",
    imageBlocks.length === 2 &&
      imageBlocks[0].src === C.images[1].path &&
      imageBlocks[1].src === C.images[2].path &&
      imageBlocks.every((b) => b.credit?.includes("Duyan Blog") && !/\b(?:pending|hold)\b/i.test(b.credit)),
  );
  check(
    "three picks ranked 1..3 pair exact lowercase Yose ref with uppercase Bodywel ref and pinned thumbnails",
    picks.length === 3 &&
      picks.every((p, i) => p.rank === i + 1 && p.url === C.thumbs[i].store && p.imageUrl === C.thumbs[i].url),
  );
  check(
    "eight distinct FAQs and final dated sources block with relative A3pro link and zero /tmp/",
    faqs.length === 1 &&
      faqs[0].items.length === 8 &&
      blocks.at(-1).type === "sources" &&
      blocks.at(-1).title.includes("December 22, 2026") &&
      sources.every((s) => !/tmp\//i.test(s.url ?? "")) &&
      sources.filter((s) => s.url === "/reviews/yose-power-a3pro-28-inch-conversion-kit-review").length === 1,
  );

  const commercial = sources.filter((s) => !s.url.startsWith("/"));
  const yoseSources = commercial.filter((s) => parseUrl(s.url)?.hostname === C.yoseHost);
  const bodywelSources = commercial.filter((s) => parseUrl(s.url)?.hostname === C.bodywelHost);
  check(
    "all 10 commercial sources carry exact case-sensitive refs (5 Yose lowercase + 5 Bodywel uppercase) with hostile controls",
    commercial.length === 10 &&
      yoseSources.length === 5 &&
      bodywelSources.length === 5 &&
      yoseSources.every((s) => exactRef(s.url, C.yoseHost, C.yoseRef)) &&
      bodywelSources.every((s) => exactRef(s.url, C.bodywelHost, C.bodywelRef)) &&
      !exactRef(`https://${C.yoseHost}/?ref=${C.yoseRef.toUpperCase()}`, C.yoseHost, C.yoseRef) &&
      !exactRef(`https://${C.bodywelHost}/?ref=${C.bodywelRef.toLowerCase()}`, C.bodywelHost, C.bodywelRef),
  );
  check(
    "strict EUR-only currency hygiene with foreign-currency controls",
    currencyClean(raw) && raw.includes("€429.00 EUR") && raw.includes("€419.99 EUR") && !currencyClean("$420 USD") && !currencyClean("£420 GBP"),
  );
  check(
    "zero affirmative hands-on testing or affiliate-price guarantees with positive controls",
    affirmatives(editorial, [...HANDS, ...PRICES]).length === 0 &&
      affirmatives("We rode both bikes. The price you pay stays the same.", [...HANDS, ...PRICES]).length === 2,
  );
  check(
    "all required verified tokens (both brands, Wh/EUR math, A3pro dated separation) present",
    C.requiredTokens.every((t) => editorial.includes(t)),
    C.requiredTokens.filter((t) => !editorial.includes(t)).join(", "),
  );
  check(
    "no DB commerce embeds or go: links",
    blocks.every((b) => !b.offerId && !["offerEmbed", "comparisonEmbed"].includes(b.type)) && !/go:|\/go\//.test(editorial),
  );

  // ACTUAL repo module verification
  const { tsImport } = await import("tsx/esm/api");
  const schema = exported(await tsImport("../src/lib/content-schema.ts", import.meta.url), (m) => typeof m?.serializeBlocks === "function");
  const parsed = schema.parseBlocks(schema.serializeBlocks(blocks));
  check("ACTUAL content-schema serializeBlocks/parseBlocks 100% parity", equal(parsed, blocks) && parsed.length === C.blockCount);

  const affiliate = exported(await tsImport("../src/components/affiliate/affiliate-link.tsx", import.meta.url), (m) => typeof m?.DirectAffiliateButton === "function");
  const inline = exported(await tsImport("../src/components/editorial/inline-text.tsx", import.meta.url), (m) => typeof m?.InlineText === "function");
  const { createElement: h } = await import("react");
  const { renderToStaticMarkup: render } = await import("react-dom/server");

  const ctaHtml = render(
    h(
      "div",
      null,
      h(affiliate.DirectAffiliateButton, { url: C.yoseStore }, "Visit Yose"),
      h(affiliate.DirectAffiliateButton, { url: C.bodywelStore }, "Visit Bodywel"),
      h(affiliate.AffiliateDisclosure),
    ),
  );
  const as = anchors(ctaHtml);
  check(
    "ACTUAL DirectAffiliateButton renders both exact refs with sponsored noopener new-tab CTA",
    as[0]?.href === C.yoseStore &&
      as[1]?.href === C.bodywelStore &&
      as.slice(0, 2).every((a) => a.target === "_blank" && a.rel.includes("sponsored") && a.rel.includes("noopener")) &&
      ctaHtml.includes("Affiliate disclosure"),
  );

  const xssProbe = render(h(inline.InlineText, { text: "<script>alert(1)</script> [Compare](/compare)" }));
  check(
    "ACTUAL InlineText escapes raw HTML and preserves internal link",
    xssProbe.includes("&lt;script&gt;") && !xssProbe.includes("<script>") && anchors(xssProbe)[0]?.href === "/compare",
  );

  process.env.NEXT_PUBLIC_SITE_URL = "https://duyanblog.com";
  const seo = exported(await tsImport("../src/lib/seo.ts", import.meta.url), (m) => typeof m?.buildMetadata === "function");
  const ld = exported(await tsImport("../src/components/seo/json-ld.tsx", import.meta.url), (m) => typeof m?.JsonLd === "function");
  const route = `/compare/${C.slug}`;
  const meta = seo.buildMetadata({ title: d.title, description: d.deck, path: route, image: d.heroImage, type: "article", publishedTime: null, modifiedTime: d.lastReviewedAt, authors: [d.authorByline], section: C.section, noIndex: true });
  const artLd = seo.articleJsonLd({ type: d.type, title: d.title, deck: d.deck, slug: d.slug, path: route, image: d.heroImage, authorName: d.authorByline, authorSlug: d.authorSlug, publishedAt: null, updatedAt: new Date(d.lastReviewedAt), section: C.section });
  const ldHtml = render(h(ld.JsonLd, { data: [artLd] }));
  const ldParsed = JSON.parse(ldHtml.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]);
  check(
    "ACTUAL metadata noindex draft + clean Article JSON-LD without Product/Review/FAQPage",
    meta.robots?.index === false && ldParsed[0]["@type"] === "Article" && !Object.hasOwn(ldParsed[0], "datePublished") && !forbiddenLd(ldParsed),
  );

  // Local 3 studio JPEGs
  const sharp = (await import("sharp")).default;
  const manifest = JSON.parse(text("public/images/.media-manifest.json"));
  let allImgsOk = true;
  const imgNotes = [];
  for (const img of C.images) {
    const b = bytes(`public${img.path}`);
    const m = await sharp(b).metadata();
    const dec = await sharp(b).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const corners = [[0, 0], [img.w - 1, 0], [0, img.h - 1], [img.w - 1, img.h - 1]];
    const cornersOk = corners.every(([x, y]) => [246, 243, 236].every((v, ch) => Math.abs(dec.data[(y * img.w + x) * dec.info.channels + ch] - v) <= 4));
    const ok =
      b.length === img.bytes &&
      sha256(b) === img.sha &&
      b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) &&
      m.format === "jpeg" &&
      m.width === img.w &&
      m.height === img.h &&
      cornersOk &&
      equal(manifest[img.path], { width: img.w, height: img.h }) &&
      ledger.includes(img.sha);
    if (!ok) {
      allImgsOk = false;
      imgNotes.push(`${img.path} (bytes=${b.length}, dims=${m.width}x${m.height}, corners=${cornersOk})`);
    }
  }
  check(
    "all 3 studio JPEGs (1600x1000 hero + 2x 1600x900) pass Sharp decode, #F6F3EC corners, manifest (46) and ledger SHA",
    allImgsOk && Object.keys(manifest).filter((k) => k.startsWith("/")).length === 46,
    imgNotes.join("; "),
  );

  // Next remotePatterns + installed Next matcher
  const nextConfig = exported(await tsImport("../next.config.ts", import.meta.url), (m) => !!m?.images);
  const patterns = nextConfig.images.remotePatterns;
  const require = createRequire(import.meta.url);
  const matcher = require("next/dist/shared/lib/match-remote-pattern.js");
  const allMatch = C.thumbs.every(
    ({ idx, url, ref }) =>
      matcher.matchRemotePattern(patterns[idx], new URL(url)) &&
      !matcher.matchRemotePattern(patterns[idx], new URL(url.replace("width=600", "width=601"))) &&
      !matcher.matchRemotePattern(patterns[idx], new URL(`${url}&ref=${ref}`)),
  );
  check(
    "next.config.ts pins all 3 exact comparison thumbnails (29 total) with hostile rejection",
    patterns.length === 29 && allMatch,
  );

  check(
    "ledger pins draft SHA, both GoAffPro visits, both exact refs and OWNER-REPORTED AUTHORIZATION with zero placeholders",
    ledger.includes(C.draftSha) &&
      ledger.includes("1691093114") &&
      ledger.includes("1691093033") &&
      ledger.includes("ref=zitakzlo") &&
      ledger.includes("ref=NGUYENTHIDUYAN") &&
      ledger.includes("OWNER-REPORTED AUTHORIZATION") &&
      !ledger.includes("TO-BE-FILLED"),
  );
  check(
    "protected untracked root files unchanged (exact SHA-1)",
    sha1(bytes("google97ca35a7332c4a50.html")) === "10c0795e7cc426e46da185699dbd2298b1b46ccd" &&
      sha1(bytes("task50-final-review.patch")) === "1050bbdd9977eac570e515a15cd0b4bd889b6265",
  );
  check(
    "offline fetch guard had zero network attempts and no Prisma/DB imports",
    networkAttempts === 0 && !Object.keys(require.cache).some((f) => /@prisma|\.prisma|dotenv/.test(f)),
  );
}

try {
  await main();
} catch (e) {
  check("gate completes without unexpected error", false, e instanceof Error ? e.stack : String(e));
}
console.log(`\n${failures ? `${failures} failure(s) in ${checks} Yose vs Bodywel comparison checks.` : `All ${checks} Yose vs Bodywel comparison draft integrity checks passed.`}`);
process.exitCode = failures ? 1 : 0;
