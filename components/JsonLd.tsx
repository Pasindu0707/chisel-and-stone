interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://chiselandstoneltd.co.uk/#business",
  name: "Chisel & Stone Ltd",
  description:
    "Traditional stonemasonry specialists in Wiltshire and Somerset — hand carved fireplaces, conservation, memorials, architectural masonry and specialist stone cleaning.",
  url: "https://chiselandstoneltd.co.uk",
  telephone: "07464232335",
  email: "info@chiselandstoneltd.co.uk",
  logo: "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/Logo.webp",
  image: "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/fireplace.webp",
  priceRange: "££",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: [
    { "@type": "AdministrativeArea", name: "Wiltshire" },
    { "@type": "AdministrativeArea", name: "Somerset" },
    { "@type": "AdministrativeArea", name: "Bath" },
    { "@type": "AdministrativeArea", name: "South West England" },
  ],
  sameAs: [],
};
