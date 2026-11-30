import type { Metadata } from 'next'
import CaseStudyExperience from '@/portfolio/components/CaseStudyExperience'
import CaseStudyPage from '@/portfolio/pages/case-study-habitat'

export const metadata: Metadata = { title: "HABITat · UC Davis Student Life | Anusha Ramachandran", description: "A habit-building mobile concept for UC Davis students, with research, design decisions, and an interactive Figma prototype." }

export default function Page() {
  return <CaseStudyExperience slug="habitat"><CaseStudyPage /></CaseStudyExperience>
}
