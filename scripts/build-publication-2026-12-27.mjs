import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-27.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-27';
const edition='December 27, 2026';
const pubDate='Sun, 27 Dec 2026 16:53:00 GMT';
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
    if(p.backHref==='destinations.html')h=h.replace(/>(?:New York|Northeast and Great Lakes) favorites<\/div>/, '>Regional boating favorites</div>');
    if(h.includes(p.slug))return h;
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 27 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['boat-trailer-tongue-weight-scale-buying-guide.html','trailer tongue-weight scales'],
 ['soo-locks-family-lockage-viewing-guide.html','Soo Locks from shore'],
 ['lake-clarity-secchi-disk-family-observation-log.html','family lake-clarity log'],
 ['marine-canvas-zipper-slider-molded-coil-fit-guide.html','marine canvas zipper fit'],
 ['corkers-creek-shad-landing-family-paddle-loop-guide.html','Corkers Creek paddle plan'],
 ['nautical-chart-zoom-source-scale-tabletop-exercise.html','chart zoom exercise']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Fit a tread. Paddle a lagoon. Compare the real cost.</h2></div><p>Three guides for a small deck upgrade, a family paddle and a better-informed rental booking.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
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
 ['boat-deck-flooring-eva-woven-vinyl-carpet-guide.html',0,'If the rest of the deck is sound, compare localized treads before replacing a whole floor.'],
 ['boat-passenger-seating-boarding-movement-guide.html',0,'A sound, localized step with a traction problem needs a tread matched to both footwear and substrate.'],
 ['great-lakes-first-trip.html',1,'At Presque Isle, an interior lagoon outing is a distinct alternative to going out on the bay or open lake.'],
 ['family-boating-weather-plan.html',1,'On Pennsylvania’s Presque Isle, pair the weather decision with a planned turnaround and a shore fallback.'],
 ['family-rental-boat-check-in-handover-guide.html',2,'Before arrival, compare quotes on equal terms and record expected spend, the hold and cancellation exposure separately.'],
 ['choosing-weekend-boating-destination.html',2,'For a rental weekend, compare two written quotes before counting an attractive listing as the cheaper trip.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#f3be78','#8edac4','#99c9ff'];
const diagram=[
 '<g stroke-width="8"><rect x="66" y="113" width="268" height="200" rx="30"/><path d="M104 144h190m-190 34h190m-190 35h190m-190 34h190m-190 35h190"/><rect x="410" y="113" width="268" height="200" rx="30"/><path d="M455 160h1m43 0h1m43 0h1m43 0h1m43 0h1M477 194h1m43 0h1m43 0h1m43 0h1M455 227h1m43 0h1m43 0h1m43 0h1m43 0h1M477 260h1m43 0h1m43 0h1m43 0h1" stroke-width="15"/></g>',
 '<g stroke-width="11"><path d="M127 307q50-22 100 0t100 0t100 0t100 0t100 0M124 361q50-22 100 0t100 0t100 0t100 0t100 0M151 415q45-18 90 0t90 0t90 0t90 0t90 0" opacity=".65"/><path d="m236 243 264-155m-246 147-20-22-50 20q-26 16-8 37t39 5l36-32m229-143 42 12 55-23q23-15 7-35t-39-8l-52 30z"/><path d="M108 111h150l-29-28m29 28-29 28M650 187H501l29-28m-29 28 29 28"/></g>',
 '<g stroke-width="9"><rect x="147" y="84" width="165" height="187" rx="16"/><path d="M177 133h105m-105 39h105m-105 39h68"/><rect x="397" y="84" width="165" height="187" rx="16"/><path d="M427 133h105m-105 39h105m-105 39h68"/><rect x="130" y="322" width="115" height="65" rx="14"/><rect x="297" y="322" width="115" height="65" rx="14"/><rect x="464" y="322" width="115" height="65" rx="14"/></g>'
];
const art=(p,i,isCard)=>{
  const w=isCard?1200:1600,c=colors[i],x=isCard?230:790,y=isCard?[230,135,163][i]:230;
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
const authority='Added a localized-tread selection matrix, a short lagoon turnaround plan, a rental quote worksheet, and six reciprocal links connecting deck access, family paddling and rental planning. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One qualified opportunity: Presque Isle State Park office, 814-833-7424 or presqueislesp@pa.gov via https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/presque-isle-state-park. Asset: family lagoon turnaround worksheet. Ask whether it points families to the best official map and current access information. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 616 HTML pages, 794 credited assets; titles, slugs, subjects, intents, product categories, places and image associations; prior 14 days. The tread guide is for a single localized step, not deck resurfacing. Presque Isle is a lagoon-launch plan for a new destination. The quote worksheet evaluates spend and risk before booking, unlike the existing rental handover guide.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Two-quote rental worksheet separating spend, holds and cancellation exposure'},null,2)+'\n');
console.log('Built three December 27 sources, six editorial assets and publication surfaces.');
