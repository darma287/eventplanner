"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Share2, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

interface TimeSlot {
  id: string
  date: string
  startTime: string
  endTime: string
}

export default function TimePollPage() {
  const [eventTitle, setEventTitle] = useState("")
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])
  const [newSlot, setNewSlot] = useState({
    date: "",
    startTime: "",
    endTime: "",
  })
  const [eventLink, setEventLink] = useState("")

  const addTimeSlot = () => {
    if (newSlot.date && newSlot.startTime && newSlot.endTime) {
      const slot: TimeSlot = {
        id: Date.now().toString(),
        ...newSlot,
      }
      setTimeSlots([...timeSlots, slot])
      setNewSlot({ date: "", startTime: "", endTime: "" })
    }
  }

  const removeTimeSlot = (id: string) => {
    setTimeSlots(timeSlots.filter((slot) => slot.id !== id))
  }

  const createPoll = async () => {
    try {
      const response = await fetch("/api/time-poll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: eventTitle,
          timeSlots,
        }),
      })

      const data = await response.json()
      setEventLink(data.eventLink)
    } catch (error) {
      console.error("Error creating poll:", error)
    }
  }

  const handleShare = async () => {
    if (navigator.share && eventLink) {
      await navigator.share({
        title: `Time Poll: ${eventTitle}`,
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
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Create Time Poll</CardTitle>
              <p className="text-gray-600">Find the best time that works for everyone</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="title">Event Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Team Meeting, Birthday Party"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-lg font-semibold">Add Time Slots</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
                  <div>
                    <Label htmlFor="date" className="text-sm">
                      Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={newSlot.date}
                      onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="startTime" className="text-sm">
                      Start Time
                    </Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={newSlot.startTime}
                      onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="endTime" className="text-sm">
                      End Time
                    </Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={newSlot.endTime}
                      onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                    />
                  </div>
                </div>
                <Button onClick={addTimeSlot} className="mt-3" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Time Slot
                </Button>
              </div>

              {timeSlots.length > 0 && (
                <div>
                  <Label className="text-lg font-semibold">Time Slots</Label>
                  <div className="space-y-2 mt-2">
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
                </div>
              )}

              <Button onClick={createPoll} className="w-full" disabled={!eventTitle || timeSlots.length === 0}>
                Create Poll
              </Button>

              {eventLink && (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-green-800">Poll Created!</p>
                        <p className="text-sm text-green-600">Share this link with participants</p>
                      </div>
                      <Button onClick={handleShare} size="sm">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                    <div className="mt-3 p-2 bg-white rounded border text-sm break-all">{eventLink}</div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
