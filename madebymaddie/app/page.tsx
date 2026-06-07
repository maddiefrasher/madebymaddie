import Image from "next/image";
import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";
import BlogPostCard from "@/components/BlogPostCard";
import { posts } from "@/lib/posts";

export default function HomePage() {
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-cream pt-20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-tan/30" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-burgundy/5 rounded-full -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div className="order-2 lg:order-1">
            <p className="section-label mb-4">Welcome to</p>
            <h1 className="display-headline text-5xl sm:text-6xl lg:text-7xl text-ink mb-6 text-balance">
              Real finds.{" "}
              <span className="text-burgundy">Real results.</span>{" "}
              No&nbsp;fluff.
            </h1>
            <p className="font-body text-lg text-ink/65 leading-relaxed mb-10 max-w-lg">
              I&apos;ve bought a lot of things. Most of them were fine. These
              ones actually changed my routine — and I put all of them right
              here so you don&apos;t have to find them yourself.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/amazon-finds" className="btn-primary">
                Browse Amazon Finds
              </Link>
              <Link href="/about" className="btn-secondary">
                About Maddie
              </Link>
            </div>

            {/* Social proof strip */}
            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-tan">
              {[
                { label: "Products Tested", value: "200+" },
                { label: "Pinterest Followers", value: "12k+" },
                { label: "Products I Actually Keep", value: "~30%" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-xl text-ink">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-ink/50 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image side */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto lg:max-w-full bg-tan overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=85"
                alt="Maddie — MadeByMaddie"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 50vw"
              />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-cream/95 backdrop-blur-sm px-4 py-3 shadow-lg max-w-[200px]">
                <p className="font-body text-xs text-terra font-semibold tracking-wider uppercase">
                  Phoenix, AZ
                </p>
                <p className="font-display font-bold text-sm text-ink mt-0.5">
                  Corporate by day. Building her own thing by night.
                </p>
              </div>
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-burgundy/15 -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-terra/10 -z-10" />
          </div>
        </div>
      </section>

      {/* Bio strip */}
      <section className="bg-ink text-cream py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="section-label text-terra-light mb-4">Hi, I&apos;m Maddie</p>
          <p className="font-display font-semibold text-2xl sm:text-3xl leading-relaxed text-cream">
            I test everything so you don&apos;t have to. Beauty, Amazon finds,
            and how I&apos;m building income outside my 9-5.
          </p>
          <p className="font-body text-cream/60 text-base mt-4 max-w-xl mx-auto">
            This is not a lifestyle brand run by a PR team. It&apos;s me, a
            spreadsheet, and a Prime membership. Based in Phoenix. Chronically
            online. Always honest.
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Fresh Finds</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
                Latest from the Blog
              </h2>
            </div>
            <Link
              href="/amazon-finds"
              className="hidden sm:block font-body text-sm font-semibold text-burgundy hover:text-burgundy-dark underline underline-offset-4 transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link href="/amazon-finds" className="btn-secondary">
              View All Posts
            </Link>
          </div>
        </div>
      </section>

      {/* Three feature cards */}
      <section className="bg-tan/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Explore</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Everything on the Site
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Amazon Finds */}
            <div className="bg-cream border border-tan/60 p-8 flex flex-col gap-4">
              <div className="w-12 h-12 bg-burgundy/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-burgundy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-ink mb-2">
                  Amazon Finds
                </h3>
                <p className="font-body text-sm text-ink/60 leading-relaxed">
                  Beauty, skincare, WFH gear, home stuff — all real products I
                  actually use. With honest reviews and direct links.
                </p>
              </div>
              <Link href="/amazon-finds" className="btn-primary mt-auto self-start text-xs px-5 py-2.5">
                Browse Finds
              </Link>
            </div>

            {/* Side Hustle School */}
            <div className="bg-burgundy p-8 flex flex-col gap-4">
              <div className="w-12 h-12 bg-cream/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-cream" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
              </div>
              <div>
                <p className="font-body text-xs font-semibold tracking-widest uppercase text-terra-light mb-1">
                  Coming Soon
                </p>
                <h3 className="font-display font-bold text-xl text-cream mb-2">
                  Side Hustle School
                </h3>
                <p className="font-body text-sm text-cream/70 leading-relaxed">
                  Pinterest affiliate, UGC, Amazon Storefront, Etsy digital
                  products — exactly how I&apos;m building income outside my 9-5.
                </p>
              </div>
              <Link
                href="/side-hustle-school"
                className="inline-block border-2 border-cream text-cream font-body font-semibold px-5 py-2.5 text-xs tracking-wide uppercase hover:bg-cream hover:text-burgundy transition-colors mt-auto self-start"
              >
                Get Notified
              </Link>
            </div>

            {/* Storefront */}
            <div className="bg-terra p-8 flex flex-col gap-4">
              <div className="w-12 h-12 bg-cream/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-cream" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-cream mb-2">
                  Amazon Storefront
                </h3>
                <p className="font-body text-sm text-cream/80 leading-relaxed">
                  My curated Amazon storefront with everything I actually use,
                  organized by category. Skip the scroll — it&apos;s all here.
                </p>
              </div>
              <a
                href="https://www.amazon.com/shop/madebymaddie"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-cream text-cream font-body font-semibold px-5 py-2.5 text-xs tracking-wide uppercase hover:bg-cream hover:text-terra transition-colors mt-auto self-start"
              >
                Shop Storefront →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Email capture */}
      <EmailCapture variant="hero" />

      {/* Social links strip */}
      <section className="bg-cream py-12 border-t border-tan">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="font-body text-sm text-ink/50 mb-6 tracking-wide uppercase font-semibold">
            Find me on
          </p>
          <div className="flex items-center justify-center gap-8">
            {[
              { label: "Pinterest", href: "https://pinterest.com/madebymaddie" },
              { label: "TikTok", href: "https://tiktok.com/@madebymaddie" },
              { label: "Instagram", href: "https://instagram.com/madebymaddie" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body font-semibold text-sm text-ink/60 hover:text-burgundy transition-colors tracking-wide"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
