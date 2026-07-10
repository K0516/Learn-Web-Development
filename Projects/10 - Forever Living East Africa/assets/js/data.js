/**
 * Single source of truth for site content: business info, nav, products,
 * testimonials and FAQs. Edit this file to rebrand or update the catalogue —
 * every page reads from here, so nothing needs to be hand-edited per page.
 */

// TODO: replace with your own distributor details.
const SITE = {
  businessName: "Forever Living — East Africa",
  distributorName: "[Your Name], Forever Business Owner",
  fboId: "FBO ID: [your ID]",
  tagline: "Authentic Forever Living products, delivered across East Africa.",
  phoneDisplay: "+254 7XX XXX XXX",
  whatsappNumber: "254700000000", // digits only, country code, no plus
  email: "hello@example.com",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  tiktok: "https://tiktok.com/",
  serviceArea: ["Kenya", "Uganda", "Tanzania", "Rwanda", "Ethiopia", "Zambia"],
  currency: "KES",
  // TODO: replace with your real business details before launch.
  location: "Nairobi, Kenya — serving all of East Africa",
  hours: "Mon – Sat: 8:00am – 7:00pm EAT",
};

const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "Weight Management", href: "weight-management.html" },
  { label: "Aloe Drinks", href: "aloe-drinks.html" },
  { label: "Skincare", href: "skincare.html" },
  { label: "Infinite Anti-Aging", href: "infinite-anti-aging.html" },
  { label: "Sonya Collection", href: "sonya-collection.html" },
  { label: "Wellness", href: "wellness.html" },
  { label: "About", href: "about.html" },
  { label: "Testimonials", href: "testimonials.html" },
  { label: "Contact", href: "contact.html" },
];

function formatPrice(amount) {
  return `${SITE.currency} ${amount.toLocaleString("en-KE")}`;
}

function whatsappLink(message) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Product catalogue. `img` paths point to assets/images/products/<category>/.
 * Drop files with these exact names into those folders and photos appear
 * automatically — see assets/images/README.md for the full manifest.
 * Prices are placeholders — update to your current FLP East Africa price list.
 */
