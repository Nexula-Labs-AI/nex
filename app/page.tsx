import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { FeaturesOverview } from "@/components/home/features-overview"
import { Stats } from "@/components/home/stats"
import { TrustBadges } from "@/components/home/trust-badges"
import { CTASection } from "@/components/home/cta-section"
import { UseCases } from "@/components/home/use-cases"
import { HowItWorks } from "@/components/home/how-it-works"
import { CompetitiveEdge } from "@/components/home/competitive-edge"
import { LanguageSupport } from "@/components/home/language-support"

export const metadata: Metadata = {
  title: "Nexula - India's First AI Supply Chain Security Platform",
  description:
    "Protect your AI/ML infrastructure with Nexula's multilingual supply chain security platform. NVD scanning, SBOM generation, CERT-In compliance, and real-time threat detection.",
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBadges />
      <Stats />
      <HowItWorks />
      <FeaturesOverview />
      <LanguageSupport />
      <UseCases />
      <CompetitiveEdge />
      <CTASection />
    </div>
  )
}
