"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Edit, Trash2, Eye } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  slug: string
  category: string
  year: string
  featured: boolean
  createdAt: string
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/admin/projects")
      if (res.ok) {
        const data = await res.json()
        setProjects(data)
      }
    } catch (error) {
      console.error("Failed to fetch projects:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id))
      }
    } catch (error) {
      console.error("Failed to delete project:", error)
      alert("Failed to delete project")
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
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-neon-blue-light">
            Projects
          </h1>
          <p className="text-gray-400">Manage your portfolio projects</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="px-6 py-3 bg-neon-blue-light text-dark-primary font-semibold rounded-lg hover:glow-blue transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          New Project
        </Link>
      </div>

      <div className="glass border border-neon-blue-light/30 rounded-xl overflow-hidden">
        {projects.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p className="mb-4">No projects yet</p>
            <Link
              href="/admin/projects/new"
              className="text-neon-blue-light hover:text-neon-green-light"
            >
              Create your first project
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="border-b border-neon-blue-light/30">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-blue-light">
                  Title
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-blue-light">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-blue-light">
                  Year
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-blue-light">
                  Featured
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-neon-blue-light">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{project.title}</div>
                    <div className="text-sm text-gray-400 line-clamp-1">
                      {project.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {project.category}
                  </td>
                  <td className="px-6 py-4 text-gray-300">{project.year}</td>
                  <td className="px-6 py-4">
                    {project.featured ? (
                      <span className="px-2 py-1 bg-neon-green-light/20 text-neon-green-light rounded text-xs">
                        Featured
                      </span>
                    ) : (
                      <span className="text-gray-500 text-xs">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="p-2 hover:bg-neon-blue-light/20 rounded transition-colors"
                      >
                        <Edit className="text-neon-blue-light" size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 hover:bg-red-500/20 rounded transition-colors"
                      >
                        <Trash2 className="text-red-400" size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

