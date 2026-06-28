import { KPIS } from '../data.js'

/* `counts` maps KPI key -> live number, e.g. { active: 200, ... } */
export default function KpiRow({ counts }) {
  return (
    <section className="kpi-row">
      {KPIS.map(({ key, label, Icon, chip, note }) => (
        <div className="kpi" key={key}>
          <div className="kpi-head">
            <div className="kpi-chip">
              <Icon size={15} color="#eccd72" />
            </div>
            <span className="kpi-label">{label}</span>
          </div>

          <div className="kpi-value">{counts[key]}</div>

          <span
            className="status-chip"
            style={{ background: chip.background, border: chip.border, color: chip.color }}
          >
            <span className="dot" style={{ background: chip.dot }} />
            {note}
          </span>
        </div>
      ))}
    </section>
  )
}
