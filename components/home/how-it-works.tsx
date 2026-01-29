"use client"

import { Upload, Brain, Shield, Bell } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Connect Your Stack",
    description:
      "One-click integration with GitHub, GitLab, AWS, Azure, Docker, and 19+ platforms. Auto-discovery of AI assets and dependencies.",
    step: "01",
  },
  {
    icon: Brain,
    title: "Generate AIBOM",
    description:
      "Nexula-AIBOM-8B automatically generates comprehensive AI Bill of Materials—models, datasets, frameworks, and supply chain.",
    step: "02",
  },
  {
    icon: Shield,
    title: "Scan & Score",
    description:
      "14 security scanners analyze vulnerabilities, secrets, licenses, model integrity. Get intelligent risk scores with remediation paths.",
    step: "03",
  },
  {
    icon: Bell,
    title: "Monitor & Protect",
    description:
      "Real-time alerts on new CVEs, model drift, and supply chain threats. Automated compliance reporting across 18 frameworks.",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Animated connection lines background */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--primary)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="url(#line-gradient)" strokeWidth="2">
            <animate attributeName="x1" from="0%" to="100%" dur="3s" repeatCount="indefinite" />
            <animate attributeName="x2" from="10%" to="110%" dur="3s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-4">
            Secure in <span className="text-primary">4 Steps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            From zero to fully secured AI infrastructure in under 5 minutes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connection line to next step */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-4">
                  <div className="absolute top-0 left-0 w-0 h-full bg-primary animate-[width_2s_ease-in-out_infinite]" />
                </div>
              )}

              <div className="relative bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                  {step.step}
                </div>

                <div className="mt-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3 text-center">{step.title}</h3>
                <p className="text-muted-foreground text-center text-pretty">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Integration badges */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-6">Native integrations with your existing stack</p>
          <div className="flex flex-wrap gap-4 justify-center items-center">
            {["GitHub", "GitLab", "AWS", "Azure", "GCP", "Docker", "Kubernetes", "HuggingFace", "MLflow"].map((tool) => (
              <div
                key={tool}
                className="px-4 py-2 rounded-lg bg-secondary border border-border text-sm font-medium hover:border-primary/50 transition-colors"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
