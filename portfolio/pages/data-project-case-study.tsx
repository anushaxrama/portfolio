"use client"

import DataPipelineExplorer from '../components/DataPipelineExplorer'
import StudyEvidenceSwitcher from '../components/StudyEvidenceSwitcher'
import { PortfolioImage } from '../components/PortfolioImage'
import { dataProjects, dataProjectStories, type DataProjectSlug } from '../components/dataProjects'

export function DataProjectPreview({ slug }: { slug: DataProjectSlug }) {
  const project = dataProjects[slug]
  return <figure className="study-product-stage study-width"><PortfolioImage src={project.image} alt={project.imageAlt} fetchPriority="high" /><figcaption><span>{project.image.endsWith('.svg') ? 'Pipeline schematic · Project structure' : 'Dashboard capture · Local application'}</span><a href="#study-summary">Read the overview ↓</a></figcaption></figure>
}

export default function DataProjectCaseStudy({ slug }: { slug: DataProjectSlug }) {
  const project = dataProjects[slug]
  const story = dataProjectStories[slug]
  return <main className="refined-story data-project-story">
    <section className="refined-chapter" id="problem-and-data" aria-labelledby="problem-and-data-heading">
      <div className="refined-heading"><p className="refined-kicker">01 / Problem &amp; data</p><h2 id="problem-and-data-heading">{story.question}</h2><p>{story.source}</p></div>
      <div className="refined-note"><strong>My contribution</strong><p>{project.summary[1][1]}</p></div>
    </section>
    <section className="refined-chapter" id="implementation" aria-labelledby="implementation-heading">
      <div className="refined-heading"><p className="refined-kicker">02 / Implementation</p><h2 id="implementation-heading">Follow the data through the product.</h2></div>
      <DataPipelineExplorer slug={slug} name={project.name} steps={story.pipeline} />
      <div className="study-reasoning-explorer"><h3>Three implementation choices</h3><StudyEvidenceSwitcher label={`Explore ${project.name} implementation decisions`} labels={story.decisions.map(decision => decision.title)}>{story.decisions.map((decision, index) => <article className="study-reasoning-panel" key={decision.title}><span className="study-eyebrow">Decision {String(index + 1).padStart(2, '0')}</span><h3>{decision.title}</h3><p>{decision.body}</p></article>)}</StudyEvidenceSwitcher></div>
    </section>
    <section className="refined-chapter" id="evidence-and-next-steps" aria-labelledby="evidence-and-next-steps-heading">
      <div className="refined-heading"><p className="refined-kicker">03 / Evidence &amp; reflection</p><h2 id="evidence-and-next-steps-heading">What the work demonstrates.</h2><p>{story.result}</p></div>
      {story.evidence && <div className="data-project-evidence">{story.evidence.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</div>}
      <div className="refined-note"><strong>Next iteration</strong><p>{story.next}</p></div>
    </section>
  </main>
}
