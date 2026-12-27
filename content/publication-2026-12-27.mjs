const date='2026-12-27';
const marine='https://www.heskins.us/products/marine-anti-slip-tape/';
const tape='https://www.heskins.com/marine';
const park='https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/presque-isle-state-park';
const fees='https://support.boatsetter.com/price-breakdown-and-fees';
const cancel='https://www.boatsetter.com/legal/cancellation_policy';
const s=(heading,body)=>({heading,body});
const table=(head,rows)=>`<div class="table-wrap"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([h,...v])=>`<tr><th scope="row">${h}</th>${v.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const art=(key,alt,caption)=>({key:key+'-hero',src:`assets/editorial/${key}-hero.webp`,alt,caption});
const note=value=>`<aside class="editor-note"><strong>Method and limits</strong><p>Primary references checked December 27, 2026. ${value}</p></aside>`;
const related=(guides,destinations,journal)=>({guides,destinations,journal});
const query='non abrasive marine anti slip boat step tread tape';
const paid=`<a class="affiliate-link" href="https://www.amazon.com/s?k=${encodeURIComponent(query)}" data-affiliate-product="${query}" rel="sponsored nofollow noopener" target="_blank">Compare nonabrasive marine step traction tape</a>`;

export const pages=[
{
 slug:'boat-step-traction-tape-barefoot-abrasive-fit-guide.html',
 title:'Boat Step Traction Tape: Match the Tread to the Foot and the Surface',
 seoTitle:'Boat Step Traction Tape: Barefoot vs. Abrasive Treads',
 description:'Choose a small-area marine traction tread by footwear, substrate, water exposure and the shape of the step; know when to skip tape.',
 eyebrow:'Authority-expansion · Deck traction',
 dek:'The right tread for a shod utility step can be the wrong one for a barefoot cockpit. Start with the step, not the roll.',
 backHref:'gear.html',backLabel:'Back to gear',readTime:'6 minute read',
 hero:art('step-tread-fit','Two separate rectangular material swatches: one ribbed and one stippled','Original material-swatch illustration. No tread model, step geometry or installation is shown.'),
 card:{title:'Match the Tread to the Foot',label:'Compare tread surfaces',alt:'Abstract ribbed and stippled traction-tape swatches',graphic:'Step tread fit',sub:'Footwear • substrate • water exposure'},
 facts:[['Scope','One sound step or landing'],['Choose','Barefoot versus shoe traffic'],['Verify','Exact substrate and exposure'],['Stop','Damage, flex or edge lift']],
 disclosure:'One paid retail-category link is included. Nautical Dream did not test these products. Boat and tread manufacturer instructions govern the fit and use.',
 lede:'A small patch can make a sound step easier to use, but it cannot make a damaged step safe. Take a close look at where the foot actually lands and what it wears. A wet barefoot cockpit step, a shod service step and a deep molded texture are three different buying problems, even on the same boat.',
 sections:[
 s('Read the step first','<p>Identify the existing surface: smooth gelcoat, sound paint, bare metal, molded texture or a replaceable factory pad. Check where seams, fasteners, hinges and drainage paths interrupt it. If the base flexes, has loose coating, feels soft, or shows cracks near load-bearing hardware, do not cover it. Ask the builder or a qualified marine repair technician to inspect the underlying step.</p><p>Trace the usable flat area on paper and show the landing to everyone who regularly boards. A roll cut to fit one foot does not solve a second foot landing on a sharp boundary. On a step shared by bare feet and shoes, confirm the exact tread is documented for both, not simply described as “high grip.”</p>'),
 s('Which texture fits?',table(['Tread type','Who it fits','What to verify'],[
 ['Nonabrasive marine tread','Bare feet or mixed footwear on a compatible, sound surface.','Verify wet-use conditions, bare-skin suitability, cleaner compatibility and whether the backing is approved for the exact finish.'],
 ['Mineral-grit tread','Shoe-only utility areas where both makers permit it.','Do not assume an industrial wet-floor product is suitable for a boat. Verify outdoor exposure and the exact surface; exclude barefoot, kneeling and skin-contact areas.'],
 ['Factory replacement tread','A step or platform with an existing shaped or molded pad.','Ask for the part and instructions by model and year. If the recess, curved lip or irregular base prevents full contact, skip generic tape.']
 ])+'<p>Heskins publishes a marine-specific nonabrasive product and downloadable specifications. Its marine applications overview distinguishes grit treads from softer products designed for different tasks. These are manufacturer references, not a ranking or evidence of independent testing.</p>'),
 s('Record four things before ordering','<ol><li>Step location, material and existing finish.</li><li>Flat bonding footprint and the locations that must stay clear, including drains and openings.</li><li>Typical footwear, splash and sun exposure, and products used to clean the area.</li><li>Written compatibility, preparation, installation temperature, waiting period before use and removal instructions from the exact product documentation.</li></ol><p>A waterproof face is not permission to fit a tread in an immersion zone. Request explicit guidance if the step is routinely submerged or if the boat manufacturer restricts adhesives. Do not use an unapproved solvent or primer to make an unsuitable backing stick.</p>'),
 s('Shop narrowly and inspect the edges',`<p>${paid}. Use retail listings to find candidates, then confirm the manual and material designation with the manufacturer. If retail search is unavailable or vague, use <a href="${marine}">Heskins’ marine tread specifications</a> as a direct reference and obtain the exact product instructions before buying.</p><p>Skip skateboard grip and generic indoor stair strips for a wet barefoot step. Skip any product without a documented mounting surface and exposure limits. After approved installation, check the patch during ordinary cleaning. If an edge lifts or the tread moves, take that step out of use until it is corrected.</p>`),
 s('Handle the bigger repair separately','<p>For widespread wear see the <a href="boat-deck-flooring-eva-woven-vinyl-carpet-guide.html">deck flooring guide</a>. A tape patch does not address poor handhold placement or a difficult boarding geometry; compare the <a href="boat-grab-handle-handrail-folding-boarding-assist-fit-guide.html">boarding handrail fit guide</a> and the <a href="boat-boarding-ladder-buying-guide.html">boarding ladder selection guide</a>.</p>'+note('This checklist is for choosing a localized tread, not for structural repair or approval of any particular installation.'))
 ],
 faqs:[{question:'Can I cover a cracked step with traction tape?',answer:'No. Have the underlying step assessed before covering a defect.'},{question:'Does a wet-rated tread suit bare feet?',answer:'Not necessarily. Match the exact documented surface and exposure to the people who will use it.'}],
 sources:[['Heskins — nonabrasive marine tread specifications',marine],['Heskins — abrasion and surface options for marine use',tape]],
 related:related([['boat-deck-flooring-eva-woven-vinyl-carpet-guide.html','Boat Deck Flooring'],['boat-boarding-ladder-buying-guide.html','Boat Boarding Ladders']],[['marinas.html','Marinas']],[['boat-passenger-seating-boarding-movement-guide.html','Boarding and Passenger Movement']])
},
{
 slug:'presque-isle-state-park-lagoon-launch-family-paddle-guide.html',
 title:'Presque Isle With Kids: A Lagoon Paddle, Not a Lake Erie Crossing',
 seoTitle:'Presque Isle Lagoon Launch: Erie Family Paddle Plan',
 description:'Plan a family outing from the Lagoon Launch at Presque Isle State Park in Erie, Pennsylvania, with a pre-set turnaround and a shore fallback.',
 eyebrow:'Exploration · Pennsylvania paddling',
 dek:'Use the state park map to keep the lagoon outing separate from the bay and open lake. Decide the turnaround before anyone gets in.',
 backHref:'destinations.html',backLabel:'Back to destinations',readTime:'6 minute read',
 hero:art('lagoon-turnaround-card','Two opposing arrows beside a paddle and three abstract water lines','Original paddle-planning illustration, not a photograph or map of Presque Isle. It depicts no actual route, shore or navigation mark.'),
 card:{title:'Give the Lagoon Paddle a Turnaround',label:'Plan the short outing',alt:'Paddle and turnaround arrows above abstract water lines',graphic:'Lagoon paddle plan',sub:'Map • turnaround • shore fallback'},
 facts:[['Place','Presque Isle State Park, Erie, PA'],['Access','Confirm the Lagoon Launch'],['Scope','Interior lagoon outing only'],['Fallback','Confirm the environmental center']],
 disclosure:'Independent planning guide, no paid links. The editorial desk did not paddle the route for this guide. Conditions and access can change.',
 lede:'Presque Isle gives a family more than one kind of water within the same park. That makes “let’s paddle Presque Isle” too loose a plan. Start with the park’s Lagoon Launch and its published map, and decide ahead of time that an interior lagoon trip ends before an unplanned entry into the bay or open Lake Erie.',
 sections:[
 s('Find the right access on the state map',`<p>Pennsylvania DCNR lists four launch areas and identifies the Lagoon Launch as suitable for small-to-medium craft. That description is not a promise about present water level, ramp surface, parking or an assisted transfer. Ask the park office at <a href="tel:+18148337424">814-833-7424</a> about the approach, access and any closure for your date. If you are not bringing a boat, confirm current rental arrangements directly; do not assume a concession or a suitable child-size life jacket will be available.</p><p>The agency prohibits internal-combustion engines in its defined interior lagoons: the continuous body of water between Misery Bay and Marina Lake, excluding Graveyard Pond. Use the agency’s rule and map together. The exception is not an instruction to operate elsewhere or a guarantee that the lagoon is traffic-free.</p>`),
 s('Write a short plan at the car',table(['Decision','Write down before launching'],[
 ['Access','Exact launch and current parking/transfer conditions. Leave the same ramp clear for other users.'],
 ['Boundary','A recognizable point confirmed on the official map that you will not pass. If you cannot identify the exit toward larger water, make the trip a shore outing.'],
 ['Turn and return','A turn time, an earlier turn trigger, the launch you expect to return to, and the person ashore who has those details.'],
 ['Cancel','Conditions outside the least experienced paddler’s ability, unsafe water temperature for the group’s preparation, unsuitable equipment or life-jacket fit, or uncertainty about getting back.']
 ])+'<p>Use the latest weather and park notices, then check conditions at the water instead of trusting the map to tell you what is sheltered. Everyone should wear a properly fitted Coast Guard-approved life jacket suitable for the activity. Follow current state requirements and keep the group together. Do not turn a wrong turn or a change in conditions into a bay crossing.</p>'),
 s('Give children a job that does not change the route','<p>Have a child find the return landmark on the official map while still ashore. On the water an adult owns location and return decisions. At the turnaround, children can notice whether wind, traffic or energy levels have changed. Seeing more of the park is optional; knowing where the ramp is and having time to land are not.</p>'),
 s('Keep an outing that works without launching',`<p>If the launch, weather or gear fails the check, ask about the <a href="${park}/trec">Tom Ridge Environmental Center</a> or choose a walk shown on the official park map. Confirm access and hours separately. For the next outing, use the <a href="family-boating-weather-plan.html">family boating weather plan</a>, the <a href="float-plan-guide.html">float-plan guide</a>, and the <a href="great-lakes-boating.html">Great Lakes hub</a> to distinguish a short sheltered-water visit from a trip on larger water.</p>`+note('The map and local restrictions come from DCNR. The worksheet is an editorial planning tool, not a navigation route or statement of current conditions.'))
 ],
 faqs:[{question:'Does this guide describe a Lake Erie crossing?',answer:'No. It covers an interior outing from the Lagoon Launch only and does not provide a navigation route.'},{question:'Can I assume the launch is usable because it appears on the map?',answer:'No. Verify access, current conditions, and the ability to return comfortably before you unload.'}],
 sources:[['Pennsylvania DCNR — Presque Isle launches and lagoon rules',park+'/boating'],['Pennsylvania DCNR — official park maps',park+'/maps'],['Pennsylvania DCNR — park office and current alerts',park],['U.S. Coast Guard — life-jacket selection and wear','https://www.uscgboating.org/recreational-boaters/life-jacket-wear-wearing-your-life-jacket.php']],
 related:related([['life-jackets-for-kids-guide.html','Life Jackets for Kids']],[['great-lakes-boating.html','Great Lakes Boating']],[['family-boating-weather-plan.html','Family Boating Weather Plan'],['float-plan-guide.html','Float Plan']])
},
{
 slug:'boat-rental-total-cost-quote-comparison-before-paying.html',
 title:'What Will the Boat Rental Actually Cost? A Two-Quote Worksheet',
 seoTitle:'Boat Rental Total Cost: Compare Two Quotes Before Paying',
 description:'Compare boat-rental quotes by fixed charges, estimated extras, deposit holds and cancellation exposure before putting money down.',
 eyebrow:'Exploration · Rental budgeting',
 dek:'Compare what you’ll spend, what the card must cover, and what you could lose if you cancel. Those are three different numbers.',
 backHref:'journal.html',backLabel:'Back to journal',readTime:'6 minute read',
 hero:art('rental-quote-three-numbers','Two abstract quote sheets and three separate amount boxes','Original quote illustration. It shows no actual platform checkout, currency amounts or rental offer.'),
 card:{title:'Compare Three Rental Numbers',label:'Copy the quote worksheet',alt:'Two illustrated quote sheets and three unpriced boxes',graphic:'Boat rental quote check',sub:'Spend • card hold • cancellation'},
 facts:[['Compare','Same trip and service'],['Spend','Fixed charges plus estimates'],['Separate','Hold from spend'],['Record','Cancellation and weather terms']],
 disclosure:'Independent consumer worksheet. No paid links, quoted market prices, legal conclusions or platform endorsements. Confirm the terms for the specific booking.',
 lede:'One quote can be cheaper at checkout and cost more by the time the boat is tied up. The useful comparison is between two written quotes for the same trip, with three separate figures: expected spend, cash or credit needed to cover the hold, and the amount at risk if plans change. A “day rate” is only one line.',
 sections:[
 s('Make the trips comparable','<p>Use the same date, duration from departure to return, party size, and required service. Captained and self-drive terms are not interchangeable. If one quote includes a captain or a different pickup point, record that difference; don’t erase it to make the price cells line up. Ask whether any mandatory payment is collected at the dock rather than at checkout.</p><p>Boatsetter’s fee guide shows examples such as fuel, a possible card hold and charges that may be collected in person. Getmyboat has separate operator pricing rules. These examples explain what to look for; neither establishes a default for an independent marina or any particular listing.</p>'),
 s('Copy this before you book',table(['Line to compare','Record for quote A and quote B'],[
 ['Fixed spend','Base rental plus mandatory captain, service, insurance, tax, launch or dock fees where applicable. Mark which amounts are already included to prevent double counting.'],
 ['Variable spend','Fuel policy, estimated range and basis, optional add-ons you actually need, and any charges handled outside checkout. Write “unknown,” not zero, for a required charge that hasn’t been quoted.'],
 ['Card or cash requirement','Payment now and later, any temporary hold or refundable deposit, when each is taken or released, and whether your payment method is eligible.'],
 ['Cancellation exposure','Amount you would lose under the written terms at the time you are likely to decide; distinguish a refund from a credit or reschedule.'],
 ['Weather and disputes','Who decides there is a weather cancellation; which charges are refunded; who documents fuel use or damage; and whom you contact.']
 ])+'<p>Expected spend is fixed cost plus a documented range for variable cost, not the total held on your card. An amount charged temporarily is still relevant to the family budget. If the terms do not say who releases it or when, ask before paying.</p>'),
 s('Try an example without guessing a real price','<p>Fictional numbers only: A is $380 fixed, $40–$80 estimated fuel and a $500 card hold. B is $445 fixed with fuel included and a $250 hold. A’s expected spend is $420–$460 and B’s is $445. The ranges overlap, while A needs $250 more available for the hold. Neither wins outright until you know the weather and cancellation terms.</p><p>Put two cancellation cases next to each other in writing: “we have to cancel the day before,” and “the operator cancels for weather.” Check whether the operator or platform must approve that determination, and what happens to fees and deposits in each case. An appealing forecast is not a substitute for the contract.</p>'),
 s('Ask one final question in writing','<blockquote>For this date, group and departure time, what is the total charged before departure, what can be charged later, what amount is held, and what happens if either party cancels?</blockquote><p>Save the dated quote and the version of the terms the provider applied. If a material line is unclear, set it aside as not comparable until answered. Once booked, switch to the <a href="family-rental-boat-check-in-handover-guide.html">rental check-in and handover guide</a>. See the <a href="boater-education-card-state-reciprocity-travel-record.html">operator eligibility travel record</a> before relying on an out-of-state credential and the <a href="family-boating-weather-plan.html">family weather planning guide</a> for a separate safety decision. Don’t let sunk cost determine whether you depart.</p>'+note('The calculation uses invented numbers solely to show the comparison method. Platform help pages are examples of terms to inspect, not a substitute for the specific booking agreement.'))
 ],
 faqs:[{question:'Should I include a refundable hold in the advertised price?',answer:'Track it as money or credit you need available, separately from expected trip spending. Check when deductions may apply.'},{question:'Does weather always produce a refund?',answer:'No general rule applies to every booking. Get the specific cancellation and weather terms in writing before paying.'}],
 sources:[['Boatsetter — fee categories and checkout examples',fees],['Boatsetter — cancellation policy',cancel],['Getmyboat — operator pricing disclosures','https://www.getmyboat.com/legal/member-agreement/']],
 related:related([['family-boat-packing-list.html','Family Boat Packing List']],[['choosing-weekend-boating-destination.html','Choose a Weekend Destination']],[['family-rental-boat-check-in-handover-guide.html','Rental Check-In and Handover'],['family-boating-weather-plan.html','Family Weather Plan']])
}
].map(p=>({...p,schemaType:'Article',datePublished:date,dateModified:date}));
