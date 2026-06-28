/* Lucide-style line icons, transcribed from the design source so the
   restyle stays pixel-faithful. Each takes size/stroke/color props. */

const base = (size, stroke, sw = 1.7) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke,
  strokeWidth: sw,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
})

export const SearchIcon = ({ size = 16, color = '#8a93ab' }) => (
  <svg {...base(size, color)}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)

export const UsersIcon = ({ size = 15, color = '#eccd72' }) => (
  <svg {...base(size, color)}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

export const BellIcon = ({ size = 15, color = '#eccd72' }) => (
  <svg {...base(size, color)}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
)

export const MailIcon = ({ size = 15, color = '#eccd72' }) => (
  <svg {...base(size, color)}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
)

export const FlameIcon = ({ size = 15, color = '#eccd72' }) => (
  <svg {...base(size, color)}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
)

export const PinIcon = ({ size = 12, color = '#8a93ab' }) => (
  <svg {...base(size, color)}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

/* ---- Workspace icons (stroke width 1.5, larger) ---- */

export const CrownIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <path d="m3 7 4.5 3.5L12 4l4.5 6.5L21 7l-2 12H5z" />
    <path d="M5 21h14" />
  </svg>
)

export const FunnelIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
)

export const BuildingIcon = ({ size = 44, color, sw = 1.5 }) => (
  <svg {...base(size, color, sw)}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
  </svg>
)

export const CoinIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
    <path d="M12 6v2M12 16v2" />
  </svg>
)

export const ChatIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
  </svg>
)

export const ChartIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9M13 17V5M8 17v-3" />
  </svg>
)

export const TeamIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <path d="M18 21a8 8 0 0 0-16 0" />
    <circle cx="10" cy="8" r="5" />
    <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
  </svg>
)

export const WrenchIcon = ({ size = 44, color }) => (
  <svg {...base(size, color, 1.5)}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
)
