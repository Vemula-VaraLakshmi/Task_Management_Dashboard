"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  Calendar,
  Grid3X3,
  MessageSquare,
  Settings,
  Users,
  Search,
  Phone,
  Video,
  Paperclip,
  Send,
  HelpCircle,
} from "lucide-react"
import Link from "next/link"

export function MessageExplorer() {
  const [selectedContact, setSelectedContact] = useState("Angelie Crison")

  const contacts = [
    {
      name: "Angelie Crison",
      message: "Thank you very much. I'm glad...",
      time: "1m Ago",
      unread: true,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Jakob Saris",
      message: "You : let me tell you about w...",
      time: "2m Ago",
      unread: false,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Emery Korsgard",
      message: "Thank's. You are very helpful...",
      time: "3m Ago",
      unread: true,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Jeremy Zucker",
      message: "You : let me teach you about...",
      time: "4m Ago",
      unread: false,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Nadia Lauren",
      message: "Is there anything I can help? Just...",
      time: "5m Ago",
      unread: true,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Jason Statham",
      message: "You : let me share about...",
      time: "6m Ago",
      unread: false,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Angel Kimberly",
      message: "Okay, I know very well about it...",
      time: "7m Ago",
      unread: true,
      avatar: "/images/dashboard-hero.png",
    },
    {
      name: "Jason Momoa",
      message: "You : let me tell you about...",
      time: "7m Ago",
      unread: false,
      avatar: "/images/dashboard-hero.png",
    },
  ]

  const messages = [
    {
      sender: "user",
      content: "Morning Angelie, I have question about My Task",
      time: "Today 11:52",
      type: "text",
    },
    {
      sender: "contact",
      content: "Yes sure. Any problem with your assignment?",
      time: "Today 11:53",
      type: "text",
    },
    {
      sender: "contact",
      content: "/images/dashboard-hero.png",
      time: "Today 11:53",
      type: "image",
      caption: "How to make a responsive display from the dashboard?",
    },
    {
      sender: "user",
      content: "Is there a plugin to do this task?",
      time: "Today 11:52",
      type: "text",
    },
    {
      sender: "contact",
      content: "No plugins. You just have to make it smaller according to the size of the phone.",
      time: "",
      type: "text",
    },
    {
      sender: "contact",
      content: "Thank you very much. I'm glad you asked about the assignment",
      time: "Today 11:53",
      type: "text",
    },
  ]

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
            <Button variant="ghost" className="w-full justify-start gap-3 text-blue-600 bg-blue-50">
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
      <div className="flex-1 flex">
        {/* Contacts List */}
        <div className="w-80 bg-white border-r border-gray-200">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">Message</h1>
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

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="Search Name" className="pl-10 bg-gray-50 border-gray-200" />
            </div>
          </div>

          {/* Contacts */}
          <div className="overflow-y-auto">
            {contacts.map((contact, index) => (
              <div
                key={index}
                onClick={() => setSelectedContact(contact.name)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                  selectedContact === contact.name ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 truncate">{contact.name}</h3>
                      <span className="text-xs text-gray-500">{contact.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate mt-1">{contact.message}</p>
                  </div>
                  {contact.unread && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-6 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src="/images/dashboard-hero.png" />
                  <AvatarFallback>AC</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="font-semibold text-gray-900">{selectedContact}</h2>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm">
                  <Video className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Phone className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
            <div className="text-center mb-6">
              <span className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm">Today</span>
            </div>

            <div className="space-y-4 max-w-4xl mx-auto">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs lg:max-w-md ${message.sender === "user" ? "order-2" : "order-1"}`}>
                    {message.type === "image" ? (
                      <div className="space-y-2">
                        <div className="bg-blue-600 text-white p-4 rounded-2xl rounded-br-md">
                          <img
                            src={message.content || "/placeholder.svg"}
                            alt="Shared image"
                            className="w-full rounded-lg mb-2"
                          />
                          <p className="text-sm">{message.caption}</p>
                        </div>
                        {message.time && <p className="text-xs text-gray-500 text-right">{message.time}</p>}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div
                          className={`p-4 rounded-2xl ${
                            message.sender === "user"
                              ? "bg-blue-600 text-white rounded-br-md"
                              : "bg-white text-gray-900 rounded-bl-md"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        {message.time && (
                          <p
                            className={`text-xs text-gray-500 ${message.sender === "user" ? "text-right" : "text-left"}`}
                          >
                            {message.time}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-6 bg-white border-t border-gray-200">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Input placeholder="Send your message..." className="pr-12 bg-gray-50 border-gray-200" />
                <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <Paperclip className="w-4 h-4" />
                </Button>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Send className="w-4 h-4" />
              </Button>
            </div>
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
