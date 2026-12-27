---
name: AALAG
description: All About Learn And Grow. An online EdTech training platform, set as a flat, type-led annual report.
colors:
  ink-navy: "#13212D"
  slate-muted: "#475561"
  logo-teal: "#5CC8D4"
  teal-ink: "#16707C"
  tone-step: "#EEF2F4"
  mist: "#F6F8F9"
  paper-white: "#FFFFFF"
  programme-hr-field: "#5CC8D4"
  programme-hr-ink: "#17303F"
  programme-powerbi-field: "#E3A648"
  programme-powerbi-ink: "#1E2B3C"
  programme-excel-field: "#43B183"
  programme-excel-ink: "#10322C"
  programme-office-field: "#5B8DEF"
  programme-office-ink: "#1B2A41"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "calc((100vw - 40px) / 8.6)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  page-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.4vw, 4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
    fontVariation: "'wdth' 118"
  statement:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.1vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.9vw, 1.75rem)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  gutter-phone: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "40px"
  panel-sm: "28px"
  panel-md: "40px"
  panel-lg: "56px"
  section-phone: "96px"
  section-desktop: "160px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.logo-teal}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.paper-white}"
  button-quiet:
    backgroundColor: "{colors.tone-step}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-quiet-hover:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.paper-white}"
  button-dark:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-dark-hover:
    backgroundColor: "{colors.logo-teal}"
    textColor: "{colors.ink-navy}"
  button-on-dark:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-on-dark-hover:
    backgroundColor: "{colors.logo-teal}"
  icon-button:
    backgroundColor: "{colors.tone-step}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    size: "44px"
  switch-chip:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  switch-chip-active:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.paper-white}"
  link:
    textColor: "{colors.teal-ink}"
  panel:
    backgroundColor: "{colors.tone-step}"
    rounded: "{rounded.none}"
    padding: "40px"
  course-card:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "28px"
  field-underline:
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.none}"
    padding: "12px 0"
---

# Design System: AALAG

## Overview

**Creative North Star: "The Annual Report"**

AALAG's curriculum is real, structured data, so the site reads as a well-made corporate annual report: very large type, flat full-bleed fields of colour, and the programmes drawn as data. Every programme picture is its own structure (one column or row per part, one square per session), so counting the squares gives the curriculum. One typeface, Archivo, does all the work through weight and its width axis; figures open up wide, text stays at normal width.

The ground is white, the ink is the logo's deep navy, and whole sections switch to navy, the pale tone step, or a solid teal field rather than sitting in cards. Depth comes from tone, never from shadow. Teal belongs to the primary action and to whatever is live; each programme owns one hue, used only to encode that programme. Round means pressable; everything else is square.

The site refuses the edtech default: no dark hero with glowing gradients, no glass panels, no rows of icon cards, no invented numbers. Content density is low and sections sit far apart; inside a section the spacing tightens.

**Key Characteristics:**
- One family (Archivo, variable weight and width), hierarchy by weight 500 to 800 and width 100 to 125.
- Flat colour fields as section grounds: white, tone step, navy, teal, and the programme hue on course pages.
- Curricula drawn as square-per-session charts from `courses.json`, never as decoration.
- Pill shape reserved for controls; panels, media, fields and charts are square.
- No shadows, gradients, blur, hairline dividers or outlines at rest.
- Client-pinned elements (lockup, three-line hero, one-line tagline, cursor, programme hues, rail, carousel, section order) are part of the system, not page decisions.

## Colors

A cool, two-colour logo palette (navy and teal) on white, with four programme hues that appear only as data encoding.

### Primary
- **Logo Teal** (logo-teal): the fill of the one primary action (WhatsApp), the live state (active carousel dot, current rail marker, open FAQ toggle), the "Ready to Start Learning?" field, text selection, and link underlines. At 2:1 on white it never carries text on a light ground.
- **Teal Ink** (teal-ink): teal that can carry text on white (5.3:1). Inline links, the lockup's middle line, hover text on contact details, the focus ring, the caret, and the cursor dot.

