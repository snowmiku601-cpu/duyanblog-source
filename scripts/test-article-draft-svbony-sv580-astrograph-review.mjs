/** Task 75 deterministic offline READ-ONLY integrity gate — SVBONY SV580 astrograph review.
 * Exercises actual content-schema, InlineText, DirectAffiliateButton, AffiliateDisclosure,
 * ScoreDial, ScoreBreakdown, seo/buildMetadata, JsonLd, Sharp decode, and Next matchRemotePattern.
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
  brandLabel: "SVBONY",
  slug: "svbony-sv580-astrograph-review",
  category: "tech",
  section: "Tech",
  merchant: "www.svbony.com",
  ref: "NGUYENTHIDUYAN",
  store: "https://www.svbony.com/?ref=NGUYENTHIDUYAN",
  currency: "USD",
  priceDisplay: "$1,699.99 USD",
  draftPath: "content/drafts/svbony-sv580-astrograph-review.json",
  ledgerPath: "content/drafts/svbony-review-claim-ledger.md",
  draftSha: "0ce9b953bd2a815861a835a15dcd8e99e106b98b3d310a939101b1e2248f8798",
  blockCount: 33,
  wordCount: 3057,
  minutes: 15,
  numerator: 85.5,
  denominator: 12,
  display: "7.1",
  thumb: "https://res.svbony.com/s_file/20260911/1_20260911174446_0638.webp",
  images: [
    {
      path: "/images/articles/svbony-sv580-astrograph-review/hero-svbony-review.jpg",
      w: 1600,
      h: 1000,
      bytes: 121830,
      sha: "98d0165a5d2ac163b9685dca83146f321e1765c2c548f0909f61ea9c112adb16",
    },
    {
      path: "/images/articles/svbony-sv580-astrograph-review/anatomy-svbony-optics.jpg",
      w: 1600,
      h: 900,
      bytes: 184654,
      sha: "ce7908b3fa89cf26454769dbacd08fb84e4217102b0e8cd64fb5a8b6a222a32f",
    },
    {
      path: "/images/articles/svbony-sv580-astrograph-review/detail-svbony-kit.jpg",
      w: 1600,
      h: 900,
      bytes: 227211,
      sha: "b207df444aea5621c22f1f3825f716fcf098048945a7ccd0775bdab3dc096df2",
    },
  ],
  requiredTokens: [
    "F9395B",
    "1000822",
    "$1,699.99 USD",
    "80 mm",
    "360 mm",
    "f/4.5",
    "Petzval APO",
    "FCD100 Super ED",
    "55 mm",
    "M93 × 1",
    "M76 × 1",
    "M48",
    "M54",
    "254 mm",
    "Φ114 × 365 mm",
    "530 × 380 × 230 mm",
    "SV242 EAF Not Included",
    "Hong Kong",
    "$30 USD",
    "3 days",
    "30 days",
    "There are currently no documents available for this product",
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

function validScores(s) {
  return (
    Array.isArray(s) &&
    s.length === 5 &&
    new Set(s.map((x) => x?.label?.trim().toLowerCase())).size === 5 &&
    s.every(
      (x, i) =>
        x &&
        typeof x.label === "string" &&
        x.label.trim().length > 0 &&
        x.label.length <= 191 &&
        Number.isFinite(x.score) &&
        x.score >= 0 &&
        x.score <= 10 &&
        Number.isInteger(x.score * 2) &&
        Number.isInteger(x.weight) &&
        x.weight >= 1 &&
        x.weight <= 3 &&
        typeof x.note === "string" &&
        x.note.trim().length > 0 &&
        x.note.length <= 180 &&
        x.order === i
    )
  );
}

function bareStringsValid(d) {
  return (
    Object.entries(d)
      .filter(([k, v]) => typeof v === "string" && !["deck", "tldr"].includes(k))
      .every(([, v]) => v.length <= 191) &&
    d.heroAlt.length <= 125 &&
    d.tags.every((t) => t.length <= 191) &&
    d.scores.every((s) => s.label.length <= 191 && s.note.length <= 180) &&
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

function exactRef(s) {
  const x = parseUrl(s);
  if (!secureUrl(s) || x.hostname !== C.merchant) return false;
  const pairs = x.search.slice(1).split("&").filter(Boolean);
  const refs = pairs.filter((p) => {
    try {
      return decodeURIComponent(p.split("=")[0]).toLowerCase() === "ref";
    } catch {
      return true;
    }
  });
  return refs.length === 1 && refs[0] === `ref=${C.ref}` && x.searchParams.getAll("ref").length === 1 && pairs.length === 1;
}

const currencyClean = (s) => !/[€£¥]|\b(?:EUR|GBP|CAD|AUD|JPY|RMB|CNY)\b/i.test(s);
const HANDS = [
  /\b(?:we|I|Duyan|our team)\s+(?:personally\s+|actually\s+)?(?:tested|handled|bought|measured|imaged|mounted|focused|guided|photographed)\b/,
  /\bin our (?:tests|testing|lab|field session|star test)\b/,
  /\bour (?:test results|hands-on testing|star-field images|optical bench results)\b/,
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
          .map((m) => m[0])
      )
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
        forbiddenLd(x)
    )
  );
}
function anchors(html) {
  return [...html.matchAll(/<a\b([^>]*)>/g)].map((m) => {
    const a = Object.fromEntries(
      [...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2].replaceAll("&amp;", "&")])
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
const escapeHtml = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");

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
  check("draft has no UTF-8 BOM, no mojibake, and matches pinned SHA-256", !(draftBytes[0] === 0xef && draftBytes[1] === 0xbb && draftBytes[2] === 0xbf) && !/Ã|Â£|â€|Ã—/.test(raw) && sha256(draftBytes) === C.draftSha, sha256(draftBytes));

  const d = JSON.parse(raw);
  const blocks = d.blocks;
  const body = blocks.filter((b) => b.type !== "sources").map(visible).join("\n");
  const editorial = [d.title, d.deck, d.tldr, d.heroAlt, d.heroCredit, visible(d.tags), visible(d.scores), body].join("\n");

  check(
    "unpublished draft metadata, real author, null reviewer, dated 2026-12-19 and live category",
    d.type === "review" &&
      d.slug === C.slug &&
      d.categoryId === C.category &&
      d.status === "draft" &&
      d.publishedAt === null &&
      d.isDemo === false &&
      d.authorSlug === "duyan" &&
      d.authorByline === "Duy An Tran" &&
      d.reviewerSlug === null &&
      d.lastReviewedAt === "2026-12-19T00:00:00.000Z"
  );
  check("title <=60 without exclamation; deck dated; VARCHAR(191) and heroAlt<=125 bounds", d.title.length <= 60 && !d.title.includes("!") && d.deck.includes("December 19, 2026") && bareStringsValid(d));

  const est = reading(blocks);
  check("exact block count, recursive word count and readingMinutes parity", blocks.length === C.blockCount && est.words === C.wordCount && est.minutes === C.minutes && d.readingMinutes === est.minutes, `${blocks.length} blocks; ${est.words} words -> ${est.minutes} min`);

  check(
    "honest opening warning callout and cover image owner-reported authorization 2026-12-19 with zero pending text",
    blocks[0]?.type === "callout" &&
      blocks[0].variant === "warning" &&
      blocks[0].text.includes("documented research") &&
      blocks[0].text.includes("December 19, 2026") &&
      blocks[0].text.includes("/methodology") &&
      blocks[0].text.includes("/affiliate-disclosure") &&
      blocks[1]?.type === "paragraph" &&
      blocks[1].text.startsWith("Cover image:") &&
      blocks[1].text.includes("OWNER-REPORTED AUTHORIZATION was confirmed December 19, 2026") &&
      blocks[1].text.includes("approved affiliate partnership is not an image license") &&
      !d.heroCredit.includes("pending") &&
      !/\b(?:Publication hold|pending)\b/i.test(editorial)
  );

  const weighted = d.scores.reduce((acc, s) => acc + s.score * s.weight, 0) / d.scores.reduce((acc, s) => acc + s.weight, 0);
  check(
    "five valid half-step scores sum to exact 85.5/12 = 7.125 -> 7.1/10 with hostile score controls",
    validScores(d.scores) &&
      d.scores.reduce((a, s) => a + s.score * s.weight, 0) === C.numerator &&
      d.scores.reduce((a, s) => a + s.weight, 0) === C.denominator &&
      weighted.toFixed(1) === C.display &&
      (() => {
        const bad = structuredClone(d.scores);
        bad[0].weight = 4;
        return !validScores(bad);
      })()
  );

  const imageBlocks = blocks.filter((b) => b.type === "image");
  const picks = blocks.filter((b) => b.type === "pick");
  const faqs = blocks.filter((b) => b.type === "faq");
  const sources = blocks.filter((b) => b.type === "sources").flatMap((b) => b.items);

  check("two in-body 16:9 image blocks (optical anatomy + dual interface detail) with clean attribution credits", imageBlocks.length === 2 && imageBlocks[0].src === C.images[1].path && imageBlocks[1].src === C.images[2].path && imageBlocks.every((b) => b.credit?.includes("Duyan Blog") && !b.credit.includes("pending")));
  check("single rank-1 pick matches exact uppercase-ref storefront URL and clean native WebP thumbnail", picks.length === 1 && picks[0].rank === 1 && picks[0].url === C.store && picks[0].imageUrl === C.thumb);
  check("eight distinct FAQs and final dated sources with zero /tmp/ URLs", faqs.length === 1 && faqs[0].items.length === 8 && blocks.at(-1).type === "sources" && sources.every((s) => s.label.includes("December 19, 2026") && !/tmp\//i.test(s.url ?? "")));

  const commercial = sources.filter((s) => s.url !== "/methodology");
  const refBad = [
    `https://${C.merchant}/`,
    `https://${C.merchant}/?ref=${C.ref.toLowerCase()}`,
    `https://${C.merchant}/?Ref=${C.ref}`,
    `https://${C.merchant}/?%72ef=${C.ref}`,
    `https://${C.merchant}/?ref=${C.ref}&ref=${C.ref}`,
    `http://${C.merchant}/?ref=${C.ref}`,
    `https://${C.merchant}.evil.test/?ref=${C.ref}`,
    `https://${C.merchant}:444/?ref=${C.ref}`,
    `${C.store}#frag`,
  ];
  check("every commercial source carries exact UPPERCASE ref=NGUYENTHIDUYAN and hostile lowercase/spoof controls fail", commercial.length >= 5 && commercial.every((s) => exactRef(s.url)) && refBad.every((u) => !exactRef(u)));
  check("strict USD-only currency hygiene with foreign-currency controls", currencyClean(raw) && raw.includes(C.priceDisplay) && !currencyClean("£3.95 GBP") && !currencyClean("€100 EUR"));
  check("zero affirmative hands-on testing or affiliate-price guarantees with positive controls", affirmatives(editorial, [...HANDS, ...PRICES]).length === 0 && affirmatives("We imaged Orion. The price you pay is the same.", [...HANDS, ...PRICES]).length === 2);
  check("all required verified optical, mechanical and policy tokens present", C.requiredTokens.every((t) => editorial.includes(t)), C.requiredTokens.filter((t) => !editorial.includes(t)).join(", "));
  check("no DB commerce embeds or go: links", blocks.every((b) => !b.offerId && !["offerEmbed", "comparisonEmbed"].includes(b.type)) && !/go:|\/go\//.test(editorial));

  const { tsImport } = await import("tsx/esm/api");
  const schema = exported(await tsImport("../src/lib/content-schema.ts", import.meta.url), (m) => typeof m?.serializeBlocks === "function");
  const serialized = schema.serializeBlocks(blocks);
  const parsed = schema.parseBlocks(serialized);
  check("ACTUAL content-schema serializeBlocks/parseBlocks 100% parity", equal(parsed, blocks) && parsed.length === C.blockCount);

  const affiliate = exported(await tsImport("../src/components/affiliate/affiliate-link.tsx", import.meta.url), (m) => typeof m?.DirectAffiliateButton === "function");
  const inline = exported(await tsImport("../src/components/editorial/inline-text.tsx", import.meta.url), (m) => typeof m?.InlineText === "function");
  const scoreComp = exported(await tsImport("../src/components/editorial/score-dial.tsx", import.meta.url), (m) => typeof m?.ScoreDial === "function");
  const { createElement: h } = await import("react");
  const { renderToStaticMarkup: render } = await import("react-dom/server");

  const ctaHtml = render(h("div", null, h(affiliate.DirectAffiliateButton, { url: C.store }, "Visit merchant store"), h(affiliate.AffiliateDisclosure)));
  const ctaA = anchors(ctaHtml)[0];
  check("ACTUAL DirectAffiliateButton + AffiliateDisclosure render sponsored noopener new-tab CTA", ctaA?.href === C.store && ctaA.target === "_blank" && ctaA.rel.includes("sponsored") && ctaA.rel.includes("noopener") && ctaHtml.includes("Affiliate disclosure"));

  const dialHtml = render(h(scoreComp.ScoreDial, { score: weighted }));
  const bdHtml = render(h(scoreComp.ScoreBreakdown, { scores: d.scores }));
  check("ACTUAL ScoreDial and ScoreBreakdown render exact 7.1/10 and all 5 rows", dialHtml.includes("Overall score 7.1 out of 10") && d.scores.every((s) => bdHtml.includes(escapeHtml(s.label))));

  process.env.NEXT_PUBLIC_SITE_URL = "https://duyanblog.com";
  const seo = exported(await tsImport("../src/lib/seo.ts", import.meta.url), (m) => typeof m?.buildMetadata === "function");
  const ld = exported(await tsImport("../src/components/seo/json-ld.tsx", import.meta.url), (m) => typeof m?.JsonLd === "function");
  const route = `/reviews/${C.slug}`;
  const meta = seo.buildMetadata({ title: d.title, description: d.deck, path: route, image: d.heroImage, type: "article", publishedTime: null, modifiedTime: d.lastReviewedAt, authors: [d.authorByline], section: C.section, noIndex: true });
  const artLd = seo.articleJsonLd({ type: d.type, title: d.title, deck: d.deck, slug: d.slug, path: route, image: d.heroImage, authorName: d.authorByline, authorSlug: d.authorSlug, publishedAt: null, updatedAt: new Date(d.lastReviewedAt), section: C.section });
  const ldHtml = render(h(ld.JsonLd, { data: [artLd] }));
  const ldParsed = JSON.parse(ldHtml.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]);
  check("ACTUAL metadata noindex draft + clean Article JSON-LD without Product/Review/FAQPage", meta.robots?.index === false && ldParsed[0]["@type"] === "Article" && !Object.hasOwn(ldParsed[0], "datePublished") && !forbiddenLd(ldParsed));

  const sharp = (await import("sharp")).default;
  const manifest = JSON.parse(text("public/images/.media-manifest.json"));
  let allImgsOk = true;
  const imgNotes = [];
  for (const img of C.images) {
    const file = `public${img.path}`;
    const b = bytes(file);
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
  check("all 3 studio JPEGs (1600x1000 hero + 2x 1600x900) pass Sharp decode, #F6F3EC corners, manifest and ledger SHA", allImgsOk && Object.keys(manifest).filter((k) => k.startsWith("/")).length === 37, imgNotes.join("; "));

  const nextConfig = exported(await tsImport("../next.config.ts", import.meta.url), (m) => !!m?.images);
  const patterns = nextConfig.images.remotePatterns;
  const require = createRequire(import.meta.url);
  const matcher = require("next/dist/shared/lib/match-remote-pattern.js");
  const svPattern = patterns[15];
  check(
    "next.config.ts pins exact clean SVBONY WebP thumbnail and rejects arbitrary query strings or sibling files",
    patterns.length === 21 &&
      patterns[13].hostname === "yosepower.com" &&
      matcher.matchRemotePattern(svPattern, new URL(C.thumb)) &&
      !matcher.matchRemotePattern(svPattern, new URL(`${C.thumb}?x-oss-process=evil`)) &&
      !matcher.matchRemotePattern(svPattern, new URL(`${C.thumb}?ref=${C.ref}`)) &&
      !matcher.matchRemotePattern(svPattern, new URL(C.thumb.replace("0638.webp", "other.webp")))
  );

  check("ledger pins draft SHA, GoAffPro store 7143960, visit 1687569266 and owner-reported authorization", ledger.includes(C.draftSha) && ledger.includes("7143960") && ledger.includes("1687569266") && ledger.includes("OWNER-REPORTED AUTHORIZATION"));
  check("protected untracked root files unchanged (exact SHA-1)", sha1(bytes("google97ca35a7332c4a50.html")) === "10c0795e7cc426e46da185699dbd2298b1b46ccd" && sha1(bytes("task50-final-review.patch")) === "1050bbdd9977eac570e515a15cd0b4bd889b6265");
  check("offline fetch guard had zero network attempts and no Prisma/DB imports", networkAttempts === 0 && !Object.keys(require.cache).some((f) => /@prisma|\.prisma|dotenv/.test(f)));
}

try {
  await main();
} catch (e) {
  check("gate completes without unexpected error", false, e instanceof Error ? e.stack : String(e));
}
console.log(`\n${failures ? `${failures} failure(s) in ${checks} SVBONY review checks.` : `All ${checks} SVBONY review draft integrity checks passed.`}`);
process.exitCode = failures ? 1 : 0;
