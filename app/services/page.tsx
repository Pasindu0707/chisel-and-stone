import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import JsonLd from "@/components/JsonLd";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Chisel & Stone's full range of stonemasonry services: hand carved fireplaces, architectural masonry, conservation & restoration, memorials, specialist stone cleaning, and subcontracting.",
  alternates: { canonical: "https://chiselandstoneltd.co.uk/services" },
};

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Chisel & Stone Stonemasonry Services",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.description,
      provider: {
        "@type": "LocalBusiness",
        name: "Chisel & Stone Ltd",
      },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />

      {/* ── Page hero ── */}
      <section className="relative py-32 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src={`${WP}/City-Skyline.webp`} alt="" fill className="object-cover object-bottom" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              What We Offer
            </p>
            <h1 className="font-heading text-5xl sm:text-6xl text-white">Our Services</h1>
            <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-6" />
            <p className="text-cream-300/80 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
              From a single carved inscription to a full heritage restoration — we offer the full
              spectrum of traditional stonemasonry services.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Services list ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.slug} delay={i * 0.05}>
                <article
                  id={service.slug}
                  className="bg-white border border-cream-300 overflow-hidden"
                >
                  <details className="group" open={i === 0}>
                    <summary className="list-none cursor-pointer">
                      <div className="flex items-center gap-6 p-8 group-open:border-b group-open:border-cream-300">
                        <span className="text-4xl flex-shrink-0" aria-hidden="true">
                          {service.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h2 className="font-heading text-2xl text-charcoal-900">
                            {service.title}
                          </h2>
                          <p className="text-charcoal-400 text-sm mt-1 leading-relaxed hidden sm:block">
                            {service.shortDescription}
                          </p>
                        </div>
                        <span
                          className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-stone-500 text-stone-500 transition-transform duration-300 group-open:rotate-45"
                          aria-hidden="true"
                        >
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path
                              d="M7 1v12M1 7h12"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </summary>

                    <div className="p-8 bg-cream-100">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2">
                          <p className="text-charcoal-400 leading-relaxed mb-6">
                            {service.description}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                            {service.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex items-start gap-2 text-sm text-charcoal-400"
                              >
                                <span className="mt-1.5 w-1.5 h-1.5 bg-stone-500 rounded-full flex-shrink-0" />
                                {b}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href="/contact#quote-form"
                            className="btn-primary inline-flex"
                          >
                            Get a Quote for This Service
                          </Link>
                        </div>
                        <div className="flex items-start justify-center">
                          <div className="w-full max-w-xs aspect-square bg-cream-200 border border-cream-300 flex items-center justify-center text-4xl">
                            {service.icon}
                          </div>
                        </div>
                      </div>
                    </div>
                  </details>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-charcoal-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-4xl text-white mb-4">
              Not sure which service you need?
            </h2>
            <p className="text-charcoal-200 mb-8">
              Get in touch and we&apos;ll be happy to advise. No project is too large or too small.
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