### Secondary
- **Programme hues** (programme-*-field with programme-*-ink): one distinct colour per course, owner-requested. The field colour fills the course card's figure area and the whole header band of the course page; the paired ink colours the session squares drawn on it. Mastering HR is teal, Power BI amber, Excel green, MS Office blue. A new programme gets a new hue and a dark ink of the same family; it never reuses another's.

### Neutral
- **Ink Navy** (ink-navy): all body and heading text on light grounds, navy section fields (What You Get, the catalogue, Our Approach, footer), dark buttons, theme colour and scrollbar thumb.
- **Slate Muted** (slate-muted): secondary text on light grounds (8.6:1): intros under headings, units beside figures, reviewer roles.
- **Tone Step** (tone-step): the surface step between white sections and the panel ground inside white sections (curriculum figure, learner support, enquiry form); also quiet buttons and icon buttons.
- **Mist** (mist): the sticky header once the page scrolls, and the mobile menu.
- **Paper White** (paper-white): the page ground, course cards, FAQ rows, and text on navy. On navy, secondary text is white at 80 to 85% opacity and inset panels are white at 7%.

### Named Rules
**The Accent Belongs To The Live Thing Rule.** Logo teal fills the primary action and the one current state, and underlines links. It is not a decorative colour, a heading colour, or a background for content blocks other than the single call-to-action field.

**The Data-Only Hue Rule.** Programme hues appear only where they encode that programme: its card field, its course-page header, its squares in the hero figure. Never as section backgrounds elsewhere or as generic accents.

**The Teal Text Rule.** Teal text on a light ground is always teal-ink; the logo teal is a fill.

## Typography

**Display Font:** Archivo (with system-ui, sans-serif), loaded through next/font with the `wdth` axis.
**Body Font:** Archivo, same family.

**Character:** One grotesque doing everything: tight, heavy display weights with negative tracking for headings, its expanded widths (118, 125) for figures and the wordmark, and a calm 400 at normal width for reading.

### Hierarchy
- **Display** (800, fluid so the longest line "Build Your Future." fits seven of twelve columns, capped near 6rem, line-height 0.98): the hero headline only.
- **Page title** (800, clamp 2.5 to 5.5rem, 0.95): the h1 on course and privacy pages.
- **Headline** (800, clamp 2.125 to 4rem, 1): every section heading.
- **Figure** (800, width 118 to 125, tabular numerals): hours, sessions, parts. 1.75rem on cards and How It Works steps, up to 3.5rem on the course header and 5rem in the hero figure. Units beside figures return to width 100 at 1.125rem, 600.
- **Statement** (500, clamp 1.375 to 2rem, 1.3): one sentence set large beside a heading; stays a paragraph.
- **Title** (750, clamp 1.375 to 1.75rem, 1.12): card titles, sub-section and panel headings.
- **Body** (400, 1.0625rem on phones, 1.125rem from 1024px, 1.55): reading text, held to about 36rem in the hero and 60 to 68ch on course pages. Headings balance; paragraphs wrap pretty.
- **Label** (600, 0.9375rem): switcher chips, field labels, figure captions, programme category inside its field.

### Named Rules
**The One Family Rule.** No second typeface. Hierarchy comes from weight and from the width axis.

**The Wide Figures Rule.** Numbers that are the content (counts, hours, the tagline) set wide; words beside them return to normal width.

**The No Kicker Rule.** A section heading has no small label above it. The heading names the section; an intro sentence may sit under it.

## Layout

A 12-column grid in a 1320px container with 20px side padding on phones, 32px from 640px and 40px from 1024px; column gaps of 40px on desktop. Sections are separated by 96px vertical padding on phones and 160px on desktop; inside a section, gaps tighten to 48 to 96px. Common desktop splits: heading in 4 or 5 columns, statement or content in 6 to 8 offset to column 7.

The first viewport puts the three-line headline, one sentence, the WhatsApp action and a link to courses in the left seven columns, and the curriculum figure in the right five. Lists of short items run in two to six columns (What You Get, Why AALAG, How It Works, the catalogue). Reviews are set in masonry columns (2 at md, 3 at lg) with no auto-scroll.

