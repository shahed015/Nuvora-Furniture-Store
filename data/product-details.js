/**
 * Long-form content for the product detail page.
 *
 * Per product:  leadTime, width (cm, used in the "Dimensions" text),
 *               measurements (one line), details (2 paragraphs).
 * Per category: dimensions text, measurement note, reviews.
 * Per material: care text.
 *
 * getProductDetails(product) puts it together. When you move to a database,
 * only this file has to change.
 */

const DETAILS = {
  "drift-modular-sofa": {
    leadTime: "6–8 weeks",
    width: 240,
    measurements:
      "Width 240 cm (3 blocks) · Depth 100 cm · Height 70 cm · Seat height 40 cm · Seat depth 60 cm · Weight 52 kg",
    details: [
      "Three soft linen blocks on a kiln-dried oak base, joined with brass connectors that you can undo in a minute. The covers are pre-washed and removable, and the frame inside each block is joined with mortise and tenon, with no screws anywhere in the load path.",
      "The cushions are a feather-and-down blend wrapped around a high-resilience core, so they plump back up with a shake. Move the blocks into an L, a long line or a pair of facing seats as your life changes; the sofa is designed to be rearranged, not replaced.",
    ],
  },
  "nordhem-three-seater": {
    leadTime: "8–10 weeks",
    width: 215,
    measurements:
      "Width 215 cm · Depth 98 cm · Height 78 cm · Seat height 44 cm · Seat depth 56 cm · Weight 58 kg",
    details: [
      "A solid oak frame, joined by hand and glued without a single staple, wrapped in a heavyweight brushed wool woven in Scandinavia. The wool is dense enough to resist pilling and warm enough that the seat never feels cold in the morning.",
      "The suspension is hand-tied in an eight-way pattern, the same slow method used a century ago, because nothing invented since has held a seat’s shape for as long. The cushions are a feather-and-down blend that you plump rather than replace.",
    ],
  },
  "bow-dining-chair": {
    leadTime: "4–6 weeks",
    width: 48,
    measurements:
      "Width 48 cm · Depth 52 cm · Height 82 cm · Seat height 46 cm · Weight 4.8 kg",
    details: [
      "A single steam-bent oak back rail curves from the seat to the top of the chair, so the grain runs unbroken through the curve and the back is stronger than any carved version. The legs are joined to the seat with wedged mortise and tenon joints.",
      "Each chair is finished with eight thin coats of hard-wax oil, hand-rubbed and left to cure, which leaves the oak looking and feeling like wood. At under five kilos it is light enough to move with one hand and strong enough to be passed down.",
    ],
  },
  "hollis-lounge-chair": {
    leadTime: "6–8 weeks",
    width: 72,
    measurements:
      "Width 72 cm · Depth 80 cm · Height 76 cm · Seat height 40 cm · Weight 14 kg",
    details: [
      "A solid walnut frame with a wide, gently reclined back and a seat of full-grain vegetable-tanned leather, stitched by hand and stretched over a webbed base. The leather is dyed through and left uncoated, so it keeps its natural pores and grows richer with use.",
      "The walnut is selected from a single board for each chair, so the grain runs evenly across the arms and legs. Joints are mortise and tenon, glued and pegged, and the whole chair is oiled by hand. It is made to be sat in for decades.",
    ],
  },
  "linden-armchair": {
    leadTime: "5–7 weeks",
    width: 70,
    measurements:
      "Width 70 cm · Depth 74 cm · Height 80 cm · Seat height 42 cm · Weight 9 kg",
    details: [
      "A pale ash frame with generous, slightly flared arms, and a seat woven by hand from undyed linen webbing over a sprung base. The weave lets the seat breathe in summer and holds its shape long after foam would have flattened.",
      "The back is upright enough to read in and soft enough to stay in. Ash is chosen for its elasticity, which gives the frame a gentle spring, and the whole chair is finished with a clear oil that keeps the grain light and visible.",
    ],
  },
  "arden-dining-table": {
    leadTime: "6–8 weeks",
    width: 220,
    measurements:
      "Length 220 cm · Width 95 cm · Height 75 cm · Top thickness 40 mm · Weight 62 kg · Seats 6 to 8",
    details: [
      "A solid oak top, glued up from wide boards that are chosen and matched by eye so the grain flows across the whole surface. The top is fixed with sliding brackets that let the oak move with the seasons without cracking.",
      "The legs are joined to the frame with through mortise and tenon joints, the strongest joint we know, and the whole table is finished with a hard-wax oil that keeps the surface repairable for life. It seats six comfortably and eight when everyone leans in.",
    ],
  },
  "pebble-side-table": {
    leadTime: "3–4 weeks",
    width: 42,
    measurements: "Width 42 cm · Depth 42 cm · Height 48 cm · Weight 6 kg",
    details: [
      "Cut from a single block of solid walnut and shaped by hand, with a softly rounded top that is kind to elbows and cups. The legs are tapered and joined to the top with round tenons, wedged from above.",
      "It is finished with a clear oil that deepens the colour of the walnut and leaves it warm to the touch. Small enough to carry from room to room, and solid enough that it will not wobble when you put a lamp on it.",
    ],
  },
  "verge-coffee-table": {
    leadTime: "4–6 weeks",
    width: 120,
    measurements:
      "Length 120 cm · Width 60 cm · Height 38 cm · Lower shelf clearance 22 cm · Weight 18 kg",
    details: [
      "A low ash table with a slim lower shelf, built around a frame of mortise and tenon joints that will never loosen. The top is a single wide panel of ash with a soft, rounded edge.",
      "Ash is pale, strong and slightly elastic, which makes it ideal for a table that gets leaned on, sat on and moved around. We finish it with a clear hard-wax oil so the grain stays visible and the surface can be repaired in minutes.",
    ],
  },
  "cadence-sideboard": {
    leadTime: "6–8 weeks",
    width: 180,
    measurements:
      "Width 180 cm · Depth 45 cm · Height 72 cm · Interior shelf height 28 cm · Weight 54 kg",
    details: [
      "A long walnut carcass with three sliding doors that run on all-wood runners and close with a soft push, and a single drawer with hand-cut dovetails for the small things. Every joint is glued and pegged, with no staples or screws in the structure.",
      "The interior is lined in oak so that it smells of wood, not chipboard, and the shelves are adjustable. The back is solid timber rather than hardboard, which is why it feels heavy and quiet when you move it.",
    ],
  },
  "alcove-bookshelf": {
    leadTime: "5–7 weeks",
    width: 100,
    measurements:
      "Width 100 cm · Depth 32 cm · Height 200 cm · Shelf thickness 28 mm · 5 adjustable shelves · Weight 38 kg",
    details: [
      "Open oak shelving built around a solid back panel and joined with through tenons that you can see and feel. The shelves are 28 mm thick and rest on hidden pins, so you can move them in 3 cm steps.",
      "It is made to hold a lifetime of books: each shelf carries 40 kg without bowing. The top is flat and wide, ready for a lamp and a plant. Finished in a hard-wax oil that is as easy to repair as it is to apply.",
    ],
  },
  "brae-tallboy": {
    leadTime: "6–8 weeks",
    width: 80,
    measurements:
      "Width 80 cm · Depth 48 cm · Height 130 cm · 5 drawers · Drawer depth 38 cm · Weight 44 kg",
    details: [
      "A tall ash chest with five deep drawers that run on all-wood runners, waxed so they glide without a sound. The drawer fronts are cut from a single board, so the grain flows from top to bottom.",
      "Every drawer is joined with hand-cut dovetails, and the carcass with wedged tenons. We finish it in a clear oil so the ash stays pale and the grain does the talking. It is tall enough to hold a whole wardrobe’s worth of folded clothes.",
    ],
  },
  "orb-table-lamp": {
    leadTime: "2–3 weeks",
    width: 22,
    measurements:
      "Height 38 cm · Diameter 22 cm · Cable 2 m · Weight 2.4 kg · Bulb E27, up to 40 W",
    details: [
      "A hand-blown glass orb, made by a small studio and polished until it glows when lit, set on a solid brass base that has been turned on a lathe and left unlacquered. The glass is frosted on the inside to soften the light.",
      "The cable is two metres of fabric-covered wire, and the lamp takes any standard bulb, though a warm, low-wattage one is best. Because the brass is bare, it will darken and warm with handling; you can polish it back whenever you like.",
    ],
  },
  "hearth-serving-bowl": {
    leadTime: "1–2 weeks",
    width: 30,
    measurements:
      "Diameter 30 cm · Height 11 cm · Wall thickness 8 mm · Weight 0.9 kg",
    details: [
      "Turned from a single block of solid walnut, then hand-sanded and rubbed with a food-safe oil. The walls are thin at the lip and thicker at the base, which gives it a satisfying weight in the hand.",
      "Use it for fruit, bread, keys or nothing at all. Every bowl is slightly different, because no two blocks of walnut share the same grain. It is made to be handled, not hidden away.",
    ],
  },
  "terrace-lounge-set": {
    leadTime: "8–10 weeks",
    width: 200,
    measurements:
      "Sofa: width 200 cm · depth 85 cm · height 70 cm. Armchair (x2): width 75 cm. Table: 90 x 60 cm, height 38 cm · Total weight 118 kg",
    details: [
      "A set of solid teak pieces, a three-seat sofa, two armchairs and a low table, joined with stainless fixings and finished with marine-grade rope. Teak is naturally rich in oils, so it resists rot, insects and water without any coating.",
      "The cushions have quick-drying foam cores and removable, washable covers in solution-dyed fabric that holds its colour in strong sun. The whole set is made to order and built to weather gracefully, silvering slowly if you leave it untreated.",
    ],
  },
  "rope-easy-chair": {
    leadTime: "6–8 weeks",
    width: 68,
    measurements:
      "Width 68 cm · Depth 78 cm · Height 82 cm · Seat height 36 cm · Weight 11 kg",
    details: [
      "A deep, low-slung chair in oiled teak, with a seat and back woven by hand from marine rope that gives slightly under you and never goes slack. The arms are wide and flat, wide enough for a glass.",
      "Each chair takes a craftsperson about two days to weave, and the rope is replaceable if it ever wears. It is light enough to move around a deck, and strong enough to be left out all year.",
    ],
  },
  "courtyard-low-sofa": {
    leadTime: "8–10 weeks",
    width: 190,
    measurements:
      "Width 190 cm · Depth 82 cm · Height 62 cm · Seat height 34 cm · Weight 48 kg",
    details: [
      "A low outdoor sofa in solid teak, designed to sit close to the ground and close together. The frame is joined with mortise and tenon and stainless fixings, and the open slatted back lets air and water pass through.",
      "The seat and back cushions are filled with quick-drying foam and covered in removable, solution-dyed fabric. It is made for evenings in a courtyard or on a terrace, and finished in teak oil that you can renew whenever you like.",
    ],
  },
};

