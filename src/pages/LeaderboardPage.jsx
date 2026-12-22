import { useState } from 'react'
import { Crown, Medal, RefreshCw, Trophy } from 'lucide-react'
import SiteHeader from '../components/SiteHeader.jsx'
import { useAuth } from '../context/useAuth.js'
import { loadGameResults } from '../lib/gameProgress.js'

const DEMO_PLAYERS = [
  { name: 'Jordan Lee', points: 1420 },
  { name: 'Sam Rivera', points: 1180 },
  { name: 'Alex Morgan', points: 960 },
]

function getLocalRanking(user) {
  try {
    const results = loadGameResults(user?.id || null)
    const points = results.reduce((sum, result) => sum + result.score, 0)
    const participants = [
      ...DEMO_PLAYERS.map((player) => ({ ...player, demo: true, current: false })),
      { name: user?.name || 'You (guest)', points, demo: false, current: true },
    ].sort((left, right) => right.points - left.points)
    return {
      participants,
      currentRank: participants.findIndex((player) => player.current) + 1,
      error: '',
    }
  } catch (error) {
    console.error('Unable to load local leaderboard scores.', error)
    return {
      participants: [],
      currentRank: null,
      error: 'Your local score data could not be loaded.',
    }
  }
}

function LeaderboardPage() {
  const { user } = useAuth()
  const [, refreshScores] = useState(0)
  const ranking = getLocalRanking(user)

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">Practice points</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">Leaderboard</h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              This is a local demonstration board, not a global competition. Sample players are illustrative; your score is calculated from your own saved game results in this browser.
            </p>
          </div>
          <button
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition hover:border-violet-200 hover:text-violet-700 sm:self-auto"
            onClick={() => refreshScores((key) => key + 1)}
            type="button"
          >
            <RefreshCw aria-hidden="true" size={14} />
            Refresh scores
          </button>
        </div>

        {ranking.error && <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">{ranking.error}</p>}

        <section className="mt-8 grid items-end gap-3 sm:grid-cols-3">
          {ranking.participants.slice(0, 3).map((player, index) => (
            <article
              className={`rounded-2xl border p-5 text-center ${
                index === 0 ? 'border-amber-200 bg-amber-50/70 sm:order-2 sm:py-8' : 'border-slate-200 bg-white'
              } ${index === 1 ? 'sm:order-1' : ''} ${index === 2 ? 'sm:order-3' : ''}`}
              key={player.name}
            >
              <span className={`mx-auto flex size-12 items-center justify-center rounded-full ${
                index === 0 ? 'bg-amber-100 text-amber-700' : index === 1 ? 'bg-slate-100 text-slate-600' : 'bg-orange-100 text-orange-700'
              }`}>
                {index === 0 ? <Crown aria-hidden="true" size={21} /> : <Medal aria-hidden="true" size={21} />}
              </span>
              <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-400">Rank #{index + 1}</p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900">{player.name}</h2>
              <p className="mt-2 text-2xl font-extrabold text-violet-700">{player.points.toLocaleString()} <span className="text-xs font-bold text-slate-400">pts</span></p>
              <p className="mt-2 text-[10px] font-semibold text-slate-400">{player.current ? 'Your local score' : 'Demonstration player'}</p>
            </article>
          ))}
        </section>

        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-lg font-extrabold tracking-tight">Local rankings</h2>
            <span className="text-xs font-semibold text-slate-400">{ranking.participants.length} entries</span>
          </div>
          {ranking.participants.map((player, index) => (
            <div className={`grid grid-cols-[48px_1fr_auto] items-center gap-3 border-b border-slate-100 px-5 py-4 last:border-b-0 ${player.current ? 'bg-violet-50/70' : ''}`} key={player.name}>
              <span className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-xs font-extrabold text-slate-600">{index + 1}</span>
              <div>
                <p className="text-sm font-bold text-slate-900">{player.name}{player.current && <span className="ml-2 text-[10px] font-extrabold uppercase tracking-wider text-violet-700">You</span>}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{player.demo ? 'Sample demonstration data' : 'Your saved browser results'}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-extrabold tabular-nums text-slate-800">
                {player.points.toLocaleString()}
                <Trophy aria-hidden="true" className="text-amber-500" size={14} />
              </span>
            </div>
          ))}
        </section>
        <p className="mt-4 text-sm text-slate-500">
          {ranking.currentRank
            ? `${user?.name || 'Your guest profile'} is currently #${ranking.currentRank} on this demo board.`
            : 'Your rank is unavailable until local scores can be loaded.'}
        </p>
      </main>
    </div>
  )
}

export default LeaderboardPage
