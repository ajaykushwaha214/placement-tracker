import type { Application } from '../types/models'

// Fake data for building the UI. Replaced by API data later.
export const mockApplications: Application[] = [
  { id: '1', userId: 'u1', company: 'Acme Labs', role: 'SDE Intern', stage: 'wishlist', deadline: '2027-03-20', createdAt: '2026-12-01', updatedAt: '2026-12-01' },
  { id: '2', userId: 'u1', company: 'Northwind Tech', role: 'Frontend Intern', stage: 'wishlist', createdAt: '2026-12-01', updatedAt: '2026-12-01' },
  { id: '3', userId: 'u1', company: 'Globex', role: 'Backend Intern', stage: 'applied', deadline: '2027-02-10', referral: 'Senior from college', createdAt: '2026-12-02', updatedAt: '2026-12-03' },
  { id: '4', userId: 'u1', company: 'Initech', role: 'SDE Intern', stage: 'applied', createdAt: '2026-12-02', updatedAt: '2026-12-02' },
  { id: '5', userId: 'u1', company: 'Soylent Systems', role: 'Full Stack Intern', stage: 'oa', deadline: '2027-01-25', createdAt: '2026-12-03', updatedAt: '2026-12-04' },
  { id: '6', userId: 'u1', company: 'Vandelay Software', role: 'SDE Intern', stage: 'interview', deadline: '2027-01-30', createdAt: '2026-12-03', updatedAt: '2026-12-04' },
  { id: '7', userId: 'u1', company: 'Hooli Cloud', role: 'Backend Intern', stage: 'offer', createdAt: '2026-12-04', updatedAt: '2026-12-04' },
  { id: '8', userId: 'u1', company: 'Umbrella Tech', role: 'SDE Intern', stage: 'rejected', createdAt: '2026-12-04', updatedAt: '2026-12-04' },
]
