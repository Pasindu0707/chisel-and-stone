import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Chisel & Stone Ltd — traditional stonemasonry specialists based in the South West of England, proudly serving Wiltshire, Somerset and surrounding areas.",
  alternates: { canonical: "https://chiselandstoneltd.co.uk/about" },
};

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

const values = [
  {
    title: "Heritage",
    description:
      "We work closely with conservation officers and heritage bodies to ensure every project respects the history of the structures we touch.",
  },
  {
    title: "Craftsmanship",
    description:
      "Every piece is hand-carved using traditional techniques — no shortcuts, no substitutes. Quality you can see and touch.",
  },
  {
    title: "Precision",
    description:
      "From a single inscription to a full restoration, our attention to detail ensures results that are accurate, durable and beautiful.",
  },
  {
    title: "Pride",
    description:
      "We care deeply about our work and the communities we serve. Every project is treated as if it were our own.",
  },
];

export default function AboutPage() {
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
              Who We Are
            </p>
            <h1 className="font-heading text-5xl sm:text-6xl text-white">About Chisel &amp; Stone</h1>
            <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-6" />
          </AnimatedSection>
        </div>
      </section>

      {/* ── Main about section ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <Image
                  src={`${WP}/mallet-on-stone-block.webp`}
                  alt="Traditional stonemasonry — mallet and chisel resting on a stone block"
                  width={560}
                  height={620}
                  className="w-full h-auto"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-stone-500 pointer-events-none" />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900 mb-6 leading-tight">
                Preserving Craft.
                <br />
                Honouring Heritage.
              </h2>
              <div className="w-12 h-0.5 bg-stone-500 mb-8" />

              <div className="space-y-5 text-charcoal-400 leading-relaxed">
                <p>
                  At Chisel &amp; Stone, we specialise in the timeless art of traditional stonemasonry,
                  proudly serving Wiltshire, Somerset and surrounding areas. With a commitment to
                  heritage and craftsmanship, we create and restore stonework with care, precision
                  and pride — from historic buildings and churches to bespoke fireplaces and new
                  architectural builds.
                </p>
                <p>
                  Based in the South West of England, we are dedicated to the preservation of
                  historic structures and producing high-quality stonework that stands the test of
                  time. We&apos;ve worked on everything from private homes and listed properties to
                  memorials and ecclesiastical sites.
                </p>
                <p>
                  With years of hands-on experience, we blend traditional techniques with expert
                  craftsmanship to deliver results that are as durable as they are beautiful.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/services" className="btn-primary">
                  Our Services
                </Link>
                <Link href="/contact#quote-form" className="btn-outline">
                  Get a Quote
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                What Drives Us
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900">Our Values</h2>
              <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-5" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="bg-white border border-cream-300 p-8 h-full">
                  <div className="w-8 h-0.5 bg-stone-500 mb-5" />
                  <h3 className="font-heading text-xl text-charcoal-900 mb-3">{v.title}</h3>
                  <p className="text-charcoal-400 text-sm leading-relaxed">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service area ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                Where We Work
              </p>
              <h2 className="font-heading text-4xl text-charcoal-900 mb-6">
                Serving the South West
              </h2>
              <div className="w-12 h-0.5 bg-stone-500 mb-8" />
              <p className="text-charcoal-400 leading-relaxed mb-6">
                Our primary service area covers Wiltshire, Somerset, Bath and the wider South West
                of England. We have worked on projects across the region, from rural farmhouses and
                country estates to churches, listed buildings and urban developments.
              </p>
              <p className="text-charcoal-400 leading-relaxed mb-8">
                For the right project, we are happy to travel further — please get in touch to
                discuss your location.
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {[
                  "Wiltshire",
                  "Somerset",
                  "Bath & NE Somerset",
                  "Dorset",
                  "Bristol",
                  "Gloucestershire",
                ].map((area) => (
                  <li key={area} className="flex items-center gap-2 text-sm text-charcoal-400">
                    <span className="w-1.5 h-1.5 bg-stone-500 rounded-full flex-shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-cream-200 border border-cream-300 p-8 text-center">
                <Image
                  src={`${WP}/City-Skyline.webp`}
                  alt="Traditional English townscape — the South West of England"
                  width={600}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-stone-500">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-4xl text-white mb-4">
              Ready to start your project?
            </h2>
            <p className="text-white/80 mb-8">
              Contact us today for a free, no-obligation consultation.
            </p>
            <Link href="/contact#quote-form" className="btn-outline-white">
              Get a Free Quote
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
