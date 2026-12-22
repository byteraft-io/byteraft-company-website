---
name: Byteraft
description: One small team that builds and runs the website, system, AI and IT for Hong Kong businesses with no IT staff.
colors:
  deep-green: "#0d3b34"
  green-2: "#164e45"
  green-3: "#1f6156"
  byteraft-amber: "#ffb03c"
  amber-2: "#f39b1c"
  amber-soft: "#fff0d6"
  on-amber: "#241600"
  sage: "#f3f6f2"
  sage-2: "#e9efe9"
  surface: "#ffffff"
  ink: "#13231f"
  ink-2: "#43554e"
  ink-3: "#5d6e67"
  line: "#d9e2dc"
  line-2: "#c5d2ca"
  on-green: "#edf5f0"
  on-green-2: "#b7d0c5"
  mint: "#d5ecdf"
  peach: "#fbdfcb"
  butter: "#f8ecc2"
  butter-ink: "#6b4f00"
  peach-ink: "#7a3a12"
  danger: "#b3261e"
typography:
  display:
    fontFamily: "Byteraft Display (Wix Madefor Display), Byteraft Hant (Noto Sans CJK HK Bold subset), PingFang HK, Noto Sans HK, Microsoft JhengHei, sans-serif"
    fontSize: "clamp(36px, 5.1vw, 62px)"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Byteraft Display (Wix Madefor Display), Byteraft Hant (Noto Sans CJK HK Bold subset), PingFang HK, sans-serif"
    fontSize: "clamp(28px, 3.5vw, 44px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Byteraft Display (Wix Madefor Display), Byteraft Hant (Noto Sans CJK HK Bold subset), PingFang HK, sans-serif"
    fontSize: "clamp(19px, 1.7vw, 22px)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Byteraft Text (Wix Madefor Text), -apple-system, PingFang HK, Noto Sans HK, Microsoft JhengHei, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.75
  body:
    fontFamily: "Byteraft Text (Wix Madefor Text), -apple-system, PingFang HK, Noto Sans HK, Microsoft JhengHei, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Byteraft Text (Wix Madefor Text), -apple-system, PingFang HK, sans-serif"
    fontSize: "15.5px"
    fontWeight: 700
    lineHeight: 1.4
  caption:
    fontFamily: "Byteraft Text (Wix Madefor Text), -apple-system, PingFang HK, sans-serif"
    fontSize: "13.5px"
    fontWeight: 700
    lineHeight: 1.45
rounded:
  xs: "6px"
  sm: "10px"
  field: "12px"
  md: "16px"
  lg: "24px"
  panel: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "18px"
  lg: "28px"
  gutter: "clamp(20px, 4vw, 40px)"
  section-tight: "clamp(56px, 7vw, 96px)"
  section: "clamp(72px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.byteraft-amber}"
    textColor: "{colors.on-amber}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.amber-2}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-light:
    backgroundColor: "{colors.on-green}"
    textColor: "{colors.deep-green}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  chip-choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  chip-choice-selected:
    backgroundColor: "{colors.deep-green}"
    textColor: "{colors.on-green}"
  tag-demo:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.deep-green}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  input:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  input-focus:
    backgroundColor: "{colors.surface}"
  card-tile:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "clamp(22px, 2.4vw, 30px)"
  card-step:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "24px 20px 22px"
  workbench:
    backgroundColor: "{colors.deep-green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.panel}"
    padding: "14px"
  workbench-tab-selected:
    backgroundColor: "{colors.on-green}"
    textColor: "{colors.deep-green}"
    height: "44px"
  case-panel:
    backgroundColor: "{colors.green-2}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.panel}"
    padding: "clamp(20px, 3vw, 36px)"
  lang-switch-active:
    backgroundColor: "{colors.deep-green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.pill}"
    height: "30px"
---

# Design System: Byteraft

## Overview

**Creative North Star: "The Green Workbench"**

