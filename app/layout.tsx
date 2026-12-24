import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { siteConfig } from "./lib/site";
import ScrollBlur from "./components/ScrollBlur";

import MouseMotion from "./components/motion/MouseMotion";
import PageTransition from "./components/motion/PageTransition";
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  verification: {
    google: "GsP5vqFrX_AijENiXUZvUjllC3-fapG6cXx5qUwnDgA",
  },

  metadataBase: new URL(siteUrl),

  title: {
    default: "كوكب الصين | ChinaPlanet Arabia",
    template: "%s | ChinaPlanet Arabia",
  },

  description:
    "كوكب الصين | ChinaPlanet Arabia — شريكك في السفر إلى الصين، الدراسة، التجارة، الاستيراد، التوريد، والمصانع الصينية.",

  keywords: [
    "كوكب الصين",
    "ChinaPlanet Arabia",
    "السفر إلى الصين",
    "السياحة في الصين",
    "الدراسة في الصين",
    "التجارة مع الصين",
    "الاستيراد من الصين",
    "التصدير من الصين",
    "مصانع الصين",
    "المصانع الصينية",
    "التوريد من الصين",
    "موردين من الصين",
    "شركات الصين",
  ],

  authors: [
    {
      name: siteConfig.nameEn,
    },
  ],

  creator: siteConfig.nameEn,

  alternates: {
    canonical: "https://chinaplanet-arabia.vercel.app/",
    languages: {
      "ar-SA": "/ar",
      en: "/en",
      "zh-CN": "/zh",
      "x-default": "/ar",
    },
  },

  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US", "zh_CN"],
    siteName: "ChinaPlanet Arabia",
    title: "كوكب الصين | ChinaPlanet Arabia",
    description:
      "شريكك في السفر والدراسة والتجارة والاستيراد والتوريد من الصين.",
    url: "/ar",
    images: [
      {
        url: "/images/china-planet-logo.png",
        alt: "ChinaPlanet Arabia",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "كوكب الصين | ChinaPlanet Arabia",
    description:
      "شريكك في السفر والدراسة والتجارة والاستيراد والتوريد من الصين.",
  },

  icons: {
    icon: "/images/china-planet-logo.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.variable}>
        <ScrollBlur />
{children}
        <PageTransition />
        <MouseMotion />
      </body>
    </html>
  );
}