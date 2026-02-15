'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/use-toast'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Moon, Sun } from 'lucide-react'

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState('')
  const [language, setLanguage] = useState('en')
  const [isSaving, setIsSaving] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    setMounted(true)
    if (user) {
      setDisplayName(user.name || user.email || '')
    }
  }, [user])

  const handleSaveProfile = async () => {
    setIsSaving(true)
    try {
      // Simulate saving (in production, this would be an API call)
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Store in localStorage
      const userData = {
        ...user,
        name: displayName,
      }
      localStorage.setItem('currentUser', JSON.stringify(userData))

      toast({
        title: 'Success',
        description: 'Profile settings have been saved.',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save settings.',
        variant: 'destructive',
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (!mounted) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid gap-8 max-w-2xl">
        {/* Account Settings */}
        <div className="rounded-2xl border border-border/40 bg-card/50 p-6">
          <h2 className="text-xl font-semibold mb-6">Account Settings</h2>

          <div className="space-y-6">
            <div>
              <label htmlFor="email" className="text-sm font-medium block mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                value={user?.email || ''}
                disabled
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Email cannot be changed. Contact support to update.
              </p>
            </div>

            <div>
              <label htmlFor="displayName" className="text-sm font-medium block mb-2">
                Display Name
              </label>
              <Input
                id="displayName"
                type="text"
                placeholder="Your name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="language" className="text-sm font-medium block mb-2">
                Language
              </label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="gradient-accent text-white hover:opacity-90"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>

        {/* Theme Settings */}
        <div className="rounded-2xl border border-border/40 bg-card/50 p-6">
          <h2 className="text-xl font-semibold mb-6">Appearance</h2>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Choose how Squill looks to you
            </p>

            <div className="grid grid-cols-3 gap-4">
              {['light', 'dark', 'system'].map((themeOption) => (
                <button
                  key={themeOption}
                  onClick={() => setTheme(themeOption)}
                  className={`p-4 rounded-lg border-2 transition-all text-center capitalize ${
                    theme === themeOption
                      ? 'border-accent bg-accent/10'
                      : 'border-border/40 hover:border-border/60'
                  }`}
                >
                  {themeOption === 'light' && <Sun className="w-5 h-5 mx-auto mb-2" />}
                  {themeOption === 'dark' && <Moon className="w-5 h-5 mx-auto mb-2" />}
                  {themeOption === 'system' && <span className="text-lg mx-auto mb-2">⚙️</span>}
                  <p className="text-xs font-medium">{themeOption}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications Settings */}
        <div className="rounded-2xl border border-border/40 bg-card/50 p-6">
          <h2 className="text-xl font-semibold mb-6">Notifications</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-card/50">
              <div>
                <p className="font-medium text-sm">Email Notifications</p>
                <p className="text-xs text-muted-foreground">
                  Receive updates about your account
                </p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-card/50">
              <div>
                <p className="font-medium text-sm">Marketing Emails</p>
                <p className="text-xs text-muted-foreground">
                  Receive news and special offers
                </p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-card/50">
              <div>
                <p className="font-medium text-sm">Weekly Report</p>
                <p className="text-xs text-muted-foreground">
                  Get weekly summary of activity
                </p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6">
          <h2 className="text-xl font-semibold mb-2 text-destructive">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Irreversible and dangerous actions
          </p>

          <Button variant="destructive" disabled>
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  )
}
