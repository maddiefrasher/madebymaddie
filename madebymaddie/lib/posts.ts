import { type Product } from "@/components/ProductCard";

export type PostCategory =
  | "beauty-skincare"
  | "nails"
  | "home-lifestyle"
  | "wfh-essentials"
  | "viral-finds";

export interface BlogPost {
  slug: string;
  title: string;
  teaser: string;
  date: string;
  category: PostCategory;
  categoryLabel: string;
  thumbnail: string;
  heroImage: string;
  intro: string;
  products: Product[];
  relatedSlugs: string[];
}

export const CATEGORY_LABELS: Record<PostCategory, string> = {
  "beauty-skincare": "Beauty & Skincare",
  nails: "Nails",
  "home-lifestyle": "Home & Lifestyle",
  "wfh-essentials": "WFH Essentials",
  "viral-finds": "Viral Finds",
};

export const posts: BlogPost[] = [
  {
    slug: "viral-amazon-beauty-finds-under-25",
    title: "5 Viral Amazon Beauty Finds Under $25 (TikTok Was Right)",
    teaser:
      "I bought these so you don't have to — and honestly, I'm mad it took me this long. Under $25, ships Prime, and actually works.",
    date: "May 29, 2026",
    category: "beauty-skincare",
    categoryLabel: "Beauty & Skincare",
    thumbnail:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&q=85",
    intro:
      "Let me be real with you: I don't buy into hype easily. I've been burned by too many TikTok-famous products that turned out to be glorified water in a cute bottle. But every once in a while, the internet gets something right — and these five beauty finds? The internet was right. I've been using all of them for at least 30 days before putting them on this list, because I don't recommend things I wouldn't still be buying myself. Here's what actually made the cut.",
    products: [
      {
        id: "b1",
        name: "CeraVe Hydrating Facial Cleanser",
        price: "$14–$18",
        image:
          "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B01MSSDEPK?tag=madebymaddie-20",
        review:
          "This is the cleanser I recommend to literally everyone. Doesn't strip your skin, doesn't leave that tight feeling, and the ceramides actually do something. I'm on my fourth bottle and counting.",
        badge: "30k+ Reviews",
      },
      {
        id: "b2",
        name: "e.l.f. Power Grip Primer",
        price: "$10–$12",
        image:
          "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B07NFSHFZB?tag=madebymaddie-20",
        review:
          "I switched from a $45 primer to this $10 one and my skin looked the same. Actually, my makeup stayed on longer. I'm not going to overthink it.",
        badge: "Viral on TikTok",
      },
      {
        id: "b3",
        name: "Tarte Shape Tape Concealer",
        price: "$18–$22",
        image:
          "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B07BG2B41C?tag=madebymaddie-20",
        review:
          "The coverage on this is genuinely unreal. A little goes a long way — I've been using the same tube for 4 months. If you have dark circles (hi, same), this is the one.",
        badge: "Editor's Pick",
      },
      {
        id: "b4",
        name: "Maybelline Sky High Mascara",
        price: "$9–$12",
        image:
          "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B08W2B3N5T?tag=madebymaddie-20",
        review:
          "I tried the expensive lengthening mascaras. I tried the ones with the fancy brush. This $10 drugstore mascara beats them all. It's embarrassingly good. My lashes look unreal.",
        badge: "Viral on TikTok",
      },
      {
        id: "b5",
        name: "Paula's Choice 2% BHA Exfoliant",
        price: "$20–$24",
        image:
          "https://images.unsplash.com/photo-1570194065650-d99fb4b8cccc?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B00949CTQQ?tag=madebymaddie-20",
        review:
          "This cleared up the little bumps on my forehead I'd had for two years. Two. Years. In three weeks. Add it to your cart and stop asking questions.",
        badge: "Best Seller",
      },
    ],
    relatedSlugs: ["wfh-desk-setup-amazon-under-200", "12-dollar-skincare-products"],
  },
  {
    slug: "wfh-desk-setup-amazon-under-200",
    title: "My WFH Desk Setup — All Amazon, All Under $200",
    teaser:
      "I work from home in a one-bedroom apartment and I built a desk setup that looks like a Pinterest board — for under $200, all from Amazon.",
    date: "May 15, 2026",
    category: "wfh-essentials",
    categoryLabel: "WFH Essentials",
    thumbnail:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1400&q=85",
    intro:
      "Hot take: you don't need a $500 desk lamp and a standing desk that costs more than your rent to have a setup that looks good on Zoom. I built mine for under $200 total, and I get asked about it constantly. Everything is from Amazon. Everything ships Prime. And nothing looks cheap — which is the whole point. Here's the full breakdown.",
    products: [
      {
        id: "w1",
        name: "VIVO Adjustable Dual Monitor Desk Stand",
        price: "$35–$45",
        image:
          "https://images.unsplash.com/photo-1527443224154-c4a573d51a57?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B009S750LA?tag=madebymaddie-20",
        review:
          "Freed up so much desk space and makes everything look clean and intentional. Takes about 20 minutes to set up and you'll feel like a completely different person at your desk.",
        badge: "Setup Upgrade",
      },
      {
        id: "w2",
        name: "Logitech MX Keys S Keyboard",
        price: "$59–$69",
        image:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B09HM94VDS?tag=madebymaddie-20",
        review:
          "Quiet enough that I can type in a meeting without it sounding like I'm writing a novel. The backlighting is subtle and the keys feel satisfying without being loud. My wrists stopped hurting, which is everything.",
        badge: "Work From Home Must",
      },
      {
        id: "w3",
        name: "BenQ ScreenBar Halo Monitor Light",
        price: "$49–$59",
        image:
          "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B08WT9BBMR?tag=madebymaddie-20",
        review:
          "No more eye strain by 3pm. The light sits on your monitor and points down so there's no glare. My Zoom lighting improved noticeably just from this one thing.",
        badge: "Eye Strain Savior",
      },
      {
        id: "w4",
        name: "Desk Pad / Mouse Pad (Large)",
        price: "$18–$25",
        image:
          "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B07Q2X4KK8?tag=madebymaddie-20",
        review:
          "This is the single cheapest upgrade that makes the biggest visual difference. It makes your desk look pulled together immediately. I got the warm beige one and it's perfect.",
        badge: "Instant Upgrade",
      },
    ],
    relatedSlugs: ["viral-amazon-beauty-finds-under-25", "12-dollar-skincare-products"],
  },
  {
    slug: "12-dollar-skincare-products",
    title: "The $12 Skincare Products That Replaced My Expensive Ones",
    teaser:
      "I used to spend $80+ on a serum. Now I spend $12 and my skin looks better. This is not a drill. This is actually what happened.",
    date: "April 30, 2026",
    category: "beauty-skincare",
    categoryLabel: "Beauty & Skincare",
    thumbnail:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1400&q=85",
    intro:
      "This is not a sponsored post. These are just things that live in my bathroom now. I spent years buying expensive skincare because I thought the price meant something. And honestly? Sometimes it does. But more often than not, I've found that the active ingredients in cheap drugstore products are identical to the ones in the luxury versions — they're just in a less aesthetic bottle. I tested a bunch, kept what worked, and threw out (donated) the rest. Here's my honest lineup.",
    products: [
      {
        id: "s1",
        name: "The Ordinary Niacinamide 10% + Zinc 1%",
        price: "$7–$12",
        image:
          "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B07FSVNWR6?tag=madebymaddie-20",
        review:
          "Replaced my $65 pore-minimizing serum. I was skeptical. I was wrong. My pores look genuinely smaller and my skin tone is more even. Under $12 and it lasts months.",
        badge: "Replaced a $65 Product",
      },
      {
        id: "s2",
        name: "Neutrogena Hydro Boost Water Gel",
        price: "$14–$18",
        image:
          "https://images.unsplash.com/photo-1607602133523-9bced5b2f2ab?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B00NR1YQK4?tag=madebymaddie-20",
        review:
          "The hyaluronic acid in this genuinely hydrates without being heavy or greasy. I stopped using my $80 La Mer gel because this does the exact same thing. I said what I said.",
        badge: "Derm-Recommended",
      },
      {
        id: "s3",
        name: "TruSkin Vitamin C Serum",
        price: "$19–$23",
        image:
          "https://images.unsplash.com/photo-1543642379-3729bbb4e2c2?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B01M0MAOM1?tag=madebymaddie-20",
        review:
          "30,000+ reviews and it's because this stuff works. My hyperpigmentation from last summer is almost completely gone. If you're not using a Vitamin C serum, start here.",
        badge: "30k+ Reviews",
      },
      {
        id: "s4",
        name: "EltaMD UV Clear Sunscreen SPF 46",
        price: "$34–$40",
        image:
          "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",
        affiliateUrl: "https://www.amazon.com/dp/B002MSN3QQ?tag=madebymaddie-20",
        review:
          "Okay this one isn't $12 — it's $36 — but it's the one splurge I kept because nothing else sits under makeup this well without pilling. Wear sunscreen. Protect your face. That's the post.",
        badge: "Worth Every Penny",
      },
    ],
    relatedSlugs: ["viral-amazon-beauty-finds-under-25", "wfh-desk-setup-amazon-under-200"],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: PostCategory | "all"): BlogPost[] {
  if (category === "all") return posts;
  return posts.filter((p) => p.category === category);
}

export function getRelatedPosts(currentSlug: string, slugs: string[]): BlogPost[] {
  return slugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter((p): p is BlogPost => !!p)
    .filter((p) => p.slug !== currentSlug);
}
