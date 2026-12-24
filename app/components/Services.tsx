import Link from "next/link";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, GraduationCap, Plane, Ship } from "lucide-react";
import type { Language } from "../lib/i18n";
import { servicesContent } from "../lib/services-content";

const icons = { business: BriefcaseBusiness, travel: Plane, study: GraduationCap, trade: Ship };

const copy = {
  ar: { heading: "خدماتنا في الصين", intro: "أربعة مسارات واضحة للأفراد والشركات.", explore: "تفاصيل الخدمة", help: "اطلب خدمة", back: "الرئيسية" },
  en: { heading: "Our China services", intro: "Four clear pathways for individuals and businesses.", explore: "Service details", help: "Request a service", back: "Home" },
  zh: { heading: "我们的中国服务", intro: "为个人和企业提供四个清晰的服务方向。", explore: "服务详情", help: "提交需求", back: "首页" },
};

export default function Services({ language = "ar", standalone = false }: { language?: Language; standalone?: boolean }) {
  const t = copy[language];
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight;
  const Heading = standalone ? "h1" : "h2";

  return (
    <section id="services" dir={language === "ar" ? "rtl" : "ltr"} className="scroll-mt-20 bg-[var(--cp-ivory)] py-10 text-[var(--cp-brown)] sm:py-14">
      <div className="cp-container">
        {standalone && (
          <Link href={`/${language}`} className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--cp-muted)] hover:text-[var(--cp-red)]">
            {t.back}
          </Link>
        )}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Heading className="text-3xl font-semibold leading-tight sm:text-4xl">{t.heading}</Heading>
            <p className="mt-2 text-sm leading-6 text-[var(--cp-muted)] sm:text-base">{t.intro}</p>
          </div>
          {standalone && <Link href={`/${language}#contact`} className="inline-flex items-center gap-2 font-semibold text-[var(--cp-red-dark)]">{t.help}<Arrow size={16} /></Link>}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {servicesContent.map((service) => {
            const Icon = icons[service.slug];
            return (
              <Link key={service.slug} href={`/${language}/services/${service.slug}`} className="group flex min-w-0 flex-col rounded-2xl border border-[var(--cp-line)] bg-[var(--cp-white)] p-4 transition-colors hover:border-[var(--cp-red)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-red)] sm:p-6">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--cp-ivory)] text-[var(--cp-red-dark)] sm:h-12 sm:w-12"><Icon size={21} strokeWidth={1.7} /></span>
                <h3 className="text-lg font-semibold leading-snug sm:text-xl">{service.title[language]}</h3>
                <p className="mb-4 mt-2 text-xs leading-6 text-[var(--cp-muted)] sm:text-sm">{service.description[language]}</p>
                <span className="mt-auto inline-flex items-center justify-between gap-1 text-xs font-semibold text-[var(--cp-red-dark)] sm:text-sm">{t.explore}<Arrow className="shrink-0" size={17} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
