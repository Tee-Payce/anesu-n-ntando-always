import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import { weddingConfig } from "@/lib/wedding-config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const pinyon = Pinyon_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${weddingConfig.couple.shortNames} — Always & Forever`,
  description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.shortNames}.`,
  openGraph: {
    title: `${weddingConfig.couple.shortNames} — Always & Forever`,
    description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.shortNames}.`,
    url: siteUrl,
    siteName: weddingConfig.couple.shortNames,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${weddingConfig.couple.shortNames} — Always & Forever`,
    description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.shortNames}.`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} ${pinyon.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