const PRODUCTS = {
  "weight-management": [
    {
      id: "c9",
      name: "Clean 9 (C9)",
      tag: "9-Day Program",
      desc: "Our best-selling cleanse: Aloe Vera Gel, Forever Lite Ultra shakes and Forever Fiber to reset your habits in 9 days.",
      price: 13500,
      img: "assets/images/products/weight-management/c9-kit.jpg",
      badge: "Best Seller",
    },
    {
      id: "fit15",
      name: "Fit 15",
      tag: "15-Day Program",
      desc: "The natural follow-on to C9 — build lean muscle and lock in results with a structured 15-day nutrition plan.",
      price: 15500,
      img: "assets/images/products/weight-management/fit15-kit.jpg",
      badge: "Popular",
    },
    {
      id: "lite-ultra-vanilla",
      name: "Forever Lite Ultra (Vanilla)",
      tag: "Shake Mix",
      desc: "A complete, protein-rich meal replacement shake with essential vitamins and minerals.",
      price: 6800,
      img: "assets/images/products/weight-management/lite-ultra-vanilla.jpg",
    },
    {
      id: "lite-ultra-chocolate",
      name: "Forever Lite Ultra (Chocolate)",
      tag: "Shake Mix",
      desc: "Rich chocolate shake with whey protein, perfect for breakfast or a healthy snack replacement.",
      price: 6800,
      img: "assets/images/products/weight-management/lite-ultra-chocolate.jpg",
    },
    {
      id: "therm",
      name: "Forever Therm",
      tag: "Metabolism Support",
      desc: "A thermogenic blend of green tea, guarana and yerba mate to support energy and metabolism.",
      price: 5200,
      img: "assets/images/products/weight-management/forever-therm.jpg",
    },
    {
      id: "fiber",
      name: "Forever Fiber",
      tag: "Daily Fiber",
      desc: "Tasteless, easy-to-mix soluble fiber supplement that supports digestive health.",
      price: 4200,
      img: "assets/images/products/weight-management/forever-fiber.jpg",
    },
    {
      id: "garcinia",
      name: "Forever Garcinia Plus",
      tag: "Appetite Support",
      desc: "Garcinia cambogia extract to help curb appetite as part of a calorie-controlled diet.",
      price: 4600,
      img: "assets/images/products/weight-management/forever-garcinia-plus.jpg",
    },
  ],

  "aloe-drinks": [
    {
      id: "aloe-vera-gel",
      name: "Forever Aloe Vera Gel",
      tag: "Signature Drink",
      desc: "99.3% pure inner-leaf Aloe Vera Gel — the foundation of every Forever routine, stabilized to preserve every nutrient.",
      price: 3800,
      img: "assets/images/products/aloe-drinks/aloe-vera-gel.jpg",
      badge: "Best Seller",
    },
    {
      id: "aloe-berry-nectar",
      name: "Forever Aloe Berry Nectar",
      tag: "Aloe Drink",
      desc: "Aloe Vera Gel blended with cranberry and apple juice for a lightly sweet daily drink.",
      price: 3900,
      img: "assets/images/products/aloe-drinks/aloe-berry-nectar.jpg",
    },
    {
      id: "aloe-peaches",
      name: "Forever Aloe Peaches",
      tag: "Aloe Drink",
      desc: "Aloe Vera Gel with real peach pieces — a fibre-rich, refreshing way to drink your aloe.",
      price: 3900,
      img: "assets/images/products/aloe-drinks/aloe-peaches.jpg",
    },
    {
      id: "forever-freedom",
      name: "Forever Freedom",
      tag: "Joint Support",
      desc: "Aloe Vera Gel with glucosamine, chondroitin and MSM to support flexible, healthy joints.",
      price: 5600,
      img: "assets/images/products/aloe-drinks/forever-freedom.jpg",
    },
    {
      id: "forever-argi-plus",
      name: "Forever ARGI+",
      tag: "Performance",
      desc: "L-Arginine blend with vitamins and antioxidants to support circulation and vitality.",
      price: 7200,
      img: "assets/images/products/aloe-drinks/forever-argi-plus.jpg",
      badge: "Premium",
    },
    {
      id: "pomesteen-power",
      name: "Forever Pomesteen Power",
      tag: "Antioxidant Drink",
      desc: "A rich blend of pomegranate, mangosteen and other antioxidant fruits.",
      price: 5400,
      img: "assets/images/products/aloe-drinks/pomesteen-power.jpg",
    },
  ],

  skincare: [
    {
      id: "aloe-scrub",
      name: "Forever Aloe Scrub",
      tag: "Exfoliator",
      desc: "Gentle jojoba-bead exfoliating gel that reveals brighter, smoother skin.",
      price: 3400,
      img: "assets/images/products/skincare/aloe-scrub.jpg",
    },
    {
      id: "aloe-body-wash",
      name: "Forever Aloe Body Wash",
      tag: "Cleanser",
      desc: "A creamy, soap-free body wash enriched with aloe vera and moisturizers.",
      price: 3200,
      img: "assets/images/products/skincare/aloe-body-wash.jpg",
    },
    {
      id: "bright-toothgel",
      name: "Forever Bright Toothgel",
      tag: "Oral Care",
      desc: "Fluoride-free toothgel with aloe vera and bee propolis for a naturally fresh smile.",
      price: 1600,
      img: "assets/images/products/skincare/bright-toothgel.jpg",
      badge: "Best Seller",
    },
    {
      id: "aloe-moisturizing-lotion",
      name: "Forever Aloe Moisturizing Lotion",
      tag: "Body Care",
      desc: "Lightweight, fast-absorbing lotion that hydrates without a greasy after-feel.",
      price: 3300,
      img: "assets/images/products/skincare/aloe-moisturizing-lotion.jpg",
    },
    {
      id: "aloe-fleur-de-jouvence",
      name: "Aloe Fleur de Jouvence Set",
      tag: "Anti-Aging Set",
      desc: "A 3-step collagen and elastin skincare set that firms and restores radiance.",
      price: 9800,
      img: "assets/images/products/skincare/aloe-fleur-de-jouvence.jpg",
      badge: "Premium",
    },
    {
      id: "marine-mask",
      name: "Forever Marine Mask",
      tag: "Face Mask",
      desc: "A cooling gel mask with algae extract that tightens and refreshes tired skin.",
      price: 4200,
      img: "assets/images/products/skincare/marine-mask.jpg",
    },
  ],

  "infinite-anti-aging": [
    {
      id: "infinite-restoring-creme",
      name: "Infinite Restoring Crème",
      tag: "Day/Night Cream",
      desc: "An advanced anti-aging moisturizer that visibly firms and restores skin's elasticity.",
      price: 8600,
      img: "assets/images/products/infinite-anti-aging/infinite-restoring-creme.jpg",
      badge: "Best Seller",
    },
    {
      id: "infinite-illuminating-serum",
      name: "Infinite Illuminating Serum",
      tag: "Serum",
      desc: "A lightweight serum that brightens and evens tone for a luminous finish.",
      price: 9200,
      img: "assets/images/products/infinite-anti-aging/infinite-illuminating-serum.jpg",
    },
    {
      id: "infinite-eye-serum",
      name: "Infinite Restoring Eye Serum",
      tag: "Eye Care",
      desc: "A silky roll-on serum that targets fine lines and refreshes the eye area.",
      price: 8200,
      img: "assets/images/products/infinite-anti-aging/infinite-eye-serum.jpg",
    },
    {
      id: "infinite-cleanser",
      name: "Infinite Cleanser",
      tag: "Cleanser",
      desc: "A creamy, sulphate-free cleanser that preps skin for the Infinite routine.",
      price: 6400,
      img: "assets/images/products/infinite-anti-aging/infinite-cleanser.jpg",
    },
  ],

  "sonya-collection": [
    {
      id: "sonya-cleanser",
      name: "Sonya Daily Cleanser",
      tag: "Skincare",
      desc: "A gentle, sulphate-free gel cleanser for the first step of the Sonya routine.",
      price: 4400,
      img: "assets/images/products/sonya-collection/sonya-cleanser.jpg",
    },
    {
      id: "sonya-daily-moisturizer",
      name: "Sonya Daily Moisturizer",
      tag: "Skincare",
      desc: "A lightweight daily moisturizer with SPF-friendly hydration for all skin types.",
      price: 4800,
      img: "assets/images/products/sonya-collection/sonya-daily-moisturizer.jpg",
    },
    {
      id: "sonya-skin-care-system",
      name: "Sonya Skin Care System",
      tag: "Full Routine",
      desc: "The complete 4-step Sonya routine — cleanse, tone, treat and moisturize.",
      price: 15600,
      img: "assets/images/products/sonya-collection/sonya-skin-care-system.jpg",
      badge: "Best Value",
    },
    {
      id: "sonya-primer",
      name: "Sonya Radiance Perfecting Primer",
      tag: "Color Cosmetics",
      desc: "A silky primer that blurs pores and preps skin for flawless makeup application.",
      price: 3600,
      img: "assets/images/products/sonya-collection/sonya-primer.jpg",
    },
    {
      id: "sonya-concealer",
      name: "Sonya Correcting Concealer",
      tag: "Color Cosmetics",
      desc: "Buildable, skincare-infused concealer that brightens and evens the complexion.",
      price: 3200,
      img: "assets/images/products/sonya-collection/sonya-concealer.jpg",
    },
    {
      id: "sonya-color-cosmetics",
      name: "Sonya Color Cosmetics Set",
      tag: "Color Cosmetics",
      desc: "A curated edit of Sonya's color range — made to complement your skincare routine.",
      price: 6900,
      img: "assets/images/products/sonya-collection/sonya-color-cosmetics.jpg",
    },
  ],

  wellness: [
    {
      id: "arctic-sea",
      name: "Forever Arctic Sea",
      tag: "Omega-3",
      desc: "A balanced blend of fish and calamari oil delivering essential Omega-3 fatty acids.",
      price: 6200,
      img: "assets/images/products/wellness/arctic-sea.jpg",
      badge: "Best Seller",
    },
    {
      id: "multi-maca",
      name: "Forever Multi-Maca",
      tag: "Vitality",
      desc: "A daily multivitamin built on Peruvian maca root to support energy and hormone balance.",
      price: 4900,
      img: "assets/images/products/wellness/multi-maca.jpg",
    },
    {
      id: "active-ha",
      name: "Forever Active HA",
      tag: "Joint & Skin",
      desc: "Hyaluronic acid supplement supporting joint comfort and skin hydration from within.",
      price: 7400,
      img: "assets/images/products/wellness/active-ha.jpg",
    },
    {
      id: "immublend",
      name: "Forever Immublend",
      tag: "Immune Support",
      desc: "A daily immune-support blend with vitamin C, zinc and botanical extracts.",
      price: 5100,
      img: "assets/images/products/wellness/immublend.jpg",
    },
    {
      id: "forever-move",
      name: "Forever Move",
      tag: "Joint Health",
      desc: "A fast-acting joint support formula with turmeric and boswellia extracts.",
      price: 6600,
      img: "assets/images/products/wellness/forever-move.jpg",
    },
    {
      id: "b12-plus",
      name: "Forever B12 Plus",
      tag: "Energy",
      desc: "A convenient spray delivering vitamin B12 to support natural energy production.",
      price: 3400,
      img: "assets/images/products/wellness/b12-plus.jpg",
    },
    {
      id: "forever-daily",
      name: "Forever Daily",
      tag: "Multivitamin",
      desc: "A comprehensive daily multivitamin and mineral supplement in convenient tablets.",
      price: 5800,
      img: "assets/images/products/wellness/forever-daily.jpg",
    },
  ],
};

