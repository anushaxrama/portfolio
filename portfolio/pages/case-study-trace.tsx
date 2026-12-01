'use client'

import { PortfolioImage } from '../components/PortfolioImage'

import { useState } from 'react'
import { sampleWorkspace } from '@/portfolio/trace/seed'
import { recordReference } from '@/portfolio/trace/TracePrimitives'

const sample = sampleWorkspace()
const examples = [
  {
    kind: 'evidence',
    label: 'Observation',
    record: sample.evidence[0]!,
    description:
      'The original note stays separate from the interpretation. It retains its source, tags, and timestamps.',
    rule: 'A source is required. Saving an observation does not automatically make it an insight.',
  },
  {
    kind: 'insights',
    label: 'Insight',
    record: sample.insights[0]!,
    description:
      'This finding connects three observations. The original records remain inspectable instead of being copied into a new summary.',
    rule: 'An insight can remain a draft. Marking it ready requires at least one supporting observation.',
  },
  {
    kind: 'decisions',
    label: 'Decision',
    record: sample.decisions[0]!,
    description:
      'The choice records why this direction was selected and what alternative was considered. Its supporting insight links back to the observations.',
    rule: 'Acceptance requires ready insights with evidence. Later edits to linked sources flag the decision for review.',
  },
] as const

function EvidenceFigure({
  src,
  alt,
  caption,
}: {
  src: string
  alt: string
  caption: string
}) {
  return (
    <figure className="refined-figure">
      <a href={src} target="_blank" rel="noreferrer">
        <PortfolioImage src={src} alt={alt} loading="lazy" />
      </a>
      <figcaption>
        {caption}
        <span aria-hidden="true">Open full size ↗</span>
      </figcaption>
    </figure>
  )
}

function ModelExample() {
  const [active, setActive] = useState(0)
  const item = examples[active]!
  const body =
    'body' in item.record
      ? item.record.body
      : 'summary' in item.record
        ? item.record.summary
        : item.record.rationale
  return (
    <div className="trace-case-model">
      <div
        className="trace-case-model-options"
        role="group"
        aria-label="Explore the Trace record model"
      >
        {examples.map((example, index) => (
          <button
            key={example.kind}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <small>0{index + 1}</small>
            <strong>{example.label}</strong>
            <span>{index < 2 ? '→' : '↗'}</span>
          </button>
        ))}
      </div>
      <div className="trace-case-model-detail" aria-live="polite">
        <div>
          <span className="trace-case-reference">
            {recordReference(item.kind, item.record.id)}
          </span>
          <h3>{item.record.title}</h3>
          <blockquote>{body}</blockquote>
          <span className="trace-case-sample">
            Fictional sample record from the working app.
          </span>
        </div>
        <div>
          <p>{item.description}</p>
          <strong>Implemented rule</strong>
          <p>{item.rule}</p>
        </div>
      </div>
    </div>
  )
}

