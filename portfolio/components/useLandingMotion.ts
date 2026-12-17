import { useEffect, type RefObject } from 'react'

/** One-time entry motion. Waiting content stays readable, including without JS. */
export function useLandingMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const page = root.current
    if (!page || typeof IntersectionObserver === 'undefined') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return

    const elements = page.querySelectorAll<HTMLElement>('[data-landing-reveal]')
    const revealed = new WeakSet<Element>()
    let disabled = false
    const observer = new IntersectionObserver(entries => {
      if (disabled) return
      for (const entry of entries) {
        if (!entry.isIntersecting || revealed.has(entry.target)) continue
        revealed.add(entry.target)
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })

    elements.forEach(element => {
      // Restored scroll positions and anchor destinations must not flash on hydration.
      if (element.getBoundingClientRect().top < window.innerHeight) return
      element.classList.add('reveal-ready')
      observer.observe(element)
    })

    const stop = () => {
      disabled = true
      observer.disconnect()
      elements.forEach(element => element.classList.remove('reveal-ready', 'is-visible'))
    }
    const onPreferenceChange = () => { if (preference.matches) stop() }
    const onFocus = (event: FocusEvent) => {
      // A keyboard user should never have to chase an animating link or control.
      const block = (event.target as Element).closest<HTMLElement>('[data-landing-reveal]')
      if (!block) return
      revealed.add(block)
      observer.unobserve(block)
      block.classList.remove('reveal-ready', 'is-visible')
    }
    preference.addEventListener('change', onPreferenceChange)
    page.addEventListener('focusin', onFocus)
    return () => {
      stop()
      preference.removeEventListener('change', onPreferenceChange)
      page.removeEventListener('focusin', onFocus)
    }
  }, [root])
}
