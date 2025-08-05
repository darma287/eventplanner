import { getPrices } from "./database"

export async function calculateCosts(shoppingList: any, people: number, location: string): Promise<any> {
  try {
    const prices = await getPrices(location)
    let totalCost = 0

    const processedCategories = shoppingList.categories.map((category: any) => {
      let categoryTotal = 0

      const processedItems = category.items.map((item: any) => {
        // Try to find local price, fallback to estimated price
        const localPrice = prices.find((p) => p.item_name.toLowerCase().includes(item.name.toLowerCase()))

        const unitPrice = localPrice ? localPrice.unit_price : item.estimatedUnitPrice
        const totalPrice = unitPrice * item.quantity

        categoryTotal += totalPrice

        return {
          ...item,
          unitPrice,
          totalPrice,
        }
      })

      totalCost += categoryTotal

      return {
        name: category.name,
        items: processedItems,
        categoryTotal,
      }
    })

    return {
      categories: processedCategories,
      totalCost,
      costPerPerson: totalCost / people,
    }
  } catch (error) {
    console.error("Pricing service error:", error)
    throw error
  }
}

export async function estimateActivityCosts(
  activityName: string,
  location: string,
  budgetPerPerson: number,
): Promise<number> {
  try {
    // Simple cost estimation based on activity type and location
    const baseCosts: { [key: string]: number } = {
      restaurant: 25,
      movie: 15,
      bowling: 20,
      "mini golf": 12,
      hiking: 5,
      picnic: 15,
      karaoke: 18,
      "escape room": 30,
      "cooking class": 45,
      "wine tasting": 35,
    }

    const activityLower = activityName.toLowerCase()
    let estimatedCost = budgetPerPerson * 0.8 // Default to 80% of budget

    // Find matching activity type
    for (const [type, cost] of Object.entries(baseCosts)) {
      if (activityLower.includes(type)) {
        estimatedCost = cost
        break
      }
    }

    // Location multiplier (simplified)
    const locationMultipliers: { [key: string]: number } = {
      "new york": 1.3,
      "san francisco": 1.25,
      "los angeles": 1.15,
      chicago: 1.1,
      austin: 0.95,
      denver: 0.9,
    }

    const locationLower = location.toLowerCase()
    for (const [loc, multiplier] of Object.entries(locationMultipliers)) {
      if (locationLower.includes(loc)) {
        estimatedCost *= multiplier
        break
      }
    }

    return Math.round(estimatedCost * 100) / 100
  } catch (error) {
    console.error("Cost estimation error:", error)
    return budgetPerPerson * 0.8
  }
}
