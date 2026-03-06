import { render, screen, fireEvent } from '@testing-library/react'
import { SearchBar } from './SearchBar'
import { vi } from 'vitest'

describe('SearchBar', () => {
  it('should render an input field', () => {
    render(<SearchBar value="" onChange={() => {}} />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('should display the correct value', () => {
    render(<SearchBar value="Sword" onChange={() => {}} />)
    expect(screen.getByRole('textbox')).toHaveValue('Sword')
  })

  it('should call onChange when value changes', () => {
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} />)
    
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Shield' } })
    
    expect(onChange).toHaveBeenCalledWith('Shield')
  })
})
