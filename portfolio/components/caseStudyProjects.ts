import { dataProjects, dataProjectSlugs } from './dataProjects'

export const caseStudyProjects = {
  ...dataProjects,
  crusoe: {
    name: 'Crusoe', category: 'Cloud infrastructure · Product design internship',
    headline: 'Make complex cloud workflows easier to understand.',
    description: 'During my product design internship, I worked on AI usage and billing, first-run guidance, and Console usability. These three projects show how I mapped problems, made interaction decisions, and worked with product and engineering—from a connected cost investigation to a reusable empty-state pattern.',
    image: '/images/crusoe/usage-to-cost/story-screen-only/billing-comparison.jpg', imageAlt: 'Crusoe final billing prototype with dated totals, daily spend, and product charges', tone: 'blue',
    meta: [['Role', 'Product Design Intern'], ['Timeline', '2026 internship'], ['Responsibility', 'Audit → design → handoff'], ['Team', 'Product, engineering, brand, writing']],
    summary: [['Problem', 'First-run screens offered actions without enough resource context.'], ['My contribution', 'Kept resource explanation, one primary action, and help consistent while adapting the content to each product.'], ['Delivery', 'Initial pattern and a separately labeled proposed V2.']],
  },
  trace: {
    name: 'Trace', category: 'Independent build · Product design + engineering',
    headline: 'From research evidence to a decision you can inspect.',
    description: 'I designed and built a research workspace that connects observations, findings, and product decisions. This case study follows the product framing, interface iteration, data model, and verification behind the working React and TypeScript application.',
    image: '/trace/trace-evidence.jpg', imageAlt: 'Trace evidence library with source-linked observations and tag filters', tone: 'purple',
    meta: [['Role', 'Product designer + frontend engineer'], ['Status', 'Working independent build'], ['Stack', 'React, TypeScript, IndexedDB'], ['Data', 'Local to your browser']],
    summary: [['Problem', 'A decision can outlive the evidence that informed it.'], ['Built', 'Separated observations, insights, and decisions; built validation and recovery around their relationships.'], ['Scope', 'Single-user workspace with browser-local persistence and clearly marked sample data.']],
  },
  krokos: {
    name: 'Krokos Bio', category: 'Biotechnology · Website redesign',
    headline: 'A clearer introduction to plant-cell science.',
    description: 'Krokos Bio grows botanical ingredients from plant cells. I remade its website to bring a complex scientific story into a warmer, more approachable experience—preserving the company’s message, logo, and earthy identity.',
    image: '/krokos/redesign-home-screen.jpg', imageAlt: 'Krokos Bio homepage design with navigation, editorial typography, and Explore action', tone: 'green',
    meta: [['Role', 'Web designer'], ['Scope', 'Visual design, content hierarchy, responsive web'], ['Platform', 'Squarespace'], ['Launch', 'October 2026']],
    summary: [['The brief', 'Modernize the experience without losing the existing company copy, logo, and warm botanical color direction.'], ['My contribution', 'Organized the science around reader questions, then adapted the visual system and responsive layouts to the existing Squarespace plan.'], ['The outcome', 'A live homepage and Press redesign, connected to the company’s existing contact and newsletter destinations.']],
  },
  tonipr: {
    name: 'ToniPR', category: 'AI-powered platform · UI/UX design internship',
    headline: 'One conversation. A complete content system.',
    description: 'ToniPR is an AI-assisted interview product that turns one short conversation into reusable marketing content. Working with the founder and engineering, I designed the complete customer journey—from discovering the product to reviewing finished work.',
    image: '/tonipr/previews/dashboard-overview.jpg', imageAlt: 'ToniPR signed-in dashboard overview with interview credits, start interview, and content formats', tone: 'rose',
    meta: [['Role', 'Product designer'], ['Timeline', 'March–May 2026'], ['Product', 'ToniPR by TunePact'], ['Team', 'Founder + engineering'], ['Scope', 'Brand web, product UX, AI interaction']],
    summary: [['The challenge', 'Founders had expertise to share, but consistent content demanded time, writing confidence, or agency support.'], ['My contribution', 'Partnered with the founder and engineering to make setup choices explicit and keep the interview source beside the content being reviewed.'], ['The delivery', 'Interface designs and a frontend prototype spanning setup, interview states, and content review.']],
  },
  nexus: {
    name: 'Nexus', category: 'AI learning experience · Internship project',
    headline: 'Make a multi-model workflow easier to follow.',
    description: 'I translated research with 48 users into a unified question-to-answer experience at Narb, focusing on the main task, model attribution, and continuity between sessions.',
    image: '/narbl/nexus-workspace-neutral.png', imageAlt: 'Nexus question composer with model selection and conversation history', tone: 'blue',
    meta: [['Role', 'Product design intern'], ['Timeline', '10 weeks'], ['Research', '48 students'], ['Scope', 'Research, product UX, and visual system']],
    summary: [['The challenge', 'Students spent time switching between AI tools and comparing confident but conflicting answers.'], ['My contribution', 'Used research with 48 students to prioritize one question flow, visible model controls, and conversation continuity.'], ['The design direction', 'A unified question flow with visible model controls and conversation history. Outcome improvements have not been verified.']],
  },
  neuranote: {
    name: 'NeuraNote', category: 'Learning & productivity · Concept project',
    headline: 'Turn saved notes into connected ideas and active review.',
    description: 'I designed a calmer study space that turns scattered notes into connected concepts, useful review moments, and material that feels easy to return to.',
    image: '/neuranote/landing-current.jpg', imageAlt: 'Updated NeuraNote landing page with a connected concept-map illustration', tone: 'purple',
    meta: [['Role', 'UX Designer & Researcher'], ['Timeline', '6 weeks'], ['Platform', 'Web application'], ['Focus', 'Memory, review, and comprehension']],
    summary: [['The challenge', 'Collecting notes was easier than connecting ideas, remembering material, and returning to review.'], ['My contribution', 'Connected note capture, explicit concept creation, and active review; refined the transition after usability feedback.'], ['The design direction', 'A research-informed concept and working browser prototype. Improvements in retention or recall have not been measured.']],
  },
  flowops: {
    name: 'FlowOps', category: 'Enterprise platform · Concept project',
    headline: 'Make complex requests easier to move forward.',
    description: 'I designed an enterprise request system that clarifies roles, approvals, handoffs, and status without flattening the complexity real operations teams need.',
    image: '/landing/project-flowops.png', imageAlt: 'FlowOps operational request management dashboard', tone: 'peach',
    meta: [['Role', 'Product Designer'], ['Timeline', '2 weeks'], ['Deliverable', 'High-fidelity prototype'], ['Focus', 'Workflow and decision clarity']],
    summary: [['The challenge', 'Requests can stall when approvals, status, and ownership are spread across roles and tools.'], ['My contribution', 'Kept the request record shared while adapting the view and next action to requester, approver, agent, and administrator.'], ['The design direction', 'An end-to-end prototype with explicit success criteria. Operational improvements are proposed, not production results.']],
  },
  habitat: {
    name: 'HABITat', category: 'UC Davis student life · Mobile concept',
    headline: 'Small habits for a busy Aggie day.',
    description: 'A habit-building concept for UC Davis students, connecting study routines, wellbeing, and shared goals through small rewards and a growing habitat.',
    image: '/habitat/habitat-hero.png', imageAlt: 'HABITat mobile habit tracking experience', tone: 'green',
    meta: [['Role', 'UX Designer'], ['Timeline', '4-week sprint'], ['Team', '4 designers'], ['Context', 'UC Davis student life'], ['Recognition', 'Most User-Centered Design']],
    summary: [['The challenge', 'How can UC Davis students fit small, repeatable routines around classes, studying, and time with friends?'], ['My contribution', 'Connected completed habits to visible rewards and shared progress, working with a team of four designers.'], ['Recognition', 'Awarded Most User-Centered Design. The full story includes research, iteration, and the final walkthrough.']],
  },
  spotify: {
    name: 'Spotify Threads', category: 'Music memory · Independent concept',
    headline: 'Rediscover music through the life around it.',
    description: 'I reimagined music discovery around mood, memory, and the personal context attached to what people play, not another feed of disconnected recommendations.',
    image: '/spotify/spotify-1.png', imageAlt: 'Spotify Threads listening memory mobile interface', tone: 'rose',
    meta: [['Role', 'UX Designer'], ['Timeline', '2 weeks'], ['Platform', 'Mobile · iOS'], ['Focus', 'Listening memory and meaningful discovery']],
    summary: [['The challenge', 'Saved music lost the mood, memory, and personal context that made it meaningful in the first place.'], ['My contribution', 'Connected a recognizable music collection to its explanation and playback, using research themes to shape the mobile concept.'], ['The design direction', 'A mobile concept that makes rediscovery personal. Research sessions and prototype evidence are included below.']],
  },
} as const

export type CaseStudySlug = keyof typeof caseStudyProjects
// Keep one showcase order across the homepage, numbering, and next-project links.
export const featuredCaseStudyOrder: CaseStudySlug[] = ['crusoe', 'nexus', 'neuranote', 'trace', 'tonipr', 'krokos', 'habitat']
// Keep older case-study routes available without inserting them into selected work.
export const caseStudyOrder: CaseStudySlug[] = [...featuredCaseStudyOrder, 'flowops', 'spotify', ...dataProjectSlugs]
