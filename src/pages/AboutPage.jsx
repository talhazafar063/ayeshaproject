import { ArrowRight, Compass, HeartHandshake, Lightbulb, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'

const benefits = [
  {
    icon: Target,
    title: 'Practice strategic choices',
    description: 'Work with an audience, objective, and brief before choosing a tactic.',
  },
  {
    icon: Lightbulb,
    title: 'Learn through feedback',
    description: 'See why a choice fits a challenge and where another approach may work better.',
  },
  {
    icon: HeartHandshake,
    title: 'Build practical confidence',
    description: 'Try familiar marketing decisions in a low-pressure learning environment.',
  },
]

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <section className="relative overflow-hidden rounded-[30px] bg-[#17152d] px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="absolute -right-20 -top-32 size-80 rounded-full bg-violet-500/25 blur-[90px]" />
          <div className="relative max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-violet-200">
              <Compass aria-hidden="true" size={15} />
              About MarketPlay
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-0.07em] sm:text-5xl">
              Learn marketing by making the calls.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
              MarketPlay is an educational project that turns marketing concepts into short, interactive practice challenges. It is designed to help learners connect strategy to the decisions marketers make.
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Target aria-hidden="true" size={20} /></span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Our mission</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Make marketing fundamentals easier to explore through realistic briefs, considered choices, and clear feedback—not memorization alone.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Compass aria-hidden="true" size={20} /></span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Our vision</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">A welcoming practice space where learners can experiment, understand trade-offs, and grow confidence before applying ideas in larger projects.</p>
          </article>
        </section>

        <section className="mt-12">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">The learning concept</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.06em]">From concept to decision.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {benefits.map(({ description, icon: Icon, title }, index) => (
              <article className="rounded-2xl border border-slate-200 bg-white p-5" key={title}>
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Icon aria-hidden="true" size={19} /></span>
                  <span className="text-xs font-extrabold text-slate-300">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-extrabold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl bg-violet-50 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold">Project objectives</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-600 sm:grid-cols-2">
            <li>Practice brand positioning and audience selection.</li>
            <li>Understand campaign budgets and measurable objectives.</li>
            <li>Explore social content, discovery, and engagement decisions.</li>
            <li>Use feedback and saved results to reflect on progress.</li>
          </ul>
          <Link className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-900" to="/games">
            Try a learning challenge
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </section>
      </main>
    </div>
  )
}

export default AboutPage
