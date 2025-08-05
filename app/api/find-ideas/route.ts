import { type NextRequest, NextResponse } from "next/server"
import { generateActivitySuggestions } from "@/lib/ai-service"
import { estimateActivityCosts } from "@/lib/pricing-service"

export async function POST(request: NextRequest) {
  try {
    const { budget, people, location, datetime } = await request.json()

    // Generate activity suggestions using AI
    const suggestions = await generateActivitySuggestions({
      budget: Number.parseFloat(budget),
      people: Number.parseInt(people),
      location,
      datetime,
    })

    // Estimate costs for each suggestion
    const suggestionsWithCosts = await Promise.all(
      suggestions.map(async (suggestion: any) => {
        const estimatedCost = await estimateActivityCosts(suggestion.name, location, Number.parseFloat(budget))
        return {
          ...suggestion,
          estimatedCost,
        }
      }),
    )

    return NextResponse.json({
      suggestions: suggestionsWithCosts,
    })
  } catch (error) {
    console.error("Find ideas error:", error)
    return NextResponse.json({ error: "Failed to find activity ideas" }, { status: 500 })
  }
}
