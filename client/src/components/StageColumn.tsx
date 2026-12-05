import type { Application } from '../types/models'
import ApplicationCard from './ApplicationCard'

type Props = {
  label: string
  applications: Application[]
}

export default function StageColumn({ label, applications }: Props) {
  return (
    <section className="column">
      <h2>
        {label} ({applications.length})
      </h2>
      {applications.map((a) => (
        <ApplicationCard key={a.id} application={a} />
      ))}
    </section>
  )
}