import { rosette } from "@/lib/guilloche";

const PATHS = rosette(400);

/** Guilloche rosette; decorative, so hidden from assistive tech. */
export function Seal({ className, spin = false }: { className?: string; spin?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <g className={spin ? "seal-spin" : undefined}>
        {PATHS.map((d, i) => <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={i === 0 ? 0.6 : 0.5} />)}
      </g>
      <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="189" fill="none" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}
