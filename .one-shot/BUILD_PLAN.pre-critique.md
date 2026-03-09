# Build Plan: One-Shot Showcase

## 1. Overview

A personal resume + portfolio website. The homepage is Mike's resume/bio (static copy). A `/portfolio` page shows a live-updating gallery of one-shot projects, each with an AI-generated thumbnail, description, launch date, external link, and optional video modal. New projects are ingested via `POST /api/projects`, which calls getimg.ai for a thumbnail (base64 → Convex file storage) and writes a `projects` record. The gallery auto-refreshes via Convex live queries.

The template's gate screen, VoteATron, OpenAI/Resend/Telegram wiring, and email-gate are all removed — this is a fully public site. The `GateScreen`, `VoteATron3000`, and related components stay in the repo untouched but are no longer mounted in `App.tsx`.

---

## 2. File Changes Required

### File: `convex/schema.ts`
- Action: MODIFY
- Purpose: Add `projects` table
- Key changes: Append `projects` table definition with all required fields and a `by_launchDate` index; leave existing tables (`events`, `data`, `votes`, `leads`) intact

### File: `convex/projects.ts`
- Action: CREATE
- Purpose: Convex queries and mutations for the projects feature
- Key changes: `list` query (newest-first), `insert` internal mutation used by the HTTP action

### File: `convex/http.ts`
- Action: MODIFY
- Purpose: Add `POST /api/projects` route alongside the existing Telegram webhook route
- Key changes: Import and register the new HTTP action handler; keep the Telegram route unchanged

### File: `convex/ingestProject.ts`
- Action: CREATE
- Purpose: `"use node"` HTTP action that handles project ingestion end-to-end
- Key changes: Bearer token auth, getimg.ai call, base64 → `ArrayBuffer` → `ctx.storage.store`, `ctx.runMutation(internal.projects.insert, ...)`

### File: `src/App.tsx`
- Action: MODIFY
- Purpose: Remove gate/VoteATron wiring, add `/portfolio` route, make both routes always-accessible
- Key changes: Delete `useGateAccess`, `GateScreen`, `VoteATron3000` usages; add `<Route path="/portfolio" element={<Portfolio />} />`; keep `ConvexProvider` + `BrowserRouter`

