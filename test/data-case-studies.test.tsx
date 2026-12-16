import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import DataProjectCaseStudy, { DataProjectPreview } from '@/portfolio/pages/data-project-case-study'
import { dataProjects, dataProjectSlugs } from '@/portfolio/components/dataProjects'
import { dataProjectDossiers } from '@/portfolio/components/dataProjectDossiers'

afterEach(cleanup)

describe('Data case studies', () => {
  it.each(dataProjectSlugs)('connects %s decisions, artifacts, and acceptance evidence', slug => {
    const dossier = dataProjectDossiers[slug]
    const { container } = render(<DataProjectCaseStudy slug={slug} />)
    expect(container.querySelectorAll('.refined-chapter')).toHaveLength(7)
    expect(screen.getByRole('heading', { name: dossier.problemTitle })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Tools, responsibilities, and reviewable outputs' })).toHaveTextContent(dossier.tools[0].artifact)
    const verification = screen.getByRole('table', { name: 'Acceptance criteria and available evidence' })
    dossier.checks.forEach(check => expect(verification).toHaveTextContent(check.observed))
    expect(screen.getByText(dossier.walkthrough.context)).toBeVisible()
    expect(container.querySelectorAll('.data-walkthrough li')).toHaveLength(4)
    const decisions = screen.getByRole('tablist', { name: `Explore ${dataProjects[slug].name} implementation decisions` })
    within(decisions).getAllByRole('tab').forEach((tab, index) => {
      fireEvent.click(tab)
      const panel = document.getElementById(tab.getAttribute('aria-controls')!)!
      expect(panel).toBeVisible()
      expect(panel).toHaveTextContent(dossier.decisions[index].alternative)
      expect(panel).toHaveTextContent(dossier.decisions[index].rationale)
      expect(panel).toHaveTextContent(dossier.decisions[index].cost)
    })
    expect(existsSync(resolve('public', dataProjects[slug].image.slice(1)))).toBe(true)
  })

  it('keeps direct and broker replay populations separate in the updated SignalFlow evidence', () => {
    render(<DataProjectCaseStudy slug="signalflow" />)
    const evidence = screen.getByRole('table', { name: 'Acceptance criteria and available evidence' })
    expect(evidence).toHaveTextContent('672 recorded events')
    expect(evidence).toHaveTextContent('separate 674-payload snapshot')
    expect(evidence).toHaveTextContent('simulated consumer')
    expect(evidence).toHaveTextContent('December 14')
  })

  it.each(['patient-journey', 'diabetes-readmission'] as const)('shows executed %s results while keeping private source and records private', slug => {
    const { container } = render(<DataProjectCaseStudy slug={slug} />)
    expect(container.querySelectorAll('.data-proof-metrics > div')).toHaveLength(3)
    expect(screen.queryByText('Review finding · not yet fixed')).toBeNull()
    expect(screen.getByRole('link', { name: /Executed .* record/ })).toHaveAttribute('href', dataProjectDossiers[slug].execution!.href)
    expect(container).toHaveTextContent('December 16, 2026')
    expect(container.querySelector('a[href*="github.com"]')).toBeNull()
    expect(container).toHaveTextContent('private repository')
    expect(container).toHaveTextContent('not published here')
    expect(container).not.toHaveTextContent('0.6702')
  })

  it('pins public evidence links to the reviewed repository snapshots', () => {
    for (const dossier of Object.values(dataProjectDossiers).filter(item => item.public)) {
      for (const link of [...dossier.evidence, ...dossier.checks.flatMap(check => check.source ? [check.source] : []), ...(dossier.analysis ? [dossier.analysis.source] : [])]) {
        expect(link.href).toContain(`/blob/${dossier.revision}/`)
        expect(link.href).not.toContain('/blob/main/')
      }
    }
  })

  it.each(dataProjectSlugs)('opens the original %s preview without cropping or a mismatched colored stage', slug => {
    render(<DataProjectPreview slug={slug} />)
    const image = screen.getByRole('img')
    expect(image.closest('a')).toHaveAttribute('href', dataProjects[slug].image)
    expect(image.closest('figure')).toHaveClass('data-project-preview')
    const css = readFileSync(resolve('portfolio/case-study-interactions.css'), 'utf8')
    expect(css).toMatch(/\.case-study-experience \.study-cover \.study-product-stage,[\s\S]*?background: var\(--background\)/)
  })
})
