import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from './App'
import { vi, expect, it, describe, beforeEach } from 'vitest'
import * as useItemsHook from './hooks/useItems'

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the header and search bar', () => {
    vi.spyOn(useItemsHook, 'useItems').mockReturnValue({
      items: [],
      loading: false,
      error: null
    })
    render(<App />)
    expect(screen.getByText(/KCD2 Item Browser/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Search for items/i)).toBeInTheDocument()
  })

  it('shows loading state', () => {
    vi.spyOn(useItemsHook, 'useItems').mockReturnValue({
      items: [],
      loading: true,
      error: null
    })
    render(<App />)
    expect(screen.getByText(/Loading items/i)).toBeInTheDocument()
  })

  it('shows error state', () => {
    vi.spyOn(useItemsHook, 'useItems').mockReturnValue({
      items: [],
      loading: false,
      error: 'Failed to fetch'
    })
    render(<App />)
    expect(screen.getByText(/Failed to fetch/i)).toBeInTheDocument()
  })

  it('shows results count when searching', () => {
    vi.spyOn(useItemsHook, 'useItems').mockReturnValue({
      items: [{ name: 'Sword', uuid: '1', category: 'Weapon' }],
      loading: false,
      error: null
    })
    render(<App />)
    
    const input = screen.getByPlaceholderText(/Search for items/i)
    fireEvent.change(input, { target: { value: 'Sword' } })
    
    expect(screen.getByText(/Found 1 items/i)).toBeInTheDocument()
  })

  it('sets selected item when result is clicked', async () => {
    vi.spyOn(useItemsHook, 'useItems').mockReturnValue({
      items: [{ name: 'Sword', uuid: '1', category: 'Weapon' }],
      loading: false,
      error: null
    })
    render(<App />)
    
    const input = screen.getByPlaceholderText(/Search for items/i)
    fireEvent.change(input, { target: { value: 'Sword' } })
    
    const resultItem = screen.getByText('Sword')
    fireEvent.click(resultItem)
    
    // There will be two "Weapon" texts (one in list, one in modal)
    // Wait for the modal to load
    await waitFor(() => {
      expect(screen.getAllByText('Weapon').length).toBeGreaterThan(1)
    })
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('closes modal when close is clicked', async () => {
    vi.spyOn(useItemsHook, 'useItems').mockReturnValue({
      items: [{ name: 'Sword', uuid: '1', category: 'Weapon' }],
      loading: false,
      error: null
    })
    render(<App />)
    
    const input = screen.getByPlaceholderText(/Search for items/i)
    fireEvent.change(input, { target: { value: 'Sword' } })
    
    fireEvent.click(screen.getByText('Sword'))
    
    const closeButton = await screen.findByLabelText(/close/i)
    fireEvent.click(closeButton)
    
    // With Framer Motion, it might take a moment to be removed from DOM
    await waitFor(() => {
      expect(screen.queryByText('1')).not.toBeInTheDocument()
    })
  })
})
