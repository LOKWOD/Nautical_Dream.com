import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-28.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-28';
const edition='December 28, 2026';
const pubDate='Mon, 28 Dec 2026 16:16:00 GMT';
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
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 28 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['boat-step-traction-tape-barefoot-abrasive-fit-guide.html','boat-step traction tape'],
 ['presque-isle-state-park-lagoon-launch-family-paddle-guide.html','Presque Isle lagoon paddle'],
 ['boat-rental-total-cost-quote-comparison-before-paying.html','boat rental quote worksheet'],
 ['boat-trailer-tongue-weight-scale-buying-guide.html','trailer tongue-weight scales'],
 ['soo-locks-family-lockage-viewing-guide.html','Soo Locks from shore'],
 ['lake-clarity-secchi-disk-family-observation-log.html','family lake-clarity log']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Know the panel. Plan the landing. Report what you saw.</h2></div><p>Three guides for windshield care, a Vermont boat-in camping trip and a better lake-plant report.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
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
 ['boat-windshield-wiper-motor-arm-blade-fit-guide.html',0,'A wiper part does not determine which cleaner is compatible with the glazing.'],
 ['boat-cleaning-schedule.html',0,'Separate clear-plastic care from glass and deck cleaning, and label the exact approved cleaner.'],
 ['lake-champlain-guide.html',1,'For a different Vermont boating weekend, plan a remote Waterbury tent site together with its boat landing and return.'],
 ['overnight-boat-trip-checklist.html',1,'A boat-in tent site adds overnight parking and a shore transfer to the normal overnight checklist.'],
 ['clean-drain-dry-trailerable-boat-transfer-plan.html',2,'If you see a suspected plant in the water, document the sighting separately from cleaning the boat.'],
 ['kids-family-boat-logbook-weather-wildlife-maintenance-guide.html',2,'A suspected invasive-plant report is more useful if the log preserves a photo, location and uncertainty.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#f3be78','#8edac4','#99c9ff'];
const diagram=[
 '<g stroke-width="10"><path d="M64 310l40-173h308l45 173z"/><path d="M130 249l58-62m14 67 49-49M348 96v55m-28-28h56M424 66v35m-18-18h36"/><path d="M500 233h179l-22 87H476zM500 233l32-42h152l-5 42M534 270h100m-110 21h100"/></g>',
 '<g stroke-width="10"><path d="M397 300l111-183 117 183zM508 117l92-3 99 186h-74M484 300v-57h53v57"/><path d="M63 263h246l-40 50H106zM131 263l52-60 41 60"/><path d="M52 369q52-18 104 0t104 0t104 0m-270 42q52-18 104 0t104 0"/></g>',
 '<g stroke-width="10"><path d="M98 151v-61h64m207 0h64v61M98 300v61h64m207 0h64v-61"/><path d="M184 292q56-99 147-134q12 122-121 127m-26 15q51-65 88-85"/><path d="M620 127a67 67 0 0 0-67 67c0 46 67 117 67 117s67-71 67-117a67 67 0 0 0-67-67z"/><circle cx="620" cy="194" r="24"/></g>'
];
const art=(p,i,isCard)=>{
  const w=isCard?1200:1600,c=colors[i],x=isCard?230:790,y=isCard?[190,140,177][i]:230;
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
const authority='Added a windshield compatibility matrix, a campsite landing-and-return worksheet and a six-field aquatic plant sighting record. Six reciprocal links strengthen marine maintenance, boat-in trip planning and invasive-species stewardship. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One qualified opportunity: Vermont State Parks, Waterbury Reservoir Remote Sites, 802-585-4855 via https://www.vtstateparks.com/parks/waterbury-reservoir-remote-sites. Asset: the family landing-and-return worksheet. Ask whether the access and parking prompts would complement the park’s map and which official page is best for updates. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 619 HTML pages, 800 credited assets; titles, slugs, subjects, intents, products, destinations and image associations; prior 14 days. Plastic glazing care is distinct from wiper assembly replacement. Waterbury covers signed boat-in remote sites, not day paddling. Invasive reporting documents a suspected organism for verification, not lake transparency or transfer cleaning.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Six-field suspected aquatic invasive plant sighting record'},null,2)+'\n');
console.log('Built three December 28 sources, six editorial assets and publication surfaces.');
