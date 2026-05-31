import { useParams } from 'react-router-dom'
import CategoryTabs from '../components/CategoryTabs.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongGrid from '../components/SongGrid.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { getCategorySongs } from '../utils/library.js'

function CategoryPage() {
  const params = useParams()
  const category = decodeURIComponent(params.category ?? 'Trending')
  const { allSongs } = useLibrary()
  const categorySongs = getCategorySongs(allSongs, category)

  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-white/10 bg-gradient-to-br from-orange-500/[0.14] to-white/[0.04] p-5 sm:p-7">
        <SectionHeader eyebrow="Category" title={category} />
        <div className="mt-5">
          <CategoryTabs activeCategory={category} />
        </div>
      </section>

      <SongGrid songs={categorySongs} />
    </div>
  )
}

export default CategoryPage
