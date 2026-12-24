import Link from "next/link";
import { pageMetadata } from "../../lib/seo";
import { isLanguage, languages, type Language } from "../../lib/i18n";
import { notFound } from "next/navigation";
import DestinationExplorer from "../../components/DestinationExplorer";
import Footer from "../../components/Footer";

const copy = {
  ar: { title: "دليل المدن الصينية", intro: "اختر مدينة للسياحة أو الدراسة أو التجارة، وتعرف على أبرز الأماكن والفرص.", contact: "اطلب استشارة عن وجهتك", cta: "تواصل معنا" },
  en: { title: "China city guide", intro: "Find a city for tourism, education or business, and explore its highlights and opportunities.", contact: "Request guidance on your destination", cta: "Contact us" },
  zh: { title: "中国城市指南", intro: "按旅游、留学或商务选择城市，了解主要景点和机会。", contact: "申请目的地咨询", cta: "联系我们" },
};

export function generateStaticParams() {
  return Object.keys(languages).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Language }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = copy[lang];
  return pageMetadata(lang, "/destinations", t.title, t.intro);
}

export default async function DestinationsPage({ params }: { params: Promise<{ lang: Language }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = copy[lang];

  return (
    <>
      <main className="bg-[var(--cp-ivory)] pt-[76px] text-[var(--cp-brown)]" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="cp-container py-6 sm:py-10">
          <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mb-5 mt-3 text-sm leading-7 text-[var(--cp-muted)] sm:text-base">{t.intro}</p>
          <DestinationExplorer language={lang} />
          <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--cp-white)] p-5 sm:p-7">
            <h2 className="text-lg font-semibold">{t.contact}</h2>
            <Link href={`/${lang}#contact`} className="inline-flex rounded-xl bg-[var(--cp-red-dark)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--cp-brown)]">{t.cta}</Link>
          </section>
        </div>
      </main>
      <Footer language={lang}/>
    </>
  );
}
