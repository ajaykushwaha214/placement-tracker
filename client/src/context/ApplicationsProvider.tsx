import { useEffect, useState, type ReactNode } from 'react'
import { ApplicationsContext } from './applicationsContext'
import { mockApplications } from '../data/mockApplications'
import type { Application, ApplicationChanges } from '../types/models'

const STORAGE_KEY = 'placement-tracker:applications'

// Runs once, when the provider mounts (lazy state initialiser).
function loadApplications(): Application[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Application[]
  } catch {
    // Storage blocked or data corrupted: fall back to sample data.
  }
  return mockApplications
}

export default function ApplicationsProvider({
  children,
}: {
  children: ReactNode
}) {
  const [applications, setApplications] =
    useState<Application[]>(loadApplications)

  // Save to localStorage every time the list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    } catch {
      // Storage full or blocked: the app keeps working in memory.
    }
  }, [applications])

  function addApplication(application: Application) {
    setApplications((prev) => [...prev, application])
  }

  function updateApplication(id: string, changes: ApplicationChanges) {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, ...changes, updatedAt: new Date().toISOString() }
          : a,
      ),
    )
  }

  function deleteApplication(id: string) {
    setApplications((prev) => prev.filter((a) => a.id !== id))
  }

  function resetApplications() {
    setApplications(mockApplications)
  }

  return (
    <ApplicationsContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication,
        resetApplications,
      }}
    >
      {children}
    </ApplicationsContext.Provider>
  )
}
