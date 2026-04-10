/**
 * Auth context: current user, login, register, logout.
 * Token and user stored in localStorage; validated on load via /api/me.
 * Also tracks study time (session + total) to show on the dashboard.
 */
import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { auth as authApi, me } from '../api/client'

const AuthContext = createContext(null)

const TOKEN_KEY = 'play2learn_token'
const USER_KEY = 'play2learn_user'
const STUDY_KEY = 'play2learn_total_study_seconds'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem(USER_KEY)
      return u ? JSON.parse(u) : null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(!!localStorage.getItem(TOKEN_KEY))
  const [sessionSeconds, setSessionSeconds] = useState(0)
  const timerRef = useRef(null)

  const startStudyTimer = useCallback(() => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      setSessionSeconds((prev) => {
        const next = prev + 1
        const total = Number(localStorage.getItem(STUDY_KEY) || 0) + 1
        localStorage.setItem(STUDY_KEY, String(total))
        return next
      })
    }, 1000)
  }, [])

  const stopStudyTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    setSessionSeconds(0)
  }, [])

  const persist = useCallback((userData, token) => {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    if (userData) localStorage.setItem(USER_KEY, JSON.stringify(userData))
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    stopStudyTimer()
    setUser(null)
  }, [stopStudyTimer])

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setLoading(false)
      return
    }
    me()
      .then(({ user: u }) => {
        setUser(u)
        localStorage.setItem(USER_KEY, JSON.stringify(u))
        startStudyTimer()
      })
      .catch(() => {
        logout()
      })
      .finally(() => setLoading(false))
  }, [logout, startStudyTimer])

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const { user: u, token } = await authApi.login({ email, password })
    persist(u, token)
    startStudyTimer()
    return u
  }, [persist, startStudyTimer])

  const register = useCallback(async (email, password, name, location) => {
    const { user: u, token } = await authApi.register({ email, password, name: name || undefined, location })
    persist(u, token)
    return u
  }, [persist])

  const totalStudySeconds = Number(localStorage.getItem(STUDY_KEY) || 0)

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        sessionSeconds,
        totalStudySeconds,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
