# Counter App (React + Vite + Tailwind)

A single-page React counter app built with Vite and styled using Tailwind CSS.

## Quick start
1. Install dependencies
```sh
npm install
```
2. Run dev server
```sh
npm run dev
```
3. Build for production
```sh
npm run build
```
4. Preview production build
```sh
npm run preview
```

## Features
- Simple counter with increment / decrement / reset.
- Tailwind utility classes for styling.
- Minimal single-page codebase (src/App.jsx, src/main.jsx, src/index.css).

## Project files (important)
- src/App.jsx — counter UI & logic  
- src/main.jsx — app bootstrap  
- src/index.css — Tailwind imports / custom styles  
- package.json, vite.config.js — scripts & build config

## Tailwind
Tailwind is used via imports in src/index.css. To customize, edit or add tailwind.config.js at the project root.

## Notes
- Lint with: `npm run lint` (if configured).  
- Tests (if present): `npm test` or `npm run test`.
- Keep everything in src/ for a single-page app experience.

## License
Add a LICENSE file or update package.json license field as needed.

