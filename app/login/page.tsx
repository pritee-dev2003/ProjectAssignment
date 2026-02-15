'use client'

import { Navbar } from '@/components/layout/navbar'
import { LoginForm } from '@/components/auth/login-form'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

export default function LoginPage() {
  const { isLoggedIn } = useAuth()
  const router = useRouter()

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      router.push('/dashboard')
    }
  }, [isLoggedIn, router])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-bold">Welcome Back</h1>
            <p className="text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>

          {/* Login Form Card */}
          <div className="rounded-2xl border border-border/40 bg-card p-8">
            <LoginForm />
          </div>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 rounded-lg border border-accent/20 bg-accent/5">
            <p className="text-sm font-medium text-accent mb-2">Demo Credentials:</p>
            <p className="text-xs text-muted-foreground">
              Email: <span className="text-foreground font-mono">demo@example.com</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Password: <span className="text-foreground font-mono">password</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
