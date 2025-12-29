"use client"

import { useEffect, useState, FormEvent } from "react"
import { Save } from "lucide-react"

interface Settings {
  siteTitle: string
  siteTagline: string
  heroTitle: string
  heroSubtitle: string
  heroDescription: string
  contactEmail: string
  whatsappNumber: string
  whatsappMessage: string
  calendlyUrl: string
  twitterUrl?: string
  linkedinUrl?: string
  githubUrl?: string
}

export default function SettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState<Settings>({
    siteTitle: "",
    siteTagline: "",
    heroTitle: "",
    heroSubtitle: "",
    heroDescription: "",
    contactEmail: "",
    whatsappNumber: "",
    whatsappMessage: "",
    calendlyUrl: "",
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/admin/settings")
      if (res.ok) {
        const data = await res.json()
        setSettings(data)
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })

      if (res.ok) {
        alert("Settings saved successfully!")
      } else {
        const error = await res.json()
        alert(error.error || "Failed to save settings")
      }
    } catch (error) {
      alert("Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-neon-blue-light">Settings</h1>
        <p className="text-gray-400">Configure site-wide settings</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass border border-neon-blue-light/30 rounded-xl p-6 space-y-6">
          <h2 className="text-xl font-bold text-neon-blue-light mb-4">
            Site Information
          </h2>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Site Title
            </label>
            <input
              type="text"
              value={settings.siteTitle}
              onChange={(e) =>
                setSettings({ ...settings, siteTitle: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Site Tagline
            </label>
            <input
              type="text"
              value={settings.siteTagline}
              onChange={(e) =>
                setSettings({ ...settings, siteTagline: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <h2 className="text-xl font-bold text-neon-blue-light mb-4 mt-8">
            Hero Section
          </h2>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Hero Title
            </label>
            <input
              type="text"
              value={settings.heroTitle}
              onChange={(e) =>
                setSettings({ ...settings, heroTitle: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Hero Subtitle
            </label>
            <input
              type="text"
              value={settings.heroSubtitle}
              onChange={(e) =>
                setSettings({ ...settings, heroSubtitle: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Hero Description
            </label>
            <textarea
              rows={3}
              value={settings.heroDescription}
              onChange={(e) =>
                setSettings({ ...settings, heroDescription: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <h2 className="text-xl font-bold text-neon-green-light mb-4 mt-8">
            Contact Information
          </h2>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Contact Email
            </label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) =>
                setSettings({ ...settings, contactEmail: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              WhatsApp Number
            </label>
            <input
              type="text"
              value={settings.whatsappNumber}
              onChange={(e) =>
                setSettings({ ...settings, whatsappNumber: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              WhatsApp Message
            </label>
            <input
              type="text"
              value={settings.whatsappMessage}
              onChange={(e) =>
                setSettings({ ...settings, whatsappMessage: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Calendly URL
            </label>
            <input
              type="url"
              value={settings.calendlyUrl}
              onChange={(e) =>
                setSettings({ ...settings, calendlyUrl: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
            />
          </div>

          <h2 className="text-xl font-bold text-neon-blue-light mb-4 mt-8">
            Social Links
          </h2>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Twitter URL
            </label>
            <input
              type="url"
              value={settings.twitterUrl || ""}
              onChange={(e) =>
                setSettings({ ...settings, twitterUrl: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={settings.linkedinUrl || ""}
              onChange={(e) =>
                setSettings({ ...settings, linkedinUrl: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              GitHub URL
            </label>
            <input
              type="url"
              value={settings.githubUrl || ""}
              onChange={(e) =>
                setSettings({ ...settings, githubUrl: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-neon-blue-light text-dark-primary font-semibold rounded-lg hover:glow-blue transition-all disabled:opacity-50 flex items-center gap-2"
          >
            <Save size={20} />
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  )
}

