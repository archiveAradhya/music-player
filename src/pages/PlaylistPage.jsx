import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongRow from '../components/SongRow.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'

function PlaylistPage() {
  const { playlistId } = useParams()
  const {
    allSongs,
    deletePlaylist,
    playlists,
    removeSongFromPlaylist,
  } = useLibrary()
  const { playSong } = usePlayer()
  const playlist = playlists.find((item) => item.id === playlistId) ?? playlists[0]
  const playlistSongs =
    playlist?.songIds
      .map((songId) => allSongs.find((song) => song.id === songId))
      .filter(Boolean) ?? []
  const leadSong = playlistSongs[0]

  if (!playlist) {
    return (
      <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
        Playlist not found
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-white/10 bg-gradient-to-br from-orange-500/[0.14] to-white/[0.04] p-5 sm:p-7">
        <p className="text-[11px] font-bold uppercase text-orange-200/70">
          Playlist
        </p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">
          {playlist.name}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-300">
          {playlist.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {leadSong ? (
            <button
              type="button"
              onClick={() => playSong(leadSong, playlistSongs)}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
            >
              <Icon name="play" className="h-5 w-5" />
              Play Playlist
            </button>
          ) : null}
          {playlist.userCreated ? (
            <Link
              to="/library"
              onClick={() => deletePlaylist(playlist.id)}
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-rose-300/25 bg-rose-400/10 px-5 text-sm font-black text-rose-100 transition hover:bg-rose-400/16"
            >
              <Icon name="trash" className="h-5 w-5" />
              Delete
            </Link>
          ) : null}
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader eyebrow="Tracks" title={`${playlistSongs.length} songs`} />
        {playlistSongs.length ? (
          <div className="space-y-2">
            {playlistSongs.map((song) => (
              <SongRow
                key={song.id}
                onRemove={(songId) => removeSongFromPlaylist(playlist.id, songId)}
                queue={playlistSongs}
                song={song}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
            Add songs from a song detail page
          </div>
        )}
      </section>
    </div>
  )
}

export default PlaylistPage
