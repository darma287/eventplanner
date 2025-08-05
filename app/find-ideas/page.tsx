"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Loader2, DollarSign } from "lucide-react"
import Link from "next/link"

interface ActivitySuggestion {
  id: string
  name: string
  description: string
  estimatedCost: number
  category: string
}

export default function FindIdeasPage() {
  const [formData, setFormData] = useState({
    budget: "",
    people: "",
    location: "",
    datetime: "",
  })
  const [loading, setLoading] = useState(false)
  const [suggestions, setSuggestions] = useState<ActivitySuggestion[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/find-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      setSuggestions(data.suggestions)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const startTimePoll = async (activity: ActivitySuggestion) => {
    try {
      const response = await fetch("/api/create-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "time-poll",
          activity: activity.name,
          estimatedCost: activity.estimatedCost,
        }),
      })

      const data = await response.json()
      window.location.href = `/event/${data.eventId}/setup`
    } catch (error) {
      console.error("Error:", error)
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
              <CardTitle className="text-2xl">Find Ideas by Budget</CardTitle>
              <p className="text-gray-600">Discover activities within your budget</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="budget">Budget per Person ($)</Label>
                  <Input
                    id="budget"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="e.g., 50"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="people">Number of People</Label>
                  <Input
                    id="people"
                    type="number"
                    min="1"
                    placeholder="e.g., 6"
                    value={formData.people}
                    onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Los Angeles, Chicago"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="datetime">Preferred Date & Time</Label>
                  <Input
                    id="datetime"
                    type="datetime-local"
                    value={formData.datetime}
                    onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Finding Ideas...
                    </>
                  ) : (
                    "Find Activities"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {suggestions.length > 0 && (
            <div className="mt-6 space-y-4">
              <h2 className="text-xl font-semibold">Activity Suggestions</h2>
              {suggestions.map((activity) => (
                <Card key={activity.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{activity.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
                        <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full mt-2">
                          {activity.category}
                        </span>
                      </div>
                      <div className="text-right ml-4">
                        <div className="flex items-center text-green-600 font-semibold">
                          <DollarSign className="w-4 h-4" />
                          {activity.estimatedCost.toFixed(2)}
                        </div>
                        <p className="text-xs text-gray-500">per person</p>
                      </div>
                    </div>
                    <Button onClick={() => startTimePoll(activity)} className="w-full" size="sm">
                      Start Time Poll
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
