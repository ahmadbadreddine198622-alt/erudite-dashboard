import { useMemo, useState } from 'react'
import { LISTINGS } from '../data.js'
import { BuildingIcon, PinIcon } from '../icons.jsx'

const TABS = ['Live', 'Archived', 'All']

export default function PropertyFinder() {
  const [tab, setTab] = useState('Live')

  const listings = useMemo(
    () => (tab === 'All' ? LISTINGS : LISTINGS.filter((l) => l.status === tab)),
    [tab],
  )

  return (
    <>
      <div className="finder-head">
        <div className="eyebrow">PROPERTY FINDER</div>
        <div className="toggle" role="tablist" aria-label="Listing status filter">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={tab === t ? 'active' : ''}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <section className="listings">
        {listings.map((item) => (
          <div className="listing" key={item.title}>
            <div className="listing-thumb" style={{ background: item.thumb }}>
              <div className="watermark">
                <BuildingIcon size={58} color="#ffffff" sw={1.2} />
              </div>
              <span className={`listing-pill ${item.status === 'Live' ? 'live' : 'archived'}`}>
                {item.status}
              </span>
            </div>

            <div className="listing-body">
              <div className="listing-price">{item.price}</div>
              <div className="listing-title">{item.title}</div>
              <div className="listing-loc">
                <PinIcon size={12} color="#8a93ab" />
                {item.location}
              </div>
              <div className="listing-specs">
                <span className="spec">{item.beds}</span>
                <span className="spec">{item.baths}</span>
                <span className="spec">{item.area}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
