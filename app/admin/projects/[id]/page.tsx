"use client"

import { useState, useEffect, FormEvent } from "react"
import { useRouter, useParams } from "next/navigation"
import { Save, X } from "lucide-react"
import Link from "next/link"

export default function EditProjectPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    longDescription: "",
    slug: "",
    tags: [] as string[],
    techStack: [] as string[],
    securityHighlights: [] as string[],
    screenshots: [] as string[],
    year: "",
    category: "",
    featured: false,
  })
  const [tagInput, setTagInput] = useState("")
  const [techInput, setTechInput] = useState("")
  const [highlightInput, setHighlightInput] = useState("")

  useEffect(() => {
    if (params.id) {
      fetchProject()
    }
  }, [params.id])

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/admin/projects/${params.id}`)
      if (res.ok) {
        const project = await res.json()
        setFormData({
          title: project.title,
          description: project.description,
          longDescription: project.longDescription || "",
          slug: project.slug,
          tags: JSON.parse(project.tags || "[]"),
          techStack: JSON.parse(project.techStack || "[]"),
          securityHighlights: JSON.parse(project.securityHighlights || "[]"),
          screenshots: JSON.parse(project.screenshots || "[]"),
          year: project.year,
          category: project.category,
          featured: project.featured,
        })
      }
    } catch (error) {
      console.error("Failed to fetch project:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const res = await fetch(`/api/admin/projects/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        router.push("/admin/projects")
      } else {
        const error = await res.json()
        alert(error.error || "Failed to update project")
      }
    } catch (error) {
      alert("Failed to update project")
    } finally {
      setSaving(false)
    }
  }

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      })
      setTagInput("")
    }
  }

  const removeTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    })
  }

  const addTech = () => {
    if (techInput.trim() && !formData.techStack.includes(techInput.trim())) {
      setFormData({
        ...formData,
        techStack: [...formData.techStack, techInput.trim()],
      })
      setTechInput("")
    }
  }

  const removeTech = (tech: string) => {
    setFormData({
      ...formData,
      techStack: formData.techStack.filter((t) => t !== tech),
    })
  }

  const addHighlight = () => {
    if (
      highlightInput.trim() &&
      !formData.securityHighlights.includes(highlightInput.trim())
    ) {
      setFormData({
        ...formData,
        securityHighlights: [...formData.securityHighlights, highlightInput.trim()],
      })
      setHighlightInput("")
    }
  }

  const removeHighlight = (highlight: string) => {
    setFormData({
      ...formData,
      securityHighlights: formData.securityHighlights.filter(
        (h) => h !== highlight
      ),
    })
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
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-neon-blue-light">
          Edit Project
        </h1>
        <Link
          href="/admin/projects"
          className="px-4 py-2 glass border border-white/10 rounded-lg hover:border-neon-blue-light/50 transition-all"
        >
          Cancel
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass border border-neon-blue-light/30 rounded-xl p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Slug *
            </label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Long Description
            </label>
            <textarea
              rows={6}
              value={formData.longDescription}
              onChange={(e) =>
                setFormData({ ...formData, longDescription: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Category *
              </label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Year *
              </label>
              <input
                type="text"
                required
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: e.target.value })
                }
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) =>
                setFormData({ ...formData, featured: e.target.checked })
              }
              className="w-4 h-4 rounded border-white/10 bg-transparent text-neon-blue-light focus:ring-neon-blue-light"
            />
            <label htmlFor="featured" className="text-gray-300">
              Featured Project
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                className="flex-1 px-4 py-2 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
                placeholder="Add tag"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 bg-neon-blue-light text-dark-primary rounded-lg font-semibold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-neon-blue-light/20 text-neon-blue-light rounded-full text-sm flex items-center gap-2"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Tech Stack
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addTech())
                }
                className="flex-1 px-4 py-2 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
                placeholder="Add technology"
              />
              <button
                type="button"
                onClick={addTech}
                className="px-4 py-2 bg-neon-green-light text-dark-primary rounded-lg font-semibold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-neon-green-light/20 text-neon-green-light rounded-full text-sm flex items-center gap-2"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() => removeTech(tech)}
                    className="hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Security Highlights
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={highlightInput}
                onChange={(e) => setHighlightInput(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addHighlight())
                }
                className="flex-1 px-4 py-2 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue-light text-white"
                placeholder="Add security highlight"
              />
              <button
                type="button"
                onClick={addHighlight}
                className="px-4 py-2 bg-neon-blue-light text-dark-primary rounded-lg font-semibold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.securityHighlights.map((highlight) => (
                <span
                  key={highlight}
                  className="px-3 py-1 bg-neon-blue-light/20 text-neon-blue-light rounded-full text-sm flex items-center gap-2"
                >
                  {highlight}
                  <button
                    type="button"
                    onClick={() => removeHighlight(highlight)}
                    className="hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-neon-blue-light text-dark-primary font-semibold rounded-lg hover:glow-blue transition-all disabled:opacity-50 flex items-center gap-2"
          >
            <Save size={20} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <Link
            href="/admin/projects"
            className="px-6 py-3 glass border border-white/10 rounded-lg hover:border-neon-blue-light/50 transition-all"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

