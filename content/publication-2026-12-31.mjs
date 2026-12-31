const sized='https://www.aquabound.com/pages/kayak-paddle-sizing-guide';
const angler='https://www.bendingbranches.com/pages/kayak-fishing-paddle-sizing-guide';
const danger='https://www.tva.com/environment/lake-levels/hazardous-waters';
const releases='https://www.tva.com/Environment/Recreation/Recreation-Release-Schedules';
const levels='https://www.tva.com/environment/lake-levels';
const species='https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=1068';
const records='https://nas.er.usgs.gov/viewer/omap.aspx?speciesID=1068';
const sightings='https://nas.er.usgs.gov/sightingreport.aspx';
const section=(heading,body)=>({heading,body});
const art=(key,alt,caption)=>({key:key+'-hero',src:'assets/editorial/'+key+'-hero.webp',alt,caption});
const card=(title,label,alt,graphic,sub)=>({title,label,alt,graphic,sub});
const related=(guides,destinations,journal)=>({guides,destinations,journal});
const table=(headers,rows)=>'<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([h,...v])=>'<tr><th scope="row">'+h+'</th>'+v.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const query='two piece recreational kayak paddle';
const paid='<a class="affiliate-link" href="https://www.amazon.com/s?k='+encodeURIComponent(query)+'" data-affiliate-product="'+query+'" rel="sponsored nofollow noopener" target="_blank">Compare two-piece recreational kayak paddles</a>';
export const pages=[
{
 slug:'recreational-kayak-paddle-length-blade-ferrule-fit-guide.html',
 title:'How to Size a Recreational Kayak Paddle: Width, Seat and Stroke',
 seoTitle:'Recreational Kayak Paddle Sizing: Width, Seat and Stroke',
 description:'Measure boat width and account for seat height, paddler reach and stroke before comparing fixed-length and adjustable two-piece kayak paddles.',
 eyebrow:'Authority-expansion · Paddling gear',
 dek:'Measure the kayak you own. Then fit the paddle to the seat and person that will use it.',
 backHref:'gear.html',backLabel:'Back to gear',readTime:'5 minute read',
 hero:art('rec-kayak-paddle-fit','Two opposing kayak paddle blades on one shaft with a center joint','Original diagram of a generic two-piece kayak paddle. Not a brand, product listing or sizing template.'),
 card:card('Size a Recreational Kayak Paddle','Compare paddle fit','Two-bladed kayak paddle outline with a central joint','Kayak paddle fit','Width / seat / stroke'),
 facts:[['Use case','Primary paddle for recreational flatwater kayaking'],['Measure first','Boat width and paddler height'],['Check next','Seat position, reach and normal stroke'],['Do not assume','One length fits the whole family']],
 disclosure:'One paid category link. Choices are based on manufacturer documentation and fit criteria, not hands-on testing or a retailer ranking.',
 lede:'A paddle that feels fine in a narrow rental kayak can clip the sides of a wider sit-on-top. The mistake is ordering by height alone—or buying a longer paddle to fix a problem caused by seat setup or technique. Fit the shaft and blades to the person and the boat as a pair.',
 sections:[
 section('Make a fit note before opening a retailer listing','<ol><li><strong>Write down the boat and seat:</strong> find the manufacturer’s maximum hull width, or measure the widest part. Note whether the seat has more than one supported position. Fittings and soft gear should not be in the paddle path.</li><li><strong>Write down the paddler:</strong> record height, intended seating position and who actually uses the boat. For a tandem, record the front and rear paddlers separately.</li><li><strong>Choose the appropriate maker chart:</strong> start with the recreational chart for the exact paddle line. Aqua Bound treats height and width as the starting inputs, not the full answer; seat height and the angle of the stroke can change the decision.</li><li><strong>Write down a trial pair:</strong> if you sit between options, arrange to compare two neighboring lengths in the same kayak rather than guessing from a current paddle of unknown size.</li></ol>'),
 section('Compare the compromises, not the marketing tier',table(['Choice','Who it fits','Check before paying'],[
 ['Fixed-length, two-piece','One primary paddler, one usual seat height, predictable storage.','Printed overall length, locked joint, actual packed dimensions and whether the listed shaft diameter fits the intended hand.'],
 ['Adjustable length','Two documented fit lengths or a seat with distinct paddling positions.','Usable minimum and maximum, whether both fit lengths actually fall inside it, locking procedure and whether it adjusts length, blade angle or both.'],
 ['Smaller blade or slimmer shaft','A paddler who cannot comfortably control a large blade or grip the current shaft.','Try the actual grip and blade loading. A smaller shaft and a smaller blade are separate features.'],
 ['Lighter construction','Someone who paddles often enough to value reduced swing effort.','Compare actual weights at the required length and consider replacement cost; lighter is not a substitute for fit.']
 ])+'<p>Bending Branches uses a separate chart for fishing kayaks, where wide hulls and raised seats change the fit problem. Don’t copy its fishing-boat numbers to a narrow recreational boat. Blade angle adjustment (feather) is not the same as shaft length adjustment. A two-piece joint may do either, both, or neither.</p>'),
 section('Borrow before upgrading','<p>Ask an outfitter for a supported fitting or flatwater demo, with the actual seat height and normal life jacket. Change only one thing at a time. Compare whether you can make repeatable strokes without hitting the hull or twisting and reaching to force the blade into the water. Use the outfitter’s judgment for conditions, supervision and technique. An oversize adult paddle for a child to “grow into” is not equivalent to fitting both users.</p><p>Reject vague listings with no usable dimensions or joint instructions. Skip a premium material upgrade if the current paddle fits and the inconvenience is actually transport or ramp access. If a joint cannot lock or a shaft is damaged, stop using it and ask the manufacturer about replacement or approved service; don’t improvise a joint repair.</p>'),
 section('Shop only after confirming the fit','<p>'+paid+' if the measurements point to that category. Select and verify the actual length and joint before paying. If retail search is unavailable, use the <a href="'+sized+'">manufacturer’s sizing guide and dealer route</a> to arrange a comparison. This guide is for a primary kayak paddle, not a substitute for <a href="boat-backup-paddle-oar-buying-guide.html">a powered boat’s backup propulsion plan</a>.</p>')
 ],
 sources:[['Aqua Bound — recreational sizing, seat and stroke factors',sized],['Bending Branches — fishing kayak widths, seat height and ferrules',angler]],
 related:related([['kayak-canoe-cart-hull-fit-wheel-terrain-buying-guide.html','Kayak Cart Fit'],['kayak-roof-carrier-j-cradle-saddle-crossbar-fit-guide.html','Kayak Roof Carrier Fit']],[['moreau-lake-state-park-family-kayak-guide.html','Moreau Lake Paddle Planning']],[['cold-water-boating-go-no-go-immersion-recovery-plan.html','Cold-Water Go/No-Go']])
},
{
 slug:'boating-below-dam-tailwater-release-schedule-no-go-guide.html',
 title:'Boating Below a Dam: Read the Release Schedule Without Relying on It',
 seoTitle:'Boating Below a Dam: Tailwater Release Schedule No-Go Guide',
 description:'Distinguish a posted dam release from a measured flow and an official closure, then choose an independent fallback if your route is uncertain.',
 eyebrow:'Authority-expansion · On-the-water planning',
 dek:'A release schedule tells you what an operator plans, not whether your stretch of river is safe.',
 backHref:'journal.html',backLabel:'Back to journal',readTime:'5 minute read',
 hero:art('tailwater-source-check','Calendar and a warning triangle paired as separate information sources','Original planning symbols. Not a dam, warning sign, release chart, map or route.'),
 card:card('Planning Below a Dam?','Use the no-go checklist','Calendar outline next to a warning triangle','Below the dam','Schedule / warnings / fallback'),
 facts:[['Scope','Recreation downstream of a dam'],['First call','Facility operator or managing agency'],['Keep separate','Planned release, observed flow and posted restrictions'],['Fallback','Independent shore plan or suitable flatwater outing']],
 disclosure:'Independent planning worksheet; no paid links. Not a route recommendation, forecast, flow threshold or whitewater instruction.',
 lede:'A calm riverbank and an empty line on a schedule are not a launch decision. A tailwater is the stretch downstream of a dam. TVA warns that water can be released with little warning, schedules can change, and hazards can persist downstream. Decide where you will go instead before the group is standing beside the river with boats and fishing gear.',
 sections:[
 section('Read three different kinds of information',table(['Source','What it answers','What it does not settle'],[
 ['Operator’s schedule','What release the operator plans at the named facility, for the listed date and time.','Whether the schedule changed, when water reaches your particular access point, or whether a blank means no release.'],
 ['Observed water data','What a particular monitoring station measured at a particular time.','Conditions at every reach, travel time of a release, suitability of a shoreline, or a safe level for your group.'],
 ['Operator alerts and posted closures','Current restrictions, warnings and instructions that apply to the facility or reach.','A guarantee of safety outside a marked line or before a warning sounds.']
 ])+'<p>TVA’s release directory is an example of an operator source, not a national schedule. For a different river, find the actual owner or managing agency. Reservoir elevation and downstream flow describe different things; do not substitute the upstream lake number for the downstream reach.</p>'),
 section('Fill out the no-go card at home','<ol><li><strong>Name the reach:</strong> write the dam, river, intended access and take-out (if applicable). Confirm the managing agency and whether the route is downstream of more than one structure.</li><li><strong>Record the source:</strong> write the operator’s link or phone, time checked, date and time zone of the release information, any separate closure notices and the gauge location if you consult one.</li><li><strong>Ask about the exact access:</strong> if any information conflicts, ask the operator or managing agency which notice applies. Don’t estimate a downstream arrival time from a posted start time or copy a flow threshold from a different reach.</li><li><strong>Name the fallback:</strong> choose a lawful shore stop outside restricted areas, or a separate flatwater trip suitable for the crew with its own checks. Unclear information, missing local knowledge, unexpected changes or a closure end the original plan.</li></ol>'),
 section('At the access, the official warning wins','<p>Read signs before unloading. Obey closures and barriers; keep out of restricted water. TVA uses multiple warnings, including horns, lights and buoys, and directs people to leave the affected area when warnings activate. Other agencies can use different systems. Do not wait for a siren or try to verify a rising release from a rock, bar or launch edge. Have the entire group switch plans if any warning applies or conditions don’t match what you confirmed.</p><p>If the outing actually depends on scheduled whitewater, this worksheet does not prepare anyone to run it. Arrange qualified local instruction or a reputable guided trip for the specific reach and skill level. A first family paddle is a different outing.</p>')
 ],
 sources:[['TVA — operating hazards, restrictions and warnings',danger],['TVA — recreation release directory',releases],['TVA — operator water information',levels]],
 related:related([['life-jackets-for-kids-guide.html','Fit a Child’s Life Jacket']],[['j-percy-priest-lake-anderson-road-day-use-family-boat-launch-guide.html','Separate Lake Outing Example']],[['reservoir-water-level-boat-ramp-launch-recovery-guide.html','Reservoir Ramp Decisions'],['family-boating-weather-plan.html','Family Weather Plan']])
},
{
 slug:'freshwater-jellyfish-lake-sighting-observation-guide.html',
 title:'Freshwater Jellyfish in a Lake? Make a Sighting Record, Not a Guess',
 seoTitle:'Freshwater Jellyfish in a Lake: What to Record and Check',
 description:'Use a shore-based observation card and USGS records to document a possible freshwater jellyfish without handling it or promising a positive identification.',
 eyebrow:'Exploration · Inland lake natural history',
 dek:'A translucent bell is a clue, not a species confirmation. Record what moved and where you saw it.',
 backHref:'journal.html',backLabel:'Back to journal',readTime:'5 minute read',
 hero:art('lake-jelly-sighting-notes','A field notebook page and camera outline','Original illustration of an observation record, not a photo, species diagram or actual sighting.'),
 card:card('A Jellyfish in Fresh Water?','Make the sighting record','Field notebook and camera symbols','Lake sighting notes','Observe / record / verify'),
 facts:[['Question','What did we actually see?'],['Observation','From a stable legal shore spot'],['Record','Time, place, motion and original media'],['Report status','Possible until reviewed']],
 disclosure:'No paid links, verified sighting, collection or field test. This is an observation aid, not a species key or water-quality advisory.',
 lede:'A small translucent bell pulsing near a dock can make a familiar lake feel new. USGS tracks the freshwater jellyfish Craspedacusta sowerbii in its Nonindigenous Aquatic Species database. Its records are a useful starting point when a family brings back an odd video. They are not a calendar of where to find one next weekend.',
 sections:[
 section('What to write down when you notice one','<p>From a stable, permitted shore spot, watch for a few seconds. Was there a repeated pulse? Did the outline change shape or simply move with the surface? Record what you saw, including the parts you could not resolve. A reflection, drifting debris or something too small to distinguish in a clip belongs in the “not sure” column. If you can’t observe without leaning over, boarding, reaching into the water or blocking a launch, let the observation go.</p>'),
 section('Copy this four-line sighting card',table(['Line','What to capture'],[
 ['Where and when','Waterbody, public shore reference, date and local time. Keep precise coordinates for the agency if needed, not a public post with faces or private locations.'],
 ['What was visible','Shape, approximate count and what the group actually saw move. If size or depth was unclear, write unknown rather than inventing a number.'],
 ['Evidence','Keep a short original clip or image if safely available; take a wider context image from the same spot. Don’t add a ruler, touch anything or move it to get a sharper shot.'],
 ['What remains uncertain','List glare, distance, moving water or no clear view. Label the record possible, not confirmed.']
 ])+'<p>Give one child the observer role and another the note-taking job. Have them describe the motion separately before deciding whether their accounts agree. Keep the sighting record even without a usable photo: the useful result may be learning what evidence was missing.</p>'),
 section('Use the official records for context','<p>Check the <a href="'+species+'">USGS species profile</a> and <a href="'+records+'">observation map</a>. A pin is documentation of a record, not a measure of abundance, a guarantee the animal is still present, or permission to visit. No pin does not prove absence. Open nearby records and check the observation date and location instead of assuming all points represent a current population.</p><p>If the evidence is useful, an adult can use the <a href="'+sightings+'">USGS sighting form</a>, explain the uncertainty and review the privacy terms before attaching original media. Do not collect or transport an organism or lake water for this activity. A possible sighting alone does not establish whether it is safe to swim; follow local rules and advisories separately.</p>'),
 section('Choose the ordinary trip first','<p>Don’t plan a launch around a dot on a map. Make it a five-minute optional stop on a day you would take anyway. If the water is murky or the dock is busy, put the camera away and make a different observation from shore. The <a href="lake-clarity-secchi-disk-family-observation-log.html">lake-clarity log</a> is a separate activity with a different question; it does not confirm species.</p>')
 ],
 sources:[['USGS — freshwater jellyfish species profile',species],['USGS — observations and map limitations',records],['USGS — voluntary nonindigenous aquatic species sighting form',sightings]],
 related:related([['life-jackets-for-kids-guide.html','Life Jackets for Kids']],[['canadice-lake-small-boat-family-boating.html','Canadice Lake Family Boating']],[['responsible-wildlife-viewing-from-boat-guide.html','Low-Pressure Wildlife Viewing'],['kids-family-boat-logbook-weather-wildlife-maintenance-guide.html','Family Boat Logbook']])
}
].map(p=>({...p,schemaType:'Article',datePublished:'2026-12-31',dateModified:'2026-12-31'}));
