/** Violet rubber stamp pressed onto a slip once a vote is cast. */
export function Stamp({ serial }: { serial?: string }) {
  return (
    <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <filter id="ink-rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3.5" />
          <feComponentTransfer><feFuncA type="discrete" tableValues="0 1 1 1 0.85 1" /></feComponentTransfer>
        </filter>
        <path id="stamp-ring" d="M100 100 m-70 0 a70 70 0 1 1 140 0 a70 70 0 1 1 -140 0" />
      </defs>
      <g filter="url(#ink-rough)" fill="currentColor" stroke="currentColor">
        <circle cx="100" cy="100" r="94" fill="none" strokeWidth="6" />
        <circle cx="100" cy="100" r="82" fill="none" strokeWidth="1.5" />
        <text fontSize="11.5" fontWeight="700" letterSpacing="1.6" style={{ fontStretch: "100%" }} stroke="none">
          <textPath href="#stamp-ring" startOffset="0">PEOPLE&apos;S CHOICE · FOUNDERS LEAGUE · 2026 ·</textPath>
        </text>
        <text x="100" y="108" textAnchor="middle" fontSize="25" fontWeight="800" style={{ fontStretch: "100%" }} stroke="none" className="stamp-word">COUNTED</text>
        {serial && <text x="100" y="132" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1" stroke="none">{serial}</text>}
      </g>
    </svg>
  );
}
