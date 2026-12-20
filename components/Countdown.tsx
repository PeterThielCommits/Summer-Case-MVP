"use client";
import { CLOSES_AT } from "@/lib/data";
import { splitTime } from "@/lib/race";

const CLOSE_LABEL = new Date(CLOSES_AT).toLocaleString("en-GB", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";

/** Numbering-machine countdown. Renders dashes until mounted to avoid a hydration mismatch. */
export function Countdown({ now }: { now: number | null }) {
  const t = now === null ? null : splitTime(CLOSES_AT - now);
  const cells: [string, number | undefined][] = [["days", t?.days], ["hrs", t?.hours], ["min", t?.minutes], ["sec", t?.seconds]];
  const closed = now !== null && now >= CLOSES_AT;
  return (
    <div className="countdown">
      <p className="countdown-label">{closed ? "Polls closed" : "Polls close in"}</p>
      <div className="countdown-cells" role="timer" aria-label={t ? `${t.days} days ${t.hours} hours ${t.minutes} minutes left` : "Loading time left"}>
        {cells.map(([label, v]) => (
          <span className="cell" key={label}>
            <span className="cell-num" aria-hidden="true">{v === undefined ? "––" : String(v).padStart(2, "0")}</span>
            <span className="cell-unit" aria-hidden="true">{label}</span>
          </span>
        ))}
      </div>
      <p className="countdown-date">{closed ? "Final results are below." : `Voting ends ${CLOSE_LABEL}`}</p>
    </div>
  );
}
