# Critique 1

## Critical Issues (must fix before build)

- **Navbar color scheme mismatch**: The existing `navbar.tsx` uses `bg-white/95` with dark text. The site is dark-themed (`bg-gray-950 text-white`). A white navbar on a dark page will be visually broken. → The Navbar modification step must also update the background to `bg-gray-950/95 border-gray-800` and text/icon colors accordingly.

- **`vercel.json` SPA rewrite is required, not optional**: The plan says "add a catch-all rewrite if 404s occur." With React Router's `BrowserRouter`, direct navigation to `/portfolio` on Vercel ALWAYS 404s without a rewrite — it's structural, not intermittent. → Make `vercel.json` a required build step: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.

- **`VideoModal` should import from `src/components/ui/dialog.tsx`, not `@radix-ui/react-dialog` directly**: The plan says to use `@radix-ui/react-dialog` primitives, but the shadcn wrapper at `src/components/ui/dialog.tsx` already exports all needed components. More critically, the shadcn `DialogContent` already renders its own `DialogOverlay` and a built-in X close button internally — manually composing those will create a double overlay and a second close button. → Import from `@/components/ui/dialog`, pass `className="max-w-3xl"` to `DialogContent` to override the default `max-w-lg`, and omit the custom close button (it's built in).

- **getimg.ai response field name unverified**: The plan assumes response shape `{ image: "<base64>" }`. If the field name differs (e.g., `b64_json`, `data`), `Buffer.from(undefined, "base64")` throws a cryptic error swallowed as a 500. → Before building `ingestProject.ts`, verify the exact response shape against the API docs. Also add an explicit non-2xx check: if `!response.ok`, read and forward the error body before attempting to parse `image`.

- **`ingestProject.ts` export shape not specified**: The plan describes the handler but doesn't say how it's exported. `http.ts` needs an `httpAction(...)` return value, not a plain async function. → Specify: `export const handler = httpAction(async (ctx, request) => { ... })` in `ingestProject.ts`; in `http.ts`: `import { handler as ingestProject } from "./ingestProject"` and `http.route({ path: "/api/projects", method: "POST", handler: ingestProject })`.

---

## Architecture Concerns

- **Sequential storage URL resolution in `projects/list`**: The plan says "For each doc, call `ctx.storage.getUrl(...)`" — a serial loop. With 20+ projects this adds latency proportional to N. → Use `Promise.all(docs.map(doc => ctx.storage.getUrl(doc.thumbnailStorageId)))`.

- **No query limit on `projects.list`**: `.collect()` with no limit fetches every project ever added. → Add `.take(100)` or document the known limitation.

- **Convex storage URLs expire**: `ctx.storage.getUrl()` returns signed URLs with a TTL. A client on a long-lived live-query subscription will see images break when URLs expire. Convex re-runs queries on DB changes but not on a timer. → Document this; note that a page refresh resolves it.

- **`dangerouslySetInnerHTML` without Content-Security-Policy**: The `videoEmbedCode` field is editable directly in the Convex dashboard with no validation. A `<script>` tag stored there executes in the browser. → Either sanitize with DOMPurify before rendering, or restrict `script-src` via a CSP header. At minimum, document that this field must only contain trusted iframe snippets.

---

## Missing Pieces

- **`vercel.json`**: Not listed in the build sequence at all. Must be added as a required step (see critical issue above).

- **Navbar dark-theme restyling**: Listed as a modification but "Key UI changes" only mentions brand name and links — color scheme change is absent. The builder will ship a white navbar on a dark site.

- **`videoEmbedCode` not accepted in `POST /api/projects`**: The `insert` mutation accepts it, but `ingestProject.ts` only parses `{ name, description, url, launchDate }`. This is consistent with user intent ("I'll provide manually later") but is not stated explicitly in section 4. → Add one sentence to the API contract noting this is intentional; videos are added post-launch via the Convex dashboard.

- **getimg.ai error response handling**: If getimg.ai returns non-2xx, the code attempts to parse the error body as `{ image: "..." }`, fails at `Buffer.from(undefined, "base64")`, and returns a generic 500 with the actual API error lost. → Check `!imgRes.ok` before parsing and throw a descriptive error with the API response body.

- **Contact link is `href="#"`**: The "Let's Build Something Interesting" section will silently do nothing on click. → Leave a `// TODO: replace with mailto: or LinkedIn URL` comment so it isn't forgotten post-launch.

---

## Edge Cases Not Handled

- **`launchDate` format not validated**: If the caller sends `"March 9, 2026"` or `"09/03/2026"`, `new Date(launchDate + "T00:00:00")` produces `Invalid Date` visible in the card. → Add `/^\d{4}-\d{2}-\d{2}$/.test(launchDate)` check in the HTTP action; return 400 if it fails.

- **getimg.ai 429 rate limit indistinguishable from 500**: Rapid project submissions will be rate-limited; the caller's pipeline can't distinguish a transient rate limit from a server bug. → Check `imgRes.status === 429` explicitly and return 429 to the caller.

- **Empty/whitespace `videoEmbedCode`**: If someone stores `"   "` via the dashboard, the "Watch Video" button renders with a blank modal. → Use `videoEmbedCode?.trim()` before rendering the button and in the modal.

- **`url` field protocol not validated**: No check that the URL starts with `http`. → Add `url.startsWith("http")` check in the HTTP action; return 400 otherwise.

- **`http.ts` already has `"use node"` at line 1**: Confirmed in source. The builder should know this so they don't add it again when modifying the file. Not a bug, but worth noting to avoid confusion.

---

## Overall Risk Level

**MEDIUM** — The core architecture (schema + HTTP action + live query gallery) is sound and well-scoped. All critical issues are fixable before any code is written. The highest-uncertainty item is the getimg.ai response format — confirm the exact field name from the API docs before writing `ingestProject.ts` or the entire thumbnail pipeline will fail silently.