/* ---------- by category ---------- */

const DIMENSIONS = {
  sofas: (w) => [
    "Built for lounging rather than perching. It seats three across comfortably, or two with room to fold your legs up sideways, and the seat runs deep enough that most people reach for a back cushion to sit upright.",
    `At ${w} cm wide it needs a clear wall run of roughly ${w + 20} cm to breathe, and on its side it clears a standard 76 cm doorway once the feet are unscrewed. If your hallway turns a tight corner, send us a photograph before you order and we will tell you honestly whether it will make the journey.`,
  ],
  chairs: () => [
    "Sized for real bodies and real rooms. The seat is shaped for long sittings without numbing the legs, and the back gives support without forcing you upright.",
    "It tucks neatly under most tables and sits comfortably beside others without crowding. If you are matching it to an existing table, measure from the floor to the underside of the tabletop; a seat about 28 cm lower than the top is the most comfortable.",
  ],
  tables: () => [
    "Proportioned so that people can sit comfortably, reach the middle and still see each other across the surface. The legs are set in from the corners, so nobody ends up wrestling a table leg for room.",
    "Leave about 90 cm of clear floor on every side if people will sit around it, or 45 cm between a coffee table and the sofa. If you are unsure, tape the footprint on the floor for a day and walk around it.",
  ],
  storage: (w) => [
    "A deliberate depth: shallow enough to live in a hallway or a dining room, deep enough to swallow what you actually own. Shelves and drawers are sized for real things, such as books, linens, plates and the odds and ends that never find a home.",
    `At ${w} cm wide it wants a clear wall of at least ${w + 10} cm, and we recommend leaving 3 cm behind it for skirting boards and cables. Everything arrives assembled, so check that it will clear your front door and any turns on the way in.`,
  ],
  objects: () => [
    "Small enough to move around the house, and finished on every side so it looks right from any angle.",
    "Set it where it will be seen from the sofa, the table and the doorway before you decide. A piece like this earns its place by being noticed in passing.",
  ],
  outdoor: (w) => [
    "Generous enough to live in, and low enough to stay out of the wind. The seat depth and back angle are set for long afternoons rather than quick breaks, and every part is sized to be carried through a garden gate.",
    `At ${w} cm across it needs about ${w + 30} cm of clear space on a deck or terrace so you can walk around it, and a level surface to stand on. If the ground slopes or is soft, tell us and we will recommend feet or a base.`,
  ],
};