A friendly, competent shopfront for a small senior team. The page sits on a pale sage ground with white working surfaces; deep green takes over whole bands where the site shows its work (the hero workbench, case studies, the enquiry) and Byteraft amber appears only where the visitor can act. Everything a visitor is asked to believe is shown as a plausible working screen, drawn in HTML and labelled as an example, or as a real photo or app screen. Nothing is shown as a stat, a logo wall or a quote.

Density is calm and generous: one idea per section, wide section padding, short line lengths, large readable Chinese text. The arrangement is the category standard for an IT vendor (split hero, problems, services, proof, process, ownership, FAQ, enquiry), executed at the craft level of Shopify, Square, Intercom and Notion: rounded soft surfaces, neutral layered shadows, one outline icon family, easing that settles rather than bounces. The owner explicitly rejected the blue-and-white SaaS palette; it does not return in any form.

Tone carries into the visuals: professional and plain. No decoration stands in for content, and no element claims more than the business can show.

**Key Characteristics:**
- Sage ground, white working surfaces, deep green bands that own the full width.
- Amber reserved for actions, the `</>` mark and small affordance markers.
- Mint, peach and butter fields hold illustration panels; they never hold text sections.
- Example screens drawn in HTML, always labelled 示意畫面 / Example screen.
- Pill buttons and chips; 16–28px rounded surfaces; neutral black-alpha shadows only.
- Wix Madefor for Latin, a bold Noto Sans CJK subset for Chinese headings only.

## Colors

A warm-neutral green world: sage paper, white cards, a forest-deep green that owns bands, and one amber that means "do this".

### Primary
- **Deep Workbench Green** (deep-green): the identity colour. Owns full-width bands (`band-green`: services-to-proof transition, case studies, enquiry), the hero workbench frame, the brand-mark tile, selected tabs' surroundings, selected chips, the active language pill, step numerals and handover ticks.
- **Case Green** (green-2): the raised panel colour inside a deep-green band (case-study cards), the footer mark tile, and positive status text on mint.
- **Leaf Green** (green-3): green as text and line on light ground: the emphasised half of the hero H1, current nav item, check icons on sage, the input focus border and caret.

### Secondary
- **Byteraft Amber** (byteraft-amber): the action colour. Primary buttons, the demo CTA pills inside example screens, the `</>` glyph stroke, the FAQ open indicator, the photo callout dot, text selection, and check/list icons and text links on deep-green bands.
- **Amber Pressed** (amber-2): primary button hover, the keyboard focus outline, and the small diamond tick bullets in service tiles.
- **Amber Cream** (amber-soft): the "you sign off here" badge in process steps, with butter-ink text.

### Tertiary
- **Mint Field** (mint): illustration panels for web and systems, service-menu icon tiles, ownership icon tiles, the outgoing chat bubble, the example-screen tag and the form success notice.
- **Peach Field** (peach): illustration panels for apps and training, training-list icon tiles (with peach-ink glyphs), "new" status pills.
- **Butter Field** (butter): illustration panel for AI, "waiting" status pills (with butter-ink text).
- **Butter Ink / Peach Ink** (butter-ink, peach-ink): the only text colours allowed on butter/amber-soft and peach fills; both clear 6.4:1.

### Neutral
- **Sage Ground** (sage): page background, input fill at rest, the inside of the workbench stage, header background.
- **Sage Shade** (sage-2): nav hover fill, demo browser bar, hover on the language switch.
- **Working White** (surface): cards, tiles, form panel, dropdown panel, demo screens.
- **Forest Ink** (ink): body text and headings on light ground; also the footer band.
- **Moss Ink** (ink-2): secondary text, ledes, card descriptions.
- **Lichen Ink** (ink-3): hints, captions, breadcrumbs, placeholders (4.9:1 on sage).
- **Rule Line / Rule Line Strong** (line, line-2): hairline dividers / ghost-button and chip rings, input borders.
- **On Green / On Green Muted** (on-green, on-green-2): headings and body on deep-green bands (7.6:1 muted on deep green).
- **On Amber** (on-amber): text on amber buttons and pills (9.7:1).
- **Error Red** (danger): form validation border and message only.

