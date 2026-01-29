import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Secret Scanning - Nexula AI",
  description: "Detect exposed API keys, credentials, tokens, and secrets in your AI/ML codebase and model files.",
}

export default function SecretScanningPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Secret Scanning</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Stop <span className="text-primary">Credential Leaks</span> Before They Happen
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Detect API keys, tokens, passwords, and secrets in your code, configs, and model files
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Scanning Free
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Request Demo</Link>
              </Button>
            </div>
          </section>

          {/* What We Detect */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">200+ Secret Types Detected</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: "🔑", title: "API Keys", examples: "AWS, GCP, Azure, OpenAI, HuggingFace" },
                { icon: "🎫", title: "Access Tokens", examples: "GitHub, GitLab, Slack, Jira" },
                { icon: "🔐", title: "Passwords", examples: "Database, SSH, admin credentials" },
                { icon: "📜", title: "Certificates", examples: "SSL/TLS, private keys, PEM files" },
                { icon: "🏦", title: "Financial", examples: "Stripe, PayPal, payment tokens" },
                { icon: "☁️", title: "Cloud Secrets", examples: "Service accounts, IAM keys" },
                { icon: "🤖", title: "ML Secrets", examples: "Weights & Biases, Neptune, MLflow" },
                { icon: "📧", title: "Communication", examples: "SMTP, SendGrid, Twilio" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.examples}</p>
                </div>
              ))}
            </div>
          </section>

          {/* AI/ML Specific */}
          <section className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="text-destructive">⚠️</span> AI/ML-Specific Secret Risks
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  risk: "Embedded API Keys in Notebooks",
                  desc: "Jupyter notebooks often contain hardcoded OpenAI, HuggingFace, or cloud API keys",
                  impact: "Keys committed to git, exposed in shared notebooks",
                },
                {
                  risk: "Model Configuration Files",
                  desc: "Training configs may include database credentials, S3 access keys",
                  impact: "Secrets leak through model artifacts and configs",
                },
                {
                  risk: "Environment Variables in Docker",
                  desc: "Dockerfiles and docker-compose files with hardcoded secrets",
                  impact: "Credentials embedded in container images",
                },
                {
                  risk: "Weights & Biases Tokens",
                  desc: "W&B API keys in training scripts and CI/CD configs",
                  impact: "Unauthorized access to experiment tracking",
                },
              ].map((item, index) => (
                <div key={index} className="bg-card rounded-xl p-5 border border-border/40">
                  <h3 className="font-semibold text-destructive mb-2">{item.risk}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{item.desc}</p>
                  <p className="text-xs text-muted-foreground">Impact: {item.impact}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Scan Locations */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Where We Scan</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Source Code",
                  items: ["Python files", "JavaScript/TypeScript", "Configuration files", "Shell scripts", "YAML/JSON configs"],
                },
                {
                  title: "ML Artifacts",
                  items: ["Jupyter notebooks", "Model configs", "Training scripts", "Data pipeline code", "MLflow artifacts"],
                },
                {
                  title: "Infrastructure",
                  items: ["Dockerfiles", "Kubernetes manifests", "Terraform files", "CI/CD configs", "Environment files"],
                },
              ].map((category, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="font-semibold mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="text-primary">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Advanced Detection Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Pre-commit Hooks",
                  desc: "Block secrets before they enter your repository. Integrates with git pre-commit framework.",
                },
                {
                  title: "Historical Scanning",
                  desc: "Scan entire git history to find secrets in past commits that may still be active.",
                },
                {
                  title: "PR/MR Checks",
                  desc: "Automatic scanning on pull requests. Block merges if secrets are detected.",
                },
                {
                  title: "Custom Patterns",
                  desc: "Define custom regex patterns for internal secrets and proprietary tokens.",
                },
                {
                  title: "Allowlisting",
                  desc: "Mark false positives or intentional test secrets to reduce noise.",
                },
                {
                  title: "Auto-Remediation",
                  desc: "Automatic suggestions for rotating exposed secrets and using secret managers.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Integration */}
          <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Shift-Left Secret Detection</h2>
                <p className="text-muted-foreground">
                  Catch secrets at every stage of your development workflow—from IDE to production.
                </p>
                <ul className="space-y-2">
                  {[
                    "IDE extensions (VS Code, JetBrains)",
                    "Git pre-commit hooks",
                    "GitHub Actions & GitLab CI",
                    "Jenkins & CircleCI plugins",
                    "Container image scanning",
                    "Real-time monitoring in production",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-card border border-border p-4 font-mono text-sm">
                <div className="text-muted-foreground mb-2"># Pre-commit hook output</div>
                <div className="text-foreground">Scanning for secrets...</div>
                <div className="text-destructive mt-2">⚠ Found 2 secrets:</div>
                <div className="text-destructive pl-4">• AWS Key in config.py:23</div>
                <div className="text-destructive pl-4">• OpenAI Token in notebook.ipynb</div>
                <div className="text-muted-foreground mt-4">Commit blocked. Run:</div>
                <div className="text-primary">nexula secrets --fix</div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Stop Secret Leaks Today</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Scan your repository in under 2 minutes. Free for public repositories.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Talk to Security Team</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
