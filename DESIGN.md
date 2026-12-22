---
name: Byteraft
description: One small team that builds and runs the website, system, AI and IT for Hong Kong businesses with no IT staff.
colors:
  green: "#0d3b34"
  green-2: "#164e45"
  green-3: "#1f6156"
  amber: "#ffb03c"
  amber-2: "#f39b1c"
  on-amber: "#241600"
  ground: "#f1f3f2"
  surface: "#ffffff"
  ink: "#13231f"
  ink-2: "#43554e"
  ink-3: "#5d6e67"
  line: "#d9e2dc"
  line-2: "#c5d2ca"
  on-green: "#edf5f0"
  on-green-2: "#b7d0c5"
  danger: "#b3261e"
rounded:
  all: "2px"
---

# Design System: Byteraft

## Overview

Real photographs and solid blocks of colour. The site looks like a business in a real city: a Hong Kong street market opens the home page, the Alpha AIR coach photo is the proof, and each service page has its own photo. Text sits on flat white, pale grey, deep green or amber. This replaced (December 2026) a rounded, pastel look with drawn example screens, which the owner rejected as looking AI-generated. Do not bring that look back.

Layout ideas came from established business templates (Avada, Astra): a solid panel overlapping a full-width photo, alternating photo and text rows, edge-to-edge photo and colour halves.

## Colour

- **Green** fills whole panels and bands: hero panel, case study, title bands, enquiry.
- **Amber** fills buttons, the closing call to action, the price band and one lead service panel. Text on amber is `on-amber`; a button on amber is green.
- **White and pale grey ground** alternate between plain sections.
- No blue in the interface, no pastel panels, no gradients.

## Typography

Wix Madefor Display for headings and Wix Madefor Text for body, self-hosted. Chinese headings use a bold Noto Sans CJK subset (HK, TW and SC forms); Chinese body text uses the device's own font. H1 up to 58px, H2 up to 44px, body 17px (16.5px on phones), prose at most 68ch. Sections start on their heading, with no small label above it. Chinese headings use `word-break: keep-all`.

## Shape and depth

Corners are 2px everywhere; only ticks and the FAQ plus sign are round. No card shadows: a 2px ink rule opens a list and 1px lines separate its rows. Only the services menu and the enquiry form have a shadow.

## Components

- **Home hero:** full-width photo, green panel over the lower left corner, three facts beside the panel. The photo is widened on desktop so its subject falls beside the panel, not behind it.
- **Split opening (`split-hero`):** text left, photo to the right edge of the window. Service, about, contact, article and case pages. On phones the photo goes on top.
- **Title band:** solid green opening for pages with no photo (pricing, blog, FAQ, work).
- **Case study (`case`):** photo and green copy edge to edge, then points and a second photo.
- **Lead services:** photo with an overlapping panel, alternating sides, for web and systems. The other services are rows with a small photo.
- **Problem rows (`fixes`):** the problem, an arrow, what we do.
- **Steps:** large numerals under a green rule. Only for real sequences.
- **Buttons:** 52px, amber with ink text, or green on amber. In the header the button fills the bar's height.
- **Example screen (`demo`):** only on the order system page, always labelled 示意畫面 / Example screen.

## Photos

CC0 only, listed in `src/photos.mjs`. Prefer Hong Kong or Taiwan streets and working scenes to posed office groups. Alt text describes the photo. Never imply that a stock photo shows our staff, office or clients.

## Do not

- Put a tinted rounded box, a drawn mock screen or an icon tile where a photo or plain text would do.
- Use kickers above headings, gradient text, blur, glow, or coloured side borders.
- Show prices beyond the three on the pricing page, funding schemes, testimonials, client logos, ratings or project counts.
- Add trackers, external fonts or images loaded from other sites.
