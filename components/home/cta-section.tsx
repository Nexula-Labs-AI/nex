import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-primary/20 via-card to-card p-12 lg:p-16">
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="relative text-center max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-balance">Start Securing Your AI Stack Today</h2>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              14 scanners. 18 compliance frameworks. 324,749+ vulnerabilities tracked.
              Get complete AI security in under 5 minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-12">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 h-12 bg-transparent">
                <a href="/contact">Schedule Demo</a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              No credit card required • Free forever plan available • Enterprise ready
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
