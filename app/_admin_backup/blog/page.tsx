"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Edit, Trash2, Eye } from "lucide-react"
import { format } from "date-fns"

interface BlogPost {
  id: string
  title: string
  slug: string
  status: string
  category: string
  featured: boolean
  createdAt: string
  publishedAt?: string
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/admin/blog")
      if (res.ok) {
        const data = await res.json()
        setPosts(data)
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return

    try {
      const res = await fetch(`/api/admin/blog/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        setPosts(posts.filter((p) => p.id !== id))
      }
    } catch (error) {
      console.error("Failed to delete post:", error)
      alert("Failed to delete blog post")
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
            Blog Posts
          </h1>
          <p className="text-gray-400">Manage your blog content</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="px-6 py-3 bg-neon-green-light text-dark-primary font-semibold rounded-lg hover:glow-green transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          New Post
        </Link>
      </div>

      <div className="glass border border-neon-green-light/30 rounded-xl overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p className="mb-4">No blog posts yet</p>
            <Link
              href="/admin/blog/new"
              className="text-neon-green-light hover:text-neon-blue-light"
            >
              Create your first post
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="border-b border-neon-green-light/30">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                  Title
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                  Published
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-neon-green-light">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{post.title}</div>
                    {post.featured && (
                      <span className="text-xs text-neon-green-light">Featured</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {post.status === "PUBLISHED" ? (
                      <span className="px-2 py-1 bg-neon-green-light/20 text-neon-green-light rounded text-xs">
                        Published
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded text-xs">
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-300">{post.category}</td>
                  <td className="px-6 py-4 text-gray-300 text-sm">
                    {post.publishedAt
                      ? format(new Date(post.publishedAt), "MMM dd, yyyy")
                      : "-"}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="p-2 hover:bg-neon-green-light/20 rounded transition-colors"
                      >
                        <Edit className="text-neon-green-light" size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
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

