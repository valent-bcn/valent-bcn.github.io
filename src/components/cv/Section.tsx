import type { ReactNode } from 'react'

type SectionProps = { id?: string; title: string; children: ReactNode }

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mt-12 scroll-mt-4">
      <h2 className="mb-5 text-lg tracking-[0.18em] text-cocoa uppercase">{title}</h2>
      {children}
    </section>
  )
}
