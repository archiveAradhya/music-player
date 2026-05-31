import { NavLink } from 'react-router-dom'
import { categories } from '../data/songs.js'

function CategoryTabs({ activeCategory }) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto">
      {categories.map((category) => (
        <NavLink
          key={category}
          to={`/category/${encodeURIComponent(category)}`}
          className={() =>
            `min-w-fit rounded-lg border px-4 py-2 text-sm font-bold transition ${
              activeCategory === category
                ? 'border-orange-300/45 bg-orange-400/18 text-orange-100'
                : 'border-white/10 bg-white/[0.04] text-stone-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
            }`
          }
        >
          {category}
        </NavLink>
      ))}
    </div>
  )
}

export default CategoryTabs
