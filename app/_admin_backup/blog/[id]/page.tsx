"use client"

import { useState, useEffect, FormEvent } from "react"
import { useRouter, useParams } from "next/navigation"
import { Save } from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic"

const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
})
import "easymde/dist/easymde.min.css"

export default function EditBlogPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    author: "Somorin Favour",
    category: "",
    tags: [] as string[],
    status: "DRAFT" as "DRAFT" | "PUBLISHED",
    featured: false,
    readTime: "",
  })
  const [tagInput, setTagInput] = useState("")

  useEffect(() => {
    if (params.id) {
      fetchPost()
    }
  }, [params.id])

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/admin/blog/${params.id}`)
      if (res.ok) {
        const post = await res.json()
        setFormData({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          author: post.author,
          category: post.category,
          tags: JSON.parse(post.tags || "[]"),
          status: post.status,
          featured: post.featured,
          readTime: post.readTime || "",
        })
      }
    } catch (error) {
      console.error("Failed to fetch post:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const res = await fetch(`/api/admin/blog/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        router.push("/admin/blog")
      } else {
        const error = await res.json()
        alert(error.error || "Failed to update post")
      }
    } catch (error) {
      alert("Failed to update post")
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-neon-green-light">Edit Blog Post</h1>
        <Link
          href="/admin/blog"
          className="px-4 py-2 glass border border-white/10 rounded-lg hover:border-neon-green-light/50 transition-all"
        >
          Cancel
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass border border-neon-green-light/30 rounded-xl p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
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
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Excerpt *
            </label>
            <textarea
              required
              rows={2}
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
              className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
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
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Author
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Read Time
              </label>
              <input
                type="text"
                value={formData.readTime}
                onChange={(e) =>
                  setFormData({ ...formData, readTime: e.target.value })
                }
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as "DRAFT" | "PUBLISHED",
                  })
                }
                className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) =>
                    setFormData({ ...formData, featured: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-white/10 bg-transparent text-neon-green-light focus:ring-neon-green-light"
                />
                <span className="text-gray-300">Featured Post</span>
              </label>
            </div>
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
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addTag())
                }
                className="flex-1 px-4 py-2 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
                placeholder="Add tag"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 bg-neon-green-light text-dark-primary rounded-lg font-semibold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-neon-green-light/20 text-neon-green-light rounded-full text-sm flex items-center gap-2"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-red-400"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Content (Markdown) *
            </label>
            <div className="border border-white/10 rounded-lg overflow-hidden">
              <SimpleMDE
                value={formData.content}
                onChange={(value) =>
                  setFormData({ ...formData, content: value })
                }
                options={{
                  placeholder: "Write your blog post content in Markdown...",
                  spellChecker: false,
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-neon-green-light text-dark-primary font-semibold rounded-lg hover:glow-green transition-all disabled:opacity-50 flex items-center gap-2"
          >
            <Save size={20} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <Link
            href="/admin/blog"
            className="px-6 py-3 glass border border-white/10 rounded-lg hover:border-neon-green-light/50 transition-all"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

