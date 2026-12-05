// Draft data model. Change it as the design evolves.
// Copy this file to client/src/types/ after creating the Vite project.

export type Stage =
  | 'wishlist'
  | 'applied'
  | 'oa'
  | 'interview'
  | 'offer'
  | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string; // ISO date
}

export interface Application {
  id: string;
  userId: string;
  company: string;
  role: string;
  link?: string;
  stage: Stage;
  deadline?: string; // ISO date
  notes?: string;
  referral?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StageChange {
  id: string;
  applicationId: string;
  from: Stage | null;
  to: Stage;
  changedAt: string;
}

export type ApplicationChanges = Partial<Omit<Application, 'id'>>