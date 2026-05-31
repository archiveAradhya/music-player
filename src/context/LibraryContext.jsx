/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'
import { songs as catalogSongs, starterPlaylists } from '../data/songs.js'
import { useLocalStorageState } from '../hooks/useLocalStorageState.js'
import {
  createWaveform,
  findSong,
  getRecommendedSongs,
  matchesSongQuery,
} from '../utils/library.js'

const LibraryContext = createContext(null)

const defaultComments = {
  'neon-safar': [
    {
      id: 'comment-1',
      author: 'WaveCloud Listener',
      createdAt: '2026-05-20T10:00:00.000Z',
      text: 'That hook lands perfectly over the synth line.',
    },
  ],
}

export function LibraryProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [uploadedSongs, setUploadedSongs] = useLocalStorageState(
    'wavecloud.uploads',
    [],
  )
  const [likedSongs, setLikedSongs] = useLocalStorageState(
    'wavecloud.likes',
    {},
  )
  const [savedSongs, setSavedSongs] = useLocalStorageState(
    'wavecloud.saved',
    {},
  )
  const [comments, setComments] = useLocalStorageState(
    'wavecloud.comments',
    defaultComments,
  )
  const [playlists, setPlaylists] = useLocalStorageState(
    'wavecloud.playlists',
    starterPlaylists,
  )
  const [followedArtists, setFollowedArtists] = useLocalStorageState(
    'wavecloud.followedArtists',
    {},
  )

  const visibleUploads = useMemo(
    () => uploadedSongs.filter((song) => song.status !== 'rejected'),
    [uploadedSongs],
  )
  const allSongs = useMemo(
    () => [...visibleUploads, ...catalogSongs],
    [visibleUploads],
  )
  const searchResults = useMemo(
    () => allSongs.filter((song) => matchesSongQuery(song, searchQuery)),
    [allSongs, searchQuery],
  )
  const likedSongList = useMemo(
    () => allSongs.filter((song) => likedSongs[song.id]),
    [allSongs, likedSongs],
  )
  const savedSongList = useMemo(
    () => allSongs.filter((song) => savedSongs[song.id]),
    [allSongs, savedSongs],
  )
  const recommendations = useMemo(
    () => getRecommendedSongs(allSongs, likedSongs),
    [allSongs, likedSongs],
  )

  const addUploadedSong = (draft, user) => {
    const title = draft.title.trim()
    const artist = draft.artist.trim()
    const uploadedSong = {
      id: `upload-${Date.now()}`,
      artist,
      artistBio: 'Independent artist on WaveCloud.',
      audioUrl: draft.audioUrl.trim(),
      category: draft.category,
      cover: draft.cover.trim(),
      coverColors: draft.coverColors,
      duration: draft.duration?.trim() || '0:00',
      language: draft.language,
      likes: 0,
      mood: draft.mood?.trim() || 'Independent upload',
      ownerId: user?.id ?? 'guest',
      plays: 0,
      release: '2026',
      status: 'pending',
      tags: [draft.category, draft.language, 'New Releases'],
      title,
      waveform: createWaveform(`${title}-${artist}`),
    }

    setUploadedSongs((songs) => [uploadedSong, ...songs])
    return uploadedSong
  }

  const updateUploadStatus = (songId, status) => {
    setUploadedSongs((songs) =>
      songs.map((song) => (song.id === songId ? { ...song, status } : song)),
    )
  }

  const deleteUploadedSong = (songId) => {
    setUploadedSongs((songs) => songs.filter((song) => song.id !== songId))
  }

  const toggleLike = (songId) => {
    setLikedSongs((currentLikes) => ({
      ...currentLikes,
      [songId]: !currentLikes[songId],
    }))
  }

  const toggleSave = (songId) => {
    setSavedSongs((currentSaved) => ({
      ...currentSaved,
      [songId]: !currentSaved[songId],
    }))
  }

  const addComment = (songId, message, user) => {
    const text = message.trim()
    if (!text) return

    setComments((currentComments) => ({
      ...currentComments,
      [songId]: [
        {
          id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}`,
          author: user?.name ?? 'WaveCloud Listener',
          createdAt: new Date().toISOString(),
          text,
        },
        ...(currentComments[songId] ?? []),
      ],
    }))
  }

  const createPlaylist = (name) => {
    const trimmedName = name.trim()
    if (!trimmedName) return null

    const playlist = {
      id: `playlist-${Date.now()}`,
      description: 'Custom WaveCloud playlist.',
      name: trimmedName,
      songIds: [],
      userCreated: true,
    }

    setPlaylists((currentPlaylists) => [playlist, ...currentPlaylists])
    return playlist
  }

  const deletePlaylist = (playlistId) => {
    setPlaylists((currentPlaylists) =>
      currentPlaylists.filter((playlist) => playlist.id !== playlistId),
    )
  }

  const addSongToPlaylist = (playlistId, songId) => {
    setPlaylists((currentPlaylists) =>
      currentPlaylists.map((playlist) => {
        if (playlist.id !== playlistId || playlist.songIds.includes(songId)) {
          return playlist
        }
        return { ...playlist, songIds: [songId, ...playlist.songIds] }
      }),
    )
  }

  const removeSongFromPlaylist = (playlistId, songId) => {
    setPlaylists((currentPlaylists) =>
      currentPlaylists.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              songIds: playlist.songIds.filter((id) => id !== songId),
            }
          : playlist,
      ),
    )
  }

  const toggleFollow = (artistName) => {
    setFollowedArtists((currentFollows) => ({
      ...currentFollows,
      [artistName]: !currentFollows[artistName],
    }))
  }

  const getSong = (songId) => findSong(allSongs, songId)

  const value = {
    addComment,
    addSongToPlaylist,
    addUploadedSong,
    allSongs,
    comments,
    createPlaylist,
    deletePlaylist,
    deleteUploadedSong,
    followedArtists,
    getSong,
    likedSongList,
    likedSongs,
    playlists,
    recommendations,
    removeSongFromPlaylist,
    savedSongList,
    savedSongs,
    searchQuery,
    searchResults,
    setSearchQuery,
    toggleFollow,
    toggleLike,
    toggleSave,
    updateUploadStatus,
    uploadedSongs,
  }

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  )
}

export function useLibrary() {
  const context = useContext(LibraryContext)
  if (!context) {
    throw new Error('useLibrary must be used inside LibraryProvider')
  }
  return context
}
