import CategoryTabs from '../components/CategoryTabs.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongRow from '../components/SongRow.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

function Explore() {
  const { allSongs, searchQuery, searchResults } = useLibrary()
  const visibleSongs = searchQuery.trim() ? searchResults : allSongs

  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-white/10 bg-white/[0.045] p-5 sm:p-7">
        <SectionHeader eyebrow="Explore" title="Discover music" />
        <div className="mt-5">
          <CategoryTabs />
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader
          eyebrow={searchQuery.trim() ? 'Search Results' : 'Catalog'}
          title={searchQuery.trim() ? `${visibleSongs.length} matches` : 'All tracks'}
        />
        {visibleSongs.length ? (
          <div className="space-y-2">
            {visibleSongs.map((song) => (
              <SongRow key={song.id} queue={visibleSongs} song={song} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
            No songs match your search
          </div>
        )}
      </section>
    </div>
  )
}

export default Explore
