import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requireAuth()

    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(projects)
  } catch (error) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth()

    const body = await request.json()
    const {
      title,
      description,
      longDescription,
      slug,
      tags,
      techStack,
      securityHighlights,
      screenshots,
      year,
      category,
      featured,
    } = body

    const project = await prisma.project.create({
      data: {
        title,
        description,
        longDescription: longDescription || "",
        slug,
        tags: JSON.stringify(tags || []),
        techStack: JSON.stringify(techStack || []),
        securityHighlights: JSON.stringify(securityHighlights || []),
        screenshots: JSON.stringify(screenshots || []),
        year,
        category,
        featured: featured || false,
      },
    })

    return NextResponse.json(project)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create project" },
      { status: 400 }
    )
  }
}