const MEASURE_NOTES = {
  sofas:
    "Seat depth is the measurement that decides how you will live with it: a deep seat is for sprawling, not for sitting bolt upright, so plan on a back cushion if you like to read here. Leg clearance underneath is 14 cm, enough for a standard vacuum head to pass.",
  chairs:
    "Seat height is the number that matters most. Measure from the floor to the underside of your table or desk and leave around 28 cm for comfortable legroom. Every chair has felt pads on its feet, so it slides quietly on a hard floor.",
  tables:
    "Height is set for standard dining chairs, with about 28 cm between seat and top. If you plan to use stools or a tall bench, tell us before you order and we will adjust it, which is one of the things we can do on a made-to-order piece.",
  storage:
    "Interior dimensions of drawers and shelves are a little smaller than you might expect, because the timber is thick. If you want it to hold something specific, such as a record collection or large serving dishes, send us the measurements and we will check before we begin.",
  objects:
    "Measurements are for the piece alone, without packaging. Where there is a cable it is two metres long and finished in fabric, and the base is weighted so it will not tip when brushed against.",
  outdoor:
    "Dimensions include the cushions where they are supplied. Allow a few centimetres of variation in cushion height as the foam settles over the first weeks, and note that rope tension softens slightly with use.",
};

/* ---------- by material ---------- */

