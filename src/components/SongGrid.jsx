import SongCard from './SongCard.jsx'

function SongGrid({ emptyText = 'No songs found', songs }) {
  if (!songs.length) {
    return (
      <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
        {emptyText}
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {songs.map((song) => (
        <SongCard key={song.id} queue={songs} song={song} />
      ))}
    </div>
  )
}

export default SongGrid
