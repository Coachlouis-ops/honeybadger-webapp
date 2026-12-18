"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

export function LocaleHtml() {
  const locale = useLocale();
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.setAttribute("translate", "no");
    let meta = document.querySelector('meta[name="google"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "google");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "notranslate");
  }, [locale]);
  return null;
}
