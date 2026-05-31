import { categories } from '../data/songs.js'

export function matchesSongQuery(song, query) {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return true

  return [
    song.title,
    song.artist,
    song.category,
    song.language,
    song.mood,
    ...(song.tags ?? []),
  ]
    .join(' ')
    .toLowerCase()
    .includes(normalizedQuery)
}

export function getCategorySongs(allSongs, category) {
  if (!category || category === 'All') return allSongs

  if (['Hindi', 'English', 'Tamil'].includes(category)) {
    return allSongs.filter((song) => song.language === category)
  }

  if (category === 'Trending') {
    return allSongs.filter(
      (song) => song.category === 'Trending' || song.tags?.includes('Trending'),
    )
  }

  if (category === 'New Releases') {
    return allSongs.filter(
      (song) =>
        song.category === 'New Releases' || song.tags?.includes('New Releases'),
    )
  }

  return allSongs.filter(
    (song) => song.category === category || song.tags?.includes(category),
  )
}

export function getArtistSongs(allSongs, artistName) {
  return allSongs.filter((song) => song.artist === artistName)
}

export function findSong(allSongs, songId) {
  return allSongs.find((song) => song.id === songId) ?? allSongs[0] ?? null
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

export function formatCount(value) {
  if (typeof value === 'string') return value
  if (!Number.isFinite(value)) return '0'
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return `${value}`
}

export function createWaveform(seed = '') {
  const values = []
  let hash = 0

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(index)
    hash |= 0
  }

  for (let index = 0; index < 18; index += 1) {
    const value = Math.abs(Math.sin(hash + index * 1.7))
    values.push(Math.round(24 + value * 72))
  }

  return values
}

export function buildSongSearchUrl(query) {
  return query ? `/explore?q=${encodeURIComponent(query)}` : '/explore'
}

export function getRecommendedSongs(allSongs, likedSongs) {
  const likedSongList = allSongs.filter((song) => likedSongs[song.id])
  const likedCategories = new Set(likedSongList.map((song) => song.category))
  const likedLanguages = new Set(likedSongList.map((song) => song.language))

  if (!likedSongList.length) {
    return allSongs.filter((song) => song.category === 'Trending').slice(0, 8)
  }

  return allSongs
    .filter((song) => !likedSongs[song.id])
    .map((song) => {
      const categoryScore = likedCategories.has(song.category) ? 2 : 0
      const languageScore = likedLanguages.has(song.language) ? 3 : 0
      const tagScore = categories.some(
        (category) =>
          likedCategories.has(category) && song.tags?.includes(category),
      )
        ? 1
        : 0

      return { score: categoryScore + languageScore + tagScore, song }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.song)
    .slice(0, 8)
}
