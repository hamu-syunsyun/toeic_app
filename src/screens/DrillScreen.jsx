import { useState } from 'react'
import { Segmented } from '../components/Segmented.jsx'
import Part5Drill from './Part5Drill.jsx'
import ReadingSim from './ReadingSim.jsx'

export default function DrillScreen({ today }) {
  const [mode, setMode] = useState('part5')
  return (
    <div className="stack">
      <Segmented
        value={mode}
        onChange={setMode}
        options={[
          { id: 'part5', label: 'Part 5 タイムアタック' },
          { id: 'sim', label: 'リーディング75分' },
        ]}
      />
      {mode === 'part5' ? <Part5Drill today={today} /> : <ReadingSim today={today} />}
    </div>
  )
}
