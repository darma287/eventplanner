import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calculator, Clock, Lightbulb, Users } from "lucide-react"

export default function HomePage() {
  const entryPoints = [
    {
      title: "Cost Estimate Only",
      description: "Get instant cost breakdown for your activity",
      icon: Calculator,
      href: "/cost-estimate",
      color: "bg-blue-500",
    },
    {
      title: "Time Poll Only",
      description: "Find the best time that works for everyone",
      icon: Clock,
      href: "/time-poll",
      color: "bg-green-500",
    },
    {
      title: "Find Ideas by Budget",
      description: "Discover activities within your budget",
      icon: Lightbulb,
      href: "/find-ideas",
      color: "bg-purple-500",
    },
    {
      title: "Plan Everything Together",
      description: "Complete planning with time, activity, and cost",
      icon: Users,
      href: "/plan-together",
      color: "bg-orange-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Plan<span className="text-blue-600">Cost</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Plan group activities, find the perfect time, and estimate costs - all in one place
          </p>
        </div>

        {/* Entry Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {entryPoints.map((entry) => {
            const IconComponent = entry.icon
            return (
              <Card key={entry.title} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${entry.color} flex items-center justify-center mb-4`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{entry.title}</CardTitle>
                  <CardDescription className="text-gray-600">{entry.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={entry.href}>
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Features Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Why Choose PlanCost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Smart Cost Estimation</h3>
              <p className="text-gray-600 text-sm">AI-powered cost breakdown with local pricing data</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Easy Time Coordination</h3>
              <p className="text-gray-600 text-sm">Visual time grid to find when everyone's available</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Group Collaboration</h3>
              <p className="text-gray-600 text-sm">Share links and let everyone vote on preferences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
