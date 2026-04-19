import { useState } from 'react'
import styles from './BrainDump.module.css'

interface Props {
  todos: string[]
  done: string[]
  thingsToDiscuss: string[]
  onAddTodo: (todo: string) => void
  onRemoveTodo: (index: number) => void
  onMarkDone: (index: number) => void
  onAddDiscuss: (item: string) => void
  onRemoveDiscuss: (index: number) => void
  onRemoveDone: (index: number) => void
  onUndoDone: (index: number) => void
  onSubmit: () => void
  loading: boolean
}

export function BrainDump({
  todos,
  done,
  thingsToDiscuss,
  onAddTodo,
  onRemoveTodo,
  onMarkDone,
  onAddDiscuss,
  onRemoveDiscuss,
  onRemoveDone,
  onUndoDone,
  onSubmit,
  loading,
}: Props) {
  const [todoInput, setTodoInput] = useState('')
  const [discussInput, setDiscussInput] = useState('')

  function handleAddTodo(e: React.FormEvent) {
    e.preventDefault()
    if (todoInput.trim()) {
      onAddTodo(todoInput.trim())
      setTodoInput('')
    }
  }

  function handleAddDiscuss(e: React.FormEvent) {
    e.preventDefault()
    if (discussInput.trim()) {
      onAddDiscuss(discussInput.trim())
      setDiscussInput('')
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      if (!loading && todos.length > 0) onSubmit()
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.section}>
        <label className={styles.label}>To Do</label>
        <form onSubmit={handleAddTodo} className={styles.inputForm}>
          <input
            type="text"
            className={styles.input}
            value={todoInput}
            onChange={e => setTodoInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a task to do today..."
            disabled={loading}
            autoFocus
          />
          <button
            type="submit"
            className={styles.addBtn}
            disabled={loading || !todoInput.trim()}
          >
            Add
          </button>
        </form>

        {todos.length > 0 && (
          <div className={styles.list}>
            {todos.map((todo, index) => (
              <div key={index} className={styles.item}>
                <span className={styles.itemText}>{todo}</span>
                <div className={styles.itemActions}>
                  <button
                    className={styles.doneBtn}
                    onClick={() => onMarkDone(index)}
                    disabled={loading}
                    title="Mark as done"
                  >
                    ✓
                  </button>
                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemoveTodo(index)}
                    disabled={loading}
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Done</label>
        {done.length > 0 ? (
          <div className={styles.list}>
            {done.map((item, index) => (
              <div key={index} className={`${styles.item} ${styles.doneItem}`}>
                <span className={styles.itemText}>{item}</span>
                <div className={styles.itemActions}>
                  <button
                    className={styles.undoBtn}
                    onClick={() => onUndoDone(index)}
                    disabled={loading}
                    title="Undo"
                  >
                    ↶
                  </button>
                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemoveDone(index)}
                    disabled={loading}
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.empty}>No completed items yet</p>
        )}
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Things to Discuss</label>
        <form onSubmit={handleAddDiscuss} className={styles.inputForm}>
          <input
            type="text"
            className={styles.input}
            value={discussInput}
            onChange={e => setDiscussInput(e.target.value)}
            placeholder="Add something to discuss..."
            disabled={loading}
          />
          <button
            type="submit"
            className={styles.addBtn}
            disabled={loading || !discussInput.trim()}
          >
            Add
          </button>
        </form>

        {thingsToDiscuss.length > 0 && (
          <div className={styles.list}>
            {thingsToDiscuss.map((item, index) => (
              <div key={index} className={styles.item}>
                <span className={styles.itemText}>{item}</span>
                <button
                  className={styles.removeBtn}
                  onClick={() => onRemoveDiscuss(index)}
                  disabled={loading}
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.enrichBtn}
          onClick={onSubmit}
          disabled={loading || todos.length === 0}
        >
          {loading ? (
            <>
              <span className={styles.spinner} />
              Enriching…
            </>
          ) : (
            <>
              <ForgeIcon />
              Enrich standup
            </>
          )}
        </button>
        <span className={styles.hint}>
          {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}+↵ to enrich
        </span>
      </div>
    </div>
  )
}

function ForgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 11 C3 11 4.5 6 6.5 5 C6.5 5 6 8 7.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M5 11 C5 11 6.5 6 8.5 4.5 C8.5 4.5 8 8 9.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M7 11 C7 11 8.5 6 10.5 4.5 C10.5 4.5 10 8 11.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M2 11 L12 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
