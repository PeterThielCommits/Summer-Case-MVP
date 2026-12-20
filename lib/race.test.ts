import { test } from "node:test";
import assert from "node:assert/strict";
import { NOMINEES } from "./data.ts";
import { standings, projected, matches, filterNominees, splitTime, weightedPick, receiptSerial } from "./race.ts";

const counts = Object.fromEntries(NOMINEES.map((n) => [n.id, n.votes]));

test("standings rank by votes and compute the gap to the next place", () => {
  const s = standings(NOMINEES, (n) => counts[n.id]);
  assert.equal(s[0].id, "amara-okafor");
  assert.equal(s[0].gapAbove, 0);
  assert.equal(s[1].gapAbove, counts[s[0].id] - counts[s[1].id] + 1);
  assert.ok(Math.abs(s.reduce((a, x) => a + x.share, 0) - 1) < 1e-9);
  assert.deepEqual(s.map((x) => x.rank), NOMINEES.map((_, i) => i + 1));
});

test("ties keep data order", () => {
  const s = standings(NOMINEES.slice(0, 3), () => 5);
  assert.deepEqual(s.map((x) => x.id), NOMINEES.slice(0, 3).map((n) => n.id));
});

test("projection adds pace for the hours left and never subtracts", () => {
  assert.equal(projected(100, 10, 3 * 3_600_000), 130);
  assert.equal(projected(100, 10, -5), 100);
});

test("search is accent and case insensitive across fields", () => {
  const mateo = NOMINEES.find((n) => n.id === "mateo-alvarez")!;
  assert.ok(matches(mateo, "alvarez"));
  assert.ok(matches(mateo, "BOGOTA crop"));
  assert.ok(!matches(mateo, "kelp"));
});

test("filter by category and sort", () => {
  const out = filterNominees(NOMINEES, { query: "", category: "Fintech", sort: "votes", counts, rising: {} });
  assert.deepEqual(out.map((n) => n.id), ["lukas-brenner", "david-mensah"]);
  const az = filterNominees(NOMINEES, { query: "", category: "All", sort: "name", counts, rising: {} });
  assert.equal(az[0].name, "Amara Okafor");
});

test("splitTime clamps past deadlines to zero", () => {
  assert.deepEqual(splitTime(90_061_000), { days: 1, hours: 1, minutes: 1, seconds: 1 });
  assert.deepEqual(splitTime(-1), { days: 0, hours: 0, minutes: 0, seconds: 0 });
});

test("weightedPick respects weights", () => {
  assert.equal(weightedPick([1, 3], 0.2), 0);
  assert.equal(weightedPick([1, 3], 0.3), 1);
  assert.equal(weightedPick([1, 3], 0.9999), 1);
});

test("receipt serial format", () => {
  assert.match(receiptSerial(6, 1_766_000_000_000), /^PC26-0007-[0-9A-Z]{4}$/);
});
