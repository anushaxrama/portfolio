"use client"

import { useState } from 'react'
import { PortfolioImage } from '../components/PortfolioImage'
import StudyChapter from '../components/StudyChapter'
import StudyEvidenceFigure from '../components/StudyEvidenceFigure'
import StudyChoices from '../components/StudyChoices'
import { projectResources } from '../components/projectResources'
import NeuraUserFlows from '@/portfolio/components/NeuraUserFlows'
import NeuraWalkthroughVideo from '@/portfolio/components/NeuraWalkthroughVideo'
import neuraWalkthroughs from '@/portfolio/components/neuraWalkthroughs.json'

const screens = [
  ['Dashboard','/neuranote/neuranote-4.png','Notes, concept maps, and review share one learning workspace.'],
  ['Concept map','/neuranote/neuranote-5.png','Connections make relationships between ideas visible.'],
  ['Review','/neuranote/neuranote-6.png','Recall prompts turn saved information into an active task.'],
] as const

export default function NeuraNoteCaseStudy() {
  const [screen,setScreen] = useState(0)
  const current = screens[screen]
  return <main className="refined-story neura-focused-story">
    <StudyChapter id="neura-research" number="01" phase="Problem & research" title="Make a saved note useful during the next study session." intro="NeuraNote is an independent learning concept informed by cognitive science. I started with a hypothesis: organizing notes can feel productive without helping someone explain or recall the material later.">
      <dl className="refined-facts"><div><dt>Survey</dt><dd>28 respondents</dd></div><div><dt>Usability sessions</dt><dd>6 participants</dd></div><div><dt>My work</dt><dd>Research, synthesis, flows, interface design, and frontend prototyping.</dd></div></dl>
      <p>The survey explored how people take notes, the tools and devices they use, and what happens when they return to study. I used that work to frame a learning workflow rather than another general document editor. The later moderated sessions examined whether participants understood the proposed interactions.</p>
      <div className="refined-note neura-problem"><strong>The design question</strong><p>How can capture, relationships between ideas, and active review support one another without making note-taking itself more demanding?</p></div>
    </StudyChapter>

    <StudyChapter id="neura-synthesis" number="02" phase="Synthesis & scope" title="Connect three learning tasks instead of adding more note features." intro="I organized the concept around a repeatable loop: capture an idea, connect it to related material, and return to it through an explanation or recall prompt. That loop shaped both the navigation and the scope.">
      <ol className="study-trace-list" aria-label="NeuraNote design priorities"><li><h3>Keep capture familiar</h3><p>A note needs a straightforward writing and saving path. Summarization or concept tools should support that task, not require the student to configure a learning system before recording an idea.</p></li><li><h3>Make the connection inspectable</h3><p>A generated label is not yet a useful relationship. Keep the originating note reachable so a student can understand why a concept exists and check it against the material.</p></li><li><h3>Give saved material a next action</h3><p>Review should ask the student to explain an idea rather than simply reread a summary. The interface must also explain what to do when no reviewable concepts exist yet.</p></li></ol>
      <p>I kept broader knowledge-management features outside the core path. The first question was whether this learning loop was understandable, not whether the editor could match every capability of an established notes app.</p>
    </StudyChapter>

    <StudyChapter id="neura-exploration-sketches" number="03" phase="Ideation & early structure" title="Work through the navigation before committing to a polished workspace." intro="The early sketches place a dashboard, notes, concepts, and review in a persistent shell. They let me examine how a person would move between activities and where a relationship view would add value.">
      <StudyEvidenceFigure src="/neuranote/lofi-sketches-1.png" alt="NeuraNote original paper sketches of the dashboard, notes, concept map, and review views" caption="Early design artifact · Paper sketches exploring the workspace and learning loop." />
      <StudyChoices label="NeuraNote organizational tradeoffs" choices={[
        {title:'A familiar list of notes',benefit:'Fast scanning and a low learning cost for writing and retrieval.',cost:'Relationships remain implicit, and a saved note has no clear study follow-up.',outcome:'Retain the familiar note list as the capture foundation.'},
        {title:'A concept map as the main view',benefit:'Relationships between ideas are visible in one space.',cost:'A graph can be difficult to enter, especially before notes or concepts exist.',outcome:'Make mapping a connected destination, not a requirement before writing.'},
        {title:'A connected study loop',benefit:'Capture, mapping, and recall have distinct tasks and a shared context.',cost:'The transitions need explicit labels and predictable empty states.',outcome:'Use the persistent workspace to connect these tasks while keeping their purposes clear.'},
      ]} />
    </StudyChapter>

    <StudyChapter id="neura-iteration" number="04" phase="Prototype, test & revise" title="Make the transition from a note to a concept explicit." intro="I tested the mid-fidelity prototype in moderated sessions with six participants. Three were unsure when concepts would be extracted automatically versus added manually. That finding led me to distinguish those actions more clearly.">
      <StudyEvidenceFigure src="/neuranote/midfi-wireframes.png" alt="NeuraNote mid-fidelity workspace and note-taking wireframes" caption="Iteration artifact · Mid-fidelity workspace used to explore the flow." />
      <ol className="study-trace-list" aria-label="NeuraNote usability finding and response"><li><h3>Observed confusion</h3><p>The student could not reliably predict whether saving a note and generating concepts were the same action. That uncertainty interrupts the learning loop before the map or review tools become useful.</p></li><li><h3>Design response</h3><p>Make extraction an identifiable action and show the resulting concepts beside the note. If saving also triggers extraction, explain that behavior before the action and keep its result visible afterward.</p></li><li><h3>Follow-up question</h3><p>Can a new participant predict what will happen, find the concepts, and return to the source note? That is the usability question to retest; the available sessions do not establish improved memory or long-term learning.</p></li></ol>
      <StudyEvidenceFigure src="/neuranote/midfi-review.png" alt="NeuraNote mid-fidelity review states showing no concepts, ready to review, and an explanation prompt" caption="State exploration · Review needs a useful empty state, a clear entry, and a focused explanation task." />
    </StudyChapter>

    <StudyChapter id="neura-exploration" number="05" phase="Final journeys & interface decisions" title="One workspace. A few clear learning tasks." intro="The final direction keeps capture, concepts, and review in the same navigation. Choose a journey to inspect the sequence, then compare the main interfaces.">
      <NeuraUserFlows />
      <div className="refined-gallery-controls" role="group" aria-label="NeuraNote final screens">{screens.map(([label],index)=><button key={label} aria-pressed={screen===index} onClick={()=>setScreen(index)}>{label}</button>)}</div>
      <figure className="refined-figure"><a href={current[1]} target="_blank" rel="noreferrer"><PortfolioImage src={current[1]} alt={`NeuraNote ${current[0]} final design`} loading="lazy" /></a><figcaption>{current[2]}</figcaption></figure>
      <div className="study-review-grid"><article><h3>Dashboard</h3><p>Orient someone returning to study. The useful next action is more important than a collection of decorative activity totals.</p></article><article><h3>Concept map</h3><p>Make a relationship worth inspecting. Keep a path back to the source instead of presenting a generated connection as established knowledge.</p></article><article><h3>Review</h3><p>Focus on one explanation at a time. Reference material should support checking after an attempt rather than replace the recall task.</p></article></div>
    </StudyChapter>

    <StudyChapter id="neura-implementation" number="06" phase="Frontend implementation & boundaries" title="Make the learning loop usable without a service dependency." intro="The linked React and TypeScript prototype supports notes and study tools with browser-local data. It is a working frontend demonstration, with deliberately bounded behavior rather than a production learning assessment service.">
      <div className="refined-two"><article><h3>State that connects the views</h3><p>Notes are saved in local storage, and their concepts feed the concept and review views. This lets someone create material and see it used elsewhere in the same browser. It also means data is not synchronized across devices or accounts.</p></article><article><h3>Inspect the helper behavior</h3><p>The public demo extracts frequent terms locally and builds explanation prompts from them. Its feedback asks the student to check against their notes; it does not assess correctness or demonstrate an AI model improving learning.</p></article></div>
      <div className="study-source-links"><a href={projectResources.neuranote.code.href} target="_blank" rel="noreferrer">Inspect the prototype source ↗</a><a href={projectResources.neuranote.demo.href} target="_blank" rel="noreferrer">Try the browser prototype ↗</a></div>
      <p>The implementation makes the design tension visible: an automatic helper can remove effort, but the student still needs to understand its trigger, inspect its output, and recover when the suggested concept is unhelpful.</p>
    </StudyChapter>

    <StudyChapter id="neura-evaluation" number="07" phase="Walkthrough, outcome & reflection" title="Separate an understandable study flow from a learning outcome." intro="The delivered work connects research, early sketches, mid-fidelity testing, final interfaces, and a browser prototype. The recordings show the designed onboarding and study sequence.">
      <details className="refined-details"><summary>Watch the timestamped design walkthroughs</summary>{(['onboarding','workflow'] as const).map(key=>{const v=neuraWalkthroughs[key];return <div key={key}><h3>{key==='onboarding'?'Onboarding':'Notes to review'}</h3><NeuraWalkthroughVideo label={`NeuraNote ${key} walkthrough`} poster={v.poster} sources={[{src:v.src,type:'video/mp4'}]} chapters={v.chapters} captions={v.captions} width={v.width} height={v.height} /></div>})}</details>
      <div className="refined-note neura-note-block"><strong>What I would validate next</strong><p>First ask a new participant to create a note, predict what extraction will do, and locate the resulting concepts without help. Inspect misunderstanding and recovery. A separate, longer study would be needed to evaluate review habits and recall.</p></div>
      <p>My main lesson was to design the transitions, not only the destinations. A well-designed concept map or review screen is of little use if the student cannot understand how their own note gets there.</p>
    </StudyChapter>
  </main>
}
