import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "MadeByMaddie — Real Finds. Real Results. No Fluff.",
    template: "%s | MadeByMaddie",
  },
  description:
    "Amazon finds, beauty picks, and side hustle advice from a real person who actually tests everything. Based in Phoenix, AZ.",
  keywords: [
    "amazon finds",
    "amazon must haves",
    "affordable beauty",
    "WFH essentials",
    "side hustle",
    "affiliate",
    "viral amazon products",
  ],
  metadataBase: new URL("https://madebymaddie.org"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://madebymaddie.org",
    siteName: "MadeByMaddie",
    title: "MadeByMaddie — Real Finds. Real Results. No Fluff.",
    description:
      "Amazon finds, beauty picks, and side hustle advice from a real person who actually tests everything.",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "MadeByMaddie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MadeByMaddie — Real Finds. Real Results. No Fluff.",
    description:
      "Amazon finds, beauty picks, and side hustle advice from a real person who actually tests everything.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
