import { useState } from 'react'
import { ArrowUpRight, AtSign, Send } from 'lucide-react'
import SiteHeader from '../components/SiteHeader.jsx'

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function submitForm(event) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-950">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">Get in touch</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">Contact MarketPlay</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Share feedback about this learning platform demo.</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-lg font-extrabold">Send a message</h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">All fields are required. Demo submissions are not sent to a server or retained.</p>
            {submitted && (
              <p className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-5 text-emerald-800" role="status">
                Thanks for your feedback. This demo validated the form, but no email was sent or message stored. A backend endpoint is needed for delivery.
              </p>
            )}
            <form className="mt-5 space-y-4" onSubmit={submitForm}>
              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">Name</span>
                <input className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" maxLength={80} name="name" required />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">Email</span>
                <input className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" maxLength={120} name="email" required type="email" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">Subject</span>
                <input className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" maxLength={120} name="subject" required />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">Message</span>
                <textarea className="min-h-32 w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" maxLength={2000} name="message" required />
              </label>
              <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-violet-600 px-5 text-sm font-bold text-white transition hover:bg-violet-700" type="submit">
                <Send aria-hidden="true" size={15} />
                Submit demo message
              </button>
            </form>
          </section>

          <aside className="space-y-5">
            <section className="rounded-2xl bg-[#17152d] p-6 text-white">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-violet-200"><AtSign aria-hidden="true" size={18} /></span>
              <h2 className="mt-5 text-xl font-extrabold">Project contact</h2>
              <p className="mt-2 text-sm leading-6 text-white/65">This academic demo has no monitored support inbox configured. Use the form to preview the interaction; messages are not delivered.</p>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-extrabold">Social platforms</h2>
              <p className="mt-2 text-xs leading-5 text-slate-500">These links go to the platforms themselves; MarketPlay demo profiles have not been set up.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:border-violet-200 hover:text-violet-700" href="https://www.linkedin.com/" rel="noreferrer" target="_blank">LinkedIn<ArrowUpRight aria-hidden="true" size={14} /></a>
                <a className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:border-violet-200 hover:text-violet-700" href="https://www.instagram.com/" rel="noreferrer" target="_blank">Instagram<ArrowUpRight aria-hidden="true" size={14} /></a>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default ContactPage
