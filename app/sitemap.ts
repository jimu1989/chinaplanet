import type { MetadataRoute } from "next";
import { servicesContent } from "./lib/services-content";
import { languageAlternates, siteUrl } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = ["ar", "en", "zh"] as const;
  const destinations = ["beijing", "shanghai", "guangzhou", "shenzhen", "chengdu", "yiwu", "hangzhou"];
  const paths = ["", "/services", "/destinations", "/about", "/about/founder", ...destinations.map(slug => `/destinations/${slug}`), ...servicesContent.flatMap(service => [`/services/${service.slug}`, ...service.articles.map(article => `/services/${service.slug}/${article.slug}`)])];
  return [
    ...languages.flatMap(lang => paths.map(path => ({url: `${siteUrl}/${lang}${path}`, alternates: {languages: languageAlternates(path)}}))),
    {url: `${siteUrl}/privacy`}, {url: `${siteUrl}/terms`},
  ];
}
