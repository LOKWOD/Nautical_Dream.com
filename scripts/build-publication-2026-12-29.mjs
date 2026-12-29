import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-29.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-29';
const edition='December 29, 2026';
const pubDate='Tue, 29 Dec 2026 16:54:00 GMT';
const base='https://nauticaldream.com/';
const read=f=>readFileSync(f,'utf8');
const update=(f,fn)=>writeFileSync(f,fn(read(f)));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(p,label)=>`<a href="${p.slug}">${esc(label||p.title)}</a>`;
const cardKey=p=>p.hero.key.replace(/-hero$/,'-card');
const cardImage=(p,lazy='')=>`<img src="assets/editorial/${cardKey(p)}.webp" alt="${esc(p.card.alt)}" width="1200" height="900" decoding="async"${lazy}>`;
const note='<p class="disclosure">';

for(const p of pages) {
  const alt=esc(p.hero.alt);
  let html=renderPage(p).replace('<meta property="og:image:width"',`<meta property="og:image:alt" content="${alt}"><meta name="twitter:image:alt" content="${alt}"><meta property="og:image:width"`);
  html=html.replace('<p class="lede">',`${note}${esc(p.hero.caption)} <a href="image-credits.html">Image source record</a>.</p><p class="lede">`);
  html=html.replace('<h2>Plan with current information</h2>','<h2>Primary sources</h2>').replace(/<p>Schedules, rules, prices and operating seasons change\. Confirm the details that affect your trip directly with the primary sources below:<\/p>/,'<p>Use these references to check the facts and confirm details that affect your plans.</p>');
  writeFileSync(p.slug,html.replace(/[ \t]+$/gm,''));
  update(p.backHref,h=>{
    const marker=p.backHref==='destinations.html'?'<div class="all-grid ny-grid">':'<div class="grid">';
    if(!h.includes(marker))throw Error('Hub marker '+p.backHref);
    if(h.includes(p.slug))return h.replace(/<img\b[^>]*>/g, tag=>tag.includes(`src="assets/editorial/${cardKey(p)}.webp"`)?tag.replace(/alt="[^"]*"/,`alt="${esc(p.card.alt)}"`):tag);
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 29 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['boat-plastic-windshield-cleaner-acrylic-polycarbonate-fit-guide.html','plastic windshield care'],
 ['waterbury-reservoir-boat-in-campsites-family-planning-guide.html','Waterbury boat-in camping'],
 ['new-york-suspected-aquatic-invasive-plant-photo-report-guide.html','New York lake plant reporting'],
 ['boat-step-traction-tape-barefoot-abrasive-fit-guide.html','boat-step traction tape'],
 ['presque-isle-state-park-lagoon-launch-family-paddle-guide.html','Presque Isle lagoon paddle'],
 ['boat-rental-total-cost-quote-comparison-before-paying.html','boat rental quote worksheet']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Fit the carrier. Check the ramp. Read the ice chart.</h2></div><p>Three guides for getting a kayak there, verifying a Colorado launch and reading a winter map from shore.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
update('index.html',h=>{
  const module=/<section class="gear" aria-labelledby="latest-guides">[\s\S]*?<\/section>\s*(?=<section class="section" data-recent-library=)/;
  if(!module.test(h))throw Error('Homepage edition marker');
  return h.replace(module,home).replace(/data-recent-library="[^"]+"/,`data-recent-library="${date}"`);
});
update('feed.xml',h=>{
  h=h.replace(/<lastBuildDate>[^<]*<\/lastBuildDate>/,`<lastBuildDate>${pubDate}</lastBuildDate>`);
  const entries=pages.filter(p=>!h.includes(p.slug)).map(p=>`<item><title>${esc(p.title)}</title><link>${base+p.slug}</link><guid isPermaLink="true">${base+p.slug}</guid><pubDate>${pubDate}</pubDate><description>${esc(p.description)}</description></item>`).join('');
  return h.replace('<item>',entries+'<item>');
});
update('sitemap.xml',h=>{
  for(const p of pages)if(!h.includes(p.slug))h=h.replace('</urlset>',`  <url><loc>${base+p.slug}</loc><lastmod>${date}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>`);
  for(const slug of ['',...pages.map(p=>p.backHref),'image-credits.html'])h=h.replace(new RegExp(`(<loc>${(base+slug).replaceAll('.','\\.')}<\\/loc>\\s*<lastmod>)[^<]+`),(_,prefix)=>prefix+date);
  return h;
});
update('llms.txt',h=>h.trimEnd()+pages.filter(p=>!h.includes(p.slug)).map(p=>`\n- [${p.title}](${base+p.slug}): ${p.description}`).join('')+'\n');
update('content/editorial-catalog.mjs',h=>{
  for(const [i,cat] of ['guides','destinations','journal'].entries()){
    const p=pages[i], marker=cat+': [';
    if(!h.includes(marker))throw Error('Catalog marker '+cat);
    if(!h.includes(p.slug))h=h.replace(marker,`${marker}\n    [${JSON.stringify(p.slug)}, ${JSON.stringify(p.title)}],`);
  } return h;
});
export const reciprocals=[
 ['kayak-canoe-cart-hull-fit-wheel-terrain-buying-guide.html',0,'A cart solves the carry from the car to the water; solve the roof fit and lift separately.'],
 ['bowman-lake-state-park-cartop-paddle-family-guide.html',0,'If you are bringing a kayak on the roof, verify boat, vehicle and crossbar compatibility before loading.'],
 ['reservoir-water-level-boat-ramp-launch-recovery-guide.html',1,'Dillon Reservoir is an example of why you need the exact facility notice and date before towing.'],
 ['clean-drain-dry-trailerable-boat-transfer-plan.html',1,'For a Colorado example of checking launch and inspection schedules separately, look at the Dillon Reservoir decision table.'],
 ['great-lakes-cold-water.html',2,'Read a concentration chart as an area analysis, not an assessment of ice strength at a launch.'],
 ['great-lakes-weather-planning.html',2,'Ice concentration and thickness products answer different questions. Practice reading the legend on shore.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#f3be78','#8edac4','#99c9ff'];
const diagram=[
 '<g stroke-width="10"><path d="M98 224q112-110 319 0q-207 110-319 0z"/><ellipse cx="244" cy="224" rx="39" ry="26"/><rect x="476" y="117" width="185" height="209" rx="19"/><path d="M511 168h116m-116 50h116m-116 51h84"/></g>',
 '<g stroke-width="9"><path d="M67 176h132l216 146H70zM278 358q50-18 100 0t100 0t100 0t100 0" opacity=".85"/><path d="M534 271v66m110-66v66"/><rect x="502" y="126" width="171" height="145" rx="12"/><path d="M533 174h110m-110 42h72"/></g>',
 '<g stroke-width="8"><rect x="107" y="92" width="321" height="226" rx="9"/><path d="M107 166h321m-321 78h321M212 92v226M320 92v226"/><path d="M116 102h87v54h-87zm105 73h90v60h-90zm108 78h90v55h-90z" fill="#99c9ff" opacity=".74"/><rect x="511" y="122" width="153" height="160" rx="14"/><path d="M511 154h53m-53 31h31m-31 30h53m-53 32h31"/></g>'
];
const art=(p,i,isCard)=>{
  const w=isCard?1200:1600,c=colors[i],x=isCard?230:790,y=isCard?[195,170,210][i]:230;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="900" viewBox="0 0 ${w} 900"><title>${esc(isCard?p.card.alt:p.hero.alt)}</title><defs><linearGradient id="bg"><stop stop-color="#061824"/><stop offset="1" stop-color="#18445a"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#bg)"/><path d="M0 690 Q ${w*.25} 630 ${w*.5} 695 T ${w} 680 V900 H0Z" fill="#0d2f3e"/><path d="M0 735 Q ${w*.25} 675 ${w*.5} 740 T ${w} 722" fill="none" stroke="${c}" opacity=".28" stroke-width="4"/><g transform="translate(${x} ${y})" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round">${diagram[i]}</g>${isCard?`<text x="600" y="630" text-anchor="middle" fill="white" font-family="sans-serif" font-size="58" font-weight="700">${esc(p.card.graphic)}</text><text x="600" y="685" text-anchor="middle" fill="${c}" font-family="sans-serif" font-size="29">${esc(p.card.sub)}</text>`:''}</svg>`;
};
const dir=`assets/editorial/source-${date}`;
mkdirSync(dir,{recursive:true});
const credits=JSON.parse(read('assets/editorial/attribution.json'));
for(const [i,p] of pages.entries())for(const isCard of [false,true]){
  const key=isCard?cardKey(p):p.hero.key, svg=`${dir}/${key}.svg`, png=`${dir}/${key}.png`, webp=`assets/editorial/${key}.webp`;
  const content=art(p,i,isCard);
  if(!existsSync(svg)||read(svg)!==content||!existsSync(webp)){
    writeFileSync(svg,content);
    execFileSync('inkscape',[svg,'--export-type=png',`--export-filename=${png}`],{stdio:'pipe'});
    execFileSync('magick',[png,'-quality','88',webp]);
    unlinkSync(png);
  }
  credits[key]={localPath:webp,title:isCard?p.card.title:p.title,creator:'Nautical Dream Editorial Desk',license:'Original editorial illustration',licenseUrl:'',sourceLabel:'Original SVG illustration',sourceUrl:base+'editorial-policy.html',originalUrl:'',query:isCard?p.card.alt:p.hero.caption,width:isCard?1200:1600,height:900};
}
writeFileSync('assets/editorial/attribution.json',JSON.stringify(credits,null,2)+'\n');
const report=(path,body)=>{if(!existsSync(path))writeFileSync(path,body);};
const sc='The December 23 report covered November 23–December 20. The homepage had 12 impressions, zero clicks and average position 5; used as a discovery-path signal only, not a page-selection or rewrite trigger. Ignored the 2- and 4-impression branded variants and single-impression hub rows. The report’s August sitemap snapshot is not evidence of current index counts; strengthened direct homepage, hub, sitemap and reciprocal discovery paths. No Data-led page.';
const authority='Added a kayak roof-fit worksheet, a launch verification matrix for drought-affected Dillon Reservoir, and a Great Lakes ice product comparison exercise. Six reciprocal links strengthen cartop transport, reservoir access and winter map literacy. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One qualified opportunity: Town of Frisco, Frisco Bay Marina (contact route on the town launch update at https://www.townoffrisco.com/things-to-do/frisco-bay-marina/boat-slips-moorings-storage/getting-your-boat-in-the-water/). Asset: trailer launch verification matrix. Ask whether it directs first-time visitors to the right status notice and retrieval questions. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 622 HTML pages and 806 credited assets; titles, slugs, subjects, angles, intents, products, destinations and image associations; prior 14 days. The roof carrier brief differs from shore carts, Dillon is a status and inspection plan for a distinct reservoir, and ice-chart interpretation is not a chart-zoom passage or cold-water response guide.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Dillon Reservoir dated launch verification matrix'},null,2)+'\n');
console.log('Built three December 29 sources, six editorial assets and publication surfaces.');
