import Image from "next/image";
import Link from "next/link";
import { type BlogPost } from "@/lib/posts";

const categoryColors: Record<string, string> = {
  "beauty-skincare": "bg-burgundy/10 text-burgundy",
  nails: "bg-terra/10 text-terra",
  "home-lifestyle": "bg-beige text-ink/70",
  "wfh-essentials": "bg-tan text-ink/70",
  "viral-finds": "bg-ink text-cream",
};

export default function BlogPostCard({ post }: { post: BlogPost }) {
  const colorClass =
    categoryColors[post.category] ?? "bg-beige text-ink/70";

  return (
    <article className="group flex flex-col bg-white border border-tan/60 hover:border-tan transition-all duration-200 hover:shadow-md">
      {/* Thumbnail */}
      <Link href={`/amazon-finds/${post.slug}`} className="block overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category tag */}
        <span
          className={`category-tag self-start text-[10px] font-semibold ${colorClass}`}
        >
          {post.categoryLabel}
        </span>

        <Link href={`/amazon-finds/${post.slug}`}>
          <h2 className="font-display font-bold text-lg leading-snug text-ink group-hover:text-burgundy transition-colors">
            {post.title}
          </h2>
        </Link>

        <p className="font-body text-sm text-ink/60 leading-relaxed line-clamp-2">
          {post.teaser}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="font-body text-xs text-ink/40">{post.date}</span>
          <Link
            href={`/amazon-finds/${post.slug}`}
            className="btn-secondary text-xs px-4 py-2"
          >
            Shop This
          </Link>
        </div>
      </div>
    </article>
  );
}
