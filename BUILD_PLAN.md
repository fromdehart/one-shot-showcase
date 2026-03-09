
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
- Key changes: `list` query (newest-first, capped at 100, parallel URL resolution), `insert` internal mutation used by the HTTP action

### File: `convex/http.ts`
- Action: MODIFY
- Purpose: Add `POST /api/projects` route alongside the existing Telegram webhook route
- Key changes: Import `handler` from `./ingestProject` and register it; keep the Telegram route unchanged. Note: `convex/http.ts` already has `"use node"` at line 1 — do NOT add it again.

### File: `convex/ingestProject.ts`
- Action: CREATE
- Purpose: `"use node"` HTTP action that handles project ingestion end-to-end
- Key changes: Export as `export const handler = httpAction(async (ctx, request) => { ... })`; Bearer token auth, validated input, launchDate format check, url protocol check, getimg.ai call with explicit non-2xx and 429 handling, base64 → `Buffer` → `Blob` → `ctx.storage.store`, `ctx.runMutation(internal.projects.insert, ...)`

### File: `src/App.tsx`
- Action: MODIFY
- Purpose: Remove gate/VoteATron wiring, add `/portfolio` route, make both routes always-accessible
- Key changes: Delete `useGateAccess`, `GateScreen`, `VoteATron3000` usages; add `<Route path="/portfolio" element={<Portfolio />} />`; keep `ConvexProvider` + `BrowserRouter`