Home section order is fixed: Hero (with What You Get) → About → Our Courses (carousel) → Reviews → All Topics catalogue → Why AALAG → Our Approach → Services → How It Works with the teal call to action → FAQ → Contact. Reviews always sit directly above the catalogue (owner request).

Anchored sections clear the 72px sticky header (`scroll-margin-top`). Below xl the section rail is hidden; below lg the nav collapses into a full-height menu with large 1.75rem links.

### Named Rules
**The Pinned Lines Rule.** The hero headline is exactly three lines ("Build Skills." / "Build Confidence." / "Build Your Future.") that never wrap, and "Empowering Skills • Enabling Growth" in the footer stays on one line; both are sized from the container width, not chosen from a scale. Any change to their grid share must retune the divisor.

## Elevation & Depth

The system is flat. Nothing has a shadow at rest or on hover; separation is by tone: white to tone step to navy, and on navy fields an inset panel of white at 7%. The sticky header has no blur, shadow or divider; once scrolled it changes one tone step to mist. Hover responses are fills changing colour, a 4px lift of a programme chart's columns, or an arrow nudging 4px; presses scale to 0.97.

### Named Rules
**The Tone Not Shadow Rule.** Depth is a change of field colour. No box-shadow, glow, gradient, glass or hairline divider anywhere.

## Shapes

Two shapes only. Pills (9999px) for everything pressable: buttons, switcher chips, tabs, icon buttons, carousel and rail markers. Square (0px) for everything else: panels, course cards, programme fields, session squares, list markers (a 6px filled square), form fields. Circles appear only for the logo mark and reviewer photos. Underlines are 2px with a 0.22em offset.

### Named Rules
**The Round Means Pressable Rule.** If it is not interactive, it has square corners.

## Components

### Buttons
- **Shape:** pill (9999px), minimum height 48px, 12px by 24px padding, 1rem semibold, an 18px line icon before or after the label.
- **Primary:** logo-teal fill with navy text. Used for WhatsApp, the site's primary action, in the header, hero, catalogue panel and contact.
- **Hover / Focus:** primary inverts to navy with white text over 200ms; press scales to 0.97. Focus is a 3px teal-ink outline at 3px offset; on navy fields and the footer the ring turns logo teal, on the teal field it turns navy.
- **Quiet:** tone-step fill, navy text, hovering to navy. A tone step, never an outline.
- **Dark:** navy fill, white text, hovering to teal with navy text.
- **On dark:** white fill hovering to teal; the quieter variant is white at 10% hovering to white.
- **Icon button:** 44px pill, tone-step on light grounds and white at 10% on navy; carousel arrows are 48px navy.

### Chips
- **Style:** the hero programme switcher and course-page tabs: 44px pills, label type. Unselected is white (on the tone-step figure) or tone step (on white).
- **State:** selected is navy with white text and `aria-pressed` or `aria-selected`; hover previews the selected state.

### Cards / Containers
- **Corner Style:** square.
- **Background:** course cards are white on the tone-step Courses section; panels are tone step inside white sections and white at 7% inside navy sections.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** cards 24 to 28px; panels 28px on phones, 40px from 640px, 56px on large panels.

### Inputs / Fields
- **Style:** underline only: transparent ground, no radius, a 2px navy-at-20% bottom border, 12px vertical padding, slate placeholder, semibold label above.
- **Focus:** the bottom border turns teal-ink; no ring or glow.
- **Disabled:** the enquiry form's submit is a disabled dark button at 50% opacity with a notice beneath.
- **Recorded decision:** the enquiry form is a placeholder with no backend, kept at the owner's request in the finish review (the reviewer advised removing it until it can send). It stays honest: submit disabled, a notice pointing to WhatsApp, call or email. Do not add further non-functional forms; when a form endpoint exists, wire this one and drop the notice.

