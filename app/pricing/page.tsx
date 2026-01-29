import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Pricing - Nexula AI Security",
  description:
    "Simple and transparent pricing for AI security. Startup plans from ₹6,000/month, Enterprise and Government options available. 14-day free trial included.",
}

export default function PricingPage() {
  const plans = [
    {
      name: "Startup",
      monthlyPrice: "6,000",
      yearlyPrice: "50,000",
      description: "Perfect for startups and small teams building AI applications",
      features: [
        "Up to 10 AI projects",
        "AI/ML vulnerability scanning",
        "SBOM generation & analysis",
        "Real-time monitoring",
        "Email support",
        "Basic compliance reports",
        "Community access",
        "Weekly security updates",
      ],
      cta: "Start Free Trial",
      popular: false,
      isCustom: false,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Advanced security for growing organizations with multiple AI systems",
      features: [
        "Unlimited AI projects",
        "All Startup features",
        "Priority support (24/7)",
        "Advanced threat hunting",
        "Custom compliance reports",
        "API access",
        "SSO & RBAC",
        "Dedicated account manager",
        "Quarterly security reviews",
        "Custom integrations",
      ],
      cta: "Contact Sales",
      popular: true,
      isCustom: true,
    },
    {
      name: "Government",
      price: "Custom",
      period: "",
      description: "Enterprise-grade security for government and defense organizations",
      features: [
        "All Enterprise features",
        "On-premise deployment",
        "Air-gapped installation",
        "Dedicated support team",
        "CERT-In compliance suite",
        "Custom SLA agreements",
        "Security audits",
        "Training workshops",
        "Incident response support",
        "Data sovereignty guarantee",
        "MeghRaj compatibility",
      ],
      cta: "Contact Sales",
      popular: false,
      isCustom: true,
    },
  ]

  const additionalServices = [
    {
      title: "Implementation & Integration",
      description:
        "Professional setup and integration with your existing infrastructure. Our team handles complete deployment, configuration, and seamless integration with your CI/CD pipelines, ensuring minimal disruption to your operations.",
    },
    {
      title: "Security Training Workshops",
      description:
        "Comprehensive AI security training for your development and security teams. Learn best practices for secure AI development, vulnerability management, and incident response specific to AI/ML systems.",
    },
    {
      title: "Compliance Audit Services",
      description:
        "Full security audit and compliance assessment tailored to your industry requirements. We evaluate your AI supply chain against CERT-In standards, international frameworks, and provide detailed remediation roadmaps.",
    },
    {
      title: "Custom Model Fine-Tuning",
      description:
        "Fine-tune our detection models on your internal data and proprietary tech stack. Get specialized vulnerability detection for your unique infrastructure, frameworks, and security requirements for maximum accuracy.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">
              Simple, Transparent <span className="text-primary">Pricing</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Choose the plan that fits your needs. All plans include core security features with 14-day free trial.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative p-8 border-border/40 ${
                  plan.popular ? "border-primary shadow-lg shadow-primary/10 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-2">
                    {plan.isCustom ? (
                      <span className="text-4xl font-bold">{plan.price}</span>
                    ) : (
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold">₹{plan.monthlyPrice}</span>
                          <span className="text-muted-foreground">/ month</span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">₹{plan.yearlyPrice} / year</div>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  asChild
                  className={`w-full mb-6 ${plan.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  <a href="https://cloud.nexula.one" target="_blank" rel="noopener noreferrer">
                    {plan.cta}
                  </a>
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Enhance your security posture with our expert professional services
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {additionalServices.map((service, index) => (
              <Card key={index} className="p-6 border-border/40">
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Do you offer a free trial?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes! All plans come with a 14-day free trial. No credit card required.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Can I upgrade or downgrade my plan?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Absolutely. You can change your plan at any time, and we&apos;ll prorate the difference.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We accept all major credit cards, bank transfers, and purchase orders for enterprise customers.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Where is my data stored?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  For organizations based in India, all data is stored in Indian data centers to comply with data localization and CERT-In requirements. For organizations in other regions, data is stored in their respective regional data centers to ensure compliance with local data residency regulations and optimal performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Start protecting your AI infrastructure today with a 14-day free trial.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a href="https://cloud.nexula.one" target="_blank" rel="noopener noreferrer">
                Start Free Trial
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
