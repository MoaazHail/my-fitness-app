# Fitness App

React + Vite + TypeScript + Tailwind CSS (no Next.js).

```sh
pnpm install
pnpm dev
```

## Structure

- `src/main.tsx`: entry point
- `src/router.ts`: all routes; every new page must be registered here
- `src/app/`: one folder per route, with `page.tsx` and optional `layout.tsx`, `loading.tsx`, `error.tsx`
  - private route code: `_components`, `_layout`, `_providers`, `_skeletons`, `_hooks`, `_lib`
- `src/shared/`: code used by two or more unrelated routes
- `public/assets/`: `icons`, `images`, `fonts`

Create folders only when they are needed.
