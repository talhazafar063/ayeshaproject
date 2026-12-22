import { useState } from 'react'
import {
  Award,
  BarChart3,
  Gamepad2,
  Medal,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import { useAuth } from '../context/useAuth.js'
import { GAMES } from '../data/games.js'
import { getDashboardMetrics } from '../lib/analytics.js'
import { loadGameResults, loadGameStarts } from '../lib/gameProgress.js'

function readProgress(userId) {
  try {
    return {
      metrics: getDashboardMetrics(
        loadGameResults(userId),
        loadGameStarts(userId),
      ),
      error: '',
    }
  } catch (error) {
    console.error('Unable to load dashboard progress.', error)
    return {
      metrics: getDashboardMetrics([], []),
      error: 'Progress could not be loaded from this browser.',
    }
  }
}

function DashboardPage() {
  const { user, storageError } = useAuth()
  const [initialProgress] = useState(() => readProgress(user?.id))

  if (!user) return <Navigate replace to="/login" />

  const { metrics } = initialProgress
  const achievements = metrics.achievements
  const earnedCount = achievements.filter((achievement) => achievement.earned).length
  const statCards = [
    { icon: Gamepad2, label: 'Games completed', value: metrics.totalGamesPlayed },
    { icon: Trophy, label: 'Points earned', value: metrics.totalPoints },
    { icon: Target, label: 'Learning progress', value: `${metrics.learningProgress}%` },
    { icon: BarChart3, label: 'Average score', value: `${metrics.averageScore}%` },
  ]

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <section className="flex flex-col gap-5 rounded-[28px] bg-[#17152d] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-violet-200">Your learning dashboard</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">Welcome, {user.name}.</h1>
            <p className="mt-2 text-sm text-white/60">{user.email} · Progress saved in this browser.</p>
          </div>
          <Link className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#c5f06b] px-5 text-sm font-extrabold text-[#263312] transition hover:-translate-y-0.5" to="/games">
            Play a challenge
            <Gamepad2 aria-hidden="true" size={16} />
          </Link>
        </section>

        {(storageError || initialProgress.error) && (
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
            {initialProgress.error || storageError}
          </p>
        )}

        <section aria-label="Your statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map(({ icon: Icon, label, value }) => (
            <article className="rounded-2xl border border-slate-200 bg-white p-5" key={label}>
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-500">{label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Icon aria-hidden="true" size={17} />
                </span>
              </div>
              <p className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">{value}</p>
            </article>
          ))}
        </section>

        <nav aria-label="Dashboard shortcuts" className="mt-5 flex flex-wrap gap-2">
          <Link className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:border-violet-200 hover:text-violet-700" to="/games">Games</Link>
          <Link className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:border-violet-200 hover:text-violet-700" to="/analytics">Analytics</Link>
          <Link className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:border-violet-200 hover:text-violet-700" to="/leaderboard">Leaderboard</Link>
        </nav>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-violet-600">Real game data</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight">Game performance</h2>
              </div>
              <Link className="text-xs font-bold text-violet-700 hover:text-violet-900" to="/analytics">View analytics</Link>
            </div>
            <div className="mt-6 space-y-5">
              {metrics.gamePerformance.map((item) => (
                <div key={item.gameId}>
                  <div className="mb-2 flex justify-between gap-4 text-sm">
                    <span className="font-bold text-slate-800">{item.gameTitle}</span>
                    <span className="text-slate-500">{item.attempts ? `Best ${item.bestScore}%` : 'Not played yet'}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-violet-500 transition-all" style={{ width: `${item.bestScore}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-violet-600">Milestones</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight">Achievements</h2>
              </div>
              <span className="text-xs font-bold text-slate-500">{earnedCount}/{achievements.length}</span>
            </div>
            <div className="mt-4 space-y-2">
              {achievements.map((achievement) => (
                <div className={`flex items-center gap-3 rounded-xl p-3 ${achievement.earned ? 'bg-violet-50' : 'bg-slate-50 opacity-60'}`} key={achievement.id}>
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${achievement.earned ? 'bg-white text-violet-700' : 'bg-slate-200 text-slate-500'}`}>
                    {achievement.id === 'champion' ? <Trophy aria-hidden="true" size={17} /> : <Medal aria-hidden="true" size={17} />}
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-slate-900">{achievement.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-4 text-slate-500">{achievement.description}</span>
                  </span>
                  {achievement.earned && <Award aria-label="Earned" className="ml-auto shrink-0 text-emerald-600" size={16} />}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold tracking-tight">Recent activity</h2>
              <span className="text-xs text-slate-400">{metrics.totalGamesStarted} games started</span>
            </div>
            {metrics.recentActivity.length ? (
              <ul className="mt-4 divide-y divide-slate-100">
                {metrics.recentActivity.map((activity) => (
                  <li className="flex items-center justify-between gap-4 py-3" key={activity.id}>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{activity.gameTitle}</p>
                      <p className="mt-1 text-xs text-slate-400">{new Date(activity.completedAt).toLocaleDateString()}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{activity.score} pts</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 rounded-xl bg-slate-50 p-5 text-center">
                <Sparkles aria-hidden="true" className="mx-auto text-violet-500" size={20} />
                <p className="mt-2 text-sm font-bold text-slate-800">Your first challenge is waiting.</p>
                <p className="mt-1 text-xs text-slate-500">Finish a game to see scores and feedback here.</p>
                <Link className="mt-3 inline-block text-xs font-bold text-violet-700" to="/games">Browse games</Link>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-xl font-extrabold tracking-tight">Recommended next</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Try a different marketing skill to round out your practice.</p>
            <div className="mt-4 space-y-2">
              {GAMES.filter((game) => !metrics.gamePerformance.find((item) => item.gameId === game.id)?.attempts).slice(0, 2).map((game) => (
                <Link className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-bold text-slate-800 transition hover:border-violet-200 hover:text-violet-700" key={game.id} to={`/games/${game.id}`}>
                  {game.title}
                  <Gamepad2 aria-hidden="true" size={17} />
                </Link>
              ))}
              {metrics.totalGamesPlayed >= GAMES.length && (
                <p className="rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">You have tried every challenge. Replay any game to improve your best score.</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
