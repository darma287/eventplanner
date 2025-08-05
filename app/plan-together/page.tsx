"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Plus, Trash2, Share2, Loader2 } from "lucide-react"
import Link from "next/link"

interface Activity {
  id: string
  name: string
  description: string
}

interface TimeSlot {
  id: string
  date: string
  startTime: string
  endTime: string
}

export default function PlanTogetherPage() {
  const [step, setStep] = useState(1)
  const [eventTitle, setEventTitle] = useState("")
  const [location, setLocation] = useState("")
  const [activities, setActivities] = useState<Activity[]>([])
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])
  const [newActivity, setNewActivity] = useState({ name: "", description: "" })
  const [newSlot, setNewSlot] = useState({ date: "", startTime: "", endTime: "" })
  const [loading, setLoading] = useState(false)
  const [eventLink, setEventLink] = useState("")

  const addActivity = () => {
    if (newActivity.name) {
      setActivities([
        ...activities,
        {
          id: Date.now().toString(),
          ...newActivity,
        },
      ])
      setNewActivity({ name: "", description: "" })
    }
  }

  const removeActivity = (id: string) => {
    setActivities(activities.filter((a) => a.id !== id))
  }

  const addTimeSlot = () => {
    if (newSlot.date && newSlot.startTime && newSlot.endTime) {
      setTimeSlots([
        ...timeSlots,
        {
          id: Date.now().toString(),
          ...newSlot,
        },
      ])
      setNewSlot({ date: "", startTime: "", endTime: "" })
    }
  }

  const removeTimeSlot = (id: string) => {
    setTimeSlots(timeSlots.filter((slot) => slot.id !== id))
  }

  const generateAISuggestions = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/ai-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location, existingActivities: activities }),
      })

      const data = await response.json()
      setActivities([...activities, ...data.suggestions])
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const createEvent = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/plan-together", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: eventTitle,
          location,
          activities,
          timeSlots,
        }),
      })

      const data = await response.json()
      setEventLink(data.eventLink)
      setStep(5)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    if (navigator.share && eventLink) {
      await navigator.share({
        title: `Plan Together: ${eventTitle}`,
        url: eventLink,
      })
    } else {
      navigator.clipboard.writeText(eventLink)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      step >= stepNum ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {stepNum}
                  </div>
                  {stepNum < 4 && <div className={`w-16 h-1 mx-2 ${step > stepNum ? "bg-blue-600" : "bg-gray-200"}`} />}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-600">
              <span>Basic Info</span>
              <span>Activities</span>
              <span>Time Slots</span>
              <span>Review</span>
            </div>
          </div>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 1: Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Weekend Getaway Planning"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., San Francisco, CA"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <Button onClick={() => setStep(2)} className="w-full" disabled={!eventTitle || !location}>
                  Next: Add Activities
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Activities */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 2: Add Activities</CardTitle>
                <p className="text-gray-600">Add activities manually or let AI suggest some</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Button onClick={generateAISuggestions} variant="outline" disabled={loading}>
                    {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    AI Suggestions
                  </Button>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="activityName">Activity Name</Label>
                    <Input
                      id="activityName"
                      placeholder="e.g., Hiking, Restaurant dinner"
                      value={newActivity.name}
                      onChange={(e) => setNewActivity({ ...newActivity, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="activityDesc">Description (optional)</Label>
                    <Textarea
                      id="activityDesc"
                      placeholder="Brief description..."
                      value={newActivity.description}
                      onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
                    />
                  </div>
                  <Button onClick={addActivity} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Activity
                  </Button>
                </div>

                {activities.length > 0 && (
                  <div className="space-y-2">
                    <Label>Added Activities</Label>
                    {activities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{activity.name}</p>
                          {activity.description && <p className="text-sm text-gray-600">{activity.description}</p>}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeActivity(activity.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button onClick={() => setStep(3)} className="flex-1" disabled={activities.length === 0}>
                    Next: Add Time Slots
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Time Slots */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 3: Add Time Slots</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newSlot.date}
                      onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={newSlot.startTime}
                      onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={newSlot.endTime}
                      onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                    />
                  </div>
                </div>
                <Button onClick={addTimeSlot} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Time Slot
                </Button>

                {timeSlots.length > 0 && (
                  <div className="space-y-2">
                    <Label>Added Time Slots</Label>
                    {timeSlots.map((slot) => (
                      <div key={slot.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">
                          {new Date(slot.date).toLocaleDateString()} • {slot.startTime} - {slot.endTime}
                        </span>
                        <Button variant="ghost" size="sm" onClick={() => removeTimeSlot(slot.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button onClick={() => setStep(4)} className="flex-1" disabled={timeSlots.length === 0}>
                    Next: Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 4: Review & Create</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Event Details</h3>
                  <p>
                    <strong>Title:</strong> {eventTitle}
                  </p>
                  <p>
                    <strong>Location:</strong> {location}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Activities ({activities.length})</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {activities.map((activity) => (
                      <li key={activity.id} className="text-sm">
                        {activity.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Time Slots ({timeSlots.length})</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {timeSlots.map((slot) => (
                      <li key={slot.id} className="text-sm">
                        {new Date(slot.date).toLocaleDateString()} • {slot.startTime} - {slot.endTime}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(3)}>
                    Back
                  </Button>
                  <Button onClick={createEvent} className="flex-1" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      "Create Event"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 5: Success */}
          {step === 5 && eventLink && (
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Event Created Successfully!</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700 mb-4">
                  Your event has been created. Share this link with participants so they can vote on activities and
                  times.
                </p>
                <div className="p-3 bg-white rounded border text-sm break-all mb-4">{eventLink}</div>
                <Button onClick={handleShare} className="w-full">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Event Link
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
