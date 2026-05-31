import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CommentSection from '../components/CommentSection.jsx'
import Icon from '../components/Icon.jsx'
import LikeButton from '../components/LikeButton.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongArtwork from '../components/SongArtwork.jsx'
import SongGrid from '../components/SongGrid.jsx'
import Waveform from '../components/Waveform.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { formatCount, getCategorySongs } from '../utils/library.js'

function SongDetail() {
  const { songId } = useParams()
  const [selectedPlaylist, setSelectedPlaylist] = useState('')
  const {
    addSongToPlaylist,
    allSongs,
    comments,
    getSong,
    likedSongs,
    playlists,
    savedSongs,
    toggleLike,
    toggleSave,
  } = useLibrary()
  const { activeSong, isPlaying, playSong } = usePlayer()
  const song = getSong(songId)

  if (!song) {
    return (
      <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-10 text-center text-sm text-stone-500">
        Song not found
      </div>
    )
  }

  const relatedSongs = getCategorySongs(allSongs, song.category).filter(
    (item) => item.id !== song.id,
  )
  const isActive = activeSong?.id === song.id

  const handlePlaylistAdd = () => {
    if (!selectedPlaylist) return
    addSongToPlaylist(selectedPlaylist, song.id)
  }

  return (
    <div className="space-y-8">
      <Link
        to="/explore"
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm font-bold text-stone-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
        Explore
      </Link>

      <section className="grid gap-6 rounded-lg border border-white/10 bg-white/[0.045] p-5 sm:p-7 lg:grid-cols-[360px_minmax(0,1fr)]">
        <SongArtwork song={song} size="lg" />
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase text-orange-200/70">
            {song.language} / {song.category}
          </p>
          <h1 className="mt-3 truncate text-4xl font-black text-white sm:text-6xl">
            {song.title}
          </h1>
          <Link
            to={`/artist/${encodeURIComponent(song.artist)}`}
            className="mt-3 inline-block text-left text-lg font-bold text-orange-200 transition hover:text-white"
          >
            {song.artist}
          </Link>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-300">
            {song.mood}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => playSong(song, [song, ...relatedSongs])}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
            >
              <Icon
                name={isActive && isPlaying ? 'pause' : 'play'}
                className="h-5 w-5"
              />
              Play
            </button>
            <LikeButton
              active={Boolean(likedSongs[song.id])}
              onClick={() => toggleLike(song.id)}
            />
            <LikeButton
              active={Boolean(savedSongs[song.id])}
              onClick={() => toggleSave(song.id)}
              type="save"
            />
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-stone-300">
              {formatCount(song.plays)} plays
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-stone-300">
              {formatCount(song.likes + (likedSongs[song.id] ? 1 : 0))} likes
            </span>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
            <select
              value={selectedPlaylist}
              onChange={(event) => setSelectedPlaylist(event.target.value)}
              className="field-input"
            >
              <option value="">Add to playlist</option>
              {playlists.map((playlist) => (
                <option key={playlist.id} value={playlist.id}>
                  {playlist.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handlePlaylistAdd}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-400/12 px-4 text-sm font-black text-orange-100 transition hover:bg-orange-400/18"
            >
              Add
            </button>
          </div>

          <div className="mt-8">
            <Waveform
              animated={isActive && isPlaying}
              bars={song.waveform}
              progress={isActive ? 45 : 0}
              size="lg"
            />
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <CommentSection songId={song.id} />
        <section className="space-y-4">
          <SectionHeader eyebrow="Related" title="More like this" />
          <SongGrid songs={relatedSongs.slice(0, 2)} />
          <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm text-stone-400">
            {comments[song.id]?.length ?? 0} comments stored locally
          </div>
        </section>
      </div>
    </div>
  )
}

export default SongDetail
