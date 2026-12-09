import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CrusoeCaseStudy from '@/portfolio/pages/case-study-crusoe'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { emptyStateV2Screens } from '@/portfolio/components/CrusoeEmptyStateV2'
import { crusoeNarratives } from '@/portfolio/components/CrusoeStoryContent'

vi.mock('@/portfolio/compat', () => ({ Link: (props: Record<string, unknown>) => <a {...props} />, Image: ({fill: _f, priority: _p, ...props}: Record<string, unknown>) => <img {...props} /> }))
beforeEach(() => { window.history.replaceState({}, '', '/case-study/crusoe/'); vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} }) })
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals() })
describe('Crusoe evidence and claim integrity', () => {
  it('leads with the original problem and distinguishes the initial design from proposed V2', () => {
    const { container } = render(<CrusoeCaseStudy />)
    fireEvent.click(screen.getByRole('button', { name: 'Read project 02: Empty-state system' }))
    const panel = screen.getByRole('tabpanel', { name: 'Empty-state system project' })
    const images = [...panel.querySelectorAll('img')].map(image => image.getAttribute('src'))
    expect(images.indexOf('/images/crusoe/current-resource-empty.png')).toBeLessThan(images.indexOf('/images/crusoe/final-instances-empty.png'))
    const comparison = within(panel).getByRole('group', { name: 'Instances before and final V1 design' })
    expect(within(comparison).getAllByRole('img').map(img => img.getAttribute('src'))).toEqual(['/images/crusoe/current-resource-empty.png', '/images/crusoe/final-instances-empty.png'])
    expect(comparison).toHaveTextContent('After · Final V1 design')
    expect(panel).toHaveTextContent('Before · Existing Instances page')
    expect(panel).toHaveTextContent('After · Designed V1 guidance pattern')
    expect(panel).toHaveTextContent('Designed V2 · Next cycle')
    expect(panel).toHaveTextContent('The tradeoff:')
    expect(panel).toHaveTextContent('verified customer outcome data is not available')
    expect(container).not.toHaveTextContent(/60%|72%|85%|80%|25%|22%/)
    const details = panel.querySelector('details')!
    expect(details).not.toHaveAttribute('open')
    fireEvent.click(within(details).getByText('See the research synthesis'))
    expect(details).toHaveAttribute('open')
  })
  it('exposes every saved V2 product state and all four banner variants', () => {
    render(<CrusoeCaseStudy />)
    fireEvent.click(screen.getByRole('button', { name: 'Read project 02: Empty-state system' }))
    const tabs = screen.getByRole('tablist', { name: 'Explore V2 product states' })
    expect(within(tabs).getAllByRole('tab')).toHaveLength(7)
    for (const design of emptyStateV2Screens) {
      const tab = within(tabs).getByRole('tab', { name: new RegExp(design.label.replace('·', '.*')) })
      fireEvent.click(tab)
      expect(tab).toHaveAttribute('aria-selected', 'true')
      const image = screen.getByRole('img', { name: design.alt })
      expect(image).toHaveAttribute('src', `/images/crusoe/${design.file}`)
      expect(image.closest('a')).toHaveAttribute('href', `/images/crusoe/${design.file}`)
      expect(existsSync(resolve('public/images/crusoe', design.file))).toBe(true)
    }
    const banners = screen.getByRole('group', { name: 'V2 banner designs' })
    expect(within(banners).getAllByRole('img')).toHaveLength(4)
    expect(banners.querySelector('[hidden], details')).toBeNull()
    expect(screen.getByLabelText('Next-cycle implementation checks')).toHaveTextContent('ready cluster should replace')
    expect(screen.getByText(/Designed for the next cycle. These screens/)).toHaveTextContent('not a claim that it shipped')
  })

  it('keeps useful scope counts separate from performance claims', () => {
    expect(crusoeNarratives['empty-state-system'].metrics).toEqual([])
    expect(crusoeNarratives['heuristic-evaluation'].metrics).toEqual([['3', 'reviewed journeys', 'Audit scope']])
    for (const story of Object.values(crusoeNarratives)) {
      expect(story.metricSource).toBeNull()
      expect(JSON.stringify(story.metrics)).not.toMatch(/%|faster|retention/)
    }
  })
  it('preserves the supporting decision explorer and optional journey evidence', () => {
    render(<CrusoeCaseStudy />)
    fireEvent.click(screen.getByRole('button', { name: 'Read project 03: Heuristic evaluation' }))
    const panel = screen.getByRole('tabpanel', { name: 'Heuristic evaluation project' })
    expect(within(panel).getByText('Safer API-key defaults')).toBeInTheDocument()
    const dossiers = [...panel.querySelectorAll('.crusoe-journey-dossier')]
    expect(dossiers).toHaveLength(3)
    expect(dossiers.map(el => el.querySelector('summary strong')?.textContent)).toEqual(['API keys', 'Cost monitoring', 'Monitoring + debugging'])
  })
})
