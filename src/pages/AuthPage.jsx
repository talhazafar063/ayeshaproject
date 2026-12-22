import { useState } from 'react'
import { Eye, EyeOff, Gamepad2, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function AuthPage({ mode }) {
  const isSignup = mode === 'signup'
  const { user, storageError, login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate replace to="/dashboard" />

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (isSignup) {
        await register({ name, email, password })
      } else {
        await login({ email, password })
      }
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (submitError) {
      setError(submitError.message || 'Unable to continue with the local demo account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#fbfbfd] px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
        <section className="mx-auto w-full max-w-md">
          <Link aria-label="MarketPlay home" className="inline-flex items-center gap-2.5" to="/">
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Gamepad2 aria-hidden="true" size={21} />
            </span>
            <span className="text-xl font-extrabold tracking-[-0.06em] text-slate-950">
              market<span className="text-violet-600">play</span>
            </span>
          </Link>

          <div className="mt-10">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">
              Browser demo account
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.06em] text-slate-950 sm:text-4xl">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {isSignup
                ? 'Save your marketing game scores and see your progress.'
                : 'Sign in to pick up where your local demo account left off.'}
            </p>
          </div>

          {(storageError || error) && (
            <p
              className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
              role="alert"
            >
              {error || storageError}
            </p>
          )}

          <form className="mt-7 space-y-4" onSubmit={submit}>
            {isSignup && (
              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">Name</span>
                <input
                  autoComplete="name"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  maxLength={60}
                  onChange={(event) => setName(event.target.value)}
                  required
                  value={name}
                />
              </label>
            )}
            <label className="block">
              <span className="mb-2 block text-xs font-bold text-slate-700">Email</span>
              <input
                autoComplete="email"
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                onChange={(event) => setEmail(event.target.value)}
                required
                type="email"
                value={email}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-bold text-slate-700">Password</span>
              <span className="relative block">
                <input
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type={passwordVisible ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 transition hover:text-violet-700"
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  type="button"
                >
                  {passwordVisible
                    ? <EyeOff aria-hidden="true" size={17} />
                    : <Eye aria-hidden="true" size={17} />}
                </button>
              </span>
              {isSignup && (
                <span className="mt-2 block text-xs leading-5 text-slate-400">
                  At least 8 characters, including uppercase, lowercase, and a number.
                </span>
              )}
            </label>

            <button
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-violet-600 px-5 text-sm font-bold text-white transition hover:bg-violet-700 disabled:cursor-wait disabled:opacity-60"
              disabled={loading}
              type="submit"
            >
              {loading ? 'Please wait…' : isSignup ? 'Create demo account' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isSignup ? 'Already registered?' : 'New to MarketPlay?'}{' '}
            <Link
              className="font-bold text-violet-700 hover:text-violet-900"
              to={isSignup ? '/login' : '/signup'}
            >
              {isSignup ? 'Log in' : 'Create an account'}
            </Link>
          </p>
          <Link className="mt-5 block text-center text-xs font-semibold text-slate-400 hover:text-slate-700" to="/">
            Return to home
          </Link>
        </section>

        <aside className="hidden overflow-hidden rounded-[30px] bg-[#17152d] p-8 text-white lg:block xl:p-10">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-violet-200">
            <ShieldCheck aria-hidden="true" size={24} />
          </span>
          <h2 className="mt-8 max-w-sm text-3xl font-extrabold leading-tight tracking-[-0.06em]">
            A practice account, with clear boundaries.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/65">
            This academic demo keeps account records and game history in this browser only. Passwords are salted and hashed before storage; they are never saved as plain text.
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/65">
            This is not production authentication: there is no server, account recovery, or cross-device sync. Use a throwaway password and do not enter sensitive personal information.
          </p>
        </aside>
      </div>
    </main>
  )
}

export default AuthPage