export default function TraceCaseStudy() {
  return (
    <main className="refined-story trace-case-story">
      <section className="refined-chapter" id="trace-framing" aria-labelledby="trace-framing-heading">
        <div className="refined-heading">
          <p className="refined-kicker">01 / Product framing</p>
          <h2 id="trace-framing-heading">Keep the reasoning attached to the work.</h2>
          <p>
            A research note, an interpretation, and a product decision answer
            different questions. When they become disconnected, a polished
            recommendation can be hard to inspect: what was actually observed,
            what did someone infer, and why did the team choose this direction?
          </p>
        </div>
        <div className="refined-note">
          <strong>The brief I set</strong>
          <p>
            Build a small research workspace where someone can move from an
            observation to an insight to a decision, then follow that chain in
            either direction without losing the source.
          </p>
        </div>
        <p className="trace-case-scope-note">An independent product hypothesis for designers and researchers. I focused on linked records and recoverable editing; customer adoption and research-quality judgments remain outside this build.</p>
        <div className="study-review-grid"><article><h3>Start with one complete task</h3><p>Capture an observation, use it in an insight, and document a decision with an alternative. This establishes whether the core relationships are useful before adding more dashboard features.</p></article><article><h3>Design around a change</h3><p>A source can be edited or deleted after a decision is recorded. The product needs to expose that change and let the team reconsider the decision rather than silently preserve a stale conclusion.</p></article><article><h3>Keep the build boundary explicit</h3><p>The workspace demonstrates linked records, local persistence, import/export, and recovery. Shared accounts, real-time collaboration, and organization-wide access control are separate product and engineering work.</p></article></div>
      </section>

      <section className="refined-chapter" id="trace-process" aria-labelledby="trace-process-heading">
        <div className="refined-heading">
          <p className="refined-kicker">02 / Structure before screens</p>
          <h2 id="trace-process-heading">Define what each record means before designing a dashboard.</h2>
          <p>
            I began with the information model and its failure cases. An
            observation preserves what was heard or seen; an insight explains
            what a set of observations suggests; a decision commits to a
            direction and records an alternative.
          </p>
        </div>
        <ol className="trace-case-process">
          <li>
            <span>Frame</span>
            <strong>Choose one complete task</strong>
            <p>
              Follow a finding from its original note to a documented decision.
            </p>
          </li>
          <li>
            <span>Model</span>
            <strong>Separate evidence from interpretation</strong>
            <p>
              Define record types, relationships, and the rules for changing
              state.
            </p>
          </li>
          <li>
            <span>Build</span>
            <strong>Make the connections inspectable</strong>
            <p>
              Implement editing, source navigation, persistence, and recovery.
            </p>
          </li>
          <li>
            <span>Verify</span>
            <strong>Test the failure paths</strong>
            <p>
              Change a source, remove a dependency, reload, and import invalid
              data.
            </p>
          </li>
        </ol>
        <ModelExample />
        <p>
          <strong>Why separate types?</strong> One large document would be
          simpler to build, but would make it difficult to tell whether a
          sentence was an observation, interpretation, or commitment. Separate
          records make that distinction visible and allow the app to check the
          relationships.
        </p>
        <p>
          <strong>Why references instead of copied text?</strong> Copying a
          quote into a finding creates a second version that can drift from its
          source. IDs keep the original record authoritative and let a decision
          detect when its supporting material has changed.
        </p>
      </section>

      <section className="refined-chapter" id="trace-iteration" aria-labelledby="trace-iteration-heading">
        <div className="refined-heading">
          <p className="refined-kicker">03 / Interface iteration</p>
          <h2 id="trace-iteration-heading">Give the research a considered place to live.</h2>
          <p>
            The initial interface gave every note the same generic card
            treatment. In my interface review, source labels and actions needed
            a clearer hierarchy. I refined the workspace around readable
            evidence cards, a compact comparison view, and a visual identity
            suited to focused research work.
          </p>
        </div>
        <div className="trace-case-comparison">
          <EvidenceFigure
            src="/trace/trace-evidence-v1.jpg"
            alt="Initial Trace build with large cards, purple controls, and an expressive heading"
            caption="Initial build · A card-first layout with equal emphasis on every observation."
          />
          <EvidenceFigure
            src="/trace/trace-evidence.jpg"
            alt="Refined Trace research workspace with ink navigation, warm evidence cards, topic labels, source metadata, and linked insights"
            caption="Refined build · Evidence cards keep the observation, topic, source, and connected insight together."
          />
        </div>
        <div className="trace-case-decisions">
          <article>
            <span>Hierarchy</span>
            <h3>Make the current task recognizable.</h3>
            <p>
              Editorial headings identify the current view. The study context
              supports the work, while the darker navigation provides a clear
              orientation point. Primary actions share one consistent treatment.
            </p>
          </article>
          <article>
            <span>Density</span>
            <h3>Choose the right reading mode.</h3>
            <p>
              Cards give each observation a readable hierarchy and keep its
              source close. The list aligns sources, connections, and dates for
              comparison. Switching views preserves selection and filters.
            </p>
          </article>
          <article>
            <span>Visual system</span>
            <h3>Let color carry context.</h3>
            <p>
              Ink navigation, warm paper surfaces, and terracotta actions
              establish the product identity. Topic colors repeat on labels and
              card edges. Green and amber distinguish reviewed states and
              decisions needing attention.
            </p>
          </article>
        </div>
        <p>
          The next validation is a synthesis task with designers using their own
          notes, checking navigation, source inspection, and the clarity of
          review states.
        </p>
      </section>

      <section className="refined-chapter" id="trace-workflow" aria-labelledby="trace-workflow-heading">
        <div className="refined-heading">
          <p className="refined-kicker">04 / The complete workflow</p>
          <h2 id="trace-workflow-heading">Make synthesis deliberate, without making it cumbersome.</h2>
          <p>
            A person can capture an observation with its source and tags, filter
            the library, and select several notes to create an insight. Those
            sources arrive preselected in the editor, so the connection is
            carried forward rather than recreated.
          </p>
        </div>
        <EvidenceFigure
          src="/trace/trace-insight.jpg"
          alt="Trace insight editor showing the interpretation, selected supporting observations, and explicit draft or ready status"
          caption="Create an insight · Selected observations remain attached while the interpretation is written."
        />
        <div className="refined-two">
          <article>
            <h3>A draft can be incomplete.</h3>
            <p>
              Early synthesis should not require a polished conclusion. A draft
              can be saved without sources, but marking an insight ready
              requires supporting evidence. A decision remains proposed until
              its linked insights are ready.
            </p>
          </article>
          <article>
            <h3>Ready is a review state, not a truth score.</h3>
            <p>
              The app checks that evidence is attached. It does not decide
              whether the interpretation is sound, whether the study is
              representative, or whether a choice is correct. Those judgments
              remain with the person reviewing the work.
            </p>
          </article>
        </div>
        <div className="refined-note">
          <strong>The interaction tradeoff</strong>
          <p>
            Automatic acceptance would reduce a click but hide a meaningful
            commitment. I kept acceptance explicit and put the original
            observations beside the decision so reviewing them is part of the
            flow.
          </p>
        </div>
      </section>

      <section className="refined-chapter" id="trace-review" aria-labelledby="trace-review-heading">
        <div className="refined-heading">
          <p className="refined-kicker">05 / A decision can become stale</p>
          <h2 id="trace-review-heading">Changing a source should reopen the question.</h2>
          <p>
            A decision stores when its evidence was last reviewed. If a linked
            observation, insight, or the decision itself changes afterward, the
            interface flags it for review. The record stays accepted, but the
            app makes the changed foundation visible.
          </p>
        </div>
        <EvidenceFigure
          src="/trace/trace-decision.jpg"
          alt="Trace decision inspector showing an alternative, a changed-evidence warning, supporting insights, and original observations"
          caption="Decision inspector · Review the rationale, alternative, and evidence in one place."
        />
        <div className="refined-two">
          <article>
            <h3>Preserve context while inspecting.</h3>
            <p>
              The side panel keeps the library visible behind the record. Source
              links lead from a decision to an insight to its original
              observation. Each record keeps a consistent reference code and
              update date.
            </p>
          </article>
          <article>
            <h3>Make removal a graph change.</h3>
            <p>
              Deleting evidence updates dependent links. If an insight loses its
              final observation, it returns to draft. A decision without
              supporting evidence returns to proposed. Undo restores the
              previous workspace, including its relationships.
            </p>
          </article>
        </div>
        <p>
          <strong>Why a flag rather than a confidence score?</strong> A changed
          timestamp is something the system can detect reliably. A numerical
          confidence score would imply an assessment of research quality that
          this application does not perform.
        </p>
      </section>

      <section className="refined-chapter" id="engineering" aria-labelledby="engineering-heading">
        <div className="refined-heading">
          <p className="refined-kicker">06 / Engineering decisions</p>
          <h2 id="engineering-heading">Keep data integrity outside the React view.</h2>
          <p>
            The domain layer owns validation, acceptance rules, dependency
            cleanup, and review flags. React handles interaction and
            presentation. IndexedDB persists a validated workspace through a
            separate storage module.
          </p>
        </div>
        <div className="trace-case-architecture">
          <div>
            <span>Interface</span>
            <strong>Views, forms, native dialogs</strong>
            <p>Selection, search, filters, and keyboard interactions.</p>
          </div>
          <span aria-hidden="true">↓</span>
          <div>
            <span>Domain</span>
            <strong>Typed records and explicit rules</strong>
            <p>References, allowed statuses, acceptance, and review checks.</p>
          </div>
          <span aria-hidden="true">↓</span>
          <div>
            <span>Storage</span>
            <strong>Validated workspace snapshots</strong>
            <p>IndexedDB transactions and portable JSON exports.</p>
          </div>
        </div>
        <div className="trace-case-engineering">
          <article>
            <h3>Local storage as an intentional boundary</h3>
            <p>
              A visitor can try real editing immediately without creating an
              account. IndexedDB saves structured records in the current
              browser. The tradeoff is device-local data and no simultaneous
              team editing; exports provide a portable backup.
            </p>
          </article>
          <article>
            <h3>Validate imports before replacement</h3>
            <p>
              An imported file is treated as unknown data. The app checks the
              schema version, record limits, dates, IDs, allowed statuses, and
              relationships within each study. Only a valid file can reach the
              replacement confirmation.
            </p>
          </article>
          <article>
            <h3>Keep a failed save visible</h3>
            <p>
              The UI distinguishes saving, saved, and failed states. If storage
              fails, the current work stays on screen with retry and export
              actions. A failed initial read offers a temporary session rather
              than overwriting the saved workspace.
            </p>
          </article>
          <article>
            <h3>Use native behavior where it helps</h3>
            <p>
              Native dialogs provide keyboard focus handling and Escape
              behavior. Labeled controls, visible focus states, a study-scoped
              search shortcut, and responsive navigation support the same data
              model across devices.
            </p>
          </article>
        </div>
        <div className="trace-case-mobile">
          <EvidenceFigure
            src="/trace/trace-mobile.jpg"
            alt="Trace mobile evidence library with responsive controls and readable evidence cards"
            caption="Mobile layout · The evidence and editing workflow remain available on a narrow screen."
          />
          <div>
            <p className="refined-kicker">Responsive design</p>
            <h3>Reflow the task, not just the sidebar.</h3>
            <p>
              On small screens, source and connection information move below the
              observation. Filters wrap into separate rows, navigation opens on
              demand, and the detail panel uses the full width.
            </p>
            <p>
              The record structure, validation rules, and stored workspace stay
              the same. Mobile is another way to perform the task, not a
              separate static mockup.
            </p>
          </div>
        </div>
        <p className="trace-case-code-links">
          <a
            href="https://github.com/anusharama100/portfolio/tree/main/portfolio/trace"
            target="_blank"
            rel="noreferrer"
          >
            Inspect the application source ↗
          </a>
          <a
            href="https://github.com/anusharama100/portfolio/blob/main/test/trace-domain.test.ts"
            target="_blank"
            rel="noreferrer"
          >
            Inspect the domain tests ↗
          </a>
        </p>
      </section>

      <section className="refined-chapter" id="trace-validation" aria-labelledby="trace-validation-heading">
        <div className="refined-heading">
          <p className="refined-kicker">07 / Verification &amp; next steps</p>
          <h2 id="trace-validation-heading">Check the whole task, including the ways it can fail.</h2>
          <p>
            I verified the implemented workflow through automated checks and
            browser use. The important question was whether relationships and
            recovery stayed correct after editing, deleting, importing, and
            reloading—not only whether the initial screen looked complete.
          </p>
        </div>
        <div
          className="trace-case-verification"
          role="region"
          aria-label="Trace verification coverage"
        >
          <table>
            <caption>
              Implemented behavior and the failure each check addresses.
            </caption>
            <thead>
              <tr>
                <th scope="col">Scenario</th>
                <th scope="col">Expected behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Accept an unsupported decision</th>
                <td>
                  Block acceptance and explain which supporting evidence is
                  needed.
                </td>
              </tr>
              <tr>
                <th scope="row">Edit a linked source</th>
                <td>
                  Flag the accepted decision for review while keeping its
                  evidence trail intact.
                </td>
              </tr>
              <tr>
                <th scope="row">Delete and undo</th>
                <td>
                  Update dependent records, then restore the prior graph through
                  undo.
                </td>
              </tr>
              <tr>
                <th scope="row">Reload after editing</th>
                <td>Recover the saved workspace from IndexedDB.</td>
              </tr>
              <tr>
                <th scope="row">Import invalid or cross-study references</th>
                <td>Reject the file before replacing saved work.</td>
              </tr>
              <tr>
                <th scope="row">Filter, sort, and switch views</th>
                <td>
                  Change the presentation while preserving the selected records
                  and underlying data.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="refined-note">
          <strong>Working result</strong>
          <p>
            A deployed research workspace with editable records, inspectable
            source relationships, review tracking, persistence, and recovery.
            The public demo and source are available at the top of this case
            study.
          </p>
        </div>
        <div className="refined-two">
          <article>
            <h3>Next product validation</h3>
            <p>
              Observe designers completing a synthesis task with their own
              notes. Check whether they understand the three record types, can
              trace a decision to its sources, and notice when a decision needs
              review. That study would determine whether the structure helps in
              real work.
            </p>
          </article>
          <article>
            <h3>Next engineering boundary</h3>
            <p>
              A shared service would need authentication, authorization,
              server-side validation, a database, and a strategy for conflicting
              edits. I would establish that collaboration model before
              presenting this local application as a team product.
            </p>
          </article>
        </div>
      </section>
      <section className="refined-chapter" id="trace-pilot" aria-labelledby="trace-pilot-heading">
        <div className="refined-heading"><p className="refined-kicker">08 / Research pilot</p><h2 id="trace-pilot-heading">Test whether the evidence chain helps with a real task.</h2><p>The next study is prepared for designers and student researchers who synthesize findings. Recruitment is the next step; no participant outcomes have been collected for this pilot.</p></div>
        <div className="study-review-grid"><article><h3>Trace a decision</h3><p>Observe whether someone can find supporting evidence, change it, and explain why a decision needs review. Record independent and assisted completion separately.</p></article><article><h3>Inspect persistence</h3><p>Reload after a saved edit and check what remains. A software persistence check demonstrates behavior, while participant understanding needs a real session.</p></article><article><h3>Check return use</h3><p>Follow up after seven days about use for an actual task. A stated intention to return is not evidence of retention.</p></article></div>
        <div className="refined-note"><strong>Research status: not collected</strong><p>Task success, time on task, and repeat-use results will be reported after real sessions. Fictional sample records and automated checks are kept separate from participant evidence.</p></div>
        <div className="study-source-links"><a href="/lab/trace/?challenge=1">Try the hands-on review ↗</a><a href="/research/trace-pilot-guide.md" target="_blank" rel="noreferrer">Read the pilot protocol ↗</a><a href="/research/trace-session-sheet.csv" download>Download the session sheet ↓</a></div>
      </section>
    </main>
  )
}
