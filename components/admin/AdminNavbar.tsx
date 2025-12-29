"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import {
  LayoutDashboard,
  FolderKanban,
  BookOpen,
  Mail,
  Calendar,
  Settings,
  FileText,
  LogOut,
  Shield,
} from "lucide-react"

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/projects", icon: FolderKanban, label: "Projects" },
  { href: "/admin/blog", icon: BookOpen, label: "Blog" },
  { href: "/admin/messages", icon: Mail, label: "Messages" },
  { href: "/admin/bookings", icon: Calendar, label: "Bookings" },
  { href: "/admin/content", icon: FileText, label: "Content" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

export default function AdminNavbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-neon-blue-light/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-neon-blue-light font-bold text-xl hover:text-neon-green-light transition-colors"
          >
            <Shield size={24} />
            <span>Admin Panel</span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-neon-blue-light/20 text-neon-blue-light border border-neon-blue-light/50"
                      : "text-gray-400 hover:text-neon-blue-light hover:bg-white/5"
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              )
            })}

            <button
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="ml-4 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
            >
              <LogOut size={18} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

