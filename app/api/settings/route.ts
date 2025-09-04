import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, you would use a database
let userSettings = {
  language: "English (Default)",
  timezone: "UTC-5 (Eastern)",
  timeFormat: "24",
}

export async function GET() {
  return NextResponse.json(userSettings)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the incoming data
    const { language, timezone, timeFormat } = body

    if (!language || !timezone || !timeFormat) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Update settings (in production, save to database)
    userSettings = {
      language,
      timezone,
      timeFormat,
    }

    console.log("[v0] Settings updated:", userSettings)

    return NextResponse.json({
      message: "Settings saved successfully",
      settings: userSettings,
    })
  } catch (error) {
    console.error("[v0] Error saving settings:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
