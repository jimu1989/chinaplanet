export const trackingStatuses = ["new", "contacted", "completed", "cancelled"] as const;
export type TrackingStatus = (typeof trackingStatuses)[number];
export type TrackingLanguage = "ar" | "en" | "zh";
export type TrackingReceipt = { reference: string; url: string };
export type TrackedRequest = { reference: string; status: TrackingStatus; receivedAt: string };

export function trackingLanguage(value: unknown): TrackingLanguage {
  return value === "en" || value === "zh" ? value : "ar";
}

export function isTrackingStatus(value: unknown): value is TrackingStatus {
  return typeof value === "string" && trackingStatuses.some((status) => status === value);
}

// No ambiguous international number conversion. Saudi mobile local format is the only local format accepted.
export function whatsAppNumber(value: string | null | undefined): string | null {
  if (!value) return null;
  const clean = value.trim().replace(/[\s().-]/g, "");
  if (/^05\d{8}$/.test(clean)) return "966" + clean.slice(1);
  if (/^9665\d{8}$/.test(clean)) return clean;
  const international = clean.startsWith("+") ? clean.slice(1) : clean.startsWith("00") ? clean.slice(2) : "";
  return /^[1-9]\d{7,14}$/.test(international) ? international : null;
}

export function customerWhatsAppText(receipt: TrackingReceipt, language: TrackingLanguage) {
  const prefix = {
    ar: "السلام عليكم، أرسلت طلب خدمة عبر موقع ChinaPlanet Arabia وأرغب في متابعته.",
    en: "Hello, I submitted a service request on ChinaPlanet Arabia and would like to follow up.",
    zh: "您好，我已在 ChinaPlanet Arabia 网站提交服务需求，希望跟进。",
  }[language];
  return `${prefix}\n${receipt.reference}\n${receipt.url}`;
}

export const trackingStatusLabels: Record<TrackingLanguage, Record<TrackingStatus, string>> = {
  ar: { new: "تم استلام الطلب", contacted: "تم التواصل مع العميل", completed: "مكتمل", cancelled: "ملغي" },
  en: { new: "Request received", contacted: "Contacted", completed: "Completed", cancelled: "Cancelled" },
  zh: { new: "已收到需求", contacted: "已联系客户", completed: "已完成", cancelled: "已取消" },
};

export function teamWhatsAppText(receipt: TrackingReceipt, status: TrackingStatus, language: TrackingLanguage) {
  const statusText = trackingStatusLabels[language][status];
  return {
    ar: `السلام عليكم، تحديث من ChinaPlanet Arabia بخصوص طلبك ${receipt.reference}:\nالحالة الحالية: ${statusText}.\nرابط متابعة الطلب: ${receipt.url}`,
    en: `Hello, an update from ChinaPlanet Arabia about your request ${receipt.reference}:\nCurrent status: ${statusText}.\nTrack your request: ${receipt.url}`,
    zh: `您好，这是 ChinaPlanet Arabia 关于您的需求 ${receipt.reference} 的更新：\n当前状态：${statusText}。\n查询链接：${receipt.url}`,
  }[language];
}
