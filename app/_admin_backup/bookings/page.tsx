"use client"

import { useEffect, useState } from "react"
import { Calendar, Trash2, Edit } from "lucide-react"
import { format } from "date-fns"

interface Booking {
  id: string
  name: string
  email: string
  phone?: string
  message?: string
  status: "NEW" | "CONTACTED" | "CLOSED"
  bookedDate?: string
  notes?: string
  createdAt: string
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Booking | null>(null)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/admin/bookings")
      if (res.ok) {
        const data = await res.json()
        setBookings(data)
      }
    } catch (error) {
      console.error("Failed to fetch bookings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id: string, status: "NEW" | "CONTACTED" | "CLOSED", notes?: string) => {
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      })

      if (res.ok) {
        setBookings(
          bookings.map((b) => (b.id === id ? { ...b, status, notes } : b))
        )
        setEditing(null)
      }
    } catch (error) {
      console.error("Failed to update booking:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return

    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        setBookings(bookings.filter((b) => b.id !== id))
      }
    } catch (error) {
      console.error("Failed to delete booking:", error)
      alert("Failed to delete booking")
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-400">Loading...</div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "NEW":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      case "CONTACTED":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
      case "CLOSED":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/50"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-neon-green-light">
          Booking Requests
        </h1>
        <p className="text-gray-400">Manage Calendly booking requests</p>
      </div>

      <div className="glass border border-neon-green-light/30 rounded-xl overflow-hidden">
        {bookings.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <Calendar className="mx-auto mb-4 opacity-50" size={48} />
            <p>No booking requests yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-neon-green-light/30">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neon-green-light">
                    Date
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-neon-green-light">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{booking.name}</div>
                      {booking.message && (
                        <div className="text-sm text-gray-400 line-clamp-1 mt-1">
                          {booking.message}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-300">{booking.email}</div>
                      {booking.phone && (
                        <div className="text-sm text-gray-400">{booking.phone}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          handleStatusChange(booking.id, e.target.value as "NEW" | "CONTACTED" | "CLOSED", booking.notes)
                        }
                        className={`px-3 py-1 rounded border text-sm font-medium ${getStatusColor(
                          booking.status
                        )} bg-transparent cursor-pointer`}
                      >
                        <option value="NEW">New</option>
                        <option value="CONTACTED">Contacted</option>
                        <option value="CLOSED">Closed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300">
                      {booking.bookedDate
                        ? format(new Date(booking.bookedDate), "MMM dd, yyyy")
                        : "-"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditing(booking)}
                          className="p-2 hover:bg-neon-green-light/20 rounded transition-colors"
                        >
                          <Edit className="text-neon-green-light" size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(booking.id)}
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
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass border border-neon-green-light/30 rounded-xl p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4 text-neon-green-light">
              Edit Booking
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Notes
                </label>
                <textarea
                  rows={4}
                  value={editing.notes || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, notes: e.target.value })
                  }
                  className="w-full px-4 py-3 glass-light rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-green-light text-white"
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() =>
                    handleStatusChange(editing.id, editing.status, editing.notes)
                  }
                  className="flex-1 px-4 py-2 bg-neon-green-light text-dark-primary rounded-lg font-semibold"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(null)}
                  className="flex-1 px-4 py-2 glass border border-white/10 rounded-lg hover:border-neon-green-light/50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

