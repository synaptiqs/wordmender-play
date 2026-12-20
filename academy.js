// Each blank line separates two eight-repair sites. The asterisk marks the target.
// SAT rows add three distractors and an explanation. ACT rows also give the sense.
const academyRows=`
We *inspect the legs for cracks.
A *durable roof keeps the tank dry.
Pipes *connect the tank to the village.
The valve controls the *volume of water.
The pump can *deliver water uphill.
We *remove the broken crates.
A *moist layer of soil helps seeds grow.
The red petals *attract bees.

The first row contains *basil for the kitchen.
The beans need *adequate space to climb.
A layer of *compost feeds the carrots.
We *harvest tomatoes when they ripen.
Glass walls *retain heat overnight.
We *separate paper from plastic.
We *scatter seeds beside the path.
These flowers *release a sweet scent.

A *gradual ramp leads onto the bridge.
The first span can *withstand heavy loads.
We *measure the center span twice.
The east span must *align with the track.
Rail service can now *resume.
We *collect the bent nails.
Roots *anchor the soil near the rails.
Poppies *flank both ends of the bridge.

We *seal the cracks in the tower.
Sailors can *identify the striped tower.
Glass panes *surround the lantern room.
The mirror helps *focus the light.
Fishing boats can *navigate the bay again.
We *gather the torn nets.
The new reeds *prevent erosion.
White flowers *mark the way to shore.

We *secure the west turbine.
Workers *assemble the central rotor.
The east blades *rotate in the breeze.
Cables *transfer power to the grid.
The farm can *provide power all night.
We *sort the old cables for reuse.
Deep roots can *absorb rainwater.
Bright petals *sway in the wind.

The lower brace must *balance the load.
We *adjust the second brace.
The next bar adds *strength to the tower.
The top brace holds the mast *steady.
We *broadcast the weather report.
We *recover metal from the wreckage.
Fresh shoots *adapt to the rocky soil.
A *vivid patch of flowers lights up the hill.

We *reinforce the pump supports.
A *waterproof cap protects the tank.
New pipes *distribute water to each street.
The valve helps *regulate flow.
The pump restores a *reliable water supply.
We *extract usable metal from the debris.
The grasses *stabilize the slope.
Golden petals *complement the blue tiles.

We *cultivate herbs under glass.
The bean vines need a *vertical support.
Fine soil lets carrot roots *expand.
We *monitor the tomatoes for signs of disease.
The greenhouse provides a *stable climate.
We *eliminate scraps of broken glass.
New leaves *convert sunlight into food.
Fragrant blooms *encourage bees to visit.

We *calculate the angle of the west ramp.
A *rigid beam supports the first span.
The crew can *install the middle span.
Bolts *attach the east section to the pier.
Regular trains *reduce road traffic.
We *reclaim metal from worn rails.
Seedlings *compete for sunlight.
An *abundant display of blooms greets riders.

We *restore the cracked tower wall.
The stripes make the tower *visible in fog.
Seals *isolate the lamp from sea spray.
We *direct the beam toward the channel.
Ships can *detect the flash from miles away.
We *dispose of damaged fishing line.
Grass helps *preserve the dunes.
Yellow flowers *distinguish the landing spot.

The west blades have a *flexible coating.
We *position the middle turbine upwind.
A *precise angle improves the east rotor.
The new cables *conduct electricity.
Turbines *generate power for the port.
We *dismantle the broken crates.
The hillside can *sustain a meadow.
Bees *pollinate the purple flowers.

A wider brace can *disperse the load.
We *verify the second joint is level.
The next bar will *resist bending.
We *fasten the uppermost brace.
The antenna can *transmit a clear signal.
We *recycle the discarded brackets.
New shrubs *tolerate strong winds.
The blossoms *transform the rocky summit.

A *robust frame bears the tank's weight.
An *impermeable seal keeps out rain.
The pipes *divert runoff to the tank.
We *calibrate the flow valve.
A steady supply can *alleviate shortages.
We *segregate scrap by metal type.
Roots help *mitigate soil loss.
Small blooms *enhance the courtyard.

We *propagate herbs from cuttings.
The beans *ascend a mesh trellis.
Fine soil permits *uniform root growth.
Tomatoes need *consistent moisture.
Glass helps *insulate the seedlings.
We *retrieve glass shards with tongs.
Drought can *inhibit the growth of grass.
New petals *signify a healthy garden.

Crews *evaluate the ramp's gradient.
A *composite beam supports the first span.
We *integrate the central span into the frame.
A flexible joint can *accommodate expansion.
The bridge will *facilitate trade.
We set aside *salvageable timber.
Climbing vines *conceal the bare stone.
The flowers form a *continuous ribbon.

We *fortify the tower against storms.
Bold stripes make the tower *conspicuous.
Clear panes *enclose the lantern room.
The curved mirror can *concentrate light.
Each flash helps pilots *discern the channel.
We *discard the frayed rope.
The new grass can *endure salt spray.
A *profusion of blooms covers the dunes.

A *resistant coating protects the west blades.
We *optimize the center rotor's angle.
The east rotor can *harness a faint breeze.
New cables *minimize power loss.
The farm can *supplement the city grid.
Workers *reprocess damaged blades.
Native grasses *coexist with young shrubs.
Bright blooms *punctuate the green slope.

A *substantial brace anchors the mast.
A second strut adds *stability.
The next brace counters *lateral stress.
We *assess the top joint for fatigue.
Repeaters *amplify the distant signal.
We *consolidate the scrap into one bin.
The roots *penetrate the rocky soil.
Wildflowers mark the town's *renewal.

The old supports bent under an empty tank. With extra steel, the new ones should be more *sturdy.|fragile|ornate|portable|Extra steel helps the legs resist bending.
The tank lost no water in a week. The lid formed a *tight seal.|leaky|porous|partial|No water escaped through the lid.
Both pipes serve one tank. When one breaks, the other provides an *alternative route.|identical|indirect|obsolete|The second pipe offers another way through.
Opening the valve a fraction will *moderate the flow without stopping it.|halt|double|reverse|A small opening limits the flow.
The gauge barely varied all day. Water pressure was remarkably *constant.|intense|erratic|scarce|The readings stayed nearly the same.
Scraps once treated as worthless proved *valuable when sold to a foundry.|redundant|abundant|brittle|The foundry paid for what others threw away.
Where grass had vanished, new shoots appeared. The grass began to *regenerate.|erode|migrate|widen|Shoots mark a return to an earlier state.
The flowers last a single day. Their beauty is *fleeting.|enduring|subtle|predictable|One day is a very short time.

The mint spreads into every tray. Separate pots will *restrict its reach.|extend|document|disguise|Pots limit where the roots can go.
Even after weeks without fertilizer, the beans grew well. They were unusually *hardy.|dormant|uniform|vulnerable|The beans performed well in difficult conditions.
The carrots grew at different rates, so we chose to *stagger the harvest over several weeks.|cancel|hasten|combine|Several picking dates spread out the work.
Only one tomato plant survived. The evidence for this method is still *limited.|conclusive|contradictory|overwhelming|One survivor offers little evidence.
Even in extreme heat or cold, the garden stayed mild. Its climate was *temperate.|extreme|unpredictable|harsh|The contrast points to mild conditions.
Workers will *sift the debris through a screen to remove grit.|melt|compress|fasten|A screen sorts particles by size.
The first shoots appeared only after April rain. Water had been the *critical factor.|minor|irrelevant|constant|The timing points to water as essential.
Visitors can barely smell the blooms. Their fragrance is *faint.|harsh|familiar|artificial|Barely noticeable means weak.

To let carts use the steep ramp, we must *modify its slope.|maintain|estimate|describe|The existing slope needs to change.
Unlike the solid beam, the hollow one adds *negligible weight to the span.|considerable|uneven|excessive|The hollow beam adds very little.
The central joint expands in heat. A small gap allows for this *variation.|obstacle|prediction|agreement|Expansion is a change in size.
The two crews must *coordinate their lifts so both ends rise together.|postpone|alternate|separate|Both crews must act at the same time.
The bridge cut a two-hour trip to ten minutes. The time savings are *considerable.|uncertain|gradual|modest|Saving 110 minutes is a large change.
Every nail was accounted for. The cleanup was *thorough.|tentative|symbolic|selective|Accounting for every item suggests complete work.
Roots bind soil particles together and thus *curb erosion.|cause|measure|conceal|Binding soil slows its loss.
White petals stand out against dark stone. They create a *striking pattern.|subdued|random|familiar|Strong contrast draws the eye.

Tests revealed no deep cracks. Damage to the outer paint was *superficial.|structural|extensive|internal|Only the outer surface was affected.
No other tower has these bands. They make the lighthouse *unique.|typical|distant|invisible|The design is one of a kind.
Salt had clouded the panes. Clear replacements will *improve visibility.|impair|assess|limit|Clear glass lets more light through.
The reflector sends light out to sea instead of inland. It can *redirect the beam.|weaken|absorb|interrupt|The beam changes direction.
Each pulse lasts exactly two seconds. Sailors rely on this *regularity.|ambiguity|intensity|rarity|The timing repeats consistently.
Nets that once blocked the path are gone. The route is now *accessible.|remote|indistinct|restricted|Removing the obstacle lets people pass.
The seedlings need salt to grow. Salt-free inland soil is therefore *unsuitable.|ideal|productive|sufficient|The inland soil lacks what the plants need.
Gold petals cover the shore in June but vanish by July. The display is *seasonal.|permanent|erratic|continuous|The bloom is tied to a time of year.

No two blades weighed the same. The crew trimmed them to achieve *parity.|diversity|friction|momentum|The goal is equal weight.
A second turbine would *augment output by supplying extra power.|conserve|stabilize|suppress|An extra source increases output.
The third rotor kept spinning as the wind grew weaker and began to *subside.|intensify|shift|persist|The surprise is that the wind grew weaker.
Insulating the wires can *avert a short circuit before it happens.|trigger|reveal|prolong|The insulation prevents a future problem.
Output often exceeds demand. We can store the *excess energy.|essential|missing|potential|The extra amount is available for storage.
Rather than discard the blades, makers will *repurpose them as benches.|replicate|classify|dismantle|A bench gives an old blade a new use.
Only grass from this valley will be planted. The crew selected *indigenous species.|imported|invasive|unfamiliar|The plants come from the valley itself.
Almost all moth visits occur at dusk. By day, visits are *infrequent.|routine|constant|lengthy|The contrast points to few daytime visits.

The report cites three trials with identical results. They *corroborate the claim that the brace holds.|undermine|complicate|ignore|All three trials support the claim.
The second brace cracked at half its rated load. This *challenges the maker's claim.|confirms|summarizes|restates|The observed failure conflicts with the rating.
The third brace serves no purpose now that a stronger one spans both joints. It is *redundant.|crucial|versatile|unusual|Another part already does its job.
Even a tiny error at the top can tilt the mast. Alignment requires *precision.|haste|flexibility|imagination|Small errors matter, so accuracy is essential.
The new antenna reaches three more towns. It has expanded the station's *range.|schedule|frequency|budget|Reaching more distant towns extends coverage.
Old batteries can leak. The crew will *contain them in sealed bins.|display|scatter|activate|Sealed bins keep the batteries enclosed.
The hillside was bare for years. Green shoots give residents reason for *optimism.|indifference|skepticism|regret|New growth offers hope for recovery.
After years of gray rubble, the flowers are a *tangible sign of progress.|theoretical|doubtful|hidden|People can see and touch the evidence.

The shaky pump needed a *sound footing before anyone could fill it.|solid|audible|narrow|hollow|The footing must hold the tank steady.
A bead of resin closed the *joint between the lid and the rim.|seam|committee|shared task|tool|The lid and rim meet along an edge.
Two pipes *feed the tank from springs high in the hills.|supply|nourish|follow|empty|The springs send water into the tank.
Give the valve a quarter turn to *check the rush of water.|restrain|verify|record|encourage|Turning the valve slows the rush.
The pump can *draw water from deep underground.|pull up|sketch|attract|estimate|The pump brings water to the surface.
We pulled nails from the boards so the wood could be *saved for repairs.|kept|rescued from danger|spent|counted|The crew intends to use the wood later.
After two dry summers, the grass finally began to *take along the bank.|become established|carry away|choose|capture|Grass has started growing successfully.
The flowers helped *raise the spirits of the weary crew.|cheer up|lift physically|collect money for|bring up|The flowers cheered people up.

Lena will *tend the herb beds while the rest of us travel.|care for|lean toward|prefer|avoid|Someone must look after the plants.
As the bean vines climbed, they began to *cling to the netting.|hold tightly|retreat|float freely|grow apart|The netting supports the climbing vines.
The carrots need *fine soil without hard clumps.|smooth and crumbly|excellent in taste|expensive|very thin in depth|The clue concerns the size of soil particles.
The tomatoes began to *yield fruit in August.|produce|surrender|give way|delay|The plants started bearing fruit.
The glass traps heat even when the air outside is *sharp with frost.|bitingly cold|pointed|clever|exact|Frost tells us how the air feels.
A broken pot lay in the *way of the cart until we moved it.|path|manner|habit|distance|The pot blocked the cart.
The new vines will *screen the bare wall from view.|hide|examine|project|sort|The vines cover the wall.
Purple flowers *fringe the garden, tracing its outer edge.|line|divide|replace|enter|The petals form a border.

The approach to the bridge is too *steep for a loaded wagon.|sharply inclined|costly|sudden|soaked|The wagon struggles with the slope.
These beams must *bear the weight of two trains.|carry|tolerate emotionally|produce|display|The beams support a load.
Our crew is on the middle span. The other team works on the *far end.|distant|extreme in degree|past|unlikely|The teams occupy different places.
The rails must meet *squarely so neither edge sticks out.|evenly|honestly|angrily|briefly|No edge should protrude.
The rebuilt bridge will *cut the trip by an hour.|shorten|slice|cross|cancel|An hour is removed from the travel time.
Nora made a final *sweep of the tracks for stray screws.|search|broad curve|victory|gesture|She looked for anything left behind.
Grasses help *bind the loose soil on the bank.|hold together|oblige|wrap in cloth|publish|Roots keep soil particles together.
The first blossoms *herald the arrival of spring.|announce|delay|replace|doubt|The flowers signal a new season.

A fresh *coat of paint protects the tower from spray.|layer|jacket|animal fur|container|Paint covers the outer wall.
In daylight, the stripes help sailors *spot the tower from afar.|notice|stain|position|finance|Sailors can see the tower at a distance.
We replaced a *cloudy pane that blurred the light.|hazy|overcast|gloomy in mood|stormy|The glass made the light hard to see.
The lens bends light into a *narrow beam just a few degrees wide.|slim|strict|limited in outlook|barely successful|The passage describes the width of light.
A captain can *read the pattern of flashes and name the harbor.|interpret|recite|publish|study a book|The flashes carry information.
The crew will *clear the beach of broken traps.|rid|approve|jump over|explain|The traps will be removed.
Dune grasses *catch sand blowing inland.|trap|understand|board|become ill with|Sand stops at the stems.
Bright blooms *speckle the shore at irregular intervals.|dot|erase|surround completely|darken|Small spots of color appear here and there.

The repair crew worked in the *shadow of the west turbine to escape the sun.|shade|doubt|imitation|secret|The turbine blocks sunlight.
The middle rotor was *still despite the strong breeze.|motionless|yet|quiet in tone|remaining|The wind should have made the rotor move.
A *current of air set the east blades spinning.|flow|present time|fashion|electrical charge|Moving air turns the rotor.
The wires *link the turbines to the battery bank.|connect|compare|untangle|outline|The wires form a physical connection.
At noon, output reached its *peak before declining.|maximum|mountaintop|pointed cap|starting point|The decline follows the highest output.
We found the missing wrench in a *heap of scrap.|pile|great deal of time|container|sheet|The scrap was stacked together.
New plants *spring from cracks in the pavement each April.|emerge|jump away|recoil|release|The passage describes new growth.
The yellow blooms *fade to cream as summer ends.|lose color|fall silent|move away|shrink in size|Cream is paler than yellow.

The tower has a *broad footing that extends well beyond the mast.|wide|general|obvious|tolerant|The base extends outward on both sides.
The braces *meet halfway up the tower at a single joint.|join|greet|satisfy|compete|The joint is where the braces come together.
The crew used a *spare bracket after the original cracked.|extra|thin|plain|generous|A replacement was available.
We made a *slight adjustment of less than a millimeter.|small|insulting|fragile|accidental|The distance was tiny.
A ridge can *block a radio signal from reaching the valley.|obstruct|group|support|record|The ridge gets in the way.
It took three trips to *haul away the twisted steel.|transport|repair|divide|weigh|Multiple trips were needed to move it.
The grass began to *thicken until no bare earth remained.|grow denser|turn liquid|become confusing|lose strength|Grass filled all the remaining gaps.
Lights around the flowers *cast a golden glow across the hill.|project|assign a role|throw away|shape in a mold|The lights spread color over the ground.
`.trim().split(/\r?\n/).filter(Boolean)
academyRows.forEach((line,index)=>{
 const [sentence,...fields]=line.split('|')
 const w=sentence.match(/\*([a-z]+)/)[1]
 const z=54+Math.floor(index/8)
 const v={w,z,part:index%8+1,s:sentence.replace('*'+w,'___'),d:'Starts with '+w[0].toUpperCase()+' and ends with '+w.slice(-1).toUpperCase()+'.',academy:true}
 if(fields.length){
  v.why=fields.pop()
  v.exam=fields.length===4?'ACT':'SAT'
  v.options=v.exam==='ACT'?fields:[w,...fields]
 }
 WORDS.push(v)
})
