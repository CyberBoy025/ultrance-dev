import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requireAuth()

    const posts = await prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(posts)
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
      slug,
      excerpt,
      content,
      author,
      category,
      tags,
      status,
      featured,
      readTime,
    } = body

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        author: author || "Somorin Favour",
        category,
        tags: JSON.stringify(tags || []),
        status: status || "DRAFT",
        featured: featured || false,
        readTime,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
      },
    })

    return NextResponse.json(post)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create blog post" },
      { status: 400 }
    )
  }
}

