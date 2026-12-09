# Radcube website

One-page marketing site for **Radcube**, a fictional California radler (crisp lager + sparkling California orange soda, 2.5% ABV, in a glass cube bottle). Built for a UC Berkeley ENVECON 185 business-plan project.

Plain HTML, CSS and JavaScript. There is no build step, no framework and no backend.

```
index.html        the page
css/styles.css    all styling (colors are CSS variables at the top)
js/config.js      ← EDIT THIS: image paths, social links, store list, events
js/main.js        age gate, mobile menu, rendering from config, newsletter form
assets/           images (placeholders for now)
```

## Preview locally

Open `index.html` in a browser, or run a tiny server from this folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

To see the age gate again, clear the site's local storage (or open a private window).

## Replace the placeholders

Everything you are likely to change is in **`js/config.js`**.

### Images

1. Put your file in `assets/` (any format: `.png`, `.jpg`, `.webp` or `.svg`).
2. Point the matching path in `js/config.js` at it, e.g. `product: "assets/product.jpg"`.
3. Delete the old placeholder if you like.

| Config key     | Current file                     | Where it appears                                      | Best size / shape                       |
|----------------|----------------------------------|-------------------------------------------------------|-----------------------------------------|
| `hero`         | `assets/hero_image.png`          | Full-width photo under the hero headline              | Wide, 16:9 or 3:2, at least 1600px wide |
| `product`      | `assets/radcube-bottle-cropped.png` | "The radler" section, centered between 4 features    | Transparent PNG cut-out, square         |
| `blend`        | `assets/blend.png`               | "How it's made" background, steps sit on the right   | Wide 16:9, empty dark area on the right |
| `social[0..5]` | `assets/social-1.png` … `-6`     | Social grid (6 tiles, edge to edge)                   | Square, at least 600×600                |

**Hero image:** on screens 1024px and wider the photo fills the whole hero and the headline, text and buttons sit on top of it, on the right. The text is dark brown, chosen because `hero_image.png` has a light peach sky on the right; if you swap in a photo with a dark or busy right side, the text will need a different color (`.hero` in the 1024px block of `css/styles.css`). On phones the headline comes first on orange and the photo sits below it. If the hero file goes missing, `assets/hero-placeholder.svg` shows instead (`heroFallback` in the config).

**Cropping:** on phones the hero photo is cropped a little taller, aimed at where the bottle sits in `hero_image.png` via `object-position` on `.hero__media img` in `css/styles.css`. If you swap in a different photo, adjust those percentages (`0% 0%` is top-left, `100% 100%` bottom-right). The product cut-out is never cropped.

Two more files are not in the config:

- `assets/favicon.svg`: browser-tab icon (a cream square on burnt orange). Replace the file directly, or edit the `<link rel="icon">` line in `index.html`.
- `assets/og-image.png`: the preview card shown when the link is pasted into Slack, iMessage, etc. Replace it with a 1200×630 PNG of the same name.

### Logo

The "rad■" logo is live text, not an image: the word `rad` in Outfit plus a solid cream square drawn in CSS (`.logo` and `.logo__cube` in `css/styles.css`). It appears in the header, the age gate and, very large, in the footer. If you get a finished logo file later, replace the `<span class="logo">…</span>` markup in those three places with an `<img>`.

### Stores, events and social links

Also in `js/config.js`:

- `accounts`: the "Where to find us" list. 6 or 8 entries look best (it is two columns on desktop).
- `events`: Golden Hour tastings. Use `YYYY-MM-DD` dates; the weekday is filled in, events are sorted by date, and the next upcoming one is shown in the bar at the very top of the page.
- `social`: Instagram and TikTok URLs and the `@handle` shown in the heading. The current URLs are placeholders.

### Text

All other copy (headlines, the "How it's made" steps, footer) is plain text in `index.html`, one section per commented block (`<!-- 2. HERO -->`, `<!-- 3. PRODUCT -->` and so on). Colors are the four variables at the top of `css/styles.css`.

## Deploy

The site is static files in the repo root, so both hosts work with zero configuration.

**Vercel**
1. Push this repo to GitHub.
2. In Vercel: *Add New → Project → Import* the repo.
3. Framework preset: **Other**. Leave build command and output directory empty. Click **Deploy**.

**Netlify**
1. *Add new site → Import an existing project →* pick the repo.
2. Leave build command empty and set publish directory to `/` (the root). Click **Deploy**.
3. Or skip Git: drag this whole folder onto <https://app.netlify.com/drop>.

Every push to `main` redeploys automatically. Put the resulting URL in your pitch deck.

## Notes

- **Age gate:** the answer is saved in `localStorage` under `radcube-age-verified` (`yes` or `no`). If storage is blocked (some private browsing modes) the gate simply asks again next visit. Choosing "No" shows an exit message with a "Go back" link in case of a misclick.
- **Newsletter:** front-end only. It validates the email and shows a thank-you message; nothing is sent or stored. To collect real sign-ups later, Netlify Forms or a Mailchimp/ConvertKit embed are the easiest options.
- **Search engines:** `index.html` includes `<meta name="robots" content="noindex">` because this is a class project. Remove that line if you want it indexed.
- **Footer note:** the footer has a small line saying Radcube is a fictional class-project brand. Keep it while the site is public.
- **Fonts:** Outfit (headings, logo and buttons) and Inter (body) load from Google Fonts. If they can't load, the page falls back to system fonts.
- **Mobile menu:** below 1024px wide the header collapses to the logo and a Menu button that opens a full-screen list of links.
