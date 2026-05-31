function Waveform({ animated = false, bars = [], progress = 0, size = 'md' }) {
  const heightClass = size === 'sm' ? 'h-9' : size === 'lg' ? 'h-20' : 'h-14'

  return (
    <div className={`flex ${heightClass} items-end gap-1`} aria-hidden="true">
      {bars.map((bar, index) => {
        const barProgress = ((index + 1) / bars.length) * 100
        const isActive = progress >= barProgress

        return (
          <span
            key={`${bar}-${index}`}
            className={`w-full min-w-1 rounded-sm transition duration-300 ${
              isActive
                ? 'bg-gradient-to-t from-orange-500 to-orange-200'
                : 'bg-white/14'
            } ${animated ? 'wave-pulse' : ''}`}
            style={{
              animationDelay: `${index * 45}ms`,
              height: `${Math.max(16, bar)}%`,
            }}
          />
        )
      })}
    </div>
  )
}

export default Waveform
