const DAY = 86_400_000;

/**
 * When People's Choice closes. Before the gala it is the official time (eventAt); afterwards the demo keeps
 * working on a rolling daily window ending at the same clock time, flagged so the UI can say so.
 * forceClosed (from `?state=closed`) shows the closed/final view for review.
 */
export function deadline(now: number, eventAt: number, forceClosed = false): { at: number; demo: boolean; closed: boolean } {
  if (forceClosed) return { at: eventAt, demo: false, closed: true };
  if (now < eventAt) return { at: eventAt, demo: false, closed: false };
  const cycles = Math.ceil((now - eventAt) / DAY) || 1;
  return { at: eventAt + cycles * DAY, demo: true, closed: false };
}
