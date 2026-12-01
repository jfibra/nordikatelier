export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "Seating" | "Lighting" | "Living";
  price: number;
  oldPrice?: number;
  badge?: string;
  image: string;
  dimensions: string;
  material: string;
  description: string;
  finishes: { name: string; hex: string }[];
}

export const PRODUCTS: Product[] = [
  {
    id: "na-1",
    slug: "aarhus-cord-dining-chair",
    name: "Aarhus Paper-Cord Dining Chair",
    category: "Seating",
    price: 680,
    badge: "Bestseller",
    image: "/images/prod-chair.jpg",
    dimensions: "W 54 × D 51 × H 78 cm",
    material: "FSC White Oak & Hand-Woven Danish Cord",
    description:
      "Steam-bent solid white oak backrest paired with 130 meters of hand-woven natural Danish paper cord for enduring ergonomic comfort.",
    finishes: [
      { name: "Natural Soap Oak", hex: "#D6C2A5" },
      { name: "Smoked Oak", hex: "#6B5744" },
      { name: "Ebonized Ash", hex: "#232220" },
    ],
  },
  {
    id: "na-2",
    slug: "solvik-opal-dome-lamp",
    name: "Solvik Opal Dome Table Lamp",
    category: "Lighting",
    price: 490,
    oldPrice: 560,
    badge: "New",
    image: "/images/prod-lamp.jpg",
    dimensions: "Ø 32 × H 44 cm",
    material: "Mouth-Blown Opal Glass & Brushed Brass",
    description:
      "Sculptural triple-layered opal glass diffuser casting a warm, glare-free 2700K glow over brushed solid brass and honed travertine.",
    finishes: [
      { name: "Brushed Brass", hex: "#C5A869" },
      { name: "Bronzed Steel", hex: "#4D443C" },
    ],
  },
  {
    id: "na-3",
    slug: "koben-linen-modular-sofa",
    name: "Køben Three-Seater Linen Sofa",
    category: "Living",
    price: 3450,
    badge: "Signature",
    image: "/images/prod-sofa.jpg",
    dimensions: "W 238 × D 98 × H 76 cm",
    material: "Belgian Heavyweight Linen & Solid Walnut",
    description:
      "Low-profile architectural silhouette upholstered in removable stone-washed Belgian linen over down-wrapped pocket-spring cushions.",
    finishes: [
      { name: "Ivory Flax", hex: "#EDE8DF" },
      { name: "Warm Clay", hex: "#C4785B" },
      { name: "Forest Moss", hex: "#2F4538" },
    ],
  },
  {
    id: "na-4",
    slug: "fjord-lounge-atelier-set",
    name: "Fjord Oak Lounge Chair",
    category: "Seating",
    price: 1290,
    image: "/images/hero-living.jpg",
    dimensions: "W 74 × D 80 × H 73 cm",
    material: "Oiled European Oak & Bouclé Wool",
    description:
      "Generously proportioned lounge chair sculpted from solid oak beams with tactile Norwegian wool bouclé cushions.",
    finishes: [
      { name: "Oatmeal Bouclé", hex: "#E6DFD3" },
      { name: "Charcoal Wool", hex: "#383735" },
    ],
  },
  {
    id: "na-5",
    slug: "nordhavn-architect-lamp",
    name: "Nordhavn Brass Task Lamp",
    category: "Lighting",
    price: 395,
    image: "/images/prod-lamp.jpg",
    dimensions: "Ø 24 × H 39 cm",
    material: "Spun Brass & Frosted Glass",
    description:
      "Precision-balanced desk and bedside lamp with stepless rotary brass dimmer and braided linen cord.",
    finishes: [
      { name: "Warm Brass", hex: "#C5A869" },
      { name: "Matte Chalk", hex: "#E5E2DC" },
    ],
  },
  {
    id: "na-6",
    slug: "skagen-daybed-sofa",
    name: "Skagen Architectural Daybed",
    category: "Living",
    price: 2680,
    oldPrice: 2950,
    image: "/images/prod-sofa.jpg",
    dimensions: "W 210 × D 92 × H 68 cm",
    material: "Solid Walnut & Raw Linen",
    description:
      "Minimalist gallery daybed with bolster cushions and exposed finger-jointed walnut rails.",
    finishes: [
      { name: "Natural Linen", hex: "#EAE4DA" },
      { name: "Deep Pine", hex: "#1E3A2F" },
    ],
  },
];
