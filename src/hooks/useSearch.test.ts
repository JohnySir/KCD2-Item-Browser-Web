import { renderHook, act } from '@testing-library/react'
import { useSearch } from './useSearch'
import { Item } from '../types'

describe('useSearch', () => {
  const mockItems: Item[] = [
    { name: 'Sword of Justice', uuid: '1', category: 'MeleeWeapon' },
    { name: 'Hunting Bow', uuid: '2', category: 'RangedWeapon' },
    { name: 'Plate Armor', uuid: '3', category: 'Armor' },
  ]

  it('should return all items when query is empty', () => {
    const { result } = renderHook(() => useSearch(mockItems))
    expect(result.current.results).toEqual(mockItems)
  })

  it('should filter items based on name', () => {
    const { result } = renderHook(() => useSearch(mockItems))
    
    act(() => {
      result.current.setQuery('Sword')
    })
    
    expect(result.current.results).toHaveLength(1)
    expect(result.current.results[0].name).toBe('Sword of Justice')
  })

  it('should filter items based on category', () => {
    const { result } = renderHook(() => useSearch(mockItems))
    
    act(() => {
      result.current.setQuery('Armor')
    })
    
    expect(result.current.results).toHaveLength(1)
    expect(result.current.results[0].category).toBe('Armor')
  })

  it('should be fuzzy', () => {
    const { result } = renderHook(() => useSearch(mockItems))
    
    act(() => {
      result.current.setQuery('Sord') // Misspelled
    })
    
    expect(result.current.results).toHaveLength(1)
    expect(result.current.results[0].name).toBe('Sword of Justice')
  })
})
