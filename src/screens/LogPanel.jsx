import { useMemo, useState } from 'react'
import { Card, SectionTitle, Empty } from '../components/Card.jsx'
import { useStore } from '../lib/store.jsx'
import { monthGrid, fromKey, formatJP, formatShort, toKey } from '../lib/date.js'
import { dayProgress, streak, tasksFor, totalMinutes } from '../lib/tasks.js'
import { EXAM_DATE } from '../data/phases.js'

const WEEK = ['日', '月', '火', '水', '木', '金', '土']

export default function LogPanel({ today }) {
  const { state } = useStore()
  const base = fromKey(today)
  const [ym, setYm] = useState({ y: base.getFullYear(), m: base.getMonth() })
  const [selected, setSelected] = useState(today)

  const cells = useMemo(() => monthGrid(ym.y, ym.m), [ym])
  const days = streak(state.logs, today)

  const studiedDays = Object.keys(state.logs).filter((k) => dayProgress(k, state.logs[k]) > 0)
  const completeDays = studiedDays.filter((k) => dayProgress(k, state.logs[k]) >= 0.999)

  const totalStudyMinutes = studiedDays.reduce((sum, k) => {
    const { tasks } = tasksFor(k)
    return sum + Math.round(totalMinutes(tasks) * dayProgress(k, state.logs[k]))
  }, 0)

  const shiftMonth = (n) => {
    const d = new Date(ym.y, ym.m + n, 1)
    setYm({ y: d.getFullYear(), m: d.getMonth() })
  }

  const level = (key) => {
    const p = dayProgress(key, state.logs[key])
    if (p <= 0) return 0
    if (p >= 0.999) return 3
    if (p >= 0.5) return 2
    return 1
  }

  const selLog = state.logs[selected]
  const selTasks = tasksFor(selected)
  const selPart5 = state.part5.filter((r) => r.date === selected)
  const selSims = state.sims.filter((r) => r.date === selected)

  return (
    <div className="stack">
      <div className="row" style={{ gap: 12 }}>
        <Card className="grow">
          <div className="label">連続学習</div>
          <div className="num lg mint" style={{ marginTop: 6 }}>
            {days}
            <span className="unit">日</span>
          </div>
        </Card>
        <Card className="grow">
          <div className="label">完全達成</div>
          <div className="num lg" style={{ marginTop: 6 }}>
            {completeDays.length}
            <span className="unit">日</span>
          </div>
        </Card>
      </div>

      <Card>
        <div className="row between">
          <div>
            <div className="label">学習した日</div>
            <div className="num md" style={{ marginTop: 5 }}>
              {studiedDays.length}
              <span className="unit">日</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="label">累計の学習時間</div>
            <div className="num md" style={{ marginTop: 5 }}>
              {Math.floor(totalStudyMinutes / 60)}
              <span className="unit">時間</span>
              {totalStudyMinutes % 60}
              <span className="unit">分</span>
            </div>
          </div>
        </div>
      </Card>

      <SectionTitle>カレンダー</SectionTitle>
      <Card>
        <div className="row between" style={{ marginBottom: 12 }}>
          <button className="btn outline" onClick={() => shiftMonth(-1)} aria-label="前の月">
            ‹
          </button>
          <div style={{ fontSize: 15, fontWeight: 800 }}>
            {ym.y}年{ym.m + 1}月
          </div>
          <button className="btn outline" onClick={() => shiftMonth(1)} aria-label="次の月">
            ›
          </button>
        </div>
        <div className="cal">
          {WEEK.map((w) => (
            <div className="head" key={w}>
              {w}
            </div>
          ))}
          {cells.map((key, i) =>
            key === null ? (
              <div className="cell empty" key={`e${i}`} />
            ) : (
              <button
                key={key}
                className={`cell${key === today ? ' today' : ''}${key === EXAM_DATE ? ' exam' : ''}`}
                data-level={level(key)}
                onClick={() => setSelected(key)}
              >
                {Number(key.slice(8))}
              </button>
            ),
          )}
        </div>
        <div className="row" style={{ gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
          <span className="tiny muted">少</span>
          {[0, 1, 2, 3].map((l) => (
            <span
              key={l}
              className="cell"
              data-level={l}
              style={{ width: 14, height: 14, borderRadius: 4, display: 'block' }}
            />
          ))}
          <span className="tiny muted">多</span>
        </div>
      </Card>

      <SectionTitle>{formatJP(selected)} の記録</SectionTitle>
      <Card>
        {!selLog && selPart5.length === 0 && selSims.length === 0 ? (
          <Empty>この日の記録はありません</Empty>
        ) : (
          <div className="stack" style={{ gap: 10 }}>
            {selTasks.tasks.length > 0 && (
              <div className="list">
                {selTasks.tasks.map((t) => {
                  const done = selLog?.done?.includes(t.id)
                  const w = selLog?.words?.[t.id]
                  return (
                    <div className="list-item" key={t.id}>
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 99,
                          flex: 'none',
                          background: done ? 'var(--mint)' : 'var(--line)',
                        }}
                      />
                      <span
                        className="grow small"
                        style={{ color: done ? 'var(--ink)' : 'var(--gray-2)', fontWeight: done ? 600 : 400 }}
                      >
                        {t.title}
                      </span>
                      {t.kind === 'words' && w ? (
                        <span className="tiny muted mono">{w}語</span>
                      ) : (
                        <span className="tiny muted mono">{t.minutes}分</span>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
            {selPart5.map((r) => (
              <div key={r.id} className="card flat" style={{ padding: 12 }}>
                <div className="tiny muted">Part 5 タイムアタック</div>
                <div className="small" style={{ fontWeight: 700, marginTop: 2 }}>
                  {r.count}問 ・ {Math.floor(r.seconds / 60)}:
                  {String(r.seconds % 60).padStart(2, '0')} ・ {r.correct}/{r.count}正解
                </div>
              </div>
            ))}
            {selSims.map((r) => (
              <div key={r.id} className="card flat" style={{ padding: 12 }}>
                <div className="tiny muted">リーディング75分通し</div>
                <div className="small" style={{ fontWeight: 700, marginTop: 2 }}>
                  {Math.floor(r.seconds / 60)}分 ・ {Object.keys(r.marks || {}).length}/4パート通過
                </div>
              </div>
            ))}
            {selLog?.note && (
              <div className="card flat" style={{ padding: 12 }}>
                <div className="tiny muted">メモ</div>
                <div className="small" style={{ marginTop: 3, whiteSpace: 'pre-wrap' }}>
                  {selLog.note}
                </div>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
