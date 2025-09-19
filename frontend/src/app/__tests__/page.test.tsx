import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Home from '../page'

vi.mock('../../api', () => ({
  generatePosts: vi.fn(async () => ({
    posts: [
      { platform: 'twitter', content: 'Hello Twitter' },
      { platform: 'instagram', content: 'Hello IG' },
    ],
    generated_at: new Date().toISOString(),
    count: 2,
  })),
}))

describe('Home page', () => {
  it('disables generate until inputs are valid', () => {
    render(<Home />)
    const button = screen.getByRole('button', { name: /generate posts/i })
    expect(button).toBeDisabled()
  })

  it('enables generate when inputs are valid and shows posts', async () => {
    render(<Home />)

    fireEvent.change(screen.getByLabelText(/product name/i), {
      target: { value: 'EcoBottle' },
    })
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'A long enough description for validation.' },
    })
    fireEvent.change(screen.getByLabelText(/price/i), {
      target: { value: '20' },
    })

    const button = screen.getByRole('button', { name: /generate posts/i })
    expect(button).toBeEnabled()

    fireEvent.click(button)

    await waitFor(() => {
      expect(screen.getByText('Hello Twitter')).toBeInTheDocument()
    })
  })

  it('applies tone selection before generating', async () => {
    const { generatePosts } = await import('../../api')
    const mocked = generatePosts as unknown as ReturnType<typeof vi.fn>

    render(<Home />)

    fireEvent.change(screen.getByLabelText(/product name/i), {
      target: { value: 'EcoBottle' },
    })
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'A long enough description for validation.' },
    })
    fireEvent.change(screen.getByLabelText(/price/i), {
      target: { value: '20' },
    })

    fireEvent.click(screen.getByRole('button', { name: /professional/i }))

    fireEvent.click(screen.getByRole('button', { name: /generate posts/i }))

    await waitFor(() => expect(mocked).toHaveBeenCalled())

    const args = mocked.mock.calls.at(-1)?.[0]
    expect(args.tone).toBe('professional')
  })

  it('renders an image preview after upload', async () => {
    render(<Home />)

    const file = new File(['hello'], 'photo.png', { type: 'image/png' })
    // @ts-expect-error - mock
    global.URL.createObjectURL = () => 'blob:local'

    const fileInput = screen.getByLabelText(/product image/i)
    fireEvent.change(fileInput, { target: { files: [file] } })

    await waitFor(() => {
      const images = screen.getAllByRole('img')
      expect(images.length).toBeGreaterThan(0)
    })
  })
})


