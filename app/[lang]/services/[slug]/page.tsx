import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { isLanguage, languages, type Language } from "../../../lib/i18n";
import { pageMetadata } from "../../../lib/seo";
import { getService, servicesContent } from "../../../lib/services-content";
import { destinationCredits } from "../../../lib/destinations";
import PhotoAttribution from "../../../components/PhotoAttribution";
import Footer from "../../../components/Footer";

const copy = {
  ar: {
    home: "الرئيسية", services: "الخدمات", options: "خيارات الخدمة",
    process: "خطوات الطلب", steps: ["أرسل التفاصيل", "نراجع المتطلبات ونوضح النطاق والتكلفة", "نتفق على الخطوات ونبدأ المتابعة"],
    cta: "اطلب هذه الخدمة", guides: "أدلة ومعلومات", read: "اقرأ الدليل", cities: "تصفح دليل المدن الصينية",
    note: "تُحدد التكاليف والتوافر بعد مراجعة تفاصيل الطلب."
  },
  en: {
    home: "Home", services: "Services", options: "Service options",
    process: "How to request", steps: ["Share your details", "We review requirements and clarify scope and cost", "Agree on next steps and begin follow-up"],
    cta: "Request this service", guides: "Guides and information", read: "Read guide", cities: "Browse the China city guide",
    note: "Costs and availability depend on review of your request."
  },
  zh: {
    home: "首页", services: "服务", options: "服务选项",
    process: "申请流程", steps: ["提交需求详情", "核对要求并明确范围和费用", "确认下一步并开始跟进"],
    cta: "申请这项服务", guides: "指南与信息", read: "阅读指南", cities: "浏览中国城市指南",
    note: "费用与可用性将在审核需求详情后确定。"
  },
};

function photoCredit(image: string) {
  return destinationCredits[image.split("/").pop()?.replace(/\.jpg$/, "") ?? ""];
}

export function generateStaticParams() {
  return Object.keys(languages).flatMap((lang) =>
    servicesContent.map((service) => ({ lang, slug: service.slug })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Language; slug: string }> }) {
  const { lang, slug } = await params;
  const service = getService(slug);
  if (!isLanguage(lang) || !service) notFound();
  return pageMetadata(lang, `/services/${slug}`, service.title[lang], service.description[lang]);
}

export default async function ServicePage({ params }: { params: Promise<{ lang: Language; slug: string }> }) {
  const { lang, slug } = await params;
  const service = getService(slug);
  if (!isLanguage(lang) || !service) notFound();

  const t = copy[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
  return (
    <>
      <main dir={lang === "ar" ? "rtl" : "ltr"} className="bg-[var(--cp-ivory)] pt-[76px] text-[var(--cp-brown)]">
        <div className="cp-container pb-12 pt-5 sm:pb-16">
          <nav aria-label={t.services} className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[var(--cp-muted)] sm:text-sm">
            <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 font-semibold hover:text-[var(--cp-red-dark)]"><BackArrow size={15}/>{t.services}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title[lang]}</span>
          </nav>

          <section className="grid gap-5 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div>
              <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">{service.title[lang]}</h1>
              <p className="mt-3 max-w-xl text-base leading-7 text-[var(--cp-muted)]">{service.description[lang]}</p>
              <Link href={`/${lang}#contact`} className="mt-5 inline-flex items-center gap-3 rounded-xl bg-[var(--cp-red-dark)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--cp-brown)]">{t.cta}<Arrow size={17}/></Link>
            </div>
            <div>
              <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-[var(--cp-brown)]">
                <Image src={service.heroImage} alt="" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <PhotoAttribution credit={photoCredit(service.heroImage)} language={lang} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="mb-4 text-2xl font-semibold">{t.options}</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {service.options[lang].map((option) => (
                <div key={option.title} className="rounded-2xl border border-[var(--cp-line)] bg-[var(--cp-white)] p-4 sm:p-5">
                  <CheckCircle2 aria-hidden="true" size={21} className="mb-3 text-[var(--cp-red-dark)]" />
                  <h3 className="text-lg font-semibold leading-snug">{option.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--cp-muted)]">{option.description}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="mt-8 rounded-2xl bg-[var(--cp-white)] p-5 sm:p-6">
            <h2 className="text-xl font-semibold">{t.process}</h2>
            <ol className="mt-4 grid gap-4 sm:grid-cols-3">
              {t.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm font-medium leading-6">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--cp-ivory)] font-semibold text-[var(--cp-red-dark)]">{index + 1}</span><span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs leading-6 text-[var(--cp-muted)]">{t.note}</p>
          </section>

          <section className="mt-9">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">{t.guides}</h2>
              <Link href={`/${lang}/destinations`} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--cp-red-dark)] hover:underline">{t.cities}<Arrow size={15}/></Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {service.articles.map((article) => (
                <article key={article.slug} className="overflow-hidden rounded-2xl border border-[var(--cp-line)] bg-[var(--cp-white)]">
                  <Link href={`/${lang}/services/${service.slug}/${article.slug}`} className="group block">
                    <div className="relative aspect-[16/7] overflow-hidden bg-[var(--cp-brown)]">
                      <Image src={article.image} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform motion-safe:group-hover:scale-105"/>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="text-lg font-semibold leading-snug group-hover:text-[var(--cp-red-dark)]">{article.title[lang]}</h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--cp-muted)]">{article.excerpt[lang]}</p>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--cp-red-dark)]">{t.read}<Arrow size={16}/></span>
                    </div>
                  </Link>
                  <div className="px-4"><PhotoAttribution credit={photoCredit(article.image)} language={lang}/></div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer language={lang}/>
    </>
  );
}
