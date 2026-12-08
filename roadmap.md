# Template Foundry: Roadmap

What the tool does today and what could come next. Update after every feature. (Folder: `template-foundry/`.)

## Goal

Cut homepage and interior page design time and AI token use. The user decides visually. Claude only assembles or reviews.

## Where it stands today (2026-10-29)

- **Name:** Template Foundry (title, sidebar, docs). Folder, storage keys, repo, spec headers and the `website-builder.json` backup name keep their old names.
- **62 sections, 60 section CSS blocks** (plus `ADDED PIECES`).
  - Homepage (Homepage tab): 42 in 11 groups. 5 heroes, 5 categories, 4 about, 4 services, 3 financing (F1, F5, F6), 4 why, 4 testimonials (T5 to T8), 4 gallery, 4 FAQs, 1 brands (L1), 4 CTA banners (B1, B2, B3, B6). Numbered comments 1 to 33.
  - Interior pages (Pages tab): 20 in 6 groups (PH, IA, IT, IF, IS, IG). Numbered comments 34 to 50; page heroes share one `PAGE HERO` block.
- **Three panel layout:** sidebar tabs Homepage and Pages; right panel tabs Design, Images, Style. 44 theme controls (Colors 10, Fonts 3, Type 13, Buttons 14, Shape 4), 3 style presets, contrast check on Colors (8 pairs) and Buttons (5 pairs) with Closest fix.
- **Toolbar (sticky):** Project dropdown, pick count, save note, Undo, Redo, Export Page, My Page, Live Preview, Phone View, Remove Sections. Auto Layout and Starters sit in the sidebar. Edit Text and Arrange sit in the Design panel.
- **Per-section edits:** Edit Text, Edit link (URL and new tab), Motion (14 options; any choice animates the whole section), Style colors, gradients and Remove this piece, ImageKit photos with srcset, Image size (keeps the photo shape in splits), + and - on 20 card lists (Categories, C6 tabs, FAQs, T6 reviews, interior lists, added card rows, every checklist).
- **Ordering:** arrows or drag (Escape cancels) in Your Homepage and Your Page.
- **Arrange (inside a section):** move any piece earlier or later (pinned splits swap sides on desktop), select the group around it, Duplicate, Delete, and Add a new Heading, Paragraph, Button, Image, Checklist or Background photo. Section bar Reset Items undoes duplicates, deletes and added pieces.
- **Output:** Export Page (Copy or Download each of three files: `index.html`/`styles.css`/`script.js`, or `page.html`/`page.css`/`page.js`) or a build spec with Text, Link, Motion, Image, Style, Remove, Cards, Order, Items and Add lines. Save Build and Open Build back up the whole build.
- **Image library:** `image-library.js` holds 887 images in 98 folders built from `reference/imagekit-urls.json` (cjs paths skipped). Categories are still to do (Next up #1).
- **Startup:** the tool starts on `DOMContentLoaded` and draws its own placeholder images; an image policy (`Content-Security-Policy` meta) keeps placeholdit and unknown hosts from stalling the page (DEF-047).

## Shipped

### v1: Section catalog (2026-10-06)

- Static reference page of homepage sections.
- Copy HTML button on every section, with its comment label.

### v2: Section picker (2026-10-06)

- Sidebar of 11 groups. Options show on the right.
- 50 section variants: 7 heroes, 4 to 5 per other group.
- Checkbox picks. Heroes are pick-one.
- Pick counts per group.
- Your Homepage preview stacks picks in page order.
- Up and down arrows reorder picks.
- Picks saved in the browser.
- Copy Build Spec: numbered list of codes for Claude.
- Removed by request: visit and contact, forms, newsletter, resources.

### v3: Theme panel (2026-10-06)

- Tool tabs: Sections, Colors, Fonts, Type, Buttons, Shape.
- 47 theme controls that write CSS variables. Preview updates live.
- 23 Google Fonts (8 serif, 15 sans), loaded on demand.
- Linked defaults (example: button color follows primary until changed).
- Reset per panel, plus Reset Theme.
- Copy Theme CSS: full `:root` block.
- Build spec lists fonts and only changed variables.
- Catalog chrome isolated from the theme.

### v3.1: Toolbar and move (2026-10-06)

- Action buttons moved from the sidebar to a top toolbar.
- Copy Full HTML available from every view.
- Project moved to repo root as `template-foundry/`.

### v3.2: Docs (2026-10-07)

- Added `CLAUDE.md`, `architecture.md`, `roadmap.md`, `README.md`, `runbook.md`, `security.md`, `defect-register.md`.

### v3.3: Hardening and rename (2026-10-07)

- Page title, `h1` and meta renamed to Section Finder.
- Storage keys renamed to `section-finder-*` with a one-time migration.
- Saved theme data validated on read.
- ScrollOut pinned to 2.2.12 with an SRI hash.
- NMG placeholder script now edits text and attributes in place.

### v3.4: Edit Text (2026-10-07)

- Edit Text toggle: click any section text and type.
- Edits saved in the browser, shown in Copy HTML and Copy Full HTML.
- Build spec lists `Text: "old" -> "new"` under each section.
- Reset Text per section.

### v3.5: Export Page (2026-10-07)

- Export dialog copies a complete `index.html`, `styles.css` and `script.js`.
- CSS includes only the picked sections' blocks, numbered to match the HTML, with the theme written into `:root`.
- Hero title becomes the `h1`. Fonts link built from the chosen fonts.
- Project name field (page title and build spec) and NMG org slug field.
- Generator `tools/build-export.ps1` builds `export-data.js` and stamps `styles.css`; the dialog warns when they drift.
- FAQ accordion CSS moved into a shared `FAQ: ACCORDION` block.
- Copy Full HTML replaced by Export Page (section-only copy kept inside the dialog).

### v3.6: Images tab (2026-10-07)

- Images tab in the sidebar: pick a slot by clicking it, browse ImageKit folders as thumbnails, try photos live.
- Slot-sized transforms, srcset and measured sizes; alt text per image; "In use" marker.
- Paste-a-link fallback for ImageKit URLs.
- `tools/build-images.ps1` loads folders using the private key from Windows settings.
- Picks flow into the build spec, Copy HTML and Export Page.

### v3.7: Colors that work, and the Style tab (2026-10-08)

- Colors tab simplified: Primary, Secondary, Accent; Headings follow Primary, Eyebrows follow Secondary; one Body text color. Removed Primary dark, accent variants, Muted text and the Type tab eyebrow colors.
- All 50 sections' CSS moved to four text variables with light and dark scopes, so every color control now changes the page.
- Style tab: click any piece and set its text color or a solid or gradient background, with automatic light or dark text. Exports as per-section CSS.
- Remove this piece: hide any piece in the Style tab; exports leave it out and the spec adds `Remove "<text>"`.

### v3.8: ImageKit popup (2026-10-09)

- **Browse ImageKit** button opens a full-screen photo picker: folder list, large thumbnails with names, search across all folders.
- Clicking a photo applies it to the selected slot and closes the popup.
- Replaces the small folder dropdown and grid in the sidebar.

### v3.9: Single-image heroes (2026-10-09)

- Every hero now has one main image.
- H6 is now "Stacked, text above a wide framed image" (replaces the two-image collage).
- H7 is now "Full image with stat bar" (replaces the text-only hero; keeps the three stats in a Primary bar).

### v3.10: Five heroes (2026-10-09)

- Removed H6 and H7. Heroes are H1 to H5; 48 sections total.
- Need: a new single-image hero idea, if one comes up.

### v3.11: Add and remove cards (2026-10-09)

- + and - on each card in the Categories sections; grid columns adapt to the count.
- Reset Cards per section; export and build spec follow the new cards.
- Every element now has a stable id; Edit Text, Images and Style data moved to id-based storage (old data converted automatically).

### v3.12: About group update (2026-10-09)

- Removed the image stack (old A3) and team cards (old A5, kept for future interior pages via git history). 47 sections total.
- Founder note is now A3; its quote uses normal body text size.
- New A4: promises list with one image and a years badge.

### v3.13: Services update (2026-10-09)

- Removed alternating rows (old S3, an interior-page layout). Services are S1 to S4; 46 sections total.
- Text link hover underlines only the words, not the arrow, so the line stays even.

### v3.14: S4 process steps redesign (2026-10-09)

- S4 is now a grid: one image (sticky on desktop) beside the heading and four stacked steps.
- `initProcessLine` fills a vertical Accent line and turns each number circle Primary as the steps scroll past. Reduced motion shows everything filled.
- Export Page includes the script only when S4 is picked.

### v3.15: S2 and S4 images (2026-10-09)

- S2 renamed "Tall image cards": number tags removed, photos 25rem tall (800x1000 placeholders).
- S4 photo is landscape (1200x800 placeholder, 25rem to 30rem tall, wider than tall at desktop sizes); columns 1.05fr and 0.95fr.

### v3.16: Docs refresh (2026-10-09)

- All seven docs checked against the current tool: counts, tabs, modules, storage keys, export contents, browser support, security cleanup list.

### v3.17: Toolbar trim and style presets (2026-10-09)

- Toolbar is Export Page, Edit Text, Clear Picks. Build spec and theme CSS copies moved into the Export dialog. Reset Theme removed.
- Style preset list at the top of the Colors tab: Upscale, Professional, Modern. Sets 28 controls, keeps brand colors. Saved under `section-finder-preset`. Spec gets a `Preset:` line.

### v3.18: Review fixes (2026-10-09)

- Contrast check box on the Colors and Buttons tabs. `--on-primary` picks white or dark text on Primary automatically and exports.
- Text that used `var(--primary)` now uses the heading color, so it stays readable when a section goes dark. Link hovers add an underline.
- Style tab **Or choose a piece** list for keyboard users. Edit Text toggle no longer reads as "Done Editing, pressed" and restores FAQ open states.
- Export dialog **Download** buttons. Copy reports failures. Unpicking keeps focus in Your Homepage.
- Saved Style and Image picks carry a fingerprint and drop when markup under them changes.
- `build-export.ps1 -Check`; the script writes `styles.css` only after a successful parse and only when the stamp changed.
- Remove this piece (Style tab) shipped in v3.7 and is now listed there.

### v3.19: Drag to reorder (2026-10-09)

- Drag handle on each section bar in Your Homepage. Sections fold to their bars while dragging. Escape cancels. Arrows remain for keyboard users.

### v3.20: Products and Promos removed (2026-10-09)

- Removed group P (P1 featured products, P2 promo tiles, P3 sale banner, P4 offer cards) and CSS blocks 21 to 24 by request. Sections renumbered 1 to 32.

### v3.21: CTA banner trim (2026-10-09)

- Removed B4 (slim inline) by request. Codes keep B5 so older build specs still match.
- Larger images on the image CTAs: B2 padding clamp(8rem to 13rem); B3 and B5 image min-height clamp(28rem to 40rem).

### v3.22: Add and remove FAQs (2026-10-09)

- FAQ questions get the same + and − as Categories cards, in all four FAQ sections. Q3 columns are separate lists. Spec line reads `Cards (faq__list 2): ...` when a section has more than one list.

### v3.23: Save and open builds (2026-10-09)

- Toolbar note shows **All changes saved** with the time, or a red warning if storage is blocked.
- **Save Build** downloads the whole build as one JSON file; **Open Build** restores it. Covers roadmap wish "Save and load named builds".

### v3.24: Interior pages (2026-10-09)

- New **Pages** tab with its own list (**Your Page**), counts, drag order and export (`page.html`, `page.css`, `page.js`). The homepage list is untouched.
- 19 sections: 3 page heroes (gradient or image), 3 About, 2 Team, 3 Financing (logos with details), 3 Services (alternating Consultation, Delivery, Installation), 5 General blocks.
- + and − on team, providers, service rows, milestones, values and features. Save Build includes the page list.

### v3.25: Website Builder name (2026-10-09)

- Page title and sidebar `h1` now read **Website Builder**. Folder, storage keys, repo name and spec headers are unchanged, so saved data and old specs still work.
- All seven docs refreshed against the code.

### v3.26: Photo position and whole-button removal (2026-10-12)

- Images tab: **Photo position** with Zoom plus up, down, left and right sliders, and **Center photo** to undo. A photo that already fits shows a note to raise Zoom (no auto-zoom, see DEF-038). Moved photos skip the ImageKit crop. Saved per image, exported as a `--pos-N` class rule, and written to the spec as `(position: X% Y%) (zoom: Z)`.
- Style tab: clicking a button or text link picks the whole button, so **Remove this piece** leaves no empty outline (DEF-036).
- Every section heading sits centered above its grid or split.

### v3.27: Local photos (2026-10-12)

- Drop photos in `template-foundry/images/`, double-click **Refresh local images**, reload. They appear first in **Browse photos** (renamed from Browse ImageKit). The paste box also takes `images/<file>` paths.
- Exported pages keep `src="images/<file>"`; spec lines read `Image N: images/<file>`.

### v3.28: Spacing controls (2026-10-12)

- Style tab **Spacing** group: gap between items for any grid or flex layout, desktop column widths for two-column splits (equal, 40 / 60, 60 / 40, fit first, fit last), and section space above and below. Saved, exported as custom CSS, and written to the spec.

### v3.29: Sweco refinements (2026-10-12)

- New **T5 Review slider, one per slide** (`24. TESTIMONIALS: SLIDER`). `initReviewsSlider`: autoplay 6s, dots, arrow keys, touch swipe, pause toggle, holds on hover and focus. Exported.
- `initStagger` (`[data-stagger]`): C2 and S1 cards and the T5 slider reveal one after another (0.12s steps). `initHeroZoom` (`[data-hero-zoom]`): H3 photo eases from 1.08x to rest on load. Both exported, both off with reduced motion.
- Section padding is a fixed `3rem` (times Space scale). Hero split, C2, A1, F1 and B-image photos always fill their frames (`object-fit: cover`).
- C2: 6:5 photos, 1rem body padding, letter spacing on hover instead of underline. S1: smaller icons and padding. A1 and F1: flex text column with 1rem gaps, left aligned, 1.1rem text. A1 gap 2.5rem, F1 gap 1rem. B-image: 1rem flex gap.
- Fixed the H3 mobile media query (DEF-039).
- Every heading group (eyebrow, title, text) is a flex column with a 1rem gap: hero heads (H1, H2, H3) and the page CTA head moved from 1.25rem and 0.75rem, and the IG1 text block is now flex.
- A1 lost its offset image frame by request; renamed "Split with image and stats" (`4. ABOUT: SPLIT WITH STATS`).
- Removed C4 Icon tiles by request (markup, CSS block, card list). Sections renumbered: homepage 1 to 32, interior 33 to 48.
- Every image and text split uses `--split-gap`, now a fixed `1rem` (was 2.5rem to 6rem): A1, A3, A4, S4, F1, W3, T3, Q4, IA1, IT2, IF1, IF2, IS1, IG2. Edge-to-edge splits (H3, B3, B5, IS2) have no gap and are unchanged.

### v3.30: About, Financing and Testimonials trimmed, S3 hover photos (2026-10-12)

- Removed A3 Founder note by request (markup, CSS block). A4 keeps its code so older build specs still match.
- A4 promises are two paragraphs instead of an icon list; renamed "Promises text with image and years badge".
- S3 renamed "Dark split, photo left and hover service list right": a photo column beside the service rows. `initServicesHover` (`[data-services-hover]`) highlights the hovered or focused row and fades in that row's photo (one photo per row, pickable in the Images tab). Exported.
- Removed F2 Plan cards, F3 Slim band and F4 How-to-apply steps by request (markup, CSS blocks, theme scope entries). Financing is F1 only.
- Removed T1 Review cards, T2 Featured quote, T3 Split with rating and T4 Rating wall by request (markup, CSS blocks, theme scope entries). Testimonials is T5 only. Sections renumbered: homepage 1 to 24, interior 25 to 40.
- T5 sits in a rounded surface box (`.reviews-slider__box`) inside the container; the section itself has no background.
- Type tab: new Body text **Weight** (`--body-weight`, 300 to 800, default 400). Presets set it to 400. Tool panels stay at 400.
- Type tab: Hero title size, Section title size, Body size (new `--body-size`), Subtitle size and Eyebrow size are typed text fields that take a length or a `clamp()` instead of sliders. Values apply as you type once valid (`isSizeValue`); invalid input shows a red border. Base size (`--base-size`) and the `--hero-title-max`/`--title-max` tokens are gone; heroes read `--hero-title-size`. Presets carry clamp strings.
- About page: IA1 is two paragraphs (check list removed). New IA2 "Story split, image right, with highlights below" (`26. ABOUT PAGE: STORY WITH HIGHLIGHTS`, `.story-alt__highlights` with + and -). Removed the timeline (old IA2). IA3 Mission and values kept (rebuilt after a brief removal). Interior sections 25 to 40.
- New IF4 "Color band, headline left, button right" (`33. FINANCING PAGE: COLOR BAND`): Primary background, label, headline with accent asterisk, text, light button and disclosure. Converted from a Bootstrap snippet to BEM and theme tokens. Interior sections renumbered 25 to 41.
- New Brands group (tab before CTA Banners) with L1 "Scrolling brand logo slider" (`25. BRANDS: LOGO SLIDER`), converted from a Bootstrap snippet: grid track, edge fade mask, pauses on hover, focus and a pause button (WCAG 2.2.2), 6/4/3/2 logos per screen. `initBrandSlider` clones the logos at runtime; reduced motion shows a static wrapped grid. Interior sections renumbered 26 to 42.
- IF1 is now a provider picker: a checklist of 12 financing options (American First Finance, Acima, Kafene, Koalafi, Kornerstone, Lendmark, OKINUS, Progressive, Snap, Synchrony, Uown, Wells Fargo) with the user's copy and fine print. `initProviders` toggles each band, saves to `section-finder-providers` (in Save and Open Build), picks IF1 on first check, and adds a `Providers:` spec line; exports drop unchecked bands. Logos from ImageKit for six providers (sized to their 500px files), placeholders for six. `amica.png` is the Amica Insurance logo, not Acima, so Acima uses a placeholder. IF1 no longer has + and -.
- Type tab: each size field has a Fluid / Fixed switch (`data-part="mode"`). Fixed takes the clamp's max as a plain length; Fluid restores the preset or default clamp. Heading Case (`--heading-case`) removed by request. Size fields stack full width with a monospace value and no hint text. Inspector selects style their options for dark mode. Weight menus (`weightOf` on the control) show only the weights their font has (`FONTS[].weights`, now 300 to 800 where Google offers them); `snapWeights` in `apply` moves a missing weight to the closest one when the font changes.
- Section links never navigate in the builder (`initLinks` blocks `click` and `auxclick` on `linkFrom` targets). Exports are untouched.
- Style tab: removed **Or choose a piece** (`data-style-piece`, `buildPieceOptions`) by request; pieces are picked by clicking. This drops the DEF-030 keyboard path for the Style tab.
- Remove this piece moved from the Style tab to Edit Text: a red trash chip beside the clicked piece (undo icon on removed pieces, which show faded while editing). Same `hidden` style record, spec line and export.
- Images tab: removed the Image slot menu (`data-image-slot`, `buildSlotOptions`) by request. Pick a slot by clicking the image on the page.
- Photo picker: folders are grouped into categories (`IMAGE_CATEGORIES`, matched on folder path) under Your photos, Heroes, Appliances, Furniture, Mattresses, Services and Other folders (`.picker__group` labels). Brand and logo folders are never categorized. Hero slots open the Heroes category.
- Services page: removed the 01/02/03 numbers from IS1, IS2 and IS3 (markup and CSS). IS1 image and text gap widened from `--split-gap` to `clamp(2rem, 1rem + 4vw, 5rem)` by request.
- IF1 Apply buttons link to each provider's website in a new tab with `rel="noopener noreferrer"` and a visually hidden new-tab note. Progressive uses progleasing.com; Wells Fargo uses retailservices.wellsfargo.com.
- New A5 "Image with overlapping story card" (`7. ABOUT: OVERLAP CARD`) and F5 "Image with overlapping financing card" (`13. FINANCING: OVERLAP CARD`): the IS3 overlap look on the homepage, image on a 12-column grid with a white shadowed card over it (A5 image left, F5 image right). On mobile the card overlaps the bottom of the image by 4rem. New codes so old A3 and F2 specs never match. Sections renumbered: homepage 1 to 27, interior 28 to 44.
- IF1 rebuilt to match the My Comfy Casa financing page: full-width bands that alternate page and surface backgrounds, a large frameless logo left, and eyebrow, name, short accent rule, four-item check list and an Apply button right. Centered stack on mobile. No section heading; each provider name is an h2.

### v3.31: Review grid, full width slider (2026-10-15)

- New T6 "Six review cards in a grid" (`19. TESTIMONIALS: GRID`): eyebrow, title and subtitle over six white review cards, 3 by 2 on desktop, 2 on tablet, 1 on phones. Stars, quote, name and source per card. `.reviews-grid__list` takes + and - (noun: review). New code so old T1 specs never match.
- T5 carousel now spans the container width (was capped at 48rem). The quote text keeps its 38rem reading width.
- Sections renumbered: homepage 1 to 28, interior 29 to 45.
- Removed B5 Boxed card CTA by request (markup, CSS block, theme scope entries).
- New B6 "Parallax image with text on top" (`CTA Banner: Parallax`): full width photo with overlay, eyebrow, large title, text and two buttons, centered. `initParallax` (`[data-parallax]`, adapted from `components-lib/parallax.js`) moves the photo layer slower than the page; the layer bleeds 15% above and below so no gap shows. Off with reduced motion. Exported.
- Edit links (Next up #5 shipped): with Edit Text on, focusing or clicking any section button or link shows an **Edit link** chip (Ctrl+K also works). The Edit Link dialog sets the URL and "Open in a new tab" (`target="_blank" rel="noopener"`), with Reset to Original. `initLinks` saves to `section-finder-links` (in Save and Open Build), validates with `isSafeHref` (paths, anchors, NMG placeholders, http, https, tel, mailto only), and adds `Link "<label>": "old" -> "new"` spec lines. Links show in Copy HTML and Export Page.
- Sticky toolbar: Export Page, Edit Text, Save Build, Open Build and Clear Picks stay at the top while scrolling (static at 48em and under, where the toolbar is several rows tall). `initStickyToolbar` shares its height as `--toolbar-offset`, so the sticky section bars sit just below it and scrolled-to items are not hidden.
- Motion picker on every section bar: 13 options (Slide up default, Rise, Slide down, Slide from left, Slide from right, Fade, Blur in, Zoom in, Zoom out, Flip up, Tilt in, Wipe up, None). `initMotion` writes `data-motion` on the section and saves to `section-finder-motion` (in Save and Open Build); CSS variants live in `BASE. SCROLL REVEAL AND MOTION`, so exports need no new JS. Replays on change. `Motion:` spec line.

### v3.32: Framed category tiles (2026-10-19)

- New C5 "Framed photo tiles on a texture" (`4. CATEGORIES: FRAMED TILES`): centered title over five square photos in white shadowed frames that run nearly edge to edge (1rem side margins, not the content width), on a full-bleed background photo (swap in a wood or texture image) with the theme overlay. Category name fades in over the photo on hover and keyboard focus, always shown on touch screens. 5 columns, 3 on tablet, 2 at 48em, 1 on phones. `.cat-frame__grid` takes + and - (noun: card). Code C5, not C4, so old icon tile specs never match.
- Sections renumbered: homepage 1 to 29, interior 30 to 46.
- Images tab **Image size**: a Height slider (10 to 60rem) and Auto height. In two-column splits the photo keeps its shape (locked `aspect-ratio`) and the image column widens on desktop, up to 65% of the row; background photos make the section taller. Off for card grids, overlap layouts and logos, with a reason in the panel. First version set only `min-height`, which turned landscape photos portrait; replaced by request. Saved with the image record, exported as CSS, `(height: ...)` on the spec Image line.
- **Arrange** toolbar toggle: click any piece of a section (eyebrow, title, text, image, button, card), then move it earlier or later among its siblings from a floating chip or with Alt+Arrow keys. "Select the group around it" climbs to the heading group or column, so an image and its text can swap sides. Reset order per section. Saved to `section-finder-arrange` (in Save and Open Build), applied to the live markup so Copy HTML and Export Page carry it, `Order (...)` spec lines.
- Arrange chip **Duplicate** and **Delete** work on any piece, not just the 17 card lists: the card system now keeps "free lists" keyed by any parent uid in `section-finder-cards`. Copies get their own ids, so Edit Text, Images, Style and Links treat them separately. Arrange stays on across the reload. `Items (...)` spec lines.
- Arrange chip **Add** menu: Heading, Paragraph, Button, Image, Checklist, Background photo, inserted after the selected piece (background goes behind the section). Markup from static `<template data-add>` elements, CSS in the named `ADDED PIECES` block, exported only for sections that use it. Records `{id, type, after}` in `section-finder-added`, applied in `initCards` right after uids are set, so added pieces get uids `n<id>_<k>` and work with Edit Text, Images, Style, Arrange, + and - (`.add-cards` is a card list). Section bar Reset clears them. `Add <Type>: ...` spec lines.
- Motion now moves the whole section: any chosen option puts `data-motion` and `data-scroll` on the section tag and the inner pieces stay still; "Default (pieces slide up)" keeps the old piece-by-piece reveal. New explicit **Slide up** option (`slide-up`). Distances scaled up for whole sections (slides 3 to 4rem, Rise 6rem). Replay jumps to the start state with transitions off (DEF-048).
- Arrange **Move to**: move a piece to a different group in the same section (for example the A1 heading into the text column). Click Move to, then the piece it should go in front of; targets inside lists or text tags lift to the list or block. Saved in `section-finder-moves` (in Save and Open Build), applied before Arrange orders, undone by Reset order. `Move:` spec lines.
- (Removed 2026-10-20 by request) Added Row of cards restyled (user found them skinny, then asked for one row): `repeat(var(--cols, 3), minmax(0, 1fr))` on desktop (one column per card), 2 columns at 64em, 1 at 35.99em; 3:2 photo, card shadow, larger padding, text alignment inherits from the section (works with Align). A card with no visible photo (`:not(:has(.add-cards__media:not([data-style-hidden])))`) centers its text and gets more padding (2 to 3.25rem top and bottom).
- Checklists get a visible **+ Add item** button under the list (tool-only, never exported) that adds a copy of the last item to the end of that list. Also adds `[data-card-tools]` to `SKIP_TEXT_SELECTOR`, so check-list items with loose text (F5, IF1) stay editable now that lists carry card tools.
- H1, H2 and H4 main buttons switched from `btn--light` (white) to the standard `btn`, so every hero button follows the Buttons theme like H3 and H5. H1's second button keeps `btn--outline-light`. CTA banners (B1, B2, B3, B6), IF4 and IG5 still use `btn--light`.
- **Align** dropdown on every section bar (default, left, center, right): `data-align` on the section; `BASE. TEXT ALIGN` lines up all text plus heading groups, body columns and button rows. Kept off the full Style, Type and Colors tabs by request. Saved to `section-finder-align` (in Save and Open Build), `Align:` spec lines. Verified on all 58 sections: one alignment per section, no photo collapses.

### v3.33: Category tabs (2026-10-21)

- New C6 "Tabs, one category per tab" (`5. CATEGORIES: TABS`): centered heading group, a row of tabs, and one panel per category (photo left, title, text and button on a surface card right; photo on top below 64em). Tab row scrolls sideways on narrow screens.
- `initCatTabs` (`[data-cat-tabs]`) builds the tab buttons from the panel titles, so tabs always match the panels. ARIA tabs pattern: `role="tab"`, `aria-selected`, roving `tabindex`, Left, Right, Home, End. Without JS all panels show stacked. Exported.
- `.cat-tabs__panels` takes + and - (noun: tab, **Reset Tabs**). + adds a copy of the open panel after it; edit its title with Edit Text and the tab label follows.
- Sections renumbered: homepage 1 to 30, interior 31 to 47.

### v3.34: B6 parallax fix (2026-10-21)

- B6 photo now moves 40% slower than the page (was about 10%, too subtle to read as parallax). Layer bleed is sized from viewport and section height (`--parallax-bleed`) instead of a fixed 15%. See DEF-054.

### v3.35: Financing tabs (2026-10-22)

- New F6 "Tabs, one plan per tab" (`16. FINANCING: TABS`): same layout as C6, tabs on top, photo left and plan name, text, button and fine print right on a white card. Three plans: Special Financing, No Credit Needed, Store Credit Card.
- `initCatTabs` now finds panels and titles by `data-tabs-panel` and `data-tabs-name`, and names tab buttons from the list class (`fin-tabs__list` makes `fin-tabs__tab`). C6 markup got the same attributes. Up and Down arrows also move between tabs.
- `.fin-tabs__panels` takes + and - (noun: tab, **Reset Tabs**).
- Sections renumbered: homepage 1 to 31, interior 32 to 48.

### v3.36: T5 spacing and T7 split reviews (2026-10-22)

- T5: full section background `#f8f6f3`, the inner box is now a plain 56rem centered container, and section padding, heading gap, control gap and card padding are all tighter.
- New T7 "Photo with rating badge and stacked reviews" (`23. TESTIMONIALS: SPLIT`): sticky landscape photo (3:2) left with a white 4.9 rating badge over its bottom corner, heading group, three stacked review cards with an accent left border and a Read More Reviews button right. Photo on top below 64em.
- `.reviews-split__list` takes + and - (noun: review, **Reset Reviews**).
- Sections renumbered: homepage 1 to 32, interior 33 to 49.

### v3.37: Three panel layout (2026-10-22)

- Left panel tabs are now one row: **Homepage**, **Pages**, **Design**. Design holds Colors, Fonts, Type, Buttons and Shape as collapsible groups (Colors open), replacing five separate tabs.
- Images and Style moved to the toolbar. Each opens a right panel (`initInspector`) beside your page, so you edit photos and colors without leaving it. One click mode at a time: Edit Text, Arrange, Images or Style.
- New toolbar **My Page** button shows Your Homepage or Your Page from anywhere. The builder opens on it when you have picks.
- Checking a section in a group adds it and jumps back to your page, scrolled to the new section.
- Below 64em the right panel is a bottom drawer.

### v3.38: Webflow style panel (2026-10-22)

- Ported from the `section-finder-2` mockup. Left panel is Homepage and Pages only. The right panel is always open with Design, Images and Style tabs, like Webflow's style panel. Design holds the five theme groups in compact label and value rows, then **Edit on the page** (Edit Text, Arrange) under Shape.
- Toolbar buttons (Export Page, My Page, Save Build, Open Build, Clear Picks) are centered.

### v3.39: Change icons (2026-10-22)

- With Edit Text on, click any section icon for a **Change icon** chip and dialog: **Browse Google Icons** link, name box with live preview (accepts a name, display name or Google's copied code), Save Icon and Reset to Original. Keyboard: tab to the icon, Enter.
- Saved to `section-finder-icons` (in Save Build), applied to Copy HTML and Export Page, spec line `Icon "old" -> "new"`.

### v3.40: Material Design 3 interface (2026-10-22)

- The tool's own interface follows Material Design 3, written as local CSS (no Material CDN): neutral gray color roles (dark scheme for the side panels and toolbar, light for the page bars and dialogs), Fraunces and Figtree on the Material type scale, Material shapes, elevation, motion and 8% hover state layers.
- Components: navigation drawer items (56px pills), Homepage and Pages segmented button, filled, tonal and outlined pill buttons, primary tabs in the right panel, outlined text fields, badges, small FABs for card + and -, assist chips, menus and 28px dialogs. Section CSS and exports are unchanged.

### v3.41: Auto Layout (2026-10-22)

- New toolbar **Auto Layout** button builds a full homepage: one random section from each of Heroes, Categories, About, Services, Financing, Why Choose Us, Testimonials, FAQs and CTA Banners, in that order, with no two split layouts back to back. Brands and Gallery stay manual. Asks before replacing picks, then opens My Page.
- Toolbar buttons now wrap and stay centered beside the pick count instead of overlapping it.

### v3.42: Undo and Redo (2026-10-22)

- Toolbar **Undo** and **Redo** arrows, plus Ctrl+Z, Ctrl+Shift+Z and Ctrl+Y outside text fields. One history for every saved change (picks, text, links, icons, Arrange, added pieces, cards, images, styles, theme), up to 50 steps per tab, bursts within a second merged. Each step reloads in place and the save note names what changed.

### v3.43: Contrast details (2026-10-27)

- Each failing pair in the Colors and Buttons contrast boxes opens to show a sample of the text on its background, both hex codes, and the setting behind each (for example `Buttons > Colors > Text`), or "fixed" when it is not a setting.
- **Go to setting** opens that design group, scrolls to the field, focuses it and outlines it for 2 seconds.
- **Closest fix:** one-click buttons for the nearest text or background color that passes (mixed toward black or white in 2% steps, `fixColor`), with the ratio it reaches. Undo works as usual.
- Open rows stay open while you change colors. The box title is the only live region, so screen readers hear pass or fail, not every redraw.
- Subtitle size now also sets hero, CTA banner and financing intro text (DEF-055).
- New **Width** dropdown on section bars (default, wide, full) widens a section's container, for example C1 with 8 cards. Saved, exported as `data-width` with `BASE. SECTION WIDTH`, spec line `Width: full`. Hidden on sections that are already edge to edge.

### v3.44: Projects (2026-10-28)

- **Project** dropdown at the left of the toolbar holds up to 20 separate builds (for example three client homepages at once). Each project keeps everything Save Build keeps: both pick lists, theme, preset, text, links, icons, images, styles, cards, Arrange, motion, align, width, project name and slug.
- Switching saves the current build into the list, loads the chosen one, clears undo history and reloads. **+** creates a blank project (its name also fills the export Project name), the pencil renames it, and the trash deletes it after a confirm (turned off when only one is left).
- Stored in `section-finder-projects` in this browser. Existing work becomes the first project on first load.
- **Clear Picks** also clears every edit on the cleared sections (DEF-057).

### v3.45: Phone View (2026-10-28)

- Toolbar **Phone View** opens a dialog with the exported page (`buildHtml`, `buildCss`, `buildJs` inlined into an iframe `srcdoc`) in a 390px phone frame or 768px tablet frame. Media queries see the frame width, so it shows the real mobile layout without resizing the window. Placeholders are drawn locally (srcdoc inherits the page's image policy) and a `<base>` resolves local photos. Shipped wish #7. Links and form submits are blocked inside the frame.
- Toolbar and section bars respond to the center column with container queries; the bottom drawer starts minimized on narrow screens (DEF-058).

### v3.46: Text size in Edit Text (2026-10-28)

- Clicking body text, card labels, list items, buttons and other non-heading text in Edit Text shows a size chip (A-, value, A+, reset) under it. 0.125rem steps from 0.625 to 5rem. Stored as `size` on the piece's Style record, so it exports, adds `font size Nrem` to its `Style` spec line, and clears with the Style resets and Clear Picks. Titles, eyebrows, subtitles and hero and banner intro text are skipped (`SIZE_SKIP`); they follow Design > Type.

### v3.47: Starters and Page check (2026-10-28)

- **Starters** toolbar button: two homepage layouts (Appliance store, Furniture showroom; Mattress store and Hometown store removed by request) and three interior pages (About, Financing, Services) in `STARTERS`. Use saves the picks, clears edits on the old and new sections, sets the view and reloads. Undo restores.
- **Page check** in Export Page: sample text, placeholder photos, missing alt, heading order, links that go nowhere, the sample phone number and an empty org slug. Runs on the parsed export, plus `sampleText` from the text editor. Show jumps to the section.

### v3.48: Save to project folder (2026-10-29)

- Export Page row **Save to project folder**: **Choose folder** opens the browser folder picker; **Save all** writes the HTML, CSS and JS files straight into it, replacing the old ones. No Downloads folder, no `(1)` copies. Shipped Next up #10 and covers #3.
- The folder is remembered per builder project (IndexedDB `section-finder-folders`, keyed by project id). The browser may ask to allow access once per session. The first replace in a session asks to confirm.
- Edge and Chrome only. Other browsers see a note and keep Copy.
- Per-file Download buttons removed; Save all replaces them.
- Save all also writes `website-builder.json` (the whole project build) into the folder. Save Build and Open Build left the toolbar; **Restore** (project bar, after the trash can) loads a backup into the open project.
- Removed the **Alternate sections** color control (and its preset values). It only reached sections with `section--surface` built in, not every other section. The tint stays `#f6f3ee`; the Style panel changes one section. Dark-background button hover now defaults to `#f6f3ee` instead of following it.

### v3.49: Per-photo overlay (2026-10-30)

- Images panel **Overlay > Darkness** slider (0 to 90%) for photos with an overlay: H1, H2, C5, B2, B6, PH2, PH3 and added background photos (`OVERLAY_FRAMES`). Stored as `overlay` on the image record; **Theme default** clears it. Exports as `--overlay-opacity` and `--overlay` on that overlay box; spec adds `(overlay: N)` to the Image line.
- H2 and PH3 gradients now scale with `--overlay-opacity` (stops at 1.5x, 1.03x, 0.17x), so the per-photo value reaches them. At the 0.58 default they look the same as before.
- Section bar **Edge** (straight, angle bottom, angle top, angle both, curve bottom, curve top) and **Text** width (default, narrow, wide) dropdowns, through a shared `initBarSelect`. CSS only: `BASE. SECTION EDGE`, `BASE. TEXT WIDTH`. Trial features; keep or remove after use.
- Images panel **Photo filter**: Grayscale, Warm, Muted, Darker (`PHOTO_FILTERS`). Stored as `filter` on the image record, exported with the position class.
- Fonts: added Bodoni Moda, Crimson Text, IBM Plex Serif, Noto Serif, PT Serif, Noto Sans and Roboto (30 total: 13 serif, 17 sans).
- Removed Design > Colors > **Image overlay darkness** (and its preset values). It only reached some sections; the per-photo slider replaces it. `--overlay-opacity` stays fixed at 0.58 in `:root`; old saved theme values are dropped on load.

### v3.50: Collapsible side panels (2026-10-30)

- Above 64em, the left panel (Homepage and Pages) and right panel (Design, Images, Style) each have an arrow tab on their inner edge, centered on the screen over the page preview. Click to hide the panel fully (its column drops to 0); the tab moves to the window edge to bring it back.
- Removed the section bar **Edge** dropdown (trial from v3.49), its `BASE. SECTION EDGE` CSS and `section-finder-edge` key. The cut only showed the page background, so it was invisible on most sections.
- Removed **Page check** from Export Page (from v3.47): `pageIssues`, `renderCheck`, the text editor's `sampleText`, `SAMPLE_SKIP`, `SAMPLE_PHONE` and the `page-check` CSS.
- `initPanelCollapse`, classes `is-left-min` and `is-right-min` on `.builder`. Saved to `section-finder-panels` as a viewer preference, outside builds and undo. Below 64em the existing bottom drawer stays.

### v3.51: Brand logos and button borders (2026-11-03)

- L1 logos take + and - (`CARD_LISTS` entry `.brand-slider__track`, noun brand, **Reset Brands**). Card names fall back to the image alt text.
- L1 logos picked in Images are trimmed and fit (`t-true`, `c-at_max`) instead of cropped, inside a fixed 10rem by 3rem box. Default Amana uses the trimmed ImageKit logo.
- L1 adds as many loop copies as it takes to fill 6 slots, so short logo sets never leave a gap.
- S3: while Images is open, hover no longer swaps the photo; clicking a service row shows and selects its photo.
- Buttons tab: **Hover text** for normal and dark-background buttons. Border colors, border sides and an inner border were tried and removed by request the same day.
- Design tab group labels are bold with a divider between groups.
- Design > **Other titles**: 39 per-section size fields (typed size or clamp, Fluid / Fixed) for titles hero and section sizes do not reach, such as C1 card names, S3 service titles and the A4 badge. Shows only picked sections, with **Show all sections**. `--ts-*` variables in `:root` hold the size; section CSS uses `font-size: var(--ts-*)`. Fluid on a fixed size builds a clamp (`fluidSize`).

### v3.52: Webflow-style right panel (2026-11-03)

Tried in `section-finder-2`, then merged in.

- Right panel restyled like Webflow's style panel (`CATALOG CHROME: WEBFLOW DESIGN PANEL`, `--wf-*` tokens), 24rem wide. One compact row per control; color swatch and hex in one box; sliders with a typed number box; segmented buttons for Case, Fluid/Fixed and Eyebrow font; rarely used rows behind **More … options**. Images and Style tabs match.
- Design groups reorganized by what they style: Brand colors, Backgrounds, Hero title, Headings, Body text, Eyebrows, Buttons (Light sections / Dark sections switch), Layout, Other titles, Page hero (PH1, Pages tab only). Style preset at the top under a **Theme** heading. Reset sits next to each group name.
- New controls: Hero title (Font, Weight, Color, Color on dark, Size, Line height, Letter spacing; `optional`, falling back to Headings), Headings Color and Color on dark (`--heading-color`, `--heading-on-dark`), Body text Color and Color on dark (`--ink`, `--ink-on-dark`), Eyebrows Color and Color on dark (`--eyebrow-color`, `--eyebrow-on-dark`). 97 controls.
- Linked colors: purple chip shows what a color follows; the tune strip links any non-brand color to Primary, Secondary or Accent and steps it lighter or darker (stored `<base>|<shade>`, written as `color-mix()`). Brand dots in each color box link in one click without opening the strip.
- Live light and dark samples at the top of Hero title, Headings, Body text, Eyebrows and Buttons.
- Contrast: new checks for headings, eyebrows and body text on dark sections and body text on page and cards. Check boxes hide when everything passes. Red dots mark failing groups and colors.
- Toolbar on one row when the center column is 80rem or wider (DEF-064).
- Tried and dropped in `section-finder-2`: click an element on the page to show only its settings.
- Removed the Edit Text size chip. Sizes come from Design (Hero title, Headings, Body text, Other titles). Saved `size` values on Style records are ignored and dropped on read.

### v3.53: T8 coverflow reviews (2026-11-10)

- New T8 "Coverflow slider, center card in front" (`24. TESTIMONIALS: COVERFLOW`), modeled on the Southern Charm homepage reviews. Dark section, centered title with a Leave us a review link, five review cards: the current one in front, its neighbors dimmed and scaled behind. Round outlined prev and next buttons that fill with Accent on hover. Outline stars, accent reviewer name, uppercase source line. Side cards hide below 48em and the buttons move under the card.
- `initReviewsCover`: prev and next, arrow keys, touch swipe, click a side card to bring it forward. No autoplay. Exported; `cleanSection` strips `data-pos`, `aria-hidden` and `aria-live`.
- New Other titles size `--ts-t8` (T8 reviewer names).
- Sections renumbered: homepage 1 to 33, interior 34 to 50.

### v3.54: Start here guide and Design Studio name (2026-11-12)

- Visible name is now **Design Studio** everywhere: page title, sidebar, meta description, tool messages and docs. Folder, storage keys, repo name, spec headers and the `website-builder.json` backup name are unchanged, so saved work and old backups still load.
- `tools/publish.ps1` pushes a shared copy with no photos (empty `image-library.js` and `local-images.js` with `"shared": true`, no `images/` or `reference/`).
- **Start here** button in the sidebar opens a seven-step guide dialog for people new to the tool. Opens by itself on a browser's first visit (`section-finder-guide-seen`).
- New `START-HERE.md` at the repo root with the same steps, tips and a problems table. README links to it.
- **Live Preview** (toolbar): opens the exported page in a new tab (blob URL, same build as Phone View) at the viewer's own screen size.
- **Clear Picks** renamed **Remove Sections**: red outline, tooltip, asks before removing, and does nothing on an empty list.
- Section bar dropdowns read `Motion: <choice>` and `Text width: <choice>`, matching `Align:` and `Width:`. Copy HTML no longer wraps.
- Images tab shows only the intro until a page image is clicked. Then: Browse photos and paste link first, then alt text, position, size, filter and overlay.
- Shared copy (`"shared": true`) adds `is-shared` to the builder and hides every `[data-local-only]` piece: the NMG org slug field and For Claude review in Export Page.
- Sidebar subtitle: "Pick sections, style them, export your files."

### v3.55: Clickable contrast dots (2026-11-13)

- The red dot next to a failing color (for example Backgrounds > Page) is now a button. Click it to scroll to and outline that color's failing pair and focus its Fix button.
- Contrast box simplified: quiet outlined box with a red left edge, title `Low contrast (WCAG AA): N`, one line per pair (Aa sample, ratio, one **Fix** button). Dropped the expandable details, Go to setting and the second fix option.
- Removed the tune button and its Lighter / Darker strip. Brand dots link at full strength. Saved shades and shaded defaults still load and export.
- Brand dots hide the Accent dot while **No accent color** is checked (unless a color is already linked to Accent). Color picker drags preview only and save once (DEF-067).
- New **Backgrounds > Alternate sections** control (`--surface`, default `#f6f3ee`). The contrast check already tested eyebrows and headings on it, but there was no way to change it.
- Removed Color and Color on dark from Hero title, Headings, Body text and Eyebrows (8 controls; 90 left). Font colors and section backgrounds are set in the Style tab. Saved values for those keys are ignored; text uses the `:root` defaults.
- Text contrast checks moved to **Backgrounds** (headings, eyebrows, body on Page, Alternate sections, Cards, Dark sections). `--heading-color` and `--eyebrow-color` alias to Primary and Secondary. Issue rows name the background hex.
- Start here: new step 4 **Change colors** (use the Style tab). Guide is now eight steps.
- Removed the **Backgrounds** group (Page, Alternate sections, Cards, Dark sections). Section backgrounds are set in the Style tab; page tokens keep their `:root` defaults. **Borders** moved to Layout (presets still set `--line`). 86 controls in 9 groups.
- Text contrast checks moved to **Brand colors** (headings on white, eyebrows on white, white on dark sections, numbers and icons on dark sections).

### v4.0 stage 1 (section-finder-2 only): Webflow layout (2026-11-16)

Sandbox merge of section-finder and template-foundry (was webflow-project). section-finder is untouched.

- Left panel is now three tabs: **Sections**, **Navigator**, **Page** (`initLeftTabs`).
- **Sections** (`initLibrary`): Homepage / Pages switch, then one collapsible group per catalog group with a live thumbnail of every section (a cleaned, inert clone scaled from a 1280px stage, redrawn each time the group opens). **Add** / **Remove** per card, "N on page" per group. Cards drag onto the canvas (drop line shows the slot) or onto Navigator section rows.
- Center is always the page canvas (Your Homepage or Your Page). The old group panels stay in the DOM, hidden, so `showView` and the item contract are unchanged. The group tablists are kept but `hidden`.
- **Navigator** (`initNavigator`): ARIA tree of every section and its pieces (lazy children, icon, first class, text snippet). Click selects the piece in the Style tab (`style.selectElement`) and scrolls to it; hover outlines it. Section rows drag or Alt+Arrow to reorder. Arrow keys, Home, End, Enter.
- `initBuilder` returns `insertPick(item, index)` (heroes stay first) and `removePick`, and fires `sectionfinder:picks` after every pick change.
- Toolbar: **My Page** replaced by **Desktop / Tablet / Mobile** buttons. Tablet (768px) and Mobile (390px) show the export in an inline preview frame; Desktop returns to the editable canvas. Phone View stays.
- **Page** tab: Start here, Auto Layout, Starters.
- Next: stage 2 (full CSS controls in the Style tab, Hover / Focus / Active states, "This one / All section titles" scope, shadow, gradient, transform and transition pickers), stage 3 (Add palette, Settings tab, Save to my sections, Backspace fix).

### v4.1 (section-finder-2 only): Add palette, Pages list, All CSS (2026-11-17)

User asked for stages 2 and 3 together, plus a real interior pages list.

- Left tabs are now **Sections**, **Add**, **Navigator**, **Pages**. An "Editing: <page> (<file>)" line sits under them. The Homepage / Pages mode tablist is hidden; the Pages list drives it.
- **Pages** (`initPages`, `section-finder-pages`): Home plus interior pages (New, Rename, Delete). The active page keeps its picks and per-section edits in the normal keys; switching moves them into the page entry (`takeItemData`) and loads the other page (`putItemData`), clears undo, reloads. Export file names and the spec `Page:` line come from the page slug. Starters, Auto Layout and Start here moved under "Page tools".
- **Add** (`initAddPalette`): 19 webflow elements in Layout, Text, Media groups. Click adds after the selected piece, or inside it when it is a box (`ADD_BOXES`); drag shows a blue line or dashed box and drops there. The new piece is reselected after the reload (`select` in the saved view). Built on added pieces: `ADD_TYPES` has 12 new types with `template[data-add]` markup and CSS in `ADDED PIECES`; records take `into: true`. The Arrange chip still offers the first six.
- **My sections** (`initCustomSections`, `section-finder-custom`): Section tile or **New blank section** creates a catalog item from `template[data-custom-section]` (code `M<n>`, export code `M`, CSS block `CUSTOM SECTION`). Library cards for them have Delete.
- **Style tab, All CSS** (`initCssPanel`, `CSS_GROUPS`): Layout, Child of grid or flex, Spacing, Size, Position, Typography, Background, Borders, Effects, Custom CSS. Desktop / Tablet / Mobile and None / Hover / Focus visible / Active switches. Pickers instead of free text: unit box plus unit select, preset selects with Custom, swatches, segmented buttons, and pickers for shadow, gradient, transform and transition. Stored as `css: {"<size>|<state>": {prop: value}}` on Style records (`cleanCss` validates), written by `cssRules` through `styleRule`, so Export Page and previews carry it. The canvas Tablet / Mobile buttons switch the panel size too, and the preview refreshes on every change.
- Follow-up (same day): left tabs are a 2 x 2 grid. **Sections** holds Start here, Auto Layout and Starters at the top, then the homepage library only. **Pages** holds the page list, then the interior page library (Page Hero, About, Team, Financing, Services, General). Adding or dragging from either library switches the canvas to that page type (`showScope`). The New blank section buttons were removed; use the Add tab's Section tile.
- All CSS relaid out like template-foundry: label left that turns blue when set here and orange when inherited (from a larger screen or the None state; inherited values show as placeholders), size and state badges, preset chips under a text box, swatch plus text color field, margin and padding box model, offsets box. Section-finder extras: **Fixed / Fluid (clamp)** on Size and Gap (`fluidSize`, empty box uses the live size), brand color chips (Primary, Secondary, Accent, Surface, White, Dark) with a lighter or darker slider (`shadeCss`, color-mix), and a **Photo** background picker that opens the ImageKit picker (`images.pickPhoto`). `CSS_BLOCKED` now also allows `url(images/...)` for local photos. Section bar tools wrap instead of spilling over the right panel.
- Style tab merged into **Design** by topic (user choice). Markup: `.design-selector` (selected piece, scope, `[data-css-head]`, resets) above `.design-groups`; topic groups (`.design-topic`) hold a **Whole site** part (theme panels; Typography nests Hero title, Headings, Body text, Eyebrows, Other titles as `.design-group--sub`) and a **This piece** part (`[data-piece-only]`, quick fieldsets, `[data-piece-slot]`). `initStyle` gets the inspector root as its panel; `initCssPanel` fills slots (`SLOT_OF` puts Child of grid or flex into Layout) and marks groups `has-piece-style`. `initInspector` maps `style` to `design`; `syncPicking` keeps Design picking on except during Edit Text or Arrange. Old `#inspector-view-style` CSS now targets `#inspector-view-design .style-scope`.
- **This one / All section titles**: shows when a section title is selected. All section titles writes text color and All CSS to `section-finder-style-global`, rendered as `main :is(<SECTION_TITLES>)` and exported last under `SECTION TITLES`.

### v4.2 (section-finder-2 only): Save to my library (2026-11-18)

User asked for a button to keep a section they built for later, under a group like About.

- **Save** on every section bar opens the Save Section dialog (name, group to show under). `initSaveSection` stores the section and its edits in `section-finder-saved`, shared by every project, then reloads with that library group open.
- Saved sections show in their group of the Sections library as **Saved N** with Delete. Adding or dragging one places a new `my-N` copy (`useSaved`) cloned from the original catalog item, so the saved version never changes. Copies export with the base section's CSS block; the spec line reads `(copy of A1)`.
- Save all writes the library into the backup; Restore merges it.
- Drag to reorder: while sorting, each folded bar shows a live thumbnail (`.catalog-item__peek`, a `thumbCopy` scaled from the 1280px stage) and a group tag (`.catalog-item__group`). Both are removed on drop or Escape.
- Navigator delete: `.navigator__delete` on every row plus Delete or Backspace (`deleteRow`). Sections call `removePick`; added pieces `cards.removeAdded`; any piece `cards.canRemove` allows `cards.changePiece(el, "remove")` (only children too: `readCards` now keeps empty orders, and an empty free list order removes every child); pieces inside copies fall back to `style.toggleHidden`. Style-hidden pieces are left out of the tree.
- Navigator move: piece rows drag (`NAV_PIECE_MIME`, `pieceSpot`: top or bottom half of a row is before or after, middle of a `NAV_BOXES` row or any section row is inside) and Alt+Up/Down. Both call `arrange.movePiece`, which saves an Arrange order for the same parent or a Move for a new parent, so Copy HTML, Export Page and the spec follow. Moves stay inside the piece's own section.
- Removed the canvas Desktop / Tablet / Mobile buttons (user choice); Phone View and Live Preview cover previews. `setCanvasDevice` and `[data-canvas-device-view]` stay but nothing opens them.
- Navigator follows the page: on `sectionfinder:select` (any Style selection), `follow` opens the piece's ancestors, marks its row and scrolls only the Navigator pane. A selection made from the Navigator itself is skipped (same `selectedEl`).
- New blank sections are an empty `<section>` (`template[data-custom-section-bare]`, base `custom-bare` on the `section-finder-custom` record). Old records without `base` keep the wrap and heading template so their saved edits still line up. Empty ones show a dashed hint in the tool only (`.builder .custom-section:empty`). Open rows are kept by `itemId|uid` and survive the reload in `section-finder-nav-open` (sessionStorage).

### v4.3: Blank section classes and accessibility check (2026-11-19)

User asked that exported blank sections get meaningful BEM names and that exports keep semantic HTML and WCAG.

- A **Rename** button on blank section bars was tried and removed (user choice: it read as renaming any element's class). Names stay `Blank section N`.
- Export: `blankBlocks` gives each blank section a unique kebab-case block from its name (numbered on repeats or when the class already exists in the export CSS). `renameBlock` swaps `custom-section*` classes in the clone; `buildCss` emits a numbered banner per blank section with the `CUSTOM SECTION` CSS and its Style edits renamed through `BLANK_SELECTOR`. The HTML comment is numbered to match.
- **Accessibility check** box in the Export dialog (`auditPage`, `showAudit`): skipped heading levels, extra h1s, and added Image or Split photos with an empty alt. Never blocks export.
- **Section CSS in the Design fields** (a read-only Current CSS code box was tried first, then replaced by user choice): `sectionCssFor(el, size, state)` parses export data blocks once (`readSectionBlocks`) into `CSSStyleSheet`s, keeps rules whose selectors match the piece at that size (`mediaApplies`: min and max width only, at 1280, 1024 or 575px) and state (`CSS_STATE_PSEUDO`; pseudo-elements and universal selectors skipped), orders them by `selectorWeight` then source order, and returns each property's value with its selector and block (longhands plus `CSS_SHORTHANDS`). `initCssPanel` stores it in `fromSection` on every `build()`; `sectionValue` feeds placeholders (`hintFor`), select defaults (`<value> (section CSS)`), segmented buttons, ranges and pickers. Labels, segmented buttons and box inputs get `is-section` (green, `--css-section`), with the rule in the label title. A key under Selected piece names the three label colors.
- **Navigator moves made easier:** a section row drop now lands the piece first in the section (it used to append, so a last piece looked stuck). The "inside" band on box rows is the middle 60% (was 50%). **Wrap in div** (`.navigator__wrap`, W key, `wrapRow` then `arrange.wrapPiece`): saves an added div into the section, a move putting it in front of the piece and a move putting the piece inside it, swaps the piece for the div in the parent's Arrange order, then reloads with the new div selected and open.
- **Per-field undo** in the Design panel: `undoButton` (`.css-undo`, `data-css-undo`) on every `field()` row and Margin and Padding buttons under the box control. Shown only when a property is set at the current size and state (`markAll` toggles it; field rows keep the column so nothing jumps). `clearProps` drops those properties in one write, then `build()` redraws so the section value shows again.
- Possible next step: an "Apply to all" scope in the Style tab that writes a rule on the shared class (for example every `.add-container`) instead of one element.

## Next up

Highest value for time and tokens first.

| # | Idea | Why |
| --- | --- | --- |
| 1 | Categorized image library built from `reference/imagekit-urls.json` (already exported, no API key needed). Skip every file whose path contains `cjs` (379 files); use the remaining 887. Group into categories (heroes, kitchen, laundry, living room, bedroom, dining, mattresses, brands, logos), skip logos where photos are needed, and feed the Images tab picker | Pick photos by category instead of raw folders, and works today without the private key setup |
| 2 | Import a pasted build spec back into the picker (Open Build covers saved JSON files only) | Rebuild from a spec Claude or a teammate sent |
| 3 | ~~Download all three export files at once~~ Covered by Save to project folder in v3.48 | One click instead of three |
| 4 | Add and remove items in more homepage sections (services, testimonials, gallery) | Covers Categories, FAQs and the interior page lists today |
| 5 | Search or filter sections by name | Faster as the library grows |
| 6 | Per-section background toggle (light, surface, dark) | Fewer post-build tweaks |
| 7 | ~~Mobile preview toggle (390px frame)~~ Shipped in v3.45 as Phone View | Check stacking without devtools |
| 8 | Search photos by tag and custom metadata (nmg-bank tone, color, brand) | Faster than browsing folders |
| 9 | CSS background image slots | Sections only use `<img>` today |
| 10 | ~~Folder destination on the Export menu~~ Shipped in v3.48 as Save to project folder. Still to confirm on `file://` | Save export files straight to the project folder instead of copy or download |
| 11 | Client folders from inside the tool: create a client folder and export every file and the folder structure (`index.html`, `styles.css`, `script.js`, `images/`, interior pages) directly to it. Builds on #10 and #3 | One click per client, no manual file shuffling |
| 12 | ~~Rename the project to **Design Studio**~~ Shipped in v3.54 for the title, sidebar, messages and docs. Folder, `section-finder-*` storage keys, repo name and `website-builder.json` stay | Name matches what the tool has become |

## Later

- Split `index.html` sections into one file per section, generated into the page. Cuts token cost of edits.
- Export to NMG OneShop Custom Block format (HTML, CSS, JS per block).
- Auto-fill a picked layout with ImageKit photos by category (builds on wish #1).
- Add new groups: brands carousel (only if requested), video, blog teaser.
- Undo for Clear Picks.

## Not planned

- Visit or contact sections, forms, newsletter, resources. User does not want them.
- Heroes with more than one main image, or with no image.
- Server, accounts, or a build step. The tool must open from disk.
- Client fields for phone, email or address. User does not need them.
- Products and Promos sections. Removed 2026-10-09; recover from git history if needed.
- B4 slim inline CTA banner. Removed 2026-10-09.
