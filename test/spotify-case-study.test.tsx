import { existsSync } from 'node:fs'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import SpotifyCaseStudy from '@/portfolio/pages/case-study-spotify'

afterEach(cleanup)
describe('Spotify Threads concept evidence', () => {
  it('keeps research scope separate from outcome and illustrative interface numbers', () => {
    const { container } = render(<SpotifyCaseStudy />)
    expect(screen.getByRole('group', {name:'Spotify Threads concept tradeoffs'})).toHaveTextContent('A listening-history timeline')
    expect(container.querySelector('#spotify-prototype-review')).toHaveTextContent('When the connection is wrong')
    expect(container).toHaveTextContent('24 survey respondents, with supporting research recordings')
    expect(container).toHaveTextContent('Percentages and tracks in these mockups are illustrative')
    expect(container).not.toHaveTextContent(/validated the designs|users have lost their personal relationship|increased 40%/)
  })
  it('connects the detail interface to an inspectable explanation and full-size original', () => {
    render(<SpotifyCaseStudy />)
    fireEvent.click(screen.getByRole('tab', { name: 'Thread Detail' }))
    const panel = screen.getByRole('tabpanel', { name: 'Thread Detail' })
    expect(within(panel).getByRole('img')).toHaveAttribute('src', '/spotify/spotify-5.png')
    expect(within(panel).getByRole('link')).toHaveAttribute('href', '/spotify/spotify-5.png')
    expect(panel).toHaveTextContent('Why this exists')
  })
  it('preserves all six recordings without autoplay or eager fetching', () => {
    const { container } = render(<SpotifyCaseStudy />)
    fireEvent.click(screen.getByText('Inspect the six research recording clips'))
    fireEvent.click(screen.getByRole('tab', { name: 'Clip 6' }))
    const panel = screen.getByRole('tabpanel', { name: 'Clip 6' })
    expect(within(panel).getByRole('link')).toHaveAttribute('href', '/spotify/research/session-6.mp4')
    const videos = [...container.querySelectorAll('video')]
    expect(videos).toHaveLength(6)
    for (const video of videos) {
      expect(video).toHaveAttribute('preload', 'none')
      expect(video).not.toHaveAttribute('autoplay')
      expect(existsSync(`public${video.querySelector('source')!.getAttribute('src')}`)).toBe(true)
    }
  })
})
