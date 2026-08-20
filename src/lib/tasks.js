import { PHASES, phaseForDate, EXAM_DATE, START_DATE } from '../data/phases.js'
import { isWeekend, diffDays } from './date.js'

/** その日のメニューを フェーズ × 平日/週末 から生成する */
export const tasksFor = (key) => {
  const phase = phaseForDate(key)
  if (!phase) return { phase: null, weekend: isWeekend(key), tasks: [] }
  const weekend = isWeekend(key)
  return { phase, weekend, tasks: weekend ? phase.weekend : phase.weekday }
}

export const totalMinutes = (tasks) => tasks.reduce((s, t) => s + t.minutes, 0)

/** 1日の達成率（0〜1）。金フレは語数の割合で部分評価する */
export const dayProgress = (key, log) => {
  const { tasks } = tasksFor(key)
  if (!tasks.length) return 0
  const done = new Set(log?.done || [])
  let score = 0
  for (const t of tasks) {
    if (done.has(t.id)) {
      score += 1
    } else if (t.kind === 'words' && log?.words?.[t.id]) {
      score += Math.min(1, log.words[t.id] / t.goal)
    }
  }
  return score / tasks.length
}

export const isDayComplete = (key, log) => dayProgress(key, log) >= 0.999

/** 学習した日か（1つでも進んでいれば記録に残す） */
export const isDayStudied = (key, log) => dayProgress(key, log) > 0

/** 今日を含めて何日連続で学習しているか */
export const streak = (logs, today) => {
  let n = 0
  let key = today
  // 今日がまだ未着手なら、昨日までの連続を数える
  if (!isDayStudied(key, logs[key])) {
    const { tasks } = tasksFor(key)
    if (tasks.length) key = shift(key, -1)
  }
  while (isDayStudied(key, logs[key])) {
    n += 1
    key = shift(key, -1)
  }
  return n
}

const shift = (key, n) => {
  const [y, m, d] = key.split('-').map(Number)
  const date = new Date(y, m - 1, d + n)
  const p = (v) => String(v).padStart(2, '0')
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`
}

/** 本番までの残り日数 */
export const daysLeft = (today) => Math.max(0, diffDays(today, EXAM_DATE))

/** 計画全体の進捗（0〜1） */
export const planProgress = (today) => {
  const span = diffDays(START_DATE, EXAM_DATE)
  const done = diffDays(START_DATE, today)
  return Math.min(1, Math.max(0, done / span))
}

/** フェーズ内の進捗（0〜1） */
export const phaseProgress = (today) => {
  const phase = phaseForDate(today)
  if (!phase) return { phase: null, ratio: 0, dayIndex: 0, dayCount: 0 }
  const dayCount = diffDays(phase.from, phase.to) + 1
  const dayIndex = Math.min(dayCount, Math.max(1, diffDays(phase.from, today) + 1))
  return { phase, ratio: dayIndex / dayCount, dayIndex, dayCount }
}

export { PHASES, EXAM_DATE, START_DATE }
