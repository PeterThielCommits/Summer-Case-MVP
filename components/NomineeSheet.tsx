"use client";
import { Check, Image as ImageIcon, Link2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Nominee } from "@/lib/data";
import { fmt, type Standing } from "@/lib/race";
import { nomineeUrl, shareText } from "@/lib/share";
import { Portrait } from "./Portrait";
import { ordinal } from "./Slip";
import { Stamp } from "./Stamp";
import { VoteButton } from "./VoteButton";

type Props = {
  n: Nominee | null;
  standing?: Standing;
  rising: number;
  voteState: "open" | "mine" | "spent" | "closed";
  serial?: string;
  onVote: () => void;
  onShareImage: () => void;
  onClose: () => void;
};

export function NomineeSheet({ n, standing, rising, voteState, serial, onVote, onShareImage, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current!;
    if (n && !d.open) d.showModal();
    if (!n && d.open) d.close();
    setCopied(false);
  }, [n]);

  const copy = async () => {
    if (!n) return;
    try {
      await navigator.clipboard.writeText(nomineeUrl(n.id));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link", nomineeUrl(n.id));
    }
  };

  const enc = encodeURIComponent;
  const links = n ? [
    ["X", `https://x.com/intent/post?text=${enc(shareText(n))}&url=${enc(nomineeUrl(n.id))}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${enc(nomineeUrl(n.id))}`],
    ["Telegram", `https://t.me/share/url?url=${enc(nomineeUrl(n.id))}&text=${enc(shareText(n))}`],
    ["WhatsApp", `https://wa.me/?text=${enc(`${shareText(n)} ${nomineeUrl(n.id)}`)}`],
  ] : [];

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {n && standing && (
        <div className="sheet-paper">
          <button type="button" className="sheet-close icon-btn" onClick={onClose} aria-label="Close"><X size={20} aria-hidden="true" /></button>
          <div className="sheet-top">
            <Portrait n={n} className="sheet-face" eager />
            <div>
              <p className="sheet-cat">{n.category} · {n.city}</p>
              <h2 id="sheet-title" className="sheet-name">{n.name}</h2>
              <p className="sheet-company">{n.role}, <strong>{n.company}</strong></p>
            </div>
          </div>
          <p className="sheet-tagline">{n.tagline}</p>
          <p className="sheet-desc">{n.description}</p>
          <dl className="sheet-facts">
            <div><dt>Place</dt><dd>{ordinal(standing.rank)}</dd></div>
            <div><dt>Votes</dt><dd>{fmt(standing.votes)}</dd></div>
            <div><dt>{standing.rank === 1 ? "Share" : "To pass next"}</dt><dd>{standing.rank === 1 ? `${(standing.share * 100).toFixed(1)}%` : fmt(standing.gapAbove)}</dd></div>
            <div><dt>Last minute</dt><dd>+{rising}</dd></div>
            <div><dt>Founded</dt><dd>{n.founded}</dd></div>
            <div><dt>Stage</dt><dd>{n.stage}</dd></div>
          </dl>
          <div className="sheet-vote">
            <VoteButton name={n.name} state={voteState} onVote={onVote} size="lg" />
            {voteState === "mine" && serial && <p className="sheet-serial">Receipt {serial}</p>}
          </div>
          <div className="sheet-share">
            <p className="sheet-share-title">Share this slip</p>
            <div className="sheet-share-row">
              <button type="button" className="btn-line" onClick={onShareImage}><ImageIcon size={16} aria-hidden="true" /> Slip image</button>
              <button type="button" className="btn-line" onClick={copy} aria-live="polite">
                {copied ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}{copied ? "Link copied" : "Copy link"}
              </button>
              {links.map(([label, href]) => (
                <a key={label} className="btn-line" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </div>
          </div>
          {voteState === "mine" && <Stamp serial={serial} />}
        </div>
      )}
    </dialog>
  );
}
