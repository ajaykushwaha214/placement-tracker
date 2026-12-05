import type { Application } from '../types/models'

type Props = {
  application: Application
}

export default function ApplicationCard({ application }: Props) {
  return (
    <article className="card">
      <h3>{application.company}</h3>
      <p>{application.role}</p>
      {application.deadline && <small>Deadline: {application.deadline}</small>}
    </article>
  )
}