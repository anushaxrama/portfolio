"use client"

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from '@/portfolio/compat'
import { PortfolioImage } from './PortfolioImage'
import { caseStudyProjects, type CaseStudySlug } from './caseStudyProjects'

const previewDescriptions: Record<CaseStudySlug, string> = {
  crusoe: 'Crusoe billing prototype, product charge details, and final Instances empty-state design',
  nexus: 'Nexus workspace, study tools, and model integrations shown in design captures',
  neuranote: 'NeuraNote landing page, saved notes, concept map, and review',
  trace: 'Trace evidence library, insights, and linked decisions shown in workspace captures',
  tonipr: 'ToniPR homepage and animated steps introducing its guided interview',
  krokos: 'Krokos Bio homepage, plant cell culture approach, and saffron application',
  habitat: 'Two centered HABITat phone mockups and a recorded look through the animal collection',
  spotify: 'Two Spotify Threads prototype phones showing listening memories and saved threads',
  flowops: 'FlowOps dashboard, request queue, and request detail shown in prototype captures',
  marketpulse: 'MarketPulse dashboard capture with market prices and stream status',
  atlasiq: 'AtlasIQ dashboard capture with trip volume, neighborhood rankings, and fare summaries',
  signalflow: 'SignalFlow dashboard capture with grid carbon intensity, forecast, and sources',
  'patient-journey': 'Patient Journey dashboard capture with cohort counts and synthetic claims analytics',
  'diabetes-readmission': 'Diabetes Readmission Explorer capture comparing model scores against a baseline',
}

export function ProjectPreview({ slug, children }: { slug: CaseStudySlug; children?: ReactNode }) {
  const project = caseStudyProjects[slug]
  const inCollection = children !== undefined
  const stage = useRef<HTMLSpanElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)
  const [reduced, setReduced] = useState(true)
  const [documentVisible, setDocumentVisible] = useState(true)
  const [hasFrame, setHasFrame] = useState(false)
  const [failed, setFailed] = useState(false)
  const source = `/project-previews/${slug}.mp4`

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduced(preference.matches)
    const updateDocument = () => setDocumentVisible(!document.hidden)
    updateMotion()
    updateDocument()
    preference.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateDocument)

    const observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => {
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.55)
      }, { threshold: 0.55 })
      : undefined
    observer?.observe(element)

    return () => {
      observer?.disconnect()
      preference.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateDocument)
    }
  }, [])

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (inView && documentVisible && !reduced && !failed) {
      if (!element.getAttribute('src')) element.src = source
      // Keep the poster visible if the browser blocks autoplay.
      void element.play().catch(() => {})
    } else if (!element.paused) {
      element.pause()
    }
  }, [documentVisible, failed, inView, reduced, source])

  const showVideo = hasFrame && !failed && !reduced

  return (
    <div
      className={inCollection ? 'collection-preview' : 'project-preview'}
      aria-label={inCollection ? undefined : `${project.name} project preview`}
      data-landing-reveal={inCollection ? undefined : true}
    >
      <Link
        className={inCollection ? 'all-work-card' : 'project-preview-link'}
        href={`/case-study/${slug}/`}
        prefetch={false}
        aria-label={inCollection ? undefined : `View ${project.name} case study`}
      >
        <span className="project-preview-stage" ref={stage}>
          <PortfolioImage
            className="project-preview-poster"
            src={`/project-previews/${slug}.webp`}
            alt={previewDescriptions[slug]}
            width={960}
            height={600}
            loading="lazy"
          />
          <video
            ref={video}
            className={showVideo ? 'project-preview-video is-presented' : 'project-preview-video'}
            muted
            playsInline
            loop
            preload="none"
            aria-hidden="true"
            onPlaying={() => setHasFrame(true)}
            onError={() => setFailed(true)}
          />
        </span>
        {children}
      </Link>
    </div>
  )
}
