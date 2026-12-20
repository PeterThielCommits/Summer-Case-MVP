import { FMark } from "../Logo";

/** Flat league mark shown while the 3D chunk loads and when WebGL is unavailable. */
export function EmblemFallback({ className }: { className?: string }) {
  return <div className={`emblem-fallback ${className ?? ""}`} aria-hidden="true"><FMark /></div>;
}