### File: `src/pages/Index.tsx`
- Action: MODIFY (full replacement)
- Purpose: Replace template scaffold with Mike's resume/bio page
- Key changes: Remove all AI-test / email-test UI; render all five resume sections (Hero, What I Care About, My Work, Outside of Work, Let's Build Something Interesting) using the verbatim copy; include `Navbar`

### File: `src/pages/Portfolio.tsx`
- Action: CREATE
- Purpose: Project gallery page
- Key changes: `useQuery(api.projects.list)` → responsive grid of `ProjectCard` components; loading skeletons; empty state

### File: `src/components/ProjectCard.tsx`
- Action: CREATE
- Purpose: Individual project card with thumbnail, metadata, and actions
- Key changes: Renders thumbnail from storage URL, name, description, formatted launch date, "View Project" link, and conditional "Watch Video" button that opens `VideoModal`

### File: `src/components/VideoModal.tsx`
- Action: CREATE
- Purpose: Modal that renders raw VEED.io embed code
- Key changes: Receives `embedCode: string`; renders via `dangerouslySetInnerHTML` inside a `<div>` (iframe is already sandboxed by VEED); closes on backdrop click or Escape key; uses existing `@radix-ui/react-dialog` primitives already installed

### File: `src/components/ui/navbar.tsx`
- Action: MODIFY
- Purpose: Add "Portfolio" nav link alongside "Home"
- Key changes: Add `<Link to="/portfolio"><Button variant="ghost">Portfolio</Button></Link>` in desktop nav and mobile drawer; update brand name to "Mike DeHart"

### File: `.env.example`
- Action: CREATE
- Purpose: Document required env vars for future setup
- Key changes: List `VITE_CONVEX_URL`, `VITE_CHALLENGE_ID` (client); `GETIMG_AI_API_KEY`, `PROJECT_API_SECRET` (Convex server env vars — noted as set via `npx convex env set`)

---

## 3. Convex Schema Changes

Add to `convex/schema.ts` inside `defineSchema({...})`:

```ts
projects: defineTable({
  name: v.string(),
  description: v.string(),
  url: v.string(),
  launchDate: v.string(),           // ISO date string e.g. "2026-03-09"
  thumbnailStorageId: v.id("_storage"),
  videoEmbedCode: v.optional(v.string()),
}).index("by_launchDate", ["launchDate"]),
```

No changes to existing tables.

---

## 4. Convex Functions

### `projects/list` (query)
- Purpose: Return all projects ordered by `launchDate` descending (newest first), with a `thumbnailUrl` field resolved from storage
- Args: none
- Returns: `Array<{ _id, name, description, url, launchDate, thumbnailUrl: string | null, videoEmbedCode?: string }>`
- Logic:
  1. `ctx.db.query("projects").withIndex("by_launchDate").order("desc").collect()`
  2. For each doc, call `ctx.storage.getUrl(doc.thumbnailStorageId)` to get a signed URL
  3. Return array with `thumbnailUrl` added (may be `null` if storage entry missing)

### `projects/insert` (internalMutation)
- Purpose: Write a new project record (called only from the HTTP action)
- Args: `{ name: string, description: string, url: string, launchDate: string, thumbnailStorageId: Id<"_storage">, videoEmbedCode?: string }`
- Returns: `Id<"projects">`
- Logic: `ctx.db.insert("projects", args)`

### `ingestProject` (HTTP action — `"use node"`)
- Purpose: `POST /api/projects` handler — full ingestion pipeline
- Args: raw `Request` object
- Returns: `Response`
- Logic:
  1. Check `Authorization` header: must be `Bearer <value>` where `value === process.env.PROJECT_API_SECRET`; return `403` if mismatch or env var missing
  2. Parse JSON body: `{ name, description, url, launchDate }`; return `400` if any required field is absent
  3. Build image prompt: `"Modern startup concept illustration for an AI project called '${name}': ${description}. Clean product launch thumbnail, 16:9 landscape, vibrant gradient, minimal UI style."`
  4. Call getimg.ai: `POST https://api.getimg.ai/v1/stable-diffusion-xl/text-to-image` with header `Authorization: Bearer ${process.env.GETIMG_AI_API_KEY}` and body `{ prompt, width: 1024, height: 576, output_format: "jpeg" }`
  5. Parse response: `{ image: "<base64 string>" }`; decode via `Buffer.from(base64, "base64")`
  6. Store image: `await ctx.storage.store(new Blob([buffer], { type: "image/jpeg" }))` → `thumbnailStorageId`
  7. Insert record: `await ctx.runMutation(internal.projects.insert, { name, description, url, launchDate, thumbnailStorageId })`
  8. Return `new Response(JSON.stringify({ success: true }), { status: 201, headers: { "Content-Type": "application/json" } })`
  9. Wrap in try/catch; on error return `500` with `{ error: message }`

---

## 5. React Components & Pages

### `Index` (Homepage / Resume)
- File: `src/pages/Index.tsx`
- Props: none
- State: none
- Behavior: Pure static render of Mike's resume copy. `<Navbar />` at top. Five sections stacked vertically with consistent spacing and dark-themed styling.
- Key UI:
  - **Navbar** — `<Navbar />` at top
  - **Hero** — `h1`: "Mike DeHart"; tagline: "Builder of products, stories, and systems that expand human possibility."; bio paragraphs verbatim; bullet list ("sometimes that means…"); coral CTA button "View My Experiments →" as a `<Link to="/portfolio">` styled as a button
  - **What I Care About** — Three blocks: "Human potential", "Technology that serves people", "Curiosity and possibility" — each with bold heading and the verbatim paragraph
  - **My Work** — Intro paragraph + four achievement blocks ("Built new businesses", "Introduced AI across an enterprise product portfolio", "Turned massive data into usable products", "Scaled experiences used by millions") each as a bold heading + sentence
  - **Outside of Work** — "You'll usually find me:" + five bullet points verbatim; closing line "Because the best ideas rarely happen at a desk."
  - **Let's Build Something Interesting** — Verbatim closing paragraph; a `mailto:` or LinkedIn anchor for contact (placeholder `href="#"` — Mike can update in code)
  - Styling: `bg-gray-950 text-white`, section dividers using `border-gray-800`, accent colors `var(--accent-coral)` and `var(--accent-sky)` for highlights

### `Portfolio`
- File: `src/pages/Portfolio.tsx`
- Props: none
- State: `modalProject: { embedCode: string; name: string } | null`
- Behavior:
  - `const projects = useQuery(api.projects.list)`
  - While `projects === undefined`: render 6 skeleton cards (gray animated pulse, 16:9 aspect ratio)
  - When `projects.length === 0`: centered empty state with message "No projects yet — check back soon."
  - Otherwise: responsive grid of `<ProjectCard>` components
  - `onWatchVideo` callback sets `modalProject`; `<VideoModal>` rendered when non-null with `onClose={() => setModalProject(null)}`
- Key UI:
  - `<Navbar />`
  - Page heading `"Experiments & One-Shots"` (`h1`), subheading `"Things I've built — one shot at a time."`
  - Grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10`
  - Skeleton: `<div className="rounded-2xl bg-gray-800 animate-pulse aspect-video" />`

### `ProjectCard`
- File: `src/components/ProjectCard.tsx`
- Props:
  ```ts
  interface ProjectCardProps {
    name: string;
    description: string;
    url: string;
    launchDate: string;
    thumbnailUrl: string | null;
    videoEmbedCode?: string;
    onWatchVideo: () => void;
  }
  ```
- State: none
- Behavior: Stateless display component. Launch date formatted as `"Mar 9, 2026"` using `new Date(launchDate + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })` (append time to avoid timezone-off-by-one). "View Project" opens `url` in new tab (`target="_blank" rel="noopener noreferrer"`). "Watch Video" only rendered when `videoEmbedCode` is a non-empty string.
- Key UI:
  - Wrapper: `rounded-2xl overflow-hidden border border-gray-800 bg-gray-900 hover:border-gray-600 hover:-translate-y-0.5 transition-all shadow-lg hover:shadow-xl`
  - Thumbnail: `<img src={thumbnailUrl} className="aspect-video w-full object-cover bg-gray-800" />` — if `thumbnailUrl` is null, renders gray `bg-gray-800 aspect-video w-full` placeholder div
  - Body padding: `p-5`
  - Name: `h3 font-bold text-white text-lg leading-snug`
  - Description: `p text-gray-400 text-sm mt-1 line-clamp-3`
  - Date: `span text-xs text-gray-500 mt-2 block`
  - Actions row: `flex gap-2 mt-4`; "View Project" = coral-background button; "Watch Video" = sky-outline button

### `VideoModal`
- File: `src/components/VideoModal.tsx`
- Props:
  ```ts
  interface VideoModalProps {
    projectName: string;
    embedCode: string;
    onClose: () => void;
  }
  ```
- State: none (controlled externally)
- Behavior: Always mounted with `open={true}`; `onOpenChange` calls `onClose` on close events (backdrop click, Escape). Renders `embedCode` string via `dangerouslySetInnerHTML={{ __html: embedCode }}` inside a sized container. VEED.io iframe embeds include their own `allowfullscreen` and sandbox attrs.
- Key UI:
  - `Dialog` from `@radix-ui/react-dialog` (already installed)
  - `DialogOverlay`: `fixed inset-0 bg-black/70 z-50`
  - `DialogContent`: `fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-gray-900 rounded-2xl p-6 z-50`
  - `DialogTitle`: project name, `text-white font-bold text-xl mb-4`
  - Embed container: `aspect-video w-full overflow-hidden rounded-lg [&_iframe]:w-full [&_iframe]:h-full`
  - Close button: top-right `X` icon using `lucide-react` (already installed)

### `Navbar` (modified)
- File: `src/components/ui/navbar.tsx`
- Props: none
- State: `isMenuOpen: boolean`
- Behavior: Unchanged logic. Brand updated to "Mike DeHart". Portfolio link added to both desktop and mobile menus.
- Key UI changes:
  - Brand `<span>`: `"Mike DeHart"` (was `"One Shot"`)
  - Desktop: add `<Link to="/portfolio"><Button variant="ghost">Portfolio</Button></Link>` after existing Home link
  - Mobile drawer: add `<Link to="/portfolio" ...>Portfolio</Link>` below Home link

---

## 6. Environment Variables

**Client-side (`.env.local`):**
```
VITE_CONVEX_URL=https://your-deployment.convex.cloud
VITE_CHALLENGE_ID=one-shot-showcase
```

**Convex server (set via CLI):**
```bash
npx convex env set GETIMG_AI_API_KEY sk-...
npx convex env set PROJECT_API_SECRET your-long-random-secret
```

**Not required for this build** (template vars already in Convex if previously set — leave untouched):
`OPENAI_API_KEY`, `RESEND_API_KEY`, `RESEND_FROM`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`

