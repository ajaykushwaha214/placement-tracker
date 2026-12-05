import type { Application, ApplicationChanges } from '../types/models'
import ApplicationCard from './ApplicationCard'

type Props = {
  label: string
  applications: Application[]
  onUpdate: (id: string, changes: ApplicationChanges) => void
  onDelete: (id: string) => void
}

export default function StageColumn({
  label,
  applications,
  onUpdate,
  onDelete,
}: Props) {
  return (
    <section className="column">
      <h2>
        {label} ({applications.length})
      </h2>
      {applications.map((a) => (
        <ApplicationCard
          key={a.id}
          application={a}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </section>
  )
}