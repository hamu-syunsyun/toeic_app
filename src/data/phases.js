// 学習フェーズと日次メニュー。SPEC.md「3. 学習計画」の通り。
export const EXAM_DATE = '2026-09-27'
export const START_DATE = '2026-08-19'
export const GOAL_SCORE = 700

export const PHASES = [
  {
    id: 1,
    name: '基礎固め',
    from: '2026-08-19',
    to: '2026-08-31',
    focus: '金フレ700点台、音読の型づくり',
    weekday: [
      {
        id: 'p1-wd-kinfure',
        title: '金フレ 700点台 60語',
        minutes: 15,
        kind: 'words',
        goal: 60,
        steps: [
          '赤シートで日本語→英語の順に確認する',
          '3秒で出てこない語は印をつけて次へ',
          '印のついた語だけをもう1周する',
        ],
      },
      {
        id: 'p1-wd-shadow',
        title: 'Part 3/4 シャドーイング 1セット',
        minutes: 10,
        kind: 'check',
        steps: [
          'スクリプトを見ずに1回聞く',
          'スクリプトを見ながらオーバーラッピング 2回',
          'スクリプトを見ずにシャドーイング 3回',
        ],
      },
      {
        id: 'p1-wd-part5',
        title: 'Part 5 タイムアタック 10問',
        minutes: 5,
        kind: 'drill',
        steps: ['目標 3:30 以内', '演習タブのストップウォッチで計測する', '間違えた問題は品詞と根拠を書き出す'],
      },
    ],
    weekend: [
      {
        id: 'p1-we-kinfure',
        title: '金フレ 700点台 60語',
        minutes: 15,
        kind: 'words',
        goal: 60,
        steps: ['赤シートで日本語→英語', '3秒ルールで印をつける', '印のついた語を再確認'],
      },
      {
        id: 'p1-we-shadow',
        title: 'Part 3/4 シャドーイング 1セット',
        minutes: 10,
        kind: 'check',
        steps: ['聞く → オーバーラッピング → シャドーイング'],
      },
      {
        id: 'p1-we-part5',
        title: 'Part 5 タイムアタック 10問',
        minutes: 5,
        kind: 'drill',
        steps: ['目標 3:30 以内'],
      },
      {
        id: 'p1-we-part7a',
        title: 'Part 7A 通し 25分',
        minutes: 25,
        kind: 'check',
        steps: [
          'タイマーを25分にセットしてから始める',
          '設問を先に読んでから本文に入る',
          '時間が来たら途中でも止める',
        ],
      },
    ],
  },
  {
    id: 2,
    name: '演習期',
    from: '2026-09-01',
    to: '2026-09-13',
    focus: 'Part 6・7 を時間内に解く',
    weekday: [
      {
        id: 'p2-wd-shadow',
        title: 'Part 3/4 シャドーイング 1セット',
        minutes: 10,
        kind: 'check',
        steps: ['聞く → オーバーラッピング → シャドーイング'],
      },
      {
        id: 'p2-wd-part5',
        title: 'Part 5 タイムアタック 10問',
        minutes: 5,
        kind: 'drill',
        steps: ['目標 3:30 以内'],
      },
      {
        id: 'p2-wd-part6',
        title: 'Part 6 1セット',
        minutes: 8,
        kind: 'check',
        steps: ['1セット8分で解く', '文挿入問題は前後のつながりを日本語で説明できるまで確認'],
      },
      {
        id: 'p2-wd-kinfure',
        title: '金フレ 復習 30語',
        minutes: 7,
        kind: 'words',
        goal: 30,
        steps: ['印のついた語だけを回す'],
      },
    ],
    weekend: [
      {
        id: 'p2-we-part7',
        title: 'Part 7 通し 55分（7A=25分 / 7B=30分）',
        minutes: 55,
        kind: 'check',
        steps: [
          '腕時計を机に置いてから始める',
          '7A を25分で切り上げる。終わらなくても7Bへ',
          '7B は30分。1文書目→設問→2文書目の順',
        ],
      },
      {
        id: 'p2-we-review',
        title: '間違い直し',
        minutes: 25,
        kind: 'check',
        steps: ['「読めなかった」のか「時間がなかった」のかを分けて記録する', '知らない語だけ単語帳に追加'],
      },
      {
        id: 'p2-we-shadow',
        title: 'Part 3/4 シャドーイング',
        minutes: 15,
        kind: 'check',
        steps: ['2セット'],
      },
    ],
  },
  {
    id: 3,
    name: '仕上げ',
    from: '2026-09-14',
    to: '2026-09-26',
    focus: '本番形式、時間配分の固定',
    weekday: [
      {
        id: 'p3-wd-shadow',
        title: 'Part 3/4 シャドーイング 1セット',
        minutes: 10,
        kind: 'check',
        steps: ['聞く → オーバーラッピング → シャドーイング'],
      },
      {
        id: 'p3-wd-part5',
        title: 'Part 5 タイムアタック 30問',
        minutes: 10,
        kind: 'drill',
        steps: ['本番と同じ30問を10分', '1問20秒を超えたら飛ばす'],
      },
      {
        id: 'p3-wd-part6',
        title: 'Part 6 2セット',
        minutes: 8,
        kind: 'check',
        steps: ['2セットで8分。本番の配分そのまま'],
      },
      {
        id: 'p3-wd-kinfure',
        title: '金フレ 総復習',
        minutes: 8,
        kind: 'words',
        goal: 100,
        steps: ['印のついた語を中心に高速で回す'],
      },
    ],
    weekend: [
      {
        id: 'p3-we-reading',
        title: 'リーディング 75分通し',
        minutes: 75,
        kind: 'sim',
        steps: [
          '演習タブの75分シミュレーターを起動する',
          'Part 5=10分 / Part 6=8分 / 7A=25分 / 7B=32分',
          '遅れたら次のパートで取り返さず、その場で切り上げる',
        ],
      },
      {
        id: 'p3-we-review',
        title: '間違い直し',
        minutes: 30,
        kind: 'check',
        steps: ['パート別に正答率を出して分析タブに入力する'],
      },
      {
        id: 'p3-we-shadow',
        title: 'Part 3/4 シャドーイング',
        minutes: 15,
        kind: 'check',
        steps: ['2セット'],
      },
    ],
  },
]

export const phaseForDate = (key) => {
  for (const p of PHASES) {
    if (key >= p.from && key <= p.to) return p
  }
  return key < PHASES[0].from ? null : PHASES[PHASES.length - 1]
}
