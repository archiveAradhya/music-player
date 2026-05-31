import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { formatTime } from '../utils/library.js'
import Icon from './Icon.jsx'
import LikeButton from './LikeButton.jsx'
import SongArtwork from './SongArtwork.jsx'
import Waveform from './Waveform.jsx'

function BottomPlayer() {
  const { likedSongs, toggleLike } = useLibrary()
  const {
    activeSong,
    audioRef,
    changeVolume,
    currentTime,
    cycleRepeat,
    duration,
    handleEnded,
    isPlaying,
    nextTrack,
    playerError,
    previousTrack,
    repeatMode,
    seek,
    setCurrentTime,
    setDuration,
    shuffle,
    togglePlay,
    toggleShuffle,
    volume,
  } = usePlayer()

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0b0908]/94 backdrop-blur-2xl">
      <audio
        ref={audioRef}
        src={activeSong?.audioUrl}
        onEnded={handleEnded}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
      />
      {playerError ? (
        <div className="border-b border-orange-300/20 bg-orange-400/10 px-4 py-2 text-center text-xs text-orange-100">
          {playerError}
        </div>
      ) : null}
      <div className="mx-auto grid w-full max-w-[1480px] gap-3 px-4 py-3 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,560px)_minmax(240px,1fr)] lg:items-center lg:px-8">
        <div className="grid min-w-0 grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3">
          {activeSong ? <SongArtwork song={activeSong} size="sm" /> : null}
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">
              {activeSong?.title ?? 'WaveCloud'}
            </p>
            <p className="truncate text-xs text-stone-400">
              {activeSong?.artist ?? 'Select a track'}
            </p>
          </div>
          <LikeButton
            active={activeSong ? Boolean(likedSongs[activeSong.id]) : false}
            onClick={() => activeSong && toggleLike(activeSong.id)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={toggleShuffle}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition ${
                shuffle
                  ? 'border-orange-300/40 bg-orange-400/16 text-orange-100'
                  : 'border-white/10 bg-white/[0.04] text-stone-300 hover:bg-white/[0.08] hover:text-white'
              }`}
              aria-label="Shuffle"
              title="Shuffle"
            >
              <Icon name="shuffle" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={previousTrack}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-300 transition hover:bg-white/[0.08] hover:text-white"
              aria-label="Previous track"
              title="Previous track"
            >
              <Icon name="skipBack" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white text-black shadow-[0_18px_45px_rgba(255,255,255,0.16)] transition hover:bg-orange-100"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              <Icon name={isPlaying ? 'pause' : 'play'} className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={nextTrack}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-300 transition hover:bg-white/[0.08] hover:text-white"
              aria-label="Next track"
              title="Next track"
            >
              <Icon name="skipForward" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={cycleRepeat}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition ${
                repeatMode !== 'off'
                  ? 'border-orange-300/40 bg-orange-400/16 text-orange-100'
                  : 'border-white/10 bg-white/[0.04] text-stone-300 hover:bg-white/[0.08] hover:text-white'
              }`}
              aria-label="Repeat"
              title={`Repeat: ${repeatMode}`}
            >
              <Icon
                name={repeatMode === 'one' ? 'repeatOne' : 'repeat'}
                className="h-5 w-5"
              />
            </button>
          </div>
          <div className="grid grid-cols-[42px_minmax(0,1fr)_42px] items-center gap-2">
            <span className="text-xs tabular-nums text-stone-500">
              {formatTime(currentTime)}
            </span>
            <label className="relative block">
              {activeSong ? (
                <Waveform
                  bars={activeSong.waveform}
                  progress={progress}
                  size="sm"
                  animated={isPlaying}
                />
              ) : null}
              <input
                aria-label="Track progress"
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={Math.min(currentTime, duration || 0)}
                onChange={(event) => seek(Number(event.target.value))}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </label>
            <span className="text-right text-xs tabular-nums text-stone-500">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        <div className="hidden items-center justify-end gap-3 lg:flex">
          <Icon
            name={volume === 0 ? 'muted' : 'volume'}
            className="h-5 w-5 text-stone-400"
          />
          <input
            aria-label="Volume"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
            className="range-control max-w-44"
            style={{ '--range-progress': `${volume * 100}%` }}
          />
        </div>
      </div>
    </footer>
  )
}

export default BottomPlayer
