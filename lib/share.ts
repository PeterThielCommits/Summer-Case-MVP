import type { Nominee } from "./data";
import { rosette } from "./guilloche";
import { fmt } from "./race";

const INK = "#1f2f86";
const PAPER = "#eef2ee";
const STAMP = "#6c2fae";
const CYAN = "#0a7fa8";

export const nomineeUrl = (id: string) => `${location.origin}${location.pathname}#nominee=${id}`;

export const shareText = (n: Nominee) =>
  `I'm backing ${n.name} (${n.company}) for People's Choice at Founders League Awards 2026. Cast your vote:`;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Draws the nominee's ballot slip as a 1080×1350 PNG for stories and feeds. */
export async function renderShareCard(n: Nominee, rank: number, votes: number, voted: boolean): Promise<Blob> {
  await document.fonts.ready;
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.fontStretch = "expanded"; // match the page's wide Archivo
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H);

  // Guilloche rosette behind the portrait.
  g.save(); g.beginPath(); g.rect(62, 62, W - 124, H - 124); g.clip(); g.translate(W - 760, 120); g.strokeStyle = "rgba(31,47,134,.16)"; g.lineWidth = 1.2;
  for (const d of rosette(820)) g.stroke(new Path2D(d));
  g.restore();

  g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(48, 48, W - 96, H - 96);
  g.lineWidth = 1; g.strokeRect(60, 60, W - 120, H - 120);

  lockup(g, 580, 196);

  g.fillStyle = INK;
  g.font = "600 26px 'Public Sans Variable', sans-serif";
  g.fontStretch = "normal";
  g.fillText("FOUNDERS LEAGUE AWARDS 2026 · PEOPLE'S CHOICE", 100, 130);
  g.textAlign = "right"; g.fillText(rank === 1 ? "Leading" : `Place ${rank}`, W - 100, 130); g.textAlign = "left";

  // Portrait in ink duotone; falls back to a monogram if the photo cannot load.
  const px = 100, py = 180, pw = 400, ph = 500;
  const img = await loadImage(n.photo);
  g.fillStyle = "#d9e0e4"; g.fillRect(px, py, pw, ph);
  if (img) {
    g.save(); g.filter = "grayscale(1) contrast(1.1)";
    const s = Math.max(pw / img.width, ph / img.height);
    g.beginPath(); g.rect(px, py, pw, ph); g.clip();
    g.drawImage(img, px + (pw - img.width * s) / 2, py + (ph - img.height * s) / 2, img.width * s, img.height * s);
    g.filter = "none"; g.globalCompositeOperation = "screen"; g.fillStyle = INK; g.fillRect(px, py, pw, ph);
    g.restore();
  } else {
    g.fillStyle = INK; g.fillRect(px, py, pw, ph);
    g.fillStyle = PAPER; g.font = "800 160px 'Archivo Variable', sans-serif"; g.textAlign = "center";
    g.fillText(n.name.split(" ").map((w) => w[0]).join(""), px + pw / 2, py + ph / 2 + 64); g.textAlign = "left";
  }
  g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(px, py, pw, ph);

  g.fillStyle = INK; g.fontStretch = "expanded";
  g.font = "800 80px 'Archivo Variable', sans-serif";
  const [first, ...rest] = n.name.split(" ");
  g.fillText(first, 100, 810); g.fillText(rest.join(" "), 100, 905);
  g.fontStretch = "normal"; g.font = "500 38px 'Public Sans Variable', sans-serif";
  g.fillText(`${n.company} · ${n.category} · ${n.city}`, 100, 975);
  g.font = "400 34px 'Public Sans Variable', sans-serif";
  wrap(g, n.tagline, 100, 1045, 860, 46);

  g.fillRect(100, 1150, W - 200, 2);
  g.fontStretch = "expanded"; g.font = "700 44px 'Archivo Variable', sans-serif";
  g.fillText(`${fmt(votes)} votes`, 100, 1220);
  g.fontStretch = "normal"; g.font = "500 30px 'Public Sans Variable', sans-serif"; g.textAlign = "right";
  g.fillText("Vote before 30 Dec, 19:00 UTC", W - 100, 1218); g.textAlign = "left";

  if (voted) stamp(g, 840, 520);
  return new Promise((r) => c.toBlob((b) => r(b!), "image/png"));
}

/** Founders League mark (italic F, viewBox 100×64) with its two-line wordmark. */
function lockup(g: CanvasRenderingContext2D, x: number, y: number) {
  g.save(); g.translate(x, y); g.scale(1.1, 1.1);
  g.fillStyle = INK; g.fill(new Path2D("M24 0H100L93.5 14H36.5L20.5 50H2Z"));
  g.fillStyle = CYAN; g.fill(new Path2D("M35 22H86L80 35H29Z"));
  g.restore();
  g.save(); g.fillStyle = INK; g.fontStretch = "expanded"; g.font = "850 32px 'Archivo Variable', sans-serif"; g.letterSpacing = "5px";
  g.fillText("FOUNDERS", x + 128, y + 22); g.fillText("LEAGUE", x + 128, y + 56);
  g.restore();
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  let line = "";
  for (const word of text.split(" ")) {
    if (g.measureText(line + word).width > max && line) { g.fillText(line.trim(), x, y); y += lh; line = ""; }
    line += word + " ";
  }
  g.fillText(line.trim(), x, y);
}

function stamp(g: CanvasRenderingContext2D, x: number, y: number) {
  g.save(); g.translate(x, y); g.rotate(-0.22); g.strokeStyle = STAMP; g.fillStyle = STAMP; g.globalAlpha = 0.85;
  g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 150, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 124, 0, Math.PI * 2); g.stroke();
  g.fontStretch = "expanded"; g.font = "800 54px 'Archivo Variable', sans-serif"; g.textAlign = "center"; g.fillText("I VOTED", 0, 12);
  g.fontStretch = "normal";
  g.font = "700 22px 'Public Sans Variable', sans-serif"; g.fillText("PEOPLE'S CHOICE 2026", 0, 56);
  g.restore();
}

export type ShareResult = "shared" | "downloaded" | "cancelled";

/** Native share sheet with the PNG when the device supports files, otherwise downloads it. */
export async function shareCard(n: Nominee, blob: Blob): Promise<ShareResult> {
  const file = new File([blob], `${n.id}-peoples-choice.png`, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: `${n.name} · People's Choice`, text: shareText(n), url: nomineeUrl(n.id) });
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
