import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongRow from '../components/SongRow.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

function Profile() {
  const { isLoggedIn, logout, user } = useAuth()
  const {
    followedArtists,
    likedSongList,
    savedSongList,
    uploadedSongs,
  } = useLibrary()

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-white/10 bg-white/[0.045] p-6 text-center">
        <h1 className="text-3xl font-black text-white">Login required</h1>
        <p className="mt-3 text-sm text-stone-400">
          Sign in to see your WaveCloud profile.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
        >
          Login
        </Link>
      </div>
    )
  }

  const followedCount = Object.values(followedArtists).filter(Boolean).length
  const userUploads = uploadedSongs.filter((song) => song.ownerId === user.id)

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-white/10 bg-gradient-to-br from-orange-500/[0.14] to-white/[0.04] p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-white text-3xl font-black text-black">
              {user.name
                .split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase text-orange-200/70">
                User Profile
              </p>
              <h1 className="mt-2 text-4xl font-black text-white">{user.name}</h1>
              <p className="mt-1 text-sm text-stone-300">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-5 text-sm font-black text-stone-200 transition hover:bg-white/[0.08]"
          >
            <Icon name="logout" className="h-5 w-5" />
            Log out
          </button>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          <Metric label="Liked" value={likedSongList.length} />
          <Metric label="Saved" value={savedSongList.length} />
          <Metric label="Uploads" value={userUploads.length} />
          <Metric label="Following" value={followedCount} />
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader eyebrow="Your Uploads" title="Local submissions" />
        {userUploads.length ? (
          <div className="space-y-2">
            {userUploads.map((song) => (
              <div key={song.id} className="space-y-2">
                <SongRow queue={userUploads} song={song} />
                <p className="px-2 text-xs font-bold uppercase text-orange-200/70">
                  Status: {song.status}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-8 text-center text-sm text-stone-500">
            No uploads yet
          </div>
        )}
      </section>
    </div>
  )
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-4">
      <p className="text-3xl font-black text-white">{value}</p>
      <p className="mt-1 text-sm font-semibold text-stone-400">{label}</p>
    </div>
  )
}

export default Profile
