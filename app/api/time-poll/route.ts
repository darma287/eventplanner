import { type NextRequest, NextResponse } from "next/server"
import { createEvent, saveTimeSlots } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const { title, timeSlots } = await request.json()

    const eventId = await createEvent({
      type: "time-poll",
      title,
      location: "",
      budget: "",
    })

    await saveTimeSlots(eventId, timeSlots)

    return NextResponse.json({
      eventId,
      eventLink: `${process.env.NEXT_PUBLIC_BASE_URL}/event/${eventId}`,
    })
  } catch (error) {
    console.error("Time poll error:", error)
    return NextResponse.json({ error: "Failed to create time poll" }, { status: 500 })
  }
}
