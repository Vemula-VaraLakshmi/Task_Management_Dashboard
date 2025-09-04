import { type NextRequest, NextResponse } from "next/server"

// Mock data for tasks
const tasks = [
  {
    id: 1,
    title: "Creating Awesome Mobile Apps",
    category: "UI/UX Design",
    progress: 90,
    timeLeft: "1 Hour",
    teamMembers: 4,
    status: "active",
  },
  {
    id: 2,
    title: "Creating Fresh Website",
    category: "Web Development",
    progress: 85,
    timeLeft: "2 Hours",
    teamMembers: 3,
    status: "active",
  },
  {
    id: 3,
    title: "Creating Color Palettes",
    category: "Design",
    progress: 100,
    timeLeft: "1 Hour",
    teamMembers: 2,
    status: "completed",
  },
]

export async function GET() {
  return NextResponse.json(tasks)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newTask = {
      id: tasks.length + 1,
      ...body,
      status: "active",
    }

    tasks.push(newTask)

    return NextResponse.json(newTask, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 })
  }
}
