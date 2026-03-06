import { renderHook, waitFor } from '@testing-library/react'
import { useItems } from './useItems'
import { vi, expect, it, describe, beforeEach } from 'vitest'

describe('useItems', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    global.fetch = vi.fn()
  })

  it('initial state should be loading with empty items', async () => {
    const { result } = renderHook(() => useItems())
    expect(result.current.items).toEqual([])
    expect(result.current.loading).toBe(true)
  })

  it('should fetch items and update state', async () => {
    const mockItems = [{ name: 'Sword', uuid: '1', category: 'Weapon' }]
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    })

    const { result } = renderHook(() => useItems())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.items).toEqual(mockItems)
    expect(result.current.error).toBe(null)
  })

  it('should handle fetch errors', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: false,
    })

    const { result } = renderHook(() => useItems())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.items).toEqual([])
    expect(result.current.error).toBe('Failed to fetch items')
  })

  it('should handle generic errors', async () => {
    ;(global.fetch as any).mockImplementationOnce(() => {
      throw new Error('Generic error')
    })

    const { result } = renderHook(() => useItems())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBe('Generic error')
  })

  it('should handle non-Error catch', async () => {
    ;(global.fetch as any).mockImplementationOnce(() => {
      throw 'Not an error object'
    })

    const { result } = renderHook(() => useItems())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBe('An unknown error occurred')
  })
})
