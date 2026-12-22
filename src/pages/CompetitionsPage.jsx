import { useState } from 'react'
import { CalendarDays, Check, Clock3, Trophy } from 'lucide-react'
import SiteHeader from '../components/SiteHeader.jsx'
import { useAuth } from '../context/useAuth.js'
import { COMPETITIONS, formatCompetitionDates } from '../data/competitions.js'
import { loadGameResults } from '../lib/gameProgress.js'

const DEMO_PARTICIPATION_KEY = 'marketplay-demo-competition-participation-v1'

function getParticipationKey(userId) {
  return userId
    ? `${DEMO_PARTICIPATION_KEY}:${userId}`
    : `${DEMO_PARTICIPATION_KEY}:guest`
}

function loadParticipation(userId) {
  const saved = window.localStorage.getItem(getParticipationKey(userId))
  if (!saved) return []
  const participation = JSON.parse(saved)
  if (!Array.isArray(participation) || !participation.every((id) => typeof id === 'string')) {
    throw new Error('Saved competition participation has an invalid format.')
  }
  return participation
}

function readCompetitionState(userId) {
  try {
    return {
      joined: loadParticipation(userId),
      points: loadGameResults(userId || null).reduce(
        (sum, result) => sum + result.score,
        0,
      ),
      error: '',
    }
  } catch (error) {
    console.error('Unable to load local competition or game progress.', error)
    return {
      joined: [],
      points: 0,
      error: 'Saved progress could not be loaded from this browser.',
    }
  }
}

function CompetitionsPage() {
  const { user } = useAuth()
  const [initialState] = useState(() => readCompetitionState(user?.id))
  const [joined, setJoined] = useState(initialState.joined)
  const [message, setMessage] = useState('')
  const [points] = useState(initialState.points)
  const [storageError, setStorageError] = useState(initialState.error)
  const history = COMPETITIONS.filter((competition) => joined.includes(competition.id))

  function toggleParticipation(competition) {
    const isJoined = joined.includes(competition.id)
    const updated = isJoined
      ? joined.filter((id) => id !== competition.id)
      : [...joined, competition.id]

    try {
      window.localStorage.setItem(getParticipationKey(user?.id), JSON.stringify(updated))
      setJoined(updated)
      setStorageError('')
      setMessage(isJoined
        ? `You left ${competition.title}.`
        : `You joined ${competition.title} in this browser.`)
    } catch (error) {
      console.error('Unable to save competition participation.', error)
      setMessage('Participation could not be saved in this browser.')
      setStorageError('Your participation status could not be saved.')
    }
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">Friendly practice events</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">Competitions</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            These are demonstration events. Participation is saved only in this browser; real shared competitions need a backend that stores entries, rules, deadlines, and validated scores.
          </p>
        </div>

        {storageError && <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">{storageError}</p>}
        {message && <p aria-live="polite" className="mt-3 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm text-violet-800" role="status">{message}</p>}

        <section className="mt-7 grid gap-5 lg:grid-cols-2">
          {COMPETITIONS.map((competition) => {
            const isJoined = joined.includes(competition.id)
            const isOpen = competition.status === 'Open demo'

            return (
              <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white" key={competition.id}>
                <div className="bg-gradient-to-br from-violet-50 to-orange-50 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-violet-100 text-violet-800'}`}>{competition.status}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <CalendarDays aria-hidden="true" size={14} />
                      {formatCompetitionDates(competition)}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.05em] text-slate-950">{competition.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{competition.description}</p>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold text-slate-800">Entry requirements</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{competition.entryRequirements}</p>
                  <h3 className="mt-5 text-xs font-bold text-slate-800">Rules</h3>
                  <ul className="mt-2 space-y-2">
                    {competition.rules.map((rule) => (
                      <li className="flex gap-2 text-xs leading-5 text-slate-500" key={rule}>
                        <Check aria-hidden="true" className="mt-0.5 shrink-0 text-violet-600" size={14} />
                        {rule}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center gap-2">
                      <Trophy aria-hidden="true" className="text-amber-500" size={16} />
                      <h3 className="text-xs font-bold text-slate-800">Example event standings</h3>
                    </div>
                    <p className="mt-1 text-[10px] text-slate-400">Demonstration data · not a live competition ranking</p>
                    <ol className="mt-3 space-y-2">
                      {competition.sampleScores.map((player, index) => (
                        <li className="flex items-center justify-between text-xs" key={player.name}>
                          <span className="text-slate-600">#{index + 1} {player.name}</span>
                          <span className="font-bold text-slate-800">{player.points} pts</span>
                        </li>
                      ))}
                      {isJoined && (
                        <li className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                          <span className="font-bold text-violet-700">Your saved participation</span>
                          <span className="text-right font-bold text-violet-700">{points} local practice pts<br /><span className="text-[9px] font-medium text-slate-400">not an event score</span></span>
                        </li>
                      )}
                    </ol>
                  </div>

                  <button
                    className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition ${
                      isJoined
                        ? 'border border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:text-rose-700'
                        : 'bg-violet-600 text-white hover:bg-violet-700'
                    }`}
                    onClick={() => toggleParticipation(competition)}
                    type="button"
                  >
                    {isJoined ? <Check aria-hidden="true" size={16} /> : <Clock3 aria-hidden="true" size={16} />}
                    {isJoined ? 'Joined · leave event' : isOpen ? 'Join demo competition' : 'Register interest'}
                  </button>
                </div>
              </article>
            )
          })}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-extrabold">Your participation history</h2>
          {history.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {history.map((competition) => (
                <li className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800" key={competition.id}>{competition.title}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-500">Join an event to see it recorded here on this browser.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default CompetitionsPage
