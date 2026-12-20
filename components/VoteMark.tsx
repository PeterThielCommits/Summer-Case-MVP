"use client";
import { useI18n } from "@/lib/i18n";
import { FMark } from "./Logo";

/** The confirmation mark: the league's F, lit cyan, with the receipt serial. Lands on a clear strip, never over text. */
export function VoteMark({ serial }: { serial?: string }) {
  const { t } = useI18n();
  return (
    <div className="votemark" role="img" aria-label={`${t.voteCast}${serial ? ` · ${serial}` : ""}`}>
      <FMark className="votemark-f" />
      <span className="votemark-text"><strong>{t.voteCast}</strong>{serial && <span>{serial}</span>}</span>
    </div>
  );
}
