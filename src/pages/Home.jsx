import { Link } from 'react-router-dom'
import CategoryTabs from '../components/CategoryTabs.jsx'
import Icon from '../components/Icon.jsx'
import LikeButton from '../components/LikeButton.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SongArtwork from '../components/SongArtwork.jsx'
import SongGrid from '../components/SongGrid.jsx'
import Waveform from '../components/Waveform.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { getCategorySongs } from '../utils/library.js'

function Home() {
  const { allSongs, likedSongs, recommendations, toggleLike } = useLibrary()
  const { activeSong, isPlaying, playSong } = usePlayer()
  const trendingSongs = getCategorySongs(allSongs, 'Trending')
  const newSongs = getCategorySongs(allSongs, 'New Releases')
  const heroSong = trendingSongs[0] ?? allSongs[0]

  return (
    <div className="space-y-8">
      <section className="grid gap-5 rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.085] via-white/[0.035] to-orange-500/[0.08] p-4 shadow-[0_28px_90px_rgba(0,0,0,0.34)] sm:p-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:p-8">
        <div className="flex min-h-[420px] flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase text-orange-200/75">
              WaveCloud Select
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-white sm:text-6xl">
              A sharper stream for independent sound.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-stone-300 sm:text-lg">
              Discover Hindi, English, and Tamil tracks with local likes,
              comments, playlists, and uploads.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => playSong(heroSong, trendingSongs)}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-sm font-black text-black transition hover:bg-orange-100"
              >
                <Icon name="play" className="h-5 w-5" />
                Play Featured
              </button>
              <LikeButton
                active={Boolean(likedSongs[heroSong.id])}
                onClick={() => toggleLike(heroSong.id)}
              />
              <Link
                to={`/song/${heroSong.id}`}
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-5 text-sm font-bold text-stone-200 transition hover:border-white/20 hover:bg-white/[0.08]"
              >
                Open Track
                <Icon name="chevronRight" className="h-4 w-4" />
              </Link>
            </div>
            <div className="max-w-3xl">
              <Waveform
                animated={activeSong?.id === heroSong.id && isPlaying}
                bars={heroSong.waveform}
                progress={activeSong?.id === heroSong.id ? 38 : 0}
                size="lg"
              />
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <SongArtwork song={heroSong} size="lg" />
          <div className="mt-4 min-w-0">
            <p className="truncate text-2xl font-black text-white">
              {heroSong.title}
            </p>
            <Link
              to={`/artist/${encodeURIComponent(heroSong.artist)}`}
              className="mt-1 block truncate text-left text-sm font-semibold text-orange-200 transition hover:text-white"
            >
              {heroSong.artist}
            </Link>
          </div>
        </div>
      </section>

      <CategoryTabs />

      <section className="space-y-4">
        <SectionHeader eyebrow="Local Intelligence" title="Recommended For You" />
        <SongGrid songs={recommendations} />
      </section>

      <section className="space-y-4">
        <SectionHeader eyebrow="Popular now" title="Trending on WaveCloud" />
        <SongGrid songs={trendingSongs.slice(0, 8)} />
      </section>

      <section className="space-y-4">
        <SectionHeader eyebrow="Fresh" title="New Releases" />
        <SongGrid songs={newSongs.slice(0, 8)} />
      </section>
    </div>
  )
}

export default Home
