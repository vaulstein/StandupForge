import { useState } from 'react'
import { BrainDump } from './components/BrainDump'
import { StandupOutput } from './components/StandupOutput'
import { HistorySidebar } from './components/HistorySidebar'
import { enrichTodos, type StandupResult } from './lib/copilot'
import { useHistory } from './hooks/useHistory'
import styles from './App.module.css'

export default function App() {
  const [todos, setTodos] = useState<string[]>([])
  const [done, setDone] = useState<string[]>([])
  const [thingsToDiscuss, setThingsToDiscuss] = useState<string[]>([])
  const [result, setResult] = useState<StandupResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { history, addEntry, clearHistory } = useHistory()

  async function handleEnrich() {
    if (todos.length === 0) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const standup = await enrichTodos(todos)
      setResult(standup)
      const allItems = [...todos, ...done, ...thingsToDiscuss].join(', ')
      addEntry(allItems, standup)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleAddTodo(todo: string) {
    setTodos([...todos, todo])
  }

  function handleRemoveTodo(index: number) {
    setTodos(todos.filter((_, i) => i !== index))
  }

  function handleMarkDone(index: number) {
    setDone([...done, todos[index]])
    handleRemoveTodo(index)
  }

  function handleAddDiscuss(item: string) {
    setThingsToDiscuss([...thingsToDiscuss, item])
  }

  function handleRemoveDiscuss(index: number) {
    setThingsToDiscuss(thingsToDiscuss.filter((_, i) => i !== index))
  }

  function handleRemoveDone(index: number) {
    setDone(done.filter((_, i) => i !== index))
  }

  function handleUndoDone(index: number) {
    setTodos([...todos, done[index]])
    handleRemoveDone(index)
  }

  function handleSelectHistory(res: StandupResult, inp: string) {
    const items = inp.split(', ').filter(t => t.trim())
    setTodos(items)
    setDone([])
    setThingsToDiscuss([])
    setResult(res)
    setError(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <main className={styles.main}>
          <header className={styles.header}>
            <div className={styles.wordmark}>
              <ClawIcon />
              <h1 className={styles.title}>StandupForge</h1>
              <span className={styles.version}>v0.1</span>
            </div>
            <p className={styles.tagline}>Turn your brain dump into a polished daily standup — instantly.</p>
          </header>

          <BrainDump
            todos={todos}
            done={done}
            thingsToDiscuss={thingsToDiscuss}
            onAddTodo={handleAddTodo}
            onRemoveTodo={handleRemoveTodo}
            onMarkDone={handleMarkDone}
            onAddDiscuss={handleAddDiscuss}
            onRemoveDiscuss={handleRemoveDiscuss}
            onRemoveDone={handleRemoveDone}
            onUndoDone={handleUndoDone}
            onSubmit={handleEnrich}
            loading={loading}
          />

          {error && (
            <div className={styles.error}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {result && !loading && (
            <div className={styles.outputWrapper}>
              <StandupOutput result={result} />
            </div>
          )}
        </main>

        <aside className={styles.sidebar}>
          <HistorySidebar
            history={history}
            onSelect={handleSelectHistory}
            onClear={clearHistory}
          />
        </aside>
      </div>
    </div>
  )
}

function ClawIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="8" fill="#1D9E75" />
      <path d="M9 22 C9 22 11 14 14 12 C14 12 13 17 15 18" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 22 C12 22 14 14 17 11 C17 11 16 17 18 18" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15 22 C15 22 17 14 20 11 C20 11 19 17 21 18" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 22 L24 22" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
