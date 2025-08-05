import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: process.env.DEEPSEEK_API_BASE
})

// --- Helper: Clean Markdown from JSON ---
function cleanJSONResponse(content: string, fallback = "[]"): string {
  if (!content) return fallback
  return content
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim()
}

// --- Helper: Google Search via SerpAPI ---
async function googleSearch(query: string): Promise<string[]> {
  const url = `https://api.serpapi.com/search?q=${encodeURIComponent(query)}&engine=google&api_key=${process.env.SERPAPI_KEY}`
  const res = await fetch(url)
  const data = await res.json()
  return (
    data.organic_results?.slice(0, 5).map((r: any) => `${r.title} - ${r.link}`) || []
  )
}

// --- Main AI Function ---
export async function generateShoppingList(
  activity: string,
  people: number,
  location: string,
  budget: string
) {
  try {
    /** ── Step 1: Ask DeepSeek for search queries ── **/
    const queryPrompt = `
The user wants to plan: "${activity}" for ${people} people in ${location} with a ${budget} budget.
Suggest 3 to 5 relevant local search queries to find services, venues, and products needed for this activity.
Return ONLY a valid JSON array. No explanations, no markdown, no backticks.
    `
    const queryResponse = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: queryPrompt }],
      temperature: 0
    })

    const rawQueries = queryResponse.choices[0].message.content || "[]"
    const searchQueries: string[] = JSON.parse(cleanJSONResponse(rawQueries, "[]"))

    /** ── Step 2: Perform Google searches in parallel ── **/
    const searchResults = await Promise.all(
      searchQueries.map(async (q) => ({
        query: q,
        results: await googleSearch(q)
      }))
    )

    /** ── Step 3: Pass search results back to DeepSeek for final shopping list ── **/
    const shoppingPrompt = `
The user wants to plan: "${activity}" for ${people} people in ${location} with a ${budget} budget.
Here are local vendor search results:
${JSON.stringify(searchResults, null, 2)}

Create a realistic shopping list in JSON format:
{
  "categories": [
    {
      "name": "Category Name",
      "items": [
        { "name": "Item Name", "quantity": 0, "unit": "string", "estimatedUnitPrice": 0 }
      ]
    }
  ]
}
Return ONLY valid JSON. No explanations, no markdown, no backticks.
    `
    const shoppingResponse = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: shoppingPrompt }],
      temperature: 0.7
    })

    const rawShopping = shoppingResponse.choices[0].message.content || "{}"
    return JSON.parse(cleanJSONResponse(rawShopping, "{}"))

  } catch (error) {
    console.error("❌ DeepSeek AI service error:", error)
    return {
      categories: [
        {
          name: "General",
          items: [
            {
              name: "Activity supplies",
              quantity: 1,
              unit: "set",
              estimatedUnitPrice: 25.0
            }
          ]
        }
      ]
    }
  }
}
