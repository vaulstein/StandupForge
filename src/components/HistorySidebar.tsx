import type { HistoryEntry } from '../hooks/useHistory'
import type { StandupResult } from '../lib/claude'
import styles from './HistorySidebar.module.css'

interface Props {
  history: HistoryEntry[]
  onSelect: (entry: StandupResult, input: string) => void
  onClear: () => void
}

export function HistorySidebar({ history, onSelect, onClear }: Props) {
  if (history.length === 0) return null

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.label}>Recent</span>
        <button className={styles.clearBtn} onClick={onClear}>Clear</button>
      </div>
      <ul className={styles.list}>
        {history.map(entry => (
          <li key={entry.id}>
            <button
              className={styles.entry}
              onClick={() => onSelect(entry.result, entry.input)}
            >
              <span className={styles.date}>{entry.date}</span>
              <span className={styles.preview}>
                {entry.result.yesterday[0] ?? entry.result.today[0] ?? 'Standup'}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
