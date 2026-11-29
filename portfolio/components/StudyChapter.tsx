import type { ReactNode } from 'react'

export default function StudyChapter({ id, number, phase, title, intro, children }: {
  id: string; number: string; phase: string; title: string; intro: string; children: ReactNode
}) {
  return <section className="refined-chapter" id={id} aria-labelledby={`${id}-title`}>
    <header className="refined-heading">
      <p className="refined-kicker">{number} / {phase}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{intro}</p>
    </header>
    {children}
  </section>
}
