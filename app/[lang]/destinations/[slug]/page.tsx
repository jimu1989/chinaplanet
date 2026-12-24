import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "../../../lib/seo";
import type { Language } from "../../../lib/i18n";

import { categoryLabels, destinations, destinationCredits } from "../../../lib/destinations";
import PhotoAttribution from "../../../components/PhotoAttribution";

const copy = {
  ar: {
    back: "العودة إلى الوجهات",
    explore: "اكتشف الوجهة",
    highlights: "أبرز التجارب",
    contact: "خطط لزيارتك أو دراستك أو أعمالك في الصين",
  },
  en: {
    back: "Back to destinations",
    explore: "Discover the destination",
    highlights: "Highlights",
    contact: "Plan your visit, studies or business in China",
  },
  zh: {
    back: "返回目的地",
    explore: "探索目的地",
    highlights: "精彩体验",
    contact: "规划您的中国旅行、留学或商务行程",
  },
};

function getLanguage(value: string): Language {
  if (value === "en" || value === "zh") return value;
  return "ar";
}

export async function generateStaticParams() {
  return (["ar", "en", "zh"] as const).flatMap(lang => destinations.map(({slug}) => ({lang, slug})));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: rawLang, slug } = await params;
  const lang = getLanguage(rawLang);
  const destination = destinations.find(item => item.slug === slug);
  if (!destination) notFound();
  return pageMetadata(lang, `/destinations/${slug}`, `${destination.title[lang]} – ${destination.subtitle[lang]}`, destination.description[lang]);
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;

  const lang = getLanguage(rawLang);
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) notFound();

  const t = copy[lang];
  const title = destination.title[lang];
  const subtitle = destination.subtitle[lang];
  const description = destination.description[lang];
  const details = destination.details[lang];
  const isArabic = lang === "ar";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f8f6f2] text-[#40372f]"
    >
      {/* HERO */}
      <section className="px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-[1250px]">
          <Link
            href={`/${lang}/destinations`}
            className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c94a3d] transition-all hover:gap-4"
          >
            <span>{isArabic ? "→" : "←"}</span>
            <span>{t.back}</span>
          </Link>

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#c94a3d]">
                {t.explore}
              </p>

              <h1 className="mt-5 text-5xl font-semibold tracking-[-0.04em] md:text-7xl lg:text-[82px]">
                {title}
              </h1>

              <div className="mt-7 h-px w-14 bg-[#d8795e]" />

              <p className="mt-7 text-lg leading-9 text-[#786e65]">
                {subtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {destination.categories.map(category => <span key={category} className="rounded-full border border-[#dbcec3] px-3 py-1 text-xs font-medium text-[#5d544b]">{categoryLabels[category][lang]}</span>)}
              </div>
            </div>

            <div className="overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#eeeae4]">
                <Image
                  src={destination.image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <PhotoAttribution credit={destinationCredits[slug]} language={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="border-t border-[#e5ddd5] px-5 lg:px-8">
        <div className="mx-auto grid max-w-[1250px] lg:grid-cols-[1fr_1fr]">
          <div className="border-b border-[#e5ddd5] py-14 lg:border-b-0 lg:border-e lg:pe-16 lg:py-20">
            <p className="max-w-[650px] text-base leading-9 text-[#786e65] md:text-lg">
              {description}
            </p>
          </div>

          <div className="py-14 lg:ps-16 lg:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b5966c]">
              {t.highlights}
            </p>

            <div className="mt-8 grid gap-0">
              {details.map((detail, index) => (
                <div
                  key={detail}
                  className="flex items-center justify-between border-b border-[#e5ddd5] py-5"
                >
                  <span className="text-sm font-medium text-[#554d46]">
                    {detail}
                  </span>

                  <span className="text-[10px] text-[#c94a3d]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {destinationCredits[`${slug}-2`] && (
        <section className="px-5 pt-12 lg:px-8">
          <div className="mx-auto max-w-[1250px]">
            <h2 className="mb-5 text-2xl font-semibold">{({ar: "صورة إضافية للمدينة", en: "Another view of the city", zh: "城市更多风景"})[lang]}</h2>
            <div className="relative aspect-[16/9] max-w-[680px] overflow-hidden bg-[#eeeae4]">
              <Image src={`/cities/photos/${slug}-2.jpg`} alt={title} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover" />
            </div>
            <PhotoAttribution credit={destinationCredits[`${slug}-2`]} language={lang} />
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <div className="relative overflow-hidden bg-[#40372f] px-7 py-14 text-center md:px-12 md:py-20">
            <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-[#c94a3d]/20 blur-3xl" />

            <p className="relative text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d8795e]">
              ChinaPlanet Arabia
            </p>

            <h2 className="relative mx-auto mt-4 max-w-[700px] text-3xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              {t.contact}
            </h2>

            <Link
              href={`/${lang}#contact`}
              className="relative mt-8 inline-flex rounded-full bg-white px-7 py-3 text-[11px] font-semibold text-[#40372f] transition-transform duration-300 hover:-translate-y-1"
            >
              {t.contact}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
