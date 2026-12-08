/** Task 72 deterministic offline READ-ONLY integrity gate.
 * Generated from reviewed task-local tooling; this final script is self-contained.
 * Exercises actual schema/InlineText/CTA/disclosure/score/SEO/JsonLd exports.
 * Full ArticleRenderer/review route/admin modules are SOURCE CONTRACTS ONLY:
 * importing them would load DB/Prisma/dotenv. No network, DB, secret, or writes.
 * Quote inclusion establishes traceability, NOT semantic truth or legal clearance.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual as equal } from 'node:util';
import { createRequire } from 'node:module';
const C = {
  "brand": "yose",
  "brandLabel": "Yose Power",
  "slug": "yose-power-a3pro-28-inch-conversion-kit-review",
  "model": "Yose Power A3pro 28-inch conversion kit",
  "titleModel": "Yose Power A3pro 28-inch",
  "pickName": "Yose Power A3pro 36V 250W 28-inch rear-cassette kit — Default Title / 7Ah battery",
  "category": "tech",
  "section": "Tech",
  "productId": 8095342461063,
  "variantId": 42652474212487,
  "variantTitle": "Default Title",
  "sku": "2120100290G",
  "currency": "EUR",
  "price": "469.00",
  "minor": 46900,
  "compareMinor": 0,
  "compareJson": "0.00",
  "compareCatalog": "0.00",
  "priceDisplay": "EUR 469.00",
  "compareDisplay": null,
  "store": "https://yosepower.com/?ref=zitakzlo",
  "ref": "zitakzlo",
  "merchant": "yosepower.com",
  "ledger": "content/drafts/yose-power-review-claim-ledger.md",
  "draftSha": "bb9ba3f641eefcd30c143b7902aecb5605ff7589b2846a8ea7f904289faa4d7b",
  "blockCount": 45,
  "wordCount": 4072,
  "minutes": 20,
  "anchors": 143,
  "numerator": 58,
  "denominator": 10,
  "display": "5.8",
  "tableRows": 16,
  "cons": 6,
  "stats": 3,
  "scoreRows": [
    [
      "Donor-bike fit clarity",
      5,
      3
    ],
    [
      "Assist & included hardware",
      7,
      2
    ],
    [
      "Battery & charging practicality",
      5.5,
      2
    ],
    [
      "Value at the listed price",
      6.5,
      2
    ],
    [
      "Documentation & purchase terms",
      5,
      1
    ]
  ],
  "rawPaths": {
    "html": "raw/a3pro-28.html",
    "js": "raw/a3pro-28.js.json",
    "json": "raw/a3pro-28.json",
    "catalog": "raw/products-page1.json"
  },
  "indexCount": 34,
  "successfulCount": 33,
  "registryCount": 144,
  "indexSha": "5bbefece7c9af5d5c9fe618f4c413cbe6668f5e721f6feecf6e8e6528b103740",
  "registrySha": "130b2bc4879c44ba15dc4a56189ac2559f2440e67eab19610b6492f263c9d163",
  "mediaSha": "e2cb81764cd70306f14a6c6b426e3a875798f63fac259a6b79c3d333785a6f86",
  "hero": "/images/articles/yose-power-a3pro-28-inch-conversion-kit-review/hero-yose-review.jpg",
  "heroSha": "b679f87c7cf0fb31ac4b5929e2c344e13ed03d3d50dd77f2fc305f9820e0219b",
  "heroBytes": 121359,
  "position": {
    "left": 371,
    "top": 85,
    "width": 858,
    "height": 830
  },
  "source": "https://yosepower.com/cdn/shop/files/E-BikeConversionKit36V250W28RearCassetteMotorKitwith36V7AhBottleBatterySamungCellandIntegratedTorquePASSensorModelA3pro-1.jpg?v=1747471387&width=1600",
  "sourceRaw": "raw/a3pro-kit-official.jpg",
  "sourceSha": "76b01d5971ce401257cffe810d206d7ec350a558cda4411bae133d632b9ed8be",
  "sourceBytes": 141279,
  "sourceDimensions": [
    1600,
    1600
  ],
  "thumb": "https://yosepower.com/cdn/shop/files/E-BikeConversionKit36V250W28RearCassetteMotorKitwith36V7AhBottleBatterySamungCellandIntegratedTorquePASSensorModelA3pro-1.jpg?v=1747471387&width=600",
  "thumbRaw": "raw/a3pro-kit-thumb.jpg",
  "thumbSha": "7f661d8bbab6297d98b889558c4a220943c9639d013a6fc8900a548be59f0bc1",
  "thumbBytes": 49092,
  "thumbDimensions": [
    600,
    600
  ],
  "storeId": "161827",
  "cookie": "2592000",
  "visit": "1674748306",
  "coupon": "NGUYENTHIDUYAN",
  "requiredTokens": [
    "conversion project",
    "not a ready-to-ride bike",
    "8/9/10-speed",
    "138 mm",
    "135–142 mm",
    "634.5 mm/28inch",
    "ETRTO",
    "56 Nm",
    "not an axle-nut tightening instruction",
    "M200C",
    "M210C",
    "IP65",
    "IPX6",
    "9 kg including packaging",
    "9 kg for the kit with battery",
    "integrated torque",
    "2in1",
    "4in1",
    "generic rear-cassette",
    "252Wh",
    "42V 2A",
    "0–45°C",
    "−20–55°C",
    "60% every three months",
    "at least once a month",
    "passenger-aircraft",
    "30 days from original purchase",
    "seven days after confirming",
    "unused",
    "buyer-paid",
    "German warehouse",
    "0.00",
    "no positive reference price"
  ]
};
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const TASK='tmp/task-3reviews-batch',RESEARCH=`${TASK}/${C.brand}/research`;
const DRAFT=`content/drafts/${C.slug}.json`,MAP=`${TASK}/${C.brand}/lead/claim-map.json`;
const DATE='2026-12-08',HUMAN='December 8, 2026',HOLD='OWNER-REPORTED AUTHORIZATION was confirmed December 8, 2026';
const BASE_SHA='28370b5a8f94a7b3c7532d9107f81423e8575183e3e8ca03e726f5c406738363';
const EXPECT_SHA='86ffaba252d6f70c0aaa10431c0f28644af6ed8c02c9e9b6f879d0dcb4d00ba9';
const LIVE_SHA='cd2021ff9cb97c7f87866f5ba8a117855c51b6a9b177674edf49325f0f2381cb';
const AUTH_SHA='6cab59589b6a6dc5d4566e36d74e357e22eb924268ec1121c316710db013e22a';
const ADDITIONS_SHA='3346daa9a14817ed98fe27ffa7ed7f52ed023e052743908551e2ac806dddfdb7';
const ADD_SOURCE_SHA='d50f30a00c0d66437e34f110d953932e28e6a104433530b5f413ecf73ac0feb7';
const NEW_PATTERNS=[
 {protocol:'https',hostname:'merino.tech',port:'',pathname:'/cdn/shop/files/M_Set-250_DarkCharcoal-1.webp',search:'?v=1795426237&width=600'},
 {protocol:'https',hostname:'cdn.shopify.com',port:'',pathname:'/s/files/1/0624/2500/6258/files/a_4ff778ab-ad38-4883-a5cd-1f8e8c7ebf48.jpg',search:'?v=1772435453&width=600'},
 {protocol:'https',hostname:'yosepower.com',port:'',pathname:'/cdn/shop/files/E-BikeConversionKit36V250W28RearCassetteMotorKitwith36V7AhBottleBatterySamungCellandIntegratedTorquePASSensorModelA3pro-1.jpg',search:'?v=1747471387&width=600'}
];
let checks=0,failures=0,networkAttempts=0;
function check(name,ok,detail='') { checks++;if(!ok)failures++;console.log(`${ok?'PASS':'FAIL'} ${name}${detail?` — ${detail}`:''}`); }
function safePath(f) {
 if(typeof f!=='string'||!f||path.isAbsolute(f)||f.includes('\\')||f.split('/').some(p=>p==='..'||/^\.env(?:\.|$)/i.test(p)||/^(?:goaffpro\.txt|secrets?)$/i.test(p)))throw Error(`Disallowed input path: ${String(f)}`);
 const absolute=path.resolve(ROOT,f);if(!absolute.startsWith(`${ROOT}${path.sep}`))throw Error('Input escapes repository');return absolute;
}
const bytes=f=>readFileSync(safePath(f)),text=f=>bytes(f).toString('utf8'),json=f=>JSON.parse(text(f));
const exists=f=>existsSync(safePath(f)),sha=b=>createHash('sha256').update(b).digest('hex');
const lf=s=>s.replaceAll('\r\n','\n');
const quoteIn=(haystack,needle)=>typeof needle==='string'&&needle.trim().length>0&&lf(haystack).includes(lf(needle));
const at=(o,p)=>p.split('.').reduce((v,k)=>v?.[k],o);
const u=s=>{try{return new URL(s);}catch{return null;}};
const strings=v=>typeof v==='string'?[v]:Array.isArray(v)?v.flatMap(strings):v&&typeof v==='object'?Object.values(v).flatMap(strings):[];
const visible=v=>typeof v==='string'?v:Array.isArray(v)?v.map(visible).join('\n'):v&&typeof v==='object'?Object.entries(v).filter(([k])=>!['url','imageUrl','href','src','type'].includes(k)).map(([,x])=>visible(x)).join('\n'):'';
function reading(v) {
 const skip=new Set(['url','href','src','alt','credit','id','image']);
 const n=x=>typeof x==='string'?x.split(/\s+/).filter(Boolean).length:Array.isArray(x)?x.reduce((s,c)=>s+n(c),0):x&&typeof x==='object'?Object.entries(x).reduce((s,[k,c])=>s+(skip.has(k)?0:n(c)),0):0;
 const words=n(v);return {words,minutes:Math.max(1,Math.min(600,Math.round(words/200)))};
}
function validScores(s) {
 return Array.isArray(s)&&s.length===5&&new Set(s.map(x=>x?.label?.trim().toLowerCase())).size===5&&s.every((x,i)=>x&&typeof x.label==='string'&&x.label.trim().length>0&&x.label.length<=191&&Number.isFinite(x.score)&&x.score>=0&&x.score<=10&&Number.isInteger(x.score*2)&&Number.isInteger(x.weight)&&x.weight>=1&&x.weight<=3&&typeof x.note==='string'&&x.note.trim().length>0&&x.note.length<=180&&x.order===i);
}
const weighted=s=>s.reduce((n,x)=>n+x.score*x.weight,0)/s.reduce((n,x)=>n+x.weight,0);
function bareStringsValid(d) {
 return Object.entries(d).filter(([k,v])=>typeof v==='string'&&!['deck','tldr'].includes(k)).every(([,v])=>v.length<=191)&&d.heroAlt.length<=125&&d.tags.every(t=>t.length<=191)&&d.scores.every(s=>s.label.length<=191&&s.note.length<=180)&&d.blocks.filter(b=>b.type==='sources').every(b=>b.items.every(s=>s.label.length<=191));
}
function secureUrl(s) {
 const x=u(s);if(!x||x.protocol!=='https:'||x.port||x.username||x.password||x.hash||/\s|\\/.test(s))return false;
 // WHATWG normalizes explicit :443, uppercase host and escapes. Require literal authority.
 return s.startsWith(`https://${x.hostname}/`);
}
function exactRef(s) {
 const x=u(s);if(!secureUrl(s))return false;
 const merchant=x.hostname===C.merchant;
 const ownedResource=C.brand==='yose'&&x.hostname==='cdn.shopify.com'&&x.pathname.startsWith('/s/files/1/0378/5506/8295/files/')&&x.pathname.endsWith('.pdf');
 if(!merchant&&!ownedResource)return false;
 const pairs=x.search.slice(1).split('&').filter(Boolean),refs=pairs.filter(p=>{try{return decodeURIComponent(p.split('=')[0]).toLowerCase()==='ref';}catch{return true;}});
 if(refs.length!==1||refs[0]!==`ref=${C.ref}`||x.searchParams.getAll('ref').length!==1)return false;
 const allowed=new Set(['ref','v','width','page','limit','variant']);
 return pairs.every(p=>{const [k,v,...extra]=p.split('=');return !extra.length&&allowed.has(k)&&v!==undefined&&v!==''&&new RegExp(k==='ref'?`^${C.ref}$`:'^\\d+$').test(v);})&&new Set(pairs.map(p=>p.split('=')[0])).size===pairs.length;
}
function cleanImage(s) {
 const x=u(s),official=u(C.thumb);if(!secureUrl(s)||x.hostname!==official.hostname||x.pathname!==official.pathname)return false;
 if([...x.searchParams.keys()].some(k=>k.toLowerCase()==='ref'))return false;
 return s===C.thumb||s===C.source;
}
const currencyClean=s=>C.currency==='EUR'?!/[$£¥]|\b(?:USD|GBP|CAD|AUD|JPY|RMB|CNY)\b/i.test(s):!/[€£¥]|\b(?:EUR|GBP|CAD|AUD|JPY|RMB|CNY)\b/i.test(s);
function forbidden(v) {
 return !!v&&typeof v==='object'&&Object.entries(v).some(([k,x])=>/^(?:aggregateRating|review|reviewRating|ratingValue|reviewCount|offers)$/i.test(k)||(k==='@type'&&[x].flat().some(t=>/^(?:Product|Review|AggregateRating|FAQPage|Offer|AggregateOffer)$/i.test(String(t))))||forbidden(x));
}
const HANDS=[
 /\b(?:we|I|Duyan|our team)\s+(?:personally\s+|actually\s+)?(?:tested|handled|bought|measured|used|wore|worn|washed|rode|ridden|installed|assembled|tried|ran|experienced|fitted)\b/,
 /\bin our (?:tests|testing|lab|wear trial|road test|ride test|fit test)\b/,
 /\bour (?:test results|hands-on testing|wear results|road results|range measurements|warmth measurements)\b/,
 /\b(?:measured|benchmarked|tested)\s+(?:warmth|shrinkage|drying|range|torque|braking|stopping|motor output|battery energy)\b/
];
const PRICES=[
 /\b(?:referral|affiliate)(?: code| links?)?[^.!?;]{0,90}\b(?:does not|do not|doesn't|don't|won't|will not|never) (?:change|affect|increase|raise|alter)s?\b[^.!?;]{0,60}\b(?:price|prices|cost|costs)\b/,
 /\b(?:at )?no (?:extra|additional) (?:cost|charge)\b/,
 /\b(?:the )?price (?:you pay )?(?:is|will be|stays|remains) (?:the )?(?:same|unchanged)\b/,
 /\b(?:guaranteed|guarantees?)\s+(?:10%|discount|checkout price|saving|savings)\b/
];
function affirmatives(v,patterns) {
 return v.replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).filter(s=>!s.endsWith('?')).flatMap(sentence=>patterns.flatMap(p=>[...sentence.matchAll(new RegExp(p.source,'gi'))].filter(m=>{
  const boundary=[...sentence.matchAll(/[;:]|,(?=\s*(?:(?:and|or)\s+)?(?:we|I|Duyan|our team|it|they|this|the price|at no|guaranteed)\b)|\b(?:but|however|yet|while)\b|\b(?:and|or)\s+(?=(?:we|I|Duyan|our team|it|they)\b)/gi)].filter(b=>b.index+b[0].length<=m.index).at(-1);
  const prefix=sentence.slice(boundary?boundary.index+boundary[0].length:0,m.index).replace(/\bnot only\b/gi,'');
  const suffix=sentence.slice(m.index+m[0].length);
  return !/\b(?:no|not|nor|never|without|unverified|unproven|cannot|can't|didn't|haven't)\b/i.test(prefix.slice(-100))&&!/^\s*(?:neither|no|nothing)\b/i.test(suffix);
 }).map(m=>m[0])));
}
function anchors(html) {
 return [...html.matchAll(/<a\b([^>]*)>/g)].map(m=>{const a=Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(x=>[x[1],x[2].replaceAll('&amp;','&')]));return {...a,rel:(a.rel??'').split(/\s+/)};});
}
function exported(m,p) { for(let i=0;i<4;i++){if(p(m))return m;m=m?.default;}throw Error('Missing actual TypeScript export'); }
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
function enabledCart(html,id) {
 return [...html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)].some(m=>/action="\/cart\/add"/.test(m[1])&&[...m[2].matchAll(/<input\b([^>]*)>/gi)].some(i=>/name="id"/.test(i[1])&&new RegExp(`value="${id}"`).test(i[1]))&&[...m[2].matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)].some(b=>/type="submit"/.test(b[1])&&!/\bdisabled(?:\s|=|$)/i.test(b[1])&&/Add to cart/i.test(b[1]+b[2])));
}
function embeddedVariants(html) {
 const found=[];
 for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(/type="application\/json"/.test(m[1])){
  try{const obj=JSON.parse(m[2]);if(obj?.id&&typeof obj.available==='boolean')found.push(obj);if(Array.isArray(obj))found.push(...obj.filter(x=>x?.id&&typeof x.available==='boolean'));if(Array.isArray(obj?.variants))found.push(...obj.variants);}catch{/* Non-JSON scripts are not evidence. */}
 }
 for(const m of html.matchAll(/productVariants:\s*(\[[^\r\n]*\])/g))found.push(...JSON.parse(m[1]));
 return found;
}
const indexPath=(root,f)=>f.startsWith(`${TASK}/`)?f:`${root}/${f}`;
const usable=r=>r.status===200&&r.notFound!==true&&bytes(r.fullRawFile??r.rawFile).length>0;
const forbiddenCache=f=>/[\\/](?:@prisma|\.prisma|dotenv)[\\/]|src[\\/]lib[\\/](?:db|queries|admin-articles|settings)\.[cm]?[jt]s|src[\\/](?:app[\\/]reviews[\\/]\[slug\][\\/]page|components[\\/]editorial[\\/]article-renderer)\.[jt]sx?/.test(f);
async function main() {
 globalThis.fetch=()=>{networkAttempts++;throw Error('Offline gate forbids network');};
 process.env.TSX_DISABLE_CACHE='1'; // literal runtime setting; no env-file read
 const required=[DRAFT,C.ledger,MAP,`${RESEARCH}/selection.json`,`${RESEARCH}/findings.json`,`${RESEARCH}/evidence-index.json`,`${RESEARCH}/file-hashes.json`,`${TASK}/${C.brand}/media-evidence.json`,`${TASK}/expected-products.json`,`${TASK}/preservation-baseline.json`,`${TASK}/media-config-additions.json`,`${TASK}/lead/live-internal-links.json`];
 check('all draft, ledger, selection, map, evidence, media and baseline inputs exist',required.every(exists));
 const d=json(DRAFT),ledger=text(C.ledger),selection=json(`${RESEARCH}/selection.json`),map=json(MAP),media=json(`${TASK}/${C.brand}/media-evidence.json`),base=json(`${TASK}/preservation-baseline.json`);
 const blocks=d.blocks,body=blocks.filter(b=>b.type!=='sources').map(visible).join('\n'),editorial=[d.title,d.deck,d.tldr,d.heroAlt,d.heroCredit,visible(d.tags),visible(d.scores),body].join('\n');
 const stats=blocks.filter(b=>b.type==='stats'),tradeoffs=blocks.filter(b=>b.type==='prosCons'),tables=blocks.filter(b=>b.type==='table'),picks=blocks.filter(b=>b.type==='pick'),faqs=blocks.filter(b=>b.type==='faq'),sourceBlocks=blocks.filter(b=>b.type==='sources'),sources=sourceBlocks.flatMap(b=>b.items);
 check('independent expected-products JSON SHA256 is pinned',sha(bytes(`${TASK}/expected-products.json`))===EXPECT_SHA);
 const expected=json(`${TASK}/expected-products.json`),ep=expected.products.find(p=>p.brand===C.brand);
 check('independent product constants match owner contract, not values derived from draft',expected.taskId===72&&expected.reviewDate===DATE&&expected.baselineSha256===BASE_SHA&&expected.protectedFiles===54&&expected.priorPatterns===11&&expected.priorManifestEntries===25&&ep.slug===C.slug&&ep.productId===C.productId&&ep.variantId===C.variantId&&ep.variantTitle===C.variantTitle&&ep.sku===C.sku&&ep.currency===C.currency&&ep.price===C.price&&ep.priceMinor===C.minor&&ep.available===true&&ep.storefront===C.store&&ep.hero===C.hero&&ep.ledger===C.ledger);
 check('pinned draft byte-exact SHA256 and final claim-map hash agree',sha(bytes(DRAFT))===C.draftSha&&map.draftSha256===sha(bytes(DRAFT)),sha(bytes(DRAFT)));
 check('review metadata retains exact unpublished, real author, null reviewer and dated state',d.type==='review'&&d.slug===C.slug&&d.categoryId===C.category&&d.status==='draft'&&d.publishedAt===null&&d.isDemo===false&&d.authorSlug==='duyan'&&d.authorByline==='Duy An Tran'&&d.reviewerSlug===null&&d.lastReviewedAt===`${DATE}T00:00:00.000Z`);
 const sentenceCount=s=>(s.match(/[.!?](?:\s|$)/g)??[]).length;
 check('title names exact model within 60, no exclamation; one dated deck and 2–3 plain TLDR sentences',d.title.length<=60&&d.title.includes(C.titleModel)&&!d.title.includes('!')&&d.deck.includes(HUMAN)&&sentenceCount(d.deck)===1&&sentenceCount(d.tldr)>=2&&sentenceCount(d.tldr)<=3&&!/\[[^\]]+\]\(|\*\*|^\s*[-*]/m.test(d.tldr));
 check('four distinct nonempty tags and every MySQL bare String within 191',d.tags.length===4&&d.tags.every(t=>typeof t==='string'&&t.trim())&&new Set(d.tags.map(t=>t.toLowerCase())).size===4&&bareStringsValid(d));
 const dbControl=structuredClone(d);dbControl.heroCredit='x'.repeat(192);const altControl=structuredClone(d);altControl.heroAlt='x'.repeat(126);const noteControl=structuredClone(d);noteControl.scores[0].note='x'.repeat(181);
 check('VARCHAR191/heroAlt125/score-note180 controls reject overlength fields',!bareStringsValid(dbControl)&&!bareStringsValid(altControl)&&!bareStringsValid(noteControl));
 const estimate=reading(blocks);
 check('exact block count, recursive repository word count and reading estimator',blocks.length===C.blockCount&&estimate.words===C.wordCount&&estimate.minutes===C.minutes&&d.readingMinutes===estimate.minutes,`${blocks.length} blocks; ${estimate.words} words /200 -> ${estimate.minutes} minutes`);
 const readingControl={type:'paragraph',text:'one two',url:'ignore '.repeat(99),imageUrl:'image counted',nested:{alt:'ignored',credit:'ignored',id:'ignored',href:'ignored',src:'ignored',image:'ignored',label:'last'}};
 check('estimator hostile skip/include/clamp/round controls are independent',reading(readingControl).words===6&&reading([]).minutes===1&&reading('x '.repeat(1000000)).minutes===600&&reading('x '.repeat(499)).minutes===2&&reading('x '.repeat(500)).minutes===3);
 const warning=blocks[0];
 check('first exact warning states dated documented research and zero hands-on/lab/wear/road testing',warning?.type==='callout'&&warning.variant==='warning'&&warning.title==='How we reviewed this — and what we did not do'&&warning.text.includes('documented research')&&warning.text.includes(HUMAN)&&/We did (?:no|zero) hands-on, lab, wear or road testing/.test(warning.text));
 check('warning states editorial docs/policies basis, commissions/source links, price/stock change and policy links',['editorial judgment','published','polic','commission','merchant source links','Prices and stock can change','/methodology','/affiliate-disclosure'].every(s=>warning.text.includes(s)));
 check('second paragraph states owner-reported authorization and calls photo edited official, not test evidence',blocks[1]?.type==='paragraph'&&blocks[1].text.startsWith('Cover image:')&&blocks[1].text.includes(HOLD)&&blocks[1].text.includes('no written license, named signer or independent legal clearance is claimed')&&blocks[1].text.includes('edited official product photograph, not a testing photograph')&&blocks[1].text.includes('approved affiliate partnership is not an image license'));
 check('five exact independent criterion scores/weights/order with valid half-steps and bounded notes',validScores(d.scores)&&equal(d.scores.map(s=>[s.label,s.score,s.weight]),C.scoreRows));
 const scoreControls=[s=>s[0].score=-0.5,s=>s[0].score=10.5,s=>s[0].score=5.1,s=>s[0].score=NaN,s=>s[0].score=Infinity,s=>s[0].weight=0,s=>s[0].weight=1.5,s=>s[0].weight=4,s=>s[0].note='',s=>s[0].note='x'.repeat(181),s=>s[0].label='x'.repeat(192),s=>s[1].label=s[0].label,s=>s[0].order=9,s=>s[1].order=0,s=>s.pop(),s=>s.push(structuredClone(s[0]))];
 check('hostile scores reject range/fraction/NaN/infinity/weights/order/count/duplicate/length controls',scoreControls.every(change=>{const s=structuredClone(d.scores);change(s);return !validScores(s);}));
 const halfNumerator=d.scores.reduce((n,s)=>n+(s.score*2)*s.weight,0),denominator=d.scores.reduce((n,s)=>n+s.weight,0),overall=weighted(d.scores);
 check('weighted score recomputed exactly in integer half-points with independent numerator/denominator/display',halfNumerator===C.numerator*2&&denominator===C.denominator&&overall===halfNumerator/(2*denominator)&&overall===C.numerator/C.denominator&&overall.toFixed(1)===C.display,`${C.numerator}/${denominator} = ${overall} -> ${C.display}`);
 const scoreHeading=blocks.findIndex(b=>b.type==='heading'&&b.text==='How the score is built'),math=blocks[scoreHeading+1]?.text??'';
 check('score method heading/body exposes exact math, one-decimal display and editorial judgment limits',scoreHeading>0&&math.includes(String(C.numerator))&&math.includes(String(C.denominator))&&math.includes(`${C.display}/10`)&&/editorial judgment/i.test(math)&&/not|No score/.test(math)&&(C.brand==='yose'?math.includes('58 divided by 10'):math.includes(String(C.numerator/C.denominator))));
 check('one stats with every label attributed exactly to brand and one sourced trade-off block',stats.length===1&&stats[0].items.length===C.stats&&stats[0].items.every(s=>s.label.endsWith(`, per ${C.brandLabel} spec`))&&tradeoffs.length===1&&tradeoffs[0].title==='The trade-offs, plainly'&&tradeoffs[0].pros.length===3&&tradeoffs[0].cons.length===C.cons);
 const table=tables[0],tableText=visible(table);
 check('one three-column plain-text table has expected rows, selected identity/price/reference/spec/policy checks',tables.length===1&&table.head.length===3&&table.rows.length===C.tableRows&&table.rows.every(r=>r.length===3)&&!/(?:https?:|\[[^\]]+\]\()/.test(tableText)&&tableText.includes(String(C.variantId))&&(C.sku?tableText.includes(C.sku):tableText.includes('SKU blank'))&&tableText.includes(C.priceDisplay)&&/compare-at/.test(tableText)&&/arranty/.test(tableText)&&/eturn/.test(tableText));
 const pick=picks[0];
 check('one rank1 pick identifies exact reviewed variant and exact shared storefront URL',picks.length===1&&pick.rank===1&&pick.name===C.pickName&&pick.url===C.store&&pick.blurb.length<=1200&&pick.blurb.includes(String(C.variantId))&&pick.blurb.includes(C.priceDisplay)&&pick.blurb.includes(HUMAN)&&pick.blurb.includes('shared')&&pick.blurb.includes('storefront')&&/select/i.test(pick.blurb)&&pick.imageUrl===C.thumb);
 check('no DB commerce embeds, offer IDs or inline go links',blocks.every(b=>!b.offerId&&!['offerEmbed','comparisonEmbed'].includes(b.type))&&!/go:|\/go\//.test(editorial));
 check('eight distinct purchase-blocking FAQs and exactly one final dated sources block',faqs.length===1&&faqs[0].items.length===8&&new Set(faqs[0].items.map(f=>f.q)).size===8&&sourceBlocks.length===1&&blocks.at(-1).type==='sources'&&sources.length>=10&&sources.every(s=>s.label.includes(HUMAN)&&s.label.length<=191));
 const refBad=[`https://${C.merchant}/`,`https://${C.merchant}/?ref=`,`https://${C.merchant}/?Ref=${C.ref}`,`https://${C.merchant}/?ref=${C.ref.toUpperCase()}`,`https://${C.merchant}/?ref=${C.ref}x`,`https://${C.merchant}/?%72ef=${C.ref}`,`https://${C.merchant}/?ref=${C.ref}&ref=${C.ref}`,`https://${C.merchant}/?ref=${C.ref}&Ref=${C.ref}`,`https://${C.merchant}/#ref=${C.ref}`,`https://${C.merchant}/?next=ref=${C.ref}`,`http://${C.merchant}/?ref=${C.ref}`,`https://${C.merchant}.evil.test/?ref=${C.ref}`,`https://evil@${C.merchant}/?ref=${C.ref}`,`https://${C.merchant}:444/?ref=${C.ref}`,`https://${C.merchant}:443/?ref=${C.ref}`,`${C.store}#wrong`,`${C.store}&v=abc`,`${C.store}&%76=1`];
 check('exact lowercase merchant refs permit legitimate queries and reject missing/case/encoded/duplicate/spoof/hash/port',exactRef(C.store)&&exactRef(`https://${C.merchant}/products.json?limit=250&page=1&ref=${C.ref}`)&&refBad.every(s=>!exactRef(s)));
 const imageBad=[`${C.thumb}&ref=${C.ref}`,`${C.thumb}&Ref=${C.ref}`,`${C.thumb}&%72ef=${C.ref}`,C.thumb.replace('https:','http:'),C.thumb.replace(u(C.thumb).hostname,`${u(C.thumb).hostname}.evil.test`),C.thumb.replace('/files/','/other/'),`${C.thumb}#x`,C.thumb.replace('width=600','width=601')];
 check('clean official image accepts exact source/thumb only and rejects ref/case/encoded/path/host/query controls',cleanImage(C.thumb)&&cleanImage(C.source)&&imageBad.every(s=>!cleanImage(s)));
 const commercial=sources.filter(s=>exactRef(s.url)),authorityUrls=['https://www.cpsc.gov/FAQ/Bicycles','https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Micromobility-Information-Center'];
 check('every merchant/CDN manual citation has exact ref while authoritative sources stay unmodified',commercial.length>=10&&sources.every(s=>s.url==='/methodology'||exactRef(s.url)||(C.brand!=='merino'&&authorityUrls.includes(s.url))));
 const leaked=[];function scan(v,k=''){if(typeof v==='string'&&/(?:https?:|(?:merino\.tech|vitilanebike\.com|yosepower\.com|cdn\.shopify\.com))/i.test(v)){if(k!=='url'&&k!=='imageUrl')leaked.push(k);else if(k==='imageUrl'?!cleanImage(v):!(exactRef(v)||authorityUrls.includes(v)))leaked.push(k);}else if(Array.isArray(v))v.forEach(x=>scan(x,k));else if(v&&typeof v==='object')Object.entries(v).forEach(([key,x])=>scan(x,key));}scan(d);
 check('no raw merchant/source URL in metadata/prose/table/FAQ/stats/prosCons/score/source labels',leaked.length===0&&!/https?:\/\//.test(editorial),leaked.join(', '));
 check('currency is exclusive to the selected storefront; positive and foreign-currency controls',currencyClean(JSON.stringify(d))&&JSON.stringify(d).includes(C.priceDisplay)&&currencyClean(C.priceDisplay)&&!currencyClean(C.currency==='EUR'?'$469.00 USD':'EUR 99.99')&&!currencyClean('GBP 100')&&!currencyClean('CAD 100'));
 const prohibited=affirmatives(editorial,[...HANDS,...PRICES]);
 check('zero affirmative hands-on/wear/road/lab or affiliate-price guarantee claims',prohibited.length===0,prohibited.join('; '));
 const deniedHands=['We did not measure range.','We tested no bike.','Duyan measured neither torque nor warmth.','These are not tested warmth values.'];
 const positiveHands=['We wore it.','We rode it.','We washed it.','We assembled it.','We measured range.','No delivery fee, we tested it.','We did not test range, but we tested torque.','Not only that, we installed it.'];
 check('hands-on negations pass; every affirmative and clause-negation escape control is caught',deniedHands.every(s=>affirmatives(s,HANDS).length===0)&&positiveHands.every(s=>affirmatives(s,HANDS).length>0));
 check('affiliate-price guarantee controls catch promises but allow explicit refusal',affirmatives('A referral link does not change the price. At no extra cost to you. The price you pay is the same. Guaranteed discount.',PRICES).length===4&&affirmatives('We do not promise the price you pay is the same. No guaranteed discount applies. This reference is not a former price, MSRP or guaranteed saving.',PRICES).length===0&&affirmatives('This is not an offer, but guaranteed savings apply. No delivery guarantee, the price you pay is the same.',PRICES).length===2);
 check('draft rejects commerce/rating/FAQ JSONLD recursively, with hostile nested controls',!forbidden(d)&&forbidden({x:{'@type':['Article','Product']}})&&forbidden({x:{'@type':'Offer'}})&&forbidden({x:{'@type':'Review'}})&&forbidden({x:{'@type':'FAQPage'}})&&forbidden({aggregateRating:{ratingValue:9}})&&!forbidden({'@type':'Article'}));
 check('material specifications, documented conflicts and scope limits remain present',C.requiredTokens.every(t=>editorial.includes(t)),C.requiredTokens.filter(t=>!editorial.includes(t)).join('; '));
 check('owner-reported authorization confirmed 2026-12-08 with zero fabricated written license',!d.heroCredit.includes('pending')&&blocks[1].text.includes(HOLD)&&!/pending explicit image-use confirmation/i.test(pick.blurb)&&/OWNER-REPORTED AUTHORIZATION/.test(ledger)&&/2026-12-08/.test(ledger)&&!/licensed (?:on|since)|permission (?:was )?granted on/i.test(editorial));
 // Pinned retained-source inventories include unsuccessful requests honestly.
 const indexFile=`${RESEARCH}/evidence-index.json`,registryFile=`${RESEARCH}/file-hashes.json`;
 check('original evidence index and full raw/extract registry SHA256 are independently pinned',sha(bytes(indexFile))===C.indexSha&&sha(bytes(registryFile))===C.registrySha);
 const index=json(indexFile),registry=json(registryFile),authorities=json(`${TASK}/lead/public-authorities/evidence-index.json`);
 const records=index.map(r=>({...r,fullRawFile:indexPath(RESEARCH,r.rawFile)}));
 const liveRecords=json(`${TASK}/lead/live-internal-links.json`).links.map(r=>({...r,capturedAt:r.checkedAt,fullRawFile:r.rawFile}));
 const allRecords=[...records,...authorities.map(r=>({...r,fullRawFile:r.rawFile})),...liveRecords];
 function verifyResponse(r,root) {
  const raw=indexPath(root,r.rawFile);
  if(!r.capturedAt?.startsWith(DATE)||!Number.isInteger(r.status)||r.status<100||r.status>599||!u(r.sourceURL)||!u(r.finalURL)||sha(bytes(raw))!==r.sha256)return false;
  if(r.byteLength!==undefined&&bytes(raw).length!==r.byteLength)return false;
  if(r.bytes!==undefined&&bytes(raw).length!==r.bytes)return false;
  if(r.extractFile&&sha(bytes(indexPath(root,r.extractFile)))!==r.extractSha256)return false;
  return (r.additionalExtracts??[]).every(x=>sha(bytes(indexPath(root,x.extractFile)))===x.extractSha256);
 }
 check('all retained response hashes/extract hashes/status/date/finalURL metadata verify byte-exact',index.length===C.indexCount&&index.filter(r=>r.status===200).length===C.successfulCount&&index.every(r=>verifyResponse(r,RESEARCH)),`${index.length} retained; ${C.successfulCount} HTTP200; ${index.length-C.successfulCount} unsuccessful retained`);
 check('every registered raw/derived/tooling file verifies byte-exact and registry keys are unique',registry.files.length===C.registryCount&&new Set(registry.files.map(r=>r.file)).size===registry.files.length&&registry.files.every(r=>sha(bytes(`${RESEARCH}/${r.file}`))===r.sha256),`${registry.files.length} files`);
 check('public-authority index independently pinned; all four captures and extract hashes verified',sha(bytes(`${TASK}/lead/public-authorities/evidence-index.json`))===AUTH_SHA&&authorities.length===4&&authorities.every(r=>verifyResponse(r,TASK)));
 check('unsuccessful requests retained but forbidden as claim evidence, including empty EU-law response',records.filter(r=>r.status!==200).length===C.indexCount-C.successfulCount&&records.filter(r=>r.status!==200).every(r=>!usable(r))&&authorities.some(r=>r.status===202&&bytes(r.rawFile).length===0&&r.sha256==='e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')&&(C.brand!=='yose'||records.some(r=>r.status===202&&bytes(r.fullRawFile).length===0)));
 const usableControl={status:200,fullRawFile:`${RESEARCH}/${C.rawPaths.js}`};
 check('claim usability hostile controls reject HTTP404/202/empty/notFound sources',usable(usableControl)&&!usable({...usableControl,status:404})&&!usable({...usableControl,status:202})&&!usable({...usableControl,notFound:true})&&!usable({status:200,fullRawFile:authorities.find(r=>r.status===202).rawFile}));
 const knownHashes=new Map(registry.files.map(r=>[`${RESEARCH}/${r.file}`,r.sha256]));
 for(const r of allRecords){knownHashes.set(r.fullRawFile,r.sha256);if(r.extractFile)knownHashes.set(indexPath(r.fullRawFile.startsWith(`${RESEARCH}/`)?RESEARCH:TASK,r.extractFile),r.extractSha256);}
 let targetOK=map.claims.length===C.anchors,sourceOK=true,quoteOK=true,registeredOK=true;const problems=[];
 for(const entry of map.claims) {
  const target=at(d,entry.path);
  if(typeof entry.path!=='string'||!/^(?:scores\.\d+\.note|blocks\.\d+\.|title$|deck$|tldr$|heroAlt$|heroCredit$)/.test(entry.path)||typeof target!=='string'||typeof entry.claim!=='string'||entry.claim.trim().length<4||!target.includes(entry.claim)||!Array.isArray(entry.sources)||entry.sources.length===0){targetOK=false;problems.push(entry.path);}
  for(const s of entry.sources??[]) {
   const record=allRecords.find(r=>r.fullRawFile===s.rawFile);
   if(!record||!usable(record)||record.sha256!==s.sha256||sha(bytes(s.rawFile))!==s.sha256){sourceOK=false;problems.push(`${entry.path}: raw`);}
   if(knownHashes.get(s.rawFile)!==s.sha256)registeredOK=false;
   if(s.extractFile){if(!s.extractFile.startsWith(`${RESEARCH}/`)&&!s.extractFile.startsWith(`${TASK}/${C.brand}/lead/`)&&!s.extractFile.startsWith(`${TASK}/lead/public-authorities/`))registeredOK=false;if(sha(bytes(s.extractFile))!==s.extractSha256){sourceOK=false;problems.push(`${entry.path}: extract`);}if(knownHashes.has(s.extractFile)&&knownHashes.get(s.extractFile)!==s.extractSha256)registeredOK=false;}
   if(!quoteIn(text(s.extractFile??s.rawFile),s.quote)){quoteOK=false;problems.push(`${entry.path}: quote`);}
  }
 }
 check('per-field claim targets are exact meaningful substrings of the current pinned draft',targetOK&&map.draftSha256===sha(bytes(DRAFT)),`${map.claims.length} field anchors; ${new Set(map.claims.map(c=>c.path)).size} distinct fields`);
 check('every claim source is retained usable HTTP200 with exact raw/extract SHA256',sourceOK&&registeredOK,problems.join('; ').slice(0,1500));
 check('every nonempty literal source quote occurs after CRLF-to-LF on BOTH sides',quoteOK,problems.filter(p=>p.endsWith('quote')).join('; ').slice(0,1500));
 check('quote controls normalize either CRLF side but never normalize SHA256 bytes',quoteIn('alpha\r\nbeta','alpha\nbeta')&&quoteIn('alpha\nbeta','alpha\r\nbeta')&&!quoteIn('alpha\nbeta','alpha beta')&&!quoteIn('alpha','')&&!quoteIn('alpha','forged')&&sha(Buffer.from('alpha\r\nbeta'))!==sha(Buffer.from('alpha\nbeta')));
 const paths=new Set(map.claims.map(c=>c.path)),covered=p=>paths.has(p);
 check('claim-map coverage includes all five score reasons, every headline stat and every pro/con',d.scores.every((s,i)=>covered(`scores.${i}.note`))&&blocks.every((b,i)=>b.type==='stats'?b.items.every((s,j)=>covered(`blocks.${i}.items.${j}.value`)):b.type==='prosCons'?b.pros.every((s,j)=>covered(`blocks.${i}.pros.${j}`))&&b.cons.every((s,j)=>covered(`blocks.${i}.cons.${j}`)):true));
 check('claim-map coverage includes every table factual record, every FAQ answer and selected pick',blocks.every((b,i)=>b.type==='table'?b.rows.every((r,j)=>covered(`blocks.${i}.rows.${j}.1`)):b.type==='faq'?b.items.every((f,j)=>covered(`blocks.${i}.items.${j}.a`)):b.type==='pick'?covered(`blocks.${i}.name`)&&covered(`blocks.${i}.blurb`):true));
 check('score source anchors explicitly identify editorial judgment, never manufacturer measurements',map.claims.filter(e=>/^scores\.\d+\.note$/.test(e.path)).length===5&&map.claims.filter(e=>/^scores\.\d+\.note$/.test(e.path)).every(e=>/editorial/i.test([e.kind,e.explanation,e.scope,e.note].filter(Boolean).join(' '))));
 const withoutRef=s=>{const x=u(s);if(!x)return s;x.searchParams.delete('ref');return x.href;};
 const missingSources=sources.filter(s=>s.url!=='/methodology'&&!allRecords.some(r=>usable(r)&&withoutRef(r.sourceURL)===withoutRef(s.url)&&withoutRef(r.finalURL)===withoutRef(s.url)));
 check('every final external citation resolves to retained successful exact URL/finalURL evidence',missingSources.length===0,missingSources.map(s=>s.url).join('; '));
 check('selection retains independently expected variant identity, USD/EUR amount, availability and raw paths',selection.reviewDate===DATE&&selection.reviewSlug===C.slug&&selection.productId===C.productId&&selection.selectedVariant.id===C.variantId&&selection.selectedVariant.title===C.variantTitle&&selection.selectedVariant.sku===C.sku&&selection.selectedVariant.currency===C.currency&&selection.selectedVariant.price===C.price&&selection.selectedVariant.compareAtPrice===C.compareCatalog&&selection.selectedVariant.available===true&&selection.exactStorefrontUrl===C.store&&equal(selection.rawPaths,C.rawPaths)&&selection.media.thumbnailUrl===C.thumb&&selection.media.heroSourceUrl===C.source);
 const js=json(`${RESEARCH}/${C.rawPaths.js}`),product=json(`${RESEARCH}/${C.rawPaths.json}`).product,catalog=json(`${RESEARCH}/${C.rawPaths.catalog}`).products,html=text(`${RESEARCH}/${C.rawPaths.selectedHtml??C.rawPaths.html}`);
 const v=js.variants.find(v=>v.id===C.variantId),j=product.variants.find(v=>v.id===C.variantId),cp=catalog.find(p=>p.id===C.productId),cv=cp?.variants.find(v=>v.id===C.variantId);
 const matchesJs=x=>x?.id===C.variantId&&x.title===C.variantTitle&&x.sku===C.sku&&x.available===true&&x.price===C.minor&&x.compare_at_price===C.compareMinor;
 check('original JS exact selected ID/title/SKU/stock and minor-unit selling/reference prices',js.id===C.productId&&js.available===true&&matchesJs(v));
 check('original product JSON decimal currency/price/reference and honest availability omission',product.id===C.productId&&j?.title===C.variantTitle&&j.sku===C.sku&&j.price===C.price&&j.price_currency===C.currency&&j.compare_at_price===C.compareJson&&!Object.hasOwn(j,'available'));
 check('original catalog exact product and selected variant decimal price/reference/true stock',cp?.id===C.productId&&cv?.title===C.variantTitle&&cv.sku===C.sku&&cv.price===C.price&&cv.compare_at_price===C.compareCatalog&&cv.available===true);
 const embedded=embeddedVariants(html).filter(x=>x.id===C.variantId);
 const displayedHtmlPrice=C.brand==='merino'?/<span class="price__current">[\s\S]{0,200}<span>\$99\.99\s*<\/span>/.test(html):C.brand==='vitilan'?/<span class="[^"]*prod__price[^"]*">\$1,199\.00<\/span>/.test(html):/<span class=money>€469,00 EUR<\/span>/.test(html);
 check('original HTML active currency, exact embedded variant and enabled selected cart button',new RegExp(`Shopify\\.currency = \\{"active":"${C.currency}"`).test(html)&&embedded.length>0&&embedded.every(matchesJs)&&enabledCart(html,C.variantId)&&displayedHtmlPrice);
 if(C.brand==='merino')check('selected-M radio checked; hidden stock template never becomes false unavailable con',/<input\b[^>]*type="radio"[^>]*value="M"[^>]*data-variant-id="50937272500399"[^>]*\bchecked\b[^>]*>/s.test(html)&&/<div\b[^>]*class="product-inventory-transfer"[^>]*\bhidden\b[^>]*>More stock coming soon<\/div>/.test(html)&&!tradeoffs[0].cons.some(s=>/out.of.stock|coming soon|unavailable/i.test(s))&&selection.catalogPagination.complete===false);
 if(C.brand==='vitilan')check('H5 power/mass scopes reconcile honestly; no catalog-strongest claim',1000*2===2000&&1500*2===3000&&catalog.some(p=>/GT500/.test(p.title)&&/7000/.test(p.body_html))&&body.includes('Adding the two per-motor figures produces the banner totals')&&body.includes('their difference is not, by itself, a contradiction')&&!/H5 (?:is|remains) (?:the )?(?:strongest|highest-output|most powerful)/i.test(editorial)&&C.sku==='');
 if(C.brand==='yose')check('Yose is conversion only, zero reference not positive; warranty conflict not invented precedence; empty EU law never cited',C.compareMinor===0&&body.includes('no positive reference price')&&d.tldr.includes('not a ready-to-ride bike')&&blocks[32].text.startsWith('The M210C PDF states 18 months, while the seller bundle lists 12 months for other components; confirm which term covers the supplied display.')&&!/does not override/.test(editorial)&&!sources.some(s=>/eur-lex/i.test(s.url))&&!map.claims.some(e=>e.sources.some(s=>/eu-regulation-168-2013/.test(s.rawFile))));
 const cartControl='<form action="/cart/add"><input name="id" value="123"><button type="submit">Add to cart</button></form>';
 check('stock/cart/price controls reject wrong ID, false availability, changed price and disabled submit',matchesJs(v)&&!matchesJs({...v,id:C.variantId+1})&&!matchesJs({...v,available:false})&&!matchesJs({...v,price:C.minor+1})&&!matchesJs({...v,sku:'fabricated'})&&enabledCart(cartControl,123)&&!enabledCart(cartControl,456)&&!enabledCart(cartControl.replace('type="submit"','type="submit" disabled'),123));
 const {tsImport}=await import('tsx/esm/api');
 const schema=exported(await tsImport('../src/lib/content-schema.ts',import.meta.url),m=>typeof m?.serializeBlocks==='function');
 const serialized=schema.serializeBlocks(blocks),parsed=schema.parseBlocks(serialized);
 check('ACTUAL schema serializeBlocks/parseBlocks exact full no-drop roundtrip',equal(parsed,blocks)&&parsed.length===C.blockCount&&schema.serializeBlocks(parsed)===serialized,`${parsed.length}/${blocks.length} blocks`);
 const validBlock={type:'paragraph',text:'Positive schema control.'};
 const invalidBlocks=[{type:'pick',rank:0,name:'Invalid',blurb:'Invalid rank.'},{type:'stats',items:[{value:'x'.repeat(25),label:'Too long'}]},{type:'faq',items:[]},{type:'paragraph',text:''},{type:'unregistered',text:'Not a type'}];
 check('ACTUAL strict schema rejects hostile blocks and forgiving parser drops only invalid entries',invalidBlocks.every(b=>{let rejected=false;try{schema.serializeBlocks([b]);}catch{rejected=true;}return rejected&&equal(schema.parseBlocks(JSON.stringify([validBlock,b])),[validBlock]);})&&schema.parseBlocks('not JSON').length===0&&schema.parseBlocks('{"not":"array"}').length===0&&schema.parseBlocks(null).length===0);
 const affiliate=exported(await tsImport('../src/components/affiliate/affiliate-link.tsx',import.meta.url),m=>typeof m?.DirectAffiliateButton==='function');
 const inline=exported(await tsImport('../src/components/editorial/inline-text.tsx',import.meta.url),m=>typeof m?.InlineText==='function');
 const score=exported(await tsImport('../src/components/editorial/score-dial.tsx',import.meta.url),m=>typeof m?.ScoreDial==='function');
 const {createElement:h}=await import('react'),{renderToStaticMarkup:render}=await import('react-dom/server');
 check('ACTUAL referral helper only marks parameter presence; strict validator independently catches wrong values',affiliate.isReferralUrl(C.store)&&!affiliate.isReferralUrl(`https://${C.merchant}/?Ref=${C.ref}`)&&affiliate.isReferralUrl(`https://${C.merchant}/?ref=${C.ref.toUpperCase()}`)&&!exactRef(`https://${C.merchant}/?ref=${C.ref.toUpperCase()}`));
 const probe=render(h(inline.InlineText,{text:`**Bold** *emphasis* \`code\` [Method](/methodology) [Commercial](${C.store}) [Research](https://example.com/paper)`})),probeLinks=anchors(probe);
 check('ACTUAL InlineText formats bold/em/code and distinguishes internal/commercial/research links',probe.includes('<strong')&&probe.includes('<em>')&&probe.includes('<code')&&probeLinks.length===3&&probeLinks[0].href==='/methodology'&&!probeLinks[0].rel.includes('sponsored')&&probeLinks[1].href===C.store&&probeLinks[1].rel.includes('sponsored')&&probeLinks[1].rel.includes('noopener')&&probeLinks[1].target==='_blank'&&probeLinks[2].rel.includes('nofollow')&&!probeLinks[2].rel.includes('sponsored')&&probeLinks[2].rel.includes('noopener'));
 const hostileInline=render(h(inline.InlineText,{text:'<script>alert(1)</script> [Unsafe](javascript:alert) [Mail](mailto:test@example.com)'}));
 check('ACTUAL InlineText escapes raw HTML and refuses javascript/mailto anchors',hostileInline.includes('&lt;script&gt;')&&!hostileInline.includes('<script>')&&anchors(hostileInline).length===0);
 const disclosure=render(h(affiliate.AffiliateDisclosure)),cta=render(h('section',null,h(affiliate.DirectAffiliateButton,{url:pick.url},'Visit merchant store'),h(affiliate.AffiliateDisclosure))),ctaLink=anchors(cta)[0];
 check('ACTUAL DirectAffiliateButton exact store/newtab/sponsored/noopener and adjacent disclosure',ctaLink?.href===C.store&&ctaLink.target==='_blank'&&ctaLink.rel.includes('sponsored')&&ctaLink.rel.includes('noopener')&&disclosure.includes('may earn a commission')&&cta.indexOf('Affiliate disclosure')>cta.indexOf('Visit merchant store')&&cta.indexOf('Affiliate disclosure')-cta.indexOf('Visit merchant store')<1200&&anchors(disclosure).some(a=>a.href==='/affiliate-disclosure'));
 const sourceMarkup=commercial.map(s=>render(h(inline.InlineText,{text:`[${s.label}](${s.url})`}))).join('');
 check('ACTUAL InlineText citation links sponsor every strict merchant-owned referral resource',anchors(sourceMarkup).length===commercial.length&&anchors(sourceMarkup).every(a=>exactRef(a.href)&&a.rel.includes('sponsored')&&a.rel.includes('noopener')&&a.target==='_blank'));
 const proseTexts=blocks.filter(b=>['paragraph','callout','list','quote','faq','pick'].includes(b.type)).flatMap(b=>strings(b.type==='faq'?b.items.map(x=>x.a):b.type==='pick'?b.blurb:b.type==='list'?b.items:b.text));
 const renderedProse=proseTexts.map(text=>render(h(inline.InlineText,{text,ctx:{articleSlug:C.slug}}))).join(''),renderedLinks=anchors(renderedProse);
 const routes=[...new Set(renderedLinks.map(a=>a.href).filter(s=>s.startsWith('/')&&!s.startsWith('//')))];
 const live=json(`${TASK}/lead/live-internal-links.json`);
 check('live internal registry SHA256 pinned and all thirteen retained live captures/canonicals verify',sha(bytes(`${TASK}/lead/live-internal-links.json`))===LIVE_SHA&&live.links.length===13&&live.links.every(l=>l.checkedDate===DATE&&l.status===200&&l.notFound===false&&l.sourceURL===`https://duyanblog.com${l.route}`&&l.finalURL===l.sourceURL&&l.canonical===l.sourceURL&&sha(bytes(l.rawFile))===l.sha256&&text(l.rawFile).includes(`<link rel="canonical" href="${l.canonical}"`)));
 check('ACTUAL rendered prose has >=5 unique verified internal routes, no unpublished new review path',routes.length>=5&&routes.every(route=>live.links.some(l=>l.route===route))&&!routes.some(route=>route===`/reviews/${C.slug}`)&&renderedLinks.every(a=>a.href.startsWith('/')&&!a.rel.includes('sponsored')),routes.join(', '));
 const dial=render(h(score.ScoreDial,{score:overall})),breakdown=render(h(score.ScoreBreakdown,{scores:d.scores}));
 check('ACTUAL ScoreDial shows exact weighted one-decimal number and accessible label',dial.includes(`Overall score ${C.display} out of 10`)&&dial.includes(`>${C.display}<`)&&dial.includes('stroke-dasharray'));
 check('ACTUAL ScoreBreakdown renders all five labels, half-step values, notes and weighted rows',d.scores.every(s=>breakdown.includes(escapeHtml(s.label))&&breakdown.includes(escapeHtml(s.note))&&breakdown.includes(`${s.score.toFixed(1)} out of 10`)&&(s.weight===1||breakdown.includes(`×${s.weight}`)))&&(breakdown.match(/<dt\b/g)??[]).length===5&&(breakdown.match(/role="img"/g)??[]).length===5);
 check('ACTUAL ScoreDial clamps hostile range; input validator still rejects it',render(h(score.ScoreDial,{score:11})).includes('Overall score 10.0 out of 10')&&render(h(score.ScoreDial,{score:-1})).includes('Overall score 0.0 out of 10')&&(()=>{const s=structuredClone(d.scores);s[0].score=11;return !validScores(s);})());
 process.env.NEXT_PUBLIC_SITE_URL='https://duyanblog.com'; // literal public fixture, not an env-file read
 const seo=exported(await tsImport('../src/lib/seo.ts',import.meta.url),m=>typeof m?.buildMetadata==='function');
 const route=`/reviews/${C.slug}`,canonical=`https://duyanblog.com${route}`,absoluteHero=`https://duyanblog.com${C.hero}`;
 const metadata=seo.buildMetadata({title:d.title,description:d.deck,path:route,image:d.heroImage,type:'article',publishedTime:null,modifiedTime:d.lastReviewedAt,authors:[d.authorByline],section:C.section,noIndex:true});
 check('ACTUAL metadata matches canonical/title/deck/hero/OG/Twitter and draft noindex dates',metadata.title===d.title&&metadata.description===d.deck&&metadata.alternates?.canonical===canonical&&metadata.openGraph?.type==='article'&&metadata.openGraph.url===canonical&&metadata.openGraph.images[0].url===absoluteHero&&metadata.twitter?.images[0]===absoluteHero&&metadata.openGraph.modifiedTime===d.lastReviewedAt&&metadata.openGraph.publishedTime===undefined&&metadata.robots?.index===false&&metadata.robots.follow===false&&metadata.openGraph.section===C.section);
 check('ACTUAL SEO helper pre-existing OG dimensions recorded honestly, not actual hero dimensions',metadata.openGraph.images[0].width===1344&&metadata.openGraph.images[0].height===768, 'existing helper hardcodes 1344x768; actual 1600x1000 media checked separately; no route/optimizer QA');
 const article=seo.articleJsonLd({type:d.type,title:d.title,deck:d.deck,slug:d.slug,path:route,image:d.heroImage,authorName:d.authorByline,authorSlug:d.authorSlug,publishedAt:null,updatedAt:new Date(d.lastReviewedAt),section:C.section});
 const crumbs=seo.breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Reviews',href:'/reviews'},{label:d.title,href:route}]);
 const ld=exported(await tsImport('../src/components/seo/json-ld.tsx',import.meta.url),m=>typeof m?.JsonLd==='function');
 const ldMarkup=render(h(ld.JsonLd,{data:[article,crumbs]})),parsedLd=JSON.parse(ldMarkup.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]);
 check('ACTUAL JSON-LD serialization removes undefined draft publication date, emits Article/BreadcrumbList only',Object.hasOwn(article,'datePublished')&&article.datePublished===undefined&&!Object.hasOwn(parsedLd[0],'datePublished')&&parsedLd.length===2&&parsedLd[0]['@type']==='Article'&&parsedLd[1]['@type']==='BreadcrumbList'&&parsedLd[0].url===canonical&&parsedLd[0].headline===d.title&&parsedLd[0].description===d.deck&&parsedLd[0].dateModified===d.lastReviewedAt&&parsedLd[0].author.name==='Duy An Tran'&&parsedLd[0].author.url==='https://duyanblog.com/authors/duyan'&&parsedLd[0].image[0]===absoluteHero&&!forbidden(parsedLd));
 check('ACTUAL breadcrumb positions and canonical routes preserve Home/Reviews/current title',equal(parsedLd[1].itemListElement.map(c=>[c.position,c.name,c.item]),[[1,'Home','https://duyanblog.com/'],[2,'Reviews','https://duyanblog.com/reviews'],[3,d.title,canonical]]));
 const attack='</script><script>alert(1)</script>',hostileLd=render(h(ld.JsonLd,{data:{'@type':'Article',headline:attack}}));
 check('ACTUAL JsonLd escapes script-breakout while JSON roundtrip retains original hostile string',!hostileLd.includes('</script><script>')&&hostileLd.includes('\\u003c')&&(hostileLd.match(/<script\b/g)??[]).length===1&&JSON.parse(hostileLd.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]).headline===attack);
 const renderer=text('src/components/editorial/article-renderer.tsx'),pickBranch=renderer.slice(renderer.indexOf('case "pick":'),renderer.indexOf('case "comparisonEmbed":')),sourceBranch=renderer.slice(renderer.indexOf('case "sources":'),renderer.indexOf('case "divider":')),reviewRoute=text('src/app/reviews/[slug]/page.tsx');
 check('SOURCE CONTRACT ONLY: renderer plain product name, generic direct CTA and adjacent affiliate disclosure',pickBranch.includes('{block.name}')&&!/href=\{block\.url\}/.test(pickBranch)&&pickBranch.includes('<DirectAffiliateButton url={block.url}>Visit merchant store</DirectAffiliateButton>')&&pickBranch.includes('<AffiliateDisclosure className="mt-3"')&&pickBranch.includes('Current store prices apply; they can change'));
 check('SOURCE CONTRACT ONLY: renderer citations use referral helper/sponsored/noopener/newtab',sourceBranch.includes('isReferralUrl(s.url) ? "sponsored noopener"')&&sourceBranch.includes('href={s.url}')&&sourceBranch.includes('target="_blank"'));
 check('SOURCE CONTRACT ONLY: review route weights scores and passes real blocks/ScoreDial/ScoreBreakdown',reviewRoute.includes('s.score * s.weight')&&reviewRoute.includes('acc + s.weight, 0')&&reviewRoute.includes('<ScoreDial score={weighted}')&&reviewRoute.includes('<ScoreBreakdown scores={article.scores}')&&reviewRoute.includes('const blocks = parseBlocks(article.blocks)')&&reviewRoute.includes('<ArticleRenderer blocks={blocks}')&&reviewRoute.includes('getPublishedArticleBySlug(slug)'));
 const estimator=text('src/lib/admin-articles.ts').split('export function estimateReadingMinutes')[1]?.split('/** Tag names')[0]??'';
 check('SOURCE CONTRACT ONLY: copied recursive estimator matches source skip keys and round/clamp method',estimator.includes('["url", "href", "src", "alt", "credit", "id", "image"]')&&estimator.includes('node.split(/\\s+/).filter(Boolean).length')&&estimator.includes('Math.max(1, Math.min(600, Math.round(words / 200)))'));
 check('preservation baseline SHA256 pinned independently before any dynamic comparison',sha(bytes(`${TASK}/preservation-baseline.json`))===BASE_SHA&&base.protectedCount===54);
 const preservationProblems=Object.entries(base.hashes).filter(([f,v])=>{const b=bytes(f);return sha(b)!==v.sha256||b.length!==v.bytes;}).map(([f])=>f);
 check('all 54 protected prior drafts/ledgers/gates/heroes/special files remain byte-identical',Object.keys(base.hashes).length===54&&preservationProblems.length===0,preservationProblems.join(', '));
 const config=exported(await tsImport('../next.config.ts',import.meta.url),m=>!!m?.images),patterns=config.images.remotePatterns,added=json(`${TASK}/media-config-additions.json`),currentConfig=bytes('next.config.ts');
 check('all 11 old remotePattern objects and their order preserved; exactly three exact new objects',base.patterns.length===11&&patterns.length===14&&equal(patterns.slice(0,11),base.patterns)&&equal(patterns.slice(11),NEW_PATTERNS)&&equal(added.patterns,NEW_PATTERNS));
 const addedBytes=Buffer.from(added.source),configIndex=currentConfig.indexOf(addedBytes),configRest=configIndex<0?Buffer.alloc(0):Buffer.concat([currentConfig.subarray(0,configIndex),currentConfig.subarray(configIndex+addedBytes.length)]);
 check('FULL CRLF config source subtracts exactly saved additions to reproduce pinned prior source',sha(bytes(`${TASK}/media-config-additions.json`))===ADDITIONS_SHA&&sha(addedBytes)===ADD_SOURCE_SHA&&addedBytes.length===1205&&configIndex>=0&&currentConfig.indexOf(addedBytes,configIndex+1)===-1&&configRest.equals(Buffer.from(base.config))&&sha(configRest)==='e9b44f39e6b284a668a55661ad8a0e493d44379be76cd61cd8b083ef72cecfbf'&&sha(Buffer.from(base.config))===base.configSha256&&base.config.includes('\r\n')&&!/[^\r]\n/.test(added.source));
 check('three added config comments record owner-reported authorization 2026-12-08 without claiming written license', (added.source.match(/Owner-reported authorization confirmed 2026-12-08 \(no written license claimed\)\./g)??[]).length===3);
 const require=createRequire(import.meta.url),matcher=require('next/dist/shared/lib/match-remote-pattern.js');
 const patternUrls=NEW_PATTERNS.map(p=>`https://${p.hostname}${p.pathname}${p.search}`);
 const patternBad=p=>[`http://${p.hostname}${p.pathname}${p.search}`,`https://${p.hostname}.evil.test${p.pathname}${p.search}`,`https://${p.hostname}:444${p.pathname}${p.search}`,`https://${p.hostname}${p.pathname.replace(/\.[^.]+$/,'.changed.jpg')}${p.search}`,`https://${p.hostname}${p.pathname}`,`https://${p.hostname}${p.pathname}${p.search.replace('width=600','width=601')}`,`https://${p.hostname}${p.pathname}${p.search}&ref=${C.ref}`];
 check('ACTUAL installed Next matcher accepts exact three thumbs and rejects protocol/host/port/path/query changes',NEW_PATTERNS.every((p,i)=>matcher.matchRemotePattern(p,new URL(patternUrls[i]))&&patternBad(p).every(s=>!matcher.matchRemotePattern(p,new URL(s)))));
 const wrongTenant=patternUrls[1].replace('/1/0624/2500/6258/','/1/9999/9999/9999/'),siblingAsset=patternUrls[1].replace('a_4ff778ab-ad38-4883-a5cd-1f8e8c7ebf48.jpg','not-the-selected-photo.jpg');
 check('ACTUAL Next matcher never widens shared Shopify CDN tenant or sibling filename access',NEW_PATTERNS[1].hostname==='cdn.shopify.com'&&NEW_PATTERNS[1].pathname.startsWith('/s/files/1/0624/2500/6258/files/')&&patterns.every(p=>!matcher.matchRemotePattern(p,new URL(wrongTenant))&&!matcher.matchRemotePattern(p,new URL(siblingAsset))));
 check('media-evidence JSON SHA256 independently pinned and its index/registry references match immutable inputs',sha(bytes(`${TASK}/${C.brand}/media-evidence.json`))===C.mediaSha&&media.provenance.evidenceIndexSha256===C.indexSha&&media.provenance.hashRegistrySha256===C.registrySha&&media.provenance.originalRawUntouched===true&&media.checkedDate===DATE);
 const sharp=(await import('sharp')).default,hero=media.hero,hb=bytes(hero.file),hm=await sharp(hb).metadata(),decoded=await sharp(hb).removeAlpha().raw().toBuffer({resolveWithObject:true});
 check('hero byte-exact independent SHA/length, JPEG FFD8FF, full decode and 1600x1000 under 200KB',hero.file===`public${C.hero}`&&hero.publicPath===C.hero&&hero.sha256===C.heroSha&&sha(hb)===C.heroSha&&hb.length===C.heroBytes&&hb.length<200000&&hb.subarray(0,3).equals(Buffer.from([255,216,255]))&&hm.format==='jpeg'&&hm.width===1600&&hm.height===1000&&decoded.info.width===1600&&decoded.info.height===1000&&ledger.includes(C.heroSha),`${hb.length} bytes; ${sha(hb)}`);
 check('draft hero/alt/credit/cover strings match exact immutable media and ledger provenance',d.heroImage===C.hero&&d.heroAlt===hero.heroAlt&&d.heroCredit===hero.heroCredit&&blocks[1].text===hero.caption&&d.heroAlt.length<=125&&!hero.heroCredit.includes('pending')&&ledger.includes(C.sourceSha)&&ledger.includes(C.thumbSha)&&ledger.includes(C.mediaSha));
 const samples=[[0,0],[1599,0],[0,999],[1599,999],[800,50],[800,950]],channels=decoded.info.channels;
 check('decoded background samples are #F6F3EC within JPEG tolerance ±3',samples.every(([x,y])=>[246,243,236].every((v,i)=>Math.abs(decoded.data[(y*1600+x)*channels+i]-v)<=3)));
 check('source positions exactly pinned and whole annotated silhouette lies in center1600x900 crop',hero.sources.length===1&&equal(hero.sources[0].position,C.position)&&C.position.left>=0&&C.position.top>=50&&C.position.left+C.position.width<=1600&&C.position.top+C.position.height<=950&&equal(hero.safeCrop,{left:0,top:50,width:1600,height:900})&&hero.photoLayoutPreserved===true&&hero.rearranged===false);
 const source=hero.sources[0],sourceRecord=records.find(r=>r.fullRawFile===source.rawFile),sb=bytes(source.rawFile),sm=await sharp(sb).metadata();await sharp(sb).raw().toBuffer();
 check('original official source fully decodes; exact URL/HTTP200/finalURL/hash/bytes/dimensions reconcile',cleanImage(source.url)&&source.url===C.source&&source.rawFile===`${RESEARCH}/${C.sourceRaw}`&&source.sha256===C.sourceSha&&sha(sb)===C.sourceSha&&sb.length===C.sourceBytes&&sm.format==='jpeg'&&equal([sm.width,sm.height],C.sourceDimensions)&&source.status===200&&source.finalURL===C.source&&sourceRecord?.status===200&&sourceRecord.sourceURL===C.source&&sourceRecord.finalURL===C.source&&sourceRecord.sha256===C.sourceSha);
 const thumb=media.thumbnail,tb=bytes(thumb.rawFile),tm=await sharp(tb).metadata();await sharp(tb).raw().toBuffer();const thumbRecord=records.find(r=>r.fullRawFile===thumb.rawFile);
 check('official thumbnail actual600 width/non-universal aspect, full decode/hash/status/finalURL and pick parity',thumb.url===C.thumb&&pick.imageUrl===C.thumb&&cleanImage(thumb.url)&&thumb.rawFile===`${RESEARCH}/${C.thumbRaw}`&&thumb.sha256===C.thumbSha&&sha(tb)===C.thumbSha&&tb.length===C.thumbBytes&&tm.format==='jpeg'&&equal([tm.width,tm.height],C.thumbDimensions)&&thumb.width===600&&thumb.height===C.thumbDimensions[1]&&thumb.status===200&&thumb.finalURL===C.thumb&&thumbRecord?.status===200&&thumbRecord.sourceURL===C.thumb&&thumbRecord.finalURL===C.thumb&&thumbRecord.sha256===C.thumbSha,`${tm.width}x${tm.height}; ${tb.length} bytes`);
 const cutout=bytes(media.provenance.cutoutFile),cm=await sharp(cutout).metadata();await sharp(cutout).raw().toBuffer();
 check('retained real cutout hash/full decode and exact visual-review attestation match final hero SHA',sha(cutout)===media.provenance.cutoutSha256&&cm.format==='png'&&cm.hasAlpha===true&&hero.visualInspection.sourceReadImage===true&&hero.visualInspection.finalReadImage===true&&hero.visualInspection.exactFinalFile===hero.file&&hero.visualInspection.exactFinalSha256===C.heroSha,'recorded/manual pixel audit is separate; deterministic gate does not infer product semantics from filenames');
 check('media evidence records owner-reported authorization 2026-12-08 with no invented written license',hero.authorization.includes('OWNER-REPORTED AUTHORIZATION confirmed 2026-12-08')&&hero.authorization.includes('not a written image license')&&hero.authorization.includes('no written license, named signer'));
 const manifest=json('public/images/.media-manifest.json');
 check('all 25 old manifest values preserved; exactly three new1600x1000 hero entries',Object.keys(base.manifest).length===25&&Object.entries(base.manifest).every(([k,v])=>equal(manifest[k],v))&&Object.keys(manifest).length===28&&[...Object.keys(manifest).filter(k=>!Object.hasOwn(base.manifest,k))].sort().join('|')===[
 '/images/articles/mens-merino-thermal-set-250-dark-charcoal-review/hero-merino-review.jpg','/images/articles/vitilan-h5-dual-motor-electric-bike-review/hero-vitilan-review.jpg','/images/articles/yose-power-a3pro-28-inch-conversion-kit-review/hero-yose-review.jpg'].sort().join('|')&&NEW_PATTERNS.length===3&&equal(manifest[C.hero],{width:1600,height:1000}));
 check('ledger traces exact offer provenance/identity/math/coupons, pending rights and offline limitations',ledger.includes(C.storeId)&&ledger.includes(C.cookie)&&ledger.includes(C.visit)&&ledger.includes(C.ref)&&ledger.includes(C.currency)&&ledger.includes(String(C.variantId))&&ledger.includes(C.draftSha)&&ledger.includes(String(C.numerator))&&ledger.includes(String(C.denominator))&&ledger.includes(C.display)&&/not represented as a fresh authenticated API check/.test(ledger)&&/OWNER-REPORTED AUTHORIZATION/.test(ledger)&&/not (?:a |an )?(?:written )?image license/i.test(ledger)&&/not|not verified/i.test(ledger)&&/browser/.test(ledger)&&/optimizer/.test(ledger)&&(C.coupon?ledger.includes(C.coupon)&&/unverified checkout-only/i.test(ledger):/no coupon/i.test(ledger)));
 check('offline runtime never imports Prisma/DB/dotenv/full renderer/route/admin modules',!Object.keys(require.cache).some(forbiddenCache));
 check('offline fetch guard stayed active with zero attempted requests; final protected-file replay unchanged',networkAttempts===0&&typeof globalThis.fetch==='function'&&Object.entries(base.hashes).every(([f,v])=>sha(bytes(f))===v.sha256));
 console.log('SCOPE: actual isolated helpers/components + source contracts only; NOT full DB route/browser/mobile/dark/Next optimizer/checkout/hands-on/legal/image-rights clearance. Owner-reported image authorization confirmed 2026-12-08.');
}
try { await main(); } catch(e) { check('gate execution completes without unexpected errors',false,e instanceof Error?e.stack:String(e)); }
console.log(`\n${failures?`${failures} failure(s) in ${checks} ${C.brandLabel} review checks.`:`All ${checks} ${C.brandLabel} review draft integrity checks passed.`}`);
process.exitCode=failures?1:0;
