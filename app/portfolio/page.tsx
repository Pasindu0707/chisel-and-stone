import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Chisel & Stone's portfolio of stonemasonry projects — hand carved fireplaces, architectural masonry, heritage conservation, memorials and specialist stone cleaning across Wiltshire and Somerset.",
  alternates: { canonical: "https://chiselandstoneltd.co.uk/portfolio" },
};

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

export default function PortfolioPage() {
  return (
    <>
      {/* ── Page hero ── */}
      <section className="relative py-32 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src={`${WP}/City-Skyline.webp`} alt="" fill className="object-cover object-bottom" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              Our Work
            </p>
            <h1 className="font-heading text-5xl sm:text-6xl text-white">Portfolio</h1>
            <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-6" />
            <p className="text-cream-300/80 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
              A selection of our recent stonemasonry projects — each one crafted with precision,
              care and pride.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioGrid />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-stone-500">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-4xl text-white mb-4">
              Like what you see?
            </h2>
            <p className="text-white/80 mb-8">
              Get in touch to discuss your project — we&apos;d love to help.
            </p>
            <a href="/contact#quote-form" className="btn-outline-white">
              Get a Free Quote
            </a>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
