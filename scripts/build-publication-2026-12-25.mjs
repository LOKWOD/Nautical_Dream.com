import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-25.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-25';
const edition='December 25, 2026';
const pubDate='Fri, 25 Dec 2026 16:11:00 GMT';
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
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 25 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['boating-sunglasses-polarized-chartplotter-helm-fit-guide.html','sunglasses and helm visibility'],
 ['beltzville-state-park-family-boat-beach-day-plan.html','Beltzville boat and beach'],
 ['shared-boat-co-owner-booking-expense-maintenance-ledger.html','shared-boat ledger'],
 ['onboard-marine-battery-charger-bank-chemistry-output-fit-guide.html','onboard charger fit'],
 ['mosquito-lake-state-park-ohio-family-boat-launch-ramp-choice-guide.html','Mosquito Lake access'],
 ['used-boat-trailer-vin-title-registration-paperwork-buying-guide.html','used trailer paperwork']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Match the zipper. Plan the creek return. Look beyond the zoom.</h2></div><p>Three guides for a canvas repair, a short Maryland paddle and a navigation lesson you can try ashore.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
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
 ['marine-canvas-snap-fastener-repair-tool-fit-guide.html',0,'If the same panel also has a zipper problem, identify the chain and fault before fitting a replacement slider.'],
 ['trailerable-boat-covers.html',0,'For zip-on panels, check whether the slider or the sewn closure is the part that failed.'],
 ['family-boating-weather-plan.html',1,'For a creek outing with more than one official mileage, check the live route and plan a shorter return.'],
 ['float-plan-guide.html',1,'When an official loop description differs by source, leave an agreed return plan ashore.'],
 ['how-to-read-nautical-chart.html',2,'Try a practice exercise that separates visible magnification from underlying chart detail.'],
 ['noaa-enc-custom-chart-local-notice-to-mariners-backup-guide.html',2,'For an ashore lesson on print scale and source detail, use two copies of a practice grid.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#efc385','#8de0b6','#94c6ff'];
const grid='<rect x="0" y="0" width="180" height="180" rx="8" stroke-width="6"/><path d="M45 0v180m45-180v180m45-180v180M0 45h180m-180 45h180m-180 45h180" stroke-width="2.5" opacity=".55"/><g fill="#94c6ff" stroke="none"><circle cx="22" cy="22" r="7"/><circle cx="113" cy="67" r="7"/><circle cx="67" cy="156" r="7"/></g>';
const diagram=[
 '<path d="M40 110h250m-250 180h250m180-180h250m-250 180h250" stroke-width="7"/><path d="M55 127v39m37-39v39m37-39v39m37-39v39m37-39v39m37-39v39m37-39v39M55 233v39m37-39v39m37-39v39m37-39v39m37-39v39m37-39v39m37-39v39" stroke-width="16"/><path d="M470 167q15-38 31 0t31 0t31 0t31 0t31 0t31 0t31 0t31 0m-248 65q15-38 31 0t31 0t31 0t31 0t31 0t31 0t31 0t31 0" stroke-width="9"/><rect x="334" y="147" width="80" height="105" rx="25" stroke-width="11"/><path d="M363 166h25c15 0 15 18 0 18h-25z" stroke-width="6"/>',
 '<path d="M30 298c120 0 77-153 225-153 139 0 117 133 259 133 120 0 65-149 210-149M30 366c158 0 113-153 226-153 95 0 101 133 258 133 153 0 116-149 210-149" stroke-width="11" opacity=".68"/><path d="M260 90h182m-182 0 39-28m-39 28 39 28M458 191l88-100m-13-14 40-36c15-13 38 9 26 24l-36 43z" stroke-width="11"/>',
 `<g transform="translate(62 129)">${grid}</g><path d="M280 218h107m-28-28 28 28-28 28" stroke-width="12"/><g transform="translate(424 76) scale(1.55)">${grid}</g>`
];
const art=(p,i,isCard)=>{
  const w=isCard?1200:1600,c=colors[i],x=isCard?230:790,y=isCard&&i===2?190:230;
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
const authority='Added a six-field canvas-slider fit card, a Corkers Creek official-source comparison and turnaround matrix, and a chart-scale teach-back exercise. Six reciprocal links connect canvas maintenance, paddling plans and chart literacy. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One opportunity: Maryland DNR Pocomoke River State Park, 410-632-2566 via https://dnr.maryland.gov/publiclands/pages/eastern/pocomoke/boating-fishing.aspx. Asset: Corkers Creek route comparison. Angle: ask which marked loop the two published mileages reflect and how families should get the current map. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 610 HTML pages, 782 credited assets; titles, subjects, intent, product, destination and image inventory plus the prior 14 days. The zipper guide is not a snap-tool guide. Corkers Creek resolves a route-length conflict rather than ranking ramps. Chart zoom is a tabletop source-literacy lesson, not a charts or backup-app primer.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Corkers Creek official-source comparison and turnaround matrix'},null,2)+'\n');
console.log('Built three December 25 sources, six editorial assets and publication surfaces.');
