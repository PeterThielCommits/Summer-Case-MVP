"use client";
import { useEffect, useRef, useState } from "react";
import type { Nominee } from "@/lib/data";

/** Duotone ink portrait over an engraved monogram plate, which shows whenever the photo is missing. */
export function Portrait({ n, className = "", eager = false }: { n: Nominee; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // A photo can fail before hydration attaches onError; catch that case on mount.
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className={`portrait ${className}`}>
      <span className="portrait-mono" aria-hidden="true">{n.name.split(" ").map((w) => w[0]).join("")}</span>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element -- remote demo photos, no optimizer in static export
        <img ref={img} src={n.photo} alt={`Portrait of ${n.name}`} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
