const day='2026-12-29';
const j='https://yakima.com/products/jaylow', saddle='https://yakima.com/products/sweetroll';
const roof='https://www.thule.com/en-us/articles/guides/find-the-best-kayak-roof-rack-for-your-car';
const dillon='https://www.townofdillon.com/marina/launch-ramp-trailer-parking';
const frisco='https://www.townoffrisco.com/things-to-do/frisco-bay-marina/boat-slips-moorings-storage/getting-your-boat-in-the-water/';
const frisco26='https://www.townoffrisco.com/things-to-do/frisco-bay-marina/boat-slips-moorings-storage/';
const water='https://www.denverwater.org/recreation/dillon-resevoir';
const nic='https://usicecenter.gov/Products/GreatLakesCharts';
const noaa='https://coastwatch.glerl.noaa.gov/satellite-data-products/great-lakes-surface-environmental-analysis-glsea/';
const d9='https://usicecenter.gov/Catalog/GlakesD9Charts';
const sec=(heading,body)=>({heading,body});
const grid=(h,r)=>`<div class="table-wrap"><table><thead><tr>${h.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${r.map(([a,...b])=>`<tr><th scope="row">${a}</th>${b.map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const art=(key,alt,caption)=>({key:key+'-hero',src:`assets/editorial/${key}-hero.webp`,alt,caption});
const note=t=>`<aside class="editor-note"><strong>Sources and limits</strong><p>Primary references checked December 29, 2026. ${t}</p></aside>`;
const rel=(guides,destinations,journal)=>({guides,destinations,journal});
const query='J cradle rooftop kayak carrier crossbars';
const paid=`<a class="affiliate-link" href="https://www.amazon.com/s?k=${encodeURIComponent(query)}" data-affiliate-product="${query}" rel="sponsored nofollow noopener" target="_blank">Compare J-cradle rooftop kayak carriers</a>`;
export const pages=[
{
 slug:'kayak-roof-carrier-j-cradle-saddle-crossbar-fit-guide.html',
 title:'Kayak Roof Carriers: J-Cradle or Saddle, and Will It Fit?',
 seoTitle:'Kayak Roof Carrier Buying Guide: J-Cradle vs. Saddle',
 description:'Use your kayak weight, roof limits and actual crossbar fit to compare J-cradles, saddles and load-assist options before ordering.',
 eyebrow:'Authority-expansion · Kayak transport',dek:'A good carrier fits the kayak, the rack and the person doing the lifting. Check all three before buying.',
 backHref:'gear.html',backLabel:'Back to gear',readTime:'6 minute read',
 hero:art('kayak-carrier-fit','Stylized kayak outline beside a three-line fit checklist','Original editorial illustration. It shows no installed rack, tie-down routing or product model.'),
 card:{title:'Match the Kayak, Bars and Lift',label:'Compare carrier styles',alt:'Generic kayak outline and a blank fit checklist',graphic:'Kayak carrier fit',sub:'Hull • roof • crossbars'},
 facts:[['Start with','Vehicle and crossbar instructions'],['Measure','Hull, loaded roof and bar spread'],['Compare','Side loading vs. saddle support'],['Stop','Fit, load rating or lift uncertain']],
 disclosure:'One paid category text link. We did not test products. The current instructions for the vehicle, rack, carrier and kayak govern; use a qualified rack installer if fit is uncertain.',
 lede:'A narrow J-cradle can leave crossbar width for other approved equipment, while a saddle may offer more support under the hull. Neither solves a roof that cannot take the load or a lift the crew cannot do safely. Write down the exact kayak, rack and vehicle first; then shop for a compatible system.',
 sections:[
 sec('Compare three loading jobs',grid(['Style','Best candidate','What may rule it out'],[
 ['J-cradle','One compatible recreational kayak and a crew that can lift and position it on edge.','Roof height, side reach, hull fit, restricted clamp clearance, or the exact model’s load and mode limits.'],
 ['Saddles or saddles with rollers','A hull that the maker approves for saddle contact; rear loading where vehicle and rack allow it.','The hull uses more bar width, and rear clearance or interference with a hatch or spoiler may rule out the approach.'],
 ['Purpose-built load assist','A documented vehicle and kayak fit when a conventional lift is impractical.','The mechanism adds its own weight and model-specific fit limits. If the lift remains uncertain, use a compatible lower transport option instead.']
 ])+'<p>Manufacturer catalogs illustrate the difference: Yakima’s JayLow has different carry modes and revision-specific specifications; its SweetRoll uses front and rear saddles with rollers at the rear. These are design examples, not claims that either fits your combination.</p>'),
 sec('Make a five-line fit record','<ol><li>Vehicle year, model, roof type and its moving roof-load limit.</li><li>Rack and crossbar models, shape, spacing and permitted mounting areas.</li><li>Actual kayak weight as transported, hull shape, and the boat maker’s transport instructions.</li><li>Weight of every roof component and load; check the combined load and each component’s own limit.</li><li>Exact cradle or saddle model and revision, approved attachment points and loading clearance.</li></ol><p>A rack maker’s capacity is not permission to exceed a vehicle limit. If the instructions disagree or the exact bars aren’t listed, ask the vehicle or rack maker or a qualified installer. Don’t guess from similar-looking clamps.</p>'),
 sec('Shop the category, then check the manual',`<p>${paid} if your record points to a J-style carrier. If the retailer is unavailable, check <a href="${j}">Yakima’s J-cradle documentation</a> or <a href="${saddle}">its saddle-and-roller example</a>. Skip used hardware without a readable part identifier and complete manufacturer-approved parts. Use only the prescribed attachment and bow/stern securement methods; a lock for theft deterrence is not a load restraint.</p><p>Once off the roof, solve the separate carry from car to water with the <a href="kayak-canoe-cart-hull-fit-wheel-terrain-buying-guide.html">kayak and canoe cart guide</a>. If an outing depends on borrowing a boat, check the <a href="family-rental-boat-check-in-handover-guide.html">rental handover guide</a> and keep the <a href="family-boat-packing-list.html">family boat packing list</a> separate from the roof fit check.</p>`+note('The matrix compares loading choices and fit questions; it is not an installation or tie-down procedure.'))
 ],
 sources:[['Yakima — JayLow carry modes and revision-specific specifications',j],['Yakima — SweetRoll specifications and instructions',saddle],['Thule — kayak carrier styles and loading options',roof]],
 related:rel([['kayak-canoe-cart-hull-fit-wheel-terrain-buying-guide.html','Kayak and Canoe Carts']],[['bowman-lake-state-park-cartop-paddle-family-guide.html','Bowman Lake Cartop Paddle']],[['family-boat-packing-list.html','Family Boat Packing List']])
},
{
 slug:'dillon-reservoir-boat-launch-frisco-dillon-ramp-status-planning-guide.html',
 title:'Dillon Reservoir With a Trailer: Verify the Ramp Before You Drive',
 seoTitle:'Dillon Reservoir Boat Launch: Dillon vs. Frisco Ramp Status',
 description:'Plan a Colorado Dillon Reservoir boat day around current Dillon and Frisco ramp notices, inspections, trailer routing and a shore fallback.',
 eyebrow:'Exploration · Colorado reservoir access',dek:'A marina can be open while its public ramp is closed. Confirm the right facility for the boat you’re bringing.',
 backHref:'destinations.html',backLabel:'Back to destinations',readTime:'6 minute read',
 hero:art('ramp-status-check','An abstract sloping boat-ramp symbol and a blank status board','Original launch-planning illustration. It does not depict Dillon, Frisco, a ramp layout or live facility status.'),
 card:{title:'An Open Marina Is Not an Open Ramp',label:'Check both launch notices',alt:'Generic sloping ramp symbol and blank status board',graphic:'Dillon ramp check',sub:'Status • inspection • return'},
 facts:[['Place','Dillon Reservoir, Colorado'],['Check separately','Dillon Marina and Frisco Bay Marina'],['Season','No 2027 ramp opening assumed'],['Backup','Plan an outing ashore']],
 disclosure:'Independent trip planner, no paid links. We did not inspect either ramp. Confirm current conditions, access and regulations with the managing agencies.',
 lede:'A pin for Frisco Bay Marina does not tell you if you can launch a trailer boat there. In 2026 the towns routed trailer launching to Dillon Marina during drought-related restrictions. Frisco’s planning notice says its public ramp may remain closed for 2027 if water levels are too low. Treat both as evidence to verify, not as a standing rule or a promise of access.',
 sections:[
 sec('Check the status that applies to your boat',grid(['Decision','Ask for a dated answer'],[
 ['Launch','Is the actual public trailer ramp open on the intended date, and will it accept your boat and trailer?'],
 ['Inspection','Where and when is the required check, what paperwork should you present, and what happens if the station is closed?'],
 ['Return','What are the latest retrieval time, inspection or check-out requirements, and current trailer parking arrangements?'],
 ['Shore plan','If there’s no suitable ramp or safe weather window, what shoreline activity will the whole group still enjoy?']
 ])+`<p>Check the <a href="${dillon}">Dillon ramp and trailer parking page</a> and <a href="${frisco}">Frisco’s launch update</a> as separate operating notices. Look for the date and the service being described. Slips, rentals and shore services can operate on a different schedule from a public trailer ramp. If Dillon’s notice is unavailable or does not clearly cover your date, call Dillon Marina at <a href="tel:+19704685100">970-468-5100</a>. Check Frisco’s own notice for its current contact and do not treat either notice as guaranteeing service at the other ramp.</p>`),
 sec('Keep a route for the rig, not just the car','<p>Denver Water says vehicles towing trailers may not use Dillon Dam Road. Use the posted route to your chosen ramp and confirm where to stage and park. Bring the required inspection documentation and follow the ramp staff’s instructions. An open ramp is not a substitute for a safe weather window, reliable retrieval or suitable crew equipment.</p>'),
 sec('Choose the fallback while everyone is still home','<p>Plan for a waterfront walk or another confirmed shore activity if the launch plan fails. Denver Water prohibits swimming at Dillon Reservoir; a shore backup is not a swim plan. Keep the on-water decision separate from the fact that you drove there. Use the <a href="reservoir-water-level-boat-ramp-launch-recovery-guide.html">reservoir drawdown and recovery guide</a>, <a href="clean-drain-dry-trailerable-boat-transfer-plan.html">clean, drain and dry plan</a> and <a href="family-boating-weather-plan.html">family weather plan</a> before any launch.</p>'+note('Historical 2026 notices and current planning language are labeled separately. No ramp depth, opening date or safe launch is predicted.'))
 ],
 sources:[['Town of Dillon — ramp, trailer parking and inspection',dillon],['Town of Frisco — current launch update',frisco],['Town of Frisco — 2026 operational notice',frisco26],['Denver Water — reservoir rules and road restrictions',water]],
 related:rel([['boat-trailer-safety-checklist.html','Trailer Safety Checklist']],[['reservoir-water-level-boat-ramp-launch-recovery-guide.html','Reservoir Ramp and Recovery Planning']],[['clean-drain-dry-trailerable-boat-transfer-plan.html','Clean, Drain and Dry'],['family-boating-weather-plan.html','Family Weather Plan']])
},
{
 slug:'great-lakes-ice-chart-concentration-thickness-shore-reading-guide.html',
 title:'Great Lakes Ice Charts: Ice Cover Is Not Ice Thickness',
 seoTitle:'Great Lakes Ice Charts: Concentration vs. Thickness',
 description:'Read a Great Lakes ice concentration map from shore: check the legend and date, separate cover from thickness, and compare days without claiming safe ice.',
 eyebrow:'Exploration · Winter map literacy',dek:'One number describes how much area is covered. It does not tell you how strong the ice is at the end of a pier.',
 backHref:'journal.html',backLabel:'Back to journal',readTime:'6 minute read',
 hero:art('great-lakes-ice-legend','A generic patchwork of filled squares beside a separate ruler symbol','Original explanatory illustration. Tiles are not observed ice, Great Lakes geography or an official chart legend.'),
 card:{title:'Read the Legend, Not Just the Color',label:'Try the shore-side exercise',alt:'Illustrative square tiles beside a ruler, not an ice map',graphic:'Ice cover ≠ thickness',sub:'Product • date • area'},
 facts:[['Use case','At-home chart reading'],['Concentration','Share of an area covered'],['Thickness','A different measurement or estimate'],['Limit','No finding of safe local ice']],
 disclosure:'Independent educational guide, no paid links. This is a shore-side exercise, not a navigation briefing or an assessment of ice safety.',
 lede:'A colored region on a Great Lakes ice chart is easy to overread. Before talking about what it means, ask which product you have and when it was issued. The National Ice Center provides daily concentration charts during the ice season as well as separate products for ice stage or estimated thickness. A broad analysis is not a measurement of the spot directly in front of you.',
 sections:[
 sec('Match the question to the product',grid(['If you need to know…','Read this first','What not to infer'],[
 ['How much of a mapped area has ice','A concentration product, with its own legend and date.','More coverage does not mean a stronger or thicker surface.'],
 ['What was estimated about the kind of ice','The product name and legend on the stage-of-development or thickness chart.','An estimated class is not a measured local minimum.'],
 ['How water temperature and ice are shown together','NOAA’s GLSEA description of the data sources and the map’s date.','A lake-surface analysis is not a forecast for a specific ramp, harbor or shoreline.']
 ])+'<p>NOAA describes GLSEA as a daily map of surface temperature and ice cover, with concentration data supplied by the National Ice Center. USNIC identifies its concentration, thickness and combination products separately. Do not transfer a color meaning across those maps. A blank or omitted area is not automatically an observation of open water; confirm coverage and legend.</p>'),
 sec('Try a three-minute comparison at home',`<p>Open the <a href="${nic}">National Ice Center’s Great Lakes chart page</a>. Pick the same concentration product and region on two available dates. Write the product, date or time shown, mapped area, legend class, and one thing the chart cannot tell you. If the chart type, region or scale changes, note that before comparing the two.</p><p>Example only: six shaded tiles in a ten-tile sketch illustrate six tenths of <em>area</em> covered. They give no measurement of the thickness at any tile. This is a definition exercise, not a conversion chart or an official symbol. Keep the whole-lake summary separate from the classes assigned to smaller areas.</p>`),
 sec('Keep the conclusion small','<p>A useful note says “published coverage changed in the area we compared,” not “the local ice is safe” or “the ramp will be clear tomorrow.” Do the exercise indoors. Do not go onto ice or set a boating route based on a concentration, stage or thickness product. If planning an actual outing, use applicable local notices and conditions and choose a shore alternative when uncertain.</p><p>For context see <a href="great-lakes-cold-water.html">Great Lakes cold-water planning</a>, the <a href="great-lakes-weather-planning.html">Great Lakes weather guide</a> and the <a href="nautical-chart-zoom-source-scale-tabletop-exercise.html">chart scale tabletop exercise</a>. The paper exercise should sharpen your questions, not make an outing decision for you.</p>'+note('The example is fictional. The publishers’ product definitions explain the terms; the article does not supply current ice conditions.'))
 ],
 sources:[['U.S. National Ice Center — Great Lakes concentration and other chart types',nic],['NOAA GLERL — Great Lakes Surface Environmental Analysis',noaa],['U.S. National Ice Center — Coast Guard District 9 chart distinctions',d9]],
 related:rel([['cold-weather-life-jacket-layer-fit-guide.html','Cold-weather Life Jacket Fit']],[['great-lakes-boating.html','Great Lakes Boating']],[['great-lakes-cold-water.html','Great Lakes Cold Water'],['great-lakes-weather-planning.html','Great Lakes Weather Planning']])
}
].map(p=>({...p,schemaType:'Article',datePublished:day,dateModified:day}));
