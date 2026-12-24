import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages} from '../content/publication-2026-12-24.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2026-12-24';
const edition='December 24, 2026';
const pubDate='Thu, 24 Dec 2026 16:46:00 GMT';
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
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>December 24 guide · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}

const previous=[
 ['onboard-marine-battery-charger-bank-chemistry-output-fit-guide.html','onboard charger fit'],
 ['mosquito-lake-state-park-ohio-family-boat-launch-ramp-choice-guide.html','Mosquito Lake access'],
 ['used-boat-trailer-vin-title-registration-paperwork-buying-guide.html','used trailer paperwork'],
 ['boat-emergency-leak-plug-damage-control-kit-fit-location-guide.html','emergency leak-control equipment'],
 ['lake-cumberland-general-burnside-island-state-park-family-boat-launch-guide.html','General Burnside access'],
 ['boat-passenger-visual-communication-board-aac-safety-briefing-guide.html','passenger communication board']
];
const homeCards=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · Editorial illustration</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
const home=`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">See the helm. Meet on shore. Share the boat without guesswork.</h2></div><p>Three practical guides for choosing eyewear, planning a split family outing and running one boat across two households.</p></div><div class="gear-grid">${homeCards}</div><p class="lede" style="margin-top:24px">From recent editions: ${previous.map(([slug,label])=>link({slug},label)).join(' · ')}.</p></div></section>\n`;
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
 ['family-boating-sun-uv-exposure-protection-plan.html',0,'If you operate the boat, check whether your UV-protective lenses also leave the helm readable.'],
 ['chartplotter-needs.html',0,'Display legibility varies with the lens and viewing angle. Test your chartplotter with the eyewear you use.'],
 ['harmful-algal-bloom-family-boating-go-no-go-guide.html',1,'At Beltzville, separate boating, beach and dry-land plans so a closure does not trigger an improvised swim.'],
 ['choosing-weekend-boating-destination.html',1,'For a group that wants different things, Beltzville makes a useful example of separate shore and boat plans.'],
 ['boat-insurance-renewal-policy-audit-guide.html',2,'When two households own one boat, keep calendar and expense records separate from policy confirmation.'],
 ['boat-stop-use-tag-defect-return-to-service-record.html',2,'For a shared boat, a hold must override both households’ calendars.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const marker=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(marker)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${marker}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

// These are abstract diagrams. They do not reproduce products, geography or documents.
const colors=['#f7bf70','#80dfcc','#aabff5'];
const diagram=[
 '<path d="M30 330l185-190m-116 190l185-190m-116 190l185-190" stroke-width="14" opacity=".72"/><rect x="425" y="135" width="315" height="200" rx="27" stroke-width="12"/><path d="M465 274l58-55 53 38 61-67 64 43" stroke-width="9"/><path d="M275 91h78q32 0 32 29v24q0 32-32 32h-37q-30 0-30-29v-19m99-13q25-18 48 0m110-24h-78q-32 0-32 29v24q0 32 32 32h37q30 0 30-29v-19" stroke-width="8"/>',
 '<path d="M70 140h245l150 100-150 100H70m395-100h205" stroke-width="15"/><circle cx="70" cy="140" r="26" stroke-width="11"/><circle cx="70" cy="340" r="26" stroke-width="11"/><path d="M672 241c-36-55-58-77-58-111a58 58 0 0 1 116 0c0 34-22 56-58 111z" stroke-width="13"/><circle cx="672" cy="130" r="15" stroke-width="8"/>',
 '<rect x="23" y="128" width="214" height="180" rx="20" stroke-width="11"/><path d="M23 180h214m-151-75v46m87-46v46m-104 72h21m35 0h21m35 0h21m-133 43h21m35 0h21" stroke-width="9"/><path d="M304 113h174v202l-28-15-29 15-30-15-29 15-29-15-29 15zm39 51h95m-95 41h95m-95 41h60" stroke-width="10"/><rect x="549" y="142" width="192" height="145" rx="22" stroke-width="11"/><path d="M625 181v67m39-67v67" stroke-width="15"/>'
];
const art=(p,i,isCard)=>{
  const w=isCard?1200:1600,c=colors[i],x=isCard?230:790,y=isCard?230:230;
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
const authority='Added a four-tab shared-boat operating ledger, a dockside eyewear compatibility check and an official-source split-party local planning matrix. Six reciprocal links extend the helm visibility, inland family planning and ownership records clusters. No outreach sent.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority+' One qualified opportunity: Pennsylvania DCNR, Beltzville State Park office (contact on the official park overview). Asset: Beltzville boat-and-beach meetup matrix. Angle: invite correction of the separate dock, beach and rental records and ask for the best official same-day information route. Not contacted.']
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
report(`reports/editorial-decision-${date}.md`,`# ${edition}\n\n${sc}\n\nPre-build review: 607 HTML pages, 776 credited assets, latest 14-day title/slug, intent, imagery and commercial-category inventory. Rejected optics overlap by limiting the gear guide to eyewear and helm compatibility, not general sun protection or electronics shopping. Beltzville covers a split boat/beach outing, not another ramp-capacity guide. The ledger covers ongoing administration by two owners, not a guest-operator briefing or a title transfer.\n\n${authority}\n`);
report(`reports/image-qa-${date}.md`,`# Image QA — ${edition}\n\nPre-publication and live-render results pending. Six original editorial assets; no affiliate/product images.\n`);
report(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Four-tab shared-boat operating ledger'},null,2)+'\n');
console.log('Built three December 24 sources, six editorial assets and publication surfaces.');
