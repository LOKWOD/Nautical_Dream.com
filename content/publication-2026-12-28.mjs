const day='2026-12-28';
const acrylic='https://www.acrylite.co/resources/fabrication-manuals/clean-disinfect-and-maintain-acrylite-acrylic-sheet';
const novus='https://novuspolish.com/pages/faqs';
const vt='https://www.vtstateparks.com/parks/waterbury-reservoir-remote-sites';
const reservations='https://www.vtstateparks.com/reservations';
const booking='https://vtstateparks-visit.com/camping/r/campgroundDetails.do?contractCode=VT&parkId=1281553';
const imap='https://www.nyimapinvasives.org/report-an-invasive';
const wear='https://www.uscgboating.org/recreational-boaters/life-jacket-wear-wearing-your-life-jacket.php';
const ais='https://dec.ny.gov/nature/invasive-species/aquatic';
const sec=(heading,body)=>({heading,body});
const table=(heads,rows)=>`<div class="table-wrap"><table><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([h,...v])=>`<tr><th scope="row">${h}</th>${v.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const art=(key,alt,caption)=>({key:key+'-hero',src:`assets/editorial/${key}-hero.webp`,alt,caption});
const note=copy=>`<aside class="editor-note"><strong>Sources and limits</strong><p>Primary references checked December 28, 2026. ${copy}</p></aside>`;
const related=(guides,destinations,journal)=>({guides,destinations,journal});
const query='non abrasive acrylic plastic windshield cleaner polish';
const paid=`<a class="affiliate-link" href="https://www.amazon.com/s?k=${encodeURIComponent(query)}" data-affiliate-product="${query}" rel="sponsored nofollow noopener" target="_blank">Compare nonabrasive acrylic windshield cleaners</a>`;

export const pages=[
{
 slug:'boat-plastic-windshield-cleaner-acrylic-polycarbonate-fit-guide.html',
 title:'Plastic Boat Windshield Cleaner: Identify the Panel Before You Buy',
 seoTitle:'Boat Windshield Cleaner: Acrylic vs. Polycarbonate',
 description:'Identify acrylic, polycarbonate and coated boat windshields before choosing a cleaner; distinguish grime, scratches and damage that needs professional help.',
 eyebrow:'Authority-expansion · Boat windshield care',
 dek:'Two clear panels can look identical and need different products. Match the cleaner to the material and coating, not the word “marine.”',
 backHref:'gear.html',backLabel:'Back to gear',readTime:'6 minute read',
 hero:art('windshield-care-panel','Abstract clear panel with glints beside a folded cleaning cloth','Original care illustration, not a product photo or a representation of any boat model or glazing construction.'),
 card:{title:'Know the Panel Before You Wipe',label:'Find the right cleaner',alt:'Outlined plastic panel with glints and a folded cloth',graphic:'Windshield care',sub:'Material • coating • cleaner'},
 facts:[['Start with','Boat or panel documentation'],['First job','Remove dirt, not material'],['Do not assume','Clear means acrylic or uncoated'],['Escalate','Cracks, distortion or poor visibility']],
 disclosure:'One paid category link is included. No hands-on testing was performed. Follow the exact panel and boat manufacturer instructions.',
 lede:'A windshield cleaner should remove grime without changing the panel you look through. A compound that works on an uncoated sample may be unsuitable for a factory hard coat or tint. Start by identifying the actual panel before shopping, especially if the windshield was replaced by a previous owner.',
 sections:[
 sec('Identify material and surface separately','<p>Look for a part number, a care sheet or a replacement invoice. If necessary, ask the builder or the shop that supplied the panel. “Clear plastic” is not enough: acrylic and polycarbonate are different materials, and either may come with a finish that controls the cleaning method. Do not use a scratch, flame or solvent test to identify a panel.</p><p>Keep this guide separate from glass, flexible clear vinyl and instrument displays. A boat may have all three, but one bottle need not serve all of them.</p>'),
 sec('Choose by the job you actually have',table(['Panel or symptom','What to look for','When to stop'],[
 ['Known uncoated acrylic, ordinary dirt','Start with the panel maker’s ordinary wash method. Buy a nonabrasive acrylic cleaner only if approved and useful for the remaining residue.','If the mark remains once clean, reclassify it before using any restoration product.'],
 ['Coated acrylic or polycarbonate','Look for the exact coating’s named approved cleaners and handling instructions. Get confirmation if the maker specifies no product.','Reject an abrasive polish or a generic “all plastics” claim as evidence of compatibility.'],
 ['Unknown panel, cracks or optical distortion','Identify the part and ask a qualified marine glazing or repair shop to assess defects.','Do not wet-sand or buff the helm sightline to try to rescue it. Keep the boat out of service if visibility is inadequate.']
 ])+'<p>For its own acrylic sheets, ACRYLITE describes light-pressure washing with mild soap or detergent and water, with specific guidance for coated grades. Use it as an example of a documented method, not a universal recipe. NOVUS likewise distinguishes a cleaner from its abrasive scratch-removal grades. The panel maker’s limits govern.</p>'),
 sec('Keep a simple care record',`<p>Copy down the panel part and finish, approved cleaner, rinse and cloth instructions, and whether both faces have the same care limits. Keep an approved clean cloth separate from anything used on wax or gritty deck hardware. Follow the maker’s instructions to remove loose grit before wiping; pressure and grit are not substitutes for a compatible cleaner.</p><p>${paid}. Check compatibility on the exact label and with the panel manufacturer; if the retailer is unavailable start with <a href="${acrylic}">the acrylic care reference</a> and <a href="${novus}">the cleaner manufacturer’s grade and use guidance</a>. Skip an abrasive bundle if all you need is a cleaner. Neither a category search nor a small test overrides an explicit coating restriction.</p>`),
 sec('Separate the other visibility problems','<p>A poor wipe pattern or scratched sweep is a different problem: use the <a href="boat-windshield-wiper-motor-arm-blade-fit-guide.html">windshield wiper fit guide</a> for that assembly. Keep glazing products separate in the <a href="boat-cleaning-schedule.html">boat cleaning schedule</a>, and save the care sheet in your <a href="boat-equipment-manual-library-model-serial-revision-guide.html">equipment manual library</a>. If obstruction remains, address it before navigating.</p>'+note('These references explain material and product limits. No technique or bottle is recommended for an unidentified panel.'))
 ],
 faqs:[{question:'Does a plastic polish always remove scratches?',answer:'No. Some products are nonabrasive cleaners. Confirm the grade, substrate and coating. Structural or optical defects need assessment.'}],
 sources:[['ACRYLITE — cleaning and maintenance by material',acrylic],['NOVUS — product grades and limits',novus]],
 related:related([['boat-windshield-wiper-motor-arm-blade-fit-guide.html','Windshield Wiper Fit']],[['marinas.html','Marinas']],[['boat-cleaning-schedule.html','Boat Cleaning Schedule'],['boat-equipment-manual-library-model-serial-revision-guide.html','Equipment Manual Library']])
},
{
 slug:'waterbury-reservoir-boat-in-campsites-family-planning-guide.html',
 title:'Waterbury Reservoir Boat-In Camping: Plan the Landing Before the Night',
 seoTitle:'Waterbury Reservoir Boat-In Camping: Family Planning Guide',
 description:'Plan Vermont’s remote Waterbury Reservoir campsites around the reservation, overnight parking, safe landings, drinking water and the return trip.',
 eyebrow:'Exploration · Vermont boat-in camping',
 dek:'A campsite number is not a launch or a landing plan. Confirm all three, then decide whether your group can carry the trip home.',
 backHref:'destinations.html',backLabel:'Back to destinations',readTime:'6 minute read',
 hero:art('boat-in-camp-plan','A tent symbol beside a small boat silhouette and an abstract waterline','Original boat-in camping illustration. It is not a photo, map, campsite layout or marker for Waterbury Reservoir.'),
 card:{title:'Reserve the Site, Plan the Landing',label:'Build the camp plan',alt:'Tent and small boat symbols beside abstract lines',graphic:'Boat-in camp plan',sub:'Site • landing • return'},
 facts:[['Place','Waterbury Reservoir, Vermont'],['Access','Boat-in remote tent sites'],['Drinking water','None provided at the sites'],['Book','Check the remote-site minimum']],
 disclosure:'Independent planning guide, no paid links. We did not visit or test a landing. Confirm access, reservations and conditions with Vermont State Parks.',
 lede:'At Waterbury Reservoir, a reserved site is a place to pitch a tent, not proof there is a usable landing for your exact boat and crew. Vermont State Parks describes 27 remote tent sites accessible only by boat. Build your reservation around the crossing, unloading, and the trip back, and keep a road-access alternative.',
 sections:[
 sec('Make the booking and the boat plan agree',`<p>Use the <a href="${booking}">state booking and access listing for the remote sites</a>, not the day-use listing for Waterbury Center. The park says the sites have toilets but no potable water and that you must bring your own boat. The statewide reservations page lists a two-night minimum for these remote sites. Verify the terms and group size for the exact site and dates; don’t count on arriving without a reservation.</p><p>Ask the park at <a href="tel:+18025854855">802-585-4855</a> about the current map, matching launch, permitted overnight parking, water level, and the actual landing approach. A pin does not tell you how far you must carry gear, whether waterfront access is step-free, or whether a particular hull can land without damage. If the state parks site is unavailable, use the booking listing or call.</p>`),
 sec('Put five answers on one page',table(['Decision','Confirm before you load'],[
 ['Put-in and parking','Which access and where vehicle and trailer can remain overnight? What is the permission or gate schedule?'],
 ['Landing and transfer','Which site number and usable landing? Can the crew step out and unload without risky lifting or an improvised transfer?'],
 ['Load and water','Will the boat safely carry everyone and their drinking water, food, shelter and wet-weather gear without exceeding its limits?'],
 ['Exit window','When must you be ashore and what is the earlier cancel trigger? Who ashore has both the outbound and return plan?'],
 ['No-crossing backup','Which road-access site or shore outing can you actually use if the weather, landing, or parking fails?']
 ])+'<p>Do not assume a short distance makes a loaded crossing suitable. Check weather and park notices before departing and again before committing, and account for the least experienced person. Each person should wear a properly fitted Coast Guard-approved life jacket appropriate to the activity. If safe return depends on conditions improving, choose the road-access alternative instead.</p>'),
 sec('Pack for two transfers, not just camp','<p>Split shelter and drinking water so that unloading does not require one uncomfortable lift. Carry the drinks and food preparation water you need; do not count on treating reservoir water as a last-minute substitution. Know where you will put the boat overnight under the site’s rules, and do not assume a public launch permit also grants campsite or parking access.</p><p>Use the <a href="float-plan-guide.html">float-plan guide</a> to leave a named contact your expected return, the <a href="family-boating-weather-plan.html">family weather plan</a> for cancellation triggers, and the <a href="overnight-boat-trip-checklist.html">overnight checklist</a> for supplies. This is tent camping with boat access, not a plan to sleep on the boat.</p>'+note('Facility facts are drawn from Vermont State Parks; the decision table is an editorial planning aid and does not certify a launch, crossing or landing.'))
 ],
 faqs:[{question:'Can I reach these remote tent sites on foot?',answer:'Vermont State Parks identifies them as boat-access only. If the water plan is unsuitable, select a different, road-access campsite.'}],
 sources:[['Vermont State Parks booking portal — boat access and campsites',booking],['Vermont State Parks — Waterbury Reservoir remote sites, season, contact and maps',vt],['Vermont State Parks — reservation rules',reservations],['U.S. Coast Guard — life-jacket wear',wear]],
 related:related([['life-jackets-for-kids-guide.html','Life Jackets for Kids']],[['lake-champlain-guide.html','Lake Champlain Boating']],[['float-plan-guide.html','Float Plan'],['overnight-boat-trip-checklist.html','Overnight Checklist']])
},
{
 slug:'new-york-suspected-aquatic-invasive-plant-photo-report-guide.html',
 title:'Saw an Unfamiliar Lake Plant? Make a Useful New York Invasive-Species Report',
 seoTitle:'Report a Suspected Aquatic Invasive Plant in New York',
 description:'Make a useful photo-and-location record for New York iMapInvasives without collecting, disturbing or guessing the identity of a lake plant.',
 eyebrow:'Exploration · Lake stewardship',
 dek:'The goal is a report someone can verify, not an instant identification. Photograph what you can reach safely and document what you couldn’t see.',
 backHref:'journal.html',backLabel:'Back to journal',readTime:'6 minute read',
 hero:art('plant-sighting-record','A generic leaf-like form inside camera brackets with a separate location pin','Original sighting illustration; the leaf is a symbol, not an identification drawing of any species.'),
 card:{title:'Photograph, Locate, Report',label:'Copy the sighting record',alt:'Generic plant symbol in camera brackets beside a location pin',graphic:'Lake plant sighting',sub:'Photo • location • uncertainty'},
 facts:[['Action','Submit an observation'],['Evidence','Context, detail and location'],['Do not','Collect an unfamiliar plant'],['Distinction','Submitted is not confirmed']],
 disclosure:'Independent educational guide, no paid links. Nautical Dream is not an identification authority; report uncertainty to the appropriate program.',
 lede:'Finding an unfamiliar mat or stem next to a launch is not proof of an invasive species. Native plants can look unfamiliar too. In New York, the useful next step is a safe, documented observation that gives a reviewer enough information to decide whether the sighting needs follow-up.',
 sections:[
 sec('Capture context before detail','<p>From a permitted, stable position, take a wide shot showing where the plant sits relative to the shore or another landmark. Add a closer photo only if you can do so without leaning out, entering the water, holding up ramp traffic or steering into the vegetation. Keep the original images. If all you could see was a patch on the surface, say so; don’t pull up a plant to manufacture a better view.</p><p>If the boat is moving, the operator keeps lookout and control. Let a passenger note the location or finish the record ashore. Stop the observation if getting a photograph would compromise the outing.</p>'),
 sec('Copy a six-field sighting record',table(['Field','What helps the reviewer'],[
 ['Waterbody and date','Lake or river name, municipality or county if known, date and a launch or shore landmark.'],
 ['Location','Pin the sighting rather than the parking lot. If you only have the camera location, add the direction and approximate distance; express the uncertainty.'],
 ['Visible evidence','Original wide and detail photos, if safely available. Describe only the parts you could see.'],
 ['Extent','One small patch, scattered patches, or a larger visible area. Do not extrapolate beyond your view.'],
 ['Condition','Attached, floating or unknown. Mention glare, murk or distance if those limited the view.'],
 ['Identification status','Suspected or unknown. Record what prompted the report without declaring a species.']
 ])+'<p>A useful record might say “one floating patch off the north bank, location approximate, no stem detail visible,” rather than “the lake is infested.” That keeps the facts separate from the interpretation.</p>'),
 sec('Use the reporting route, not a public guessing thread',`<p>New York’s <a href="${imap}">iMapInvasives reporting page</a> offers a direct database route for account holders and a public form for people without an account or who are unsure what they saw. Use the appropriate route and follow requests from reviewers. A submitted observation is not confirmation or an instruction to remove the plant. If outside New York, use the applicable state or local reporting program.</p><p>Do not carry an unidentified plant home, give it to another boater or move it into another waterbody. Separately follow your <a href="clean-drain-dry-trailerable-boat-transfer-plan.html">clean, drain and dry transfer plan</a> and all posted inspection rules. Log the observation in the <a href="kids-family-boat-logbook-weather-wildlife-maintenance-guide.html">family boat log</a>. Water clarity and suspected blooms are different observations; use the <a href="harmful-algal-bloom-family-boating-go-no-go-guide.html">bloom decision guide</a> for closures and health questions.</p>`+note('The iMapInvasives program describes reporting options. The six-field worksheet is an editorial aid, not an official form or a plant-identification key.'))
 ],
 faqs:[{question:'Should I collect a sample to prove what it is?',answer:'No. Submit the safe photos and location you have, mark what you could not see, and let the reviewing program decide on follow-up.'}],
 sources:[['New York iMapInvasives — reporting options and public form',imap],['New York DEC — aquatic invasive species and prevention',ais]],
 related:related([['clean-drain-dry-trailerable-boat-transfer-plan.html','Clean, Drain and Dry']],[['finger-lakes-boating.html','Finger Lakes Boating']],[['kids-family-boat-logbook-weather-wildlife-maintenance-guide.html','Family Boat Logbook'],['harmful-algal-bloom-family-boating-go-no-go-guide.html','Algal Bloom Decision Guide']])
}
].map(p=>({...p,schemaType:'Article',datePublished:day,dateModified:day}));
