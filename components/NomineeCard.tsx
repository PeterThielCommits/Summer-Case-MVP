"use client";
import { Columns2, Share2, Star, TrendingUp } from "lucide-react";
import type { Nominee } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { fmt, type Standing } from "@/lib/race";
import { Portrait } from "./Portrait";
import { VoteButton } from "./VoteButton";
import { VoteMark } from "./VoteMark";

type Props = {
  n: Nominee;
  standing: Standing;
  leaderVotes: number;
  rising: number;
  voteState: "open" | "mine" | "spent" | "closed";
  serial?: string;
  justVoted: boolean;
  shortlisted: boolean;
  comparing: boolean;
  onVote: () => void;
  onOpen: () => void;
  onShare: () => void;
  onShortlist: () => void;
  onCompare: () => void;
};

// Pointer tilt: writes two custom properties; CSS owns the transform and drops it for reduced motion and touch.
const tilt = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
  el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
};
const untilt = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry"); };

export function NomineeCard({ n, standing, leaderVotes, rising, voteState, serial, justVoted, shortlisted, comparing, onVote, onOpen, onShare, onShortlist, onCompare }: Props) {
  const { t, lang } = useI18n();
  const name = n.name[lang];
  const mine = voteState === "mine";
  return (
    <article
      className={`card ${mine ? "is-mine" : ""} ${justVoted ? "is-cast" : ""} ${standing.rank === 1 ? "is-lead" : ""}`}
      aria-labelledby={`card-${n.id}`}
      onPointerMove={tilt}
      onPointerLeave={untilt}
    >
      <div className="card-media">
        <button type="button" className="card-photo" onClick={onOpen} aria-label={t.open(name)} tabIndex={-1}>
          <Portrait n={n} />
        </button>
        <span className="card-rank"><span className="sr-only">{t.place(standing.rank)}</span><span aria-hidden="true">{standing.rank}</span></span>
        <button type="button" className="card-star" aria-pressed={shortlisted} onClick={onShortlist} aria-label={shortlisted ? t.shortlistRemove(name) : t.shortlistAdd(name)}>
          <Star size={18} aria-hidden="true" />
        </button>
        {rising > 0 && <span className="card-rising"><TrendingUp size={13} aria-hidden="true" />{t.thisMinute(rising)}</span>}
      </div>
      <div className="card-body">
        <h3 id={`card-${n.id}`} className="card-name"><button type="button" onClick={onOpen}>{name}</button></h3>
        <p className="card-co">{n.role[lang]}, <strong>{n.company}</strong> · {n.city[lang]}</p>
        <p className="card-cat">{t.catFull[n.category]}</p>
        <p className="card-tagline">{n.tagline[lang]}</p>
        <p className="card-desc">{n.description[lang]}</p>
        <div className="card-tally">
          <span className="card-votes"><strong>{fmt(standing.votes)}</strong> {t.votes}</span>
          <span className="card-gap">{standing.rank === 1 ? t.ofAll(`${(standing.share * 100).toFixed(1)}%`) : t.toPass(fmt(standing.gapAbove), standing.rank - 1)}</span>
          <span className="card-bar" aria-hidden="true"><span style={{ transform: `scaleX(${standing.votes / leaderVotes})` }} /></span>
        </div>
        {mine && <VoteMark serial={serial} />}
        <div className="card-actions">
          <VoteButton id={n.id} name={name} state={voteState} onVote={onVote} onMine={onOpen} />
          <button type="button" className="icon-btn" data-compare={n.id} aria-pressed={comparing} onClick={onCompare} aria-label={`${t.compareAdd}: ${name}`} title={t.compareAdd}><Columns2 size={18} aria-hidden="true" /></button>
          <button type="button" className="icon-btn" onClick={onShare} aria-label={t.shareAria(name)} title={t.share}><Share2 size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </article>
  );
}
