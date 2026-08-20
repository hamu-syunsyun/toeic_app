import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Service Worker（本番ビルドのみ）
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
      const reg = await navigator.serviceWorker.ready
      // 初回訪問では SW が制御を持つ前にアセットが読み込まれているので、
      // 実際に使っている URL を渡してキャッシュさせる
      const urls = [
        ...document.querySelectorAll('script[src], link[rel="stylesheet"]'),
      ].map((el) => el.src || el.href)
      reg.active?.postMessage({ type: 'cache-assets', urls })
    } catch {
      /* 登録に失敗してもアプリ自体は動く */
    }
  })
}
