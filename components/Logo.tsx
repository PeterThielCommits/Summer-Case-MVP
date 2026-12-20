/** Founders League mark: an italic F from two parallelograms, top bar and stem in white, middle bar in cyan. */
export function FMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 100 64" aria-hidden="true" focusable="false">
      <path d="M24 0H100L93.5 14H36.5L20.5 50H2Z" fill="currentColor" />
      <path d="M35 22H86L80 35H29Z" fill={mono ? "currentColor" : "var(--cyan, #2fd4ff)"} />
    </svg>
  );
}

export function Lockup({ className }: { className?: string }) {
  return (
    <span className={`lockup ${className ?? ""}`}>
      <FMark className="lockup-mark" />
      <span className="lockup-words">
        <span>Founders</span>
        <span>League</span>
      </span>
    </span>
  );
}
