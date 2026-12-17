import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { getMyProfile, loginUser, type UserProfile } from '../services/api'

interface AuthContextValue {
  user: UserProfile | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = async () => {
    const profile = await getMyProfile()
    setUser(profile)
  }

  useEffect(() => {
    const token = sessionStorage.getItem('sentinel_token')
    if (!token) {
      setLoading(false)
      return
    }
    refreshUser().catch(() => {
      sessionStorage.removeItem('sentinel_token')
      setUser(null)
    }).finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    const result = await loginUser({ email, password })
    sessionStorage.setItem('sentinel_token', result.access_token)
    await refreshUser()
  }

  const logout = () => {
    sessionStorage.removeItem('sentinel_token')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
