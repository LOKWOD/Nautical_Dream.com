import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {publication20261204 as pages} from '../content/publication-2026-12-04.mjs';
const read=f=>readFileSync(f,'utf8'),errors=[],bad=s=>errors.push(s);
const keys=['anchor-bow-roller-fit-hero','anchor-bow-roller-fit-card','lake-hopatcong-state-park-hero','lake-hopatcong-state-park-card','boat-key-custody-plan-hero','boat-key-custody-plan-card'];
const hubs=['gear.html','destinations.html','journal.html'];
const pairs=[['choosing-boat-anchor.html',0],['boat-anchor-rode-buying-guide.html',0],['great-sacandaga-lake-family-boating.html',1],['boat-ramp-parking-planning.html',1],['boat-engine-cutoff-switch-lanyard-wireless-guide.html',2],['boat-equipment-manual-library-model-serial-revision-guide.html',2]];
if(pages.length!==3||new Set(pages.map(p=>p.slug)).size!==3)bad('exactly three unique source pages required');
const config=JSON.parse(read('affiliate-config.json'));
for(const [i,p] of pages.entries()){
 if(!existsSync(p.slug)){bad('missing '+p.slug);continue;}
 const h=read(p.slug),a=h.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]||'';
 const words=a.replace(/<[^>]*>/g,' ').split(/\s+/).filter(Boolean).length;
 if(words<1250)bad('thin '+p.slug+' '+words);
 for(const s of [p.title,p.hero.caption,'https://nauticaldream.com/'+p.slug,'"datePublished":"2026-12-04"','"dateModified":"2026-12-04"','BreadcrumbList','FAQPage','data-cf-beacon','data-site="nautical-dream"','property="og:image:alt"','name="twitter:image:alt"'])if(!h.includes(s))bad(p.slug+' missing '+s);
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
 if(i===0)for(const f of ['summary','selection','compatib','tradeoff','reject'])if(!h.toLowerCase().includes(f))bad(p.slug+' weak buyer framework '+f);
}
for(const [hub,i] of hubs.map((h,i)=>[h,i]))if(!read(hub).includes(pages[i].slug))bad('hub missing '+hub);
// The homepage is a rotating latest-guides module. Historical batches must remain on
// durable discovery surfaces, while the current-day audit owns the homepage check.
for(const p of pages)for(const f of ['sitemap.xml','feed.xml','llms.txt','content/editorial-catalog.mjs'])if(!read(f).includes(p.slug))bad(f+' missing '+p.slug);
for(const [f,i] of pairs)if(!read(f).includes(pages[i].slug))bad('reciprocal missing '+f);
const attr=JSON.parse(read('assets/editorial/attribution.json'));
for(const k of keys){const v=attr[k];if(!v||!existsSync(v.localPath))bad('asset/credit missing '+k);else if(!v.creator||!v.license||!v.sourceLabel)bad('credit incomplete '+k);}
const hashes=keys.filter(k=>attr[k]?.localPath&&existsSync(attr[k].localPath)).map(k=>createHash('sha256').update(readFileSync(attr[k].localPath)).digest('hex'));
if(new Set(hashes).size!==6)bad('duplicate new image bytes');
const allHtml=readdirSync('.').filter(f=>f.endsWith('.html'));
const titleMap=new Map(),canonicalMap=new Map();
for(const f of allHtml){const h=read(f),t=h.match(/<title>(.*?)<\/title>/s)?.[1],c=h.match(/<link rel="canonical" href="([^"]+)"/)?.[1];if(t){if(titleMap.has(t)&&titleMap.get(t)!==f)bad('duplicate title '+t);titleMap.set(t,f);}if(c){if(canonicalMap.has(c)&&canonicalMap.get(c)!==f)bad('duplicate canonical '+c);canonicalMap.set(c,f);}}
if(!read('reports/search-console-editorial-log.md').includes('## 2026-12-04'))bad('analytics decision missing');
if(!read('reports/authority-opportunities.md').includes('## 2026-12-04'))bad('authority action missing');
if(!existsSync('reports/editorial-decision-2026-12-04.md')||!existsSync('reports/image-qa-2026-12-04.md'))bad('daily reports missing');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
const sitePaid=allHtml.reduce((n,f)=>n+(read(f).match(/data-commercial-link="true"/g)||[]).length,0);
const active=allHtml.reduce((n,f)=>n+(read(f).match(/data-affiliate-active="true"/g)||[]).length,0);
console.log(`December 4 audit passed: exactly 3 long-form source pages, 6 unique credited editorial images, 0 product images, 3 protected batch earning links, ${sitePaid} commercial links/${active} active sitewide, three hubs, durable discovery surfaces, 6 reciprocal links, analytics decision and authority asset.`);
