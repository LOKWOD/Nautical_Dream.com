import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages,photo} from '../content/publication-2027-01-02.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2027-01-02', edition='January 2, 2027', pubDate='Sat, 02 Jan 2027 16:30:00 GMT';
const base='https://nauticaldream.com/';
const read=f=>readFileSync(f,'utf8');
const update=(f,fn)=>{const input=read(f), output=fn(input);if(output!==input)writeFileSync(f,output);};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(p,label)=>`<a href="${p.slug}">${esc(label||p.title)}</a>`;
const cardKey=p=>p.hero.key.replace(/-hero$/,'-card');
const cardImage=(p,lazy='')=>`<img src="assets/editorial/${cardKey(p)}.webp" alt="${esc(p.card.alt)}" width="1200" height="900" decoding="async"${lazy}>`;
const label=p=>p.backHref==='destinations.html'?'Archive photograph':'Editorial illustration';
const colors=['#78e4d7',null,'#ffcb81'];
const drawings=[
 '<g stroke-width="13"><circle cx="335" cy="333" r="156"/><circle cx="335" cy="333" r="114"/><circle cx="335" cy="197" r="8"/><circle cx="335" cy="469" r="8"/><circle cx="199" cy="333" r="8"/><circle cx="471" cy="333" r="8"/><path d="M640 230h110l31 60v106c0 52-43 93-86 93s-86-41-86-93V290Z"/><path d="M649 260h92m-132 71h172m-172-19v38m172-38v38" stroke-width="8"/></g>',
 null,
 '<g stroke-width="9"><path d="M160 156l64 140h525l66-140M160 378l64 140h525l66-140" opacity=".8"/><path d="M211 221h551M211 445h551" stroke-dasharray="15 19" opacity=".45"/><path d="M203 247L797 192M177 414l598 57" stroke-width="16"/></g>'
];
const dir=`assets/editorial/source-${date}`;
mkdirSync(dir,{recursive:true});
const credits=JSON.parse(read('assets/editorial/attribution.json'));
for(const [i,p] of pages.entries())for(const isCard of [false,true]){
  const key=isCard?cardKey(p):p.hero.key, svg=`${dir}/${key}.svg`, png=`${dir}/${key}.png`, webp=`assets/editorial/${key}.webp`;
  const w=isCard?1200:1600, h=900, alt=isCard?p.card.alt:p.hero.alt, c=colors[i];
  if(i===1){
    if(!existsSync(webp))throw Error('Missing licensed photo derivative: '+webp);
    credits[key]={...photo,localPath:webp,title:'Marsh Creek Lake looking toward West Launch — '+(isCard?'card crop':'hero crop'),sourceLabel:'Wikimedia Commons original photograph',query:'Photographed August 17, 2008; resized, with hero crop, and converted to WebP; historical view, not a ramp condition report.',width:w,height:h};
  }else{
    const shift=isCard?80:370, drop=isCard?46:100;
    const markup=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>${esc(alt)}</title><defs><linearGradient id="g"><stop stop-color="#071d2c"/><stop offset="1" stop-color="#215266"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><path d="M0 742Q${w/4} 690 ${w/2} 738T${w} 726V900H0Z" fill="#102f40"/><g transform="translate(${shift} ${drop})" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round">${drawings[i]}</g>${isCard?`<text x="600" y="655" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="64" font-weight="700">${esc(p.card.graphic)}</text><text x="600" y="715" text-anchor="middle" fill="${c}" font-family="sans-serif" font-size="32">${esc(p.card.sub)}</text>`:''}</svg>`;
    if(!existsSync(svg)||read(svg)!==markup||!existsSync(webp)){
      writeFileSync(svg,markup);
      execFileSync('inkscape',[svg,'--export-type=png',`--export-filename=${png}`],{stdio:'pipe'});
      execFileSync('magick',[png,'-quality','88',webp]);
      unlinkSync(png);
    }
    credits[key]={localPath:webp,title:isCard?p.card.title:p.title,creator:'Nautical Dream Editorial Desk',license:'Original editorial illustration',licenseUrl:'',sourceLabel:'Original SVG illustration',sourceUrl:base+'editorial-policy.html',originalUrl:'',query:isCard?p.card.alt:p.hero.caption,width:w,height:h};
  }
}
writeFileSync('assets/editorial/attribution.json',JSON.stringify(credits,null,2)+'\n');

