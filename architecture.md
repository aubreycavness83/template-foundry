# Template Foundry: Architecture

How the tool is built. Read before changing code. The tool and folder are named Template Foundry (`template-foundry/`); storage keys and spec headers still say `section-finder`.

## Overview

- Static, single page app: `index.html`, `styles.css`, `script.js`, three generated data files and three PowerShell generators.
- No server, no build step to open it, no dependencies to install. The generators only run after CSS, markup, ImageKit or local photo changes.
- Opens directly from disk (`file://`) in any modern browser, or from GitHub Pages (see "Hosting").
- State lives in the browser's `localStorage`. Save all (Export Page) writes it to `website-builder.json` in the project folder; Restore loads it back.
- Two pick lists (scopes): `home` (Sections tab, homepage) and `page` (Pages tab, one interior page).

## File map

Line counts change with every feature, so they are not listed. Check with `wc -l` when needed. The three main files are large (index.html, styles.css and script.js are each several thousand lines): grep, never read whole.

| File | Role |
| --- | --- |
| `index.html` | Page shell, sidebar, toolbar, dialogs (picker, export, edit link), all 61 sections (41 homepage, 20 interior), `<template data-add>` markup for added pieces |
| `styles.css` | Base tokens and shared base (up to the first `CATALOG CHROME` banner), catalog chrome, every section's CSS |
| `script.js` | All behavior in one IIFE |
| `export-data.js` | Generated. Base CSS, 60 section CSS blocks plus the `ADDED PIECES` block and the section-to-block map for Export Page. Built by `build-export.ps1`. |
| `image-library.js` | Generated. ImageKit folders and public image URLs for the Images tab: 887 images in 98 folders, built from `reference/imagekit-urls.json`. |
| `local-images.js` | Generated, small. Photos in `images/` for the Images tab (`window.SECTION_FINDER_LOCAL_IMAGES`, same shape as `image-library.js`, URLs like `images/<file>`). Built by `tools/build-local-images.ps1` or `Refresh local images.cmd`. |
| `images/` | Local photos (user files). Kept in the repo only as `.gitkeep`. |
| `tools/build-export.ps1` | Generator. Run after any CSS or section markup change. `-Check` only tests freshness. |
| `tools/build-images.ps1` | Writes `image-library.js` from the ImageKit API (private key from the environment) or from `-FromFile`. |
| `tools/build-local-images.ps1` | Writes `local-images.js` from the photos in `images/`. Subfolders become their own folders. |
| `Refresh local images.cmd` | Double-click launcher for `build-local-images.ps1`. Windows only. |
| `components-lib/faq-accordion.js` | Reference copy (ES module). Not loaded. |
| `components-lib/tabs.js` | Reference copy (ES module). Not loaded. |
| `reference/imagekit-urls.json` | About 2 MB. Full ImageKit file export (1,266 files, 379 with `cjs` in the path). Not loaded. |

The `components-lib/` files are the workspace library versions. `script.js` holds adapted, non-module copies (`initFaqAccordion`, `initTabs`) so the page runs from `file://` without module loading.

## Hosting

- Repo: https://github.com/aubreycavness83/website-tool (branch `main`). The repo root is the contents of `template-foundry/`.
- GitHub Pages serves the files as is. Nothing runs on the server.
- The PowerShell generators never run on Pages. They run on a Windows machine, and their output (`export-data.js`, `image-library.js`, `local-images.js`) must be committed.
- Publish order: edit in `main-backup/template-foundry/`, run `build-export.ps1` (and the image generators if photos changed), then copy the folder into a clone of the repo, commit and push.
- A stale `export-data.js` on Pages shows the out-of-date warning in Export Page for every visitor.
- Hosted Images tab: shows only photos committed to `images/` and listed in the committed `local-images.js`. **Refresh local images** does nothing for visitors.
- Storage on Pages is per origin (`aubreycavness83.github.io`), not per file path. Picks saved from `file://` do not carry over; move them with the backup file and Restore.
- The `img-src` Content-Security-Policy allows `'self'`, so committed `images/` files load on Pages.

## Page layout

```
.builder[data-builder][data-scope] (grid: 17rem sidebar | main | 21rem inspector; .has-inspector is always on)
├── aside.builder__sidebar
│   ├── .builder__brand              h1
│   ├── .builder__modes              tablist (one row): Homepage (#mode-sections), Pages
│   ├── #mode-panel-sections         tablist .builder__tabs--home (11 groups + Your Homepage)
│   ├── #mode-panel-pages            tablist .builder__tabs--pages (6 groups + Your Page)
├── main.builder__main
│   ├── .builder__toolbar            pick count [data-count="active"], save note [data-save-status],
│   │                                Export Page, My Page, Phone View,
│   │                                Clear Picks. Project bar holds Restore and the hidden file input [data-build-file]
│   ├── section.catalog-panel x10    homepage groups (#panel-heroes ... #panel-cta)
│   ├── section.catalog-panel x6     interior groups, data-scope="page" (#panel-page-hero ... #panel-page-general)
│   ├── section#panel-layout         Your Homepage, [data-layout="home"]
│   └── section#panel-page-layout    Your Page, data-scope="page", [data-layout="page"]
├── aside.builder__sidebar.builder__inspector[data-inspector]   right style panel, always open
│   ├── .inspector-tabs              tablist: Design, Images, Style ([data-inspector-tab])
│   ├── #inspector-view-design       .wf-all (Theme, Collapse all), .wf-head (preset), details.design-group x10 ([data-theme-panel] bodies), then .inspector-tools: Edit Text, Arrange
│   ├── [data-images-panel]          slot select, alt, Browse ImageKit, paste link, resets
│   └── [data-style-panel]           piece select, text color, background, gradient, remove, resets
├── dialog[data-image-picker]        ImageKit photo picker
└── dialog[data-export-dialog]       Export Page: files (Copy each), Save to project folder, For Claude review (Build spec), extras (sections HTML, theme CSS)
p.catalog-status                     aria-live region for announcements
```

- A panel without `data-scope` is `home`. `initBuilder` copies each panel's scope onto its items (`item.dataset.scope`).
- Showing a panel sets the active scope (`setScope`) and `builder.dataset.scope`. Theme, Images and Style tabs keep the last scope, so Export Page and Clear Picks act on the list last opened.

## Catalog item contract

Every section is wrapped like this. `script.js` depends on this shape.

```html
<div class="catalog-item" id="v-cat-overlay"
  data-group="categories" data-group-name="Categories"
  data-code="C1" data-name="Image cards with overlay labels">
  <div class="catalog-item__bar">
    <!-- script.js prepends span.catalog-item__grab (drag handle) -->
    <label class="catalog-item__pick">
      <input class="catalog-item__check" type="checkbox">
      <span class="catalog-item__code">C1</span>
      <span class="catalog-item__label">Image cards with overlay labels</span>
    </label>
    <div class="catalog-item__tools">
      <button class="catalog-item__move" data-move="up" aria-label="Move C1 ... up">
      <button class="catalog-item__move" data-move="down" aria-label="Move C1 ... down">
      <!-- script.js inserts Reset Text and Reset <Cards> here -->
      <button class="catalog-item__copy">Copy HTML</button>
    </div>
  </div>

  <!-- 1. CATEGORIES: OVERLAY CARDS -->
  <section class="cat-overlay section">...</section>
</div>
```

Rules:

