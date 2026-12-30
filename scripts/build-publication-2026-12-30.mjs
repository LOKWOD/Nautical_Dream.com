import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-30.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-30';
const edition='December 30, 2026';
const pubDate='Wed, 30 Dec 2026 16:16:00 GMT';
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
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 30 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['kayak-roof-carrier-j-cradle-saddle-crossbar-fit-guide.html','kayak roof-carrier fit'],
 ['dillon-reservoir-boat-launch-frisco-dillon-ramp-status-planning-guide.html','Dillon Reservoir launch planning'],
 ['great-lakes-ice-chart-concentration-thickness-shore-reading-guide.html','Great Lakes ice charts'],
 ['boat-plastic-windshield-cleaner-acrylic-polycarbonate-fit-guide.html','plastic windshield care'],
 ['waterbury-reservoir-boat-in-campsites-family-planning-guide.html','Waterbury boat-in camping'],
 ['new-york-suspected-aquatic-invasive-plant-photo-report-guide.html','New York lake plant reporting']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Fit the net. Pick the outing. Verify the hours.</h2></div><p>Three guides for fishing from a small deck, spending a day at Lake Union and checking a used boat’s engine-hour story.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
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
 ['family-fishing-from-boat-hook-casting-deck-zone-plan.html',0,'Give the person landing the fish a net they can use and stow without crossing the casting zone.'],
 ['fishing-boat-safety.html',0,'Choose a landing net for the available deck space and the reach you actually need.'],
 ['finger-lakes-boating-museum-family-shore-day-hammondsport-guide.html',1,'For a separate hands-on boatbuilding and boating heritage visit in Seattle, compare these Lake Union options.'],
 ['family-rental-boat-check-in-handover-guide.html',1,'For a small-craft example, compare a volunteer-skippered ride with the rowing and sailing options at Lake Union.'],
 ['used-boat-inspection-checklist.html',2,'A plausible hour reading is a starting point. Record its source and check the engine serial against service records.'],
 ['used-boat-sea-trial-checklist.html',2,'Before the trial, agree on who will retrieve and interpret the engine-hour record.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#f3be78','#8edac4','#99c9ff'];
const diagram=[
 '<g stroke-width="9"><path d="M109 143Q193 53 360 92Q491 124 349 254Q237 335 109 143Z"/><path d="M354 260 571 345q24 9 33-12t-18-28L380 230" stroke-width="15"/><path d="m135 123 150 161m-88-186 149 154m-87-169 130 139m-44-133 86 98M133 170h300m-278 43h252m-220 42h156M141 129h276" opacity=".66"/></g>',
 '<g stroke-width="8"><path d="M66 244h229l-27 42H100Z M180 81v153m-15-138L87 226h78zm31 18 68 112h-68z M76 306q32-15 64 0t64 0t64 0"/><path d="m339 268 113-139m-16 18 40-49q10-12 22-1t1 22l-39 48Z" stroke-width="13"/><path d="M534 228h148v35H534Zm18 35v63m110-63v63m-91-98v-50m84 50v-50m-100 12h109m-144 140q26-12 52 0t52 0t52 0"/></g>',
 '<g stroke-width="8"><rect x="88" y="116" width="285" height="175" rx="27"/><rect x="126" y="153" width="209" height="63" rx="9"/><path d="M157 247h145m203-132h148v207H484V136Zm-21 1h-31v185h31m41-133h80m-80 39h80m-80 39h57"/></g>'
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
const authority='Added a serial-matched engine-hour evidence worksheet and a Lake Union comparison matrix that separates volunteer sail, self-rowing and the shore visit. Six reciprocal links strengthen small-boat fishing, boat-heritage trips and used-boat due diligence. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One qualified opportunity: Seattle’s Center for Wooden Boats (https://www.cwb.org/contact; info@cwb.org). Asset: the Public Sail, peapod rowing and docks comparison matrix. Ask whether the first-visit decision points are useful and which official page readers should check for schedule changes. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 625 HTML pages and 812 credited assets; titles, slugs, subjects, angles, intents, products, destinations and image associations; prior 14 days. The landing net buying brief is distinct from casting roles or boat layouts; Seattle’s program comparison differs from a museum shore visit or rental handover; engine-hour provenance is not a full used-boat inspection or a sea trial.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Serial-matched used-boat engine-hour evidence worksheet'},null,2)+'\n');
console.log('Built three December 30 sources, six editorial assets and publication surfaces.');