for(const p of pages){
  const alt=esc(p.hero.alt);
  const photoLink=p.backHref==='destinations.html'?` <a href="${photo.sourceUrl}">Original photograph</a> · <a href="${photo.licenseUrl}">License</a>.`:'';
  const html=renderPage(p).replace('<meta property="og:image:width"',`<meta property="og:image:alt" content="${alt}"><meta name="twitter:image:alt" content="${alt}"><meta property="og:image:width"`)
    .replace('<p class="lede">',`<p class="disclosure">${esc(p.hero.caption)}${photoLink} <a href="image-credits.html">Image source record</a>.</p><p class="lede">`)
    .replace('<h2>Plan with current information</h2>','<h2>Primary sources</h2>')
    .replace('Schedules, rules, prices and operating seasons change. Confirm the details that affect your trip directly with these primary sources:','Use these records to confirm the details that apply to you:');
  writeFileSync(p.slug,html.replace(/[ \t]+$/gm,''));
  update(p.backHref,h=>{
    const marker=p.backHref==='destinations.html'?'<div class="all-grid ny-grid">':'<div class="grid">';
    if(!h.includes(marker))throw Error('Hub marker '+p.backHref);
    const newCard=`<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>January 2 guide · ${label(p)}</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`;
    if(h.includes(p.slug))return h.replace(/<article class="card">[\s\S]*?<\/article>/g,card=>card.includes(`href="${p.slug}"`)?newCard:card);
    return h.replace(marker,marker+newCard);
  });
}
const prev=[
 ['boat-potable-water-fill-hose-buying-guide.html','drinking-water fill hose'],
 ['lake-nockamixon-family-boating-launch-choice-guide.html','Lake Nockamixon launches'],
 ['donating-a-boat-charity-title-pickup-1098-c-checklist.html','boat donation paperwork'],
 ['recreational-kayak-paddle-length-blade-ferrule-fit-guide.html','kayak paddle fit'],
 ['boating-below-dam-tailwater-release-schedule-no-go-guide.html','tailwater no-go check'],
 ['freshwater-jellyfish-lake-sighting-observation-guide.html','freshwater sighting record']
];
const home=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · ${label(p)}</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
update('index.html',h=>{
  const marker=/<section class="gear" aria-labelledby="latest-guides">[\s\S]*?<\/section>\s*(?=<section class="section" data-recent-library=)/;
  if(!marker.test(h))throw Error('Homepage module marker missing');
  return h.replace(marker,`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Match the drain. Choose a shore. Read the lake.</h2></div><p>Three guides for cockpit drain fit, a family day at Marsh Creek and Lake Erie water-level changes.</p></div><div class="gear-grid">${home}</div><p class="lede" style="margin-top:24px">From recent editions: ${prev.map(([slug,title])=>link({slug},title)).join(' · ')}.</p></div></section>\n`)
    .replace(/data-recent-library="[^"]+"/,`data-recent-library="${date}"`);
});
update('feed.xml',h=>h.replace(/<lastBuildDate>[^<]*<\/lastBuildDate>/,`<lastBuildDate>${pubDate}</lastBuildDate>`)
 .replace('<item>',pages.filter(p=>!h.includes(p.slug)).map(p=>`<item><title>${esc(p.title)}</title><link>${base+p.slug}</link><guid isPermaLink="true">${base+p.slug}</guid><pubDate>${pubDate}</pubDate><description>${esc(p.description)}</description></item>`).join('')+'<item>'));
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
  }
  return h;
});
export const reciprocals=[
 ['boat-drain-plug-transom-garboard-guide.html',0,'If the opening drains the cockpit rather than the bilge, identify its own hardware before ordering.'],
 ['boat-bilge-pump-discharge-hose-thru-hull-vented-loop-check-valve-fit-guide.html',0,'A gravity cockpit drain is a separate system; use the scupper fit guide for an exterior service flap.'],
 ['beltzville-state-park-family-boat-beach-day-plan.html',1,'For an electric-only lake with a separate rental base, compare Marsh Creek.'],
 ['lake-nockamixon-family-boating-launch-choice-guide.html',1,'At Marsh Creek, the motor rule changes and choosing the shore matters for rental pickup.'],
 ['buffalo-harbor-state-park-family-boat-launch-guide.html',2,'A Buffalo gauge reading is not a ramp inspection. Use the two-gauge guide to understand wind-driven lake levels before checking local access.'],
 ['great-lakes-weather-planning.html',2,'Add a local water-level and harbor-access check when sustained winds could shift water across Lake Erie.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const mark=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(mark)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${mark}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

const sc='December 30 report (November 30–December 27): nauticaldream.com homepage had 14 impressions, no clicks, position 5. Used for discovery only: direct homepage, hub and reciprocal links. No Data-led topic. Ignored branded variants (four and two impressions) and one-impression hub rows. The August sitemap status is a stale snapshot, not a current indexing count.';
const authority='Added a copyable Buffalo–Toledo two-gauge observation card with timestamp, datum and local confirmation checks. Six reciprocal links connect it to Great Lakes weather and Buffalo Harbor and connect the scupper and Marsh Creek guides to established pages. No outreach prospects logged or contacted.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority]
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
writeFileSync(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Lake Erie two-gauge observation card'},null,2)+'\n');
console.log('Built three January 2 articles and their discovery surfaces.');
