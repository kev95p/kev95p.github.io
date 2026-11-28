---
name: Kevin Pleitez
description: A career drawn as a night transit diagram; four lines converge at "Fullstack Developer".
colors:
  ground: "#0a1128"
  plate: "#111a36"
  rule: "#263157"
  ink: "#eef0ea"
  ink-muted: "#a7aec2"
  line-mobile: "#ee3b2f"
  line-backend: "#2f8fe8"
  line-web: "#f5b301"
  line-ai: "#19b26b"
typography:
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 5.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  terminus:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1rem + 1.4vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.15
  title-sm:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  map-label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
rounded:
  plate: "6px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  "9": "6rem"
  lane: "14px"
  stroke: "7px"
components:
  sign-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 1.1rem 0.45rem"
    height: "2.75rem"
  sign-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  sign-button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 1.1rem 0.45rem"
    height: "2.75rem"
  sign-button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  terminus-sign:
    textColor: "{colors.ink}"
    typography: "{typography.terminus}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem 0.7rem"
  line-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.9rem 0.35rem 0.75rem"
    height: "2.75rem"
  line-chip-pressed:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
  station-marker:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "20px"
  project-plate:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "{spacing.6}"
---

# Design System: Kevin Pleitez

## Overview

**Creative North Star: "The Night Map"**

The site is a Vignelli-style transit diagram printed on a night ground. Four flat-ink lines (Mobile, Backend, Web, AI-assisted) run through employer stations and converge at one terminus whose sign reads the job title. Every word is set as signage: one grotesk, heavy for names and stops, plain for running copy, off-white on deep blue-black. The diagram is the structure, not decoration. The hero draws the lines converging, the experience section is the vertical route map with a station per role, the skills section is the map legend, and contact is the closing terminus.

Density is calm and legible, closer to a printed system map than a dashboard: generous section padding (4.5rem), a 40rem reading measure, and color spent only where a line actually runs. Depth is absent by design. The map is flat ink on a flat ground, with plates (one step lighter) and hairline rules as the only layering.

The world refuses the dev-portfolio default (centred avatar, tagline, equal cards), the previous Tailwind-slate and Inter look, and hacker/terminal costume.

**Key Characteristics:**
- Deep blue-black ground with off-white signage ink; one lighter plate tone; hairline rules.
- Four saturated line inks, applied as strokes: routes, lane rails, ticks, swatches.
- Overpass variable (100 to 900) carries every word; weight 800 for names, stops and signs.
- Lines are 7px strokes on a 14px lane pitch; geometry is 90° runs with 45° diagonals only.
- Stations are white pills outlined in ground color; termini and buttons are full pills.
- One motion: the routes draw once on load. Nothing animates on scroll.

## Colors

A night-map palette: three blue-black neutrals for ground, plate and rule, one off-white ink, and four flat line inks that behave like printed transit colors.

### Primary
- **Signal Red** (line-mobile): the Mobile line. Route strokes, lane rails, legend swatch, "serves" ticks.
- **Transit Blue** (line-backend): the Backend line. Same roles as above, and the 2px underline color on body links.
- **Platform Amber** (line-web): the Web line. Same roles, and the 3px focus outline and text-selection highlight.
- **Signal Green** (line-ai): the AI-assisted line. Same roles.

### Neutral
- **Night Ground** (ground): page background, terminal circle fill, station marker outline (so markers read as cut out of the rails), sticky filter bar, text on ink-filled buttons.
- **Map Plate** (plate): the one raised tone. Background of the Selected Work band and of a pressed line chip.
- **Hairline Rule** (rule): 1px section dividers, 2px chip and project-plate borders, list markers.
- **Signage White** (ink): all primary text, sign-button and terminus borders, station marker fill.
- **Faded Signage** (ink-muted): periods, locations, clients, skill lists, highlights, "since" years, footer.

