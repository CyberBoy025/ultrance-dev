"use client"

import { useEffect, useState } from "react"
import { Mail, Trash2, Check, X } from "lucide-react"
import { format } from "date-fns"

interface Contact {
  id: string
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  createdAt: string
}

export default function MessagesPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Contact | null>(null)

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/admin/contacts")
      if (res.ok) {
        const data = await res.json()
        setContacts(data)
      }
    } catch (error) {
      console.error("Failed to fetch contacts:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkRead = async (id: string, read: boolean) => {
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read }),
      })

      if (res.ok) {
        setContacts(
          contacts.map((c) => (c.id === id ? { ...c, read } : c))
        )
      }
    } catch (error) {
      console.error("Failed to update contact:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return

    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        setContacts(contacts.filter((c) => c.id !== id))
        if (selected?.id === id) {
          setSelected(null)
        }
      }
    } catch (error) {
      console.error("Failed to delete contact:", error)
      alert("Failed to delete message")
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
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-neon-blue-light">
          Contact Messages
        </h1>
        <p className="text-gray-400">Manage incoming contact form submissions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="glass border border-neon-blue-light/30 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-neon-blue-light/30">
              <h2 className="font-semibold text-neon-blue-light">Messages</h2>
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {contacts.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <Mail className="mx-auto mb-2 opacity-50" size={32} />
                  <p>No messages yet</p>
                </div>
              ) : (
                contacts.map((contact) => (
                  <div
                    key={contact.id}
                    onClick={() => setSelected(contact)}
                    className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${
                      selected?.id === contact.id
                        ? "bg-neon-blue-light/10 border-l-2 border-l-neon-blue-light"
                        : ""
                    } ${!contact.read ? "bg-blue-500/5" : ""}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-white truncate">
                        {contact.subject}
                      </h3>
                      {!contact.read && (
                        <span className="w-2 h-2 bg-neon-blue-light rounded-full flex-shrink-0 mt-1 ml-2" />
                      )}
                    </div>
                    <p className="text-sm text-gray-400 truncate">{contact.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(contact.createdAt), "MMM dd, yyyy HH:mm")}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <div className="glass border border-neon-blue-light/30 rounded-xl p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {selected.subject}
                  </h2>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{selected.name}</span>
                    <span>•</span>
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-neon-blue-light hover:text-neon-green-light"
                    >
                      {selected.email}
                    </a>
                    <span>•</span>
                    <span>
                      {format(new Date(selected.createdAt), "MMM dd, yyyy HH:mm")}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleMarkRead(selected.id, !selected.read)}
                    className={`p-2 rounded transition-colors ${
                      selected.read
                        ? "hover:bg-yellow-500/20 text-yellow-400"
                        : "hover:bg-green-500/20 text-green-400"
                    }`}
                    title={selected.read ? "Mark as unread" : "Mark as read"}
                  >
                    {selected.read ? <X size={18} /> : <Check size={18} />}
                  </button>
                  <button
                    onClick={() => handleDelete(selected.id)}
                    className="p-2 hover:bg-red-500/20 text-red-400 rounded transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-gray-300">
                  {selected.message}
                </div>
              </div>
            </div>
          ) : (
            <div className="glass border border-neon-blue-light/30 rounded-xl p-12 text-center">
              <Mail className="mx-auto mb-4 text-gray-500" size={48} />
              <p className="text-gray-400">Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

