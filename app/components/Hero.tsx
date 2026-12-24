import Image from "next/image";
import Link from "next/link";
import type { Language } from "../lib/i18n";
import { siteConfig } from "../lib/site";

interface HeroProps {
  language: Language;
}

const content = {
  ar: {
    title: "ChinaPlanet Arabia",
    highlight: "خدمات السفر والدراسة والأعمال في الصين",
    description:
      "استشارات وتخطيط رحلات، دراسة ولغة صينية، تجارة وتوريد، بخبرة مباشرة في الصين منذ 2006.",
    primary: "اكتشف خدماتنا",
    secondary: "تحدث معنا",
    more: "اكتشف المزيد",
    label: "السعودية × الصين",
    orbit: "CHINAPLANET ARABIA",
    since: "2006 — الآن",
  },

  en: {
    title: "ChinaPlanet Arabia",
    highlight: "Travel, education and business in China",
    description:
      "Consulting, travel planning, Chinese language, education, trade and sourcing, with firsthand experience in China since 2006.",
    primary: "Explore services",
    secondary: "Talk to us",
    more: "Discover more",
    label: "Saudi Arabia × China",
    orbit: "CHINAPLANET ARABIA",
    since: "2006 — NOW",
  },

  zh: {
    title: "ChinaPlanet Arabia",
    highlight: "中国旅游、留学与商务服务",
    description:
      "咨询、行程规划、中文学习、留学、贸易与采购，源自2006年以来的中国亲身经历。",
    primary: "探索服务",
    secondary: "联系我们",
    more: "探索更多",
    label: "沙特 × 中国",
    orbit: "CHINAPLANET ARABIA",
    since: "2006 — 至今",
  },
};

