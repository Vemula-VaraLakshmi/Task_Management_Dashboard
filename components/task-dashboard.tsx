"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  Calendar,
  Clock,
  Grid3X3,
  MessageSquare,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
  Star,
  HelpCircle,
  MoreHorizontal,
} from "lucide-react"

export function TaskDashboard() {
  const [selectedDate, setSelectedDate] = useState(14)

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
            <Button variant="ghost" className="w-full justify-start gap-3 text-blue-600 bg-blue-50">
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
            <Button variant="ghost" className="w-full justify-start gap-3 text-gray-600">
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Hi, Dennis Nzioki</h1>
            <p className="text-gray-600">Let's finish your task today!</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <img src="/icons/notification-bell.svg" alt="Notifications" className="w-5 h-5" />
            </div>
            <Avatar>
              <AvatarImage src="/images/user-profile.png" />
              <AvatarFallback>DN</AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Running Task & Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Running Task Card */}
              <Card className="bg-gray-900 text-white">
                <CardHeader>
                  <CardTitle className="text-lg">Running Task</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold mb-4">65</div>
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16">
                      <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#374151"
                          strokeWidth="3"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth="3"
                          strokeDasharray="45, 100"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-semibold">45%</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">100</div>
                      <div className="text-gray-400 text-sm">Task</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Chart */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Activity</CardTitle>
                  <select className="text-sm border rounded px-2 py-1">
                    <option>Today</option>
                    <option>Yesterday</option>
                    <option>This Week</option>
                    <option>This Year</option>
                  </select>
                </CardHeader>
                <CardContent>
                  <div className="h-32 flex items-end justify-between gap-2">
                    {[1, 2, 3, 2, 1, 2, 1].map((height, i) => (
                      <div key={i} className="flex flex-col items-center gap-2">
                        <div className="w-8 bg-blue-500 rounded-t" style={{ height: `${height * 20}px` }} />
                        <span className="text-xs text-gray-500">{["S", "M", "T", "W", "T", "F", "S"][i]}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="secondary" className="bg-gray-900 text-white">
                      2 Task
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Mentors */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl">Monthly Mentors</CardTitle>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {(() => {
                  const [monthlyMentors, setMonthlyMentors] = React.useState([
                    {
                      id: 1,
                      name: "Curious George",
                      role: "UI UX Design",
                      avatar: "/images/dashboard-hero.png",
                      tasks: 40,
                      rating: 4.7,
                      reviews: 750,
                      isFollowed: false,
                    },
                    {
                      id: 2,
                      name: "Abraham Lincoln",
                      role: "3D Design",
                      avatar: "/images/dashboard-hero.png",
                      tasks: 32,
                      rating: 4.9,
                      reviews: 510,
                      isFollowed: true,
                    },
                  ]);
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {monthlyMentors.map((mentor, idx) => (
                        <div key={mentor.id} className="flex items-center gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={mentor.avatar} />
                            <AvatarFallback>{mentor.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-semibold">{mentor.name}</h3>
                            <p className="text-sm text-gray-600">{mentor.role}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">{mentor.tasks} Task</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm">{mentor.rating} ({mentor.reviews} Reviews)</span>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant={mentor.isFollowed ? "secondary" : "outline"}
                            size="sm"
                            onClick={() => {
                              setMonthlyMentors((prev) =>
                                prev.map((m, i) =>
                                  i === idx ? { ...m, isFollowed: !m.isFollowed } : m
                                )
                              );
                            }}
                          >
                            {mentor.isFollowed ? "Followed" : "+ Follow"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl">Upcoming Task</CardTitle>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Task 1 */}
                  <div className="space-y-4">
                    <img
                      src="/images/dashboard-hero.png"
                      alt="Mobile App Design"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <div>
                      <Link href="/tasks/5" passHref legacyBehavior>
                        <a className="block">
                          <h3 className="font-semibold mb-1 hover:underline cursor-pointer">Creating Mobile App Design</h3>
                        </a>
                      </Link>
                      <p className="text-sm text-gray-600 mb-3">UI UX Design</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span className="text-blue-600 font-medium">75%</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">3 Days Left</span>
                        </div>
                        <div className="flex -space-x-2">
                          {[1, 2, 3, 4].map((i) => (
                            <Avatar key={i} className="w-6 h-6 border-2 border-white">
                              <AvatarImage src="/images/dashboard-hero.png" />
                              <AvatarFallback className="text-xs">T{i}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Task 2 */}
                  <div className="space-y-4">
                    <img
                      src="/images/dashboard-hero.png"
                      alt="Website Design"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <div>
                      <Link href="/tasks/6" passHref legacyBehavior>
                        <a className="block">
                          <h3 className="font-semibold mb-1 hover:underline cursor-pointer">Creating Perfect Website</h3>
                        </a>
                      </Link>
                      <p className="text-sm text-gray-600 mb-3">Web Developer</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span className="text-blue-600 font-medium">85%</span>
                        </div>
                        <Progress value={85} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">4 Days Left</span>
                        </div>
                        <div className="flex -space-x-2">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Avatar key={i} className="w-6 h-6 border-2 border-white">
                              <AvatarImage src="/images/dashboard-hero.png" />
                              <AvatarFallback className="text-xs">T{i}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Calendar */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  <span className="font-semibold">July 2022</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 text-center text-sm">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                    <div key={day} className="p-2 text-gray-500 font-medium">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 35 }, (_, i) => {
                    const date = i - 9 + 1
                    const isCurrentMonth = date > 0 && date <= 31
                    const isSelected = date === selectedDate
                    return (
                      <button
                        key={i}
                        onClick={() => isCurrentMonth && setSelectedDate(date)}
                        className={`p-2 text-sm rounded-full ${
                          !isCurrentMonth
                            ? "text-gray-300"
                            : isSelected
                              ? "bg-blue-600 text-white"
                              : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {isCurrentMonth ? date : ""}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Task Today */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Task Today</CardTitle>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QFQGgvoNZqhJ6bTgYS4PkYqHsSOhTU.png"
                  alt="Task Today"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold mb-1">Creating Awesome Mobile Apps</h3>
                  <p className="text-sm text-gray-600 mb-3">UI/UX Designer</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="text-blue-600 font-medium">90%</span>
                    </div>
                    <Progress value={90} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">1 Hour</span>
                    </div>
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <Avatar key={i} className="w-6 h-6 border-2 border-white">
                          <AvatarImage src="/images/dashboard-hero.png" />
                          <AvatarFallback className="text-xs">T{i}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Detail Task</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-3">
                        <span className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                          1
                        </span>
                        <span className="text-gray-700">Understanding the tools in Figma</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                          2
                        </span>
                        <span className="text-gray-700">Understand the basics of making designs</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                          3
                        </span>
                        <span className="text-gray-700">Design a mobile application with figma</span>
                      </div>
                    </div>
                  </div>

                  <Link href="/tasks">
                    <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">Go To Detail</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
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
