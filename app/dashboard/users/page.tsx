'use client'

import { UserTable } from '@/components/dashboard/user-table'
import { useUsers } from '@/hooks/useUsers'
import { AlertCircle } from 'lucide-react'

export default function UsersPage() {
  const { users, isLoading, error } = useUsers()

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Users</h1>
        <p className="text-muted-foreground">Manage and view all users in the system</p>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-6 p-4 rounded-lg border border-destructive/40 bg-destructive/5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-destructive">Error loading users</p>
            <p className="text-sm text-destructive/80">{error}</p>
          </div>
        </div>
      )}

      {/* Users Table */}
      <UserTable users={users} isLoading={isLoading} />
    </div>
  )
}
