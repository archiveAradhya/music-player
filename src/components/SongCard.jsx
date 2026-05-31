import { Link, useNavigate } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { formatCount } from '../utils/library.js'
import Icon from './Icon.jsx'
import LikeButton from './LikeButton.jsx'
import SongArtwork from './SongArtwork.jsx'
import Waveform from './Waveform.jsx'

function SongCard({ queue, song }) {
  const navigate = useNavigate()
  const {
    comments,
    likedSongs,
    savedSongs,
    toggleLike,
    toggleSave,
  } = useLibrary()
  const { activeSong, isPlaying, playSong, togglePlay } = usePlayer()
  const isActive = activeSong?.id === song.id

  const handlePlay = () => {
    if (isActive) {
      togglePlay()
      return
    }
    playSong(song, queue)
  }

  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] transition duration-300 hover:-translate-y-1 hover:border-orange-300/30 hover:bg-white/[0.07]">
      <div className="relative">
        <SongArtwork song={song} />
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-0 transition group-hover:opacity-100">
          <button
            type="button"
            onClick={handlePlay}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-black shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition hover:bg-orange-100"
            aria-label={isActive && isPlaying ? 'Pause track' : 'Play track'}
            title={isActive && isPlaying ? 'Pause track' : 'Play track'}
          >
            <Icon
              name={isActive && isPlaying ? 'pause' : 'play'}
              className="h-5 w-5"
            />
          </button>
          <div className="flex gap-2">
            <LikeButton
              active={Boolean(savedSongs[song.id])}
              onClick={() => toggleSave(song.id)}
              type="save"
            />
            <LikeButton
              active={Boolean(likedSongs[song.id])}
              onClick={() => toggleLike(song.id)}
            />
          </div>
        </div>
      </div>
      <div className="space-y-4 p-4">
        <div className="min-w-0">
          <Link
            to={`/song/${song.id}`}
            className="block max-w-full truncate text-left text-lg font-bold text-white transition hover:text-orange-200"
          >
            {song.title}
          </Link>
          <button
            type="button"
            onClick={() => navigate(`/artist/${encodeURIComponent(song.artist)}`)}
            className="mt-1 block max-w-full truncate text-left text-sm text-stone-400 transition hover:text-white"
          >
            {song.artist}
          </button>
        </div>
        <Waveform bars={song.waveform} progress={isActive ? 44 : 0} size="sm" />
        <div className="flex items-center justify-between gap-3 text-xs font-semibold text-stone-500">
          <span className="rounded-md bg-white/[0.05] px-2 py-1 text-orange-200">
            {song.language} / {song.category}
          </span>
          <span>{formatCount(song.plays)} plays</span>
          <span className="inline-flex items-center gap-1">
            <Icon name="comment" className="h-3.5 w-3.5" />
            {comments[song.id]?.length ?? 0}
          </span>
        </div>
      </div>
    </article>
  )
}

export default SongCard
