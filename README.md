# RAD website

One-page marketing site for **RAD**, a fictional California orange radler: crisp German-style lager blended 50/50 with sparkling soda made from real California orange juice, 2.5% ABV, in 12 fl oz (355 ml) aluminum cans, sold in 4-packs and 24-can cases. Built for a UC Berkeley ENVECON 185 business-plan project.

Plain HTML, CSS and JavaScript. There is no build step, no framework and no backend.

```
index.html          the page
css/styles.css      all styling (brand colors are the --rad-* variables at the top)
js/config.js        ← EDIT THIS: image paths, social links, store list, events
js/main.js          age gate, mobile menu, image placeholders, rendering from config, newsletter form
images/             drop the generated photos here (see IMAGES_NEEDED.md)
assets/favicon.svg  browser-tab icon
IMAGES_NEEDED.md    every image the site needs: file name, size and a ready-to-paste prompt
```

## Preview locally

Open `index.html` in a browser, or run a tiny server from this folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

To see the age gate again, clear the site's local storage (or open a private window).

## Images

Every image slot currently shows a placeholder: a brand-color block with the liquid swirl, at the final image's aspect ratio, with a small label naming the file it expects. **`IMAGES_NEEDED.md` lists all 10 images** with sizes and generation prompts. The site uses web-sized JPG copies in `images/`; the full-size originals are in `assets/` (not referenced by the page). Save each file into `images/` with exactly that name and the placeholder is replaced automatically.

| Config key     | File                          | Where it appears                                   | Shape                          |
|----------------|-------------------------------|----------------------------------------------------|--------------------------------|
| `hero`         | `images/hero-can-hand.webp`   | Hero, beside the headline (cutout on cyan)          | 900×1599, transparent          |
| `product`      | `images/can-ice.jpg`          | "The California radler", centered between features | 3:4, 1200×1600                 |
| `made`         | `images/can-cutout.jpg`       | "How it is made", beside the steps                 | 3:4, 1200×1600                 |
| `social[0..5]` | `images/social-1.jpg` … `-6`  | Social grid (6 tiles)                              | 1:1, 720×720                   |
| (in `index.html`) | `images/og-image.jpg`      | Link preview card when the URL is shared           | 1.91:1, 1200×630               |

Paths are relative (no leading `/`) so they work when the site is served from a subfolder, as on GitHub Pages. To use a different file name, change the path in `js/config.js`.

No text sits on top of the photos: the headline and the steps sit beside them on solid brand colors, so any photo works without hurting readability.

## Brand

- **Colors** are CSS variables at the top of `css/styles.css`: `--rad-orange`, `--rad-pink`, `--rad-cyan`, `--rad-purple`, `--rad-cream`, `--rad-ink` and `--rad-aluminum`. Sections use one of five color blocks (`.band--cream`, `--orange`, `--pink`, `--cyan`, `--purple`) that set the matching text, accent and rule colors for everything inside. Ink text is used on cream, orange, cyan and pink; cream text on purple; cream on pink only for large headings (contrast notes are in the stylesheet).
- **Fonts:** Oswald 700 (headings, buttons, logo; uppercase) and DM Sans 400/700 (body), from Google Fonts. If they cannot load, the page falls back to system fonts.
- **Logo:** the "RAD" wordmark is live text in Oswald 700 (`.logo` in the stylesheet): ink on cream, cream on purple. It appears in the header, the age gate and, very large, in the footer.
- **Liquid swirl:** two inline SVG symbols at the top of `<body>` in `index.html`: `#rad-swirl` (the large swirl in the hero, the age gate and the image placeholders) and `#rad-swirl-strip` (the thin divider strips between some sections). They are reused with `<use>`, so there are no image files involved.
- **Buttons:** `.btn--primary` (orange, ink text) and `.btn--secondary` (transparent, 2px border). Cards (`.card`) are cream with rounded corners.

## Stores, events and social links

All in `js/config.js`:

- `accounts`: the "Where to find us" list. An even number looks best (it is two columns on larger screens).
- `events`: Golden Hour tastings. Use `YYYY-MM-DD` dates; the weekday is filled in, events are sorted by date, and the next upcoming one is shown in the bar at the very top of the page.
- `social`: the `@handle` (currently `@RAD`) and the Instagram and TikTok URLs.

There is no contact email on the site. To add one, put a `mailto:` link in the footer columns in `index.html`.

## Text

All other copy (headlines, the "How it is made" steps, footer) is plain text in `index.html`, one section per commented block (`<!-- 2. HERO -->`, `<!-- 3. PRODUCT -->` and so on).

## Deploy

The site is hosted on **GitHub Pages** at <https://tobops.github.io/radcube/>, published from the `main` branch, repo root (repo *Settings → Pages*). There is no build step: GitHub serves the files as they are.

Every push to `main` goes live about a minute later, so treat a push as publishing.

**After editing `css/styles.css`, `js/config.js` or `js/main.js`, change the `?v=` number** on their links near the top and bottom of `index.html` (for example to today's date). GitHub Pages lets browsers reuse files for 10 minutes, so without a new number, returning visitors can get the new page with an old stylesheet or script, which looks broken. If the page still looks old to you after a push, hard-refresh (Ctrl+Shift+R, or Cmd+Shift+R on a Mac).

The URL comes from the repo name. Renaming the repo would change it, and break any links already shared.

## Notes

- **Age gate:** the answer is saved in `localStorage` under `rad-age-verified` (`yes` or `no`). If storage is blocked (some private browsing modes) the gate simply asks again next visit. Choosing "No" shows an exit message with a "Go back" link in case of a misclick.
- **Newsletter:** front-end only. It validates the email and shows a thank-you message; nothing is sent or stored. To collect real sign-ups later, a Mailchimp or ConvertKit embed, or a form service such as Formspree, works on GitHub Pages.
- **Search engines:** `index.html` includes `<meta name="robots" content="noindex">` because this is a class project. Remove that line if you want it indexed.
- **Footer note:** the footer has a small line saying RAD is a fictional class-project brand. Keep it while the site is public.
- **Mobile menu:** below 1024px wide the header collapses to the logo and a Menu button that opens a full-screen list of links.