const CARE_GROUP = {
  Linen: "fabric",
  Wool: "fabric",
  Oak: "timber",
  Walnut: "timber",
  Ash: "timber",
  Leather: "leather",
  Brass: "brass",
  Teak: "teak",
};

const CARE = {
  fabric: [
    "Vacuum weekly with an upholstery head and rotate the seat and back cushions so they wear and fade at the same rate. Blot spills straight away with a clean, dry cloth, working from the outside in, and never rub, which only drives a stain deeper into the weave.",
    "Once a year, a professional upholstery clean will lift the whole piece back to life. Keep it out of long hours of direct sun, which can lighten colours unevenly over a summer, and away from radiators that dry one side faster than the other.",
    "The fabric is meant to soften, crease and gently patina. That lived-in character is the whole point of the material, not a fault to be steamed away. If a cover is ever damaged beyond cleaning, we can remake it from the original pattern rather than writing off the piece.",
  ],
  timber: [
    "Wipe with a soft, slightly damp cloth and dry straight away. Use coasters and mats under hot or wet things, and lift rather than drag objects across the surface. Keep the piece away from radiators and out of long hours of direct sun, which can dry and lighten the wood.",
    "Once a year, rub in a thin coat of the hard-wax oil we send with every order. A light rub with a fine pad takes out most marks first, and the wood drinks the oil back in. Scratches and rings are repaired in minutes, not stripped and started again.",
    "Solid timber moves with the seasons, so a hairline crack along the grain or a slight change in tone is the wood being wood. Keep the room between 40 and 60 percent humidity if you can, and if something worries you, send a photograph and we will tell you honestly.",
  ],
  leather: [
    "Dust with a soft dry cloth and wipe with a barely damp one. Keep leather out of direct sun and at least 30 cm from radiators, which dry it and make it crack. Blot spills immediately, and never use household cleaners or wipes.",
    "Once a year, feed the hide with a little leather balm, working it in with a soft cloth in small circles. The leather will drink what it needs, and will darken a little each time, which is its natural patina developing.",
    "Full-grain leather keeps its scars, creases and pores, and they are the evidence of a real hide. Expect it to soften, darken and show where you sit. That is not damage. If a seam or a panel ever fails, we can replace it.",
  ],
  brass: [
    "Wipe with a soft dry cloth to remove dust and fingerprints. Avoid abrasive pads and chemical polishes, and keep water away from the brass. Unlacquered brass will darken and warm with handling, which is exactly how it is meant to age.",
    "If you prefer the bright look, polish it back with a little brass cleaner and a soft cloth, then buff dry. The glass can be wiped with a damp cloth, but unplug the lamp and let it dry fully before switching it on.",
    "The finish is a living surface and will never look the same in two years. Some people love the patina and some polish it every few months. Both are right. If a part ever fails, every component can be replaced separately.",
  ],
  teak: [
    "Rinse with fresh water and a soft brush every few months to clear dust, pollen and salt. Wash the cushion covers cold and let them dry fully in the shade before putting them back, and store cushions inside during long wet spells.",
    "Teak left untreated will weather to a soft silver-grey, which is entirely natural and does not weaken the wood. To keep the honey colour, rub in teak oil once or twice a year after a clean. Rope can be hosed down and left to dry in the air.",
    "Teak is naturally rich in oils and resists rot and insects, so it needs very little. Small surface checks along the grain are normal outdoors. Over winter, cover or store the pieces, and if any part ever fails, we can replace it from the original pattern.",
  ],
};

