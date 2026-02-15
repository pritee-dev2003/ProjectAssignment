/**
 * API helper utilities for fetching data from JSONPlaceholder
 */

export interface User {
  id: number
  name: string
  email: string
  phone?: string
  website?: string
  company?: {
    name: string
    catchPhrase?: string
  }
  address?: {
    street?: string
    city?: string
    zipcode?: string
  }
}

/**
 * Fetch all users from JSONPlaceholder API
 */
export async function fetchUsers(): Promise<User[]> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) {
      throw new Error('Failed to fetch users')
    }
    return await response.json()
  } catch (error) {
    console.error('Error fetching users:', error)
    throw error
  }
}

/**
 * Fetch a single user by ID
 */
export async function fetchUserById(id: number): Promise<User> {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!response.ok) {
      throw new Error('Failed to fetch user')
    }
    return await response.json()
  } catch (error) {
    console.error('Error fetching user:', error)
    throw error
  }
}
