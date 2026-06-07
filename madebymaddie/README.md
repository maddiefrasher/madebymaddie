# MadeByMaddie

Lifestyle and side hustle brand site. Built with Next.js 14 App Router + Tailwind CSS.

## Getting Started

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org/))

### Install & Run

```bash
cd madebymaddie
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Select the repo — Vercel auto-detects Next.js
4. Click **Deploy**

Done. Custom domain (madebymaddie.org) can be added in Vercel's project settings under Domains.

## Adding Blog Posts

All posts live in `lib/posts.ts`. Copy an existing post object and update:
- `slug` — URL path (e.g. `"my-new-post"` → `/amazon-finds/my-new-post`)
- `title`, `teaser`, `date`, `category`, `categoryLabel`
- `thumbnail` + `heroImage` — Unsplash URLs or hosted image paths
- `intro` — Opening paragraph in Maddie's voice
- `products` — Array of products with affiliate URLs
- `relatedSlugs` — Slugs of 1-2 related posts

## Connecting Email (Mailchimp / ConvertKit)

In `components/EmailCapture.tsx`, find the placeholder `await new Promise(...)` and replace with your actual API call. Both Mailchimp and ConvertKit have simple POST endpoints for adding subscribers.

## Affiliate Links

All `affiliateUrl` fields in `lib/posts.ts` use a placeholder tag (`?tag=madebymaddie-20`). Replace with your real Amazon Associates tag.

## Site Structure

```
app/
  page.tsx                  # Homepage
  amazon-finds/
    page.tsx                # Blog grid with category filters
    [slug]/page.tsx         # Individual blog post
  side-hustle-school/
    page.tsx                # Coming soon landing page
  about/page.tsx            # About page
components/
  Navbar.tsx                # Sticky top nav
  Footer.tsx                # Footer with affiliate disclosure
  BlogPostCard.tsx          # Card shown in grid
  ProductCard.tsx           # Shoppable product card
  EmailCapture.tsx          # Email signup form (3 variants)
  StickyShopBtn.tsx         # Mobile floating "Shop This Post" button
lib/
  posts.ts                  # All blog post data + products
```
