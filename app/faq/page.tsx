import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to frequently asked questions about Chisel & Stone's stonemasonry services — service area, quotes, listed buildings, materials, timescales and more.",
  alternates: { canonical: "https://chiselandstoneltd.co.uk/faq" },
};

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* ── Page hero ── */}
      <section className="relative py-32 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src={`${WP}/City-Skyline.webp`} alt="" fill className="object-cover object-bottom" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              Questions &amp; Answers
            </p>
            <h1 className="font-heading text-5xl sm:text-6xl text-white">
              Frequently Asked Questions
            </h1>
            <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-6" />
          </AnimatedSection>
        </div>
      </section>

      {/* ── FAQ list ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <FaqAccordion items={faqs} />
          </AnimatedSection>
        </div>
      </section>

      {/* ── Still have questions ── */}
      <section className="py-20 bg-cream-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-4xl text-charcoal-900 mb-4">
              Still have a question?
            </h2>
            <p className="text-charcoal-400 mb-8">
              We&apos;re always happy to help. Get in touch and we&apos;ll get back to you as soon as possible.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Contact Us
              </Link>
              <a href="tel:07464232335" className="btn-outline">
                07464 232335
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
