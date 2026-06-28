import { SearchIcon } from '../icons.jsx'

export default function TopBar({ clock, zone = 'DUBAI · GST', initial = 'A' }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="wordmark">ERUDITE</div>
        <div className="tagline">REAL ESTATE · DUBAI</div>
      </div>

      <div className="topbar-right">
        <div className="search-pill">
          <SearchIcon size={16} color="#8a93ab" />
          <input type="text" placeholder="Search leads, listings, deals…" aria-label="Search" />
        </div>

        <div className="clock-wrap">
          <span className="clock">{clock}</span>
          <span className="clock-zone">{zone}</span>
        </div>

        <div className="avatar">{initial}</div>
      </div>
    </header>
  )
}
