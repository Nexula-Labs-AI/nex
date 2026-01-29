"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Shield, Database, CheckCircle2, TrendingUp, Search, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function VulnerabilitiesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-b from-background via-background to-background/50">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Database className="h-4 w-4" />
              Comprehensive Vulnerability Coverage
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
              Real-Time Vulnerability Intelligence
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Nexula integrates with the world&apos;s most comprehensive vulnerability databases to provide real-time
              threat intelligence and security insights for your AI/ML supply chain.
            </p>
          </div>
        </div>
      </section>

      {/* Database Stats */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 max-w-7xl mx-auto">
            <DatabaseCard
              name="NVD"
              fullName="National Vulnerability Database"
              count={324620}
              color="text-blue-500"
              description="Global vulnerability coverage from 2002-2025"
            />
            <DatabaseCard
              name="CERT-In"
              fullName="CERT-In Advisories"
              count={50}
              color="text-orange-500"
              description="Real Indian cybersecurity threat data"
            />
            <DatabaseCard
              name="CERT-In Directives"
              fullName="Compliance Guidelines"
              count={33}
              color="text-purple-500"
              description="Indian regulatory compliance requirements"
            />
            <DatabaseCard
              name="Incident Types"
              fullName="6-Hour Reporting"
              count={41}
              color="text-emerald-500"
              description="Mandatory incident reporting categories"
            />
            <DatabaseCard
              name="AI/ML Advisories"
              fullName="ML Framework Security"
              count={10}
              color="text-red-500"
              description="TensorFlow, PyTorch, OpenAI specific threats"
            />
          </div>
        </div>
      </section>

      {/* Total Coverage */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                <AnimatedCounter end={324749} /> Total Security Records
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Comprehensive threat intelligence combining global NVD data with India-specific CERT-In advisories
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Cover */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Coverage</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our vulnerability scanning covers every aspect of your AI/ML supply chain
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            <CoverageCard
              icon={<Shield className="h-6 w-6" />}
              title="Known CVEs"
              description="All publicly disclosed Common Vulnerabilities and Exposures with CVSS scores and remediation guidance"
            />
            <CoverageCard
              icon={<Database className="h-6 w-6" />}
              title="Dependencies"
              description="Direct and transitive dependencies across 12+ programming languages and 8+ package ecosystems"
            />
            <CoverageCard
              icon={<AlertTriangle className="h-6 w-6" />}
              title="Zero-Day Threats"
              description="Real-time monitoring for emerging vulnerabilities and security advisories"
            />
            <CoverageCard
              icon={<Search className="h-6 w-6" />}
              title="ML Frameworks"
              description="Specialized scanning for TensorFlow, PyTorch, scikit-learn, and other AI/ML frameworks"
            />
            <CoverageCard
              icon={<CheckCircle2 className="h-6 w-6" />}
              title="License Compliance"
              description="Automated license detection and compliance checking across all dependencies"
            />
            <CoverageCard
              icon={<TrendingUp className="h-6 w-6" />}
              title="Continuous Updates"
              description="Daily synchronization with vulnerability databases for up-to-date threat intelligence"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How Nexula Protects You</h2>
            <div className="space-y-6">
              <ProcessStep
                number={1}
                title="Automated Scanning"
                description="Nexula automatically scans your codebase, dependencies, and AI models to generate comprehensive SBOMs"
              />
              <ProcessStep
                number={2}
                title="Database Matching"
                description="Each component is cross-referenced against NVD, NVD-CPE, OSV Official, and OSV.dev databases"
              />
              <ProcessStep
                number={3}
                title="Risk Assessment"
                description="Vulnerabilities are prioritized based on CVSS scores, exploitability, and your specific environment"
              />
              <ProcessStep
                number={4}
                title="Real-Time Alerts"
                description="Get instant notifications in Hindi, English, or 10+ Indian languages when new threats emerge"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Stay Protected with Real-Time Vulnerability Intelligence
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Start securing your AI/ML supply chain with Nexula&apos;s comprehensive vulnerability scanning powered by
              the world&apos;s leading threat databases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <a href="https://cloud.nexula.one" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <Link href="/features">View All Features</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function DatabaseCard({
  name,
  fullName,
  count,
  color,
  description,
}: {
  name: string
  fullName: string
  count: number
  color: string
  description: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className={`bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex items-center gap-2 mb-4">
        <Database className={`h-5 w-5 ${color}`} />
        <h3 className="font-bold text-lg">{name}</h3>
        <CheckCircle2 className="h-4 w-4 text-emerald-500 ml-auto" />
      </div>
      <p className="text-sm text-muted-foreground mb-4 font-medium">{fullName}</p>
      <div className={`text-3xl font-bold mb-3 ${color}`}>
        <AnimatedCounter end={count} />+
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function AnimatedCounter({ end }: { end: number }) {
  const [count, setCount] = useState(0)
  const countRef = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const steps = 60
          const increment = end / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.1 },
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => observer.disconnect()
  }, [end, hasAnimated])

  return <span ref={countRef}>{count.toLocaleString()}</span>
}

function CoverageCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-primary">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function ProcessStep({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
        {number}
      </div>
      <div>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
