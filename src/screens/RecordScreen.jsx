import { useState } from 'react'
import { Segmented } from '../components/Segmented.jsx'
import LogPanel from './LogPanel.jsx'
import AnalysisPanel from './AnalysisPanel.jsx'

export default function RecordScreen({ today }) {
  const [mode, setMode] = useState('log')
  return (
    <div className="stack">
      <Segmented
        value={mode}
        onChange={setMode}
        options={[
          { id: 'log', label: '学習記録' },
          { id: 'analysis', label: 'スコア分析' },
        ]}
      />
      {mode === 'log' ? <LogPanel today={today} /> : <AnalysisPanel today={today} />}
    </div>
  )
}
