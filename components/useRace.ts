"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EVENT, FEED_CITIES, NOMINEES, type Text } from "@/lib/data";
import { deadline } from "@/lib/deadline";
import { receiptSerial, standings, weightedPick, type Counts } from "@/lib/race";

export type Ballot = { id: string; at: number; serial: string };
export type FeedItem = { key: number; id: string; city: Text; at: number; mine?: boolean };

const STORAGE_KEY = "fla26-pc-ballot";
const RISING_WINDOW = 60_000;
const BASE: Counts = Object.fromEntries(NOMINEES.map((n) => [n.id, n.votes]));
const START_RANK = Object.fromEntries(standings(NOMINEES, (n) => n.votes).map((s) => [s.id, s.rank]));

export function useNow(intervalMs = 1000) {
  // null until mounted so server and first client render agree.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

export function useRace() {
  const [counts, setCounts] = useState<Counts>(BASE);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [ballot, setBallot] = useState<Ballot | null>(null);
  const [live, setLive] = useState(true);
  const log = useRef<{ id: string; at: number }[]>([]);
  const seq = useRef(0);
  const now = useNow();
  const [forceClosed, setForceClosed] = useState(false);
  useEffect(() => setForceClosed(new URLSearchParams(location.search).get("state") === "closed"), []);
  const window_ = now === null ? { at: EVENT.date, demo: false, closed: false } : deadline(now, EVENT.date, forceClosed);
  const closed = window_.closed;

  const record = useCallback((id: string, city: Text, mine = false) => {
    const at = Date.now();
    log.current.push({ id, at });
    setCounts((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    setFeed((f) => [{ key: ++seq.current, id, city, at, mine }, ...f].slice(0, 24));
  }, []);

  // Seed the feed with the last few simulated ballots (already inside the base counts) so it is never empty on arrival.
  useEffect(() => {
    const now = Date.now();
    setFeed(Array.from({ length: 6 }, (_, i) => ({
      key: ++seq.current,
      id: NOMINEES[weightedPick(NOMINEES.map((n) => n.heat), Math.random())].id,
      city: FEED_CITIES[(i * 5 + 3) % FEED_CITIES.length],
      at: now - (i + 1) * 9000,
    })));
  }, []);

  // Restore this visitor's ballot. Demo mode: one vote per browser, kept in localStorage.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Ballot | null;
      if (saved && NOMINEES.some((n) => n.id === saved.id)) {
        setBallot(saved);
        setCounts((c) => ({ ...c, [saved.id]: BASE[saved.id] + 1 })); // idempotent under StrictMode's double effect
      }
    } catch {
      try { localStorage.removeItem(STORAGE_KEY); } catch { /* storage blocked */ }
    }
  }, []);

  // Simulated votes from the rest of the public, paused in background tabs and after close.
  useEffect(() => {
    if (!live || closed) return;
    let timer: ReturnType<typeof setTimeout>;
    const weights = NOMINEES.map((n) => n.heat);
    const step = () => {
      if (!document.hidden) {
        const i = weightedPick(weights, Math.random());
        record(NOMINEES[i].id, FEED_CITIES[Math.floor(Math.random() * FEED_CITIES.length)]);
      }
      timer = setTimeout(step, 650 + Math.random() * 1500);
    };
    timer = setTimeout(step, 1200);
    return () => clearTimeout(timer);
  }, [live, closed, record]);

  const vote = useCallback((id: string) => {
    if (ballot || closed) return null;
    const at = Date.now();
    const next = { id, at, serial: receiptSerial(NOMINEES.findIndex((n) => n.id === id), at) };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* blocked or full: the vote still counts this session */ }
    setBallot(next);
    record(id, { ru: "", en: "" }, true);
    return next;
  }, [ballot, closed, record]);

  const withdraw = useCallback(() => {
    if (!ballot || closed) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* storage blocked */ }
    setCounts((c) => ({ ...c, [ballot.id]: c[ballot.id] - 1 }));
    setFeed((f) => f.filter((x) => !x.mine));
    setBallot(null);
  }, [ballot, closed]);

  const rising = useMemo<Counts>(() => {
    const out: Counts = {};
    const from = (now ?? 0) - RISING_WINDOW;
    log.current = log.current.filter((e) => e.at >= from);
    for (const e of log.current) out[e.id] = (out[e.id] ?? 0) + 1;
    return out;
    // counts changes with every vote and now every second: both refresh the window.
  }, [counts, now]); // eslint-disable-line react-hooks/exhaustive-deps

  const board = useMemo(() => standings(NOMINEES, (n) => counts[n.id]), [counts]);
  const total = useMemo(() => Object.values(counts).reduce((a, b) => a + b, 0), [counts]);

  return { counts, feed, ballot, vote, withdraw, rising, board, total, now, closed, closesAt: window_.at, demoWindow: window_.demo, live, setLive, startRank: START_RANK };
}

export type Race = ReturnType<typeof useRace>;
