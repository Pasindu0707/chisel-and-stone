export interface Service {
  slug: string;
  title: string;
  icon: string;
  shortDescription: string;
  description: string;
  bullets: string[];
  featured: boolean;
}

export const services: Service[] = [
  {
    slug: "hand-carved-fireplaces",
    title: "Hand Carved Fireplaces",
    icon: "🔥",
    shortDescription:
      "Bespoke limestone fireplaces hand-carved to your exact specification — a timeless centrepiece for any room.",
    description:
      "We design and carve bespoke fireplaces from natural limestone and other fine stones. Every piece is crafted by hand to your exact specification, incorporating custom details, mouldings, and architectural features that make each fireplace truly unique.",
    bullets: [
      "100% hand-carved from natural limestone",
      "Bespoke designs tailored to your home",
      "Custom mouldings, corbels and keystone details",
      "Suitable for open fires, wood burners and gas inserts",
      "Supplied and fitted throughout Wiltshire & Somerset",
      "Period and contemporary styles available",
    ],
    featured: true,
  },
  {
    slug: "architectural-masonry",
    title: "Architectural Masonry",
    icon: "🏛️",
    shortDescription:
      "Stone walls, arches, window surrounds, flooring and garden features for listed and new-build properties.",
    description:
      "From intricate window and door surrounds to sweeping garden walls and bespoke paving, our architectural masonry work brings enduring character to any property — whether a historic listed building or a modern extension.",
    bullets: [
      "Stone walls, arches and vaulting",
      "Window and door surrounds",
      "Fireplaces and hearths",
      "Flooring, paving and steps",
      "Garden features, columns and balustrades",
      "Listed and new-build properties welcome",
    ],
    featured: true,
  },
  {
    slug: "conservation-restoration",
    title: "Conservation & Restoration",
    icon: "🏚️",
    shortDescription:
      "Sensitive repair and restoration of historic stonework using traditional lime mortars and conservation-approved methods.",
    description:
      "We specialise in the careful repair and restoration of historic stonework, working closely with conservation officers and heritage bodies. Using traditional lime mortars and matched natural stone, we ensure repairs are sympathetic, durable and reversible.",
    bullets: [
      "Lime mortar repointing and repairs",
      "Like-for-like stone replacement",
      "Structural consolidation of historic masonry",
      "Listed building and church restoration",
      "Working with conservation officers",
      "Traditional methods — no Portland cement",
    ],
    featured: true,
  },
  {
    slug: "memorials-inscriptions",
    title: "Memorials & Inscriptions",
    icon: "✒️",
    shortDescription:
      "Custom-designed headstones, memorial plaques and inscriptions crafted with care and precision.",
    description:
      "We create bespoke memorials that honour loved ones with dignity and craftsmanship. From traditional headstones to modern plaques and lettering on existing stonework, every inscription is hand-cut with precision and care.",
    bullets: [
      "Bespoke headstone design and carving",
      "Memorial plaques and panels",
      "Hand-cut and sandblasted lettering",
      "Restoration of existing memorials",
      "Working with families and funeral directors",
      "Natural stone: limestone, granite, slate",
    ],
    featured: false,
  },
  {
    slug: "specialist-stone-cleaning",
    title: "Specialist Stone Cleaning",
    icon: "✨",
    shortDescription:
      "Expert cleaning of listed buildings, monuments, walls and garden features — graffiti removal, moss treatment and weathering.",
    description:
      "Years of weathering, moss, lichen and pollution can mask the beauty of natural stone. We use specialist, stone-safe cleaning systems to restore stonework without causing damage — from private garden walls to Grade I listed monuments.",
    bullets: [
      "Graffiti removal from all stone types",
      "Moss, lichen and algae treatment",
      "Weathering and pollution cleaning",
      "Pressure washing and chemical cleaning",
      "Safe methods for listed buildings",
      "Garden features, monuments and walls",
    ],
    featured: false,
  },
  {
    slug: "subcontracting-site-work",
    title: "Subcontracting & Site Work",
    icon: "🏗️",
    shortDescription:
      "High-quality masonry supply for residential, commercial and extension projects — carved on-site or supply-only.",
    description:
      "We work alongside builders, architects and developers to supply high-quality hand-carved masonry for any project. Whether you need stonework carved and installed on-site, or prefer a supply-only arrangement, we can accommodate any working relationship.",
    bullets: [
      "Supply of carved stone elements",
      "On-site carving and installation",
      "Residential, commercial and extension projects",
      "Working with architects and main contractors",
      "Supply-only or full installation packages",
      "Consistent quality at every scale",
    ],
    featured: false,
  },
];
