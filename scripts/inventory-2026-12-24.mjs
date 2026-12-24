import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=f=>readFileSync(f,'utf8');
const pages=readdirSync('.').filter(f=>f.endsWith('.html')).sort().map(slug=>{const h=read(slug);return {slug,title:h.match(/<title>(.*?)<\/title>/s)?.[1],heading:h.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1],description:h.match(/name="description" content="([^"]*)"/)?.[1],datePublished:h.match(/"datePublished":"([^"]*)"/)?.[1],angles:[...h.matchAll(/<h2[^>]*>(.*?)<\/h2>/gs)].map(m=>m[1].replace(/<[^>]+>/g,'')),images:[...h.matchAll(/<img\b[^>]*>/g)].map(m=>({src:m[0].match(/src="([^"]*)"/)?.[1],alt:m[0].match(/alt="([^"]*)"/)?.[1]})),commercialCategories:[...h.matchAll(/data-affiliate-product="([^"]*)"/g)].map(m=>m[1])};});
const manifest=JSON.parse(read('assets/editorial/attribution.json'));
const imageRows=Object.entries(manifest).filter(([,v])=>v.localPath).map(([key,v])=>({key,path:v.localPath,title:v.title,width:v.width,height:v.height,sha256:createHash('sha256').update(readFileSync(v.localPath)).digest('hex')}));
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const recent=pages.filter(p=>p.datePublished>='2026-12-10'&&p.datePublished<'2026-12-24').map(({slug,title,heading,datePublished,description,commercialCategories})=>({slug,title,heading,datePublished,description,commercialCategories}));
const newPages=pages.filter(p=>p.datePublished==='2026-12-24');
const report={date:'2026-12-24',stage:newPages.length?'post-generation':'pre-publication',pageCount:pages.length,imageCount:imageRows.length,checkedFields:['title','slug','h1 subject','description/search intent','datePublished','section angles','image src/alt associations','commercial categories'],completeInventoryHashes:{pages:hash(pages),titleSlugSubjectIntent:hash(pages.map(({slug,title,heading,description,angles})=>({slug,title,heading,description,angles}))),imageAssociations:hash(pages.map(({slug,images})=>({slug,images}))),commercialCategories:hash(pages.map(({slug,commercialCategories})=>({slug,commercialCategories}))),creditedAssets:hash(imageRows)},previousFourteenDays:recent,newPages:newPages.map(({slug,title,heading,description,angles,images,commercialCategories})=>({slug,title,heading,description,angles,images,commercialCategories}))};
writeFileSync('reports/inventory-2026-12-24.json',JSON.stringify(report,null,2)+'\n');
console.log(`Inventoried ${pages.length} HTML pages and ${imageRows.length} credited assets; found ${newPages.length} December 24 pages.`);

