"use client";
import { ArrowDown, Check, RotateCcw, Search, Share2, Star, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, EVENT, NOMINEES, type Category } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { filterNominees, fmt, type SortKey } from "@/lib/race";
import { renderShareCard, shareCard } from "@/lib/share";
import { useShortlist } from "@/lib/shortlist";
import { Compare } from "./Compare";
import { CountBoard } from "./CountBoard";
import { Countdown } from "./Countdown";
import { Lockup } from "./Logo";
import { NomineeCard } from "./NomineeCard";
import { NomineeSheet } from "./NomineeSheet";
import { Portrait } from "./Portrait";
import { useRace } from "./useRace";

// three.js stays out of the main bundle; the placeholder holds the layout while it loads.
const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false, loading: () => <div className="hero-scene-ph" aria-hidden="true" /> });

const byId = Object.fromEntries(NOMINEES.map((n) => [n.id, n]));
const HASH = /^#nominee=([a-z-]+)$/;

export function PeoplesChoice() {
  const { t, lang, setLang } = useI18n();
  const race = useRace();
  const shortlist = useShortlist();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<SortKey>("votes");
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [justVoted, setJustVoted] = useState<string | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const receiptTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Deep links: #nominee=<id> opens that card, so a shared link lands on the nominee.
  useEffect(() => {
    const sync = () => {
      const m = location.hash.match(HASH);
      setOpenId(m && byId[m[1]] ? m[1] : null);
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  // "/" jumps to search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key === "/" && !/input|textarea|select/i.test(el.tagName) && !el.isContentEditable && !document.querySelector("dialog[open]")) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const open = useCallback((id: string) => {
    history.replaceState(null, "", `#nominee=${id}`);
    setOpenId(id);
  }, []);
  const close = useCallback(() => {
    if (HASH.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    setOpenId(null);
  }, []);

  const standingOf = useMemo(() => Object.fromEntries(race.board.map((s) => [s.id, s])), [race.board]);
  const only = onlyStarred ? shortlist.ids : undefined;
  const list = useMemo(
    () => filterNominees(NOMINEES, { query, category, sort, counts: race.counts, rising: race.rising, lang, only }),
    // Re-sorting on every simulated vote would shuffle cards under the cursor; follow rank changes only.
    [query, category, sort, lang, only, sort === "name" ? null : race.board.map((s) => s.id).join()], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const voteState = (id: string) =>
    race.closed ? "closed" : race.ballot ? (race.ballot.id === id ? "mine" : "spent") : "open";

  const vote = (id: string) => {
    const b = race.vote(id);
    if (!b) return;
    setJustVoted(id);
    setReceiptOpen(true);
    setNotice(t.counted_(byId[id].name[lang], b.serial));
    setTimeout(() => setJustVoted(null), 1200);
    clearTimeout(receiptTimer.current);
    receiptTimer.current = setTimeout(() => { if (!document.querySelector(".receipt")?.contains(document.activeElement)) setReceiptOpen(false); }, 7000); // the masthead and the card keep the receipt after this
    navigator.vibrate?.([12, 40, 24]);
  };

  // Return focus to the nominee's vote button when the focused control disappears.
  const refocus = (sel: string) => setTimeout(() => (document.querySelector<HTMLElement>(sel) ?? document.getElementById("ballot-title"))?.focus(), 0);
  const withdraw = () => {
    const id = race.ballot?.id;
    race.withdraw(); setReceiptOpen(false); setNotice(t.withdrawn);
    if (id) refocus(`.card [data-vote="${id}"]`);
  };

  const share = async (id: string) => {
    const s = standingOf[id];
    setNotice(t.preparing);
    try {
      const blob = await renderShareCard(byId[id], lang, s.rank, s.votes, race.ballot?.id === id);
      const r = await shareCard(byId[id], blob, lang);
      setNotice(r === "downloaded" ? t.saved : r === "shared" ? t.sharedOk : "");
    } catch {
      setNotice("");
    }
  };

  const toggleCompare = (id: string) =>
    setCompareIds((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < 2 ? [...c, id] : [c[0], id]));

  const leaderVotes = race.board[0].votes;
  const top3 = race.board.slice(0, 3);
  const mine = race.ballot ? byId[race.ballot.id] : null;
  const clearFilters = () => { setQuery(""); setCategory("All"); setOnlyStarred(false); };

  return (
    <>
      <a className="skip" href="#ballot">{t.skip}</a>
      <header className="mast">
        <div className="mast-inner">
          <a className="mast-brand" href="#top" aria-label="Founders League Awards 2026 · People's Choice"><Lockup /></a>
          <nav className="mast-nav" aria-label="Sections">
            <a href="#ballot">{t.nav.ballot}</a>
            <a href="#count">{t.nav.count}</a>
            <a href="#rules">{t.nav.how}</a>
          </nav>
          <div className="mast-end">
            <span className="demo-tag">{t.demo}</span>
            {mine
              ? <button type="button" className="mast-vote" onClick={() => open(mine.id)}><Check size={16} className="mast-vote-check" aria-hidden="true" /><span className="mast-vote-label">{t.voted}<span className="mast-name">: {mine.name[lang]}</span></span><span className="mast-vote-short">{t.yourVote}</span></button>
              : <span className="mast-vote is-empty">{t.notCast}</span>}
            <button type="button" className="lang" onClick={() => setLang(lang === "ru" ? "en" : "ru")} lang={lang === "ru" ? "en" : "ru"}>{t.lang}<span className="sr-only"> · {t.langAria}</span></button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-scene"><HeroScene className="hero-canvas" /></div>
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title" className="hero-title">
                <span className="hero-pc">People&apos;s Choice</span>
                <span className="hero-awards"><em>Awards</em> 2026</span>
              </h1>
              <p className="hero-lead">{t.heroLead}</p>
              <Countdown now={race.now} at={race.closesAt} closed={race.closed} demo={race.demoWindow} />
              <div className="hero-actions">
                <a className="btn-primary" href="#ballot">{race.closed ? t.nav.ballot : t.cta}<ArrowDown size={18} aria-hidden="true" /></a>
                <a className="btn-line" href="#count">{t.ctaCount}</a>
              </div>
              <p className="hero-event"><span>{t.eventLine}</span><span>{t.prizePool} <strong>{fmt(EVENT.prizePool)} ₸</strong></span></p>
            </div>
          </div>
          <ol className="podium" aria-label={t.standingsNow}>
            {top3.map((s) => {
              const n = byId[s.id];
              return (
                <li key={s.id}>
                  <button type="button" onClick={() => open(s.id)} aria-label={t.rowAria(s.rank, n.name[lang], fmt(s.votes))}>
                    <span className="podium-rank" aria-hidden="true">{s.rank}</span>
                    <Portrait n={n} className="podium-face" eager />
                    <span className="podium-name" aria-hidden="true">{n.name[lang]}<small>{n.company}</small></span>
                    <span className="podium-votes" aria-hidden="true">{fmt(s.votes)}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="ballot" className="ballot" aria-labelledby="ballot-title">
          <div className="section-head">
            <h2 id="ballot-title" tabIndex={-1}>{t.ballotTitle}</h2>
            <p>{t.ballotNote}</p>
          </div>

          <div className="tools" role="search">
            <label className="search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">{t.searchLabel}</span>
              <input ref={searchRef} type="search" placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} aria-describedby="result-count" />
              {query
                ? <button type="button" className="search-clear" onClick={() => { setQuery(""); searchRef.current?.focus(); }} aria-label={t.clearSearch}><X size={16} aria-hidden="true" /></button>
                : <kbd aria-hidden="true">/</kbd>}
            </label>
            <div className="chips" role="group" aria-label={t.sort}>
              {(["All", ...CATEGORIES] as const).map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c === "All" ? t.all : t.cat[c]}</button>
              ))}
            </div>
          </div>
          <div className="results-bar">
            <p id="result-count" className="result-count" aria-live="polite">{t.results(list.length, NOMINEES.length)}</p>
            <button type="button" className="chip-star" aria-pressed={onlyStarred} onClick={() => setOnlyStarred((v) => !v)}>
              <Star size={15} aria-hidden="true" />{t.shortlistOnly}<span className="chip-count">{shortlist.ids.size}</span>
            </button>
            <label className="sort">
              <span>{t.sort}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                <option value="votes">{t.sortVotes}</option>
                <option value="rising">{t.sortRising}</option>
                <option value="name">{t.sortName}</option>
              </select>
            </label>
          </div>

          {list.length === 0 ? (
            <div className="empty">
              <p>{t.empty(query)}</p>
              <button type="button" className="btn-line" onClick={clearFilters}>{t.showAll}</button>
            </div>
          ) : (
            <div className="cards">
              {list.map((n) => (
                <NomineeCard
                  key={n.id}
                  n={n}
                  standing={standingOf[n.id]}
                  leaderVotes={leaderVotes}
                  rising={race.rising[n.id] ?? 0}
                  voteState={voteState(n.id)}
                  serial={race.ballot?.serial}
                  justVoted={justVoted === n.id}
                  shortlisted={shortlist.has(n.id)}
                  comparing={compareIds.includes(n.id)}
                  onVote={() => vote(n.id)}
                  onOpen={() => open(n.id)}
                  onShare={() => share(n.id)}
                  onShortlist={() => shortlist.toggle(n.id)}
                  onCompare={() => toggleCompare(n.id)}
                />
              ))}
            </div>
          )}
        </section>

        <CountBoard race={race} onOpen={open} />

        <section id="rules" className="rules" aria-labelledby="rules-title">
          <h2 id="rules-title">{t.howTitle}</h2>
          <dl>
            {t.rules.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
          </dl>
          {race.ballot && !race.closed && (
            <button type="button" className="btn-line" onClick={withdraw}><RotateCcw size={16} aria-hidden="true" /> {t.withdraw}</button>
          )}
        </section>
      </main>

      <footer className="foot">
        <Lockup />
        <p>{t.footer}</p>
        <p>{t.footerDemo}</p>
      </footer>

      {race.ballot && receiptOpen && mine && (
        <div className="receipt">
          <Portrait n={mine} className="receipt-face" />
          <div className="receipt-text">
            <strong>{t.receiptTitle}</strong>
            <span>{mine.name[lang]} · {race.ballot.serial}</span>
          </div>
          <button type="button" className="btn-primary btn-sm" onClick={() => share(mine.id)}><Share2 size={15} aria-hidden="true" /> {t.share}</button>
          <button type="button" className="receipt-undo" onClick={withdraw}>{t.undo}</button>
          <button type="button" className="icon-btn" onClick={() => { setReceiptOpen(false); if (mine) refocus(`.card [data-vote="${mine.id}"]`); }} aria-label={t.dismiss}><X size={16} aria-hidden="true" /></button>
        </div>
      )}

      <Compare ids={compareIds} race={race} onRemove={(id) => setCompareIds((c) => c.filter((x) => x !== id))} onClear={() => { const first = compareIds[0]; setCompareIds([]); refocus(`[data-compare="${first}"]`); }} onOpen={open} />

      <p className="sr-only" aria-live="polite">{notice}</p>

      <NomineeSheet
        n={openId ? byId[openId] : null}
        standing={openId ? standingOf[openId] : undefined}
        rising={openId ? race.rising[openId] ?? 0 : 0}
        voteState={openId ? voteState(openId) : "open"}
        serial={race.ballot?.serial}
        onVote={() => openId && vote(openId)}
        onShareImage={() => openId && share(openId)}
        onClose={close}
        notice={notice}
      />
    </>
  );
}
