"use client";
import { ArrowDown, ArrowUp, Pause, Play } from "lucide-react";
import { useMemo, useState } from "react";
import { CLOSES_AT, NOMINEES } from "@/lib/data";
import { fmt, projected, standings } from "@/lib/race";
import { Portrait } from "./Portrait";
import type { Race } from "./useRace";

const byId = Object.fromEntries(NOMINEES.map((n) => [n.id, n]));
const ROW = 76; // px, row pitch for the animated reorder

export function CountBoard({ race, onOpen }: { race: Race; onOpen: (id: string) => void }) {
  const [mode, setMode] = useState<"now" | "projected">("now");
  const msLeft = race.now === null ? 0 : CLOSES_AT - race.now;
  const board = useMemo(
    () => (mode === "now" ? race.board : standings(NOMINEES, (n) => projected(race.counts[n.id], n.pace, msLeft))),
    [mode, race.board, race.counts, msLeft],
  );
  const rankOf = Object.fromEntries(board.map((s) => [s.id, s]));
  const leader = board[0].votes;
  const totalShown = board.reduce((a, s) => a + s.votes, 0);

  return (
    <section id="count" className="count" aria-labelledby="count-title">
      <div className="count-inner">
        <div className="count-head">
          <h2 id="count-title">The count</h2>
          <p className="count-total"><strong>{fmt(totalShown)}</strong> {mode === "now" ? "votes counted" : "votes projected at close"}
            {race.live && !race.closed && <><span className="live-dot" aria-hidden="true" /><span>live</span></>}</p>
          <div className="count-controls">
            <div className="seg" role="group" aria-label="Show standings">
              <button type="button" aria-pressed={mode === "now"} onClick={() => setMode("now")}>Now</button>
              <button type="button" aria-pressed={mode === "projected"} onClick={() => setMode("projected")}>Projected at close</button>
            </div>
            <button type="button" className="live-toggle" onClick={() => race.setLive(!race.live)} disabled={race.closed}>
              {race.live && !race.closed ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {race.closed ? "Final count" : race.live ? "Pause updates" : "Resume updates"}
            </button>
          </div>
          {mode === "projected" && (
            <p className="count-note">Projection: today&apos;s count plus each nominee&apos;s average hourly pace for the hours left. A model on demo data, not a result.</p>
          )}
        </div>

        <div className="count-grid">
          <ol className="board" style={{ height: board.length * ROW }} aria-label={mode === "now" ? "Standings now" : "Projected standings at close"}>
            {NOMINEES.map((n) => {
              const s = rankOf[n.id];
              const delta = race.startRank[n.id] - race.board.find((b) => b.id === n.id)!.rank;
              const mine = race.ballot?.id === n.id;
              return (
                <li key={n.id} className={`row ${s.rank <= 3 ? "is-podium" : ""} ${mine ? "is-mine" : ""}`} style={{ transform: `translateY(${(s.rank - 1) * ROW}px)`, zIndex: 20 - s.rank }} value={s.rank}>
                  <button type="button" onClick={() => onOpen(n.id)} aria-label={`${ordinalWord(s.rank)}: ${n.name}, ${fmt(s.votes)} votes. Open slip`}>
                    <span className="row-rank" aria-hidden="true">{s.rank}</span>
                    <span className="row-move" aria-hidden="true">
                      {mode === "now" && delta > 0 && <><ArrowUp size={12} />{delta}</>}
                      {mode === "now" && delta < 0 && <><ArrowDown size={12} />{-delta}</>}
                    </span>
                    <Portrait n={n} className="row-face" />
                    <span className="row-who" aria-hidden="true">
                      <span className="row-name">{n.name}{mine && <em> · your vote</em>}</span>
                      <span className="row-co">{n.company}</span>
                    </span>
                    <span className="row-bar" aria-hidden="true"><span style={{ transform: `scaleX(${s.votes / leader})` }} /></span>
                    <span className="row-votes" aria-hidden="true">{fmt(s.votes)}<small>{(s.share * 100).toFixed(1)}%</small></span>
                    <span className="row-heat" aria-hidden="true">{race.rising[n.id] ? `+${race.rising[n.id]}/min` : ""}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <aside className="feed" aria-labelledby="feed-title">
            <h3 id="feed-title">Ballots arriving</h3>
            <p className="feed-note">Simulated demo stream.</p>
            <ul>
              {race.feed.length === 0 && <li className="feed-empty">{race.closed ? "Polls are closed." : "Waiting for the next ballot…"}</li>}
              {race.feed.slice(0, 9).map((f) => (
                <li key={f.key} className={f.mine ? "is-mine" : undefined}>
                  <span className="feed-plus">+1</span>
                  <span className="feed-who">{byId[f.id].name}</span>
                  <span className="feed-city">{f.mine ? "your ballot" : f.city}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

const ordinalWord = (n: number) => `Place ${n}`;
