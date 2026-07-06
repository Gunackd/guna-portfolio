## Goal
Convert this TanStack Start project into a plain **Vite + React (single page, no router)** app, replacing the current setup in place. Preserve the current portfolio UI, styles, assets, and EmailJS contact form behavior exactly.

## Steps

1. **Reset Vite + React scaffold**
   - Replace `vite.config.ts` with a standard Vite React config using `@vitejs/plugin-react` and `@tailwindcss/vite` (Tailwind v4), keeping the `@` → `src` path alias.
   - Add `index.html` at project root with `<div id="root">`, the correct `<title>`, meta description, OG/Twitter tags, favicon, and Google Fonts `<link>` tags (Inter + Space Grotesk) — mirroring what `__root.tsx` currently sets.
   - Update `package.json` scripts to `vite` / `vite build` / `vite preview`.

2. **Remove TanStack Start**
   - Uninstall `@tanstack/react-start`, `@tanstack/react-router`, `@lovable.dev/vite-tanstack-config`, nitro/cloudflare-related deps.
   - Delete `src/routes/`, `src/router.tsx`, `src/routeTree.gen.ts`, `src/start.ts`, `src/server.ts`, `src/lib/error-page.ts`, `src/lib/lovable-error-reporting.ts` (server-side pieces no longer needed).

3. **New React entry**
   - Create `src/main.tsx`: mounts `<App />` into `#root`, imports `./styles.css`, sets up `QueryClientProvider` (keep react-query since it's already installed) and the Sonner `<Toaster />`.
   - Create `src/App.tsx`: renders the portfolio page (moved from the current `src/routes/index.tsx`), unchanged UI/logic including the EmailJS `emailjs.send(...)` handler and Zod validation.

4. **Keep styles and assets intact**
   - `src/styles.css` stays as-is (Tailwind v4 `@import "tailwindcss"` + design tokens).
   - `src/assets/guna-portrait.jpg` and all shadcn UI components under `src/components/ui/` stay unchanged.
   - `src/hooks/use-mobile.tsx` and `src/lib/utils.ts` stay.

5. **Verify**
   - Dev server boots, the page renders identically, portrait image loads, and submitting the contact form still calls EmailJS with the same service/template/public key.

## Technical details

- Stack after migration: React 19 + Vite 7 + Tailwind CSS v4 + shadcn/ui + TanStack Query + Sonner + `@emailjs/browser` + Zod + `react-hook-form`.
- No routing library added — it's a single-page site with in-page hash anchors already.
- SEO metadata moves from route `head()` into static tags in `index.html`.
- EmailJS credentials remain hardcoded client-side as they were (public key is safe to expose per EmailJS design).

## Out of scope

- No visual redesign, no content changes, no new features.
- No backend / Lovable Cloud.
- No SSR (that's the whole point of moving off TanStack Start).

## Heads-up

Lovable's platform is optimized for the TanStack Start template. After this migration, some Lovable-specific SSR/edge features (server functions, `/api/*` routes, SSR previews) won't be available in this project. The app will still build, preview, and publish as a static SPA.
