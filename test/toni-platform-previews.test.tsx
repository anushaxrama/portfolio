import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { ComponentProps } from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PortfolioLanding from '@/portfolio/components/PortfolioLanding'
import { toniPlatformPreviews } from '@/portfolio/components/toniPlatformPreviews'
import { toniProjectPreviews } from '@/portfolio/components/toniProjectPreviews'
import { caseStudyProjects } from '@/portfolio/components/caseStudyProjects'

vi.mock('@/portfolio/compat', () => ({ Link: (props: ComponentProps<'a'>) => <a {...props} /> }))
vi.mock('@/portfolio/components/FlowingArtwork', () => ({ FlowingArtwork: () => null }))
beforeEach(() => vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} }))
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals() })

describe('ToniPR project previews', () => {
  it('starts the selected-work preview with a poster while preserving the case-study cover', () => {
    render(<PortfolioLanding />)
    const gallery = screen.getByLabelText('ToniPR project preview')
    expect(within(gallery).getByRole('img')).toHaveAttribute('src', '/project-previews/tonipr.webp')
    expect(within(gallery).getByRole('link', { name: 'View ToniPR case study' })).toHaveAttribute('href', '/case-study/tonipr/')
    expect(caseStudyProjects.tonipr.image).toBe(toniPlatformPreviews[0].src)
  })

  it('includes the three Toni scroll-animation stills before the existing platform screens', () => {
    expect(toniProjectPreviews.slice(1, 4).map(preview => preview.src)).toEqual([
      '/tonipr/previews/landing-problem.jpg',
      '/tonipr/previews/landing-solution.jpg',
      '/tonipr/previews/landing-transformation.jpg',
    ])
    expect(toniProjectPreviews.slice(4)).toEqual(toniPlatformPreviews)
    for (const preview of toniProjectPreviews.slice(1, 4)) expect(preview.alt).toContain('scroll animation still')
  })

  it('ships the short ToniPR preview and defers loading it on initial render', () => {
    render(<PortfolioLanding />)
    const preview = screen.getByLabelText('ToniPR project preview')
    expect(preview.querySelector('video')).toHaveAttribute('preload', 'none')
    expect(preview.querySelector('video')).not.toHaveAttribute('src')
    expect(preview.querySelector('video')).toHaveAttribute('loop')
    expect(within(preview).queryByRole('button')).not.toBeInTheDocument()
    expect(existsSync(resolve('public/project-previews/tonipr.mp4'))).toBe(true)
  })
})
