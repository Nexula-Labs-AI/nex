import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">Events</h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Join us at conferences, webinars, and community meetups
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card className="p-8 text-center border-border/40">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground mb-4">No upcoming events at this time.</p>
              <Button>Get Notified</Button>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
