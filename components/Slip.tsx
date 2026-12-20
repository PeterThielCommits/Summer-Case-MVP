"use client";
import { ArrowUpRight, Share2 } from "lucide-react";
import type { Nominee } from "@/lib/data";
import { fmt, type Standing } from "@/lib/race";
import { Portrait } from "./Portrait";
import { Stamp } from "./Stamp";
import { VoteButton } from "./VoteButton";

type Props = {
  n: Nominee;
  index: number;
  standing: Standing;
  leaderVotes: number;
  rising: number;
  voteState: "open" | "mine" | "spent" | "closed";
  serial?: string;
  justVoted: boolean;
  onVote: () => void;
  onOpen: () => void;
  onShare: () => void;
};

export function Slip({ n, index, standing, leaderVotes, rising, voteState, serial, justVoted, onVote, onOpen, onShare }: Props) {
  const mine = voteState === "mine";
  return (
    <article className={`slip ${mine ? "is-mine" : ""} ${justVoted ? "is-pressed" : ""}`} aria-labelledby={`slip-${n.id}`}>
      <header className="slip-stub">
        <span className="slip-no">No. {String(index + 1).padStart(2, "0")}</span>
        <span className="slip-cat">{n.category}</span>
        <span className="slip-rank" title="Current place in the count">
          {standing.rank === 1 ? "Leading" : `${ordinal(standing.rank)} place`}
        </span>
      </header>
      <div className="slip-body">
        <button type="button" className="slip-photo" onClick={onOpen} aria-label={`Open ${n.name}'s slip`}>
          <Portrait n={n} />
          {rising > 0 && <span className="slip-rising">+{rising} this minute</span>}
        </button>
        <h3 id={`slip-${n.id}`} className="slip-name">
          <button type="button" onClick={onOpen}>{n.name}</button>
        </h3>
        <p className="slip-company">{n.role}, <strong>{n.company}</strong> · {n.city}</p>
        <p className="slip-tagline">{n.tagline}</p>
        <p className="slip-desc">{n.description}</p>
        <div className="slip-tally">
          <span className="slip-votes"><strong>{fmt(standing.votes)}</strong> votes</span>
          <span className="slip-gap">{standing.rank === 1 ? `${(standing.share * 100).toFixed(1)}% of all votes` : `${fmt(standing.gapAbove)} to pass ${ordinal(standing.rank - 1)}`}</span>
          <span className="slip-bar" aria-hidden="true"><span style={{ transform: `scaleX(${standing.votes / leaderVotes})` }} /></span>
        </div>
        <div className="slip-actions">
          <VoteButton name={n.name} state={voteState} onVote={onVote} onMine={onOpen} />
          <button type="button" className="icon-btn" onClick={onShare} aria-label={`Share ${n.name}'s slip`}><Share2 size={18} aria-hidden="true" /></button>
          <button type="button" className="icon-btn" onClick={onOpen} aria-label={`More about ${n.company}`}><ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      {mine && <Stamp serial={serial} />}
    </article>
  );
}

export const ordinal = (n: number) => n + (["th", "st", "nd", "rd"][(n % 100 >> 3) ^ 1 && n % 10] || "th");
