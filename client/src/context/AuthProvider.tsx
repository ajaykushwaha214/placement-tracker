import { useState, type ReactNode } from 'react'
import { AuthContext } from './authContext'
import type { User } from '../types/models'

const STORAGE_KEY = 'placement-tracker:user'

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as User
  } catch {
    // Storage blocked or data corrupted: treat as logged out.
  }
  return null
}

// MOCK auth: no password is checked or stored. Real auth (hashing + JWT)
// comes with the backend.
export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser)

  function login(email: string) {
    const newUser: User = {
      id: 'u1',
      name: email.split('@')[0],
      email,
      createdAt: new Date().toISOString(),
    }
    setUser(newUser)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    } catch {
      // Storage full or blocked: login still works for this session.
    }
  }

  function logout() {
    setUser(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Nothing to do if storage is blocked.
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
