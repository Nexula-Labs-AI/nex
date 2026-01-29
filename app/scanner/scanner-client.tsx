"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Shield,
  Target,
  AlertTriangle,
  CheckCircle2,
  Activity,
  Code,
  Database,
  Brain,
  Lock,
  Search,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Container,
  FileCode,
  Key,
  Scale,
  Fingerprint,
  Bug,
  Flame,
  MessageSquare,
  Eye,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { SiTensorflow, SiPytorch, SiScikitlearn, SiHuggingface, SiDocker, SiKubernetes } from "react-icons/si"

export default function ScannerClientPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* 14 Scanners Overview */}
      <ScannersOverview />

      {/* Interactive Demo Section */}
      <InteractiveScanDemo />

      {/* What We Scan Section */}
      <WhatWeScan />

      {/* How It Works */}
      <HowItWorks />

      {/* Detection Capabilities */}
      <DetectionCapabilities />

      {/* Real-World Impact */}
      <RealWorldImpact />

      {/* Technical Specifications */}
      <TechnicalSpecs />

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}

function HeroSection() {
  const [currentStat, setCurrentStat] = useState(0)
  const stats = [
    { value: "324,749+", label: "Vulnerabilities Tracked" },
    { value: "14", label: "Security Scanners" },
    { value: "98%", label: "Detection Accuracy" },
    { value: "<5min", label: "Average Scan Time" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Animated pulse effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              <Sparkles className="h-4 w-4" />
              14 Security Scanners in One Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent text-balance">
              AI/ML Vulnerability Scanner
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8 text-balance">
              Complete security scanning for your entire AI/ML stack. Dependencies, containers, secrets, licenses,
              model poisoning, adversarial attacks—all in one unified platform powered by Nexula-AIBOM-8B.
            </p>

            {/* Rotating Stats */}
            <div className="h-20 flex items-center justify-center mb-8">
              <div className="transition-all duration-500" key={currentStat}>
                <div className="text-5xl font-bold text-primary mb-2">{stats[currentStat].value}</div>
                <div className="text-sm text-muted-foreground">{stats[currentStat].label}</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Free Scan
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ScannersOverview() {
  const scanners = [
    {
      icon: Bug,
      title: "Dependency Scanner",
      description: "Scan Python, Node.js, Java, Go packages for known CVEs",
      color: "text-red-500",
    },
    {
      icon: Container,
      title: "Container Scanner",
      description: "Docker images, Kubernetes manifests, registry security",
      color: "text-blue-500",
    },
    {
      icon: Key,
      title: "Secret Scanner",
      description: "API keys, tokens, credentials in code and configs",
      color: "text-yellow-500",
    },
    {
      icon: Scale,
      title: "License Scanner",
      description: "OSS license compliance and policy violations",
      color: "text-green-500",
    },
    {
      icon: Flame,
      title: "Model Poisoning Scanner",
      description: "Detect backdoors in pre-trained model weights",
      color: "text-orange-500",
    },
    {
      icon: Target,
      title: "Adversarial Scanner",
      description: "Test model robustness against adversarial inputs",
      color: "text-purple-500",
    },
    {
      icon: MessageSquare,
      title: "LLM Security Scanner",
      description: "Prompt injection, jailbreaks, data leakage risks",
      color: "text-pink-500",
    },
    {
      icon: FileCode,
      title: "AIBOM Generator",
      description: "Complete AI Bill of Materials for supply chain",
      color: "text-cyan-500",
    },
    {
      icon: Fingerprint,
      title: "Model Fingerprinting",
      description: "Cryptographic signatures for integrity verification",
      color: "text-indigo-500",
    },
    {
      icon: Database,
      title: "Data Pipeline Scanner",
      description: "Training data integrity and poisoning detection",
      color: "text-teal-500",
    },
    {
      icon: Shield,
      title: "Configuration Scanner",
      description: "Misconfigurations in ML frameworks and infra",
      color: "text-amber-500",
    },
    {
      icon: Eye,
      title: "Runtime Monitor",
      description: "Continuous monitoring for drift and anomalies",
      color: "text-rose-500",
    },
    {
      icon: Code,
      title: "Static Code Analyzer",
      description: "Security vulnerabilities in ML application code",
      color: "text-lime-500",
    },
    {
      icon: Activity,
      title: "API Security Scanner",
      description: "ML API endpoints, authentication, rate limiting",
      color: "text-violet-500",
    },
  ]

  return (
    <section className="py-20 bg-card/30 border-y border-border/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">14</span> Security Scanners
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The most comprehensive AI/ML security scanning suite. Every scanner purpose-built for AI supply chain protection.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {scanners.map((scanner, index) => (
            <Card
              key={index}
              className="p-4 border-border/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <scanner.icon className={`h-5 w-5 ${scanner.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-1 truncate">{scanner.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{scanner.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">All scanners powered by</p>
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
            <Brain className="h-5 w-5 text-primary" />
            <span className="font-semibold text-primary">Nexula-AIBOM-8B AI Engine</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function InteractiveScanDemo() {
  const [scanProgress, setScanProgress] = useState(0)
  const [isScanning, setIsScanning] = useState(false)
  const [foundIssues, setFoundIssues] = useState(0)
  const [currentPhase, setCurrentPhase] = useState("")
  const [scanResults, setScanResults] = useState<any>(null)

  const phases = [
    "Generating AIBOM...",
    "Scanning dependencies...",
    "Analyzing containers...",
    "Detecting secrets...",
    "Checking licenses...",
    "Model integrity scan...",
    "LLM security analysis...",
    "Compiling risk report...",
  ]

  const startScan = () => {
    setIsScanning(true)
    setScanProgress(0)
    setFoundIssues(0)
    setCurrentPhase(phases[0])
    setScanResults(null)

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        const next = prev + 1.5
        if (next >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          setCurrentPhase("Scan complete!")
          setScanResults({
            critical: 2,
            high: 5,
            medium: 12,
            low: 8,
            total: 27,
          })
          return 100
        }

        // Update phase
        const phaseIndex = Math.floor((next / 100) * phases.length)
        setCurrentPhase(phases[Math.min(phaseIndex, phases.length - 1)])

        // Randomly add found issues
        if (Math.random() > 0.7) {
          setFoundIssues((prevIssues) => prevIssues + 1)
        }

        return next
      })
    }, 80)
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              See It In <span className="text-primary">Action</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Watch all 14 scanners work together to secure your AI stack
            </p>
          </div>

          <Card className="p-8 border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
            {/* Terminal-style interface */}
            <div className="bg-black/50 rounded-lg p-6 mb-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-muted-foreground">nexula-scanner v2.0 | 14 scanners active</span>
              </div>

              <div className="space-y-2 text-green-400">
                <div>$ nexula scan --full-suite ./my-ai-project</div>
                {isScanning && (
                  <>
                    <div className="text-muted-foreground flex items-center gap-2">
                      <Zap className="h-3 w-3 animate-pulse" />
                      {currentPhase}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${scanProgress}%` }}
                        />
                      </div>
                      <span className="text-primary font-bold w-12">{Math.round(scanProgress)}%</span>
                    </div>
                    {foundIssues > 0 && (
                      <div className="text-yellow-400">
                        Found {foundIssues} potential {foundIssues === 1 ? "issue" : "issues"}...
                      </div>
                    )}
                  </>
                )}
                {!isScanning && scanProgress === 0 && <div className="text-muted-foreground">Ready to scan...</div>}
                {!isScanning && scanProgress === 100 && scanResults && (
                  <div className="space-y-2">
                    <div className="text-green-400 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" /> Scan complete! 14 scanners finished.
                    </div>
                    <div className="text-white mt-4">Security Report:</div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-red-400">Critical: {scanResults.critical}</div>
                      <div className="text-orange-400">High: {scanResults.high}</div>
                      <div className="text-yellow-400">Medium: {scanResults.medium}</div>
                      <div className="text-blue-400">Low: {scanResults.low}</div>
                    </div>
                    <div className="text-muted-foreground mt-2">
                      Total: {scanResults.total} issues across dependencies, containers, secrets, models
                    </div>
                    <div className="text-primary mt-2">Run `nexula report --export pdf` for full report</div>
                  </div>
                )}
              </div>
            </div>

            <Button
              onClick={startScan}
              disabled={isScanning}
              className="w-full bg-primary hover:bg-primary/90"
              size="lg"
            >
              {isScanning ? "Scanning with 14 scanners..." : scanProgress === 100 ? "Run Again" : "Start Demo Scan"}
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}

function WhatWeScan() {
  const categories = [
    {
      title: "AI/ML Frameworks",
      icon: Brain,
      items: [
        { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
        { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
        { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
        { name: "Hugging Face", icon: SiHuggingface, color: "#FFD21E" },
        { name: "JAX / Flax", icon: Code, color: "#00C853" },
        { name: "XGBoost / LightGBM", icon: Code, color: "#00897B" },
        { name: "ONNX / MLflow", icon: Activity, color: "#0194E2" },
        { name: "LangChain / LlamaIndex", icon: Brain, color: "#9C27B0" },
      ],
    },
    {
      title: "Infrastructure & Containers",
      icon: Container,
      items: [
        { name: "Docker Images", icon: SiDocker, color: "#2496ED" },
        { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
        { name: "Helm Charts", description: "Chart security analysis" },
        { name: "Terraform", description: "IaC security scanning" },
        { name: "AWS SageMaker", description: "Cloud ML services" },
        { name: "Azure ML", description: "Cloud ML services" },
      ],
    },
    {
      title: "Model Security",
      icon: Target,
      items: [
        { name: "Model Weights", description: "Pre-trained model integrity" },
        { name: "Model Configs", description: "Hyperparameters & settings" },
        { name: "Training Data", description: "Dataset poisoning detection" },
        { name: "Inference APIs", description: "ML endpoint security" },
        { name: "Vector DBs", description: "Embedding storage security" },
        { name: "RAG Pipelines", description: "Retrieval system security" },
      ],
    },
    {
      title: "Security & Compliance",
      icon: Shield,
      items: [
        { name: "324,749+ CVEs", description: "Known vulnerabilities" },
        { name: "Secret Detection", description: "200+ secret types" },
        { name: "License Compliance", description: "1000+ OSS licenses" },
        { name: "CERT-In / SOC 2", description: "Compliance automation" },
        { name: "Model Provenance", description: "Supply chain tracking" },
        { name: "Adversarial Testing", description: "Robustness validation" },
      ],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Complete <span className="text-primary">Coverage</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every layer of your AI/ML stack scanned for security vulnerabilities
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ category }: { category: any }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="p-6 border-border/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center transition-transform ${isHovered ? "scale-110 rotate-6" : ""}`}
        >
          <category.icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-2xl font-bold">{category.title}</h3>
      </div>

      <div className="space-y-3">
        {category.items.map((item: any, idx: number) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors"
          >
            {item.icon && typeof item.icon === "function" ? (
              <item.icon className="h-5 w-5 mt-0.5 shrink-0" style={{ color: item.color }} />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            )}
            <div className="flex-1">
              <div className="font-semibold">{item.name}</div>
              {item.description && <div className="text-sm text-muted-foreground">{item.description}</div>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect & Generate AIBOM",
      description:
        "One-click integration with GitHub, GitLab, AWS. Nexula-AIBOM-8B auto-generates complete AI Bill of Materials—models, datasets, frameworks, dependencies.",
      icon: FileCode,
      details: [
        "19+ integrations",
        "Auto-discovery",
        "AIBOM standard",
      ],
    },
    {
      number: "02",
      title: "14-Scanner Deep Analysis",
      description:
        "All 14 scanners run in parallel—dependencies, containers, secrets, licenses, model integrity, adversarial testing, LLM security—for comprehensive coverage.",
      icon: Shield,
      details: ["Parallel scanning", "324,749+ CVEs", "Real-time detection"],
    },
    {
      number: "03",
      title: "AI-Powered Risk Assessment",
      description:
        "Nexula-AIBOM-8B analyzes findings, eliminates false positives, and prioritizes by exploitability and business impact with intelligent context.",
      icon: Brain,
      details: ["Smart prioritization", "<1% false positives", "Context-aware"],
    },
    {
      number: "04",
      title: "Remediation & Monitoring",
      description:
        "Get actionable fix recommendations, automated compliance reports, and continuous monitoring for new vulnerabilities and model drift.",
      icon: TrendingUp,
      details: ["Fix suggestions", "18 frameworks", "Real-time alerts"],
    },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From zero to fully secured AI infrastructure in under 5 minutes
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StepCard({ step, index }: { step: any; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row gap-6 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex-shrink-0">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 flex items-center justify-center font-bold text-2xl text-primary">
          {step.number}
        </div>
      </div>

      <Card className="flex-1 p-6 border-border/40 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-colors">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <step.icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">{step.description}</p>
            <div className="flex flex-wrap gap-2">
              {step.details.map((detail: string, idx: number) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm border border-primary/20"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {detail}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

function DetectionCapabilities() {
  const capabilities = [
    {
      title: "Vulnerability Detection",
      description: "324,749+ CVEs tracked across all AI/ML frameworks and dependencies",
      metrics: [
        { label: "CVEs Tracked", value: "324,749+" },
        { label: "Detection Rate", value: "99.2%" },
      ],
      icon: AlertTriangle,
      color: "text-red-500",
    },
    {
      title: "Secret Scanning",
      description: "Detect API keys, tokens, credentials across 200+ secret types",
      metrics: [
        { label: "Secret Types", value: "200+" },
        { label: "Accuracy", value: "97%" },
      ],
      icon: Key,
      color: "text-yellow-500",
    },
    {
      title: "Container Security",
      description: "Deep scanning of Docker images, K8s manifests, and registries",
      metrics: [
        { label: "Image Layers", value: "All" },
        { label: "False Positives", value: "<1%" },
      ],
      icon: Container,
      color: "text-blue-500",
    },
    {
      title: "Model Security",
      description: "Detect poisoning, backdoors, and integrity issues in ML models",
      metrics: [
        { label: "Model Formats", value: "12+" },
        { label: "Backdoor Detection", value: "98%" },
      ],
      icon: Fingerprint,
      color: "text-purple-500",
    },
    {
      title: "LLM Security",
      description: "Prompt injection, jailbreaks, and data leakage vulnerability testing",
      metrics: [
        { label: "Attack Types", value: "50+" },
        { label: "Coverage", value: "All LLMs" },
      ],
      icon: MessageSquare,
      color: "text-pink-500",
    },
    {
      title: "License Compliance",
      description: "Check 1000+ OSS licenses for policy violations and compliance",
      metrics: [
        { label: "Licenses Known", value: "1,000+" },
        { label: "Coverage", value: "100%" },
      ],
      icon: Scale,
      color: "text-green-500",
    },
  ]

  return (
    <section className="py-20 border-y border-border/40 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Detection <span className="text-primary">Capabilities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-leading detection powered by Nexula-AIBOM-8B
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {capabilities.map((capability, index) => (
            <Card
              key={index}
              className="p-6 border-border/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <capability.icon className={`h-6 w-6 ${capability.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">{capability.title}</h3>
                  <p className="text-sm text-muted-foreground">{capability.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {capability.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-secondary/30 group-hover:bg-secondary/50 transition-colors"
                  >
                    <div className="text-xl font-bold text-foreground mb-1">{metric.value}</div>
                    <div className="text-xs text-muted-foreground">{metric.label}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function RealWorldImpact() {
  const cases = [
    {
      title: "Supply Chain Attack Prevention",
      description: "Detected malicious package in PyPI before widespread adoption",
      impact: "Saved 1000+ organizations from potential breach",
      stat: "100%",
      label: "Attack Prevention",
    },
    {
      title: "Model Poisoning Detection",
      description: "Identified backdoor in popular open-source ML model weights",
      impact: "Prevented data exfiltration across enterprise deployments",
      stat: "Real-time",
      label: "Detection Speed",
    },
    {
      title: "Compliance Automation",
      description: "Automated CERT-In compliance reporting for Indian enterprises",
      impact: "70% faster compliance reporting with 18 frameworks",
      stat: "18",
      label: "Frameworks Supported",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 via-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Real-World <span className="text-primary">Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how organizations are preventing security breaches with our 14-scanner suite
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cases.map((caseStudy, index) => (
            <Card
              key={index}
              className="p-6 border-border/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="text-4xl font-bold text-primary mb-2">{caseStudy.stat}</div>
                <p className="text-sm text-muted-foreground mb-4">{caseStudy.label}</p>

                <h3 className="text-lg font-bold mb-2">{caseStudy.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{caseStudy.description}</p>

                <div className="pt-4 border-t border-border/30">
                  <p className="text-sm font-semibold text-foreground">{caseStudy.impact}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function TechnicalSpecs() {
  const specs = [
    { label: "Security Scanners", value: "14" },
    { label: "CVE Database", value: "324,749+" },
    { label: "Scan Speed", value: "1GB/min" },
    { label: "Accuracy Rate", value: "98%+" },
    { label: "False Positive Rate", value: "<1%" },
    { label: "Compliance Frameworks", value: "18" },
    { label: "Integrations", value: "19+" },
    { label: "Secret Types", value: "200+" },
    { label: "License Database", value: "1,000+" },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-primary">Specifications</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Enterprise-grade performance metrics</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {specs.map((spec, index) => (
            <Card
              key={index}
              className="p-6 text-center border-border/40 hover:border-primary/50 transition-all hover:shadow-lg group"
            >
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-3 group-hover:text-primary transition-colors">
                {spec.label}
              </p>
              <p className="text-4xl font-bold text-foreground">{spec.value}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Secure Your AI Stack with 14 Scanners</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Complete AI/ML security in one platform. Dependencies, containers, secrets, models—all protected.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="text-lg px-8 bg-primary hover:bg-primary/90">
              <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                Start Free Scan
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              <Link href="/contact">Schedule Demo</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            No credit card required • Free tier available • Enterprise ready
          </p>
        </div>
      </div>
    </section>
  )
}
