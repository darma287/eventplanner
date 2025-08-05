// In-memory database simulation for development
// Replace with your preferred database solution (PostgreSQL, MySQL, etc.)

interface Event {
  id: string
  type: string
  title: string
  location: string
  budget: string
  created_at: string
}

interface Activity {
  id: string
  event_id: string
  name: string
  description: string
  cost_per_person: number
  total_cost: number
  breakdown_json: string
}

interface TimeSlot {
  id: string
  event_id: string
  date: string
  start_time: string
  end_time: string
}

interface Vote {
  id: string
  event_id: string
  participant_name: string
  selected_activity_ids?: string
  selected_slots_json?: string
  created_at: string
}

interface Price {
  id: number
  location: string
  item_name: string
  unit: string
  unit_price: number
}

// In-memory storage (replace with actual database)
const storage = {
  events: new Map<string, Event>(),
  activities: new Map<string, Activity>(),
  timeSlots: new Map<string, TimeSlot>(),
  activityVotes: new Map<string, Vote>(),
  timeVotes: new Map<string, Vote>(),
  prices: new Map<number, Price>(),
}

// Initialize with seed data
function initializeDatabase() {
  // Seed price data
  const priceData = [
    // Food items
    { id: 1, location: "general", item_name: "pizza", unit: "large", unit_price: 15.99 },
    { id: 2, location: "general", item_name: "soda", unit: "2L bottle", unit_price: 2.49 },
    { id: 3, location: "general", item_name: "chips", unit: "bag", unit_price: 3.99 },
    { id: 4, location: "general", item_name: "beer", unit: "6-pack", unit_price: 8.99 },
    { id: 5, location: "general", item_name: "wine", unit: "bottle", unit_price: 12.99 },
    { id: 6, location: "general", item_name: "cake", unit: "whole", unit_price: 25.99 },

    // Activity supplies
    { id: 7, location: "general", item_name: "decorations", unit: "set", unit_price: 15.0 },
    { id: 8, location: "general", item_name: "plates", unit: "pack", unit_price: 4.99 },
    { id: 9, location: "general", item_name: "cups", unit: "pack", unit_price: 3.99 },
    { id: 10, location: "general", item_name: "napkins", unit: "pack", unit_price: 2.99 },

    // Location-specific pricing
    { id: 11, location: "new york", item_name: "pizza", unit: "large", unit_price: 22.99 },
    { id: 12, location: "san francisco", item_name: "pizza", unit: "large", unit_price: 24.99 },
    { id: 13, location: "chicago", item_name: "pizza", unit: "large", unit_price: 18.99 },
    { id: 14, location: "los angeles", item_name: "pizza", unit: "large", unit_price: 19.99 },

    // Entertainment costs
    { id: 15, location: "general", item_name: "movie ticket", unit: "each", unit_price: 12.5 },
    { id: 16, location: "general", item_name: "bowling", unit: "per game", unit_price: 4.5 },
    { id: 17, location: "general", item_name: "mini golf", unit: "per person", unit_price: 8.0 },
    { id: 18, location: "general", item_name: "karaoke room", unit: "per hour", unit_price: 25.0 },
    { id: 19, location: "general", item_name: "escape room", unit: "per person", unit_price: 28.0 },

    // Location-specific entertainment
    { id: 20, location: "new york", item_name: "movie ticket", unit: "each", unit_price: 16.5 },
    { id: 21, location: "san francisco", item_name: "movie ticket", unit: "each", unit_price: 15.5 },
    { id: 22, location: "chicago", item_name: "movie ticket", unit: "each", unit_price: 11.5 },
  ]

  priceData.forEach((price) => {
    storage.prices.set(price.id, price)
  })
}

export async function createEvent(eventData: {
  type: string
  title: string
  location: string
  budget: string
}): Promise<string> {
  const eventId = Date.now().toString() + Math.random().toString(36).substr(2, 9)

  const event: Event = {
    id: eventId,
    type: eventData.type,
    title: eventData.title,
    location: eventData.location,
    budget: eventData.budget,
    created_at: new Date().toISOString(),
  }

  storage.events.set(eventId, event)
  return eventId
}

export async function saveActivity(
  eventId: string,
  activity: {
    name: string
    description?: string
    costPerPerson?: number
    totalCost?: number
    breakdown?: string
  },
): Promise<void> {
  const activityId = Date.now().toString() + Math.random().toString(36).substr(2, 9)

  const activityData: Activity = {
    id: activityId,
    event_id: eventId,
    name: activity.name,
    description: activity.description || "",
    cost_per_person: activity.costPerPerson || 0,
    total_cost: activity.totalCost || 0,
    breakdown_json: activity.breakdown || "",
  }

  storage.activities.set(activityId, activityData)
}

