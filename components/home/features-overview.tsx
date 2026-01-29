import { Card } from "@/components/ui/card"
import { Shield, Zap, Globe, Brain, Lock, TrendingUp } from "lucide-react"

export function FeaturesOverview() {
  const features = [
    {
      icon: Shield,
      title: "AIBOM & SBOM Generation",
      description:
        "Auto-generate AI Bill of Materials for models, datasets, and dependencies. Complete supply chain visibility in one click.",
    },
    {
      icon: Brain,
      title: "Model Fingerprinting",
      description:
        "Unique cryptographic signatures for ML models. Detect tampering, track lineage, and verify integrity across deployments.",
    },
    {
      icon: Zap,
      title: "14 Security Scanners",
      description: "Container, dependency, secrets, license, model poisoning, adversarial attacks, and more—all in one platform.",
    },
    {
      icon: Globe,
      title: "Nexula-AIBOM-8B Engine",
      description:
        "Purpose-built AI for security analysis. Context-aware vulnerability assessment with intelligent remediation guidance.",
    },
    {
      icon: Lock,
      title: "18 Compliance Frameworks",
      description:
        "CERT-In, SOC 2, ISO 27001, GDPR, HIPAA, PCI-DSS, and more. Automated compliance reporting with audit trails.",
    },
    {
      icon: TrendingUp,
      title: "Intelligent Risk Scoring",
      description: "AI-powered risk assessment with CVSS scoring, exploitability analysis, and prioritized remediation paths.",
    },
  ]

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-balance">Complete AI Security Stack</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            From model development to production deployment—secure every layer of your AI infrastructure.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="p-6 border-border/40 bg-card hover:border-primary/40 transition-colors"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