### Named Rules
**The Amber Means Act Rule.** Amber fills only things the visitor can press (buttons, demo CTA pills) and the brand mark. Elsewhere amber appears only as a small marker (icon stroke, tick, open-state dot, focus outline), never as a section fill, card fill, heading colour or body text on light ground.

**The Band Ownership Rule.** Deep green is used at full width or as a whole framed object (workbench, case panel, CTA band). It does not appear as a stripe, a side border or a heading colour on sage.

**The Tint Is For Pictures Rule.** Mint, peach and butter sit behind illustration and demonstration UI, or as small icon tiles and status pills. Text sections never sit on a tint.

**The Not Blue Rule.** No blue hue anywhere in UI, illustration or imagery treatment. The owner rejected blue-and-white.

## Typography

**Display Font:** Wix Madefor Display, self-hosted as "Byteraft Display" (Latin range), with Noto Sans CJK HK Bold subset ("Byteraft Hant"; "Byteraft Hans" from Noto Sans CJK SC on `/zh-hans/`; "Byteraft TW" from Noto Sans CJK TC on the Taiwan site `/tw/`, for Taiwan standard glyph forms) for CJK glyphs, then PingFang / Noto Sans HK / Microsoft JhengHei.
**Body Font:** Wix Madefor Text, self-hosted as "Byteraft Text" (Latin range), then the platform CJK UI face (PingFang HK/TC, Noto Sans CJK HK, Microsoft JhengHei; SC equivalents on `/zh-hans/`).

**Character:** A friendly, rounded grotesque with real weight for headings, paired with the system's own Chinese UI face for reading. The bold CJK subset is a heading face only; body Chinese is always the platform face.

### Hierarchy
- **Display** (700, clamp 36–62px, 1.14; CJK 1.22 and 0 tracking): page H1. The home and service heroes size down (clamp 34–56px, English 34–52px). Service-page H1s split into a keyword line plus a smaller subtitle line (0.62em, ink-2) inside the same heading.
- **Headline** (700, clamp 28–44px, 1.2; CJK 1.3): section H2s. CTA band H2 is clamp 26–36px.
- **Title** (700, clamp 19–22px, 1.35): card and step titles; tile titles go to clamp 21–26px, case titles clamp 24–32px.
- **Lede** (400, clamp 18–20px, ink-2, max 36em): one sentence under an H1 or H2.
- **Body** (400, 17px, 1.75 for Chinese, 1.6 for English; 16.5px under 680px): prose capped at 68ch.
- **Label** (700, 15.5–17px): buttons, field labels, nav (600, 16px), FAQ questions (display face, 18px).
- **Caption** (700 or 400, 12–14px): tags, chips, status pills, hints, demo-screen text. Numbers in demo screens use tabular figures.

### Named Rules
**The Keep-All Rule.** Chinese headings, FAQ questions and heading-like demo text use `word-break: keep-all` with `overflow-wrap: anywhere`, and `text-wrap: balance`, so phrases are not split mid-word yet never overflow.

**The Heading-Face-Only Rule.** The bold CJK subset is loaded at weight 700 for headings and is never set as body text.

**The Heading Starts The Section Rule.** Sections open on their H2. No small label, kicker or category line sits above a heading.

## Layout

A centred 1200px container with fluid gutters (gutter token), on a single-column vertical story. Sections breathe with `section` padding (72–128px) or `section-tight` (56–96px); section heads cap at 760px with 36–56px below them. The hero and inner-page heroes are two-column splits (about 1.06 : 1 and 1.1 : 0.9) with copy left, artefact right.

Recurring grids: a six-column services bento (two half tiles, three third tiles, two full-width tiles split copy/art); two-column problem→fix list divided by hairlines; five process steps; a 0.85 : 1.15 enquiry split with the form on the right; three-column gallery, related and deliverables rows. Internal gaps step through 8 / 14 / 16–18 / 28px.

