import Image from "next/image";

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  affiliateUrl: string;
  review: string;
  badge?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card group">
      {/* Ad disclosure */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-ink/30">
          Ad / Affiliate
        </span>
        {product.badge && (
          <span className="text-[10px] font-body font-bold tracking-wider uppercase bg-terra/10 text-terra px-2 py-0.5">
            {product.badge}
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square bg-tan/20 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col gap-2">
        <h3 className="font-display font-semibold text-base leading-snug text-ink">
          {product.name}
        </h3>
        <p className="font-body font-bold text-lg text-terra">{product.price}</p>
        <p className="font-body text-sm text-ink/65 leading-relaxed">
          {product.review}
        </p>
      </div>

      {/* CTA */}
      <a
        href={product.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="amazon-btn mt-auto"
      >
        <svg
          className="w-4 h-4 flex-shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726a17.617 17.617 0 0 1-5.07.636 17.92 17.92 0 0 1-9.66-2.89c-.24-.15-.36-.29-.34-.44.012-.1.047-.196.13-.27zm21.484-2.94c-.185.24-.534.21-1.045-.1a13.95 13.95 0 0 0-2.013-1.02c-.6-.23-1.09-.4-1.462-.496-.34-.09-.62-.17-.857-.25-.3-.1-.464-.23-.503-.4-.04-.17.015-.33.16-.49.184-.19.456-.14.81.12a11.27 11.27 0 0 1 3.63 3.15c.13.19.19.38.14.52l-.02.07c-.01.03-.023.06-.04.08zm-1.36-4.71c-.217.04-.47-.04-.77-.22l-.13-.07a11.64 11.64 0 0 0-3.81-1.5 10.66 10.66 0 0 0-2.36-.16c-.35.02-.65.05-.9.08-.26.04-.5.04-.71 0-.21-.03-.38-.11-.5-.25-.12-.15-.17-.3-.14-.48.04-.22.16-.38.37-.48.21-.1.52-.17.93-.21.41-.04.85-.05 1.33-.03.48.02.97.09 1.47.2a9.7 9.7 0 0 1 3.58 1.56c.5.33.85.65 1.06.97.2.32.19.58-.03.74-.01.008-.02.015-.04.022z" />
        </svg>
        Shop on Amazon
      </a>
    </div>
  );
}
