export function Card({ tone = '', title, right, children, className = '', ...rest }) {
  return (
    <div className={`card ${tone} ${className}`.trim()} {...rest}>
      {(title || right) && (
        <div className="row between" style={{ marginBottom: 12 }}>
          {title && <div className="card-title">{title}</div>}
          {right}
        </div>
      )}
      {children}
    </div>
  )
}

export function SectionTitle({ children }) {
  return <div className="section-title">{children}</div>
}

export function Divider() {
  return <div className="divider" />
}

export function Empty({ children }) {
  return <div className="empty">{children}</div>
}
