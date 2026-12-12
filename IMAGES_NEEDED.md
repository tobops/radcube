# Images needed

The site needs 10 images. **Done: 1–9.** Still needed: 10 (the link-preview image). Until a file exists, its slot shows a brand-color block with the liquid swirl and a small label giving the file name and size. Once you add the file with the exact name below, it replaces the placeholder automatically. You do not need to change any code.

**How to add them**

- Put every file in the `images/` folder at the project root, named exactly as listed.
- The paths in the code are relative (`images/hero-can-sky.jpg`, with no leading slash), because the site is served from a subfolder on GitHub Pages. A leading `/` would break them there.
- Keep the aspect ratio. Every image is shown at exactly this ratio at every screen size, so nothing is cropped. A larger image with the same ratio is fine.
- Export photos as JPG (quality around 80, ideally under 500 KB each). Export the can cutout as PNG with transparency.
- The paths are set in `js/config.js` (and `index.html` for the link-preview image) if you ever need to rename a file.

**For every prompt:** "the RAD can" means a slim 12 fl oz aluminum can with an orange, pink, purple, cyan and silver liquid-swirl label and a vertical orange RAD band. The only readable text in any image should be "RAD" on the can. Anyone shown in an image should clearly look over 25.

| # | File | Where | Ratio | Minimum size | Type |
|---|------|-------|-------|--------------|------|
| 1 | `images/hero-can-hand.webp` ✅ | Hero, beside the headline | about 9:16 | 900×1599 | Transparent cutout |
| 2 | `images/can-ice.jpg` ✅ | "The California radler", center | 3:4 | 1200×1600 | Full scene |
| 3 | `images/can-cutout.jpg` ✅ | "How it is made", beside the steps | 3:4 | 1200×1600 | Full scene |
| 4 | `images/social-1.jpg` ✅ | Social grid, tile 1 | 1:1 | 720×720 | Full scene |
| 5 | `images/social-2.jpg` ✅ | Social grid, tile 2 | 1:1 | 720×720 | Full scene |
| 6 | `images/social-3.jpg` ✅ | Social grid, tile 3 | 1:1 | 720×720 | Full scene |
| 7 | `images/social-4.jpg` ✅ | Social grid, tile 4 | 1:1 | 720×720 | Full scene |
| 8 | `images/social-5.jpg` ✅ | Social grid, tile 5 | 1:1 | 720×720 | Full scene |
| 9 | `images/social-6.jpg` ✅ | Social grid, tile 6 | 1:1 | 720×720 | Full scene |
| 10 | `images/og-image.jpg` | Link preview card (not on the page) | 1.91:1 | 1200×630 | Full scene |

---

## 1. `images/hero-can-hand.webp` (done)

**In place:** the hand holding up the can, cut out on a transparent background, so it stands directly on the hero's cyan and rises from the bottom edge in front of the swirl. It is a trimmed, web-sized copy (WebP, 145 KB) of `images/transpraent.png`. To replace it, use a transparent image with the wrist running off the bottom edge. The original sky photo is still in `assets/hero-can-sky.png`.


- **Where:** the hero at the top of the page. On desktop it sits to the right of the headline. On phones and tablets it sits below the headline and buttons. Its lower edge overlaps the swirl at the bottom of the hero.
- **Aspect ratio and minimum size:** 3:4 portrait, 1200×1600.
- **Background:** full scene.
- **Space for text:** none needed, because the headline sits beside the image on plain cyan.

**Prompt:**

> Vertical 3:4 lifestyle product photo. An adult's hand holds the RAD can (a slim 12 fl oz aluminum can with an orange, pink, purple, cyan and silver liquid-swirl label and a vertical orange RAD band) up against a clear, saturated blue California sky, shot from a low angle looking up. The can is beaded with cold condensation, label facing the camera, and sits in the middle of the frame, filling about half its height. Two or three palm fronds reach in from the top corners, softly out of focus. Bright late-afternoon sun from the upper left with a gentle lens flare and crisp, glossy highlights on the aluminum. Mood: carefree, sunny summer afternoon. Plain sky directly behind the can. No text, logos or signage anywhere except "RAD" on the can.

---

## 2. `images/can-ice.jpg` (done)

- **In place:** RAD cans piled in ice cubes. It is a web-sized copy (JPG, 420 KB) of `images/RAD ice.png`.
- **Where:** "The California radler" section, in the center column between the four feature points. On phones it sits above them.
- **Aspect ratio and size:** 3:4 portrait, 1200×1600.
- **Background:** full scene, shown as a rounded photo.

---

## 3. `images/can-cutout.jpg` (done)

- **In place:** two hands cracking the can open with a splash, against blue sky. It is a web-sized copy (JPG, 205 KB) of `assets/can-cutout.png`. The name is left over from the original plan: it is a full scene, not a cutout.
- **Where:** "How it is made" (the purple "Two pours. One can." section). On desktop it sits to the left of the three steps. On phones it sits above them.
- **Aspect ratio and size:** 3:4 portrait, 1200×1600.
- **Background:** full scene, shown as a rounded photo.

---

## 4–9. `images/social-1.jpg` … `social-6.jpg` (done)

- **Where:** the social grid under "Tag @RAD". It shows 3 tiles per row on phones and 6 in a row on larger screens. Each tile links to Instagram.
- **Aspect ratio and size:** 1:1 square, 720×720 (the tiles are at most about 215px wide, so this is sharp on high-density screens).
- **In place:** square, web-sized JPG copies (60–190 KB each) of your originals in `assets/social-1.png` … `social-6.png`. Images that were not square were cropped around the subject:

| Tile | Shows | Original shape | Crop |
|------|-------|----------------|------|
| 1 | Hands stacking 4-packs into a red cart, on pink | 3:4 | square, slightly above center |
| 2 | Orange soda pouring into a can with a big splash, on pink | 16:9 | square around the stream, can and splash |
| 3 | Woman in sunglasses and a cap holding a can, blue sky | 1:1 | none |
| 4 | Three cans on grass next to a crate | 3:4 | square, lower part (all three cans) |
| 5 | Hand holding a can against blue sky | 3:4 | square, centered on the can |
| 6 | Can lying in beach foam | 3:4 | square, centered on the can |

To swap a tile, replace the file in `images/` with a square JPG of the same name.

---

## 10. `images/og-image.jpg`

- **Where:** not shown on the page. It is the preview card when someone shares the site link in Slack, iMessage, LinkedIn and similar apps (`<meta property="og:image">` in `index.html`).
- **Aspect ratio and size:** 1.91:1, exactly 1200×630.
- **Background:** full scene.
- **Space for text:** none needed, because the apps show the page title next to the image. Keep the subject in the central 60% of the width, since some apps crop the sides.

**Prompt:**

> Wide 1.91:1 product photo. The RAD can (a slim 12 fl oz aluminum can with an orange, pink, purple, cyan and silver liquid-swirl label and a vertical orange RAD band) stands upright in the center on a cream-colored surface, against a seamless backdrop split diagonally into bright orange and bright cyan. Two halved Valencia oranges sit beside the can. Hard, sunny light casts a crisp, short shadow. Keep the can and oranges within the central 60% of the width. No text, logos or graphics anywhere except "RAD" on the can.

**Note:** most apps only show a preview image when `og:image` is a full URL. After the site is live, change `images/og-image.jpg` in `index.html` to the full address (for example `https://<your-site>/images/og-image.jpg`).

---

Not needed: the browser-tab icon (`assets/favicon.svg`) is already drawn in code as purple with swirl bands.
