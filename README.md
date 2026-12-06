# michaelrupisan.vercel.app

Personal engineering portfolio for Michael Rupisan. One static page: hero, featured systems with flow and stack breakdowns, core stack, contact links.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · IBM Plex Sans / Mono via `next/font` · deployed on Vercel.

No client components, no CMS, no runtime dependencies beyond `next`, `react` and `react-dom`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, page prerenders as static
npm run lint
```

## Editing content

All copy and links live in [`content/site.ts`](content/site.ts). Components in `components/` only handle layout, so text changes never touch JSX.

To add a project, append an entry to `projects` in that file. `flow` is the list of steps drawn as the diagram; `stack`, `links`, `note` and `detail` are optional and their rows disappear when omitted.

## Design tokens

Defined once in [`app/globals.css`](app/globals.css) under `@theme`:

| Token | Value | Use |
|---|---|---|
| `paper` | `#F4F4F1` | background |
| `surface` | `#FFFFFF` | cards, diagram boxes |
| `ink` | `#0B0B0C` | headings, primary text |
| `ink-2` | `#3A3A3D` | body copy |
| `muted` | `#6B6B70` | labels, meta |
| `rule` | `#D6D6D1` | hairlines |
| `signal` | `#FF4F00` | status dot, focus ring, hover underline (not for text) |

## Deploy

Import the repo in Vercel with default Next.js settings. No environment variables are needed.
