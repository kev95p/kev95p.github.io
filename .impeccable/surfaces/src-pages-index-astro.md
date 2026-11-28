---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components","src/layouts/Layout.astro"]
---

# Homepage (src/pages/index.astro)

Mode: Persuade. Single-page CV/portfolio for recruiters and freelance clients equally (see PRODUCT.md).

## Scope and strategy

- Primary action: contact (Email primary; LinkedIn, GitHub secondary), working in the first viewport.
- Proof: experience (Walmart CA and NIU featured, earlier roles compact), two approved projects (GL.iNet Router Skill, Simple Hardware Monitor with its repo screenshot), skills as map legend, education, certifications (names only).
- Pinned by user: dark theme; headline stays "Fullstack Developer"; no profile photo; single page; static and light (SVG + CSS, minimal JS); avoid corporate coldness, heaviness, and hacker/terminal costume.
- English now; strings kept in data so the EN/ES step can add `/es/`.
- Line-to-role mapping (user-confirmed): BDG/Walmart CA: mobile, backend, ai. NIU: mobile, backend. Grupo GD: backend, web, mobile. Creativa: backend, web, mobile. Instructor: mobile. Sandoval y Guevara: web, backend.

## Direction contract

THESIS: A career drawn as a night transit diagram. Four lines (Mobile, Backend, Web, AI) run through employer stations from 2018 and converge at one terminus, "Fullstack Developer": the title is the interchange. Refuses the dev-portfolio default of centred avatar, tagline, and equal cards.

OWN-WORLD: Night-map ground (deep blue-black), off-white signage labels, four flat saturated line inks (signal red Mobile, transit blue Backend, amber Web, green AI) used only as lines, station ticks, and legend chips. Stations are white-filled interchange pills with dark outlines. A signage grotesk (not Inter) carries every word; no gradients, glows, or shadows; 45° and 90° line geometry only.

STORY: Visitor reads who (Kevin Pleitez, Fullstack Developer, 7+ years), sees the lines converge, rides the vertical map through the stations to see where each skill was used, checks two project panels, and contacts at the terminus.

FIRST VIEWPORT: Left: map title block (name huge, "Fullstack Developer", 7+ years line, location). Right/full-bleed: the four lines entering from the left edge, bending at 45° and merging into a terminus marker labelled with the title; the Email button (primary) plus LinkedIn and GitHub sit at the terminus. Legend row under the title block doubles as the line filter. Mobile: title block on top, lines converge downward into the terminus with the buttons.

ADAPTATION (after finish review): the first viewport stacks the title block above the map rather than beside it, because the name at display size needs the full measure; the three lines running since 2018 enter full-bleed from the viewport's left edge beneath it, and only AI-assisted (opened 2025) starts at a terminal. Narrow screens keep the hero clear of the filter; the filter rides the experience map as a sticky single-row bar instead.

FORM: Mapa de metro (Vignelli-style transit diagram), position 1 on the ordered list (IMPECCABLE'S PICK; the roll assigned position 3, Tablero de salidas). seed:34e2bac0c69f8db4. Signature interaction: legend chips toggle a line, dimming the others and the stations it does not serve. Motion grammar: lines draw once on load (stroke-dashoffset), nothing on scroll, off under prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
