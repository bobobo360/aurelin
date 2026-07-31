export interface DialOption {
  name: string;
  hex: string;
}

export interface StrapOption {
  name: string;
  material: "Leather" | "Canvas" | "Steel Mesh" | "Suede";
  hex: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  collection: "Meridian" | "Atelier" | "Forma" | "Linea" | "Editions";
  caseSize: number;
  caseThickness: number;
  availability: "Available Now" | "Limited";
  featured: boolean;
  tagline: string;
  description: string;
  dialOptions: DialOption[];
  strapOptions: StrapOption[];
  sizeOptions: number[];
  story: {
    design: string;
    comfort: string;
    movement: string;
    materials: string;
  };
  specs: SpecRow[];
}

export const products: Product[] = [
  {
    slug: "meridian-38",
    name: "The Meridian 38",
    price: 895,
    collection: "Meridian",
    caseSize: 38,
    caseThickness: 8.9,
    availability: "Available Now",
    featured: true,
    tagline: "The everyday reference. Quietly precise.",
    description:
      "A 38 mm automatic designed to disappear on the wrist and reappear in every glance. The Meridian pairs a warm ivory dial with a slim, curved case that sits low under a shirt cuff — the watch we designed first, and the one we still reach for most.",
    dialOptions: [
      { name: "Ivory", hex: "#F1EDE3" },
      { name: "Charcoal", hex: "#2E2C28" },
      { name: "Olive", hex: "#575A4B" },
    ],
    strapOptions: [
      { name: "Khaki Leather", material: "Leather", hex: "#A89877" },
      { name: "Dark Brown Leather", material: "Leather", hex: "#3E362C" },
      { name: "Steel Mesh", material: "Steel Mesh", hex: "#B9B9B6" },
    ],
    sizeOptions: [34, 38],
    story: {
      design:
        "The Meridian's dial is built in three layers: a fine-grained base, a recessed minute track, and slim applied indices that catch light without glare. Every proportion was drawn for legibility at a glance — in a meeting, on a platform, mid-conversation.",
      comfort:
        "A curved caseback and short, downturned lugs let the 38 mm case follow the wrist rather than sit on top of it. At 8.9 mm thin and 52 grams on leather, it clears a cuff without catching.",
      movement:
        "A reliable automatic mechanical calibre with a 42-hour power reserve, adjusted in four positions. Hand-wound at our atelier before shipping, so it arrives running.",
      materials:
        "316L stainless steel, brushed on the flanks and polished on the bezel. Sapphire crystal with inner anti-reflective coating. Sweat-resistant Italian leather strap with quick-release spring bars.",
    },
    specs: [
      { label: "Case Diameter", value: "38 mm" },
      { label: "Case Thickness", value: "8.9 mm" },
      { label: "Case Material", value: "316L Stainless Steel" },
      { label: "Crystal", value: "Sapphire Crystal" },
      { label: "Movement", value: "Automatic Mechanical" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Strap", value: "Sweat-Resistant Italian Leather" },
      { label: "Weight", value: "52 g on leather" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    slug: "atelier-40",
    name: "The Atelier 40",
    price: 1150,
    collection: "Atelier",
    caseSize: 40,
    caseThickness: 9.4,
    availability: "Available Now",
    featured: true,
    tagline: "Structured presence for longer days.",
    description:
      "The Atelier brings architectural weight to the collection: a 40 mm case with a stepped bezel, a deep charcoal dial, and a dial-side small seconds. Designed for the wearer who wants presence in the boardroom without a watch that announces itself first.",
    dialOptions: [
      { name: "Charcoal", hex: "#2E2C28" },
      { name: "Ivory", hex: "#F1EDE3" },
      { name: "Deep Olive", hex: "#43463A" },
    ],
    strapOptions: [
      { name: "Dark Brown Leather", material: "Leather", hex: "#3E362C" },
      { name: "Black Leather", material: "Leather", hex: "#2A2723" },
      { name: "Khaki Leather", material: "Leather", hex: "#A89877" },
    ],
    sizeOptions: [40],
    story: {
      design:
        "A stepped bezel and slab-sided case give the Atelier a quietly architectural profile. The charcoal dial is finished with a fine vertical grain that reads matte head-on and softly structured in raking light.",
      comfort:
        "Despite its 40 mm footprint, a hollowed caseback and tapered lugs keep the Atelier balanced at the centre of the wrist. The strap tapers from 20 to 16 mm to keep the head from rolling on smaller wrists.",
      movement:
        "An automatic mechanical calibre with a 42-hour reserve and hacking seconds, regulated to keep confident time across a working week.",
      materials:
        "316L stainless steel with alternating brushed and polished surfaces. Box-section sapphire crystal. Vegetable-tanned Italian leather, lined with a sweat-resistant micro-perforated backing.",
    },
    specs: [
      { label: "Case Diameter", value: "40 mm" },
      { label: "Case Thickness", value: "9.4 mm" },
      { label: "Case Material", value: "316L Stainless Steel" },
      { label: "Crystal", value: "Sapphire Crystal" },
      { label: "Movement", value: "Automatic Mechanical" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Strap", value: "Sweat-Resistant Italian Leather" },
      { label: "Weight", value: "61 g on leather" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    slug: "forma-39",
    name: "The Forma 39",
    price: 980,
    collection: "Forma",
    caseSize: 39,
    caseThickness: 9.1,
    availability: "Available Now",
    featured: true,
    tagline: "Soft geometry, olive light.",
    description:
      "The Forma explores softer geometry — a cushion-influenced case, a muted olive dial, and indices that taper like drafting pen strokes. It moves easily between a linen shirt in summer and a wool coat in January.",
    dialOptions: [
      { name: "Olive", hex: "#575A4B" },
      { name: "Sand", hex: "#DDD3BF" },
      { name: "Charcoal", hex: "#2E2C28" },
    ],
    strapOptions: [
      { name: "Sand Canvas", material: "Canvas", hex: "#C9BFA8" },
      { name: "Khaki Leather", material: "Leather", hex: "#A89877" },
      { name: "Olive Suede", material: "Suede", hex: "#5A5B4C" },
    ],
    sizeOptions: [36, 39],
    story: {
      design:
        "Every line on the Forma is a curve. The cushion-soft case, the domed dial, the gently bowed hands — a study in how far a watch can relax while staying precise.",
      comfort:
        "The Forma's rounded caseback has no hard edge in contact with the skin. Paired with a breathable woven canvas strap, it is the watch we recommend for warm climates and long-haul days.",
      movement:
        "An automatic mechanical calibre with a 42-hour power reserve, fitted with a tungsten full-size rotor for smooth, quiet winding.",
      materials:
        "316L stainless steel with an even, fine-brushed finish. Double-domed sapphire crystal. Straps in breathable woven canvas or sweat-resistant Italian leather.",
    },
    specs: [
      { label: "Case Diameter", value: "39 mm" },
      { label: "Case Thickness", value: "9.1 mm" },
      { label: "Case Material", value: "316L Stainless Steel" },
      { label: "Crystal", value: "Sapphire Crystal" },
      { label: "Movement", value: "Automatic Mechanical" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Strap", value: "Breathable Woven Canvas" },
      { label: "Weight", value: "55 g on canvas" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    slug: "no-01-limited-edition",
    name: "The No. 01 Limited Edition",
    price: 1450,
    collection: "Editions",
    caseSize: 39,
    caseThickness: 9.2,
    availability: "Limited",
    featured: true,
    tagline: "One hundred pieces. Numbered by hand.",
    description:
      "Our first limited edition: a deep olive dial with a hand-applied gilt minute track, an engraved caseback numbered 001–100, and a strap cut from a single reserved hide. When the edition closes, the configuration is retired.",
    dialOptions: [{ name: "Deep Olive", hex: "#43463A" }],
    strapOptions: [
      { name: "Reserve Brown Leather", material: "Leather", hex: "#3E362C" },
      { name: "Khaki Leather", material: "Leather", hex: "#A89877" },
    ],
    sizeOptions: [39],
    story: {
      design:
        "The No. 01 dial is finished in a deep olive lacquer built up in five passes, with a warm gilt minute track applied by hand. No two dials carry exactly the same depth.",
      comfort:
        "The edition shares the Forma's fully radiused caseback and short lugs — a limited piece designed to be worn daily, not stored.",
      movement:
        "An automatic mechanical calibre with a 42-hour reserve, individually timed and certified in-house, with the results card included in the edition folio.",
      materials:
        "316L stainless steel, sapphire crystal, and a strap cut from a single vegetable-tanned hide reserved for the edition. Each caseback is engraved with its number in the run of 100.",
    },
    specs: [
      { label: "Edition", value: "100 Numbered Pieces" },
      { label: "Case Diameter", value: "39 mm" },
      { label: "Case Thickness", value: "9.2 mm" },
      { label: "Case Material", value: "316L Stainless Steel" },
      { label: "Crystal", value: "Sapphire Crystal" },
      { label: "Movement", value: "Automatic Mechanical" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Strap", value: "Reserved-Hide Italian Leather" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    slug: "meridian-34",
    name: "The Meridian 34",
    price: 845,
    collection: "Meridian",
    caseSize: 34,
    caseThickness: 8.6,
    availability: "Available Now",
    featured: false,
    tagline: "The Meridian, distilled.",
    description:
      "Every proportion of the Meridian, redrawn for a 34 mm case. The same layered dial, the same curved profile, scaled for slimmer wrists and for anyone who prefers a watch that whispers.",
    dialOptions: [
      { name: "Sand", hex: "#DDD3BF" },
      { name: "Ivory", hex: "#F1EDE3" },
      { name: "Charcoal", hex: "#2E2C28" },
    ],
    strapOptions: [
      { name: "Khaki Leather", material: "Leather", hex: "#A89877" },
      { name: "Dark Brown Leather", material: "Leather", hex: "#3E362C" },
      { name: "Steel Mesh", material: "Steel Mesh", hex: "#B9B9B6" },
    ],
    sizeOptions: [34, 38],
    story: {
      design:
        "Scaling a dial is not shrinking it. Indices, hands, and the minute track were each redrawn for the 34 mm diameter so nothing feels compressed.",
      comfort:
        "At 8.6 mm and 46 grams, the Meridian 34 is the lightest watch we make. A 16 mm strap keeps the proportions balanced on slimmer wrists.",
      movement:
        "The same automatic mechanical calibre family as the Meridian 38, with a 42-hour power reserve.",
      materials:
        "316L stainless steel, sapphire crystal, and sweat-resistant Italian leather with quick-release spring bars.",
    },
    specs: [
      { label: "Case Diameter", value: "34 mm" },
      { label: "Case Thickness", value: "8.6 mm" },
      { label: "Case Material", value: "316L Stainless Steel" },
      { label: "Crystal", value: "Sapphire Crystal" },
      { label: "Movement", value: "Automatic Mechanical" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Strap", value: "Sweat-Resistant Italian Leather" },
      { label: "Weight", value: "46 g on leather" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    slug: "linea-36",
    name: "The Linea 36",
    price: 920,
    collection: "Linea",
    caseSize: 36,
    caseThickness: 8.8,
    availability: "Available Now",
    featured: false,
    tagline: "A single line, drawn thin.",
    description:
      "The Linea reduces the watch to its essentials: a porcelain-toned dial, baton indices, and a case whose profile is one continuous arc. The 36 mm diameter sits precisely between our smallest and largest references.",
    dialOptions: [
      { name: "Porcelain", hex: "#F4F1E8" },
      { name: "Olive", hex: "#575A4B" },
      { name: "Sand", hex: "#DDD3BF" },
    ],
    strapOptions: [
      { name: "Khaki Leather", material: "Leather", hex: "#A89877" },
      { name: "Steel Mesh", material: "Steel Mesh", hex: "#B9B9B6" },
      { name: "Black Leather", material: "Leather", hex: "#2A2723" },
    ],
    sizeOptions: [36],
    story: {
      design:
        "One arc defines the Linea's case from lug to lug. The dial keeps only what earning a glance requires: twelve batons, two hands, and a name.",
      comfort:
        "The continuous-arc profile means no step or shoulder rests against the wrist bone. It is the reference our advisors most often recommend for first-time mechanical wearers.",
      movement:
        "An automatic mechanical calibre with a 42-hour power reserve, tuned for the thinner Linea case.",
      materials:
        "316L stainless steel with a uniform satin finish, sapphire crystal, and a choice of sweat-resistant leather or polished steel mesh.",
    },
    specs: [
      { label: "Case Diameter", value: "36 mm" },
      { label: "Case Thickness", value: "8.8 mm" },
      { label: "Case Material", value: "316L Stainless Steel" },
      { label: "Crystal", value: "Sapphire Crystal" },
      { label: "Movement", value: "Automatic Mechanical" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "50 Meters" },
      { label: "Strap", value: "Sweat-Resistant Italian Leather" },
      { label: "Weight", value: "49 g on leather" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US")}`;
}
