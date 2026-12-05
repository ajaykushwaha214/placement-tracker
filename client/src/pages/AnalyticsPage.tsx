import { STAGES } from '../constants/stages'
import { useApplications } from '../hooks/useApplications'

// Local date as YYYY-MM-DD, so it can be compared with the deadline strings.
function todayString() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

export default function AnalyticsPage() {
  const { applications } = useApplications()

  const total = applications.length
  const applied = applications.filter((a) => a.stage !== 'wishlist').length
  const offers = applications.filter((a) => a.stage === 'offer').length

  const counts = STAGES.map((stage) => ({
    ...stage,
    count: applications.filter((a) => a.stage === stage.key).length,
  }))

  const today = todayString()
  const upcoming = applications
    .filter(
      (a) =>
        a.deadline &&
        a.deadline >= today &&
        a.stage !== 'offer' &&
        a.stage !== 'rejected',
    )
    .sort((a, b) => (a.deadline ?? '').localeCompare(b.deadline ?? ''))
    .slice(0, 5)

  return (
    <div>
      <h2>Analytics</h2>

      <div className="stats">
        <div className="stat">
          <strong>{total}</strong>
          <span>Total</span>
        </div>
        <div className="stat">
          <strong>{applied}</strong>
          <span>Applied so far</span>
        </div>
        <div className="stat">
          <strong>{offers}</strong>
          <span>Offers</span>
        </div>
      </div>

      <h3>Applications by stage</h3>
      <div className="bars">
        {counts.map((c) => (
          <div key={c.key} className="bar-row">
            <span className="bar-label">{c.label}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${total ? (c.count / total) * 100 : 0}%` }}
              />
            </div>
            <span className="bar-count">{c.count}</span>
          </div>
        ))}
      </div>

      <h3>Upcoming deadlines</h3>
      {upcoming.length === 0 ? (
        <p>No upcoming deadlines.</p>
      ) : (
        <ul className="deadlines">
          {upcoming.map((a) => (
            <li key={a.id}>
              {a.deadline}: {a.company} ({a.role})
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
