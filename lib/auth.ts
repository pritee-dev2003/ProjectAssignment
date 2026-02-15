/**
 * Simple localStorage-based authentication utilities
 * For production, replace with proper JWT/session management
 */

const AUTH_TOKEN_KEY = 'authToken'
const CURRENT_USER_KEY = 'currentUser'

export interface User {
  email: string
  name?: string
  id?: string
}

/**
 * Login user with email and password
 * For demo purposes, accepts any non-empty credentials
 */
export function login(email: string, password: string): { token: string; user: User } {
  if (!email || !password) {
    throw new Error('Email and password are required')
  }

  // Simple token generation (in production, this would come from a backend)
  const token = btoa(`${email}:${Date.now()}`)
  const user: User = {
    email,
    name: email.split('@')[0],
    id: Date.now().toString(),
  }

  // Store in localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  }

  return { token, user }
}

/**
 * Get the current authentication token
 */
export function getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(AUTH_TOKEN_KEY)
  }
  return null
}

/**
 * Get the current logged-in user
 */
export function getCurrentUser(): User | null {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem(CURRENT_USER_KEY)
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
  }
  return null
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!getToken()
}

/**
 * Logout user by clearing stored credentials
 */
export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}
