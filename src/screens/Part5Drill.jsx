import { useState } from 'react'
import { Card, SectionTitle, Empty } from '../components/Card.jsx'
import { TimeChart } from '../components/Chart.jsx'
import { useStore } from '../lib/store.jsx'
import { useElapsed } from '../lib/timer.js'
import { mmss, formatShort } from '../lib/date.js'

// 本番換算 1問21秒（Part 5 = 30問を10分）。10問なら 3:30 を目標にする。
const PRESETS = [
  { count: 10, goal: 210 },
  { count: 20, goal: 420 },
  { count: 30, goal: 600 },
]

export default function Part5Drill({ today }) {
  const { state, setState } = useStore()
  const [count, setCount] = useState(10)
  const [startedAt, setStartedAt] = useState(null)
  const [running, setRunning] = useState(false)
  const [frozen, setFrozen] = useState(0)
  const [result, setResult] = useState(null)

  const goal = PRESETS.find((p) => p.count === count).goal
  const live = useElapsed(running, startedAt)
  const seconds = running ? live : frozen
  const over = seconds > goal

  const history = state.part5.filter((r) => r.count === count)
  const best = history.length ? Math.min(...history.map((r) => r.seconds)) : null

  const start = () => {
    setResult(null)
    setFrozen(0)
    setStartedAt(Date.now())
    setRunning(true)
  }

  const stop = () => {
    setRunning(false)
    setFrozen(live)
    setResult({ correct: count })
  }

  const reset = () => {
    setRunning(false)
    setStartedAt(null)
    setFrozen(0)
    setResult(null)
  }

  const save = () => {
    const record = {
      id: `${Date.now()}`,
      date: today,
      count,
      seconds: Math.round(frozen),
      correct: result.correct,
    }
    setState((s) => ({ ...s, part5: [...s.part5, record] }))
    reset()
  }

  return (
    <div className="stack">
      <Card>
        <div className="row between" style={{ marginBottom: 14 }}>
          <span className="card-title">問題数</span>
          <div className="row" style={{ gap: 6 }}>
            {PRESETS.map((p) => (
              <button
                key={p.count}
                className={`chip ${count === p.count ? 'mint' : ''}`}
                onClick={() => {
                  if (running) return
                  setCount(p.count)
                  reset()
                }}
              >
                {p.count}問
              </button>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '10px 0 4px' }}>
          <div
            className="num"
            style={{
              fontSize: 68,
              color: over ? 'var(--warn)' : running ? 'var(--ink)' : 'var(--ink)',
            }}
          >
            {mmss(seconds)}
          </div>
          <div className="tiny muted" style={{ marginTop: 10 }}>
            目標 {mmss(goal)}
            {seconds > 0 && (
              <span className={over ? 'warn-text' : 'mint'} style={{ fontWeight: 700, marginLeft: 8 }}>
                {over ? '+' : '−'}
                {mmss(Math.abs(seconds - goal))}
              </span>
            )}
          </div>
        </div>

        <div className="bar" style={{ margin: '14px 0 16px' }}>
          <i className={over ? 'warn' : ''} style={{ width: `${Math.min(100, (seconds / goal) * 100)}%` }} />
        </div>

        {!running && !result && (
          <button className="btn primary block big" onClick={start}>
            スタート
          </button>
        )}
        {running && (
          <button className="btn block big" style={{ background: 'var(--ink)', color: '#fff' }} onClick={stop}>
            ストップ
          </button>
        )}
        {result && (
          <div className="stack">
            <div className="divider" style={{ margin: '0 0 4px' }} />
            <div className="label">正解数</div>
            <div className="row between">
              <button className="btn outline" onClick={() => setResult({ correct: Math.max(0, result.correct - 1) })}>
                −
              </button>
              <div style={{ textAlign: 'center' }}>
                <span className="num lg">{result.correct}</span>
                <span className="unit">/{count}問</span>
                <div className="tiny muted mono" style={{ marginTop: 4 }}>
                  正答率 {Math.round((result.correct / count) * 100)}%
                </div>
              </div>
              <button
                className="btn outline"
                onClick={() => setResult({ correct: Math.min(count, result.correct + 1) })}
              >
                ＋
              </button>
            </div>
            <button className="btn primary block" onClick={save}>
              記録する
            </button>
            <button className="btn block" onClick={reset}>
              やり直す
            </button>
          </div>
        )}
      </Card>

      {best !== null && (
        <div className="row" style={{ gap: 12 }}>
          <Card className="grow">
            <div className="label">ベスト</div>
            <div className="num md mono" style={{ marginTop: 6 }}>
              {mmss(best)}
            </div>
          </Card>
          <Card className="grow">
            <div className="label">直近の正答率</div>
            <div className="num md" style={{ marginTop: 6 }}>
              {Math.round((history[history.length - 1].correct / count) * 100)}
              <span className="unit">%</span>
            </div>
          </Card>
        </div>
      )}

      <SectionTitle>{count}問の履歴</SectionTitle>
      <Card>
        {history.length === 0 ? (
          <Empty>まだ記録がありません</Empty>
        ) : (
          <>
            <TimeChart data={history.slice(-12)} goalSeconds={goal} />
            <div className="divider" />
            <div className="list">
              {[...history]
                .slice(-6)
                .reverse()
                .map((r) => (
                  <div className="list-item" key={r.id}>
                    <span className="tiny muted mono" style={{ width: 42, flex: 'none' }}>
                      {formatShort(r.date)}
                    </span>
                    <span
                      className="num mono grow"
                      style={{ fontSize: 16, color: r.seconds <= goal ? 'var(--mint-deep)' : 'var(--warn)' }}
                    >
                      {mmss(r.seconds)}
                    </span>
                    <span className="small muted mono">
                      {r.correct}/{r.count}問 ・ {Math.round((r.correct / r.count) * 100)}%
                    </span>
                    <button
                      className="tiny muted"
                      onClick={() =>
                        setState((s) => ({ ...s, part5: s.part5.filter((x) => x.id !== r.id) }))
                      }
                      aria-label="削除"
                    >
                      ✕
                    </button>
                  </div>
                ))}
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
