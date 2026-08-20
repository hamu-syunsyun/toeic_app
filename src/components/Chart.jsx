/** Part 5 タイムアタックの履歴グラフ。SVG を直接描く */
export function TimeChart({ data, goalSeconds, height = 120 }) {
  if (!data.length) return null
  const w = 320
  const h = height
  const padL = 8
  const padR = 8
  const padT = 10
  const padB = 18
  const values = data.map((d) => d.seconds)
  const max = Math.max(goalSeconds * 1.25, ...values)
  const min = 0
  const n = data.length
  const x = (i) => padL + (n === 1 ? (w - padL - padR) / 2 : ((w - padL - padR) * i) / (n - 1))
  const y = (v) => padT + (h - padT - padB) * (1 - (v - min) / (max - min))

  const line = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(d.seconds).toFixed(1)}`).join(' ')
  const area = `${line} L${x(n - 1).toFixed(1)},${(h - padB).toFixed(1)} L${x(0).toFixed(1)},${(h - padB).toFixed(1)} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} style={{ display: 'block', overflow: 'visible' }}>
      <line x1={padL} x2={w - padR} y1={h - padB} y2={h - padB} stroke="var(--line)" strokeWidth="1" />
      <line
        x1={padL}
        x2={w - padR}
        y1={y(goalSeconds)}
        y2={y(goalSeconds)}
        stroke="var(--warn)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <text x={w - padR} y={y(goalSeconds) - 5} textAnchor="end" fontSize="9" fill="var(--warn)" fontWeight="700">
        目標
      </text>
      <path d={area} fill="var(--mint-weak)" />
      <path d={line} fill="none" stroke="var(--mint)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d, i) => (
        <circle
          key={d.id}
          cx={x(i)}
          cy={y(d.seconds)}
          r="3.5"
          fill="#fff"
          stroke={d.seconds <= goalSeconds ? 'var(--mint)' : 'var(--warn)'}
          strokeWidth="2"
        />
      ))}
    </svg>
  )
}

/** 受験履歴のスコア推移（棒） */
export function ScoreBars({ items }) {
  if (!items.length) return null
  const max = Math.max(990, ...items.map((i) => i.total))
  return (
    <div className="row" style={{ alignItems: 'flex-end', gap: 10, height: 128 }}>
      {items.map((it) => (
        <div key={it.id} className="grow" style={{ textAlign: 'center' }}>
          <div className="num sm" style={{ fontSize: 15, marginBottom: 4 }}>
            {it.total}
          </div>
          <div
            style={{
              height: `${(it.total / max) * 82}px`,
              background: it.tone || 'var(--mint)',
              borderRadius: '6px 6px 0 0',
              minHeight: 4,
            }}
          />
          <div className="tiny muted" style={{ marginTop: 5 }}>
            {it.label}
          </div>
        </div>
      ))}
    </div>
  )
}