const COLLECTIONS = [
  {
    slug: "weight-management",
    title: "Weight Management",
    desc: "Clean 9 & Fit 15 — reset, refuel, transform.",
    href: "weight-management.html",
    img: "assets/images/hero/collection-weight-management.jpg",
  },
  {
    slug: "aloe-drinks",
    title: "Aloe Drinks",
    desc: "Forever Aloe Vera Gel & the full drinking range.",
    href: "aloe-drinks.html",
    img: "assets/images/hero/collection-aloe-drinks.jpg",
  },
  {
    slug: "skincare",
    title: "Skincare",
    desc: "Everyday aloe-powered essentials for radiant skin.",
    href: "skincare.html",
    img: "assets/images/hero/collection-skincare.jpg",
  },
  {
    slug: "infinite-anti-aging",
    title: "Infinite Anti-Aging",
    desc: "Advanced science for visibly younger-looking skin.",
    href: "infinite-anti-aging.html",
    img: "assets/images/hero/collection-infinite-anti-aging.jpg",
  },
  {
    slug: "sonya-collection",
    title: "Sonya Collection",
    desc: "Skincare-infused color cosmetics, made to glow.",
    href: "sonya-collection.html",
    img: "assets/images/hero/collection-sonya.jpg",
  },
  {
    slug: "wellness",
    title: "Wellness",
    desc: "Nutritional support for energy, joints & immunity.",
    href: "wellness.html",
    img: "assets/images/hero/collection-wellness.jpg",
  },
];

