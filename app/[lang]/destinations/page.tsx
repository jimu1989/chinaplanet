import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "../../lib/seo";
import type { Language } from "../../lib/i18n";

import { destinations } from "../../lib/destinations";
import DestinationExplorer from "../../components/DestinationExplorer";

const copy = {
  ar: {
    eyebrow: "CHINAPLANET ARABIA / DESTINATIONS",
    title: "اكتشف الصين.",
    accent: "مدينة بعد مدينة.",
    intro:
      "نأخذك إلى المدن التي تصنع الصين الحديثة — من قلب التاريخ إلى مراكز الأعمال والابتكار.",
    scroll: "استكشف الوجهات",
    destinations: "وجهات مختارة",
    view: "اكتشف المدينة",
    contactEyebrow: "خطوتك التالية",
    contactTitle: "الصين أقرب مما تتخيل.",
    contactText:
      "دعنا نصمم لك تجربة تناسب هدفك، سواء كانت رحلة، دراسة، أو فرصة أعمال.",
    contact: "تواصل معنا",
  },
  en: {
    eyebrow: "CHINAPLANET ARABIA / DESTINATIONS",
    title: "Discover China.",
    accent: "One city at a time.",
    intro:
      "We take you to the cities shaping modern China — from historic capitals to global business and innovation hubs.",
    scroll: "Explore destinations",
    destinations: "Selected destinations",
    view: "Discover city",
    contactEyebrow: "YOUR NEXT STEP",
    contactTitle: "China is closer than you think.",
    contactText:
      "Let us design an experience around your goal — travel, study, or business.",
    contact: "Contact us",
  },
  zh: {
    eyebrow: "CHINAPLANET ARABIA / 目的地",
    title: "探索中国。",
    accent: "一座城市，一种体验。",
    intro:
      "从历史名城到全球商业与创新中心，带您深入了解正在塑造现代中国的城市。",
    scroll: "探索目的地",
    destinations: "精选目的地",
    view: "探索城市",
    contactEyebrow: "下一步",
    contactTitle: "中国，比你想象的更近。",
    contactText:
      "无论旅行、留学还是商务，我们都可以为您打造专属体验。",
    contact: "联系我们",
  },
} satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    scroll: string;
    destinations: string;
    view: string;
    contactEyebrow: string;
    contactTitle: string;
    contactText: string;
    contact: string;
  }
>;

const validLanguages: Language[] = ["ar", "en", "zh"];

export function generateStaticParams() {
  return validLanguages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Language }> }) {
  const { lang } = await params;
  const t = copy[lang];
  return pageMetadata(lang, "/destinations", `${t.title} ${t.accent}`, t.intro);
}

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ lang: Language }>;
}) {
  const { lang } = await params;
  const currentLanguage: Language = validLanguages.includes(lang) ? lang : "ar";
  const t = copy[currentLanguage];
  const isArabic = currentLanguage === "ar";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#f8f6f2] text-[#40372f]"
    >
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden px-5 pb-14 pt-32 md:px-8 md:pb-20">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-china.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-[0.16]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f8f6f2]/95 via-[#f8f6f2]/70 to-[#f8f6f2]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1250px]">
          <div className="max-w-[980px]">
            <p className="animate-[destinationFade_700ms_ease-out_both] text-[10px] font-semibold tracking-[0.28em] text-[#c94a3d]">
              {t.eyebrow}
            </p>

            <h1 className="mt-6 animate-[destinationRise_900ms_120ms_ease-out_both] text-[clamp(3.8rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-[#40372f]">
              {t.title}
              <br />
              <span className="text-[#c94a3d]">{t.accent}</span>
            </h1>

            <div className="mt-9 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[570px] animate-[destinationRise_900ms_260ms_ease-out_both] text-base leading-8 text-[#786e65] md:text-lg">
                {t.intro}
              </p>

              <a
                href="#destinations"
                className="group inline-flex w-fit animate-[destinationFade_900ms_420ms_ease-out_both] items-center gap-4 text-[10px] font-semibold tracking-[0.16em] text-[#554d46]"
              >
                <span className="h-px w-10 bg-[#c94a3d] transition-all duration-500 group-hover:w-16" />
                {t.scroll}
              </a>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full border border-[#c94a3d]/10" />
        <div className="pointer-events-none absolute -bottom-28 -right-20 h-[300px] w-[300px] rounded-full border border-[#c94a3d]/10" />
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-14 flex items-end justify-between gap-8">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[#c94a3d]">
                01 / {t.destinations}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
                {t.destinations}
              </h2>
            </div>

            <span className="hidden text-[10px] tracking-[0.18em] text-[#9a9087] md:block">
              {destinations.length} {({ ar: "مدينة", en: "CITIES", zh: "座城市" })[currentLanguage]}
            </span>
          </div>

          <DestinationExplorer language={currentLanguage} />
        </div>
      </section>

      {/* STATEMENT */}
      <section className="px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="text-[10px] font-semibold tracking-[0.25em] text-[#c94a3d]">
            02 / CHINAPLANET ARABIA
          </p>

          <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.045em] md:text-6xl">
            {isArabic
              ? "ليست مجرد وجهة."
              : currentLanguage === "zh"
                ? "不只是一座目的地。"
                : "More than a destination."}
          </h2>

          <div className="mx-auto mt-8 h-px w-16 bg-[#c94a3d]" />

          <p className="mx-auto mt-8 max-w-[650px] text-sm leading-8 text-[#786e65] md:text-base">
            {isArabic
              ? "نربطك بالمكان، والناس، والفرص التي تجعل تجربتك في الصين مختلفة."
              : currentLanguage === "zh"
                ? "我们连接城市、人与机会，让您的中国之旅与众不同。"
                : "We connect you with the places, people, and opportunities that make China different."}
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-5 pb-10 md:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden bg-[#c94a3d] px-7 py-16 md:px-16 md:py-24">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative max-w-[800px]">
            <p className="text-[10px] font-semibold tracking-[0.25em] text-white/60">
              {t.contactEyebrow}
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] text-white md:text-6xl">
              {t.contactTitle}
            </h2>

            <p className="mt-6 max-w-[600px] text-sm leading-7 text-white/75 md:text-base">
              {t.contactText}
            </p>

            <Link
              href={`/${currentLanguage}#contact`}
              className="mt-9 inline-flex items-center gap-4 rounded-full bg-white px-7 py-3.5 text-[10px] font-semibold text-[#40372f] transition-all duration-500 hover:-translate-y-1 hover:px-9"
            >
              {t.contact}
              <span>{isArabic ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
