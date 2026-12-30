const day='2026-12-30';
const noaa='https://www.fisheries.noaa.gov/national/resources-fishing/catch-and-release-fishing-best-practices';
const net='https://www.frabill.com/collections/landing-nets/products/telescoping-folding-conservation-net-1657246';
const free='https://www.cwb.org/free-programs', sail='https://www.cwb.org/public-sail', hours='https://www.cwb.org/hourslocations', livery='https://www.cwb.org/rent';
const display='https://docs.raymarine.com/81406/en-US/latest/EngineData-C78CBE53.html';
const maintenance='https://yamahaoutboards.com/maintenance-matters/additional-tasks';
const faria='https://fariabeede.com/site_manuals/IS0011_C.pdf';
const sec=(heading,body)=>({heading,body});
const grid=(heads,rows)=>`<div class="table-wrap"><table><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([h,...v])=>`<tr><th scope="row">${h}</th>${v.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const art=(key,alt,caption)=>({key:key+'-hero',src:`assets/editorial/${key}-hero.webp`,alt,caption});
const note=t=>`<aside class="editor-note"><strong>Sources and limits</strong><p>Primary references checked December 30, 2026. ${t}</p></aside>`;
const rel=(guides,destinations,journal)=>({guides,destinations,journal});
const query='knotless rubber fishing landing net boat compact folding';
const paid=`<a class="affiliate-link" href="https://www.amazon.com/s?k=${encodeURIComponent(query)}" data-affiliate-product="${query}" rel="sponsored nofollow noopener" target="_blank">Compare compact knotless fishing landing nets</a>`;
export const pages=[
{
 slug:'fishing-landing-net-small-boat-hoop-mesh-handle-buying-guide.html',
 title:'Fishing Landing Nets for Small Boats: Match the Hoop, Mesh and Handle',
 seoTitle:'Small-Boat Fishing Landing Nets: Hoop, Mesh and Handle Fit',
 description:'Choose a fishing landing net that fits the target fish, your seated or standing reach and the space you can safely spare on deck.',
 eyebrow:'Authority-expansion · Fishing gear',
 dek:'The best fit is the net a crew member can reach and use without stepping over a rod or leaning out of the boat.',
 backHref:'gear.html',backLabel:'Back to gear',readTime:'6 minute read',
 hero:art('landing-net-fit','Outline of a fish landing net with a mesh bag and handle','Original landing-net illustration, not a photograph or a claimed fit for any retailer listing.'),
 card:{title:'Fit the Net to the Fish and the Deck',label:'Compare net features',alt:'Generic fishing landing net outline with mesh and handle',graphic:'Landing net fit',sub:'Hoop • mesh • reach'},
 facts:[['Scope','Recreational fish landing nets'],['Start with','Target fish and reachable water'],['Measure','Hoop opening and stowed length'],['Skip','Gear that blocks footing or steering']],
 disclosure:'One paid category text link. No hands-on testing was performed. Check the chosen model and applicable fishing rules.',
 lede:'A net can be roomy enough for the fish and still be wrong for a crowded family boat. Start with the angler’s likely catch and the helper’s normal position. The reach that works from a low kayak may not work from a higher gunwale, and a large net with no safe storage home is a problem on every outing.',
 sections:[
 sec('Compare net choices by the job',grid(['Choice','Who it fits','What to verify'],[
 ['Short fixed handle','Low-sided craft and a helper who can reach the water from a stable position.','The hoop clears the hull without overreaching. Full stowed length fits in the assigned space.'],
 ['Telescoping or folding model','Higher sides or a deck where a long fixed handle is impractical.','Collapsed length, how the joint locks, extension limits and how easily the intended helper can use it away from hooks.'],
 ['Rubber or soft knotless mesh','A crew prioritizing careful release.','Check the exact bag material and depth. A padded grip or rubberized coating does not by itself identify the bag material.']
 ])+'<p>NOAA Fisheries recommends a wet, soft knotless mesh or rubber landing net as part of careful release. Frabill’s product documentation is an example of why mesh type, opening, depth and handle style are separate specifications. Use exact model data rather than the headline in a listing.</p>'),
 sec('Make a fit record before ordering','<p>Write down the fish you are likely to land, the usable hoop opening and bag depth, and the designated net handler’s position. Check handle size both open and stowed. Sketch where the net sits between bites so the hoop and handle do not block walking space or trap a child between rods. If the handler would need to lean beyond a stable position, this setup does not fit.</p><p>Make sure the bag is appropriate to the fish you are targeting and rules where you fish. More depth is not automatically better: an oversized bag on a small boat adds material to manage around lures and knees. Skip a net with a questionable lock, inaccessible release mechanism or no confirmed storage position.</p>'),
 sec('Shop the category and practice the handoff',`<p>${paid}. Use only if the fit record points to compact knotless or rubber mesh. If retail search is unavailable, check <a href="${net}">the manufacturer’s product and size details</a> or the <a href="${noaa}">NOAA Fisheries release guidance</a> directly. Practice retrieving and putting away the unloaded net ashore without lures in play.</p><p>Before a fishing trip, pair it with the <a href="family-fishing-from-boat-hook-casting-deck-zone-plan.html">family casting-zone guide</a>, <a href="boat-fishing-line-hooks-trash-carry-back-plan.html">line and hook carry-back plan</a>, and <a href="fishing-boat-safety.html">fishing boat safety guide</a>. Keep handling and air exposure to a minimum for fish being released and follow local rules for the species and waterbody.</p>`+note('The fit record is editorial. It is not a product ranking, a catch guarantee or a substitute for fishery-specific rules.'))
 ],
 sources:[['NOAA Fisheries — release practices and landing-net materials',noaa],['Frabill — folding conservation net configuration and dimensions',net]],
 related:rel([['fishing-boat-buying-guide.html','Fishing Boat Buying Guide']],[['lake-champlain-guide.html','Lake Champlain']],[['family-fishing-from-boat-hook-casting-deck-zone-plan.html','Family Casting Zones'],['fishing-boat-safety.html','Fishing Boat Safety']])
},
{
 slug:'seattle-lake-union-center-wooden-boats-public-sail-peapod-family-plan.html',
 title:'Seattle’s Center for Wooden Boats: Public Sail, Peapod Row or Docks?',
 seoTitle:'Center for Wooden Boats Seattle: Public Sail vs. Peapod Row',
 description:'Plan a family Lake Union visit by distinguishing the volunteer-crewed Public Sail, the self-row Peapod program and a dependable no-boat visit.',
 eyebrow:'Exploration · Seattle lakefront',
 dek:'A volunteer ride, a rowboat you operate and a dock visit are three different outings. Pick the one your group can do.',
 backHref:'destinations.html',backLabel:'Back to destinations',readTime:'6 minute read',
 hero:art('lake-union-three-choices','Small sailboat, oar and dock symbols, arranged as three choices','Original options illustration, not a photograph or site map of Lake Union or a depiction of the center’s fleet.'),
 card:{title:'Pick the Lake Union Outing That Fits',label:'Compare the three visits',alt:'Simple sailboat, oar and dock symbols',graphic:'Lake Union visit choices',sub:'Volunteer ride • row • shore'},
 facts:[['Place','South Lake Union, Seattle'],['Boarding','Ask about your party and access'],['Availability','Confirm program and date'],['Fallback','Docks and exhibits when open']],
 disclosure:'Independent itinerary, no paid links. No ride, rental or visit was tested. Confirm current access and operating details with the center.',
 lede:'At the Center for Wooden Boats in Seattle, “free boating” can mean a short ride with volunteer crew or a different program in which visitors row the boat themselves. Each has its own availability. Plan a shore visit that is still worth taking even if the on-water part does not happen.',
 sections:[
 sec('Decide who operates the boat',grid(['Window','What to expect','Question to settle'],[
 ['Sunday Public Sail','A volunteer-crewed ride on selected dates. Spots are first come, first served and depend on the boats and crews available.','Is a sail confirmed on your date, when and where is sign-up, and can your whole party ride together?'],
 ['Public Peapod','A separate walk-up program on small rowboats that visitors operate. The center says availability is not guaranteed.','Is the livery running, will the party fit in one boat, and can the designated rower manage a return in current conditions?'],
 ['Docks and exhibits','A shore-side visit during applicable opening hours. No boarding or time slot is needed for the basic visit.','Are the indoor space and accessible portions of the docks open for the hours you can stay?']
 ])+`<p>Start with the <a href="${free}">center’s free-programs overview</a> and <a href="${hours}">official hours</a> for its South Lake Union campus at 1010 Valley Street. The overview lists a 2027 Public Sail calendar, while the dedicated ride page still lists 2026 dates. Ask the center to confirm the date and program details before committing to the trip. Do not assume an old sign-up time carries over.</p>`),
 sec('Ask about boarding before getting in line','<p>When a family member needs steadier boarding, room for a mobility aid, or help finding correctly sized flotation, describe the need before waiting. Crew, boat and dock layout can differ. Confirm who can assist and which transfer is feasible; let staff choose the safe option. Do not assume that a step-free path to the dock means step-free boarding.</p>'),
 sec('Make the no-boat version a real outing','<p>Set a time limit on the wait. If spots run out, pick a hull to study at the docks, find a boat-building detail in an exhibit, or check what is open ashore in Lake Union Park. Do not switch to independent rowing or sailing just to rescue the plan. For paid rentals the center describes a sailing checkout; that is not the volunteer ride and is optional for this itinerary.</p><p>See the <a href="wheelchair-passenger-family-boat-day-transfer-seating-plan.html">family boarding access checklist</a>, <a href="family-boating-weather-plan.html">family weather plan</a> and <a href="family-rental-boat-check-in-handover-guide.html">rental handover questions</a> when comparing other outings.</p>'+note('Program differences come from the operator. This is not a reservation, schedule guarantee or assessment of any particular boat’s access.'))
 ],
 sources:[['Center for Wooden Boats — free programs and 2027 calendar',free],['Center for Wooden Boats — Public Sail process',sail],['Center for Wooden Boats — Seattle hours and location',hours],['Center for Wooden Boats — livery and sailing checkout',livery]],
 related:rel([['life-jackets-for-kids-guide.html','Life Jackets for Kids']],[['finger-lakes-boating-museum-family-shore-day-hammondsport-guide.html','Finger Lakes Boating Museum']],[['family-rental-boat-check-in-handover-guide.html','Rental Boat Check-in'],['wheelchair-passenger-family-boat-day-transfer-seating-plan.html','Boarding and Transfer Checklist']])
},
{
 slug:'used-boat-engine-hours-dash-meter-serial-service-record-guide.html',
 title:'Used Boat Engine Hours: Verify What the Number Actually Measures',
 seoTitle:'Used Boat Engine Hours: Dash Meter, Engine Data and Records',
 description:'Compare a used boat’s dash hour reading, engine-sourced data and service history without treating any single number as proof of condition.',
 eyebrow:'Exploration · Used boat due diligence',
 dek:'Before judging “low hours,” ask what recorded the number, which engine it belongs to, and whether the records agree.',
 backHref:'journal.html',backLabel:'Back to journal',readTime:'6 minute read',
 hero:art('engine-hours-evidence','An abstract hourmeter beside separate service-record sheets','Original illustration, not a real meter reading, diagnostic record, interface or model configuration.'),
 card:{title:'Read Past the Hourmeter',label:'Build the evidence record',alt:'Abstract meter and two unfilled maintenance sheets',graphic:'Engine hours evidence',sub:'Source • serial • service'},
 facts:[['Scope','Before buying a used boat'],['Tie each record to','An engine serial number and date'],['Compare','Dash, supported engine data, invoices'],['Escalate','Disagreement or unknown history']],
 disclosure:'Independent buyer worksheet, no paid links or engine inspection. Product examples demonstrate different hour sources; diagnostic options depend on the exact engine.',
 lede:'Two boats advertised at the same engine hours may come with very different evidence. A reading from a dash meter is a data point, not the identity of the engine or proof that maintenance is current. Make the seller’s claim traceable to a device, a date and the actual engine you’re buying.',
 sections:[
 sec('Ask what ran the clock',grid(['Evidence','What it can tell you','What it cannot establish alone'],[
 ['Dash hourmeter','A reading from that instrument. Ask how it counts time and whether it was replaced.','The total usage of the installed engine, if the clock or engine has changed or if it counts a different kind of time.'],
 ['Engine-sourced reading, if supported','The reading from a documented compatible interface and the selected engine. Ask what the report measures and retains.','Condition, service history or whether every earlier component is still original.'],
 ['Dated invoices and log','Whether a serial-linked service record shows a plausible sequence and what work is documented.','Unrecorded work, missed intervals or results of a current test.']
 ])+'<p>Faria’s stand-alone hourmeter instructions identify an ignition-switched supply. Raymarine’s documentation gives a separate example: its display can show engine hours received over the network, which may require a compatible gateway. A digital-looking screen is not enough to identify the data source. Ask a qualified technician how the installed system measures time; do not open or wire an instrument to find out.</p>'),
 sec('Write down a comparable record for each engine','<ol><li>Engine make, model and serial number; on a multi-engine boat label each position.</li><li>Dashboard reading, date and display identity.</li><li>Qualified technician’s supported reading, date and explanation of what the exact system records.</li><li>Prior service receipts with dates, logged hours, work performed and any meter, engine or relevant control-module replacement.</li><li>What remains unknown and the specific question to resolve before accepting the boat.</li></ol><p>A discrepancy is a question, not proof of fraud. For example, a replacement dash meter can have a shorter history than the motor. Do not average the numbers or infer one motor’s hours from the other. If the two records cannot be reconciled, keep them separate and label the hours unverified.</p>'),
 sec('Use condition and documented service to make the decision','<p>Get the manufacturer’s maintenance schedule for the exact engine and look for work due by time as well as usage. Don’t set a universal “too many hours” cutoff. Low hours with poor documentation are not a substitute for a survey or mechanical assessment. If access, data or condition cannot be verified, make acceptance contingent on qualified inspection and a proper sea trial, or walk away.</p><p>Use the <a href="used-boat-inspection-checklist.html">used boat inspection checklist</a> for the broader evaluation, the <a href="used-boat-sea-trial-checklist.html">sea trial checklist</a> for operation, and the <a href="buying-used-boat-in-winter-survey-sea-trial-contingency-guide.html">winter purchase contingency guide</a> if a trial must wait.</p>'+note('This is a worksheet for comparing evidence, not instructions for retrieving or changing engine data.'))
 ],
 sources:[['Raymarine — display engine data and gateway compatibility',display],['Yamaha Outboards — model-specific maintenance schedules',maintenance],['Faria Beede — stand-alone hourmeter documentation',faria]],
 related:rel([['used-boat-inspection-checklist.html','Used Boat Inspection']],[['lake-champlain-guide.html','Lake Champlain']],[['used-boat-sea-trial-checklist.html','Used Boat Sea Trial'],['buying-used-boat-in-winter-survey-sea-trial-contingency-guide.html','Winter Purchase Contingencies']])
}
].map(p=>({...p,schemaType:'Article',datePublished:day,dateModified:day}));
