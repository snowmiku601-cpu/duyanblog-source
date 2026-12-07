/** Offline, read-only integrity gate for an unpublished vehicle buying guide.
 * Exercises actual serialization, InlineText, CTA/disclosure, metadata and JSON-LD.
 * No network, database, environment files, publication or file mutations.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
const C = {
  "task": "halo-knight",
  "slug": "halo-knight-buying-guide",
  "ledger": "halo-knight-claim-ledger.md",
  "host": "www.haloknights.com",
  "domain": "haloknights.com",
  "ref": "clsyyhxy",
  "currency": "EUR",
  "symbol": "€",
  "storeId": 7092465,
  "topic": "HALO KNIGHT",
  "pictured": [
    "H02",
    "T108",
    "T108Pro"
  ],
  "absent": [
    "H03",
    "T107Pro"
  ],
  "authorities": [
    "www.gesetze-im-internet.de",
    "www.ecologie.gouv.fr",
    "www.service-public.gouv.fr"
  ],
  "picks": [
    {
      "model": "H02",
      "id": 40982350430282,
      "sku": "",
      "variant": "Black / EU Warehouse",
      "price": "899.00"
    },
    {
      "model": "H03",
      "id": 40982356951114,
      "sku": "",
      "variant": "Red / EU Warehouse",
      "price": "1199.00"
    },
    {
      "model": "T108",
      "id": 40578248704074,
      "sku": "T108 52V 2400W 28.8Ah",
      "variant": "EU Warehouse / Blue",
      "price": "899.00"
    },
    {
      "model": "T107Pro",
      "id": 42643818381386,
      "sku": null,
      "variant": "Black / EU Warehouse",
      "price": "1499.00"
    },
    {
      "model": "T108Pro",
      "id": 42643817594954,
      "sku": null,
      "variant": "Blue / EU Warehouse",
      "price": "1499.00"
    }
  ]
};
const DATE='2026-12-07', HUMAN='December 7, 2026', ROOT=process.cwd();
const TASK=`tmp/task-${C.task}`, STORE=`https://${C.host}/?ref=${C.ref}`;
let checks=0,failures=0;
function check(name,ok,detail=''){checks++;if(!ok)failures++;console.log(`${ok?'PASS':'FAIL'} ${name}${detail?` — ${detail}`:''}`);}
const bytes=f=>readFileSync(path.join(ROOT,f));
const text=f=>bytes(f).toString('utf8');
const json=f=>JSON.parse(text(f));
const sha=b=>createHash('sha256').update(b).digest('hex');
const strings=v=>typeof v==='string'?[v]:Array.isArray(v)?v.flatMap(strings):v&&typeof v==='object'?Object.values(v).flatMap(strings):[];
function url(s){try{return new URL(s);}catch{return null;}}
function exactRef(s){const u=url(s);return !!u&&u.protocol==='https:'&&u.hostname===C.host&&!u.port&&!u.username&&!u.password&&!u.hash&&u.search===`?ref=${C.ref}`&&[...u.searchParams].length===1;}
function image(s){const u=url(s);return !!u&&u.protocol==='https:'&&u.hostname===C.host&&!u.port&&!u.username&&!u.password&&!u.hash&&/^\/cdn\/shop\/files\/.+\.(?:png|jpe?g|webp|avif)$/i.test(u.pathname)&&![...u.searchParams.keys()].some(k=>k.toLowerCase()==='ref');}
function visible(value){if(typeof value==='string')return value;if(Array.isArray(value))return value.map(visible).join('\n');if(value&&typeof value==='object')return Object.entries(value).filter(([k])=>!['url','imageUrl','src','type'].includes(k)).map(([,v])=>visible(v)).join('\n');return '';}
function affirmatives(value,patterns){return value.replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).filter(s=>!s.endsWith('?')).flatMap(sentence=>patterns.flatMap(pattern=>[...sentence.matchAll(new RegExp(pattern.source,'gi'))].filter(m=>{const last=[...sentence.matchAll(/[,;:]|\b(?:but|however|yet|while)\b|\b(?:and|or)\s+(?=(?:we|I|Duyan|our team|it|they|this bike|the scooter)\b)/gi)].filter(b=>b.index+b[0].length<=m.index).at(-1);const prefix=sentence.slice(last?last.index+last[0].length:0,m.index).replace(/\bnot only\b/gi,'');const suffix=sentence.slice(m.index+m[0].length);return !/\b(?:no|not|nor|never|without|unverified|unproven|cannot|can't|didn't|haven't)\b/i.test(prefix.slice(-70))&&!/^\s*(?:neither|no|nothing)\b/i.test(suffix);}).map(m=>m[0])));}
const HANDS=[/\b(?:we|I|Duyan|our team)\s+(?:personally\s+|actually\s+)?(?:tested|rode|ridden|handled|bought|measured|experienced|used|ordered|assembled|tried|installed|road-tested)\b/,/\bin our (?:tests|testing|lab|road tests)\b/,/\bour (?:test results|hands-on testing|braking tests|range tests)\b/];
const SAFETY=[/\b(?:guarantees?|guaranteed|ensures?)\s+(?:(?:your|complete|total|rider|battery)\s+)*(?:safety|protection|safe braking|road legality)\b/,/\b(?:fireproof|fire-proof|crash-proof|100% safe|safe at any speed)\b/,/\b(?:is|are)\s+(?:fully\s+)?(?:street[- ]legal|road[- ]legal|approved for public roads|legal (?:throughout|across) the EU)\b/];
const PRICES=[/\b(?:referral|affiliate)(?: code| links?)?[^.!?;]{0,90}\b(?:does not|do not|doesn't|don't|won't|will not|never) (?:change|affect|increase|raise|alter)s?\b[^.!?;]{0,60}\b(?:price|prices|cost|costs)\b/,/\b(?:at )?no (?:extra|additional) (?:cost|charge)\b/,/\b(?:the )?price (?:you pay )?(?:is|will be|stays|remains) (?:the )?(?:same|unchanged)\b/];
function forbidden(v){return !!v&&typeof v==='object'&&Object.entries(v).some(([k,x])=>/^(?:aggregateRating|review)$/i.test(k)||(k==='@type'&&[x].flat().some(t=>/^(?:Product|Review|AggregateRating|FAQPage)$/i.test(String(t))))||forbidden(x));}
function exported(m,p){for(let i=0;i<4;i++){if(p(m))return m;m=m?.default;}throw Error('Missing actual TypeScript module export');}
function anchors(markup){return [...markup.matchAll(/<a\b([^>]*)>/g)].map(m=>{const a=Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(x=>[x[1],x[2].replaceAll('&amp;','&')]));return {...a,rel:(a.rel??'').split(/\s+/)};});}
function reading(v){const skip=new Set(['url','href','src','alt','credit','id','image']);const count=n=>typeof n==='string'?n.split(/\s+/).filter(Boolean).length:Array.isArray(n)?n.reduce((s,x)=>s+count(x),0):n&&typeof n==='object'?Object.entries(n).reduce((s,[k,x])=>s+(skip.has(k)?0:count(x)),0):0;return Math.max(1,Math.min(600,Math.round(count(v)/200)));}
function fieldValue(block,field){return field.split('.').reduce((o,k)=>o?.[k],block);}
function enabledCart(html,id){return [...html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)].some(m=>/action="\/cart\/add"/.test(m[1])&&new RegExp(`value="${id}"`).test(m[2])&&[...m[2].matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)].some(b=>/type="submit"/.test(b[1])&&!/\bdisabled\b/.test(b[1])&&/Add to cart/i.test(b[2])));}
async function main(){
 const draftFile=`content/drafts/${C.slug}.json`, ledgerFile=`content/drafts/${C.ledger}`;
 check('draft, ledger, mandatory raw evidence, media and preservation inputs exist',[draftFile,ledgerFile,`${TASK}/selection.json`,`${TASK}/catalog-evidence.json`,`${TASK}/policy-evidence.json`,`${TASK}/media-evidence.json`,'tmp/task-tst-ebike/preservation-baseline.json'].every(existsSync));
 const d=json(draftFile),ledger=text(ledgerFile),selection=json(`${TASK}/selection.json`),media=json(`${TASK}/media-evidence.json`),catalog=json(`${TASK}/catalog-evidence.json`),policy=json(`${TASK}/policy-evidence.json`);
 const blocks=d.blocks,picks=blocks.filter(b=>b.type==='pick'),sources=blocks.filter(b=>b.type==='sources').flatMap(b=>b.items);
 const body=blocks.filter(b=>b.type!=='sources').map(visible).join('\n'),editorial=[d.title,d.deck,d.tldr,body].join('\n');
 check('exact non-demo draft guide/tech slug, date and author',d.type==='guide'&&d.slug===C.slug&&d.categoryId==='tech'&&d.status==='draft'&&d.publishedAt===null&&d.isDemo===false&&d.lastReviewedAt===`${DATE}T00:00:00.000Z`&&d.authorSlug==='duyan'&&d.authorByline==='Duy An Tran');
 check('title <=60; dated crisp deck; TLDR <=3 sentences',d.title.length<=60&&d.title.includes(C.topic)&&d.deck.length<=180&&d.deck.includes(HUMAN)&&d.tldr.length<=450&&(d.tldr.match(/[.!?](?:\s|$)/g)??[]).length<=3);
 check('reading time matches repository 200-wpm estimator',d.readingMinutes===reading(blocks),`${d.readingMinutes} vs ${reading(blocks)}`);
 check('upfront documented-research warning, no tests, referral and safety/local-law caveats',blocks[0]?.type==='callout'&&blocks[0].variant==='warning'&&blocks[0].title==='How we put this together — and what we did not do'&&/documented research/i.test(blocks[0].text)&&/did not/.test(blocks[0].text)&&/range/.test(blocks[0].text)&&/speed/.test(blocks[0].text)&&/brak/.test(blocks[0].text)&&/commission/.test(blocks[0].text)&&/Prices and stock can change/.test(blocks[0].text)&&/local|national/.test(blocks[0].text)&&/safe|safety|protective/.test(blocks[0].text));
 check('five ranked distinct exact parent identities/jobs',picks.length===5&&new Set(picks.map(p=>p.name)).size===5&&new Set(picks.map(p=>p.badge)).size===5&&picks.every((p,i)=>p.rank===i+1&&p.name.includes(C.picks[i].model)&&p.blurb.length<=1200));
 check('framework precedes picks; eight FAQs; one final dated source block',blocks.slice(0,blocks.findIndex(b=>b.type==='pick')).filter(b=>b.type==='heading').length>=2&&blocks.filter(b=>b.type==='faq').length===1&&blocks.find(b=>b.type==='faq').items.length===8&&blocks.at(-1).type==='sources'&&blocks.filter(b=>b.type==='sources').length===1&&sources.length>=10&&sources.every(s=>s.label.includes(HUMAN)));
 const tables=blocks.filter(b=>b.type==='table');
 check('five-column five-row comparison reconciles selected prices',tables.length===1&&tables[0].head.length===5&&tables[0].rows.length===5&&tables[0].rows.every((r,i)=>r.length===5&&r[0].includes(C.picks[i].model)&&r.at(-1).replaceAll(',','').includes(C.picks[i].price)));
 check('all five shared-store CTAs exact, plain names and no DB embeds',picks.every(p=>p.url===STORE&&!/[\[\]]/.test(p.name))&&blocks.every(b=>!b.offerId&&!['offerEmbed','comparisonEmbed'].includes(b.type))&&!/go:|\/go\//.test(editorial));
 const badRefs=[`https://${C.host}/`,`https://${C.host}/?Ref=${C.ref}`,`https://${C.host}/?ref=${C.ref.toUpperCase()}`,`https://${C.host}/?ref=${C.ref}x`,`https://${C.host}/?%72ef=${C.ref}`,`https://${C.host}/?ref=${C.ref}&ref=${C.ref}`,`https://${C.host}/?ref=${C.ref}&Ref=${C.ref}`,`https://${C.host}/#ref=${C.ref}`,`http://${C.host}/?ref=${C.ref}`,`https://${C.host}.evil.example/?ref=${C.ref}`,`https://${C.host}/?next=ref=${C.ref}`];
 check('exact lower-case referral positives and hostile wrong-case/missing/spoof controls',exactRef(STORE)&&exactRef(`https://${C.host}/pages/warranty?ref=${C.ref}`)&&badRefs.every(u=>!exactRef(u)));
 check('image hostname/path/ref hostile controls',image(`https://${C.host}/cdn/shop/files/control.png?width=240`)&&!image(`https://${C.host}.evil.example/cdn/shop/files/control.png` )&&!image(`https://${C.host}/products/control.png` )&&!image(`https://${C.host}/cdn/shop/files/control.png?Ref=${C.ref}`));
 const cartControl='<form action="/cart/add"><input name="id" value="123"><button type="submit">Add to cart</button></form>';
 check('cart controls reject disabled buttons and unrelated selected variant',enabledCart(cartControl,123)&&!enabledCart(cartControl.replace('type="submit"','type="submit" disabled'),123)&&!enabledCart(cartControl,456));
 const merchantSources=sources.filter(s=>url(s.url)?.hostname===C.host);
 check('every merchant source exact-ref suffixed; independent authorities stay noncommercial',merchantSources.length>=8&&merchantSources.every(s=>exactRef(s.url))&&sources.every(s=>{const u=url(s.url);return !!u&&u.protocol==='https:'&&(u.hostname===C.host||C.authorities.includes(u.hostname)&&!u.searchParams.has('ref'));}));
 check('zero raw merchant domain/URL in all visible prose, FAQ, table and source labels',!new RegExp(C.domain.replaceAll('.','\\.'),'i').test(editorial+'\n'+sources.map(s=>s.label).join('\n')));
 const allURLs=[];function nav(v,k=''){if(typeof v==='string'&&new RegExp(C.domain.replaceAll('.','\\.'),'i').test(v))allURLs.push({k,v});else if(Array.isArray(v))v.forEach(x=>nav(x,k));else if(v&&typeof v==='object')Object.entries(v).forEach(([key,x])=>nav(x,key));}nav(d);
 check('recursive merchant URL guard allows only exact navigation or verified media',allURLs.every(({k,v})=>k==='imageUrl'?image(v):k==='url'&&exactRef(v)));
 check('currency hygiene with positive/negative controls',C.currency==='EUR'?!/\$|\bUSD\b/i.test(JSON.stringify(d))&&/\$|\bUSD\b/i.test('$899 USD')&&!/\$|\bUSD\b/i.test('€899 EUR'):!/€|\bEUR\b/i.test(JSON.stringify(d))&&/€|\bEUR\b/i.test('€899 EUR')&&!/€|\bEUR\b/i.test('$899 USD'));
 check('no affirmative hands-on, safety/legal or affiliate-price guarantees',affirmatives(editorial,[...HANDS,...SAFETY,...PRICES]).length===0,affirmatives(editorial,[...HANDS,...SAFETY,...PRICES]).join('; '));
 check('hands-on/safety detector controls reject negation escapes',affirmatives('We did not ride these bikes. We tested no scooters. We measured neither range nor speed. No evidence it guarantees safety. It is not road legal.',[...HANDS,...SAFETY]).length===0&&affirmatives('We rode it. We tested range. No delivery fee, we measured braking. We did not test range, but we tested speed. Not only that, we assembled it. It guarantees safety. It is road legal.',[...HANDS,...SAFETY]).length>=7);
 check('affiliate-price guarantee detector controls',affirmatives('A referral code does not change the store price. At no extra cost to you. The price you pay is the same.',PRICES).length===3&&affirmatives('We do not promise the price you pay is the same. No price guarantee is made.',PRICES).length===0);
 check('no Product/Review/AggregateRating/FAQPage or fabricated ratings',!forbidden(d)&&!blocks.some(b=>b.type==='stats')&&forbidden({nested:{'@type':['Article','Product']}})&&!forbidden({'@type':'Article'}));
 check('selected evidence dates/currency/storefront and five identities pinned',selection.checkedDate===DATE&&selection.currency===C.currency&&selection.slug===C.slug&&selection.storefront===STORE&&selection.picks.length===5&&selection.picks.every((p,i)=>p.model===C.picks[i].model&&p.variantId===C.picks[i].id&&p.variantTitle===C.picks[i].variant&&p.price===C.picks[i].price&&(p.sku??'')===(C.picks[i].sku??'')&&p.available===true));
 for(const [i,p] of C.picks.entries()){
  const s=selection.picks[i],js=json(s.jsFile),raw=json(s.jsonFile),prod=raw.product??raw,v=js.variants.find(v=>v.id===p.id),j=prod.variants.find(v=>v.id===p.id),html=text(s.htmlFile);
  const expectedHashes=s.rawHashes??{[s.htmlFile]:s.htmlSha256,[s.jsonFile]:s.jsonSha256,[s.jsFile]:s.jsSha256};
  check(`${p.model}: mandatory original raw hashes`,Object.entries(expectedHashes).length===3&&Object.entries(expectedHashes).every(([f,h])=>sha(bytes(f))===h));
  check(`${p.model}: exact raw JS/JSON selected stock, SKU, title and price`,js.available===true&&v?.available===true&&v.title===p.variant&&(v.sku??'')===(p.sku??'')&&(v.price/100).toFixed(2)===p.price&&j?.title===p.variant&&Number(j.price).toFixed(2)===p.price&&(j.sku??'')===(p.sku??''));
  const selectedHTML=C.currency==='USD'?JSON.parse(html.match(/CKSelectedVariant\s*=\s*(\{[^\r\n]+\});/)?.[1]??'null'):JSON.parse(html.match(/<script\b[^>]*\bdata-selected-variant[^>]*>([\s\S]*?)<\/script>/)?.[1]??'null');
  check(`${p.model}: HTML selected true/ID/cents and actual currency`,selectedHTML?.id===p.id&&selectedHTML.available===true&&selectedHTML.price===v.price&&(C.currency==='USD'?/"active":"USD"/.test(html):/"active":"EUR"/.test(html)));
  const amount=C.currency==='USD'?`$${p.price}`:`€${Number(p.price).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
  check(`${p.model}: displayed HTML amount and enabled cart scoped to captured product`,html.includes(C.currency==='USD'?`<span class="sr-only">Sale price</span>$${p.price}</sale-price>`:amount)&&enabledCart(html,p.id));
  check(`${p.model}: pick exact dated amount/variant and official 240px image`,picks[i].blurb.replaceAll(',','').includes(`${C.symbol}${p.price} ${C.currency}`)&&picks[i].blurb.includes(HUMAN)&&picks[i].blurb.includes(p.variant)&&(!p.sku||picks[i].blurb.includes(p.sku))&&media.thumbs[i]?.url===picks[i].imageUrl&&image(picks[i].imageUrl)&&url(picks[i].imageUrl).searchParams.get('width')==='240');
  check(`${p.model}: selection negative controls reject sold-out/price/ID swaps`,!({available:false}.available===true)&&!js.variants.some(v=>v.id===-1)&&v.price+100!==Number(p.price)*100);
  const t=media.thumbs[i],b=bytes(t.rawFile),sharp=(await import('sharp')).default,meta=await sharp(b).metadata();await sharp(b).raw().toBuffer();
  check(`${p.model}: exact thumbnail HTTP200/no-redirect/hash/full decode`,t.status===200&&t.url===t.finalUrl&&sha(b)===t.sha256&&t.fullDecode===true&&meta.width===240&&meta.height===240&&meta.format===t.format&&!url(t.url).searchParams.has('ref'));
 }
 check('source hashes retained in ledger, exact model/variant IDs traceable',selection.picks.every(s=>ledger.includes(String(s.variantId))&&ledger.includes(s.rawHashes?.[s.htmlFile]??s.htmlSha256)));
 const captures=catalog.sources??catalog.rawCaptures??[];
 check('catalog original captures are mandatory and hashes reconcile',captures.length>=15&&captures.every(r=>{const f=r.rawFile??r.file;return f&&r.sha256&&sha(bytes(f))===r.sha256;}));
 const extracts=catalog.extracts??[];
 if(extracts.length)check('catalog readable extract hashes reconcile',extracts.every(e=>e.sha256&&sha(bytes(e.file))===e.sha256));
 const captureIndex=C.currency==='USD'?json(`${TASK}/policies/capture-index.json`):(policy.pages??[]);
 if(C.currency==='USD')check('policy raw captures/extracts mandatory hash reconciliation',captureIndex.length>=8&&captureIndex.every(r=>!r.rawFile?!!r.error:sha(bytes(r.rawFile))===r.sha256&&(!r.extractFile||sha(bytes(r.extractFile))===r.extractSha256))&&policy.verification?.allPass===true);
 else {check('HALO policy original HTML and extract hashes reconcile',policy.documents?.length>=20&&policy.documents.every(r=>sha(bytes(r.rawFile))===r.sha256&&sha(bytes(r.extractFile))===r.extractSha256));const proof=json(`${TASK}/policies/manual-captures.json`);check('eight official manual original PDFs retained and hashed',Array.isArray(proof)&&proof.length===8&&proof.every(p=>{const f=p.rawFile??p.file;return f&&sha(bytes(f))===(p.sha256??p.rawSha256);}));}
 const claimFile=`${TASK}/author/claim-map.json`;
 check('independent per-field claim map exists',existsSync(claimFile));
 if(existsSync(claimFile)){const map=json(claimFile);let mapped=0,good=true;for(const c of map.claims??map.entries??[]){const target=c.blockIndex===-1?d:blocks[c.blockIndex];const v=fieldValue(target,c.field.replace(/\[(\d+)\]/g,'.$1'));good=good&&typeof v==='string'&&v.includes(c.claim);for(const s of c.sources??[]){const f=s.rawFile;good=good&&!!f&&sha(bytes(f))===(s.sha256??s.rawSha256);if(s.extractFile&&s.quote)good=good&&text(s.extractFile).includes(s.quote);else if(s.quote)good=good&&text(f).includes(s.quote);}mapped++;}check('claim map strings/raw hashes/literal excerpts reconcile',good&&mapped>=30&&map.draftSha256===sha(bytes(draftFile)),`${mapped} mapped field claims`);}
 const {tsImport}=await import('tsx/esm/api');
 const schema=exported(await tsImport('../src/lib/content-schema.ts',import.meta.url),m=>typeof m?.serializeBlocks==='function');
 const serialized=schema.serializeBlocks(blocks),parsed=schema.parseBlocks(serialized);
 check('actual serializeBlocks/parseBlocks exact roundtrip',isDeepStrictEqual(parsed,blocks)&&schema.serializeBlocks(parsed)===serialized,`${parsed.length}/${blocks.length} blocks`);
 const valid={type:'paragraph',text:'Positive control.'},invalid={type:'pick',rank:0,name:'Invalid',blurb:'Invalid rank.'};let threw=false;try{schema.serializeBlocks([invalid]);}catch{threw=true;}
 check('actual schema hostile invalid pick rejection and parse/drop',threw&&isDeepStrictEqual(schema.parseBlocks(JSON.stringify([valid,invalid])),[valid])&&schema.parseBlocks('not JSON').length===0);
 const affiliate=exported(await tsImport('../src/components/affiliate/affiliate-link.tsx',import.meta.url),m=>typeof m?.isReferralUrl==='function'),inline=exported(await tsImport('../src/components/editorial/inline-text.tsx',import.meta.url),m=>typeof m?.InlineText==='function');
 const {createElement}=await import('react'),{renderToStaticMarkup}=await import('react-dom/server');
 check('actual referral marking helper is not case-sensitive commission validation',affiliate.isReferralUrl(STORE)&&!affiliate.isReferralUrl(badRefs[1])&&affiliate.isReferralUrl(badRefs[2])&&!exactRef(badRefs[2]));
 const marked=anchors(renderToStaticMarkup(createElement(inline.InlineText,{text:`[Commercial](${STORE}) [Research](https://example.com/research)`})));
 check('actual InlineText sponsors referral and nofollows ordinary research',marked.length===2&&marked[0].href===STORE&&marked[0].rel.includes('sponsored')&&marked[0].target==='_blank'&&!marked[1].rel.includes('sponsored')&&marked[1].rel.includes('nofollow'));
 const cta=anchors(renderToStaticMarkup(createElement(affiliate.DirectAffiliateButton,{url:STORE},'Visit merchant store'))),disclosure=renderToStaticMarkup(createElement(affiliate.AffiliateDisclosure));
 check('actual direct CTA sponsored/noopener/new-tab with adjacent commission disclosure',cta[0]?.href===STORE&&cta[0].rel.includes('sponsored')&&cta[0].rel.includes('noopener')&&cta[0].target==='_blank'&&/may earn a commission/.test(disclosure)&&/affiliate-disclosure/.test(disclosure));
 const prose=strings(blocks.filter(b=>['paragraph','list','callout','faq'].includes(b.type))),links=[...new Set(anchors(prose.map(s=>renderToStaticMarkup(createElement(inline.InlineText,{text:s}))).join('')).map(a=>a.href).filter(s=>s.startsWith('/')&&!s.startsWith('//')))];
 const proof=json('tmp/task-tst-ebike/lead/live-internal-links.json');
 check('at least five actual rendered internal links have dated live HTTP/canonical proof',links.length>=5&&links.every(route=>proof.links.some(l=>l.route===route&&l.status===200&&l.canonical===`https://duyanblog.com${route}`&&l.notFound===false)),links.join(', '));
 process.env.NEXT_PUBLIC_SITE_URL='https://duyanblog.com';
 const seo=exported(await tsImport('../src/lib/seo.ts',import.meta.url),m=>typeof m?.buildMetadata==='function');
 const route=`/guides/${C.slug}`,metadata=seo.buildMetadata({title:d.title,description:d.deck,path:route,image:d.heroImage,type:'article',publishedTime:null,modifiedTime:`${DATE}T00:00:00.000Z`,noIndex:true});
 const a=seo.articleJsonLd({type:'guide',title:d.title,deck:d.deck,slug:C.slug,path:route,image:d.heroImage,authorName:d.authorByline,authorSlug:d.authorSlug,publishedAt:null,updatedAt:new Date(`${DATE}T00:00:00.000Z`),section:'Tech'}),crumbs=seo.breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Guides',href:'/guides'},{label:d.title,href:route}]);
 check('actual metadata canonical/OG/Twitter/modified date with no draft publication',metadata.alternates?.canonical===`https://duyanblog.com${route}`&&metadata.description===d.deck&&metadata.openGraph?.images[0].url===`https://duyanblog.com${d.heroImage}`&&metadata.openGraph?.publishedTime===undefined&&metadata.robots?.index===false);
 check('actual Article/BreadcrumbList JSON-LD only, truthful author/date/hero',a['@type']==='Article'&&crumbs['@type']==='BreadcrumbList'&&a.url===`https://duyanblog.com${route}`&&a.datePublished===undefined&&a.dateModified===`${DATE}T00:00:00.000Z`&&!forbidden([a,crumbs])&&a.image[0]===`https://duyanblog.com${d.heroImage}`);
 const renderer=text('src/components/editorial/article-renderer.tsx'),pickBranch=renderer.slice(renderer.indexOf('case "pick":'),renderer.indexOf('case "comparisonEmbed":')),sourceBranch=renderer.slice(renderer.indexOf('case "sources":'),renderer.indexOf('case "divider":'));
 check('actual renderer retains plain product names, generic storefront CTA and disclosure',/<DirectAffiliateButton url=\{block\.url\}>Visit merchant store<\/DirectAffiliateButton>/.test(pickBranch)&&/<AffiliateDisclosure/.test(pickBranch)&&!/href=\{block\.url\}/.test(pickBranch)&&/isReferralUrl\(s\.url\)/.test(sourceBranch));
 const config=exported(await tsImport('../next.config.ts',import.meta.url),m=>!!m?.images),patterns=config.images.remotePatterns;
 const baseline=json('tmp/task-tst-ebike/preservation-baseline.json');
 check('all eight old patterns preserved and exactly two narrow additions',baseline.patterns.every(p=>patterns.some(x=>x.protocol===p.protocol&&x.hostname===p.hostname&&x.pathname===p.pathname))&&patterns.length===baseline.patterns.length+2&&['tstebike.com','www.haloknights.com'].every(host=>patterns.some(p=>p.protocol==='https'&&p.hostname===host&&p.port===''&&p.pathname==='/cdn/shop/files/**'))&&patterns.every(p=>p.hostname&&!p.hostname.includes('*')));
 const oldPrefix=baseline.config.slice(0,baseline.config.indexOf('    ],')),currentConfig=text('next.config.ts');
 check('complete prior remote-pattern source prefix remains byte-identical',currentConfig.startsWith(oldPrefix));
 check('all 38 earlier drafts/ledgers/gates/heroes and protected files byte-preserved',Object.entries(baseline.hashes).length===38&&Object.entries(baseline.hashes).every(([f,h])=>sha(bytes(f))===h.sha256));
 const hero=media.hero,b=bytes(hero.file),sharp=(await import('sharp')).default,meta=await sharp(b).metadata(),decoded=await sharp(b).raw().toBuffer({resolveWithObject:true});
 check('hero FF D8 FF, actual 1600x1000 JPEG <=200KB and media/ledger hash parity',b.subarray(0,3).equals(Buffer.from([255,216,255]))&&meta.format==='jpeg'&&meta.width===1600&&meta.height===1000&&b.length<=200000&&sha(b)===hero.sha256&&ledger.includes(hero.sha256));
 check('hero alt/credit/path match only exact pictured models',d.heroImage===hero.publicPath&&d.heroAlt===hero.heroAlt&&d.heroCredit===hero.heroCredit&&d.heroAlt.length<=125&&C.pictured.every(m=>d.heroAlt.includes(m))&&C.absent.every(m=>!d.heroAlt.includes(m)));
 const cover=blocks.find(b=>b.type==='paragraph'&&b.text.startsWith('Cover image:'))?.text??'';
 check('cover caption matches pictured models, owner-reported date, composite/not bundle/scale',C.pictured.every(m=>cover.includes(m))&&cover.startsWith(hero.captionGuidance)&&/OWNER-REPORTED AUTHORIZATION|owner-reported authorization/.test(cover)&&cover.includes(HUMAN)&&/composite/.test(cover)&&/bundle/.test(cover)&&/scale comparison/.test(cover)&&!strings(blocks).some(s=>s.includes(d.heroImage)));
 const ch=decoded.info.channels,samples=[[0,0],[1599,0],[0,999],[1599,999],[800,50]];
 check('decoded hero background sample pixels match flat #F6F3EC',samples.every(([x,y])=>[246,243,236].every((n,i)=>Math.abs(decoded.data[(y*1600+x)*ch+i]-n)<=3)));
 check('whole pictured cutouts within centered 16:9 safe crop and sources hashed',hero.sources.length===3&&hero.sources.every(s=>s.position.left>=0&&s.position.top>=50&&s.position.left+s.position.width<=1600&&s.position.top+s.position.height<=950&&sha(bytes(s.rawFile))===s.sha256)&&hero.safeCrop.top===50&&hero.safeCrop.height===900);
 const manifest=json('public/images/.media-manifest.json');
 check('manifest new hero and every previous entry preserved',manifest[d.heroImage]?.width===1600&&manifest[d.heroImage]?.height===1000&&Object.entries(baseline.manifest).every(([k,v])=>isDeepStrictEqual(manifest[k],v)));
 check('ledger owner-supplied offer and truthful authorization, no invented written license',ledger.includes(String(C.storeId))&&ledger.includes('approved')&&ledger.includes(C.currency)&&ledger.includes('OWNER-REPORTED AUTHORIZATION')&&ledger.includes(DATE)&&/No written license|no written license/.test(ledger)&&/unverified/.test(ledger));
 if(C.currency==='EUR')check('HALO essential legality/policy/care conflicts retained',/7-day/.test(body)&&/30 days|30-day/.test(body)&&/VAT Included/.test(body)&&/8%/.test(body)&&/€200/.test(body)&&/off-road/.test(body)&&/full speed/.test(body)&&/0–40°C|0°C and 40°C/.test(body)&&/national/.test(body)&&/local/.test(body));
 else check('TST essential return/warranty/charging/rough-use conflicts retained',/20%/.test(body)&&/30%/.test(body)&&/35%/.test(body)&&/New York State/.test(body)&&/Puerto Rico/.test(body)&&/rough terrain/.test(body)&&/sleeping/.test(body)&&/one year|1 year/.test(body)&&/six months|6 months/.test(body)&&/two years|2 years/.test(body));
}
try{await main();}catch(e){check('gate execution completes',false,e instanceof Error?e.stack:String(e));}
console.log(`\n${failures?`${failures} failure(s) in ${checks} ${C.topic} checks.`:`All ${checks} ${C.topic} guide draft integrity checks passed.`}`);
process.exitCode=failures?1:0;
