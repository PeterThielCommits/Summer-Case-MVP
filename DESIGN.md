---
name: People's Choice · Founders League Awards 2026
description: The public vote, printed as an official ballot on security paper.
colors:
  security-paper: "#eef2ee"
  paper-deep: "#e1e8e3"
  slip-white: "#f9fbf9"
  cobalt-ink: "#1f2f86"
  cobalt-ink-soft: "#39468f"
  cobalt-ink-deep: "#16226a"
  rule-line: "rgb(31 47 134 / 0.2)"
  rule-line-strong: "rgb(31 47 134 / 0.55)"
  stamp-violet: "#6c2fae"
  plate-cobalt: "#172263"
  plate-raised: "#22307d"
  on-plate: "#e8ecf8"
  on-plate-soft: "#b4bde8"
  stamp-on-plate: "#c9a6f2"
  tally-green: "#8fe3b3"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 10.5vw, 6rem)"
    fontWeight: 820
    lineHeight: 0.88
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5.5vw, 3.4rem)"
    fontWeight: 780
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 780
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  numeral:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 750
    lineHeight: 1
    fontVariation: "'wdth' 100"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Public Sans Variable, Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum'"
  label:
    fontFamily: "Public Sans Variable, Public Sans, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.1em"
  microtext:
    fontFamily: "Public Sans Variable, Public Sans, system-ui, sans-serif"
    fontSize: "7px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.32em"
rounded:
  hair: "2px"
  portrait: "50%"
spacing:
  gutter: "clamp(1rem, 3vw, 2rem)"
  section: "clamp(3.5rem, 7vw, 6rem)"
  slip-gap: "clamp(1rem, 2vw, 1.75rem)"
  container: "1320px"
  masthead: "60px"
components:
  button-ink:
    backgroundColor: "{colors.cobalt-ink}"
    textColor: "{colors.security-paper}"
    rounded: "{rounded.hair}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.cobalt-ink-deep}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.hair}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  vote:
    backgroundColor: "{colors.cobalt-ink}"
    textColor: "{colors.security-paper}"
    rounded: "{rounded.hair}"
    height: "44px"
  vote-armed:
    backgroundColor: "{colors.stamp-violet}"
    textColor: "{colors.security-paper}"
  vote-mine:
    backgroundColor: "rgb(108 47 174 / 0.08)"
    textColor: "{colors.stamp-violet}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.hair}"
    padding: "0.35rem 0.85rem"
    height: "40px"
  chip-pressed:
    backgroundColor: "{colors.cobalt-ink}"
    textColor: "{colors.security-paper}"
  search-input:
    backgroundColor: "{colors.slip-white}"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.hair}"
    padding: "0 2.6rem"
    height: "46px"
  slip:
    backgroundColor: "{colors.slip-white}"
    textColor: "{colors.cobalt-ink}"
    typography: "{typography.title}"
  count-row:
    backgroundColor: "{colors.plate-raised}"
    textColor: "{colors.on-plate}"
    rounded: "{rounded.hair}"
    height: "68px"
  count-row-podium:
    backgroundColor: "{colors.on-plate}"
    textColor: "{colors.plate-cobalt}"
---

# Design System: People's Choice · Founders League Awards 2026

## Overview

**Creative North Star: "The Official Ballot"**

The page is a public ballot printed on security paper. A pale grey-green ground carries hairline fibres, guilloche rosettes and a microtext rule; one cobalt intaglio ink does all the reading work; and a single violet stamp ink marks the act of voting. Every nominee is a numbered slip with a perforated stub, the countdown is a numbering-machine counter, and the live count is printed in reverse on a cobalt plate. The vote is not a click on a card but a stamp pressed onto a slip, which then leaves a serial-numbered receipt.

The world refuses the awards-show default: no black, no gold, no glossy photo grid, no cream "premium" paper. Portraits are pressed into ink as duotones, so twelve different photographs read as one printed sheet. Decoration exists only where security printing would put it (rosettes, wave bands, microtext, perforations), and it stays at hairline weight so type and numbers win.

**Key Characteristics:**
- Cool security-paper ground with crossing hairline fibres; never cream, never white.
- One ink (cobalt) for type, rules, buttons and portraits; violet appears only as stamp ink.
- Wide Archivo display against plain Public Sans reading text; all numbers tabular.
- Square, printed edges (2px corners), 1 to 1.5px ink rules, perforations instead of card chrome.
- One reversed section: the count, set on a cobalt plate.

## Colors

A two-ink print job on tinted security stock: cobalt for everything that is read, violet for everything that is voted.

