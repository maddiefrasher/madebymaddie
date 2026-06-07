import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import ProductCard from "@/components/ProductCard";
import EmailCapture from "@/components/EmailCapture";
import BlogPostCard from "@/components/BlogPostCard";
import StickyShopBtn from "@/components/StickyShopBtn";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.teaser,
    openGraph: {
      title: post.title,
      description: post.teaser,
      type: "article",
      images: [
        {
          url: post.heroImage,
          width: 1400,
          height: 700,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.teaser,
      images: [post.heroImage],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.relatedSlugs);

  return (
    <>
      {/* Hero image */}
      <section className="relative w-full h-[45vh] sm:h-[55vh] min-h-[280px] bg-tan overflow-hidden pt-16 md:pt-20">
        <Image
          src={post.heroImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-8 max-w-4xl mx-auto">
          <span
            className={`category-tag text-[10px] font-bold mb-3 inline-block ${
              post.category === "wfh-essentials"
                ? "bg-tan text-ink"
                : "bg-cream text-burgundy"
            }`}
          >
            {post.categoryLabel}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight text-balance">
            {post.title}
          </h1>
          <p className="font-body text-sm text-cream/70 mt-3">{post.date}</p>
        </div>
      </section>

      {/* Article body */}
      <article className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Affiliate disclosure */}
          <div className="border-l-4 border-terra bg-terra/5 px-5 py-3 mb-10">
            <p className="font-body text-xs text-ink/60">
              <strong>Heads up:</strong> This post contains affiliate links. I
              may earn a small commission if you shop through my links — at no
              extra cost to you. I only recommend products I genuinely use.
            </p>
          </div>

          {/* Intro paragraph */}
          <p className="font-body text-lg text-ink/80 leading-relaxed mb-12 max-w-2xl">
            {post.intro}
          </p>

          {/* Products */}
          <div id="products" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-tan" />
              <p className="section-label">Shop This Post</p>
              <div className="h-px flex-1 bg-tan" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {post.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 p-8 bg-tan/30 text-center">
            <p className="font-display font-semibold text-xl text-ink mb-2">
              Want more finds like these?
            </p>
            <p className="font-body text-sm text-ink/60 mb-5">
              I drop new lists every week — all tested, all honest.
            </p>
            <Link href="/amazon-finds" className="btn-primary">
              Browse All Finds
            </Link>
          </div>
        </div>
      </article>

      {/* Email capture */}
      <EmailCapture
        heading="Never miss a find"
        subheading="Get my weekly Amazon picks dropped straight to your inbox. No spam, just the stuff worth buying."
      />

      {/* Related posts */}
      {related.length > 0 && (
        <section className="bg-cream py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-label mb-2">Keep Reading</p>
                <h2 className="font-display font-bold text-2xl text-ink">
                  More Finds You&apos;ll Love
                </h2>
              </div>
              <Link
                href="/amazon-finds"
                className="hidden sm:block font-body text-sm font-semibold text-burgundy underline underline-offset-4 hover:text-burgundy-dark transition-colors"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <BlogPostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky mobile CTA */}
      <StickyShopBtn />
    </>
  );
}
