import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Brain,
  Check,
  Gamepad2,
  Megaphone,
  MousePointer2,
  Sparkles,
  Target,
  Trophy,
  UsersRound,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import GameCard from '../components/GameCard.jsx'
import SiteHeader from '../components/SiteHeader.jsx'

const currentYear = new Date().getFullYear()

const games = [
  {
    category: 'Brand strategy',
    description: 'Build a brand people remember, one smart choice at a time.',
    icon: Sparkles,
    level: 'Beginner friendly',
    title: 'Brand Builder',
    tone: 'bg-violet-100 text-violet-700',
    to: '/games/brand-builder',
  },
  {
    category: 'Paid advertising',
    description: 'Turn a small budget into a campaign that gets noticed.',
    icon: Megaphone,
    level: 'Strategy + creativity',
    title: 'Ad Campaign Sprint',
    tone: 'bg-orange-100 text-orange-700',
    to: '/games/ad-campaign-sprint',
  },
  {
    category: 'Social media',
    description: 'Find the right voice, format, and moment for your audience.',
    icon: MousePointer2,
    level: 'Quick-fire challenge',
    title: 'Social Buzz',
    tone: 'bg-emerald-100 text-emerald-700',
    to: '/games/social-buzz',
  },
]

const steps = [
  {
    icon: Target,
    number: '01',
    title: 'Pick a real-world brief',
    description: 'Choose a bite-sized marketing mission built around a practical skill.',
  },
  {
    icon: Brain,
    number: '02',
    title: 'Make the calls',
    description: 'Test your ideas, try different approaches, and learn as you go.',
  },
  {
    icon: BarChart3,
    number: '03',
    title: 'See what you learned',
    description: 'Get clear feedback and build confidence for your next challenge.',
  },
]

