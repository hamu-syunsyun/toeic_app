// マイルストーン。critical は本番の成否を左右する最優先項目。
export const MILESTONES = [
  {
    id: 'watch',
    date: '2026-08-23',
    title: '腕時計を買う',
    detail: 'アナログ・秒針つき。デジタル不可の会場もある',
    critical: true,
  },
  { id: 'kin2', date: '2026-08-31', title: '金フレ 700点台 2周' },
  { id: 'kin3', date: '2026-09-06', title: '金フレ 700点台 3周完了' },
  { id: 'mock1', date: '2026-09-13', title: 'フル模試 ①' },
  { id: 'mock2', date: '2026-09-20', title: 'フル模試 ②' },
  { id: 'prep', date: '2026-09-26', title: '持ち物確認・早寝' },
  { id: 'exam', date: '2026-09-27', title: '本番', critical: true },
]