---

## 7. Build Sequence

1. Edit `convex/schema.ts` — add `projects` table with `by_launchDate` index
2. Create `convex/projects.ts` — `list` query + `insert` internalMutation
3. Create `convex/ingestProject.ts` — `"use node"` HTTP action with full ingestion logic
4. Edit `convex/http.ts` — register `POST /api/projects` route pointing to the handler from step 3
5. Edit `src/components/ui/navbar.tsx` — update brand name, add Portfolio links
6. Replace `src/pages/Index.tsx` — full resume/bio page with all five sections and verbatim copy
7. Create `src/components/VideoModal.tsx` — Radix Dialog modal for embed code
8. Create `src/components/ProjectCard.tsx` — project card component
9. Create `src/pages/Portfolio.tsx` — gallery page with live query, skeletons, empty state, modal wiring
10. Edit `src/App.tsx` — remove gate/VoteATron, add `/portfolio` route
11. Create `.env.example` — document all vars
12. Run `npm run build` — verify exit 0

---

## 8. Test Criteria

- `npm run build` exits 0 with no TypeScript errors
- `npx convex codegen` exits 0 (generated types match schema)
- `/` renders all five resume sections with correct verbatim copy; "View My Experiments →" navigates to `/portfolio`
- `/portfolio` shows 6 animated skeleton cards while loading, then empty-state message "No projects yet — check back soon."
- `POST /api/projects` with wrong Bearer → HTTP 403
- `POST /api/projects` with missing `name`/`description`/`url`/`launchDate` → HTTP 400
- `POST /api/projects` with valid payload + correct Bearer → HTTP 201; new project card appears in gallery without page reload
- Project card with `videoEmbedCode` set → "Watch Video" button visible; clicking opens modal with embed rendered; Escape key / backdrop click closes it
- Project card without `videoEmbedCode` → no "Watch Video" button rendered
- Navbar: "Mike DeHart" brand; Home and Portfolio links visible on desktop; mobile hamburger reveals both links
- No unhandled console errors in production build (`npm run preview`)

