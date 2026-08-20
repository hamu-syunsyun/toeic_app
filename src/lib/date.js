// 日付ユーティリティ。キーは 'YYYY-MM-DD'、タイムゾーンは端末ローカル（JST）前提。

const pad = (n) => String(n).padStart(2, '0')

export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const fromKey = (key) => {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const todayKey = () => toKey(new Date())

export const addDays = (key, n) => {
  const d = fromKey(key)
  d.setDate(d.getDate() + n)
  return toKey(d)
}

/** from から to までの日数（to - from）。同日なら 0 */
export const diffDays = (from, to) =>
  Math.round((fromKey(to) - fromKey(from)) / 86400000)

export const isWeekend = (key) => {
  const w = fromKey(key).getDay()
  return w === 0 || w === 6
}

const WEEK_LABELS = ['日', '月', '火', '水', '木', '金', '土']

export const weekLabel = (key) => WEEK_LABELS[fromKey(key).getDay()]

export const formatJP = (key) => {
  const d = fromKey(key)
  return `${d.getMonth() + 1}月${d.getDate()}日(${WEEK_LABELS[d.getDay()]})`
}

export const formatShort = (key) => {
  const d = fromKey(key)
  return `${d.getMonth() + 1}/${d.getDate()}`
}

/** 月カレンダー用。日曜始まりの 6 週ぶんのマス（空きは null） */
export const monthGrid = (year, month) => {
  const first = new Date(year, month, 1)
  const lead = first.getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < lead; i++) cells.push(null)
  for (let d = 1; d <= days; d++) cells.push(toKey(new Date(year, month, d)))
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

/** 'HH:MM' に分を足す */
export const addMinutesToClock = (clock, minutes) => {
  const [h, m] = clock.split(':').map(Number)
  const total = h * 60 + m + minutes
  return `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`
}

/** 秒 -> 'M:SS' */
export const mmss = (totalSeconds) => {
  const s = Math.max(0, Math.floor(totalSeconds))
  return `${Math.floor(s / 60)}:${pad(s % 60)}`
}

/** 秒 -> 'MM:SS'（ゼロ埋め） */
export const mmssPad = (totalSeconds) => {
  const s = Math.max(0, Math.floor(totalSeconds))
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`
}
