import React from 'react'
import { motion } from 'framer-motion'
import { Item } from '../../types'
import styles from './ItemDetailModal.module.css'

interface ItemDetailModalProps {
  item: Item
  onClose: () => void
}

export function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopyId = () => {
    navigator.clipboard.writeText(item.uuid)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Filter out some internal fields for cleaner display
  const stats = Object.entries(item).filter(
    ([key]) => !['name', 'uuid', 'category', 'source_file'].includes(key)
  )

  return (
    <div className={styles.overlay} onClick={onClose}>
      <motion.div
        className={styles.modal}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeButton} onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <header className={styles.header}>
          <div className={styles.category}>{item.category}</div>
          <h2 className={styles.name}>{item.name}</h2>
          <div className={styles.uuidContainer}>
            <span className={styles.uuidLabel}>UUID:</span>
            <span className={styles.uuidValue}>{item.uuid}</span>
            <button className={styles.copyButton} onClick={handleCopyId}>
              {copied ? 'Copied!' : 'Copy ID'}
            </button>
          </div>
        </header>

        <div className={styles.content}>
          <h3 className={styles.statsTitle}>Attributes</h3>
          <div className={styles.statsGrid}>
            {stats.map(([key, value]) => (
              <div key={key} className={styles.statItem}>
                <span className={styles.statKey}>{key}</span>
                <span className={styles.statValue}>{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
