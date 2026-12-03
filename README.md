# Highway Bar, Grill and Restaurant: single-page site
By Nexora Tech Designs. Static HTML/CSS/JS, no build step, no dependencies (only Google Fonts and the Google Maps embed load from the web). Deploys to Vercel as-is.

## Structure
`index.html` (markup) / the `<style>` block in `index.html` (styles) / `assets/js/config.js` (business facts) / `assets/js/menu-data.js` (menu) / `assets/js/motion.js` (reveal, header and parallax utilities) / `assets/js/app.js` (contact, menu, gallery, nav) / `assets/img/` (photos) / `scripts/` (set-domain, check-launch).

## What each flag does (config.js, menu-data.js)
- `phone.confirmed` false: number hidden, no call links. `whatsapp.confirmed` false: no WhatsApp button or link anywhere. `hours.confirmed` false: hours not published ("To be confirmed"). A flag set true with a malformed number still keeps the feature off.
- `MENU.isSample` true: every dish carries a "Sample" tag and a notice shows. `MENU.pricesConfirmed` false: prices are not shown ("Price to be confirmed").
- `social.*.verified` must be true (and an https url) for a link to appear. `credit.show` must be true for the Nexora credit to appear.
- Structured data in `index.html` holds verified facts only. Add `telephone` and opening hours once confirmed.

## Theme: contemporary rustic grill & lounge
Palette (all in the `:root` block of the `<style>` in `index.html`): Deep Charcoal #242321 (main background, nav), Dark Mahogany #542B27 (secondary sections, with a CSS wood-plank texture), Burnt Orange #A64E32 (primary buttons), Warm Amber #C18A4B (highlights, prices), Warm Cream #E9DDCA (headings), Muted Grey #A7A19A (body), Soft Black #171615, Muted Brown #705044, plus a card surface #2E2D2A. Two tints are derived for readability: cream-hi #FBF4E6 for text on orange buttons, amber-t #DDB784 for small amber text on mahogany. Type: Playfair Display (headings) + DM Sans (body, nav, buttons).

## Bar, live music, reservations, parking (config.js)
- `entertainment.liveMusic` (true per the client brief; set false if management does not confirm): false switches the section to neutral "Evenings" wording. `entertainment.events` stays empty until management supplies confirmed events; only entries with a date and title render. No schedules or performers are invented.
- `reservations.enabled` (false): when true AND WhatsApp or phone is confirmed, a "Reserve a table" button replaces "Find Highway". It opens a WhatsApp message or a call. There is no booking system or confirmation flow.
- `parking` shows in Contact only when `confirmed:true`.

## Edit content
Menu: edit `menu-data.js` (categories, items, `featured:true` for the four signature dishes). Photos: see `assets/img/README.md`. Directions: change `maps.query` or paste an exact link into `maps.directionsUrl`.

## Before launch
Run `node scripts/check-launch.js`: it lists every blocker. Then `node scripts/set-domain.js https://your-real-domain` for the placeholder domain.

## Deploy
GitHub: `git init && git add . && git commit -m "Highway site"`, create an empty repo, `git remote add origin <url> && git branch -M main && git push -u origin main`.
Vercel: Add New > Project > import the repo > Framework Preset "Other" > leave build command and output directory blank > Deploy. Add the domain under Settings > Domains. `vercel.json` sets security headers and a Content-Security-Policy; add any new external host (analytics, video) to it.
