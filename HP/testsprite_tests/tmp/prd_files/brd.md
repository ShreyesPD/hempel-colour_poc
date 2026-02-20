# Hempel Colour Visualizer — Business Requirements Document (Draft)

**Document version:** Draft 1.0  
**Date:** 20 February 2026  
**Status:** Draft — derived from codebase and existing docs (`docs/flow.html`, `docs/status.html`)

---

## 1. Executive Summary

The **Hempel Colour Visualizer** is an AI-powered paint colour visualization tool. End users upload a photo of a room, optionally segment walls/surfaces with AI, and preview Hempel paint colours on those surfaces in real time. The product serves both consumer discovery (try colours at home) and B2B use (e.g. specifiers, showrooms) by surfacing the Hempel colour catalogue and enabling visual try-before-you-buy.

---

## 2. Business Objectives

| Objective | Description |
|-----------|-------------|
| **Increase colour discovery** | Let users browse and search Hempel palettes and colours by name, SKU, family, and finish. |
| **Reduce purchase uncertainty** | Allow users to see how a colour will look in their own space before buying. |
| **Support brand consistency** | Expose official colour data (hex, RGB, LAB, LRV, finish) and palette/collection structure. |
| **Enable future self-service** | Lay foundation for AI segmentation, colour matching, user projects, and sharing (Phase 2). |

---

## 3. Stakeholders & Users

| Role | Description |
|------|-------------|
| **End user (consumer)** | Homeowner or decorator who wants to try Hempel colours in a room photo. |
| **B2B user** | Specifier, architect, or showroom staff using the tool for client presentations. |
| **Content / admin** | Internal users managing palettes and colours via Payload CMS (when enabled). |
| **Development / ops** | Team maintaining API, frontend, DB, and CI/CD. |

---

## 4. Scope

### 4.1 In Scope (Current & Near-Term)

- **Web SPA:** React 19 app (Vite) with routing (Home, Visualizer, 404).
- **Colour catalogue:** List/browse colours and palettes from API; filter by family, collection, finish; search by name/SKU; recent colours (persisted).
- **Image upload & validation:** Drag-and-drop or file picker; type (JPEG/PNG) and size validation; minimum dimensions (e.g. 640×480); optional resize to max working resolution (e.g. 2048px).
- **Canvas experience:** Display uploaded image on Fabric.js canvas; zoom (0.25×–4×), pan, fit-to-screen; before/after overlay toggle.
- **Surfaces & colour application:** Concept of “surfaces” (e.g. walls) with labels; apply selected Hempel colour to a surface; undo/redo for colour changes; reset visualizer (clear image and state).
- **Sample gallery:** Optional pre-defined sample room images for quick try-out without upload.
- **REST API:** Health, palettes (list, get by id), colours (list with filters/pagination, get by SKU); consistent JSON envelope with `data`, `meta`, optional `errors`.
- **Data persistence:** PostgreSQL (palettes, colours, media, admin users); Drizzle ORM; optional Payload CMS for admin content.
- **Quality & delivery:** Unit tests (Vitest), E2E (Playwright), lint/typecheck/format in CI; no push/commit without explicit authorization.

### 4.2 Out of Scope (or Deferred)

- **AI segmentation (click-to-segment):** Planned (e.g. ONNX/SAM2) but not yet wired in the UI; segmentation service URL is configurable for future use.
- **Colour matching API:** Endpoint path exists in constants (`/api/v1/colours/match`); feature flag `ENABLE_COLOUR_MATCHING=false` — deferred.
- **User projects & sharing:** Feature flag `ENABLE_USER_PROJECTS=false` — Phase 2.
- **Object storage (S3/Cloudinary):** Env placeholders only; not wired.
- **Authentication for end users:** No login/signup for the public visualizer in current scope; admin auth is via Payload.

---

## 5. Functional Requirements

### 5.1 Navigation & Routing

- **FR-NAV-1:** Application has a root layout and routes: Home (`/`), Visualizer (`/visualizer`), and catch-all 404.
- **FR-NAV-2:** Home page presents value proposition and a clear CTA (e.g. “Get Started”) to the Visualizer.
- **FR-NAV-3:** Visualizer is the main workspace for upload, canvas, and colour application.

### 5.2 Image Upload & Validation