---

## 9. Deployment Notes

**Convex HTTP action base URL** — The external pipeline must call the `.convex.site` domain (not `.convex.cloud`):
```
POST https://<deployment-name>.convex.site/api/projects
Authorization: Bearer <PROJECT_API_SECRET>
Content-Type: application/json
```

**`"use node"` directive** — `convex/ingestProject.ts` must have `"use node"` as its very first line. This enables `Buffer`, outbound `fetch`, and other Node.js APIs needed for base64 decoding and the getimg.ai HTTP call.

**Adding video embed codes post-launch** — Open Convex dashboard → Data → `projects` table → click a row → edit `videoEmbedCode` field, paste the VEED.io iframe snippet. The portfolio page will reflect the change in real time.

**Vercel deployment** — Standard Vite SPA. Set `VITE_CONVEX_URL` and `VITE_CHALLENGE_ID` in Vercel project environment variables. No `vercel.json` rewrites needed (React Router uses browser history; add a catch-all rewrite if 404s occur on direct navigation: `"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]`).

**getimg.ai model note** — The plan uses `stable-diffusion-xl/text-to-image`. If this endpoint is deprecated or unavailable, fall back to `flux-schnell/text-to-image` with the same payload shape. Check `https://api.getimg.ai/v1/models` for available models at build time.
