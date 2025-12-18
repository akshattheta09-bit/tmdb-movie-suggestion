# Mini IMDb (TMDB) with Redux Toolkit

A Vite + React + TypeScript app styled with Tailwind and ready for shadcn/ui components. It fetches trending, popular, top-rated, and upcoming movies from TMDB, supports global search, detailed pages, and a Redux-powered watchlist. Includes a WebGL shader hero component under `src/components/ui`.

## Quick start
1. Install deps:
   ```bash
   npm install
   ```
2. Configure TMDB key:
   ```bash
   cp .env.example .env
   # add your TMDB key to VITE_TMDB_API_KEY
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview build

## Tech stack
- Vite + React 18 + TypeScript
- Redux Toolkit + React Redux
- React Router v6
- Tailwind CSS (dark mode enabled)
- lucide-react icons
- three.js shader component (`ShaderAnimation`)

## Project structure
```
src/
  app/              # store + typed hooks
  components/       # UI building blocks
    ui/             # shadcn-compatible components (shader-animation, demo)
  features/         # Redux slices (movies, search, watchlist)
  pages/            # Router pages
  services/         # TMDB client helpers
  types/            # Shared types
```

## shadcn/ui + Tailwind notes
- Components live in `src/components/ui` (already created). If your shadcn config defaults elsewhere, set it to this folder to keep a consistent design system.
- Initialize shadcn if you want to pull primitives:
  ```bash
  npx shadcn-ui@latest init
  ```
  Choose `src/components/ui` for the component path.
- Tailwind is configured in `tailwind.config.js` with `darkMode: "class"` and content paths for `src/**/*.{js,ts,jsx,tsx}`.

## Shader demo
- Core component: `src/components/ui/shader-animation.tsx`
- Example usage: `src/components/ui/demo.tsx`
- Dependency: `three` (already listed in package.json)

## TMDB configuration
- Place your API key in `.env` as `VITE_TMDB_API_KEY`.
- Endpoints used: trending, popular, top rated, upcoming, search, and movie details with `append_to_response=credits,videos`.

## Routes
- `/` – Home with category rows
- `/movie/:id` – Detail page with cast & trailer
- `/search` – Global search results
- `/watchlist` – Redux watchlist

## Watchlist persistence
- Stored in Redux and persisted to `localStorage` (if available). Add/remove from any card or the detail page.

## Deployment
- Build with `npm run build`; deploy `dist/` to Netlify/Vercel/static hosting.
# tmdb-movie-suggestion
