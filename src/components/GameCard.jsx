import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function GameCard({ category, description, icon: Icon, level, title, tone, to }) {
  return (
    <article className="group relative overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.28)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_24px_50px_-30px_rgba(91,66,214,0.34)] sm:p-7">
      <div className="mb-9 flex items-start justify-between">
        <span className={`flex size-12 items-center justify-center rounded-2xl ${tone}`}>
          <Icon aria-hidden="true" size={22} strokeWidth={1.9} />
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Playable
        </span>
      </div>

      <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">
        {category}
      </p>
      <h3 className="text-[21px] font-bold tracking-[-0.045em] text-slate-950">
        {title}
      </h3>
      <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
        {description}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold text-slate-500">{level}</span>
        <Link
          aria-label={`Play ${title}`}
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition group-hover:bg-violet-600 group-hover:text-white"
          to={to}
        >
          Play
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </article>
  )
}

export default GameCard
