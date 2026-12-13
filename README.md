# State Plaza Hotel — proposed website

A proposed digital experience by KERIFEM DIGITAL VENTURES. This is not the hotel's official website and does not imply hotel approval or purchase. A static React, TypeScript, Vite, Tailwind CSS, Motion and Lucide site. No backend, accounts, payments or booking processing are included.

## Run locally

Requires Node.js 22.12+ (or 24+); the test runner does not support Node.js 20. Run `npm ci`, `npm run dev`, `npm run lint`, `npm run test`, and `npm run build`. Preview the production build with `npm run preview`.

## Deploy

The included GitHub Actions workflow tests, builds and deploys to GitHub Pages from the current project branch when Pages is configured to use GitHub Actions. At the last check, Pages was configured to deploy from the main branch instead, so the workflow deploy job failed; a repository administrator must change the Pages source to GitHub Actions to use it. `base: './'` supports project subpaths. For Netlify, import the repository; `netlify.toml` specifies build and publish settings. Update `public/sitemap.xml` and `public/robots.txt` to the actual deployment URL if different. The current production URL is https://state-plaza-hotel-proposal.vercel.app/. Hash-based navigation works without server rewrite rules.

## Source record and limitations

The sole factual source is the [assigned Google Maps listing](https://maps.app.goo.gl/PdNqwoFQoWpJTK5YA), inspected December 13, 2026. It identifies State Plaza Hotel as a 3-star, all-suite hotel at 2117 E St NW, Washington, DC 20037; telephone (202) 861-8200; official website stateplaza.com. The listing describes a tree-lined Foggy Bottom location, a 1-minute walk from George Washington University and 0.6 miles from the Lincoln Memorial, free Wi-Fi, paid parking, kitchens in some rooms, and Garden Café. An owner post mentions à la carte breakfast. The displayed images are externally hosted listing photographs and may be unavailable or subject to third-party rights; permission should be obtained before commercial publication. The listing's displayed midnight check-in and check-out times are ambiguous, and operating hours were not reliably established, so visitors are advised to confirm directly. Dynamic rates, amenities with unclear availability, reviews and unsupported claims are intentionally omitted. Official-site and Maps links leave this proposal; no reservations are processed here.

## Wayfinding and QA

Directions use Google Maps URLs with the listing’s verified street address and the selected travel mode; no origin or location is collected by this site. The visit page lets guests choose driving, transit or walking, and the separate listing link opens the original hotel listing. `npm run test` exercises route selection, menu controls, contact destinations and navigation in a DOM environment. Photographs are loaded from the assigned listing, with an ornamental fallback if they cannot load. They remain third-party material; obtain rights before commercial publication. Chromium checks covered all four routes and direction choices at widths 320, 375, 768, 801 and 1440 pixels. External listing photographs could not be fetched in the sandbox browser, so the image fallback was exercised instead. Check photographs, accessibility, and external-service behavior on real devices before launch.
