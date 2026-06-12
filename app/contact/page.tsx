import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Chisel & Stone Ltd for a free quote on stonemasonry work in Wiltshire, Somerset and the South West. Call 07464 232335 or email info@chiselandstoneltd.co.uk.",
  alternates: { canonical: "https://chiselandstoneltd.co.uk/contact" },
};

const WP = "https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05";

const contactDetails = [
  {
    label: "Phone",
    value: "07464 232335",
    href: "tel:07464232335",
    description: "Call us Monday–Friday, 9am–5pm",
  },
  {
    label: "Email",
    value: "info@chiselandstoneltd.co.uk",
    href: "mailto:info@chiselandstoneltd.co.uk",
    description: "We typically reply within 1–2 business days",
  },
  {
    label: "Office Hours",
    value: "Monday – Friday, 9am – 5pm",
    href: null,
    description: "We are happy to arrange site visits outside these hours",
  },
  {
    label: "Service Area",
    value: "Wiltshire, Somerset & surrounding areas",
    href: null,
    description: "Based in the South West of England",
  },
];

export default function ContactPage() {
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
              Get In Touch
            </p>
            <h1 className="font-heading text-5xl sm:text-6xl text-white">Contact Us</h1>
            <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-6" />
          </AnimatedSection>
        </div>
      </section>

      {/* ── Contact details + general form ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left — details */}
            <AnimatedSection direction="left">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                Our Details
              </p>
              <h2 className="font-heading text-4xl text-charcoal-900 mb-6">We&apos;d love to hear from you</h2>
              <div className="w-12 h-0.5 bg-stone-500 mb-8" />
              <p className="text-charcoal-400 leading-relaxed mb-10">
                Whether you have a firm project in mind or are just starting to explore your
                options, we&apos;re happy to help. Fill in the form, call, or drop us an email —
                we&apos;ll get back to you promptly.
              </p>

              <address className="not-italic space-y-6">
                {contactDetails.map((d) => (
                  <div key={d.label} className="flex gap-4">
                    <div className="w-8 h-8 bg-cream-200 border border-stone-200 flex-shrink-0 flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-stone-500 rounded-full" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-0.5">
                        {d.label}
                      </p>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="text-charcoal-900 font-semibold hover:text-stone-500 transition-colors"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-charcoal-900 font-semibold">{d.value}</p>
                      )}
                      <p className="text-sm text-charcoal-400 mt-0.5">{d.description}</p>
                    </div>
                  </div>
                ))}
              </address>
            </AnimatedSection>

            {/* Right — general enquiry form */}
            <AnimatedSection direction="right">
              <div className="bg-white border border-cream-300 p-8">
                <h2 className="font-heading text-2xl text-charcoal-900 mb-6">Send a Message</h2>
                <ContactForm isQuoteForm={false} />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Quote form ── */}
      <section className="py-24 bg-cream-200" id="quote-form">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-stone-500 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                Free Consultation
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl text-charcoal-900">
                Request a Free Quote
              </h2>
              <div className="w-12 h-0.5 bg-stone-500 mx-auto mt-5" />
              <p className="text-charcoal-400 mt-6 leading-relaxed">
                Tell us about your project and we&apos;ll arrange a free, no-obligation consultation.
                The more detail you can give us, the better.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="bg-white border border-cream-300 p-8">
              <ContactForm isQuoteForm={true} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Map embed placeholder ── */}
      <section className="bg-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
          <p className="text-xs text-charcoal-300 mb-2">Service Area: Wiltshire, Somerset &amp; surrounding areas</p>
        </div>
        {/* Replace the iframe below with your actual Google Maps embed */}
        <div className="w-full h-80 bg-cream-200 flex items-center justify-center border-t border-cream-300">
          <div className="text-center text-charcoal-300 text-sm">
            <p>Google Map embed</p>
            <p className="text-xs mt-1">Replace this block with an embedded Google Maps iframe</p>
          </div>
        </div>
      </section>
    </>
  );
}
