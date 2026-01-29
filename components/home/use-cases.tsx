"use client"

import { Building2, Landmark, Shield, Zap, Factory, HeartPulse } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const useCases = [
  {
    icon: Building2,
    title: "Enterprise AI Teams",
    description: "Complete AIBOM generation and vulnerability scanning for production ML pipelines at scale.",
    examples: ["TensorFlow & PyTorch security", "Model registry protection", "CI/CD pipeline gates"],
  },
  {
    icon: Landmark,
    title: "Government & Defense",
    description: "CERT-In compliant with air-gapped deployment. Meet all Indian regulatory requirements.",
    examples: ["CERT-In compliance automation", "Data localization support", "Classified environment ready"],
  },
  {
    icon: Shield,
    title: "Financial Services",
    description: "Protect AI-powered trading, fraud detection, and credit models with full audit trails.",
    examples: ["SOC 2 & PCI-DSS compliance", "Model drift monitoring", "Regulatory reporting"],
  },
  {
    icon: Zap,
    title: "AI-First Startups",
    description: "Free tier available. Secure your LLM apps, RAG systems, and vector databases from day one.",
    examples: ["HuggingFace integration", "LLM security scanning", "Cost-effective plans"],
  },
  {
    icon: Factory,
    title: "Manufacturing & Edge",
    description: "Secure edge ML deployments with model fingerprinting and supply chain verification.",
    examples: ["Edge device protection", "Model integrity verification", "IoT security scanning"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Research",
    description: "HIPAA-aligned security with complete model lineage tracking for medical AI systems.",
    examples: ["HIPAA compliance automation", "Research data protection", "Model provenance tracking"],
  },
]

export function UseCases() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            useCases.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 100)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-4">
            Trusted by <span className="text-primary">Every Sector</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Enterprise-grade AI security with compliance automation for your industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className={`group relative bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-500 ${
                visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <useCase.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-2">{useCase.title}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{useCase.description}</p>

                <div className="space-y-2">
                  {useCase.examples.map((example, i) => (
                    <div key={i} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
