'use client'

import { useCallback, useEffect, useState } from 'react'
import { login, logout, getCurrentUser, isAuthenticated, type User } from '@/lib/auth'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize auth state on mount
  useEffect(() => {
    const authUser = getCurrentUser()
    const authenticated = isAuthenticated()

    setUser(authUser)
    setIsLoggedIn(authenticated)
    setIsLoading(false)
  }, [])

  const handleLogin = useCallback(
    async (email: string, password: string) => {
      try {
        const { user: newUser } = login(email, password)
        setUser(newUser)
        setIsLoggedIn(true)
        return { success: true, user: newUser }
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Login failed'
        return { success: false, error: message }
      }
    },
    []
  )

  const handleLogout = useCallback(() => {
    logout()
    setUser(null)
    setIsLoggedIn(false)
  }, [])

  return {
    user,
    isLoggedIn,
    isLoading,
    login: handleLogin,
    logout: handleLogout,
  }
}
