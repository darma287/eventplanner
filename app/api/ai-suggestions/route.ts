import { type NextRequest, NextResponse } from "next/server"
import { generateActivitySuggestions } from "@/lib/ai-service"

export async function POST(request: NextRequest) {
  try {
    const { location, existingActivities } = await request.json()

    const suggestions = await generateActivitySuggestions({
      location,
      existingActivities: existingActivities.map((a: any) => a.name),
      budget: 50, // Default budget for suggestions
      people: 4, // Default group size
    })

    return NextResponse.json({
      suggestions: suggestions.map((suggestion: any) => ({
        id: Date.now().toString() + Math.random(),
        name: suggestion.name,
        description: suggestion.description,
      })),
    })
  } catch (error) {
    console.error("AI suggestions error:", error)
    return NextResponse.json({ error: "Failed to generate suggestions" }, { status: 500 })
  }
}
