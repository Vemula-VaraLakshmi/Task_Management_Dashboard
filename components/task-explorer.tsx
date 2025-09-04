"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  Grid3X3,
  Calendar,
  Users,
  MessageSquare,
  Settings,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const timeLimitTasks = [
  {
    id: 1,
    title: "Creating Awesome Mobile Apps",
    category: "UI/UX Design",
    progress: 30,
    timeLeft: "1 Hour",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "John", avatar: "/images/dashboard-hero.png" },
      { name: "Jane", avatar: "/images/dashboard-hero.png" },
      { name: "Bob", avatar: "/images/dashboard-hero.png" },
      { name: "Alice", avatar: "/images/dashboard-hero.png" },
    ],
  },
  {
    id: 2,
    title: "Creating Fresh Website",
    category: "Web Design",
    progress: 85,
    timeLeft: "2 Hour",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Mike", avatar: "/images/dashboard-hero.png" },
      { name: "Sarah", avatar: "/images/dashboard-hero.png" },
      { name: "Tom", avatar: "/images/dashboard-hero.png" },
      { name: "Lisa", avatar: "/images/dashboard-hero.png" },
    ],
  },
  {
    id: 3,
    title: "Creating Color Palettes",
    category: "UI Design",
    progress: 100,
    timeLeft: "1 Hour",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "David", avatar: "/images/dashboard-hero.png" },
      { name: "Emma", avatar: "/images/dashboard-hero.png" },
      { name: "Chris", avatar: "/images/dashboard-hero.png" },
      { name: "Anna", avatar: "/images/dashboard-hero.png" },
    ],
  },
  {
    id: 4,
    title: "Awesome Mobile Apps",
    category: "Mobile Design",
    progress: 45,
    timeLeft: "3 Hour",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Peter", avatar: "/images/dashboard-hero.png" },
      { name: "Kate", avatar: "/images/dashboard-hero.png" },
      { name: "Mark", avatar: "/images/dashboard-hero.png" },
      { name: "Sophie", avatar: "/images/dashboard-hero.png" },
    ],
  },
]

const newTasks = [
  {
    id: 5,
    title: "Creating Mobile App Design",
    category: "UI/UX Design",
    progress: 75,
    timeLeft: "3 Days Left",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Alex", avatar: "/images/dashboard-hero.png" },
      { name: "Maya", avatar: "/images/dashboard-hero.png" },
      { name: "Ryan", avatar: "/images/dashboard-hero.png" },
      { name: "Zoe", avatar: "/images/dashboard-hero.png" },
    ],
  },
  {
    id: 6,
    title: "Creating Perfect Website",
    category: "Web Developer",
    progress: 85,
    timeLeft: "4 Days Left",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Jake", avatar: "/images/dashboard-hero.png" },
      { name: "Lily", avatar: "/images/dashboard-hero.png" },
      { name: "Sam", avatar: "/images/dashboard-hero.png" },
      { name: "Nina", avatar: "/images/dashboard-hero.png" },
    ],
  },
  {
    id: 7,
    title: "Mobile App Design",
    category: "UI/UX Design",
    progress: 65,
    timeLeft: "3 Days Left",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Leo", avatar: "/images/dashboard-hero.png" },
      { name: "Mia", avatar: "/images/dashboard-hero.png" },
      { name: "Ben", avatar: "/images/dashboard-hero.png" },
      { name: "Eva", avatar: "/images/dashboard-hero.png" },
    ],
  },
  {
    id: 8,
    title: "Creating Mobile App Design",
    category: "UI/UX Design",
    progress: 90,
    timeLeft: "10 Days Left",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Max", avatar: "/images/dashboard-hero.png" },
      { name: "Ava", avatar: "/images/dashboard-hero.png" },
      { name: "Ian", avatar: "/images/dashboard-hero.png" },
      { name: "Zara", avatar: "/images/dashboard-hero.png" },
    ],
  },
]

function TaskCard({ task, isTimeLimit = false }: { task: any; isTimeLimit?: boolean }) {
  return (
    <Link href={`/tasks/${task.id}`} passHref legacyBehavior>
      <a style={{ textDecoration: 'none' }}>
        <Card className="group hover:shadow-lg transition-all duration-200 border-0 bg-white cursor-pointer">
          <CardContent className="p-0">
            <div className="relative overflow-hidden rounded-t-lg">
              <Image
                src={task.image || "/placeholder.svg"}
                alt={task.title}
                width={300}
                height={160}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-gray-900 text-sm leading-tight">{task.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{task.category}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-blue-600">{task.progress}%</span>
                </div>
                <Progress value={task.progress} className="h-2" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <Clock className="w-3 h-3" />
                  <span>{task.timeLeft}</span>
                </div>
                <div className="flex -space-x-2">
                  {task.teamMembers.slice(0, 4).map((member: any, index: number) => (
                    <Avatar key={index} className="w-6 h-6 border-2 border-white">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback className="text-xs">{member.name[0]}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </a>
    </Link>
  )
}

function HelpCenter() {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <Card className="w-48 bg-gray-900 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">?</span>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Help Center</h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Having Trouble in Learning. Please contact us for more questions.
              </p>
              <Button size="sm" className="w-full bg-white text-gray-900 hover:bg-gray-100 text-xs h-8">
                Go To Help Center
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function TaskExplorer() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-40">
        <div className="p-6">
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
              <Button variant="ghost" className="w-full justify-start gap-3 text-blue-600 bg-blue-50">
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
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <img src="/images/dnx-logo.png" alt="DNX Logo" className="w-8 h-8" />
                <h1 className="text-xl font-semibold text-gray-900">Explore Task</h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <img src="/icons/notification-bell-24.svg" alt="Notifications" className="w-5 h-5" />
              </div>
              <Avatar className="w-10 h-10">
                <AvatarImage src="/images/user-profile.png" alt="User" />
                <AvatarFallback>DN</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-8 space-y-8">
          {/* Search and Filters */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search Task"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Filter className="w-4 h-4" />
                Category
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                Sort by: Deadline
              </Button>
            </div>
          </div>

          {/* Time Limit Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Time Limit</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {timeLimitTasks.map((task) => (
                <TaskCard key={task.id} task={task} isTimeLimit={true} />
              ))}
            </div>
          </section>

          {/* New Task Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">New Task</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </section>
        </main>
      </div>

      <HelpCenter />
    </div>
  )
}
