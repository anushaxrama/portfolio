"use client"

import DataPipelineExplorer from '../components/DataPipelineExplorer'
import StudyChapter from '../components/StudyChapter'
import StudyEvidenceSwitcher from '../components/StudyEvidenceSwitcher'
import { PortfolioImage } from '../components/PortfolioImage'
import { dataProjects, dataProjectStories, type DataProjectSlug } from '../components/dataProjects'
import { dataProjectProcess } from '../components/dataProjectProcess'
import { dataProjectDossiers } from '../components/dataProjectDossiers'

export function DataProjectPreview({ slug }: { slug: DataProjectSlug }) {
  const project = dataProjects[slug]
  return <figure className="study-product-stage study-width data-project-preview">
    <a href={project.image} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} preview at full size`}><PortfolioImage src={project.image} alt={project.imageAlt} fetchPriority="high" /></a>
    <figcaption><span>{project.image.endsWith('.svg') ? 'Pipeline schematic · Project structure' : 'Dashboard capture · Local application'}</span><a href="#study-summary">Read the overview ↓</a></figcaption>
  </figure>
}

export default function DataProjectCaseStudy({ slug }: { slug: DataProjectSlug }) {
  const project = dataProjects[slug]
  const story = dataProjectStories[slug]
  const process = dataProjectProcess[slug]
  const dossier = dataProjectDossiers[slug]
  return <main className="refined-story data-project-story">
    <StudyChapter id="problem-and-data" number="01" phase="Problem & scope" title={dossier.problemTitle} intro={dossier.problem}>
      <p className="data-project-purpose">{dossier.stakes}</p>
      <dl className="refined-facts"><div><dt>Designed for</dt><dd>{process.audience}</dd></div><div><dt>Success criteria</dt><dd>{process.success}</dd></div><div><dt>My contribution</dt><dd>{project.summary[1][1]}</dd></div></dl>
      <div className="data-scope"><h3>Constraints that shaped the work</h3><ul>{dossier.constraints.map(item => <li key={item}>{item}</li>)}</ul></div>
    </StudyChapter>

    <StudyChapter id="data-inspection" number="02" phase="Source inspection & analytical definitions" title="Define the population before interpreting the pattern." intro={story.source}>
      <div className="data-definition-list">{dossier.definitions.map(item => <article key={item.name}><h3>{item.name}</h3><div><p>{item.meaning}</p><p><strong>Why it matters:</strong> {item.consequence}</p></div></article>)}</div>
    </StudyChapter>

    <StudyChapter id="implementation" number="03" phase="Tools & architecture" title="Give each tool a specific job." intro="The implementation separates source handling, analytical rules, durable storage, and the interface. Explore the handoffs, then see the artifact each part of the stack produces.">
      <DataPipelineExplorer slug={slug} name={project.name} steps={story.pipeline} />
      <div className="data-table-wrap" role="region" aria-label={`${project.name} tools and artifacts`} tabIndex={0}><table className="data-evidence-table data-tools-table"><caption>Tools, responsibilities, and reviewable outputs</caption><thead><tr><th scope="col">Tool / layer</th><th scope="col">Why it is here</th><th scope="col">What it produces</th></tr></thead><tbody>{dossier.tools.map(tool => <tr key={tool.name}><th scope="row">{tool.name}</th><td>{tool.job}</td><td>{tool.artifact}</td></tr>)}</tbody></table></div>
    </StudyChapter>

    <StudyChapter id="engineering-decisions" number="04" phase="Decisions & tradeoffs" title="The choices that changed the implementation." intro="These decisions connect the original problem to the architecture. Each has an alternative, a reason, and a cost; the technology list alone does not explain the work.">
      <StudyEvidenceSwitcher label={`Explore ${project.name} implementation decisions`} labels={dossier.decisions.map(decision => decision.title)} className="data-decision-switcher">
        {dossier.decisions.map(decision => <article className="data-decision-panel" key={decision.title}><h3>{decision.title}</h3><dl><div><dt>Alternative considered</dt><dd>{decision.alternative}</dd></div><div><dt>Reason for the choice</dt><dd>{decision.rationale}</dd></div><div><dt>Tradeoff retained</dt><dd>{decision.cost}</dd></div></dl></article>)}
      </StudyEvidenceSwitcher>
      <figure className="data-walkthrough" aria-labelledby="data-walkthrough-title" data-study-reveal><figcaption><span className="study-eyebrow">Implementation walkthrough</span><h3 id="data-walkthrough-title">{dossier.walkthrough.title}</h3><p>{dossier.walkthrough.context}</p></figcaption><ol>{dossier.walkthrough.steps.map(([title, body], index) => <li key={title}><span className="data-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h4>{title}</h4><p>{body}</p></li>)}</ol><p className="data-walkthrough-conclusion">{dossier.walkthrough.conclusion}</p></figure>
    </StudyChapter>

    <StudyChapter id="analytical-workflow" number="05" phase="Product experience" title={dossier.interfaceTitle} intro={dossier.interfaceRationale}>
      <figure className={`data-product-artifact${project.image.endsWith('.svg') ? ' is-schematic' : ''}`}><a href={project.image} target="_blank" rel="noreferrer"><PortfolioImage src={project.image} alt={project.imageAlt} sizes="(max-width: 760px) calc(100vw - 40px), 1100px" /></a><figcaption><span>{project.image.endsWith('.svg') ? 'Project structure schematic; not an application capture.' : 'Original application capture. Open the full image to inspect the interface.'}</span><a href={project.image} target="_blank" rel="noreferrer">Open full size ↗</a></figcaption></figure>
      {dossier.analysis && <article className="data-analysis-example"><span className="study-eyebrow">One analytical question, end to end</span><h3>{dossier.analysis.question}</h3><dl><div><dt>Method</dt><dd>{dossier.analysis.method}</dd></div><div><dt>Available finding</dt><dd>{dossier.analysis.finding}</dd></div><div><dt>How I interpret it</dt><dd>{dossier.analysis.interpretation}</dd></div></dl><a href={dossier.analysis.source.href} target="_blank" rel="noreferrer">{dossier.analysis.source.label} ↗</a></article>}
      <ol className="study-trace-list" aria-label={`${project.name} analytical reading path`}>{process.workflow.map(([title,body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </StudyChapter>

    <StudyChapter id="verification" number="06" phase="Validation & iteration" title="Compare the expected behavior with the evidence." intro={dossier.execution ? "I executed the repaired project for this update, including its clean-container workflow and the checks below. The downloadable record preserves the actual run details; remaining production or research questions are kept separate from these completed checks." : "I reviewed the repository implementation and its existing execution records for this update. Recorded runs, code inspection, and pending checks are labeled separately below; no fresh pipeline or model benchmark is implied."}>
      {dossier.metrics.length > 0 && <dl className="data-proof-metrics" aria-label={`${project.name} recorded evidence`}>{dossier.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd><p>{metric.context}</p></div>)}</dl>}
      {slug === 'atlasiq' && <figure className="data-reconciliation"><figcaption><strong>Every selected row has an outcome</strong><span>Recorded January–March sample / 300,000 selected</span></figcaption><div className="data-reconciliation-bar" aria-hidden="true"><span style={{ width: `${284899 / 300000 * 100}%` }} /><span style={{ width: `${15101 / 300000 * 100}%` }} /></div><ul><li><span aria-hidden="true" />284,899 accepted</li><li><span aria-hidden="true" />15,101 rejected</li></ul></figure>}
      <div className="data-table-wrap" role="region" aria-label={`${project.name} verification evidence`} tabIndex={0}><table className="data-evidence-table"><caption>Acceptance criteria and available evidence</caption><thead><tr><th scope="col">Check</th><th scope="col">Expected</th><th scope="col">Evidence / finding</th></tr></thead><tbody>{dossier.checks.map(check => <tr key={check.name}><th scope="row">{check.name}</th><td>{check.expected}</td><td><span className="data-evidence-kind">{check.kind}</span>{check.observed}{check.source && <a href={check.source.href} target="_blank" rel="noreferrer">{check.source.label} ↗</a>}</td></tr>)}</tbody></table></div>
      <div className="data-iterations"><h3>What changed—and what still needs work</h3>{dossier.iterations.map(item => <article key={item.title}><span className="data-evidence-kind">{item.status}</span><h4>{item.title}</h4><dl><div><dt>Finding</dt><dd>{item.finding}</dd></div><div><dt>Response</dt><dd>{item.response}</dd></div></dl></article>)}</div>
    </StudyChapter>

    <StudyChapter id="evidence-and-next-steps" number="07" phase="Outcome & reflection" title="What I would carry into the next project." intro={story.result}>
      <div className="refined-two">{dossier.lessons.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      <div className="data-next-iteration"><h3>The next acceptance milestone</h3><p>{story.next}</p></div>
      <aside className="data-source-review" aria-label="Source review"><h3>Inspect the work</h3>{dossier.execution && <p className="data-execution-link"><a href={dossier.execution.href} target="_blank" rel="noreferrer">{dossier.execution.label} ↗</a></p>}<p>Reviewed {dossier.reviewed ?? 'December 14, 2026'} · Repository updated {dossier.updated} · Snapshot <code>{dossier.revision.slice(0, 7)}</code></p>{dossier.public ? <div className="data-project-evidence">{dossier.evidence.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div> : <p>The completed implementation and detailed verification remain in the private repository. The downloadable record above contains aggregate execution evidence; private source and individual records are not published here.</p>}</aside>
    </StudyChapter>
  </main>
}
