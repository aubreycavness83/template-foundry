# Template Foundry: Runbook

The short version.

## Open it

Double-click `template-foundry/index.html`. It opens in your browser as **Template Foundry**.

Using the GitHub Pages copy instead? It works the same, with three differences:

- Your saved picks don't carry over between the two. Move them with the `website-builder.json` backup and **Restore**.
- **Refresh local images** only works on your computer. The online copy shows the photos that were uploaded with it.
- After changing the tool, run build-export before uploading, or Export Page shows a red warning online.

The gray "1200x800" boxes are drawn by the builder itself. Exported files still use placeholdit links, so swap in real photos before a page goes live.

## Build a homepage

1. Click **Homepage** (top left). Click a group (Heroes, About, and so on) to see its sections full size, and check the one you like. It is added and you jump back to your page. Heroes: pick one. Everything else: as many as you want.
2. In the right panel, open the **Design** tab. Pick a **Style preset** (Upscale, Professional, Modern) at the top if you want a head start, then set your colors in **Brand colors**.
3. Open any group in Design (**Brand colors**, **Hero title**, **Headings**, **Body text**, **Eyebrows**, **Buttons**, **Layout**, **Other titles**) and change it. The sections and the sample at the top of the group change right away. Messed up? Click the small **Reset** next to that group's name.
   - Any color (except the brand colors) has three brand dots: click one to link it to Primary, Secondary or Accent.
   - Font colors and section backgrounds are set in the **Style** tab.
   - **Other titles** sizes card names, badge numbers and similar titles one section at a time. It lists only the sections you picked.
Short on time? Click **Auto Layout** (toolbar) for a full homepage picked for you: one section from each main group, in a sensible order. Click it again for a different mix. Then swap or remove any section you do not like.

4. Click **My Page** (toolbar) any time to see your page with every edit. Drag the handle on each bar, or use the arrows, to put them in order.

The builder has three parts: sections on the left (Homepage, Pages), your page in the middle, and the style panel on the right (Design, Images, Style tabs). **Edit Text** and **Arrange** are in the Design tab, under the groups.

What the main colors do:

- **Primary:** titles, buttons, dark sections.
- **Secondary:** eyebrows (the small line above titles).
- **Accent:** lines, stars, icons. Tick "No accent color" to use Secondary instead.

A **red dot** on a group name means a color in it is hard to read. Open the group: the colors involved have a red dot too, and a **Low contrast** box lists each failing pair on one line. Click **Fix** to use the closest color that passes. Click a color's red dot to jump to its pair. The dots go away once everything passes.

## Build an interior page

1. Click **Pages** (next to Sections).
2. Pick one **Page Hero**, then the sections for this page (About Page, Meet the Team, Financing Page, Services Page, General).
3. Click **Your Page** and put them in order.
4. Export it (below). The files are `page.html`, `page.css`, `page.js`. Rename them, for example `about.html`.
5. Export with **Save all**, then uncheck this page's sections and start the next page.

The homepage and the page lists are separate. Export Page and Remove Sections use whichever tab you opened last.

## Optional touches

