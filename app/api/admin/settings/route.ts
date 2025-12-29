import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requireAuth()

    let settings = await prisma.siteSettings.findUnique({
      where: { id: "1" },
    })

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {},
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    await requireAuth()

    const body = await request.json()

    let settings = await prisma.siteSettings.findUnique({
      where: { id: "1" },
    })

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: body,
      })
    } else {
      settings = await prisma.siteSettings.update({
        where: { id: "1" },
        data: body,
      })
    }

    return NextResponse.json(settings)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update settings" },
      { status: 400 }
    )
  }
}

