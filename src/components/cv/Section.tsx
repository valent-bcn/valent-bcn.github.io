import type { ReactNode } from 'react'

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-5 text-lg tracking-[0.18em] text-cocoa uppercase">{title}</h2>
      {children}
    </section>
  )
}
