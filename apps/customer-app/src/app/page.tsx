import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Wrench, Gift, MessageSquare, ShoppingCart } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">RVService.app</span>
          </div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Dealer Login</Button>
            </Link>
            <Button>Book Service</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Expert RV Service, <br />
            <span className="text-blue-600">Simplified.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Schedule appointments, track repairs, earn rewards, and get 24/7 AI support—all from your dealership's official app.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="h-12 px-8 text-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Now
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
              <MessageSquare className="mr-2 h-5 w-5" />
              Chat with AI
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Everything You Need</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<Calendar className="w-10 h-10 text-blue-500" />}
              title="Easy Scheduling"
              description="Book service appointments instantly with your preferred technicians."
            />
            <FeatureCard
              icon={<Gift className="w-10 h-10 text-purple-500" />}
              title="Loyalty Rewards"
              description="Earn points on every service and parts purchase. Redeem for perks."
            />
            <FeatureCard
              icon={<ShoppingCart className="w-10 h-10 text-green-500" />}
              title="Parts Shop"
              description="Browse your dealer's catalog and order parts directly in-app."
            />
            <FeatureCard
              icon={<MessageSquare className="w-10 h-10 text-orange-500" />}
              title="24/7 Support"
              description="Get instant troubleshooting help from our AI service assistant."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t py-12 px-4 mt-auto">
        <div className="container mx-auto text-center text-gray-500">
          <p>© 2024 LotLink. All rights reserved.</p>
          <p className="text-sm mt-2">Powered by LotLink Dealer Portal</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="mb-4">{icon}</div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
    </Card>
  )
}
