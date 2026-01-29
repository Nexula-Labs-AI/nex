import type { Metadata } from "next"
import { Scale, FileText, AlertTriangle, Shield, Users, Ban, DollarSign, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms of Service - Nexula AI",
  description:
    "Nexula AI Terms of Service. Understanding the terms, conditions, and agreement for using our AI security platform.",
}

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-card to-background border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Scale className="h-4 w-4" />
              Legal Agreement
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Terms of Service</h1>
            <p className="text-xl text-muted-foreground mb-4">
              Please read these terms carefully before using Nexula&apos;s AI supply chain security platform.
            </p>
            <p className="text-sm text-muted-foreground">Last Updated: December 27, 2025</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Agreement to Terms */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                By accessing or using Nexula&apos;s platform, services, or APIs (collectively, the
                &quot;Services&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do
                not agree to these Terms, do not use our Services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                These Terms constitute a legally binding agreement between you (individual or entity) and Nexula,
                operating from Nagercoil, Kanniyakumari, Tamil Nadu, India. Our Services are designed for business use
                and are governed by Indian law.
              </p>
            </div>

            {/* Services Description */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">2. Services Description</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nexula provides AI-powered cybersecurity services including but not limited to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Software Bill of Materials (SBOM) generation and analysis</li>
                <li>Vulnerability detection and threat intelligence</li>
                <li>AI/ML model security scanning</li>
                <li>Container and registry security scanning</li>
                <li>License compliance and dependency analysis</li>
                <li>CERT-In compliance reporting</li>
                <li>Real-time security monitoring and alerts</li>
                <li>Multilingual security reports in 11+ Indian languages</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We reserve the right to modify, suspend, or discontinue any aspect of the Services at any time with
                reasonable notice.
              </p>
            </div>

            {/* Account Registration */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">3. Account Registration & Security</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.1 Account Creation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You must create an account to use our Services. You agree to provide accurate, current, and complete
                    information during registration and keep it updated. You are responsible for maintaining the
                    confidentiality of your account credentials.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.2 Account Eligibility</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You must be at least 18 years old and have the authority to bind your organization to these Terms.
                    By creating an account on behalf of an organization, you represent that you have such authority.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.3 Account Security</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You are responsible for all activities under your account. Notify us immediately of any unauthorized
                    access or security breach. We recommend enabling multi-factor authentication (MFA) for enhanced
                    security.
                  </p>
                </div>
              </div>
            </div>

            {/* Acceptable Use */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Ban className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">4. Acceptable Use Policy</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">You agree NOT to:</p>
              <div className="grid gap-4">
                <div className="border-l-4 border-destructive pl-4">
                  <h3 className="font-semibold mb-1">Misuse the Services</h3>
                  <p className="text-sm text-muted-foreground">
                    Use our Services for illegal activities, to harm others, or to violate any applicable laws including
                    Indian cybersecurity regulations
                  </p>
                </div>
                <div className="border-l-4 border-destructive pl-4">
                  <h3 className="font-semibold mb-1">Reverse Engineering</h3>
                  <p className="text-sm text-muted-foreground">
                    Attempt to reverse engineer, decompile, or extract our AI models, algorithms, or proprietary
                    technology
                  </p>
                </div>
                <div className="border-l-4 border-destructive pl-4">
                  <h3 className="font-semibold mb-1">Unauthorized Access</h3>
                  <p className="text-sm text-muted-foreground">
                    Access or attempt to access accounts, systems, or data that you are not authorized to access
                  </p>
                </div>
                <div className="border-l-4 border-destructive pl-4">
                  <h3 className="font-semibold mb-1">Service Disruption</h3>
                  <p className="text-sm text-muted-foreground">
                    Interfere with or disrupt the integrity or performance of our Services or third-party systems
                  </p>
                </div>
                <div className="border-l-4 border-destructive pl-4">
                  <h3 className="font-semibold mb-1">Data Scraping</h3>
                  <p className="text-sm text-muted-foreground">
                    Use automated tools to scrape, mine, or harvest data from our platform without authorization
                  </p>
                </div>
                <div className="border-l-4 border-destructive pl-4">
                  <h3 className="font-semibold mb-1">Reselling Services</h3>
                  <p className="text-sm text-muted-foreground">
                    Resell, sublicense, or redistribute our Services without a written partnership agreement
                  </p>
                </div>
              </div>
            </div>

            {/* Billing & Payment */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">5. Billing, Payment & Refunds</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">5.1 Subscription Plans</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Services are offered under various subscription plans (Startup, Enterprise, Government). Pricing
                    is displayed in Indian Rupees (INR) and may be subject to applicable taxes including GST.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">5.2 Payment Terms</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Payment is due in advance for the selected billing period (monthly or annually). You authorize us to
                    charge your payment method automatically on each renewal date. Failure to pay may result in service
                    suspension or termination.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">5.3 Price Changes</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify subscription prices with 30 days advance notice. Price changes will
                    apply from your next billing cycle. You may cancel your subscription before the new pricing takes
                    effect.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">5.4 Refund Policy</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Annual subscriptions are non-refundable except as required by Indian consumer protection law.
                    Monthly subscriptions can be canceled at any time, with access continuing until the end of the
                    current billing period. No refunds for partial months.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">5.5 Professional Services</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Custom implementation, training, compliance audits, and model fine-tuning services are quoted
                    separately and governed by individual service agreements.
                  </p>
                </div>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">6. Intellectual Property Rights</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">6.1 Our IP</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All intellectual property rights in the Services, including software, AI models, algorithms,
                    documentation, and branding, are owned by Nexula or our licensors. You receive a limited,
                    non-exclusive, non-transferable license to use the Services as permitted by these Terms.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">6.2 Your Data</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You retain ownership of all data, code, and content you submit to our Services (&quot;Your
                    Data&quot;). You grant us a limited license to process Your Data solely to provide the Services and
                    as described in our Privacy Policy.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">6.3 Feedback</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Any feedback, suggestions, or ideas you provide about our Services become our property. We may use
                    such feedback without any obligation to compensate you.
                  </p>
                </div>
              </div>
            </div>

            {/* Data & Privacy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">7. Data Processing & Privacy</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our collection, use, and protection of your data is governed by our{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                , which is incorporated into these Terms by reference. Key points:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Your data is encrypted in transit (TLS 1.3) and at rest (AES-256)</li>
                <li>Indian customer data is stored in India per data localization requirements</li>
                <li>We comply with CERT-In directives and incident reporting obligations</li>
                <li>You maintain control over your data and can request deletion subject to legal retention</li>
                <li>
                  We use Azure OpenAI and Sarvam.ai as AI service providers under strict data protection agreements
                </li>
              </ul>
            </div>

            {/* Service Level & Availability */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">8. Service Availability & SLA</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">8.1 Uptime Commitment</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We target 99.9% uptime for our Services (excluding scheduled maintenance). Detailed Service Level
                    Agreements (SLAs) are provided to Enterprise and Government customers.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">8.2 Maintenance</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may perform scheduled maintenance with advance notice. Emergency maintenance may occur without
                    notice to address security vulnerabilities or critical issues.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">8.3 No Warranty</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    The Services are provided &quot;as is&quot; without warranties of any kind. While we strive for
                    accuracy in vulnerability detection, no security tool is 100% accurate. You are responsible for your
                    own security posture and remediation decisions.
                  </p>
                </div>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">9. Limitation of Liability</h2>
              </div>
              <div className="border border-border/40 rounded-lg p-6 bg-card">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To the maximum extent permitted by Indian law:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>
                    Nexula shall not be liable for any indirect, incidental, special, consequential, or punitive damages
                    arising from your use of the Services
                  </li>
                  <li>
                    Our total liability for any claims shall not exceed the amount you paid us in the 12 months
                    preceding the claim
                  </li>
                  <li>
                    We are not liable for security breaches caused by your failure to follow security best practices or
                    for vulnerabilities you choose not to remediate
                  </li>
                  <li>
                    We are not responsible for third-party services, integrations, or dependencies you choose to use
                  </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4 text-sm">
                  This limitation applies even if we have been advised of the possibility of such damages. Some
                  jurisdictions do not allow certain limitations, so some of these may not apply to you.
                </p>
              </div>
            </div>

            {/* Indemnification */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">10. Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to indemnify, defend, and hold harmless Nexula, its officers, directors, employees, and agents
                from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from: (a)
                your use or misuse of the Services, (b) your violation of these Terms, (c) your violation of any rights
                of third parties, or (d) Your Data submitted to our Services.
              </p>
            </div>

            {/* Termination */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">11. Termination</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">11.1 By You</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You may cancel your subscription at any time through your account settings. Cancellation takes
                    effect at the end of your current billing period.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">11.2 By Us</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may suspend or terminate your account immediately if you violate these Terms, fail to pay, or
                    engage in fraudulent or illegal activities. We may also terminate with 30 days notice for any
                    reason.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">11.3 Effect of Termination</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Upon termination, your access to the Services will cease. You may export Your Data within 30 days of
                    termination. After this period, we may delete Your Data as described in our Privacy Policy, except
                    for data we must retain for legal compliance.
                  </p>
                </div>
              </div>
            </div>

            {/* Dispute Resolution */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">12. Dispute Resolution & Governing Law</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">12.1 Governing Law</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms are governed by the laws of India, specifically the Information Technology Act, 2000 and
                    applicable Indian cybersecurity regulations, without regard to conflict of law principles.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">12.2 Jurisdiction</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts
                    in Kanniyakumari, Tamil Nadu, India.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">12.3 Arbitration</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    For Enterprise and Government customers, disputes may be resolved through arbitration in accordance
                    with the Arbitration and Conciliation Act, 1996, before resorting to litigation.
                  </p>
                </div>
              </div>
            </div>

            {/* CERT-In Compliance */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">13. CERT-In Compliance & Incident Reporting</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">As required by CERT-In directives:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  We maintain logs of user activity and security events for 180 days minimum as per CERT-In requirements
                </li>
                <li>
                  We will report cybersecurity incidents to CERT-In within 6 hours of detection as mandated by Indian
                  regulations
                </li>
                <li>You agree to cooperate with security investigations and incident response activities</li>
                <li>Government customers must comply with additional CERT-In directives applicable to their sector</li>
              </ul>
            </div>

            {/* Changes to Terms */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">14. Changes to These Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update these Terms from time to time. Material changes will be communicated via email or platform
                notifications at least 30 days before taking effect. Your continued use of the Services after changes
                become effective constitutes acceptance of the new Terms. If you disagree with the changes, you must
                stop using the Services and may cancel your subscription.
              </p>
            </div>

            {/* Miscellaneous */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">15. Miscellaneous</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold mb-1">15.1 Entire Agreement</h3>
                  <p className="text-sm text-muted-foreground">
                    These Terms, together with our Privacy Policy, constitute the entire agreement between you and
                    Nexula regarding the Services.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">15.2 Severability</h3>
                  <p className="text-sm text-muted-foreground">
                    If any provision of these Terms is found unenforceable, the remaining provisions will remain in full
                    effect.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">15.3 No Waiver</h3>
                  <p className="text-sm text-muted-foreground">
                    Our failure to enforce any right or provision does not constitute a waiver of that right or
                    provision.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">15.4 Assignment</h3>
                  <p className="text-sm text-muted-foreground">
                    You may not transfer or assign these Terms without our written consent. We may assign these Terms
                    without restriction.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">15.5 Force Majeure</h3>
                  <p className="text-sm text-muted-foreground">
                    We are not liable for delays or failures in performance due to circumstances beyond our reasonable
                    control, including natural disasters, war, terrorism, labor disputes, or internet service failures.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border border-primary/20 rounded-lg p-8 bg-gradient-to-br from-primary/5 to-primary/10">
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                If you have questions about these Terms of Service, please contact us:
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <p className="text-sm text-muted-foreground">hello@nexula.one</p>
                  <p className="text-sm text-muted-foreground">support@nexula.one</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <p className="text-sm text-muted-foreground">+91 8940189694</p>
                  <p className="text-sm text-muted-foreground">+91 9944224384</p>
                </div>
                <div className="md:col-span-2">
                  <p className="font-semibold mb-1">Office Address</p>
                  <p className="text-sm text-muted-foreground">Nagercoil, Kanniyakumari, Tamil Nadu, India</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-primary/20">
                <p className="text-sm text-muted-foreground">
                  By using Nexula&apos;s Services, you acknowledge that you have read, understood, and agree to be bound
                  by these Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-border/40">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8">
              Start securing your AI supply chain with India&apos;s first multilingual security platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/pricing">View Pricing</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
