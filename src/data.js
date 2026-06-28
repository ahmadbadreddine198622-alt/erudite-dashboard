/* Dashboard data. The KPI counts and listings are placeholders that mirror
   the design spec — in a real Erudite deployment these bind to live queries.
   Each workspace carries its own jewel-tone "case" palette. */

import {
  UsersIcon,
  BellIcon,
  MailIcon,
  FlameIcon,
  CrownIcon,
  FunnelIcon,
  BuildingIcon,
  CoinIcon,
  ChatIcon,
  ChartIcon,
  TeamIcon,
  WrenchIcon,
} from './icons.jsx'

/* status-chip palettes for the KPI row */
const chip = {
  green: {
    background: 'rgba(45,212,167,.10)',
    border: '1px solid rgba(45,212,167,.24)',
    color: '#54e0b5',
    dot: '#2dd4a7',
  },
  gold: {
    background: 'rgba(212,175,55,.10)',
    border: '1px solid rgba(212,175,55,.26)',
    color: '#eccd72',
    dot: '#d4af37',
  },
  violet: {
    background: 'rgba(139,92,246,.12)',
    border: '1px solid rgba(139,92,246,.28)',
    color: '#b79bff',
    dot: '#8b5cf6',
  },
  muted: {
    background: 'rgba(255,255,255,.04)',
    border: '1px solid rgba(255,255,255,.09)',
    color: '#8a93ab',
    dot: '#5d6680',
  },
}

/* KPI cells. `key` maps to the live-count fields supplied by <App>. */
export const KPIS = [
  { key: 'active', label: 'ACTIVE', Icon: UsersIcon, chip: chip.green, note: '+12 today' },
  { key: 'reminders', label: 'REMINDERS', Icon: BellIcon, chip: chip.gold, note: '8 due now' },
  { key: 'unread', label: 'UNREAD', Icon: MailIcon, chip: chip.violet, note: '5 new replies' },
  { key: 'hot', label: 'HOT', Icon: FlameIcon, chip: chip.muted, note: 'none flagged' },
]

/* Eight workspace tiles, each lit in its own colour. */
export const WORKSPACES = [
  {
    title: 'CEO & Admin',
    sub: 'Command & oversight',
    Icon: CrownIcon,
    stroke: '#f0d98a',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#3a2f12,#1a1407)',
    caseBorder: 'rgba(212,175,55,.30)',
    aura: 'rgba(212,175,55,.55)',
    auraHover: 'rgba(212,175,55,.30)',
  },
  {
    title: 'Leads & Pipeline',
    sub: 'Track & convert',
    Icon: FunnelIcon,
    stroke: '#c4b1ff',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#241a44,#120c25)',
    caseBorder: 'rgba(212,175,55,.24)',
    aura: 'rgba(139,92,246,.62)',
    auraHover: 'rgba(139,92,246,.34)',
  },
  {
    title: 'Landlords & Listings',
    sub: 'Inventory & owners',
    Icon: BuildingIcon,
    stroke: '#f5c878',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#3d2a0f,#1e1407)',
    caseBorder: 'rgba(212,175,55,.28)',
    aura: 'rgba(240,169,59,.58)',
    auraHover: 'rgba(240,169,59,.34)',
  },
  {
    title: 'Deals & Money',
    sub: 'Close & collect',
    Icon: CoinIcon,
    stroke: '#7ce8c4',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#0d3327,#061b14)',
    caseBorder: 'rgba(212,175,55,.24)',
    aura: 'rgba(45,212,167,.58)',
    auraHover: 'rgba(45,212,167,.34)',
  },
  {
    title: 'Comms',
    sub: 'Inbox & outreach',
    Icon: ChatIcon,
    stroke: '#9bb9ff',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#122944,#091425)',
    caseBorder: 'rgba(212,175,55,.24)',
    aura: 'rgba(61,109,246,.58)',
    auraHover: 'rgba(61,109,246,.34)',
  },
  {
    title: 'Analytics & AI',
    sub: 'Insights & models',
    Icon: ChartIcon,
    stroke: '#7fe6f5',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#0c3640,#061d22)',
    caseBorder: 'rgba(212,175,55,.24)',
    aura: 'rgba(34,211,238,.58)',
    auraHover: 'rgba(34,211,238,.34)',
  },
  {
    title: 'Team & HR',
    sub: 'People & roles',
    Icon: TeamIcon,
    stroke: '#f7a9d0',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#3d1530,#20091a)',
    caseBorder: 'rgba(212,175,55,.24)',
    aura: 'rgba(244,114,182,.55)',
    auraHover: 'rgba(244,114,182,.34)',
  },
  {
    title: 'Tools & Reference',
    sub: 'Utilities & docs',
    Icon: WrenchIcon,
    stroke: '#c3ccdd',
    caseBg: 'radial-gradient(130% 130% at 30% 18%,#262b38,#13161e)',
    caseBorder: 'rgba(212,175,55,.22)',
    aura: 'rgba(154,166,192,.45)',
    auraHover: 'rgba(154,166,192,.30)',
    caseInset: 'rgba(255,255,255,.14)',
  },
]

/* Property Finder listings — Live / Archived feed the toggle. */
export const LISTINGS = [
  {
    price: 'AED 2.4M',
    title: 'Marina Gate — 2 Bed Apartment',
    location: 'Dubai Marina',
    beds: '2 Beds',
    baths: '3 Baths',
    area: '1,180 sqft',
    status: 'Live',
    thumb: 'linear-gradient(150deg,#1b2b4a,#0e1830)',
  },
  {
    price: 'AED 18.5M',
    title: 'Signature 5 Bed Villa',
    location: 'Palm Jumeirah',
    beds: '5 Beds',
    baths: '6 Baths',
    area: '7,400 sqft',
    status: 'Live',
    thumb: 'linear-gradient(150deg,#3a2a12,#1c1408)',
  },
  {
    price: 'AED 1.65M',
    title: '1 Bed · Burj Khalifa View',
    location: 'Downtown Dubai',
    beds: '1 Bed',
    baths: '2 Baths',
    area: '820 sqft',
    status: 'Live',
    thumb: 'linear-gradient(150deg,#241a44,#120c25)',
  },
  {
    price: 'AED 980K',
    title: 'Studio Loft Residence',
    location: 'Business Bay',
    beds: 'Studio',
    baths: '1 Bath',
    area: '540 sqft',
    status: 'Archived',
    thumb: 'linear-gradient(150deg,#22282f,#12161c)',
  },
  {
    price: 'AED 42M',
    title: '7 Bed Private Estate',
    location: 'Emirates Hills',
    beds: '7 Beds',
    baths: '9 Baths',
    area: '14,200 sqft',
    status: 'Archived',
    thumb: 'linear-gradient(150deg,#0d3327,#061b14)',
  },
  {
    price: 'AED 2.9M',
    title: '3 Bed Corner Townhouse',
    location: 'Jumeirah Village Circle',
    beds: '3 Beds',
    baths: '4 Baths',
    area: '2,460 sqft',
    status: 'Live',
    thumb: 'linear-gradient(150deg,#122944,#091425)',
  },
]
