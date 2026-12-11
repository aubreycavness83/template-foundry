# Template Foundry: Defect Register

Every bug, mistake and problem found, with the fix used. (Folder: `template-foundry/`. Entries before 2026-10-09 call the tool Section Finder.)

**Purpose:**

- Let a stronger model review past fixes for efficiency.
- Stop the same mistake from happening twice.

**Rules:**

- Check this file before fixing a bug. If it matches an old entry, say so and reuse or improve that fix.
- Add an entry after every fix, even small ones.
- Never delete entries. Mark them `Superseded by DEF-xxx` instead.
- Next id: **DEF-067**.

## Index

| ID | Date | Area | Severity | Title | Status |
| --- | --- | --- | --- | --- | --- |
| DEF-001 | 2026-10-06 | CSS | Low | Centered single-column grids too wide | Fixed |
| DEF-002 | 2026-10-06 | Testing | Low | Mobile screenshot looked clipped | Not a bug |
| DEF-003 | 2026-10-06 | Testing | Low | Preview showed one stray section | Not a bug |
| DEF-004 | 2026-10-06 | Tooling | Medium | No Node or Python on the machine | Workaround |
| DEF-005 | 2026-10-06 | CSS | Low | Stray double space before braces | Fixed |
| DEF-006 | 2026-10-06 | Theme | Medium | Theme restyled the tool's own UI | Fixed |
| DEF-007 | 2026-10-06 | Layout | High | Sidebar buttons covered the group list | Fixed |
| DEF-008 | 2026-10-06 | JS | High | Theme buttons dead after moving to toolbar | Fixed |
| DEF-009 | 2026-10-06 | Layout | Low | Toolbar wrapped one button onto its own row | Fixed |
| DEF-010 | 2026-10-07 | JS | Medium | Unknown saved theme key crashes panel Reset | Fixed |
| DEF-011 | 2026-10-06 | Tooling | Low | Windows locked the folder during move | Workaround |
| DEF-012 | 2026-10-07 | Content | Low | Title and storage keys still say section-catalog | Fixed |
| DEF-013 | 2026-10-07 | JS | Medium | NMG placeholder script rewrites body.innerHTML | Fixed |
| DEF-014 | 2026-10-07 | Security | Medium | ScrollOut loaded unpinned with no SRI | Fixed |
| DEF-015 | 2026-10-07 | JS | Medium | Edited text shifted off-center in edit mode | Fixed |
| DEF-016 | 2026-10-07 | CSS | Medium | Tool selector inside shared base CSS would be exported | Fixed |
| DEF-017 | 2026-10-07 | JS | Medium | NMG script rewrote tokens inside its own source | Fixed |
| DEF-018 | 2026-10-07 | CSS | Medium | FAQ variants depended on another numbered block | Fixed |
| DEF-019 | 2026-10-07 | JS | Low | Invalid saved image records left empty objects behind | Fixed |
| DEF-020 | 2026-10-07 | Tooling | Low | Workspace hook blocked a JS data file without the IIFE | Fixed |
| DEF-021 | 2026-10-08 | CSS | High | Most Colors tab controls changed nothing visible | Fixed |
| DEF-022 | 2026-10-08 | CSS | Medium | Deleting a rule block orphaned a selector | Fixed |
| DEF-023 | 2026-10-08 | CSS | High | White cards got white text when their section went dark | Fixed |
| DEF-024 | 2026-10-08 | Testing | Low | Simulated clicks missed because of smooth scroll | Not a bug |
| DEF-025 | 2026-10-09 | Testing | Low | Scroll effects never ran in headless page reads | Not a bug |
| DEF-026 | 2026-10-09 | A11y | Low | Copy confirmations inside Export dialog not announced | Fixed |
| DEF-027 | 2026-10-09 | CSS | High | Buttons tab colors ignored by light buttons | Fixed |
| DEF-028 | 2026-10-09 | CSS | Medium | Brand-colored text unreadable on dark sections | Fixed |
| DEF-029 | 2026-10-09 | JS | Medium | Copy said "Copied" when it failed | Fixed |
| DEF-030 | 2026-10-09 | A11y | Medium | Keyboard gaps in Style tab, Edit Text and Your Homepage | Fixed |
| DEF-031 | 2026-10-09 | JS | Low | Saved picks could land on the wrong element | Fixed |
| DEF-032 | 2026-10-09 | Tooling | Low | Smaller review fixes | Fixed |
| DEF-033 | 2026-10-09 | CSS | Low | FAQ hover underlined the question and the icon | Fixed |
| DEF-034 | 2026-10-09 | Docs | Low | Perl doc edits double-encoded special characters | Fixed |
| DEF-035 | 2026-10-09 | JS | High | Style tab changes lost on reload | Fixed |
| DEF-036 | 2026-10-12 | JS | Medium | Removing a button left an empty outline | Fixed |
| DEF-037 | 2026-10-12 | JS | High | Photo position slider reframed instead of moving | Fixed |
| DEF-038 | 2026-10-12 | JS | High | Auto-zoom made moved photos look squashed | Fixed |
| DEF-039 | 2026-10-12 | CSS | Medium | H3 mobile media query closed early | Fixed |
| DEF-040 | 2026-10-13 | JS | High | Copied page CSS came from a stale tab | Fixed |
| DEF-041 | 2026-10-14 | CSS | Medium | Zoomed photo caused horizontal page scroll | Fixed |
| DEF-042 | 2026-10-14 | CSS | High | Section text centered by the host page | Fixed |
| DEF-043 | 2026-10-14 | CSS | High | Host .wrap centering and Bootstrap list padding beat base rules | Fixed |
| DEF-044 | 2026-10-19 | Images tab | Medium | Image height turned landscape photos portrait | Fixed |
| DEF-045 | 2026-10-19 | Images tab | Medium | Clicking a C5 tile selected the background photo | Fixed |
| DEF-046 | 2026-10-19 | Arrange | High | Arrange could not swap a photo to the other side | Fixed |
| DEF-047 | 2026-10-19 | Startup | High | Builder took about 90 seconds to load | Fixed |
| DEF-048 | 2026-10-19 | Motion | Medium | Picking a Motion option showed no animation | Fixed |
| DEF-049 | 2026-10-19 | Type tab | Medium | Body text Size control changed almost nothing | Fixed |
| DEF-050 | 2026-10-19 | Arrange (Move to) | Medium | Move to dropped the heading in front of the grid, not into the column | Fixed |
| DEF-051 | 2026-10-20 | Arrange (Add) | Medium | Added cards looked messy after removing their photos | Fixed |
| DEF-052 | 2026-10-20 | B6 CTA Banner: Parallax CSS | Medium | B6 added cards still squeezed into four narrow columns | Fixed |
| DEF-053 | 2026-10-20 | Arrange (Add) | Low | Row of cards removed from Arrange | Fixed (removed by request) |
| DEF-054 | 2026-10-21 | `initParallax` | Medium | B6 parallax too weak to notice | Fixed |
| DEF-055 | 2026-10-27 | Type theme controls | Medium | Subtitle size skipped heroes and banners | Fixed |
| DEF-056 | 2026-10-27 | CSS | Low | A4 years badge text not centered | Fixed |
| DEF-057 | 2026-10-28 | JS | Medium | Removed pieces came back missing after Clear Picks | Fixed |
| DEF-058 | 2026-10-28 | CSS | High | Toolbar and section bars broke at 1440 and on phones | Fixed |
| DEF-059 | 2026-10-30 | CSS | Low | C6 card panel took the Alternate sections color | Fixed |
| DEF-060 | 2026-11-02 | CSS | Low | Services list title ignored Style tab color on active row | Fixed |
| DEF-066 | 2026-11-05 | JS, Style tab | Medium | Buttons ignored Dark sections style on a Style tab dark background | Fixed |
| DEF-071 | 2026-12-11 | JS | High | C6 category tabs did not switch in edit modes | Fixed |

## Entry template

```
### DEF-xxx: <short title>

- **Date:** YYYY-MM-DD
- **Area:** CSS | JS | HTML | Theme | Layout | A11y | Testing | Tooling | Content | Docs
- **Severity:** High (blocks use) | Medium (wrong result) | Low (cosmetic or minor)
- **Status:** Open | Fixed | Workaround | Not a bug | Superseded by DEF-xxx
- **Symptom:** what the user saw.
- **Root cause:** why it happened.
- **Fix:** what changed.
- **Files:** paths and functions or selectors.
- **Lesson:** rule to avoid a repeat.
- **Review notes:** open questions for a later efficiency review.
```

## Entries

### DEF-001: Centered single-column grids too wide

- **Date:** 2026-10-06
- **Area:** CSS
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** sections with one centered column stretched to full container width.
- **Root cause:** grid had no max width for the single-column centered case.
- **Fix:** added a width limit on centered single-column grids.
- **Files:** `styles.css`
- **Lesson:** every centered layout needs a readable max width.
- **Review notes:** exact selector not recorded. Consider one shared utility instead of per-section limits.

### DEF-002: Mobile screenshot looked clipped

