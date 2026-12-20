import { toCanvas } from "qrcode";
import type { Lang, Nominee } from "./data";
import { DICTS } from "./i18n";
import { fmt } from "./race";

const C = { space0: "#030814", space1: "#06142c", space2: "#0a2147", cyan: "#2fd4ff", blue: "#1d6cff", ice: "#eaf6ff", text2: "#9fb3d1" };
const DISPLAY = "'Montserrat Variable', 'Montserrat', sans-serif";
const BODY = "'Onest Variable', 'Onest', sans-serif";

const CARD = {
  ru: { scan: "Голосуйте", scanSub: "Наведите камеру", voted: "Я ГОЛОСУЮ", event: "20 ДЕКАБРЯ 2026 · АЛМАТЫ", demo: "Демо-версия · номинанты и цифры вымышлены" },
  en: { scan: "Vote", scanSub: "Point your camera", voted: "I VOTED", event: "20 DECEMBER 2026 · ALMATY", demo: "Demo build · nominees and figures are fictional" },
};

// Relative on the server (no location); components using it render the URL after mount.
export const nomineeUrl = (id: string) => `${typeof location === "undefined" ? "" : location.origin + location.pathname}#nominee=${id}`;

export const shareText = (n: Nominee, lang: Lang) => DICTS[lang].shareText(n.name[lang], n.company);

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Deterministic star field per nominee, so the same card renders the same way twice.
function rng(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

type Align = CanvasTextAlign;
/** ctx.font resets the other font props, so every draw sets the full shorthand right before fillText. */
function text(g: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, align: Align = "left", spacing = "0px") {
  g.font = font;
  g.letterSpacing = spacing;
  g.fillStyle = color;
  g.textAlign = align;
  g.fillText(s, x, y);
  return g.measureText(s).width;
}

function wrap(g: CanvasRenderingContext2D, s: string, font: string, max: number, maxLines: number): string[] {
  g.font = font;
  g.letterSpacing = "0px";
  const lines: string[] = [];
  let line = "";
  for (const word of s.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width > max && line) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const cut = lines.slice(0, maxLines);
    let last = cut[maxLines - 1];
    while (g.measureText(`${last}…`).width > max && last.includes(" ")) last = last.slice(0, last.lastIndexOf(" "));
    cut[maxLines - 1] = `${last}…`;
    return cut;
  }
  return lines;
}

/** Largest font size (down to min) at which s fits in max px. */
function fit(g: CanvasRenderingContext2D, s: string, font: (px: number) => string, start: number, min: number, max: number) {
  let px = start;
  for (; px > min; px -= 2) { g.font = font(px); g.letterSpacing = "0px"; if (g.measureText(s).width <= max) break; }
  return px;
}

function drawMark(g: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.fillStyle = C.ice; g.fill(new Path2D("M24 0H100L93.5 14H36.5L20.5 50H2Z"));
  g.fillStyle = C.cyan; g.fill(new Path2D("M35 22H86L80 35H29Z"));
  g.restore();
}

/** Slanted parallelogram, the brand's signature shape: left edge leans like the F mark. */
function slant(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, k = 0.35) {
  const d = h * k;
  g.beginPath();
  g.moveTo(x + d, y); g.lineTo(x + w, y); g.lineTo(x + w - d, y + h); g.lineTo(x, y + h); g.closePath();
}

