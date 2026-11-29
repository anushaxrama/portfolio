import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Crusoe Case Study | Anusha Ramachandran',
  description: 'First-run guidance, Console usability, and AI usage and billing during a product design internship at Crusoe.',
}

export default function CrusoeLayout({ children }: { children: React.ReactNode }) {
  return children
}
