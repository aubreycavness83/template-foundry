# Start here

Template Foundry builds homepages and interior pages without writing code. Pick sections, style them, then save the finished HTML, CSS and JS files.

Nothing to install. It runs in your browser. Click **Start here** (top left in the tool) any time to see these steps again.

## Build a page in eight steps

1. **Name your project.** Click **+** next to **Project** at the top. One project per client.
2. **Pick your sections.**
   - **Homepage** tab (left) for a homepage. **Pages** tab for an interior page (About, Financing, Services and so on).
   - Click a group, then check the sections you like. Pick one hero.
   - In a hurry? Click **Starters** for a ready layout, or **Auto Layout** for a random mix.
3. **Set the look.** In the right panel, open **Design**.
   - Choose a **Style preset** (Upscale, Professional, Modern).
   - Set **Brand colors**. Fonts are in **Hero title**, **Headings**, **Body text** and **Eyebrows**. Then buttons and spacing (**Layout**).
   - A **red dot** means a color is hard to read. Click it, then click **Fix**.
4. **Change colors.** Text colors and section backgrounds are not in Design. Use the **Style** tab.
   - Click a title, text or section, then pick a color.
   - A new section background switches its text to light or dark for you.
5. **Make it yours.**

   | To | Do this |
   | --- | --- |
   | Change words | **Edit Text** (Design tab). Click any dashed text and type. |
   | Move, copy, delete or add pieces | **Arrange** (Design tab). Click a piece, then use the green bar. |
   | More or fewer cards | Point at a card or FAQ question and click **+** or **-**. |
   | Change a button link | With **Edit Text** on, click the button, then **Edit link**. |

6. **Add your photos.** This copy has no photo library, so pages start with gray placeholder boxes. Pick one way:
   - **ImageKit link:** make a free account at [imagekit.io](https://imagekit.io), upload a photo and copy its link. In the **Images** tab, click a photo on your page and paste the link. The Images tab only takes ImageKit links.
   - **Your whole ImageKit library:** download this tool from GitHub, set your ImageKit private key, then run `tools/build-images.ps1` (Windows). Your folders show up under **Browse photos**. Steps are in [runbook.md](runbook.md), "Load your ImageKit folders".
   - **VS Code with Claude:** export your page first, open the folder in VS Code, and ask Claude to replace the placeholder images with your photos.
   - **Other image hosts** (Cloudinary, imgix, Bunny.net, Amazon S3, your website platform): export first, then swap the placeholder links in your files for your photo links.
7. **Check it.** **My Page** shows all your sections; drag the bars to reorder them. **Live Preview** opens the finished page in a new tab at your screen size. **Phone View** shows it at phone and tablet width.
8. **Get your files.**
   1. Make an empty folder for the project.
   2. Click **Export Page**.
   3. Click **Choose folder**, pick the folder, then **Save all**.
   4. You get `index.html`, `styles.css`, `script.js` (or `page.html`, `page.css`, `page.js` for an interior page) plus a `website-builder.json` backup.

## Good to know

- **Undo:** Ctrl+Z, or the arrows at the top (up to 50 steps). Each section bar also has its own Reset buttons.
- **Remove Sections** (top) takes every section off the page you're on, with their text and photo edits. Colors, fonts and buttons stay. It asks first, and Undo brings them back.
- **Your work lives in this browser only.** Clearing browser data, or using another browser or computer, starts empty.
  - Keep the `website-builder.json` that Save all writes.
  - To bring a build back, click **Restore** (the icon after the project trash can) and choose that file. Click **+** first to restore into a new project.
- **Gray photo boxes** are placeholders. Swap in real photos before a page goes live.
- **Interior pages** export one at a time. Rename `page.html` to the real name (for example `about.html`).
- **Save all** needs Chrome or Edge. In other browsers, click **Copy** on each file and paste it into an empty file with the same name.
- **Build spec for Claude** (in Export Page) is for the tool owner's workflow. You don't need it; use **Save all**.

## Problems

| Problem | Fix |
| --- | --- |
| My work is gone | Same browser and same link? If not, use **Restore** with your `website-builder.json`. |
| Save note at the top is red | The browser is blocking storage. Export with **Save all** before closing. |
| Export has the wrong sections | Click **Homepage** or **Pages** first, then **Export Page**. |
| Copy did nothing | Click the page once, then try again. Or use **Save all**. |
| Fonts look plain | Check your internet. Fonts load online. |

## More detail

- [runbook.md](runbook.md): every feature, step by step.
- [README.md](README.md): full reference.
