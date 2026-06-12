import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import { services } from "@/content/services";
import { faqs } from "@/content/faq";
import { portfolioImages } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Chisel & Stone Ltd | Traditional Stonemasonry — Wiltshire & Somerset",
  description:
    "Chisel & Stone Ltd specialises in traditional stonemasonry across Wiltshire, Somerset and the South West — hand carved fireplaces, heritage conservation, memorials and architectural masonry.",
  alternates: { canonical: "https://chiselandstoneltd.co.uk" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.slice(0, 5).map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

export default function HomePage() {
  const featuredServices = services.filter((s) => s.featured);
  const featuredPortfolio = portfolioImages.slice(0, 6);

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-charcoal-900">
        {/* City-skyline line-art background */}
        <div className="absolute inset-0">
          <Image
            src={`${WP}/City-Skyline.webp`}
            alt=""
            fill
            className="object-cover object-bottom opacity-15"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 via-charcoal-900/40 to-charcoal-900/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <AnimatedSection direction="up">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-6">
                Traditional Stonemasonry · Wiltshire &amp; Somerset
              </p>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.1}>
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6">
                Preserving Craft.
                <br />
                <span className="text-stone-500">Honouring Heritage.</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.2}>
              <p className="text-[#E8E0D5]/80 text-lg sm:text-xl leading-relaxed max-w-xl mb-10">
                Hand-carved fireplaces, architectural masonry, conservation &amp; restoration —
                crafted with precision and pride across the South West of England.
              </p>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact#quote-form" className="btn-primary">
                  Get a Free Quote
                </Link>
                <Link href="/portfolio" className="btn-outline-white">
                  View Our Work
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Mallet illustration — bottom right */}
        <div className="absolute bottom-0 right-0 w-64 lg:w-96 opacity-20 pointer-events-none select-none">
          <Image
            src={`${WP}/mallet-on-stone-block.webp`}
            alt=""
            width={400}
            height={450}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* ── Trust bar ── */}
      <div className="bg-stone-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-white text-xs font-semibold tracking-widest uppercase">
            <li>Wiltshire &amp; Somerset</li>
            <li className="hidden sm:block text-white/40">·</li>
            <li>Listed Building Specialists</li>
            <li className="hidden sm:block text-white/40">·</li>
            <li>Heritage &amp; Conservation</li>
            <li className="hidden sm:block text-white/40">·</li>
            <li>Fully Insured</li>
          </ul>
        </div>
      </div>

      {/* ── Intro / About teaser ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <Image
                  src={`${WP}/mallet-on-stone-block.webp`}
                  alt="Traditional stonemasonry — mallet and chisel on stone block"
                  width={560}
                  height={620}
                  className="w-full h-auto"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-[#9B8965] pointer-events-none" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                About Chisel &amp; Stone
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900 mb-6 leading-tight">
                Craftsmanship rooted in tradition
              </h2>
              <div className="w-12 h-0.5 bg-stone-500 mb-6" />
              <p className="text-charcoal-400 leading-relaxed mb-4">
                Based in the South West of England, we specialise in the timeless art of traditional
                stonemasonry — proudly serving Wiltshire, Somerset and surrounding areas.
              </p>
              <p className="text-charcoal-400 leading-relaxed mb-8">
                With a commitment to heritage and craftsmanship, we create and restore stonework
                with care, precision and pride — from historic buildings and churches to bespoke
                fireplaces and new architectural builds.
              </p>
              <Link href="/about" className="btn-outline">
                Our Story
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 bg-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                What We Do
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900">Our Services</h2>
              <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-5" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, i) => (
              <AnimatedSection key={service.slug} delay={i * 0.1}>
                <article className="bg-white border border-[#E8E0D5] p-8 flex flex-col h-full group hover:border-[#9B8965] transition-colors duration-300">
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h3 className="font-heading text-xl text-charcoal-900 mb-3">{service.title}</h3>
                  <p className="text-charcoal-400 text-sm leading-relaxed flex-1 mb-6">
                    {service.shortDescription}
                  </p>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-stone-500 text-xs font-semibold tracking-widest uppercase inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-200"
                  >
                    Learn More
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── Portfolio strip ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                Recent Work
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900">Our Portfolio</h2>
              <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-5" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {featuredPortfolio.map((img, i) => (
              <AnimatedSection key={img.src} delay={i * 0.06}>
                <Link
                  href="/portfolio"
                  className="block overflow-hidden group aspect-square bg-cream-300"
                  aria-label={img.title}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    loading="lazy"
                  />
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio" className="btn-outline">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-cream-200" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                Questions &amp; Answers
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900">
                Frequently Asked Questions
              </h2>
              <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-5" />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <FaqAccordion items={faqs.slice(0, 6)} />
            <div className="text-center mt-10">
              <Link href="/faq" className="btn-outline">
                All FAQs
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Instagram embed placeholder ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-10">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                Follow Our Work
              </p>
              <h2 className="font-heading text-4xl text-charcoal-900">@chiselandstone</h2>
              <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-5" />
            </div>
          </AnimatedSection>

          {/* SnapWidget / Elfsight embed — replace the div below with embed code */}
          <div className="bg-cream-200 border border-[#E8E0D5] rounded p-12 text-center text-charcoal-200 text-sm">
            <p className="mb-2">Instagram feed embed</p>
            <p className="text-xs">
              Replace this block with your SnapWidget or Elfsight embed code
            </p>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-24 bg-charcoal-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <Image
            src={`${WP}/City-Skyline.webp`}
            alt=""
            fill
            className="object-cover object-bottom"
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              Start Your Project
            </p>
            <h2 className="font-heading text-4xl lg:text-5xl text-white mb-6">
              Ready to discuss your stonework?
            </h2>
            <p className="text-charcoal-200 mb-10 text-lg">
              Get in touch for a free, no-obligation quote. We work on projects of all scales
              across Wiltshire, Somerset and the South West.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact#quote-form" className="btn-primary">
                Get a Free Quote
              </Link>
              <a href="tel:07464232335" className="btn-outline-white">
                07464 232335
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
