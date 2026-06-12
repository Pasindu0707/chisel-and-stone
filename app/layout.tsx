import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd, { localBusinessSchema } from "@/components/JsonLd";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chiselandstoneltd.co.uk"),
  title: {
    default: "Chisel & Stone Ltd | Traditional Stonemasonry — Wiltshire & Somerset",
    template: "%s | Chisel & Stone Ltd",
  },
  description:
    "Chisel & Stone Ltd — expert traditional stonemasonry across Wiltshire, Somerset and the South West. Hand carved fireplaces, conservation & restoration, memorials, and architectural masonry.",
  keywords: [
    "stonemason Wiltshire",
    "traditional stonemasonry Somerset",
    "heritage stone restoration Bath",
    "hand carved fireplaces",
    "memorial headstones Wiltshire",
    "conservation masonry",
    "architectural stonemasonry",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chiselandstoneltd.co.uk",
    siteName: "Chisel & Stone Ltd",
    title: "Chisel & Stone Ltd | Traditional Stonemasonry",
    description:
      "Expert stonemasonry across Wiltshire, Somerset and the South West. Hand carved fireplaces, restoration, memorials and architectural masonry.",
    images: [
      {
        url: "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/fireplace.webp",
        width: 1200,
        height: 630,
        alt: "Hand-carved limestone fireplace by Chisel & Stone Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chisel & Stone Ltd | Traditional Stonemasonry",
    description: "Expert stonemasonry across Wiltshire & Somerset.",
    images: ["https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/fireplace.webp"],
  },
  icons: {
    icon: "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/favicon.png",
    shortcut: "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/favicon.png",
    apple: "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://chiselandstoneltd.co.uk",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${playfair.variable} ${lato.variable}`}>
      <head>
        <JsonLd data={localBusinessSchema} />
      </head>
      <body
        style={
          {
            "--font-heading": "var(--font-playfair), Georgia, serif",
            "--font-body": "var(--font-lato), system-ui, sans-serif",
          } as React.CSSProperties
        }
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 btn-primary text-xs"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
