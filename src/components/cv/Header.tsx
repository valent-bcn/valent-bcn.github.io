import photo from '../../../cv-latex/frontal-photo.png'
import { header } from './cvData'
import { DownloadButton } from './DownloadButton'

function GitHubLogo() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="bg-linear-to-r from-mint via-sky to-periwinkle">
      <div className="mx-auto flex max-w-3xl flex-col-reverse items-start gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">{header.name}</h1>
          <p className="mt-2 tracking-wide text-ink">{header.tagline.join(' • ')}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ink">
            <a href={`mailto:${header.email}`} className="underline-offset-4 hover:underline">
              {header.email}
            </a>
            <a
              href={header.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <DownloadButton />
            <a
              href="#hobbies"
              className="inline-block rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold text-ink hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Hobbies ↓
            </a>
            <a
              href={header.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold text-ink hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <GitHubLogo />
              More projects
              <span className="sr-only">on GitHub (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <img
          src={photo}
          alt={`Portrait of ${header.name}`}
          className="h-44 w-36 shrink-0 rounded-2xl border-2 border-white object-cover shadow-md"
        />
      </div>
    </header>
  )
}
