"use client"

import { Zap, Target, Globe, TrendingUp, Shield, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const advantages = [
  {
    icon: Zap,
    title: "14 Scanners, One Platform",
    description: "Container, dependency, secrets, license, model poisoning, adversarial—all security scanners unified",
    stat: "14",
    statLabel: "Scanners",
  },
  {
    icon: Target,
    title: "AIBOM Standard",
    description: "Industry-leading AI Bill of Materials generation. Complete supply chain transparency in one click",
    stat: "First",
    statLabel: "In India",
  },
  {
    icon: Globe,
    title: "18 Compliance Frameworks",
    description: "CERT-In, SOC 2, ISO 27001, GDPR, HIPAA, PCI-DSS—automated compliance across all standards",
    stat: "18",
    statLabel: "Frameworks",
  },
  {
    icon: TrendingUp,
    title: "Model Fingerprinting",
    description: "Cryptographic signatures for ML models. Detect tampering and verify integrity across deployments",
    stat: "Unique",
    statLabel: "Signatures",
  },
  {
    icon: Shield,
    title: "Nexula-AIBOM-8B",
    description: "Purpose-built AI engine for security analysis. Intelligent remediation with context-aware insights",
    stat: "8B",
    statLabel: "Parameters",
  },
  {
    icon: Sparkles,
    title: "19+ Integrations",
    description: "GitHub, GitLab, AWS, Azure, Docker, Kubernetes, HuggingFace—connect your entire stack",
    stat: "19+",
    statLabel: "Platforms",
  },
]

export function CompetitiveEdge() {
  const [counts, setCounts] = useState<{ [key: number]: number }>({})
  const [hasAnimated, setHasAnimated] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)

            advantages.forEach((adv, index) => {
              if (adv.stat.includes("%")) {
                const target = Number.parseInt(adv.stat)
                let current = 0
                const increment = target / 50
                const timer = setInterval(() => {
                  current += increment
                  if (current >= target) {
                    setCounts((prev) => ({ ...prev, [index]: target }))
                    clearInterval(timer)
                  } else {
                    setCounts((prev) => ({ ...prev, [index]: Math.floor(current) }))
                  }
                }, 30)
              }
            })

            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-4">
            Built for <span className="text-primary">AI Security</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            The only platform purpose-built for AI/ML supply chain security—not adapted from generic tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <advantage.icon className="w-7 h-7 text-primary" />
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {advantage.stat.includes("%") && counts[index] !== undefined
                        ? `${counts[index]}%`
                        : advantage.stat}
                    </div>
                    <div className="text-xs text-muted-foreground">{advantage.statLabel}</div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-2">{advantage.title}</h3>
                <p className="text-muted-foreground text-pretty">{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Key Differentiators */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            What Sets Us Apart
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <strong>AI-Native Architecture:</strong> Built from ground up for AI/ML security, not retrofitted
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <strong>324,749+ CVEs:</strong> Largest AI/ML vulnerability database, updated in real-time
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <strong>Intelligent Remediation:</strong> Context-aware fix suggestions, not just vulnerability reports
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <strong>Enterprise Ready:</strong> SOC 2 compliant, air-gapped deployment, SSO, audit logs
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
