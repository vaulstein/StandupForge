import { useState, useEffect } from 'react'
import type { StandupResult } from '../lib/claude'

export interface HistoryEntry {
  id: string
  date: string
  input: string
  result: StandupResult
}

const STORAGE_KEY = 'standupforge_history'
const MAX_ENTRIES = 10

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }, [history])

  function addEntry(input: string, result: StandupResult) {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
      input,
      result,
    }
    setHistory(prev => [entry, ...prev].slice(0, MAX_ENTRIES))
  }

  function clearHistory() {
    setHistory([])
  }

  return { history, addEntry, clearHistory }
}
