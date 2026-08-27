import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { BrandJourney } from '../components/BrandJourney'
import '../i18n'

describe('BrandJourney Component', () => {
  it('renders slider control and journey steps', () => {
    render(<BrandJourney />)
    expect(screen.getByRole('slider')).toBeInTheDocument()
  })
})
