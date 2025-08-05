import { type NextRequest, NextResponse } from "next/server"
import { createEvent, saveActivities, saveTimeSlots } from "@/lib/database"
import { estimateActivityCosts } from "@/lib/pricing-service"

export async function POST(request: NextRequest) {
  try {
    const { title, location, activities, timeSlots } = await request.json()

    const eventId = await createEvent({
      type: "plan-together",
      title,
      location,
      budget: "",
    })

    // Estimate costs for activities and save them
    const activitiesWithCosts = await Promise.all(
      activities.map(async (activity: any) => {
        const estimatedCost = await estimateActivityCosts(activity.name, location, 50) // Default budget
        return {
          ...activity,
          estimatedCost,
        }
      }),
    )

    await saveActivities(eventId, activitiesWithCosts)
    await saveTimeSlots(eventId, timeSlots)

    return NextResponse.json({
      eventId,
      eventLink: `${process.env.NEXT_PUBLIC_BASE_URL}/event/${eventId}`,
    })
  } catch (error) {
    console.error("Plan together error:", error)
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 })
  }
}
