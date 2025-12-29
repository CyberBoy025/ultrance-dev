import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requireAuth()

    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(bookings)
  } catch (error) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message, bookedDate } = body

    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        phone,
        message,
        bookedDate: bookedDate ? new Date(bookedDate) : null,
      },
    })

    return NextResponse.json(booking)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create booking" },
      { status: 400 }
    )
  }
}