/** Draws the nominee's People's Choice poster as a 1080×1350 PNG for stories and feeds. */
export async function renderShareCard(n: Nominee, lang: Lang, rank: number, votes: number, voted: boolean): Promise<Blob> {
  const sample = "AaЯя0";
  await Promise.all([
    document.fonts.load(`800 80px 'Montserrat Variable'`, sample),
    document.fonts.load(`italic 900 80px 'Montserrat Variable'`, sample),
    document.fonts.load(`400 30px 'Onest Variable'`, sample),
    document.fonts.load(`600 30px 'Onest Variable'`, sample),
  ]).catch(() => undefined);

  const t = DICTS[lang], k = CARD[lang], name = n.name[lang];
  const W = 1080, H = 1350, M = 72;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.textBaseline = "alphabetic";

  // Deep space.
  const sky = g.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, C.space0); sky.addColorStop(0.55, C.space1); sky.addColorStop(1, C.space2);
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const haze = g.createRadialGradient(W * 0.82, 260, 0, W * 0.82, 260, 620);
  haze.addColorStop(0, "rgba(29,108,255,.20)"); haze.addColorStop(1, "rgba(29,108,255,0)");
  g.fillStyle = haze; g.fillRect(0, 0, W, H);

  const rand = rng(n.id);
  for (let i = 0; i < 170; i++) {
    const x = rand() * W, y = rand() * H * 0.86, r = rand() < 0.08 ? 1.9 : 0.6 + rand() * 0.9;
    g.globalAlpha = 0.25 + rand() * 0.6;
    g.fillStyle = rand() < 0.2 ? C.cyan : C.ice;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1;

  // Planet: a huge sphere rising from the bottom, cyan→blue atmospheric rim.
  const pr = 1700, pcx = W * 0.5, pcy = H + pr - 178;
  const atmo = g.createRadialGradient(pcx, pcy, pr - 10, pcx, pcy, pr + 150);
  atmo.addColorStop(0, "rgba(47,212,255,.55)"); atmo.addColorStop(0.18, "rgba(29,108,255,.32)"); atmo.addColorStop(1, "rgba(29,108,255,0)");
  g.fillStyle = atmo; g.beginPath(); g.arc(pcx, pcy, pr + 150, 0, Math.PI * 2); g.fill();
  const body = g.createRadialGradient(pcx - 300, pcy - pr, 40, pcx, pcy - pr + 200, 900);
  body.addColorStop(0, "#0d2f66"); body.addColorStop(0.5, "#071a3a"); body.addColorStop(1, C.space0);
  g.fillStyle = body; g.beginPath(); g.arc(pcx, pcy, pr, 0, Math.PI * 2); g.fill();
  g.save();
  g.beginPath(); g.arc(pcx, pcy, pr, 0, Math.PI * 2); g.clip();
  g.lineWidth = 6; g.strokeStyle = C.cyan; g.shadowColor = C.cyan; g.shadowBlur = 28;
  g.beginPath(); g.arc(pcx, pcy, pr - 2, Math.PI * 1.32, Math.PI * 1.68); g.stroke();
  g.restore();

  // Header: F mark + wordmark, category tag top-right.
  drawMark(g, M, 64, 0.82);
  text(g, "FOUNDERS", M + 96, 82, `800 24px ${DISPLAY}`, C.ice, "left", "3px");
  text(g, "LEAGUE", M + 96, 110, `800 24px ${DISPLAY}`, C.ice, "left", "3px");
  const pcW = (g.font = `800 22px ${DISPLAY}`, g.letterSpacing = "4px", g.measureText("PEOPLE'S CHOICE").width);
  g.strokeStyle = "rgba(120,190,255,.38)"; g.lineWidth = 2;
  slant(g, W - M - pcW - 44, 62, pcW + 44, 48, 0.4); g.stroke();
  text(g, "PEOPLE'S CHOICE", W - M - 22, 94, `800 22px ${DISPLAY}`, C.ice, "right", "4px");

  // AWARDS 2026, like the posters.
  const awardsFont = (px: number) => `italic 900 ${px}px ${DISPLAY}`;
  const titlePx = fit(g, "AWARDS 2026", awardsFont, 150, 90, W - 2 * M);
  const aw = text(g, "AWARDS", M - 4, 300, awardsFont(titlePx), C.cyan, "left", "0px");
  text(g, "2026", M - 4 + aw + titlePx * 0.28, 300, awardsFont(titlePx), C.ice, "left", "0px");

  // Portrait plate.
  const px = M, py = 360, pw = 420, ph = 500, pr2 = 6;
  const img = await loadImage(n.photo);
  g.save();
  g.beginPath(); g.roundRect(px, py, pw, ph, pr2); g.clip();
  const plate = g.createLinearGradient(px, py, px + pw, py + ph);
  plate.addColorStop(0, "#0c2552"); plate.addColorStop(1, C.space1);
  g.fillStyle = plate; g.fillRect(px, py, pw, ph);
  if (img) {
    const s = Math.max(pw / img.width, ph / img.height);
    g.drawImage(img, px + (pw - img.width * s) / 2, py + (ph - img.height * s) / 2, img.width * s, img.height * s);
  } else {
    const glow = g.createRadialGradient(px + pw / 2, py + ph * 0.45, 10, px + pw / 2, py + ph * 0.45, pw * 0.7);
    glow.addColorStop(0, "rgba(47,212,255,.22)"); glow.addColorStop(1, "rgba(47,212,255,0)");
    g.fillStyle = glow; g.fillRect(px, py, pw, ph);
    const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2);
    text(g, initials, px + pw / 2, py + ph / 2 + 62, `italic 900 180px ${DISPLAY}`, C.ice, "center");
  }
  const shade = g.createLinearGradient(0, py + ph * 0.6, 0, py + ph);
  shade.addColorStop(0, "rgba(3,8,20,0)"); shade.addColorStop(1, "rgba(3,8,20,.55)");
  g.fillStyle = shade; g.fillRect(px, py, pw, ph);
  g.restore();
  g.strokeStyle = img ? "rgba(120,190,255,.38)" : C.cyan; g.lineWidth = 2;
  g.beginPath(); g.roundRect(px + 1, py + 1, pw - 2, ph - 2, pr2); g.stroke();

  // Text column.
  const tx = px + pw + 48, tw = W - M - tx;
  const nameFont = (s: number) => `800 ${s}px ${DISPLAY}`;
  const words = name.split(" ");
  const longest = words.reduce((a, b) => (a.length > b.length ? a : b), "");
  const namePx = fit(g, longest, nameFont, 66, 40, tw);
  let y = py + namePx * 0.82;
  for (const w of words) { text(g, w, tx, y, nameFont(namePx), C.ice); y += namePx * 1.06; }
  y += 10;
  g.fillStyle = C.cyan; slant(g, tx, y - 4, 56, 8, 1); g.fill();
  y += 46;
  text(g, n.company, tx, y, `700 32px ${BODY}`, C.cyan);
  y += 40;
  for (const line of wrap(g, t.cat[n.category], `500 26px ${BODY}`, tw, 2)) { text(g, line, tx, y, `500 26px ${BODY}`, C.text2); y += 34; }
  y += 24;
  for (const line of wrap(g, n.tagline[lang], `400 30px ${BODY}`, tw, 4)) { text(g, line, tx, y, `400 30px ${BODY}`, C.ice); y += 42; }

  // "I voted" crystal badge, overlapping the portrait's lower edge.
  if (voted) {
    const bw = 300, bh = 74, bx = px + pw - 210, by = py + ph - 46;
    g.save();
    g.shadowColor = "rgba(47,212,255,.55)"; g.shadowBlur = 36;
    const crystal = g.createLinearGradient(bx, by, bx + bw, by + bh);
    crystal.addColorStop(0, "#8be9ff"); crystal.addColorStop(0.45, C.cyan); crystal.addColorStop(1, C.blue);
    g.fillStyle = crystal; slant(g, bx, by, bw, bh, 0.45); g.fill();
    g.restore();
    g.save(); slant(g, bx, by, bw, bh, 0.45); g.clip();
    g.fillStyle = "rgba(255,255,255,.35)";
    g.beginPath(); g.moveTo(bx + 33, by); g.lineTo(bx + bw * 0.55, by); g.lineTo(bx + bw * 0.42, by + bh * 0.45); g.lineTo(bx + 18, by + bh * 0.45); g.closePath(); g.fill();
    g.fillStyle = "rgba(3,8,20,.12)";
    g.beginPath(); g.moveTo(bx + bw * 0.62, by + bh); g.lineTo(bx + bw, by); g.lineTo(bx + bw, by + bh); g.closePath(); g.fill();
    g.restore();
    const vPx = fit(g, k.voted, (s) => `italic 900 ${s}px ${DISPLAY}`, 34, 20, bw - 90);
    text(g, k.voted, bx + bw / 2, by + bh / 2 + vPx * 0.36, `italic 900 ${vPx}px ${DISPLAY}`, C.space0, "center", "2px");
  }

  // Stats strip + QR.
  const sy = py + ph + 70;
  const qs = 196, qx = W - M - qs, qy = sy - 34;
  g.strokeStyle = "rgba(120,190,255,.16)"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(M, sy - 34); g.lineTo(qx - 40, sy - 34); g.stroke();
  const stats: [string, string][] = [[t.facts.place, `#${rank}`], [t.facts.votes, fmt(votes)]];
  let sx = M;
  for (const [label, value] of stats) {
    text(g, label.toUpperCase(), sx, sy + 8, `600 22px ${BODY}`, C.text2, "left", "3px");
    const vw = text(g, value, sx, sy + 82, `800 64px ${DISPLAY}`, C.ice);
    sx += Math.max(vw, 180) + 64;
  }
  if (rank === 1) text(g, t.leading, M, sy + 128, `600 24px ${BODY}`, C.cyan);

  const qc = document.createElement("canvas");
  await toCanvas(qc, nomineeUrl(n.id), { width: qs - 20, margin: 0, errorCorrectionLevel: "M", color: { dark: C.space0, light: C.ice } });
  g.fillStyle = C.ice; g.beginPath(); g.roundRect(qx, qy, qs, qs, 6); g.fill();
  g.drawImage(qc, qx + 10, qy + 10, qs - 20, qs - 20);
  text(g, k.scan, qx + qs / 2, qy + qs + 40, `800 26px ${DISPLAY}`, C.ice, "center", "1px");
  text(g, k.scanSub, qx + qs / 2, qy + qs + 72, `400 20px ${BODY}`, C.text2, "center");

  // Event line on the planet.
  text(g, k.event, W / 2, H - 70, `800 22px ${DISPLAY}`, C.ice, "center", "5px");
  text(g, k.demo, W / 2, H - 34, `400 18px ${BODY}`, C.text2, "center");

  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/png"));
}

export type ShareResult = "shared" | "downloaded" | "cancelled";

/** Native share sheet with the PNG when the device supports files, otherwise downloads it. */
export async function shareCard(n: Nominee, blob: Blob, lang: Lang): Promise<ShareResult> {
  const file = new File([blob], `${n.id}-peoples-choice.png`, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: `${n.name[lang]} · People's Choice`, text: shareText(n, lang), url: nomineeUrl(n.id) });
      return "shared";
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return "cancelled";
    }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return "downloaded";
}
