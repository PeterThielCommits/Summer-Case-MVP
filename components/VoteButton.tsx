"use client";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const HOLD_MS = 650;

type Props = { name: string; state: "open" | "mine" | "spent" | "closed"; onVote: () => void; onMine?: () => void; size?: "md" | "lg" };

/**
 * Press and hold to stamp the vote. A quick click (or Enter/Space) arms the button instead,
 * and a second activation within 4 s confirms, so keyboard and switch users get the same safety step.
 */
export function VoteButton({ name, state, onVote, onMine, size = "md" }: Props) {
  const [armed, setArmed] = useState(false);
  const [holding, setHolding] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const disarm = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fired = useRef(false);

  useEffect(() => () => { clearTimeout(holdTimer.current); clearTimeout(disarm.current); }, []);

  if (state === "mine") {
    return (
      <button type="button" className={`vote vote-mine vote-${size}`} onClick={onMine}>
        <Check size={18} aria-hidden="true" /> Your vote
      </button>
    );
  }
  if (state !== "open") {
    return <button type="button" className={`vote vote-${size}`} disabled>{state === "closed" ? "Voting closed" : "Vote cast"}</button>;
  }

  const fire = () => { fired.current = true; setArmed(false); setHolding(false); onVote(); };

  return (
    <button
      type="button"
      className={`vote vote-${size} ${armed ? "is-armed" : ""} ${holding ? "is-holding" : ""}`}
      style={{ "--hold": `${HOLD_MS}ms` } as React.CSSProperties}
      aria-label={armed ? `Confirm your vote for ${name}` : `Vote for ${name}`}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        fired.current = false;
        setHolding(true);
        holdTimer.current = setTimeout(fire, HOLD_MS);
      }}
      onPointerUp={() => { clearTimeout(holdTimer.current); setHolding(false); }}
      onPointerLeave={() => { clearTimeout(holdTimer.current); setHolding(false); }}
      onPointerCancel={() => { clearTimeout(holdTimer.current); setHolding(false); }}
      onContextMenu={(e) => e.preventDefault()}
      onClick={() => {
        if (fired.current) { fired.current = false; return; }
        if (armed) return fire();
        setArmed(true);
        clearTimeout(disarm.current);
        disarm.current = setTimeout(() => setArmed(false), 4000);
      }}
    >
      <span className="vote-fill" aria-hidden="true" />
      <span className="vote-label">{armed ? "Tap again to confirm" : "Vote"}</span>
      <span className="vote-hint" aria-hidden="true">{armed ? "" : "hold to stamp"}</span>
    </button>
  );
}
