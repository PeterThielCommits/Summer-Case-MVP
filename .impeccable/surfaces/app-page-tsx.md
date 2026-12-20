---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface: People's Choice voting page

Scope: single route `/` (app/page.tsx). Mode: Persuade (the visitor decides and casts a vote). Audience and job: see PRODUCT.md. Proof: the live count itself (synthetic demo data, labeled). Constraints: Next.js, no backend, demo voting, mobile first. User priorities: mobile vote ritual and the live race weigh the same.

## Direction contract

THESIS: People's Choice is an official public ballot, printed like security paper. The page refuses the category default of black, gold and glossy photo grid: every nominee is a numbered ballot slip and the vote is an ink stamp pressed onto it.

OWN-WORLD: Cool security paper ground (pale grey-green, never cream) with fine guilloche rosettes and microtext rules. Cobalt intaglio ink carries type and lines; methyl-violet stamp ink is used only for votes cast. Slips have perforated stub edges, serial numbers and duotone ink portraits. Wide Archivo for display, Public Sans for reading.

STORY: The visitor sees the race and the time left at once, finds a nominee by search or category, opens the slip, stamps a vote, gets a numbered receipt, and shares the nominee's slip as an image or link.

FIRST VIEWPORT: A big wide title "People's Choice" over a guilloche seal, a countdown set as a serial-number counter, the live top three on a counting sheet, and the primary "Cast your vote" action that jumps to the ballot. On phones: title, countdown, then the action, with the top three in one row.

FORM: Official ballot. Position 4 of 7 in the grounded list (assigned). seed:6c3d7b053733dd56. Degraded roll (no challengers). The user chose it over Election night and The usual.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
