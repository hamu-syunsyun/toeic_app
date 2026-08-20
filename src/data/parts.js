// パート定義。initial は 2026-07-12（第432回）の実測正答率。
// スコア推定式の検証に使っている値なので変更しない。
export const PARTS = [
  { id: 'p1', label: 'Part 1', name: '写真描写', section: 'L', questions: 6, initial: 83, target: 85 },
  { id: 'p2', label: 'Part 2', name: '応答', section: 'L', questions: 25, initial: 72, target: 78 },
  { id: 'p3', label: 'Part 3', name: '会話', section: 'L', questions: 39, initial: 59, target: 70 },
  { id: 'p4', label: 'Part 4', name: '説明文', section: 'L', questions: 30, initial: 47, target: 60 },
  { id: 'p5', label: 'Part 5', name: '短文穴埋め', section: 'R', questions: 30, initial: 77, target: 82 },
  { id: 'p6', label: 'Part 6', name: '長文穴埋め', section: 'R', questions: 16, initial: 44, target: 62 },
  { id: 'p7a', label: 'Part 7A', name: '1つの文書', section: 'R', questions: 29, initial: 76, target: 80 },
  { id: 'p7b', label: 'Part 7B', name: '複数の文書', section: 'R', questions: 25, initial: 36, target: 70 },
]

export const LISTENING_PARTS = PARTS.filter((p) => p.section === 'L')
export const READING_PARTS = PARTS.filter((p) => p.section === 'R')

// 時間切れの影響を強く受けたパート（実力値ではない）
export const TIME_AFFECTED = ['p7a', 'p7b']

export const initialRates = () =>
  Object.fromEntries(PARTS.map((p) => [p.id, p.initial]))

export const targetRates = () =>
  Object.fromEntries(PARTS.map((p) => [p.id, p.target]))
