"use client";
import { Fragment } from "react";
import { CLOSES_AT } from "@/lib/data";
import { splitTime } from "@/lib/race";

const CLOSE_LABEL = new Date(CLOSES_AT).toLocaleString("en-GB", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";

/** Numbering-machine strip: one wheel per digit. Renders dashes until mounted to avoid a hydration mismatch. */
export function Countdown({ now }: { now: number | null }) {
  const t = now === null ? null : splitTime(CLOSES_AT - now);
  const groups: [string, number | undefined][] = [["days", t?.days], ["hours", t?.hours], ["min", t?.minutes], ["sec", t?.seconds]];
  const closed = now !== null && now >= CLOSES_AT;
  return (
    <div className="countdown">
      <p className="countdown-label">{closed ? "Polls closed" : "Polls close in"}</p>
      <div className="counter" role="timer" aria-label={t ? `${t.days} days ${t.hours} hours ${t.minutes} minutes left` : "Loading time left"}>
        {groups.map(([unit, v], i) => (
          <Fragment key={unit}>
            {i > 0 && <span className="counter-sep" aria-hidden="true">{i === 1 ? "·" : ":"}</span>}
            <span className="counter-group" aria-hidden="true">
              <span className="counter-unit">{unit}</span>
              <span className="counter-wheels">
                {(v === undefined ? "––" : String(v).padStart(2, "0")).split("").map((d, j) => <span className="wheel" key={j}>{d}</span>)}
              </span>
            </span>
          </Fragment>
        ))}
      </div>
      <p className="countdown-date">{closed ? "Final results are below." : `Voting ends ${CLOSE_LABEL}`}</p>
    </div>
  );
}