- The section must be the **last element child**. Copy HTML uses `lastElementChild`.
- The comment label must sit directly before the section. Copy HTML includes it, and `build-export.ps1` maps it to a CSS block.
- `data-group` must match a panel id (`panel-<group>`) and a `data-count` badge.
- `id` must be unique and stable. Saved picks reference it.

## Groups and codes

Homepage (Sections tab, scope `home`):

| Group | `data-group` | Codes | Pick rule |
| --- | --- | --- | --- |
| Heroes | heroes | H1 to H5 | One only |
| Categories | categories | C1 to C3, C5, C6 | Many |
| About | about | A1, A2, A4, A5 | Many |
| Services | services | S1 to S4 | Many |
| Financing | financing | F1, F5, F6 | Many |
| Why Choose Us | why | W1 to W4 | Many |
| Testimonials | testimonials | T5 to T8 | Many |
| Gallery | gallery | G1 to G4 | Many |
| FAQs | faq | Q1 to Q4 | Many |
| Brands | brands | L1 | Many |
| CTA Banners | cta | B1, B2, B3, B6 | Many |

Interior pages (Pages tab, scope `page`):

| Group | `data-group` | Codes | Pick rule |
| --- | --- | --- | --- |
| Page Hero | page-hero | PH1 to PH3 | One only |
| About Page | page-about | IA1 to IA3 | Many |
| Meet the Team | page-team | IT1, IT2 | Many |
| Financing Page | page-financing | IF1 to IF4 | Many |
| Services Page | page-services | IS1 to IS3 | Many |
| General | page-general | IG1 to IG5 | Many |

- `HERO_GROUPS` (`heroes`, `page-hero`) is also `SINGLE_PICK_GROUPS`. Export renames a hero's `h2` to `h1`.
- Group count badges add both lists; the toolbar count shows the active list only.

## CSS structure

In order:

1. `BASE. TOKENS AND RESET`: `:root` theme variables and reset.
2. `BASE. LAYOUT`, `SECTION HEAD`, `BUTTONS AND LINKS`, `THEME HOOKS`, `SCROLL REVEAL AND MOTION`.
3. `CATALOG CHROME`: tool UI only (starts at the first `CATALOG CHROME` banner). Never reads section theme variables, so the theme never restyles the tool. Holds `--ui-zoom`. The last chrome block, `CATALOG CHROME: MATERIAL 3`, holds the Material Design 3 tokens (`--md-sys-*`: color roles in a dark and a light scheme, type, shape, elevation, motion, state layers) and restyles every tool component on them. It overrides the earlier chrome blocks, so edit tool colors and shapes there.
4. `HERO BANNER: <NAME>` blocks, named, not numbered (Overlay, Gradient, Split, Floating Card; H3 and H4 share Split).
5. Numbered homepage blocks `1.` to `33.`, plus the shared `FAQ: ACCORDION` block (named) before `30.`.
6. `CTA BANNER: <NAME>` blocks, named (Solid, Image, Split, Boxed).
7. `PAGE HERO`: one named block for PH1 to PH3.
8. Numbered interior blocks `34.` to `50.`.

60 section blocks in total (4 hero, 50 numbered, FAQ accordion, 4 CTA, page hero), plus the named `ADDED PIECES` block. `:root` also holds `--export-stamp`, written by the generator. Do not edit it.

Theme variables flow: `:root` default, then inline `style` on `<html>` set by `script.js`, then section CSS reads `var(--x)`.

## script.js modules

All inside one IIFE, started on `window.load`.

