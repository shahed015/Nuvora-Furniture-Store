/**
 * Blog data (local). Swap `blogs` for a database call later, the helpers
 * at the bottom are the only functions the pages use.
 *
 * Images: /public/img/blog/<slug>.avif  (one per article)
 */

export const CATEGORIES = [
  "Materials",
  "Craft",
  "Interiors",
  "Essays",
  "Workshop",
  "Sustainability",
];

/* "All" lists one article per category in turn, like the reference */
const CATEGORY_ROUND = [
  "Interiors",
  "Materials",
  "Craft",
  "Essays",
  "Workshop",
  "Sustainability",
];

const posts = {
  Materials: [
    {
      slug: "the-grain-tells-the-story",
      title: "The grain tells the story",
      excerpt:
        "Every board carries a record of the tree it came from. Why we leave that record visible rather than sanding it away.",
      author: "Anders Holm",
      readTime: 4,
      body: [
        "Every board carries a record of the tree it came from: the wide bands of a fast summer, the tight lines of a dry year, the dark knot where a branch once reached for the light. When we mill timber we read that record before we cut, because it decides where a board will be strong, where it will move and where it will look its best.",
        "Most factory furniture hides all of this under heavy stain or a printed veneer. We do the opposite. We choose boards for their character, match them by eye across a tabletop and finish them so the grain stays visible and touchable. A piece made this way is never quite repeated, and that is rather the point.",
      ],
    },
    {
      slug: "oak-ash-or-walnut",
      title: "Oak, ash or walnut: choosing a timber",
      excerpt:
        "Three timbers, three temperaments. A plain guide to which wood suits which piece, and which room it will live in.",
      author: "Priya Sahni",
      readTime: 5,
      body: [
        "Oak is the dependable one: hard, stable and forgiving, with an open grain that takes oil beautifully. It suits dining tables and anything that will be used hard every day. Ash is paler and more elastic, which is why it bends so well and makes the lightest, most graceful chairs we build.",
        "Walnut is the richest of the three, dark and smooth, and it rewards a quieter life: a desk, a shelf, a bedside table. None of them is better than the others. The right choice depends on how hard the piece will work, how much light the room gets and how you want the room to feel at six in the evening.",
      ],
    },
    {
      slug: "why-we-use-solid-timber",
      title: "Why we only use solid timber",
      excerpt:
        "Veneered board is cheaper and more uniform. Here is why we still choose the harder, slower, heavier alternative.",
      author: "Anders Holm",
      readTime: 4,
      body: [
        "Veneer and laminate are not villains. They are stable, affordable and perfectly fine for plenty of things. But they have one flaw that matters to us: when a veneered surface is damaged, it cannot be properly repaired, because the beauty is only a millimetre deep and everything underneath is board.",
        "Solid timber can be sanded, re-oiled and restored as many times as you like, because the wood goes all the way through. A scratch becomes a half-hour job rather than a replacement. It costs more to buy and is heavier to carry, but it is the only material we know that gets better, not worse, as it ages.",
      ],
    },
    {
      slug: "leather-that-ages-well",
      title: "Leather that ages well",
      excerpt:
        "Good leather is a living surface. What to look for when you buy it, and how to let it mellow rather than fade.",
      author: "Elin Marberg",
      readTime: 5,
      body: [
        "Not all leather is equal. Corrected-grain hides are sanded and printed with an artificial texture, then sealed under a coating that cracks as it dries. Full-grain leather keeps the natural surface of the hide, scars and pores included, and it is the only kind that develops a patina rather than simply wearing out.",
        "To look after it, keep it out of direct sun and away from radiators, wipe it with a barely damp cloth and feed it with a little balm once a year. Expect it to darken, soften and show where you sit. That is not damage. That is the leather slowly becoming yours.",
      ],
    },
    {
      slug: "the-case-for-linen",
      title: "The case for linen",
      excerpt:
        "A fabric that softens with every wash and looks better rumpled. Why linen is our first choice for upholstery.",
      author: "Elin Marberg",
      readTime: 4,
      body: [
        "Linen is made from flax, one of the oldest cultivated fibres, and it is stronger than cotton and naturally resistant to pilling. It breathes well in summer, holds warmth in winter and takes dye in deep, slightly uneven tones that look alive rather than flat and printed.",
        "It also wrinkles, and we think that is a virtue. A linen sofa will never look showroom-perfect for long, but it will look relaxed, lived in and quietly expensive. Choose a tighter weave for heavy-use seats, wash removable covers cold and gently, and let them dry in the shade rather than on a radiator.",
      ],
    },
    {
      slug: "brass-steel-and-the-beauty-of-patina",
      title: "Brass, steel and the beauty of patina",
      excerpt:
        "Metal fittings do more work than they get credit for. Why we choose unlacquered finishes that change with time.",
      author: "Anders Holm",
      readTime: 3,
      body: [
        "The small metal parts of a piece, the hinges, the handles and the feet, are where it is most often touched. We choose solid brass and blackened steel and leave them unlacquered, because lacquer eventually chips and leaves an ugly patchwork that is far worse than honest ageing.",
        "Bare brass darkens and warms with handling. Steel takes on a soft sheen where hands rest. Both change slowly and evenly, and both can be polished back if you prefer the new look. Think of them as the part of the furniture that keeps a diary of everyone who has opened a drawer.",
      ],
    },
  ],

  Craft: [
    {
      slug: "how-we-finish-oak",
      title: "How we finish oak",
      excerpt:
        "Eight coats of hard-wax oil, hand-rubbed between each. The unglamorous process behind a surface that ages well.",
      author: "Priya Sahni",
      readTime: 6,
      body: [
        "A finish is where most furniture quietly lies to you. A thick, glossy lacquer can make a cheap timber look expensive and a beautiful one look plastic, sealing the wood under a film that photographs well and feels like nothing. How a piece is finished says a great deal about how it was made, and how it will age.",
        "We finish our oak with a hard-wax oil that soaks into the open grain and hardens inside the fibres, leaving a soft, low sheen on top. The wood is protected from within and still feels like wood. It takes eight thin coats, each hand-rubbed and left to cure, and a scratch can be repaired in minutes rather than stripped and started again.",
      ],
    },
    {
      slug: "the-anatomy-of-a-good-joint",
      title: "The anatomy of a good joint",
      excerpt:
        "Screws hold for a year. A mortise and tenon holds for a generation. What happens inside a joint you will never see.",
      author: "Priya Sahni",
      readTime: 5,
      body: [
        "Screws hold for a year or two. A mortise and tenon holds for a generation. The principle is simple: one piece of timber is cut with a tongue, the other with a matching slot, and when they are glued together the two become, for all practical purposes, a single piece of wood.",
        "What makes it strong is the long grain-to-grain contact, which glue bonds far better than the end grain a screw bites into. A good joint is cut a hair tight, pulled together with clamps and often locked with a small wedge or peg. You will never see any of it, and that is exactly the point: the best work is the work that quietly holds.",
      ],
    },
    {
      slug: "hand-cut-dovetails",
      title: "Hand-cut dovetails, still",
      excerpt:
        "A machine can cut them faster. Why we still cut the drawer joints that people open every day by hand.",
      author: "Priya Sahni",
      readTime: 4,
      body: [
        "A machine can cut a dovetail faster, and perfectly evenly. We still cut the joints in our drawers by hand, because a hand-cut dovetail is made to fit that particular drawer rather than to match a template, and it is the part of the piece that most people will touch every single day.",
        "Each tail is marked with a knife, sawn to the line and pared with a sharp chisel until it slides home with a soft push. It takes a craftsperson about forty minutes per drawer. The result is a joint that gets stronger as the glue cures and, if you look closely, a small, honest irregularity that tells you a person made it.",
      ],
    },
    {
      slug: "the-art-of-steam-bending",
      title: "The art of steam bending",
      excerpt:
        "Heat, moisture and about ninety seconds. How a straight ash board becomes the curved back of a chair.",
      author: "Anders Holm",
      readTime: 5,
      body: [
        "Wood does not like to bend. Dry timber cracks if you force it, which is why a curved chair back usually means either lots of waste or lots of glue. Steam bending offers a third way. A straight, carefully chosen ash board is heated in a steam box for about an hour until the fibres soften.",
        "Then the real work begins. The board is pulled out and clamped around a form within roughly ninety seconds, before it cools and stiffens, and left to dry for days. The grain follows the curve instead of being cut across it, so the part is stronger and lighter than a carved one. It is old technology that still beats the newer alternatives.",
      ],
    },
    {
      slug: "sanding-by-hand-and-by-eye",
      title: "Sanding by hand and by eye",
      excerpt:
        "Why the last, quietest stage of making a piece is also the one we refuse to automate.",
      author: "Elin Marberg",
      readTime: 4,
      body: [
        "Sanding is the least glamorous step in making furniture, and the one we trust to nobody but ourselves. A machine can level a surface in seconds, but it cannot feel the difference between a surface that is flat and one that is actually pleasant to touch.",
        "We work through three or four grits by hand, always with the grain, finishing with a fine paper that leaves the wood almost silky. Then we look at it sideways in raking light, where every tiny scratch shows, and run a palm across it with eyes closed. If a hand does not like it, it is not finished. That is the whole method, and it cannot be hurried.",
      ],
    },
    {
      slug: "learning-to-read-a-board",
      title: "Learning to read a board",
      excerpt:
        "Before the first cut, a maker looks for grain, movement and character. A short lesson in reading timber.",
      author: "Priya Sahni",
      readTime: 4,
      body: [
        "Before a saw touches a plank, a maker spends a long time simply looking at it. Which way does the grain run? Where are the knots? Is there any twist in the board? Which face is the better one? Those answers decide where every part will be cut, and they cannot be rushed or guessed.",
        "A good board is read like a map. Straight grain goes where strength matters, such as legs and rails. The most beautiful figure is saved for the tabletop or a drawer front. Awkward pieces become hidden parts. It takes years to learn, and a well-read board gives you a piece that is stronger, steadier and better looking, without anyone noticing why.",
      ],
    },
  ],

  Interiors: [
    {
      slug: "notes-on-living-slowly",
      title: "Notes on living slowly",
      excerpt:
        "There is a rhythm to a room that is made, not bought. A few thoughts on editing a home down to only what you would keep.",
      author: "Elin Marberg",
      readTime: 5,
      body: [
        "There is a rhythm to a room that is made, not bought. It builds up over years: the chair you move closer to the window in October, the lamp that finally finds its corner, the shelf that holds only the books you actually return to. None of it can be ordered in a single afternoon.",
        "Living slowly begins with editing. Take everything out of a room, put back only what you would keep if you had to carry it yourself, and live with the gaps for a few weeks. The empty spaces will tell you what is missing far more honestly than a catalogue ever could, and what you add will be chosen rather than collected.",
      ],
    },
    {
      slug: "a-room-that-breathes",
      title: "A room that breathes",
      excerpt:
        "Space around furniture matters as much as the furniture itself. How to leave a room room to breathe.",
      author: "Elin Marberg",
      readTime: 4,
      body: [
        "A room feels calm when the furniture in it has room to breathe. That usually means more floor than you think you need: a hand’s width between a sofa and a wall, a clear path from the door to the window, and at least one surface left deliberately empty.",
        "Start with fewer, larger pieces rather than many small ones, and push nothing hard against a wall just because it fits. Let a chair float, let a table stand a little forward, and look at the room from the doorway. If your eye can travel across it without stopping, the room is breathing. If it keeps snagging, take something out.",
      ],
    },
    {
      slug: "choosing-the-first-piece",
      title: "Choosing the first piece",
      excerpt:
        "Furnishing a home from nothing is overwhelming. Start with the one thing you will use every single day.",
      author: "Anders Holm",
      readTime: 5,
      body: [
        "Furnishing a home from nothing can feel paralysing, because every decision seems to depend on another. The way out is to stop thinking about the whole room and choose a single piece that you will use every day: the bed, the table where you eat, the chair where you read in the evening.",
        "Spend the most on that piece, choose it for the long term, and let it set the tone. Its timber, its proportions and its colour will quietly tell you what the next piece should be. Then wait. A room furnished one considered object at a time always ends up better than one furnished in a weekend.",
      ],
    },
    {
      slug: "light-and-the-living-room",
      title: "Light and the living room",
      excerpt:
        "North or south, morning or evening: how the light in a room should decide the timber, the fabric and the layout.",
      author: "Elin Marberg",
      readTime: 4,
      body: [
        "Before you choose a sofa or a rug, spend a full day in the room and watch the light. North-facing rooms are cool and even, and they suit warm timbers and soft, creamy fabrics. South-facing rooms are bright and golden, and can carry deeper colours and darker woods without feeling heavy.",
        "Notice where the light falls in the evening, because that is when most living rooms are actually used, and put the reading chair there. Keep pale pieces away from the strongest sun, which will fade them, and let glossy surfaces catch the morning glow rather than the glare. Light is the only furnishing that is free, so arrange everything else around it.",
      ],
    },
    {
      slug: "small-spaces-large-furniture",
      title: "Small spaces, large furniture",
      excerpt:
        "The counterintuitive case for one generous sofa over three timid ones in a small room.",
      author: "Anders Holm",
      readTime: 4,
      body: [
        "It sounds backwards, but small rooms often look better with one generous piece than with several timid ones. A single full-sized sofa gives the eye somewhere to rest, while a cluster of tiny chairs and side tables turns a small room into a busy one.",
        "Choose furniture with slim legs and visible floor beneath it, so the room feels lighter than it is. Keep the palette quiet, avoid blocking windows and let one piece be the star. When there is less to look at, a small space reads as intentional, calm and deliberately made, rather than simply full. Measure twice, then trust your choice.",
      ],
    },
    {
      slug: "arranging-a-room-around-a-table",
      title: "Arranging a room around a table",
      excerpt:
        "Why the dining table deserves to be chosen first, and how to build everything else around it.",
      author: "Priya Sahni",
      readTime: 5,
      body: [
        "If there is one piece worth choosing first, it is the dining table. It is where the household meets, where homework gets done and bills get opened, and it is rarely moved once it is in place. Everything else in the room can adapt to it.",
        "Choose the table for the room’s proportions, leaving at least a metre of clear space around it for chairs and for walking. Hang a light low over its centre, keep the surface mostly bare, and let the chairs be a little more playful than the table itself. A good table makes the rest of a room feel as if it was always meant to be there.",
      ],
    },
  ],

  Essays: [
    {
      slug: "the-case-for-fewer-things",
      title: "The case for fewer things",
      excerpt:
        "Owning less is not an aesthetic. It is a way of paying better attention to what you keep.",
      author: "Elin Marberg",
      readTime: 6,
      body: [
        "Owning less is often presented as an aesthetic, all white walls and empty shelves. That is not what we mean. The case for fewer things is a case for attention: when you have fewer objects, you notice each of them, you look after them and you actually use them.",
        "Most homes hold a great many things that nobody chose and nobody loves. A table that is too big, a chair bought in a hurry, a drawer of tangled cables. Try keeping only what you would be sorry to lose, then replace the rest slowly, one good piece at a time. The house gets quieter, and so, somehow, do you.",
      ],
    },
    {
      slug: "on-buying-once",
      title: "On buying once",
      excerpt:
        "The cheapest chair is rarely the one that costs least. A short argument for buying the right thing the first time.",
      author: "Anders Holm",
      readTime: 5,
      body: [
        "The cheapest chair is rarely the one that costs least. A fifty-pound chair that needs replacing every three years costs far more over a lifetime than a solid one that is still there in thirty, and it ends up in landfill somewhere in between.",
        "Buying once means paying more at the beginning and thinking harder before you do. It means choosing a design you will not tire of, a material that can be mended and a maker who will still be around to answer the phone. It is not a luxury, only a longer view, and it usually turns out to be the more frugal one.",
      ],
    },
    {
      slug: "what-a-chair-remembers",
      title: "What a chair remembers",
      excerpt:
        "Dents in cushions, polish on arms, a worn patch on a leg: the quiet record of a household.",
      author: "Elin Marberg",
      readTime: 4,
      body: [
        "Every chair that has been sat in for a long time carries a record of the household. There is a soft dent in the cushion where one person always sits, a shine on the arm where another rests a hand, and a faint scuff on a leg from the winter the dog was a puppy.",
        "We tend to think of these marks as damage, and in a showroom they would be. In a home they are closer to handwriting. A well-made chair is built so that these traces add to its character rather than ending its life. It is the difference between furniture that gets old and furniture that gets older with you.",
      ],
    },
    {
      slug: "in-praise-of-repair",
      title: "In praise of repair",
      excerpt:
        "A mended thing carries a history a new one cannot. Why we believe repair is a form of respect.",
      author: "Priya Sahni",
      readTime: 5,
      body: [
        "A mended thing carries a history that a new one cannot. The darned sock, the re-glued leg, the drawer front that was replaced after a house move: each one is a small act of respect for the object and for the person who made it in the first place.",
        "We build every piece so that repair is possible: joints that can be re-glued, finishes that can be re-oiled, parts that can be swapped without scrapping the rest. And we will do the repair for you, years later, if you ask. In an age of replacing, mending is a quietly radical thing to do, and a surprisingly satisfying one.",
      ],
    },
    {
      slug: "the-quiet-luxury-of-time",
      title: "The quiet luxury of time",
      excerpt:
        "Handmade is slow, and slow is not a defect. On waiting for something worth waiting for.",
      author: "Elin Marberg",
      readTime: 5,
      body: [
        "Handmade furniture is slow, and slow is not a defect. A table that takes six weeks to make has had six weeks of attention: timber chosen and rested, joints cut and tested, a finish built up coat by coat. That time is in the piece, even if you cannot see it.",
        "Waiting also changes how you feel about the thing you bought. Anticipation turns a purchase into an event, and a delivery into an arrival. It is hard to be impatient with something that was made patiently. We think the wait is part of what you are paying for and, in the end, part of what you are keeping.",
      ],
    },
    {
      slug: "why-we-dont-do-sales",
      title: "Why we don’t do sales",
      excerpt:
        "No flash discounts, no countdown timers. How we price a piece, and why we never change it overnight.",
      author: "Anders Holm",
      readTime: 4,
      body: [
        "We do not run flash sales, countdown timers or ‘last chance’ banners. Every piece has one price, set once, based on the timber, the hours of work and a fair margin to keep the workshop going. It does not change because it happens to be a Friday in November.",
        "Discounts look generous, but they quietly teach people that the first price was never real, and they push everyone to buy in a hurry. We would rather you took your time, visited the showroom, sat on the chair and asked every question you have. If it is right for you, it will still be right next month, at the same price.",
      ],
    },
  ],

  Workshop: [
    {
      slug: "a-day-at-the-bench",
      title: "A day at the bench",
      excerpt:
        "Seven in the morning to five in the afternoon, from the first coffee to the last coat of oil.",
      author: "Priya Sahni",
      readTime: 5,
      body: [
        "The workshop opens at seven, when the light comes in across the benches and the kettle goes on. The first hour is quiet: boards are laid out, drawings are pinned up, and the day’s order of work is agreed over coffee. By eight the first plane is moving.",
        "Mornings are for the loud work, such as milling, cutting and gluing up. After lunch things get calmer, with joinery, fitting and sanding. The last hour is for finishing and sweeping, because a clean bench is the first step of tomorrow’s work. At five the lights go off, and the room smells of oil, shavings and the day’s labour.",
      ],
    },
    {
      slug: "meet-the-people-at-the-bench",
      title: "Meet the people at the bench",
      excerpt:
        "Forty-two makers, eleven nationalities and one shared tea kettle. Who actually builds your furniture.",
      author: "Elin Marberg",
      readTime: 5,
      body: [
        "Forty-two people work at the benches, from eleven different countries, and they share one tea kettle and strong opinions about chisels. Some trained for years in formal apprenticeships. Others arrived from architecture, boat building or simply a love of making things properly.",
        "Each piece we make is built by one maker from start to finish wherever possible, and signed on the underside of a drawer or rail. That is not a marketing idea. It simply means someone is responsible for it. When you receive a piece, you can write to the person who made it, and they will usually write back. They are the best thing about the place.",
      ],
    },
    {
      slug: "the-tools-we-keep",
      title: "The tools we keep",
      excerpt:
        "A handful of planes, chisels and saws do most of the real work. Some of them are older than the workshop.",
      author: "Priya Sahni",
      readTime: 4,
      body: [
        "Most of the real work in a furniture workshop is done by a short list of tools. A few hand planes, a set of sharp chisels, two good saws, a marking knife and a very flat bench will get you a long way, and none of them needs batteries.",
        "Some of ours are older than the workshop. A smoothing plane with a worn beech handle came from a retired cabinetmaker; a mallet was made from an offcut of an old oak beam. We do use machines for the heavy work, but the final step is always done by hand, with a tool that has been sharpened, and sharpened again, until it nearly disappears.",
      ],
    },
    {
      slug: "from-sketch-to-sofa",
      title: "From sketch to sofa",
      excerpt:
        "How a drawing on the back of an envelope becomes a prototype, then a pattern, then a piece in your living room.",
      author: "Anders Holm",
      readTime: 6,
      body: [
        "Every piece starts as a rough drawing, often on the back of an envelope. From there we make a scale model in card or cheap timber, and then a full-size prototype, which is what really matters. A drawing cannot tell you whether a seat is too deep or an arm too high.",
        "The prototype is sat on, leaned against and argued over for weeks. Small changes are made: an inch off the back, a softer edge, a different foam. Only then do we cut a pattern and build the first real piece. By the time a sofa reaches your living room, it has been adjusted, tested and sat in by half the workshop.",
      ],
    },
    {
      slug: "how-a-table-is-made",
      title: "How a table is made",
      excerpt:
        "Fourteen steps from rough plank to finished top. A slow walk through the process.",
      author: "Priya Sahni",
      readTime: 6,
      body: [
        "A solid table takes about fourteen steps, and the first is simply choosing the right planks. They are rested for weeks, planed flat, jointed edge to edge and glued up into a wide top. Then the legs and rails are cut, and the joints between them are marked, chiselled and test-fitted.",
        "After assembly the whole table is scraped, sanded by hand and oiled in thin coats. The last step is to check that it stands without a rock on a flat floor and that every edge is soft to the touch. It takes around three weeks of working time, spread over the six to ten weeks we quote, because wood needs time to settle.",
      ],
    },
    {
      slug: "visiting-the-showroom",
      title: "Visiting the showroom",
      excerpt:
        "What to expect, what to bring, and why we would rather you sat on everything than just looked.",
      author: "Elin Marberg",
      readTime: 3,
      body: [
        "Our showroom sits at the front of the workshop, so you can hear the planes while you look at the finished pieces. There is no sales pitch. Someone will say hello, offer you coffee and leave you alone until you have a question.",
        "Bring photos of your room, a tape measure and, if you can, a sample of your floor or curtains. Sit on everything. Lie on the sofas, pull out the drawers, run your hand along the tables. It is the only way to know whether a piece feels right, and we would much rather you tried it properly than guessed from a photograph.",
      ],
    },
  ],

  Sustainability: [
    {
      slug: "timber-from-managed-forests",
      title: "Timber from managed forests",
      excerpt:
        "Where our wood comes from, how we trace it, and why we buy from foresters we can name.",
      author: "Anders Holm",
      readTime: 5,
      body: [
        "Every board we use comes from a forest that is managed for the long term, which means more trees are planted than felled and the woodland is kept diverse. We buy through foresters and sawmills we know by name, and every delivery arrives with paperwork that traces the timber back to its source.",
        "That traceability matters more than a logo. It lets us say, with a straight face, where a table came from. We favour species that grow well locally, such as oak and ash, rather than tropical hardwoods flown across the world. Responsible sourcing is slower and sometimes costs more, but it is the only way to keep making furniture from wood at all.",
      ],
    },
    {
      slug: "designing-for-repair",
      title: "Designing for repair",
      excerpt:
        "Every piece is built so that a part can be replaced without throwing away the rest.",
      author: "Priya Sahni",
      readTime: 5,
      body: [
        "A lot of modern furniture is designed to be thrown away. Parts are glued, stapled or welded in ways that make taking them apart impossible, so a single broken piece means the whole thing goes to landfill. We design in the opposite direction.",
        "Our legs bolt on, our upholstered seats come off their frames, and our drawer runners can be replaced with a screwdriver. Every fitting is documented and stocked for years after we stop making a model. It adds a little to the cost of design, and saves a great deal over the life of a piece. The most sustainable chair is the one you never replace.",
      ],
    },
    {
      slug: "packaging-without-plastic",
      title: "Packaging without plastic",
      excerpt:
        "Wool blankets, paper and recycled card: how a sofa travels safely without a single roll of foam film.",
      author: "Elin Marberg",
      readTime: 4,
      body: [
        "A sofa has to cross a lot of road to reach you, and it needs protecting on the way. Most furniture is wrapped in foam film and polystyrene, which is used once and almost never recycled. We use wool blankets, recycled card and paper tape instead.",
        "The blankets are collected by the delivery team after your piece is placed and used again on the next job. Card and paper are taken away for recycling. It is slightly more work and slightly more expensive, but we think it is a small price for not putting a hundred metres of plastic film into the world every week.",
      ],
    },
    {
      slug: "the-journey-of-a-log",
      title: "The journey of a log",
      excerpt:
        "From a standing tree to a finished table, in under two hundred kilometres.",
      author: "Anders Holm",
      readTime: 5,
      body: [
        "Much of our oak starts life within two hundred kilometres of the workshop. A tree is felled by a forester who selects it for the health of the wood around it, then milled at a small sawmill nearby and left to air-dry in stacks for a couple of years.",
        "Only then does it come to us, to be kiln-finished, planed and cut. The short route means less fuel, fewer middlemen and a clear view of every step. It also means we can visit the trees, which we do, and know the people who cut them. A table that has travelled two hundred kilometres is easier to feel good about.",
      ],
    },
    {
      slug: "offcuts-and-second-lives",
      title: "Offcuts and second lives",
      excerpt:
        "Nothing leaves the workshop as waste. What happens to the little pieces that fall off the bench.",
      author: "Priya Sahni",
      readTime: 4,
      body: [
        "Nothing in the workshop is thrown away if it can possibly be used again. Offcuts from tabletops become chopping boards, small drawer parts and wedges. Slivers and shavings are bagged for local gardeners and used to heat the workshop through the winter.",
        "The best offcuts are saved in a big wooden crate and given a second life as stools, coat pegs, boxes and small gifts. Sometimes a customer’s leftover oak comes back to them as a matching set of coasters. Waste is mostly a failure of imagination, and the people here are good at imagining. We would rather make one more thing than throw one more thing away.",
      ],
    },
    {
      slug: "how-carbon-neutral-delivery-works",
      title: "How carbon-neutral delivery works",
      excerpt:
        "Short routes, full vans and honest offsets. What we actually do, and what we can’t claim.",
      author: "Anders Holm",
      readTime: 4,
      body: [
        "Carbon-neutral delivery is an easy claim and a hard promise, so here is what we actually do. We keep routes short, load vans fully before they leave and use vehicles that run on the cleanest fuel available to us. Then we measure the emissions that remain.",
        "We offset those emissions through verified tree-planting and soil projects, and we publish the figures every year. We do not pretend offsetting makes the problem disappear. It is a stopgap, and the real aim is to cut the distances and the fuel itself. If we cannot back a claim with a number, we do not make it.",
      ],
    },
  ],
};

