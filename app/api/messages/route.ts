import { type NextRequest, NextResponse } from "next/server"

// Mock data for messages
const conversations = [
  {
    id: 1,
    name: "Angelie Crison",
    lastMessage: "Thank you very much. I'm glad...",
    timestamp: "1m Ago",
    online: true,
    unread: true,
    messages: [
      {
        id: 1,
        sender: "user",
        content: "Morning Angelie, I have question about My Task",
        timestamp: "Today 11:52",
      },
      {
        id: 2,
        sender: "contact",
        content: "Yes sure. Any problem with your assignment?",
        timestamp: "Today 11:53",
      },
    ],
  },
  {
    id: 2,
    name: "Jakob Saris",
    lastMessage: "You : let me tell you about w...",
    timestamp: "2m Ago",
    online: false,
    unread: false,
    messages: [],
  },
]

export async function GET() {
  return NextResponse.json(conversations)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { conversationId, message } = body

    const conversation = conversations.find((c) => c.id === conversationId)
    if (!conversation) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 })
    }

    const newMessage = {
      id: conversation.messages.length + 1,
      sender: "user",
      content: message,
      timestamp: new Date().toLocaleString(),
    }

    conversation.messages.push(newMessage)
    conversation.lastMessage = message
    conversation.timestamp = "Just now"

    return NextResponse.json(newMessage, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
