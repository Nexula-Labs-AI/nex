import type { Metadata } from "next"
import { CheckCircle, Shield, FileText, Clock, AlertTriangle, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "CERT-In Compliance - Nexula AI Security Platform",
  description:
    "India's first CERT-In compliant AI security platform. Meet Indian IT Act requirements with automated compliance, 6-hour incident reporting, and data localization.",
}

export default function CompliancePage() {
  const certInRequirements = [
    {
      icon: AlertTriangle,
      title: "Vulnerability Reporting",
      description: "Mandatory reporting of cybersecurity incidents within 6 hours to CERT-In",
      howWeHelp: "Automated incident detection and one-click reporting to CERT-In with pre-filled templates",
    },
    {
      icon: Clock,
      title: "Real-Time Monitoring",
      description: "24/7 monitoring of ICT systems and immediate response to security threats",
      howWeHelp: "Continuous vulnerability scanning with instant alerts for new CVEs affecting your AI systems",
    },
    {
      icon: FileText,
      title: "Log Management",
      description: "Maintain system logs for minimum 180 days for forensic analysis",
      howWeHelp: "Automated log collection, retention, and compliance-ready audit trails",
    },
    {
      icon: Shield,
      title: "Security Patching",
      description: "Timely patching of vulnerabilities as per CERT-In advisories",
      howWeHelp: "Priority alerts for CERT-In flagged CVEs with remediation guidance",
    },
  ]

  const complianceFeatures = [
    {
      title: "CERT-In Directive Mapping",
      description:
        "Every vulnerability automatically mapped to relevant CERT-In directives and Indian IT Act requirements",
      icon: FileText,
    },
    {
      title: "Regulator-Ready Reports",
      description:
        "Generate compliance reports in CERT-In format with incident timeline, impact assessment, and remediation status",
      icon: FileText,
    },
    {
      title: "Indian Data Localization",
      description: "All data stored in Indian data centers with encryption at rest and in transit",
      icon: Building2,
    },
    {
      title: "6-Hour Incident SLA",
      description: "Automated workflows to meet CERT-In's mandatory 6-hour incident reporting timeline",
      icon: Clock,
    },
  ]

  const sectors = [
    "Banking & Financial Services",
    "Government & PSUs",
    "Healthcare & Pharmaceuticals",
    "IT & Software Services",
    "E-commerce & Retail",
    "Telecommunications",
    "Energy & Utilities",
    "Defense & Critical Infrastructure",
  ]

  const benefits = [
    "Avoid penalties and legal liability",
    "Build trust with customers and stakeholders",
    "Win government and enterprise contracts",
    "Streamline audit processes",
    "Reduce compliance overhead by 80%",
    "Stay updated with latest CERT-In advisories",
  ]

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background to-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              CERT-In Aligned
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
              India&apos;s First CERT-In Compliant AI Security Platform
            </h1>
            <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">
              Built specifically for Indian enterprises to meet CERT-In directives, Indian IT Act requirements, and
              national cybersecurity standards
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Get Compliance Audit</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/features">View Features</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is CERT-In Compliance */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-balance text-3xl font-bold md:text-4xl">What is CERT-In Compliance?</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                The Indian Computer Emergency Response Team (CERT-In) is the national nodal agency for responding to
                computer security incidents. Under the Indian IT Act and recent CERT-In directives, organizations must:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>Report cybersecurity incidents within 6 hours of detection</li>
                <li>Maintain ICT system logs for minimum 180 days</li>
                <li>Implement 24/7 security monitoring and incident response</li>
                <li>Follow mandatory vulnerability disclosure and patching timelines</li>
                <li>Ensure data localization for sensitive information</li>
              </ul>
              <p className="font-semibold text-foreground">
                Non-compliance can result in penalties up to ₹25 lakh under IT Act Section 70B and loss of government
                contracts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CERT-In Requirements & How We Help */}
      <section className="border-y border-border/40 bg-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">
              CERT-In Requirements & How Nexula Helps
            </h2>
            <p className="text-pretty text-lg text-muted-foreground">
              We automate compliance so you can focus on building AI products
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {certInRequirements.map((req, index) => (
              <div key={index} className="rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg">
                <div className="mb-4 flex items-start gap-4">
                  <div className="rounded-lg bg-primary/10 p-3">
                    <req.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-semibold">{req.title}</h3>
                    <p className="mb-4 text-sm text-muted-foreground">{req.description}</p>
                    <div className="rounded-lg bg-primary/5 p-4">
                      <p className="flex items-start gap-2 text-sm font-medium">
                        <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                        <span>{req.howWeHelp}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">India-First Compliance Features</h2>
            <p className="text-pretty text-lg text-muted-foreground">Purpose-built for Indian regulatory landscape</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {complianceFeatures.map((feature, index) => (
              <div
                key={index}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors We Serve */}
      <section className="border-y border-border/40 bg-muted/20 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">Sectors We Serve</h2>
            <p className="text-pretty text-lg text-muted-foreground">
              CERT-In compliance across all critical Indian industries
            </p>
          </div>
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sectors.map((sector, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-md"
                >
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-sm font-medium">{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-balance text-center text-3xl font-bold md:text-4xl">
              Benefits of CERT-In Compliance
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg border border-border bg-card p-6">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-gradient-to-br from-primary/10 via-background to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-balance text-3xl font-bold md:text-4xl">Get CERT-In Compliant in 30 Days</h2>
            <p className="mb-8 text-pretty text-lg text-muted-foreground">
              Schedule a compliance audit with our experts and receive a detailed gap analysis with remediation roadmap
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Book Compliance Audit</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
