export interface PortfolioImage {
  src: string;
  alt: string;
  category: string;
  title: string;
  width: number;
  height: number;
}

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

export const portfolioImages: PortfolioImage[] = [
  {
    src: `${WP}/fireplace.webp`,
    alt: "Hand-carved limestone fireplace with traditional mouldings installed in a period home in Wiltshire",
    category: "Hand Carved Fireplaces",
    title: "Limestone Fireplace — Private Residence",
    width: 800,
    height: 900,
  },
  {
    src: `${WP}/fireplace2.webp`,
    alt: "Bespoke stone fireplace surround with corbel details crafted by Chisel & Stone Ltd",
    category: "Hand Carved Fireplaces",
    title: "Bespoke Fireplace Surround",
    width: 800,
    height: 900,
  },
  {
    src: `${WP}/fireplace3.webp`,
    alt: "Traditional hand-carved fireplace in natural limestone with classically proportioned mantel",
    category: "Hand Carved Fireplaces",
    title: "Classical Limestone Mantel",
    width: 800,
    height: 900,
  },
  {
    src: `${WP}/fireplace4.webp`,
    alt: "Contemporary-style stone fireplace with clean lines, hand-carved in natural stone",
    category: "Hand Carved Fireplaces",
    title: "Contemporary Stone Fireplace",
    width: 800,
    height: 900,
  },
  {
    src: `${WP}/handcarved.webp`,
    alt: "Hand-carved stone architectural detail — decorative masonry element by Chisel & Stone",
    category: "Architectural Masonry",
    title: "Hand-Carved Architectural Detail",
    width: 800,
    height: 800,
  },
  {
    src: `${WP}/handcarved2.webp`,
    alt: "Intricate hand-carved stone feature for listed building restoration in Somerset",
    category: "Conservation & Restoration",
    title: "Listed Building — Carved Feature",
    width: 800,
    height: 800,
  },
  {
    src: `${WP}/handcarved3.webp`,
    alt: "Traditional stonemasonry — hand-carved corbel and moulding detail",
    category: "Architectural Masonry",
    title: "Corbel & Moulding Detail",
    width: 800,
    height: 800,
  },
  {
    src: `${WP}/handcarved4.webp`,
    alt: "Bespoke hand-carved stone panel with decorative relief carving",
    category: "Architectural Masonry",
    title: "Decorative Relief Panel",
    width: 800,
    height: 800,
  },
  {
    src: `${WP}/headstone.webp`,
    alt: "Bespoke hand-carved limestone headstone with custom inscription, Wiltshire",
    category: "Memorials & Inscriptions",
    title: "Limestone Memorial Headstone",
    width: 600,
    height: 900,
  },
  {
    src: `${WP}/beforeafter.webp`,
    alt: "Before and after stone cleaning restoration — specialist cleaning of weathered stonework",
    category: "Specialist Stone Cleaning",
    title: "Stone Cleaning — Before & After",
    width: 1200,
    height: 600,
  },
];

export const portfolioCategories = [
  "All",
  "Hand Carved Fireplaces",
  "Architectural Masonry",
  "Conservation & Restoration",
  "Memorials & Inscriptions",
  "Specialist Stone Cleaning",
];
