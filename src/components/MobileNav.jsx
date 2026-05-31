import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

const mobileItems = [
  ['/', 'Home', 'home'],
  ['/explore', 'Explore', 'spark'],
  ['/library', 'Library', 'library'],
  ['/upload', 'Upload', 'upload'],
  ['/profile', 'Profile', 'user'],
]

function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-[150px] z-40 border-t border-white/10 bg-[#0b0908]/94 px-2 py-2 backdrop-blur-2xl lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {mobileItems.map(([to, label, icon]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-bold transition ${
                isActive
                  ? 'bg-orange-400/16 text-orange-100'
                  : 'text-stone-400 hover:bg-white/[0.06] hover:text-white'
              }`
            }
          >
            <Icon name={icon} className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default MobileNav
