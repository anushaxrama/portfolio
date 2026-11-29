import { redirect } from 'next/navigation'

// Keep older shared links pointed at the actual internship case study.
export default function CrusoeLegacyRoute() {
  redirect('/case-study/crusoe/')
}
