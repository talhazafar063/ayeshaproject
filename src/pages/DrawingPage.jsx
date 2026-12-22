import { ArrowLeft, Gamepad2, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import FreehandCanvas from '../components/FreehandCanvas.jsx'

function DrawingPage() {
  return (
    <main className="min-h-screen bg-[#f7f7fb] px-4 pb-12 pt-5 sm:px-8 sm:pt-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex items-center justify-between">
          <Link
            aria-label="MarketPlay home"
            className="flex items-center gap-2.5"
            to="/"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/20">
              <Gamepad2 aria-hidden="true" size={21} strokeWidth={2.2} />
            </span>
            <span className="text-[19px] font-extrabold tracking-[-0.06em] text-slate-950">
              market<span className="text-violet-600">play</span>
            </span>
          </Link>
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-violet-200 hover:text-violet-700 sm:text-sm"
            to="/"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </header>

        <section>
          <div className="mb-7 flex flex-col gap-5 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-600">
                <Pencil aria-hidden="true" size={13} />
                Creative playground
              </p>
              <h1 className="text-4xl font-extrabold tracking-[-0.065em] text-slate-950 sm:text-5xl">
                Freehand drawing
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                Sketch an idea with your mouse. Your finished strokes stay saved
                in this browser, even after a refresh.
              </p>
            </div>
            <span className="w-fit rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-violet-700">
              Drawing playground
            </span>
          </div>

          <FreehandCanvas />
        </section>
      </div>
    </main>
  )
}

export default DrawingPage
