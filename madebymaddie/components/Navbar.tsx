"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/amazon-finds", label: "Amazon Finds" },
    { href: "/side-hustle-school", label: "Side Hustle School" },
    { href: "/about", label: "About" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur-sm shadow-sm" : "bg-cream"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-display font-bold text-xl md:text-2xl text-ink tracking-tight hover:text-burgundy transition-colors"
          >
            MadeByMaddie
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-sm font-medium tracking-wide transition-colors ${
                  pathname === link.href || pathname.startsWith(link.href + "/")
                    ? "text-burgundy border-b-2 border-burgundy pb-0.5"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://www.amazon.com/shop/madebymaddie"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs px-5 py-2.5"
            >
              Shop My Storefront
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-80 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-2 border-t border-tan">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body font-medium py-2 transition-colors ${
                  pathname === link.href
                    ? "text-burgundy"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://www.amazon.com/shop/madebymaddie"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center mt-2"
            >
              Shop My Storefront
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
