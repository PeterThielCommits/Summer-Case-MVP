import type { Category, Lang, Nominee } from "./data";

export type Counts = Record<string, number>;
export type SortKey = "votes" | "rising" | "name";

export type Standing = {
  id: string;
  rank: number;
  votes: number;
  share: number; // 0..1 of all votes counted
  gapAbove: number; // votes needed to pass the next nominee up, 0 for the leader
};

/** Ranks nominees by a score; ties keep data order so the board never flickers. */
export function standings(nominees: Nominee[], score: (n: Nominee) => number): Standing[] {
  const total = nominees.reduce((s, n) => s + score(n), 0) || 1;
  const sorted = nominees
    .map((n, i) => ({ n, i, v: score(n) }))
    .sort((a, b) => b.v - a.v || a.i - b.i);
  return sorted.map(({ n, v }, idx) => ({
    id: n.id,
    rank: idx + 1,
    votes: v,
    share: v / total,
    gapAbove: idx === 0 ? 0 : sorted[idx - 1].v - v + 1,
  }));
}

/** Votes expected at close: current count plus the modeled hourly pace for the hours left. */
export function projected(votes: number, pacePerHour: number, msLeft: number): number {
  return Math.round(votes + pacePerHour * Math.max(0, msLeft) / 3_600_000);
}

const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

/** Accent- and case-insensitive search over both languages of name, city and tagline, plus company and category. */
export function matches(n: Nominee, query: string): boolean {
  const q = fold(query);
  if (!q) return true;
  const hay = fold([n.name.ru, n.name.en, n.company, n.tagline.ru, n.tagline.en, n.city.ru, n.city.en, n.category].join(" "));
  return q.split(/\s+/).every((word) => hay.includes(word));
}

export function filterNominees(
  nominees: Nominee[],
  { query, category, sort, counts, rising, lang = "en", only }: { query: string; category: Category | "All"; sort: SortKey; counts: Counts; rising: Counts; lang?: Lang; only?: Set<string> },
): Nominee[] {
  const list = nominees.filter((n) => (category === "All" || n.category === category) && (!only || only.has(n.id)) && matches(n, query));
  const by: Record<SortKey, (a: Nominee, b: Nominee) => number> = {
    votes: (a, b) => (counts[b.id] ?? 0) - (counts[a.id] ?? 0),
    rising: (a, b) => (rising[b.id] ?? 0) - (rising[a.id] ?? 0) || (counts[b.id] ?? 0) - (counts[a.id] ?? 0),
    name: (a, b) => a.name[lang].localeCompare(b.name[lang], lang),
  };
  return [...list].sort(by[sort]);
}

export function splitTime(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
}

/** Picks an index with probability proportional to its weight; r is in [0, 1). */
export function weightedPick(weights: number[], r: number): number {
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i] / total;
    if (r < acc) return i;
  }
  return weights.length - 1;
}

/** Receipt serial for a demo vote, e.g. "FLA26-0007-4K9Q". Stable for the same nominee and time. */
export function receiptSerial(nomineeIndex: number, castAt: number): string {
  const tail = (castAt % 1_679_616).toString(36).toUpperCase().padStart(4, "0");
  return `FLA26-${String(nomineeIndex + 1).padStart(4, "0")}-${tail}`;
}

/** Thin-space grouped numbers, the same in both languages so columns stay aligned. */
export const fmt = (n: number) => n.toLocaleString("en-US").replace(/,/g, "\u202f");
