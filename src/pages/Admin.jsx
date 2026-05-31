import SectionHeader from '../components/SectionHeader.jsx'
import SongArtwork from '../components/SongArtwork.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

function Admin() {
  const {
    deleteUploadedSong,
    updateUploadStatus,
    uploadedSongs,
  } = useLibrary()

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-white/10 bg-white/[0.045] p-5 sm:p-7">
        <SectionHeader eyebrow="Admin" title="Upload moderation" />
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-400">
          This is a localStorage-only admin panel for demo moderation. Approve,
          reject, or delete uploaded songs without any backend.
        </p>
      </section>

      {uploadedSongs.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {uploadedSongs.map((song) => (
            <article
              key={song.id}
              className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4 sm:grid-cols-[120px_minmax(0,1fr)]"
            >
              <SongArtwork song={song} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-xl font-black text-white">
                      {song.title}
                    </h2>
                    <p className="mt-1 truncate text-sm text-stone-400">
                      {song.artist} / {song.language} / {song.category}
                    </p>
                  </div>
                  <span className="rounded-md border border-orange-300/20 bg-orange-400/10 px-2 py-1 text-xs font-black uppercase text-orange-100">
                    {song.status}
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-400">
                  {song.audioUrl}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateUploadStatus(song.id, 'approved')}
                    className="h-10 rounded-lg bg-emerald-300 px-4 text-sm font-black text-black transition hover:brightness-110"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateUploadStatus(song.id, 'rejected')}
                    className="h-10 rounded-lg border border-rose-300/30 bg-rose-400/12 px-4 text-sm font-black text-rose-100 transition hover:bg-rose-400/18"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteUploadedSong(song.id)}
                    className="h-10 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm font-black text-stone-200 transition hover:bg-white/[0.08]"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
          No uploaded songs to moderate
        </div>
      )}
    </div>
  )
}

export default Admin
