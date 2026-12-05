import { mockApplications } from '../data/mockApplications'
import { STAGES } from '../constants/stages'

export default function BoardPage() {
  return (
    <div className="board">
      {STAGES.map((stage) => {
        const apps = mockApplications.filter((a) => a.stage === stage.key)
        return (
          <section key={stage.key} className="column">
            <h2>
              {stage.label} ({apps.length})
            </h2>
            {apps.map((a) => (
              <article key={a.id} className="card">
                <h3>{a.company}</h3>
                <p>{a.role}</p>
                {a.deadline && <small>Deadline: {a.deadline}</small>}
              </article>
            ))}
          </section>
        )
      })}
    </div>
  )
}
