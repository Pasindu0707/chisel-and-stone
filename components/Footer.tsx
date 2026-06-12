import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-[#E8E0D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="inline-block bg-cream-100 px-3 py-2 rounded mb-5">
              <Image
                src="https://chiselandstoneltd.co.uk/wp-content/uploads/2026/05/Logo.webp"
                alt="Chisel & Stone Ltd"
                width={160}
                height={44}
                className="h-10 w-auto"
              />
            </div>
            <p className="text-sm text-charcoal-200 leading-relaxed max-w-xs">
              Traditional stonemasonry serving Wiltshire, Somerset and the South West.
              Preserving craft. Honouring heritage.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading text-lg text-white mb-5">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-charcoal-200 hover:text-stone-500 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg text-white mb-5">Contact Us</h3>
            <address className="not-italic space-y-3 text-sm text-charcoal-200">
              <p>
                <span className="text-stone-500 font-semibold">Phone</span>
                <br />
                <a href="tel:07464232335" className="hover:text-white transition-colors">
                  07464 232335
                </a>
              </p>
              <p>
                <span className="text-stone-500 font-semibold">Email</span>
                <br />
                <a
                  href="mailto:info@chiselandstoneltd.co.uk"
                  className="hover:text-white transition-colors"
                >
                  info@chiselandstoneltd.co.uk
                </a>
              </p>
              <p>
                <span className="text-stone-500 font-semibold">Office Hours</span>
                <br />
                Monday to Friday, 9am – 5pm
              </p>
              <p>
                <span className="text-stone-500 font-semibold">Service Area</span>
                <br />
                Wiltshire, Somerset &amp; surrounding areas
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-charcoal-500 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-300">
          <p>© {new Date().getFullYear()} Chisel &amp; Stone Ltd. All rights reserved.</p>
          <Link
            href="/contact#quote-form"
            className="btn-outline text-xs border-stone-500 text-stone-500 hover:bg-stone-500 hover:text-white"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </footer>
  );
}
