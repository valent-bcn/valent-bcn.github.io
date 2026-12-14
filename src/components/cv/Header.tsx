import photo from '../../../cv-latex/frontal-photo.png'
import { header } from './cvData'
import { DownloadButton } from './DownloadButton'

export function Header() {
  return (
    <header className="bg-linear-to-r from-mint via-sky to-periwinkle">
      <div className="mx-auto flex max-w-3xl flex-col-reverse items-start gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">{header.name}</h1>
          <p className="mt-2 tracking-wide text-ink">{header.tagline.join(' • ')}</p>
          <a
            href={`mailto:${header.email}`}
            className="mt-3 inline-block text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            {header.email}
          </a>
          <div className="mt-5">
            <DownloadButton />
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
