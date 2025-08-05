import { type NextRequest, NextResponse } from "next/server"
import { saveVote } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { participantName, selectedActivities, selectedTimeSlots } = await request.json()

    await saveVote(params.id, {
      participantName: participantName || "Anonymous",
      selectedActivities,
      selectedTimeSlots,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Vote error:", error)
    return NextResponse.json({ error: "Failed to save vote" }, { status: 500 })
  }
}
