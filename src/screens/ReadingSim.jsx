import { useMemo, useState } from 'react'
import { Card, SectionTitle, Empty } from '../components/Card.jsx'
import { useStore } from '../lib/store.jsx'
import { useElapsed } from '../lib/timer.js'
import { mmssPad, formatShort, addMinutesToClock } from '../lib/date.js'
import { TIME_PLAN, TOTAL_MINUTES, READING_START } from '../data/exam.js'

// 各パートの開始／終了を秒に展開しておく
const SEGMENTS = (() => {
  let acc = 0
  return TIME_PLAN.map((p) => {
    const from = acc * 60
    acc += p.minutes
    return { ...p, from, to: acc * 60 }
  })
})()

const TOTAL_SECONDS = TOTAL_MINUTES * 60

export default function ReadingSim({ today }) {
  const { state, setState } = useStore()
  const [startedAt, setStartedAt] = useState(null)
  const [running, setRunning] = useState(false)
  const [frozen, setFrozen] = useState(0)
  const [marks, setMarks] = useState({})

  const live = useElapsed(running, startedAt)
  const elapsed = Math.min(TOTAL_SECONDS, running ? live : frozen)
  const remain = TOTAL_SECONDS - elapsed
  const started = startedAt !== null

  // 表示は時計基準（本番で「いまどこにいるべきか」）
  const current = SEGMENTS.find((s) => elapsed < s.to) || SEGMENTS[SEGMENTS.length - 1]
  const inPart = elapsed - current.from
  const partRemain = current.to - elapsed

  // 通過ボタンは順番基準。予定より早く解き終えても記録できるようにする
  const nextUnmarked = SEGMENTS.find((s) => marks[s.id] === undefined)

  // 実際に切り替えた時刻（marks）と予定のズレ
  const drift = useMemo(() => {
    const done = SEGMENTS.filter((s) => marks[s.id] !== undefined)
    if (!done.length) return null
    const last = done[done.length - 1]
    return Math.round(marks[last.id] - last.to)
  }, [marks])

  const start = () => {
    setFrozen(0)
    setMarks({})
    setStartedAt(Date.now())
    setRunning(true)
  }

  const pause = () => {
    setRunning(false)
    setFrozen(live)
  }

  const resume = () => {
    setStartedAt(Date.now() - frozen * 1000)
    setRunning(true)
  }

  const reset = () => {
    setRunning(false)
    setStartedAt(null)
    setFrozen(0)
    setMarks({})
  }

  const markDone = () => {
    if (!nextUnmarked) return
    setMarks((m) => ({ ...m, [nextUnmarked.id]: Math.round(elapsed) }))
  }

  const save = () => {
    const record = {
      id: `${Date.now()}`,
      date: today,
      seconds: Math.round(elapsed),
      marks,
      finished: elapsed >= TOTAL_SECONDS - 1,
    }
    setState((s) => ({ ...s, sims: [...s.sims, record] }))
    reset()
  }

  const behind = drift !== null && drift > 0

  return (
    <div className="stack">
      <Card tone={behind ? 'warn' : ''}>
        <div style={{ textAlign: 'center', padding: '4px 0' }}>
          <div className="label">残り時間</div>
          <div
            className="num"
            style={{ fontSize: 64, marginTop: 8, color: remain <= 300 ? 'var(--warn)' : 'var(--ink)' }}
          >
            {mmssPad(remain)}
          </div>
        </div>

        <div className="divider" />

        <div className="row between">
          <div>
            <div className="label">いま解いているべきパート</div>
            <div className="row" style={{ gap: 8, marginTop: 5 }}>
              <span className="num md">{current.label}</span>
              <span className="small muted">{current.name}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="label">このパートの残り</div>
            <div className="num md mono" style={{ marginTop: 5, color: partRemain <= 60 ? 'var(--warn)' : 'var(--ink)' }}>
              {mmssPad(partRemain)}
            </div>
          </div>
        </div>

        <div className="bar" style={{ marginTop: 12 }}>
          <i
            className={partRemain <= 60 ? 'warn' : ''}
            style={{ width: `${(inPart / (current.to - current.from)) * 100}%` }}
          />
        </div>
        <div className="tiny muted" style={{ marginTop: 6 }}>
          目安 {current.questions}問 / {current.minutes}分 ・ 本番なら{' '}
          {addMinutesToClock(READING_START, Math.round(current.from / 60))} 〜 {current.end}
        </div>

        {drift !== null && (
          <div
            className="small"
            style={{ marginTop: 10, fontWeight: 700, color: behind ? 'var(--warn)' : 'var(--mint-deep)' }}
          >
            {behind
              ? `予定より ${mmssPad(drift)} 遅れ。次のパートで取り返さず、その場で切り上げる`
              : `予定より ${mmssPad(-drift)} 早い。この調子`}
          </div>
        )}

        <div className="stack" style={{ marginTop: 16 }}>
          {!started && (
            <button className="btn primary block big" onClick={start}>
              75分をはじめる
            </button>
          )}
          {started && (
            <>
              <button className="btn outline block" onClick={markDone} disabled={!nextUnmarked}>
                {nextUnmarked ? `${nextUnmarked.label} を解き終えた` : '全パート通過済み'}
              </button>
              <div className="row" style={{ gap: 10 }}>
                {running ? (
                  <button className="btn grow" onClick={pause}>
                    一時停止
                  </button>
                ) : (
                  <button className="btn grow" onClick={resume}>
                    再開
                  </button>
                )}
                <button className="btn primary grow" onClick={save}>
                  記録して終了
                </button>
              </div>
              <button className="btn block" onClick={reset}>
                やり直す
              </button>
            </>
          )}
        </div>
      </Card>

      <SectionTitle>タイムライン</SectionTitle>
      <Card>
        <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>
          {SEGMENTS.map((s) => {
            const active = s.id === current.id
            const passed = elapsed >= s.to
            return (
              <div key={s.id} style={{ flex: s.minutes, minWidth: 0 }}>
                <div
                  style={{
                    height: 8,
                    borderRadius: 99,
                    background: passed ? 'var(--mint-deep)' : active ? 'var(--mint)' : 'var(--bg-2)',
                  }}
                />
                <div
                  className="tiny"
                  style={{
                    marginTop: 5,
                    fontWeight: 700,
                    color: active ? 'var(--ink)' : 'var(--gray-2)',
                    fontSize: 10,
                  }}
                >
                  {s.label}
                </div>
              </div>
            )
          })}
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>パート</th>
              <th className="r">配分</th>
              <th className="r">通過予定</th>
              <th className="r">実績</th>
            </tr>
          </thead>
          <tbody>
            {SEGMENTS.map((s) => {
              const at = marks[s.id]
              const d = at !== undefined ? Math.round(at - s.to) : null
              return (
                <tr key={s.id}>
                  <td style={{ fontWeight: 700 }}>{s.label}</td>
                  <td className="r mono muted">{s.minutes}分</td>
                  <td className="r mono muted">{mmssPad(s.to)}</td>
                  <td className="r mono">
                    {at === undefined ? (
                      <span className="muted">—</span>
                    ) : (
                      <span style={{ color: d > 0 ? 'var(--warn)' : 'var(--mint-deep)', fontWeight: 700 }}>
                        {mmssPad(at)}
                      </span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Card>

      <SectionTitle>通し履歴</SectionTitle>
      <Card>
        {state.sims.length === 0 ? (
          <Empty>まだ通し練習の記録がありません</Empty>
        ) : (
          <div className="list">
            {[...state.sims]
              .slice(-8)
              .reverse()
              .map((r) => {
                const cleared = Object.keys(r.marks || {}).length
                return (
                  <div className="list-item" key={r.id}>
                    <span className="tiny muted mono" style={{ width: 42, flex: 'none' }}>
                      {formatShort(r.date)}
                    </span>
                    <span className="num mono grow" style={{ fontSize: 16 }}>
                      {mmssPad(r.seconds)}
                    </span>
                    <span className="small muted">{cleared}/4パート通過</span>
                    <button
                      className="tiny muted"
                      onClick={() => setState((s) => ({ ...s, sims: s.sims.filter((x) => x.id !== r.id) }))}
                      aria-label="削除"
                    >
                      ✕
                    </button>
                  </div>
                )
              })}
          </div>
        )}
      </Card>
    </div>
  )
}
