
# Revisions to BUILD_PLAN

## Critical Issues Fixed

### 1. Navbar dark-theme restyling (was missing entirely)
**Section 2 / Section 5 / Build Sequence step 5**
Added explicit dark-theme color changes to the Navbar modification: background changed from `bg-white/95` to `bg-gray-950/95 backdrop-blur border-b border-gray-800`; all text/icon colors updated from dark-on-light to `text-gray-300`/`text-white`; mobile drawer background set to `bg-gray-950`. The original plan listed the Navbar as a modification but only mentioned brand name and link additions — the builder would have shipped a white navbar on a dark site.

### 2. `vercel.json` made required (was optional / missing from build sequence)
**Section 2 / Build Sequence step 11 / Section 9**
`vercel.json` promoted from a footnoted suggestion to a required build artifact (step 11 in sequence). With `BrowserRouter`, direct navigation to `/portfolio` on Vercel always 404s without a catch-all rewrite — it is structural, not intermittent. File entry added to Section 2. Deployment note updated to say "required (not optional)". Test criterion added: "Direct browser navigation to `/portfolio` does not 404 on Vercel."

### 3. `VideoModal` imports from `@/components/ui/dialog`, not `@radix-ui/react-dialog`
**Section 2 / Section 5 (VideoModal)**
Import source changed to `@/components/ui/dialog`. Explicit instructions added to NOT add a custom `DialogOverlay` or close button — shadcn's `DialogContent` already includes both; composing them manually would produce a double overlay and a duplicate X button. Added `className="max-w-3xl"` on `DialogContent` to override the default `max-w-lg`.

### 4. getimg.ai response field pre-verification and error handling
**Section 4 (ingestProject logic)**
Added explicit instruction: verify the exact JSON response field name against the API docs before coding, since the plan assumes `image` but the actual field could differ. Added explicit non-2xx check: if `!imgRes.ok`, distinguish 429 (rate limit → return 429 to caller) from other errors (read body as text → return 502 with detail). This prevents `Buffer.from(undefined, "base64")` from producing a cryptic swallowed error.

### 5. `ingestProject.ts` export shape specified
**Section 4 (ingestProject) / Section 2 / Section 9**
Export shape now explicitly specified: `export const handler = httpAction(async (ctx, request) => { ... })`. Corresponding `http.ts` import and route registration spelled out: `import { handler as ingestProject } from "./ingestProject"` + `http.route({ path: "/api/projects", method: "POST", handler: ingestProject })`. This is in both Section 4 and the new Deployment Notes entry.

---

## Architecture Concerns Addressed

### 6. Parallel storage URL resolution in `projects/list`
**Section 4 (projects/list)**
Changed from serial per-doc loop to `Promise.all(docs.map(doc => ctx.storage.getUrl(doc.thumbnailStorageId)))`. Returns `docs.map((doc, i) => ({ ...doc, thumbnailUrl: urls[i] }))`.

### 7. Query limit on `projects.list`
**Section 4 (projects/list)**
Changed `.collect()` to `.take(100)`. Section heading updated to reflect the cap. Known limitation documented inline.

### 8. Convex storage URL TTL documented
**Section 4 (projects/list) / Section 9**
Added inline note: signed URLs expire; page refresh resolves; no timer-based mitigation planned. Repeated in Deployment Notes.

### 9. `dangerouslySetInnerHTML` security note
**Section 5 (VideoModal) / Section 9**
Added security note explaining that `videoEmbedCode` is rendered without sanitization and must only contain trusted VEED.io iframe snippets. Noted DOMPurify as a mitigation path if untrusted input becomes a concern. Repeated in Deployment Notes.

---

## Missing Pieces Added

### 10. `http.ts` `"use node"` pre-existing — do NOT re-add
**Section 2 / Build Sequence step 4 / Section 9**
Added a note everywhere `http.ts` is mentioned: it already has `"use node"` at line 1; the builder must not add it again.

### 11. `videoEmbedCode` intentionally absent from POST API — documented
**Section 4 (ingestProject logic step 2) / Section 9**
Added one explicit sentence: `videoEmbedCode` is not accepted via the API by design; videos are added post-launch via the Convex dashboard.

### 12. Contact link TODO comment
**Section 5 (Index) / unchanged in original**
Changed "placeholder `href="#"`" note to explicit code comment instruction: `href="#" {/* TODO: replace with mailto: or LinkedIn URL */}` so the placeholder is surfaced in code and not forgotten post-launch.

---

## Edge Cases Added

### 13. `launchDate` format validation
**Section 4 (ingestProject logic step 3)**
Added: `/^\d{4}-\d{2}-\d{2}$/.test(launchDate)` check; return 400 with `"launchDate must be ISO format YYYY-MM-DD"` if it fails. Test criterion added in Section 8.

### 14. `url` protocol validation
**Section 4 (ingestProject logic step 4)**
Added: `url.startsWith("http")` check; return 400 with `"url must begin with http"` if it fails. Test criterion added in Section 8.

### 15. getimg.ai 429 passthrough
**Section 4 (ingestProject logic step 7)**
Added explicit `imgRes.status === 429` branch returning 429 to caller, separate from generic non-2xx 502 handling. Test criterion added in Section 8.

### 16. Whitespace-only `videoEmbedCode` guard
**Section 5 (ProjectCard, Portfolio)**
Changed all `videoEmbedCode` truthiness checks to `videoEmbedCode?.trim()`. Portfolio's `onWatchVideo` callback now passes `videoEmbedCode?.trim()` to modal state. Test criterion added in Section 8 for whitespace-only value.
