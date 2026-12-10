import { NavLink, Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
          <span className="font-semibold">Task Tracker</span>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
            }
          >
            Accueil
          </NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
