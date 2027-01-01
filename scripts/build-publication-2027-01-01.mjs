import {readFileSync,writeFileSync,mkdirSync,existsSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pages,photo} from '../content/publication-2027-01-01.mjs';
import {renderPage} from './editorial-lib.mjs';

const date='2027-01-01', edition='January 1, 2027', pubDate='Fri, 01 Jan 2027 16:50:00 GMT';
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
 '<g stroke-width="16"><ellipse cx="510" cy="332" rx="218" ry="120"/><ellipse cx="510" cy="332" rx="181" ry="87"/><path d="M350 416Q304 455 239 445l-59-8m510-168q73-37 127-8l44 28"/><rect x="128" y="422" width="56" height="28" rx="4"/><rect x="852" y="278" width="56" height="29" rx="4" transform="rotate(18 880 292)"/></g><path d="M635 90c-20 38-48 59-48 88a48 48 0 0 0 96 0c0-29-28-50-48-88Z" stroke-width="11"/>',
 null,
 '<g stroke-width="10"><path d="M270 141h475l-74 74H344Zm116-4 39-55h168l59 55"/><path d="M465 82V57h82"/><path d="M272 239q63-17 119 0t117 0 119 0 117 0" opacity=".6"/><path d="M255 347h104l31 34h125v133H255Zm282 0h104l31 34h125v133H537Z"/><path d="m329 445 20 20 36-42m227 22 20 20 36-42"/></g>'
];
const dir=`assets/editorial/source-${date}`;
mkdirSync(dir,{recursive:true});
const credits=JSON.parse(read('assets/editorial/attribution.json'));
for(const [i,p] of pages.entries())for(const isCard of [false,true]){
  const key=isCard?cardKey(p):p.hero.key, svg=`${dir}/${key}.svg`, png=`${dir}/${key}.png`, webp=`assets/editorial/${key}.webp`;
  const w=isCard?1200:1600, h=900, alt=isCard?p.card.alt:p.hero.alt, c=colors[i];
  if(i===1){
    if(!existsSync(webp))throw Error('Missing licensed photo derivative: '+webp);
    credits[key]={...photo,localPath:webp,title:'Lake Nockamixon Marina — '+(isCard?'card crop':'hero crop'),sourceLabel:'Wikimedia Commons original photograph',query:'Photographed September 9, 2012; cropped and converted to WebP; historical view, not a launch or current conditions.',width:w,height:h};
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
    if(h.includes(p.slug))return h;
    const marker=p.backHref==='destinations.html'?'<div class="all-grid ny-grid">':'<div class="grid">';
    if(!h.includes(marker))throw Error('Hub marker '+p.backHref);
    return h.replace(marker,`${marker}<article class="card">${cardImage(p,' loading="lazy"')}<div class="card-body"><small>January 1 guide · ${label(p)}</small><h3>${esc(p.card.title)}</h3><p>${esc(p.description)}</p><a class="button" href="${p.slug}">${esc(p.card.label)}</a></div></article>`);
  });
}
const prev=[
 ['recreational-kayak-paddle-length-blade-ferrule-fit-guide.html','kayak paddle fit'],
 ['boating-below-dam-tailwater-release-schedule-no-go-guide.html','tailwater no-go check'],
 ['freshwater-jellyfish-lake-sighting-observation-guide.html','freshwater sighting record'],
 ['fishing-landing-net-small-boat-hoop-mesh-handle-buying-guide.html','fishing landing nets'],
 ['seattle-lake-union-center-wooden-boats-public-sail-peapod-family-plan.html','Lake Union outings'],
 ['used-boat-engine-hours-dash-meter-serial-service-record-guide.html','engine-hour evidence']
];
const home=pages.map(p=>`<a class="gear-card" href="${p.slug}"><div class="gear-photo">${cardImage(p)}</div><div class="gear-copy"><small>${esc(p.eyebrow.split(' · ')[1])} · ${label(p)}</small><h3>${esc(p.card.title)}</h3><p>${esc(p.dek)}</p><span class="price">${esc(p.card.label)} →</span></div></a>`).join('');
update('index.html',h=>{
  const marker=/<section class="gear" aria-labelledby="latest-guides">[\s\S]*?<\/section>\s*(?=<section class="section" data-recent-library=)/;
  if(!marker.test(h))throw Error('Homepage module marker missing');
  return h.replace(marker,`<section class="gear" aria-labelledby="latest-guides"><div class="shell"><div class="section-head"><div><div class="eyebrow">New practical guides · ${edition}</div><h2 id="latest-guides">Fill the tank. Pick the ramp. Check the paperwork.</h2></div><p>Three guides for a drinking-water refill, a Pennsylvania lake day and a boat donation.</p></div><div class="gear-grid">${home}</div><p class="lede" style="margin-top:24px">From recent editions: ${prev.map(([slug,title])=>link({slug},title)).join(' · ')}.</p></div></section>\n`)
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
 ['small-cruiser-provisioning.html',0,'Separate the onboard refill system from the rest of the provisioning list.'],
 ['boat-washdown-hose-nozzle-coil-flat-standard-buying-guide.html',0,'Keep the hose that fills your drinking-water tank separate from the washdown kit.'],
 ['beltzville-state-park-family-boat-beach-day-plan.html',1,'Compare Nockamixon for a different Pennsylvania lake and its own motor ceiling.'],
 ['presque-isle-state-park-lagoon-launch-family-paddle-guide.html',1,'For a Bucks County lake rather than a lagoon paddle, start with the official Nockamixon launch map.'],
 ['selling-used-boat-owner-handoff-title-manuals-keys-defects-guide.html',2,'If you are giving the boat to a charity instead of selling it, add a recipient and acknowledgment check.'],
 ['used-boat-title-hin-paperwork-guide.html',2,'A charity pickup still needs a clean transfer record for the hull and any included trailer.']
];
for(const [file,i,context] of reciprocals)update(file,h=>{
  const mark=`daily-${date}-${i}`,needle='<aside class="related-content"';
  if(!h.includes(needle))throw Error('Related content marker '+file);
  return h.includes(mark)?h:h.replace(needle,`<aside class="editor-note" data-cluster-note="${mark}"><strong>Related guide</strong><p>${esc(context)} ${link(pages[i])}.</p></aside>${needle}`);
});

const sc='December 30 report (November 30–December 27): homepage had 14 impressions, no clicks, position 5. Used for discovery only: direct homepage, hub and reciprocal links. No Data-led topic. Ignored two branded variants (four and two impressions) and single-impression hub rows. The August sitemap status is a stale snapshot, not a current indexing count.';
const authority='Added a copyable boat-donation release sheet and linked it reciprocally from title/owner-handoff resources. Six reciprocal links also connect water-fill gear and Pennsylvania lake planning to existing guides. No outreach prospects logged or contacted.';
for(const [path,heading,body] of [
 ['reports/search-console-editorial-log.md','Search Console editorial decisions',sc],
 ['reports/authority-opportunities.md','Authority opportunities',authority]
])update(path,h=>h.includes('## '+date)?h:h.replace(`# ${heading}\n\n`,`# ${heading}\n\n## ${date}\n\n${body}\n\n`));
writeFileSync(`reports/publication-${date}.json`,JSON.stringify({date,pages:pages.map(p=>({slug:p.slug,title:p.title,label:p.eyebrow.split(' · ')[0]})),hubs:pages.map(p=>p.backHref),authorityAsset:'Three-row boat-donation release sheet'},null,2)+'\n');
console.log('Built three January 1 articles and their discovery surfaces.');
