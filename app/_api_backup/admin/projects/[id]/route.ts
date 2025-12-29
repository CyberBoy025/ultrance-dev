import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAuth()

    const project = await prisma.project.findUnique({
      where: { id: params.id },
    })

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(project)
  } catch (error) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const project = await prisma.project.update({
      where: { id: params.id },
      data: {
        title,
        description,
        longDescription,
        slug,
        tags: JSON.stringify(tags || []),
        techStack: JSON.stringify(techStack || []),
        securityHighlights: JSON.stringify(securityHighlights || []),
        screenshots: JSON.stringify(screenshots || []),
        year,
        category,
        featured,
      },
    })

    return NextResponse.json(project)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update project" },
      { status: 400 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAuth()

    await prisma.project.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete project" },
      { status: 400 }
    )
  }
}

