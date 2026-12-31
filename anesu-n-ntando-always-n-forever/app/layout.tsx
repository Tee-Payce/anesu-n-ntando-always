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
const previewImageUrl = `${siteUrl.replace(/\/$/, "")}/og-image.jpg?v=1`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${weddingConfig.couple.shortNames} — ${weddingConfig.date.display}`,
  description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.shortNames} on ${weddingConfig.date.display}.`,
  openGraph: {
    title: `${weddingConfig.couple.shortNames} — ${weddingConfig.date.display}`,
    description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.shortNames} on ${weddingConfig.date.display}.`,
    url: siteUrl,
    siteName: weddingConfig.couple.shortNames,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: previewImageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${weddingConfig.couple.shortNames} Wedding Invitation`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${weddingConfig.couple.shortNames} — ${weddingConfig.date.display}`,
    description: `You are cordially invited to celebrate the wedding of ${weddingConfig.couple.shortNames} on ${weddingConfig.date.display}.`,
    images: [previewImageUrl],
  },
  alternates: {
    canonical: siteUrl,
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
