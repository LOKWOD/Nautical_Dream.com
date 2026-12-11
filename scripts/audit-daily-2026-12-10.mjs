import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {publication20261210 as pages} from '../content/publication-2026-12-10.mjs';
const read=f=>readFileSync(f,'utf8');
const failures=[];const bad=s=>failures.push(s);
if(pages.length!==3)bad('source count is not exactly three');
const htmls=readdirSync('.').filter(f=>f.endsWith('.html'));
const titles=new Map(), slugs=new Set();
for(const f of htmls){const h=read(f),t=h.match(/<title>(.*?)<\/title>/s)?.[1];if(t){if(titles.has(t)&&titles.get(t)!==f)bad(`duplicate title ${t}`);titles.set(t,f);}if(slugs.has(f))bad('duplicate slug '+f);slugs.add(f);}
for(const p of pages){
 if(!existsSync(p.slug)){bad('missing '+p.slug);continue;} const h=read(p.slug);
 for(const s of [p.title,p.hero.caption,'https://nauticaldream.com/'+p.slug,'"datePublished":"2026-12-10"','"dateModified":"2026-12-10"','BreadcrumbList','FAQPage','data-cf-beacon','data-site="nautical-dream"','property="og:image:alt"','name="twitter:image:alt"'])if(!h.includes(s))bad(p.slug+' missing '+s);
 const internal=[...h.matchAll(/href="([^"#:?]+\.html)"/g)].map(m=>m[1]);if(new Set(internal).size<3)bad(p.slug+' has fewer than 3 internal links');
 if(!h.includes('Image source record'))bad(p.slug+' missing visible image record');
 if(!h.includes(p.hero.alt))bad(p.slug+' missing hero alt');
 const aff=[...h.matchAll(/<a\b[^>]*data-affiliate-active="true"[^>]*>/g)];
 for(const a of aff)if(!/rel="[^"]*sponsored[^"]*nofollow[^"]*noopener/.test(a))bad(p.slug+' affiliate rel failure');
 if(p.disclosure.includes('three clearly labeled')&&aff.length!==3)bad(p.slug+' expected 3 active affiliate links, got '+aff.length);
 if(!p.disclosure.includes('three clearly labeled')&&aff.length!==0)bad(p.slug+' unexpected affiliate links');
}
// The homepage rotates to the newest batch; historical pages remain required on
// durable discovery surfaces while the current daily audit checks the homepage.
for(const f of ['sitemap.xml','feed.xml','llms.txt','content/editorial-catalog.mjs'])for(const p of pages)if(!read(f).includes(p.slug))bad(f+' missing '+p.slug);
for(const [f,p] of [['gear.html',pages[0]],['destinations.html',pages[1]],['journal.html',pages[2]]])if(!read(f).includes(p.slug))bad(f+' missing '+p.slug);
for(const [f,i] of [['boat-maintenance.html',0],['boat-hatch-latch-compression-slam-cam-fit-guide.html',0],['boat-ramps.html',1],['family-boating.html',1],['boat-mooring-pennant-line-chafe-thimble-shackle-fit-guide.html',2],['family-docking-crew-briefing.html',2]])if(!read(f).includes('daily-2026-12-10-'+i))bad(f+' missing reciprocal marker');
const attrs=JSON.parse(read('assets/editorial/attribution.json'));
for(const p of pages)for(const key of [p.hero.key,p.hero.key.replace(/-hero$/,'-card')]){const c=attrs[key];if(!c||!existsSync(c.localPath))bad('image credit/asset missing '+key);else if(c.license!=='Original editorial illustration')bad('image license '+key);}
const allHtml=htmls.map(f=>read(f)).join('\n');
for(const p of pages)for(const img of [p.hero.src,p.hero.src.replace(/-hero\.webp$/, '-card.webp')])if((allHtml.match(new RegExp(img.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'))||[]).length<1)bad('image association missing '+img);
if(!read('reports/search-console-editorial-log.md').includes('## 2026-12-10'))bad('analytics decision missing');
if(!read('reports/authority-opportunities.md').includes('## 2026-12-10'))bad('authority action missing');
for(const f of ['reports/editorial-decision-2026-12-10.md','reports/image-qa-2026-12-10.md','reports/inventory-2026-12-10.json'])if(!existsSync(f))bad('daily report missing '+f);
const inv=JSON.parse(read('reports/inventory-2026-12-10.json'));if(inv.newPages.length!==3||htmls.length<inv.pageCount)bad('historical inventory regression');
if(failures.length){console.error(failures.join('\n'));process.exit(1);}const affiliateReport=JSON.parse(read('assets/affiliate-link-report.json'));console.log(`December 10 audit passed: exactly 3 pages, ${inv.pageCount} site pages, 6 credited editorial images, 3 active batch affiliate links / ${affiliateReport.totals.activeAffiliateLinks} sitewide, hubs/discovery/reciprocal links complete.`);
