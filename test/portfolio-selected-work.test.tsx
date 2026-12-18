import type { ComponentProps } from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PortfolioLanding from '@/portfolio/components/PortfolioLanding'
import CaseStudyExperience from '@/portfolio/components/CaseStudyExperience'
import { caseStudyOrder, featuredCaseStudyOrder, type CaseStudySlug } from '@/portfolio/components/caseStudyProjects'

vi.mock('@/portfolio/compat', () => ({ Link: (props: ComponentProps<'a'>) => <a {...props} /> }))
vi.mock('@/portfolio/components/FlowingArtwork', () => ({ FlowingArtwork: () => null }))
beforeEach(() => vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} }))
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals() })

describe('Featured portfolio projects', () => {
  it('curates four primary projects and three supporting projects, with HABITat last', () => {
    const { container } = render(<PortfolioLanding />)
    const primary = [...container.querySelectorAll('.projects-list > article')]
    const supporting = [...container.querySelectorAll('.supporting-work-grid > article')]
    expect(primary.map(row => row.querySelector('.project-number')?.textContent)).toEqual(['01 / Crusoe', '02 / Nexus', '03 / NeuraNote', '04 / Trace'])
    expect(supporting.map(row => row.querySelector('.project-number')?.textContent)).toEqual(['05 / ToniPR', '06 / Krokos Bio', '07 / HABITat'])
    // The legacy marker hides blocks when starting at #projects or focusing a preview control.
    expect(container.querySelector('.landing-page [data-reveal]')).toBeNull()
    expect(container.querySelector('.project-preview[data-landing-reveal]')).toBeInTheDocument()
    expect(primary).toHaveLength(4)
    expect(supporting).toHaveLength(3)
    expect([...primary, ...supporting].map(row => row.querySelector('.case-link')?.getAttribute('href'))).toEqual(featuredCaseStudyOrder.map(slug => `/case-study/${slug}/`))
    expect(supporting.at(-1)).toHaveTextContent('07 / HABITat')
    expect(supporting[0]).toHaveTextContent('onboarding, interview setup, and content review')
    expect(within(supporting[0]).getByRole('link', { name: 'View published website' })).toHaveAttribute('href', 'https://tonipr.com/')
    expect(supporting[1]).toHaveTextContent('published Squarespace build')
    expect(featuredCaseStudyOrder).not.toContain('flowops')
    expect(caseStudyOrder).toContain('flowops')
    expect(screen.getByRole('link', { name: 'Try the workspace' })).toHaveAttribute('href', 'https://www.anusharamachandran.com/lab/trace/')
  })

  it('keeps one curated order even when opening an old portfolio-focus link', () => {
    window.history.replaceState({ from: 'saved-link' }, '', '/?view=engineering&ref=portfolio#projects')
    const { container } = render(<PortfolioLanding />)
    expect(screen.queryByRole('navigation', { name: 'Choose a portfolio focus' })).not.toBeInTheDocument()
    const links = [...container.querySelectorAll('.projects-list > article, .supporting-work-grid > article')].map(article => article.querySelector('.case-link')!)
    expect(links.map(link => link.getAttribute('href'))).toEqual(featuredCaseStudyOrder.map(slug => `/case-study/${slug}/`))
    expect(window.location.search).toBe('?ref=portfolio')
    expect(window.location.hash).toBe('#projects')
    expect(window.history.state).toEqual({ from: 'saved-link' })
    window.history.replaceState({}, '', '/')
  })

  it('uses the centered phone composition as the HABITat motion poster', () => {
    render(<PortfolioLanding />)
    const preview = screen.getByLabelText('HABITat project preview')
    expect(within(preview).getAllByRole('img')).toHaveLength(1)
    expect(within(preview).getByRole('img', { name: /Two centered HABITat phone mockups/ })).toHaveAttribute('src', '/project-previews/habitat.webp')
    expect(preview.querySelector('video')).toHaveAttribute('loop')
    expect(within(preview).queryByRole('button')).not.toBeInTheDocument()
    expect(within(preview).getByRole('link', { name: 'View HABITat case study' })).toHaveAttribute('href', '/case-study/habitat/')
  })

  it.each([['crusoe', 'nexus'], ['nexus', 'neuranote'], ['neuranote', 'trace'], ['trace', 'tonipr'], ['tonipr', 'krokos'], ['krokos', 'habitat'], ['habitat', 'crusoe']] as const)('takes %s to %s in the featured reading sequence', (slug: CaseStudySlug, next) => {
    const { container } = render(<CaseStudyExperience slug={slug}><p>Project story</p></CaseStudyExperience>)
    expect(container.querySelector('.study-next')).toHaveAttribute('href', `/case-study/${next}`)
    if (slug === 'habitat') expect(container.querySelector('.study-cover .study-eyebrow')).toHaveTextContent('selected work / 07')
  })
})
