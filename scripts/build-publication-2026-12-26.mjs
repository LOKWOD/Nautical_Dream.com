import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-26.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-26';
const edition='December 26, 2026';
const pubDate='Sat, 26 Dec 2026 16:19:00 GMT';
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
    if(h.includes(p.slug))return h;
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 26 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['marine-canvas-zipper-slider-molded-coil-fit-guide.html','marine canvas zipper fit'],
 ['corkers-creek-shad-landing-family-paddle-loop-guide.html','Corkers Creek paddle plan'],
 ['nautical-chart-zoom-source-scale-tabletop-exercise.html','chart zoom exercise'],
 ['boating-sunglasses-polarized-chartplotter-helm-fit-guide.html','sunglasses and helm visibility'],
 ['beltzville-state-park-family-boat-beach-day-plan.html','Beltzville boat and beach'],
 ['shared-boat-co-owner-booking-expense-maintenance-ledger.html','shared-boat ledger']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Weigh the rig. Watch a lockage. Read the lake.</h2></div><p>Three guides for a trailer measurement, a Great Lakes shore visit and a family lake-clarity log.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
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
 ['boat-trailering.html',0,'Keep a repeatable loaded measurement on file when the boat or gear changes.'],
 ['boat-trailer-safety-checklist.html',0,'Select a scale or a weigh facility before relying on an estimated tongue load.'],
 ['recreational-lock-transit-guide.html',1,'For a shore-only look at a lockage, plan a visit to the Soo Locks and keep it separate from vessel transit.'],
 ['great-lakes-boating.html',1,'A shore visit to the Soo Locks can make the commercial shipping connection easier to see.'],
 ['kids-family-boat-logbook-weather-wildlife-maintenance-guide.html',2,'For a repeatable water-clarity entry, record the observation conditions and whether the disk stayed visible to the bottom.'],
 ['harmful-algal-bloom-family-boating-go-no-go-guide.html',2,'A transparency reading is not a toxin test and cannot override a health advisory.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#f3be78','#8edac4','#99c9ff'];
const diagram=[
 '<g stroke-width="10"><path d="M215 57v87m-32-32 32 33 32-33"/><path d="M97 307v-52a118 118 0 0 1 236 0v52z"/><path d="M215 255l55-43m-144 43h20m139 0h20m-90-88v23"/><circle cx="215" cy="255" r="8" fill="#f3be78"/><rect x="445" y="105" width="214" height="202" rx="24"/><path d="m474 159 12 12 22-26m-34 67 12 12 22-26m-34 69 12 12 22-26m31-95h85m-85 53h85m-85 55h85"/></g>',
 '<g stroke-width="11"><path d="M38 101v199M720 101v199M38 123l83 51-83 53m682-104-83 51 83 53"/><path d="M141 207h481l-54 62H193zM436 207v-59h89v59m-97-59h104m-98-42h44v42"/><path d="M149 292q50 0 75 16t75 0 75 0 75 0 75 0 75 0"/><path d="M111 339h539m-507 0v53m113-53v53m113-53v53m113-53v53m113-53v53" opacity=".62"/></g>',
 '<g stroke-width="9"><path d="M255 47v159m-24-132h24m-24 28h24m-24 28h24m-24 28h24"/><circle cx="255" cy="275" r="70" fill="#071b25" stroke="#c7e4ff"/><path d="M255 275v-66a66 66 0 0 0-66 66zM255 275v66a66 66 0 0 0 66-66z" fill="#ecf6ff" stroke="none"/><path d="M105 177q48-16 96 0m108 0q48-16 96 0"/><rect x="480" y="111" width="164" height="220" rx="22"/><path d="M508 160h108m-108 39h108m-108 39h108m-108 39h71"/></g>'
];
const art=(p,i,isCard)=>{
  const w=isCard?1200:1600,c=colors[i],x=isCard?230:790,y=isCard&&i>0?190:230;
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
const authority='Added a copyable loaded-trailer measurement record, a Soo Locks three-clock planning table, and a repeatable Secchi log with an explicit clear-to-bottom notation. Six reciprocal links strengthen trailer measurement, Great Lakes shore planning and lake observation. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One qualified opportunity: NYSDEC Bureau of Water Assessment and Management / CSLAP, 518-402-8179 listed at https://dec.ny.gov/environmental-protection/water/water-quality/sampling-activities. Asset: Secchi observation log. Ask whether its distinction between family demonstration, clear-to-bottom and official monitoring is useful for introductory education. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 613 HTML pages, 788 credited assets; titles, slugs, topics, intents, products, places and imagery; prior 14 days. Trailer scale fit is distinct from tire, winch and coupling coverage. Soo Locks is a public shore observation plan, not another launch or canal transit guide. Secchi depth is a repeatability and interpretation lesson, not a health test or equipment guide.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Family Secchi observation log with clear-to-bottom distinction'},null,2)+'\n');
console.log('Built three December 26 sources, six editorial assets and publication surfaces.');
