const camco='https://camcooutdoors.com/products/tastepure-25-drinking-water-hose-1-2-id-e-f-llc';
const nsf='https://www.nsf.org/knowledge-library/nsf-ansi-standard-61-drinking-water-system-components-health-effects';
const park='https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/find-a-park/nockamixon-state-park';
const rules='https://www.pa.gov/agencies/fishandboat/boating/basics/equipment/life-jackets';
const irs='https://www.irs.gov/forms-pubs/about-form-1098-c';
const exempt='https://www.irs.gov/charities-non-profits/tax-exempt-organization-search';
const deductions='https://www.irs.gov/publications/p526';
const section=(heading,body)=>({heading,body});
const art=(key,alt,caption)=>({key:key+'-hero',src:'assets/editorial/'+key+'-hero.webp',alt,caption});
const card=(title,label,alt,graphic,sub)=>({title,label,alt,graphic,sub});
const related=(guides,destinations,journal)=>({guides,destinations,journal});
const table=(headers,rows)=>'<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([h,...v])=>'<tr><th scope="row">'+h+'</th>'+v.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const query='potable drinking water fill hose marine RV';
const paid='<a class="affiliate-link" href="'+camco+'" data-affiliate-product="'+query+'" rel="sponsored nofollow noopener" target="_blank">Compare potable drinking-water fill hoses</a>';
export const photo={
 creator:'Dan Kirby Photography',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',
 sourceUrl:'https://commons.wikimedia.org/wiki/File:Lake_Nockamixon_Marina.jpg',
 originalUrl:'https://upload.wikimedia.org/wikipedia/commons/e/e1/Lake_Nockamixon_Marina.jpg'
};
export const pages=[
{
 slug:'boat-potable-water-fill-hose-buying-guide.html',
 title:'Boat Drinking-Water Fill Hoses: What to Buy for a Marina Refill',
 seoTitle:'Boat Drinking-Water Hose: Marina Fill and Fit Guide',
 description:'Choose a dedicated potable-water hose for an onboard tank: match the fill type, measure the marina reach, and keep the ends away from sanitation gear.',
 eyebrow:'Authority-expansion · Boat gear',
 dek:'Buy the shortest drinking-water hose that reaches your fill without pulling taut, then give it a clean place to live.',
 backHref:'gear.html',backLabel:'Back to Gear',readTime:'5 minute read',
 hero:art('potable-fill-hose','A coiled hose with two threaded ends beside a water droplet symbol','Original category illustration. The droplet denotes the intended use, not a certification mark; no fitting or product model is depicted.'),
 card:card('Fit a Drinking-Water Fill Hose','Compare hose fit','Coiled hose and water droplet icons','Potable fill hose','Source / reach / storage'),
 facts:[['Use case','Temporary transfer from a verified potable marina tap'],['Measure first','Reach along a safe route to the boat'],['Verify','Hose and connector suitability for drinking-water contact'],['Not covered','Permanent pressurized hookups or tank sanitation procedures']],
 disclosure:'One paid category link, shown after the fit checks. This guide is based on published documentation, not hands-on testing.',
 lede:'The wrong hose may fit the marina spigot perfectly. Fit is only one check. The supply must be potable, every part of the temporary transfer path must be suitable for drinking water, and the boat’s manual must allow the way you intend to fill.',
 sections:[
 section('Walk the hose route before you order','<p>At your usual berth, trace the safe path from a confirmed drinking-water tap to the freshwater fill. Follow the practical path around dock cleats and access points, not the straight-line distance over the water. Leave slack for normal boat movement while attended; don’t run a hose across a shared walkway without marina permission. Note tap thread and clearance under the handle. Identify the freshwater fill from the label and boat manual, especially if fuel and waste fittings are nearby. Never guess by cap color or connect to an unlabeled outlet.</p>'),
 section('Choose the least hose you will actually use',table(['Option','Good fit','Check before buying'],[
 ['Short conventional hose','One familiar tap close to the fill.','Published potable-use claim for that exact assembly; end fittings; bend clearance; enough length without a taut line.'],
 ['Longer conventional hose','A verified tap is routinely farther away.','Storage and carrying bulk, a routing plan that stays clear of traffic, and the clearance needed to use both ends.'],
 ['Pack-flat or compact drinking-water hose','A small locker and occasional marina visits.','Exact assembly and fittings rated for potable contact; unfurling instructions and usable reach in the actual dock layout.'],
 ['No dedicated hose','Day boat with no freshwater tank or no verified potable tap.','Carry a separate supply of drinking water; a refill system adds nothing if you won’t use it.']
 ])+'<p>Color, “food grade” in a marketplace headline, and a listing photo are not proof of suitability. Look for a documented drinking-water use and, where claimed, verify any certification for the exact model and components. NSF explains that NSF/ANSI/CAN 61 addresses health effects from substances imparted by drinking-water components; it is not a water-treatment claim or proof the marina tap is safe.</p>'),
 section('Keep the transfer path separate','<p>Ask marina staff which tap is potable; a washdown or pump-out-area hose is not a substitute. Use a dedicated hose and any maker-approved potable fittings. Keep the ends off the dock and out of standing water. Drain and stow the hose as the maker directs in a clean compartment, away from sanitation equipment and cleaners. A hose suitable for drinking water does not sanitize an onboard tank. If the source or tank is suspect, use a separate known potable supply, follow the boat builder’s instructions, and ask a qualified marine technician about unknown plumbing, contamination or a permanently plumbed connection.</p>'),
 section('Compare only after you know the fit','<p>'+paid+' if you need one. Check the actual length, hardware and intended use in the listing before ordering. For a non-retailer fallback, use <a href="'+camco+'">Camco’s manufacturer listing</a> to see how an exact hose model states its length and diameter. Do not substitute a garden hose or a waste-service hose because either happens to reach.</p>')
 ],
 sources:[['NSF — drinking-water component standard and scope',nsf],['Camco — example exact-model hose specifications',camco]],
 related:related([['boat-washdown-hose-nozzle-coil-flat-standard-buying-guide.html','Washdown Hose Fit: Separate Use'],['marine-refrigeration-guide.html','Marine Refrigeration']],[['lake-nockamixon-family-boating-launch-choice-guide.html','Lake Nockamixon Launch Planning']],[['small-cruiser-provisioning.html','Provision a Small Cruiser'],['boat-holding-tank-pumpout-no-discharge-guide.html','Plan a Separate Pump-Out']])
},
{
 slug:'lake-nockamixon-family-boating-launch-choice-guide.html',
 title:'Lake Nockamixon With Family: Choose a Launch Before You Tow',
 seoTitle:'Lake Nockamixon Boating: Marina, Haycock or Three Mile Run',
 description:'Compare Lake Nockamixon launches, Pennsylvania permit and life-jacket rules, and a shore fallback for a family small-boat outing.',
 eyebrow:'Authority-expansion · Pennsylvania lakes',
 dek:'Pick the launch that suits your craft and your return, not just the one that saves a few minutes in the car.',
 backHref:'destinations.html',backLabel:'Back to Destinations',readTime:'5 minute read',
 hero:art('nockamixon-marina-launch','Sunrise reflected between rows of moored boats at Lake Nockamixon Marina','Lake Nockamixon Marina, photographed in 2012 by Dan Kirby Photography (CC BY-SA 3.0; cropped and converted to WebP). Historical marina view, not a ramp photo or current conditions.'),
 card:card('Choose a Lake Nockamixon Launch','Plan your launch','Rows of moored boats frame the sunrise at Lake Nockamixon Marina'),
 facts:[['Location','Nockamixon State Park, Bucks County, Pennsylvania'],['Motor ceiling','20 hp / 15 kW per PA DCNR'],['Launch options','Five public areas; compare your approach and return'],['Winter default','Shore day if you cannot confirm safe water and ramp conditions']],
 disclosure:'No booking or paid links. Park maps and rules are the reference; no live ramp condition or personal trip is implied.',
 lede:'A family outing can fail before the first line comes off: the outboard is over the lake limit, the hand-launch crew picked a busy trailer ramp, or the ramp that looked convenient on a map has no manageable exit in the day’s wind. Solve those separately.',
 sections:[
 section('Pick two candidates, then check the actual access',table(['Launch candidate','Why start here','What the location does not guarantee'],[
 ['Marina','DCNR identifies it as the park’s largest ramp. Start here on the map if space to maneuver matters.','No promise of a free slip, trailer space on arrival or simple approaches among other traffic.'],
 ['Tohickon','Compare it with the marina for a sailboat outing; DCNR identifies both as popular with sailboats.','Check the rigging area, overhead clearance along the entire tow and rigging route, and current access directly.'],
 ['Three Mile Run or Haycock','DCNR lists them as popular with motorboats, kayaks and inflatables. Compare the approach from home and the return crossing you’d actually face.','Not quiet-water guarantees. Watch the ramp briefly from a safe shore spot; move or stop if traffic or footing is wrong.']
 ])+'<p>Use the official park map for access roads and the day’s chosen shoreline. Don’t confuse the park office address with your ramp. Ask about closures, plowing, dock installation or removal and accessible boarding or restroom facilities where those affect your crew. Published access hours do not guarantee a cleared or usable winter ramp.</p>'),
 section('Check the boat before loading it','<p>DCNR posts a 20 hp / 15 kW motor maximum. If your exact installation raises questions (including a larger fitted motor you intend not to use), ask the park before towing; don’t assume an idle motor is accepted. Motorboats must display current registration. For an unpowered boat, DCNR lists registration or an accepted PA launch or mooring permit. Check the current requirements and any operator credentials with the agencies for your exact boat and operator.</p><p>Wear properly fitted, activity-appropriate USCG-approved life jackets. In Pennsylvania, the November 1–April 30 cold-weather rule covers people underway or at anchor in boats under 16 feet and in canoes, kayaks and paddleboards. Child and activity-specific rules also apply; check PFBC’s current guidance. The legal minimum is not a cold-water plan.</p>'),
 section('Plan the return while still at home','<ol><li>Compare wind and conditions at launch and at the time you expect to recover; reject a plan that depends on a crossing your crew can’t reverse.</li><li>Put a conservative turnaround time, a phone contact and the exact ramp on your <a href="float-plan-guide.html">float plan</a>. Keep the first outing short enough to change your mind early.</li><li>Pick a permitted shore alternative from the park map. If access is closed, the crew lacks proper gear, or the ramp is icy, skip the launch rather than trying a less familiar ramp under pressure.</li></ol><p>Anyone planning to rent or use a transient slip should check availability, hours and fees with the park or operator before counting on it. No rentals, slips or launch conditions are confirmed here.</p>')
 ],
 sources:[['PA DCNR — Nockamixon launch areas, motor limit and permits',park+'/boating'],['PA DCNR — park notices, contact and maps',park],['Pennsylvania Fish and Boat Commission — life-jacket rules',rules]],
 related:related([['life-jackets-for-kids-guide.html','Fit a Child’s Life Jacket']],[['beltzville-state-park-family-boat-beach-day-plan.html','Beltzville Family Boat and Beach Day'],['presque-isle-state-park-lagoon-launch-family-paddle-guide.html','Presque Isle Lagoon Paddle']],[['how-to-evaluate-boat-ramp.html','Evaluate an Unfamiliar Ramp'],['family-boating-weather-plan.html','Set Your Weather Limits']])
},
{
 slug:'donating-a-boat-charity-title-pickup-1098-c-checklist.html',
 title:'Donating a Boat? Check the Charity, Title and Pickup Before You Sign',
 seoTitle:'Boat Donation Checklist: Charity, Title, Pickup and 1098-C',
 description:'A pre-pickup checklist for donating a U.S. recreational boat: verify the charity, resolve boat and trailer paperwork, and track the tax acknowledgment.',
 eyebrow:'Exploration · Boat ownership',
 dek:'Get the recipient, the transfer paperwork and the pickup terms in writing before handing over the keys.',
 backHref:'journal.html',backLabel:'Back to Journal',readTime:'5 minute read',
 hero:art('boat-donation-file','A boat silhouette above two check-marked document folders','Original illustration of the paperwork workflow, not a title, tax form, appraisal, or charity endorsement.'),
 card:card('Build a Boat Donation File','Use the pickup checklist','Boat outline and two document folders','Boat donation file','Recipient / title / pickup'),
 facts:[['Use case','U.S. recreational boat offered to a charity'],['Verify first','Recipient’s legal name and eligibility'],['Separate','Boat, trailer and any separately titled equipment'],['Keep','Signed transfer evidence and any tax acknowledgment']],
 disclosure:'No paid links or charity endorsements. A recordkeeping guide, not legal, appraisal or tax advice.',
 lede:'“Free pickup” addresses the yard space. It doesn’t tell you who will own the boat tomorrow, whether the trailer is included, or what paperwork you will receive next month. Get those answers while you still have leverage to choose a different recipient.',
 sections:[
 section('Start with the charity, not the pickup dispatcher','<p>Ask for the legal name and EIN of the receiving charity. Verify eligibility through the <a href="'+exempt+'">IRS Tax Exempt Organization Search</a> and confirm through the charity’s own contact route that the pickup firm speaks for it. Ask how the boat will be used or disposed of, who will sign as recipient, and who sends any tax acknowledgment. Don’t assume the operator hauling it is the donee. Pause if the recipient won’t be identified, a third party promises an exact deduction before seeing the boat, or the transfer packet asks you to leave the recipient blank.</p>'),
 section('Use a three-row release sheet',table(['Row','Fill in before pickup','Evidence to keep'],[
 ['Boat','Hull ID, owner name, title or documentation status, any lien, recipient and agreed condition.','Signed transfer record and any receipt required by the titling authority.'],
 ['Trailer','Included or excluded, VIN, owner, separate title/registration and pickup arrangements.','The trailer’s own transfer record if included; separate photos and disclosure of its condition.'],
 ['Pickup','Date, location, site access, written fees or exclusions, responsibility for loading and failed pickup.','Written acceptance, named hauler, time-stamped pickup receipt and condition photos without personal details in public.']
 ])+'<p>Confirm release-of-interest and notification requirements with the relevant state agency or the Coast Guard’s documentation center, as applicable. Work with the lienholder before transfer if there is a lien. Tell the recipient about defects, storage access and any fuel or other material they need to address; arrange qualified handling for an unsafe boat or trailer. Don’t transfer until the actual recipient and paperwork agree.</p>'),
 section('Keep the tax acknowledgment separate from the title receipt','<p>Form 1098-C is an acknowledgment used for qualifying vehicle donations, including boats, in situations described by the IRS. For claims above $500, review IRS Publication 526 and the instructions for the year of the gift; in the usual sale case, gross proceeds can limit the deduction, and exceptions have separate documentation rules. The charity’s pickup receipt, online asking prices and a stated estimate are not interchangeable with an acknowledgment or a qualified appraisal. Ask your tax adviser what applies to your situation, including any appraisal, filing or timing requirements, before giving away a boat if the deduction matters to you.</p>'),
 section('Close the file after the boat leaves','<p>File the signed papers and verify the transfer or release steps with the authority. Then coordinate the end dates of storage and insurance with the providers instead of letting pickup alone determine when coverage ends. Set a reminder for any promised acknowledgment. If the organization won’t take the craft, compare a transparent as-is sale with authorized disposal; don’t leave an unwanted boat at a launch or assume a charity can safely take it.</p>')
 ],
 sources:[['IRS — Form 1098-C and instructions',irs],['IRS — qualified organization search',exempt],['IRS — Publication 526, vehicle donation and substantiation rules',deductions]],
 related:related([['used-boat-title-hin-paperwork-guide.html','Boat Title and HIN Paperwork'],['used-boat-trailer-vin-title-registration-paperwork-buying-guide.html','Trailer VIN and Title Checks']],[['destinations.html','Browse Launch and Lake Guides']],[['selling-used-boat-owner-handoff-title-manuals-keys-defects-guide.html','Owner Handoff Checklist'],['boat-insurance-explained.html','Understand Boat Insurance']])
}
].map(p=>({...p,schemaType:'Article',datePublished:'2027-01-01',dateModified:'2027-01-01'}));
