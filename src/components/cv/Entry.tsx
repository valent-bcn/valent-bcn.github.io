import type { ReactNode } from 'react'

/** A logo in the left column with content beside it, as in the LaTeX CV. */
export function Entry({ logo, children }: { logo: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[2.5rem_1fr] gap-4 sm:grid-cols-[3rem_1fr] sm:gap-5">
      <img src={logo} alt="" className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
      <div className="min-w-0">{children}</div>
    </li>
  )
}
