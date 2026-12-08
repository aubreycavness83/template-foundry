# Template Foundry: Claude Instructions

Scope: this folder (`template-foundry/`) only. The workspace `CLAUDE.md` still applies. This file adds tool-specific rules.

The tool's visible name and folder are **Template Foundry** (`template-foundry/`). Storage keys (`section-finder-*`), the spec header text `(section-finder)` and the `website-builder.json` backup name keep the old name on purpose. The original Design Studio lives in `design-studio/`; never edit it from here.

## Goal

Streamline homepage and interior page design with the least time and the fewest AI tokens.

- The user picks sections, theme, text, colors, cards and photos visually.
- Then either the user exports finished files with **Export Page**, or pastes a build spec and Claude builds or reviews from it.
- Every rule below exists to cut reading, guessing and rework.

## Doc map

Read only the doc the task needs.

| File | Read when |
| --- | --- |
| `runbook.md` | Never needed by Claude. User-facing quick guide. |
| `README.md` | Full feature reference. Rarely needed. |
| `architecture.md` | Changing the tool's code. |
| `roadmap.md` | Adding a feature. Update it after. |
| `security.md` | Touching storage, clipboard, external scripts, file loading, or innerHTML. |
| `defect-register.md` | Before fixing a bug (check for repeats). Log every fix after. |

## Token budget rules

The main files grow with every feature. Run `wc -l` for current sizes; do not record them here.

| File | Rule |
| --- | --- |
| `index.html` | Large. Never read whole. Grep. |
| `script.js` | Largest file. Only for tool behavior changes, never for a build. Grep. |
| `styles.css` | Large. Everything above the first `CATALOG CHROME` banner is shared base. Read that once per build. |
| `export-data.js`, `image-library.js`, `local-images.js` | Generated. Never read or edit by hand. |
| `reference/imagekit-urls.json` | About 2 MB. Never read whole; grep it. Skip every path containing `cjs`. |

- Find a section by code: grep `data-code="H3"`, then read that item only.
- Find its CSS by banner name: grep the comment label (example: `HERO BANNER: SPLIT` or `4. ABOUT: SPLIT WITH STATS`), then read to the next banner.
- Section comments: homepage blocks are numbered 1 to 33, interior page blocks 34 to 50. Heroes, CTA banners, `FAQ: ACCORDION` and `PAGE HERO` are named blocks (not numbered), and so is `ADDED PIECES` (exported only for sections with added pieces). 60 section CSS blocks plus `ADDED PIECES`.
- "Load / refresh my ImageKit folders" means: run `powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-images.ps1`. It needs `IMAGEKIT_PRIVATE_KEY` set by the user (user scope). Never ask for the key in chat, never write it to a file.
- To load from the saved export instead (no key), add `-FromFile template-foundry/reference/imagekit-urls.json`. It skips every `cjs` path.
- "Upload / push to GitHub" means: run `powershell -ExecutionPolicy Bypass -File template-foundry/tools/publish.ps1` (preview), then again with `-Push -Message "<summary>"`. It rebuilds the export, clones https://github.com/aubreycavness83/website-tool, copies the tool and pushes to `main`. The shared copy has no photos: `image-library.js` and `local-images.js` become empty stubs (`"shared": true`), and `images/` and `reference/` are left out. The local folder keeps everything. Never push the real photo lists by hand. See "Hosting" in `architecture.md`.
- If the user exported files with **Export Page**, the build is already done. Only touch what they ask about.
- Do not re-verify unchanged sections. Do not screenshot unless the user asks or layout changed.

## Building from a pasted spec

Two headers:

- `Homepage build spec (section-finder)`: build `index.html`, `styles.css`, `script.js`.
- `Interior page build spec (section-finder)`: one interior page. Ask the page file name if unclear (example: `about.html`).

Spec format:

```
Homepage build spec (section-finder)
Project: <name>

Sections in order:
1. H3 Heroes: Split, text left and image right
   Text: "Appliances and Furniture for Every Room" -> "Kitchens Built Around You"
   Image 1: https://ik.imagekit.io/... (alt: "...")
2. C2 Categories: Image cards with text below
   Cards (cat-card__grid): Refrigerators, Laundry, Living Room
   Style "Shop Our Departments": text var(--secondary)
   Remove "Browse by room"

Preset: Upscale (design vault)
Fonts: headings Fraunces, body Figtree
Theme changes from catalog defaults:
  --primary: #2a5a84; (Brand colors > Primary)
```

Spec lines under a section:

- `Text: "old" -> "new"`: the user's words. Apply exactly; do not rewrite them.
- `Link "<button text>": "old" -> "new"`: set that link's `href` to the new value. With `(new tab)` also add `target="_blank" rel="noopener"`.
- `Icon "old" -> "new"`: change that Material Symbols icon's ligature text from `old` to `new` (keep its classes and `aria-hidden`).
- `Align: left|center|right`: add `data-align="<value>"` to that section element and keep the `BASE. TEXT ALIGN` block. All text in the section and its heading group, body and button rows line up that way.
- `Width: wide|full`: add `data-width="<value>"` to that section element and keep the `BASE. SECTION WIDTH` block. `wide` widens its `.wrap` or `__inner` container by 20rem; `full` runs it edge to edge with a `clamp(1rem, 2.5vw, 2.5rem)` gutter.
- `Motion: <value>`: add `data-motion="<value>" data-scroll` to that section element so the whole section animates (`slide-up`, `rise`, `slide-down`, `slide-left`, `slide-right`, `fade`, `blur`, `zoom`, `zoom-out`, `flip`, `tilt`, `wipe`, `none`) and keep the matching rules from `BASE. SCROLL REVEAL AND MOTION`. No line means the default: no attributes on the section, its heading and cards slide up one by one.
- `Image N: <url> (alt: "...")`: the user's ImageKit picks. Use as is, with the workspace srcset rules.
- `(position: X% Y%)` and `(zoom: Z)` on an Image line: the user moved or zoomed that photo. Drop `h-` and `fo-auto` from its ImageKit transforms (keep `w-`, `q-80`, `f-auto`). Through a modifier class (`<img class>--pos-N`) set `object-position: X% Y%`; with zoom also set `transform-origin: X% Y%`, `scale: Z` and `clip-path: inset(Y*k (100-X)*k (100-Y)*k X*k)` in percent, where `k = 1 - 1/Z`.
- `Edge: <value>`: add `data-edge="<value>"` to that section element and keep the `BASE. SECTION EDGE` block (`angle-bottom`, `angle-top`, `angle-both`, `curve-bottom`, `curve-top`).
- `Text width: narrow|wide`: add `data-measure="<value>"` to that section element and keep the `BASE. TEXT WIDTH` block.
- `(filter: F)` on an Image line: set `filter: F` on that image through its modifier class (`<img class>--pos-N`).
- `(overlay: N)` on an Image line: that photo's overlay darkness. On the box whose `::after` is the overlay (example `.hero-gradient__media-wrap`, `.add-bg`), set `--overlay-opacity: N; --overlay: rgba(10, 18, 30, N);`.
- `(height: Nrem)` on an Image line (background photo): set `min-height: Nrem` on the section.
- `(height: Nrem, ratio: R, column: start|end)` on an Image line (split layout): the user enlarged the photo and kept its shape. Inside `@media (min-width: 64.01em)`: on the nearest two-column grid around the image, set `grid-template-columns: min(<N*R>rem, 65%) minmax(0, 1fr)` (image column first for `start`, last for `end`); on the image's media wrap set `height: auto; min-height: 0; aspect-ratio: R; align-self: center`.
- `Image N: images/<file>`: a local photo from `template-foundry/images/`. Copy that file into the project's `images/` folder and use it as is (no ImageKit transforms or `srcset`).
- `Cards (<list class>): A, B, C`: the cards kept, in order. Build that list with exactly those cards (duplicate or drop as needed) and set the grid columns to fit. A section with two lists (Q3) reads `Cards (faq__list 2): ...`.
- `Style "<text>": text <color>, background <value>`: per-piece colors. Apply to that one element (or the whole section when it says `Whole section`). With a new background, switch that area's text to light or dark for contrast. A text color on `Whole section` or a card recolors all text inside it.
- `Remove "<text>"`: leave that element out.
- `Add <Type>: after <piece> (ADDED PIECES, nN)`: the user added a new piece (Heading, Paragraph, Button, Image, Checklist, Container, Div block, Grid, Split, Button row, Heading group, Card, Text link, Span, List, Quote, Icon) right after that piece. `Add <Type>: inside <piece>` puts it inside that box as its last child. `Add Background photo: behind the whole section` adds `.add-bg` as the section's first child and `has-add-bg` on the section (text switches to light). Markup is in the `<template data-add="...">` elements at the end of `index.html`; copy the `ADDED PIECES` CSS block. Later `Text:` and `Image N:` lines apply to it.
- `Items (<parent>): <child> "text", <child> "text" (copy), ...`: the user duplicated or deleted pieces inside that parent (any element, not just card lists). Build exactly these children in this order. `(copy)` is a duplicate of the same-class piece before it; give it the text from that item's `Text:` lines, or new client copy. A missing child was deleted.
- `Move: <piece> in front of <target>` or `Move: <piece> to the end of <parent>`: the user moved that piece to a different group in the section. Put it in the markup right before the target (or as the last child of the parent), in the order the Move lines are listed, then apply any Order lines.
- `Order (<parent>): <child>, <child>, ...`: the user rearranged that parent's children. Put them in exactly this order in the markup. If the parent is a grid or flex layout whose CSS pins children with `grid-column`, `grid-row` or `order`, also swap those values between the moved children inside `@media (min-width: 64.01em)` (Export Page does this automatically). A child with text in quotes is the one among same-class siblings that holds that text. If the order puts text before an image in a split, keep the workspace rule: image first on mobile (`order` or `column-reverse` at the breakpoint).
- `Style ".<class>": gap Nrem, columns <a b> on desktop` and `Style Whole section: padding-block Nrem`: spacing changes. Set `gap` on that element; set `grid-template-columns` only inside `@media (min-width: 64.01em)` so it still stacks on smaller screens; set `padding-block` on the section.
- `css (<size>, <state>) prop: value; prop: value` inside a `Style` line: All CSS from the Style tab. No size means desktop (base rule). `tablet` goes in `@media (max-width: 64em)`, `mobile` in `@media (max-width: 35.99em)`. States: `hover` is `:hover`, `focus` is `:focus-visible`, `active` is `:active`. Apply through a modifier class on that element, like Export Page does.
- `All section titles (SECTION TITLES): ...`: one shared rule for every section title (not hero or CTA titles). Write it last in the CSS under a `SECTION TITLES` banner with the selector `main :is(.section-head__title, .text-block__title, .fin-band__title, .fin-overlap__title, .about-overlap__title)`.
- `Page: <name> (<slug>.html)` under an interior page header: the page file name to use.
- Code `M<n>` (My sections): a blank section the user built. New ones are an empty `<section class="custom-section section">` (`template[data-custom-section-bare]`); older ones use `template[data-custom-section]` (wrap and heading). The spec line shows its name (`M3 My sections: Blank section 3`). Swap `custom-section` for the kebab-case name in every class (`blank-section-3`, `blank-section-3__inner`) and use a numbered comment and CSS block with the name in caps (`3. BLANK SECTION 3`), like Export Page does. Then apply the `Add` lines under it (`inside section` means directly in the section).
- `M<n> <Group>: <name> (copy of A1)`: a section saved to the user's library and placed again. Build it from code `A1` (its markup and CSS block), then apply the lines under it.
- `Preset: <name> (design vault)`: the matching style profile in `aubrey-personal/design-vault/`. The listed theme values already include it.
- Theme values may be `color-mix(...)` (a color linked to a brand color, lighter or darker) or `--ts-*: <size>` (an Other titles size, a rem value or clamp). Copy them into `:root` as written; section CSS already reads them.
- `Theme: catalog defaults` means no theme changes.