### File: `src/pages/Index.tsx`
- Action: MODIFY (full replacement)
- Purpose: Replace template scaffold with Mike's resume/bio page
- Key changes: Remove all AI-test / email-test UI; render all five resume sections (Hero, What I Care About, My Work, Outside of Work, Let's Build Something Interesting) using the verbatim copy; include `Navbar`; contact link uses `href="#" {/* TODO: replace with mailto: or LinkedIn URL */}`

### File: `src/pages/Portfolio.tsx`
- Action: CREATE
- Purpose: Project gallery page
- Key changes: `useQuery(api.projects.list)` → responsive grid of `ProjectCard` components; loading skeletons; empty state; `videoEmbedCode?.trim()` guard before passing to modal

### File: `src/components/ProjectCard.tsx`
- Action: CREATE
- Purpose: Individual project card with thumbnail, metadata, and actions
- Key changes: Renders thumbnail from storage URL, name, description, formatted launch date, "View Project" link, and conditional "Watch Video" button (only when `videoEmbedCode?.trim()` is non-empty)

### File: `src/components/VideoModal.tsx`
- Action: CREATE
- Purpose: Modal that renders raw VEED.io embed code
- Key changes: Receives `embedCode: string`; imports `Dialog`, `DialogContent`, `DialogTitle` from `@/components/ui/dialog` (the shadcn wrapper — NOT from `@radix-ui/react-dialog` directly); `DialogContent` receives `className="max-w-3xl"` to override default `max-w-lg`; shadcn's `DialogContent` provides its own overlay and built-in X close button — do NOT add a custom `DialogOverlay` or manual close button; renders embed via `dangerouslySetInnerHTML`

### File: `src/components/ui/navbar.tsx`
- Action: MODIFY
- Purpose: Add "Portfolio" nav link alongside "Home"; restyle for dark theme; update brand name
- Key changes:
  - Brand `<span>`: `"Mike DeHart"` (was `"One Shot"`)
  - Navbar background: change from `bg-white/95` to `bg-gray-950/95 border-b border-gray-800`; update all text/icon colors from dark-on-light to light-on-dark (`text-white`, `text-gray-300`, hover states using `text-gray-100`)
  - Desktop: add `<Link to="/portfolio"><Button variant="ghost">Portfolio</Button></Link>` after existing Home link
  - Mobile drawer: update drawer background to `bg-gray-950`; add `<Link to="/portfolio" ...>Portfolio</Link>` below Home link

### File: `vercel.json`
- Action: CREATE
- Purpose: Required SPA catch-all rewrite so direct navigation to `/portfolio` does not 404 on Vercel
- Key changes: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`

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
- Purpose: Return up to 100 projects ordered by `launchDate` descending (newest first), with a `thumbnailUrl` field resolved from storage in parallel
- Args: none
- Returns: `Array<{ _id, name, description, url, launchDate, thumbnailUrl: string | null, videoEmbedCode?: string }>`
- Logic:
  1. `const docs = await ctx.db.query("projects").withIndex("by_launchDate").order("desc").take(100)`
  2. Resolve all storage URLs in parallel: `const urls = await Promise.all(docs.map(doc => ctx.storage.getUrl(doc.thumbnailStorageId)))`
  3. Return `docs.map((doc, i) => ({ ...doc, thumbnailUrl: urls[i] }))` (`thumbnailUrl` may be `null` if storage entry is missing)
- Known limitation: Signed storage URLs have a TTL. A client on a long-lived live-query subscription may see images stop loading after the URL expires. A page refresh resolves this. Convex does not re-run queries on a timer, only on DB changes.

### `projects/insert` (internalMutation)
- Purpose: Write a new project record (called only from the HTTP action)
- Args: `{ name: string, description: string, url: string, launchDate: string, thumbnailStorageId: Id<"_storage">, videoEmbedCode?: string }`
- Returns: `Id<"projects">`
- Logic: `return await ctx.db.insert("projects", args)`

### `ingestProject` (HTTP action — `"use node"`)
- Purpose: `POST /api/projects` handler — full ingestion pipeline
- Export shape: `export const handler = httpAction(async (ctx, request) => { ... })`; imported in `http.ts` as `import { handler as ingestProject } from "./ingestProject"` and registered as `http.route({ path: "/api/projects", method: "POST", handler: ingestProject })`
- Args: raw `Request` object
- Returns: `Response`
- Logic:
  1. **Auth check** — Check `Authorization` header: must be `Bearer <value>` where `value === process.env.PROJECT_API_SECRET`; return `403` JSON response if mismatch or env var missing
  2. **Parse body** — `const { name, description, url, launchDate } = await request.json()`; return `400` if any required field (`name`, `description`, `url`, `launchDate`) is absent or not a string. Note: `videoEmbedCode` is intentionally NOT accepted via API — videos are added post-launch via the Convex dashboard.
  3. **Validate `launchDate` format** — `/^\d{4}-\d{2}-\d{2}$/.test(launchDate)`; return `400` with message `"launchDate must be ISO format YYYY-MM-DD"` if it fails
  4. **Validate `url` protocol** — `url.startsWith("http")`; return `400` with message `"url must begin with http"` if it fails
  5. **Build image prompt** — `"Modern startup concept illustration for an AI project called '${name}': ${description}. Clean product launch thumbnail, 16:9 landscape, vibrant gradient, minimal UI style."`
  6. **Call getimg.ai** — `POST https://api.getimg.ai/v1/stable-diffusion-xl/text-to-image` with header `Authorization: Bearer ${process.env.GETIMG_AI_API_KEY}` and body `{ prompt, width: 1024, height: 576, output_format: "jpeg" }`. **Verify the exact response field name against the getimg.ai API docs before coding** — the field is assumed to be `image` (a base64 string); if the API uses a different field name (e.g., `b64_json`, `data`), update accordingly.
  7. **Handle getimg.ai errors** — If `!imgRes.ok`:
     - If `imgRes.status === 429`: return `429` with `{ error: "getimg.ai rate limit exceeded — retry after a moment" }`
     - Otherwise: read error body as text and return `502` with `{ error: "getimg.ai error", detail: <body text> }`
  8. **Decode image** — `const { image: base64 } = await imgRes.json()`; `const buffer = Buffer.from(base64, "base64")`
  9. **Store image** — `const thumbnailStorageId = await ctx.storage.store(new Blob([buffer], { type: "image/jpeg" }))`
  10. **Insert record** — `await ctx.runMutation(internal.projects.insert, { name, description, url, launchDate, thumbnailStorageId })`
  11. **Return success** — `new Response(JSON.stringify({ success: true }), { status: 201, headers: { "Content-Type": "application/json" } })`
  12. **Error wrapper** — Entire body wrapped in `try/catch`; on caught error return `500` with `{ error: message }`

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
  - **Let's Build Something Interesting** — Verbatim closing paragraph; contact anchor uses `href="#" {/* TODO: replace with mailto: or LinkedIn URL */}` so the placeholder is visible and not forgotten post-launch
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
  - `onWatchVideo` callback sets `modalProject` using `videoEmbedCode?.trim()` (guard against whitespace-only values); `<VideoModal>` rendered when `modalProject` is non-null with `onClose={() => setModalProject(null)}`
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
- Behavior: Stateless display component. Launch date formatted as `"Mar 9, 2026"` using `new Date(launchDate + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })` (time appended to avoid timezone-off-by-one). "View Project" opens `url` in new tab (`target="_blank" rel="noopener noreferrer"`). "Watch Video" only rendered when `videoEmbedCode?.trim()` is a non-empty string — guards against whitespace-only dashboard entries.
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
- **Security note**: `videoEmbedCode` is editable via the Convex dashboard with no server-side validation. A malicious `<script>` tag stored there would execute in the browser. This field must only ever contain trusted VEED.io iframe snippets. Do not expose dashboard write access to untrusted parties. If this becomes a concern, add DOMPurify sanitization before rendering.
- Key UI:
  - Import `Dialog`, `DialogContent`, `DialogTitle` from `@/components/ui/dialog` (the shadcn wrapper — NOT from `@radix-ui/react-dialog` directly). The shadcn `DialogContent` already renders its own overlay and built-in X close button — do NOT add a custom `DialogOverlay` or a separate close button, as that would produce a double overlay and duplicate close controls.
  - `<DialogContent className="max-w-3xl bg-gray-900 rounded-2xl p-6">` — the `max-w-3xl` overrides shadcn's default `max-w-lg`
  - `<DialogTitle className="text-white font-bold text-xl mb-4">{projectName}</DialogTitle>`
  - Embed container: `<div className="aspect-video w-full overflow-hidden rounded-lg [&_iframe]:w-full [&_iframe]:h-full" dangerouslySetInnerHTML={{ __html: embedCode }} />`

### `Navbar` (modified)
- File: `src/components/ui/navbar.tsx`
- Props: none
- State: `isMenuOpen: boolean`
- Behavior: Unchanged logic. Brand updated to "Mike DeHart". Portfolio link added to both desktop and mobile menus. Entire color scheme updated for dark theme.
- Key UI changes:
  - Navbar background: `bg-gray-950/95 backdrop-blur border-b border-gray-800` (was `bg-white/95`)
  - Brand `<span>`: `"Mike DeHart"` (was `"One Shot"`); color `text-white`
  - All nav text/icon colors: change from dark-on-light to `text-gray-300` with hover `text-white`
  - Desktop: add `<Link to="/portfolio"><Button variant="ghost">Portfolio</Button></Link>` after existing Home link; button text `text-gray-300 hover:text-white`
  - Mobile drawer background: `bg-gray-950` (was white/light); drawer link text `text-gray-300 hover:text-white`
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
2. Create `convex/projects.ts` — `list` query (parallel URL resolution, `.take(100)`) + `insert` internalMutation
3. Create `convex/ingestProject.ts` — `"use node"` HTTP action exported as `handler`; full ingestion logic with input validation, error handling, and 429 passthrough
4. Edit `convex/http.ts` — import `{ handler as ingestProject }` from `"./ingestProject"`; register `POST /api/projects` route; keep Telegram route unchanged; do NOT add `"use node"` (already present at line 1)
5. Edit `src/components/ui/navbar.tsx` — update brand name to "Mike DeHart", restyle for dark theme (`bg-gray-950/95`, `text-gray-300`/`text-white`), add Portfolio links in desktop nav and mobile drawer
6. Replace `src/pages/Index.tsx` — full resume/bio page with all five sections and verbatim copy; contact link `href="#"` with TODO comment
7. Create `src/components/VideoModal.tsx` — import from `@/components/ui/dialog`; `className="max-w-3xl"` on `DialogContent`; no custom overlay or close button
8. Create `src/components/ProjectCard.tsx` — project card component; `videoEmbedCode?.trim()` guard on "Watch Video" button
9. Create `src/pages/Portfolio.tsx` — gallery page with live query, skeletons, empty state, modal wiring; `videoEmbedCode?.trim()` guard before setting modal state
10. Edit `src/App.tsx` — remove gate/VoteATron, add `/portfolio` route
11. Create `vercel.json` — `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
12. Create `.env.example` — document all vars
13. Run `npm run build` — verify exit 0

---

## 8. Test Criteria

- `npm run build` exits 0 with no TypeScript errors
- `npx convex codegen` exits 0 (generated types match schema)
- `/` renders all five resume sections with correct verbatim copy; "View My Experiments →" navigates to `/portfolio`
- `/portfolio` shows 6 animated skeleton cards while loading, then empty-state message "No projects yet — check back soon."
- Direct browser navigation to `/portfolio` (no client-side routing) does not 404 on Vercel (verified by `vercel.json` rewrite)
- `POST /api/projects` with wrong Bearer → HTTP 403
- `POST /api/projects` with missing `name`/`description`/`url`/`launchDate` → HTTP 400
- `POST /api/projects` with `launchDate: "March 9, 2026"` → HTTP 400 with ISO format error message
- `POST /api/projects` with `url: "ftp://example.com"` → HTTP 400 with protocol error message
- `POST /api/projects` with valid payload + correct Bearer → HTTP 201; new project card appears in gallery without page reload
- getimg.ai 429 response → API returns HTTP 429 (not 500)
- Project card with `videoEmbedCode` set to a non-empty, non-whitespace string → "Watch Video" button visible; clicking opens modal with embed rendered; Escape key / backdrop click closes it; modal has exactly one overlay and one close button (from shadcn)
- Project card with `videoEmbedCode` set to `"   "` (whitespace only) → no "Watch Video" button rendered
- Project card without `videoEmbedCode` → no "Watch Video" button rendered
- Navbar: "Mike DeHart" brand on dark (`bg-gray-950`) background; Home and Portfolio links visible on desktop; mobile hamburger reveals both links; no white flash / color mismatch
- No unhandled console errors in production build (`npm run preview`)

---

## 9. Deployment Notes

**Convex HTTP action base URL** — The external pipeline must call the `.convex.site` domain (not `.convex.cloud`):
```
POST https://<deployment-name>.convex.site/api/projects
Authorization: Bearer <PROJECT_API_SECRET>
Content-Type: application/json
```

**`"use node"` directive** — `convex/ingestProject.ts` must have `"use node"` as its very first line. This enables `Buffer`, outbound `fetch`, and other Node.js APIs needed for base64 decoding and the getimg.ai HTTP call. Note: `convex/http.ts` already has `"use node"` at line 1 — do NOT add it a second time when modifying that file.

**`ingestProject.ts` export and registration** — The file must export the handler as a named `httpAction` export:
```ts
export const handler = httpAction(async (ctx, request) => { ... });
```
In `http.ts`:
```ts
import { handler as ingestProject } from "./ingestProject";
http.route({ path: "/api/projects", method: "POST", handler: ingestProject });
```

**`videoEmbedCode` API contract** — The `POST /api/projects` endpoint intentionally does not accept `videoEmbedCode`. Videos are added post-launch via the Convex dashboard: Data → `projects` table → click a row → edit `videoEmbedCode` field, paste the VEED.io iframe snippet. The portfolio page will reflect the change in real time.

**`videoEmbedCode` security** — This field is rendered via `dangerouslySetInnerHTML`. Only paste trusted VEED.io iframe snippets. Do not grant Convex dashboard access to untrusted parties. If untrusted input becomes a concern, integrate DOMPurify before rendering.

**Vercel deployment** — `vercel.json` with a catch-all SPA rewrite is required (not optional). Without it, direct navigation to `/portfolio` returns Vercel's 404 page because there is no static file at that path. Set `VITE_CONVEX_URL` and `VITE_CHALLENGE_ID` in Vercel project environment variables.

**Convex storage URL TTL** — `ctx.storage.getUrl()` returns signed URLs with an expiration. A client on a long-lived live-query subscription may see images fail to load after the URLs expire. Convex re-runs queries on DB changes, not on a timer. A page refresh resolves expired URLs. No mitigation is planned; document this behavior if users report it.

**getimg.ai model and response shape** — Before writing `ingestProject.ts`, verify the exact JSON response field name at `https://api.getimg.ai/v1/models` and in the API docs. The plan assumes `{ image: "<base64>" }`. If the field name differs (e.g., `b64_json`), update the destructuring in step 8 of the ingestion logic accordingly. If the `stable-diffusion-xl/text-to-image` endpoint is unavailable, fall back to `flux-schnell/text-to-image` with the same payload shape.

