import { useState, type FormEvent } from 'react'
import type { Application, Stage } from '../types/models'
import { STAGES } from '../constants/stages'

type Props = {
  onAdd: (application: Application) => void
}

export default function AddApplicationForm({ onAdd }: Props) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [stage, setStage] = useState<Stage>('wishlist')
  const [deadline, setDeadline] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!company.trim() || !role.trim()) return

    const now = new Date().toISOString()
    onAdd({
      id: crypto.randomUUID(),
      userId: 'u1',
      company: company.trim(),
      role: role.trim(),
      stage,
      deadline: deadline || undefined,
      createdAt: now,
      updatedAt: now,
    })

    setCompany('')
    setRole('')
    setStage('wishlist')
    setDeadline('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <select
        value={stage}
        onChange={(e) => setStage(e.target.value as Stage)}
      >
        {STAGES.map((s) => (
          <option key={s.key} value={s.key}>
            {s.label}
          </option>
        ))}
      </select>
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}