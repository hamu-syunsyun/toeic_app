import { useRef, useState } from 'react'
import { Card } from '../components/Card.jsx'
import { useStore } from '../lib/store.jsx'
import { exportJSON, parseImported, clearState } from '../lib/storage.js'

export default function SettingsSheet({ onClose }) {
  const { state, setState } = useStore()
  const fileRef = useRef(null)
  const [message, setMessage] = useState('')

  const doExport = () => {
    const blob = new Blob([exportJSON(state)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `toeic-app-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage('書き出しました')
  }

  const doImport = async (file) => {
    try {
      const text = await file.text()
      setState((s) => ({ ...s, ...parseImported(text) }))
      setMessage('読み込みました')
    } catch (e) {
      setMessage(`読み込めませんでした: ${e.message}`)
    }
  }

  const doReset = async () => {
    if (!confirm('すべての記録を消します。よろしいですか？')) return
    await clearState()
    location.reload()
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(23,24,26,0.35)',
        zIndex: 60,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 'min(520px, 100%)',
          background: '#fff',
          borderRadius: '20px 20px 0 0',
          padding: '18px 16px calc(24px + env(safe-area-inset-bottom))',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="row between" style={{ marginBottom: 14 }}>
          <span style={{ fontSize: 16, fontWeight: 800 }}>設定</span>
          <button className="btn outline" onClick={onClose}>
            閉じる
          </button>
        </div>

        <div className="stack">
          <Card tone="flat">
            <div className="card-title" style={{ marginBottom: 10 }}>
              データ
            </div>
            <div className="stack">
              <button className="btn outline block" onClick={doExport}>
                JSON で書き出す
              </button>
              <button className="btn outline block" onClick={() => fileRef.current?.click()}>
                JSON から読み込む
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) doImport(f)
                  e.target.value = ''
                }}
              />
              <button className="btn danger block" onClick={doReset}>
                すべての記録を消す
              </button>
            </div>
            {message && (
              <div className="tiny muted" style={{ marginTop: 10 }}>
                {message}
              </div>
            )}
          </Card>

          <Card tone="flat">
            <div className="row between">
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>腕時計を買った</div>
                <div className="tiny muted">ホームの警告が消えます</div>
              </div>
              <button
                className={`btn ${state.watchBought ? 'primary' : 'outline'}`}
                onClick={() => setState((s) => ({ ...s, watchBought: !s.watchBought }))}
              >
                {state.watchBought ? '購入済み' : 'まだ'}
              </button>
            </div>
          </Card>

          <div className="tiny muted" style={{ textAlign: 'center' }}>
            記録は端末内（IndexedDB）に保存されます
          </div>
        </div>
      </div>
    </div>
  )
}
