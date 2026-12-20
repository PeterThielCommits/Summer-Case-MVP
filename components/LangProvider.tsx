"use client";
import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/data";
import { DICTS, I18n } from "@/lib/i18n";

const KEY = "fla26-lang";

/** RU by default (the league's own language); the choice persists and also follows ?lang=en links. */
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ru");
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("lang");
    let saved = q;
    if (saved !== "en" && saved !== "ru") try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    if (saved === "en" || saved === "ru") setLang(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const value = useMemo(() => ({
    lang, t: DICTS[lang],
    setLang: (l: Lang) => { setLang(l); try { localStorage.setItem(KEY, l); } catch {} },
  }), [lang]);
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}