### Named Rules
**The Line Ink Rule.** The four line inks are strokes, never surfaces or text. They draw routes, rails, ticks, swatches, link underlines and the focus ring. No line ink fills a button, card, or block, and none colors running text. (Text selection uses amber as the browser's own highlight; that is the only fill.)

**The Line Identity Rule.** Each ink belongs to exactly one line, in lane order Mobile, Backend, Web, AI. A line ink never stands in for a generic accent, status color, or emphasis.

## Typography

**Display Font:** Overpass (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Overpass (same family)

**Character:** One self-hosted variable signage grotesk descended from Highway Gothic. Heavy weights read as station signs; the 400 weight reads as plain timetable copy. No second family.

### Hierarchy
Every size is a token in `src/layouts/Layout.astro` (`--text-*`); components never set a literal size. SVG map labels are the one exception: they are sized in map units inside the drawing.

- **Display** `--text-display` (800, clamp(3rem, 1.6rem + 5.6vw, 6rem), 0.95, -0.03em): the name in the hero, once per page.
- **Headline** `--text-headline` (800, clamp(1.75rem, 1.2rem + 2vw, 2.5rem), 1.1): section titles.
- **Terminus** `--text-terminus` (800, clamp(1.5rem, 1rem + 1.4vw, 2.25rem), 1.05): the text in every terminus sign (hero title, closing contact).
- **Title** `--text-title` (800, 1.5rem, 1.15): featured station roles and project names; featured roles step down to Title Small at 640px and below.
- **Title Small** `--text-title-sm` (700, 1.25rem): h3 default, legend categories, degrees, the hero tagline on wide screens.
- **Lead** `--text-lead` (1.125rem): featured station summaries, compact station roles, the hero tagline on phones.
- **Body** `--text-body` (400, 1.0625rem, 1.55): running copy, max 40rem measure. **UI** `--text-ui` (1rem): buttons, cross-line skill headings, body on phones.
- **Small** `--text-small` (0.9375rem): chips, project stacks, footer, language switch, contact location.
- **Label** `--text-label` (0.875rem): "serves" line ticks, the compact filter label.
- **Map Label** (700, 15px; 16px in the vertical map; 14px/16px in project figures): line and station names drawn in SVG, with "since" years at 400.

### Named Rules
**The One Signage Face Rule.** Overpass sets every word, including map labels inside the SVG. Hierarchy comes from weight (400, 600, 700, 800) and size, never from a second typeface.

**The Tabular Time Rule.** Periods and years use tabular numerals and never wrap.

## Layout

A single centred column capped at 72rem with 1.5rem gutters (1rem at 640px and below). Sections stack vertically with 4.5rem padding (3rem on phones), separated by 1px rules where a band changes. Running text holds a 40rem measure.

Spacing follows a nine-step scale: 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4.5, 6rem. Map geometry has its own two units: a 14px lane pitch and a 7px stroke. The experience rail is four lanes wide (56px), with a 2rem gap to the station text (1rem on phones).

The hero stacks the title block above the network. Lines that have run since 2018 enter full-bleed from the viewport's left edge; only a line that opens later starts at a terminal circle. At 860px and below the horizontal network is replaced by a vertical one converging downward into the terminus, the hero filter hides, and a compact copy of the line filter rides the experience map as a sticky bar (top 0, Night Ground background, 1px Hairline Rule beneath, bleeding to the container gutters). Two-column grids (legend, certifications, project plate) collapse to one column at 760px or 640px. At 640px and below, a dot-led secondary item (the client in a station, the location in an education entry) drops to its own line and loses its dot.

## Elevation & Depth

Flat. There are no shadows, gradients or glows anywhere in the build. Depth is two tones and a rule: the Map Plate band sits one step lighter than the ground, project plates return to the ground inside it, and 1px or 2px Hairline Rules divide. Focus is shown with an outline, never with lift.

### Named Rules
**The Printed Map Rule.** Nothing floats. A surface that needs separation gets the plate tone or a hairline rule, not a shadow.

## Shapes

Two shapes only. Pills (999px) for everything that is a sign or a stop: buttons, line chips, terminus signs, station markers. Plates (6px) for the project panels, which clip their screenshot. Strokes end square (butt caps) and join round; routes run at 90° with 45° diagonals, never curves or arbitrary angles. Swatches and ticks are flat rectangles at stroke height (7px in the legend and chips, 4px in "serves" lists). Terminals are 7px-radius circles filled with ground and stroked 4px in the line ink.

## Components

### Buttons (sign buttons)
Signage you can press: an outlined pill that inverts on hover.
- **Shape:** full pill (999px), 2px Signage White border, minimum height 2.75rem.
- **Default:** transparent with Signage White text, 700 weight, 1rem, optional 18px inline SVG brand or mail icon at 0.5rem gap.
- **Primary (Email):** filled Signage White with Night Ground text; one per terminus.
- **Hover:** default fills with ink, primary empties to transparent; 0.2s background and color transition on the ease-out curve.
- **Focus:** 3px Platform Amber outline at 3px offset.
- **Placement:** always grouped at a terminus, wrapping with 0.5rem gaps; on phones under 480px the primary goes full width in the closing terminus.

### Line chips (line filter)
The legend that is also the filter.
- **Style:** pill, 2px Hairline Rule border, transparent, 600 weight at 0.95rem, with a 1.5rem by 7px swatch in the line ink before the label.
- **Hover:** border takes the line ink.
- **Pressed:** border in the line ink and Map Plate background; `aria-pressed` reflects it.
- **Behavior:** pressing a chip sets `html[data-focus-line]`; every element tagged `data-lines` that does not serve that line drops to 0.18 opacity over 0.3s. Pressing it again or Escape clears the focus. Only one line is focused at a time.
- **Compact variant:** used only in the sticky bar at 860px and below. The label stacks above at 0.8rem in Faded Signage with a 0.25rem gap, and the chips stay on one non-wrapping row that scrolls horizontally with the scrollbar hidden.

### Terminus sign
- **Style:** pill with a 4px Signage White border, Terminus type, no fill. It names the place all lines arrive: the job title in the hero, "Get in Touch" as the closing heading. Sign buttons sit directly under it.

### Station marker and route map (signature)
- **Rail:** each station row draws one 7px vertical lane per line it serves, on the 14px lane pitch, in the line ink. A line begins or ends under a marker, never bare.
- **Marker:** a horizontal Signage White pill, 20px tall, spanning the lanes the station serves, outlined 3px in Night Ground so it reads as cut out of the rails.
- **Stop text:** role (Title), period in Faded Signage, company at 600, client after a dot separator, a "serves" list of 4px ink ticks with line names, then summary and highlights. Featured stations get the larger role and summary; compact stations step both down and mute the summary.
- **Today cap:** the map opens with a cap station before the first role: a marker spanning the current role's lines, labelled "Today" (800, 1.05rem), with no stop text. The rails run down from it, so the present is the top of the map.

### Network diagram
- **Style:** inline SVG, 7px strokes, butt caps, round joins, 45° diagonals into a bundled run. Labels in Map Label type. Horizontal on wide screens, vertical below 860px and at the closing terminus.
- **Motion:** each route draws once on load with stroke-dashoffset over 1.4s on the ease-out curve, staggered 90ms per line. Nothing else animates in, and nothing reacts to scroll.

### Project plate
- **Style:** 6px radius, 2px Hairline Rule border, Night Ground fill on the Map Plate band, text column at 2rem padding beside a screenshot that clips to the plate. At 860px and below the screenshot moves above the text (20:7 aspect).
- **Map figure (no photo):** a project without a screenshot gets a figure drawn in map language instead, set off by a 2px Hairline Rule on its left: one horizontal 7px run per line the project serves on the 14px pitch, each ending in a ground-filled ring terminal (6px radius, 4px stroke), line names above in Map Label type (14px, 700), and a vertical station pill (Signage White, outlined 3px in Night Ground) crossing the runs with the project name beneath at 16px, 800. It is hidden at 860px and below, where it would only repeat the "serves" ticks.
- **Link:** a plain underlined link at the plate's foot, minimum height 2.75rem.

### Dot list
- **Style:** inline lists (skill sets, project stacks, company and client, degree and location) are separated by a drawn 0.25em circle in currentColor at 0.7 opacity with 0.55em margins. The dot belongs to the item before it, so a wrapped line never starts with a separator. A paired dot-led item (company and client, degree and location) shows its dot inline; at 640px and below that item takes its own line and the dot is removed.

### Links
- **Style:** Signage White text with a 2px Transit Blue underline at 0.2em offset; on hover the underline turns Signage White.

## Do's and Don'ts

### Do:
- **Do** draw every line as a 7px flat stroke on the 14px lane pitch, at 90° or 45° only.
- **Do** tag every element that belongs to a line with `data-lines` so the line filter can dim it.
- **Do** keep line order Mobile, Backend, Web, AI wherever lines appear together: lanes, legend, chips, "serves" lists.
- **Do** set every word in Overpass, using weight 800 for names, stops and signs.
- **Do** use pills for signs, stops and buttons, and the 6px plate only for content panels.
- **Do** separate inline lists with the drawn dot, never a typed bullet or slash.
- **Do** turn off the line draw, transitions and smooth scrolling under prefers-reduced-motion; the map must render complete and static.

### Don't:
- **Don't** fill a surface or color text with a line ink; inks are strokes, ticks and swatches.
- **Don't** use shadows, gradients or glows; depth is the plate tone and hairline rules.
- **Don't** introduce a second typeface or fall back to Inter.
- **Don't** animate on scroll or add motion beyond the one-time line draw and short state transitions.
- **Don't** draw curved or arbitrary-angle routes.
- **Don't** return to the dev-portfolio default of centred avatar, tagline and equal cards, or to terminal/hacker styling.
