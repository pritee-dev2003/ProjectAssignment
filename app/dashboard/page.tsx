'use client'

import { DashboardCards } from '@/components/dashboard/dashboard-cards'
import { useUsers } from '@/hooks/useUsers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const { users } = useUsers()

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your dashboard overview</p>
      </div>

      {/* Stats Cards */}
      <div className="mb-8">
        <DashboardCards totalUsers={users.length} />
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-border/40 bg-card/50 p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Button
            asChild
            variant="outline"
            className="justify-start"
          >
            <Link href="/dashboard/users">
              View All Users
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="justify-start"
          >
            <Link href="/dashboard/settings">
              Settings
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="justify-start"
          >
            <Link href="/dashboard/users">
              Manage Team
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
