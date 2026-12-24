"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, CircleHelp, Clock3, RefreshCw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { isTrackingStatus, trackingStatusLabels, type TrackedRequest, type TrackingLanguage, type TrackingStatus } from "../lib/request-tracking";

const copy = {
  ar: {
    title: "متابعة طلبك", reference: "رقم الطلب", receivedAt: "تاريخ الاستلام (بتوقيت السعودية)", status: "الحالة الحالية",
    loading: "جارٍ تحميل حالة طلبك…", notFound: "رابط المتابعة غير صالح أو انتهت صلاحيته. تواصل معنا للحصول على رابط جديد.",
    unavailable: "تعذر عرض حالة الطلب الآن. حاول مرة أخرى بعد قليل.",
    refresh: "تحديث الحالة", home: "العودة إلى الموقع", private: "هذا الرابط خاص بطلبك. احتفظ به ولا تشاركه مع الآخرين.",
    next: "مراحل الطلب", note: "هذه مراحل المتابعة المتوقعة، وليست سجلًا زمنيًا للتحديثات السابقة.",
    details: { new: "وصلنا طلبك، وهو بانتظار المراجعة والتواصل من فريقنا.", contacted: "سجّل فريقنا التواصل معك بخصوص الطلب.", completed: "تم تسجيل الطلب كمكتمل.", cancelled: "تم تسجيل إلغاء الطلب." },
  },
  en: {
    title: "Track your request", reference: "Request reference", receivedAt: "Received (Saudi Arabia time)", status: "Current status",
    loading: "Loading your request status…", notFound: "This tracking link is invalid or has expired. Contact us for a new link.",
    unavailable: "We couldn't retrieve your request status. Please try again shortly.",
    refresh: "Refresh status", home: "Back to website", private: "This link is private to your request. Save it and do not share it with others.",
    next: "Request steps", note: "These are the expected workflow steps, not a dated history of past updates.",
    details: { new: "We received your request; it is awaiting review and contact from our team.", contacted: "Our team has recorded contact with you about the request.", completed: "The request is marked as completed.", cancelled: "The request is marked as cancelled." },
  },
  zh: {
    title: "查询您的需求", reference: "需求编号", receivedAt: "接收日期（沙特时间）", status: "当前状态",
    loading: "正在查询您的需求状态…", notFound: "查询链接无效或已过期，请联系我们获取新链接。",
    unavailable: "暂时无法查询需求状态，请稍后重试。",
    refresh: "刷新状态", home: "返回网站", private: "此链接仅供您查询需求，请妥善保存，请勿与他人分享。",
    next: "需求处理步骤", note: "以上为预计处理步骤，并非过往状态的时间记录。",
    details: { new: "我们已收到您的需求，正在等待团队审核与联系。", contacted: "团队已记录与您联系的状态。", completed: "需求已标记为完成。", cancelled: "需求已标记为取消。" },
  },
} as const;

