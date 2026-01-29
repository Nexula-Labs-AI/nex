import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  SiGithub,
  SiGitlab,
  SiBitbucket,
  SiGooglecloud,
  SiDocker,
  SiKubernetes,
  SiHelm,
  SiTerraform,
  SiMlflow,
  SiSlack,
  SiPagerduty,
  SiJira,
  SiWeightsandbiases,
  SiHuggingface,
  SiJfrog,
  SiHarbor,
} from "react-icons/si"
import { FaAws, FaMicrosoft } from "react-icons/fa"
import { VscAzureDevops } from "react-icons/vsc"
import { TbBrandAzure } from "react-icons/tb"
import { HiMail } from "react-icons/hi"
import { GitBranch, Container, Link2, Workflow } from "lucide-react"

export const metadata = {
  title: "Integrations - Nexula AI",
  description: "Connect Nexula with 19+ platforms including GitHub, GitLab, AWS, Azure, Docker, Kubernetes, and more.",
}

const integrations = {
  vcs: [
    { name: "GitHub", desc: "Repository scanning, PR checks, Actions", icon: SiGithub },
    { name: "GitLab", desc: "CI/CD integration, merge request gates", icon: SiGitlab },
    { name: "Bitbucket", desc: "Pipeline integration, code scanning", icon: SiBitbucket },
    { name: "Azure DevOps", desc: "Repos, pipelines, boards integration", icon: VscAzureDevops },
  ],
  cloud: [
    { name: "AWS", desc: "SageMaker, ECR, S3, Lambda", icon: FaAws },
    { name: "Azure", desc: "ML Studio, Container Registry, Blob", icon: TbBrandAzure },
    { name: "Google Cloud", desc: "Vertex AI, GCR, Cloud Storage", icon: SiGooglecloud },
  ],
  containers: [
    { name: "Docker Hub", desc: "Image scanning, registry monitoring", icon: SiDocker },
    { name: "Amazon ECR", desc: "Private registry scanning", icon: FaAws },
    { name: "Azure ACR", desc: "Container registry integration", icon: TbBrandAzure },
    { name: "Google GCR", desc: "Artifact Registry scanning", icon: SiGooglecloud },
    { name: "Harbor", desc: "Enterprise registry support", icon: SiHarbor },
    { name: "JFrog Artifactory", desc: "Universal artifact scanning", icon: SiJfrog },
  ],
  orchestration: [
    { name: "Kubernetes", desc: "Cluster scanning, admission control", icon: SiKubernetes },
    { name: "Helm", desc: "Chart security analysis", icon: SiHelm },
    { name: "Terraform", desc: "IaC security scanning", icon: SiTerraform },
  ],
  mlops: [
    { name: "MLflow", desc: "Model registry integration", icon: SiMlflow },
    { name: "Kubeflow", desc: "Pipeline security gates", icon: Workflow },
    { name: "Hugging Face", desc: "Model hub scanning", icon: SiHuggingface },
    { name: "Weights & Biases", desc: "Experiment tracking integration", icon: SiWeightsandbiases },
  ],
  notifications: [
    { name: "Slack", desc: "Real-time security alerts", icon: SiSlack },
    { name: "Microsoft Teams", desc: "Channel notifications", icon: FaMicrosoft },
    { name: "PagerDuty", desc: "Incident management", icon: SiPagerduty },
    { name: "Jira", desc: "Ticket creation & tracking", icon: SiJira },
    { name: "Email", desc: "Customizable email alerts", icon: HiMail },
    { name: "Webhooks", desc: "Custom integrations via HTTP", icon: Link2 },
  ],
}

export default function IntegrationsPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">19+ Integrations</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Connect Your <span className="text-primary">Entire Stack</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Native integrations with the tools you already use. Set up in minutes, not days.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Get Started Free
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://cloud.nexula.one/integrations-docs" target="_blank" rel="noopener noreferrer">
                  View Documentation
                </a>
              </Button>
            </div>
          </section>

          {/* Version Control */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Version Control</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {integrations.vcs.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-semibold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cloud Providers */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-xl">☁️</span>
              </div>
              <h2 className="text-2xl font-bold">Cloud Providers</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {integrations.cloud.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-semibold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Container Registries */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Container className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Container & Model Registries</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {integrations.containers.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-semibold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Orchestration */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-xl">⚙️</span>
              </div>
              <h2 className="text-2xl font-bold">Orchestration & Infrastructure</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {integrations.orchestration.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-semibold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* MLOps */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
              <h2 className="text-2xl font-bold">MLOps Platforms</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {integrations.mlops.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-semibold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Notifications */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-xl">🔔</span>
              </div>
              <h2 className="text-2xl font-bold">Notifications & Ticketing</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {integrations.notifications.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="font-semibold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* API & SDK */}
          <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Build Custom Integrations</h2>
                <p className="text-muted-foreground">
                  Use our REST API and SDKs to integrate Nexula into any custom workflow or platform.
                </p>
                <ul className="space-y-2">
                  {[
                    "RESTful API with OpenAPI spec",
                    "Python SDK (pip install nexula)",
                    "JavaScript/TypeScript SDK",
                    "Go SDK for high-performance apps",
                    "CLI tool for automation scripts",
                    "Webhook support for event-driven workflows",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-card border border-border p-4 font-mono text-sm">
                <div className="text-muted-foreground mb-2"># Install SDK</div>
                <div className="text-primary">pip install nexula</div>
                <div className="text-muted-foreground mt-4 mb-2"># Scan a project</div>
                <div className="text-foreground">from nexula import Scanner</div>
                <div className="text-foreground mt-2">scanner = Scanner(api_key=&quot;...&quot;)</div>
                <div className="text-foreground">results = scanner.scan(&quot;./my-project&quot;)</div>
                <div className="text-foreground mt-2">print(results.vulnerabilities)</div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Ready to Connect Your Stack?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Set up your first integration in under 5 minutes. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Request Custom Integration</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
