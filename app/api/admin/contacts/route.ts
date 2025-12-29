import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requireAuth()

    const contacts = await prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(contacts)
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
    const { name, email, subject, message } = body

    const contact = await prisma.contact.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    })

    return NextResponse.json(contact)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create contact" },
      { status: 400 }
    )
  }
}

