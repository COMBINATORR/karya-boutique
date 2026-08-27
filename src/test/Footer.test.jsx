import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Footer } from "../components/Footer"
import { ToastProvider } from "../components/Toast"
import "../i18n"

describe("Footer Component", () => {
  it("renders navigation links and contact info", () => {
    render(
      <ToastProvider>
        <Footer />
      </ToastProvider>
    )

    expect(screen.getByRole("navigation", { name: /footer navigation/i })).toBeInTheDocument()
    expect(screen.getByText("+7 (702) 312-69-98")).toBeInTheDocument()
  })

  it("copies phone number to clipboard when copy button is clicked", () => {
    const writeTextMock = vi.fn()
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

    const copyBtn = screen.getByRole("button", { name: /скопировать номер/i })
    fireEvent.click(copyBtn)

    expect(writeTextMock).toHaveBeenCalledWith("+7 (702) 312-69-98")
  })
})
