import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import {
  Shield,
  FileCode,
  Zap,
  AlertTriangle,
  MessageSquare,
  FileCheck,
  BarChart3,
  GitBranch,
  Sparkles,
  Globe,
  Cloud,
  Database,
  Server,
  Code,
  Target,
  Languages,
  Container,
  PackageCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Features - Nexula AI Security Platform",
  description:
    "Explore Nexula's 18 AI security features including vulnerability scanning, SBOM analysis, CERT-In compliance, model poisoning detection, and real-time monitoring.",
}

export default function FeaturesPage() {
  const features = [
    {
      icon: Shield,
      title: "AI/ML-Specific Vulnerability Scanner",
      description:
        "Scans TensorFlow, PyTorch, JAX, scikit-learn, XGBoost, ONNX, MLflow and AI libraries like Transformers, LangChain, vector DBs for CVEs and misconfigurations.",
      category: "Security",
      href: "/scanner",
    },
    {
      icon: FileCode,
      title: "AI BOM & SBOM Intelligence",
      description:
        "Generates and ingests AI BOM/SBOM from requirements.txt, package.json, pom.xml, Docker/Kubernetes, and builds dependency graph of all AI components.",
      category: "Intelligence",
      href: "/sbom",
    },
    {
      icon: Container,
      title: "Container & Registry Security Scanning",
      description:
        "Complete container image scanning across Docker Hub (docker.io), Amazon ECR (*.dkr.ecr.*.amazonaws.com), Google Container Registry (gcr.io), Azure Container Registry (*.azurecr.io), and private registries. Analyzes local images built with docker build, pulled images, running containers, and CI/CD pipeline images from Jenkins/GitHub Actions. Supports Kubernetes deployments and Docker Compose stacks.",
      category: "Security",
      href: "/container-security",
    },
    {
      icon: Zap,
      title: "Dual-Engine AI Security (Llama + GPT-4o)",
      description:
        "Fast, cheap engine for bulk CVE scans + deep reasoning engine for complex AI supply chain and architecture analysis, auto-routed per task for cost/accuracy balance.",
      category: "AI-Powered",
      href: null,
    },
    {
      icon: AlertTriangle,
      title: "Model Poisoning & Data Pipeline Risk Detection",
      description:
        "Detects risks from untrusted pre-trained models, risky datasets, backdoor patterns, and MLOps pipeline injection points.",
      category: "Security",
      href: "/model-poisoning",
    },
    {
      icon: MessageSquare,
      title: "LLM & RAG Security Scanner",
      description:
        "Tests for prompt injection, jailbreaks, data exfiltration, insecure RAG pipelines, API key exposure, and unsafe tool/function-calling usage.",
      category: "AI-Powered",
      href: "/llm-security",
    },
    {
      icon: FileCheck,
      title: "CERT-In & India-First Compliance Engine",
      description:
        "Maps findings to CERT-In directives, Indian IT Act expectations, incident reporting timelines, and generates regulator-ready reports for Indian sectors.",
      category: "Compliance",
      href: "/compliance",
    },
    {
      icon: BarChart3,
      title: "Risk Scoring & Executive Reporting",
      description:
        "Risk scores per system/model/pipeline, executive summaries + deep technical reports, exportable for GRC and board usage.",
      category: "Reporting",
      href: "/risk-scoring",
    },
    {
      icon: GitBranch,
      title: "DevSecOps & MLOps Integration",
      description:
        "Integrates into CI/CD (GitHub Actions, GitLab, Jenkins) and MLOps (MLflow, Kubeflow, SageMaker, Azure ML) to shift-left AI security.",
      category: "Integration",
      href: "/devsecops",
    },
    {
      icon: Sparkles,
      title: "India-Focused, Tier-3-Friendly Design",
      description:
        "Rupee-based pricing, support for startups/MSMEs, community edition, and focus on job creation and adoption in tier-2/tier-3 cities.",
      category: "Accessibility",
      href: null,
    },
    {
      icon: Target,
      title: "Real-Time Continuous Security Monitoring",
      description:
        "Always-on monitoring for new CVEs affecting your AI BOM and behavioral anomaly detection with instant alerts and automated responses.",
      category: "Monitoring",
      href: "/monitoring",
    },
    {
      icon: Database,
      title: "Proactive Threat Hunting & Vulnerability Prediction",
      description:
        "Predictive models to forecast likely vulnerable components, zero-day-like risk detection, and external attack surface monitoring for AI endpoints.",
      category: "AI-Powered",
      href: null,
    },
    {
      icon: Languages,
      title: "Multilingual Security Platform (Bharat-First)",
      description:
        "UI, alerts, reports, and training content in 11+ Indian languages (Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese), with voice briefings and BHASHINI integration.",
      category: "Accessibility",
      href: null,
    },
    {
      icon: Cloud,
      title: "Hybrid Multi-Cloud Architecture (AWS + Azure)",
      description:
        "On-demand training of Llama on AWS GPU, cheap 24/7 inference on CPU instances, plus serverless GPT-4o on Azure for deep analysis to achieve 98% infrastructure cost savings.",
      category: "Infrastructure",
      href: null,
    },
    {
      icon: Globe,
      title: "Fine-Tuned Models on Indian Data",
      description:
        "Periodic fine-tuning on Indian CERT-In advisories and local threat intelligence so models understand Indian tech stacks and incident patterns.",
      category: "AI-Powered",
      href: null,
    },
    {
      icon: Server,
      title: "Government & Defense-Grade Options",
      description:
        "Design for on-prem/air-gapped deployments, AWS GuardDuty integration, and alignment with Indian critical infrastructure security standards.",
      category: "Compliance",
      href: null,
    },
    {
      icon: Code,
      title: "Universal Multi-Language SBOM Parsing",
      description:
        "Support for Python, JavaScript/TypeScript, Java, Go, Rust, Ruby, C/C++, C#, R, Scala, PHP plus 20+ package managers, containers (Docker/Kubernetes), cloud formats (Lambda/Functions), and AI-specific formats (TensorFlow/PyTorch/ONNX models, MLflow/Kubeflow configs).",
      category: "Intelligence",
      href: null,
    },
    {
      icon: PackageCheck,
      title: "Model Provenance Tracking",
      description:
        "Track and verify the origin, lineage, and authenticity of AI models throughout their lifecycle with cryptographic verification and tamper-proof audit trails.",
      category: "Security",
      href: "/model-provenance",
    },
  ]

  const categories = ["All", "Security", "AI-Powered", "Compliance", "Intelligence", "Integration", "Accessibility"]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">
              Complete AI Security <span className="text-primary">Arsenal</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              18 powerful features designed to protect every layer of your AI/ML infrastructure. From vulnerability
              scanning to compliance reporting, everything you need is here.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const CardContent = (
                <Card
                  key={index}
                  className={`group p-6 border-border/40 bg-card hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/5 h-full ${
                    feature.href ? "cursor-pointer" : ""
                  }`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="mb-2 text-xs font-semibold text-primary uppercase tracking-wider">
                    {feature.category}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold leading-tight">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
                  {feature.href && (
                    <div className="mt-4 flex items-center text-primary text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Learn more →
                    </div>
                  )}
                </Card>
              )

              return feature.href ? (
                <Link key={index} href={feature.href}>
                  {CardContent}
                </Link>
              ) : (
                <div key={index}>{CardContent}</div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">See All Features in Action</h2>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Schedule a personalized demo to see how Nexula can protect your AI infrastructure.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <a href="/contact" className="w-full text-white">
                Schedule Demo
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
