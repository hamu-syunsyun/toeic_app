export function CheckBox({ checked, onChange, label, sublabel, critical }) {
  return (
    <button
      type="button"
      className="row"
      style={{ width: '100%', textAlign: 'left', gap: 12, alignItems: 'flex-start' }}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <Box on={checked} />
      <span className="grow">
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: checked ? 'var(--gray)' : 'var(--ink)',
            textDecoration: checked ? 'line-through' : 'none',
          }}
        >
          {label}
        </span>
        {critical && !checked && (
          <span className="chip warn" style={{ marginLeft: 6 }}>
            最優先
          </span>
        )}
        {sublabel && (
          <span className="tiny muted" style={{ display: 'block' }}>
            {sublabel}
          </span>
        )}
      </span>
    </button>
  )
}

export function Box({ on }) {
  return (
    <span className="checkbox" data-on={on}>
      {on && (
        <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
          <path
            d="M1.5 5.2 4.6 8.3 11.3 1.6"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  )
}
