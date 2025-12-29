import { NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requireAuth()

    const [projects, blogPosts, contacts, bookings] = await Promise.all([
      prisma.project.count(),
      prisma.blogPost.count(),
      prisma.contact.count(),
      prisma.booking.count(),
    ])

    const recentContacts = await prisma.contact.count({
      where: { read: false },
    })

    const newBookings = await prisma.booking.count({
      where: { status: "NEW" },
    })

    const publishedPosts = await prisma.blogPost.count({
      where: { status: "PUBLISHED" },
    })

    return NextResponse.json({
      projects,
      blogPosts,
      publishedPosts,
      contacts,
      unreadContacts: recentContacts,
      bookings,
      newBookings,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }
}

