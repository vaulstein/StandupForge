import type { StandupResult } from '../lib/copilot'
import { useCopy } from '../hooks/useCopy'
import styles from './StandupOutput.module.css'

interface Props {
  result: StandupResult
}

export function StandupOutput({ result }: Props) {
  const { copied, copy } = useCopy()

  function buildSlackText() {
    const fmt = (items: string[]) =>
      items.length ? items.map(i => `• ${i}`).join('\n') : '• None'
    return `*Yesterday*\n${fmt(result.yesterday)}\n\n*Today*\n${fmt(result.today)}\n\n*Blockers*\n${fmt(result.blockers)}`
  }

  function buildPlainText() {
    const fmt = (items: string[]) =>
      items.length ? items.map(i => `- ${i}`).join('\n') : '- None'
    return `Yesterday\n${fmt(result.yesterday)}\n\nToday\n${fmt(result.today)}\n\nBlockers\n${fmt(result.blockers)}`
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.label}>Your standup</span>
        <div className={styles.copyRow}>
          <CopyButton
            label="Slack"
            successKey="slack"
            copied={copied}
            onClick={() => copy(buildSlackText(), 'slack')}
          />
          <CopyButton
            label="Plain text"
            successKey="plain"
            copied={copied}
            onClick={() => copy(buildPlainText(), 'plain')}
          />
        </div>
      </div>

      <div className={styles.card}>
        <Section
          color="blue"
          label="Yesterday"
          items={result.yesterday}
        />
        <Section
          color="green"
          label="Today"
          items={result.today}
        />
        <Section
          color="red"
          label="Blockers"
          items={result.blockers}
        />
      </div>
    </div>
  )
}

function Section({
  color,
  label,
  items,
}: {
  color: 'blue' | 'green' | 'red'
  label: string
  items: string[]
}) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={`${styles.dot} ${styles[`dot_${color}`]}`} />
        <span className={styles.sectionLabel}>{label}</span>
      </div>
      {items.length === 0 ? (
        <p className={styles.none}>None</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function CopyButton({
  label,
  successKey,
  copied,
  onClick,
}: {
  label: string
  successKey: string
  copied: string | null
  onClick: () => void
}) {
  const isSuccess = copied === successKey
  return (
    <button
      className={`${styles.copyBtn} ${isSuccess ? styles.copySuccess : ''}`}
      onClick={onClick}
    >
      {isSuccess ? '✓ Copied!' : `Copy for ${label}`}
    </button>
  )
}
