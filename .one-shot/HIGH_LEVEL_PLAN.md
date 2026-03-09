# High-Level Plan: One-Shot Showcase

## What It Does
A personal resume and portfolio website. The homepage introduces Mike — work experience, background, and bio. A dedicated portfolio/experiments page showcases his one-shot projects in a gallery format, each with an AI-generated thumbnail, optional video embed, and a link to the live project. New projects are added automatically via a secure API endpoint called by an external pipeline after each launch.

## Key Features
- **Homepage (Resume)** — Hero/intro, "What I Care About", "My Work" highlights, and personal/outside-of-work sections using the provided copy verbatim; prominent CTA/nav link to the portfolio page
- **Portfolio page** — Responsive project gallery (grid layout); projects ordered newest first by `launchDate`; each card shows name, description, launch date, AI-generated thumbnail, external link, and an optional "Watch Video" button
- **Video embed** — Optional per-project embed code (raw iframe/embed HTML from VEED.io) stored directly in Convex by Mike; rendered in a modal when "Watch Video" is clicked; not automated
- `POST /api/projects` HTTP endpoint protected by `Authorization: Bearer` token
- On project ingestion: call getimg.ai → receive base64 image → store binary in Convex file storage → save project record with `thumbnailStorageId`
- Real-time gallery updates via Convex live queries (new projects appear without a page reload)
- No user authentication — all pages fully public

## Tech Stack
- Frontend: React + Vite + Tailwind (template already in place)
- Backend: Convex (HTTP action for ingestion, mutations/queries for data, file storage for images)
- AI / Image Gen: getimg.ai REST API (called from a Convex `"use node"` HTTP action; returns base64)
- Auth: None for public UI; API endpoint protected by `PROJECT_API_SECRET` Convex env var checked against the `Authorization: Bearer` header

## Data Model
`projects` Convex table:
- `name` — string
- `description` — string
- `url` — string (link to live project)
- `launchDate` — string (ISO date, e.g. `"2026-03-09"`)
- `thumbnailStorageId` — Convex storage ID (from base64 image stored at ingestion time)
- `videoEmbedCode` — optional string (raw embed HTML/iframe snippet; added manually by Mike via Convex dashboard)

## Scope & Constraints
**In scope:**
- `projects` Convex table with schema above
- `POST /api/projects` Convex HTTP action with Bearer token auth
- getimg.ai thumbnail generation: base64 response → store in Convex file storage
- Homepage with full resume/bio copy (provided by Mike — static render)
- Portfolio page with project cards (newest first), external links, and conditional "Watch Video" button
- Video modal that renders raw embed code from `videoEmbedCode` field (dangerouslySetInnerHTML or srcdoc approach — sanitized)
- Convex query to generate serving URLs from `thumbnailStorageId`

**Out of scope:**
- Modifying or rebuilding the external pipeline
- Automated video generation or upload
- Admin UI for editing/deleting projects (managed directly in Convex dashboard)
- User accounts, login, or per-user views
- Pagination (add later if project count grows)
- Email or notification flows

## Implementation Steps
1. **Schema** — Add `projects` table to `convex/schema.ts` with all fields above; add index on `launchDate` for descending sort
2. **Queries** — Write `listProjects` query (ordered by `launchDate` desc) and `getImageUrl` helper using `ctx.storage.getUrl`
3. **Ingestion HTTP action** — Add `POST /api/projects` to `convex/http.ts`: verify Bearer token → call getimg.ai with generated prompt → decode base64 → `ctx.storage.store` → insert project record; `videoEmbedCode` excluded from automated payload
4. **Homepage** — Replace/repurpose `src/pages/Index.tsx` as a resume landing page with all provided copy; sections: Hero, What I Care About, My Work, Outside of Work, Let's Build Something Interesting; nav link to Portfolio
5. **Portfolio page** — Add `src/pages/Portfolio.tsx` with responsive grid using `useQuery(api.projects.list)`; project cards with thumbnail (from storage URL), name, description, launch date, external link button, and conditional "Watch Video" button
6. **Video modal** — Simple modal component that renders `videoEmbedCode` as raw HTML (iframe embed from VEED.io); open on "Watch Video" click, close on backdrop/escape
7. **Routing** — Add `/portfolio` route in React Router; update nav to link Home ↔ Portfolio
8. **Env wiring** — Document `GETIMG_AI_API_KEY` and `PROJECT_API_SECRET` as required Convex env vars; add `.env.example`
9. **Polish** — Loading skeletons, empty-state for portfolio with no projects yet, responsive grid breakpoints (1/2/3 col), hover animations on cards, consistent design language across pages

## Resolved Decisions
- Projects ordered by `launchDate` descending (newest first)
- getimg.ai returns base64 → decode and store binary in Convex file storage for permanence
- Image ratio: 16:9 landscape (~512×288)
- Video embed: raw embed code (iframe snippet) from VEED.io, stored manually in Convex, rendered in a modal
- Homepage copy: provided verbatim by Mike (no placeholder needed)

## Open Questions
- None — all major decisions resolved via planning dialogue
