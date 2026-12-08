# Template Foundry

A visual builder for homepages and interior pages. Pick sections, set the theme, edit text, colors, cards and photos, then either export finished files or copy a short build spec for Claude.

The folder is `template-foundry/`. Storage keys still use the `section-finder-` prefix. The visible name is **Template Foundry**.

**Goal:** design pages faster, with as little AI time and as few tokens as possible.

**New here?** Read [START-HERE.md](START-HERE.md), or click **Start here** in the tool's sidebar.

## Contents

- [Quick start](#quick-start)
- [Interface](#interface)
- [Section library](#section-library)
- [Interior pages (Pages tab)](#interior-pages-pages-tab)
- [Theme panels](#theme-panels)
- [Style panel](#style-panel)
- [Images (ImageKit)](#images-imagekit)
- [Adding and removing cards](#adding-and-removing-cards)
- [Editing text](#editing-text)
- [Export Page](#export-page)
- [Toolbar actions](#toolbar-actions)
- [Build spec](#build-spec)
- [Saved data](#saved-data)
- [Accessibility](#accessibility)
- [Browser support](#browser-support)
- [Hosting (GitHub Pages)](#hosting-github-pages)
- [Maintenance](#maintenance)
- [Related docs](#related-docs)

## Quick start

1. Open `template-foundry/index.html` in a browser (double-click it), or open the GitHub Pages copy.
2. Homepage: in the **Homepage** tab, click a group to see its sections full size and check the ones you want. Each check adds the section and jumps back to your page. Interior page: use the **Pages** tab instead.
3. Optional: in the right panel's **Design** tab, pick a **Style preset** at the top, then open Brand colors, Backgrounds, Hero title, Headings, Body text, Eyebrows, Buttons, Layout and Other titles (each is a group you open and close).
4. Optional:
   - **Edit Text** (toolbar): type your own headings and copy.
   - **Arrange** (toolbar): click any title, image, text, button or card, then move it earlier or later with the chip arrows (or Alt+Arrow keys). To swap a photo to the other side of its text, click the photo and press an arrow (pinned splits swap on desktop; phones keep the photo first). **Select the group around it** picks the whole heading group or column. **Move to** (four arrows) moves the piece anywhere else in the same section: click it, then click where it should go: a piece (it lands in front of it; a list item means in front of the whole list) or empty space in a column (it lands there, before whatever is below the click, or at the end). **Reset order** puts the section back, including Move to changes. **Add** opens a menu of new pieces to put right after the selected one: Heading, Paragraph, Button, Image, Checklist, Row of cards (3 cards with + and -; one row on desktop (one column per card), 2 per row on tablets, 1 on phones; 3:2 photo, centered or left text following the section; added after the heading group when you start from a heading piece; a card whose photo you remove closes up and gets extra padding so the text has room), or Background photo (goes behind the whole section with the theme overlay; text turns light). Change them with Edit Text, Images and Style like anything else, and **Delete** removes them. **Duplicate** adds a copy right after the piece (an extra paragraph, button, list item, card or a whole column); **Delete** removes it. Both reload the page and keep Arrange on; use **Edit Text** to change the copy's words. The section bar's **Reset Items** (or Reset Cards) button undoes them. Saved, exported, and listed in the build spec. Careful: clicking an empty spot selects the whole grid or column around it, and Delete removes all of it; check the name on the green bar first, and use Reset Items to get it back (it also removes pieces you added).
   - **Style** (toolbar): opens the right panel; color or remove one title, eyebrow, text or background.
   - **+ / -** on cards, FAQ questions and interior lists: add or remove them.
   - **Images** (toolbar): opens the right panel; try ImageKit photos.
5. Click **My Page** (toolbar) any time to see your page with every edit, and order the sections: drag the handle or use the arrows.
6. Either:
   - **Do it yourself:** click **Export Page**, then **Save all** to write the files into a project folder. Done.
   - **Have Claude build or review it:** in Export Page, under **For Claude review**, click **Copy** next to **Build spec** and paste it to Claude, with the client intake form if you have one.
7. **Save all** in Export Page also writes `website-builder.json`, a backup of the whole project, into the project folder.

No install. No server. Works offline except for fonts, icons, ScrollOut and placeholder images.

## Interface

### Sidebar (left)

- Title **Template Foundry**.
- **Tabs:** Sections, Add, Navigator, Pages. Under them, **Editing:** names the page on the canvas.
- **Sections:** every section as a live thumbnail, grouped, with **Add** / **Remove** (or drag onto the page). **My sections** holds blank sections you built (Delete on each). **New blank section** (or the Add tab's Section tile) makes one: an empty section with nothing inside, shown with a dashed outline until you add elements.
- **Save** (on every section bar): saves that section with all its edits (text, photos, styles, added pieces) to your library. Name it and pick the group it shows under (example: About). It appears in that group of the Sections tab as **Saved N**, in every project. Adding it places a copy you can edit without changing the saved one. Delete removes it from the library only. Save all and Restore carry the library.
- **Add:** elements to build with: Section, Container, Div block, Grid, Split, Button row, Heading group, Card, Heading, Paragraph, Text link, Span, List, Checklist, Quote, Button, Image, Icon, Background photo. Click a piece on the page first: a click adds after it, or inside it when it is a box. Or drag an element onto the page.
- **Navigator:** tree of every section and piece. Click to select, drag section rows to reorder. Drag any piece row to move it inside its section: a line above or below a row puts it in front of or after that row, a dashed box (middle of a box row) puts it inside as the last child. Dropping on a section row puts it first in that section. **Wrap in div:** the square button on a piece row (or W on the focused row) wraps that piece in a new Div block where it stands; then drag other rows into the new div. Alt+Up or Alt+Down moves the focused row one step. Clicking a piece on the page selects its row too: the rows above it open and the tree scrolls to it. Delete: the trash button on a row (shows on hover or when selected), or the Delete or Backspace key on the focused row. A section row removes that section from the page. A piece is deleted for good, even when it is the only thing in its box (the spec gets an `Items` line). Pieces inside duplicated cards are removed like the Edit Text trash instead. Removed pieces do not show in the tree. Undo in the toolbar brings a delete back.
- **Pages:** Home plus your interior pages (New page, Rename, Delete). Each interior page keeps its own sections, text, photos and styles and exports as `<page-name>.html`. Page tools: Start here, Auto Layout, Starters.

### Design tab: site and piece styles together

- The right panel has two tabs: **Design** and **Images**. The old Style tab is merged into Design.
- On the Design tab, click any piece on the page to select it (Edit Text and Arrange pause this). The **Selected piece** box at the top names it and holds Desktop / Tablet / Mobile, State and the resets.
- Groups by topic: Brand colors, Layout, Spacing, Size, Position, Typography, Background, Borders, Effects, Buttons, Page hero, Custom CSS. Groups with site settings show **Whole site** first (Layout; Typography holds Hero title, Headings, Body text, Eyebrows, Other titles), then **This piece** for the selected piece. A blue dot marks groups where the piece has styles.
- Quick colors live in their groups: text color chips in Typography, background chips (with automatic light or dark text) in Background, spacing sliders in Spacing.
- **Desktop / Tablet / Mobile** picks the screen size the styles apply to (Desktop is the base). Check the result with **Phone View** or **Live Preview** (the canvas Desktop / Tablet / Mobile buttons were removed).
- **State:** None, Hover, Focus visible, Active.
- Pickers: number plus unit, common values plus Custom, color swatches, and builders for shadow, gradient, transform and transition.
- **Apply to: This one / All section titles** shows when a section title is selected. All section titles changes every section title on the site (not hero or CTA titles).

### Main area (center)

- **Toolbar** (sticky: stays at the top while you scroll, so Edit Text and Export Page are always in reach; scrolls away normally on phone-width windows, 48em and under):
  - **Project** dropdown (see [Projects](#projects)).
  - Pick count for the active list (homepage or interior page).
  - Save note: **Saved** with the time of the last save. Red if the browser blocks storage.
  - Buttons on the right: Export Page, My Page, Live Preview, Phone View, Remove Sections (red; asks before removing). When the center column is narrower than 80rem they move to their own row.
- **Undo and Redo** (arrow buttons left of the toolbar buttons, or Ctrl+Z and Ctrl+Shift+Z / Ctrl+Y outside text fields): step back or forward through any saved change: picks, text, links, icons, Arrange, added pieces, cards, images, styles, design settings. Quick bursts (typing, dragging a slider) count as one step. Up to 50 steps per browser tab; the page reloads in place for each step and the save note says what changed, for example "Undid: text, cards". Restore clears the history.
- **Start here** (sidebar, under the title): opens a six-step guide for new users (project, sections, Design, Edit Text and Images, My Page and Phone View, Export Page and Save all) plus tips on undo, backups and placeholders. It opens by itself on a browser's first visit; closing it sets `section-finder-guide-seen`. Same content as `START-HERE.md`.
- **Auto Layout** (sidebar, above Heroes on the Homepage tab): builds a whole homepage in one click: one random section from each of Heroes, Categories, About, Services, Financing, Why Choose Us, Testimonials, FAQs and CTA Banners, in that order, never two split layouts in a row. Brands and Gallery are left out (add them by hand). Click again for a new mix. It asks before replacing homepage picks you already have, then opens My Page.
- **Starters** (sidebar, above the group tabs on both Homepage and Pages): opens a list of ready layouts. Homepage: Appliance store, Furniture showroom. Interior page: About page, Financing page, Services page. Each row shows its section codes. **Use** replaces the picks on that list (asks first if you have some), clears edits on the old and new sections so nothing carries over, and opens My Page. Undo brings the old picks and edits back. Starters skip sections with the sample phone number.
- **My Page:** shows Your Homepage or Your Page (whichever list is active). The builder opens on it when you have picks.
- **Group panel:** every option in the chosen group, rendered full size.
- **Item bar** above each option: drag handle (in the preview), checkbox, code (example: `H3`), name, move arrows, Copy HTML, and Reset Text or a Reset button for cards (Reset Cards, Reset Questions, Reset People and so on) when that section has changes.

### Right panel

- Always open, laid out like Webflow's style panel. Three tabs: **Design**, **Images**, **Style**.
- **Design:** **Theme** heading with Collapse all, the Style preset, then the groups (all start closed), with compact label and value rows. Below them, **Edit on the page** holds **Edit Text** and **Arrange**. See [Theme panels](#theme-panels).
- **Images** and **Style** turn on click picking for that tool. Edit Text, Arrange, Images and Style are click modes: only one is on at a time. Opening Images or Style turns off Edit Text and Arrange; turning either of those on goes back to Design.
- Below 64em it opens as a drawer along the bottom of the window. The drawer starts minimized (just **Show panel** and the tabs) so the page has room; tap a tab or **Show panel** to open it, **Hide panel** to shrink it again.
- The toolbar and section bars resize to fit the center column, so they work at any window size, from 1440 down to a phone.

### Your Homepage and Your Page

- Each shows only its own picked sections, stacked in page order.
- Up and down arrows change the order. The first item cannot move up; the last cannot move down.
- Or drag the handle at the left of a section bar. While you drag, every section folds down to its bar so the whole order fits on screen. Each folded bar shows a small live thumbnail of its section and its group name (Heroes, About...), so you can tell them apart; drop to reorder and they open again. Escape cancels. The arrows stay as the keyboard way to reorder.
- Unchecking a section here removes it from that list.
- The two lists are separate. The list you last opened (Homepage or Pages tab) is the one the toolbar count, Export Page and Remove Sections use.

## Section library

41 homepage sections in 11 groups. Placeholder content is written for a home goods and appliance retailer.

| Group | Pick rule |
| --- | --- |
| Heroes | One only |
| All others | Many |

| Code | Name |
| --- | --- |
| H1 | Overlay, centered text |
| H2 | Overlay, left aligned with gradient |
| H3 | Split, text left and image right |
| H4 | Split, image left and dark text panel right |
| H5 | Full image with floating text card |
| C1 | Image cards with overlay labels |
| C2 | Image cards with text below |
| C3 | Bento grid, one feature tile |
| C5 | Framed photo tiles on a texture |
| C6 | Tabs, one category per tab |
| A1 | Split with image and stats |
| A2 | Centered story with wide image and pillars |
| A4 | Promises text with image and years badge |
| A5 | Image with overlapping story card |
| S1 | Icon cards: consultation, delivery, installation |
| S2 | Tall image cards |
| S3 | Dark split, photo left and hover service list right |
| S4 | Image with steps and scroll progress line |
| F1 | Split with benefits list and fine print |
| F5 | Image with overlapping financing card |
| F6 | Tabs, one plan per tab |
| W1 | Icon strip |
| W2 | Stats band |
| W3 | Image with numbered reasons |
| W4 | Dark icon card grid |
| T5 | Review slider, one per slide |
| T6 | Six review cards in a grid |
| T7 | Photo with rating badge and stacked reviews |
| T8 | Coverflow slider, center card in front |
| G1 | Mosaic grid |
| G2 | Captioned photo grid |
| G3 | Text with 2x2 photo grid |
| G4 | Edge to edge photo strip |
| Q1 | Centered accordion |
| Q2 | Split, heading and contact card left |
| Q3 | Two column accordion |
| Q4 | Image with accordion |
| L1 | Scrolling brand logo slider |
| B1 | Solid color, no image |
| B2 | Background image with overlay |
| B3 | Split, image and color panel |
| B6 | Parallax image with text on top |

Notes:

- There is no B4 or B5 (removed). New CTAs get new codes so older build specs never match the wrong banner.
- Hero titles are `h2` in the catalog. They become the `h1` in a real build.
- Picking a new hero replaces the old one.
- CTA banners can go between any sections.
- Every section follows workspace rules: semantic HTML, BEM, grid layout, image first on mobile, reduced motion support.

## Interior pages (Pages tab)

Build one interior page at a time: About, Meet the Team, Financing, Services or any other page.

1. Click **Pages** in the sidebar.
2. Pick one **Page Hero**. It is the title banner for every interior page; its title becomes the page `h1`.
3. Pick the sections for this page, then open **Your Page** to order them (drag or arrows).
4. **Export Page** gives `page.html`, `page.css` and `page.js` (rename them to `about.html` and so on). The build spec starts with `Interior page build spec (section-finder)`.
5. Export the page with **Save all** before starting the next page, then uncheck this page's sections and pick the next page's.

The homepage list (Sections tab) and the page list (Pages tab) are separate. Building a page never changes the homepage.

20 sections in 6 groups:

| Code | Group | Option |
| --- | --- | --- |
| PH1 | Page Hero | Gradient banner, centered title (no image) |
| PH2 | Page Hero | Image banner with overlay |
| PH3 | Page Hero | Image with side gradient, left aligned |
| IA1 | About Page | Story split with image, two paragraphs |
| IA2 | About Page | Story split, image right, with highlights below |
| IA3 | About Page | Mission and values |
| IT1 | Meet the Team | Photo grid |
| IT2 | Meet the Team | Bios with photos |
| IF1 | Financing Page | Financing options, pick providers (11 checkboxes) |
| IF2 | Financing Page | Alternating logo and details |
| IF3 | Financing Page | Provider cards |
| IF4 | Financing Page | Color band, headline left, button right |
| IS1 | Services Page | Alternating image and text rows |
| IS2 | Services Page | Alternating rows in cards |
| IS3 | Services Page | Alternating image with overlapping card |
| IG1 | General | Text block |
| IG2 | General | Image and text |
| IG3 | General | Two columns of text |
| IG4 | General | Three feature list |
| IG5 | General | CTA band |

- Page Hero is pick-one, like Heroes.
- Services rows are Design Consultation, Local Delivery and Professional Installation, alternating image left and right.
- Team members, IF2 and IF3 financing providers, service rows, About page highlights and feature items have **+** and **-** like Categories cards.
- Edit Text, Images, Style, theme tabs and presets all work on interior sections.

### Financing providers (IF1)

- IF1 has a checklist of 11 financing options above the section: American First Finance, Acima Leasing, Kafene, Koalafi, Lendmark Financial, OKINUS, Progressive Leasing, Snap Finance, Synchrony Financial, Uown Leasing, Wells Fargo.
- Check an option to add its band to the page; uncheck to remove it. The first check also picks IF1. Bands keep a fixed order and alternate backgrounds.
- Each band carries the provider's own copy, check list and fine print where they have them.
- Logos come from ImageKit for American First Finance, Kafene, Koalafi, Progressive, Snap and Synchrony. The other five (Acima, Lendmark, OKINUS, Uown, Wells Fargo) use placeholders; swap them in the Images panel. `Financing Logos/amica.png` is the Amica Insurance logo, not Acima, so it is not used.
- Export and the build spec include only checked providers (spec line `Providers: ...`).
- Each Apply button opens that provider's own website in a new tab (`rel="noopener noreferrer"`, with a hidden "opens in a new tab" note for screen readers).

Total library: 61 sections (41 homepage, 20 interior).

## Theme panels

Every control sets a CSS variable on the page. Sections update live. The tool's own sidebar and labels never change.

86 controls in 9 groups. Each group has a small **Reset** button next to its name (shown while the group is open).

| Group | Controls |
| --- | --- |
| Brand colors (3) | Primary, Secondary, Accent ("No accent color" uses Secondary) |
| Hero title (5) | Font, Weight, Size. More: Line height, Letter spacing |
| Headings (5) | Font, Weight, Section size. More: Line height, Letter spacing |
| Body text (5) | Font, Weight, Size, Subtitle size. More: Line height |
| Eyebrows (5) | Font (Body or Heading), Weight, Size, Case. More: Letter spacing |
| Buttons (16) | **Light sections / Dark sections** switch: Background, Text, Hover bg, Hover text for each. Shape: Corner radius, Border width. More: Padding. Text (folded): Size, Weight, Case, Letter spacing |
| Layout (5) | Corners: Cards, Images. Borders: Color. Spacing: Section padding, Content width |
| Other titles (39) | One size field per section title (see below) |
| Page hero (PH1) (3) | Start color, End color, Direction. Shows only while the **Pages** tab is selected |

### Panel layout

- Laid out like Webflow's style panel: one compact row per control, label on the left, control on the right.
- Colors: swatch and hex code in one box. Sliders: a number box with its unit (REM, PX, EM, %). Case and Fluid/Fixed: segmented buttons.
- Rarely used rows sit behind **More … options** in each group.
- **Live samples** at the top of Hero title, Headings, Body text, Eyebrows and Buttons, on a light and a dark background. Hover the sample buttons to see hover colors.
- **Theme** heading with **Collapse all**, then **Style preset**, then the groups.

### Linked colors

- A purple chip in a color box shows what it follows, for example **Primary**, **Primary, darker** or **Auto, lighter**. It hides once you set your own value.
- Three brand dots (Primary, Secondary, Accent) sit in every color box except the brand colors. One click links that color; the ringed dot is the current link. In these boxes the chip shows only its link icon; hover it for the text.
- Changing a brand color later updates every color linked to it. A brand dot links at full strength (no lighter or darker shade). Shaded defaults (Hover bg, PH1 End) and saved shades still load.
- Saved as `--primary|20` style values and written as CSS `color-mix()`, for example `--dark-bg: color-mix(in srgb, var(--secondary) 80%, #ffffff)`. Exports keep the link.
- Typing a hex code or using the color picker sets a plain color and drops the link.
- Hover bg and PH1 End color start at Primary −30% and stay linked as you adjust them.

### Color on dark

Dark sections, dark cards, CTA banners, image heroes and page heroes switch text automatically. Text colors are fixed defaults (no Design controls since v3.55); change one piece with the [Style panel](#style-panel).

| Group | Color | Color on dark |
| --- | --- | --- |
| Hero title | Follows Headings | White (photo, gradient, dark split and dark page heroes) |
| Headings | Follows Primary | White |
| Body text | `#3f4046` | Soft white, 85% (`rgba(255, 255, 255, 0.85)`) |
| Eyebrows | Follows Secondary | Auto: Color mixed 50% with white |

- White cards inside any section keep dark text.
- To change any font color or section background, use the [Style panel](#style-panel).

### Hero title

- Font, Weight, Line height and Letter spacing follow Headings until changed, then only hero titles change. Color follows Headings.
- Optional variables (`--hero-title-font`, `--hero-title-weight`, `--hero-title-color`, `--hero-title-on-dark`, `--hero-title-leading`, `--hero-title-tracking`). Hero title CSS uses them with a fallback to the heading value, and the copied theme leaves them out until set.
- A different hero font is added to the exported Google Fonts link.

### Contrast check

- **Brand colors** checks: headings (Primary) and eyebrows (Secondary) on white, white text on dark sections (Primary), and numbers and icons on dark sections (Accent, 3:1). **Buttons** checks light and dark buttons; **Page hero** checks white text on the PH1 colors. Headings and numbers need 3:1, the rest 4.5:1 (WCAG AA).
- The check box only appears in a group when something in it fails. It lists each failing pair on one line: an **Aa** sample, the ratio and what it needs, and a **Fix** button that sets the closest passing color (hover it to see which setting and hex).
- A **red dot** marks every group that holds a failing color, even while closed, and the exact color rows inside it. Click a row's dot to jump to its failing pair. Screen readers hear "contrast issue" after the group name.

### Style presets

The **Style preset** list at the top of the Design tab sets 27 controls at once. Values come from the design vault projects with that label.

| Preset | Look | Fonts | Buttons | Corners | Spacing |
| --- | --- | --- | --- | --- | --- |
| Upscale | Light serif headings, thin lines, lots of whitespace | Playfair Display, Work Sans | Square, 1px border, uppercase, wide spacing | 0 | 1.25x, 80rem wide |
| Professional | Readable serif headings, soft corners | Lora, DM Sans | 0.5rem corners, normal case | 1rem | 1x, 90rem wide |
| Modern | Bold tight sans headings, rounded | Manrope, Inter | Pill, normal case | 1.5rem | 1.1x, 85rem wide |

- Brand colors (Primary, Secondary, Accent), Page, Cards and Dark sections stay as you set them. Presets do set Borders. The light tint behind sections like the FAQs is fixed; change one section with the Style panel.
- Picking a preset replaces every value a preset controls, including ones you changed by hand. Change controls after picking.
- Each group's Reset goes back to the preset's values, not the catalog defaults.
- **None (catalog defaults)** clears the preset values.
- The build spec adds `Preset: Upscale (design vault)` above the font line.

### Fonts

- Headings, Body text and Hero title fonts: 30 Google Fonts.
  - Serif: Fraunces, Playfair Display, Cormorant Garamond, DM Serif Display, Libre Baskerville, Lora, Marcellus, Cinzel, Bodoni Moda, Crimson Text, IBM Plex Serif, Noto Serif, PT Serif.
  - Sans: Figtree, Inter, DM Sans, Montserrat, Poppins, Manrope, Outfit, Raleway, Work Sans, Jost, Lato, Open Sans, Oswald, Barlow Condensed, Bebas Neue, Noto Sans, Roboto.
- Weight menus list only the weights the matching font has. Switching fonts moves a missing weight to the closest one.
- Each size field has a **Fluid / Fixed** switch. Fixed keeps the clamp's largest size as one rem value for every screen. Fluid restores the preset or default clamp.

**Text on Primary:** icon circles, tags and active process numbers pick white or dark text automatically, whichever reads better on Primary. Exports include the chosen value as `--on-primary`.

### Other titles (39)

One size field per section title that hero and section title sizes do not reach: card names, badge and stat numbers, step and reason numbers, list titles, FAQ questions. Labels use the section code, for example **C1 card titles**, **S3 service titles**, **A4 badge number**, **A4 badge label**, **S4 step numbers**.

- Each field works like the other size fields: type a size (`1.875rem`) or a `clamp()`, with **Fluid / Fixed** buttons. It starts at the catalog size.
- **Fixed** keeps the clamp's largest size. **Fluid** on a fixed size builds a clamp from 80% at a 360px screen to the full size at 1440px.
- A1 and A4 labels start at `calc(var(--body-size) * 0.82)`, so they follow Body text > Size until changed.
- Only sections you picked show here. **Show all sections** lists every field.
- Each is a `--ts-*` variable in `:root` holding the size. Section CSS uses `font-size: var(--ts-*)`.
- Groups: Categories, About, Services, Financing, Why choose us, Testimonials, FAQs (one field for Q1 to Q4), Interior pages.

## Style panel

Color or remove any single piece of a section: one title, one eyebrow, one paragraph, a card or the whole section background.

**Section CSS in the fields:** click a piece and each Design field shows the value the section CSS already gives it (for example Display Flex, Gap 1rem on `.cta-parallax__head`). Label colors: blue is set here, orange is inherited from a larger screen or the None state, green is from the section CSS. Hover a green label to see the rule and block, for example `.cta-parallax__head (CTA BANNER: PARALLAX)`. **Undo icon:** every field you set (blue label) shows an undo arrow on its right; click it to clear that value at this size and state, back to the section CSS. The margin and padding box has Margin and Padding undo buttons under it. Tablet, Mobile and the hover, focus and active states show the section values for that size and state.

1. Click the **Style** tab in the sidebar.
2. Click any text or area on the right. The panel shows what you picked, for example `C2 "Shop Our Departments"`.
3. **Text color:** Auto (back to the theme), Primary, Secondary, Accent, White, Light, Dark, or Custom. Accent is hidden when "No accent color" is on in Brand colors. On a card or the whole section, it recolors every title, eyebrow and paragraph inside.
4. **Background:**
   - **Apply to** lists what can take a background: the nearest card or box first, then **Whole section**.
   - Pick None, a swatch, or Custom.
   - Tick **Gradient** to add a second color and a direction (left to right, top to bottom, diagonal).
   - Text on a new background switches to light or dark automatically, whichever reads better. You can still recolor single pieces afterward.
5. **Removing pieces** lives in Edit Text: click any text, button, card or image and a red trash button appears beside it. A button or text link is removed whole, so no empty outline stays. With Edit Text or Style on, removed pieces show faded with a red dashed line; click one and its undo button puts it back. Export Page leaves removed pieces out, and the build spec adds `Remove "<text>"`.
6. **Spacing:** click the empty space between columns (or any item). **Layout** lists the grid or flex boxes around it, nearest first. **Gap between items** sets their gap. **Column widths (desktop)** changes a two-column split: Equal, 40 / 60, 60 / 40, or let the first or last column fit its content (great for a short text column next to a big image). Tablets and phones still stack. **Section space above and below** sets the whole section's top and bottom padding. **Default spacing** undoes all three.
7. **Reset this piece** clears the selected text and box. **Reset whole section** clears every Style change in that section, including removals.

Details:

- Swatches stay linked to the theme. If you color a title Primary and later change Primary, the title follows.
- Changes save in the browser, show in Export Page as CSS for that section only, and add lines to the build spec, for example `Style "Shop Our Departments": text var(--secondary)`.
- Each saved change remembers the element's tag and class. If the markup under it changes, the change is dropped instead of landing on the wrong element.
- While the Style panel is open, links and buttons in sections do not respond to clicks.
- Button borders and outline buttons keep their button colors. Change those in Design > Buttons.
- Copy sections HTML only does not carry Style colors; use Export Page.

## Images (ImageKit and your own photos)

Try photos from your ImageKit library on any section, live.

### Your own photos (images folder)

1. Drop photos (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`) into `template-foundry/images/`. Subfolders become their own folders in the picker.
2. Double-click **Refresh local images** in `template-foundry/`. It writes `local-images.js`.
3. Reload Template Foundry. Your photos appear first in **Browse photos**, under **Your photos**.
4. Or type a path such as `images/recliner.jpg` into the paste box and click **Use**.

Local photos show as is: no ImageKit cropping, `srcset` or resizing, so keep them web sized (about 2000px wide or less). Alt text and Photo position work the same. Export Page writes `src="images/<file>"`; copy those files into the `images/` folder next to the exported page.

1. Click the **Images** tab in the sidebar. Every section image gets a dashed green outline.
2. Click an image on the right (clicking the hero text works too). The selected image gets a solid green border.
3. Click **Browse photos**. A large popup opens: categories on the left, big photos on the right, and a search box that looks through every folder by file name. Hero slots open the Heroes category automatically.

The left list groups ImageKit folders by name (`IMAGE_CATEGORIES` in `script.js`): **Your photos** (local `images/`), **Heroes**, **Appliances** (Kitchens, Refrigerators, Ranges and cooking, Dishwashers, Laundry, Electronics), **Furniture** (Living room, Bedroom, Dining room, Home office, Patio and outdoor, Home accents, Youth), **Mattresses**, **Services** (Delivery, Install and repair, Consultation, Financing, Promotions), **CI** (CI sites, CI logos). Each category merges every matching folder. Brand, logo and unmatched folders stay under **Other folders**.
4. Click a photo. The popup closes and the section shows that photo. Click **Browse photos** again to try another.
5. Type **Alt text** that describes the photo.
6. **Photo position** moves the photo inside its frame. **Zoom** enlarges it, then **Move up / Move down** and **Move left / Move right** pan it. A photo can only move along a side that spills past the frame. If it already shows its full height (or width), the panel says so; raise **Zoom** to make room. Zoom never changes on its own, and the photo always keeps its own proportions. **Center photo** undoes all of it. Works on ImageKit photos and placeholders.
   - **Image size > Height** (10 to 60rem). In an image and text split it keeps the photo's shape: a landscape photo stays landscape, and the image column widens on desktop (up to 65% of the row) while the text column narrows. Tablets and phones keep the normal stacked layout. For a background photo it makes the whole section taller. **Auto height** undoes it. Off for card grids (use fewer cards per row instead), overlap layouts and logos; the panel says why.
   - **Photo filter**: None, Grayscale, Warm, Muted (less color) or Darker. Evens out mixed-quality client photos. Exports as a `filter` rule on that photo's class.
   - **Overlay > Darkness** (0 to 90%) darkens or lightens the overlay on this photo only. Works on photos with an overlay: H1, H2, C5, B2, B6, PH2, PH3 and added background photos. Other photos show "This photo has no overlay." **Default darkness** goes back to 58%. There is no global overlay control.
7. **Reset this image** puts the placeholder back. **Reset all images** clears every pick.

Details:

- Photos are cropped to each slot's size with ImageKit transforms (`w`, `h`, `fo-auto`, `q-80`, `f-auto`) and get a `srcset` at 50, 75 and 100 percent plus a `sizes` value.
- A moved photo is no longer cropped by ImageKit (`w`, `q-80`, `f-auto` only), so the whole photo is there to move. The frame crops it with `object-position`; zoom adds `scale`, a matching `transform-origin` and a `clip-path` that keeps it inside the frame. Export Page adds a class such as `cat-card__media--pos-6` and its rule to that section's CSS.
- A photo marked **In use** is already on another slot. Use each photo once per page. The photo on the current slot has a green border.
- Not in the library? Paste any `https://ik.imagekit.io/...` link and click **Use**. Other links are rejected.
- Picks save in the browser, appear in Copy HTML and Export Page, and add `Image N: <url> (alt: "...") (position: X% Y%) (zoom: Z)` lines to the build spec (position and zoom only when changed).
- Saved picks remember the slot's original image. If a section's markup changes and a different image ends up in that slot, the old pick is dropped instead of landing on the wrong image.

### Loading your folders

The folder list comes from `image-library.js`, built by `tools/build-images.ps1`.

Current library (2026-10-09): 887 images in 98 folders, built from the saved export `reference/imagekit-urls.json` (paths containing `cjs` skipped). No key needed for that:

```powershell
powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-images.ps1 -FromFile template-foundry/reference/imagekit-urls.json
```

To load live from ImageKit instead, the script needs your ImageKit **private key**, stored in Windows, not in any file:

1. In ImageKit, open **Developer options** and copy the **Private key**.
2. Open PowerShell and run (paste your key between the quotes):
   ```powershell
   [Environment]::SetEnvironmentVariable("IMAGEKIT_PRIVATE_KEY", "your-private-key", "User")
   ```
3. Ask Claude to "load my ImageKit folders", or run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-images.ps1
   ```
4. Reload Template Foundry. Run step 3 again whenever you add photos to ImageKit.

The live script reads `/aubrey_repo` and `/nmg-bank`. Only public image links are saved. The key is not set yet. Sorting photos into categories (kitchen, laundry and so on) is roadmap item #1.

## Adding and removing cards

Works on these lists:

| Section | List |
| --- | --- |
| C1 to C3, C5 | Category cards |
| C6 | Category tabs (each + adds a tab and its panel after the open one; - removes the open one) |
| Q1 to Q4 | FAQ questions (Q3 has two columns; each is its own list) |
| F6 | Financing plan tabs (same as C6) |
| T6, T7 | Review cards |
| IA2 | Highlights |
| IA3 | Mission values |
| IT1, IT2 | Team members |
| IF2, IF3 | Financing providers (IF1 uses its provider checklist instead) |
| IS1 to IS3 | Service rows and cards |
| IG4 | Feature items |

- Hover a card (or Tab to it). A **+** and **-** appear in its top-right corner. On FAQs they sit just left of the question's own open icon.
- **+** adds a copy of that card right after it. **-** removes the card. The last card cannot be removed.
- Grids re-column to fit: up to 4 cards sit in one row; more cards use 3 or 4 columns, whichever fills the last row best. Fixed layouts (C3 bento, stacked rows, timelines) keep their layout.
- The page reloads after each change and returns to the same tab and scroll position.
- Copies are separate cards: change their text with Edit Text, their photo with Images, and their colors with Style.
- The section bar shows a reset named for the list: **Reset Cards**, **Reset Questions**, **Reset Highlights**, **Reset People**, **Reset Providers**, **Reset Services**, **Reset Reviews**, **Reset Tabs**, **Reset Brands** or **Reset Items**.
- S3 photos: with the Images panel open, hovering a service row no longer swaps the photo. Click a service row to show and select its photo, then pick the new image.
- L1 brand logos take + and - too (hover a logo; the strip pauses while you do). Remove the brands a store does not carry. The loop copies follow the logos you keep. Spec line: `Cards (brand-slider__track): Whirlpool, Amana, ...`.
- Export Page includes only the cards you kept, plus a `--cols` rule for the new column count. The build spec lists the cards in order, for example `Cards (cat-overlay__grid): Refrigerators, Laundry, Living Room, Mattresses`. Q3 lines read `Cards (faq__list 2): ...`.
- Every checklist (`.check-list`, including lists added from Arrange) takes + and - too. A dashed **+ Add item** button under each list adds an item at the end (a copy of the last one; change its words with Edit Text); + and - on each item sit small at its right end on hover. The Add item button hides in Arrange, Images and Style, and never exports. Spec line: `Cards (check-list): First point, Second point, ...`.
- The + and - buttons hide while the Images or Style panel is open.

## Text alignment

Every section bar has an **Align** dropdown next to Motion: **Align: default** (the section's own design), **Align left**, **Align center**, **Align right**.

- A choice lines up every piece of text in the section the same way: eyebrow, title, subtitle, paragraphs, lists, card text, captions and buttons.
- Heading groups, body columns and button rows move with it, so a right-aligned section has its heading and buttons on the right.
- Photos, grids and card widths do not change.
- CSS only: `data-align="<value>"` on the section tag, styled by `BASE. TEXT ALIGN` (always exported). No extra JS.
- Saved in the browser and in the project backup. Shown in Copy HTML, Export Page and the build spec (`Align: center`).

## Section width

Most section bars have a **Width** dropdown next to Align: **Width: default** (the normal content width), **Width: wide** (about 20rem wider, 94% of the screen), **Width: full** (edge to edge with a small side gutter).

- Use it when a grid feels tight, for example C1 with 8 cards: at 4 per row each card goes from about 315px to 395px (wide) or 445px (full) on a large screen.
- It widens the section's container (`.wrap` or `__inner`), so the heading, grid and text all use the wider space. Backgrounds were already full width.
- Hidden on sections that are already edge to edge: H3, H4, H5, G4, L1, B3, IF1.
- CSS only: `data-width="<value>"` on the section tag, styled by `BASE. SECTION WIDTH` (always exported). No extra JS.
- Saved in the browser and in the project backup. Shown in Copy HTML, Export Page and the build spec (`Width: full`).

## Section edge

Every section bar has an **Edge** dropdown: **straight** (default), **angle bottom**, **angle top**, **angle both**, **curve bottom**, **curve top**.

- Cuts the section's top or bottom edge with `clip-path`, about 1.25 to 2.5rem deep.
- Shows only when the section's background differs from the page (dark sections, photo heroes, CTA banners). The cut area shows the page background.
- Keep text away from the cut corner; the cut can clip content that sits at the very edge.
- **Wipe** motion uses `clip-path` too, so it replaces the edge after the reveal. Pick another motion with an edge.
- CSS only: `data-edge="<value>"` on the section, styled by `BASE. SECTION EDGE`. Saved, exported, spec line `Edge: angle-bottom`.

## Text width

Every section bar has a **Text** dropdown: **default**, **narrow** (heading group and paragraphs up to 30rem), **wide** (up to 60rem).

- Use narrow for long copy that reads as wide lines; wide when a subtitle wraps too early.
- Sets `max-width` on heading groups, `__text` pieces and paragraphs in `__body` columns. Photos and grids do not change.
- CSS only: `data-measure="<value>"` on the section, styled by `BASE. TEXT WIDTH`. Saved, exported, spec line `Text width: narrow`.

## Scroll motion

Every section bar has a **Motion** dropdown next to Copy HTML. It sets how the section appears as you scroll to it.

- **Motion: default:** no choice made. The heading and cards fade in and rise 1.5rem one by one (cards stagger).
- **Any other option:** the whole section moves as one block. The pieces inside stay still.

| Option | Effect on the whole section | Value |
| --- | --- | --- |
| Motion: default | Heading and cards rise 1.5rem one by one | (none) |
| Slide up | Fades in while rising 3rem | `slide-up` |
| Rise (slow) | Rises 6rem over 1.1s, more dramatic | `rise` |
| Slide down | Drops in 3rem from above | `slide-down` |
| Slide from left | Fades in while sliding 4rem from the left | `slide-left` |
| Slide from right | Fades in while sliding 4rem from the right | `slide-right` |
| Fade | Fades in, no movement | `fade` |
| Blur in | Comes into focus from a soft blur | `blur` |
| Zoom in | Fades in while growing from 94% | `zoom` |
| Zoom out | Fades in while settling from 106% | `zoom-out` |
| Flip up | Tips forward from a slight 3D tilt | `flip` |
| Tilt in | Rises with a small -2 degree rotation that straightens | `tilt` |
| Wipe up | Revealed top to bottom by a clip | `wipe` |
| None | Shows at once, no animation | `none` |

- Picking an option replays it on that section so you can see it.
- It is CSS only: the choice is `data-motion="<value>" data-scroll` on the section tag, and the variants live in `BASE. SCROLL REVEAL AND MOTION`. The ScrollOut script every page already loads does the rest. No extra JS is exported.
- Slides and tilts set `overflow-x: clip` on `body` (through `html:has(...)`) so a sliding section never adds a sideways scrollbar.
- Saved in the browser and in the project backup. Shown in Copy HTML, Export Page and the build spec (`Motion: fade`).
- Visitors with reduced motion turned on see no animation, whatever is picked.

## Editing text

Click **Edit Text** in the toolbar. The button turns green and reads **Done Editing**.

- Every editable piece of text gets a dashed green outline. Click one and type.
- Works on headings, eyebrows, paragraphs, button labels, card titles, stats, checklist lines, captions and FAQ questions and answers.
- All FAQ answers open while editing, so you can reach them.
- Links and buttons inside sections do nothing while editing, so a click never leaves the page.
- Enter does not add a new line. Escape leaves the field. Tab moves to the next piece of text.
- Pasted text comes in as plain text.
- Click **Done Editing** to go back to normal. Your text stays.

Saving and output:

- Edits save as you type and survive reloads.
- Edits show everywhere: the group panel, Your Homepage, Your Page, Copy HTML and Export Page.
- The build spec lists each change under its section as `Text: "old" -> "new"`.
- A **Reset Text** button appears on any section you changed. It puts that section's text back.

Limits:

- Text, links and icons. Photos are changed in the Images panel, cards are added or removed with + and -, and colors are changed in the Style panel.

### Text size

Edit Text has no size control. Sizes come from the Design tab: Hero title, Headings and Body text sizes, and **Other titles** for card names, badge numbers and similar titles in each section. Sizes saved by the old Edit Text size chip are ignored and dropped.

### Editing links

- With Edit Text on, every section button and link gets a faint dashed outline.
- Click or tab into one: a green **Edit link** chip appears above it. Click the chip, or press **Ctrl+K** while the cursor is in the button text.
- The **Edit Link** dialog takes the URL and an **Open in a new tab** box. **Save Link** applies it; **Reset to Original** puts the original link back.
- Allowed: page paths (`/contact-us`), anchors (`#faq`), NMG placeholders, `https://` and `http://` links, `tel:` and `mailto:`. Anything else (spaces, quotes, `javascript:`) is rejected with a message.
- Links save as you go, show in Copy HTML and Export Page, and are part of the project backup. The build spec lists `Link "<button text>": "old" -> "new"`, plus `(new tab)` when set.
- **Reset Text** does not reset links. Use Reset to Original per link.

### Changing icons

- With Edit Text on, every section icon (Material Symbols, for example the S1 service icons, checklist checks and stars) gets a faint dashed outline.
- Click one: a green **Change icon** chip appears above it; click the chip. Or tab to the icon and press Enter.
- The **Change Icon** dialog has a **Browse Google Icons** link (Google Fonts, Material Symbols Outlined, new tab). Copy an icon's name there, paste it in **Icon name**, and the preview updates. A display name ("Local Shipping") or the code Google copies also works.
- **Save Icon** applies it; **Reset to Original** puts the original icon back. Names must be lowercase letters, numbers and underscores.
- Icons save as you go, show in Copy HTML and Export Page, and are part of the project backup. The build spec lists `Icon "old" -> "new"`.
- Hidden screen reader text and `alt` text are not editable.
- Up to 1,000 characters per piece of text.

## Export Page

Gives you complete, working files. No Claude needed.

1. Click **Export Page** in the toolbar. It exports the list you last opened: the homepage (Sections tab) or the interior page (Pages tab).
2. Optional: enter the **Project name** (page title, also fills `Project:` in the build spec) and the **NMG org slug** (fills `ORG_SLUG` in the NMG script). Both are remembered.
3. Save the files, one of three ways:
   - **Save to project folder** (Edge or Chrome): click **Choose folder** and pick the project folder, for example `current-projects/johnson-appliance`. Then **Save all** writes all three files into it and replaces the old ones. The folder is remembered for each builder project, so next time it is one click. The browser may ask to allow access once per session, and the first replace each session asks you to confirm.
   - **Copy** and paste into a file with that name.

### Accessibility check

The **Accessibility check** box at the top of the dialog checks the exported markup each time the dialog opens. It never blocks export.

- **Headings:** skipped levels (h1 to h3) and more than one h1. Checked in export order, so the hero h1 and the hidden h1 count.
- **No alt text:** added Image and Split photos with an empty `alt`. Add alt text in the Images tab unless the photo is decoration.

### Blank section names

Export Page gives each blank section its own block class from its name, so two blank sections never share a class:

- Classes: `custom-section` becomes `blank-section-3` (and `blank-section-3__inner`, `blank-section-3--custom-1`). A name already used as a class in the export CSS gets a number.
- Comments: a numbered HTML comment and CSS block in caps, for example `3. BLANK SECTION 3`.

| Homepage | Interior page | What is in it |
| --- | --- | --- |
| `index.html` | `page.html` | `<!DOCTYPE html>`, head and meta tags, Material Symbols, Google Fonts link for your heading and body fonts, CSS link, skip link, your sections in order with your edited text, hero title as the `h1`, section comments numbered 1 to N, then the three script blocks: Component JS, ScrollOut, NMG Placeholders |
| `styles.css` | `page.css` | The `:root` block with your colors, fonts and theme values, the base styles (reset, layout, headings, buttons, scroll reveal, reduced motion), then CSS for **only** the sections you picked, numbered to match the HTML |
| `script.js` | `page.js` | The IIFE with only the components your sections need: the FAQ accordion (FAQ sections), the scroll progress line (S4), the review slider (T5), staggered card reveals (C2, S1, T5), the hero photo zoom (H3) and the parallax photo (B6). Otherwise an empty `initializeApp`. |

Notes:

- With no hero picked, the page gets a hidden `h1` with the project name, so there is still one `h1`.
- Images you chose in the Images panel export with their ImageKit `src`, `srcset` and `sizes`. All others stay as placeholdit placeholders.
- Style panel colors and card column counts export as CSS rules at the end of that section's block.
- **For Claude review: Build spec** copies the short spec (see [Build spec](#build-spec)). Paste it to Claude with the client intake form to check nothing is missing.
- **Copy sections HTML only** (bottom of the dialog) gives just the section markup.
- **Copy theme CSS only** (bottom of the dialog) copies a full `:root { ... }` block with every theme variable.
- A red warning in the dialog means the export data is out of date with `styles.css`. Ask Claude to run `tools/build-export.ps1`.

## Toolbar actions

| Button | What it does |
| --- | --- |
| Export Page | Opens the export dialog. See [Export Page](#export-page). |
| Edit Text | Turns text editing on or off. See [Editing text](#editing-text). |
| Phone View | Opens a popup with the exported page in a phone frame (390px wide) or tablet frame (768px), so the page's mobile breakpoints really apply while the browser window stays full size. Scrolls like a phone. Rebuilt each time you open it, so close it, edit, and open it again to see changes. |
| Remove Sections | Unchecks everything in the active list (homepage or interior page) and clears every edit on those sections: text, links, icons, images, Style colors and removed pieces, cards, Arrange, motion, align and width (IF1 also clears its providers). Theme settings stay. Undo brings it all back. |

- Build spec, sections HTML and theme CSS copies live in the Export dialog.
- Each theme tab has its own Reset button. There is no global theme reset.
- Each button shows a short confirmation (example: "Spec Copied") for 2 seconds. Screen readers hear the same message.
- Copy actions that need picks show "Pick a section first" when nothing is picked.

## Build spec

Example output:

```
Homepage build spec (section-finder)
Project: 

Sections in order:
1. H3 Heroes: Split, text left and image right
   Text: "Appliances and Furniture for Every Room" -> "Kitchens Built Around You"
2. C2 Categories: Image cards with text below
3. A1 About: Split with image and stats
4. B2 CTA Banners: Background image with overlay

Preset: Professional (design vault)
Fonts: headings Lora, body DM Sans
Theme changes from catalog defaults:
  --primary: #2a5a84; (Brand colors > Primary)
  --btn-radius: 0.5rem; (Buttons > Shape > Corner radius)
```

- Interior pages start with `Interior page build spec (section-finder)`.
- Only changed values are listed. Fewer lines means fewer tokens.
- Under each picked section, extra lines appear only when you changed something:

| Line | From |
| --- | --- |
| `Text: "old" -> "new"` | Edit Text |
| `Link "<button text>": "old" -> "new" (new tab)` | Edit Text, Edit link |
| `Icon "old" -> "new"` | Edit Text, Change icon |
| `Motion: fade` | Motion picker on the section bar |
| `Image N: <ImageKit url> (alt: "...") (position: X% Y%) (zoom: Z) (filter: F) (overlay: N)` | Images panel |
| `Edge: angle-bottom` | Edge dropdown on the section bar |
| `Text width: narrow` | Text dropdown on the section bar |
| `Style "<text>": text <color>, background <value>` | Style panel |
| `Remove "<text>"` | Edit Text, trash button |
| `Cards (<list class>): A, B, C` | Card + and - |

- `Preset:` appears only when a style preset is picked.
- If no theme value changed, the spec says `Theme: catalog defaults`.
- Fill in `Project:` before pasting, or tell Claude the project name.

How Claude uses it: see `CLAUDE.md`, section "Building from a pasted spec".

## Projects

Work on several builds at once, for example three client homepages.

- **Project** dropdown (left of the toolbar): pick a project to open it. The current one is saved first, then the page reloads with the other.
- **+** (New project): asks for a name and opens a blank build. The name also fills Project name in Export Page.
- **Pencil** (Rename): renames the open project.
- **Trash** (Delete): deletes the open project and opens the next one. Asks first. No undo. Turned off when only one project is left.
- Each project keeps everything: both pick lists, theme, preset, text, links, icons, images, styles, cards, Arrange, motion, align, width, project name and slug.
- Up to 20 projects. Undo history is cleared on each switch.
- Projects live in this browser (see [Saved data](#saved-data)). The `website-builder.json` backup and Restore work on the open project only.

## Saved data

- Both pick lists, theme, style preset, text edits, links, motion, photos, Style colors, card changes and the project name and slug are saved in this browser's `localStorage`.
- They survive reloads and closing the browser.
- They do not sync to other browsers or computers.
- Clearing site data, private windows, or a different file path can lose them.
- Opening the file from a new folder path may start empty, because `file://` storage is tied to the path in some browsers.
- The toolbar note under the pick count reads **Saved** with the time of the last save. If the browser blocks storage it turns red and says so.
- **Back up with Save all.** Every Save all in Export Page writes `website-builder.json` into the project folder. **Restore** (the icon after the trash can, next to the Project dropdown) loads it back on any browser or computer. Click **+** first to restore into a new project instead of replacing the open one.

## Accessibility

- Skip link to main content.
- Tool tabs and both group tab lists use `role="tablist"` with arrow, Home and End keys.
- Every move button has a full label (example: "Move C1 Image cards with overlay labels up").
- Focus stays on a move button after reordering. Drag to reorder is mouse only; the arrows are the keyboard path.
- A live region announces picks, moves, copies, saves and resets.
- Visible focus styles on every control.
- FAQ accordions support arrow, Home and End keys.
- The T5 review slider supports Left and Right arrow keys, touch swipe, and a pause button. Hidden slides are skipped by screen readers.
- `prefers-reduced-motion` turns off reveal animation and smooth scroll.
- Edit Text swaps its label between **Edit Text** and **Done Editing** (no pressed state, so screen readers do not hear "Done Editing, pressed"). Editable text is reachable with Tab and has a solid focus outline. On, off and reset are announced. Turning it off puts each FAQ back to how it was before.
- Images panel: the **Image slot** list lets keyboard users pick any image without clicking it. The photo picker and Export Page are native modal dialogs (Escape closes, focus returns).
- Unchecking a pick in Your Homepage or Your Page moves focus to the next pick (or the empty message), not the top of the page.
- Copy confirmations inside the Export dialog are announced inside it. A failed copy says **Copy failed**.
- Card + and - buttons have full labels (example: "Remove Refrigerators") and appear on keyboard focus, not only on hover.
- Contrast checks flag theme colors below WCAG AA: a check box in the failing group and a red dot on the group and the colors involved.
- The S4 scroll line shows fully filled for people with reduced motion turned on.
- The T5 review slider does not autoplay and hides its pause button for people with reduced motion turned on. The H3 photo zoom is skipped.

## Browser support

Current Chrome, Edge, Firefox (136 or newer, for `contenteditable="plaintext-only"`) and Safari. Uses CSS grid, `clamp()`, `min()`, custom properties, `color-mix()` (Chrome 111, Safari 16.2, Firefox 113), container query units (`cqi`, used by the H3 and H4 titles), native `<dialog>`, pointer events and capture (drag to reorder), the `??` operator and the Clipboard API with a fallback. Exported pages need the same `color-mix()` support.

## Hosting (GitHub Pages)

The repo is https://github.com/aubreycavness83/website-tool. GitHub Pages only serves files. It never runs the PowerShell scripts.

| Works the same | Differs on Pages |
| --- | --- |
| Picking, theme, Edit Text, Arrange, Style, Export Page, build spec | Saved picks are separate from your `file://` copy. Move them with the `website-builder.json` backup and Restore. |
| ImageKit photos in the Images tab | **Your photos** shows only files committed to `images/` and listed in the committed `local-images.js`. |
| | Export Page uses the committed `export-data.js`. If it is stale, every visitor sees the out-of-date warning. |

To push an update, run `tools/publish.ps1` (preview), then `tools/publish.ps1 -Push`. It rebuilds the export data and pushes a **shared copy with no photos**:

- `image-library.js` and `local-images.js` are replaced with empty lists. The Images tab says "This shared copy has no photo library" and people paste their own image links.
- `images/` and `reference/` are left out.
- Your local `template-foundry/` keeps every photo. Nothing in it changes.

Logos built into sections (financing rows, L1 brand slider) still load from ImageKit.

## Maintenance

- Add a section or group: `architecture.md`, sections "Adding a section" and "Adding a group".
- Add a theme control: one entry in `THEME_CONTROLS` in `script.js`, one default in `:root` in `styles.css`.
- Add an add and remove list: one entry in `CARD_LISTS` in `script.js`.
- After any change to `styles.css`, `script.js` or section markup, run `tools/build-export.ps1`, or Export Page shows an out-of-date warning.
- If the tool files changed after the tab was opened, Export Page blocks Copy and Save all and asks for Ctrl + F5, so a copy never comes from old code. `tools/build-export.ps1 -Check` only reports whether the export is current (exit 1 when stale) and writes nothing.
- Section text colors only use the four color variables. See "Color system" in `architecture.md`.
- Log every fix in `defect-register.md`.
- Log every feature in `roadmap.md`.

## Related docs

| File | Audience | Content |
| --- | --- | --- |
| `runbook.md` | User | Short how-to |
| `CLAUDE.md` | Claude | Rules and token-saving steps |
| `architecture.md` | Developer | How it is built |
| `roadmap.md` | Both | Shipped features and ideas |
| `security.md` | Developer | Risks and mitigations |
| `defect-register.md` | Both | Bugs and fixes |
