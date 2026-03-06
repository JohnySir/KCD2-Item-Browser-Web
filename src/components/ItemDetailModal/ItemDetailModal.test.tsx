import { render, screen, fireEvent } from '@testing-library/react'
import { ItemDetailModal } from './ItemDetailModal'
import { Item } from '../../types'
import { vi } from 'vitest'

describe('ItemDetailModal', () => {
  const mockItem: Item = {
    name: 'Sword of Justice',
    uuid: '123-abc',
    category: 'MeleeWeapon',
    Attack: 100,
    Defense: 80,
    Price: 500
  }

  it('should render item details', () => {
    render(<ItemDetailModal item={mockItem} onClose={() => {}} />)
    expect(screen.getByText('Sword of Justice')).toBeInTheDocument()
    expect(screen.getByText('123-abc')).toBeInTheDocument()
    expect(screen.getByText('Attack')).toBeInTheDocument()
    expect(screen.getByText('100')).toBeInTheDocument()
  })

  it('should call navigator.clipboard.writeText when copy button is clicked', () => {
    const writeText = vi.fn()
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    
    render(<ItemDetailModal item={mockItem} onClose={() => {}} />)
    
    const copyButton = screen.getByText(/copy id/i)
    fireEvent.click(copyButton)
    
    expect(writeText).toHaveBeenCalledWith(mockItem.uuid)
    expect(screen.getByText(/copied!/i)).toBeInTheDocument()
  })

  it('should call onClose when close button is clicked', () => {
    const onClose = vi.fn()
    render(<ItemDetailModal item={mockItem} onClose={onClose} />)
    
    const closeButton = screen.getByLabelText(/close/i)
    fireEvent.click(closeButton)
    
    expect(onClose).toHaveBeenCalled()
  })
})
