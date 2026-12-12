/**
 * Product data (local). 16 products across 6 categories.
 *
 * - price is stored in CENTS (120000 = $1,200). Format it with formatPrice()
 *   from "@/lib/format" so cart maths never touches floats.
 * - category is a slug from PRODUCT_CATEGORIES.
 * - images: /public/img/products/<slug>.avif  (one per product)
 *
 * Pages and components should use the helper functions at the bottom,
 * never the raw array, so this file can be swapped for a database later.
 */

export const PRODUCT_CATEGORIES = [
  { slug: "sofas", label: "Sofas" },
  { slug: "chairs", label: "Chairs" },
  { slug: "tables", label: "Tables" },
  { slug: "storage", label: "Storage" },
  { slug: "objects", label: "Objects" },
  { slug: "outdoor", label: "Outdoor" },
];

/* min / max are in cents, null = open ended */
export const PRICE_RANGES = [
  { id: "any", label: "Any price", min: null, max: null },
  { id: "1000", label: "Up to $1,000", min: null, max: 100000 },
  { id: "2000", label: "Up to $2,000", min: null, max: 200000 },
  { id: "3000", label: "Up to $3,000", min: null, max: 300000 },
  { id: "3000+", label: "Over $3,000", min: 300001, max: null },
];

/* finish palettes, 3 swatches per product */
const SWATCHES = {
  timber: [
    { name: "Natural", hex: "#B88A5B" },
    { name: "Smoked", hex: "#7A5535" },
    { name: "Ebonised", hex: "#2A2018" },
  ],
  fabric: [
    { name: "Oat", hex: "#D8CBB4" },
    { name: "Stone", hex: "#A9A394" },
    { name: "Charcoal", hex: "#3A3633" },
  ],
  leather: [
    { name: "Tan", hex: "#A8683A" },
    { name: "Chestnut", hex: "#6B3E22" },
    { name: "Black", hex: "#211A16" },
  ],
  brass: [
    { name: "Polished", hex: "#C9A24A" },
    { name: "Aged", hex: "#8B6B2A" },
    { name: "Blackened", hex: "#2E2418" },
  ],
  teak: [
    { name: "Honey", hex: "#B07C52" },
    { name: "Weathered", hex: "#7A4F30" },
    { name: "Charcoal", hex: "#2B2118" },
  ],
};

const product = (data) => ({
  badge: null,
  featured: false,
  madeToOrder: false,
  ...data,
  id: data.slug,
  image: `/img/products/${data.slug}.avif`,
});

