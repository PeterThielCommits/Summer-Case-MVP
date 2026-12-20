/** Founders League mark: an italic F from two parallelograms. Top bar and stem in ink, middle bar in the league cyan (deepened for paper). */
export function FMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 64" aria-hidden="true" focusable="false">
      <path d="M24 0H100L93.5 14H36.5L20.5 50H2Z" fill="currentColor" />
      <path d="M35 22H86L80 35H29Z" fill="var(--cyan)" />
    </svg>
  );
}

export function Lockup({ className }: { className?: string }) {
  return (
    <span className={`lockup ${className ?? ""}`}>
      <FMark className="lockup-mark" />
      <span className="lockup-words"><span>Founders</span><span>League</span></span>
    </span>
  );
}
