import { useState } from 'react'
import Icon from './Icon.jsx'

function SongArtwork({ song, size = 'md' }) {
  const [imageFailed, setImageFailed] = useState(false)
  const colors = song.coverColors ?? ['#ff7a18', '#16110d', '#f43f5e']
  const dimensionClass =
    size === 'sm'
      ? 'h-14 w-14'
      : size === 'lg'
        ? 'aspect-square w-full'
        : 'aspect-square w-full'
  const canShowImage = song.cover && !imageFailed

  return (
    <div
      className={`song-art relative overflow-hidden rounded-lg border border-white/10 ${dimensionClass}`}
      style={{
        '--cover-a': colors[0],
        '--cover-b': colors[1],
        '--cover-c': colors[2],
      }}
    >
      {canShowImage ? (
        <img
          src={song.cover}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
      <div className="absolute inset-0 art-lines" />
      <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/35 text-white backdrop-blur">
        <Icon name="wave" className="h-5 w-5" />
      </div>
      <div className="absolute bottom-3 left-3 right-3 min-w-0">
        <p className="truncate text-sm font-bold text-white">{song.title}</p>
        <p className="truncate text-xs text-orange-100/80">{song.artist}</p>
      </div>
    </div>
  )
}

export default SongArtwork