### Primary
- **Cobalt Intaglio Ink** (#1f2f86): all text, rules, primary buttons, pressed chips, progress bars, the guilloche seal, and the duotone base under every portrait.
- **Soft Cobalt** (#39468f): secondary text (leads, metadata, descriptions, captions).
- **Deep Cobalt** (#16226a): hover state of ink buttons and the dark end of the counter wheels.
- **Rule Lines** (rgb(31 47 134 / 0.2) and rgb(31 47 134 / 0.55)): hairline dividers and quiet borders; the strong variant for input and outline-button borders.

### Secondary
- **Methyl-Violet Stamp** (#6c2fae): the vote. Hold-to-stamp fill, armed vote button, the COUNTED stamp, the "your vote" state, the receipt serial, and the interaction marks that belong to the voter's hand (focus ring, text caret, selection).
- **Stamp on Plate** (#c9a6f2): the same stamp ink lightened to read on the cobalt plate ("your vote" in the count and feed).

### Tertiary
- **Tally Green** (#8fe3b3): live arrivals on the plate only (the live dot, "+1" in the ballot feed, rank gains). Never on paper.

### Neutral
- **Security Paper** (#eef2ee): page ground, with the fibre pattern laid over it.
- **Deep Paper** (#e1e8e3): perforation holes.
- **Slip White** (#f9fbf9): slips, the counter frame, the podium sheet, inputs and the nominee sheet.
- **Cobalt Plate** (#172263) and **Raised Plate** (#22307d): the count section, the receipt bar, and rows on the plate.
- **On Plate** (#e8ecf8) and **Soft On Plate** (#b4bde8): reversed type on the plate.

### Named Rules
**The Stamp Ink Rule.** Violet means the voter's own hand: casting, confirming, having voted, and the focus or caret mark that shows where that hand is. It never decorates, never labels a category, and never marks a leader.

**The One Ink Rule.** Every non-vote element prints in cobalt or a tint of it; a new hue needs a printing reason, and the only one granted so far is tally green on the plate.

## Typography

**Display Font:** Archivo Variable at width 125 (wide), with Archivo and system-ui fallbacks; heavy (750 to 850) and tightly tracked, like a ballot heading engraved across the sheet.
**Body Font:** Public Sans Variable with system-ui fallback; civic, plain and legible at small sizes. Tabular numerals are on page-wide.

### Hierarchy
- **Display** (820, clamp(3.4rem, 10.5vw, 6rem), 0.88, -0.035em, wide): the hero title only.
- **Headline** (780, clamp(2.1rem, 5.5vw, 3.4rem), 0.95, -0.03em, wide): section titles (ballot, count, rules).
- **Title** (780, 1.45rem, 1.05, -0.02em, wide): nominee names on slips; the sheet name scales to clamp(1.9rem, 6vw, 2.5rem).
- **Numeral** (750, 1.35rem, width 100): vote totals, counter wheels, ranks; display face at normal width so digits stay compact.
- **Body** (400, 1rem, 1.55): reading text; leads run 1.05 to 1.2rem in Soft Cobalt, measure capped near 34rem.
- **Label** (700, 0.74rem, 0.1em tracking, uppercase): slip stubs, counter units, fact labels; the printed form fields of the ballot.
- **Microtext** (7px, 0.32em tracking, uppercase, 55% opacity): the repeating security line under the masthead; decorative and hidden from assistive tech.

### Named Rules
**The Two Widths Rule.** Archivo is wide (125) for words and normal (100) for numbers; never set reading text in Archivo or headings in Public Sans.

## Layout

Content sits in a 1320px container with fluid gutters (clamp(1rem, 3vw, 2rem)) and generous section padding (clamp(3.5rem, 7vw, 6rem)). The masthead is a sticky 60px bar (56px on phones); the ballot tools bar sticks beneath it on wider screens. The hero is a 1.15 : 0.85 two-column grid (title, counter, actions against the seal and podium) that stacks at 900px, where the seal moves behind the copy at 32% opacity. Slips fill an auto-fill grid with a 300px minimum and a clamp(1rem, 2vw, 1.75rem) gap; under 640px each slip becomes a compact row with a 92px portrait beside the name. The count is a board plus a 280px feed column, stacking at 1080px. Breakpoints: 1080px, 900px, 640px.

## Elevation & Depth

Mostly flat print: depth comes from paper stock (slip white on security paper) and ink rules. Soft cobalt-tinted shadows lift paper objects that sit on the sheet.

**Shadow Vocabulary:**
- `0 1px 0 rgb(31 47 134 / 0.08), 0 18px 32px -26px rgb(23 34 99 / 0.5)`: resting slip.
- `0 1px 0 rgb(31 47 134 / 0.1), 0 26px 40px -26px rgb(23 34 99 / 0.6)`: hovered slip (with a 2px lift).
- `0 18px 40px -24px rgb(23 34 99 / 0.45)`: podium sheet over the seal.
- `0 10px 22px -12px rgb(23 34 99 / 0.7)`: ink button hover.
- `0 24px 48px -20px rgb(10 16 60 / 0.6)`: floating receipt bar.
- `inset 0 0 0 3px #f9fbf9, inset 0 0 0 4px rgb(31 47 134 / 0.2)`: the counter's double printed frame.

### Named Rules
**The Paper Shadow Rule.** Shadows are long, soft, negative-spread and tinted cobalt; they suggest a sheet lying on a sheet, never a floating card.

## Shapes

Corners are printed, not rounded: 2px everywhere on buttons, inputs, chips, rows and focus rings. The only round forms are portraits in the podium, count and receipt (50%), the guilloche seal and the stamp. Borders are ink rules at 1px (hairline) or 1.5px (controls and framed objects). Slips carry a perforation line of 11px-pitch dots under the stub and half-circle notches cut into both edges at the tear line. Empty states use a dashed strong rule.

## Components

### Buttons
Printed ink blocks. **Ink** (Cobalt fill, paper text, 1.5px ink border, 48px min height, weight 650) for the primary action; hover deepens to Deep Cobalt with a 1px lift and paper shadow. **Line** (transparent, strong rule border) for secondary; hover inks the border and adds a 5% cobalt wash. **Icon** buttons are 44px squares with a hairline border. On the plate, the ink button inverts to On Plate fill with Plate text.

### Vote (Signature)
The hold-to-stamp button. Cobalt at rest with a "hold to stamp" hint; holding for 650ms sweeps a violet fill left to right; a tap arms it (violet with a small nudge) and a second tap within 4s confirms. Cast: violet text on an 8% violet wash with a violet border ("Your vote"). Spent or closed: transparent with a hairline border and Soft Cobalt text.

### Slip (Signature)
The nominee card as a ballot slip: Slip White, hairline ink border, resting paper shadow. A stub row carries the serial (No. 01), category and standing in uppercase Label type, separated from the body by the perforation and edge notches. Body: 4:3 duotone portrait, wide name, company line, tagline, clamped description, tally (Numeral total, gap to the next place, a 4px cobalt progress bar), then the vote and icon actions. Once voted, the border turns violet and the COUNTED stamp is pressed on at -14deg.

### Stamp
A rough-edged violet rubber stamp (SVG with turbulence displacement): double ring, circular legend, COUNTED, and the ballot serial. It lands with a scale-down from 2.2x and blur, at about 88% opacity.

### Counter
The countdown as a numbering machine: a Slip White frame with a double printed rule, unit labels in tracked Label type, and each digit on its own cobalt wheel with a mid-split gradient.

### Chips and Search
Category chips are 40px hairline-bordered tags; pressed chips fill with cobalt. Search is a 46px Slip White field with a strong rule border, violet caret, and on focus an ink border plus a 3px violet halo.

### Count Board
The count is printed in reverse on the cobalt plate with faint concentric line fields. Rows are 68px Raised Plate bars on a 76px pitch that slide to their new rank; the top three invert to On Plate with Plate text. The voter's own row gets a 2px inset violet outline. A segmented Now / Projected control and a live toggle use On Plate rules at 45%. The feed lists arrivals between dashed plate rules with tally-green "+1" marks.

### Nominee Sheet and Receipt
The sheet is a Slip White panel sliding from the right (from the bottom on phones) behind a cobalt-tinted backdrop, edged with a 1.5px ink rule; its facts grid uses Label over Numeral. The receipt is a floating plate-cobalt bar with the voter's portrait, the serial, share and undo.

### Guilloche and Microtext
Rosettes are hypotrochoid rings generated in code and stroked at 0.5 to 0.6 units in cobalt; the hero seal turns once every 240s. The microtext line repeats the award name under the masthead. Both are aria-hidden.

## Do's and Don'ts

### Do:
- **Do** print every reading element in Cobalt Intaglio Ink (#1f2f86) or Soft Cobalt (#39468f) on Security Paper (#eef2ee) or Slip White (#f9fbf9).
- **Do** reserve Methyl-Violet Stamp (#6c2fae) for casting, confirming and having voted, plus the focus ring, caret and selection.
- **Do** set headings in Archivo at width 125 and numbers in Archivo at width 100 with tabular figures.
- **Do** keep corners at 2px and borders at 1px or 1.5px ink rules.
- **Do** press portraits into ink as duotones (grayscale image screened over cobalt) so the set reads as one print run.
- **Do** keep guilloche, wave bands and microtext at hairline weight and aria-hidden.
- **Do** confine Tally Green (#8fe3b3) to live-arrival marks on the cobalt plate.

### Don't:
- **Don't** use black, gold, cream paper or full-colour glossy photography; that is the awards-show default this world refuses.
- **Don't** use violet for categories, leaders, promotions or decoration.
- **Don't** round cards or buttons beyond 2px or add glossy, glassy or neon effects.
- **Don't** add hard offset shadows; shadows are soft, negative-spread and cobalt-tinted.
- **Don't** put small uppercase kickers above headings; uppercase Label type belongs to ballot fields (stubs, units, fact labels) only.
- **Don't** introduce colours outside the token set as raw hex in components.
