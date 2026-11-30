"use client"

import DataPipelineExplorer from '../components/DataPipelineExplorer'
import StudyChapter from '../components/StudyChapter'
import StudyEvidenceSwitcher from '../components/StudyEvidenceSwitcher'
import { PortfolioImage } from '../components/PortfolioImage'
import { dataProjects, dataProjectStories, type DataProjectSlug } from '../components/dataProjects'
import { dataProjectProcess } from '../components/dataProjectProcess'

export function DataProjectPreview({ slug }: { slug: DataProjectSlug }) {
  const project = dataProjects[slug]
  return <figure className="study-product-stage study-width"><PortfolioImage src={project.image} alt={project.imageAlt} fetchPriority="high" /><figcaption><span>{project.image.endsWith('.svg') ? 'Pipeline schematic · Project structure' : 'Dashboard capture · Local application'}</span><a href="#study-summary">Read the overview ↓</a></figcaption></figure>
}

export default function DataProjectCaseStudy({ slug }: { slug: DataProjectSlug }) {
  const project = dataProjects[slug]
  const story = dataProjectStories[slug]
  const process = dataProjectProcess[slug]
  return <main className="refined-story data-project-story">
    <StudyChapter id="problem-and-data" number="01" phase="Problem, audience & scope" title={story.question} intro={story.source}>
      <dl className="refined-facts"><div><dt>Designed for</dt><dd>{process.audience}</dd></div><div><dt>Success criteria</dt><dd>{process.success}</dd></div><div><dt>My contribution</dt><dd>{project.summary[1][1]}</dd></div></dl>
    </StudyChapter>
    <StudyChapter id="data-inspection" number="02" phase="Data inspection & requirements" title="Define what the data can—and cannot—say." intro="Before treating the interface as a charting task, I examined the unit of data, its quality boundaries, and the transformations required to answer the project’s question.">
      <ol className="study-trace-list" aria-label={`${project.name} data inspection decisions`}>{process.inspection.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </StudyChapter>
    <StudyChapter id="implementation" number="03" phase="Architecture & implementation" title="Follow the data through the product." intro="The pipeline separates source handling, transformation, storage, and presentation. Select a stage to inspect its role, then review the implementation choices that determine what the product can reliably show.">
      <DataPipelineExplorer slug={slug} name={project.name} steps={story.pipeline} />
      <div className="study-reasoning-explorer"><h3>Three implementation choices</h3><StudyEvidenceSwitcher label={`Explore ${project.name} implementation decisions`} labels={story.decisions.map(decision=>decision.title)}>{story.decisions.map((decision,index)=><article className="study-reasoning-panel" key={decision.title}><span className="study-eyebrow">Decision {String(index+1).padStart(2,'0')}</span><h3>{decision.title}</h3><p>{decision.body}</p></article>)}</StudyEvidenceSwitcher></div>
    </StudyChapter>
    <StudyChapter id="analytical-workflow" number="04" phase="Interface & analytical workflow" title="Make the reasoning behind a number inspectable." intro="I connected the analytical interface to a reviewer’s sequence of questions. The product should explain its source context and uncertainty before asking someone to interpret the result.">
      <ol className="study-trace-list" aria-label={`${project.name} analytical reading path`}>{process.workflow.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
      <div className="refined-note"><strong>The interface tradeoff</strong><p>Summary charts make patterns easier to scan, but they can hide how the underlying population was selected or changed. Keep the source, unit, and relevant quality boundary close to the analysis, and provide a route to the implementation evidence.</p></div>
    </StudyChapter>
    <StudyChapter id="verification" number="05" phase="Verification & iteration" title="State what was checked, and where the evidence stops." intro="These checks summarize existing implementation and verification evidence. They distinguish recorded execution from code-level behavior and the next tests still required.">
      <div className="study-review-grid">{process.verification.map(([title,body,status])=><article key={title}><span className="study-choice-number">{status}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      {story.evidence && <div className="data-project-evidence">{story.evidence.map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</div>}
    </StudyChapter>
    <StudyChapter id="evidence-and-next-steps" number="06" phase="Outcome & reflection" title="What the work demonstrates." intro={story.result}>
      <div className="refined-two"><article><h3>What I learned</h3><p>{process.reflection}</p></article><article><h3>Next iteration</h3><p>{story.next}</p></article></div>
    </StudyChapter>
  </main>
}
