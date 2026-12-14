export function DownloadButton() {
  return (
    <a
      href={`${import.meta.env.BASE_URL}cv.pdf`}
      download="David-Branes-CV.pdf"
      className="inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      Download CV (PDF)
    </a>
  )
}
