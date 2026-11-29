import { PortfolioImage } from './PortfolioImage'

export default function StudyEvidenceFigure({ src, alt, caption, phone = false, width, height }: {
  src: string; alt: string; caption: string; phone?: boolean; width?: number; height?: number
}) {
  return <figure className={`refined-figure study-evidence-figure${phone ? ' is-phone' : ''}`}>
    <a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${alt} at full size`}><PortfolioImage src={src} alt={alt} width={width} height={height} /></a>
    <figcaption>{caption}<span aria-hidden="true">Open full size ↗</span></figcaption>
  </figure>
}