export async function saveActivities(eventId: string, activities: any[]): Promise<void> {
  activities.forEach((activity) => {
    const activityId = Date.now().toString() + Math.random().toString(36).substr(2, 9)
    const activityData: Activity = {
      id: activityId,
      event_id: eventId,
      name: activity.name,
      description: activity.description || "",
      cost_per_person: activity.estimatedCost || 0,
      total_cost: 0,
      breakdown_json: "",
    }
    storage.activities.set(activityId, activityData)
  })
}

export async function saveTimeSlots(eventId: string, timeSlots: any[]): Promise<void> {
  timeSlots.forEach((slot) => {
    const slotId = Date.now().toString() + Math.random().toString(36).substr(2, 9)
    const timeSlotData: TimeSlot = {
      id: slotId,
      event_id: eventId,
      date: slot.date,
      start_time: slot.startTime,
      end_time: slot.endTime,
    }
    storage.timeSlots.set(slotId, timeSlotData)
  })
}

export async function getEventData(eventId: string): Promise<any> {
  const event = storage.events.get(eventId)
  if (!event) return null

  // Get activities for this event
  const activities = Array.from(storage.activities.values()).filter((activity) => activity.event_id === eventId)

  // Get time slots for this event
  const timeSlots = Array.from(storage.timeSlots.values()).filter((slot) => slot.event_id === eventId)

  // Get votes
  const activityVotes = Array.from(storage.activityVotes.values()).filter((vote) => vote.event_id === eventId)
  const timeVotes = Array.from(storage.timeVotes.values()).filter((vote) => vote.event_id === eventId)

  // Count votes for each activity
  const activityVoteCounts: { [key: string]: number } = {}
  activityVotes.forEach((vote) => {
    if (vote.selected_activity_ids) {
      const selectedIds = JSON.parse(vote.selected_activity_ids)
      selectedIds.forEach((id: string) => {
        activityVoteCounts[id] = (activityVoteCounts[id] || 0) + 1
      })
    }
  })

  // Count votes for each time slot
  const timeVoteCounts: { [key: string]: number } = {}
  timeVotes.forEach((vote) => {
    if (vote.selected_slots_json) {
      const selectedIds = JSON.parse(vote.selected_slots_json)
      selectedIds.forEach((id: string) => {
        timeVoteCounts[id] = (timeVoteCounts[id] || 0) + 1
      })
    }
  })

  // Get unique participants
  const participants = new Set<string>()
  activityVotes.forEach((vote) => participants.add(vote.participant_name))
  timeVotes.forEach((vote) => participants.add(vote.participant_name))

  return {
    ...event,
    activities: activities.map((activity) => ({
      ...activity,
      estimatedCost: activity.cost_per_person,
      votes: activityVoteCounts[activity.id] || 0,
    })),
    timeSlots: timeSlots.map((slot) => ({
      ...slot,
      votes: timeVoteCounts[slot.id] || 0,
    })),
    participants: Array.from(participants),
  }
}

export async function saveVote(
  eventId: string,
  voteData: {
    participantName: string
    selectedActivities: string[]
    selectedTimeSlots: string[]
  },
): Promise<void> {
  const { participantName, selectedActivities, selectedTimeSlots } = voteData

  if (selectedActivities.length > 0) {
    const activityVoteId = Date.now().toString() + Math.random().toString(36).substr(2, 9)
    const vote: Vote = {
      id: activityVoteId,
      event_id: eventId,
      participant_name: participantName,
      selected_activity_ids: JSON.stringify(selectedActivities),
      created_at: new Date().toISOString(),
    }
    storage.activityVotes.set(activityVoteId, vote)
  }

  if (selectedTimeSlots.length > 0) {
    const timeVoteId = Date.now().toString() + Math.random().toString(36).substr(2, 9)
    const vote: Vote = {
      id: timeVoteId,
      event_id: eventId,
      participant_name: participantName,
      selected_slots_json: JSON.stringify(selectedTimeSlots),
      created_at: new Date().toISOString(),
    }
    storage.timeVotes.set(timeVoteId, vote)
  }
}

export async function getPrices(location: string): Promise<Price[]> {
  const locationLower = location.toLowerCase()
  return Array.from(storage.prices.values()).filter(
    (price) => price.location === locationLower || price.location === "general",
  )
}

// Initialize database on import
initializeDatabase()
