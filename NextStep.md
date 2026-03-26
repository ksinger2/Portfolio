# Portfolio — Next Steps

## What Was Built
A Next.js 16 portfolio site with:
- **Password-gated entry** (`backtoirl2024`)
- **Project grid** — responsive 3/2/1 column layout with hover overlays (aspect-ratio based)
- **Project detail view** — 60vh image/gallery area, name, tagline, description, tech pills, 4 narrative sections
- **Timeline view** — vertical chronological timeline with alternating left/right cards, toggleable from the top bar
- **Inline edit mode** — toggle "Edit" in the nav bar to:
  - Edit project name, tagline, description, date, and all 4 narrative fields directly in the browser
  - Upload images via click-to-upload overlay
  - Save changes that persist to `app/data/projects.json` via API
- **API routes** — `GET/PUT /api/projects` for data, `POST /api/upload` for images
- **Docker deployment** — single container on port 3410

## Architecture
- `app/page.tsx` — main page, fetches projects from API, manages view/edit state
- `app/components/ProjectGrid.tsx` — responsive grid view
- `app/components/ProjectTimeline.tsx` — chronological timeline view
- `app/components/ProjectDetail.tsx` — detail view with inline editing
- `app/components/PasswordGate.tsx` — client-side password gate
- `app/data/projects.json` — project data (source of truth, written by API)
- `app/data/projects.ts` — TypeScript `Project` interface only
- `app/api/projects/route.ts` — GET/PUT for project data
- `app/api/upload/route.ts` — POST for image uploads

## What's Working
- Grid view with responsive cards and hover overlays
- Timeline view with alternating cards
- Edit mode: text editing + image upload + save/discard
- API persistence (changes survive page refresh)
- Docker build and deploy

## What's Incomplete
- **Project narratives** — mostly empty (only Mains has `whyIBuiltIt`)
- **Timeline dates** — all empty, need to be set via edit mode
- **Screenshots missing** for: MyBot, ConcertTracker, Mains, PMGuide, SocialTeam, ClaudeCodeTemplate
- **No `.dockerignore`** — build context transfers ~550MB unnecessarily
- **Uploaded images don't persist across Docker rebuilds** (they live inside the container)
- **No mobile testing** done yet

## Recommended Next Actions
1. **Add project dates and screenshots** — use edit mode in the browser
2. **Write narratives** — fill in whyIBuiltIt, howIBuiltIt, whatILearned, howItHelps for each project
3. **Add `.dockerignore`** — exclude `node_modules`, `.git`, `.next`
4. **Volume mount for uploads** — add a Docker volume so uploaded images persist across rebuilds
5. **Delete dead `TabBar.tsx`** component
