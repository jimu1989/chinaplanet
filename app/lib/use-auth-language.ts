"use client";

import { useSyncExternalStore } from "react";
import { isLanguage, type Language } from "./i18n";

function subscribe(change: () => void) {
  window.addEventListener("popstate", change);
  return () => window.removeEventListener("popstate", change);
}
function browserLanguage(): Language {
  const query = new URLSearchParams(window.location.search).get("lang");
  if (query && isLanguage(query)) return query;
  const cookie = document.cookie.split("; ").find((entry) => entry.startsWith("china-planet-language="))?.split("=")[1];
  return cookie && isLanguage(cookie) ? cookie : "ar";
}
export function useAuthLanguage(): Language {
  return useSyncExternalStore(subscribe, browserLanguage, () => "ar");
}
