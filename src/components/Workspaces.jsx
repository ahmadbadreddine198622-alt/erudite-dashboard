import { WORKSPACES } from '../data.js'

export default function Workspaces({ onOpen }) {
  return (
    <>
      <div className="eyebrow">
        WORKSPACES
        <span className="rule" />
      </div>

      <section className="workspaces">
        {WORKSPACES.map((w) => {
          const { Icon } = w
          return (
            <div
              className="tile"
              key={w.title}
              role="button"
              tabIndex={0}
              onClick={() => onOpen?.(w.title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpen?.(w.title)
                }
              }}
              style={{
                '--aura': w.aura,
                '--aura-hover': w.auraHover,
                '--case-bg': w.caseBg,
                '--case-border': w.caseBorder,
                ...(w.caseInset ? { '--case-inset': w.caseInset } : {}),
              }}
            >
              <div className="tile-case">
                <Icon size={44} color={w.stroke} />
              </div>
              <div>
                <div className="tile-title">{w.title}</div>
                <div className="tile-sub">{w.sub}</div>
              </div>
            </div>
          )
        })}
      </section>
    </>
  )
}
