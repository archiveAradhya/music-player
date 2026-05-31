import { useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongRow from '../components/SongRow.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { formatCount, getArtistSongs } from '../utils/library.js'

function ArtistProfile() {
  const { artistName } = useParams()
  const {
    allSongs,
    followedArtists,
    toggleFollow,
  } = useLibrary()
  const { playSong } = usePlayer()
  const resolvedArtist = decodeURIComponent(artistName ?? allSongs[0]?.artist ?? '')
  const artistSongs = getArtistSongs(allSongs, resolvedArtist)
  const leadSong = artistSongs[0] ?? allSongs[0]
  const followers = 42000 + artistSongs.length * 3800
  const isFollowing = Boolean(followedArtists[resolvedArtist])

  return (
    <div className="space-y-8">
      <section
        className="relative overflow-hidden rounded-lg border border-white/10 p-6 sm:p-8"
        style={{
          background: `linear-gradient(135deg, ${(leadSong?.coverColors?.[0] ?? '#f97316')}44, rgba(255,255,255,0.04)), #0b0908`,
        }}
      >
        <div className="relative z-10 grid gap-6 lg:grid-cols-[160px_minmax(0,1fr)_auto] lg:items-end">
          <div className="flex aspect-square w-36 items-center justify-center rounded-lg border border-white/15 bg-black/30 text-5xl font-black text-white shadow-[0_26px_70px_rgba(0,0,0,0.34)] sm:w-40">
            {resolvedArtist
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase text-orange-100/75">
              Artist Profile
            </p>
            <h1 className="mt-3 truncate text-4xl font-black text-white sm:text-6xl">
              {resolvedArtist}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-orange-50/75">
              {leadSong?.artistBio ?? 'Independent artist on WaveCloud.'}
            </p>
            <p className="mt-3 text-sm font-bold text-orange-100">
              {formatCount(followers + (isFollowing ? 1 : 0))} followers
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {leadSong ? (
              <button
                type="button"
                onClick={() => playSong(leadSong, artistSongs)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
              >
                <Icon name="play" className="h-5 w-5" />
                Play Artist
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => toggleFollow(resolvedArtist)}
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-black transition ${
                isFollowing
                  ? 'border border-orange-300/35 bg-orange-400/14 text-orange-100'
                  : 'bg-gradient-to-r from-orange-300 to-orange-600 text-black'
              }`}
            >
              <Icon name="userPlus" className="h-5 w-5" />
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader eyebrow="Tracks" title={`${artistSongs.length} songs`} />
        {artistSongs.length ? (
          <div className="space-y-2">
            {artistSongs.map((song) => (
              <SongRow key={song.id} queue={artistSongs} song={song} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
            No songs by this artist
          </div>
        )}
      </section>
    </div>
  )
}

export default ArtistProfile
