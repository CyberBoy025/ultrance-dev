import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    let settings = await prisma.siteSettings.findUnique({
      where: { id: "1" },
    })

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {},
      })
    }

    return NextResponse.json(settings)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch settings" },
      { status: 500 }
    )
  }
}

