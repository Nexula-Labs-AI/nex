import { Shield, Lock, Eye, Users, Database, FileText, MapPin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Nexula AI",
  description:
    "Read Nexula's privacy policy. Learn how we protect your data, comply with CERT-In requirements, and ensure data localization in India.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-card to-background border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="max-width-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Privacy & Data Protection
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground mb-4">
              Your trust is our foundation. We're committed to protecting your data with enterprise-grade security.
            </p>
            <p className="text-sm text-muted-foreground">Last Updated: December 27, 2025</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nexula (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy and
                ensuring the security of your data. This Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you use our AI supply chain security platform and related services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                As an India-first cybersecurity platform, we comply with all applicable Indian data protection laws,
                including the Information Technology Act, 2000, CERT-In directives, and relevant data localization
                requirements.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Database className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Information We Collect</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">1. Account Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Name, email address, phone number</li>
                    <li>Company name and organization details</li>
                    <li>Billing and payment information</li>
                    <li>Account credentials (securely hashed)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">2. Technical and Security Data</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Software dependencies and package information (SBOM/BOM data)</li>
                    <li>Vulnerability scan results and security findings</li>
                    <li>AI/ML model metadata and framework information</li>
                    <li>Container, Kubernetes, and infrastructure configurations</li>
                    <li>License and compliance information</li>
                    <li>CI/CD pipeline integration data</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">3. Usage Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Platform usage patterns and feature interactions</li>
                    <li>API calls and integration activity</li>
                    <li>Log data, IP addresses, and device information</li>
                    <li>Browser type, operating system, and access times</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">4. Communication Data</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Support tickets and customer service interactions</li>
                    <li>Survey responses and feedback</li>
                    <li>Email communications and notifications</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">How We Use Your Information</h2>
              </div>

              <div className="space-y-4">
                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-3">Security Analysis & Vulnerability Detection</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We analyze your SBOM/BOM data, AI models, and dependencies to identify vulnerabilities, security
                    risks, license conflicts, and compliance issues using our dual AI engines (Llama 3.1 + GPT-4o).
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-3">Service Delivery & Platform Operations</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We use your data to provide, maintain, and improve our platform, including real-time monitoring,
                    threat hunting, compliance reporting, and multilingual support across 11+ Indian languages.
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-3">Model Training & Improvement</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Aggregated and anonymized vulnerability patterns are used to fine-tune our AI models on Indian
                    threat intelligence and CERT-In advisories. Your specific data is never used to train models without
                    explicit consent.
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-3">Compliance & Legal Obligations</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We use your information to generate CERT-In compliant reports, meet incident reporting requirements,
                    and fulfill legal obligations under Indian cybersecurity regulations.
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-3">Communication & Support</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We use your contact information to send security alerts, platform updates, respond to support
                    requests, and provide training materials in your preferred Indian language.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Lock className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Data Security</h2>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                We implement industry-leading security measures to protect your data:
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="font-semibold mb-2">Encryption</h3>
                  <p className="text-sm text-muted-foreground">
                    AES-256 encryption at rest and TLS 1.3 encryption in transit for all data
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="font-semibold mb-2">Access Control</h3>
                  <p className="text-sm text-muted-foreground">
                    Role-based access control (RBAC) with multi-factor authentication (MFA)
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="font-semibold mb-2">Infrastructure Security</h3>
                  <p className="text-sm text-muted-foreground">
                    ISO 27001 certified infrastructure on hybrid AWS + Azure cloud
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="font-semibold mb-2">Audit Logging</h3>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive audit logs with SIEM integration for security monitoring
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="font-semibold mb-2">Data Localization</h3>
                  <p className="text-sm text-muted-foreground">
                    Indian customer data stored in India as per data localization requirements
                  </p>
                </div>

                <div className="border border-border/40 rounded-lg p-6 bg-card">
                  <h3 className="font-semibold mb-2">Regular Audits</h3>
                  <p className="text-sm text-muted-foreground">
                    Third-party security audits and penetration testing (SOC 2 Type II planned)
                  </p>
                </div>
              </div>
            </div>

            {/* Data Sharing */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Data Sharing & Disclosure</h2>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">
                We do not sell, rent, or trade your personal information. We may share your data only in the following
                limited circumstances:
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Service Providers</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may share data with trusted third-party service providers (e.g., cloud hosting, payment
                    processors, AI inference providers like Azure OpenAI, Sarvam.ai for multilingual support) under
                    strict confidentiality agreements.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Legal Requirements</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may disclose information to comply with Indian law, CERT-In directives, court orders, or to
                    protect our rights and the safety of our users.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Business Transfers</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In the event of a merger, acquisition, or sale of assets, your information may be transferred to the
                    acquiring entity with appropriate safeguards.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Aggregated Data</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may share anonymized, aggregated vulnerability statistics and threat intelligence with the
                    cybersecurity community and CERT-In to improve national security posture.
                  </p>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Your Rights</h2>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                You have the following rights regarding your personal data:
              </p>

              <div className="grid gap-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold mb-1">Access & Portability</h3>
                  <p className="text-sm text-muted-foreground">
                    Request a copy of your personal data in a structured, machine-readable format
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold mb-1">Correction</h3>
                  <p className="text-sm text-muted-foreground">
                    Update or correct inaccurate or incomplete personal information
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold mb-1">Deletion</h3>
                  <p className="text-sm text-muted-foreground">
                    Request deletion of your personal data (subject to legal retention requirements)
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold mb-1">Objection & Restriction</h3>
                  <p className="text-sm text-muted-foreground">
                    Object to certain processing activities or request restriction of data processing
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold mb-1">Withdraw Consent</h3>
                  <p className="text-sm text-muted-foreground">
                    Withdraw consent for data processing at any time (may affect service availability)
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mt-6">
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:support@nexula.one" className="text-primary hover:underline">
                  support@nexula.one
                </a>
              </p>
            </div>

            {/* Data Retention */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We retain your data only as long as necessary to provide our services and comply with legal obligations:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Active account data: Retained for the duration of your subscription</li>
                <li>Vulnerability scan results: Retained for 2 years for compliance reporting</li>
                <li>Audit logs: Retained for 1 year as per CERT-In requirements</li>
                <li>Billing records: Retained for 7 years as per Indian tax regulations</li>
                <li>
                  After account termination: Personal data deleted within 90 days (except legally required records)
                </li>
              </ul>
            </div>

            {/* International Transfers */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">International Data Transfers</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                For Indian customers, your data is stored and processed within India to comply with data localization
                requirements. When using cloud AI services (e.g., Azure GPT-4o), data may be temporarily transferred to
                secure international data centers with appropriate safeguards and encryption. Enterprise and Government
                customers can opt for on-premise or Indian-only cloud deployments.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Children&apos;s Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are not intended for individuals under 18 years of age. We do not knowingly collect
                personal information from children. If you believe we have inadvertently collected such data, please
                contact us immediately.
              </p>
            </div>

            {/* Changes to Policy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal
                requirements. We will notify you of material changes via email or platform notifications. The &quot;Last
                Updated&quot; date at the top of this policy indicates when it was last revised.
              </p>
            </div>

            {/* Contact Information */}
            <div className="border border-border/40 rounded-lg p-8 bg-gradient-to-br from-primary/5 to-primary/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <Mail className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold">Contact Us</h2>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold mb-1">Email</p>
                  <a href="mailto:hello@nexula.one" className="text-primary hover:underline">
                    hello@nexula.one
                  </a>
                  {" | "}
                  <a href="mailto:support@nexula.one" className="text-primary hover:underline">
                    support@nexula.one
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold mb-1">Phone</p>
                  <a href="tel:+918940189694" className="text-primary hover:underline">
                    +91 8940189694
                  </a>
                  {" | "}
                  <a href="tel:+919944224384" className="text-primary hover:underline">
                    +91 9944224384
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold mb-1">Office Address</p>
                  <p className="text-muted-foreground">
                    Nagercoil, Kanniyakumari
                    <br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border/40">
                <Button asChild>
                  <Link href="/contact">Contact Support Team</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
