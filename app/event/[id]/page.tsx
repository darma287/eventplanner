"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, DollarSign, MapPin } from "lucide-react"

interface EventData {
  id: string
  title: string
  location: string
  type: string
  activities: Array<{
    id: string
    name: string
    description: string
    estimatedCost: number
    votes: number
  }>
  timeSlots: Array<{
    id: string
    date: string
    startTime: string
    endTime: string
    votes: number
  }>
  participants: string[]
}

export default function EventPage() {
  const params = useParams()
  const [eventData, setEventData] = useState<EventData | null>(null)
  const [participantName, setParticipantName] = useState("")
  const [selectedActivities, setSelectedActivities] = useState<string[]>([])
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([])
  const [hasVoted, setHasVoted] = useState(false)

  useEffect(() => {
    fetchEventData()
  }, [params.id])

  const fetchEventData = async () => {
    try {
      const response = await fetch(`/api/event/${params.id}`)
      const data = await response.json()
      setEventData(data)
    } catch (error) {
      console.error("Error fetching event:", error)
    }
  }

  const submitVote = async () => {
    try {
      await fetch(`/api/event/${params.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantName,
          selectedActivities,
          selectedTimeSlots,
        }),
      })
      setHasVoted(true)
      fetchEventData() // Refresh data
    } catch (error) {
      console.error("Error submitting vote:", error)
    }
  }

  const toggleActivity = (activityId: string) => {
    setSelectedActivities((prev) =>
      prev.includes(activityId) ? prev.filter((id) => id !== activityId) : [...prev, activityId],
    )
  }

  const toggleTimeSlot = (slotId: string) => {
    setSelectedTimeSlots((prev) => (prev.includes(slotId) ? prev.filter((id) => id !== slotId) : [...prev, slotId]))
  }

  if (!eventData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (hasVoted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-6 text-center">
                <h1 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h1>
                <p className="text-green-700">Your vote has been recorded successfully.</p>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Current Results</CardTitle>
              </CardHeader>
              <CardContent>
                {eventData.activities.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Activity Votes</h3>
                    <div className="space-y-2">
                      {eventData.activities
                        .sort((a, b) => b.votes - a.votes)
                        .map((activity) => (
                          <div
                            key={activity.id}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                          >
                            <div>
                              <p className="font-medium">{activity.name}</p>
                              <p className="text-sm text-gray-600">${activity.estimatedCost}/person</p>
                            </div>
                            <Badge variant="secondary">{activity.votes} votes</Badge>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {eventData.timeSlots.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Time Slot Votes</h3>
                    <div className="space-y-2">
                      {eventData.timeSlots
                        .sort((a, b) => b.votes - a.votes)
                        .map((slot) => (
                          <div key={slot.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium">{new Date(slot.date).toLocaleDateString()}</p>
                              <p className="text-sm text-gray-600">
                                {slot.startTime} - {slot.endTime}
                              </p>
                            </div>
                            <Badge variant="secondary">{slot.votes} votes</Badge>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-2xl">{eventData.title}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {eventData.location}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {eventData.participants.length} participants
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Label htmlFor="name">Your Name (optional)</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={participantName}
                  onChange={(e) => setParticipantName(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {eventData.activities.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Vote for Activities</CardTitle>
                <p className="text-gray-600">Select all activities you'd be interested in</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {eventData.activities.map((activity) => (
                    <div
                      key={activity.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedActivities.includes(activity.id)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => toggleActivity(activity.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold">{activity.name}</h3>
                          {activity.description && <p className="text-sm text-gray-600 mt-1">{activity.description}</p>}
                        </div>
                        <div className="text-right ml-4">
                          <div className="flex items-center text-green-600 font-semibold">
                            <DollarSign className="w-4 h-4" />
                            {activity.estimatedCost.toFixed(2)}
                          </div>
                          <p className="text-xs text-gray-500">per person</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {eventData.timeSlots.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Vote for Time Slots</CardTitle>
                <p className="text-gray-600">Select all times when you're available</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {eventData.timeSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedTimeSlots.includes(slot.id)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => toggleTimeSlot(slot.id)}
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-semibold">
                            {new Date(slot.date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                          <p className="text-sm text-gray-600">
                            {slot.startTime} - {slot.endTime}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Button
            onClick={submitVote}
            className="w-full"
            disabled={selectedActivities.length === 0 && selectedTimeSlots.length === 0}
          >
            Submit Vote
          </Button>
        </div>
      </div>
    </div>
  )
}