- **FR-UPLOAD-1:** User can upload an image via drag-and-drop or file input.
- **FR-UPLOAD-2:** Accepted formats: JPEG, PNG (from shared constants).
- **FR-UPLOAD-3:** Image must meet minimum dimensions (e.g. 640×480); otherwise show a clear error (e.g. `ImageTooSmallError`).
- **FR-UPLOAD-4:** Images exceeding max working resolution (e.g. 2048px) are resized proportionally for performance; EXIF orientation respected.
- **FR-UPLOAD-5:** While processing, show loading/processing state; on failure, show actionable error message.

### 5.3 Canvas & View

- **FR-CANVAS-1:** Uploaded image is displayed on a canvas (Fabric.js) centered and scaled to fit.
- **FR-CANVAS-2:** User can zoom in/out (e.g. 0.25×–4×) and pan; “fit to screen” resets zoom/pan.
- **FR-CANVAS-3:** Before/after overlay toggle to compare original vs current (colour-applied) view.
- **FR-CANVAS-4:** Keyboard shortcuts supported where defined (e.g. undo/redo, zoom, etc.).

### 5.4 Colour Browsing & Search

- **FR-COLOUR-1:** User can browse colours from the API (paginated list) and by palette.
- **FR-COLOUR-2:** Filter colours by family (e.g. Blues, Neutrals) and finish (matte, satin, gloss, semi-gloss).
- **FR-COLOUR-3:** Search colours by name or SKU (client-side filter on top of API data when applicable).
- **FR-COLOUR-4:** Selected colour is highlighted; optional “recent colours” list (persisted, e.g. last 15).
- **FR-COLOUR-5:** Colour detail view shows sufficient information (e.g. name, SKU, hex, finish) and an “Apply” action when in visualizer context.

### 5.5 Colour Application & Surfaces

- **FR-APPLY-1:** User can select a “surface” (e.g. wall) and apply the selected Hempel colour to it.
- **FR-APPLY-2:** Applied colour is reflected on the canvas (state stored in visualizer store).
- **FR-APPLY-3:** Undo/redo for colour application steps (bounded history, e.g. last 20 steps).
- **FR-APPLY-4:** “Reset” clears the image and all visualizer state (surfaces, zoom, pan, undo/redo).

### 5.6 Sample Gallery

- **FR-SAMPLE-1:** When no image is loaded, show a gallery of sample room images (e.g. living room, bedroom, kitchen) that the user can click to load into the visualizer.

### 5.7 API

- **FR-API-1:** `GET /api/v1/health` returns service status, version, and timestamp.
- **FR-API-2:** `GET /api/v1/palettes` returns list of active palettes; `GET /api/v1/palettes/:id` returns a palette with its colours.
- **FR-API-3:** `GET /api/v1/colours` supports query params: family, collection, finish, active, page, limit; response includes pagination meta.
- **FR-API-4:** `GET /api/v1/colours/:id` returns a single colour by SKU; 404 when not found.
- **FR-API-5:** All API responses use a consistent envelope: `data`, `meta` (timestamp, optional pagination), optional `errors` (code, message).
- **FR-API-6:** Input validation (e.g. Zod) and structured error responses (4xx/5xx) with no sensitive data in 5xx messages.

### 5.8 Data & Admin (Payload CMS)

- **FR-DATA-1:** Palettes and colours are stored in PostgreSQL (Drizzle schema: palettes, colours, media, admin_users).
- **FR-DATA-2:** Colour attributes include: sku, name, paletteId, hex, rgb, lab, lrv, finish, tags, active, sortOrder.
- **FR-DATA-3:** Payload CMS is available for admin content management (env-gated); collections: Colours, Palettes, AdminUsers, Media.

---

## 6. Non-Functional Requirements

- **NFR-1 Performance:** Image processing (resize, orientation) runs client-side where possible; working resolution capped to avoid excessive memory/CPU.
- **NFR-2 Compatibility:** Target modern browsers; Node 22+ and pnpm 10+ for tooling.
- **NFR-3 Security:** No commit/push to GitHub without explicit authorization; secrets in `.env`; 5xx responses do not leak internals.
- **NFR-4 Observability:** Structured logging and health endpoint for ops; env-based log level.
- **NFR-5 Testability:** Unit tests (Vitest), E2E (Playwright), high coverage target on new logic; CI runs lint, typecheck, format check, test, build, e2e.
- **NFR-6 Maintainability:** Monorepo (Turborepo), shared types/schemas in `packages/shared`, consistent code style (Biome, ESLint).

---

## 7. Data Model (Summary)

