import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

const navItems = [
  ['/', 'Home', 'home'],
  ['/explore', 'Explore', 'spark'],
  ['/library', 'Library', 'library'],
  ['/upload', 'Upload', 'upload'],
]

function Header() {
  const navigate = useNavigate()
  const { isLoggedIn, logout, user } = useAuth()
  const { searchQuery, setSearchQuery } = useLibrary()

  const handleSearch = (event) => {
    const value = event.target.value
    setSearchQuery(value)
    if (value.trim()) {
      navigate('/explore')
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080706]/88 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Logo to="/" />
          <Link
            to={isLoggedIn ? '/profile' : '/login'}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-3 text-sm font-bold text-black transition hover:bg-orange-100 lg:hidden"
          >
            <Icon name={isLoggedIn ? 'user' : 'login'} className="h-4 w-4" />
          </Link>
        </div>

        <nav className="no-scrollbar flex gap-2 overflow-x-auto lg:ml-5">
          {navItems.map(([to, label, icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex h-10 min-w-fit items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition ${
                  isActive
                    ? 'border-orange-300/40 bg-orange-400/16 text-orange-100'
                    : 'border-white/10 bg-white/[0.035] text-stone-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
                }`
              }
            >
              <Icon name={icon} className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `inline-flex h-10 min-w-fit items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition ${
                isActive
                  ? 'border-orange-300/40 bg-orange-400/16 text-orange-100'
                  : 'border-white/10 bg-white/[0.035] text-stone-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
              }`
            }
          >
            <Icon name="chart" className="h-4 w-4" />
            Admin
          </NavLink>
        </nav>

        <label className="relative flex min-w-0 flex-1 lg:ml-auto lg:max-w-md">
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search title, artist, language, category"
            className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.045] pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-stone-500 focus:border-orange-300/50 focus:bg-white/[0.07]"
          />
        </label>

        <div className="hidden items-center gap-2 lg:flex">
          {isLoggedIn ? (
            <>
              <Link
                to="/profile"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm font-bold text-stone-200 transition hover:border-white/20 hover:bg-white/[0.08]"
              >
                <Icon name="user" className="h-4 w-4" />
                {user.name}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-300 transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Log out"
                title="Log out"
              >
                <Icon name="logout" className="h-4 w-4" />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-black text-black transition hover:bg-orange-100"
            >
              <Icon name="login" className="h-4 w-4" />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