const FEATURED = new Set([
  "notes-on-living-slowly",
  "how-we-finish-oak",
  "the-anatomy-of-a-good-joint",
]);

const withDefaults = (category) => (post) => ({
  ...post,
  category,
  image: `/img/blog/${post.slug}.avif`,
  featured: FEATURED.has(post.slug),
});

/* round-robin across categories so "All" feels mixed, like the reference */
function interleave() {
  const lists = CATEGORY_ROUND.map((c) => posts[c].map(withDefaults(c)));
  const rounds = Math.max(...lists.map((l) => l.length));
  const result = [];
  for (let i = 0; i < rounds; i++) {
    for (const list of lists) if (list[i]) result.push(list[i]);
  }
  return result;
}

export const blogs = interleave();

export const featuredBlogs = [
  "notes-on-living-slowly",
  "how-we-finish-oak",
  "the-anatomy-of-a-good-joint",
]
  .map((slug) => blogs.find((b) => b.slug === slug))
  .filter(Boolean);

export const getBlogBySlug = (slug) => blogs.find((b) => b.slug === slug);

/** Same category first, then anything else, never the current article. */
export function getRelatedBlogs(slug, limit = 3) {
  const current = getBlogBySlug(slug);
  if (!current) return [];

  const others = blogs.filter((b) => b.slug !== slug);
  const sameCategory = others.filter((b) => b.category === current.category);
  const rest = others.filter((b) => b.category !== current.category);

  return [...sameCategory, ...rest].slice(0, limit);
}