| Entity | Purpose |
|--------|---------|
| **Palettes** | Collections (name, description, season, launchDate, active, sortOrder). |
| **Colours** | Paint colours (sku, name, paletteId, hex, rgb, lab, lrv, finish, tags, active, sortOrder). |
| **Media** | Assets (title, alt, mimeType, filename, url, dimensions). |
| **Admin users** | Payload CMS admin (email, name, passwordHash, role). |
| **Surfaces** | Client-side only: id, label, colour (applied Hempel colour). |

Colour identifiers in API: numeric `id` in DB; `sku` used for public-facing lookup (`/colours/:id` by SKU). Shared types use `id` as string for frontend consistency.

---

## 8. User Flows (High Level)

1. **Land on Home** → Read value prop → Click “Get Started” → Navigate to Visualizer.
2. **Visualizer without image** → See upload zone + sample gallery → Upload file or pick sample → Image processed and shown on canvas.
3. **Canvas ready** → Zoom/pan, optionally toggle before/after → Open colour panel → Browse/search/filter colours → Select surface → Select colour → Apply → Undo/redo as needed → Reset to start over.
4. **Colour panel** → Use palettes and filters → Search by name/SKU → Click colour → View detail → Apply (if surface selected).

---

## 9. Integration Points

- **Frontend ↔ API:** REST over JSON; base URL from `VITE_API_BASE_URL` (e.g. `http://localhost:3001/api/v1`); Vite proxy in dev.
- **API ↔ Database:** Drizzle ORM, PostgreSQL; connection via `DATABASE_URL`.
- **Payload CMS:** Same PostgreSQL DB; env-gated plugin; `PAYLOAD_SECRET` required when enabled.
- **Future:** Segmentation service (`SEGMENTATION_SERVICE_URL`), S3/Cloudinary (env placeholders), colour matching and user projects (feature flags).

---

## 10. Constraints & Assumptions

- **Constraints:** Node 22+, pnpm 10+, Docker for PostgreSQL in dev; no unauthorized git push/commit.
- **Assumptions:** Colour and palette data are managed internally (seed/migrations or Payload); end users do not log in for the core visualizer flow; AI segmentation will be added in a later milestone; Phase 2 (colour matching, projects, sharing) is deferred.

---

## 11. Milestones (from Existing Status)

| Milestone | Goal | Notes |
|-----------|------|--------|
| **M1** | Foundation & scaffolding | Monorepo, CI, routing, stores — largely complete. |
| **M2** | Canvas & upload | Photo upload, Fabric.js canvas, zoom/pan — complete. |
| **M3** | AI segmentation | ONNX/SAM2, click-to-segment — not started / partial. |
| **M4** | Palette & CMS | Admin CMS, colour API, palette panel — largely complete. |
| **M5** | Colour application | Apply to surface, blending, preview — partial. |
| **M6** | Polish & export | Responsive, before/after, download, a11y — partial. |
| **M7** | Testing & QA | E2E, cross-browser, perf, security, staging — partial. |
| **M8** | Production launch | Deploy, monitor, go-live — not started. |
| **P2** | Phase 2 | Colour matching, user projects, sharing — not started. |

---

## 12. Success Criteria

- Users can upload a room photo, see it on the canvas, and apply Hempel colours to defined surfaces with undo/redo and before/after.
- Users can discover colours via palettes, search, and filters and see accurate colour data (hex, finish, etc.).
- API is stable, validated, and documented by behavior (and tests); health check supports monitoring.
- All CI steps (lint, typecheck, format, test, build, e2e) pass; no regressions on existing flows.
- Documentation (README, dev_documentation.txt, this BRD) is updated when features or contracts change.

---

## 13. Glossary

| Term | Definition |
|------|------------|
| **Palette** | A collection of colours (e.g. “Spring 2026”); stored as `palettes` in DB. |
| **Colour** | A single paint colour with SKU, name, hex, RGB, LAB, LRV, finish. |
| **Surface** | A logical region (e.g. wall) in the visualizer to which a colour can be applied. |
| **LRV** | Light Reflectance Value (0–100). |
| **Finish** | Matte, satin, gloss, semi-gloss. |
| **Visualizer** | The main app view: upload, canvas, surfaces, colour panel, toolbar. |

---

## 14. Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| Draft 1.0 | 20 Feb 2026 | — | Initial draft from codebase and docs. |

---

*This BRD is a draft derived from the current codebase, `docs/flow.html`, and `docs/status.html`. It should be reviewed by product and engineering and updated as scope or implementation changes.*
