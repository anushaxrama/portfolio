"use client"

import { useEffect, useState } from 'react'

export default function TraceChallenge() {
  const [visible, setVisible] = useState(false)
  const [started, setStarted] = useState<number | null>(null)
  const [checked, setChecked] = useState<boolean[]>([false, false, false])
  const [notes, setNotes] = useState('')
  useEffect(() => { setVisible(new URLSearchParams(window.location.search).get('challenge') === '1') }, [])
  if (!visible) return null
  function download() {
    const report = { kind: 'Self-reported task walkthrough; not a moderated usability study', recordedAt: new Date().toISOString(), elapsedSeconds: started === null ? null : Math.round((Date.now()-started)/1000), taskChecks: checked, notes, limitations: 'Checkboxes and notes are supplied by the reviewer. Elapsed time includes interruptions. This report does not establish usefulness, retention, or the number of independent users.' }
    const url = URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
    const a=document.createElement('a'); a.href=url; a.download='trace-task-walkthrough.json'; a.click(); URL.revokeObjectURL(url)
  }
  return <aside className="trace-challenge" aria-labelledby="trace-challenge-title">
    <div><span>Hands-on product review</span><h2 id="trace-challenge-title">What happens when the evidence changes?</h2><p>Try this task in the sample workspace. Export a backup before editing work you want to keep. This guide does not reset your data.</p></div>
    {started === null ? <button onClick={()=>setStarted(Date.now())}>Start the task</button> : <>
      <ol>{[
        'In Evidence, edit an observation that supports an accepted decision and save the change.',
        'Open Decisions. Find the affected decision and inspect its review status and supporting insight.',
        'Reload the workspace and check that the change remains. Explain what you would review before accepting the decision again.',
      ].map((task,index)=><li key={task}><label><input type="checkbox" checked={checked[index]} onChange={()=>setChecked(values=>values.map((v,i)=>i===index?!v:v))} />{task}</label></li>)}</ol>
      <label className="trace-challenge-notes">What was confusing, unexpected, or missing?<textarea value={notes} onChange={event=>setNotes(event.target.value)} placeholder="Record what happened, including failures. Please omit personal or confidential information." /></label>
      <button onClick={download}>Download my task notes</button><p>Checks are self-reported. Notes stay in this page until downloaded; nothing is submitted. This is not a count of research participants or a measured user outcome.</p>
    </>}
    <a href="/research/trace-pilot-guide.md" target="_blank" rel="noreferrer">Read the facilitated pilot protocol ↗</a>
  </aside>
}