export default function Hero({ language }: HeroProps) {
  const isArabic = language === "ar";
  const t = content[language];

  const whatsappMessages = {
    ar: "مرحباً، أريد الاستفسار عن خدمات ChinaPlanet Arabia",
    en: "Hello, I would like to inquire about ChinaPlanet Arabia services",
    zh: "你好，我想咨询 ChinaPlanet Arabia 的服务",
  };

  const whatsappUrl = `https://wa.me/${
    siteConfig.contact.whatsapp
  }?text=${encodeURIComponent(whatsappMessages[language])}`;

  return (
    <section
      id="home"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#17120f] text-white"
    >
      {/* =========================================================
          BACKGROUND
         ========================================================= */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-china-blur.jpg"
          alt=""
          fill
          priority
          quality={72}
          sizes="100vw"
          className="object-cover"
        />

        {/* Readability layers */}
        <div className="absolute inset-0 bg-black/42" />
        <div className="absolute inset-0 bg-[#241914]/18" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/85" />

        {/* Subtle radial light around content */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_48%,rgba(201,74,61,0.08),transparent_34%)]" />
      </div>

      {/* =========================================================
          MAIN CONTENT
         ========================================================= */}
      <div className="relative z-10 flex items-center">
        <div className="mx-auto w-full max-w-[1480px] px-6 pb-12 pt-28 sm:px-10 sm:pb-14 sm:pt-32 lg:px-16 lg:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.48fr)] lg:gap-10">
            {/* ===================================================
                TEXT SIDE
               =================================================== */}
            <div className="max-w-5xl">
              {/* Brand context */}
              <div
                className="mb-4 flex items-center gap-4"
              >
                <span className="h-px w-12 bg-[#c96b52]" />

                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/55">
                  {t.label}
                </span>
              </div>

              {/* Main title */}
              <h1
                className="text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-tight"
              >
                {t.title}

                <br />

                <span className="text-[clamp(1.5rem,3.8vw,3rem)] font-medium not-italic leading-snug text-[#e29a86]">
                  {t.highlight}
                </span>
              </h1>

              {/* Description */}
              <p
                className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg"
              >
                {t.description}
              </p>

              {/* Actions */}
              <div
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#services"
                  className="group inline-flex items-center gap-5 border border-[#c96b52] bg-[#c96b52] px-5 py-3 text-sm font-medium text-white transition-all duration-500 hover:bg-transparent"
                >
                  {t.primary}

                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    {isArabic ? "←" : "→"}
                  </span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-4 border border-white/20 bg-white/5 px-5 py-3 text-sm text-white/85 backdrop-blur-md transition-all duration-500 hover:border-white/40 hover:bg-white/10"
                >
                  {t.secondary}

                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    {isArabic ? "←" : "→"}
                  </span>
                </a>
              </div>
            </div>

            {/* ===================================================
                LOGO / ORBIT SIDE
               =================================================== */}
            <div
                className="relative mx-auto hidden w-full max-w-[410px] items-center justify-center lg:flex lg:h-[390px]"
            >
              {/* Large outer orbit */}
              <div className="cp-hero-orbit cp-hero-orbit-24 absolute h-[275px] w-[275px] rounded-full border border-white/10 sm:h-[340px] sm:w-[340px] lg:h-[360px] lg:w-[360px]"
              />

              {/* Main elegant orbit */}
              <div className="cp-hero-orbit-reverse cp-hero-orbit-13 absolute h-[225px] w-[225px] rounded-full border border-transparent border-t-[#c96b52] border-r-[#c96b52]/65 border-b-[#d6bd94]/20 sm:h-[285px] sm:w-[285px] lg:h-[300px] lg:w-[300px]"
              />

              {/* Moving orbit point */}
              <div className="cp-hero-orbit cp-hero-orbit-13 absolute h-[225px] w-[225px] sm:h-[285px] sm:w-[285px] lg:h-[300px] lg:w-[300px]"
              >
                <span className="absolute left-1/2 top-[-2px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#d6bd94] shadow-[0_0_20px_rgba(214,189,148,0.7)]" />
              </div>

              {/* Soft glow behind logo */}
              <div className="absolute h-[190px] w-[190px] rounded-full bg-[#c96b52]/[0.09] blur-3xl sm:h-[235px] sm:w-[235px] lg:h-[290px] lg:w-[290px]" />

              {/* Logo chamber */}
              <div className="relative flex h-[160px] w-[160px] items-center justify-center rounded-full border border-[#d6bd94]/35 bg-[#17120f]/48 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-md sm:h-[190px] sm:w-[190px] lg:h-[225px] lg:w-[225px]">
                <div className="absolute inset-[10px] rounded-full border border-white/10" />

                <div className="absolute inset-[18px] rounded-full border border-[#c96b52]/15" />

                <Image
                  src="/images/china-planet-logo.png"
                  alt="ChinaPlanet Arabia"
                  width={250}
                  height={250}
                  className="relative z-10 h-auto w-[92px] object-contain sm:w-[112px] lg:w-[135px]"
                />
              </div>

              {/* Orbit label */}
              <div className="absolute bottom-[4%] flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-white/40">
                <span className="h-px w-7 bg-[#d6bd94]/45" />

                {t.orbit}

                <span className="h-px w-7 bg-[#d6bd94]/45" />
              </div>

              {/* Since label */}
              <span className="absolute right-[4%] top-[13%] text-[9px] uppercase tracking-[0.22em] text-white/30">
                {t.since}
              </span>
            </div>
          </div>

          {/* ===================================================
              BOTTOM BAR
             =================================================== */}
          <div
                className="mt-6 hidden items-center sm:flex justify-between border-t border-white/10 pt-5"
          >
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/30">
              CHINAPLANET ARABIA
            </span>

            <Link
              href={`/${language}/destinations`}
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
            >
              {t.more}

              <span className="transition-transform duration-500 group-hover:translate-x-1">
                {isArabic ? "←" : "→"}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================
          GRAIN
         ========================================================= */}
      <div
        className="pointer-events-none absolute inset-0 z-20 hidden opacity-[0.028] lg:block"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E\")",
        }}
      />
    </section>
  );
}