/**
 * Home hero slideshow. Each slide is themed to its product line's authentic
 * colour (`theme`) and points `image` at a file in assets/headers/ (see
 * assets/headers/README.md for which uploaded slide maps to which file).
 * `accent` is the highlighted last phrase of the headline. Set
 * `overlayText: false` for any slide whose photo already has baked-in text.
 */
const HERO_SLIDES = [
  {
    theme: "gold",
    image: "assets/headers/hero-aloe-drinks.jpg",
    eyebrow: "Aloe Drinking Gels",
    title: "Nourish. Hydrate.",
    accent: "Feel Alive.",
    text: "Pure aloe, powerful nutrients — delicious ways to support digestion, immunity and everyday wellness.",
    ctaLabel: "Discover the Goodness",
    ctaHref: "aloe-drinks.html",
    secondaryLabel: "Shop All",
    secondaryHref: "#shop",
  },
  {
    theme: "purple",
    image: "assets/headers/hero-weight-management.jpg",
    eyebrow: "C9 &amp; F15 · Weight Management",
    title: "Look Better.",
    accent: "Feel Better.",
    text: "Nutritional cleansing and weight management, designed to help you transform — one step at a time.",
    ctaLabel: "Explore the Programme",
    ctaHref: "weight-management.html",
    secondaryLabel: "Read Reviews",
    secondaryHref: "#reviews",
  },
  {
    theme: "gold",
    image: "assets/headers/hero-aloe-vera-gel.jpg",
    eyebrow: "Forever Aloe Vera Gel",
    title: "Nature's Power.",
    accent: "Pure Results.",
    text: "Rich in nutrients and deeply nourishing — 99.3% pure inner-leaf aloe to support your wellness every day.",
    ctaLabel: "Discover the Benefits",
    ctaHref: "aloe-drinks.html",
    secondaryLabel: "Our Story",
    secondaryHref: "#about",
  },
  {
    theme: "yellow",
    image: "assets/headers/hero-forever-bags.jpg",
    eyebrow: "Welcome to Forever",
    title: "Live Better.",
    accent: "Feel Forever.",
    text: "Pure aloe. Real science. Meaningful results. Genuine Forever Living products, delivered across East Africa.",
    ctaLabel: "Shop Now",
    ctaHref: "#shop",
    secondaryLabel: "About Us",
    secondaryHref: "about.html",
  },
  {
    theme: "aloe",
    image: "assets/headers/hero-sonya.jpg",
    eyebrow: "Sonya by Forever",
    title: "Nourish. Refresh.",
    accent: "Glow.",
    text: "Skincare-infused essentials that cleanse, calm and reveal your natural radiance.",
    ctaLabel: "Shop Sonya",
    ctaHref: "sonya-collection.html",
    secondaryLabel: "All Skincare",
    secondaryHref: "skincare.html",
  },
  {
    theme: "purple",
    image: "assets/headers/hero-infinite.jpg",
    eyebrow: "Infinite by Forever",
    title: "Timeless Skin.",
    accent: "Infinite Radiance.",
    text: "Advanced anti-aging skincare — firm, brighten and restore with a luxurious daily ritual.",
    ctaLabel: "Discover Infinite",
    ctaHref: "infinite-anti-aging.html",
    secondaryLabel: "Read Reviews",
    secondaryHref: "#reviews",
  },
  {
    theme: "blue",
    image: "assets/headers/hero-marine-collagen.jpg",
    eyebrow: "Forever Marine Collagen",
    title: "Beauty,",
    accent: "From Within.",
    text: "With vitamin C, biotin and zinc — nourish your skin from the inside out.",
    ctaLabel: "Shop Wellness",
    ctaHref: "wellness.html",
    secondaryLabel: "Learn More",
    secondaryHref: "#shop",
  },
];