| Want to | Do this |
| --- | --- |
| Change the words | Click **Edit Text** (right panel, Design tab, under Shape). Click any text with a dashed line and type. Click **Done Editing**. Undo with **Reset Text** on that section. |
| Change an icon | With **Edit Text** on, click the icon, then the green **Change icon** chip. Click **Browse Google Icons**, copy an icon's name, paste it in **Icon name**, click **Save Icon**. Undo with **Reset to Original**. |
| Change where a button goes | With **Edit Text** on, click a button. Click the green **Edit link** chip (or press Ctrl+K). Type the link, tick **Open in a new tab** if needed, click **Save Link**. Undo with **Reset to Original**. |
| Line up the text | Use the **Align** dropdown on the section's bar: Align left, Align center or Align right. Every piece of text in that section (heading, paragraphs, lists, buttons) lines up the same way. **Align: default** puts the section back to its own design. |
| Give a section more room | Use the **Width** dropdown on the section's bar: **Width: wide** or **Width: full** (edge to edge). Good for C1 with 8 cards. **Width: default** puts it back. |
| Change the scroll animation | Use the **Motion** dropdown on the section's bar (Slide up, Fade, Blur in, Zoom in, Wipe up and more). Any choice moves the whole section; **Default** slides the heading and cards up one by one. It plays right away so you can see it. |
| Color one piece | Click **Style**. Click a title, text or section. Choose a **Text color** or **Background**. |
| Hide one piece | Turn on **Edit Text**, click the piece, then the red trash button beside it. Removed pieces show faded; click one and its undo button to put it back. |
| Fix spacing | In **Style**, click the gap between columns. Use **Gap between items**, **Column widths** or **Section space above and below**. |
| Use real photos | Click **Images**. Click a picture, then **Browse photos**, then a photo. For your own photos, drop them in `images/`, double-click **Refresh local images**, then reload. Type **Alt text**. |
| More or fewer cards | Point at a card, FAQ question, team member or service row. Checklists: click **+ Add item** under the list to add one at the end, or point at an item for + and - right there. Works on lists you added with Arrange too. Click **+** or **-**. Undo with the section's Reset button. |
| Make a photo bigger | In **Images**, click the photo. Drag **Image size > Height**. In image and text splits the photo keeps its shape and its column gets wider. Undo with **Auto height**. Not available for card grids (remove a card instead) or logos. |
| Move things inside a section | Click **Arrange** (right panel, Design tab, under Shape). Click a title, photo, text, button or card. Use **←** and **→** on the green bar (or Alt+Arrow keys). To move it somewhere else in the section (for example the heading into the text column, above a list), click **Move to** (four arrows), then click where it should go: on a piece to put it in front of that piece, or on empty space in a column to put it there (above whatever is below your click). Escape cancels. To swap a photo to the other side, click the photo and press an arrow. **Select the group around it** picks the whole heading group or column. Click **Done Arranging** when finished. |
| Add something new | In **Arrange**, click the piece it should follow, then **Add** (box with a plus). Pick Heading, Paragraph, Button, Image, Checklist or Background photo. Change it with Edit Text, Images and Style. |
| Copy or remove a piece | In **Arrange**, click it, then **Duplicate** or **Delete**. |
| Undo any change | Click **Undo** (left arrow at the top) or press Ctrl+Z. **Redo** (right arrow) or Ctrl+Shift+Z puts it back. Works for picks, text, Arrange, images, styles, cards and design settings, up to 50 steps. In a text box, Ctrl+Z undoes typing as usual. |
| Undo a delete or anything added | Click **Reset Items** (or **Reset Cards**) on the section's bar. It puts back everything deleted and removes everything added or duplicated in that section. Order changes have their own **Reset order** button on the green bar. |

Careful with **Delete** in Arrange: clicking an empty spot in a section selects the whole grid or column around it, and Delete removes all of it. Check the name on the green bar first.

## Save and open builds

- Everything saves in the browser by itself. The toolbar says **Saved** and the time.
- Every **Save all** in Export Page writes `website-builder.json` into the project folder. That is your backup, one per client.
- Click **Restore** (icon after the trash can in the project bar) and choose that file to bring the build back, on any computer. It replaces the open project, so click **+** first to restore into a new one.

## Get your files

1. Make a new folder for the project.
2. Click **Export Page** (toolbar).
3. Type the project name (and NMG slug if you have one).
4. Click **Choose folder** (first time only) and pick the project folder, then **Save all**.
5. Open the HTML file. Done.

**Copy** works too: paste each one into an empty file with the same name.

## Have Claude build or review it

1. Click **Export Page**.
2. Under **For Claude review**, click **Copy** next to **Build spec**.
3. Paste it into the chat. Then say one of:
   - "Build this." Claude builds the page from the spec.
   - "Check this against the intake form." Paste the client intake form too. Claude lists anything missing or wrong.

## Load your ImageKit folders

The photo library is already loaded from a saved export (887 photos). To refresh it live:

1. In ImageKit, go to **Developer options**. Copy the **Private key**.
2. Open PowerShell. Paste this, with your key between the quotes, and press Enter:
   ```powershell
   [Environment]::SetEnvironmentVariable("IMAGEKIT_PRIVATE_KEY", "your-private-key", "User")
   ```
3. Tell Claude: "load my ImageKit folders".
4. Press Ctrl + F5 in Template Foundry.

Never paste the key into the chat.

## Problems

| Problem | Fix |
| --- | --- |
| My picks are gone | Same browser? Same file location? If not, use **Restore** with the `website-builder.json` in the project folder. |
| Save note is red | The browser is blocking storage. Export with **Save all** before closing. |
| Export shows the wrong sections | Click **Homepage** or **Pages** (interior page) first, then Export Page. |
| Copy did nothing | Click the page once, then click Copy again. Or use **Save all**. |
| Fonts look plain | Check your internet. Fonts load online. |
| Images are gray boxes | Normal. They are placeholders. |
| Clicking a button or link does nothing | On purpose: section links never open in the builder. They work in the exported page. |
| Clicking a link does nothing on the page | The Images or Style tab is open. Click the **Design** tab in the right panel. |
| **Browse photos** is grey | Click an image on the page first. |
| The + and - buttons are missing | They hide while Images or Style is open, and only some sections have them. |
| Red warning in Export Page | Tell Claude: "run build-export". |
| Page looks old after an update | Press Ctrl + F5. |
| Copy says **Reload first** | The tool was updated after you opened it. Press Ctrl + F5, then copy again. Your picks stay. |
| Exported page has no styles | Keep the CSS file name exactly as exported, next to the HTML file. If you rename `page.css`, change the link in the HTML too. |
