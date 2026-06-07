import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";

export const metadata: Metadata = {
  title: "About Maddie",
  description:
    "Corporate marketing manager by day, building her own thing on the side. Based in Phoenix, AZ. I test everything so you don't have to.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-[3/4] w-full max-w-sm mx-auto bg-tan overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=85"
                alt="Maddie — MadeByMaddie"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 40vw"
              />
            </div>
            {/* Decorative */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-burgundy/20 -z-10" />
            <div className="absolute -bottom-3 -right-3 bg-terra/10 w-32 h-32 -z-10" />
          </div>

          {/* Text */}
          <div className="order-2 lg:order-1">
            <p className="section-label mb-4">Hi, I&apos;m</p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl text-ink mb-6">
              Maddie.
            </h1>
            <div className="space-y-4 font-body text-base text-ink/70 leading-relaxed">
              <p>
                Corporate marketing manager by day. Building my own thing on
                the side — by choice, with intention, and yes, sometimes while
                watching TV.
              </p>
              <p>
                I started MadeByMaddie because I was tired of reading product
                recommendations written by people who either (a) got it for
                free or (b) haven&apos;t actually used it past the first week.
                Everything I post about is something I&apos;ve bought myself,
                used for at least 30 days, and would still repurchase.
              </p>
              <p>
                The bar is: would I tell my best friend about this? If yes,
                it&apos;s on the site. If no, I move on with my life.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="https://www.amazon.com/shop/madebymaddie"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Shop My Storefront
              </a>
              <Link href="/amazon-finds" className="btn-secondary">
                Browse the Blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The real story */}
      <section className="bg-tan/30 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-4 text-center">The Full Story</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink text-center mb-12">
            Corporate by day. Building by night.
          </h2>

          <div className="space-y-8 font-body text-base text-ink/70 leading-relaxed">
            <p>
              I grew up in Phoenix and I&apos;ve stayed here — which most
              people don&apos;t understand until they visit in October and
              realize the weather is genuinely perfect. I work in marketing at a
              company I actually like, which is rarer than you&apos;d think, and
              I spend about 40 hours a week being good at someone else&apos;s
              thing.
            </p>
            <p>
              The other stuff I do — the Amazon lists, the Pinterest strategy,
              the side income experiments — that&apos;s mine. And I started
              doing it partly because I needed more money, partly because I
              needed something that was just mine, and partly because I have an
              extremely specific kind of brain that likes testing things and
              tracking whether they worked.
            </p>
            <p>
              I have a spreadsheet for everything. My friends know this. My
              coworkers know this. It is not a bit.
            </p>
            <p>
              When I started making money from affiliate links and my Amazon
              Storefront, I got a lot of questions about how. So I started
              writing it down. That&apos;s what Side Hustle School is going to
              be — everything I actually did, in the order I did it, with the
              real numbers.
            </p>
            <p>
              For now, this is the Amazon finds section. And I hope it saves you
              money, time, or at least one bad purchase.
            </p>
          </div>
        </div>
      </section>

      {/* Fast facts */}
      <section className="bg-cream py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-center mb-10">Fast Facts</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: "Based In", value: "Phoenix, AZ" },
              { label: "Day Job", value: "Marketing Manager" },
              { label: "Products Tested", value: "200+" },
              { label: "Cups of Coffee (Daily)", value: "2–4" },
            ].map((fact) => (
              <div
                key={fact.label}
                className="text-center p-6 border border-tan"
              >
                <p className="font-display font-bold text-xl sm:text-2xl text-ink mb-1">
                  {fact.value}
                </p>
                <p className="font-body text-xs text-ink/45 tracking-wide">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect section */}
      <section className="bg-burgundy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-terra-light mb-4">
            Find Me
          </p>
          <h2 className="font-display font-bold text-3xl text-cream mb-8">
            Let&apos;s actually be friends.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
            {[
              {
                label: "Pinterest",
                href: "https://pinterest.com/madebymaddie",
                desc: "All the finds, curated by category",
              },
              {
                label: "TikTok",
                href: "https://tiktok.com/@madebymaddie",
                desc: "Product videos + behind the scenes",
              },
              {
                label: "Instagram",
                href: "https://instagram.com/madebymaddie",
                desc: "Daily life + product drops",
              },
              {
                label: "Amazon Storefront",
                href: "https://www.amazon.com/shop/madebymaddie",
                desc: "Everything I actually use",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] bg-cream/10 hover:bg-cream/20 border border-cream/20 px-5 py-4 text-center transition-colors"
              >
                <p className="font-body font-bold text-sm text-cream">
                  {link.label}
                </p>
                <p className="font-body text-xs text-cream/60 mt-1">
                  {link.desc}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <EmailCapture />
    </>
  );
}
