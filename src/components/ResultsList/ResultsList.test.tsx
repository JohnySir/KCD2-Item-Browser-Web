import { render, screen, fireEvent } from '@testing-library/react'
import { ResultsList } from './ResultsList'
import { Item } from '../../types'
import { vi } from 'vitest'

describe('ResultsList', () => {
  const mockItems: Item[] = [
    { name: 'Sword of Justice', uuid: '1', category: 'MeleeWeapon' },
    { name: 'Hunting Bow', uuid: '2', category: 'RangedWeapon' },
  ]

  it('should render a list of items', () => {
    render(<ResultsList items={mockItems} onSelectItem={() => {}} />)
    expect(screen.getByText('Sword of Justice')).toBeInTheDocument()
    expect(screen.getByText('Hunting Bow')).toBeInTheDocument()
  })

  it('should show the category for each item', () => {
    render(<ResultsList items={mockItems} onSelectItem={() => {}} />)
    expect(screen.getByText('MeleeWeapon')).toBeInTheDocument()
    expect(screen.getByText('RangedWeapon')).toBeInTheDocument()
  })

  it('should call onSelectItem when an item is clicked', () => {
    const onSelect = vi.fn()
    render(<ResultsList items={mockItems} onSelectItem={onSelect} />)
    
    fireEvent.click(screen.getByText('Sword of Justice'))
    
    expect(onSelect).toHaveBeenCalledWith(mockItems[0])
  })
})
