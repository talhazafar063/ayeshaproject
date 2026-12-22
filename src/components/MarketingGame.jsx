import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { DIFFICULTY_LEVELS, getScoreFeedback, scoreGame } from '../data/games.js'
import {
  loadGameResults,
  saveGameResult,
  saveGameStart,
} from '../lib/gameProgress.js'
import { useAuth } from '../context/useAuth.js'

const EMPTY_BUDGET = { social: 0, creators: 0, search: 0, email: 0 }

function getInitialProgress(userId) {
  try {
    return { results: loadGameResults(userId), error: '' }
  } catch (error) {
    console.error('Unable to load saved game history.', error)
    return {
      results: [],
      error: 'Saved progress could not be loaded in this browser.',
    }
  }
}

function MarketingGame({ game }) {
  const { user } = useAuth()
  const [initialProgress] = useState(() => getInitialProgress(user?.id))
  const [difficulty, setDifficulty] = useState('beginner')
  const [step, setStep] = useState(-1)
  const [answers, setAnswers] = useState({})
  const [savedResults, setSavedResults] = useState(initialProgress.results)
  const [storageError, setStorageError] = useState(initialProgress.error)
  const [completed, setCompleted] = useState(null)

  const question = game.questions[step]
  const answer = question ? answers[question.id] : undefined
  const result = useMemo(
    () => (completed ? scoreGame(game, completed.answers) : null),
    [completed, game],
  )
  const progress = step < 0
    ? 0
    : completed
      ? 100
      : Math.round(((step + 1) / game.questions.length) * 100)

  function updateAnswer(value) {
    setAnswers((current) => ({ ...current, [question.id]: value }))
  }

  function isAnswerValid() {
    if (question.type === 'text') return typeof answer === 'string' && answer.trim().length >= 4
    if (question.type === 'multi') {
      return Array.isArray(answer) &&
        answer.length >= question.minSelections &&
        answer.length <= question.maxSelections
    }
    if (question.type === 'budget') {
      return question.channels.reduce(
        (sum, channel) => sum + (Number(answer?.[channel.id]) || 0),
        0,
      ) === question.budget
    }
    return question.options.some((option) => option.id === answer)
  }

  function beginGame() {
    try {
      saveGameStart(user?.id || null, game.id)
    } catch (error) {
      console.error('Unable to save the game start.', error)
      setStorageError('The challenge started, but its progress could not be saved in this browser.')
    }
    setAnswers({})
    setCompleted(null)
    setStorageError('')
    setStep(0)
  }

  function finishGame() {
    const finishedAt = new Date().toISOString()
    const finalAnswers = { ...answers }
    setCompleted({ answers: finalAnswers, difficulty, finishedAt })
    setStep(game.questions.length)

    try {
      const { score } = scoreGame(game, finalAnswers)
      const updatedResults = saveGameResult(user?.id || null, {
        id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
        gameId: game.id,
        gameTitle: game.title,
        difficulty,
        score,
        userId: user?.id || null,
        completedAt: finishedAt,
      })
      setSavedResults(updatedResults)
    } catch (error) {
      console.error('Unable to save completed game.', error)
      setStorageError('Your result is visible, but could not be saved in this browser.')
    }
  }

  function goToNextStep() {
    if (!isAnswerValid()) return
    if (step === game.questions.length - 1) {
      finishGame()
      return
    }
    setStep((current) => current + 1)
  }

  function renderQuestionInput() {
    if (question.type === 'text') {
      return (
        <label className="block">
          <span className="sr-only">{question.prompt}</span>
          <input
            autoComplete="off"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base font-semibold text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            maxLength={40}
            onChange={(event) => updateAnswer(event.target.value)}
            placeholder={question.placeholder}
            value={answer || ''}
          />
          <span className="mt-2 block text-right text-xs text-slate-400">
            {(answer || '').length}/40 characters
          </span>
        </label>
      )
    }

    if (question.type === 'budget') {
      const amounts = { ...EMPTY_BUDGET, ...(answer || {}) }
      const total = question.channels.reduce(
        (sum, channel) => sum + (Number(amounts[channel.id]) || 0),
        0,
      )
      const remaining = question.budget - total

      return (
        <div className="space-y-4">
          {question.channels.map((channel) => (
            <label className="block rounded-2xl border border-slate-200 p-4" key={channel.id}>
              <span className="flex items-center justify-between gap-3 text-sm font-bold text-slate-800">
                {channel.label}
                <span className="tabular-nums text-violet-700">
                  ${(Number(amounts[channel.id]) || 0).toLocaleString()}
                </span>
              </span>
              <input
                aria-label={`${channel.label} budget`}
                className="mt-4 h-2 w-full cursor-pointer accent-violet-600"
                max={question.budget}
                min="0"
                onChange={(event) => updateAnswer({
                  ...amounts,
                  [channel.id]: Number(event.target.value),
                })}
                step={question.increment}
                type="range"
                value={amounts[channel.id]}
              />
              <span className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>$0</span>
                <span>Suggested: ${channel.suggested.toLocaleString()}</span>
              </span>
            </label>
          ))}
          <p
            aria-live="polite"
            className={`rounded-xl px-4 py-3 text-sm font-bold ${
              remaining === 0
                ? 'bg-emerald-50 text-emerald-700'
                : remaining > 0
                  ? 'bg-amber-50 text-amber-800'
                  : 'bg-rose-50 text-rose-700'
            }`}
          >
            {remaining === 0
              ? 'Budget fully allocated.'
              : remaining > 0
                ? `$${remaining.toLocaleString()} left to allocate.`
                : `$${Math.abs(remaining).toLocaleString()} over budget.`}
          </p>
        </div>
      )
    }

    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          const multiAnswer = Array.isArray(answer) ? answer : []
          const selected = question.type === 'multi'
            ? multiAnswer.includes(option.id)
            : answer === option.id

          return (
            <button
              aria-pressed={selected}
              className={`group rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-950/5 ${
                selected
                  ? 'border-violet-400 bg-violet-50 ring-2 ring-violet-100'
                  : 'border-slate-200 bg-white'
              }`}
              key={option.id}
              onClick={() => {
                if (question.type !== 'multi') {
                  updateAnswer(option.id)
                  return
                }

                const current = Array.isArray(answer) ? answer : []
                if (selected) {
                  updateAnswer(current.filter((id) => id !== option.id))
                } else if (current.length < question.maxSelections) {
                  updateAnswer([...current, option.id])
                }
              }}
              type="button"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="text-sm font-bold leading-5 text-slate-900">
                  {option.label}
                </span>
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border ${
                    selected
                      ? 'border-violet-600 bg-violet-600 text-white'
                      : 'border-slate-300 text-transparent group-hover:border-violet-300'
                  }`}
                >
                  <Check aria-hidden="true" size={12} strokeWidth={3} />
                </span>
              </span>
              <span className="mt-2 block text-xs leading-5 text-slate-500">
                {option.detail}
              </span>
              {selected && (
                <span className="mt-3 block border-t border-violet-200/70 pt-3 text-xs font-medium leading-5 text-violet-800">
                  {option.feedback}
                </span>
              )}
            </button>
          )
        })}
        {question.type === 'multi' && (
          <p aria-live="polite" className="text-xs font-semibold text-slate-500 sm:col-span-2">
            {(Array.isArray(answer) ? answer.length : 0)} selected · choose {question.minSelections}–{question.maxSelections}
          </p>
        )}
      </div>
    )
  }

  function renderCompletion() {
    const feedback = getScoreFeedback(result.score, completed.difficulty)

    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[28px] bg-[#17152d] p-6 text-white sm:p-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-200">
                <Trophy aria-hidden="true" size={14} />
                Challenge complete
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">
                {result.score >= 80 ? 'Strong strategy.' : 'Good practice.'}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">{feedback}</p>
            </div>
            <div className="flex size-28 shrink-0 flex-col items-center justify-center rounded-full border-4 border-violet-300/30 bg-white/10">
              <span className="text-4xl font-extrabold tracking-tight">{result.score}</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/55">out of 100</span>
            </div>
          </div>
          {game.id === 'brand-builder' && (
            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-violet-200">Your brand</p>
              <h3 className="mt-2 text-xl font-bold">{answers['brand-name']?.trim()}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">
                {game.questions
                  .filter((item) => item.type === 'choice')
                  .map((item) => item.options.find((option) => option.id === answers[item.id])?.label)
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          )}
        </div>

        <section className="mt-8">
          <h3 className="text-lg font-extrabold tracking-tight text-slate-950">Decision-by-decision feedback</h3>
          <div className="mt-4 space-y-3">
            {result.questionResults.map((item, index) => (
              <article className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5" key={item.id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-violet-600">Decision {index + 1}</p>
                    <h4 className="mt-1 text-sm font-bold text-slate-900">{item.prompt}</h4>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{item.feedback}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-extrabold tabular-nums text-slate-700">{item.score}%</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet-600 px-6 text-sm font-bold text-white transition hover:bg-violet-700"
            onClick={beginGame}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={16} />
            Play again
          </button>
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-bold text-slate-700 transition hover:border-violet-200 hover:text-violet-700"
            to="/games"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to games
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mx-auto mb-7 max-w-4xl">
        <Link className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-violet-700" to="/games">
          <ArrowLeft aria-hidden="true" size={16} />
          All games
        </Link>
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.19em] text-violet-600">{game.category}</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.065em] text-slate-950 sm:text-4xl">{game.title}</h1>
          </div>
          <span className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-500">{game.level}</span>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-violet-600 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs font-medium text-slate-400">
          <span>{step < 0 ? 'Ready when you are' : completed ? 'Challenge complete' : `Decision ${step + 1} of ${game.questions.length}`}</span>
          <span>{progress}%</span>
        </div>

        {storageError && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">{storageError}</p>
        )}

        {completed && result ? renderCompletion() : step < 0 ? (
          <section className="mt-6 overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-br from-violet-50 via-white to-orange-50 p-6 sm:p-9">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-violet-700">
                <Sparkles aria-hidden="true" size={15} />
                Your brief
              </span>
              <h2 className="mt-3 max-w-2xl text-2xl font-extrabold leading-tight tracking-[-0.055em] text-slate-950 sm:text-3xl">{game.brief}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">{game.instructions}</p>
            </div>
            <div className="p-6 sm:p-9">
              <h3 className="text-sm font-extrabold text-slate-900">Choose your difficulty</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {DIFFICULTY_LEVELS.map((level) => (
                  <button
                    aria-pressed={difficulty === level.id}
                    className={`rounded-2xl border p-4 text-left transition ${
                      difficulty === level.id ? 'border-violet-400 bg-violet-50 ring-2 ring-violet-100' : 'border-slate-200 hover:border-violet-200'
                    }`}
                    key={level.id}
                    onClick={() => setDifficulty(level.id)}
                    type="button"
                  >
                    <span className="block text-sm font-bold text-slate-900">{level.label}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-500">{level.description}</span>
                  </button>
                ))}
              </div>
              <button
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet-600 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-700"
                onClick={beginGame}
                type="button"
              >
                Start game
                <ArrowRight aria-hidden="true" size={16} />
              </button>
            </div>
          </section>
        ) : (
          <section className="mt-6 rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold text-violet-600">{DIFFICULTY_LEVELS.find((level) => level.id === difficulty)?.label} mode</p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.05em] text-slate-950">{question.prompt}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{question.hint}</p>
            </div>

            {renderQuestionInput()}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                className="rounded-full px-4 py-3 text-sm font-bold text-slate-500 transition hover:bg-slate-50 hover:text-slate-800 disabled:invisible"
                disabled={step === 0}
                onClick={() => setStep((current) => current - 1)}
                type="button"
              >
                Back
              </button>
              <button
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-violet-600 px-5 text-sm font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={!isAnswerValid()}
                onClick={goToNextStep}
                type="button"
              >
                {step === game.questions.length - 1 ? 'Complete challenge' : 'Continue'}
                {step === game.questions.length - 1 ? <Check aria-hidden="true" size={16} /> : <ChevronRight aria-hidden="true" size={16} />}
              </button>
            </div>
          </section>
        )}

        <p className="mt-5 text-center text-xs text-slate-400">
          {savedResults.length} completed {savedResults.length === 1 ? 'challenge' : 'challenges'} saved in this browser.
        </p>
      </div>
    </div>
  )
}

export default MarketingGame
