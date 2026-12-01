import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import TraceChallenge from '@/portfolio/trace/TraceChallenge'

afterEach(() => { cleanup(); window.history.replaceState({},'', '/') })
describe('Opt-in Trace review task', () => {
  it('leaves an ordinary workspace free of the challenge', () => {
    window.history.replaceState({},'', '/lab/trace/')
    const {container}=render(<TraceChallenge />)
    expect(container).toBeEmptyDOMElement()
  })
  it('requires a start, keeps task checks independent, and labels self-reported evidence', () => {
    window.history.replaceState({},'', '/lab/trace/?challenge=1')
    render(<TraceChallenge />)
    expect(screen.queryByRole('checkbox')).toBeNull()
    fireEvent.click(screen.getByRole('button',{name:'Start the task'}))
    const checks=screen.getAllByRole('checkbox')
    fireEvent.click(checks[0])
    expect(checks[0]).toBeChecked()
    expect(checks[1]).not.toBeChecked()
    expect(checks[2]).not.toBeChecked()
    expect(screen.getByText(/Checks are self-reported/)).toHaveTextContent('not a count of research participants')
    expect(screen.getByRole('link')).toHaveAttribute('href','/research/trace-pilot-guide.md')
  })
})