| Block | Purpose |
| --- | --- |
| Config | Storage keys, `CARD_LISTS`, `CARD_PLURALS`, `SWATCHES`, `HERO_GROUPS`, `PICK_KEYS`, `FONTS`, `THEME_CONTROLS` (98), `CONTRAST_CHECKS` (17), `THEME_PRESETS` (3), `PANEL_TITLES`, `MORE_KEYS`, `VARIANT_GROUPS`, `PANEL_SAMPLES`, `BRAND_LINKS`. Data that drives the UI. |
| `initFaqAccordion` | Accordion for FAQ sections. Arrow, Home, End keys. Exported. |
| `initProcessLine` | S4 scroll progress line and active step circles. Exported. |
| `initReviewsSlider` | T5 one-per-slide review carousel: autoplay, dots, arrow keys, swipe, pause toggle. Exported. |
| `initReviewsCover` | T8 coverflow review carousel: center card in front, dimmed neighbors, prev and next, arrow keys, swipe, click a side card. No autoplay. Exported. |
| `initStagger` | `[data-stagger]` sets a rising `--reveal-delay` on child `[data-scroll]` cards. Exported. |
| `initHeroZoom` | `[data-hero-zoom]` eases the H3 photo from 1.08x to rest on load. Exported. |
| `initServicesHover` | `[data-services-hover]` on S3: hovering or focusing a service row highlights it and fades in its photo. Exported. |
| `initCatTabs` | `[data-cat-tabs]` on C6: builds one tab button per `.cat-tabs__panel` inside the empty `[data-tabs-list]`, labeled from the panel `.cat-tabs__name`, with ids from the section title id. Click, Left, Right, Home, End. Panels are a `CARD_LISTS` entry (noun: tab), so + and - add or remove a tab. In the tool a MutationObserver relabels tabs as panel titles are edited; `[data-tabs-list]` is in `SKIP_TEXT_SELECTOR` so tab buttons are never edit targets. `cleanSection` empties the tab list and strips panel ids, roles and `hidden`. Exported. |
| `initBrandSlider` | `[data-brand-slider]` on L1: clones the logos (`data-brand-clone`, `aria-hidden`, `inert`) so the track loops, and wires the pause toggle. In the tool it boots after `initImages` and `initStyle` so clones never become image slots or style pieces. Skipped with reduced motion. Exported. |
| `initParallax` | `[data-parallax]` on B6: writes `--parallax-y` on its `[data-parallax-layer]` photo wrap from scroll position (shift = distance of the section center from the viewport center times `data-parallax-speed`, default 0.4, so the photo moves 40% slower than the page). `measure` sets `--parallax-bleed` on the layer to half of viewport plus section height times speed, so the photo always covers the section at full shift; reruns on resize and on a ResizeObserver of the section. Adapted from `components-lib/parallax.js`. Skipped with reduced motion. Exported. |
| `initProviders` | IF1 provider checklist (`[data-provider-picker]`, a fieldset between the item bar and the section). Checked ids toggle `hidden` on the matching `[data-provider]` rows, save to `section-finder-providers`, and pick IF1 on the first check. `cleanSection` drops hidden provider rows. Adds a `Providers:` spec line. |
| `initTabs` | Roving tabindex tabs. Used three times: tool modes, homepage groups, page groups. Returns `activate`, `current`, `hideAll`, `destroy`. |
| Copy helpers | `getSectionMarkup`, `cleanSection`, `copyText` (clipboard with `execCommand` fallback), `copyWithFeedback`, `flashButton`. |
| Storage helpers | `storeItem` (every write; updates the toolbar save note via `showSaveState`), `migrateStorage`, `migrateLegacy`, `readPicks(key)`, `savePicks(key, picks)`, `readTheme`, `saveTheme`, `readPreset`, `savePreset`, `readProject`, `saveProject`. Reads wrapped in try/catch. |
| `initTheme` | Renders the preset box into `[data-theme-preset]` and each panel from `THEME_CONTROLS` (`fieldMarkup` rows, `groupMarkup` with More folds, Light/Dark variant switch, `PANEL_SAMPLES`), applies values, sets `--on-primary`, per-group Reset in the header, contrast boxes and red issue dots (`checkContrast`; each failing pair is one row from `contrastIssue` with one `fixColor` Fix button, preferring the side in the check's own panel; row dots are `[data-issue-for]` buttons that call `showIssue`), brand dot links (`currentLink`, `setLink`, always shade 0), Other titles visibility (a generated `<style>` keyed on picked `.catalog-item__check` boxes, plus `is-titles-all`), Copy theme CSS only (skips unset `optional` keys), spec summary (`Preset:` and `Fonts:` lines), `computedHex` for derived defaults, `fontNames` (heading, body, hero title) for the export font link. |
| `initCards` | Stable `data-uid`s, a `.list-add` button (tool-only, `data-card-tools`) after every `.check-list` that appends a copy of the last item, added pieces (`readAdded`, templates `template[data-add]`, uids `n<id>_<k>`, applied right after uids are set; `addPiece`, `removeAdded`, `hasAddedBg`), free lists, card + and -, column counts, Reset button per section (label from `CARD_PLURALS`), spec lines. Runs first. |
| `initTextEditor` | Edit Text toggle, saved edits, Reset Text, spec lines. Helpers: `wrapLooseText`, `editableTargets`, `readText`, `saveText`, `isValidChange`. |
| `initAlign` | Adds a `.catalog-item__align` select (from `ALIGNS`) before Copy HTML on every item bar. Writes `data-align` (left, center, right) on the section, saves `{itemId: value}` to `section-finder-align` (checked against `ALIGNS` on read) and adds an `Align:` spec line. The look is CSS in `BASE. TEXT ALIGN`: `text-align` with `!important` on the section and everything in it (beats `html .wrap` and two-class section rules), plus item alignment on `.section-head` and `[class*="__head"]`, `[class*="__body"]`, `[class*="__actions"]`, `.add-actions`. No JS is exported. |
| `initWidth` | Same pattern as `initAlign`: a `.catalog-item__width` select (from `WIDTHS`) on every item bar whose section has a direct `.wrap` or `__inner` child (`WIDTH_TARGETS`). Writes `data-width` (wide, full), saves to `section-finder-width`, adds a `Width:` spec line. CSS in `BASE. SECTION WIDTH` targets `[data-width] > :is(.wrap, [class*="__inner"])` with `!important`. No JS is exported. |
| `initBarSelect` | Generic version for Edge and Text width: a `.catalog-item__<attr>` select on every item bar, saved per item, writes `data-edge` (`EDGES`) or `data-measure` (`MEASURES`) and adds an `Edge:` or `Text width:` spec line. CSS in `BASE. SECTION EDGE` (`clip-path` polygons and rounded `inset()`, size `--edge`) and `BASE. TEXT WIDTH` (max-width on heads, `__text` and `__body > p`: narrow 30rem, wide 60rem). No JS is exported. |
| `initMotion` | Adds a `.catalog-item__motion` select (from `MOTIONS`) before Copy HTML on every item bar. Writes `data-motion` plus `data-scroll` on the section (neither for the default, which animates the inner pieces); any chosen motion animates the whole section and the inner `[data-scroll]` pieces are held still by CSS, saves `{itemId: value}` to `section-finder-motion` (values checked against `MOTIONS` on read), replays the reveal (the section, or the inner pieces for the default) by jumping to `out` with transitions off, then `in` after `MOTION_REPLAY_DELAY`; `cleanSection` resets the section's own `data-scroll`, and adds a `Motion:` spec line. The variants are CSS in `BASE. SCROLL REVEAL AND MOTION`, so no JS is exported. |
| `initIcons` | Change icon chip (`.link-chip`, "Change icon") on `pointerdown` over a section `.material-symbols-outlined[data-uid]` while `.builder.is-editing` (skips item bars, card tools, brand clones). A MutationObserver on the builder class makes icons `data-icon-edit`, `tabindex=0`, `role=button` with an `aria-label` during Edit Text (Enter or Space opens the dialog) and restores `aria-hidden` after; `cleanSection` strips those. The `[data-icon-dialog]` links to Google Fonts icons, previews the name, and `iconNameFrom` accepts a name, display name or the copied span snippet (`ICON_PATTERN`). Saves `{from, to}` per item id and icon uid to `section-finder-icons`; reapplies only when the markup icon still equals `from`. Writes `textContent`, so Copy HTML and Export Page need no extra step. Spec line `Icon "old" -> "new"`. |
| `initLinks` | Edit link chip (`.link-chip`, appended to `body`, shown on `pointerdown` or `focusin` on a section `a[href]` while `.builder.is-editing`; `pointerdown` because Edit Text's capture click blocker stops clicks) and the `[data-link-dialog]` dialog (Ctrl+K opens it too). Saves `{from, to, newTab}` per item id and link `data-uid` to `section-finder-links`; reapplies only when the markup href still equals `from`. Writes `href`, `target="_blank"`, `rel="noopener"` on the live link, so Copy HTML and Export Page need no extra step. Helpers: `isSafeHref`, `readLinks`, `isValidLink`. |
| `initArrange` | Arrange toolbar toggle (`.builder.is-arranging`, `aria-pressed`; turns Edit Text off and the reverse). A document capture-phase click selects the nearest piece with a movable sibling (`movableFrom`; skips `ARRANGE_SKIP`: card tools, brand clones, icons) and shows `.arrange-chip` (role toolbar, appended to `body`): earlier, later, select the group around it, duplicate, delete, reset order in this section, done. Duplicate and delete call `cards.changePiece` (free lists, see Stable element ids and cards), which saves and reloads; `section-finder-arrange-resume` (sessionStorage, `itemId|uid`, pattern checked) turns Arrange back on and reselects the piece after the reload. Alt+Arrow keys move, Escape deselects; `focusin` selects too. Moves reorder the live DOM, so Copy HTML and Export Page need no extra step. Saves child uid order per parent uid to `section-finder-arrange`; on load `reorder` applies an order only when the uid set matches (comment marks keep skipped children in place). Move to: `setMoving` puts Arrange in `is-moving`; the next click goes through `dropAt`: on a piece, `dropTarget` (lifted out of lists and text tags) and insert before it; on a box (grid, column, section), step into the column under the pointer and insert before the first piece below the pointer or at the end. `finishMove` saves `{uid, before}` or `{uid, into}` to `section-finder-moves` and re-records both parents' orders. Saved moves are applied on load before orders. Reset order with moves clears both and reloads. Spec line `Move: <piece> in front of <target>`. Pinned layouts: `originalOf` also records each child's computed `grid-column`, `grid-row` and `order`; `placementRules` gives every moved child the placement of the slot it moved into, inside `WIDE_QUERY` (live `<style>` scoped `#itemId`, and `exportCss` for Export Page), so splits that pin the photo to a side still swap. Absolutely positioned pieces are skipped when picking (except added pieces), so clicking a photo selects its frame. Spec line: `Order (<parent class>): <child class>, ...`. Runs after `initProviders`, before `initBuilder`. |
| `initImages` | Images tab, ImageKit picker dialog, transforms, srcset, alt, Reset this image, Reset all images. |
| `initStyle` | Style tab: piece select, per-element text color, solid or gradient backgrounds, the Edit Text trash chip (`.remove-chip`, `removableKey`, `showTrash`), Accent swatch hiding (`syncAccentSwatches`), `exportPlan`. |
| `initInspector` | Right style panel, always open. Tabs Design, Images, Style (`setMode`; arrow, Home, End keys). Images and Style call their `setPicking` and turn off Edit Text and Arrange; turning either of those on returns to Design. `data-mode` holds the open tool (empty for Design). `initTheme` receives the panel, so theme controls and their change listeners live there. `reloadKeepingView` saves `inspector` (the mode) and `initializeApp` restores it (checked with `Object.hasOwn`). Below 64em the panel is a fixed bottom drawer. |
| `initBuilder` (Auto Layout) | Toolbar `data-action="auto-layout"` runs `autoLayout()`: one random home item per group in `AUTO_LAYOUT_GROUPS` order, re-rolling away from a `/split/i` name right after a split. Confirms before replacing home picks, sets scope home, saves, then clicks `#mode-sections` and My Page. |
| `initBuilder` | Two scopes (`setScope`, `PICK_KEYS`), checkboxes, counts, arrows (`movePick`), drag to reorder (`initDrag`), Your Homepage and Your Page previews, build spec (both headers), Copy sections HTML only, Clear Picks. Returns `showView`, `pickedItems`, `scopeOf`. |
| `initHistory` | Undo and Redo. `storeItem` reads the old value first and calls `recordChange`, which adds `{t, changes: {key: {before, after}}}` to `section-finder-history` (sessionStorage) for keys in `buildKeys()`, merging writes within `HISTORY_MERGE_MS` (1s) into one step, keeping `HISTORY_LIMIT` (50) and clearing redo. Recording starts `HISTORY_START_DELAY` (500ms) after startup so load-time saves are ignored. A step writes the before or after values straight to localStorage, saves a note under `section-finder-undo-note`, and calls `reloadKeepingView`. Toolbar `[data-action="undo"]` and `"redo"`, Ctrl+Z, Ctrl+Shift+Z and Ctrl+Y (skipped in inputs, contenteditable text and open dialogs). Restore calls `clearHistory`. |
| `initBackup` | Restore (project bar `data-action="open-build"`, hidden `[data-build-file]` input): validate, confirm, write, reload. `buildBackup()` (top level) writes the JSON that `saveToFolder` in `initExport` saves as `BACKUP_FILE`. |
| `initProjects` | Toolbar Project dropdown plus New, Rename and Delete. The active project's build lives in the normal keys; others keep a `snapshotBuild()` copy in `section-finder-projects`. A switch stores the list, runs `loadBuild` for the target, clears undo history and reloads; on a quota error it restores the old build and list. |
| `initExport` | Export Page dialog: `buildHtml`, `buildCss`, `buildJs`, Copy per file, Save to project folder. File names from `HOME_FILES` or `PAGE_FILES` by scope. Page check: `pageIssues` parses `buildHtml` output and reads `text.sampleText(item)`; `renderCheck` runs on open and on slug input. |
| `initStarters` | Starters dialog built from `STARTERS` (ids validated against each item's scope). Use saves picks with `savePicks`, runs `clearSectionEdits` on old and new ids, writes `VIEW_KEY` and `UNDO_NOTE_KEY`, then reloads. |
| `initializeApp` | Wires everything and restores the view after a card reload. `showPage` opens Your Homepage or Your Page by scope (toolbar **My Page**, and on start when there are picks and no saved view). Checking a section in a group panel calls `showPage` and scrolls to the new section under the sticky toolbar. |

### Theme control schema

```js
{ panel: "brand", group: "", key: "--primary",
  label: "Primary", type: "color", value: "#1f3a5f" }
```

- `panel`: a `PANEL_TITLES` key, matching a `[data-theme-panel]` body in `index.html`. `group: ""` renders rows with no subheading.
- `type`: `color` (swatch + hex in one box, link chip, brand dots), `range` (slider + number box; `min`, `max`, `step`, `unit`, optional `suffix`), `size` (typed clamp + Fluid/Fixed segmented buttons), `font`, `select` (`options` as `[value, text]` pairs; 3 or fewer render as segmented buttons, Case uses `CASE_GLYPHS`).
- `follows`: instead of `value`, inherit another key until changed (example: `--btn-bg` follows `--primary`). Works for any type.
- `cssDefault` (with optional `hint`): the default is a CSS expression, not a control (example: `--btn-hover-bg` defaults to `var(--primary-dark)`). The field shows the resolved hex from `computedHex`.
- `linkText`: chip text for a `cssDefault` or to override the followed label (example: "Primary, darker", "Auto, lighter").
- `defaultLink`: the `{ base, shade }` a `cssDefault` color starts linked to (Hover bg and PH1 End: `--primary`, −30).
- `optional`: not in `:root` and left out of Copy theme CSS until set, so CSS can fall back with `var(--x, fallback)`. Used by the `--hero-title-*` controls.
- `items`: catalog item ids. Only on Other titles controls; the row shows when one of them is picked.
- `hint` without `follows` or `cssDefault` shows as a small note under the row.
- `noneFollows`: a "No accent color" style checkbox that stores `none` and shows the followed value.
- `MORE_KEYS`: keys folded into each group's **More … options**. A group whose keys are all in it renders as one fold named after the group.
- `VARIANT_GROUPS`: groups shown one at a time behind a segmented switch (Buttons: Light sections, Dark sections).
- `PANEL_SAMPLES`: live sample markup at the top of a panel. Sample CSS reads theme variables directly (headings use `--wf-sample-heading`, set at `:root`, because `.builder__sidebar` overrides `--heading-color`).
- Only values that differ from the default are stored. This keeps the build spec short.

Per panel: Brand colors 3, Backgrounds 4, Hero title 7, Headings 7, Body text 7, Eyebrows 7, Buttons 16, Layout 4, Other titles 39, Page hero 3 (97 total).

### Linked colors

- Non-brand colors can store `<base>|<shade>`: base `--primary`, `--secondary`, `--accent` or a hex, shade −80 to 80 in steps of 10 (`BRAND_LINKS`, `SHADE_STEP`, `SHADE_MAX`, `SHADE_PATTERN`).
- `parseShade` reads it, `shadeCss` writes `var(--base)` or `color-mix(in srgb, <base> <100-|s|>%, #ffffff | #000000)`. `toCss` uses it, so exports and the spec carry `color-mix()`.
- `currentLink` resolves a control's base and shade (own value, `defaultLink`, a brand `follows`, or its hex). `setLink` stores it, or clears the key when it matches the default link.
- `syncFields` shows the resolved hex in the swatch and hex box, and updates the chip, the pressed brand button and the shade label.

### Presets and contrast

- `THEME_PRESETS` (upscale, professional, modern) each set the same 27 keys. `--surface` (the tint behind `section--surface` sections) has no control and is not set by presets; it stays `#f6f3ee` from `:root`. Brand colors, Page, Cards and Dark sections are never set by a preset.
- The chosen preset is stored under `section-finder-preset`. Per-tab Reset returns to preset values. The spec gets `Preset: <label> (design vault)`.
- `CONTRAST_CHECKS`: headings (page, alternate, cards, dark), eyebrows (page, alternate, dark), body text (page, cards, dark), buttons (5), PH1 start and end. Each sits in the panel it belongs to. `checkContrast` renders failing pairs into `[data-contrast]` boxes with `createElement` and hides a box when nothing in it fails.
- `checkContrast` also collects the setting keys behind every failing pair (`settingKey`) and adds `has-issue` to their rows and to each `.design-group` whose panel owns one. CSS draws a red dot after the label and group name; a visually hidden ", contrast issue" follows the group name. `CONTRAST_ALIASES` is empty now that `--heading-color` and `--eyebrow-color` are controls.
- `--on-primary`: white or `#1d1d1f`, whichever contrasts more with Primary. Set on `<html>` and included in exports.

### Data flow

```
user input -> setValue() -> theme object -> apply() -> html.style + storeItem()
checkbox   -> togglePick() -> setScope(item scope) -> picks -> sync() -> counts + storeItem(PICK_KEYS[scope])
drag       -> pointer events on [data-layout] -> finish(keep) -> picks -> sync()
typing     -> recordEdit() -> edits object -> storeItem() + Reset Text button
Build spec -> buildSpec() = header by scope + picks + specLines() + themeSummary() -> clipboard
```

### Drag to reorder (`initDrag`)

- Adds an `aria-hidden` handle (`.catalog-item__grab`, `drag_indicator` icon) to every item bar. CSS shows it only in the preview views.
- `pointerdown` on a handle (preview only) adds `is-sorting` to `.builder`, which folds every section to its bar, and captures the pointer.
- `pointermove` moves the item before the first sibling whose middle is below the pointer.
- `pointerup` keeps the order; `pointercancel` or Escape restores the starting order. Both announce the result.
- The arrow buttons remain the keyboard path.

### Stable element ids and cards

`initCards` runs first at startup, before FAQ, Edit Text, Images and Style.

- Every element in every section gets `data-uid` = its index in the original markup (`[section, ...section.querySelectorAll("*")]`). Edit Text wrapper spans get `<parentUid>w<n>`.
- Edit Text, Images and Style key their saved data by `data-uid`, not by position, so adding or removing cards never shifts edits onto the wrong element. Old position-based data (keys without `-v2`) is converted once by `migrateLegacy`, then deleted.
- `CARD_LISTS` entries are `{ selector, cols, noun }`. `cols` is the default column count, `0` for fixed layouts. Today: every `.check-list` (noun item), `.cat-frame__grid`, four Categories grids, `.faq__list` (Q3 has two), `.story-alt__highlights`, `.mission__values`, `.team-grid__list`, `.team-bios__list`, `.fin-alt__list`, `.fin-cards__list`, `.svc-rows__list`, `.svc-cards__list`, `.svc-overlap__list`, `.feature-list__list`, `.reviews-grid__list`, `.reviews-split__list`, `.brand-slider__track` (L1, noun brand).
- `noun` sets the + and - labels. `CARD_PLURALS` maps it to the Reset button label (Cards, Questions, Highlights, Values, People, Providers, Services, Items).
- Saved order per list: an array of card uids. A copy is `<sourceUid>~<n>`; every element inside the copy gets the same `~<n>` suffix, and any `id` gets `-<n>` with `aria-labelledby`, `aria-controls` and `for` updated.
- Each card gets a `.card-tools` overlay with + and - buttons (`data-card-action`). A change saves the new order and calls `reloadKeepingView()`, which stores the open tabs and scroll in `sessionStorage`; `initializeApp` restores them after the reload. Reloading lets every module rebuild from the new structure instead of patching live.
- Columns: changed lists get `--cols` (inline in the tool, a `.block .list { --cols: N; }` rule in exports). The grid CSS reads `repeat(var(--cols, N), 1fr)` on desktop only, so mobile media queries still win.
- Spec line: `Cards (<first class>[ N]): A, B, C`; the index appears only when a section has more than one list with that class.
- `cleanSection` removes the tools, `data-uid`, `data-card` and the inline `--cols`.

- Free lists: Duplicate and Delete in the Arrange chip work on any parent. `changePiece` makes a `FREE_LIST` entry (`free: true`, no + and - overlay, no columns) keyed by the parent uid in the same `section-finder-cards` object. On load, saved orders whose list uid matches no `CARD_LISTS` list are restored as free lists after the card lists (`kidsOf` skips card tools, a comment anchor keeps other children in place). Parents inside a copied card (uid with `~`) are not allowed (`canChange`). Spec line: `Items (<parent class>): <child class> "text" (copy), ...`. The section bar Reset button covers both kinds.

To enable cards on another section: add its list selector, columns and noun to `CARD_LISTS` (and a `CARD_PLURALS` label for a new noun), change its desktop `grid-template-columns` to `repeat(var(--cols, N), 1fr)` when it is a grid, and make sure each card is a direct child of the list.

### Text editing

On load, for every section:

1. `wrapLooseText` wraps text that sits beside an icon or `.visually-hidden` span in `<span data-edit-wrap>` (F1 checklist).
2. `editableTargets` lists elements with no child elements and visible text, skipping icons and `.visually-hidden`.
3. Each target gets `data-edit="<uid>"`. Its whitespace is collapsed, and the result is kept as its original text.
4. A **Reset Text** button is injected into the item bar, hidden until that item has edits.
5. Saved edits are applied only where the stored `from` still matches the element's original text. Stale or invalid entries are dropped.

Edit mode (toolbar **Edit Text**; the label swaps to **Done Editing**, no `aria-pressed`):

- Targets get `contenteditable="plaintext-only"` and `spellcheck`.
- All FAQ answers open so they can be edited. Each returns to its previous state on exit.
- A capture-phase click listener blocks links and buttons inside sections. Item bar buttons still work.
- Enter is blocked (single-line text). Escape leaves the field. Paste inserts plain text only.
- `initFaqAccordion` ignores arrow keys from editable text.

Each `input` event stores `{ from, to }` under the item id and element uid. If the text returns to the original, the entry is removed.

Output:

- `getSectionMarkup` strips `data-edit`, `contenteditable` and `spellcheck`, and unwraps `data-edit-wrap` spans, so copied HTML matches the catalog markup with the new text.
- `buildSpec` adds `   Text: "from" -> "to"` lines under each picked section.

### Color system

Section CSS never hard-codes text colors. Every text rule reads one of four variables:

| Variable | Role | Theme control |
| --- | --- | --- |
| `--heading-color` | Titles (base `h1` to `h6` rule and title classes) | Headings > Color, follows `--primary` |
| `--eyebrow-color` | Eyebrows and kickers | Eyebrows > Color, follows `--secondary` |
| `--ink` | Paragraphs, subtitles, labels, meta, FAQ answers | Body text > Color, `#3f4046` |
| `--accent-text` | Accent icons, numbers, terms | Derived from `--accent` |

On dark: `--heading-on-dark` (Headings > Color on dark), `--eyebrow-on-dark` (Eyebrows > Color on dark, default the 50% white mix), `--ink-on-dark` (Body text > Color on dark, default 85% white).

Hero titles (`.hero-overlay__title`, `.hero-gradient__title`, `.hero-split__title`, `.hero-card__title`, `.page-hero__title`) read `var(--hero-title-font, var(--font-display))`, weight, leading, tracking the same way, and color `var(--hero-title-color, var(--heading-color))` on light heroes or `var(--hero-title-on-dark, var(--heading-color))` on H1, H2, the dark split and the PH1 to PH3 dark heroes.

In-section titles that hero and section sizes do not reach use their own Other titles variable: `font-size: var(--ts-<code>)`, with the catalog size as the default in `:root` (a rem value, a clamp, or `calc(var(--body-size) * 0.82)` for the A1 and A4 labels). 39 variables, one per rule. Controls are `type: "size"`, so Fluid on a fixed size calls `fluidSize` (80% at 22.5rem wide to 100% at 90rem). A new card or list title follows the same pattern with a new `--ts-*` control.

Derived in `:root` with `color-mix()`: `--primary-dark`, `--accent-text`, `--accent-light`, `--eyebrow-on-dark`. `--on-primary` defaults to white and is set by `initTheme`.

Two scheme pairs, also in `:root`: `--*-on-light` (the theme values) and `--*-on-dark` (white, mixed eyebrow, 85 percent white, light accent).

Scopes in `BASE. THEME HOOKS`:

- **Light scope (16 selectors):** white cards and panels such as `.hero-card__panel`, `.cat-card__item`, `.financing-plans__card`, `.mission__value`, `.team-bios__card`, `.fin-cards__card`, `.svc-overlap__body`. They reset the four variables to `--*-on-light`, so they stay readable inside dark sections.
- **Dark scope (17 selectors):** `.section--dark`, hero overlays, dark split hero, dark link tiles, financing band, featured plan card, CTA banners, `.page-hero--gradient`, `.page-hero--image`, `.page-hero--fade`, `.page-cta`. Sets the four variables to `--*-on-dark` and `color: var(--heading-color)`. Comes after the light scope so `.financing-plans__card--featured` wins.

Rules for new sections:

- Text colors: only `var(--heading-color)`, `var(--eyebrow-color)`, `var(--ink)` or `var(--accent-text)`.
- A dark area: add its class to the dark scope list. A white card: add it to the light scope list.
- Fixed colors are fine only on things that sit on their own fixed background (button text, badges, chips). Use `--ink-on-light` for dark text on a gold badge, `--on-primary` for text on Primary.

### Style tab

- Every element with a `data-uid` gets a key `itemId:uid` (card tools are skipped).
- Records `{ color, bg, bg2, angle, hidden, fp }` are stored under `section-finder-style-v2`, keyed `itemId:uid`. Colors must be `#rrggbb` or a swatch value (`var(--primary)`, `var(--secondary)`, `var(--accent)`, `var(--surface)`, `#ffffff`, `#1d1d1f`). Angle must be `90deg`, `180deg` or `135deg`. `hidden: true` is set by the Edit Text trash chip. `fp` (from `fingerprint`) is the element's `tag.firstClass`; a record whose `fp` no longer matches is dropped on load.
- `syncAccentSwatches` hides the Accent swatch while `--accent` is `var(--secondary)` ("No accent color"), unless it is the active choice.
- `styleDeclarations` writes `color`, `background` (solid or `linear-gradient`) and, with a background, the four text variables set to `--*-on-light` or `--*-on-dark`, whichever has more contrast with the background's luminance (gradients average both colors).
- In the tool, rules go into a `<style data-style-output>` in `<head>` with the selector `[data-style-key="key"][data-style-key]` (specificity 0,2,0). A `MutationObserver` on `<html style>` re-renders when theme values change.
- Click picking uses a capture listener while the Style tab is open. **Apply to** lists ancestors that already have a background, background image or border, then the section.
- **Spacing:** `layoutsFor` lists grid or flex ancestors (self first) with two or more children. Records add `gap` and `pad` (rem strings, `SPACE_PATTERN`) and `cols` (one of `COLUMN_SPLITS`). `styleRule` writes the normal rule plus `cols` inside `@media (min-width: 64.01em)`; the live `<style>` and Export Page both use it. Column widths are enabled only when the layout computes to exactly two columns.
- Export: `exportPlan(items)` gives each styled element a class `<its first class>--custom-N` (N counts up across the page) and a rule `.<section block> .<class>` (0,2,0), appended to the end of that section's CSS block. `cleanSection(item, classes)` adds the classes and keeps a styled Edit Text wrapper span instead of unwrapping it.

### Images tab

Library (`tools/build-images.ps1`):

- `-FromFile <json>` reads a saved ImageKit export (no key) and skips every path containing `cjs`.
- Otherwise reads `IMAGEKIT_PRIVATE_KEY` from the process, then the user environment, and exits with a message if missing. Walks `/aubrey_repo` and `/nmg-bank` (change with `-Roots`) through `GET https://api.imagekit.io/v1/files?path=<folder>&type=all`, recursing into each `folder` entry, 1,000 per page.
- Keeps image files only: `name`, query-free `url`, `width`, `height`. Writes `window.SECTION_FINDER_IMAGES = { updated, folders: [{ path, files }] }`.

Runtime (`initImages`):

- Every `<img>` in a section becomes a slot, keyed `itemId:uid` (`data-slot`). The panel labels slots by position ("image 1"). Its catalog `src`, `alt`, `role`, `width` and `height` are kept as the original.
- Opening the Images tab adds `is-picking-images` to `.builder`. A capture-phase click on a section blocks links and selects the image under the pointer (falls back to the only image in the section), so text overlays on heroes still pick the hero image.
- The slot `<select>` lists slots in the sections on screen. It rebuilds on `sectionfinder:view`, fired by `showView`.
- **Browse ImageKit** (disabled until a slot is chosen) opens a native `<dialog>` with `showModal`: folder list with counts, a search box that filters every folder by file name, and a grid of `?tr=w-480,h-360,fo-auto,q-70,f-auto` thumbnails with names. Clicking a photo applies it and closes the dialog; Escape, the close button or a backdrop click also close it, and focus returns to the button. Selecting a hero slot preselects the first folder whose path contains "hero".
- Folder buttons and thumbnails are built with `createElement` (library names are never put into HTML strings). A photo used in another slot shows "In use". `safeDecode` handles `%` in file names.
- Choosing a photo stores `{ url, sizes, fp }`, where `fp` is the slot's original `src`. The page shows `src` at the slot size with `?tr=w-{w},h-{h},fo-auto,q-80,f-auto`, `srcset` at 50, 75 and 100 percent, and `sizes` measured from the rendered width (`100vw`, or `(min-width: 64em) Nvw, 100vw`).
- Alt text edits store `alt`. A non-empty alt removes `role="presentation"`; clearing it restores the original role.
- Local photos: `cleanLocalImage` accepts only `images/...` paths with an image extension and no `..`; `cleanPhoto` accepts either kind. Local folders are listed first. `show()` sets `src` to the path with no `srcset` or `sizes`; picker thumbnails use the path directly.
- Photo position sliders store `pos` (`"X% Y%"`, the `object-position` value; slider value is `100 - percent`, so moving right or down shows more of the left or top) and `zoom` (1 to 2.5). `50% 50%` and zoom 1 are dropped. `positionDeclarations` turns them into `object-position`, plus `transform-origin`, `scale` and a `clip-path` inset when zoomed (the `scale` property composes with hover `transform` rules). Moving along an axis with no spill (`canMove`, checked once the image loads) shows `[data-image-pos-hint]`; zoom is never changed automatically. With `pos`, `src` and `srcset` use `?tr=w-{w},q-80,f-auto` (no crop) and the live image gets inline `object-position` plus `data-image-pos` (class name `<img class>--pos-<slot index + 1>`). `cleanSection` turns that into a class; `images.exportCss(item)` emits the rule into the section's custom CSS beside `cards.exportCss`.
- Image size slider stores `height` (10 to 60, rem, `HEIGHT_PATTERN`). `frameOf` walks up from the image past absolutely positioned boxes: a media wrap, or the section for a background photo. `sizeMode` returns `section` (frame is the section: `min-height` on the section), `split` (single image whose nearest multi-column grid ancestor has exactly two tracks, found by `findSplit`) or `""` (off: logos, card grids where several slots share a frame class, 12-column overlaps). The first split change records `ratio` (frame width / height, measured before sizing), `side` (`start` or `end`) and `depth` (levels from frame to grid). `sizeRules` writes, inside `WIDE_QUERY`, `grid-template-columns: min(H*R rem, 65%) minmax(0, 1fr)` on the grid and `aspect-ratio: R; height: auto; min-height: 0; align-self: center` on the frame, so the photo keeps its shape and the image column widens. `classSelector` prefers a `__` class over shared ones like `wrap`. Live CSS goes in one `<style>` (`renderSizes`, scoped `#itemId`); `exportCss` uses the same rules unscoped.
- Overlay slider stores `overlay` (0 to 0.9, `OVERLAY_PATTERN`). `overlayOf` finds the photo's closest `OVERLAY_FRAMES` box inside the section; no box disables the fieldset. `overlayRules` sets `--overlay-opacity` and `--overlay` on that box (live in the same `<style>` as heights, scoped `#itemId`; `exportCss` unscoped). Flat overlays read `var(--overlay)`; the H2 and PH3 gradients multiply `var(--overlay-opacity)`, so both the theme control and the per-photo value reach them.
- Saved records are validated on read (ImageKit https URL, alt up to 300 characters, sizes pattern, position, zoom and height patterns, `fp` string) and dropped when their slot no longer exists or its original `src` differs from `fp`.
- Spec lines: `   Image N: <url> (alt: "...") (position: X% Y%) (zoom: Z) (height: Nrem[, ratio: R, column: start|end])`. `cleanSection` strips `data-slot` and the selection class, so Copy HTML and Export Page carry the real `src`, `srcset` and `sizes`.

### Process line (S4)

- Markup: `ol.process__list[data-process]` with `li[data-process-step]`; each step's first child is the number circle.
- `initProcessLine` measures the circle centers on scroll and resize (one `requestAnimationFrame` per burst) and sets `--line-top`, `--line-bottom` and `--progress` (0 to 1) on the list. A step gets `is-active` once its circle passes 60 percent of the viewport height.
- CSS: `::before` is the grey track (`--line`), `::after` is the Accent fill scaled by `--progress`; active circles turn Primary.
- Reduced motion: progress is 1 and every step is active.
- Testing note: headless `--dump-dom` never fires `requestAnimationFrame` (DEF-025); test it inside an iframe with `--screenshot`.

### Page export

Why a generator: from `file://`, the page cannot read `styles.css` text (`fetch` and `cssRules` are blocked), and `cssRules` would drop the banner comments anyway. So `tools/build-export.ps1` writes the CSS into `export-data.js`, loaded with a plain `<script>` tag.

Generator (`build-export.ps1`):

1. Splits `styles.css` by banner comments. `BASE.*` blocks join into one base string. `CATALOG CHROME*` blocks are skipped. Every other block is stored by name with a `numbered` flag.
2. For each catalog item, finds its own block from the comment label by the longest matching word prefix (H4 "Split Reverse" resolves to "HERO BANNER: SPLIT", "Page Hero: Image Fade" to "PAGE HERO"). No match throws.
3. Finds dependencies: classes the section uses that are not in base or its own block, matched against the **first class of each selector** in other blocks.
4. Warns on: tool selectors in base, and dependencies on numbered blocks.
5. Hashes the CSS (without the stamp) plus `index.html`, writes `--export-stamp` into `:root` only when it changed (after a successful parse), and writes `export-data.js`. A second hash that also covers `script.js` is stored as `version`.
6. `-Check` writes nothing: prints "Up to date" (exit 0) or "Out of date" (exit 1).

Runtime (`initExport`):

- **Export Page** opens a native `<dialog>` (`showModal`, Escape closes, focus returns to the button). It reads `scopeOf()`: `home` uses `index.html`, `styles.css`, `script.js`; `page` uses `page.html`, `page.css`, `page.js`, and the dialog title changes.
- Each file has **Copy** (`data-export`). Per-file Download was removed in v3.48; Save to project folder replaces it.
- Save to project folder (`[data-folder]` row): `chooseFolder` calls `showDirectoryPicker` and stores the handle with `folderRequest` in IndexedDB `section-finder-folders` (store `folders`, key = active project id from `readProjects`, or `default`). `loadFolder` runs on dialog open. `saveToFolder` checks picks, asks write permission (`queryPermission`, then `requestPermission` while the click still counts), runs `checkFresh`, confirms the first replace per session (`confirmedFolders`), then writes every `fileNames` entry with `createWritable`. Hidden with a note when `showDirectoryPicker` is missing (Firefox, Safari).
- Project name and NMG org slug are saved under `section-finder-project`. The name also fills `Project:` in the build spec.
- `buildHtml`: doctype, head, Material Symbols link, a Google Fonts link for the chosen fonts, CSS link, skip link, `<main>`, sections in pick order, then the three script blocks copied from the tool page (component JS, ScrollOut, NMG with the slug filled in).
- `buildSections`: uses `cleanSection` (the same cleanup as Copy HTML), renumbers numbered comments 1 to N in page order, and renames the hero `h2` (H or PH) to `h1`. With no hero, it adds a visually hidden `h1`.
- `buildCss`: the base CSS with changed theme values written into the `:root` block, then each picked section's blocks in page order (dependencies first, each once), with banners renumbered to match the HTML.
- `buildJs`: the IIFE with only the components the picked sections use, each copied with `Function.prototype.toString`: `initFaqAccordion` for `[data-faq]` and `initReviewsSlider` for `[data-reviews-slider]` and `initReviewsCover` for `[data-reviews-cover]` (tool-only lines removed), `initProcessLine` for `[data-process]`, `initStagger` for `[data-stagger]` `initHeroZoom` for `[data-hero-zoom]`, `initServicesHover` for `[data-services-hover]`, `initCatTabs` for `[data-cat-tabs]`, `initBrandSlider` for `[data-brand-slider]` and `initParallax` for `[data-parallax]`. A hook on the section element itself also counts. `cleanSection` strips their runtime state (zoom classes, slider transform, dots, `inert`, S3 back to its first row, L1 brand clones removed).
- The dialog warns when `export-data.js` is missing or its stamp differs from `--export-stamp` in `styles.css`.
- Stale tab check (`isCurrent`, `checkFresh`): on dialog open and before every Copy or Save all, a fresh `export-data.js?check=<time>` script is loaded and its `version` compared with the one the tab opened with (the global is restored after). A mismatch means the tool files changed since the tab loaded, so Copy and Save all are blocked and the warning asks for Ctrl + F5. See DEF-040.

### Your Homepage and Your Page previews

- Picked `.catalog-item` nodes of the active scope are **moved** (not cloned) into `[data-layout="home"]` or `[data-layout="page"]` in pick order.
- Switching tabs calls `restoreItems()`, which moves every item back to its group panel.
- After moves, `refreshReveal()` fires `resize` and `scroll` so ScrollOut re-measures.

### Project backup and Restore (`buildBackup`, `initBackup`)

- **Backup:** `buildBackup()` writes `{ app: "section-finder", version: 1, savedAt, data: { <storage key>: <raw stored string> } }` from `snapshotBuild()`, covering every key in `buildKeys()` (17): picks, page picks, theme, preset, text, cards, project, images, style, providers, links, motion, arrange, added pieces, moves, align, icons. Saved by Save all as `website-builder.json` in the project folder.
- **Restore** rejects files over 10 MB, invalid JSON, or files without `app: "section-finder"` and a `data` object. After a confirm, it writes each listed key that holds a string up to 4,000,000 characters, removes the others, and reloads. Normal `read*` validation then applies.

### Events

- Delegated listeners on `.builder` (change, click) and `document` (toolbar actions, theme actions, panel resets, backup, export).
- `sectionfinder:view` on `.builder` fires after every view change; Images and Style rebuild their select lists on it.

## External resources

| Resource | Source | Loaded |
| --- | --- | --- |
| Fraunces, Figtree, Material Symbols | Google Fonts | Page load |
| Other theme fonts | Google Fonts | On demand when chosen |
| ScrollOut 2.2.12 | unpkg.com, pinned with SRI hash | Page load |
| Placeholder images | placeholdit.com | Lazy |
| ImageKit photos | ik.imagekit.io | When picked or browsed |

## Storage keys

| Key | Value |
| --- | --- |
| `section-finder-picks` | JSON array of homepage item ids in page order |
| `section-finder-page-picks` | JSON array of interior page item ids (Pages tab), separate from the homepage list |
| `section-finder-theme` | JSON object of changed CSS variables |
| `section-finder-preset` | Style preset key (`upscale`, `professional`, `modern`) or empty |
| `section-finder-text-v2` | `{ itemId: { uid: { from, to } } }` text edits |
| `section-finder-project` | `{ name, slug }` for export and spec |
| `section-finder-images-v2` | `{ itemId: { uid: { url, sizes, alt, pos, zoom, fp } } }` image picks |
| `section-finder-style-v2` | `{ "itemId:uid": { color, bg, bg2, angle, hidden, gap, cols, pad, fp } }` Style tab changes |
| `section-finder-cards` | `{ itemId: { listUid: ["6", "6~1", "24"] } }` card order per list |
| `section-finder-providers` | JSON array of IF1 financing provider ids that are checked, in page order |
| `section-finder-arrange` | `{ itemId: { parentUid: ["4", "3", "5"] } }` child order per parent from Arrange |
| `section-finder-align` | `{ itemId: "left" | "center" | "right" }` Align choice per section |
| `section-finder-width` | `{ itemId: "wide" | "full" }` Width choice per section |
| `section-finder-edge` | `{ itemId: "angle-bottom" | "angle-top" | "angle-both" | "curve-bottom" | "curve-top" }` Edge choice per section |
| `section-finder-measure` | `{ itemId: "narrow" | "wide" }` Text width choice per section |
| `section-finder-moves` | `{ itemId: [{ uid, before }] }` Arrange "Move to" moves across groups, applied in order before Arrange orders |
| `section-finder-icons` | `{ itemId: { uid: { from, to } } }` icon changes from Edit Text |
| `section-finder-projects` | `{ active, list: [{ id, name, data }] }` saved projects; `data` is `{ <build key>: <raw string> }` for inactive projects and `{}` for the active one |
| `section-finder-added` | `{ itemId: [{ id, type, after, into }] }` pieces added from the Arrange chip or the Add tab, in the order added; `into: true` appends inside the anchor |
| `section-finder-custom` | `[{ id: "my-N", scope, name, base?, group? }]` My sections, built before `initCards`. No `base`: an older blank section from `template[data-custom-section]` (wrap and heading). `base: "custom-bare"`: a new blank section, an empty `<section>` from `template[data-custom-section-bare]`. With `base` and `group`: a placed copy of a saved section, cloned from that catalog item (`cloneItem` suffixes inner ids) into `#panel-<group>` with `data-mine`, export code of the base. Pruned when on no page |
| `section-finder-saved` | `[{ id: "saved-N", name, group, scope, base, data }]` the section library, shared by every project (not in `buildKeys()`). `data` is the section's edits by storage key without its id (`copyItemData`; Style entries keyed by the part after `id:`). `initSavedSections` clones each into its group with `data-saved` and seeds its edits so the library thumbnail matches. Adding one (`insertPick` or `togglePick` calls `useSaved`) places a new `my-N` copy with the edits. Save all writes it as `saved`; Restore merges it (`mergeSaved`) |
| `section-finder-pages` | `{ active, list: [{ id: "pN", name, slug, picks, data }] }` interior pages; the active page's picks and edits live in the normal keys, others keep them in `picks` and `data` (entries by storage key) |
| `section-finder-style-global` | `{ titles: { color, css } }` the All section titles style |
| `section-finder-history` (session) | `{ past: [step], future: [step] }`, each step `{ t, changes: { key: { before, after } } }` with raw stored strings (or null), validated on read |
| `section-finder-nav-open` (session) | `["itemId|uid"]` Navigator rows open before a delete reload; read once and cleared, checked against `NAV_OPEN_PATTERN` |
| `section-finder-undo-note` (session) | Message shown once after an undo or redo reload |
| `section-finder-view` (session) | `{ tab, mode, inspector, scroll }` restored once after a card change reload |

- Every key above except `section-finder-view` is covered by the backup and Restore (`buildKeys()`).
- IndexedDB `section-finder-folders` (store `folders`) holds the Save to project folder handle per project id. Handles cannot be serialized, so they are not in the backup file.
- Every `localStorage` write goes through `storeItem`, which updates the toolbar save note (red when storage throws).
- `migrateStorage()` runs first on load. It copies old `section-catalog-*` values to the new keys (if the new key is empty), then deletes the old keys.
- `readPicks(key)` drops ids that no longer match an item; `initBuilder` also drops ids whose item belongs to the other scope.
- `readTheme()` drops keys not in `THEME_CONTROLS` and values that fail `isValidThemeValue()` (hex pattern or a `<base>|<shade>` link on non-brand colors, range limits, known font, listed option).
- When removing or renaming a theme control, no cleanup is needed. Stale keys are dropped on read.

## Adding a section

1. Pick the group and next code (example: `C5`, `IG6`).
2. Copy an existing `.catalog-item` in that group. Change `id`, `data-code`, `data-name`, the code and label spans, and both `aria-label`s.
3. Write the section. Use theme variables, BEM, grid layout, `data-scroll` on reveal elements. Heading groups: flex column, `gap: 1rem`. Image and text splits: `gap: var(--split-gap)`. Card lists that should reveal one by one: `data-stagger` on the list, `data-scroll` on each card.
4. Add the comment label and matching CSS banner. Homepage blocks go in the `1.` to `33.` range, interior blocks after `PAGE HERO` in the `34.` to `50.` range. Renumber later numbered sections in both files.
5. Update the panel eyebrow count (example: `5 options`).
6. Keep each piece of text in its own element. Text beside an icon is wrapped automatically, but any other mixed content (text next to a `strong` or `a`) will not be editable.
7. Editing an existing section's text in the markup orphans saved edits for that element (they no longer match `from`). They are dropped silently.
8. Dark areas and white cards: add them to the scope lists in `BASE. THEME HOOKS`. Lists that should take + and -: add them to `CARD_LISTS`.
9. Update the code tables in this file, `README.md` and `CLAUDE.md` (prefix list, counts, comment ranges).
10. Run `tools/build-export.ps1` and fix any `WARN` lines.

## Adding a group

Homepage group:

1. Add a tab button in `.builder__tabs--home` with `aria-controls="panel-<group>"` and a `data-count="<group>"` badge, before **Your Homepage**.
2. Add `section.catalog-panel#panel-<group>` in `main`, before `#panel-layout`. No `data-scope`.

Interior page group:

1. Add a tab button in `.builder__tabs--pages` with `aria-controls="panel-page-<name>"` and a `data-count="page-<name>"` badge, before **Your Page**.
2. Add `section.catalog-panel#panel-page-<name>` with `data-scope="page"`, after the other page panels.

Both:

3. Pick a new code prefix. Add it to the tables in this file, `README.md` and `CLAUDE.md`.
4. If pick-one, add it to `HERO_GROUPS` (heroes only) or make `SINGLE_PICK_GROUPS` a separate list.
