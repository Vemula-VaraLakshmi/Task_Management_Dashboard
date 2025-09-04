"use client"

import React, { useState } from "react"
import {
  Search,
  Grid3X3,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  Settings,
  Calendar,
  Users,
  MessageSquare,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

const mentorsData = {
  recent: [
    {
      id: 1,
      name: "Jessica Jane",
      role: "Web Developer",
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
    {
      id: 3,
      name: "Curious George",
      role: "UI/UX Design",
      avatar: "/images/dashboard-hero.png",
      tasks: 40,
      rating: 4.7,
      reviews: 750,
      isFollowed: false,
    },
    {
      id: 4,
      name: "Sarah Wilson",
      role: "Product Design",
      avatar: "/images/dashboard-hero.png",
      tasks: 28,
      rating: 4.8,
      reviews: 420,
      isFollowed: false,
    },
  ],
  all: [
    {
      id: 1,
      name: "Jessica Jane",
      role: "Web Developer",
      avatar: "/images/dashboard-hero.png",
      tasks: 40,
      rating: 4.7,
      reviews: 750,
      isFollowed: false,
      bio: "Hi, I'm Jessica Jane. I am a doctoral student at Harvard University majoring in Web...",
    },
    {
      id: 2,
      name: "Alex Stanton",
      role: "UI/UX Designer",
      avatar: "/images/dashboard-hero.png",
      tasks: 60,
      rating: 4.9,
      reviews: 970,
      isFollowed: true,
      bio: "Hi, I'm Alex Stanton. I am a doctoral student at Oxford University majoring in UI/UX...",
    },
    {
      id: 3,
      name: "Antoine Griezmann",
      role: "Android Developer",
      avatar: "/images/dashboard-hero.png",
      tasks: 50,
      rating: 4.8,
      reviews: 830,
      isFollowed: false,
      bio: "Hi, I'm Antoine Griezmann. I'm an Android Developer at Google company...",
    },
    {
      id: 4,
      name: "Anna White",
      role: "3D Design",
      avatar: "/images/dashboard-hero.png",
      tasks: 60,
      rating: 4.8,
      reviews: 870,
      isFollowed: true,
      bio: "Hi, I'm Anna White. I'm a professional 3D Designer at Blender company...",
    },
    {
      id: 5,
      name: "Richard Kyle",
      role: "2D Design",
      avatar: "/images/dashboard-hero.png",
      tasks: 60,
      rating: 4.7,
      reviews: 730,
      isFollowed: false,
      bio: "Hi, I'm Richard Kyle. I'm a professional 2D Designer at Photoshop company...",
    },
    {
      id: 6,
      name: "Julia Phillips",
      role: "iOS Developer",
      avatar: "/images/dashboard-hero.png",
      tasks: 60,
      rating: 4.9,
      reviews: 910,
      isFollowed: false,
      bio: "Hi, I'm Julia Phillips. I'm a senior manager at Apple company...",
    },
  ],
}

export function MentorExplorer() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showHelpCenter, setShowHelpCenter] = useState(true)

  const MentorCard = ({ mentor, isCompact = false }: { mentor: any; isCompact?: boolean }) => (
    <div className={`bg-white rounded-xl p-6 border border-gray-100 ${isCompact ? "min-w-[280px]" : ""}`}> 
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={mentor.avatar || "/placeholder.svg"} alt={mentor.name} />
            <AvatarFallback>
              {mentor.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <Link href={`/mentors/${mentor.id}`} passHref legacyBehavior>
              <a className="font-semibold text-gray-900 hover:underline cursor-pointer">
                {mentor.name}
              </a>
            </Link>
            <p className="text-sm text-gray-500">{mentor.role}</p>
          </div>
        </div>
        <Button
          variant={mentor.isFollowed ? "secondary" : "ghost"}
          size="sm"
          className={mentor.isFollowed ? "text-gray-600" : "text-blue-600 hover:text-blue-700"}
          onClick={(e) => {
            e.stopPropagation();
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("toggleFollow", { detail: { id: mentor.id } }));
            }
          }}
        >
          {mentor.isFollowed ? "Followed" : "+ Follow"}
        </Button>
      </div>

      {!isCompact && mentor.bio && <p className="text-sm text-gray-600 mb-4 line-clamp-2">{mentor.bio}</p>}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{mentor.tasks} Task</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{mentor.rating}</span>
            <span className="text-sm text-gray-500">({mentor.reviews} Reviews)</span>
          </div>
        </div>
      </div>
    </div>
  )

  // ...existing code...
  const [mentors, setMentors] = useState(mentorsData);

  // Listen for follow toggle events
  React.useEffect(() => {
    const handler = (e: any) => {
      const id = e.detail.id;
      setMentors((prev: any) => {
        const update = { ...prev };
        ["recent", "all"].forEach((key) => {
          update[key] = update[key].map((m: any) =>
            m.id === id ? { ...m, isFollowed: !m.isFollowed } : m
          );
        });
        return update;
      });
    };
    window.addEventListener("toggleFollow", handler);
    return () => window.removeEventListener("toggleFollow", handler);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 p-6">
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
            <Button variant="ghost" className="w-full justify-start gap-3 text-blue-600 bg-blue-50">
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
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Explore Mentors</h1>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="relative">
              <img src="/icons/notification-bell-24.svg" alt="Notifications" className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </Button>
            <Avatar className="w-10 h-10">
              <AvatarImage src="/images/user-profile.png" alt="User" />
              <AvatarFallback>DN</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search Mentors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Grid3X3 className="w-4 h-4" />
            Category
          </Button>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <ArrowUpDown className="w-4 h-4" />
            Sort By : Popular
          </Button>
        </div>

        {/* Recent Mentors */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Mentors</h2>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4">
            {mentors.recent.map((mentor: any) => (
              <MentorCard key={mentor.id} mentor={mentor} isCompact />
            ))}
          </div>
        </div>

        {/* All Mentors */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Mentors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentors.all.map((mentor: any) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </div>
      </div>

      {/* Help Center Popup */}
      {showHelpCenter && (
        <div className="fixed bottom-6 left-6 w-64 bg-gray-900 text-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-lg">?</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHelpCenter(false)}
              className="text-white hover:bg-white hover:bg-opacity-10 h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
          <h3 className="font-semibold mb-2">Help Center</h3>
          <p className="text-sm text-gray-300 mb-4">
            Having Trouble in Learning. Please contact us for more questions.
          </p>
          <Button className="w-full bg-white text-gray-900 hover:bg-gray-100">Go To Help Center</Button>
        </div>
      )}
    </div>
  )
}
