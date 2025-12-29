"use client"

import { useState } from "react"
import { FileText, Save } from "lucide-react"

export default function ContentPage() {
  const [activeTab, setActiveTab] = useState<"about" | "services" | "cybersecurity">("about")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-neon-blue-light">Content Manager</h1>
        <p className="text-gray-400">Edit page content</p>
      </div>

      <div className="glass border border-neon-blue-light/30 rounded-xl overflow-hidden">
        <div className="flex border-b border-neon-blue-light/30">
          <button
            onClick={() => setActiveTab("about")}
            className={`px-6 py-4 font-medium transition-colors ${
              activeTab === "about"
                ? "bg-neon-blue-light/20 text-neon-blue-light border-b-2 border-neon-blue-light"
                : "text-gray-400 hover:text-neon-blue-light"
            }`}
          >
            About Page
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`px-6 py-4 font-medium transition-colors ${
              activeTab === "services"
                ? "bg-neon-blue-light/20 text-neon-blue-light border-b-2 border-neon-blue-light"
                : "text-gray-400 hover:text-neon-blue-light"
            }`}
          >
            Services Page
          </button>
          <button
            onClick={() => setActiveTab("cybersecurity")}
            className={`px-6 py-4 font-medium transition-colors ${
              activeTab === "cybersecurity"
                ? "bg-neon-blue-light/20 text-neon-blue-light border-b-2 border-neon-blue-light"
                : "text-gray-400 hover:text-neon-blue-light"
            }`}
          >
            Cybersecurity Page
          </button>
        </div>

        <div className="p-6">
          {activeTab === "about" && (
            <div className="space-y-4">
              <p className="text-gray-400">
                About page content editor will be available here. You can edit the about page
                content through the Settings page or by updating the SiteSettings model directly.
              </p>
            </div>
          )}

          {activeTab === "services" && (
            <div className="space-y-4">
              <p className="text-gray-400">
                Services page content editor will be available here. Edit services list and
                descriptions through the Settings API.
              </p>
            </div>
          )}

          {activeTab === "cybersecurity" && (
            <div className="space-y-4">
              <p className="text-gray-400">
                Cybersecurity page content editor will be available here. Manage cybersecurity
                page sections and content.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

