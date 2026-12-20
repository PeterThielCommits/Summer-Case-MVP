---
name: People's Choice · Founders League Awards 2026
description: The public vote for the Founders League Awards, held as an awards night in orbit.
colors:
  space-0: "#030814"
  space-1: "#06142c"
  space-2: "#0a2147"
  space-3: "#10306a"
  cyan: "#2fd4ff"
  cyan-lit: "#6fe2ff"
  blue: "#1d6cff"
  ice: "#eaf6ff"
  text-2: "#9fb3d1"
  text-3: "#7a90b3"
  line: "rgba(120, 190, 255, 0.16)"
  line-strong: "rgba(120, 190, 255, 0.38)"
typography:
  display:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(2.9rem, 7.2vw, 5.9rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  display-awards:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(1.6rem, 3.6vw, 2.9rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.2rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.3rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Onest Variable, Onest, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum'"
  label:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  r: "4px"
  r-lg: "8px"
  slant-corner: "3px"
  pill: "999px"
spacing:
  pad: "clamp(1rem, 4vw, 2.5rem)"
  wrap: "1240px"
  mast-h: "64px"
  section: "clamp(4rem, 9vw, 7rem)"
  touch: "44px"
components:
  button-primary:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.space-0}"
    typography: "{typography.label}"
    rounded: "{rounded.slant-corner}"
    padding: "0 1.5rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cyan-lit}"
  button-line:
    backgroundColor: "rgba(10, 33, 71, 0.35)"
    textColor: "{colors.ice}"
    typography: "{typography.label}"
    rounded: "{rounded.slant-corner}"
    padding: "0 1.5rem"
    height: "48px"
  vote-button:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.space-0}"
    typography: "{typography.label}"
    rounded: "{rounded.slant-corner}"
    padding: "0 1.25rem"
    height: "48px"
  vote-button-armed:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.space-0}"
  vote-button-mine:
    backgroundColor: "rgba(47, 212, 255, 0.1)"
    textColor: "{colors.cyan}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.text-2}"
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "40px"
  chip-active:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.space-0}"
  nominee-card:
    backgroundColor: "{colors.space-1}"
    textColor: "{colors.ice}"
    rounded: "{rounded.r-lg}"
    padding: "1rem 1.15rem 1.15rem"
  search-input:
    backgroundColor: "rgba(6, 20, 44, 0.6)"
    textColor: "{colors.ice}"
    rounded: "{rounded.r}"
    padding: "0 0.9rem 0 1rem"
    height: "52px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.text-2}"
    rounded: "{rounded.r}"
    size: "44px"
---

# Design System: People's Choice · Founders League Awards 2026

## Overview

**Creative North Star: "The Awards Night in Orbit"**

The page is the Founders League Awards gala staged above a lit planet horizon. Everything sits in deep space navy; the only light source with a colour is the cyan of the F mark's middle bar, and it is spent on what the visitor should do or read next: the vote, the leader, the time left. A real WebGL crystal trophy carrying the F turns above the planet arc, so the hero is an object, not a photograph or an illustration.

The brand's geometry does the decorating. The F is two italic parallelograms, so the system cuts its actions, counters, rank tags and accent rules on the same slant (skewX(-14deg)). Glass belongs only where the brand itself uses crystal: the trophy and the vote mark. Panels are flat navy with hairline cyan-tinted rules, never frosted glass cards.

The world refuses the generic dark award template (gold, laurels, a glossy photo grid) and the ballot-on-security-paper world it replaced.

