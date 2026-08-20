import { PARTS } from '../data/parts.js'

/** 汎用の横バー */
export function Bar({ value, tone = '' }) {
  return (
    <div className="bar">
      <i className={tone} style={{ width: `${Math.min(100, Math.max(0, value * 100))}%` }} />
    </div>
  )
}

/** パート別正答率の一覧（abceed 風の素朴な横棒） */
export function PartBars({ rates, compare, highlight = [] }) {
  return (
    <div className="stack" style={{ gap: 11 }}>
      {PARTS.map((p) => {
        const v = Number(rates[p.id]) || 0
        const c = compare ? Number(compare[p.id]) || 0 : null
        const hot = highlight.includes(p.id)
        return (
          <div key={p.id}>
            <div className="row between" style={{ marginBottom: 4 }}>
              <div className="row" style={{ gap: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700 }}>{p.label}</span>
                <span className="tiny muted">{p.name}</span>
                {hot && <span className="chip warn tiny">時間切れ</span>}
              </div>
              <div className="row" style={{ gap: 6 }}>
                <span className="num sm" style={{ fontSize: 15 }}>
                  {v}
                  <span className="unit">%</span>
                </span>
                {c !== null && c !== v && (
                  <span className={`tiny mono ${c > v ? 'mint' : 'muted'}`} style={{ fontWeight: 700 }}>
                    → {c}%
                  </span>
                )}
              </div>
            </div>
            <div className="bar thin">
              <i className={hot ? 'warn' : ''} style={{ width: `${v}%` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
