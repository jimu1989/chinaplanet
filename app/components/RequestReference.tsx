"use client";

import { useState } from "react";
import type { TrackingReceipt } from "../lib/request-tracking";

export default function RequestReference({ tracking }: { tracking?: TrackingReceipt | null }) {
  const [message, setMessage] = useState("");
  if (!tracking) return <p className="mt-2 text-xs text-[#756c64]">رقم المتابعة غير متاح حاليًا</p>;

  const { reference, url } = tracking;
  async function copy(value: string, success: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(success);
    } catch {
      setMessage("تعذر النسخ التلقائي. يمكنك تحديد النص ونسخه يدويًا.");
    }
  }

  return (
    <div className="mt-2 space-y-2">
      <p dir="ltr" className="select-all break-all text-start font-mono text-sm font-bold text-[#171717]">
        {reference}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => copy(reference, "تم نسخ رقم الطلب")} className="rounded-full border border-[#e4ddd5] px-3 py-1.5 text-xs font-semibold text-[#40372f] hover:bg-white">
          نسخ الرقم
        </button>
        {url.startsWith("https://chinaplanet-arabia.vercel.app/track?") && (
          <>
            <button type="button" onClick={() => copy(url, "تم نسخ رابط المتابعة")} className="rounded-full border border-[#e4ddd5] px-3 py-1.5 text-xs font-semibold text-[#40372f] hover:bg-white">
              نسخ رابط المتابعة
            </button>
            <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#e4ddd5] px-3 py-1.5 text-xs font-semibold text-[#40372f] hover:bg-white">
              فتح المتابعة
            </a>
          </>
        )}
      </div>
      {message && <p role="status" className="text-xs text-[#756c64]">{message}</p>}
    </div>
  );
}
