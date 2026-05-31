import { Link } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import Icon from './Icon.jsx'
import LikeButton from './LikeButton.jsx'
import SongArtwork from './SongArtwork.jsx'
import Waveform from './Waveform.jsx'

function SongRow({ onRemove, queue, song }) {
  const { likedSongs, savedSongs, toggleLike, toggleSave } = useLibrary()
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
    <div className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-2 transition hover:border-orange-300/25 hover:bg-white/[0.065] sm:grid-cols-[56px_minmax(0,1fr)_140px_auto]">
      <SongArtwork song={song} size="sm" />
      <div className="min-w-0">
        <Link
          to={`/song/${song.id}`}
          className="block max-w-full truncate text-left text-sm font-bold text-white transition hover:text-orange-200"
        >
          {song.title}
        </Link>
        <p className="mt-1 truncate text-xs text-stone-400">
          {song.artist} / {song.language}
        </p>
      </div>
      <div className="hidden sm:block">
        <Waveform
          bars={song.waveform.slice(0, 10)}
          progress={isActive ? 50 : 0}
          size="sm"
        />
      </div>
      <div className="flex items-center gap-2">
        {onRemove ? (
          <button
            type="button"
            onClick={() => onRemove(song.id)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-300 transition hover:bg-rose-400/14 hover:text-rose-200"
            aria-label="Remove from playlist"
            title="Remove from playlist"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        ) : null}
        <LikeButton
          active={Boolean(savedSongs[song.id])}
          onClick={() => toggleSave(song.id)}
          type="save"
        />
        <LikeButton
          active={Boolean(likedSongs[song.id])}
          onClick={() => toggleLike(song.id)}
        />
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-black transition hover:bg-orange-100"
          aria-label={isActive && isPlaying ? 'Pause track' : 'Play track'}
          title={isActive && isPlaying ? 'Pause track' : 'Play track'}
        >
          <Icon
            name={isActive && isPlaying ? 'pause' : 'play'}
            className="h-4 w-4"
          />
        </button>
      </div>
    </div>
  )
}

export default SongRow
