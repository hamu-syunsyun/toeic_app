import { Card, SectionTitle } from '../components/Card.jsx'
import { CheckBox } from '../components/CheckBox.jsx'
import { useStore } from '../lib/store.jsx'
import { TIME_PLAN, TOTAL_MINUTES, CHECKLIST, TIPS, READING_START } from '../data/exam.js'
import { EXAM_DATE } from '../data/phases.js'
import { formatJP } from '../lib/date.js'
import { daysLeft } from '../lib/tasks.js'

export default function ExamScreen({ today }) {
  const { state, setState } = useStore()
  const left = daysLeft(today)
  const checked = CHECKLIST.filter((c) => state.checklist[c.id]).length

  const toggle = (id, v) =>
    setState((s) => ({
      ...s,
      checklist: { ...s.checklist, [id]: v },
      ...(id === 'watch' ? { watchBought: v || s.watchBought } : {}),
    }))

  return (
    <div className="stack">
      <Card>
        <div className="row between" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="label">本番</div>
            <div style={{ fontSize: 17, fontWeight: 800, marginTop: 4, letterSpacing: '-0.01em' }}>
              {formatJP(EXAM_DATE)}
            </div>
            <div className="tiny muted" style={{ marginTop: 3 }}>
              リーディング開始 {READING_START} 想定
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="num lg mint">
              {left}
              <span className="unit">日前</span>
            </div>
          </div>
        </div>
      </Card>

      <SectionTitle>時間配分</SectionTitle>
      <Card>
        <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
          {TIME_PLAN.map((p, i) => (
            <div key={p.id} style={{ flex: p.minutes, minWidth: 0 }}>
              <div
                style={{
                  height: 10,
                  borderRadius: 99,
                  background: i % 2 === 0 ? 'var(--mint)' : 'var(--mint-deep)',
                }}
              />
              <div className="tiny" style={{ marginTop: 5, fontWeight: 700, fontSize: 10 }}>
                {p.label}
              </div>
            </div>
          ))}
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>パート</th>
              <th className="r">問数</th>
              <th className="r">使う時間</th>
              <th className="r">終了時刻</th>
            </tr>
          </thead>
          <tbody>
            {TIME_PLAN.map((p) => (
              <tr key={p.id}>
                <td>
                  <div style={{ fontWeight: 700 }}>{p.label}</div>
                  <div className="tiny muted">{p.name}</div>
                </td>
                <td className="r mono muted">{p.questions}</td>
                <td className="r mono">{p.minutes}分</td>
                <td className="r num mono" style={{ fontSize: 15 }}>
                  {p.end}
                </td>
              </tr>
            ))}
            <tr>
              <td style={{ fontWeight: 800 }}>合計</td>
              <td className="r mono muted">100</td>
              <td className="r num mono" style={{ fontSize: 15 }}>
                {TOTAL_MINUTES}分
              </td>
              <td className="r mono muted">15:00</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <SectionTitle>持ち物</SectionTitle>
      <Card>
        <div className="row between" style={{ marginBottom: 12 }}>
          <span className="tiny muted">
            {checked}/{CHECKLIST.length} 準備済み
          </span>
          <button
            className="tiny mint"
            style={{ fontWeight: 700 }}
            onClick={() => setState((s) => ({ ...s, checklist: {} }))}
          >
            すべて外す
          </button>
        </div>
        <div className="bar" style={{ marginBottom: 16 }}>
          <i style={{ width: `${(checked / CHECKLIST.length) * 100}%` }} />
        </div>
        <div className="stack" style={{ gap: 14 }}>
          {CHECKLIST.map((c) => (
            <CheckBox
              key={c.id}
              checked={!!state.checklist[c.id]}
              onChange={(v) => toggle(c.id, v)}
              label={c.label}
              critical={c.critical}
            />
          ))}
        </div>
      </Card>

      <SectionTitle>当日の心得</SectionTitle>
      <div className="stack">
        {TIPS.map((t) => (
          <Card key={t.id} tone={t.critical ? 'warn' : 'flat'}>
            <div className="row" style={{ gap: 6, marginBottom: 4 }}>
              {t.critical && <span className="chip warn">最優先</span>}
              <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: '-0.01em' }}>{t.title}</span>
            </div>
            <div className="small" style={{ color: 'var(--ink-2)' }}>
              {t.body}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
