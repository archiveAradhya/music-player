import Icon from './Icon.jsx'

function LikeButton({ active, className = '', onClick, type = 'heart' }) {
  const label = type === 'save' ? 'Save song' : active ? 'Unlike song' : 'Like song'
  const icon = type === 'save' ? 'bookmark' : 'heart'

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 ${
        active
          ? 'border-orange-300/40 bg-orange-400/18 text-orange-200'
          : 'border-white/10 bg-black/30 text-stone-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white'
      } ${className}`}
    >
      <Icon name={icon} className="h-5 w-5" filled={active} />
    </button>
  )
}

export default LikeButton
