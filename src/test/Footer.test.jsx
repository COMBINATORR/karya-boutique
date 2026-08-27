import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Footer } from '../components/Footer'
import { ToastProvider } from '../components/Toast'
import { INSTAGRAM_HANDLE } from '../constants/contact'
import '../i18n'

describe('Footer Component', () => {
  it('renders phone display and instagram handle', () => {
    render(
      <ToastProvider>
        <Footer />
      </ToastProvider>
    )

    expect(screen.getByText('+7 (702) 312-69-98')).toBeInTheDocument()
    expect(screen.getByText(INSTAGRAM_HANDLE)).toBeInTheDocument()
  })

  it('copies phone number to clipboard on button click', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, {
      clipboard: {
        writeText: writeTextMock,
      },
    })

    render(
      <ToastProvider>
        <Footer />
      </ToastProvider>
    )

    const copyBtn = screen.getByRole('button', { name: /скопировать номер/i })
    fireEvent.click(copyBtn)

    expect(writeTextMock).toHaveBeenCalledWith('+7 (702) 312-69-98')
  })
})
