import { useState } from 'react'
import { Card, SectionTitle, Empty } from '../components/Card.jsx'
import { PartBars } from '../components/Bar.jsx'
import { ScoreBars } from '../components/Chart.jsx'
import { useStore } from '../lib/store.jsx'
import { PARTS, initialRates, targetRates, TIME_AFFECTED } from '../data/parts.js'
import { estimate, leverage } from '../lib/score.js'
import { GOAL_SCORE } from '../data/phases.js'
import { formatShort } from '../lib/date.js'

export default function AnalysisPanel() {
  const { state, setState } = useStore()
  const rates = state.sim
  const sim = estimate(rates)
  const latest = state.exams[state.exams.length - 1]
  const base = estimate(latest.rates)
  const [showAdd, setShowAdd] = useState(false)

  const setRate = (id, v) =>
    setState((s) => ({ ...s, sim: { ...s.sim, [id]: Math.min(100, Math.max(0, v)) } }))

  const applyPreset = (fn) => setState((s) => ({ ...s, sim: fn() }))

  const top = leverage(rates).slice(0, 3)

  const history = [
    ...state.exams.map((e) => {
      const est = estimate(e.rates)
      const total = e.official ? e.official.listening + e.official.reading : est.total
      return { id: e.id, label: e.label, total, tone: 'var(--gray-2)' }
    }),
    { id: 'sim', label: '想定', total: sim.total, tone: 'var(--mint)' },
    { id: 'goal', label: '目標', total: GOAL_SCORE, tone: 'var(--ink)' },
  ]

  return (
    <div className="stack">
      <Card tone="accent">
        <div className="label">シミュレーション結果</div>
        <div className="row between" style={{ alignItems: 'flex-end', marginTop: 6 }}>
          <div className="num" style={{ fontSize: 62, color: 'var(--mint-deep)' }}>
            {sim.total}
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="small" style={{ fontWeight: 700, color: 'var(--mint-deep)' }}>
              L {sim.listening} / R {sim.reading}
            </div>
            <div className="tiny" style={{ marginTop: 4, color: 'var(--mint-deep)' }}>
              前回 {base.total} から {sim.total - base.total >= 0 ? '+' : ''}
              {sim.total - base.total}
            </div>
          </div>
        </div>
        <div className="bar" style={{ marginTop: 14, background: '#fff' }}>
          <i style={{ width: `${Math.min(100, (sim.total / 990) * 100)}%`, background: 'var(--mint-deep)' }} />
        </div>
        <div className="row between" style={{ marginTop: 6 }}>
          <span className="tiny" style={{ color: 'var(--mint-deep)' }}>0</span>
          <span className="tiny" style={{ fontWeight: 700, color: 'var(--mint-deep)' }}>
            {sim.total >= GOAL_SCORE ? `目標 ${GOAL_SCORE} を超えた` : `目標まで あと ${GOAL_SCORE - sim.total}点`}
          </span>
          <span className="tiny" style={{ color: 'var(--mint-deep)' }}>990</span>
        </div>
      </Card>

      <div className="row" style={{ gap: 8 }}>
        <button className="btn outline grow" onClick={() => applyPreset(initialRates)}>
          前回の実績
        </button>
        <button className="btn outline grow" onClick={() => applyPreset(targetRates)}>
          目標値
        </button>
        <button
          className="btn outline grow"
          onClick={() => applyPreset(() => ({ ...initialRates(), p7b: 70 }))}
        >
          7B だけ 70%
        </button>
      </div>

      <SectionTitle>パート別に動かす</SectionTitle>
      <Card>
        <div className="stack" style={{ gap: 16 }}>
          {PARTS.map((p) => {
            const v = Number(rates[p.id]) || 0
            const diff = v - p.initial
            return (
              <div key={p.id}>
                <div className="row between" style={{ marginBottom: 2 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{p.label}</span>
                    <span className="tiny muted">
                      {p.name} ・ {p.questions}問
                    </span>
                  </div>
                  <div className="row" style={{ gap: 6 }}>
                    {diff !== 0 && (
                      <span className={`tiny mono ${diff > 0 ? 'mint' : 'warn-text'}`} style={{ fontWeight: 700 }}>
                        {diff > 0 ? '+' : ''}
                        {diff}
                      </span>
                    )}
                    <span className="num" style={{ fontSize: 17 }}>
                      {v}
                      <span className="unit">%</span>
                    </span>
                  </div>
                </div>
                <input
                  className="slider"
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={v}
                  onChange={(e) => setRate(p.id, Number(e.target.value))}
                />
              </div>
            )
          })}
        </div>
      </Card>

      <SectionTitle>いちばん伸びるパート</SectionTitle>
      <Card>
        <div className="tiny muted" style={{ marginBottom: 10 }}>
          いまの想定から +10ポイント上げたときの合計スコアの伸び
        </div>
        <div className="list">
          {top.map(({ part, gain }, i) => (
            <div className="list-item" key={part.id}>
              <span className="num" style={{ fontSize: 15, width: 18, color: 'var(--gray-2)' }}>
                {i + 1}
              </span>
              <div className="grow">
                <div style={{ fontSize: 14, fontWeight: 700 }}>
                  {part.label} <span className="tiny muted">{part.name}</span>
                </div>
                <div className="tiny muted">{part.questions}問</div>
              </div>
              <span className="num mint" style={{ fontSize: 18 }}>
                +{gain}
                <span className="unit">点</span>
              </span>
            </div>
          ))}
        </div>
      </Card>

      <SectionTitle>前回（{latest.label}）の正答率</SectionTitle>
      <Card>
        <PartBars rates={latest.rates} compare={rates} highlight={TIME_AFFECTED} />
        <div className="divider" />
        <div className="small" style={{ color: 'var(--ink-2)' }}>
          Part 7A・7B は腕時計を忘れて時間切れになったときの数字。実力値ではないので、
          シミュレーターではここを大きく動かしてよい。
        </div>
      </Card>

      <SectionTitle>受験履歴</SectionTitle>
      <Card>
        <ScoreBars items={history} />
        <div className="divider" />
        <table className="table">
          <thead>
            <tr>
              <th>回</th>
              <th className="r">L</th>
              <th className="r">R</th>
              <th className="r">合計</th>
            </tr>
          </thead>
          <tbody>
            {state.exams.map((e) => {
              const est = estimate(e.rates)
              const l = e.official?.listening ?? est.listening
              const r = e.official?.reading ?? est.reading
              return (
                <tr key={e.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{e.label}</div>
                    <div className="tiny muted">{formatShort(e.date)}</div>
                  </td>
                  <td className="r mono">{l}</td>
                  <td className="r mono">{r}</td>
                  <td className="r num" style={{ fontSize: 16 }}>
                    {l + r}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <button className="btn outline block" style={{ marginTop: 14 }} onClick={() => setShowAdd((v) => !v)}>
          {showAdd ? '閉じる' : '模試・受験結果を追加'}
        </button>
        {showAdd && <AddExam onDone={() => setShowAdd(false)} />}
      </Card>
    </div>
  )
}

function AddExam({ onDone }) {
  const { state, setState } = useStore()
  const [label, setLabel] = useState('')
  const [rates, setRates] = useState(() => ({ ...state.sim }))
  const est = estimate(rates)

  const save = () => {
    const exam = {
      id: `${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      label: label.trim() || '模試',
      rates,
    }
    setState((s) => ({ ...s, exams: [...s.exams, exam] }))
    onDone()
  }

  return (
    <div className="stack" style={{ marginTop: 14 }}>
      <input
        className="field"
        placeholder="名前（例: フル模試①）"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />
      <div className="stack" style={{ gap: 10 }}>
        {PARTS.map((p) => (
          <div key={p.id} className="row" style={{ gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, width: 58, flex: 'none' }}>{p.label}</span>
            <input
              className="slider grow"
              type="range"
              min="0"
              max="100"
              value={rates[p.id]}
              onChange={(e) => setRates((r) => ({ ...r, [p.id]: Number(e.target.value) }))}
            />
            <span className="num mono" style={{ fontSize: 14, width: 38, textAlign: 'right' }}>
              {rates[p.id]}%
            </span>
          </div>
        ))}
      </div>
      <div className="card flat" style={{ padding: 12, textAlign: 'center' }}>
        <span className="label">推定 </span>
        <span className="num md">{est.total}</span>
        <span className="tiny muted" style={{ marginLeft: 8 }}>
          L {est.listening} / R {est.reading}
        </span>
      </div>
      <button className="btn primary block" onClick={save}>
        追加する
      </button>
    </div>
  )
}
