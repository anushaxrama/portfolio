import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import FlowOpsCaseStudy from '@/portfolio/pages/case-study-flowops'

afterEach(cleanup)
describe('FlowOps workflow reasoning', () => {
  it('distinguishes the concept process from a documented customer study', () => {
    const { container } = render(<FlowOpsCaseStudy />)
    expect(screen.getByRole('img', {name:'FlowOps permission matrix comparing requester, approver, agent, and administrator actions'})).toHaveAttribute('src', '/flowops-permission-matrix.png')
    expect(container).toHaveTextContent('design assumptions, not findings from a documented customer study')
    expect(container).toHaveTextContent('does not establish shorter resolution times')
    expect(container).not.toHaveTextContent(/research revealed|interviewed|faster by|improved by/)
    for (const chapter of container.querySelectorAll('.refined-chapter')) expect(chapter.querySelector('.refined-heading h2')).toBeInTheDocument()
  })
  it('lets a reader inspect approval choices and the clarification recovery path', () => {
    render(<FlowOpsCaseStudy />)
    fireEvent.click(screen.getByRole('tab', { name: 'Approver: Review & Decide' }))
    const options = screen.getByRole('list', { name: 'Approver decision options' })
    expect(within(options).getAllByRole('listitem').map(item => item.textContent)).toEqual(['Approve', 'Reject', 'Need Info'])
    fireEvent.click(screen.getByRole('tab', { name: '“Needs Info” Loop' }))
    expect(screen.getByRole('region', { name: '“Needs Info” Loop' })).toHaveTextContent('Back to review')
    expect(screen.getByRole('img', { name: 'FlowOps request lifecycle and exception branches' })).toHaveAttribute('src', '/flowops-request-lifecycle.png')
  })
  it('keeps the selected screen, full-size link, and rationale together', () => {
    render(<FlowOpsCaseStudy />)
    const tabs = screen.getByRole('tablist', { name: 'FlowOps final product screens' })
    fireEvent.click(within(tabs).getByRole('tab', { name: 'Request detail' }))
    const panel = screen.getByRole('tabpanel', { name: 'Request detail' })
    expect(within(panel).getByRole('img')).toHaveAttribute('src', '/flowops2.png')
    expect(within(panel).getByRole('link')).toHaveAttribute('href', '/flowops2.png')
    expect(panel).toHaveTextContent('One detail structure can be shared')
    expect(panel).toHaveTextContent('Sample records illustrate the design')
    fireEvent.keyDown(within(tabs).getByRole('tab', { name: 'Request detail' }), { key: 'End' })
    expect(screen.getByRole('tabpanel', { name: 'Workflow configuration' })).toBeVisible()
  })
})
