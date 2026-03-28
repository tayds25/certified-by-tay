<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Guidelines

## Build and Validate
- Install dependencies with `npm ci`.
- Start local dev server with `npm run dev`.
- Run lint checks with `npm run lint` after code changes.
- Use `npm run build` to validate production builds for significant changes.

## Architecture
- Use Next.js App Router in `src/app`.
- Default to React Server Components; add `"use client"` only where interactivity is required.
- Keep modules focused and small; extract reusable components instead of growing a single file.
- Prefer the `@/*` import alias for code under `src`.

## Framework Conventions
- React Compiler is enabled in `next.config.ts`; do not add `useMemo` or `useCallback` unless required for an external library bailout.
- Tailwind CSS v4 is configured through `src/app/globals.css` (`@theme` and CSS variables). Do not introduce `tailwind.config.*`.
- Use server-side data fetching in Server Components.

## Environment Gotchas
- On Windows, if `next` is not recognized, remove `node_modules` and reinstall with `npm ci`.

## Documentation
- For full project goals and implementation constraints, see `.github/instructions/COPILOT.instructions.md`.
- `CLAUDE.md` delegates to this file.
