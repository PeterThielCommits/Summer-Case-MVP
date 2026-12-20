"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, GitCompareArrows, X } from "lucide-react";
import { NOMINEES, type Nominee } from "@/lib/data";
import { fmt, projected } from "@/lib/race";
import { useI18n } from "@/lib/i18n";
import { Portrait } from "./Portrait";
import type { Race } from "./useRace";

const L = {
  ru: { oneMore: "Выберите ещё одного", ready: "Готово к сравнению", gap: "Разрыв", ahead: (name: string) => `${name} впереди`, tie: "Голосов поровну", openCard: "Открыть карточку", remove: (n: string) => `Убрать ${n} из сравнения`, split: "Раздел голосов пары", vs: "против" },
  en: { oneMore: "Pick one more", ready: "Ready to compare", gap: "Gap", ahead: (name: string) => `${name} leads`, tie: "Dead heat", openCard: "Open card", remove: (n: string) => `Remove ${n} from compare`, split: "Vote split between the pair", vs: "versus" },
};

const byId = Object.fromEntries(NOMINEES.map((n) => [n.id, n]));

export function Compare({ ids, race, onRemove, onClear, onOpen }: { ids: string[]; race: Race; onRemove: (id: string) => void; onClear: () => void; onOpen: (id: string) => void }) {
  const { lang, t } = useI18n();
  const l = L[lang];
  const pair = ids.map((id) => byId[id]).filter(Boolean).slice(0, 2) as Nominee[];
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const canCompare = pair.length === 2;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && canCompare && !d.open) { opener.current = document.activeElement as HTMLElement; d.showModal(); }
    if ((!open || !canCompare) && d.open) d.close();
  }, [open, canCompare]);

  if (!pair.length) return null;

  const onClose = () => {
    setOpen(false);
    // Return focus unless something else (e.g. the card opened via onOpen) already took it.
    const f = document.activeElement;
    if (!f || f === document.body || dlg.current?.contains(f)) opener.current?.focus();
  };
  const now = race.now ?? Date.now();
  const stat = (n: Nominee) => {
    const votes = race.counts[n.id] ?? 0;
    const s = race.board.find((b) => b.id === n.id);
    return {
      votes,
      rank: s?.rank ?? 0,
      share: s?.share ?? 0,
      minute: race.rising[n.id] ?? 0,
      proj: race.closed ? votes : projected(votes, n.pace, race.closesAt - now),
    };
  };
  const [a, b] = pair;
  const sa = stat(a), sb = b ? stat(b) : null;
  const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

  return (
    <>
      <section className="cmp-tray" aria-label={t.compareTitle}>
        <div className="cmp-tray-head">
          <GitCompareArrows className="cmp-tray-icon" aria-hidden="true" />
          <div>
            <p className="cmp-tray-title">{t.compareTitle} <span className="cmp-tray-count">{pair.length}/2</span></p>
            <p className="cmp-tray-hint" aria-live="polite">{canCompare ? l.ready : pair.length === 1 ? l.oneMore : t.compareHint}</p>
          </div>
        </div>
        <ul className="cmp-tray-list">
          {pair.map((n) => (
            <li key={n.id} className="cmp-chip">
              <Portrait n={n} className="cmp-chip-ph" />
              <span className="cmp-chip-name">{n.name[lang].split(" ")[0]}</span>
              <button type="button" className="cmp-x" onClick={() => onRemove(n.id)} aria-label={l.remove(n.name[lang])}>
                <X aria-hidden="true" />
              </button>
            </li>
          ))}
          {pair.length === 1 && <li className="cmp-chip cmp-chip-empty" aria-hidden="true"><span className="cmp-chip-ph" /></li>}
        </ul>
        <div className="cmp-tray-actions">
          <button type="button" className="cmp-btn cmp-btn-ghost" onClick={onClear}>{t.compareClear}</button>
          <button type="button" className="cmp-btn cmp-btn-go" disabled={!canCompare} onClick={() => setOpen(true)}>
            {t.compareAdd}
          </button>
        </div>
      </section>

      <dialog
        ref={dlg}
        className="cmp-dlg"
        aria-labelledby="cmp-dlg-title"
        onClose={onClose}
        onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}
      >
        {canCompare && sb && (
          <div className="cmp-panel">
            <header className="cmp-head">
              <h2 id="cmp-dlg-title" className="cmp-title">{t.compareTitle}</h2>
              <button type="button" className="cmp-close" onClick={() => dlg.current?.close()} aria-label={t.close}>
                <X aria-hidden="true" />
              </button>
            </header>

            <div className="cmp-duel">
              {[a, b].map((n, i) => (
                <div key={n.id} className={`cmp-side cmp-side-${i ? "b" : "a"}`}>
                  <Portrait n={n} className="cmp-ph" />
                  <h3 className="cmp-name">{n.name[lang]}</h3>
                  <p className="cmp-co">{n.company}</p>
                  <p className="cmp-cat">{t.cat[n.category]}</p>
                </div>
              ))}
              <span className="cmp-vs" aria-label={l.vs}>VS</span>
            </div>

            <figure className="cmp-split">
              <figcaption className="cmp-split-cap">
                <span>{l.split}</span>
                <strong>{sa.votes === sb.votes ? l.tie : `${l.ahead((sa.votes > sb.votes ? a : b).name[lang])} · ${l.gap} ${fmt(Math.abs(sa.votes - sb.votes))}`}</strong>
              </figcaption>
              <div className="cmp-bar" role="img" aria-label={`${a.name[lang]} ${pct(sa.votes / (sa.votes + sb.votes || 1))}, ${b.name[lang]} ${pct(sb.votes / (sa.votes + sb.votes || 1))}`}>
                <span className="cmp-bar-a" style={{ flexGrow: sa.votes || 1 }}><b>{pct(sa.votes / (sa.votes + sb.votes || 1))}</b></span>
                <span className="cmp-bar-b" style={{ flexGrow: sb.votes || 1 }}><b>{pct(sb.votes / (sa.votes + sb.votes || 1))}</b></span>
              </div>
            </figure>

            <table className="cmp-table">
              <caption className="cmp-sr">{`${a.name[lang]} — ${b.name[lang]}`}</caption>
              <thead className="cmp-sr">
                <tr><th scope="col">{a.name[lang]}</th><th scope="col" /><th scope="col">{b.name[lang]}</th></tr>
              </thead>
              <tbody>
                {([
                  [t.facts.place, `#${sa.rank}`, `#${sb.rank}`, sb.rank - sa.rank],
                  [t.facts.votes, fmt(sa.votes), fmt(sb.votes), sa.votes - sb.votes],
                  [t.facts.share, pct(sa.share), pct(sb.share), sa.share - sb.share],
                  [t.facts.minute, `+${sa.minute}`, `+${sb.minute}`, sa.minute - sb.minute],
                  [t.projected, fmt(sa.proj), fmt(sb.proj), sa.proj - sb.proj],
                  [t.facts.founded, String(a.founded), String(b.founded), 0],
                  [t.facts.stage, a.stage, b.stage, 0],
                ] as [string, string, string, number][]).map(([label, va, vb, d]) => (
                  <tr key={label}>
                    <td className="cmp-va" data-win={d > 0 || undefined}>{va}</td>
                    <th scope="row" className="cmp-label">{label}</th>
                    <td className="cmp-vb" data-win={d < 0 || undefined}>{vb}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cmp-open">
              {[a, b].map((n) => (
                <button key={n.id} type="button" className="cmp-btn cmp-btn-open" aria-label={t.open(n.name[lang])}
                  onClick={() => { dlg.current?.close(); onOpen(n.id); }}>
                  {l.openCard} <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
