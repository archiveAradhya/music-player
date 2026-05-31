import {
  Album,
  ArrowLeft,
  BarChart3,
  Bookmark,
  ChevronRight,
  Cloud,
  Heart,
  Home,
  Library,
  ListMusic,
  LogIn,
  LogOut,
  MessageCircle,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Search,
  Send,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
  Trash2,
  Upload,
  User,
  UserPlus,
  Volume2,
  VolumeX,
  Wand2,
  Waves,
  X,
} from 'lucide-react'

const ICONS = {
  album: Album,
  arrowLeft: ArrowLeft,
  bookmark: Bookmark,
  chart: BarChart3,
  chevronRight: ChevronRight,
  cloud: Cloud,
  comment: MessageCircle,
  heart: Heart,
  home: Home,
  library: Library,
  list: ListMusic,
  login: LogIn,
  logout: LogOut,
  music: Music,
  muted: VolumeX,
  pause: Pause,
  play: Play,
  repeat: Repeat,
  repeatOne: Repeat1,
  search: Search,
  send: Send,
  shuffle: Shuffle,
  skipBack: SkipBack,
  skipForward: SkipForward,
  spark: Sparkles,
  trash: Trash2,
  upload: Upload,
  user: User,
  userPlus: UserPlus,
  volume: Volume2,
  volumeLow: Volume2,
  wand: Wand2,
  wave: Waves,
  x: X,
}

function Icon({ name, className = 'h-5 w-5', filled = false }) {
  const LucideIcon = ICONS[name] ?? Music

  return (
    <LucideIcon
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      focusable="false"
      strokeWidth={1.8}
    />
  )
}

export default Icon
