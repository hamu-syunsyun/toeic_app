import { useEffect, useState } from 'react'
import { TabBar, TABS } from './components/TabBar.jsx'
import HomeScreen from './screens/HomeScreen.jsx'
import StudyScreen from './screens/StudyScreen.jsx'
import DrillScreen from './screens/DrillScreen.jsx'
import RecordScreen from './screens/RecordScreen.jsx'
import ExamScreen from './screens/ExamScreen.jsx'
import SettingsSheet from './screens/SettingsSheet.jsx'
import { StoreProvider, useStore } from './lib/store.jsx'
import { todayKey, formatJP } from './lib/date.js'
import { phaseForDate } from './data/phases.js'
import { daysLeft } from './lib/tasks.js'

const SCREENS = {
  home: HomeScreen,
  study: StudyScreen,
  drill: DrillScreen,
  record: RecordScreen,
  exam: ExamScreen,
}

const SUBTITLES = {
  home: (today) => `${formatJP(today)} ・ 本番まで ${daysLeft(today)}日`,
  study: (today) => {
    const p = phaseForDate(today)
    return p ? `フェーズ${p.id} ${p.name} ・ ${p.focus}` : '計画期間外'
  },
  drill: () => '時間内に解き切る練習',
  record: () => '積み上げと、伸びしろ',
  exam: () => '2026年9月27日',
}

function Shell() {
  const { ready } = useStore()
  const [tab, setTab] = useState('home')
  const [settings, setSettings] = useState(false)
  const [today, setToday] = useState(todayKey)

  // 日付をまたいだら表示を更新する
  useEffect(() => {
    const id = setInterval(() => setToday(todayKey()), 60000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])

  const Screen = SCREENS[tab]
  const title = TABS.find((t) => t.id === tab).label

  return (
    <div className="app">
      <header className="appbar">
        <div className="row between">
          <div>
            <h1>{title}</h1>
            <div className="sub">{SUBTITLES[tab](today)}</div>
          </div>
          <button
            onClick={() => setSettings(true)}
            aria-label="設定"
            style={{ color: 'var(--gray)', padding: 6 }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="10" cy="10" r="2.6" />
              <path d="M10 2.4v2M10 15.6v2M17.6 10h-2M4.4 10h-2M15.4 4.6l-1.4 1.4M6 14l-1.4 1.4M15.4 15.4 14 14M6 6 4.6 4.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main className="screen">
        {ready ? <Screen today={today} go={setTab} /> : <div className="empty">読み込み中…</div>}
      </main>

      <TabBar active={tab} onChange={setTab} />
      {settings && <SettingsSheet onClose={() => setSettings(false)} />}
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
