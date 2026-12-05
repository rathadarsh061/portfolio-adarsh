# Portfolio Content & Assets Checklist (`TODO.md`)

Everything marked below is yours to fill in whenever you are ready. Right now the site runs on the **"arena"** night-stadium theme (`src/themes/arena.ts` & `src/themes/arena.css`) with clearly labeled placeholder details for **Adarsh Rath**.

---

## 1. Personal Profile & Links (`src/data/profile.ts`)
- [ ] **Profile Photo**: Add your portrait image to `public/images/profile.jpg` (recommended: square or 4:5 portrait, under 500 KB).
- [ ] **Headline & Bio**: Confirm your exact role title, short bio, and location.
- [ ] **Contact Email**: Replace placeholder email with your real inbox.
- [ ] **Social Links**:
  - [ ] GitHub URL
  - [ ] LinkedIn URL
  - [ ] YouTube / AI Films Channel URL
  - [ ] Instagram / AI Influencer Handle URL
  - [ ] X (Twitter) URL (optional)

## 2. Hero Showcase Video (`public/videos/`)
The Hero section currently has a clean **"Hero Video Placeholder"** until you record or generate your stadium / gym / cinema showcase video:
- [ ] Export an optimized MP4/WebM loop (recommended: 720p/1080p, muted, under 8 MB for fast mobile loads) and place it in `public/videos/hero-arena.mp4`.
- [ ] Wire `<video>` into `src/components/sections/HeroSection.tsx` (or ask me when ready!).

## 3. Resume PDF (`public/resume/`)
- [ ] Replace the placeholder PDF at `public/resume/adarsh-rath-resume.pdf` with your real resume PDF.

## 4. Projects — GitHub Repositories (`src/data/projects.ts`)
- [ ] List 4–6 of your best GitHub repositories (name, 1–2 sentence summary, tech stack tags, live demo URL if any, GitHub URL).
- [ ] Optional screenshots/thumbnails in `public/images/projects/`.

## 5. AI Films & AI Influencer Reels (`src/data/films.ts`, `src/data/reels.ts`)
- [ ] **AI Films**: Update status from `"coming-soon"` to `"released"` and add your YouTube/Vimeo `watchUrl` once published.
- [ ] **AI Influencer Reels**: Update status to `"released"` and add Instagram Reels / YouTube Shorts links as you launch them.

## 6. Education, Certifications & Achievements (`src/data/education.ts`, `certifications.ts`, `achievements.ts`)
- [ ] **Education**: Degree/school names, years, key highlights.
- [ ] **Certifications**: Certificate titles, issuing organizations, dates, verification URLs.
- [ ] **Achievements Timeline**: Hackathons, awards, cricket/sports/gym milestones, film selections, or project launches.

## 7. Adding Future Themes (`src/themes/`)
The theme architecture (`src/themes/` + `data-theme` on `<html>` + `useThemeStore.ts`) is preserved so you can add new themes later without rebuilding:
- [ ] Add a new theme CSS file + config inside `src/themes/` and register it in `src/themes/index.ts`.

## 8. Branding & Deployment (Phase 5 & Phase 6)
- [ ] Custom domain name (optional) + `NEXT_PUBLIC_SITE_URL` environment variable in Vercel.
- [ ] GitHub account + Vercel account ready for deployment.
