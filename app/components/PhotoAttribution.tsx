import type { Language } from "../lib/i18n";
import type { PhotoCredit } from "../lib/destinations";

export default function PhotoAttribution({credit, language}: {credit: PhotoCredit; language: Language}) {
  if (!credit) return null;
  return (
    <p dir="ltr" className="px-1 py-2 text-[11px] leading-5 text-[#665c54]">
      {({ar: "الصورة", en: "Photo", zh: "图片"})[language]}: <a className="underline underline-offset-2" href={credit.source} target="_blank" rel="noopener noreferrer">{credit.author}</a> · <a className="underline underline-offset-2" href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>
    </p>
  );
}