/* ---------- reviews by category ---------- */

const REVIEWS = {
  sofas: [
    {
      stars: 5,
      quote:
        "We sat on it in the showroom, then thought about it for a month. Two people carried it in and it was in place in ten minutes. Nothing creaks.",
      author: "Anders H., Copenhagen",
    },
    {
      stars: 5,
      quote:
        "The linen is the whole point. It looked lovely on day one, and now it looks like ours. My children have both fallen asleep on it.",
      author: "Elin M., Oslo",
    },
    {
      stars: 4,
      quote:
        "Deeper than I expected, in the best way. Measure your room properly; the lead time ran to nine weeks, not eight, but it was worth the wait.",
      author: "Priya S., London",
    },
    {
      stars: 5,
      quote:
        "Four years in and the cushions still plump back up. Best sofa we have owned.",
      author: "Marco V., Milan",
    },
  ],
  chairs: [
    {
      stars: 5,
      quote:
        "Light enough to move with one hand, and somehow more comfortable than chairs at twice the price.",
      author: "Johan K., Gothenburg",
    },
    {
      stars: 5,
      quote:
        "We bought six for the dining table. Two years of daily use and not one has wobbled.",
      author: "Sara L., Stockholm",
    },
    {
      stars: 4,
      quote:
        "Beautiful, and the oil finish is easy to refresh. The seat is firm, so I added a thin cushion.",
      author: "Tom R., Bristol",
    },
    {
      stars: 5,
      quote:
        "It arrived with a note from the person who made it. I did not expect that, and I loved it.",
      author: "Ines P., Lisbon",
    },
  ],
  tables: [
    {
      stars: 5,
      quote:
        "The top is gorgeous and the grain is unreal. It has a few marks already, and I like them.",
      author: "Nils A., Malmö",
    },
    {
      stars: 5,
      quote:
        "Solid and quiet. It took two of us to lift, and it will outlive us both.",
      author: "Hanna B., Helsinki",
    },
    {
      stars: 4,
      quote:
        "Exactly what we wanted. Delivery slipped by a week, but they told us early and kept us updated.",
      author: "Chris D., Dublin",
    },
    {
      stars: 5,
      quote:
        "We have eaten every meal at it for three years. It looks better each month.",
      author: "Leila N., Berlin",
    },
  ],
  storage: [
    {
      stars: 5,
      quote:
        "The doors close with a soft push and no sound. I keep opening them just to hear it.",
      author: "Mats E., Uppsala",
    },
    {
      stars: 5,
      quote:
        "Quality that you can feel when you open a drawer. The dovetails are a joy.",
      author: "Freya W., Edinburgh",
    },
    {
      stars: 4,
      quote:
        "Heavier than expected, which is a compliment. Check the doorway width before you order.",
      author: "Oskar T., Aarhus",
    },
    {
      stars: 5,
      quote: "Holds all our books, and looks like it was built into the room.",
      author: "Maria G., Madrid",
    },
  ],
  objects: [
    {
      stars: 5,
      quote:
        "The light is warm and soft. It sits on my desk and makes the whole room calmer.",
      author: "Eva S., Vienna",
    },
    {
      stars: 5,
      quote:
        "A small thing that feels like a big one in the hand. The weight is perfect.",
      author: "Daniel F., Toronto",
    },
    {
      stars: 4,
      quote:
        "Lovely, and the brass is already starting to warm. I wish the cable were a little longer.",
      author: "Alice H., Brighton",
    },
    {
      stars: 5,
      quote:
        "A gift for my sister, who loves wood. She has not stopped using it.",
      author: "Peter O., Zurich",
    },
  ],
  outdoor: [
    {
      stars: 5,
      quote:
        "Left out through a wet winter under a cover, and it came through beautifully. The teak has silvered slightly.",
      author: "Karin J., Bergen",
    },
    {
      stars: 5,
      quote:
        "The deepest, most relaxed chairs we have ever sat in. Evenings on the deck have changed.",
      author: "Ben M., Sydney",
    },
    {
      stars: 4,
      quote:
        "Made to order, so be patient. When it arrived, we understood why. The rope work is superb.",
      author: "Sophie C., Paris",
    },
    {
      stars: 5,
      quote:
        "Heavy, solid and quiet in the wind. It looks as if it grew there.",
      author: "Lars P., Tromsø",
    },
  ],
};

