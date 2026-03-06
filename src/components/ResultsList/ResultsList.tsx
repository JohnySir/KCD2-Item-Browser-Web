import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Item } from '../../types'
import styles from './ResultsList.module.css'

interface ResultsListProps {
  items: Item[]
  onSelectItem: (item: Item) => void
}

export function ResultsList({ items, onSelectItem }: ResultsListProps) {
  return (
    <div className={styles.resultsWrapper}>
      <motion.div 
        className={styles.resultsList}
        layout
      >
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => (
            <motion.div
              key={item.uuid}
              className={styles.resultItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: Math.min(index * 0.05, 0.5) }}
              onClick={() => onSelectItem(item)}
              layout
            >
              <div className={styles.itemName}>{item.name}</div>
              <div className={styles.itemCategory}>{item.category}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