export default function TrackClient({ language }: { language: TrackingLanguage }) {
  const t = copy[language];
  const labels = trackingStatusLabels[language];
  const [result, setResult] = useState<TrackedRequest | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "notFound" | "unavailable">("loading");
  const activeRequest = useRef<AbortController | null>(null);
  const refresh = useCallback(async () => {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    const signal = controller.signal;
    const token = window.location.hash.slice(1);
    if (!token || token.length > 512) { setState("notFound"); setResult(null); return; }
    setState("loading");
    try {
      const response = await fetch("/api/request-status", {
        method: "POST", cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal,
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }),
      });
      if (signal?.aborted) return;
      if (response.status === 404) { setResult(null); setState("notFound"); return; }
      if (!response.ok) throw new Error("unavailable");
      const body = await response.json() as Partial<TrackedRequest>;
      if (signal?.aborted) return;
      if (!isTrackingStatus(body.status) || typeof body.reference !== "string" || typeof body.receivedAt !== "string" || !Number.isFinite(new Date(body.receivedAt).getTime())) throw new Error("unavailable");
      setResult({ status: body.status, reference: body.reference, receivedAt: body.receivedAt });
      setState("ready");
    } catch {
      if (!signal?.aborted) { setResult(null); setState("unavailable"); }
    }
  }, []);
  useEffect(() => {
    const initialFetch = window.setTimeout(() => { void refresh(); }, 0);
    // Hash changes occur locally without sending the private token in the URL.
    const hashChanged = () => { void refresh(); };
    window.addEventListener("hashchange", hashChanged);
    return () => { window.clearTimeout(initialFetch); activeRequest.current?.abort(); window.removeEventListener("hashchange", hashChanged); };
  }, [refresh]);

  const steps: TrackingStatus[] = result?.status === "cancelled" ? ["new", "cancelled"] : ["new", "contacted", "completed"];
  return (
    <main dir={language === "ar" ? "rtl" : "ltr"} lang={language} className="min-h-screen bg-[#f7f4ee] px-4 py-10 text-[#171717] sm:py-16">
      <section className="mx-auto max-w-xl rounded-[30px] border border-[#e4ddd5] bg-white p-6 shadow-[0_20px_70px_rgba(40,30,20,0.06)] sm:p-10">
        <Image src="/images/china-planet-logo.png" alt="ChinaPlanet Arabia" width={160} height={64} className="mx-auto mb-8 h-auto w-36 object-contain" />
        <p className="text-center text-xs font-bold tracking-wide text-[#c94a3d]">ChinaPlanet Arabia</p>
        <h1 className="mt-2 text-center text-3xl font-bold leading-normal">{t.title}</h1>
        <div className="mt-7" aria-live="polite">
          {state === "loading" && <p className="rounded-2xl bg-[#f8f6f2] p-5 text-center text-sm text-[#756c64]">{t.loading}</p>}
          {(state === "notFound" || state === "unavailable") && (
            <p className="flex items-start gap-3 rounded-2xl bg-[#f8f6f2] p-5 text-sm leading-7 text-[#756c64]"><CircleHelp className="mt-1 shrink-0" size={20} />{t[state]}</p>
          )}
          {state === "ready" && result && (
            <>
              <div className="rounded-2xl bg-[#f8f6f2] p-5">
                <p className="text-xs font-semibold text-[#756c64]">{t.reference}</p>
                <p dir="ltr" className="mt-1 break-all text-start font-mono text-lg font-bold">{result.reference}</p>
                <p className="mt-4 text-xs text-[#756c64]">{t.receivedAt}</p>
                <p className="mt-1 text-sm">{new Intl.DateTimeFormat(language === "ar" ? "ar-SA" : language, { dateStyle: "medium", calendar: "gregory", timeZone: "Asia/Riyadh" }).format(new Date(result.receivedAt))}</p>
              </div>
              <div className="mt-4 rounded-2xl border border-[#e4ddd5] p-5">
                <p className="text-xs font-semibold text-[#756c64]">{t.status}</p>
                <p className="mt-1 text-xl font-bold text-[#a9362b]">{labels[result.status]}</p>
                <p className="mt-2 text-sm leading-7 text-[#756c64]">{t.details[result.status]}</p>
              </div>
              <h2 className="mb-3 mt-7 text-base font-bold">{t.next}</h2>
              <ol className="space-y-2">
                {steps.map((step) => {
                  const current = result.status === step;
                  const received = step === "new";
                  const Icon = step === "cancelled" ? X : received || current ? Check : Clock3;
                  return <li key={step} aria-current={current ? "step" : undefined} className={`flex items-center gap-3 rounded-2xl p-3 text-sm ${current ? "border border-[#c94a3d] bg-[#fff5ef] font-bold" : "bg-[#f8f6f2] text-[#756c64]"}`}>
                    <Icon size={18} className={current || received ? "text-[#a9362b]" : "text-[#8a8179]"} />{labels[step]}
                  </li>;
                })}
              </ol>
              <p className="mt-3 text-xs leading-6 text-[#756c64]">{t.note}</p>
            </>
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" disabled={state === "loading"} onClick={() => void refresh()} className="inline-flex items-center gap-2 rounded-full bg-[#40372f] px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"><RefreshCw size={16} />{t.refresh}</button>
          <Link href={`/${language}`} className="rounded-full border border-[#e4ddd5] px-5 py-3 text-sm font-semibold text-[#40372f]">{t.home}</Link>
        </div>
        <p className="mt-5 text-xs leading-6 text-[#756c64]">{t.private}</p>
      </section>
    </main>
  );
}