function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfbfd] text-slate-950">
      <SiteHeader />

      <main>
        <section
          className="relative isolate mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:min-h-[630px] lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:px-10 lg:pb-24 lg:pt-16"
          id="home"
        >
          <div className="pointer-events-none absolute -left-48 top-8 -z-10 size-[430px] rounded-full bg-violet-200/30 blur-[100px]" />
          <div className="pointer-events-none absolute right-[-100px] top-12 -z-10 size-[360px] rounded-full bg-orange-200/30 blur-[100px]" />

          <div className="relative z-10 max-w-2xl animate-fade-in">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/80 px-3.5 py-2 shadow-sm shadow-violet-950/5">
              <span className="flex size-5 items-center justify-center rounded-full bg-violet-600 text-white">
                <Zap aria-hidden="true" fill="currentColor" size={11} />
              </span>
              <span className="text-[11px] font-bold tracking-[0.12em] text-violet-800">
                MARKETING, BUT MAKE IT PLAY
              </span>
            </div>

            <h1 className="max-w-[680px] text-[clamp(3.2rem,5.5vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.075em] text-slate-950">
              Grow your
              <br />
              marketing brain.
              <br />
              <span className="relative inline-block text-violet-600">
                Game on.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-3 w-full text-orange-400"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 250 12"
                >
                  <path
                    d="M3 8.5C55 2.5 124 1.5 247 7"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="5"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-[500px] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Level up your marketing skills with playful challenges based on
              the decisions real marketers make every day.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-violet-700/25"
                to="/signup"
              >
                Get started
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                  size={17}
                />
              </Link>
              <a
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-violet-200 hover:bg-white hover:text-violet-700"
                href="#how-it-works"
              >
                How it works
                <ArrowDown aria-hidden="true" size={15} />
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Just exploring?{' '}
              <Link className="font-bold text-violet-700 hover:text-violet-900" to="/games">
                Play a game without an account
              </Link>
              {' '}or{' '}
              <Link className="font-bold text-violet-700 hover:text-violet-900" to="/login">
                log in
              </Link>
              .
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6">
              <div className="flex -space-x-2">
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#fbfbfd] bg-orange-100 text-[10px] font-extrabold text-orange-700">
                  B
                </span>
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#fbfbfd] bg-emerald-100 text-[10px] font-extrabold text-emerald-700">
                  S
                </span>
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#fbfbfd] bg-violet-100 text-[10px] font-extrabold text-violet-700">
                  M
                </span>
              </div>
              <p className="text-xs leading-5 text-slate-500">
                Made for curious minds
                <span className="mx-1.5 text-slate-300">·</span>
                No experience needed
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[530px] animate-fade-in lg:ml-auto">
            <div className="absolute -right-4 -top-5 z-10 flex items-center gap-2 rounded-2xl border border-white/80 bg-white px-3.5 py-3 shadow-xl shadow-slate-900/10 sm:-right-7 sm:top-8">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Check aria-hidden="true" size={19} strokeWidth={2.5} />
              </span>
              <span className="pr-1">
                <span className="block text-xs font-extrabold text-slate-900">
                  Learn by doing
                </span>
                <span className="mt-0.5 block text-[10px] text-slate-500">
                  Your next skill starts here
                </span>
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[32px] bg-[#17152d] p-5 text-white shadow-[0_35px_80px_-35px_rgba(64,48,141,0.65)] sm:p-7">
              <div className="absolute -right-20 -top-24 size-72 rounded-full bg-violet-500/30 blur-3xl" />
              <div className="absolute -bottom-28 -left-12 size-64 rounded-full bg-orange-400/20 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-violet-200">
                    <Gamepad2 aria-hidden="true" size={17} strokeWidth={2.2} />
                  </span>
                  <span className="text-sm font-bold tracking-tight">The campaign lab</span>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-violet-200">
                  Game preview
                </span>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-[#211e3c] p-5 sm:p-6">
                <div className="absolute right-0 top-0 h-full w-[45%] bg-[radial-gradient(circle_at_60%_40%,rgba(251,146,60,0.22),transparent_65%)]" />
                <div className="relative flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-violet-200/80">
                    Your first brief
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-white/55">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Brand building
                  </span>
                </div>

                <div className="relative mt-8 grid grid-cols-[1fr_0.75fr] items-center gap-2">
                  <div>
                    <p className="text-xs font-medium text-white/50">Meet the brief</p>
                    <h2 className="mt-1.5 max-w-[240px] text-2xl font-bold leading-tight tracking-[-0.055em] sm:text-[30px]">
                      Make good
                      <br />
                      things stick.
                    </h2>
                    <p className="mt-3 max-w-[225px] text-[11px] leading-5 text-white/55">
                      Help a new zero-waste café find its people.
                    </p>
                  </div>
                  <div className="relative flex aspect-square items-center justify-center">
                    <div className="absolute size-[78%] rounded-[30%] bg-gradient-to-br from-orange-300 via-orange-400 to-pink-500 shadow-[0_15px_45px_-12px_rgba(251,146,60,0.6)] rotate-[-10deg]" />
                    <div className="absolute size-[52%] rounded-[28%] border border-white/30 bg-white/15 backdrop-blur-sm rotate-[12deg]" />
                    <Sparkles
                      aria-hidden="true"
                      className="relative z-10 text-white drop-shadow-lg"
                      size={39}
                      strokeWidth={1.5}
                    />
                    <span className="absolute right-1 top-3 flex size-8 items-center justify-center rounded-xl bg-[#c4f06b] text-[#263312] shadow-lg rotate-12">
                      <Zap aria-hidden="true" fill="currentColor" size={16} />
                    </span>
                  </div>
                </div>

                <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="flex items-center gap-2 text-[10px] font-medium text-white/55">
                    <UsersRound aria-hidden="true" size={14} />
                    A real-world style challenge
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-white text-slate-900">
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </div>
              </div>

              <div className="relative mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-violet-400/15 text-violet-200">
                  <Trophy aria-hidden="true" size={17} />
                </span>
                <p className="text-[11px] leading-5 text-white/65">
                  Practice the thinking behind
                  <span className="font-bold text-white"> great marketing.</span>
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl shadow-slate-900/10 sm:flex lg:-left-8">
              <span className="flex size-9 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <Sparkles aria-hidden="true" size={18} />
              </span>
              <span className="text-xs font-extrabold text-slate-800">
                Small missions.
                <br />
                <span className="font-medium text-slate-500">Big brain energy.</span>
              </span>
            </div>
          </div>
        </section>

        <section aria-label="What you can learn" className="border-y border-slate-200/80 bg-white/80">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 sm:grid-cols-4 sm:px-8 lg:px-10">
            {[
              { icon: Brain, label: 'Think strategically' },
              { icon: Sparkles, label: 'Make creative calls' },
              { icon: BarChart3, label: 'Read the results' },
              { icon: Trophy, label: 'Build real confidence' },
            ].map(({ icon: Icon, label }) => (
              <div className="flex items-center gap-3" key={label}>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Icon aria-hidden="true" size={17} />
                </span>
                <span className="text-xs font-semibold leading-5 text-slate-700 sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Platform at a glance" className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-5 py-9 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            { value: '3', label: 'Playable marketing games' },
            { value: '17', label: 'Decision-based challenge steps' },
            { value: 'Local', label: 'Browser-saved practice results' },
          ].map(({ label, value }) => (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-center sm:text-left" key={label}>
              <p className="text-xl font-extrabold tracking-tight text-violet-700">{value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10" id="games">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-600">
                Pick your next skill-up
              </p>
              <h2 className="max-w-xl text-3xl font-extrabold tracking-[-0.065em] text-slate-950 sm:text-[42px] sm:leading-[1.1]">
                Big marketing moves.
                <br className="hidden sm:block" /> Tiny game-sized steps.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-500">
              Pick a challenge, make the calls, and get feedback on the marketing
              thinking behind each decision.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {games.map((game) => (
              <GameCard key={game.title} {...game} />
            ))}
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-slate-400">
            Each challenge is playable now. Completed scores are saved locally in this browser.
          </p>
        </section>

        <section className="border-y border-slate-200/80 bg-white" id="how-it-works">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-10">
            <div>
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-600">
                A better way to learn
              </p>
              <h2 className="max-w-md text-3xl font-extrabold leading-[1.08] tracking-[-0.065em] text-slate-950 sm:text-[42px]">
                Less textbook.
                <br />
                More “let’s try it.”
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
                Marketing makes more sense when you can experiment. MarketPlay
                turns useful concepts into approachable, hands-on missions.
              </p>
              <Link
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition hover:gap-3"
                to="#challenge"
              >
                See a challenge preview
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {steps.map(({ description, icon: Icon, number, title }) => (
                <article
                  className="rounded-[22px] border border-slate-200/80 bg-[#fbfbfd] p-5 sm:p-5"
                  key={number}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm shadow-slate-900/5">
                      <Icon aria-hidden="true" size={19} />
                    </span>
                    <span className="text-[10px] font-extrabold tracking-[0.15em] text-slate-300">
                      {number}
                    </span>
                  </div>
                  <h3 className="mt-8 text-base font-bold tracking-tight text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10" id="challenge">
          <div className="relative overflow-hidden rounded-[30px] bg-[#17152d] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="absolute -right-10 -top-32 size-80 rounded-full bg-violet-500/30 blur-[90px]" />
            <div className="absolute -bottom-36 left-[38%] size-72 rounded-full bg-orange-400/20 blur-[90px]" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-200">
                  <Sparkles aria-hidden="true" size={13} />
                  Featured challenge
                </span>
                <h2 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.06em] sm:text-[40px]">
                  Can you make a new brand impossible to ignore?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
                  Make the brand decisions yourself, then review feedback on
                  how well your choices fit the brief.
                </p>
              </div>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 self-center rounded-full bg-[#c5f06b] px-5 py-3 text-sm font-extrabold text-[#263312] transition hover:-translate-y-0.5 hover:bg-[#d2ff7a]"
                href="/games"
              >
                Play a challenge
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <a aria-label="MarketPlay home" className="flex items-center gap-2" href="#home">
            <span className="flex size-8 items-center justify-center rounded-lg bg-violet-600 text-white">
              <Gamepad2 aria-hidden="true" size={15} strokeWidth={2.2} />
            </span>
            <span className="text-sm font-extrabold tracking-[-0.05em] text-slate-950">
              market<span className="text-violet-600">play</span>
            </span>
          </a>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500">
            <Link className="hover:text-violet-700" to="/about">About</Link>
            <Link className="hover:text-violet-700" to="/games">Games</Link>
            <Link className="hover:text-violet-700" to="/contact">Contact</Link>
          </nav>
          <p className="text-xs text-slate-400">
            © {currentYear} MarketPlay
          </p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
