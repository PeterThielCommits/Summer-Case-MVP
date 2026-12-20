"use client";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";

const HOLD_MS = 650;

type Props = { id: string; name: string; state: "open" | "mine" | "spent" | "closed"; onVote: () => void; onMine?: () => void; size?: "md" | "lg" };

/**
 * Press and hold to cast. A quick click (or Enter/Space) arms the button instead,
 * and a second activation within 4 s confirms, so keyboard and switch users get the same safety step.
 */
export function VoteButton({ id, name, state, onVote, onMine, size = "md" }: Props) {
  const { t } = useI18n();
  const [armed, setArmed] = useState(false);
  const [holding, setHolding] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fired = useRef(false);

  useEffect(() => () => clearTimeout(holdTimer.current), []);

  if (state === "mine") {
    return (
      <button type="button" data-vote={id} className={`vote vote-mine vote-${size}`} onClick={onMine}>
        <Check size={18} aria-hidden="true" /> {t.yourVoteBtn}
      </button>
    );
  }
  if (state !== "open") {
    return <button type="button" data-vote={id} className={`vote vote-${size}`} disabled>{state === "closed" ? t.votingClosed : t.voteUsed}</button>;
  }

  const fire = () => { fired.current = true; setArmed(false); setHolding(false); onVote(); };
  const stop = () => { clearTimeout(holdTimer.current); setHolding(false); };

  return (
    <button
      type="button"
      data-vote={id}
      className={`vote vote-${size} ${armed ? "is-armed" : ""} ${holding ? "is-holding" : ""}`}
      style={{ "--hold": `${HOLD_MS}ms` } as React.CSSProperties}
      aria-label={armed ? t.confirmAria(name) : t.voteAria(name)}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        fired.current = false;
        setHolding(true);
        holdTimer.current = setTimeout(fire, HOLD_MS);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onBlur={() => setArmed(false)}
      onKeyDown={(e) => { if (e.key === "Escape" && armed) { e.preventDefault(); e.stopPropagation(); setArmed(false); } }}
      onClick={() => {
        if (fired.current) { fired.current = false; return; }
        if (armed) return fire();
        setArmed(true); // stays armed until blur or Escape: no time limit (WCAG 2.2.1)
      }}
    >
      <span className="vote-fill" aria-hidden="true" />
      <span className="vote-label">{armed ? t.confirm : t.vote}</span>
      {!armed && <span className="vote-hint" aria-hidden="true">{t.holdHint}</span>}
    </button>
  );
}
