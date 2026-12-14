# Interactive CV & Pokémon Silver Room

Personal portfolio hosted on GitHub Pages. It consists of two sections on a single page: a clean, downloadable web CV in the upper section, and an interactive Game Boy Color (Pokémon Silver) style room in the lower section where visitors can explore personal hobbies.

## Stack
- **Frontend:** React + TypeScript + Vite (configured for static export on GitHub Pages)
- **Styling:** Tailwind CSS (CV section) + pixel-art CSS (`image-rendering: pixelated` for the game canvas)
- **Game Engine:** Native HTML5 Canvas with custom game loop (`requestAnimationFrame`)
- **Deployment:** GitHub Actions to GitHub Pages

## Commands
- Dev server: `npm run dev`
- Static build: `npm run build`
- Preview production build: `npm run preview`
- Lint & Typecheck: `npm run lint && npx tsc -b`

## Key Structure
- `src/components/cv/`: Upper web CV components and PDF download button
- `src/game/`: Room engine (tilemap, collisions, player movement, camera, and object interaction)
- `src/game/data/objects.ts`: Interactive object definitions, grid coordinates, and dialogue content
- `public/assets/sprites/`: GBC-style spritesheets and tilesets (16x16px)
- `public/cv.pdf`: Compiled PDF generated from LaTeX for direct download
- `cv-latex/`: Original LaTeX CV source (single source of truth for CV content)
- `cv-hobbies/`: Notes, photos, and real details about hobbies used to populate in-game interactions

## Rules & Constraints
- **100% Static:** Do not use SSR, API routes, or server-side dependencies; everything must run purely client-side after `npm run build` on GitHub Pages.
- **Relative Asset Paths:** Always use relative paths or `import.meta.env.BASE_URL` for sprites and `cv.pdf` so assets load properly under GitHub Pages subpaths (`username.github.io/repo/`).
- **CV Accuracy:** Extract dates, roles, education, and copy strictly from `cv-latex/` without fabricating details.
- **Privacy:** Never publish a phone number or street address, whether in the web CV, `cv.pdf`, or any committed file.
- **CV / Game Isolation:** Keep game state (player coordinates, input listeners, dialogue state) isolated from React CV UI state to avoid unnecessary re-renders.
- **GBC Aesthetic & Accessibility:** Stick to a constrained GBC color palette, 16x16 tiles scaled by integers (2x/3x), and support both keyboard controls (WASD to move, O = A button, K = B button; Arrow keys, Enter and Escape also work) and direct click/tap interaction on objects for mobile/mouse users.
- **Read-Only Source Folders:** Do not modify files inside `cv-latex/` or `cv-hobbies/` unless explicitly requested.

## Additional Documentation
- Official CV content: review `@cv-latex/` before writing or updating copy in the upper CV section.
- Hobby lore & interactive room objects:
  - Plants: `@cv-hobbies/plants`
  - Sports: `@cv-hobbies/sport`
