import { useState } from 'react'
import { Gamepad2, LogOut, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Games', to: '/games' },
  { label: 'Analytics', to: '/analytics' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Competitions', to: '/competitions' },
  { label: 'Contact', to: '/contact' },
  { label: 'Drawing studio', to: '/draw' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="relative z-20 border-b border-slate-200/70 bg-[#fbfbfd]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          aria-label="MarketPlay home"
          className="flex items-center gap-2.5"
          to="/"
          onClick={closeMenu}
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/20">
            <Gamepad2 aria-hidden="true" size={21} strokeWidth={2.2} />
          </span>
          <span className="text-[19px] font-extrabold tracking-[-0.06em] text-slate-950">
            market<span className="text-violet-600">play</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-3 xl:flex">
          {navigation.map((item) => (
            <Link
              className="text-[11px] font-semibold text-slate-600 transition-colors hover:text-violet-700"
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          {user ? (
            <>
              <Link className="rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-violet-200 hover:text-violet-700" to="/dashboard">{user.name}</Link>
              <button className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-violet-700" onClick={logout} type="button">
                <LogOut aria-hidden="true" size={13} />
                Log out
              </button>
            </>
          ) : (
            <>
              <Link className="rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-violet-200 hover:text-violet-700" to="/login">Log in</Link>
              <Link className="rounded-full bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-violet-700" to="/signup">Sign up</Link>
            </>
          )}
        </div>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:border-violet-300 hover:text-violet-700 lg:hidden"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-5 py-4 shadow-xl shadow-slate-950/5 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700"
                key={item.to}
                onClick={closeMenu}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link className="mt-2 rounded-xl bg-violet-50 px-4 py-3 text-center text-sm font-bold text-violet-700" to="/dashboard" onClick={closeMenu}>Dashboard · {user.name}</Link>
                <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700" onClick={() => { logout(); closeMenu() }} type="button">
                  <LogOut aria-hidden="true" size={15} />
                  Log out
                </button>
              </>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700" to="/login" onClick={closeMenu}>Log in</Link>
                <Link className="rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-bold text-white" to="/signup" onClick={closeMenu}>Sign up</Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default SiteHeader