Steps:

1. If `Project:` is blank, ask for the project name once.
2. For each code, copy the section's markup (the comment label plus the section element, not the `.catalog-item__bar`).
3. Copy the matching CSS block plus the base CSS it depends on.
4. Hero title `h2` (H or PH) becomes the page `h1`. Keep heading order valid. With no hero, add a visually hidden `h1`.
5. Renumber section comments in HTML and CSS to match the new page order, starting at 1.
6. Copy the default `:root` tokens, then apply only the variables the spec lists.
7. Rewrite remaining placeholder copy for the client. Keep placeholdit images unless real assets exist.
8. Follow workspace rules: new project template, BEM, grid over flex, a11y, script order.

**Review against an intake form:** when the user pastes a spec plus a client intake form, list what the form asks for that the spec lacks (sections, services, financing, copy, photos), and anything in the spec the form contradicts. Do not build unless asked.

Code prefixes:

- Homepage (Sections tab): H heroes, C categories, A about, S services, F financing, W why choose us, T testimonials, G gallery, Q FAQs, L brands (logo slider, by request), B CTA banners (B1, B2, B3, B6; B4 and B5 were removed).
- Interior pages (Pages tab): PH page hero, IA about page, IT team page, IF financing page, IS services page, IG general blocks. Each page is built and exported on its own (`page.html`, `page.css`, `page.js`).

