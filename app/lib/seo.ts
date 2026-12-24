import type { Metadata } from "next";
import type { Language } from "./i18n";

export const siteUrl = "https://chinaplanet-arabia.vercel.app";
export function languageAlternates(path: string) {
  return { "ar-SA": `${siteUrl}/ar${path}`, en: `${siteUrl}/en${path}`, "zh-CN": `${siteUrl}/zh${path}`, "x-default": `${siteUrl}/ar${path}` };
}
export function pageMetadata(lang: Language, path: string, title: string, description: string): Metadata {
  const canonical = `${siteUrl}/${lang}${path}`;
  return {
    title, description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: { type: "website", url: canonical, title, description, siteName: "ChinaPlanet Arabia", locale: lang === "ar" ? "ar_SA" : lang === "zh" ? "zh_CN" : "en_US" },
    robots: { index: true, follow: true },
  };
}
