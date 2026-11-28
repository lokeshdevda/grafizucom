# Grafizu — reference-layout homepage
Next.js App Router homepage with locally hosted images and fonts. Black, white and red layout based on the supplied The Factor X reference. Project cards link to Grafizu’s published case studies. Contact buttons open Grafizu’s existing enquiry form. Kit cards are illustrative scopes, not published prices.

## Local development
Use Node.js 22.x (`nvm use` if installed). In the directory containing `package.json`, run `npm ci` then `npm run dev`. Local production test: `npm run build` then `npm start`. No environment variables, API keys, or database are required for this homepage.

## GitHub → Vercel
1. Extract the release ZIP into the root of a new repository. Commit the **extracted files**, including `.gitignore`, `.nvmrc`, `.github/`, `package.json`, `package-lock.json`, `app/`, and `public/`. Do not commit the ZIP itself or an extra enclosing folder.
2. Push the repository to GitHub using your own authenticated Git client. The included GitHub Actions workflow runs a production build on pushes and pull requests when Actions is enabled.
3. In Vercel choose **Add New → Project**, select the repository, and leave **Root Directory** as `.` (repository root). Preset: **Next.js**, Node: **22.x**. `vercel.json` sets `npm ci` and `npm run build`. Leave Output Directory at the framework default; do not set `out/` or `public/`.
4. Deploy. For later updates, push to the branch configured as the production branch in Vercel. No project/account IDs or personal tokens are included.

**CLI alternative:** From the extracted project root, authenticate with `npx vercel login`, then run `npx vercel` for a preview deployment. After checking it, run `npx vercel --prod` for production.

Edit `app/page.js` for content and `app/style.css` for responsive styles. The hero artwork `branding-evolved.webp` is sourced from thefactorx.co for this requested visual reference preview; replace with commissioned Grafizu artwork or obtain the appropriate rights before public release.

## Motion system
`app/StudioMotion.js` coordinates GSAP + ScrollTrigger entrances, image reveals and the footer wordmark. Framer Motion's LazyMotion handles button gestures, portfolio hover/focus indicators and the reading progress bar. Motion is scoped and cleaned up, with reduced-motion fallbacks; no scroll hijacking or loading overlay.

Service slide backdrop: `public/service-atmosphere.webp` is a locally blurred version of the Brand Vision “Our Partners Background” visual requested for this preview. Confirm usage rights or substitute licensed artwork before public release. The artwork and typography sit above that image without any blur filter.
