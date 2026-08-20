import { useEffect, useRef, useState } from 'react'

/** requestAnimationFrame ベースの経過秒。running が false の間は止まる */
export function useElapsed(running, startedAt) {
  const [now, setNow] = useState(() => Date.now())
  const raf = useRef(null)

  useEffect(() => {
    if (!running) return undefined
    const tick = () => {
      setNow(Date.now())
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [running])

  return startedAt ? (now - startedAt) / 1000 : 0
}
