"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface CostBreakdown {
  categories: {
    name: string
    items: {
      name: string
      quantity: number
      unit: string
      unitPrice: number
      totalPrice: number
    }[]
    categoryTotal: number
  }[]
  totalCost: number
  costPerPerson: number
}

export default function CostEstimatePage() {
  const [formData, setFormData] = useState({
    activity: "",
    people: "",
    location: "",
    budget: "",
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CostBreakdown | null>(null)
  const [shareLink, setShareLink] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/cost-estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      setResult(data.breakdown)
      setShareLink(data.shareLink)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    if (navigator.share && shareLink) {
      await navigator.share({
        title: "Cost Estimate - PlanCost",
        url: shareLink,
      })
    } else {
      navigator.clipboard.writeText(shareLink)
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
              <CardTitle className="text-2xl">Cost Estimate</CardTitle>
              <p className="text-gray-600">Get an instant cost breakdown for your activity</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="activity">Activity Name</Label>
                  <Input
                    id="activity"
                    placeholder="e.g., Birthday party, BBQ, Movie night"
                    value={formData.activity}
                    onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="people">Number of People</Label>
                  <Input
                    id="people"
                    type="number"
                    min="1"
                    placeholder="e.g., 8"
                    value={formData.people}
                    onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., New York, San Francisco"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="budget">Budget Level</Label>
                  <Select
                    value={formData.budget}
                    onValueChange={(value) => setFormData({ ...formData, budget: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cheap">Cheap</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    "Calculate Cost"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <Card className="mt-6">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Cost Breakdown</CardTitle>
                {shareLink && (
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-semibold">Total Cost:</span>
                    <span className="text-2xl font-bold text-blue-600">${result.totalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost per person:</span>
                    <span className="text-lg font-semibold">${result.costPerPerson.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {result.categories.map((category, idx) => (
                    <div key={idx} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-lg">{category.name}</h3>
                        <span className="font-semibold">${category.categoryTotal.toFixed(2)}</span>
                      </div>
                      <div className="space-y-2">
                        {category.items.map((item, itemIdx) => (
                          <div key={itemIdx} className="flex justify-between text-sm">
                            <span>
                              {item.name} ({item.quantity} {item.unit})
                            </span>
                            <span>${item.totalPrice.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
