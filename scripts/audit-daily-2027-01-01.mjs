import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pages} from '../content/publication-2027-01-01.mjs';
const date='2027-01-01';
const read=p=>readFileSync(p,'utf8');
const sha=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const ensure=(assertion,msg)=>{if(!assertion)throw Error(msg);};
const files=readdirSync('.').filter(f=>f.endsWith('.html'));
const titles=new Set();
const today=[];
for(const f of files){
  const html=read(f);
  const title=html.match(/<title>(.*?)<\/title>/is)?.[1]?.toLowerCase().trim();
  ensure(title&&!titles.has(title),'Missing or duplicate title: '+f);
  titles.add(title);
  if(html.includes(`"datePublished":"${date}"`))today.push(f);
}
ensure(today.length===3&&pages.length===3&&pages.every(p=>today.includes(p.slug)),'Exactly three expected edition URLs');
const home=read('index.html').match(/<section class="gear" aria-labelledby="latest-guides">[\s\S]*?<\/section>/)?.[0];
ensure(home?.includes('January 1, 2027')&&[...home.matchAll(/class="gear-card"/g)].length===3,'Three current homepage cards');
ensure(read('destinations.html').includes('>Regional boating favorites</div>'),'Destination heading must fit the regional cards');
const credits=JSON.parse(read('assets/editorial/attribution.json'));
const digest=new Map();
for(const v of Object.values(credits))if(v.localPath){
 const hash=sha(v.localPath),values=digest.get(hash)||new Set();
 values.add(v.localPath);digest.set(hash,values);
}
for(const [i,p] of pages.entries()){
  const h=read(p.slug);
  ensure(h.includes('https://nauticaldream.com/'+p.slug)&&h.includes('"@type":"Article"')&&h.includes('property="og:image:alt"')&&h.includes('name="twitter:image:alt"')&&h.includes('Image source record')&&h.includes('data-cf-beacon')&&h.includes('data-site="nautical-dream"'),'Article metadata/integration '+p.slug);
  const anchors=[...h.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>m[1]);
  const context=anchors.filter(x=>!x.includes('://')&&x.endsWith('.html'));
  ensure(new Set(context).size>=3,'Internal links '+p.slug);
  const amazon=[...h.matchAll(/<a\b[^>]*href="https:\/\/www\.amazon\.com\/[^"]+"[^>]*>/g)].map(x=>x[0]);
  ensure(amazon.length===(i===0?1:0),'Wrong retail link count '+p.slug);
  for(const a of amazon)ensure(/data-affiliate-active="true"/.test(a)&&/tag=/.test(a)&&/rel="[^"]*sponsored[^"]*nofollow[^"]*noopener/.test(a)&&h.includes('As an Amazon Associate I earn from qualifying purchases.'),'Affiliate tag/rel/disclosure check');
  if(i===0)ensure(amazon.every(a=>a.includes('drinking%20water')||a.includes('drinking+water')),'Commercial category must match potable hose');
  ensure(!/<a\b[^>]*data-commercial-link="true"[^>]*>\s*<img/i.test(h),'Unexpected product image');
  for(const key of [p.hero.key,p.hero.key.replace(/-hero$/,'-card')]){
    const c=credits[key];
    ensure(c?.license===(i===1?'CC BY-SA 3.0':'Original editorial illustration')&&digest.get(sha(c.localPath)).size===1,'Credit or duplicate asset '+key);
  }
  for(const f of [p.backHref,'sitemap.xml','feed.xml','llms.txt','content/editorial-catalog.mjs'])ensure(read(f).includes(p.slug),'Missing discovery link '+f+' '+p.slug);
  const img=`src="assets/editorial/${p.hero.key.replace(/-hero$/,'-card')}.webp"`;
  for(const [surface,html] of [['homepage',home],[p.backHref,read(p.backHref)]])ensure([...html.matchAll(/<img\b[^>]*>/g)].some(x=>x[0].includes(img)&&x[0].includes(`alt="${p.card.alt}"`)),'Stale card label '+surface+' '+p.slug);
  ensure(home.includes(p.slug)&&home.includes(p.hero.key.replace(/-hero$/,'-card')),'Homepage card mismatch');
}
ensure(files.filter(f=>read(f).includes('data-cluster-note="daily-2027-01-01-')).length===6,'Missing reciprocal cluster links');
const totals=JSON.parse(read('assets/affiliate-link-report.json')).totals;
ensure(totals.activeAffiliateLinks===totals.commercialLinks,'Sitewide inactive commercial links require review');
console.log(`January 1 audit passed: 3 articles, 6 unique credited assets, 1 batch affiliate link, ${totals.activeAffiliateLinks} active sitewide, six reciprocal links and full discovery.`);
