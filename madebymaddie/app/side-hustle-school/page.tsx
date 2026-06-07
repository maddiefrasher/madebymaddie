import type { Metadata } from "next";
import EmailCapture from "@/components/EmailCapture";

export const metadata: Metadata = {
  title: "Side Hustle School — Coming Soon",
  description:
    "Learn exactly how I'm building income outside my 9-5. Pinterest affiliate marketing, UGC, Amazon Influencer, Etsy digital products — all of it.",
};

const categories = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    title: "Pinterest Affiliate Marketing",
    hook: "How I make money pinning things I already like. No followers required, no posting schedule, and it compounds over time.",
    tag: "Passive Income",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
    title: "UGC & Amazon Influencer",
    hook: "Getting paid to make content for brands — even with a small audience. Plus how the Amazon Influencer Program actually works.",
    tag: "Content Creator",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
      </svg>
    ),
    title: "Etsy Digital Products",
    hook: "I make a template once and sell it forever. Printables, planners, notion templates — how I built a shop from scratch with no design degree.",
    tag: "Digital Products",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
      </svg>
    ),
    title: "Amazon Storefront Setup",
    hook: "Everything about setting up an Amazon Storefront, getting into the Influencer Program, and making your first commission. Full walkthrough.",
    tag: "Amazon",
  },
];

export default function SideHustleSchoolPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-cream min-h-[60vh] flex items-center pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-burgundy/30 text-terra-light px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-terra rounded-full animate-pulse" />
            <span className="font-body text-xs font-semibold tracking-widest uppercase">
              Coming Soon
            </span>
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-cream leading-tight mb-6 text-balance">
            Side Hustle{" "}
            <span className="text-terra">School</span>
          </h1>

          <p className="font-body text-xl text-cream/70 leading-relaxed max-w-xl mx-auto mb-4">
            Learn exactly how I&apos;m building income outside my 9-5.
          </p>
          <p className="font-body text-base text-cream/50 max-w-lg mx-auto mb-12">
            No vague advice. No &quot;just start a blog&quot; energy. Real
            strategies, real numbers, and exactly what I&apos;d do if I were
            starting from zero today.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 w-full px-5 py-4 bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/30 font-body text-sm focus:outline-none focus:border-terra"
            />
            <button className="w-full sm:w-auto bg-terra text-cream px-8 py-4 font-body font-bold text-sm tracking-wide uppercase hover:bg-terra-dark transition-colors whitespace-nowrap">
              Notify Me
            </button>
          </div>
          <p className="font-body text-xs text-cream/30 mt-3">
            Join 847 people already on the waitlist.
          </p>
        </div>
      </section>

      {/* Category cards */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">What&apos;s Coming</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Four income streams. All explained.
            </h2>
            <p className="font-body text-ink/60 mt-3 max-w-xl mx-auto">
              I&apos;ve spent the last 18 months testing these and only kept the
              ones that actually make money with a 9-5 schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                className="group bg-cream border-2 border-tan hover:border-burgundy/30 p-8 flex flex-col gap-5 transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-tan/60 flex items-center justify-center text-burgundy group-hover:bg-burgundy/10 transition-colors">
                    {cat.icon}
                  </div>
                  <span className="category-tag text-[10px] bg-terra/10 text-terra">
                    {cat.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl text-ink mb-2">
                    {cat.title}
                  </h3>
                  <p className="font-body text-sm text-ink/60 leading-relaxed">
                    {cat.hook}
                  </p>
                </div>

                <button className="btn-secondary self-start text-xs px-5 py-2.5 mt-auto">
                  Notify Me
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal note */}
      <section className="bg-tan/30 py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="font-display font-semibold text-2xl text-ink leading-relaxed mb-4">
            &ldquo;I built all of this while working a full-time marketing job
            in Phoenix. It didn&apos;t happen overnight — but it didn&apos;t
            take as long as I thought it would either.&rdquo;
          </p>
          <p className="font-body text-sm text-ink/50">— Maddie</p>
        </div>
      </section>

      <EmailCapture
        variant="dark"
        heading="Be first to know when Side Hustle School launches"
        subheading="I'll send you the launch date + a free starter guide when it's ready."
      />
    </>
  );
}
