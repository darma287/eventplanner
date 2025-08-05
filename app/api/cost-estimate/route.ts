import { type NextRequest, NextResponse } from "next/server"
import { generateShoppingList } from "@/lib/ai-service"
import { calculateCosts } from "@/lib/pricing-service"
import { createEvent, saveActivity } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const { activity, people, location, budget } = await request.json()

    // Generate shopping list using AI
    const shoppingList = await generateShoppingList(activity, Number.parseInt(people), location, budget)

    // Calculate costs using local pricing
    const breakdown = await calculateCosts(shoppingList, Number.parseInt(people), location)

    // Save to database for sharing
    const eventId = await createEvent({
      type: "cost-estimate",
      title: `Cost estimate for ${activity}`,
      location,
      budget,
    })

    await saveActivity(eventId, {
      name: activity,
      costPerPerson: breakdown.costPerPerson,
      totalCost: breakdown.totalCost,
      breakdown: JSON.stringify(breakdown),
    })

    return NextResponse.json({
      breakdown,
      shareLink: `${process.env.NEXT_PUBLIC_BASE_URL}/event/${eventId}`,
    })
  } catch (error) {
    console.error("Cost estimate error:", error)
    return NextResponse.json({ error: "Failed to calculate cost" }, { status: 500 })
  }
}
