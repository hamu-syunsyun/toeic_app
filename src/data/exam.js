// 本番当日の情報。リーディング開始 13:45 想定。
export const READING_START = '13:45'

export const TIME_PLAN = [
  { id: 'p5', label: 'Part 5', name: '短文穴埋め', minutes: 10, end: '13:55', questions: 30 },
  { id: 'p6', label: 'Part 6', name: '長文穴埋め', minutes: 8, end: '14:03', questions: 16 },
  { id: 'p7a', label: 'Part 7A', name: '1つの文書', minutes: 25, end: '14:28', questions: 29 },
  { id: 'p7b', label: 'Part 7B', name: '複数の文書', minutes: 32, end: '15:00', questions: 25 },
]

export const TOTAL_MINUTES = TIME_PLAN.reduce((s, t) => s + t.minutes, 0)

export const CHECKLIST = [
  { id: 'watch', label: '腕時計（アナログ・秒針つき）', critical: true },
  { id: 'ticket', label: '受験票' },
  { id: 'photo', label: '証明写真（受験票に貼付済み）' },
  { id: 'id', label: '本人確認書類（学生証）' },
  { id: 'pencil', label: 'HB の鉛筆 3本以上' },
  { id: 'eraser', label: '消しゴム 2個' },
  { id: 'sharpener', label: '鉛筆削り' },
  { id: 'mask', label: 'マスク' },
  { id: 'money', label: '交通費・小銭' },
  { id: 'kinfure', label: '金フレ（直前の確認用）' },
  { id: 'drink', label: '飲み物' },
  { id: 'jacket', label: '羽織るもの（会場が寒い場合に備えて）' },
]

export const TIPS = [
  {
    id: 'watch',
    title: '机の上に腕時計を置く',
    body: '前回はこれを忘れて Part 7 が塗り絵になった。着席したら真っ先に置く。',
    critical: true,
  },
  {
    id: 'cut',
    title: '終了時刻が来たら途中でも切る',
    body: '各パートの終了時刻を見て、遅れていても次へ進む。取り返そうとすると全部崩れる。',
  },
  {
    id: 'mark',
    title: '迷ったら塗って印をつけて次へ',
    body: '空欄で残さない。1問に20秒以上かけない。',
  },
  {
    id: 'p7b',
    title: 'Part 7B は最後に32分残す',
    body: '複数文書は配点の塊。ここに時間を残せるかどうかが 700 の分かれ目。',
  },
  {
    id: 'listening',
    title: 'リスニング中に Part 3/4 の設問を先読み',
    body: 'ディレクションの間に設問へ目を通しておく。',
  },
  {
    id: 'sleep',
    title: '前日は早寝、当日は朝から英語を聞く',
    body: '会場に着くまでにシャドーイングを1セット。耳を起こしてから入る。',
  },
]