**Key Characteristics:**
- Space navy ground (#030814 to #10306a), one cyan accent, ice-white type.
- Montserrat heavy uppercase display with an italic cyan "AWARDS"; Onest for reading; tabular numerals everywhere.
- Parallelogram cuts from the F mark on buttons, counters, rank tags and accent bars.
- A real-time 3D crystal trophy over a planet horizon and Almaty ridge, with a static SVG fallback.
- Hairline rules and tonal navy layering; shadow only as cyan glow or deep ambient drop.

## Colors

A night-sky palette: four steps of navy, one cyan with its lit hover, one deeper blue used only inside gradients, and ice white.

### Primary
- **Atmosphere Cyan** (#2fd4ff): the F mark's middle bar. Primary and vote buttons, active chips and pressed toggles, the leader's rank tag, countdown label, live dot, focus rings, selection, caret, vote mark and receipt headings.
- **Lit Cyan** (#6fe2ff): hover state of cyan fills only.

### Secondary
- **Horizon Blue** (#1d6cff): never a fill on its own. It is the far end of the tally bar gradient (blue to cyan), the hero's bottom glow, the planet limb and the trophy base ring.

### Neutral
- **Space 0** (#030814): page ground, text on cyan.
- **Space 1** (#06142c): cards, sheets, dialogs, the compare tray.
- **Space 2** (#0a2147): raised chips and the bottom of the 3D sky.
- **Space 3** (#10306a): portrait backdrop, active segmented control, scrollbar.
- **Ice** (#eaf6ff): primary text, the F mark's top bar and stem, the vote fill while holding.
- **Mist** (#9fb3d1): secondary text, 8.6:1 on Space 1.
- **Dim Mist** (#7a90b3): placeholders, disabled vote text, footnotes, 5.6:1 on Space 1.
- **Hairline** (rgba(120, 190, 255, 0.16)) and **Hairline Strong** (rgba(120, 190, 255, 0.38)): every border and divider.

### Named Rules
**The One Light Rule.** Cyan is the only accent. If a second hue appears, it must be a shade of the navy-to-blue sky, and it never carries meaning alone.

**The F Bar Rule.** The cyan fill marks the single next action or the current winner in a region. Two cyan-filled buttons never sit side by side; the secondary action is the line button.

## Typography

**Display Font:** Montserrat Variable (with Montserrat, sans-serif), heavy weights 800 to 900, uppercase for titles and labels, italic 900 for "AWARDS", rank numbers and portrait monograms.
**Body Font:** Onest Variable (with Onest, sans-serif), 400 to 600, with tabular numerals set on body.

### Hierarchy
- **Display** (900, clamp(2.9rem, 7.2vw, 5.9rem), line-height 0.9, -0.03em, uppercase): "People's Choice" in the hero only.
- **Display Awards** (800, clamp(1.6rem, 3.6vw, 2.9rem), +0.02em): "AWARDS 2026", with "AWARDS" in italic 900 cyan.
- **Headline** (900, clamp(2rem, 4.4vw, 3.2rem), line-height 1, -0.02em, uppercase): section h2.
- **Title** (800, 1.35rem, line-height 1.15): nominee names on cards; the sheet name runs 900 at clamp(1.6rem, 4vw, 2.3rem) in sentence case.
- **Numeral** (800, clamp(1.7rem, 3vw, 2.3rem), tabular): countdown digits; vote counts use the same face at 1 to 1.5rem.
- **Body** (400, 1rem, line-height 1.55): descriptions and notes, held to 65ch in sheets.
- **Label** (800, 0.74 to 0.86rem, +0.08 to 0.14em, uppercase): buttons, lockup words, vote mark, receipt and panel headings.

### Named Rules
**The Italic Is the Brand Rule.** Italic is reserved for the brand's slanted voice: "AWARDS", rank numerals and monograms. Body copy is never italic.

## Layout

A single centred column at 1240px max with fluid side padding (clamp(1rem, 4vw, 2.5rem)) and a 64px sticky masthead (58px under 760px). Sections open with clamp(4rem, 9vw, 7rem) of top space. The hero fills the first viewport: copy left (max 37rem), the 3D scene masked in from the right 62%, the top-three podium along the bottom edge. Nominee cards fill an auto grid of min 290px columns at a 1.25rem gap. The count section pairs the live board with a 300px feed.

Breakpoints: 1020px (nav hides, count stacks) and 760px (phone: the trophy moves above the title at 44svh with a bottom mask, podium becomes a list, sheets and dialogs dock to the bottom edge; 639px for the compare tray and dialog). Interactive targets are at least 44px.

## Elevation & Depth

Depth comes from tonal navy layering and hairline rules first. Shadows are either a deep ambient drop on floating things or a cyan glow on lit things; there are no hard offset shadows. The 3D scene carries the real depth.

### Shadow Vocabulary
- **Cyan lift** (`0 10px 30px -12px rgba(47, 212, 255, 0.7)`): the primary button.
- **Card hover** (`0 30px 60px -30px rgba(0, 0, 0, 0.8)`): a card under the pointer.
- **Chosen card** (`0 0 0 1px #2fd4ff, 0 24px 60px -28px rgba(47, 212, 255, 0.55)`): the card the visitor voted for.
- **Floating panel** (`0 24px 60px -20px rgba(0, 0, 0, 0.9)`): the receipt toast and compare tray.
- **Glass glow** (`drop-shadow(0 2px 8px rgba(47, 212, 255, 0.6))`): the F on the vote mark.

### Named Rules
**The Crystal Only Rule.** Translucent, refractive surfaces appear only on the trophy and the vote mark. The masthead blurs the page behind it for legibility; no other panel uses backdrop blur.

## Shapes

Small, firm corners: 4px for inputs, icon buttons, counters and dialogs, 8px for cards, podium items and sheets, full pills for filter chips and the segmented control, circles for portraits in rows and the star toggle. The signature shape is the brand parallelogram: buttons, the vote button, countdown cells and rank tags draw their fill on a `::before` skewed to -14deg with 3px corners, so the hit area and focus ring stay rectangular. Accent bars (the compare tray tab, the share card rule) are parallelogram clips.

## Components

### Buttons
Slanted and decisive. All share 48px height, Montserrat 800 at 0.86rem, +0.08em uppercase.
- **Primary:** cyan parallelogram, Space 0 text, cyan lift shadow; hover Lit Cyan, active 1px drop.
- **Line:** Hairline Strong outline on a faint navy fill, ice text; hover turns the outline cyan with an 8% cyan wash.
- **Small** variant: 40px, 0.74rem. **Ghost:** unslanted, Mist text, 40px. **Icon button:** 44px square, 4px corners, hairline; pressed fills cyan.

### Vote Button (signature)
Press and hold 650ms to cast: an ice fill sweeps left to right inside the cyan parallelogram. A click or Enter arms it instead (ice fill, pulsing cyan ring) and a second activation confirms; it stays armed with no time limit until blur or Escape. Once cast it becomes an outlined cyan "your vote" state; spent and closed states are disabled with Dim Mist text on a hairline outline. Large variant: 56px, min 14rem.

### Chips and Toggles
Pill chips (40px, hairline, Mist text) for nominations and the shortlist; active fills cyan with Space 0 text at 600. The segmented control is a pill track with a Space 3 active segment.

### Nominee Card
Space 1 to #050f22 gradient, 8px corners, hairline border, 5:4 portrait with a navy fade at the base, slanted rank tag top-left (cyan for the leader), star toggle top-right. Body: title name, company line, the nomination in cyan sentence case below them, tagline, three-line clamped description, tabular tally with a 4px blue-to-cyan bar, then vote, compare and share actions. On mouse it tilts up to 7deg in perspective; touch and reduced motion stay flat. The leader gets a 40% cyan border; the voted card a full cyan ring and a one-shot expanding cyan pulse.

### Search
52px field, Hairline Strong border, 4px corners, translucent Space 1 fill, cyan border on focus, cyan caret, keyboard hint chip and a clear button.

### Countdown
Four slanted cells (min 4.4rem) with a Space 3 to Space 1 gradient, numeral digits, Mist units, cyan uppercase label above.

### Vote Mark (signature)
The confirmation: a cyan-tinted strip with the ice F mark, "vote cast" label in cyan and the receipt serial. It wipes in left to right and a single light sweep crosses it once, then it rests. It lands on a clear strip of the card, never over text.

### Crystal Trophy (signature)
WebGL (react-three-fiber): a faceted, transmissive crystal spike (ior 1.5, cyan attenuation) with two smaller shards, the F mark lit inside, a dark metal base with a cyan ring, over a planet with a cyan-to-blue atmosphere rim and a snow-capped ridge. Camera fov 32, dpr capped at 1.75. It renders on demand under reduced motion, pauses off screen or in a hidden tab, and falls back to a static SVG trophy without WebGL.

### Masthead, Receipt, Sheet, Compare
The masthead is 82% Space 0 with a 12px backdrop blur and a hairline base. The receipt toast floats bottom-centre on Space 1 with a 50% cyan border. The nominee sheet and the head-to-head dialog are native dialogs on Space 1 with Hairline Strong borders, docking to the bottom on phones. The compare tray carries a cyan parallelogram tab on its top edge.

### Share Card
The canvas share image repeats the world: starfield, planet arc, F lockup, italic "AWARDS 2026" with cyan "AWARDS", a portrait plate, a cyan slant rule and a crystal "I voted" badge, all in the palette above.

## Do's and Don'ts

### Do:
- **Do** keep the ground in the navy steps (#030814, #06142c, #0a2147, #10306a) and the type in ice (#eaf6ff) and Mist (#9fb3d1).
- **Do** spend cyan (#2fd4ff) on one action or one winner per region; hover to #6fe2ff.
- **Do** cut actions and counters on the brand slant (skewX(-14deg) on a `::before`) so focus rings stay rectangular.
- **Do** set titles and labels in Montserrat 800 to 900 uppercase and reading text in Onest with tabular numerals.
- **Do** give every 3D or animated element a reduced-motion path and a static fallback.

### Don't:
- **Don't** introduce gold, laurels, a second accent colour or paper textures.
- **Don't** use glassmorphism panels; crystal belongs to the trophy and the vote mark only.
- **Don't** use hard offset shadows; depth is tonal layering, ambient drops or cyan glow.
- **Don't** italicise body copy, or set display type in anything but Montserrat.
- **Don't** present real people from the league's materials as nominees; demo data is labeled.
