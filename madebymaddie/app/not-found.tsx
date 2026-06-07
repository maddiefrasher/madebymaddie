import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-cream flex items-center justify-center pt-20">
      <div className="text-center px-4">
        <p className="section-label mb-4">Uh oh</p>
        <h1 className="font-display font-bold text-6xl sm:text-8xl text-ink mb-4">
          404
        </h1>
        <p className="font-body text-lg text-ink/60 mb-8 max-w-sm mx-auto">
          This page doesn&apos;t exist. Either the link is broken or I
          haven&apos;t posted it yet — honestly could be either.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Back Home
          </Link>
          <Link href="/amazon-finds" className="btn-secondary">
            Browse Finds
          </Link>
        </div>
      </div>
    </section>
  );
}
