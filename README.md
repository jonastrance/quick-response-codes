# QuickResponse.codes

A modern, fast QR code generator built with Vite + React + TypeScript and Tailwind CSS. Create professional QR codes with custom styling, logos, formats, and more.

- Live app: (configure URL)
- Execution Ledger: see docs/EXECUTION-LEDGER.md for task tracking and handoffs

## Features
- Customizable QR generation (content, size, error correction, colors, logo)
- Polished UI with Tailwind, glassmorphism, animations
- SEO meta and JSON-LD schema helpers
- Router-ready pages (home, advanced features)

## Tech Stack
- Vite 6, React 18, TypeScript
- Tailwind CSS, Framer Motion, Lucide Icons
- Zustand state, qrcode library

## Quick Start
```bash
npm ci
npm run dev
```

## Scripts
- `npm run dev` – start dev server
- `npm run check` – TypeScript check only
- `npm run lint` – ESLint
- `npm run build` – TypeScript build + Vite build (also runs postbuild sitemap/robots generator)
- `npm run preview` – preview production build

## Environment
- `VITE_BASE` – Vite base path for asset URLs (default `./` for cPanel). Set to `/` for modern hosts.
- `SITE_URL` – Absolute site URL used by the sitemap/robots generator (default `https://quickresponse.codes`).

Create `.env` or `.env.local` (not committed) and/or see `.env.example`.

## Deployment Notes
- If deploying to cPanel or similar, keep `VITE_BASE=./` to ensure relative asset paths work.
- For Netlify/Vercel/Cloudflare, set `VITE_BASE=/`.
- The postbuild script generates `dist/sitemap.xml` and `dist/robots.txt`. Ensure your host serves these from the site root.

## Development Conventions
- Small, focused PRs. Reference task IDs from docs/EXECUTION-LEDGER.md in commit messages (e.g., `QRC-HY-001: ...`).
- Keep the Execution Ledger updated (Status + Progress Log).

## Contributing
- Install: `npm ci`
- Dev: `npm run dev`
- Typecheck: `npm run check`
- Lint: `npm run lint`
- Build: `npm run build`

Before opening a PR, ensure build passes and the Execution Ledger has the task marked COMPLETE with DoD satisfied.

## License
TBD – See task QRC-HY-004 in docs/EXECUTION-LEDGER.md (awaiting owner choice).

