"use client"

import StudyChapter from '../components/StudyChapter'
import StudyChoices, { StudyProcessNote } from '../components/StudyChoices'
import StudyEvidenceFigure from '../components/StudyEvidenceFigure'
import StudyEvidenceSwitcher from '../components/StudyEvidenceSwitcher'

export default function NexusCaseStudy() {
  return <main className="refined-story nexus-focused-story">
    <StudyChapter id="nexus-brief" number="01" phase="Brief & responsibility" title="Bring the question, models, and history into one workspace." intro="Nexus explored how students could work with multiple AI models in one place. During my product design internship at Narb, I worked on the question-to-answer experience and visual system with engineering.">
      <dl className="refined-facts"><div><dt>Research scope</dt><dd>48 students</dd></div><div><dt>My work</dt><dd>Research synthesis, user flows, interface design, and coded prototyping.</dd></div><div><dt>Core constraint</dt><dd>Make a multi-model product understandable without turning model configuration into the main task.</dd></div></dl>
      <div className="refined-note"><strong>The problem to solve</strong><p>Putting several models in one product removes some tool switching, but it can leave the student with the same comparison work. The design needed to address the task of asking, inspecting, and returning to a question—not simply collect model outputs.</p></div>
    </StudyChapter>

    <StudyChapter id="research" number="02" phase="Research & synthesis" title="Translate concerns about answers into interface requirements." intro="The research notes group the problem into confidence in answers, effort spent comparing tools, and a preference for a simpler workflow. I used those themes to define what the interface should make visible.">
      <ol className="study-trace-list" aria-label="Nexus research themes and design implications">
        <li><h3>Confidence needs context</h3><p>If a student cannot tell which models are involved, a unified answer can feel like another opaque response. Keep model choices available, and distinguish that configuration from evidence supporting the answer.</p></li>
        <li><h3>Comparison carries a reading cost</h3><p>Several answers can help expose disagreement, but they also create more text to evaluate. Give the question a clear starting point and make deeper inspection a deliberate next step.</p></li>
        <li><h3>A question can span several visits</h3><p>Returning to an earlier investigation should not mean starting over. Conversation history needs a stable place in the workspace and enough context to recognize prior work.</p></li>
      </ol>
      <StudyProcessNote>The sample describes the research scope. The themes guide the design; they are not a measured reduction in comparison time or evidence of improved model accuracy.</StudyProcessNote>
    </StudyChapter>

    <StudyChapter id="nexus-options" number="03" phase="Product direction & tradeoffs" title="Reduce the reading burden without hiding how the product works." intro="The central design tension was between exposing model detail and keeping the experience approachable. These alternatives explain the choice behind the unified workspace.">
      <StudyChoices label="Nexus approach tradeoffs" choices={[
        {title:'Separate model workspaces',benefit:'Each model has a familiar, self-contained conversation.',cost:'The student repeats the question and carries context between tools.',outcome:'Bring question entry and ongoing work into a shared workspace.'},
        {title:'All responses at equal weight',benefit:'Differences are available to inspect immediately.',cost:'The interface asks the student to read and reconcile every response.',outcome:'Keep detailed inspection available without making it the only starting point.'},
        {title:'One entry point with model context',benefit:'The writing task stays prominent and selected models remain nearby.',cost:'A unified surface can conceal uncertainty if explanation is too subtle.',outcome:'Use this as the interface direction; retain explicit questions about attribution and disagreement for evaluation.'},
      ]} />
      <p>These are interaction tradeoffs, not a claim that one layout won a controlled comparison. The important distinction is between reducing navigation effort and increasing confidence in an answer: a cleaner screen can do the former without proving the latter.</p>
    </StudyChapter>

    <StudyChapter id="core-product-flow" number="04" phase="Information architecture & interface" title="Make the main task obvious. Keep the controls close." intro="I organized the workspace around a primary composer, nearby model configuration, and a persistent history rail. Each region supports a different moment in the same investigation.">
      <ol className="study-task-path" aria-label="Nexus question workflow">{['Enter a question','Inspect model context','Read and question the answer','Return through history'].map(step=><li key={step}>{step}</li>)}</ol>
      <StudyEvidenceFigure src="/narbl/nexus-workspace-neutral.png" alt="Nexus chat workspace with persistent history, a primary question field, and model selection below the composer" caption="Product UI · Question composer, model controls, and persistent history; greeting anonymized." />
      <div className="study-reasoning-explorer"><StudyEvidenceSwitcher label="Explore Nexus interaction decisions" labels={['Input','Model context','Continuity']}>
        <article><span>Decision 01 / Input</span><h3>One starting point for the question.</h3><p>A prominent composer anchors the task. Keeping model controls near it makes configuration part of the same flow. The tradeoff is a busier input area; the primary writing action must remain visually dominant. The send action, attachment affordance, and selected-model summary should read as one task boundary.</p></article>
        <article><span>Decision 02 / Model context</span><h3>Show model choices without implying certainty.</h3><p>The captured composer shows model selection, not answer-level provenance. I kept that configuration visible; a response still needs attribution and a way to inspect disagreement. Agreement between models is not proof of correctness. Selection tells someone what they asked the system to use, not which source establishes a claim.</p></article>
        <article><span>Decision 03 / Continuity</span><h3>Let people return to an investigation.</h3><p>Persistent history gives ongoing work a recognizable place to return to. Clear conversation names and an explicit new-conversation action matter as the list grows; adding history alone does not solve retrieval. A reopened conversation should preserve its context rather than silently reuse the settings of a new question.</p></article>
      </StudyEvidenceSwitcher></div>
    </StudyChapter>

    <StudyChapter id="nexus-visual-system" number="05" phase="Visual hierarchy & refinement" title="Keep a complex product from feeling like a control panel." intro="The captured interface uses a restrained dark workspace, a distinct history rail, and a clear composer boundary. I treated visual hierarchy as part of task clarity, not a separate decorative layer.">
      <div className="study-review-grid"><article><h3>Primary focus</h3><p>The composer occupies the central task area. Model controls sit close enough to understand their relationship to the question without competing for the first action.</p></article><article><h3>Persistent orientation</h3><p>The history rail separates navigation from answer content. Search and recognizable conversation titles become more important as the archive grows.</p></article><article><h3>State over ornament</h3><p>Selection, focus, availability, and progress need distinct treatments. A quiet visual system leaves room for those signals to be meaningful.</p></article></div>
      <p>The refinement question is whether someone can explain what they can do next and what configuration applies. A polished dark theme does not compensate for an ambiguous selected state or an unreadable secondary label.</p>
    </StudyChapter>

    <StudyChapter id="nexus-handoff" number="06" phase="Prototyping & engineering handoff" title="Describe the transitions as carefully as the resting screen." intro="I translated the research themes into a unified flow and visual system, then worked with engineers on implementation and coded prototypes. A multi-model experience also needs clear behavior when responses do not arrive together.">
      <ol className="study-trace-list" aria-label="Nexus implementation review questions"><li><h3>Before submitting</h3><p>The question and selected models form one request context. Changing a selection should be visible before sending; it should not silently rewrite a conversation already in progress.</p></li><li><h3>While waiting</h3><p>Distinguish an accepted request, a response in progress, and a failure. Partial content must not imply that every selected model has completed. These are interaction requirements to resolve with the implementation.</p></li><li><h3>When continuing</h3><p>A follow-up needs the correct conversation context. Failure should leave the question available to revise or retry, and reopening history should not create an unintended new thread.</p></li></ol>
      <StudyProcessNote>The captured UI demonstrates the design direction. It is not evidence that all of these production behaviors or answer-attribution requirements were released.</StudyProcessNote>
    </StudyChapter>

    <StudyChapter id="reflection" number="07" phase="Outcome, evaluation & reflection" title="Evaluate comprehension separately from answer quality." intro="The delivered work is a unified product-design direction, implementation references, and captured interface. Verified onboarding, growth, and answer-accuracy outcomes are not available.">
      <div className="refined-two"><article><h3>Task-based evaluation</h3><p>Ask a student to submit a question, identify the selected models, inspect a conflicting response, and return to the same conversation. Observe wrong assumptions, context loss, and unnecessary navigation.</p></article><article><h3>Quality evaluation</h3><p>Check the answer against independent evidence. A user feeling confident and a response being correct are different outcomes; both need to be examined.</p></article></div>
      <div className="refined-note"><strong>What I learned</strong><p>Simplifying a multi-model product means choosing where complexity belongs. It should remove repeated setup and navigation while preserving the information a student needs to challenge the result.</p></div>
    </StudyChapter>
  </main>
}
