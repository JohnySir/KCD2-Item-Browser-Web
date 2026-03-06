import { useState, lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useItems } from './hooks/useItems'
import { useSearch } from './hooks/useSearch'
import { SearchBar } from './components/SearchBar/SearchBar'
import { ResultsList } from './components/ResultsList/ResultsList'
// import { ItemDetailModal } from './components/ItemDetailModal/ItemDetailModal'
import styles from './App.module.css'
import { Item } from './types'

const ItemDetailModal = lazy(() => import('./components/ItemDetailModal/ItemDetailModal').then(module => ({ default: module.ItemDetailModal })))

function App() {
  const { items, loading, error } = useItems()
  const { query, setQuery, results } = useSearch(items)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)

  return (
    <div className={styles.container}>
      <div className={styles.backgroundDecor}>
        <div className={styles.lionLeft}>
          <svg viewBox="0 0 100 100" width="100%" height="100%" opacity="0.05">
             <path d="M50,10 L70,30 L60,30 L60,50 L40,50 L40,30 L30,30 Z" fill="currentColor" />
             <path d="M30,60 L70,60 L50,90 Z" fill="currentColor" />
          </svg>
        </div>
        <div className={styles.lionRight}>
           <svg viewBox="0 0 100 100" width="100%" height="100%" opacity="0.05">
             <path d="M50,10 L70,30 L60,30 L60,50 L40,50 L40,30 L30,30 Z" fill="currentColor" />
             <path d="M30,60 L70,60 L50,90 Z" fill="currentColor" />
          </svg>
        </div>
        <div className={styles.swordsLeft}>
          <svg viewBox="0 0 100 100" width="100%" height="100%" opacity="0.03">
            <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="1" />
            <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
        <div className={styles.swordsRight}>
          <svg viewBox="0 0 100 100" width="100%" height="100%" opacity="0.03">
            <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="1" />
            <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.ornament}>
          <svg viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,10 Q25,0 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
        <h1 className={styles.title}>KCD2 Item Browser</h1>
        <div className={styles.ornament}>
          <svg viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
      </header>

      <main className={styles.main}>
        <SearchBar value={query} onChange={setQuery} />
        
        {loading && <p className={styles.message}>Loading items...</p>}
        {error && <p className={styles.error}>{error}</p>}
        
        {query && !loading && !error && (
          <>
            <div className={styles.resultsCount}>
              Found {results.length} items
            </div>
            <ResultsList 
              items={results.slice(0, 50)} 
              onSelectItem={setSelectedItem} 
            />
          </>
        )}
      </main>

      <AnimatePresence>
        {selectedItem && (
          <Suspense fallback={null}>
            <ItemDetailModal 
              item={selectedItem} 
              onClose={() => setSelectedItem(null)} 
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