export const products = [
  /* ---- Sofas (2) ---- */
  product({
    slug: "drift-modular-sofa",
    name: "Drift Modular Sofa",
    category: "sofas",
    material: "Linen",
    price: 120000,
    badge: "Bestseller",
    featured: true,
    rating: 4.8,
    reviewCount: 46,
    tagline: "Rearrange it as your life shifts",
    description:
      "A low, modular sofa in soft oat linen. Rearrange the blocks as your life shifts, and wash the covers when they need it.",
    colors: SWATCHES.fabric,
  }),
  product({
    slug: "nordhem-three-seater",
    name: "Nordhem Three-Seater",
    category: "sofas",
    material: "Wool",
    price: 215000,
    rating: 4.7,
    reviewCount: 31,
    tagline: "Deep, quiet and built to be sat in",
    description:
      "A deep three-seater in brushed wool on a solid oak frame, made for long Sunday afternoons and unhurried guests.",
    colors: SWATCHES.fabric,
  }),

  /* ---- Chairs (3) ---- */
  product({
    slug: "bow-dining-chair",
    name: "Bow Dining Chair",
    category: "chairs",
    material: "Oak",
    price: 42000,
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 128,
    tagline: "Light enough to move, strong enough to last",
    description:
      "A steam-bent oak dining chair with a gentle curved back, light enough to move and strong enough to last for decades.",
    colors: SWATCHES.timber,
  }),
  product({
    slug: "hollis-lounge-chair",
    name: "Hollis Lounge Chair",
    category: "chairs",
    material: "Leather",
    price: 115000,
    badge: "New",
    rating: 4.8,
    reviewCount: 22,
    tagline: "A leather seat that gets better with age",
    description:
      "A walnut-framed lounge chair with a full-grain leather seat that darkens and softens beautifully with every passing year.",
    colors: SWATCHES.leather,
  }),
  product({
    slug: "linden-armchair",
    name: "Linden Armchair",
    category: "chairs",
    material: "Ash",
    price: 89000,
    rating: 4.6,
    reviewCount: 39,
    tagline: "Upright enough to read in",
    description:
      "A generous ash armchair with a woven linen seat, upright enough for reading and soft enough to stay in all evening.",
    colors: SWATCHES.fabric,
  }),

  /* ---- Tables (3) ---- */
  product({
    slug: "arden-dining-table",
    name: "Arden Dining Table",
    category: "tables",
    material: "Oak",
    price: 240000,
    badge: "Bestseller",
    featured: true,
    rating: 4.9,
    reviewCount: 74,
    tagline: "Seats six, eight when pushed",
    description:
      "A solid oak dining table with a hand-rubbed hard-wax finish. It seats six comfortably and eight when everyone leans in.",
    colors: SWATCHES.timber,
  }),
  product({
    slug: "pebble-side-table",
    name: "Pebble Side Table",
    category: "tables",
    material: "Walnut",
    price: 38000,
    rating: 4.7,
    reviewCount: 57,
    tagline: "Sized for a lamp, a book and a cup of tea",
    description:
      "A small walnut side table with softly rounded edges, sized for a lamp, a book and a cup of tea within easy reach.",
    colors: SWATCHES.timber,
  }),
  product({
    slug: "verge-coffee-table",
    name: "Verge Coffee Table",
    category: "tables",
    material: "Ash",
    price: 76000,
    rating: 4.6,
    reviewCount: 43,
    tagline: "Joints that never loosen",
    description:
      "A low ash coffee table with a slim lower shelf, built with mortise and tenon joints that will never loosen.",
    colors: SWATCHES.timber,
  }),

  /* ---- Storage (3) ---- */
  product({
    slug: "cadence-sideboard",
    name: "Cadence Sideboard",
    category: "storage",
    material: "Walnut",
    price: 185000,
    featured: true,
    rating: 4.8,
    reviewCount: 36,
    tagline: "Quiet storage for a loud household",
    description:
      "A long walnut sideboard with three sliding doors, soft-close runners and a hand-cut dovetailed drawer for the small things.",
    colors: SWATCHES.timber,
  }),
  product({
    slug: "alcove-bookshelf",
    name: "Alcove Bookshelf",
    category: "storage",
    material: "Oak",
    price: 132000,
    badge: "New",
    rating: 4.7,
    reviewCount: 18,
    tagline: "Room for a lifetime of books",
    description:
      "Open oak shelving with a solid back panel and adjustable shelves, with room for a lifetime of books and a few objects.",
    colors: SWATCHES.timber,
  }),
  product({
    slug: "brae-tallboy",
    name: "Brae Tallboy",
    category: "storage",
    material: "Ash",
    price: 169000,
    rating: 4.5,
    reviewCount: 24,
    tagline: "Five deep drawers, all wood",
    description:
      "A tall ash chest with five deep drawers on all-wood runners, finished in clear oil so the grain does the talking.",
    colors: SWATCHES.timber,
  }),

  /* ---- Objects (2) ---- */
  product({
    slug: "orb-table-lamp",
    name: "Orb Table Lamp",
    category: "objects",
    material: "Brass",
    price: 62000,
    featured: true,
    rating: 4.7,
    reviewCount: 52,
    tagline: "A small sun for a desk or nightstand",
    description:
      "A hand-blown glass orb that pools light on a desk or nightstand, set on a solid brass base that patinas with age.",
    colors: SWATCHES.brass,
  }),
  product({
    slug: "hearth-serving-bowl",
    name: "Hearth Serving Bowl",
    category: "objects",
    material: "Walnut",
    price: 9500,
    rating: 4.8,
    reviewCount: 88,
    tagline: "For fruit, keys or bread",
    description:
      "A turned walnut bowl for fruit, keys or bread, cut from a single block and finished with a food-safe oil.",
    colors: SWATCHES.timber,
  }),

  /* ---- Outdoor (3) ---- */
  product({
    slug: "terrace-lounge-set",
    name: "Terrace Lounge Set",
    category: "outdoor",
    material: "Teak",
    price: 340000,
    badge: "Made to order",
    madeToOrder: true,
    featured: true,
    rating: 4.9,
    reviewCount: 27,
    tagline: "Timber and stone lounges for terraces with a view",
    description:
      "Weathered teak and marine rope, made to age more gracefully with every season. A sofa, two chairs and a low table.",
    colors: SWATCHES.teak,
  }),
  product({
    slug: "rope-easy-chair",
    name: "Rope Easy Chair",
    category: "outdoor",
    material: "Teak",
    price: 98000,
    badge: "New",
    featured: true,
    rating: 4.8,
    reviewCount: 15,
    tagline: "Made for long evenings on a deck",
    description:
      "Woven rope and oiled teak, made for long evenings on a deck or in a courtyard, with a deep, relaxed seat.",
    colors: SWATCHES.teak,
  }),
  product({
    slug: "courtyard-low-sofa",
    name: "Courtyard Low Sofa",
    category: "outdoor",
    material: "Teak",
    price: 278000,
    rating: 4.7,
    reviewCount: 19,
    tagline: "Outdoor bones, living-room comfort",
    description:
      "A low outdoor sofa in solid teak with weatherproof cushions, designed to sit close to the ground and close together.",
    colors: SWATCHES.teak,
  }),
];

/* ---------------- helpers (the only API pages should use) ---------------- */

export const getProducts = () => products;

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getProductsByCategory = (category) =>
  category === "all" || !category
    ? products
    : products.filter((p) => p.category === category);

export const getFeaturedProducts = (limit = 4) =>
  products.filter((p) => p.featured).slice(0, limit);

export const getCategoryLabel = (slug) =>
  PRODUCT_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

/** [{ slug: "all", label: "All", count: 16 }, { slug: "sofas", ..., count: 2 }, ...] */
export function getCategoryCounts() {
  return [
    { slug: "all", label: "All", count: products.length },
    ...PRODUCT_CATEGORIES.map((c) => ({
      ...c,
      count: products.filter((p) => p.category === c.slug).length,
    })),
  ];
}

/** Same category first, then anything else, never the product itself. */
export function getRelatedProducts(slug, limit = 4) {
  const current = getProductBySlug(slug);
  if (!current) return [];

  const others = products.filter((p) => p.slug !== slug);
  return [
    ...others.filter((p) => p.category === current.category),
    ...others.filter((p) => p.category !== current.category),
  ].slice(0, limit);
}

/**
 * Filter used by the collection page.
 * category: "all" | slug    priceId: id from PRICE_RANGES    query: free text
 */
export function filterProducts({
  category = "all",
  priceId = "any",
  query = "",
} = {}) {
  const range = PRICE_RANGES.find((r) => r.id === priceId) ?? PRICE_RANGES[0];
  const q = query.trim().toLowerCase();

  return products.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (range.min !== null && p.price < range.min) return false;
    if (range.max !== null && p.price > range.max) return false;
    if (!q) return true;

    return [p.name, p.material, p.description, getCategoryLabel(p.category)]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}
