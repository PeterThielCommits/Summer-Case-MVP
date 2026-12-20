"use client";
import { useEffect, useState } from "react";
import { toDataURL, toString as toSvg } from "qrcode";
import { FMark } from "./Logo";

const COLOR = { dark: "#030814", light: "#eaf6ff" };

/** PNG data URL of the same code, for a "download" link. */
export const qrDataUrl = (value: string) =>
  toDataURL(value, { margin: 2, width: 1024, errorCorrectionLevel: "H", color: COLOR });

/** Accessible SVG QR code with the F mark in the middle; level H tolerates the covered centre. */
export function QrCode({ value, size = 168, label }: { value: string; size?: number; label: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    let live = true;
    toSvg(value, { type: "svg", margin: 1, errorCorrectionLevel: "H", color: COLOR })
      .then((s) => {
        // Generated locally from our own URL; still keep only the <svg> element itself.
        const m = s.match(/<svg[\s\S]*<\/svg>/);
        if (live) setSvg(m ? m[0].replace(/<script[\s\S]*?<\/script>|\son\w+="[^"]*"/gi, "") : "");
      })
      .catch(() => live && setSvg(""));
    return () => { live = false; };
  }, [value]);

  return (
    <div className="qr" role="img" aria-label={label} style={{ width: size, height: size }}>
      {svg && <div className="qr-code" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />}
      {svg && <span className="qr-mark" aria-hidden="true"><FMark /></span>}
    </div>
  );
}