- **Date:** 2026-10-06
- **Area:** Testing
- **Severity:** Low
- **Status:** Not a bug
- **Symptom:** headless Edge screenshot at phone width looked cut off.
- **Root cause:** headless Edge enforces about a 500px minimum viewport.
- **Fix:** test mobile at 500px in headless Edge, or use real devtools for 390px.
- **Files:** none
- **Lesson:** do not trust headless Edge below 500px wide.
- **Review notes:** a 390px iframe preview in the tool would avoid this (roadmap Next up #8, "Mobile preview toggle").

### DEF-003: Preview showed one stray section

- **Date:** 2026-10-06
- **Area:** Testing
- **Severity:** Low
- **Status:** Not a bug
- **Symptom:** Your Homepage showed a section during a test that should have been empty.
- **Root cause:** leftover picks in `localStorage` from an earlier test run in the same browser profile.
- **Fix:** none needed.
- **Files:** none
- **Lesson:** run browser tests with a fresh profile or clear `section-finder-picks` and `section-finder-theme` first.
- **Review notes:** none.

### DEF-004: No Node or Python on the machine

- **Date:** 2026-10-06
- **Area:** Tooling
- **Severity:** Medium
- **Status:** Workaround
- **Symptom:** scripted restructuring of `index.html` and `styles.css` could not use Node or Python.
- **Root cause:** neither is installed. `python` opens the Microsoft Store stub.
- **Fix:** used PowerShell scripts for bulk rebuilds and checks.
- **Files:** none kept
- **Lesson:** on this machine, script with PowerShell. Do not try Node or Python first; it wastes a tool call.
- **Review notes:** consider saving the rebuild script in the folder so it can be reused instead of rewritten.

### DEF-005: Stray double space before braces

- **Date:** 2026-10-06
- **Area:** CSS
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** some rules had `selector  {` with two spaces.
- **Root cause:** bulk find and replace while converting values to theme variables.
- **Fix:** normalized to one space.
- **Files:** `styles.css`
- **Lesson:** after a bulk regex edit, grep for `  {` and similar whitespace artifacts.
- **Review notes:** a formatter (Prettier) would catch this for free.

### DEF-006: Theme restyled the tool's own UI

- **Date:** 2026-10-06
- **Area:** Theme
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** changing fonts or colors also changed the sidebar, item bars and panel titles.
- **Root cause:** catalog chrome inherited the global `h1` to `h6`, body font and color variables.
- **Fix:** catalog chrome uses hard-coded fonts and colors (`Figtree`, `Fraunces`, `#1d1d1f`) instead of theme variables.
- **Files:** `styles.css`, `CATALOG CHROME` block
- **Lesson:** tool UI and previewed content must never share variables.
- **Review notes:** a separate `--ui-*` token set, or rendering sections inside an iframe or shadow root, would make isolation automatic.

### DEF-007: Sidebar buttons covered the group list

- **Date:** 2026-10-06
- **Area:** Layout
- **Severity:** High
- **Status:** Fixed
- **Symptom:** action buttons at the bottom of the sidebar overlapped the group tabs.
- **Root cause:** the sidebar was fixed to screen height. Adding tool tabs made the content taller than the screen.
- **Fix:** moved all five actions into `.builder__toolbar` at the top of `main`. Sidebar now holds only tabs and scrolls normally.
- **Files:** `index.html`, `styles.css` (`.builder__sidebar`, `.builder__toolbar`), `script.js`
- **Lesson:** do not pin content to the bottom of a fixed-height panel that can grow. Test with the tallest content state.
- **Review notes:** none.

### DEF-008: Theme buttons dead after moving to toolbar

- **Date:** 2026-10-06
- **Area:** JS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** Copy Theme CSS and Reset Theme did nothing after the DEF-007 move.
- **Root cause:** their click handler was delegated on the sidebar. The buttons now lived outside it.
- **Fix:** delegated the handler on `document`.
- **Files:** `script.js`, `initTheme` click listener
- **Lesson:** when moving a control in the DOM, check where its delegated listener lives.
- **Review notes:** `initBuilder` listens on `.builder` and `initTheme` on `document`. Consider one shared action dispatcher for all `[data-action]` buttons.

### DEF-009: Toolbar wrapped one button onto its own row

- **Date:** 2026-10-06
- **Area:** Layout
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** on narrower windows, Clear Picks dropped alone to a second row.
- **Root cause:** toolbar row was too wide for count plus five buttons.
- **Fix:** count moves above the buttons at narrower widths, buttons tightened to stay on one row. Checked at 1440px and 1100px.
- **Files:** `styles.css`, `.builder__toolbar`
- **Lesson:** check toolbars at 1440, 1100 and tablet widths after adding buttons.
- **Review notes:** not checked below 1100px. Phone layout of the tool is untested.

### DEF-010: Unknown saved theme key crashes panel Reset

- **Date:** 2026-10-07
- **Area:** JS
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** none seen yet. Found while writing docs.
- **Root cause:** panel Reset runs `byKey.get(key).panel` on every saved key. If `localStorage` holds a key that is not in `THEME_CONTROLS` (for example after a control is removed or renamed), `byKey.get` returns `undefined` and throws.
- **Fix:** `readTheme` now keeps only keys in `THEME_CONTROLS` whose values pass the new `isValidThemeValue` (hex pattern, range limits, known font, listed option). Also rejects arrays.
- **Files:** `script.js`, `readTheme`, `isValidThemeValue`
- **Test:** headless Edge with seeded storage holding an unknown key, an out-of-range radius and `"red;}body{"` as a color. All three dropped, valid values kept, Colors Reset ran with no error.
- **Lesson:** filter stored data against current config on read, as `readPicks` already does.
- **Review notes:** links to SEC-02. `readTheme` uses `THEME_CONTROLS.find` per key; a shared `Map` would be cleaner but the list is only 47 items.

### DEF-011: Windows locked the folder during move

- **Date:** 2026-10-06
- **Area:** Tooling
- **Severity:** Low
- **Status:** Workaround
- **Symptom:** moving `aubrey-work/reference/section-catalog` to `template-foundry/` failed.
- **Root cause:** an editor or browser had the folder open.
- **Fix:** copied to the new path, then deleted the old folder. Git shows `script.js` as delete plus add because one line also changed.
- **Files:** whole folder
- **Lesson:** close the folder in VS Code and the browser before a move, or use copy then delete.
- **Review notes:** none.

### DEF-012: Title and storage keys still say section-catalog

- **Date:** 2026-10-07
- **Area:** Content
- **Severity:** Low
- **Status:** Fixed (2026-10-07)
- **Symptom:** page title, `h1` and meta description say "Section Catalog". Storage keys are `section-catalog-*`.
- **Root cause:** rename to section-finder only updated the folder and build spec header. Keys were kept on purpose so saved picks survived.
- **Fix:** title, `h1` and meta now say Section Finder. Keys are `section-finder-picks` and `section-finder-theme`. New `migrateStorage()` runs first on load: copies each old value to its new key if the new key is empty, then deletes the old key.
- **Files:** `index.html` head and `.builder__brand`, `script.js` `STORAGE_KEY`, `THEME_KEY`, `LEGACY_KEYS`, `migrateStorage`
- **Test:** headless Edge with old keys seeded. Picks and theme carried over, old keys removed.
- **Lesson:** a rename checklist should cover title, `h1`, meta, storage keys, spec text and docs.
- **Review notes:** 2026-10-09: visible name changed again to Website Builder (roadmap v3.25). Storage keys and spec headers kept `section-finder` on purpose, so no migration was needed.

### DEF-013: NMG placeholder script rewrites body.innerHTML

- **Date:** 2026-10-07
- **Area:** JS
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** none in the tool today. Same pattern broke Johnson Appliance on OneShop.
- **Root cause:** replacing `document.body.innerHTML` re-parses the page and drops event listeners.
- **Fix:** swapped in the Johnson Appliance version. A `TreeWalker` rewrites only text nodes and attributes holding a token, then `<style>` text. Reused, not rewritten.
- **Files:** `index.html`, NMG Placeholders script
- **Lesson:** never rewrite `body.innerHTML` to swap tokens. Reuse the TreeWalker version.
- **Review notes:** links to SEC-08. `aubrey-work/reference/templates/new-project-template.html` still has the old pattern, so new projects inherit it.

### DEF-014: ScrollOut loaded unpinned with no SRI

- **Date:** 2026-10-07
- **Area:** Security
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** none. Found during security review.
- **Root cause:** `https://unpkg.com/scroll-out/dist/scroll-out.min.js` always served the latest version with no integrity check.
- **Fix:** pinned to `scroll-out@2.2.12` (current latest) with a sha384 `integrity` hash and `crossorigin="anonymous"`.
- **Files:** `index.html`, ScrollOut script tag
- **Test:** headless Edge confirmed `ScrollOut` loads and `has-scroll-out` is set, so the hash matches.
- **Lesson:** pin every CDN script to a version and add SRI.
- **Review notes:** links to SEC-04. The project template still uses the unpinned URL.

### DEF-015: Edited text shifted off-center in edit mode

- **Date:** 2026-10-07
- **Area:** JS
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** with Edit Text on, the H1 hero title jumped right, with a blank first line and broken centering.
- **Root cause:** the browser treats `contenteditable="plaintext-only"` text as `white-space: pre-wrap`. The markup's line breaks and indentation inside the `h2` became visible text.
- **Fix:** on load, `initTextEditor` sets each editable element's `textContent` to its whitespace-collapsed text once, before edit mode can turn on.
- **Files:** `script.js`, `initTextEditor` target loop
- **Test:** headless Edge screenshot at 1100px with edit mode on. Title centered.
- **Lesson:** anything made editable must have its source whitespace collapsed first. Screenshot new interactive states, not only the default state.
- **Review notes:** copied HTML now has single-line text inside multi-line tags. Harmless, but slightly different from the original markup formatting.

### DEF-016: Tool selector inside shared base CSS would be exported

- **Date:** 2026-10-07
- **Area:** CSS
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** first export test put `.builder__sidebar` into the client `styles.css`.
- **Root cause:** `BASE. THEME HOOKS` listed `.builder__sidebar` in a shared `--heading-color` rule. Base blocks are exported whole.
- **Fix:** moved `--heading-color: currentColor` into the `.builder__sidebar` rule in `CATALOG CHROME`. Generator now warns on any `builder`, `catalog`, `export`, `theme-` or `layout-` selector in base.
- **Files:** `styles.css`, `tools/build-export.ps1`
- **Test:** re-export; `grep builder|catalog` on the exported CSS returns 0.
- **Lesson:** tool CSS only in `CATALOG CHROME*` blocks. Let the generator enforce it.
- **Review notes:** none.

### DEF-017: NMG script rewrote tokens inside its own source

- **Date:** 2026-10-07
- **Area:** JS
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** none seen. Found while designing Export Page, which copies the NMG script from the page.
- **Root cause:** the TreeWalker visits every text node, including the text inside `<script>`. After running, the script's `"[nmg.cdn]"` literal was replaced with the CDN URL in the DOM. An export would have copied a broken comparison.
- **Fix:** added an `acceptNode` filter that rejects text nodes whose parent is `SCRIPT` or `STYLE` (style text is handled separately).
- **Files:** `index.html`, NMG Placeholders script
- **Test:** exported script contains `token === "[nmg.cdn]"` unchanged.
- **Lesson:** a DOM walker that rewrites text must skip code nodes.
- **Review notes:** Johnson Appliance and the project template use the unfiltered walker. Harmless there today, but worth the same one-line filter.

### DEF-018: FAQ variants depended on another numbered block

- **Date:** 2026-10-07
- **Area:** CSS
- **Severity:** Medium
- **Status:** Fixed (2026-10-07)
- **Symptom:** generator showed Q2, Q3 and Q4 needing `35. FAQ: CENTERED` (and false matches on `37. FAQ: TWO COLUMNS`). Exporting Q2 alone would have shipped an unnumbered copy of another section's CSS, or broken styling without it.
- **Root cause:** the accordion rules (`.faq__list`, `__item`, `__trigger`, `__icon`, `__answer`) lived only in the Q1 block. The false matches came from counting every class in a selector, not just the first.
- **Fix:** moved accordion rules into a shared, named `FAQ: ACCORDION` block. Generator now matches dependencies by the first class of each selector only.
- **Files:** `styles.css`, `tools/build-export.ps1`
- **Test:** generator output shows each Q section depends only on `FAQ: ACCORDION`. Exported Q1 + Q2 page renders and toggles.
- **Lesson:** CSS shared by several sections belongs in a named shared block, never inside one numbered section.
- **Review notes:** first-class matching could miss a dependency where a section reuses another block's class only in a descendant position. The generator would not warn. Low risk with current BEM naming.

### DEF-019: Invalid saved image records left empty objects behind

- **Date:** 2026-10-07
- **Area:** JS
- **Severity:** Low
- **Status:** Fixed (2026-10-07)
- **Symptom:** test storage with a `javascript:` URL and an unknown section id ended up saved as `{"x":{}}` after the first image pick.
- **Root cause:** `readImages` filtered bad records but kept their now-empty parent objects and ids for sections that do not exist.
- **Fix:** after slots are built, `initImages` keeps only records whose `itemId:index` slot exists, drops empty items and saves the cleaned result.
- **Files:** `script.js`, `initImages`
- **Test:** headless Edge with seeded junk; stored value afterward holds only the real pick.
- **Lesson:** validate stored data against the live page, not just its shape. Same lesson as DEF-010.
- **Review notes:** `readText` keeps stale ids too, but `applySaved` drops them on load. Consider one shared "prune by live keys" helper for picks, text and images.

### DEF-020: Workspace hook blocked a JS data file without the IIFE

- **Date:** 2026-10-07
- **Area:** Tooling
- **Severity:** Low
- **Status:** Fixed (2026-10-07)
- **Symptom:** writing `image-library.js` as a one-line `window.X = {...};` was blocked by the workspace CLAUDE.md hook.
- **Root cause:** the workspace rule requires every `.js` file to use the IIFE with `"use strict"`, data files included.
- **Fix:** both generated data files (`image-library.js`, `export-data.js`) now wrap their assignment in the IIFE. Both generators write that shape.
- **Files:** `image-library.js`, `tools/build-images.ps1`, `tools/build-export.ps1`
- **Lesson:** every `.js` file in this workspace, generated or not, uses the IIFE.
- **Review notes:** none.

### DEF-021: Most Colors tab controls changed nothing visible

- **Date:** 2026-10-08
- **Area:** CSS
- **Severity:** High
- **Status:** Fixed (2026-10-08)
- **Symptom:** user reported most colors "not working for anything". Body text barely changed anything, Headings did nothing on dark sections, eyebrow colors hid in the Type tab.
- **Root cause:** 30 paragraph rules used `--muted` instead of Body text, about 45 dark-area rules hard-coded `var(--white)` or `rgba(255, 255, 255, x)`, and three accent variants plus Primary dark were separate manual colors.
- **Fix:** four text variables (`--heading-color`, `--eyebrow-color`, `--ink`, `--accent-text`) with light and dark scopes in `BASE. THEME HOOKS`. `--muted` merged into `--ink`. Primary dark and the accent variants derived with `color-mix()`. Colors tab cut to Primary, Secondary, Accent, Headings (follows Primary), Eyebrows (follows Secondary), Body text and backgrounds.
- **Files:** `styles.css` (tokens, theme hooks, about 75 rules), `script.js` (`THEME_CONTROLS`, `computedHex`, `cssDefault` support)
- **Test:** before/after snapshot of 1,127 elements' computed colors. Step one changed only intended values (white text alpha unified to 85 percent). Then each color control was set to `#ff00aa`; all 13 changed elements on the page (button hover shows only on hover).
- **Lesson:** a theme control is only real if every rule reads its variable. Never hard-code text colors in section CSS.
- **Review notes:** `color-mix()` needs Chrome 111, Safari 16.2, Firefox 113. Exported sites inherit that requirement.

### DEF-022: Deleting a rule block orphaned a selector

- **Date:** 2026-10-08
- **Area:** CSS
- **Severity:** Medium
- **Status:** Fixed (2026-10-08)
- **Symptom:** the featured financing card icon lost its gold color, and `.financing-plans__fine` gained an extra selector.
- **Root cause:** a sed range deleted `.financing-plans__card--featured .financing-plans__term {...}` but the rule started one line earlier with `.financing-plans__card--featured .financing-plans__icon,`. That line was left dangling and merged into the next rule.
- **Fix:** restored the icon as its own rule (`color: var(--accent-text)`).
- **Files:** `styles.css`
- **Test:** caught by the computed-color snapshot diff.
- **Lesson:** before deleting a CSS rule by its last selector line, check the line above for a trailing comma. Always diff computed styles after bulk CSS edits.
- **Review notes:** none.

### DEF-023: White cards got white text when their section went dark

- **Date:** 2026-10-08
- **Area:** CSS
- **Severity:** High
- **Status:** Fixed (2026-10-08)
- **Symptom:** giving C2 a Primary background in the Style tab made its white category cards' titles and text invisible.
- **Root cause:** the section-level dark variables inherited into cards that paint their own light background.
- **Fix:** a light scope in `BASE. THEME HOOKS` for the 12 card classes with light backgrounds, placed before the dark scope so the featured plan card stays dark.
- **Files:** `styles.css`
- **Test:** screenshot of C2 with a gradient background; card text readable.
- **Lesson:** any element that paints its own background must declare its own text scheme.
- **Review notes:** new card styles must be added to the light scope list. The generator could warn when a rule sets `background-color: var(--card-bg)` on a class missing from the list.

### DEF-024: Simulated clicks missed because of smooth scroll

- **Date:** 2026-10-08
- **Area:** Testing
- **Severity:** Low
- **Status:** Not a bug
- **Symptom:** `elementFromPoint` returned `null` after `scrollIntoView` in a headless test.
- **Root cause:** `html { scroll-behavior: smooth }` animates the scroll, so the rectangle was read before scrolling finished.
- **Fix:** tests call `scrollIntoView({ behavior: "instant" })`.
- **Files:** none
- **Lesson:** in tests, always pass `behavior: "instant"` on this site.
- **Review notes:** none.

### DEF-025: Scroll effects never ran in headless page reads

- **Date:** 2026-10-09
- **Area:** Testing
- **Severity:** Low
- **Status:** Not a bug
- **Symptom:** testing the new S4 line, `--progress` stayed at 0 after scrolling an exported page.
- **Root cause:** headless Edge with `--dump-dom` (and top-level `--screenshot`) never fires `requestAnimationFrame`, so rAF-throttled scroll handlers never run. A page loaded inside an iframe in `--screenshot` mode does fire it.
- **Fix:** none needed in the code. Verified with an iframe harness in screenshot mode: circles 1 and 2 filled on the exported page.
- **Lesson:** test rAF-driven effects inside an iframe with `--screenshot`, not with `--dump-dom`.
- **Review notes:** none.

### DEF-026: Copy confirmations inside Export dialog not announced

- **Date:** 2026-10-09
- **Area:** A11y
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** Copy sections HTML only (and now Build spec and theme CSS, moved into the dialog) announced to `.catalog-status`, which is inert while the modal Export dialog is open. Screen readers heard nothing.
- **Root cause:** `initBuilder` kept its own `announce` bound to `.catalog-status`, and `announceStatus` always used that region.
- **Fix:** `announceStatus` writes to the open dialog's `[role='status']` first, then falls back to `.catalog-status`. `initBuilder`'s `announce` now points at `announceStatus`.
- **Files:** `script.js` (`announceStatus`, `initBuilder`)
- **Lesson:** any action reachable from inside a modal must announce inside that modal.
- **Review notes:** `copyText` still reports success when the `execCommand` fallback fails, and its textarea is appended to `body` (inert under a modal). Fix both together.

### DEF-027: Buttons tab colors ignored by light buttons

- **Date:** 2026-10-09
- **Area:** CSS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** Buttons tab Background, Text and Hover did nothing on hero, CTA banner and dark-section buttons. User reported the whole Buttons tab as broken.
- **Root cause:** `.btn--light` and `.btn--outline-light` (15 of 31 buttons, most of them in the first sections a user sees) used hard-coded `var(--white)`, `var(--primary)` and `var(--surface)` instead of button tokens. Same pattern as DEF-021.
- **Fix:** new tokens `--btn-light-bg` (#ffffff), `--btn-light-text` (follows Primary) and `--btn-light-hover-bg` (follows Alternate sections), with a matching "On dark backgrounds" group in the Buttons tab. Both light variants use them. Radius, border and padding already worked on every button.
- **Files:** `styles.css` (`BASE. TOKENS AND RESET`, `BASE. BUTTONS AND LINKS`), `script.js` (`THEME_CONTROLS`)
- **Lesson:** every button variant must read button tokens. After adding a theme control, test it on every variant that uses the class, not only the first one found.
- **Review notes:** headless Edge freezes CSS transitions for on-screen elements, so computed colors read stale right after a change. Disable transitions in test pages before reading computed styles.

### DEF-028: Brand-colored text unreadable on dark sections

- **Date:** 2026-10-09
- **Area:** CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** stat numbers, promo and offer numbers, review names and FAQ icons stayed Primary on a section made dark in the Style tab. White text on Primary (icon circles, product tags, active process numbers) failed with a light Primary. Two link hovers changed nothing.
- **Root cause:** those rules used `var(--primary)` or `var(--white)` instead of the text tokens, so light and dark scopes never reached them.
- **Fix:** text rules use `var(--heading-color)`. New `--on-primary` token, set by `initTheme` to white or #1d1d1f by contrast and exported. Link hovers add an underline. `--accent-text` darkened to a 65 percent mix so it passes 4.5:1 on Alternate sections too.
- **Files:** `styles.css` (`.about-split__stat-value`, `.promo-banner__big`, `.offers__value`, `.reviews-quote__name`, `.faq__icon`, `.faq__trigger:hover`, `.cat-card__link:hover`, `.products__link:hover`, `.cat-icon__tile:hover`, `.services-icon__icon`, `.process__num`, `.products__tag`), `script.js` (`onPrimary`, `exportValues`)
- **Lesson:** section text never uses brand tokens directly. Same family as DEF-021 and DEF-027.
- **Review notes:** the Colors and Buttons contrast box now flags light brand picks before export.

### DEF-029: Copy said "Copied" when it failed

- **Date:** 2026-10-09
- **Area:** JS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** with the clipboard API blocked, a failed fallback copy still showed "Copied". Inside the Export dialog the fallback textarea sat outside the modal.
- **Root cause:** `copyText` ignored the `execCommand` result and appended to `body`.
- **Fix:** `copyText` returns a boolean, appends to the open dialog, restores focus. New `copyWithFeedback` shows "Copy failed" and announces it. All five copy sites use it. `flashButton` clears its previous timer so quick clicks do not restore the label early.
- **Files:** `script.js` (`copyText`, `copyWithFeedback`, `flashButton`)
- **Lesson:** every async action reports its real result.
- **Review notes:** closes the DEF-026 review note.

### DEF-030: Keyboard gaps in Style tab, Edit Text and Your Homepage

- **Date:** 2026-10-09
- **Area:** A11y
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** Style tab pieces could only be picked by mouse. Unchecking a pick in Your Homepage dropped focus to the page. Screen readers heard "Done Editing, pressed". Edit Text off collapsed every FAQ.
- **Root cause:** click-only picking; the unpicked item moved into a hidden panel; `aria-pressed` plus a changing label; FAQ state not saved.
- **Fix:** **Or choose a piece** select (`buildPieceOptions`, `STYLE_PIECES`). `togglePick` moves focus to the next pick or the empty message (`tabindex="-1"`). Edit Text uses an `is-active` class instead of `aria-pressed`. `faqWasOpen` restores each FAQ.
- **Files:** `index.html`, `script.js` (`initStyle`, `togglePick`, `setEditing`), `styles.css` (`.builder__action.is-active`)
- **Lesson:** every click target needs a keyboard path; never move the focused element into hidden content without moving focus.
- **Review notes:** none.

### DEF-031: Saved picks could land on the wrong element

- **Date:** 2026-10-09
- **Area:** JS
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** after section markup changes, saved Style colors or Image picks could apply to a different element with the same position-based uid.
- **Root cause:** records were keyed only by `itemId:uid`.
- **Fix:** Style records store `fp` (`tag.firstClass`); Image records store `fp` (original `src`). Records whose `fp` no longer matches are dropped on load. Old records without `fp` are kept and gain one on next save.
- **Files:** `script.js` (`fingerprint`, `readStyles`, `readImages`, `initStyle`, `initImages`)
- **Lesson:** stored references to markup need a content check, as text edits already have with `from`.
- **Review notes:** none.

### DEF-032: Smaller review fixes

- **Date:** 2026-10-09
- **Area:** Tooling
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** several small issues from the 2026-10-09 review.
- **Root cause:** various.
- **Fix:**
  - A `%` in an ImageKit file name threw in the Images panel: `safeDecode`.
  - `--ui-zoom` sat in a BASE block and exported: moved to a CATALOG CHROME `:root`.
  - `build-export.ps1` wrote `styles.css` before parsing: now writes after a successful parse and only when the stamp changed. Added `-Check`. Stamp pattern no longer eats blank lines.
  - Dead `section-head--light` removed from three sections.
  - `reloadKeepingView` duplicate reload: `finally`.
  - components-lib (both copies): FAQ switch `default`, two lines over 80 columns, tabs arrow keys no longer move focus while a tab animates.
  - Docs: garbled minus signs, image library described as empty, Remove this piece missing, stale roadmap numbers.
- **Files:** `script.js`, `styles.css`, `index.html`, `tools/build-export.ps1`, `components-lib/*.js`, `aubrey-personal/components-lib/*.js`, docs
- **Lesson:** after editing a doc with PowerShell 5.1, check for mojibake.
- **Review notes:** not done on purpose: ImageKit API script items, client fields, OneShop re-init watcher, shared storage helper, in-place card re-render.

### DEF-033: FAQ hover underlined the question and the icon

- **Date:** 2026-10-09
- **Area:** CSS
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** hovering any FAQ question underlined the text and drew a stray line under the +/− icon.
- **Root cause:** DEF-028 added `text-decoration: underline` to `.faq__trigger:hover`; the button holds both the text and the icon, so both got the decoration.
- **Fix:** removed the underline. Hover now colors the icon with `--accent-text` (with a 0.2s color transition); the question keeps the heading color.
- **Files:** `styles.css` (`.faq__trigger:hover`, `.faq__trigger:hover .faq__icon`, `.faq__icon`)
- **Lesson:** do not underline buttons that contain icons; use a color or icon change instead.
- **Review notes:** card and product link hovers keep their underline; those links hold text only.

### DEF-034: Perl doc edits double-encoded special characters

- **Date:** 2026-10-09
- **Area:** Docs
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** the minus sign in `roadmap.md` turned into `Ã¢ÂˆÂ’` after two doc updates.
- **Root cause:** a `perl -pi` edit that inserted `\x{2212}` without `-CSD` printed a wide character, so Perl re-encoded every existing UTF-8 byte in the file. It happened twice, stacking two layers.
- **Fix:** decoded one layer with `Encode`, then replaced the remaining double-encoded sequence. Scanned all docs for stray byte sequences; all clean.
- **Files:** `roadmap.md`
- **Lesson:** when a Perl one-liner inserts non-ASCII text, use `-CSD` (or write the bytes `\xE2\x88\x92`). Watch for the "Wide character" warning and fix immediately.
- **Review notes:** same family as the PowerShell 5.1 mojibake in DEF-032.

### DEF-035: Style tab changes lost on reload

- **Date:** 2026-10-09
- **Area:** JS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** colors and removed pieces set in the Style tab disappeared after a reload. Found by the docs refresh review.
- **Root cause:** DEF-031 added an `fp` check to `readStyles`, but a Perl patch script stripped the regex backslashes, leaving `/^[a-z0-9]+.[w-]*$/`. Every real fingerprint such as `h2.hero-overlay__title` failed, so every record was dropped on load.
- **Fix:** restored `/^[a-z0-9]+\.[\w-]*$/`. Verified in headless Edge: a Style color survives a reload. Also fixed wording: unpicking on Your Page announces "your page", Copy sections HTML only names the right list, the Export note no longer names styles.css for interior pages, and the Your Homepage note mentions drag.
- **Files:** `script.js` (`readStyles`, `togglePick`, `runAction`), `index.html`
- **Lesson:** after any scripted patch that contains a regex, grep the result for the exact pattern, and test the save and reload path, not just the save.
- **Review notes:** DEF-031's testing covered load and save separately; a reload round trip test would have caught this.

### DEF-036: Removing a button left an empty outline

- **Date:** 2026-10-12
- **Area:** JS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** in the Style tab, clicking a button (example: C2 "View All") and using Remove this piece hid only the label. The empty button outline stayed on the page.
- **Root cause:** the Style click handler picked the nearest `[data-edit]`, which is the `.btn__label` span, not the `.btn`.
- **Fix:** added `BUTTON_PIECES` (`.btn, .text-link`). Clicks inside one now pick the whole button. Buttons are listed in Or choose a piece; their inner labels are not, to avoid duplicates.
- **Files:** `script.js` (`STYLE_PIECES`, Style click handler, `buildPieceOptions`), `README.md`
- **Lesson:** a pickable piece should be the element a user sees as one thing, not its innermost text node.
- **Review notes:** older saved removals on `.btn__label` still load and still hide only the label; re-remove those from the button.

### DEF-037: Photo position slider reframed instead of moving

- **Date:** 2026-10-12
- **Area:** JS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** moving the C2 Recliners photo down a tiny amount changed the framing (looked squashed) and further moves did nothing.
- **Root cause:** v3.26 used only `object-position`. It only moves a photo along an axis that spills past the frame. The recliner photo is wider than its 4:3 frame, so its full height already fits and up and down had no room. The first move also swapped the ImageKit 4:3 crop for the full photo, which caused the visible jump.
- **Fix:** added a Zoom slider. Zoom uses the `scale` property with `transform-origin` at the same point as `object-position`, plus a `clip-path` inset so it never spills out of frames that do not clip. Moving along an axis with no room auto-zooms to 125%. Verified in headless Edge: side-by-side screenshots show down and up revealing different parts of the photo, and the panel flow saves, auto-zooms and resets.
- **Files:** `script.js` (`positionDeclarations`, `initImages`), `index.html`, `README.md`, `CLAUDE.md`, `architecture.md`, `roadmap.md`
- **Lesson:** test a positioning feature on a photo whose aspect ratio differs from its frame, in both directions, before shipping.
- **Review notes:** v3.26 was only tested for the saved value, not the visual result.

### DEF-038: Auto-zoom made moved photos look squashed

- **Date:** 2026-10-12
- **Area:** JS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** after DEF-037, a small "Move down" on the C2 Recliners photo still looked squashed. The user expects the photo to keep its own proportions.
- **Root cause:** DEF-037 auto-zoomed to 125% when the photo had no vertical room. The sudden enlargement and tighter crop read as distortion. Measured in headless Edge with the real `styles.css`: `object-fit: cover` and a uniform `scale`, so no actual stretch.
- **Fix:** removed `AUTO_ZOOM` and `ensureRoom`. `checkRoom` waits for the image to load and, when the moved axis has no room and zoom is 100%, shows a note (`[data-image-pos-hint]`, `role="status"`) telling the user to raise Zoom. Zoom only changes when the user moves it.
- **Files:** `script.js` (`initImages`), `index.html`, `styles.css`, `README.md`, `architecture.md`, `roadmap.md`
- **Lesson:** never change a value the user did not touch; explain the limit instead. Also, `img.decode()` rejected in headless runs, so wait for `load` instead.
- **Review notes:** follows DEF-037.

### DEF-039: H3 mobile media query closed early

- **Date:** 2026-10-12
- **Area:** CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** a build from H3 (Sweco) showed the hero text under the photo on desktop, and the stacked mobile buttons rule never applied.
- **Root cause:** in `HERO BANNER: SPLIT`, the `@media (max-width: 64em)` block held a stray `.hero-split--reverse { grid-template-columns: 7fr 5fr; }` whose `}` closed the media query early. The body rules then applied at every width, and the leftover `}` swallowed the next `@media (max-width: 35.99em)` block.
- **Fix:** restored the selector `.hero-split__media-wrap, .hero-split--reverse .hero-split__media-wrap` with its own declarations inside the media query.
- **Files:** `styles.css`
- **Lesson:** after editing CSS by hand, check that every `@media` block's braces balance; a stray `}` drops the following rule silently.
- **Review notes:** found while fixing a squished image on the Sweco build.

### DEF-040: Copied page CSS came from a stale tab

- **Date:** 2026-10-13
- **Area:** JS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** the Sweco about page CSS, copied from Export Page at 12:15, had no BASE blocks and a `Page Hero Tokens` block. The hero gradient and text colors had no tokens, so the hero vanished and the page looked unstyled.
- **Root cause:** the fix that restored BASE blocks to interior page exports landed in `script.js` at 12:13. The open Website Builder tab still ran the old code, so Copy produced the old output. Nothing told the user the tab was out of date. The current code exports correctly (verified in headless Edge with Bootstrap 5.1.3: hero, story split and values all render).
- **Fix:** `build-export.ps1` now stores a `version` hash of `styles.css`, `index.html` and `script.js` in `export-data.js`. The Export dialog reloads `export-data.js` on open and before every Copy or Download; a different version blocks the copy ("Reload first") and shows a Ctrl + F5 warning. Also `togglePick` no longer adds a section that is already picked.
- **Files:** `tools/build-export.ps1`, `script.js` (`initExport`, `togglePick`), `CLAUDE.md`, `architecture.md`, `security.md`, `README.md`, `runbook.md`
- **Lesson:** after changing the tool, the user's open tab keeps the old code. Any fix to export output must also reach the tab, so build-export now runs after `script.js` changes too.
- **Review notes:** follows the interior page base CSS revert earlier the same day.

### DEF-041: Zoomed photo caused horizontal page scroll

- **Date:** 2026-10-14
- **Area:** CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** the Sweco homepage scrolled sideways. Its CTA Banner: Image photo was zoomed to 105%.
- **Root cause:** Zoom exports `scale` plus a `clip-path` inset (DEF-037). `clip-path` hides the spill visually but the scaled box still counts toward scroll width. `cta-image__media-wrap` and 13 other wraps had no `overflow` rule, so full-bleed photos pushed past the viewport (1203px wide in a 1174px viewport).
- **Fix:** added `[class*="__media-wrap"] { overflow: hidden; }` to `BASE. LAYOUT`, so every image frame clips its photo. Checked first that no wrap relies on visible overflow (their `::after` overlays use `inset: 0`). Verified in headless Edge: scroll width 1203 before, 1174 after.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** `clip-path` does not change layout or scroll size. Anything scaled or transformed needs a clipping parent.
- **Review notes:** follows DEF-037. Existing builds need the rule added or a fresh CSS export.

### DEF-042: Section text centered by the host page

- **Date:** 2026-10-14
- **Area:** CSS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** on the Sweco services page (IS2), the card title, text and check list were centered, with the check icons out of line with their text.
- **Root cause:** most sections never set `text-align`, so they inherit it. The OneShop container around custom blocks centers text, and that centering flowed into every section that relies on the default.
- **Fix:** `text-align: left` on `.wrap` in `BASE. LAYOUT`, plus the three section roots with no `.wrap` (`.hero-gradient`, `.hero-card`, `.cta-split`). Sections that center on purpose set it on their own elements, which still wins. Verified in headless Edge: with a centered parent around every catalog item, no visible text changes alignment; without one, every element's computed alignment is identical to before.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** exported sections must set their own text alignment, not rely on what the host page passes down.
- **Review notes:** existing builds need the rule or a fresh CSS export.

### DEF-043: Host .wrap centering and Bootstrap list padding beat base rules

- **Date:** 2026-10-14
- **Area:** CSS
- **Severity:** High
- **Status:** Fixed
- **Symptom:** after DEF-042, the live Sweco services page (OneShop `/our-services`) still had centered card text, and the check list was indented 35px past the title and paragraph.
- **Root cause:** Sweco's global CSS has `.wrap { text-align: center; }` and loads after the page CSS, so it beat the base `.wrap { text-align: left; }` (equal specificity, later wins). OneShop loads Bootstrap, whose `ol, ul { padding-left: 2rem; }` ties the base `ul, ol` reset and wins when it loads later or the reset is missing.
- **Fix:** left alignment moved to `html .wrap` (0,1,1), which beats any single-class host rule in any order. Sections that center a `.wrap` element now use two classes: `.cta-image .cta-image__inner` and `.cta-solid .cta-solid__inner`. The list reset gained `:where(ul, ol)[class]` (0,1,0), which beats Bootstrap's element selector but still loses to section list rules later in the file. Verified in headless Edge across all 1,825 catalog elements: computed alignment and list padding are identical to before, and identical again with Bootstrap's list rule plus a late `.wrap { text-align: center; }` injected.
- **Files:** `styles.css`, `export-data.js`, `CLAUDE.md`
- **Lesson:** base rules that protect layout must win on specificity, not on load order; on OneShop the global CSS and Bootstrap can load after the page CSS.
- **Review notes:** follows DEF-042. A section that centers a `.wrap` element must use a selector stronger than `html .wrap`.

### DEF-044: Image height turned landscape photos portrait

- **Date:** 2026-10-19
- **Area:** Images tab
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** raising Image size > Height on an A1 split made the photo frame taller but not wider, so a landscape photo became a tall portrait crop.
- **Root cause:** the first version only set `min-height` on the frame. In a split, the frame's width is fixed by its grid column, so extra height changes the shape.
- **Fix:** split images now lock their measured `aspect-ratio` and widen the image column on desktop (`grid-template-columns: min(H*R rem, 65%) minmax(0, 1fr)`), so the photo grows in both directions. Background photos still grow the section. Card grids, overlap layouts and logos are turned off with a reason in the panel. Verified in headless Chrome: A1 frame 546x544 at Auto became 640x640 at 40rem, text column narrowed, no errors.
- **Files:** `script.js`, `index.html`, `export-data.js`, `CLAUDE.md`, `architecture.md`, `README.md`, `roadmap.md`
- **Lesson:** a size control must keep the photo's shape; growth in one axis only is a crop change, not a size change.
- **Review notes:** follows the Image size feature in v3.32.

### DEF-045: Clicking a C5 tile selected the background photo

- **Date:** 2026-10-19
- **Area:** Images tab
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** in the Images tab, clicking any C5 category tile selected the section background image, so tile photos could not be changed by clicking.
- **Root cause:** the click hit-test took the first image whose box contained the pointer. The background image comes first in the markup and covers the whole section.
- **Fix:** the hit-test now picks the smallest image under the pointer. Verified in headless Chrome: clicking tiles 1 to 3 selected images 2 to 4; clicking the bare background selected image 1.
- **Files:** `script.js`, `export-data.js`
- **Lesson:** any section with a full-bleed background photo and smaller photos on top needs the most specific hit, not the first.
- **Review notes:** affects every section with a background photo plus other images.

### DEF-046: Arrange could not swap a photo to the other side

- **Date:** 2026-10-19
- **Area:** Arrange
- **Severity:** High
- **Status:** Fixed
- **Symptom:** in splits like H3, H4, F1 and IA2, moving the photo with Arrange changed the markup order but the photo stayed on the same side. The user then used "Select the group around it" and moved the whole grid above the heading instead.
- **Root cause:** those sections pin each child with `grid-column`, `grid-row` or `order` (for side placement and image-first stacking), so DOM order does not decide where they show. In A4, clicking the photo also selected the absolutely positioned image inside its frame, not the frame.
- **Fix:** Arrange records each child's computed placement before the first move and, on desktop only (`min-width: 64.01em`), gives every moved child the placement of the slot it moved into, live and in Export Page CSS. Phones keep the section's own rules, so photos still stack first. Picking skips absolutely positioned pieces (except added pieces). Verified in headless Chrome: A4, H3, H4, F1, F5, A5 and IA2 photos all swap sides, no errors.
- **Files:** `script.js`, `export-data.js`, `CLAUDE.md`, `architecture.md`
- **Lesson:** markup order is not visual order in pinned grids; reorder tools must carry the placement with the element.
- **Review notes:** the first Arrange test used A1, which does not pin, so it missed this.

### DEF-047: Builder took about 90 seconds to load

- **Date:** 2026-10-19
- **Area:** Startup
- **Severity:** High
- **Status:** Fixed
- **Symptom:** the Website Builder sat unresponsive for a long time after opening.
- **Root cause:** `initializeApp` and the ScrollOut starter waited for the window `load` event, which waits for every image. placeholdit.com stopped answering (requests hung until a roughly 90 second network timeout), so startup waited for it. The JavaScript itself took about 0.3 seconds.
- **Fix:** the tool's `initializeApp` and its ScrollOut starter now run on `DOMContentLoaded`. Exported page scripts still use the workspace `load` pattern. Verified in headless Chrome: builder ready at 628 ms (was about 91 s), ScrollOut active, picks working. Follow-up (user still saw a long load after a hard refresh): the browser fetches images straight from the HTML before any script runs, and those hung requests kept the page loading. `index.html` now has a `Content-Security-Policy` meta that allows images only from `'self'`, `file:`, `data:`, `blob:`, ImageKit, the rwsgateway logo host and the NMG CDN, so placeholdit requests are refused instantly. `localizePlaceholders` (after `initCards`) swaps every placeholdit image for a locally drawn gray canvas image (`localPlaceholder`, cached per size) and keeps the original in `data-ph`; `cleanSection` writes the placeholdit link back, so Copy HTML and Export Page are unchanged. Load event 91 s -> about 5 s, 99 of 117 images local, none broken.
- **Files:** `script.js`, `index.html`, `export-data.js`, `CLAUDE.md`
- **Lesson:** a tool UI must not wait on third-party images to start.
- **Review notes:** placeholder images still show as broken while placeholdit.com is down; that does not block the tool.

### DEF-048: Picking a Motion option showed no animation

- **Date:** 2026-10-19
- **Area:** Motion
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** choosing Slide up, Rise or any other Motion option on a section bar did not visibly replay the animation.
- **Root cause:** `replay` set `data-scroll="out"` and then `"in"` two frames later. The hide step used the normal 0.7 s transition, so the pieces never got hidden before being told to show again; the change was too small to see.
- **Fix:** the hide step now turns the transition off (`transition: none` inline), forces a layout, then after 250 ms (`MOTION_REPLAY_DELAY`) clears the inline transition and sets `"in"`, so the full motion plays from its start state. Verified in headless Chrome: right after choosing Rise the heading is at opacity 0 and 4rem down, then opacity and transform transitions run for 1100 ms. No errors.
- **Files:** `script.js`, `export-data.js`
- **Lesson:** to replay a CSS transition, jump to the start state with transitions off, then turn them back on.
- **Review notes:** if Windows "Animation effects" is off, the browser reports reduced motion and every Motion option shows no animation by design.

### DEF-049: Body text Size control changed almost nothing

- **Date:** 2026-10-19
- **Area:** Type tab, CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** Type > Body text > Size had no visible effect on most sections, while the other Type controls worked.
- **Root cause:** `--body-size` is set on `body`, but 25 section text rules (hero text, about and financing paragraphs, card text, fine print, captions, roles, review quotes, F1 and IF1 lists, IF4 disclosure) had fixed `font-size: <n>rem`, which overrides the inherited size.
- **Fix:** those rules now use `calc(var(--body-size) * <n / 1.0625>)` (or plain `var(--body-size)`), so they keep their size relationships and match the old sizes at desktop width. Titles, eyebrows and subtitles keep their own controls. Verified in headless Chrome at 1600px: defaults within 0.1px of before; setting body size to 1.5rem grew every listed text (for example about text 17.7px to 25px), titles and subtitles unchanged.
- **Files:** `styles.css`, `export-data.js`, `CLAUDE.md`
- **Lesson:** a theme size control only works if section CSS sizes text from the variable instead of fixed rem.
- **Review notes:** `.faq__trigger` and the T5 review quote are display sizes and keep fixed values on purpose.

### DEF-050: Move to dropped the heading in front of the grid, not into the column

- **Date:** 2026-10-19
- **Area:** Arrange (Move to)
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** in A1, Move to on the title or eyebrow, then clicking the empty space above the list in the right column, put the piece above the whole photo and text grid instead of inside the column.
- **Root cause:** empty space in a split belongs to the grid itself, so the drop target was the grid and the piece was inserted in front of it. The first test clicked on pieces (paragraph, list item), never on empty space.
- **Fix:** `dropAt` follows the pointer when the click lands on a box (grid, column, section): it steps into the single column under the pointer, then inserts before the first piece whose middle is below the pointer, or at the end of that column (`{uid, into}` records, applied with `append`). Clicks on pieces still drop in front of them. Verified in headless Chrome: clicks on the grid's blank space above the right column put the title, then the eyebrow, at the top of the column; both kept after reload; no errors.
- **Files:** `script.js`, `export-data.js`, `README.md`, `runbook.md`, `architecture.md`, `CLAUDE.md`
- **Lesson:** test drop targets the way people click: on empty space where the piece should go, not only on other pieces.
- **Review notes:** follows the Move to feature added the same day.

### DEF-051: Added cards looked messy after removing their photos

- **Date:** 2026-10-20
- **Area:** Arrange (Add), ADDED PIECES CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** in B6, a Row of cards added from Arrange showed a large empty white block at the top of each card after the photos were removed with Style, and the cards were squeezed narrow under the heading.
- **Root cause:** Remove this piece hides the `<img>` only; `.add-cards__media-wrap` kept its 4:3 `aspect-ratio`, and in exports the img is deleted but the empty wrap stays. The row was inserted after the selected text, which sat inside the heading group (`.cta-parallax__head`, max-width 46rem).
- **Fix:** `.add-cards__media-wrap:not(:has(img:not([data-style-hidden])))` collapses a frame with no visible photo, in the tool and in exports (the Style tab still shows it so the photo can be put back). Adding a Row of cards from inside a heading group (`.section-head` or `[class*="__head"]`) now inserts it after the group. Verified in headless Chrome on B6: cards full width (1108 of 1108px), hidden photo frame 0px tall, collapse rule in exported CSS, no tool selectors exported.
- **Files:** `styles.css`, `script.js`, `export-data.js`
- **Lesson:** a removable photo needs its frame to collapse with it; inserted rows should not inherit a narrow heading column.
- **Review notes:** rows added before this fix stay inside the heading group; move them out with Arrange, Select the group around it, Move to.

### DEF-052: B6 added cards still squeezed into four narrow columns

- **Date:** 2026-10-20
- **Area:** B6 CTA Banner: Parallax CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** a Row of cards added to B6 before DEF-051 still sat inside `.cta-parallax__head`, so four cards shared 46rem and the text wrapped one word per line.
- **Root cause:** `max-width: 46rem` sat on the head group itself, capping every child, including added rows.
- **Fix:** the head is full width; the 46rem cap moved to its children. `.cta-parallax .add-cards` drops the cap, centers its text and adds 1.5rem above the row. No-photo cards keep the larger DEF-051 padding; photo cards keep the tighter padding.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** cap the width of the text pieces, not the group that may receive added rows.
- **Review notes:** follows DEF-051.

### DEF-053: Row of cards removed from Arrange

- **Date:** 2026-10-20
- **Area:** Arrange (Add), ADDED PIECES CSS
- **Severity:** Low
- **Status:** Fixed (removed by request)
- **Symptom:** the added Row of cards never matched the look the user wanted in B6.
- **Fix:** removed the `cards` Add type, its `CARD_LISTS` entry, the `heading group` insert branch, the `<template data-add="cards">`, all `.add-cards` CSS and the DEF-052 B6 rule. Saved rows are dropped on load because `readAdded` only keeps known types. The B6 head width change from DEF-052 stays (harmless).
- **Files:** `script.js`, `index.html`, `styles.css`, `export-data.js`, docs
- **Lesson:** remove a piece type fully: type list, template, CSS, card list entry and spec docs.
- **Review notes:** supersedes DEF-051 and DEF-052 for added cards.

### DEF-054: B6 parallax too weak to notice

- **Date:** 2026-10-21
- **Area:** `initParallax`, `CTA BANNER: PARALLAX` CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** B6 is labeled parallax but the photo looked static while scrolling.
- **Cause:** the shift was `(progress - 0.5) * height * 0.3`, clamped to a fixed 15% bleed. Measured: about 150px of photo movement over 1,500px of scroll, so the photo moved at about 90% of page speed.
- **Fix:** shift is now the section center's distance from the viewport center times speed (default 0.4). `measure` sets `--parallax-bleed` to `(viewport + section height) / 2 * speed`, and the layer uses `inset: calc(var(--parallax-bleed, 0px) * -1) 0`, so the photo always covers the section (0 bleed with reduced motion or no JS). ResizeObserver remeasures when the section height changes. `cleanSection` strips `--parallax-bleed`.
- **Files:** `script.js`, `styles.css`, `export-data.js`, `architecture.md`, `roadmap.md`
- **Lesson:** measure motion effects against scroll distance, not just check that a value changes.

### DEF-055: Subtitle size skipped heroes and banners

- **Date:** 2026-10-27
- **Area:** Type theme controls, section CSS
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** Type > Body text > Subtitle size changed the text under section titles (about, C2) but not hero, CTA banner or financing intro text.
- **Cause:** only `.section-head__lede` read `--lede-size`. Hero and banner intro paragraphs used their own classes sized from `--body-size` (some times 1.04 or 1.06), or inherited it.
- **Fix:** every intro paragraph that sits right under a section or hero title now uses `font-size: var(--lede-size)`: `.hero-overlay__text`, `.hero-gradient__text`, `.hero-split__text`, `.hero-card__text`, `.page-hero__text`, `.cta-solid__text`, `.cta-image__text`, `.cta-split__text`, `.cta-parallax__text`, `.page-cta__text`, `.fin-band__text`, `.fin-overlap__text`. Body copy (`.about-overlap__text`, `.text-block__text`), card text and per-provider taglines (`.fin-rows__text`) stay on `--body-size`.
- **Files:** `styles.css`, `export-data.js`, `CLAUDE.md`, `README.md`
- **Lesson:** a theme size control must reach every element of its role, not one shared class. New intro paragraphs under a title use `--lede-size`.

### DEF-056: A4 years badge text not centered

- **Date:** 2026-10-27
- **Area:** CSS, `ABOUT: VALUES` block
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** the "30+ / Years serving the area" badge on A4 sat flush left, then (after centering) still looked off center: the box was cut off on its outer edges.
- **Cause:** `.about-values__badge` had no alignment, so `html .wrap { text-align: left }` (DEF-043) won. Also, the badge hangs 1.5rem outside `.about-values__media-wrap` on purpose, and `[class*="__media-wrap"] { overflow: hidden }` (DEF-041) clipped those 1.5rem off its left and bottom, so the centered text sat off center in what was left.
- **Fix:** `.about-values__media-wrap` gets `overflow: visible` (only A4 has a child outside its media wrap; checked all sections in headless Edge). `.about-values__badge` gets `justify-items: center` and `align-content: center`; a two-class rule `.about-values .about-values__badge` sets `text-align: center` (beats `html .wrap`). Label `line-height: 1.35`.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** badges and stat boxes need their own alignment. A piece that overlaps its image frame must opt out of the base media-wrap clip.

### DEF-057: Removed pieces came back missing after Clear Picks

- **Date:** 2026-10-28
- **Area:** JS, Clear Picks (`initBuilder` `runAction`)
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** a deleted eyebrow or button stayed deleted on the next homepage, even after Clear Picks plus the Design, Images and Arrange resets.
- **Cause:** removals live in `section-finder-style-v2` (`hidden: true`), keyed by item id. Clear Picks only emptied the pick list, and none of the panel resets clear Style records. The same was true of text, links, icons, cards, added pieces, motion, align and width.
- **Fix:** new `clearSectionEdits(ids)` drops every per-section record for the cleared items from the text, links, icons, images, cards, arrange, added, moves, motion, align, width and style keys (style by the `itemId:` prefix), and resets IF1 providers. Clear Picks calls it, then reloads in place with a status note. All writes go through `storeItem`, so one Undo brings picks and edits back. Tested in headless Edge: the cleared item's records went, another item's stayed.
- **Files:** `script.js`, `export-data.js`, `README.md`
- **Lesson:** a "clear" action must clear everything keyed to what it clears, not just the list.

### DEF-058: Toolbar and section bars broke at 1440 and on phones

- **Date:** 2026-10-28
- **Area:** CSS, catalog chrome (toolbar, item bars, inspector drawer)
- **Severity:** High
- **Status:** Fixed
- **Symptom:** at a 1440px window the toolbar buttons stacked in one tall column and the section bar's name wrapped to five lines while Copy HTML spilled under the right panel. At 425px and 320px the section bar tools pushed the page wider than the screen (black strip on the right), and the bottom drawer covered half the screen.
- **Cause:** the chrome responded to the window width, but the center column is the window minus both side panels (about 51rem at 1440). Adding the Project dropdown as a fourth toolbar column left the buttons no room. The item bar tools were one unwrapping row of fixed-width controls.
- **Fix:** `.builder__main` is a size container (`builder-main`), and the toolbar and item bars use `@container` queries on it. Toolbar: Project, status and Undo on row 1, buttons on their own full-width row (`auto-fit, minmax(6.5rem, 1fr)`); at 44rem and under the Project row spans the width and Export Page gets its own row. Item bar: name and tools stack at 72rem and under; at 46rem and under the tools become an `auto-fill` grid of 9rem cells. The up and down arrows are wrapped in `.catalog-item__moves` (index.html, all 61 bars) so they stay together. The Motion select is capped at 12rem. At 64em and under the drawer starts minimized to a **Show panel** toggle plus the tabs (`is-drawer-min`); tapping a tab opens it. Checked in headless Edge at 1440, 1024, 425 and 320: no horizontal overflow, controls inside the screen.
- **Files:** `styles.css`, `index.html`, `script.js`, `export-data.js`
- **Lesson:** tool chrome inside the center column must respond to that column's width (container queries), not the window.

### DEF-059: C6 card panel took the Alternate sections color

- **Date:** 2026-10-30
- **Area:** CSS, 5. CATEGORIES: TABS
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** changing Design > Colors > Alternate sections recolored the C6 text panel beside the photo, so the card no longer read as a white card.
- **Cause:** `.cat-tabs__body` used `background-color: var(--surface)`, a section color, instead of the card color.
- **Fix:** `.cat-tabs__body` now uses `var(--card-bg)` with a `1px solid var(--line)` border so the white card stays defined on a white section. It was already in the light scope, so text colors are unchanged. Style tab changes still override it.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** cards and panels use `--card-bg`; only whole sections use `--surface`.

### DEF-060: Services list title ignored Style tab color on active row

- **Date:** 2026-11-02
- **Area:** CSS, services list (hover rows)
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** a title set to white in the Style tab still turned blue when its row was active (hovered or focused).
- **Cause:** `.services-list__item.is-active .services-list__title` (0,3,0) beat the Style tab selector (0,2,0 in the tool, `.block .name` in exports).
- **Fix:** the active rule is now `:where(.services-list__item.is-active) .services-list__title` (0,1,0). It still beats the base rule by order, and Style tab colors win.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** state rules that only recolor text wrap the state part in `:where()` so Style tab overrides still apply.

### DEF-061: S3 photo change landed on the wrong service

- **Date:** 2026-11-03
- **Area:** JS, Images panel, services list (hover rows)
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** picking a new photo for the third S3 row changed the second row's photo.
- **Cause:** the four photos are stacked; a click picks the visible one. Moving the pointer to the photo crossed the second row, whose hover swapped the visible photo first.
- **Fix:** while Images is open, a capture `mouseenter` listener stops row hover, and clicking a row shows and selects its photo. Stacked hits prefer `.is-active`.
- **Files:** `script.js`, `export-data.js`
- **Lesson:** hover-swapped stacks need an explicit picker in Images mode.

### DEF-062: L1 logos uneven and loop gap

- **Date:** 2026-11-03
- **Area:** JS and CSS, 32. BRANDS: LOGO SLIDER
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** Maytag sat higher than the other logos, wordmarks looked huge and blurry or tiny, and with 4 logos a blank space showed before the loop restarted.
- **Cause:** logos were cropped with `fo-auto` to 200x80, which kept the top of Maytag's padded PNG; a full-width box upscaled thin wordmarks; one clone set could not fill 6 on-screen slots.
- **Fix:** logo URLs use `t-true,c-at_max` (trim, fit); logos sit in a 10rem by 3rem `object-fit: contain` box; `initBrandSlider` adds `ceil(6 / count)` clone sets.
- **Files:** `script.js`, `styles.css`, `index.html`, `export-data.js`
- **Lesson:** logos are trimmed and fitted, never cropped.

### DEF-063: Button border and hover colors had no effect in exports

- **Date:** 2026-11-03
- **Area:** Build, `export-data.js`
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** new Buttons tab border and hover colors did not show up.
- **Cause:** `build-export.ps1` was not run after the `styles.css` change, so `export-data.js` still held the old button CSS.
- **Fix:** rebuilt `export-data.js`. Live tool checked in headless Chrome with saved values.
- **Files:** `export-data.js`
- **Lesson:** run `build-export.ps1` after every `styles.css` or `script.js` change, as `CLAUDE.md` says.

### DEF-064: Restore button wrapped to its own toolbar row

- **Date:** 2026-11-03
- **Area:** CSS, toolbar
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** the restore-from-backup icon sat alone on a second line under Project, and the Export Page row always took a full row under the toolbar.
- **Cause:** `.builder__projects` had `repeat(3, auto)` icon columns for four icon buttons. The actions row was always `grid-column: 1 / -1`.
- **Fix:** `repeat(4, auto)` in all three `.builder__projects` rules. At `@container builder-main (min-width: 80rem)` the toolbar is one row: Project, status and undo left, the four actions right. Narrower columns keep the stacked layout.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** when adding a button to a grid group, update its column count.

### DEF-065: T5 review slider narrower than other sections

- **Date:** 2026-11-04
- **Area:** CSS, T5
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** the T5 slider card sat in a narrow centered column instead of the normal page container.
- **Cause:** `.reviews-slider__box` had `max-width: 56rem; margin-inline: auto`.
- **Fix:** removed both so the box fills `.wrap` (`--container-max`). The quote keeps its `38rem` measure.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** sections should size from `.wrap`; only cap text measure, not the section box.

### DEF-066: Buttons ignored Dark sections style on a Style tab dark background

- **Date:** 2026-11-05
- **Area:** JS, Style tab
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** H3 given a dark red background in the Style tab kept the Primary (Light sections) button. The Design tab Dark sections button settings had no effect.
- **Cause:** a Style tab background switched text variables to light or dark, but not button variables. Only `.btn--light` (CTA banners) read `--btn-light-*`.
- **Fix:** `buttonSwap()` in `styleDeclarations()`. Dark background: `--btn-*` point at `--btn-light-*`. Light background: `--btn-light-*` point at `--btn-*`. Exports get the same lines.
- **Files:** `script.js`, `export-data.js`
- **Lesson:** anything that auto-switches for a background must switch buttons too, not only text.

### DEF-067: Color picker drag was slow

- **Date:** 2026-11-13
- **Area:** JS, Design tab colors
- **Severity:** Medium
- **Status:** Fixed
- **Symptom:** dragging the dot in a color picker (Primary, Secondary, any color) lagged badly.
- **Cause:** every `input` event ran `setValue`: save to storage (plus an undo step), refresh all controls with `computedHex` reflows, and rebuild the contrast boxes.
- **Fix:** swatch `input` goes through `previewColor`: sets only that CSS variable and its hex box once per frame. `commitColor` runs `setValue` once on `change` (picker closed) or 300ms after the drag pauses (`COLOR_COMMIT_DELAY`).
- **Files:** `script.js`, `export-data.js`
- **Lesson:** live controls that fire `input` many times a second should preview cheaply and save once.

### DEF-068: Images tab put a photo on the wrong image

- **Date:** 2026-11-17
- **Area:** JS, Images tab (section-finder-2)
- **Severity:** High
- **Status:** Fixed
- **Symptom:** clicking a category card (C1) photo and picking a photo left the card on its placeholder; the photo went to a different image picked earlier.
- **Cause:** the click hit-test compared `clientX/Y` with `getBoundingClientRect()` only. When it found nothing, the old slot stayed selected, so Browse photos changed that one.
- **Fix:** hit-test uses `document.elementsFromPoint` first, then the nearest box around the click that holds exactly one image, then the old rect test. A click with no photo clears the selection and shows "Add a background photo to this section" (`[data-image-nophoto]`), which adds the `bg` piece and reselects its image after the reload (`section-finder-image-resume`).
- **Files:** `script.js`, `index.html`, `styles.css`, `export-data.js`
- **Lesson:** a click that selects nothing must clear the old selection, or the next action lands on the wrong element.
### DEF-069: Background photo spilled out of a blank section

- **Date:** 2026-11-18
- **Area:** CSS, added pieces (section-finder-2)
- **Severity:** High
- **Status:** Fixed
- **Symptom:** after adding a background photo to a blank section and scrolling, the photo ran far below its section, past the end of the page, and the side panels stopped where the section ended.
- **Cause:** nothing stopped the photo layer from outgrowing its section. A size set on the photo or its box (Size, Images height) pushed it out, and the page grew around it. Exact setting not confirmed.
- **Fix:** `.has-add-bg` gets `overflow: clip` (`ADDED PIECES`, exported too), so a background photo can never draw outside its section.
- **Files:** `styles.css`, `export-data.js`
- **Lesson:** a layer meant to sit behind a box should be clipped by that box, not trusted to keep its size.

### DEF-070: Offsets had no way to show or set auto

- **Date:** 2026-11-18
- **Area:** JS, Style tab Position offsets (section-finder-2)
- **Severity:** Low
- **Status:** Fixed
- **Symptom:** with Position set to relative, empty offsets showed "0px", so there was no sign that unset means auto and no quick way back to auto.
- **Cause:** offset inputs used the computed value as placeholder, and browsers report `auto` offsets on relative pieces as `0px`.
- **Fix:** empty offsets show "auto" (or the inherited value), with a hint and an "All auto" button that clears all four sides.
- **Files:** `script.js`, `styles.css`, `export-data.js`
- **Lesson:** a placeholder should show the declared default, not the browser's resolved number.

### DEF-071: C6 category tabs did not switch in edit modes

- **Date:** 2026-12-11
- **Area:** JS (Edit Text, Arrange, Images and Style click handlers)
- **Severity:** High
- **Status:** Fixed
- **Symptom:** clicking a C6 tab while editing text, arranging, or picking an image or style piece did nothing, so only the first category could be edited.
- **Cause:** each mode's capture-phase click handler on the builder called `preventDefault` and `stopPropagation` for every click inside a section, so the tab list's click listener never ran.
- **Fix:** new `CAT_TAB` selector (`[data-tabs-list] [role='tab']`); all four handlers let clicks on it through.
- **Files:** `script.js`, `export-data.js`
- **Lesson:** a mode that swallows section clicks must exempt in-section navigation controls (tabs, sliders), like S3 rows in the image picker.
