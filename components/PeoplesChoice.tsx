"use client";
import { RotateCcw, Search, Share2, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, NOMINEES, type Category } from "@/lib/data";
import { filterNominees, fmt, type SortKey } from "@/lib/race";
import { renderShareCard, shareCard } from "@/lib/share";
import { CountBoard } from "./CountBoard";
import { Countdown } from "./Countdown";
import { Lockup } from "./Logo";
import { NomineeSheet } from "./NomineeSheet";
import { Portrait } from "./Portrait";
import { Seal } from "./Seal";
import { Slip } from "./Slip";
import { useRace } from "./useRace";
import { EmblemFallback } from "./three/EmblemFallback";

const BallotScene = dynamic(() => import("./three/BallotScene"), { ssr: false, loading: () => <EmblemFallback className="hero-3d" /> });

const byId = Object.fromEntries(NOMINEES.map((n) => [n.id, n]));
const indexOf = Object.fromEntries(NOMINEES.map((n, i) => [n.id, i]));
const HASH = /^#nominee=([a-z-]+)$/;

export function PeoplesChoice() {
  const race = useRace();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<SortKey>("votes");
  const [openId, setOpenId] = useState<string | null>(null);
  const [justVoted, setJustVoted] = useState<string | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  // Deep links: #nominee=<id> opens that slip, so a shared link lands on the nominee.
  useEffect(() => {
    const sync = () => {
      const m = location.hash.match(HASH);
      setOpenId(m && byId[m[1]] ? m[1] : null);
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  // "/" jumps to search, like most search-heavy tools.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/input|textarea|select/i.test(t.tagName) && !t.isContentEditable) {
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
    history.replaceState(null, "", location.pathname + location.search);
    setOpenId(null);
  }, []);

  const standingOf = useMemo(() => Object.fromEntries(race.board.map((s) => [s.id, s])), [race.board]);
  const list = useMemo(
    () => filterNominees(NOMINEES, { query, category, sort, counts: race.counts, rising: race.rising }),
    // Re-sorting on every simulated vote would shuffle cards under the cursor; sort by votes only on user input.
    [query, category, sort, sort === "name" ? null : race.board.map((s) => s.id).join()], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const voteState = (id: string) =>
    race.closed ? "closed" : race.ballot ? (race.ballot.id === id ? "mine" : "spent") : "open";

  const vote = (id: string) => {
    const b = race.vote(id);
    if (!b) return;
    setJustVoted(id);
    setReceiptOpen(true);
    setNotice(`Your vote for ${byId[id].name} is counted. Receipt ${b.serial}.`);
    setTimeout(() => setJustVoted(null), 900);
    navigator.vibrate?.([12, 40, 24]);
  };

  const share = async (id: string) => {
    const s = standingOf[id];
    setNotice("Preparing the slip image…");
    const blob = await renderShareCard(byId[id], s.rank, s.votes, race.ballot?.id === id);
    const r = await shareCard(byId[id], blob);
    setNotice(r === "downloaded" ? "Slip image saved. Post it anywhere." : r === "shared" ? "Slip shared." : "");
  };

  // Feeds the CSS tilt on the hovered slip; the CSS ignores it for touch and reduced motion.
  const tilt = (e: React.PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>(".slip");
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * 7}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 5}deg`);
  };

  const leaderVotes = race.board[0].votes;
  const top3 = race.board.slice(0, 3);
  const mineName = race.ballot ? byId[race.ballot.id].name : null;

  return (
    <>
      <a className="skip" href="#ballot">Skip to the ballot</a>
      <header className="mast">
        <div className="mast-inner">
          <a className="brand" href="#top" aria-label="Founders League Awards 2026, People's Choice">
            <Lockup className="brand-lockup" />
            <span className="brand-text"><span>Awards</span><span>2026</span></span>
          </a>
          <nav className="mast-nav" aria-label="Sections">
            <a href="#ballot">Ballot</a>
            <a href="#count">The count</a>
            <a href="#rules">Rules</a>
          </nav>
          <p className="mast-status">
            <span className="demo-tag">Demo</span>
            {mineName ? <button type="button" onClick={() => open(race.ballot!.id)}>Voted<span className="mast-name">: {mineName}</span></button> : <span>Your vote: not cast</span>}
          </p>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="microtext" aria-hidden="true">{"PEOPLE'S CHOICE · FOUNDERS LEAGUE AWARDS 2026 · PUBLIC BALLOT · ".repeat(12)}</div>
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">People&apos;s<br />Choice</h1>
              <p className="hero-lead">
                Twelve founders, one award decided by the public, not a jury. Read their slips, stamp a single vote, and send your nominee&apos;s slip to everyone who should back them too.
              </p>
              <Countdown now={race.now} />
              <div className="hero-actions">
                <a className="btn-ink" href="#ballot">Cast your vote</a>
                <a className="btn-line" href="#count">Watch the count</a>
              </div>
            </div>
            <div className="hero-seal">
              <Seal className="seal-big" spin />
              <BallotScene className="hero-3d" />
              <div className="seal-core" aria-hidden="true">
                <span>Public ballot</span>
                <strong>2026</strong>
                <span>{fmt(race.total)} votes</span>
              </div>
              <ol className="podium" aria-label="Top three right now">
                {top3.map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => open(s.id)}>
                      <span className="podium-rank">{s.rank}</span>
                      <Portrait n={byId[s.id]} className="podium-face" eager />
                      <span className="podium-name">{byId[s.id].name}<small>{byId[s.id].company}</small></span>
                      <span className="podium-votes">{fmt(s.votes)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="ballot" className="ballot" aria-labelledby="ballot-title">
          <div className="ballot-head">
            <h2 id="ballot-title">The ballot</h2>
            <p>One vote per person. Hold the button to stamp it, or tap twice.</p>
          </div>

          <div className="tools" role="search">
            <label className="search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search nominees</span>
              <input
                ref={searchRef}
                type="search"
                placeholder="Search founder, company, city"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-describedby="result-count"
              />
              {query ? (
                <button type="button" className="search-clear" onClick={() => { setQuery(""); searchRef.current?.focus(); }} aria-label="Clear search"><X size={16} aria-hidden="true" /></button>
              ) : <kbd aria-hidden="true">/</kbd>}
            </label>
            <div className="chips" role="group" aria-label="Filter by category">
              {(["All", ...CATEGORIES] as const).map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="results-bar">
            <p id="result-count" className="result-count" aria-live="polite">
              {list.length === NOMINEES.length ? `All ${list.length} nominees` : `${list.length} of ${NOMINEES.length} nominees`}
            </p>
              <label className="sort">
                <span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                  <option value="votes">Most votes</option>
                  <option value="rising">Rising this minute</option>
                  <option value="name">Name A–Z</option>
                </select>
              </label>
          </div>

          {list.length === 0 ? (
            <div className="empty">
              <p>No nominee matches {query ? <>“{query}”</> : "this filter"}{category !== "All" && <> in {category}</>}.</p>
              <button type="button" className="btn-line" onClick={() => { setQuery(""); setCategory("All"); }}>Show all nominees</button>
            </div>
          ) : (
            <div className="slips" onPointerMove={tilt}>
              {list.map((n) => (
                <Slip
                  key={n.id}
                  n={n}
                  index={indexOf[n.id]}
                  standing={standingOf[n.id]}
                  leaderVotes={leaderVotes}
                  rising={race.rising[n.id] ?? 0}
                  voteState={voteState(n.id)}
                  serial={race.ballot?.serial}
                  justVoted={justVoted === n.id}
                  onVote={() => vote(n.id)}
                  onOpen={() => open(n.id)}
                  onShare={() => share(n.id)}
                />
              ))}
            </div>
          )}
        </section>

        <CountBoard race={race} onOpen={open} />

        <section id="rules" className="rules" aria-labelledby="rules-title">
          <h2 id="rules-title">How the count works</h2>
          <dl>
            <div><dt>One vote each</dt><dd>Every visitor gets one ballot. Until polls close you can withdraw it and vote again; after that the count is final.</dd></div>
            <div><dt>When it closes</dt><dd>Voting ends 30 December 2026 at 19:00 UTC. The countdown above runs on your device clock.</dd></div>
            <div><dt>What you see</dt><dd>This is a demo. Nominees, projects, portraits and vote totals are fictional, and other people&apos;s votes are simulated in your browser.</dd></div>
            <div><dt>Your receipt</dt><dd>Each ballot gets a serial number. In demo mode it lives only in this browser and is never sent anywhere.</dd></div>
          </dl>
          {race.ballot && !race.closed && (
            <button type="button" className="btn-line" onClick={() => { race.withdraw(); setNotice("Ballot withdrawn. You can vote again."); }}>
              <RotateCcw size={16} aria-hidden="true" /> Withdraw my ballot
            </button>
          )}
        </section>
      </main>

      <footer className="foot">
        <Lockup className="foot-lockup" />
        <p>Founders League Awards 2026 · People&apos;s Choice</p>
        <p>Demo build. All nominees and figures are fictional. Portraits: Unsplash.</p>
      </footer>

      {race.ballot && receiptOpen && (
        <div className="receipt" role="status">
          <Portrait n={byId[race.ballot.id]} className="receipt-face" />
          <div className="receipt-text">
            <strong>Ballot counted</strong>
            <span>{byId[race.ballot.id].name} · {race.ballot.serial}</span>
          </div>
          <button type="button" className="btn-ink btn-sm" onClick={() => share(race.ballot!.id)}><Share2 size={15} aria-hidden="true" /> Share</button>
          <button type="button" className="receipt-undo" onClick={() => { race.withdraw(); setReceiptOpen(false); setNotice("Ballot withdrawn. You can vote again."); }}>Undo</button>
          <button type="button" className="icon-btn" onClick={() => setReceiptOpen(false)} aria-label="Dismiss receipt"><X size={16} aria-hidden="true" /></button>
        </div>
      )}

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
      />
    </>
  );
}