Breakpoints: 1080px (steps to three columns, bento third tiles to halves), 1020px (header nav collapses into a full-screen green "menu" sheet), 900px (every split goes single column; footer to two columns), 680px (bento, steps, forms to one column; body to 16.5px; workbench tabs drop icons; demo screens drop sidebars and extra rows; hero and CTA buttons go full width). The sticky header is 72px tall; anchor scrolling is offset by 88px.

## Elevation & Depth

Layered and soft. Cards sit on the sage ground with a quiet two-part shadow; things that float (dropdown, workbench, enquiry form, phone frames) get a long diffuse drop. All shadows are neutral black alpha. Depth on green bands comes from tonal steps (deep-green band, green-2 panel, white-alpha chips) rather than shadow.

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 1px 2px rgba(0,0,0,.05), 0 2px 6px -2px rgba(0,0,0,.07)`): tiles, steps, lists, icon tiles, demo screens, chat bubbles.
- **Lift** (`box-shadow: 0 2px 4px rgba(0,0,0,.04), 0 18px 40px -18px rgba(0,0,0,.22)`): hover state of linked cards, handover checklist, photo callouts, mini phone frames.
- **Float** (`box-shadow: 0 4px 10px rgba(0,0,0,.08), 0 40px 80px -30px rgba(0,0,0,.38)`): the hero workbench, services dropdown, enquiry form, phone frames in case panels.

### Named Rules
**The Neutral Shadow Rule.** Shadows are black alpha only. No coloured glow, no hard offset shadow, no glass or backdrop blur.

**The Lift On Hover Rule.** Linked cards rise 2–3px and step from Rest to Lift on hover with the house ease; static cards do not move.

## Shapes

Soft and consistent. Pills (999px) for every button, chip, tag, status and the language switch. Surfaces round by size: 10px for icon tiles and the brand mark, 12px for inputs and demo screens, 16px for steps and gallery cards, 22–24px for tiles, the form and the handover list, 28px for the big framed objects (workbench, case panel, CTA band, page art). Nested corners step down inside a frame (workbench 28 → stage 18 → screen 12).

Borders are hairlines (1px line) used as dividers between list rows and FAQ items, or as inset rings (1.5px line-2) for ghost buttons, chips and inputs. Deliverable lists use a 2px ink top rule. The only icon family is a 24px outline set at 1.75 stroke with round caps and joins; the brand mark is the `</>` glyph stroked in amber (2.3 stroke) on a deep-green rounded tile.

## Components

### Buttons
Confident and soft; one obvious action per view.
- **Shape:** full pill (999px), 52px tall, 0 26px padding, 700 weight, optional trailing arrow icon that slides 3px on hover.
- **Primary:** amber fill with on-amber text, faint white inner top highlight and a small neutral drop.
- **Hover / Focus:** amber-2 fill and 1px lift; all keyboard focus is a 3px amber-2 outline offset 3px.
- **Ghost:** transparent with a 1.5px line-2 inset ring; ring darkens to ink on hover. Used for secondary actions on light ground.
- **Light:** on-green fill with deep-green text, for actions on green bands; goes white on hover.
- **Small:** 42px tall, 0 18px, 15.5px text (header enquiry button).
- **Text link:** bold green-2 text with an arrow (amber on green bands); the arrow slides on hover.

### Chips
- **Choice chips (form):** 40px pill, white with 1.5px line-2 inset ring, 600 weight. Selected becomes deep-green fill with on-green text and a check icon; focus shows the amber-2 outline.
- **Meta chips (case panels):** 28px pill, white at 10% alpha on green, on-green text.
- **Status pills (demo screens):** 11px bold on mint (done), butter (waiting) or peach (new), with green-2, butter-ink or peach-ink text.

### Cards / Containers
- **Corner Style:** 16px (steps, gallery, related), 24px (service tiles, lists, form), 28px (framed showcase objects).
- **Background:** white on sage; green-2 for case panels inside green bands.
- **Shadow Strategy:** Rest at rest, Lift on hover for linked cards; Float for the form and workbench.
- **Border:** none, except the handover checklist which adds a 1px line inset ring under its Lift shadow.
- **Internal Padding:** 20–36px, fluid with clamp.

### Inputs / Fields
- **Style:** 1.5px line-2 border, sage fill, 12px radius, 12px 14px padding, 16.5px text; label above in 700 15.5px with optional lichen hint.
- **Focus:** border turns green-3, fill turns white, plus a 4px green-3 ring at 15% alpha (a focus ring, not a shadow).
- **Error:** border and a 14px 600 message in danger red, shown only after validation.

### Navigation
- **Header:** sticky 72px bar on sage (94% opaque until scrolled, then solid with a line border). Brand mark plus "Byteraft" wordmark (800, 20px), nav items 600 16px in 40px rounded-10 hit areas with sage-2 hover; current page in green-3.
- **Services dropdown:** 560px white panel, 16px radius, Float shadow, two columns of icon (mint tile) + title + one-line description; opens with fade and 6px drop.
- **Language switch:** pill group with a line-2 ring; active language is a deep-green pill.
- **Mobile (≤1020px):** a deep-green "menu" pill opens a full-screen sage sheet with grouped 18px bold rows, full-width primary button and the language switch.
- **Footer:** forest-ink band with muted sage text, four columns, white small headings.

### The Workbench (signature)
A deep-green framed panel (28px radius, 14px padding, Float shadow) holding four tabs (web, system, AI assistant, IT care) in a dark inset track; the selected tab is an on-green pill. The stage below (sage, 18px radius) shows one HTML-drawn example screen at a time, swapping with a crossfade, 14px lift and slight blur on the house ease (`cubic-bezier(.16, 1, .3, 1)`, 0.45–0.6s). A caption row underneath names the screen and carries the mint "示意畫面 / Example screen" tag. Tabs are keyboard operable, the first screen is visible without JavaScript, and they auto-rotate every 5.2s until the visitor interacts, never under reduced motion. Service pages reuse the same screens inside tinted page-art frames with the same tag.

### Showcase Art
Service tiles and inner-page heroes carry a tinted art panel (mint, peach, butter or deep green) holding a miniature of real-looking UI: a phone booking screen, GT Map app screens in dark phone frames, a dashboard, a chat exchange, a training outline, a status list. GT Map appears only through its app screens.

## Do's and Don'ts

### Do:
- **Do** keep amber for pressable things and the `</>` mark; use amber-2 for focus outlines.
- **Do** give deep green whole bands or whole framed objects, with on-green text and green-2 raised panels inside.
- **Do** label every drawn example screen with the mint 示意畫面 / Example screen tag.
- **Do** show proof as real photos and real app screens; show GT Map by its screens, never its logo.
- **Do** use the one 24px outline icon family at 1.75 stroke for every icon.
- **Do** set Chinese headings with `word-break: keep-all` and `overflow-wrap: anywhere`.
- **Do** keep every shadow neutral black alpha, choosing Rest, Lift or Float.
- **Do** end each page with a low-pressure next step: the email-composing enquiry form or a green CTA band.

### Don't:
- **Don't** use blue, or a blue-on-white palette, anywhere.
- **Don't** put a small label, kicker or eyebrow line above a heading.
- **Don't** use gradient text, glass or backdrop blur, coloured glow shadows or hard offset shadows.
- **Don't** use thick coloured side borders on cards, callouts or list items.
- **Don't** use emoji or text glyphs as icons.
- **Don't** set body text in the bold CJK heading subset, or display headings in a system face.
- **Don't** show prices, government funding schemes, testimonials, client logos, ratings or project counts.
- **Don't** add a phone number, chat widget or third-party form; contact is email plus the mailto enquiry form.
- **Don't** put text sections on mint, peach or butter.
