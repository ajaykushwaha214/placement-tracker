import { createContext } from 'react'
import type { Application, ApplicationChanges } from '../types/models'

export type ApplicationsContextValue = {
  applications: Application[]
  addApplication: (application: Application) => void
  updateApplication: (id: string, changes: ApplicationChanges) => void
  deleteApplication: (id: string) => void
  resetApplications: () => void
}

export const ApplicationsContext =
  createContext<ApplicationsContextValue | null>(null)
