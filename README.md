# valent-bcn.github.io

David Branes's personal portfolio: a web CV with a downloadable PDF, published at
<https://valent-bcn.github.io> with GitHub Pages.

The site is fully static. It has no backend, database, analytics or cookies added by this code.

## Status

| Part | State |
| --- | --- |
| Web CV and PDF download | Built |
| Game Boy Color style room to explore personal hobbies | Built: plants and sport |

## Project structure

```
.
├── index.html              Page shell
├── src/
│   ├── main.tsx            Entry point
│   ├── index.css           Tailwind import and color palette
│   ├── game/                Game Boy Color room; hobby texts in data/objects.ts
│   └── components/cv/
│       ├── CvPage.tsx      Page layout and sections
│       ├── cvData.ts       All CV text and data
│       └── ...             Header, download button and small building blocks
├── public/cv.pdf           The downloadable CV
├── cv-latex/               Photo and logos used by the page and the PDF
├── .github/workflows/      Build and deploy to GitHub Pages
└── CLAUDE.md               Project rules for the AI coding assistant
```

## Dependencies

[`package.json`](package.json) lists the direct dependencies, and
[`package-lock.json`](package-lock.json) pins the exact version of every package.

| Used in the site | Purpose |
| --- | --- |
| React 19 | User interface |

| Used to build it | Purpose |
| --- | --- |
| Vite 6 | Dev server and static build |
| TypeScript 5.7 | Type checking |
| Tailwind CSS 4 | Styling |
| ESLint 9 | Linting |

## Run it locally

You need Node.js 22.

```bash
npm ci          # install the locked versions
npm run dev     # start the dev server
npm run lint    # lint
npm run build   # typecheck and build into dist/
npm run preview # serve the built site
```

## Updating the CV

The CV is written in LaTeX. The `.tex` source is kept off GitHub, so the repository holds
only the compiled [`public/cv.pdf`](public/cv.pdf). After editing the source:

1. Copy the text changes into [`src/components/cv/cvData.ts`](src/components/cv/cvData.ts).
2. Recompile the PDF and replace `public/cv.pdf`.

The web page and the PDF are not synchronized automatically.

## Deployment

Each push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml), which lints, builds and
publishes the site. In the repository settings, the Pages source must be set to "GitHub Actions".

## Content and reuse

The CV text and photo are personal content. The company and university logos belong to their
owners. No license is granted for reuse.
