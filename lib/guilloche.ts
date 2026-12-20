/** Security-print rosette: rings of hypotrochoid curves, returned as SVG path data. */
export function rosette(size: number, rings = [
  { R: 1, r: 0.137, d: 0.13, scale: 0.98, turns: 1 },
  { R: 1, r: 0.137, d: 0.16, scale: 0.9, turns: 1 },
  { R: 1, r: 0.212, d: 0.2, scale: 0.8, turns: 1 },
  { R: 1, r: 0.0625, d: 0.06, scale: 0.7, turns: 1 },
]): string[] {
  const c = size / 2;
  return rings.map(({ R, r, d, scale, turns }) => {
    const k = (R - r) / r;
    const steps = 1400;
    const norm = (R - r + d) || 1;
    let path = "";
    // r values are chosen so the curve closes within 2π·turns·denominator; sampling a long span keeps it closed.
    const span = Math.PI * 2 * turns * Math.round(1 / r) ;
    for (let i = 0; i <= steps; i++) {
      const t = (span * i) / steps;
      const x = c + (c * scale * ((R - r) * Math.cos(t) + d * Math.cos(k * t))) / norm;
      const y = c + (c * scale * ((R - r) * Math.sin(t) - d * Math.sin(k * t))) / norm;
      path += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return path + "Z";
  });
}

/** A wavy band of interleaved sine lines, the border pattern on banknotes and ballots. */
export function waveBand(width: number, height: number, lines = 7, waves = 18): string[] {
  return Array.from({ length: lines }, (_, j) => {
    const phase = (j / lines) * Math.PI * 2;
    const amp = height * 0.42;
    let d = "";
    for (let x = 0; x <= width; x += 4) {
      const y = height / 2 + amp * Math.sin((x / width) * Math.PI * 2 * waves + phase);
      d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
    }
    return d;
  });
}
