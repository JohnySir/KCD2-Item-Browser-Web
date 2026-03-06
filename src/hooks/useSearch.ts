import { useState, useMemo } from 'react'
import Fuse from 'fuse.js'
import { Item } from '../types'

export function useSearch(items: Item[]) {
  const [query, setQuery] = useState('')

  const fuse = useMemo(() => {
    return new Fuse(items, {
      keys: ['name', 'category'],
      threshold: 0.3,
      distance: 100,
    })
  }, [items])

  const results = useMemo(() => {
    if (!query) return items
    return fuse.search(query).map(result => result.item)
  }, [fuse, query, items])

  return { query, setQuery, results }
}
