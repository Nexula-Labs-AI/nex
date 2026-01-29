import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import { Target, Eye, Award, Users } from "lucide-react"

export const metadata: Metadata = {
  title: "About Nexula - India's AI Security Pioneer",
  description:
    "Learn about Nexula's mission to democratize AI security across India. Built from tier-3 India, securing AI systems globally with 11+ language support.",
}

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "India-First Approach",
      description:
        "Built from a tier-3 city with a mission to make world-class AI security accessible across Bharat in 11+ Indian languages.",
    },
    {
      icon: Award,
      title: "Technical Excellence",
      description:
        "Leveraging cutting-edge AI with Llama 3.1 and GPT-4o to deliver the most comprehensive security platform for AI/ML systems.",
    },
    {
      icon: Users,
      title: "Social Impact",
      description:
        "Creating high-value cybersecurity and AI jobs outside metros while solving national-level security challenges.",
    },
  ]

  const milestones = [
    {
      year: "2025",
      title: "Foundation",
      description: "Nexula founded with vision to secure India's AI infrastructure",
    },
    {
      year: "Year 1",
      title: "200 Customers",
      description: "Reached 200+ enterprise customers, ₹4 crore revenue",
    },
    {
      year: "Year 2",
      title: "1,000 Customers",
      description: "Expanded to 1,000 customers, ₹30 crore revenue",
    },
    {
      year: "Year 3",
      title: "3,000 Customers",
      description: "Scaled to 3,000 customers, ₹120 crore revenue",
    },
    {
      year: "Year 4-5",
      title: "Unicorn Path",
      description: "Target ₹500 crore revenue, ₹7,500+ crore valuation",
    },
  ]

  const moats = [
    {
      title: "First-Mover Advantage",
      description: "No Indian competitor in AI BOM security space; pioneering innovation edge",
    },
    {
      title: "Data Moat",
      description: "Proprietary training data from Indian enterprises improves models daily",
    },
    {
      title: "Regulatory Moat",
      description: "CERT-In alignment creates high switching costs for compliant enterprises",
    },
    {
      title: "Language Moat",
      description: "11+ Indian languages with specialized NLP models create insurmountable technical barriers",
    },
    {
      title: "Cost Moat",
      description: "98% cheaper infrastructure impossible for competitors to match",
    },
    {
      title: "Network Effects",
      description: "More customers → better models → more customers (self-reinforcing)",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm">
              <span className="text-2xl">🇮🇳</span>
              <span>Built from Tier-3 India</span>
            </div>
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">
              Making India Proud. <span className="text-primary">Securing AI Globally.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              We&apos;re building India&apos;s first multilingual AI supply chain security platform from a tier-3 city,
              creating world-class technology that protects AI systems across Bharat and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 max-w-5xl mx-auto">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To democratize AI security across India by providing enterprise-grade protection in 11+ Indian
                languages, making advanced cybersecurity accessible to startups, enterprises, and government
                organizations throughout Bharat.
              </p>
            </div>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To become the global standard for AI/ML supply chain security, proving that tier-3 India can build
                world-class technology companies that solve critical problems for enterprises worldwide while creating
                high-value jobs in smaller cities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="p-6 border-border/40 bg-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Moats */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Competitive Moats</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Why competitors can&apos;t catch up
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {moats.map((moat, index) => (
              <Card key={index} className="p-6 border-border/40 bg-card">
                <h3 className="text-lg font-semibold mb-2">{moat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{moat.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Massive Market Opportunity</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-6 text-center border-border/40">
                <div className="text-4xl font-bold text-primary mb-2">$15B</div>
                <div className="text-sm font-semibold mb-2">Global TAM</div>
                <div className="text-xs text-muted-foreground">AI security market, 35% CAGR</div>
              </Card>
              <Card className="p-6 text-center border-border/40">
                <div className="text-4xl font-bold text-primary mb-2">₹3,000 Cr</div>
                <div className="text-sm font-semibold mb-2">Indian SAM</div>
                <div className="text-xs text-muted-foreground">15,000+ companies using AI/ML</div>
              </Card>
              <Card className="p-6 text-center border-border/40">
                <div className="text-4xl font-bold text-primary mb-2">₹7,500 Cr</div>
                <div className="text-sm font-semibold mb-2">Unicorn Target</div>
                <div className="text-xs text-muted-foreground">Year 4-5 valuation goal</div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
