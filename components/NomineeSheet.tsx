"use client";
import { Check, Image as ImageIcon, Link2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Nominee } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { fmt, type Standing } from "@/lib/race";
import { nomineeUrl, shareText } from "@/lib/share";
import { Portrait } from "./Portrait";
import { QrCode } from "./QrCode";
import { VoteButton } from "./VoteButton";
import { VoteMark } from "./VoteMark";

type Props = {
  n: Nominee | null;
  standing?: Standing;
  rising: number;
  voteState: "open" | "mine" | "spent" | "closed";
  serial?: string;
  onVote: () => void;
  onShareImage: () => void;
  onClose: () => void;
  notice?: string;
};

export function NomineeSheet({ n, standing, rising, voteState, serial, onVote, onShareImage, onClose, notice }: Props) {
  const { t, lang } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current!;
    if (n && !d.open) d.showModal();
    if (!n && d.open) d.close();
    setCopied(false);
  }, [n]);

  const url = n ? nomineeUrl(n.id) : "";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(t.copyLink, url);
    }
  };

  const enc = encodeURIComponent;
  const text = n ? shareText(n, lang) : "";
  const links = n ? [
    ["Telegram", `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}`],
    ["WhatsApp", `https://wa.me/?text=${enc(`${text} ${url}`)}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`],
    ["X", `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}`],
  ] : [];

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="sheet-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {n && standing && (
        <div className="sheet-panel">
          <button type="button" className="sheet-close icon-btn" onClick={onClose} aria-label={t.close}><X size={20} aria-hidden="true" /></button>
          <div className="sheet-top">
            <Portrait n={n} className="sheet-face" eager />
            <div>
              <h2 id="sheet-title" className="sheet-name">{n.name[lang]}</h2>
              <p className="sheet-co">{n.role[lang]}, <strong>{n.company}</strong> · {n.city[lang]}</p>
              <p className="card-cat">{t.catFull[n.category]}</p>
            </div>
          </div>
          <p className="sheet-tagline">{n.tagline[lang]}</p>
          <p className="sheet-desc">{n.description[lang]}</p>
          <dl className="sheet-facts">
            <div><dt>{t.facts.place}</dt><dd>{standing.rank}</dd></div>
            <div><dt>{t.facts.votes}</dt><dd>{fmt(standing.votes)}</dd></div>
            <div><dt>{standing.rank === 1 ? t.facts.share : t.facts.toPass}</dt><dd>{standing.rank === 1 ? `${(standing.share * 100).toFixed(1)}%` : fmt(standing.gapAbove)}</dd></div>
            <div><dt>{t.facts.minute}</dt><dd>+{rising}</dd></div>
            <div><dt>{t.facts.founded}</dt><dd>{n.founded}</dd></div>
            <div><dt>{t.facts.stage}</dt><dd>{n.stage}</dd></div>
          </dl>
          <div className="sheet-vote">
            <VoteButton id={n.id} name={n.name[lang]} state={voteState} onVote={onVote} onMine={onClose} size="lg" />
            {voteState === "mine" && <VoteMark serial={serial} />}
          </div>
          <div className="sheet-share">
            <h3 className="sheet-share-title">{t.shareTitle}</h3>
            <div className="sheet-share-grid">
              <div className="sheet-share-row">
                <button type="button" className="btn-line" onClick={onShareImage}><ImageIcon size={16} aria-hidden="true" /> {t.slipImage}</button>
                <button type="button" className="btn-line" onClick={copy}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}<span aria-live="polite">{copied ? t.copied : t.copyLink}</span>
                </button>
                {links.map(([label, href]) => (
                  <a key={label} className="btn-line" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
              </div>
              <figure className="sheet-qr">
                <QrCode value={url} size={132} label={`${t.qr}: ${n.name[lang]}`} />
                <figcaption>{t.qrNote}</figcaption>
              </figure>
            </div>
          </div>
          {/* the page's live region is inert behind the modal, so the sheet announces its own status */}
          <p className="sr-only" aria-live="polite">{notice}</p>
        </div>
      )}
    </dialog>
  );
}
