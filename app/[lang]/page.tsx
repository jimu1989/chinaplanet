import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Hero from "../components/Hero";
import Services from "../components/Services";
import Destinations from "../components/Destinations";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  isLanguage,
  languages,
  type Language,
} from "../lib/i18n";

const baseUrl = "https://chinaplanet-arabia.vercel.app";

const seo = {
  ar: {
    title: "كوكب الصين | السفر والسياحة والدراسة والتجارة في الصين",
    description:
      "كوكب الصين يساعدك في السفر إلى الصين والسياحة والدراسة والتجارة والاستيراد والتعامل مع المصانع والأسواق الصينية.",
  },
  en: {
    title: "Travel, Study, Trade & Business in China",
    description:
      "ChinaPlanet Arabia helps you travel, study, trade, import, and build business opportunities with China.",
  },
  zh: {
    title: "中国星球 | 中国旅游、留学、贸易与商业服务",
    description:
      "中国星球为您提供中国旅游、留学、贸易、进口、工厂和商业机会相关服务。",
  },
} as const;

export function generateStaticParams() {
  return Object.keys(languages).map((lang) => ({
    lang,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isLanguage(lang)) {
    notFound();
  }

  const language: Language = lang;
  const current = seo[language];

  return {
    title: current.title,
    description: current.description,
    alternates: {
      canonical: `${baseUrl}/${language}`,
      languages: {
        "ar-SA": `${baseUrl}/ar`,
        en: `${baseUrl}/en`,
        zh: `${baseUrl}/zh`,
        "x-default": `${baseUrl}/ar`,
      },
    },
    openGraph: {
      type: "website",
      url: `${baseUrl}/${language}`,
      title: current.title,
      description: current.description,
      siteName: "ChinaPlanet Arabia",
      locale:
        language === "ar"
          ? "ar_SA"
          : language === "zh"
            ? "zh_CN"
            : "en_US",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLanguage(lang)) {
    notFound();
  }

  const language: Language = lang;

  return (
    <>

      <main>
        {/* 01 — HERO */}
        <Hero language={language} />

        {/* 02 — INTRO / SERVICES */}
        <Services language={language} />

        {/* 03 — DESTINATIONS */}
        <Destinations language={language} />

        <section className="border-y border-[var(--cp-line)] bg-[var(--cp-white)] py-6">
          <div className="cp-container flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[var(--cp-red-dark)]">{({ar: "خبرة مباشرة منذ 2006", en: "Firsthand experience since 2006", zh: "源自2006年的亲身经历"})[language]}</p>
              <h2 className="mt-1 text-lg font-semibold text-[var(--cp-brown)]">{({ar: "جميل خنكار، مؤسس ChinaPlanet Arabia", en: "Jameel Khonkar, founder of ChinaPlanet Arabia", zh: "ChinaPlanet Arabia 创始人 Jameel Khonkar"})[language]}</h2>
            </div>
            <Link href={`/${language}/about/founder`} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--cp-red-dark)] hover:underline">
              {({ar: "قصة المؤسس", en: "Meet the founder", zh: "创始人故事"})[language]}
              {language === "ar" ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
          </div>
        </section>
        {/* Request form */}
        <Contact language={language} />
      </main>

      <Footer language={language} />
    </>
  );
}
