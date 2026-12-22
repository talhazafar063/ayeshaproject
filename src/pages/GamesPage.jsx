import { ArrowRight, BarChart3, Megaphone, Share2, Sparkles } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import GameCard from '../components/GameCard.jsx'
import MarketingGame from '../components/MarketingGame.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { GAMES } from '../data/games.js'

const GAME_ICONS = {
  sparkles: Sparkles,
  megaphone: Megaphone,
  'share-2': Share2,
}

const GAME_TONES = {
  violet: 'bg-violet-100 text-violet-700',
  orange: 'bg-orange-100 text-orange-700',
  emerald: 'bg-emerald-100 text-emerald-700',
}

function GamesPage() {
  const { gameId } = useParams()
  const game = GAMES.find((item) => item.id === gameId)

  if (gameId && game) {
    return (
      <div className="min-h-screen bg-[#fbfbfd]">
        <SiteHeader />
        <main className="px-5 pb-16 sm:px-8">
          <div className="mx-auto max-w-7xl py-9">
            <MarketingGame game={game} />
          </div>
        </main>
      </div>
    )
  }

  if (gameId) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-extrabold text-slate-950">Game not found</h1>
        <p className="max-w-md text-sm leading-6 text-slate-500">That game may have moved. Choose another challenge from the library.</p>
        <Link className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700" to="/games">
          Browse games
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <section className="relative overflow-hidden rounded-[30px] bg-[#17152d] px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="absolute -right-12 -top-32 size-80 rounded-full bg-violet-500/25 blur-[90px]" />
          <div className="absolute -bottom-36 left-[38%] size-72 rounded-full bg-orange-400/15 blur-[90px]" />
          <div className="relative max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-violet-200">
              <BarChart3 aria-hidden="true" size={15} />
              Play · practice · improve
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-0.07em] sm:text-5xl">The marketing game room.</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              Make real-world style decisions, get clear feedback, and see what each choice teaches you. Your completed scores are saved locally in this browser.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-7">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.19em] text-violet-600">Choose a challenge</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.055em] sm:text-3xl">Pick a skill to practice</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {GAMES.map((item) => (
              <GameCard
                category={item.category}
                description={item.description}
                icon={GAME_ICONS[item.iconName]}
                key={item.id}
                level={item.level}
                title={item.title}
                tone={GAME_TONES[item.color]}
                to={`/games/${item.id}`}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default GamesPage
