"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

const rotatingTexts = [
  "324,749+ Vulnerabilities Tracked in Real-Time",
  "14 Security Scanners • One Platform",
  "CERT-In Compliant • SOC 2 Ready",
  "Powered by Nexula-AIBOM-8B AI Engine",
]

export function Hero() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container relative mx-auto px-4 py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm">
            <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
            <span className="text-foreground">India&apos;s First AI Security Platform</span>
          </div>

          {/* Main heading */}
          <h1 className="mb-4 sm:mb-6 text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            <span className="block">The <span className="text-primary">Complete Security</span></span>
            <span className="block mt-2">Platform for AI/ML</span>
          </h1>

          {/* Rotating subtitle - smaller font */}
          <div className="mb-6 sm:mb-8 h-8 sm:h-10 flex items-center justify-center">
            <p
              className="text-sm sm:text-base lg:text-lg font-medium text-primary transition-all duration-500 px-4"
              key={currentTextIndex}
            >
              {rotatingTexts[currentTextIndex]}
            </p>
          </div>

          {/* Description */}
          <p className="mb-8 sm:mb-10 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto px-4">
            AIBOM generation, vulnerability scanning, model fingerprinting, and compliance automation.<br />
            One platform to secure your entire AI supply chain.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-base sm:text-lg px-6 sm:px-8 h-11 sm:h-12"
            >
              <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 h-11 sm:h-12 bg-transparent"
            >
              <Link href="/contact">Request Demo</Link>
            </Button>
          </div>

          {/* Trust line with icons */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              19+ Integrations
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              14 Scanners
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              18 Compliance Frameworks
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Free Trial
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
