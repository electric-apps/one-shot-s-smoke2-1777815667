import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import App from '../App'

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders Hello World heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /hello world/i })).toBeInTheDocument()
  })

  it('starts counter at 0', () => {
    render(<App />)
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument()
  })

  it('increments counter every second', () => {
    render(<App />)
    act(() => { vi.advanceTimersByTime(3000) })
    expect(screen.getByText(/count: 3/i)).toBeInTheDocument()
  })
})
