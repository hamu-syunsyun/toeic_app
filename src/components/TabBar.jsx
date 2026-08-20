const ICONS = {
  home: (
    <path d="M3 9.6 10 4l7 5.6V16a1 1 0 0 1-1 1h-3.4v-4.2H7.4V17H4a1 1 0 0 1-1-1V9.6Z" />
  ),
  study: (
    <path d="M3.2 4.6A9.7 9.7 0 0 1 10 6.2a9.7 9.7 0 0 1 6.8-1.6v9.6A9.7 9.7 0 0 0 10 15.8a9.7 9.7 0 0 0-6.8-1.6V4.6ZM10 6.2v9.6" />
  ),
  drill: (
    <>
      <circle cx="10" cy="11" r="6.2" />
      <path d="M10 11V7.6M8 2.4h4" />
    </>
  ),
  record: (
    <>
      <rect x="3.2" y="4.4" width="13.6" height="12.4" rx="2.2" />
      <path d="M3.2 8.2h13.6M6.8 2.8v3M13.2 2.8v3" />
    </>
  ),
  exam: (
    <>
      <path d="M5 2.8h10v14.4l-5-2.8-5 2.8V2.8Z" />
    </>
  ),
}

export const TABS = [
  { id: 'home', label: 'ホーム', icon: 'home' },
  { id: 'study', label: '学習', icon: 'study' },
  { id: 'drill', label: '演習', icon: 'drill' },
  { id: 'record', label: '記録', icon: 'record' },
  { id: 'exam', label: '本番', icon: 'exam' },
]

export function TabBar({ active, onChange }) {
  return (
    <nav className="tabbar" role="tablist">
      {TABS.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          onClick={() => onChange(t.id)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {ICONS[t.icon]}
          </svg>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
