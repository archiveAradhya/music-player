/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useLibrary } from './LibraryContext.jsx'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const { allSongs } = useLibrary()
  const [queue, setQueue] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.82)
  const [shuffle, setShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState('off')
  const [playerError, setPlayerError] = useState('')

  const resolvedQueue = queue.length ? queue : allSongs
  const activeSong = resolvedQueue[activeIndex] ?? allSongs[0] ?? null

  const playSong = useCallback(
    (song, nextQueue = allSongs) => {
      const resolvedNextQueue = nextQueue.length ? nextQueue : allSongs
      const nextIndex = resolvedNextQueue.findIndex((item) => item.id === song.id)
      setQueue(resolvedNextQueue)
      setActiveIndex(nextIndex >= 0 ? nextIndex : 0)
      setIsPlaying(true)
      setPlayerError('')
    },
    [allSongs],
  )

  const togglePlay = useCallback(() => {
    if (!activeSong) return
    setIsPlaying((playing) => !playing)
  }, [activeSong])

  const nextTrack = useCallback(() => {
    if (!resolvedQueue.length) return

    setActiveIndex((index) => {
      if (shuffle && resolvedQueue.length > 1) {
        let nextIndex = index
        while (nextIndex === index) {
          nextIndex = Math.floor(Math.random() * resolvedQueue.length)
        }
        return nextIndex
      }

      const nextIndex = index + 1
      if (nextIndex >= resolvedQueue.length) {
        return repeatMode === 'all' ? 0 : index
      }
      return nextIndex
    })
    setIsPlaying(true)
  }, [repeatMode, resolvedQueue.length, shuffle])

  const previousTrack = useCallback(() => {
    const audio = audioRef.current
    if (!resolvedQueue.length) return

    if ((audio?.currentTime ?? 0) > 3) {
      if (audio) audio.currentTime = 0
      setCurrentTime(0)
      return
    }

    setActiveIndex((index) => (index - 1 + resolvedQueue.length) % resolvedQueue.length)
    setIsPlaying(true)
  }, [resolvedQueue.length])

  const seek = useCallback((time) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = time
    setCurrentTime(time)
  }, [])

  const changeVolume = useCallback((nextVolume) => {
    const normalizedVolume = Math.min(Math.max(nextVolume, 0), 1)
    setVolume(normalizedVolume)
  }, [])

  const toggleShuffle = useCallback(() => {
    setShuffle((enabled) => !enabled)
  }, [])

  const cycleRepeat = useCallback(() => {
    setRepeatMode((mode) => {
      if (mode === 'off') return 'all'
      if (mode === 'all') return 'one'
      return 'off'
    })
  }, [])

  const handleEnded = useCallback(() => {
    const audio = audioRef.current

    if (repeatMode === 'one') {
      if (audio) audio.currentTime = 0
      void audio?.play()
      return
    }

    const isLast = activeIndex >= resolvedQueue.length - 1
    if (isLast && repeatMode === 'off') {
      setIsPlaying(false)
      return
    }

    nextTrack()
  }, [activeIndex, nextTrack, repeatMode, resolvedQueue.length])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !activeSong) return

    if (!isPlaying) {
      audio.pause()
      return
    }

    void audio.play().catch(() => {
      setPlayerError('Playback was blocked. Tap play again to start the track.')
      setIsPlaying(false)
    })
  }, [activeSong, isPlaying])

  const value = useMemo(
    () => ({
      activeIndex,
      activeSong,
      audioRef,
      changeVolume,
      currentTime,
      cycleRepeat,
      duration,
      handleEnded,
      isPlaying,
      nextTrack,
      playSong,
      playerError,
      previousTrack,
      queue: resolvedQueue,
      repeatMode,
      seek,
      setCurrentTime,
      setDuration,
      shuffle,
      togglePlay,
      toggleShuffle,
      volume,
    }),
    [
      activeIndex,
      activeSong,
      changeVolume,
      currentTime,
      cycleRepeat,
      duration,
      handleEnded,
      isPlaying,
      nextTrack,
      playSong,
      playerError,
      previousTrack,
      repeatMode,
      resolvedQueue,
      seek,
      shuffle,
      togglePlay,
      toggleShuffle,
      volume,
    ],
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayer must be used inside PlayerProvider')
  }
  return context
}