### Navigation
- **Header:** sticky, 64px tall (72px from md). Left: the client's pinned lockup, the 40px logo mark with three stacked lines: "AALAG" large (extrabold, width 125, about 1.45rem), "All About Learn And Grow" small in teal-ink, "An Online EdTech Training Platform" smaller in slate. Centre: six menu links at 0.9375rem medium, hovering to a 2px teal underline. Right: the primary "Enquire Now" WhatsApp pill. The footer repeats the lockup in its light tone without the third line.
- **Mobile:** a pill menu toggle opens a full-height mist panel with 1.75rem bold links and a full-width primary button at the foot.
- **Section rail:** owner-requested and sticky on the right edge from xl, appearing after the hero. Each section is an 8px pill marker: passed sections filled with ink, the current one a wider 24px teal pill, upcoming ones at 25% ink. Labels show only on hover or focus, as a small square navy or white tag. The rail reads the colour painted behind it and swaps to white ink on navy and to a navy live marker on teal.

### Programme Field (signature)
A programme's picture is its curriculum: a solid field in the programme hue with its category label at the top and one column per part, one square per session in the programme ink, stacked from the baseline. On card hover the columns lift 4px in a 30ms stagger. The course page header repeats this at full bleed: the whole band in the programme hue, the title, wide figures, and every part drawn as a row of its session squares.

### Curriculum Figure (signature)
The hero's one live element: a tone-step figure with the programme switcher, the active programme's sessions, parts and hours in wide 800 figures, then every part as a row of 16px squares in the programme hue beside the part's real name. Changing programme replays the draw-in (each square scales in from 0.2 over 520ms, 28ms apart). Pure CSS, so it plays without the script; without JavaScript the first programme renders in full.

### Course Carousel
A sliding track (owner request), one card on phones, two from 640px, three from 1024px, with the next card peeking 40 to 64px. The track slides over 700ms on a soft ease-out. Controls: pill dots (the current one a 36px teal pill) and two 48px navy arrow buttons. Each card's hours, sessions and parts count up once when the card enters view, starting from their true values in the markup.

### Custom Cursor
Owner-requested: a 6px teal-ink dot that tracks closely plus a 38px ring at teal-ink 45% that trails and grows to 64px with a 20% teal fill over interactive elements. The native cursor stays visible underneath. Hidden on touch and coarse pointers and under reduced motion.

### Motion
Content is visible by default; only when `html.js` is set (inline in the head, removed after 2.5s if the bundle never starts) do `.reveal` elements start 24px low and transparent, rising over 700ms on cubic-bezier(0.16, 1, 0.3, 1) with per-item delays of 60 to 80ms. Reduced motion keeps every piece of content and drops the travel: reveals show immediately, the cursor hides, the carousel jumps, and all transitions collapse.

## Do's and Don'ts

### Do:
- **Do** make WhatsApp the primary action everywhere: the teal pill, linking to the client's `wa.me` address.
- **Do** draw programmes from `courses.json` as square-per-session charts in that programme's field hue and ink; give every new programme its own hue pair.
- **Do** keep the header lockup exactly as pinned: "AALAG" large, "All About Learn And Grow" and "An Online EdTech Training Platform" small beneath it.
- **Do** keep the hero headline on three non-wrapping lines and "Empowering Skills • Enabling Growth" on one line, sized from the container width.
- **Do** keep the custom cursor, the sticky section rail, the sliding course carousel and the animated card figures; each degrades to nothing missing when script or motion is off.
- **Do** keep reviews directly above the "Learn Skills That Matter" topic catalogue.
- **Do** separate surfaces by tone (white, tone step, navy, mist) and set figures in Archivo's wide width with tabular numerals.
- **Do** use teal-ink for any teal text on a light ground and swap the focus ring colour to what reads on each field.
- **Do** take every word, number and name from the client's material; where something is missing, leave room for it.

### Don't:
- **Don't** add shadows, gradients, glows, glass, blur or hairline dividers.
- **Don't** put a kicker or eyebrow label above a section heading.
- **Don't** round anything that cannot be pressed, or square off a control.
- **Don't** use logo teal as text on white, as a heading colour, or as decoration beyond the primary action, the live state, link underlines and the single call-to-action field.
- **Don't** use a programme hue outside that programme's own field and squares.
- **Don't** add a second typeface or set body text in the wide widths.
- **Don't** invent counts, ratings, placement rates, fees, trainer names, logos or photography.
- **Don't** auto-scroll the reviews.
