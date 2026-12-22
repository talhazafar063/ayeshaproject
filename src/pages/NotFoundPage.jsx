import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-bold text-slate-950">Page not found</h1>
      <Link className="font-semibold text-violet-700 hover:text-violet-900" to="/">
        Return home
      </Link>
    </main>
  )
}

export default NotFoundPage
