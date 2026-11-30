import type { ReactNode } from 'react'

export type StudyChoice = { title: string; benefit: string; cost: string; outcome: string }

export default function StudyChoices({ label, choices }: { label: string; choices: StudyChoice[] }) {
  return <div className="study-choice-grid" role="group" aria-label={label}>
    {choices.map((choice, index) => <article key={choice.title}>
      <span className="study-choice-number">Option {String(index + 1).padStart(2, '0')}</span>
      <h3>{choice.title}</h3>
      <dl><div><dt>What it offers</dt><dd>{choice.benefit}</dd></div><div><dt>The cost</dt><dd>{choice.cost}</dd></div><div><dt>Design response</dt><dd>{choice.outcome}</dd></div></dl>
    </article>)}
  </div>
}

export function StudyProcessNote({ children }: { children: ReactNode }) {
  return <p className="study-process-note">{children}</p>
}
