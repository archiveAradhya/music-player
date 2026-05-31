import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongRow from '../components/SongRow.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

function Library() {
  const [playlistName, setPlaylistName] = useState('')
  const {
    createPlaylist,
    likedSongList,
    playlists,
    savedSongList,
    uploadedSongs,
  } = useLibrary()
  const { isLoggedIn } = useAuth()

  const handleCreatePlaylist = (event) => {
    event.preventDefault()
    createPlaylist(playlistName)
    setPlaylistName('')
  }

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-white/10 bg-white/[0.045] p-5 sm:p-7">
        <SectionHeader eyebrow="Library" title="Your WaveCloud" />
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <Metric label="Liked" value={likedSongList.length} />
          <Metric label="Saved" value={savedSongList.length} />
          <Metric label="Uploads" value={uploadedSongs.length} />
          <Metric label="Playlists" value={playlists.length} />
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader eyebrow="Playlists" title="Create and manage playlists" />
        {isLoggedIn ? (
          <form onSubmit={handleCreatePlaylist} className="flex gap-2">
            <input
              value={playlistName}
              onChange={(event) => setPlaylistName(event.target.value)}
              placeholder="New playlist name"
              className="field-input"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
            >
              Create
            </button>
          </form>
        ) : (
          <p className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm text-stone-300">
            <Link to="/login" className="font-bold text-orange-200 hover:text-white">
              Login
            </Link>{' '}
            to create playlists.
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-3">
          {playlists.map((playlist) => (
            <Link
              key={playlist.id}
              to={`/playlist/${playlist.id}`}
              className="rounded-lg border border-white/10 bg-white/[0.045] p-5 text-left transition hover:-translate-y-1 hover:border-orange-300/30 hover:bg-white/[0.07]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-orange-300 to-rose-500 text-black">
                <Icon name="album" className="h-6 w-6" />
              </span>
              <span className="mt-5 block text-xl font-black text-white">
                {playlist.name}
              </span>
              <span className="mt-2 block text-sm leading-6 text-stone-400">
                {playlist.description}
              </span>
              <span className="mt-4 block text-xs font-bold uppercase text-orange-200/70">
                {playlist.songIds.length} songs
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SongList emptyText="No liked songs yet" songs={likedSongList} title="Liked Songs" />
      <SongList emptyText="No saved songs yet" songs={savedSongList} title="Saved Songs" />
      <SongList emptyText="No uploads yet" songs={uploadedSongs} title="Uploads" />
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

function SongList({ emptyText, songs, title }) {
  return (
    <section className="space-y-4">
      <SectionHeader eyebrow="Collection" title={title} />
      {songs.length ? (
        <div className="space-y-2">
          {songs.map((song) => (
            <SongRow key={song.id} queue={songs} song={song} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-8 text-center text-sm text-stone-500">
          {emptyText}
        </div>
      )}
    </section>
  )
}

export default Library
