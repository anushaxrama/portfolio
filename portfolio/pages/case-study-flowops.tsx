"use client"

import StudyChapter from '../components/StudyChapter'
import StudyEvidenceFigure from '../components/StudyEvidenceFigure'
import StudyEvidenceSwitcher from '../components/StudyEvidenceSwitcher'
import FlowOpsFlows from '../components/FlowOpsFlows'

const screens = [
  { src: '/flowops1.png', label: 'Request dashboard', alt: 'FlowOps request dashboard with status, priority, owner, and service-level indicators', decision: 'Make the next intervention visible.', why: 'A shared request list provides orientation. Status and ownership answer who needs to act; priority and the service deadline answer what needs attention.', tradeoff: 'A dense table supports comparison, but is a poor place for the complete conversation. Keep detail in the request view.' },
  { src: '/flowops2.png', label: 'Request detail', alt: 'FlowOps request detail with its timeline, context, and available actions', decision: 'Keep the decision beside its context.', why: 'The detail view brings the request, history, and actions together so an approver does not need to reconstruct the conversation elsewhere.', tradeoff: 'One detail structure can be shared, while available actions differ by role and request state.' },
  { src: '/flowops3.png', label: 'Agent triage', alt: 'FlowOps agent triage queue with prioritized requests', decision: 'Separate urgency from the order of arrival.', why: 'The agent queue surfaces priority and approaching deadlines so the oldest or loudest request does not automatically become the next task.', tradeoff: 'A prioritization rule must be explainable. The concept needs a visible reason and a manual escalation path before real operational use.' },
  { src: '/flowops4.png', label: 'Workflow configuration', alt: 'FlowOps workflow configuration interface', decision: 'Keep configuration out of everyday fulfillment.', why: 'A separate administrative view lets operational roles work within a workflow without exposing every policy setting in their main task.', tradeoff: 'Changing a policy can affect open requests. Versioning and the effect on existing work would need explicit rules in production.' },
] as const

export default function FlowOpsCaseStudy() {
  return <main className="refined-story case-study-flowops flowops-focused-story">
    <StudyChapter id="flowops-framing" number="01" phase="Frame the system" title="One request. Several people with different decisions to make." intro="FlowOps is a two-week workflow concept. I used request submission, approval, triage, and resolution to explore a common coordination problem: a request can have a status without making its next owner or action clear.">
      <div className="refined-note"><strong>The product hypothesis</strong><p>Make ownership, required information, and the next action explicit at each handoff. The role model and scenario mapping are design assumptions, not findings from a documented customer study.</p></div>
      <dl className="refined-facts"><div><dt>My contribution</dt><dd>Workflow modeling, information hierarchy, role-specific interfaces, and a high-fidelity prototype.</dd></div><div><dt>Primary constraint</dt><dd>Keep the complete request path understandable without designing a full enterprise administration suite.</dd></div><div><dt>Deliberate boundary</dt><dd>Prototype interactions do not demonstrate production authorization, notifications, or service-level enforcement.</dd></div></dl>
    </StudyChapter>

    <StudyChapter id="flowops-state-model" number="02" phase="Model the handoff" title="A state should explain who acts next." intro="I mapped the request lifecycle before treating each screen as an isolated dashboard. Requester, approver, agent, and administrator share the same request, but need different context and actions.">
      <StudyEvidenceFigure src="/flowops-request-lifecycle.png" width={1024} height={545} alt="FlowOps request lifecycle and exception branches" caption="Design artifact · The lifecycle includes the normal path, requests for information, rejection, and blocked work." />
      <FlowOpsFlows type="roles" selectable />
      <div className="refined-two"><article><h3>Why role-specific views?</h3><p>A universal dashboard would make every role sift through controls meant for someone else. I kept the record shared and adapted the view around the decision each person needs to make.</p></article><article><h3>Where the model needs care</h3><p>“Needs info” must identify the person expected to respond. “Resolved” and “Closed” need different meanings, so an agent finishing work does not silently stand in for the requester accepting it.</p></article></div>
    </StudyChapter>

    <StudyChapter id="flowops-interface-decisions" number="03" phase="Design the work surface" title="Keep the overview scannable and the decision inspectable." intro="The four final screens apply the role model to concrete tasks. Select a view to inspect the interface and the tradeoff behind it.">
      <StudyEvidenceSwitcher label="FlowOps final product screens" labels={screens.map(screen => screen.label)}>{screens.map(screen => <div key={screen.src} className="study-screen-decision"><StudyEvidenceFigure src={screen.src} alt={screen.alt} caption={`Proposed interface · ${screen.label}. Sample records illustrate the design.`} /><div className="study-screen-rationale"><div><h3>{screen.decision}</h3><p>{screen.why}</p></div><div><strong>The tradeoff</strong><p>{screen.tradeoff}</p></div></div></div>)}</StudyEvidenceSwitcher>
    </StudyChapter>

    <StudyChapter id="flowops-recovery" number="04" phase="Design the exceptions" title="An interrupted request should still have a route forward." intro="The normal path is only one part of the product. I mapped clarification and escalation paths to make unfinished work visible rather than leaving it in an ambiguous status.">
      <FlowOpsFlows type="workflows" selectable />
      <div className="refined-two"><article><h3>State is more than a badge</h3><p>Color is a scanning aid. Labels, owner, required response, and the service deadline need to carry the meaning. A blocked request needs a reason and a recovery action.</p></article><article><h3>A view is not a permission</h3><p>A role switcher demonstrates different interfaces. A production implementation must authorize each action on the server and handle a request changing while someone is reviewing it.</p></article></div>
    </StudyChapter>

    <StudyChapter id="flowops-evaluation" number="05" phase="Delivery & evaluation" title="Check whether each handoff can be understood." intro="The result is a role-based workflow design and prototype direction. It demonstrates the interaction model; it does not establish shorter resolution times or fewer service-level breaches.">
      <div className="study-review-grid"><article><h3>Task to validate</h3><p>Submit a request, ask for missing information, resume approval, and resolve it. Ask each person to identify who acts next and what is still needed.</p></article><article><h3>Failure to inspect</h3><p>Change the request during review, miss a deadline, or lose access to an action. Check that the person sees the current state and a useful recovery path.</p></article><article><h3>What I would measure</h3><p>Correct handoffs, requests returned for avoidable missing information, and time spent waiting for an identified owner. Establish a baseline before claiming improvement.</p></article></div>
    </StudyChapter>
  </main>
}
