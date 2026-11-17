---
name: Soterra Landing
description: A disaster hotline for any phone and its companion app, told as the minute between the quake and the callback.
colors:
  abyss: "#041421"
  deep-teal: "#042630"
  slate-teal: "#4c7273"
  sage: "#86b9b0"
  mist: "#d0d6d6"
  page: "#f4f6f6"
  band: "#e4e9e9"
  surface: "#ffffff"
  ink: "#041421"
  ink-soft: "#4a6466"
  ink-dim: "#50676a"
  accent: "#2f5557"
  on-accent: "#ffffff"
  accent-fill: "rgb(47 85 87 / 0.1)"
  fill: "rgb(4 20 33 / 0.07)"
  hairline: "rgb(4 20 33 / 0.12)"
  hairline-strong: "rgb(4 20 33 / 0.22)"
  screen-dark: "#071b2a"
  danger: "#c0392b"
  signal-red: "#ff6b5e"
  signal-red-ink: "#2a0606"
typography:
  headline:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 1.4rem + 4vw, 4.4rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(1.45rem, 1.1rem + 1.2vw, 1.85rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  clock:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2vw, 3rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  lede:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1
  mono:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  focus: "6px"
  bubble: "16px"
  screen: "34px"
  phone: "46px"
  pill: "999px"
spacing:
  gutter: "20px"
  row: "1.5rem"
  block: "clamp(3rem, 6vw, 5rem)"
  section: "clamp(5rem, 3rem + 8vw, 10rem)"
  container: "1240px"
components:
  button-call:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.3em"
    height: "48px"
  button-call-hover:
    backgroundColor: "{colors.deep-teal}"
    textColor: "{colors.on-accent}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.3em"
    height: "48px"
  button-ghost-hover:
    textColor: "{colors.accent}"
  button-ink:
    backgroundColor: "{colors.abyss}"
    textColor: "{colors.mist}"
    rounded: "{rounded.pill}"
    padding: "0 1.3em"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.deep-teal}"
  chip-official:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  chip-official-social:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  chip-unverified:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  tag-simulated:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  caption-them:
    backgroundColor: "rgb(208 214 214 / 0.11)"
    textColor: "{colors.mist}"
    rounded: "{rounded.bubble}"
    padding: "9px 12px"
  caption-you:
    backgroundColor: "{colors.slate-teal}"
    textColor: "#f2f5f5"
    rounded: "{rounded.bubble}"
    padding: "9px 12px"
  caption-key:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.abyss}"
    rounded: "{rounded.bubble}"
    padding: "9px 12px"
---

# Design System: Soterra Landing

## Overview

**Creative North Star: "The Clear Clock"**

The page is a bright, quiet room with one clock in it, in the iOS app's light theme. Page Mist-white is the ground, Band grey-teal marks the reflective chapters, Abyss carries the words, and Tagline Teal (`accent`) is the single live colour: the clock, the lit bars, the call, official trust. Every surface is laid out as rows on hairlines rather than boxed into cards; the only framed object is a physical one, a phone drawn in CSS. Time is the organising material. The brand mark's bars become a rail of 76 ticks running 0:00 to 2:30, and scroll moves the playhead.

