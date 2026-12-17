import { useRef } from 'react'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useLandingMotion } from '@/portfolio/components/useLandingMotion'

function Fixture() {
  const root = useRef<HTMLDivElement>(null)
  useLandingMotion(root)
  return <div ref={root}><section data-landing-reveal><a href="#projects">Explore projects</a></section></div>
}

function setup(top = 1200) {
  let notify: IntersectionObserverCallback = () => {}
  const observe = vi.fn(), unobserve = vi.fn(), disconnect = vi.fn()
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect)
  const constructor = vi.fn()
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback: IntersectionObserverCallback) { notify = callback; constructor() }
    observe = observe
    unobserve = unobserve
    disconnect = disconnect
  })
  return { observe, unobserve, disconnect, constructor, enter: (target: Element) => act(() => notify([{ target, isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)) }
}

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals() })

describe('Homepage scroll motion', () => {
  it('animates an entering block once, while leaving waiting content available', () => {
    const motion = setup()
    const { container, unmount } = render(<Fixture />)
    const block = container.querySelector('section')!
    expect(motion.observe).toHaveBeenCalledWith(block)
    expect(block).toBeVisible()
    expect(block).not.toHaveClass('is-visible')
    motion.enter(block)
    expect(block).toHaveClass('is-visible')
    expect(motion.unobserve).toHaveBeenCalledWith(block)
    motion.enter(block)
    expect(motion.unobserve).toHaveBeenCalledTimes(1)
    unmount()
    expect(motion.disconnect).toHaveBeenCalled()
    expect(block).not.toHaveClass('reveal-ready')
  })

  it('does not replay entry motion on initial or restored viewport content', () => {
    const motion = setup(100)
    const { container } = render(<Fixture />)
    expect(motion.observe).not.toHaveBeenCalled()
    expect(container.querySelector('section')).not.toHaveClass('reveal-ready')
  })

  it('disables active motion when reduced-motion preferences change', () => {
    const motion = setup()
    const preference = { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }
    vi.spyOn(window, 'matchMedia').mockReturnValue(preference as unknown as MediaQueryList)
    const { container } = render(<Fixture />)
    const block = container.querySelector('section')!
    motion.enter(block)
    preference.matches = true
    act(() => preference.addEventListener.mock.calls[0][1]())
    expect(motion.disconnect).toHaveBeenCalled()
    expect(block).not.toHaveClass('is-visible')
    motion.enter(block)
    expect(block).not.toHaveClass('reveal-ready', 'is-visible')
  })

  it('keeps a keyboard-focused control stationary', () => {
    const motion = setup()
    const { container, getByRole } = render(<Fixture />)
    const block = container.querySelector('section')!
    motion.enter(block)
    fireEvent.focusIn(getByRole('link'))
    expect(block).not.toHaveClass('reveal-ready', 'is-visible')
    motion.enter(block)
    expect(block).not.toHaveClass('is-visible')
  })

  it('uses a static page when motion is reduced or observation is unavailable', () => {
    const motion = setup()
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList)
    const reduced = render(<Fixture />)
    expect(motion.constructor).not.toHaveBeenCalled()
    expect(reduced.getByRole('link')).toBeVisible()
    reduced.unmount()
    vi.stubGlobal('IntersectionObserver', undefined)
    expect(render(<Fixture />).getByRole('link')).toBeVisible()
  })
})
