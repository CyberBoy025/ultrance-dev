export const dynamic = "force-dynamic";

import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { getSession } from "@/lib/auth"
import AdminNavbar from "@/components/admin/AdminNavbar"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers()
  const pathname = headersList.get("x-pathname") || ""
  
  // Skip auth check for login page
  const isLoginPage = pathname === "/admin/login" || pathname.startsWith("/admin/login/")
  
  if (!isLoginPage) {
    const session = await getSession()

    if (!session || session.user.role !== "ADMIN") {
      redirect("/admin/login")
    }
  }

  // Don't show navbar and layout wrapper on login page
  if (isLoginPage) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-dark-primary">
      <AdminNavbar />
      <main className="pt-20">{children}</main>
    </div>
  )
}