The drawn phone keeps the phone's own logic: the call and lock screens are dark (the phone's call UI), while apps on it (the social feed, Soterra's view of the sources, Messages) use the same light theme as the page.

Density is low and editorial: large Outfit headings set tight, generous Atkinson body at 17px, and Atkinson Mono for anything that is a timestamp, a source line or a clock caption. Red exists only as danger semantics (the 911 note, the end-call button, the evacuation-order caption). Uncertainty has a visual signature: dashed outlines mean unverified or simulated.

The page closes on a full Sage field with Abyss ink, the rail run out to 2:30.

**Key Characteristics:**
- Page ground, alternating Band sections, one Tagline Teal accent, red only for danger.
- Hairline rows (12% and 22% Abyss) instead of cards.
- The logo's bars as a time rail; timestamps in mono with tabular figures.
- A CSS-drawn phone on a tilted 3D plane as the only lifted object.
- Dashed border means unverified; solid accent means official.
- The stack shown with each company's official logo, never redrawn or recoloured.
- No phone number printed on the page; calling is a "Call Soterra" button.

## Colors

The app's light palette (`ios/Soterra/DesignSystem/Palette.swift`) on top of the brand palette.

### Primary
- **Accent / Tagline Teal** (`accent`): clocks and step times, lit rail bars, the Call button, the Official chip, check pills, quoted phrases, the core station, focus rings. White (`on-accent`) on it.
- **Sage** (`sage`): the close field, text selection, the key caption on the dark call screen, and the accent inside dark screens.

### Neutral
- **Page** (`page`): page ground, top bar (at 90% with blur), sticky rail, light phone screens.
- **Band** (`band`): alternating sections (Why, Sources, Team).
- **Surface** (`surface`): reserved for raised light surfaces.
- **Ink / Ink Soft / Ink Dim** (`ink`, `ink-soft`, `ink-dim`): headings and primary text; ledes, nav and citations; metadata and source lines. Ink Dim stays at 4.9:1 or better on Band.
- **Hairline / Hairline Strong**: every rule and row divider; the strong one tops a table or list and outlines the ghost button.
- **Screen Dark** (`screen-dark`) with the Mist family: the dark call, lock and dialer screens.

### Semantic (outside the brand palette)
- **Danger** (`danger`): the 911 alert icon on the light page.
- **Signal Red** (`signal-red`) with **Signal Red Ink**: the end-call button and the evacuation-order caption on dark call screens.

### Named Rules
**The One Live Accent Rule.** Tagline Teal is the only colour that says "this is live, act here, this is trusted". Partner logos keep their own colours because they are marks, not UI.

**The Red Means Danger Rule.** Red appears only for 911, ending a call, and official evacuation orders.

## Typography

**Display Font:** Outfit 500 (with Avenir Next, Segoe UI)
**Body Font:** Atkinson Hyperlegible Next 400/700 (with Atkinson Hyperlegible, system-ui)
**Label/Mono Font:** Atkinson Hyperlegible Mono 400 (with ui-monospace, SF Mono)

### Hierarchy
- **Headline** (500, clamp 2.4 to 4.4rem, 1.08): the hero title ("When disaster draws near, Soterra makes it clear.") and the minute's title.
- **Title** (500, clamp 2 to 3.25rem, 1.08): section heads and the close.
- **Subtitle** (500, clamp 1.45 to 1.85rem, 1.15): step titles, station names, rule heads, quoted phrases (accent), team names, the Why lead (400, 1.4).
- **Clock** (500, clamp 2 to 3rem, 1, tabular, accent): the live rail time; smaller fixed sizes (1.6rem hero/close rail, 1.35rem step time) keep the same face.
- **Lede** (400, 1.25rem, 1.55, Ink Soft, max 34em).
- **Body** (400, 1.0625rem, 1.6): running text, max 34 to 36em.
- **Label** (700, 0.875rem): buttons, chips, check pills, bold fact leads.
- **Mono** (400, 0.875rem/1.5 down to 0.7rem): citations, timestamps, source lines, the simulated tag, rail captions.

### Named Rules
**The Clock Face Rule.** Every time, clock or source line is either Outfit with tabular figures (a reading) or Atkinson Mono (a record).

**The Brand Face Rule.** Outfit is for headings, numbers and drawn phone UI; it never sets paragraphs.

## Layout

A centred container (1240px max, 20px gutters respecting safe areas) on a two-track asymmetric grid: 5fr/7fr for head-plus-body sections, 7fr/5fr for the hero, gap clamp(2rem, 6vw, 6rem). Sections breathe on `spacing.section` and alternate Page and Band. Lists and tables are rows on hairlines with 1.25 to 1.5rem vertical padding. The top bar is sticky at 68px (60px under 640px) and holds the logo and section links only.

The minute runs in two modes. Story mode (min-width 861px, min-height 620px, motion allowed, JS on): a 580vh track holds a sticky stage of rail on top, step copy left and one phone right; steps stack in one grid cell and crossfade. List mode (phones, short screens, reduced motion): steps read top to bottom, each with its own small phone, and the rail sticks under the top bar to keep the clock. On wide screens without story mode each step lays out as time, copy, phone in three columns.

Breakpoints: 1020px (stations line turns vertical, nav hides), 860px (all grids go single column, hero phone hides), 640px (step time goes inline, rail labels hide, close mark hides).

## Elevation & Depth

Flat UI, lifted objects. Shadows belong only to the drawn phone and the list-mode step screens, in `rgb(4 20 33 / 0.32)`. Depth beyond that comes from a soft Sage glow behind the hero phone and translucent blurred bars (top bar, sticky rail).

### Named Rules
**The Objects Only Rule.** A shadow means "this is a device in your hand". Text blocks, rows and buttons never cast one.

## Shapes

Interactive and labelling elements are full pills (999px). Devices use large continuous radii: phone 46px with an 11px bezel, list screens 34px, caption bubbles 16px with a 5px tail corner. Sections, rows and rules are square. Lines are 1px; dashed lines signify uncertainty.

### Named Rules
**The Dashed Means Unverified Rule.** A dashed outline marks unverified or simulated content: the unverified chip, the simulated-scenario tag, the Sources station node.

## Components

### Buttons
- **Call (primary):** accent fill, white text, phone icon, Atkinson 700; hover Deep Teal. Links to `tel:` without printing the number.
- **Ghost:** transparent with a Hairline Strong outline, Ink text; hover turns outline and text accent. Used for "See the demo".
- **Ink:** Abyss fill, Mist text, on the Sage close field only; hover Deep Teal.
- **Focus:** 2px accent ring offset 3px (Abyss on the Sage field).

### Chips (trust tiers)
- **Official:** solid accent, white text. **Official social media:** accent outline and text. **Unverified signal:** dashed Ink Dim outline, Ink Soft text. **Check pills:** accent at 10% fill.
- Inside dark screens the same chips use Sage and Mist.

### Stack logos
Official marks from each company's brand page (Cartesia brand kit, Convex `logos.zip`, Apify site wordmark, the Claude wordmark from claude.com), stored in `public/stack/`, set at one optical size (18 to 24px tall). Shown in the hero facts row and as the station names in How it's built.

### Time Rail (signature)
76 bars 3px wide, pseudo-random heights from 30 to 80%, full-height marks at each step time. Unlit bars are Ink at 18%, marks at 55%; lit bars turn accent. The hero rail waits at 0:00, the live rail is scrubbed by scroll, the close rail sits run-out in Abyss on Sage.

### Drawn Phone (signature)
A CSS phone, 9:19, dark bezel, a pill notch (at most 32% of the width), status bar with a clock that follows the rail (2:03 PM plus elapsed). Dark screens: dialer (calling "Soterra, Disaster info line" with a breathing waveform), lock screen, live captions. Light screens: social feed, the sieve, Messages. The hero phone's width follows its height, so its content may not hold it wider.

### Motion grammar
One easing, `cubic-bezier(0.16, 1, 0.3, 1)`, for every travel. Hero: the copy settles in with an 80ms stagger, the waveform breathes (paused off-screen), the phone follows a fine pointer within a few degrees. Story: scroll progress maps to the clock, the active step crossfades, captions arrive one by one and scroll like a live transcript, the sieve dims rumors to 40%, the phone shakes once at the quake. Reduced motion: transitions collapse and the story becomes the list.

## Do's and Don'ts

### Do:
- **Do** keep Tagline Teal as the only UI accent.
- **Do** tie every timestamp to the scenario clock.
- **Do** structure content as rows on 1px hairlines inside the 5fr/7fr grid.
- **Do** mark unverified or simulated content with a dashed outline and say so in words.
- **Do** keep a 911 line and a Call button in the first viewport.

### Don't:
- **Don't** print the phone number on the page.
- **Don't** use red for anything except 911, ending a call or an official evacuation order.
- **Don't** put shadows on flat UI, or box sections into cards; the phone is the only framed object.
- **Don't** redraw, recolour or crop partner logos beyond trimming empty space.
- **Don't** recolour the Soterra logo outside its colourways (04-mist on light, 01-night on dark).
