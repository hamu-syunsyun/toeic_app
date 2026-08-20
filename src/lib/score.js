import { PARTS, LISTENING_PARTS, READING_PARTS } from '../data/parts.js'

// SPEC.md 検証済みの推定式。勝手に変えないこと。
//   セクション正答率 = Σ(パート正答率 × パート問数) / セクション総問数
//   セクションスコア = clamp(round((正答率 × 4.95 - 15) / 5) × 5, 5, 495)

export const sectionRate = (parts, rates) => {
  const total = parts.reduce((s, p) => s + p.questions, 0)
  const correct = parts.reduce((s, p) => s + (Number(rates[p.id]) || 0) * p.questions, 0)
  return correct / total
}

export const rateToScore = (rate) => {
  const raw = Math.round((rate * 4.95 - 15) / 5) * 5
  return Math.min(495, Math.max(5, raw))
}

/** rates: { p1: 83, p2: 72, ... }（パーセント） */
export const estimate = (rates) => {
  const lRate = sectionRate(LISTENING_PARTS, rates)
  const rRate = sectionRate(READING_PARTS, rates)
  const listening = rateToScore(lRate)
  const reading = rateToScore(rRate)
  return {
    listening,
    reading,
    total: listening + reading,
    listeningRate: lRate,
    readingRate: rRate,
  }
}

/** 1パートだけ動かしたときの合計スコアの伸び幅 */
export const impactOf = (partId, rates, to) => {
  const base = estimate(rates).total
  const next = estimate({ ...rates, [partId]: to }).total
  return next - base
}

/** 各パートを +10pt したときの伸びを降順で返す（費用対効果の順位） */
export const leverage = (rates) =>
  PARTS.map((p) => {
    const to = Math.min(100, (Number(rates[p.id]) || 0) + 10)
    return { part: p, gain: impactOf(p.id, rates, to) }
  }).sort((a, b) => b.gain - a.gain)
