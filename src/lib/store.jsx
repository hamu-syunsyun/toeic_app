import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { loadState, saveState } from './storage.js'
import { initialRates } from '../data/parts.js'

const emptyState = () => ({
  version: 1,
  logs: {},        // 'YYYY-MM-DD' -> { done: [taskId], words: { taskId: n }, note: '' }
  part5: [],       // { id, date, count, seconds, correct }
  sims: [],        // { id, date, seconds, splits: {p5,p6,p7a,p7b}, finished }
  exams: [
    {
      id: 'r432',
      date: '2026-07-12',
      label: '第432回',
      rates: initialRates(),
      official: { listening: 285, reading: 285 },
    },
  ],
  checklist: {},   // itemId -> bool
  watchBought: false,
  sim: initialRates(), // スコアシミュレーターのスライダー値
})

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(emptyState)
  const [ready, setReady] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    let alive = true
    loadState().then((saved) => {
      if (!alive) return
      if (saved) setState({ ...emptyState(), ...saved })
      setReady(true)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => saveState(state), 250)
    return () => clearTimeout(timer.current)
  }, [state, ready])

  const value = useMemo(() => ({ state, setState, ready }), [state, ready])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('StoreProvider の外で useStore が呼ばれた')
  return ctx
}

/** 日別ログの操作 */
export const useLog = (dateKey) => {
  const { state, setState } = useStore()
  const log = state.logs[dateKey] || { done: [], words: {}, note: '' }

  const patch = (fn) =>
    setState((s) => {
      const current = s.logs[dateKey] || { done: [], words: {}, note: '' }
      return { ...s, logs: { ...s.logs, [dateKey]: fn(current) } }
    })

  const toggle = (taskId) =>
    patch((l) => ({
      ...l,
      done: l.done.includes(taskId) ? l.done.filter((x) => x !== taskId) : [...l.done, taskId],
    }))

  const setWords = (taskId, n) =>
    patch((l) => ({ ...l, words: { ...l.words, [taskId]: Math.max(0, n) } }))

  const setNote = (note) => patch((l) => ({ ...l, note }))

  return { log, toggle, setWords, setNote }
}
