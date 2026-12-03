import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {publication20261203 as pages} from '../content/publication-2026-12-03.mjs';
const read=f=>readFileSync(f,'utf8'),errors=[],bad=s=>errors.push(s);
const keys=['trailer-hand-winch-fit-hero','trailer-hand-winch-fit-card','lake-wallenpaupack-mangan-cove-hero','lake-wallenpaupack-mangan-cove-card','family-diabetes-boat-day-plan-hero','family-diabetes-boat-day-plan-card'];
const hubs=['gear.html','destinations.html','journal.html'];
const pairs=[['boat-trailer-winch-strap-guide.html',0],['boat-trailer-safety-checklist.html',0],['raystown-lake-seven-points-family-boat-launch-guide.html',1],['reservoir-water-level-boat-ramp-launch-recovery-guide.html',1],['boat-medication-heat-water-storage-guide.html',2],['family-boating.html',2]];
if(pages.length!==3||new Set(pages.map(p=>p.slug)).size!==3)bad('exactly three unique source pages required');
const config=JSON.parse(read('affiliate-config.json'));
for(const [i,p] of pages.entries()){
 if(!existsSync(p.slug)){bad('missing '+p.slug);continue;}
 const h=read(p.slug),a=h.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]||'';
 const words=a.replace(/<[^>]*>/g,' ').split(/\s+/).filter(Boolean).length;
 if(words<1300)bad('thin '+p.slug+' '+words);
 for(const s of [p.title,p.hero.caption,'https://nauticaldream.com/'+p.slug,'"datePublished":"2026-12-03"','"dateModified":"2026-12-03"','BreadcrumbList','FAQPage','data-cf-beacon','data-site="nautical-dream"','property="og:image:alt"','name="twitter:image:alt"'])if(!h.includes(s))bad(p.slug+' missing '+s);
 const expectedAlt=p.hero.alt.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
 if(!h.includes(`role="img" aria-label="${expectedAlt}"`))bad('hero accessibility '+p.slug);
 if(/"@type":"(?:Product|Review)"/.test(h))bad('fake commercial schema '+p.slug);
 const links=[...a.matchAll(/href="(?!https?:|mailto:|#)([^"#]+\.html)/g)].map(m=>m[1]);
 if(new Set(links).size<9)bad('weak internal cluster '+p.slug+' '+new Set(links).size);
 for(const l of links)if(!existsSync(l))bad('internal 404 '+p.slug+' -> '+l);
 const paid=[...h.matchAll(/<a\b([^>]*data-commercial-link="true"[^>]*)>([\s\S]*?)<\/a>/g)];
 if(paid.length!==(i===0?3:0))bad('paid count '+p.slug+' '+paid.length);
 for(const m of paid){for(const s of ['sponsored','nofollow','noopener','data-affiliate-product=','data-affiliate-active="true"'])if(!m[1].includes(s))bad('paid protection '+s);if(!m[1].includes('tag='+config.amazon.associateTag))bad('unapproved affiliate tag');if(/<img/.test(m[2]))bad('product image not allowed');}
 if(paid.length&&!h.includes('As an Amazon Associate'))bad('missing visible affiliate disclosure');
 for(const f of ['sitemap.xml','feed.xml','llms.txt','content/editorial-catalog.mjs',hubs[i]])if(!read(f).includes(p.slug))bad('discovery '+f+' -> '+p.slug);
}
const manifest=JSON.parse(read('assets/editorial/attribution.json')),seen=new Map();
for(const [k,v] of Object.entries(manifest)){if(!v.localPath||!existsSync(v.localPath))continue;const hash=createHash('sha256').update(readFileSync(v.localPath)).digest('hex');seen.set(hash,[...(seen.get(hash)||[]),k]);}
for(const key of keys){const v=manifest[key];if(!v||!existsSync(v.localPath)){bad('missing asset '+key);continue;}if(!v.license||!v.sourceUrl||!v.query||v.width!==(key.endsWith('-hero')?1600:1200)||v.height!==900)bad('asset record '+key);const hash=createHash('sha256').update(readFileSync(v.localPath)).digest('hex');if(seen.get(hash)?.length!==1)bad('reused asset '+key);if(!read('image-credits.html').includes(v.title))bad('credit page missing '+key);}
for(const [f,i] of pairs)if(!read(f).includes(pages[i].slug))bad('missing reciprocal '+f);
for(const f of ['reports/search-console-editorial-log.md','reports/authority-opportunities.md'])if(!read(f).includes('## 2026-12-03'))bad('missing daily record '+f);
for(const f of ['reports/editorial-decision-2026-12-03.md','reports/image-qa-2026-12-03.md','reports/inventory-2026-12-03.json'])if(!existsSync(f))bad('missing publication record '+f);
const inventory=existsSync('reports/inventory-2026-12-03.json')?JSON.parse(read('reports/inventory-2026-12-03.json')):{newPages:[],previousFourteenDays:[]};
if(inventory.newPages.length!==3||inventory.previousFourteenDays.length<42)bad('inventory/recent-window gap');
const files=readdirSync('.').filter(f=>f.endsWith('.html')),titles=new Set(),canon=new Set();
for(const f of files){const h=read(f),t=h.match(/<title>([^<]*)<\/title>/)?.[1],c=h.match(/rel="canonical" href="([^"]+)"/)?.[1];if(!t||!c)bad('metadata gap '+f);if(titles.has(t))bad('duplicate title '+t);titles.add(t);if(canon.has(c))bad('duplicate canonical '+c);canon.add(c);for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))try{JSON.parse(m[1]);}catch{bad('invalid schema '+f);}}
const report=JSON.parse(read('assets/affiliate-link-report.json'));
if(report.totals.activeAffiliateLinks<535)bad('affiliate total regressed '+report.totals.activeAffiliateLinks);
if(report.totals.activeAffiliateLinks!==report.totals.commercialLinks)bad('inactive commercial link');
if(files.length<547)bad('HTML total regressed '+files.length);
if(errors.length){console.error(errors.map(e=>'FAIL '+e).join('\n'));process.exit(1);}
console.log('PASS December 3: 3 distinct long-form pages, 6 unique editorial images, 0 product images, 3 protected paid links / '+report.totals.activeAffiliateLinks+' sitewide, full discovery and 6 reciprocal links.');
