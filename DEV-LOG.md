# Grafizu — Developer update log


**Next update:** Append one dated entry per change: `File / section → what changed → check performed`. Keep this log in the project ZIP and sync the same Drive log when publishing an update.


## 2026-11-28 · Homepage handoff · v1
- `app/page.js` — Grafizu homepage: black/red hero, portfolio, pricing and packaging switches, FAQs and enquiry links.
- `app/MotionSections.js` — Auto-scrolling project rail, horizontal services, moving text strips and contact footer. Mobile services stack vertically.
- `app/style.css` + `public/service-atmosphere.webp` — Blurred dark backdrop behind service cards. Wide artworks use the full card width without cropping; text and artwork stay sharp.
- `app/StudioMotion.js` — GSAP scroll reveals and Framer Motion hover/tap feedback, with reduced-motion support.
- Verified in this release: production build passed; portfolio motion and mobile navigation checked. Sachitra artwork measured 874 × 494 px at a 1084 px viewport.
- Run: `cd grafizu && npm ci && npm run dev`. Before public launch, review reference-image rights noted in `README.md`.

## 2026-11-28 · GitHub / Vercel release · v1.1.0
- Repo root + `package*.json`, `.nvmrc`, `vercel.json`: root-level ZIP, Node 22.x, exact dependency versions, clean npm install and Next.js build. No environment variables required.
- `.gitignore`, `.vercelignore`, `.github/workflows/build.yml`, `README.md`: exclude secrets/build output; add CI build check and deploy steps. Homepage design unchanged.
- Validation: clean ZIP extraction → Node 22.23.5 → npm ci → npm run build → npm start. Homepage, icon, font and sampled images returned HTTP 200. No GitHub push or Vercel deployment performed.