/**
 * Ingredients / natural sources shown in the About section's left-hand
 * slideshow. Placeholder copy — refine wording later. Images go in
 * assets/images/ingredients/ (see assets/images/README.md).
 */
const INGREDIENTS = [
  {
    title: "Aloe Vera",
    text: "The heart of every Forever product — inner-leaf gel harvested and stabilized to protect its natural goodness.",
    img: "assets/images/ingredients/aloe-vera.jpg",
  },
  {
    title: "Bee Propolis",
    text: "A natural resin gathered by bees, prized for its antioxidant and protective properties.",
    img: "assets/images/ingredients/bee-propolis.jpg",
  },
  {
    title: "Bee Honey",
    text: "Pure, natural honey — a wholesome source of energy and everyday wellness.",
    img: "assets/images/ingredients/bee-honey.jpg",
  },
  {
    title: "Bee Pollen",
    text: "Nutrient-dense pollen, rich in vitamins, minerals and amino acids straight from nature.",
    img: "assets/images/ingredients/bee-pollen.jpg",
  },
  {
    title: "Royal Jelly",
    text: "The exclusive food of the queen bee — a naturally rich, nourishing superfood.",
    img: "assets/images/ingredients/royal-jelly.jpg",
  },
  {
    title: "Botanical Extracts",
    text: "Carefully selected plants and botanicals that complement aloe for targeted wellness.",
    img: "assets/images/ingredients/botanicals.jpg",
  },
  {
    title: "Natural Wellness",
    text: "Thoughtfully combined ingredients, formulated for balance, vitality and radiant health.",
    img: "assets/images/ingredients/natural-wellness.jpg",
  },
];

