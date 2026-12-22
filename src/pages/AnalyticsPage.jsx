import { useState } from 'react'
import { BarChart3, CalendarDays, Target, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import { useAuth } from '../context/useAuth.js'
import { getDashboardMetrics, getRecentScoreTrend } from '../lib/analytics.js'
import { loadGameResults, loadGameStarts } from '../lib/gameProgress.js'

function readAnalyticsData(userId) {
  try {
    return {
      results: loadGameResults(userId || null),
      starts: loadGameStarts(userId || null),
      error: '',
    }
  } catch (error) {
    console.error('Unable to load analytics from saved progress.', error)
    return {
      results: [],
      starts: [],
      error: 'Analytics could not be loaded from saved progress in this browser.',
    }
  }
}

function AnalyticsPage() {
  const { user } = useAuth()
  const [analyticsData] = useState(() => readAnalyticsData(user?.id))
  const { results, starts } = analyticsData

  const metrics = getDashboardMetrics(results, starts)
  const trend = getRecentScoreTrend(results)
  const statCards = [
    { icon: BarChart3, label: 'Games played', value: metrics.totalGamesPlayed },
    { icon: Trophy, label: 'Points earned', value: metrics.totalPoints },
    { icon: Target, label: 'Average score', value: `${metrics.averageScore}%` },
    { icon: CalendarDays, label: 'Challenges complete', value: metrics.completedChallenges },
  ]

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">Your actual practice data</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">Learning analytics</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            These numbers come from completed challenges saved to {user ? 'your local demo account' : 'this browser as a guest'}. They are not shared across devices.
          </p>
        </div>

        {analyticsData.error && (
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
            {analyticsData.error}
          </p>
        )}

        <section aria-label="Analytics summary" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map(({ icon: Icon, label, value }) => (
            <article className="rounded-2xl border border-slate-200 bg-white p-5" key={label}>
              <span className="flex size-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Icon aria-hidden="true" size={17} />
              </span>
              <p className="mt-4 text-xs font-semibold text-slate-500">{label}</p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight">{value}</p>
            </article>
          ))}
        </section>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-violet-600">Highest score per game</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight">Game-wise performance</h2>
              </div>
              <span className="text-xs text-slate-400">{metrics.totalGamesStarted} attempts started</span>
            </div>
            <div className="mt-6 space-y-5">
              {metrics.gamePerformance.map((game) => (
                <div key={game.gameId}>
                  <div className="mb-2 flex justify-between gap-4 text-sm">
                    <span className="font-bold text-slate-800">{game.gameTitle}</span>
                    <span className="text-slate-500">{game.attempts ? `${game.bestScore}% · ${game.attempts} ${game.attempts === 1 ? 'play' : 'plays'}` : 'No completed plays'}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-violet-500 transition-all" style={{ width: `${game.bestScore}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-violet-600">From your saved rounds</p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight">Recent score trend</h2>
            </div>
            {trend.length ? (
              <div className="mt-6 space-y-3">
                {trend.map((item, index) => (
                  <div className="grid grid-cols-[25px_1fr_42px] items-center gap-3" key={`${item.completedAt}-${index}`}>
                    <span className="text-xs font-bold text-slate-400">{index + 1}</span>
                    <div>
                      <p className="mb-1 truncate text-xs font-semibold text-slate-600">{item.gameTitle} · {new Date(item.completedAt).toLocaleDateString()}</p>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${item.score}%` }} />
                      </div>
                    </div>
                    <span className="text-right text-xs font-extrabold tabular-nums text-slate-700">{item.score}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-slate-50 p-5 text-center">
                <p className="text-sm font-bold text-slate-800">No trend yet</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">Complete a challenge to create your first data point.</p>
              </div>
            )}
          </section>
        </div>

        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Achievements earned</h2>
              <p className="mt-1 text-xs text-slate-500">Awards unlock from your recorded challenge results.</p>
            </div>
            <span className="text-xs font-bold text-violet-700">{metrics.achievements.filter((item) => item.earned).length} earned</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {metrics.achievements.filter((item) => item.earned).length ? (
              metrics.achievements.filter((item) => item.earned).map((item) => (
                <span className="rounded-full bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800" key={item.id}>{item.title}</span>
              ))
            ) : (
              <p className="text-sm text-slate-500">Finish a game to earn your first achievement.</p>
            )}
          </div>
        </section>

        <Link className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-violet-600 px-5 text-sm font-bold text-white hover:bg-violet-700" to="/games">
          Practice another skill
        </Link>
      </main>
    </div>
  )
}

export default AnalyticsPage
