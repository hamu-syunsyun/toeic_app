import { useState } from 'react'
import { Card, SectionTitle, Empty } from '../components/Card.jsx'
import { Bar } from '../components/Bar.jsx'
import { Box } from '../components/CheckBox.jsx'
import { useStore, useLog } from '../lib/store.jsx'
import { tasksFor, dayProgress, totalMinutes } from '../lib/tasks.js'
import { MILESTONES } from '../data/milestones.js'
import { formatJP, formatShort, addDays, todayKey, diffDays } from '../lib/date.js'

export default function StudyScreen({ today, go }) {
  const [date, setDate] = useState(today)
  const { log, toggle, setWords, setNote } = useLog(date)
  const { phase, weekend, tasks } = tasksFor(date)
  const progress = dayProgress(date, log)
  const offset = diffDays(today, date)

  return (
    <div className="stack">
      <Card>
        <div className="row between">
          <button className="btn outline" onClick={() => setDate(addDays(date, -1))} aria-label="前の日">
            ‹
          </button>
          <button
            className="grow"
            style={{ textAlign: 'center' }}
            onClick={() => setDate(todayKey())}
          >
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>
              {formatJP(date)}
            </div>
            <div className="tiny muted">
              {offset === 0 ? '今日' : offset > 0 ? `${offset}日後` : `${-offset}日前`}
              {' ・ '}
              {weekend ? '週末メニュー' : '平日メニュー'}
            </div>
          </button>
          <button className="btn outline" onClick={() => setDate(addDays(date, 1))} aria-label="次の日">
            ›
          </button>
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="row between" style={{ marginBottom: 6 }}>
            <span className="tiny muted">
              {phase ? `フェーズ${phase.id} ${phase.name}` : '計画期間外'}
            </span>
            <span className="tiny muted mono">
              {Math.round(progress * 100)}% ・ {totalMinutes(tasks)}分
            </span>
          </div>
          <Bar value={progress} />
        </div>
      </Card>

      {tasks.length === 0 ? (
        <Empty>この日はメニューがありません</Empty>
      ) : (
        <div className="stack">
          {tasks.map((t) => (
            <TaskItem
              key={t.id}
              task={t}
              done={log.done.includes(t.id)}
              words={log.words?.[t.id] || 0}
              onToggle={() => toggle(t.id)}
              onWords={(n) => setWords(t.id, n)}
              go={go}
            />
          ))}
        </div>
      )}

      <SectionTitle>この日のメモ</SectionTitle>
      <Card>
        <textarea
          className="field"
          rows={3}
          placeholder="間違えた問題、気づいたことなど"
          value={log.note || ''}
          onChange={(e) => setNote(e.target.value)}
          style={{ resize: 'vertical' }}
        />
      </Card>

      <SectionTitle>マイルストーン</SectionTitle>
      <Card>
        <div className="list">
          {MILESTONES.map((m) => {
            const past = m.date < today
            return (
              <div className="list-item" key={m.id}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 99,
                    flex: 'none',
                    background: past
                      ? 'var(--gray-2)'
                      : m.critical
                        ? 'var(--warn)'
                        : 'var(--mint)',
                  }}
                />
                <div className="grow">
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: past ? 'var(--gray)' : 'var(--ink)',
                    }}
                  >
                    {m.title}
                  </div>
                  {m.detail && <div className="tiny muted">{m.detail}</div>}
                </div>
                <span className="tiny muted mono">{formatShort(m.date)}</span>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

function TaskItem({ task, done, words, onToggle, onWords, go }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="task" data-done={done}>
      <div className="task-head">
        <button onClick={onToggle} aria-pressed={done} style={{ flex: 'none' }}>
          <Box on={done} />
        </button>
        <div className="grow">
          <div className="task-name">{task.title}</div>
          <div className="row" style={{ gap: 8, marginTop: 3 }}>
            <span className="tiny muted mono">{task.minutes}分</span>
            {task.kind === 'drill' && (
              <button className="tiny mint" style={{ fontWeight: 700 }} onClick={() => go('drill')}>
                タイムアタックを開く →
              </button>
            )}
            {task.kind === 'sim' && (
              <button className="tiny mint" style={{ fontWeight: 700 }} onClick={() => go('drill')}>
                75分シミュレーターを開く →
              </button>
            )}
          </div>
          {task.steps?.length > 0 && (
            <button className="disclose" onClick={() => setOpen((v) => !v)}>
              {open ? '手順を閉じる' : '手順を見る'}
            </button>
          )}
        </div>
      </div>

      {task.kind === 'words' && (
        <div className="counter">
          <button onClick={() => onWords(Math.max(0, words - 10))}>−</button>
          <div className="value">
            {words}
            <span className="unit">/{task.goal}</span>
          </div>
          <button onClick={() => onWords(words + 10)}>＋</button>
          <div className="grow">
            <Bar value={words / task.goal} />
          </div>
        </div>
      )}

      {open && task.steps?.length > 0 && (
        <div className="task-steps">
          <ol>
            {task.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
