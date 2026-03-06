import { useState, useEffect } from 'react'
import { Item } from '../types'

export function useItems() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchItems() {
      try {
        setLoading(true)
        const response = await fetch('/items.json')
        if (!response.ok) {
          throw new Error('Failed to fetch items')
        }
        const data = await response.json()
        setItems(data)
        setError(null)
      } catch (err: any) {
        const message = err instanceof Error ? err.message : 'An unknown error occurred'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  return { items, loading, error }
}
