import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

function Logo({ to = '/' }) {
  return (
    <Link
      to={to}
      className="group flex min-w-fit items-center gap-3 rounded-lg px-1 py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-orange-300 via-orange-500 to-rose-500 text-black shadow-[0_18px_45px_rgba(249,115,22,0.24)]">
        <Icon name="cloud" className="h-6 w-6" />
      </span>
      <span className="leading-none">
        <span className="block text-lg font-black text-white">WaveCloud</span>
        <span className="mt-1 block text-[11px] font-semibold uppercase text-orange-200/70">
          Streaming
        </span>
      </span>
    </Link>
  )
}

export default Logo
