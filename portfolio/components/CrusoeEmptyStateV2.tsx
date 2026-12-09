"use client"

import { PortfolioImage } from './PortfolioImage'
import StudyEvidenceSwitcher from './StudyEvidenceSwitcher'

const root = '/images/crusoe'
export const emptyStateV2Screens = [
  { label: 'Instances · Creating', height: 900, file: 'final-instances-provisioning.png', title: 'Launch from the capacity available to the customer.', state: 'Instance provisioning', alt: 'V2 Instances design with a provisioning banner, disabled create actions, and capacity cards for H100, H200, and L40S GPUs', decision: 'Capacity cards bring GPU options and quota into the first-run page. The customer can understand the available starting points without leaving the resource context.', behavior: 'While creation runs, the banner acknowledges the request and the create actions are disabled. Quota, reservation, and timing copy need to reflect the actual service state.' },
  { label: 'Kubernetes · Creating', height: 940, file: 'final-kubernetes-empty.png', title: 'Offer a starting configuration instead of a blank setup.', state: 'Cluster provisioning', alt: 'V2 Kubernetes design with cluster provisioning feedback and GPU training, inference, and CPU-only starter templates', decision: 'Starter templates connect the cluster to a workload: GPU training, inference, or a standard CPU cluster. The template and CLI paths sit together.', behavior: 'The in-progress banner and disabled actions distinguish a submitted cluster request from an untouched empty page.' },
  { label: 'Kubernetes · Failed', height: 940, file: 'final-kubernetes-error.png', title: 'Make the capacity constraint actionable.', state: 'Cluster capacity failure', alt: 'V2 Kubernetes capacity failure with region and GPU guidance, a Try again action, and available starter templates', decision: 'The error names insufficient GPU capacity and points to a different region or GPU type, with support as another route.', behavior: 'Restore the setup actions after failure. The retry path needs to let the customer change the constrained configuration, rather than repeat an identical request.' },
  { label: 'Kubernetes · Ready', height: 940, file: 'final-kubernetes-kubeconfig.png', title: 'Turn readiness into a connection step.', state: 'Cluster ready to connect', alt: 'V2 Kubernetes ready-state design with a Download kubeconfig banner and connection action', decision: 'The banner gives the customer the configuration download needed to connect. A completed create operation still needs a useful next step.', behavior: 'For implementation, ready takes precedence over the empty state: replace “No Clusters Yet” with the created resource and retain the connection action.' },
  { label: 'Disks · Creating', height: 900, file: 'final-disks-provisioning.png', title: 'Explain the storage choice at the point of setup.', state: 'Disk provisioning', alt: 'V2 Disks design with provisioning feedback and separate Persistent Disks and Shared Disks setup cards', decision: 'Persistent and Shared Disk cards make the two storage paths explicit. The resource explanation connects each option to how it is used.', behavior: 'The provisioning state disables competing create actions. Sizes, rates, and timing in the mockup are example copy to confirm with the service owners.' },
  { label: 'Buckets · Failed', height: 900, file: 'final-buckets-error.png', title: 'Connect creating storage with gaining access to it.', state: 'Bucket creation failure', alt: 'V2 Buckets design with a possible name-conflict error and two setup steps for bucket creation and an Object Storage key', decision: 'Two setup cards connect creating the bucket with creating the access key. The page introduces the complete setup path instead of ending at resource creation.', behavior: 'The failure suggests trying another name or contacting support. Preserve the configuration and identify the field to change when a name conflict is confirmed.' },
  { label: 'Templates · Failed', height: 900, file: 'final-templates-error.png', title: 'Keep a configuration failure recoverable.', state: 'Template save failure', alt: 'V2 Instance Templates design with a save-failure banner and training, inference, and fine-tuning starter templates', decision: 'Starter configurations help the customer begin a reusable VM template. The page explains that it saves the instance type, image, disks, SSH keys, and network.', behavior: 'A failed save should preserve the entered configuration. Retry and support remain available; a generic save failure should not imply a specific cause the system cannot confirm.' },
] as const

const banners = [
  { width: 1210, height: 115, file: 'edge-banner-provisioning.png', title: 'Creating · Acknowledge the request', alt: 'Instance is provisioning banner with an in-progress action', body: 'Show that work is underway and prevent duplicate submissions. Keep the resource explanation available while the customer waits.' },
  { width: 1210, height: 115, file: 'edge-banner-failure.png', title: 'Capacity failure · Explain what can change', alt: 'Cluster creation failed banner explaining insufficient GPU capacity and offering Try again', body: 'Name the capacity constraint and suggest a different region or GPU type. Recovery should change the conditions that caused the failure.' },
  { width: 1210, height: 115, file: 'edge-banner-retry.png', title: 'Creation failure · Give a recovery path', alt: 'Bucket creation failed banner suggesting a different name or support', body: 'A possible naming conflict needs a different next step from a capacity problem. Keep the customer’s setup intact while they resolve it.' },
  { width: 1210, height: 115, file: 'edge-banner-ready.png', title: 'Ready · Make the next action specific', alt: 'Cluster ready banner with a Download kubeconfig action', body: 'Completion leads to connection. Keep the configuration download beside the resource instead of leaving the customer to find it elsewhere.' },
] as const

export function CrusoeV2ResourceExplorer() {
  return <StudyEvidenceSwitcher className="crusoe-v2-explorer" label="Explore V2 product states" labels={emptyStateV2Screens.map(screen => screen.label)}>
    {emptyStateV2Screens.map(screen => <div className="crusoe-v2-resource" key={screen.file}>
      <div className="crusoe-v2-resource-heading"><span>Designed V2 · Next cycle</span><strong>{screen.state}</strong></div>
      <figure>
        <a href={`${root}/${screen.file}`} target="_blank" rel="noreferrer" aria-label={`Open V2 ${screen.state.toLowerCase()} design at full size`}><PortfolioImage src={`${root}/${screen.file}`} alt={screen.alt} width={1440} height={screen.height} loading="lazy" sizes="(max-width: 760px) 90vw, (max-width: 1600px) 80vw, 1152px" /></a>
        <figcaption><h4>{screen.title}</h4><a href={`${root}/${screen.file}`} target="_blank" rel="noreferrer">Open full design ↗</a></figcaption>
      </figure>
      <dl className="crusoe-v2-design-notes"><div><dt>My design decision</dt><dd>{screen.decision}</dd></div><div><dt>Behavior for handoff</dt><dd>{screen.behavior}</dd></div></dl>
    </div>)}
  </StudyEvidenceSwitcher>
}

export function CrusoeV2BannerGallery() {
  return <div className="crusoe-v2-banner-gallery" role="group" aria-label="V2 banner designs">
    {banners.map(banner => <article key={banner.file}>
      <h4>{banner.title}</h4>
      <figure><a href={`${root}/${banner.file}`} target="_blank" rel="noreferrer" aria-label={`Open ${banner.alt.toLowerCase()} at full size`}><PortfolioImage src={`${root}/${banner.file}`} alt={banner.alt} width={banner.width} height={banner.height} loading="lazy" /></a><figcaption><p>{banner.body}</p><a href={`${root}/${banner.file}`} target="_blank" rel="noreferrer">Open banner ↗</a></figcaption></figure>
    </article>)}
  </div>
}
