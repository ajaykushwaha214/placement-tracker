import { useState } from 'react'
import { mockApplications } from '../data/mockApplications'
import { STAGES } from '../constants/stages'
import StageColumn from '../components/StageColumn'
import AddApplicationForm from '../components/AddApplicationForm'
import type { Application, ApplicationChanges } from '../types/models'

export default function BoardPage() {
  const [applications, setApplications] =
    useState<Application[]>(mockApplications)

  function handleAdd(application: Application) {
    setApplications((prev) => [...prev, application])
  }

  function handleUpdate(id: string, changes: ApplicationChanges) {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, ...changes, updatedAt: new Date().toISOString() }
          : a,
      ),
    )
  }

  function handleDelete(id: string) {
    setApplications((prev) => prev.filter((a) => a.id !== id))
  }

  return (
    <>
      <AddApplicationForm onAdd={handleAdd} />
      <div className="board">
        {STAGES.map((stage) => (
          <StageColumn
            key={stage.key}
            label={stage.label}
            applications={applications.filter((a) => a.stage === stage.key)}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </>
  )
}