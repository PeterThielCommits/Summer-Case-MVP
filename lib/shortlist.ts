"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { NOMINEES } from "./data";

const KEY = "fla26-shortlist";

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && NOMINEES.some((n) => n.id === x)) : [];
  } catch {
    return [];
  }
}

/** Shortlisted nominee ids, kept in localStorage and synced across tabs. Empty until mounted so SSR matches. */
export function useShortlist() {
  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    setList(read());
    const onStorage = (e: StorageEvent) => { if (e.key === KEY || e.key === null) setList(read()); };
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, []);

  const save = useCallback((next: string[]) => {
    setList(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode / quota: keep in memory */ }
  }, []);

  const ids = useMemo(() => new Set(list), [list]);
  const has = useCallback((id: string) => ids.has(id), [ids]);
  const toggle = useCallback((id: string) => save(ids.has(id) ? list.filter((x) => x !== id) : [...list, id]), [ids, list, save]);
  const clear = useCallback(() => save([]), [save]);

  return { ids, has, toggle, clear };
}
