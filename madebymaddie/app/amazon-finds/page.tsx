"use client";

import { useState } from "react";
import BlogPostCard from "@/components/BlogPostCard";
import EmailCapture from "@/components/EmailCapture";
import { posts, type PostCategory, CATEGORY_LABELS } from "@/lib/posts";

type FilterCategory = "all" | PostCategory;

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "beauty-skincare", label: "Beauty & Skincare" },
  { id: "nails", label: "Nails" },
  { id: "home-lifestyle", label: "Home & Lifestyle" },
  { id: "wfh-essentials", label: "WFH Essentials" },
  { id: "viral-finds", label: "Viral Finds" },
];

export default function AmazonFindsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filtered =
    activeFilter === "all"
      ? posts
      : posts.filter((p) => p.category === activeFilter);

  return (
    <>
      {/* Page header */}
      <section className="bg-cream pt-32 pb-12 border-b border-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-3">The Good Stuff</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink mb-4">
            Amazon Finds
          </h1>
          <p className="font-body text-lg text-ink/60 max-w-xl">
            I&apos;ve bought a lot of things. Most of them were fine. These
            ones actually changed my routine — and I put them all here so you
            don&apos;t have to find them yourself.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="sticky top-16 md:top-20 z-30 bg-cream/95 backdrop-blur-sm border-b border-tan shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`flex-shrink-0 px-4 py-2 font-body text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                  activeFilter === f.id
                    ? "bg-burgundy text-cream"
                    : "bg-transparent text-ink/50 hover:text-ink hover:bg-tan/40"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog grid */}
      <section className="bg-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <>
              <p className="font-body text-sm text-ink/40 mb-8">
                Showing {filtered.length} post{filtered.length !== 1 ? "s" : ""}
                {activeFilter !== "all"
                  ? ` in ${CATEGORY_LABELS[activeFilter as PostCategory]}`
                  : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post) => (
                  <BlogPostCard key={post.slug} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <p className="font-display font-semibold text-2xl text-ink mb-3">
                Nothing here yet.
              </p>
              <p className="font-body text-ink/50 mb-6">
                More posts in this category coming soon — join the list to be the first to know.
              </p>
              <button
                onClick={() => setActiveFilter("all")}
                className="btn-secondary"
              >
                Show All Posts
              </button>
            </div>
          )}
        </div>
      </section>

      <EmailCapture />
    </>
  );
}
