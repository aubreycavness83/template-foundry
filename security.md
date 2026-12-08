# Template Foundry: Security

Security concerns, how each is handled, and what is still open. Review when touching storage, clipboard, external scripts, file loading or HTML injection. (Folder and storage keys: `section-finder`.)

## Threat model

- Single-user design tool. Opened from disk (`file://`) or from GitHub Pages (`aubreycavness83.github.io`, static files only).
- Everything in the repo is public on Pages, including `images/` and `reference/imagekit-urls.json`. Commit only photos that are cleared to be public.
- On Pages, storage is shared by every page on the `aubreycavness83.github.io` origin (all of that account's Pages repos). Same accepted risk as SEC-09.
- No server, no login, no forms, no data sent anywhere.
- No secrets, API keys or client data in the tool.
- Main risks: third-party scripts, unsafe HTML injection, tampered local storage or build files, and unsafe markup copied into client sites.

Storage keys (all `localStorage` unless noted): `section-finder-picks`, `section-finder-page-picks`, `section-finder-theme`, `section-finder-preset`, `section-finder-text-v2`, `section-finder-project`, `section-finder-images-v2`, `section-finder-style-v2`, `section-finder-cards`, `section-finder-providers`, `section-finder-links`, `section-finder-motion`, `section-finder-arrange`, `section-finder-moves`, `section-finder-added`, `section-finder-align`, `section-finder-width`, `section-finder-edge`, `section-finder-measure`, `section-finder-icons`, `section-finder-projects`, and `section-finder-view`, `section-finder-arrange-resume`, `section-finder-history` and `section-finder-undo-note` (all `sessionStorage`). Every write goes through `storeItem`.

## Summary

| ID | Concern | Status |
| --- | --- | --- |
| SEC-01 | HTML injection through `innerHTML` | Mitigated |
| SEC-02 | Untrusted values from `localStorage` | Mitigated |
| SEC-03 | Hex color input | Mitigated |
| SEC-04 | Third-party script (ScrollOut from unpkg) | Mitigated |
| SEC-05 | Dynamic Google Fonts loading | Mitigated |
| SEC-06 | Clipboard access | Mitigated |
| SEC-07 | Copied markup carries tool state | Mitigated |
| SEC-08 | NMG placeholder script rewrites `body.innerHTML` | Mitigated |
| SEC-09 | Shared `file://` storage | Accepted |
| SEC-10 | Third-party requests and privacy | Accepted |
| SEC-11 | Editable section text (Edit Text) | Mitigated |
| SEC-12 | Export Page output used on client sites | Mitigated |
| SEC-13 | ImageKit private key and image links | Mitigated |
| SEC-14 | Style tab values written into CSS | Mitigated |
| SEC-15 | Saved card orders | Mitigated |
| SEC-16 | Backup files loaded with Restore | Mitigated |
| SEC-21 | Saved projects | Mitigated |
| SEC-17 | Edited link targets (Edit link) | Mitigated |
| SEC-18 | Image hosts the tool page loads from | Mitigated |
| SEC-22 | Writing export files into a folder | Mitigated |

## Details

### SEC-01: HTML injection through innerHTML

- **Risk:** `initTheme` builds theme panels with `panel.innerHTML`. Any user or stored value placed there could run script.
- **Fix:** markup is built only from constants in `script.js` (`THEME_CONTROLS`, `FONTS`, `PANEL_TITLES`, `THEME_PRESETS`). Values are applied afterward by setting `field.value`, never by string interpolation. Contrast boxes, card tools, drag handles, slot and piece lists are built with `createElement` and `textContent`.
- **Rule:** never put user input, stored values or pasted text into a template that feeds `innerHTML`. Use `textContent`, `value` or `createElement`.

### SEC-02: Untrusted values from localStorage

- **Risk:** stored JSON can be corrupted or edited by hand or by another local page.
- **Fix:**
  - `readPicks`, `readTheme` and the other `read*` helpers wrap `JSON.parse` in try/catch and return safe defaults.
  - `readPicks` checks for an array. `initBuilder` drops ids that do not match a real item or that belong to the other list (homepage or interior page).
  - `readPreset` accepts only a key of `THEME_PRESETS`.
  - `readTheme` checks for a plain object, keeps only keys in `THEME_CONTROLS`, and validates each value with `isValidThemeValue` (hex pattern, number in range, option in list, font in `FONTS`, typed sizes through `isSizeValue`: only numbers, size units, `clamp`, `min`, `max`, `calc` and math, plus `CSS.supports`). Fixed 2026-10-07 (DEF-010).
  - Move to records (`section-finder-moves`, `readMoves`): `{ itemId: [{ uid, before }] }`, word-character uids, up to 100 per item. Applied only when both elements exist in that section and the target is not inside the piece; they only move existing elements.
  - Added pieces (`section-finder-added`, `readAdded`): arrays of `{ id: 1-999, type: one of ADD_TYPES, after: uid, into: true (optional) }`, up to 200 per item. Markup comes only from static `<template data-add>` elements in `index.html`, cloned by type; no stored text reaches the DOM.
  - Blank sections (`section-finder-custom`, `readCustom`): ids match `my-N`, scope is `home` or `page`, names up to 80 characters set with `textContent`. Markup is the static `template[data-custom-section]`, or for copies of a saved section a clone of a static catalog item (`base` must match `BASE_ID_PATTERN` and be an original item, `group` must match `GROUP_PATTERN` and a real panel).
  - Navigator open rows (`section-finder-nav-open`, sessionStorage): an array of up to 200 strings matching `NAV_OPEN_PATTERN` (`itemId|uid`), read once then removed. Only compared against row keys; never written to the DOM.
  - Saved sections (`section-finder-saved`, `parseSaved`): up to 40 records, ids `saved-N`, names up to 80 characters (`textContent` only), `group` and `base` checked as above, `data` keeps only per-section storage keys and is merged into them, where each key's own reader validates it. Each record is capped at 400,000 characters. The key is shared by every project on purpose, so it is not in `buildKeys()`; it is written straight to storage (no undo step). Save all writes it as `saved` in the backup file; Restore merges it through `parseSaved` and skips duplicates.
  - Pages (`section-finder-pages`, `readPages`): ids `pN`, names up to 80 characters (`textContent` only), slugs `^[a-z0-9]+(-[a-z0-9]+)*$`, picks are item id strings. Stored `data` is only merged back into the per-section keys, whose own readers validate it.
  - All CSS (`css` on Style records and `section-finder-style-global`, `cleanCss`): keys are `<size>|<state>` from fixed lists; properties match `^-{0,2}[a-z][a-z0-9-]{0,40}$`; values are up to 300 characters with no `; { } < > \ " backtick`, and no `javascript:`, `expression(`, `@import`, or `url(` other than `https:` or a local `images/` path. Written only into `<style>` text, never into HTML.
  - Align choices (`section-finder-align`) keep only `left`, `center` or `right` for ids that match a real item; the value only sets a `data-align` attribute.
  - Width choices (`section-finder-width`) keep only `wide` or `full` for ids that match a real item; the value only sets a `data-width` attribute.
  - Edge and text width choices (`section-finder-edge`, `section-finder-measure`) keep only values from `EDGES` and `MEASURES` for ids that match a real item; the value only sets a `data-edge` or `data-measure` attribute.
  - Arrange orders (`section-finder-arrange`, `readArrange`) must be `{ itemId: { parentUid: [childUid, ...] } }` with word-character ids, 2 to 200 unique uids per list. An order is applied only when its uids match the parent's current movable children exactly; it only moves existing elements, nothing is written into the DOM.
  - The IF1 provider list (`section-finder-providers`) must be an array; only ids that match a `data-provider` row are kept. Ids only toggle `hidden` on existing rows; nothing is written into the DOM.
  - Theme values reach the page only through `style.setProperty`, which cannot run script.
- **Result:** a tampered value like `"red;}body{"` is dropped and never reaches the page, Copy theme CSS only or the build spec. Verified in headless Edge.

### SEC-03: Hex color input

- **Risk:** free-text field feeding a CSS variable.
- **Fix:** accepted only if it matches `/^#[0-9a-f]{6}$/i`, then lowercased. Anything else is ignored.

### SEC-04: Third-party script (ScrollOut)

- **Risk:** the unversioned unpkg URL had no Subresource Integrity (SRI) hash. A compromised or changed package would run with full page access.
- **Fix (2026-10-07):** pinned to `scroll-out@2.2.12` with `integrity="sha384-B9a/4wKgkNjpuhUdy149/KMsXonFsC1ZQqAXAGM6ucFDs7KpJExUtw/OzYmj9buW"` and `crossorigin="anonymous"`. If the file changes, the browser refuses to run it.
- **Upgrading:** change the version, recompute the hash (`openssl dgst -sha384 -binary file.js | openssl base64 -A`), update both.
- **Still open elsewhere:** `aubrey-work/reference/templates/new-project-template.html` uses the unpinned URL, so client builds copy it.
- **Note:** on NMG OneShop, ScrollOut loads globally through the platform, so client builds should not include this tag at all.

### SEC-05: Dynamic Google Fonts loading

- **Risk:** building a stylesheet URL from user input.
- **Fix:** `loadFont` only loads names found in `FONTS`. Unknown names return early. Each font loads once (checked by element id).

### SEC-06: Clipboard access

- **Risk:** reading the clipboard, or writing without a user action.
- **Fix:** the tool only writes, and only from a button click. It never reads the clipboard.
- **Fallback:** on `file://` where `navigator.clipboard` can fail, it uses a hidden read-only `textarea` and `document.execCommand("copy")`, then removes it.
- **Note:** `execCommand` is deprecated. Replace when browsers drop it.

### SEC-07: Copied markup carries tool state

- **Risk:** Copy HTML could carry live DOM state (ScrollOut inline styles, open accordions) into client sites.
- **Fix:** `cleanSection` (used by Copy HTML and Export Page) copies a clone and:
  - resets `data-scroll` to empty and removes inline `style` on those elements;
  - sets `aria-expanded="false"` and hides FAQ answers;
  - removes `data-edit`, `contenteditable`, `spellcheck` and Edit Text wrapper spans;
  - removes `data-slot`, `data-style-key`, `data-uid`, `data-card`, card + and − tools, the inline `--cols`, the S4 line's inline style and `is-active`;
  - removes selection classes (`is-style-selected`, `is-style-box`, `is-image-selected`).
  The item bar (drag handle, checkbox, move, copy and reset buttons) is never copied.

### SEC-08: NMG placeholder script rewrites body.innerHTML

- **Risk:** the placeholder script in `index.html` replaces `document.body.innerHTML` when it finds `[nmg.cdn]` or `[nmg.org_slug]`. That re-parses the whole page and drops every event listener. On OneShop this pattern already broke a client site (Johnson Appliance).
- **Fix (2026-10-07):** replaced with the in-place version used on Johnson Appliance. A `TreeWalker` updates only text nodes and attributes that contain a token, then `<style>` text. No nodes are rebuilt, so listeners survive.
- **Still open elsewhere:** `aubrey-work/reference/templates/new-project-template.html` still uses the `body.innerHTML` rewrite.

### SEC-09: Shared file:// storage

- **Risk:** some browsers give all `file://` pages one storage area. Another local HTML file could read or overwrite any `section-finder-*` key (both pick lists, theme, preset, text, images, style, cards, project).
- **Decision:** accepted. Data is not sensitive. Corrupt data is handled by SEC-02.
- `section-finder-guide-seen` (Start here guide shown) is a per-browser convenience, not build data. It is written directly in try/catch, not through `storeItem`, so it never becomes an undo step or goes into backups. Only the exact value `"1"` counts; anything else shows the guide again.

### SEC-10: Third-party requests and privacy

- **Risk:** Google Fonts, unpkg and placeholdit.com receive the user's IP and user agent.
- **Decision:** accepted for a local design tool. Real builds use project assets.

### SEC-11: Editable section text

- **Risk:** Edit Text lets the user type into the page and saves it. Pasted rich content, or tampered saved text, could carry HTML or script into the page and into copied HTML that ends up on client sites.
- **Fix (2026-10-07):**
  - Editable elements hold only text (no child elements). Text beside icons is wrapped in its own span first.
  - Editing uses `contenteditable="plaintext-only"`, so the browser never creates elements while typing.
  - Paste is intercepted and inserted as plain text with whitespace collapsed.
  - Saved text is applied with `textContent`, never `innerHTML`.
  - Saved entries must be plain objects with string `from` and `to`, `to` at most 1,000 characters, and `from` must match the element's original text. Anything else is dropped.
  - Edit mode blocks clicks on section links and buttons, so editing never navigates away.
  - Copy HTML strips `contenteditable`, `spellcheck`, `data-edit` and the wrapper spans.
- **Note:** spec lines wrap text in double quotes without escaping. A typed `"` only affects how the spec reads, not the page.

### SEC-12: Export Page output used on client sites

- **Risk:** exported files go straight onto client sites. Anything unsafe in them ships to production.
- **Fix (2026-10-07):**
  - Section markup comes from `cleanSection` clones serialized with `outerHTML`, so edited text is escaped (`<Around>` exports as `&lt;Around&gt;`). Verified in headless Edge.
  - Project name goes through `escapeHtml` before reaching `<title>` or the hidden `h1`.
  - The NMG slug is limited to `a-z`, `0-9` and `-` (60 characters) on input and on read, so it cannot break out of the `ORG_SLUG` string.
  - Theme values come from `exportValues()`, which uses only validated stored values (SEC-02).
  - Font links are built only from names in `FONTS`.
  - ScrollOut is exported pinned with its SRI hash (SEC-04).
  - The generator warns when tool selectors (`builder`, `catalog`, `export`, `theme-`, `layout-`) appear in base CSS, so tool CSS cannot leak into exports.
- **Trust boundary:** `export-data.js` is generated locally from `styles.css` and loaded as a script. Only `tools/build-export.ps1` should write it. The Export dialog reloads the same local file (relative path plus a `?check=` time) to detect a stale tab; no other source is loaded.
- **NMG script self-rewrite:** the tool's NMG TreeWalker now skips text inside `<script>` and `<style>`. Before, it rewrote the `"[nmg.cdn]"` literal inside its own source, which the export would have copied. Logged as DEF-017.

### SEC-13: ImageKit private key and image links

- **Risk:** listing ImageKit folders needs the account **private key**, which can upload, delete and change files. In a page or a committed file it would be exposed. Image links from storage, the library or the paste box could also point somewhere unsafe.
- **Fix (2026-10-07):**
  - The key is read only by `tools/build-images.ps1`, from `IMAGEKIT_PRIVATE_KEY` in the process or Windows user environment. It is never written to disk, logged, or sent anywhere except `api.imagekit.io` over TLS 1.2.
  - `image-library.js` holds only public URLs, names and sizes. Safe to commit.
  - The page never sees the key. It only shows public `ik.imagekit.io` URLs.
  - `cleanImageUrl` accepts only `https:` URLs on `ik.imagekit.io` and drops the query string. Applied to stored picks, library entries and pasted links. `javascript:` and other hosts are rejected (tested).
  - Local photos: `cleanLocalImage` accepts only relative `images/<name>.<jpg|jpeg|png|webp|gif|avif>` paths (letters, digits, `_ . - %`, subfolders allowed) and rejects `..`. `images/../script.js` and `javascript:` were rejected in testing. `build-local-images.ps1` URL-encodes every name and only lists image extensions.
  - Library names and URLs reach the page through `createElement`, `textContent` and attributes, never HTML strings.
  - Stored records are validated on read (URL, alt length, `sizes` pattern) and dropped when their slot no longer exists.
- **User rule:** never paste the key into chat. CLAUDE.md tells Claude never to ask for it.
- **If the key leaks:** regenerate it in ImageKit Developer options and set the new value with the same PowerShell command.
- **`reference/imagekit-urls.json`:** the user's own file export. It holds public URLs, file ids and photo metadata (EXIF, stock credits), no keys. Not loaded by the page. When the planned library is built from it, the same `cleanImageUrl` check and `createElement` rendering apply.

### SEC-14: Style tab values written into CSS

- **Risk:** Style records become CSS text in a `<style>` element and in exported `styles.css`. A tampered value like `red;} body{display:none` would inject rules.
- **Fix (2026-10-07):** `readStyles` keeps only keys matching `itemId:uid` (letters, digits, `-`, `_` and `~`), colors matching `#rrggbb` or one of six fixed swatch strings, angles from a fixed list of three, `hidden` only as `true`, and `fp` only as `tag.class` (letters, digits, `_` and `-`). The custom color input only produces `#rrggbb`. Records for elements that no longer exist are dropped. Class names in exports come from the element's existing class plus `--custom-N`.
- **Update (2026-10-28):** a `size` field (Edit Text size chip) must match `SIZE_PATTERN` (`^\d(\.\d{1,3})?$`) and sit between 0.625 and 5; it is written only as `font-size: <size>rem;`.

### SEC-15: Saved card orders

- **Risk:** card orders from storage decide which nodes are cloned into the page and exports.
- **Fix (2026-10-09):** `readCards` keeps only arrays of ids matching `digits` or `digits~digits`. Each id must match an original card in that list; copies are clones of the catalog's own markup, so no stored text or HTML is ever inserted. Copies get renamed `id`s so ids stay unique.

### SEC-16: Backup files loaded with Restore (was Open Build)

- **Risk:** a build file is user-supplied JSON written into `localStorage`.
- **Fix (2026-10-09):** files over 10 MB, invalid JSON, or files without `app: "section-finder"` and a `data` object are rejected. Only the sixteen known storage keys (all keys above except `section-finder-view`) are written, only as strings up to 4,000,000 characters each; a known key missing from the file is cleared, and other keys are ignored. Nothing goes into the DOM directly: after the reload every value passes through the same `read*` validators as normal storage, so bad records are dropped. The user confirms before anything is replaced.

### SEC-17: Edited link targets

- **Risk:** a typed or stored URL becomes an `href` on the tool page and in exported client pages. A `javascript:` or `data:` link would run code when clicked.
- **Fix (2026-10-15):** `isSafeHref` allows only scheme-less values (paths, `#anchors`, `?query`, NMG placeholders) or `http`, `https`, `tel` and `mailto`, up to 500 characters, with no whitespace, quotes, angle brackets, backticks or backslashes. It runs on Save Link and on every stored record read from `section-finder-links` (`isValidLink`). Values are set with `setAttribute`, never `innerHTML`. New tab links always get `rel="noopener"`.

### SEC-18: Image hosts the tool page loads from

- **Risk:** images load from third-party hosts; a hung or hostile host can stall the page (DEF-047) or track opens.
- **Fix (2026-10-19):** a `Content-Security-Policy` meta in `index.html` limits `img-src` to `'self'`, `file:`, `data:`, `blob:`, `https://ik.imagekit.io`, the rwsgateway demo logo host and `https://cdn.nmg-platform.com`. Only images are restricted. placeholdit is excluded; the tool draws placeholders locally on a canvas and exports keep the placeholdit links. A new image host must be added to the policy.

### SEC-19: Edited icon names

- **Risk:** a typed or stored icon name becomes text in the tool page and in exported client pages.
- **Fix (2026-10-22):** names must match `ICON_PATTERN` (`^[a-z0-9_]{1,60}$`) on Save Icon and on every record read from `section-finder-icons`; a record also needs its `from` to equal the icon's markup text. Names are written with `textContent`, never `innerHTML`. The pasted Google snippet is parsed with a regular expression, not as HTML. The Browse Google Icons link is a fixed URL with `rel="noopener"`.

### SEC-20: Undo history

- **Risk:** undo writes stored strings straight back to localStorage, so a tampered history could plant bad values.
- **Fix (2026-10-22):** `readHistory` keeps only steps whose keys are in `buildKeys()` and whose before and after values are strings or null. Restored values go through the same `read*` validation as every load, because each step reloads the page. History lives in `sessionStorage` (this tab only) and Restore clears it.

### SEC-21: Saved projects

- **Risk:** `section-finder-projects` holds copies of whole builds that are written back into the build keys on a switch, and project names shown in the toolbar.
- **Fix (2026-10-28):** `readProjects` keeps at most 20 entries with an id matching `PROJECT_ID_PATTERN` (`^p[a-z0-9]{1,20}$`) and a string name (cut to 80 characters). Copied data keeps only keys in `buildKeys()` with string values up to 4,000,000 characters, the same limits as Restore (SEC-16). Values pass through the normal `read*` validators after the reload. Names go into the dropdown with `new Option()`, never `innerHTML`. A switch that fails on a full storage quota restores the previous build and list. Writes bypass `storeItem` on purpose so a switch is not an undo step; undo history is cleared on every switch.

### SEC-22: Writing export files into a folder

- **Risk:** Save to project folder overwrites files on disk. A wrong folder choice could replace hand-edited `index.html`, `styles.css` or `script.js` in another project.
- **Fix (2026-10-29):** the browser folder picker is the only way to grant access; the tool never takes a typed path. Writes go only to the export file names (`HOME_FILES` or the page hero slug), never subfolders. The folder name shows in the dialog before Save, and the first replace of existing files each session asks to confirm with the file and folder names. Write access is re-checked (`queryPermission`, then `requestPermission`) on every save. Folder handles live in IndexedDB (`section-finder-folders`), keyed by builder project id; they are not in the backup file and cannot leave the browser. Save all also writes `website-builder.json` (the project backup, see SEC-16) into the folder.

## Checklist for changes

- [ ] No user or stored value goes into `innerHTML`, `outerHTML` or `insertAdjacentHTML`.
- [ ] New `localStorage` reads use try/catch and validate shape.
- [ ] New storage keys are written through `storeItem`, added to the `initBackup` key list, and listed above (SEC-16).
- [ ] Loaded files are size-limited, parsed in try/catch, and confirmed before replacing data.
- [ ] New external scripts are pinned and have SRI, or are stored locally.
- [ ] New links that open a new tab use `rel="noopener noreferrer"`.
- [ ] No API keys, tokens or client data in the folder. Keys come from environment variables only.
- [ ] Copied output does not include tool-only markup or state.
