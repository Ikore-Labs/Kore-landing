# Korè website

React site, built with Vite. Pages: home, `/how-it-works`, `/sell`, `/buy`, `/faq`, `/drive`, `/story`, `/team`, `/privacy`, `/terms`, and `/get` after launch.

## Run it

    npm install
    npm run dev

## Publish it

    npm run build

Vercel runs this and serves `dist`. The build writes each page's text into its own HTML file, so Google and link previews can read it, and makes `sitemap.xml`.

## Now: the waitlist version

The waitlist form sends name, email, phone, location and role to the Google Apps Script the site already uses. Set `NEXT_PUBLIC_WAITLIST_ENDPOINT` to the script's `/exec` address in Vercel, or in a `.env.local` file on your computer. Without it, the form opens an email to info@kore.ng.

The driver form on `/drive` opens WhatsApp with the details already written. To collect drivers in a sheet instead, set `driverSignupUrl` in `src/config.js` to an address that accepts: role (always `driver`), vehicle, name, phone, location.

## Analytics and cookies

Firebase Analytics starts only after a visitor accepts cookies. The code is in `src/analytics` and the banner in `src/components/analytics`. It needs these in Vercel: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` and `VITE_FIREBASE_MEASUREMENT_ID`.

## Search engines

- Page titles and descriptions: `TITLES` in `src/route.jsx`. A page added there also joins the sitemap.
- Company details, people and questions for Google: `src/seo.js`. The build writes them into every page.
- The site's address for search engines is `https://www.kore.ng`, because `kore.ng` redirects there.
- Old or guessed addresses, such as `/about`, are redirected in `vercel.json`. Anything else gets a real 404 page.

## Launch day: the download version

In `src/config.js`:

1. Add your six links: iPhone, Android and web, for both the buyer app and the seller app.
2. Change `launched: false` to `launched: true`.
3. Run `npm run build` and upload `dist`.

The waitlist disappears, the home page opens with "The market is open", and `kore.ng/get` goes live. That link sends iPhones to the App Store and Android phones to Google Play, so use it on posters, flyers and QR codes. The build stops with a message if a link is missing.

To look at the launch version early: `VITE_LAUNCH=1 npm run dev`

## Before you publish

- Replace the photos in `public/img` with your originals, keeping the same names: `toluwanimi.webp`, `samuel.webp`, `opeyemi.webp`, `adeyemi.webp`, `kofi.webp`. The ones here came from screenshots.
- Ask your lawyer to check section 6 of the Terms against the delivery code promise on the home page. They do not match yet.

## Working on the code

Commit messages follow Conventional Commits (`feat:`, `fix:`, `docs:`...). Each commit runs Oxlint and Prettier.

`public/images` holds files used outside the site, such as the email footer banner. Do not rename or delete them.

## Change the words

- Home: `src/App.jsx`. Story and Team: `src/pages.jsx`. Launch screens: `src/launch.jsx`. Drivers: `src/drive.jsx`. How it works, Sell and Buy: `src/guides.jsx`. Questions: `src/faq.js`.
- Terms and Privacy: `src/content`. The wording is copied exactly from your live site, version 2.0.
- Colours and layout: `src/styles.css`, `src/pages.css`, `src/launch.css`.

Font: Outfit (SIL Open Font License).