export const TRUST_ITEMS = [
  "Free delivery",
  "Ten-year guarantee",
  "30-day returns",
];

/** Share of 5/4/3/2/1 star reviews that adds up to 100 and roughly matches the average. */
function getDistribution(rating) {
  const spread = Math.max(0, Math.round(493 - rating * 100)); // p4 + 2*p3
  const p3 = Math.floor(spread / 5);
  const p4 = spread - 2 * p3;
  const p2 = 1;
  const p1 = 1;
  const p5 = 100 - p4 - p3 - p2 - p1;

  return [
    { star: 5, percent: p5 },
    { star: 4, percent: p4 },
    { star: 3, percent: p3 },
    { star: 2, percent: p2 },
    { star: 1, percent: p1 },
  ];
}

export function getProductDetails(product) {
  const extra = DETAILS[product.slug];
  const group = CARE_GROUP[product.material] ?? "timber";

  return {
    leadTime: extra?.leadTime ?? "6–8 weeks",
    sections: [
      {
        title: "Details & materials",
        paragraphs: extra?.details ?? [product.description],
      },
      {
        title: "Dimensions",
        paragraphs: DIMENSIONS[product.category](extra?.width ?? 100),
      },
      { title: "Care", paragraphs: CARE[group] },
      {
        title: "Measurements",
        paragraphs: [
          extra?.measurements ?? "",
          MEASURE_NOTES[product.category],
        ].filter(Boolean),
      },
    ],
    reviews: REVIEWS[product.category] ?? [],
    distribution: getDistribution(product.rating),
  };
}
