"use client";

import { usePathname } from "next/navigation";

export default function ConditionalBackground() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 grid-pattern -z-10 dark:opacity-20 opacity-10"></div>
      <div className="scanlines"></div>
    </>
  );
}