/**
 * "Shop by Category" groupings for the home page. Each group references
 * existing product IDs from PRODUCTS, so cards reuse a single source of
 * product data. `href` points to the most relevant deep-dive page.
 */
const SHOP_CATEGORIES = [
  {
    title: "Nutritional Supplements",
    desc: "Daily nutrition for energy, immunity and whole-body wellness.",
    href: "wellness.html",
    productIds: ["arctic-sea", "forever-daily", "multi-maca", "immublend"],
  },
  {
    title: "Skincare",
    desc: "Aloe-powered and advanced anti-aging skincare for radiant results.",
    href: "skincare.html",
    productIds: ["infinite-restoring-creme", "sonya-skin-care-system", "marine-mask", "aloe-scrub"],
  },
  {
    title: "Personal Care",
    desc: "Everyday essentials that care for you, naturally.",
    href: "skincare.html",
    productIds: ["aloe-body-wash", "bright-toothgel", "aloe-moisturizing-lotion", "aloe-vera-gel"],
  },
  {
    title: "Combo Packs",
    desc: "Curated collections designed to work beautifully together.",
    href: "weight-management.html",
    productIds: ["c9", "fit15", "sonya-skin-care-system", "aloe-fleur-de-jouvence"],
  },
];

function findProductById(id) {
  for (const category of Object.values(PRODUCTS)) {
    const match = category.find((p) => p.id === id);
    if (match) return match;
  }
  return null;
}

// Sample testimonials — replace with real customer feedback and initials only
// (or full names/photos with their permission) before launch.
const TESTIMONIALS = [
  {
    name: "Grace N.",
    location: "Nairobi, Kenya",
    category: "weight-management",
    rating: 5,
    quote:
      "I completed C9 and lost 4kg in 9 days without starving myself. My distributor supported me every step — energy levels have never been better.",
  },
  {
    name: "Daniel K.",
    location: "Kampala, Uganda",
    category: "weight-management",
    rating: 5,
    quote:
      "Fit 15 helped me build on my C9 results and finally break through a plateau. The program is simple to follow and genuinely works.",
  },
  {
    name: "Amina H.",
    location: "Dar es Salaam, Tanzania",
    category: "skincare",
    rating: 5,
    quote:
      "My skin has never felt this hydrated. The Sonya routine cleared my breakouts within a month — I get compliments every week now.",
  },
  {
    name: "Patrick M.",
    location: "Kigali, Rwanda",
    category: "wellness",
    rating: 5,
    quote:
      "Forever Aloe Vera Gel and Arctic Sea have become part of my daily routine. My digestion and energy improved within weeks.",
  },
  {
    name: "Faith W.",
    location: "Nairobi, Kenya",
    category: "skincare",
    rating: 5,
    quote:
      "Infinite Restoring Crème visibly softened my fine lines within 6 weeks. Ordering was easy and delivery to my estate was fast.",
  },
  {
    name: "Samuel O.",
    location: "Addis Ababa, Ethiopia",
    category: "wellness",
    rating: 4,
    quote:
      "Great, genuine products and honest advice on what to combine for my joint health. Reordering has been seamless over WhatsApp.",
  },
];

const FAQS = [
  {
    q: "Are these products genuine Forever Living products?",
    a: "Yes. Everything on this site is 100% authentic Forever Living Products, sourced directly through my official distributor account — never from third-party resellers.",
  },
  {
    q: "How do I place an order?",
    a: "Add products to your cart and tap “Order via WhatsApp” — your order summary is sent straight to me and I'll confirm pricing, delivery and payment options with you personally.",
  },
  {
    q: "Which countries do you deliver to?",
    a: "I currently serve customers across Kenya, Uganda, Tanzania, Rwanda, Ethiopia and Zambia, with door delivery available in most major cities.",
  },
  {
    q: "What payment methods do you accept?",
    a: "M-Pesa, mobile money and bank transfer are all accepted. Payment details are shared once your order is confirmed via WhatsApp.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Forever Living stands behind every product. If you're not satisfied, reach out within 30 days of purchase and I'll help arrange a return through official channels.",
  },
  {
    q: "Can I become a Forever Business Owner too?",
    a: "Absolutely — I'd love to help you get started. Contact me to learn more about joining Forever Living as a distributor in East Africa.",
  },
];
