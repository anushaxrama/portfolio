"use client"

import StudyChapter from '../components/StudyChapter'
import StudyEvidenceFigure from '../components/StudyEvidenceFigure'
import StudyEvidenceSwitcher from '../components/StudyEvidenceSwitcher'

const screens = [
  ['/spotify/spotify-1.png', 'Your Threads', 'Give rediscovery a recognizable starting point.', 'Music is grouped into contexts a listener can recognize, rather than adding another undifferentiated saved-song list.'],
  ['/spotify/spotify-2.png', 'Listening Memory', 'Show a pattern with enough context to question it.', 'A time range and listening context help make a pattern interpretable. Percentages and tracks in these mockups are illustrative, not research outcomes.'],
  ['/spotify/spotify-3.png', 'Emotional Clusters', 'Offer a route into music without claiming to know a person’s feelings.', 'Clusters explore a mood-based way to browse. A production version would need clear labels and a way for the listener to correct an unsuitable grouping.'],
  ['/spotify/spotify-4.png', 'Thread Card', 'Explain the invitation before asking for attention.', 'The card connects a collection to its listening context. The useful question is whether that explanation helps someone choose, not whether it creates more cards to browse.'],
  ['/spotify/spotify-5.png', 'Thread Detail', 'Keep the reason beside the music.', 'The detail view places “Why this exists” near the tracks and playback controls, so the listener can inspect the proposed connection.'],
  ['/spotify/spotify-6.png', 'Now Playing Memory', 'Carry the context into playback.', 'Rediscovery should lead to listening without losing the thread that made the track worth returning to.'],
] as const

export default function SpotifyCaseStudy() {
  return <main className="refined-story spotify-focused-story">
    <StudyChapter id="spotify-framing" number="01" phase="Frame the opportunity" title="Preserve the context behind a saved song." intro="Spotify Threads is an independent music-memory concept. I explored how a listener might return to a saved track through the moment, intention, or pattern associated with it, rather than relying only on the track’s name.">
      <div className="refined-note"><strong>The design question</strong><p>Can a listener recognize a meaningful collection, understand why it was suggested, and move into playback without losing that context?</p></div>
      <dl className="refined-facts"><div><dt>Research scope</dt><dd>24 survey respondents, with supporting research recordings.</dd></div><div><dt>My contribution</dt><dd>Research synthesis, concept framing, user flows, and mobile interface design.</dd></div><div><dt>Project status</dt><dd>Independent concept. No Spotify integration or measured product outcome is claimed.</dd></div></dl>
    </StudyChapter>

    <StudyChapter id="spotify-research" number="02" phase="Research & synthesis" title="Organize the findings around a return to listening." intro="The research explored revisiting saved music, understanding recommendations, and choosing music with intention. I grouped the material into three themes and used them as design prompts, rather than treating a small sample as a statement about all listeners.">
      <div className="study-review-grid"><article><h3>Memory & context</h3><p>How might someone recover the context of a past listen? I explored listening-memory views and recognizable collections.</p></article><article><h3>Intentional listening</h3><p>How might the experience support a reason to listen now? I connected browsing to a focused collection and a direct playback action.</p></article><article><h3>Personal connection</h3><p>How might someone understand why songs belong together? I gave the grouping an explanation instead of relying on a title alone.</p></article></div>
      <details className="refined-details"><summary>Inspect the six research recording clips</summary><p>Research recordings inform the concept. They are not evidence that the proposed interface improved listening behavior.</p><StudyEvidenceSwitcher label="Choose a Spotify research recording" labels={Array.from({length:6}, (_, index) => `Clip ${index + 1}`)}>{Array.from({length:6}, (_, index) => <div className="study-research-recording" key={index}><video controls playsInline preload="none" aria-label={`Spotify research recording ${index + 1}`}><source src={`/spotify/research/session-${index + 1}.mp4`} type="video/mp4" />Your browser does not support video.</video><a href={`/spotify/research/session-${index + 1}.mp4`} target="_blank" rel="noreferrer">Open research clip {index + 1} ↗</a></div>)}</StudyEvidenceSwitcher></details>
    </StudyChapter>

    <StudyChapter id="spotify-iteration" number="03" phase="Structure the journey" title="Move from a recognizable thread to a reason to play." intro="The early layout explores browsing threads, selecting listening intent, inspecting a collection, and returning to playback. I used the wireframes to work through the sequence before refining the mobile screens.">
      <StudyEvidenceFigure src="/spotify/spotify-lofi-wireframes.png" alt="Spotify Threads early wireframe layouts" caption="Iteration artifact · Early layouts for browsing, listening context, and playback." />
      <ol className="study-task-path" aria-label="Spotify Threads proposed listening journey">{['Recognize a thread', 'Inspect its context', 'Choose a track', 'Return to listening'].map(step => <li key={step}>{step}</li>)}</ol>
      <div className="refined-two"><article><h3>Why a thread?</h3><p>A playlist can already collect songs. The concept needs to add a useful explanation of why those songs belong together, otherwise it is another name for the same organizing task.</p></article><article><h3>The cost of the idea</h3><p>Context adds information before playback. I kept the explanation close to the tracks and controls so understanding the grouping would not require a separate detour.</p></article></div>
    </StudyChapter>

    <StudyChapter id="spotify-design" number="04" phase="Explore the interfaces" title="Make each screen answer a listening question." intro="Select a screen to inspect the concept and its design rationale. These are designed states with sample content, not captures of a released Spotify feature.">
      <StudyEvidenceSwitcher label="Spotify Threads final screens" labels={screens.map(screen => screen[1])}>{screens.map(([src, label, title, why]) => <div className="study-screen-decision" key={label}><StudyEvidenceFigure src={src} alt={`Spotify Threads ${label} concept screen`} caption={`Independent concept · ${label}. Listening figures and recommendations are sample content.`} phone /><div className="study-screen-rationale"><div><h3>{title}</h3><p>{why}</p></div></div></div>)}</StudyEvidenceSwitcher>
    </StudyChapter>

    <StudyChapter id="spotify-evaluation" number="05" phase="Evaluation & next steps" title="Check whether the explanation helps someone choose." intro="The research and artifacts establish a design direction. A useful next evaluation would test whether the new grouping helps someone find and understand music they want to hear, rather than measuring engagement with the interface alone.">
      <div className="study-review-grid"><article><h3>Comprehension</h3><p>Ask a listener to explain why a thread was created and whether its songs fit that explanation. Inspect misunderstandings before optimizing interaction counts.</p></article><article><h3>Rediscovery</h3><p>Ask them to find a meaningful saved track through a remembered context, then compare with the existing library path. Observe success and unnecessary steps.</p></article><article><h3>Control & trust</h3><p>Check what happens when a grouping feels wrong. A production design should let the listener dismiss or correct it and understand what listening data is being used.</p></article></div>
      <p className="study-outcome-line"><strong>My takeaway:</strong> an explanation earns its space only if it helps someone make a listening choice. The next iteration should be driven by that task, not by adding more personalization surfaces.</p>
    </StudyChapter>
  </main>
}