## Editing the tool

- Vanilla JS only. No build step. Must work from `file://`.
- All JS lives in `script.js` inside one IIFE. ScrollOut and NMG placeholder scripts stay separate in `index.html`. The tool itself starts on `DOMContentLoaded` (never `load`, which waits for placeholder images, DEF-047); exported page scripts keep the workspace `load` pattern.
- `index.html` limits images with a `Content-Security-Policy` meta (`img-src`). A new image host (for example a new logo CDN) must be added there or its images will not show in the tool. placeholdit is left out on purpose: the tool draws its own placeholders and exports keep the placeholdit links (DEF-047).
- Catalog chrome (sidebar, toolbar, item bars) must not read theme variables. Only section CSS uses theme tokens.
- The chrome follows Material Design 3, written locally (no Material CDN or web components). Tokens live in `CATALOG CHROME: MATERIAL 3`: `--md-sys-color-*` roles (dark scheme on `:root` and the toolbar, light scheme on `.builder__main`, dialogs and chips), `--md-sys-typescale-brand` (Fraunces) and `-plain` (Figtree), `--md-sys-shape-*`, `--md-sys-elevation-1` to `3`, `--md-sys-motion-*` and state layers (`--md-sys-state-hover` 8%, `-focus` 10%, mixed with `color-mix()`). New tool UI uses these tokens and Material component shapes (40px pill buttons, 56px nav items, 48px tabs, 4px outlined fields, 28px dialogs). Never use `--md-sys-*` in section CSS.
- New theme controls: add one entry to `THEME_CONTROLS` (pick its `panel` from `PANEL_TITLES`), add the default to `:root` in `styles.css` unless it is `optional`, and use the variable in section CSS. No other wiring needed. If a preset should set it, add it to each `THEME_PRESETS` entry. Schema fields are in "Theme control schema" in `architecture.md`.
- A new in-section title (card name, badge number, list title) gets its own Other titles variable: `font-size: var(--ts-<code>)`, a `--ts-<code>: <current size>;` default in `:root`, and a `panel: "titles"`, `type: "size"` control with the same `value` and `items: ["<catalog item id>"]`.
- New section or group: see "Adding a section" and "Adding a group" in `architecture.md`. Interior page sections go in a `data-scope="page"` panel.
- New add and remove list: one entry in `CARD_LISTS` (selector, default columns, noun). New nouns need a `CARD_PLURALS` label.
- New storage key: write through `storeItem`, validate on read, add it to the `initBackup` key list, and update `security.md` (SEC-02, SEC-16).
- **After any change to `styles.css`, `script.js` or section markup, run** `powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-export.ps1`. It rebuilds `export-data.js` and stamps `styles.css`. Fix every `WARN` it prints. Add `-Check` to only test whether the export is current (exit 1 when stale). If skipped, the Export dialog shows an out-of-date warning.
- Section text colors use only `var(--heading-color)`, `var(--eyebrow-color)`, `var(--ink)` or `var(--accent-text)`. Dark areas join the dark scope list and white cards join the light scope list in `BASE. THEME HOOKS`. Never hard-code white or grey text. See "Color system" in `architecture.md`.
- Body-type text sizes use `var(--body-size)` or `calc(var(--body-size) * N)`, never a fixed rem, so Design > Body text > Size reaches them (DEF-049). Titles use `--title-size` or `--hero-title-size`, eyebrows `--eyebrow-size`, subtitles and any intro paragraph right under a section, hero or banner title `--lede-size` (DEF-055).
- Tool-only CSS goes in a block whose banner starts with `CATALOG CHROME`. Never put tool selectors in `BASE.` blocks; they get exported.
- The right panel (Design, Images, Style) is styled in `CATALOG CHROME: WEBFLOW DESIGN PANEL` with `--wf-*` tokens, not the Material 3 tokens.
- Section spacing defaults: heading groups (eyebrow, title, text) are a flex column with `gap: 1rem`. Image and text splits use `gap: var(--split-gap)` (1rem). Section padding is `--section-padding` (3rem times Space scale).
- Motion hooks: `data-stagger` on a card list plus `data-scroll` on each card staggers the reveal; `data-hero-zoom` on a hero eases its photo in; `data-reviews-slider` boots the T5 slider; `data-reviews-cover` boots the T8 coverflow; `data-services-hover` on S3 swaps its photo per hovered row; `data-cat-tabs` on C6 builds one tab per `.cat-tabs__panel` from its `.cat-tabs__name`; `data-brand-slider` loops the L1 logos; `data-parallax` on B6 shifts its `data-parallax-layer` photo on scroll. `cleanSection` strips their runtime state, and `buildJs` exports only the ones a page uses.
- Text is left aligned by `html .wrap` so a host `.wrap` rule cannot center it (DEF-043). A section that centers a `.wrap` element needs a two-class selector, for example `.cta-solid .cta-solid__inner`.
- CSS that several sections share goes in a named (unnumbered) block, like `FAQ: ACCORDION` or `PAGE HERO`. A section must not depend on another numbered section's block.
- Never interpolate user input into `innerHTML`. See `security.md`.
- Docs: use the Edit or Write tool. Not PowerShell 5.1 (mangles UTF-8), not Perl one-liners that insert non-ASCII (DEF-032, DEF-034). No em dashes.
- After any fix, add an entry to `defect-register.md`. After any feature, update `roadmap.md` and `README.md`.

## Do not build

- Visit or contact sections, forms, newsletters, resources sections.
- Products and Promos sections, or a slim inline CTA (old B4). Removed by request.
- Icon-only category tiles (old C4). Removed by request.
- Nav, footer, city lists (workspace rule). Logo strips only as L1, which the user asked for.
- Homepage heroes without exactly one main image (no image collages, no text-only heroes). Interior page heroes (PH) may be a gradient with no image; the user asked for that.
