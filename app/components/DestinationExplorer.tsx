"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Language } from "../lib/i18n";
import { categoryLabels, destinations, destinationCredits, type DestinationCategory } from "../lib/destinations";
import PhotoAttribution from "./PhotoAttribution";

const strings = {
  ar: { all: "كل المدن", search: "ابحث عن مدينة", empty: "لم نجد مدينة مطابقة. جرّب اسمًا آخر أو اختر كل المدن.", view: "اكتشف المدينة", count: "المدن المتاحة", clear: "مسح البحث" },
  en: { all: "All cities", search: "Search for a city", empty: "No matching cities. Try another name or select all cities.", view: "Discover city", count: "Available cities", clear: "Clear search" },
  zh: { all: "全部城市", search: "搜索城市", empty: "没有匹配的城市。请试试其他名称或选择全部城市。", view: "探索城市", count: "可选城市", clear: "清除搜索" },
};
const aliases: Record<string, string> = {
  beijing: "بكين بيجين", shanghai: "شنغهاي شنقهاي", guangzhou: "غوانجو قوانجو غوانغتشو جوانجو كانتون Canton", shenzhen: "شنجن شنزن شنجن شينزن شنتشن", chengdu: "تشنغدو تشنقدو تشنغ تو", yiwu: "ايوو ييوو إي وو", hangzhou: "هانغزو هانغتشو هانجو", xian: "شيان سيان Xi’an Xian", chongqing: "تشونج تشينغ تشونغكينغ", nanjing: "نانجنج نانكنغ", suzhou: "سوجو سوزهو", wuhan: "ووهان يوهان", qingdao: "تشينغداو تشينداو", xiamen: "شيامن شيامين اموي Amoy", harbin: "هاربن", guilin: "غويلين غيلين قويلين", tianjin: "تيانجن تيانجين"
};
const normalize = (str: string) => str.toLowerCase().normalize("NFD").replace(/[\u064b-\u065f\u0670\u0300-\u036f]/g,"").replace(/[أإآ]/g,"ا").replace(/['’\s-]/g,"");

export default function DestinationExplorer({language}: {language: Language}) {
  const [category, setCategory] = useState<DestinationCategory | "all">("all");
  const [query, setQuery] = useState("");
  const t = strings[language];
  const visible = destinations.filter(city => (category === "all" || city.categories.includes(category)) && [city.slug, ...Object.values(city.title), aliases[city.slug] ?? ""].some(name => normalize(name).includes(normalize(query))));
  const categories = ["all", "tourism", "study", "trade"] as const;

  return (
    <>
      <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-[#e0d7ce] bg-white/75 p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex flex-wrap gap-2" aria-label={t.count}>
          {categories.map(item => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#c94a3d] ${category === item ? "border-[#a83e32] bg-[#a83e32] text-white" : "border-[#ddd1c6] bg-white text-[#554d46] hover:border-[#a83e32]"}`}>
              {item === "all" ? t.all : categoryLabels[item][language]}
            </button>
          ))}
        </div>
        <div className="relative flex min-w-0 items-center md:max-w-[330px] md:flex-1">
          <input aria-label={t.search} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} className="w-full rounded-full border border-[#d8cfc5] bg-[#f8f6f2] px-4 py-3 text-sm text-[#40372f] placeholder:text-[#73695f] focus-visible:outline-2 focus-visible:outline-[#c94a3d]" />
        </div>
      </div>
      <p aria-live="polite" className="mb-5 text-sm font-medium text-[#665c54]">{t.count}: {visible.length}</p>
      {visible.length === 0 ? <p className="rounded-xl border border-[#e0d7ce] p-8 text-center text-[#665c54]">{t.empty}</p> : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(city => (
            <article key={city.slug} className="overflow-hidden rounded-xl border border-[#e0d7ce] bg-white">
              <Link href={`/${language}/destinations/${city.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-[#c94a3d]">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#e6ddd3]">
                  <Image src={city.image} alt={city.title[language]} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-1.5">
                    {city.categories.map(item => <span key={item} className="rounded-full bg-[#f4ece3] px-2.5 py-1 text-[11px] font-medium text-[#665247]">{categoryLabels[item][language]}</span>)}
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold text-[#40372f]">{city.title[language]}</h3>
                  <p className="mt-1 text-sm font-medium leading-6 text-[#a83e32]">{city.subtitle[language]}</p>
                  <p className="mt-3 text-sm leading-7 text-[#665c54]">{city.description[language]}</p>
                  <p className="mt-4 inline-flex items-center gap-3 text-sm font-semibold text-[#a83e32]">{t.view}<span aria-hidden="true">{language === "ar" ? "←" : "→"}</span></p>
                </div>
              </Link>
              <div className="border-t border-[#eee8e1] px-4"><PhotoAttribution credit={destinationCredits[city.slug]} language={language} /></div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
