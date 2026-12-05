import { useState } from 'react'
import type { Application, Stage } from '../types/models'
import { STAGES } from '../constants/stages'
import { useApplications } from '../hooks/useApplications'

type Props = {
  application: Application
}

export default function ApplicationCard({ application }: Props) {
  const { updateApplication, deleteApplication } = useApplications()
  const [isEditing, setIsEditing] = useState(false)
  const [company, setCompany] = useState(application.company)
  const [role, setRole] = useState(application.role)
  const [deadline, setDeadline] = useState(application.deadline ?? '')

  function startEdit() {
    setCompany(application.company)
    setRole(application.role)
    setDeadline(application.deadline ?? '')
    setIsEditing(true)
  }

  function save() {
    if (!company.trim() || !role.trim()) return
    updateApplication(application.id, {
      company: company.trim(),
      role: role.trim(),
      deadline: deadline || undefined,
    })
    setIsEditing(false)
  }

  function remove() {
    if (window.confirm(`Delete ${application.company}?`)) {
      deleteApplication(application.id)
    }
  }

  if (isEditing) {
    return (
      <article className="card">
        <input value={company} onChange={(e) => setCompany(e.target.value)} />
        <input value={role} onChange={(e) => setRole(e.target.value)} />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <div className="card-actions">
          <button onClick={save}>Save</button>
          <button className="secondary" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </div>
      </article>
    )
  }

  return (
    <article className="card">
      <h3>{application.company}</h3>
      <p>{application.role}</p>
      {application.deadline && <small>Deadline: {application.deadline}</small>}
      <div className="card-actions">
        <select
          value={application.stage}
          onChange={(e) =>
            updateApplication(application.id, {
              stage: e.target.value as Stage,
            })
          }
        >
          {STAGES.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
        <button className="secondary" onClick={startEdit}>
          Edit
        </button>
        <button className="danger" onClick={remove}>
          Delete
        </button>
      </div>
    </article>
  )
}
