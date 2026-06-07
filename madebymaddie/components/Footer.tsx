import Link from "next/link";

const socialLinks = [
  {
    name: "Pinterest",
    href: "https://pinterest.com/madebymaddie",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@madebymaddie",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.78 1.52V6.73a4.86 4.86 0 0 1-1.01-.04z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/madebymaddie",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-2xl text-cream mb-3">
              MadeByMaddie
            </h3>
            <p className="font-body text-sm leading-relaxed text-cream/60 mb-6">
              Real finds. Real results. No fluff. Beauty, Amazon picks, and how
              I&apos;m building income outside my 9-5 — from Phoenix, AZ.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="text-cream/50 hover:text-cream transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-cream/40 mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/amazon-finds", label: "Amazon Finds" },
                { href: "/side-hustle-school", label: "Side Hustle School" },
                { href: "/about", label: "About Maddie" },
                {
                  href: "https://www.amazon.com/shop/madebymaddie",
                  label: "Amazon Storefront",
                  external: true,
                },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="font-body text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-cream/40 mb-5">
              Categories
            </h4>
            <ul className="space-y-3">
              {[
                "Beauty & Skincare",
                "Nails",
                "Home & Lifestyle",
                "WFH Essentials",
                "Viral Finds",
              ].map((cat) => (
                <li key={cat}>
                  <a
                    href={`/amazon-finds?category=${cat.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                    className="font-body text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure */}
        <div className="border-t border-cream/10 pt-8">
          <p className="font-body text-xs text-cream/40 leading-relaxed max-w-2xl">
            <strong className="text-cream/60">Affiliate Disclosure:</strong>{" "}
            This site contains affiliate links. I may earn a commission if you
            purchase through my links at no extra cost to you. I only recommend
            products I genuinely use and love.
          </p>
          <p className="font-body text-xs text-cream/30 mt-4">
            © {new Date().getFullYear()} MadeByMaddie. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
