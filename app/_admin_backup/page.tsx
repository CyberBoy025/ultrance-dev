"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react"
import {
  FolderKanban,
  BookOpen,
  Mail,
  Calendar,
  TrendingUp,
  Eye,
} from "lucide-react"
import Link from "next/link"

interface Stats {
  projects: number
  blogPosts: number
  publishedPosts: number
  contacts: number
  unreadContacts: number
  bookings: number
  newBookings: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats")
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: "Projects",
      value: stats?.projects || 0,
      icon: FolderKanban,
      color: "neon-blue-light",
      href: "/admin/projects",
    },
    {
      title: "Blog Posts",
      value: stats?.blogPosts || 0,
      subtitle: `${stats?.publishedPosts || 0} published`,
      icon: BookOpen,
      color: "neon-green-light",
      href: "/admin/blog",
    },
    {
      title: "Messages",
      value: stats?.contacts || 0,
      subtitle: `${stats?.unreadContacts || 0} unread`,
      icon: Mail,
      color: "neon-blue-light",
      href: "/admin/messages",
    },
    {
      title: "Bookings",
      value: stats?.bookings || 0,
      subtitle: `${stats?.newBookings || 0} new`,
      icon: Calendar,
      color: "neon-green-light",
      href: "/admin/bookings",
    },
  ]

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-neon-blue-light">
          Dashboard
        </h1>
        <p className="text-gray-400">Welcome to the admin control panel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.title}
              href={card.href}
              className="glass border border-neon-blue-light/30 rounded-xl p-6 hover:border-neon-blue-light/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <Icon
                  className={`text-${card.color} group-hover:scale-110 transition-transform`}
                  size={32}
                />
                <TrendingUp className="text-gray-500" size={20} />
              </div>
              <h3 className="text-3xl font-bold mb-1 text-white">
                {card.value}
              </h3>
              <p className="text-gray-400 mb-1">{card.title}</p>
              {card.subtitle && (
                <p className="text-sm text-gray-500">{card.subtitle}</p>
              )}
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass border border-neon-blue-light/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 text-neon-blue-light">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              href="/admin/projects/new"
              className="block px-4 py-3 bg-neon-blue-light/10 hover:bg-neon-blue-light/20 border border-neon-blue-light/50 rounded-lg text-white transition-all"
            >
              + Create New Project
            </Link>
            <Link
              href="/admin/blog/new"
              className="block px-4 py-3 bg-neon-green-light/10 hover:bg-neon-green-light/20 border border-neon-green-light/50 rounded-lg text-white transition-all"
            >
              + Create New Blog Post
            </Link>
            <Link
              href="/admin/settings"
              className="block px-4 py-3 glass-light border border-white/10 hover:border-neon-blue-light/50 rounded-lg text-white transition-all"
            >
              Configure Site Settings
            </Link>
          </div>
        </div>

        <div className="glass border border-neon-blue-light/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 text-neon-green-light">
            Recent Activity
          </h2>
          <div className="text-gray-400 text-sm space-y-2">
            <p>No recent activity</p>
          </div>
        </div>
      </div>
    </div>
  )
}

