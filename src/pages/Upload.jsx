import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { categories } from '../data/songs.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

const languages = ['Hindi', 'English', 'Tamil']
const coverPalettes = [
  ['#ff7a18', '#18110b', '#f43f5e'],
  ['#fb923c', '#0f172a', '#22d3ee'],
  ['#f97316', '#111827', '#84cc16'],
  ['#fdba74', '#111111', '#a78bfa'],
]

function Upload() {
  const navigate = useNavigate()
  const { isLoggedIn, user } = useAuth()
  const { addUploadedSong } = useLibrary()
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [language, setLanguage] = useState('English')
  const [category, setCategory] = useState('New Releases')
  const [cover, setCover] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [duration, setDuration] = useState('')
  const [mood, setMood] = useState('')
  const [status, setStatus] = useState('')

  const coverColors = useMemo(() => {
    const seed = `${title}${artist}${category}${language}`
    const index =
      Math.abs(
        seed.split('').reduce((total, char) => total + char.charCodeAt(0), 0),
      ) % coverPalettes.length
    return coverPalettes[index]
  }, [artist, category, language, title])

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!isLoggedIn) {
      setStatus('Login before uploading music.')
      return
    }

    if (!title.trim() || !artist.trim() || !audioUrl.trim()) {
      setStatus('Add title, artist, and audio URL.')
      return
    }

    const song = addUploadedSong(
      {
        artist,
        audioUrl,
        category,
        cover,
        coverColors,
        duration,
        language,
        mood,
        title,
      },
      user,
    )
    navigate(`/song/${song.id}`)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-lg border border-white/10 bg-white/[0.045] p-5 sm:p-7">
        <SectionHeader eyebrow="Upload" title="Add music" />
        {!isLoggedIn ? (
          <div className="mt-5 rounded-lg border border-orange-300/20 bg-orange-400/10 p-4 text-sm text-orange-100">
            <Link to="/login" className="font-black text-white underline">
              Login
            </Link>{' '}
            to save uploaded songs in localStorage.
          </div>
        ) : null}
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <Field label="Song title">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="field-input"
            />
          </Field>
          <Field label="Artist">
            <input
              value={artist}
              onChange={(event) => setArtist(event.target.value)}
              className="field-input"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Language">
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="field-input"
              >
                {languages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Category">
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="field-input"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Cover image URL">
            <input
              value={cover}
              onChange={(event) => setCover(event.target.value)}
              placeholder="https://example.com/cover.jpg"
              className="field-input"
            />
          </Field>
          <Field label="Audio URL">
            <input
              value={audioUrl}
              onChange={(event) => setAudioUrl(event.target.value)}
              placeholder="https://example.com/song.mp3"
              className="field-input"
            />
          </Field>
          <Field label="Duration">
            <input
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              placeholder="3:42"
              className="field-input"
            />
          </Field>
          <Field label="Mood">
            <textarea
              value={mood}
              onChange={(event) => setMood(event.target.value)}
              className="field-input min-h-28 resize-y py-3"
            />
          </Field>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-300 via-orange-500 to-rose-500 px-5 text-sm font-black text-black transition hover:brightness-110"
          >
            <Icon name="cloud" className="h-5 w-5" />
            Submit Track
          </button>
          {status ? (
            <p className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-stone-300">
              {status}
            </p>
          ) : null}
        </form>
      </section>

      <aside className="h-fit rounded-lg border border-white/10 bg-white/[0.045] p-5">
        <div
          className="song-art relative aspect-square overflow-hidden rounded-lg border border-white/10"
          style={{
            '--cover-a': coverColors[0],
            '--cover-b': coverColors[1],
            '--cover-c': coverColors[2],
          }}
        >
          {cover ? (
            <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          <div className="absolute inset-0 art-lines" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="truncate text-xl font-black text-white">
              {title || 'Untitled'}
            </p>
            <p className="mt-1 truncate text-sm text-orange-100/80">
              {artist || 'Artist'} / {language}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-stone-400">
          Uploads are local-only and start as pending. Use the Admin panel to
          approve, reject, or delete them.
        </p>
      </aside>
    </div>
  )
}

function Field({ children, label }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-stone-300">{label}</span>
      {children}
    </label>
  )
}

export default Upload
