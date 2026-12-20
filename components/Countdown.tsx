"use client";
import { splitTime } from "@/lib/race";
import { useI18n } from "@/lib/i18n";

/** Big tabular countdown. Dashes until mounted so server and client markup agree. */
export function Countdown({ now, at, closed, demo }: { now: number | null; at: number; closed: boolean; demo: boolean }) {
  const { t, lang } = useI18n();
  const left = now === null ? null : splitTime(at - now);
  const parts: [keyof typeof t.units, number | undefined][] = [["d", left?.days], ["h", left?.hours], ["m", left?.minutes], ["s", left?.seconds]];
  const when = new Date(at).toLocaleString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Almaty" });
  return (
    <div className="countdown">
      <p className="countdown-label">{closed ? t.closed : t.closesIn}</p>
      {!closed && (
        <div className="counter" role="timer" aria-label={left ? `${left.days} ${t.units.d} ${left.hours} ${t.units.h} ${left.minutes} ${t.units.m}` : t.closesIn}>
          {parts.map(([u, v]) => (
            <span className="counter-cell" key={u} aria-hidden="true">
              <span className="counter-num">{v === undefined ? "––" : String(v).padStart(2, "0")}</span>
              <span className="counter-unit">{t.units[u]}</span>
            </span>
          ))}
        </div>
      )}
      <p className="countdown-date">{closed ? t.finalBelow : demo ? t.demoWindow : t.closesAt(when)}</p>
    </div>
  );
}
