import { useMemo } from 'react'
import { Card, SectionTitle } from '../components/Card.jsx'
import { Bar } from '../components/Bar.jsx'
import { Ring } from '../components/Ring.jsx'
import { useStore, useLog } from '../lib/store.jsx'
import { EXAM_DATE, GOAL_SCORE, phaseForDate } from '../data/phases.js'
import { MILESTONES } from '../data/milestones.js'
import { daysLeft, planProgress, phaseProgress, tasksFor, dayProgress, streak, totalMinutes } from '../lib/tasks.js'
import { estimate } from '../lib/score.js'
import { formatJP, formatShort, diffDays } from '../lib/date.js'

export default function HomeScreen({ today, go }) {
  const { state, setState } = useStore()
  const { log } = useLog(today)
  const left = daysLeft(today)
  const plan = planProgress(today)
  const { phase, dayIndex, dayCount, ratio } = phaseProgress(today)
  const { tasks, weekend } = tasksFor(today)
  const progress = dayProgress(today, log)
  const days = useMemo(() => streak(state.logs, today), [state.logs, today])
  const sim = estimate(state.sim)
  const latest = state.exams[state.exams.length - 1]
  const base = latest ? estimate(latest.rates) : null

  const upcoming = MILESTONES.filter((m) => m.date >= today).slice(0, 3)

  return (
    <div className="stack">
      {!state.watchBought && (
        <Card tone="warn">
          <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
            <div className="grow">
              <div className="row" style={{ gap: 6, marginBottom: 4 }}>
                <span className="chip warn">最優先</span>
                <span className="tiny muted">8/23 まで</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-0.01em' }}>
                腕時計をまだ買っていない
              </div>
              <div className="small" style={{ color: 'var(--ink-2)', marginTop: 4 }}>
                前回は時計がなくて Part 7 が塗り絵になった。単語より先にこれ。
                アナログ・秒針つきを買うこと。
              </div>
            </div>
          </div>
          <button
            className="btn danger block"
            style={{ marginTop: 12 }}
            onClick={() => setState((s) => ({ ...s, watchBought: true }))}
          >
            買った
          </button>
        </Card>
      )}

      <Card>
        <div className="row between" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="label">本番まで</div>
            <div className="num xl mint" style={{ marginTop: 6 }}>
              {left}
              <span className="unit" style={{ fontSize: 16 }}>
                日
              </span>
            </div>
            <div className="tiny muted" style={{ marginTop: 8 }}>
              {formatJP(EXAM_DATE)} ・ 第2回目
            </div>
          </div>
          <Ring value={plan} size={84}>
            <div>
              <div className="num" style={{ fontSize: 19 }}>
                {Math.round(plan * 100)}
                <span className="unit" style={{ fontSize: 10 }}>
                  %
                </span>
              </div>
              <div className="tiny muted" style={{ fontSize: 9, marginTop: 1 }}>
                計画消化
              </div>
            </div>
          </Ring>
        </div>

        {phase && (
          <>
            <div className="divider" />
            <div className="row between" style={{ marginBottom: 6 }}>
              <div className="row" style={{ gap: 6 }}>
                <span className="chip mint">フェーズ {phase.id}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{phase.name}</span>
              </div>
              <span className="tiny muted mono">
                {dayIndex}/{dayCount}日
              </span>
            </div>
            <Bar value={ratio} />
            <div className="tiny muted" style={{ marginTop: 6 }}>
              {phase.focus}
            </div>
          </>
        )}
      </Card>

      <SectionTitle>今日のメニュー</SectionTitle>
      <Card>
        <div className="row between">
          <div>
            <div className="row" style={{ gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>{formatJP(today)}</span>
              <span className="chip">{weekend ? '週末' : '平日'}</span>
            </div>
            <div className="tiny muted" style={{ marginTop: 4 }}>
              {tasks.length}件 ・ 合計 {totalMinutes(tasks)}分
            </div>
          </div>
          <Ring value={progress} size={64} stroke={7}>
            <div className="num" style={{ fontSize: 15 }}>
              {Math.round(progress * 100)}
              <span className="unit" style={{ fontSize: 9 }}>
                %
              </span>
            </div>
          </Ring>
        </div>
        <button className="btn primary block" style={{ marginTop: 14 }} onClick={() => go('study')}>
          {progress >= 0.999 ? '今日は完了。内容を見る' : '学習をはじめる'}
        </button>
      </Card>

      <div className="row" style={{ gap: 12, alignItems: 'stretch' }}>
        <Card className="grow">
          <div className="label">連続学習</div>
          <div className="num lg" style={{ marginTop: 8 }}>
            {days}
            <span className="unit">日</span>
          </div>
        </Card>
        <Card className="grow">
          <div className="label">Part 5 記録</div>
          <div className="num lg" style={{ marginTop: 8 }}>
            {state.part5.length}
            <span className="unit">回</span>
          </div>
        </Card>
      </div>

      <SectionTitle>スコアシミュレーター</SectionTitle>
      <Card tone="accent">
        <div className="row between" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="label">いまの想定スコア</div>
            <div className="num xl" style={{ marginTop: 6, color: 'var(--mint-deep)' }}>
              {sim.total}
            </div>
            <div className="tiny" style={{ marginTop: 8, color: 'var(--mint-deep)', fontWeight: 700 }}>
              L {sim.listening} / R {sim.reading}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="label">目標 {GOAL_SCORE}</div>
            <div
              className="num md"
              style={{ marginTop: 6, color: sim.total >= GOAL_SCORE ? 'var(--mint-deep)' : 'var(--gray)' }}
            >
              {sim.total >= GOAL_SCORE ? '達成' : `${GOAL_SCORE - sim.total}`}
              {sim.total < GOAL_SCORE && <span className="unit">点不足</span>}
            </div>
            {base && (
              <div className="tiny muted" style={{ marginTop: 8 }}>
                前回 {base.total} から {sim.total - base.total >= 0 ? '+' : ''}
                {sim.total - base.total}
              </div>
            )}
          </div>
        </div>
        <button className="btn outline block" style={{ marginTop: 14 }} onClick={() => go('record')}>
          パート別に動かしてみる
        </button>
      </Card>

      <SectionTitle>次の予定</SectionTitle>
      <Card>
        <div className="list">
          {upcoming.map((m) => {
            const d = diffDays(today, m.date)
            return (
              <div className="list-item" key={m.id}>
                <div
                  style={{
                    width: 44,
                    textAlign: 'center',
                    flex: 'none',
                  }}
                >
                  <div
                    className="num"
                    style={{ fontSize: 17, color: m.critical ? 'var(--warn)' : 'var(--ink)' }}
                  >
                    {d}
                  </div>
                  <div className="tiny muted" style={{ fontSize: 9 }}>
                    日後
                  </div>
                </div>
                <div className="grow">
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{m.title}</div>
                  <div className="tiny muted">
                    {formatShort(m.date)}
                    {m.detail ? ` ・ ${m.detail}` : ''}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
