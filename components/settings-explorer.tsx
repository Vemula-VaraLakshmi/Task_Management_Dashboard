"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { Calendar, Grid3X3, MessageSquare, Settings, Users, HelpCircle, ChevronDown } from "lucide-react"

export function SettingsExplorer() {
  const [activeTab, setActiveTab] = useState("General")
  const [language, setLanguage] = useState("English (Default)")
  const [timezone, setTimezone] = useState("UTC-5 (Eastern)")
  const [timeFormat, setTimeFormat] = useState("24")

  const handleSaveChanges = async () => {
    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language,
          timezone,
          timeFormat,
        }),
      })

      if (response.ok) {
        console.log("[v0] Settings saved successfully")
      }
    } catch (error) {
      console.error("[v0] Error saving settings:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-8">
          <img src="/images/dnx-logo.png" alt="DNX Logo" className="w-8 h-8" />
          <span className="font-semibold text-lg">DNX</span>
        </div>

        <nav className="space-y-2">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start gap-3 text-gray-600">
              <Grid3X3 className="w-5 h-5" />
              Overview
            </Button>
          </Link>
          <Link href="/tasks">
            <Button variant="ghost" className="w-full justify-start gap-3 text-gray-600">
              <Calendar className="w-5 h-5" />
              Task
            </Button>
          </Link>
          <Link href="/mentors">
            <Button variant="ghost" className="w-full justify-start gap-3 text-gray-600">
              <Users className="w-5 h-5" />
              Mentors
            </Button>
          </Link>
          <Link href="/messages">
            <Button variant="ghost" className="w-full justify-start gap-3 text-gray-600">
              <MessageSquare className="w-5 h-5" />
              Message
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="ghost" className="w-full justify-start gap-3 text-blue-600 bg-blue-50">
              <Settings className="w-5 h-5" />
              Settings
            </Button>
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <img src="/icons/notification-bell-dark.svg" alt="Notifications" className="w-5 h-5" />
            </div>
            <Avatar>
              <AvatarImage src="/images/user-profile.png" />
              <AvatarFallback>DN</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Settings Content */}
        <div className="max-w-2xl">
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200 mb-8">
            <button
              onClick={() => setActiveTab("General")}
              className={`px-4 py-2 font-medium text-sm border-b-2 ${
                activeTab === "General"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              General
            </button>
            <button
              onClick={() => setActiveTab("Notification")}
              className={`px-4 py-2 font-medium text-sm border-b-2 ${
                activeTab === "Notification"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Notification
            </button>
          </div>

          {activeTab === "General" && (
            <div className="space-y-8">
              {/* Language Setting */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Language</label>
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option>English (Default)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Timezone Setting */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Timezone</label>
                <div className="relative">
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option>UTC-5 (Eastern)</option>
                    <option>UTC-8 (Pacific)</option>
                    <option>UTC+0 (GMT)</option>
                    <option>UTC+1 (Central European)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Time Format Setting */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Time Format</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="timeFormat"
                      value="24"
                      checked={timeFormat === "24"}
                      onChange={(e) => setTimeFormat(e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium">24 Hours</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="timeFormat"
                      value="12"
                      checked={timeFormat === "12"}
                      onChange={(e) => setTimeFormat(e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium">12 Hours</span>
                  </label>
                </div>
              </div>

              {/* Save Button */}
              <Button onClick={handleSaveChanges} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">
                Save Changes
              </Button>
            </div>
          )}

          {activeTab === "Notification" && (
            <div className="space-y-6">
              <div className="text-center py-12">
                <p className="text-gray-500">Notification settings coming soon...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Help Center Popup */}
      <div className="fixed bottom-6 left-6">
        <Card className="w-48 bg-gray-900 text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </div>
              <span className="font-medium">Help Center</span>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Having Trouble in Learning. Please contact us for more questions.
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              Go To Help Center
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
