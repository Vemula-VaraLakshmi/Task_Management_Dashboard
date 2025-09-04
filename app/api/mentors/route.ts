import { type NextRequest, NextResponse } from "next/server"

// Mock data for mentors
const mentors = [
  {
    id: 1,
    name: "Jessica Jane",
    role: "Web Developer",
    tasks: 40,
    rating: 4.7,
    reviews: 750,
    followed: false,
    bio: "Hi, I'm Jessica Jane. I am a doctoral student at Harvard University majoring in Web Development...",
  },
  {
    id: 2,
    name: "Abraham Lincoln",
    role: "3D Design",
    tasks: 32,
    rating: 4.9,
    reviews: 510,
    followed: true,
    bio: "Hi, I'm Abraham Lincoln. I am a doctoral student at Oxford University majoring in UI/UX Design...",
  },
  {
    id: 3,
    name: "Curious George",
    role: "UI/UX Design",
    tasks: 40,
    rating: 4.7,
    reviews: 750,
    followed: false,
    bio: "Hi, I'm Curious George. I'm an experienced UI/UX designer with expertise in mobile applications...",
  },
]

export async function GET() {
  return NextResponse.json(mentors)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { mentorId, action } = body

    const mentor = mentors.find((m) => m.id === mentorId)
    if (!mentor) {
      return NextResponse.json({ error: "Mentor not found" }, { status: 404 })
    }

    if (action === "follow") {
      mentor.followed = true
    } else if (action === "unfollow") {
      mentor.followed = false
    }

    return NextResponse.json(mentor)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update mentor" }, { status: 500 })
  }
}
