# Grafizu — Next.js homepage
This repository contains the Grafizu homepage, reusable motion sections, responsive styling, deployment configuration and GitHub Actions workflow.

## Local development
Use Node.js 22.x. From the repository root run `npm install`, then `npm run dev`. For a production build run `npm run build`, then `npm start`. No API keys or environment variables are configured by this static homepage.

## Vercel
1. Import this GitHub repository into Vercel.
2. Keep **Root Directory** set to the repository root (`.`).
3. Select the Next.js framework preset and Node.js 22.x.
4. Use `npm install` for installation and `npm run build` for the build. Leave Output Directory at the Next.js default.
5. Deploy from the branch configured as the production branch.

## Project structure
- `app/page.js` — homepage content and client-side UI state.
- `app/MotionSections.js` — project rail, service cards, marquee and footer.
- `app/StudioMotion.js` — GSAP + Framer Motion interaction layer.
- `app/style.css` — responsive styles.
- `public/` — image and font assets referenced by the homepage.

**Asset note:** The referenced `public/` assets still need to be uploaded to this repository. The page source is committed, but missing image/font files will result in broken local asset requests until that folder is populated. The reference visuals noted in the source archive should be reviewed for usage rights before public release.

## Deployment verification
No Vercel deployment or production build has been verified in this session. The first deployment should be treated as a test deployment until the missing assets are present and the CI build passes.
