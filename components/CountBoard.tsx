"use client";
import { ArrowDown, ArrowUp, Pause, Play } from "lucide-react";
import { useMemo, useState } from "react";
import { NOMINEES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { fmt, projected, standings } from "@/lib/race";
import { Portrait } from "./Portrait";
import type { Race } from "./useRace";

const byId = Object.fromEntries(NOMINEES.map((n) => [n.id, n]));

export function CountBoard({ race, onOpen }: { race: Race; onOpen: (id: string) => void }) {
  const { t, lang } = useI18n();
  const [mode, setMode] = useState<"now" | "projected">("now");
  const msLeft = race.now === null || race.closed ? 0 : race.closesAt - race.now;
  const board = useMemo(
    () => (mode === "now" ? race.board : standings(NOMINEES, (n) => projected(race.counts[n.id], n.pace, msLeft))),
    [mode, race.board, race.counts, msLeft],
  );
  const rankOf = Object.fromEntries(board.map((s) => [s.id, s]));
  const nowRank = Object.fromEntries(race.board.map((s) => [s.id, s.rank]));
  const leader = board[0].votes;
  const totalShown = board.reduce((a, s) => a + s.votes, 0);
  const live = race.live && !race.closed;

  return (
    <section id="count" className="count" aria-labelledby="count-title">
      <div className="count-head">
        <h2 id="count-title">{race.closed ? t.final : t.countTitle}</h2>
        <p className="count-total">
          <strong>{fmt(totalShown)}</strong> {mode === "now" ? t.counted : t.projectedTotal}
          {live && <span className="live"><span className="live-dot" aria-hidden="true" />{t.live}</span>}
        </p>
        <div className="count-controls">
          <div className="seg" role="group" aria-label={t.countTitle}>
            <button type="button" aria-pressed={mode === "now"} onClick={() => setMode("now")}>{t.now}</button>
            <button type="button" aria-pressed={mode === "projected"} onClick={() => setMode("projected")} disabled={race.closed}>{t.projected}</button>
          </div>
          {!race.closed && (
            <button type="button" className="btn-ghost" onClick={() => race.setLive(!race.live)}>
              {race.live ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {race.live ? t.pause : t.resume}
            </button>
          )}
        </div>
        {mode === "projected" && <p className="count-note">{t.projectionNote}</p>}
      </div>

      <div className="count-grid">
        <ol className="board" style={{ "--rows": board.length } as React.CSSProperties} aria-label={mode === "now" ? t.standingsNow : t.standingsProjected}>
          {NOMINEES.map((n) => {
            const s = rankOf[n.id];
            const delta = race.startRank[n.id] - nowRank[n.id];
            const mine = race.ballot?.id === n.id;
            const name = n.name[lang];
            return (
              <li key={n.id} className={`row ${s.rank <= 3 ? "is-podium" : ""} ${mine ? "is-mine" : ""}`} style={{ "--i": s.rank - 1, zIndex: 20 - s.rank } as React.CSSProperties}>
                <button type="button" onClick={() => onOpen(n.id)} aria-label={t.rowAria(s.rank, name, fmt(s.votes))}>
                  <span className="row-rank" aria-hidden="true">{s.rank}</span>
                  <span className="row-move" aria-hidden="true">
                    {mode === "now" && delta > 0 && <><ArrowUp size={12} />{delta}</>}
                    {mode === "now" && delta < 0 && <><ArrowDown size={12} />{-delta}</>}
                  </span>
                  <Portrait n={n} className="row-face" />
                  <span className="row-who" aria-hidden="true">
                    <span className="row-name">{name}</span>
                    <span className="row-co">{n.company}{mine && <em> · {t.yourVoteTag}</em>}</span>
                  </span>
                  <span className="row-bar" aria-hidden="true"><span style={{ transform: `scaleX(${s.votes / leader})` }} /></span>
                  <span className="row-votes" aria-hidden="true">{fmt(s.votes)}<small>{(s.share * 100).toFixed(1)}%</small></span>
                </button>
              </li>
            );
          })}
        </ol>

        <aside className="feed" aria-labelledby="feed-title">
          <h3 id="feed-title">{t.feedTitle}</h3>
          <p className="feed-note">{t.feedNote}</p>
          <ul>
            {race.feed.length === 0 && <li className="feed-empty">{race.closed ? t.closed : t.feedWaiting}</li>}
            {race.feed.slice(0, 8).map((f) => (
              <li key={f.key} className={f.mine ? "is-mine" : undefined}>
                <span className="feed-plus">+1</span>
                <span className="feed-who">{byId[f.id].name[lang]}</span>
                <span className="feed-city">{f.mine ? t.feedYou : f.city[lang]}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
