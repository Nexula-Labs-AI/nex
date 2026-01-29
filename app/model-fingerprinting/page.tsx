import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Model Fingerprinting - Nexula AI",
  description: "Cryptographic signatures for ML models. Detect tampering, verify integrity, and track model lineage across deployments.",
}

export default function ModelFingerprintingPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Model Fingerprinting</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Unique <span className="text-primary">Cryptographic Signatures</span> for ML Models
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Verify model integrity, detect tampering, and maintain trust across your entire ML pipeline
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Fingerprinting
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Request Demo</Link>
              </Button>
            </div>
          </section>

          {/* How It Works */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">How Model Fingerprinting Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Upload Model", desc: "Connect your model registry or upload directly" },
                { step: "02", title: "Generate Hash", desc: "SHA-256 fingerprint of weights and architecture" },
                { step: "03", title: "Sign & Store", desc: "Cryptographic signature stored immutably" },
                { step: "04", title: "Verify Anywhere", desc: "Validate integrity at any deployment point" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {item.step}
                  </div>
                  <div className="pt-4">
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* What We Fingerprint */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Complete Model Identity</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🧠", title: "Model Weights", desc: "Hash of all trainable parameters and biases" },
                { icon: "🏗️", title: "Architecture", desc: "Layer configurations, connections, and structure" },
                { icon: "📊", title: "Training Config", desc: "Hyperparameters, optimizer settings, epochs" },
                { icon: "📦", title: "Dependencies", desc: "Framework versions, library requirements" },
                { icon: "📝", title: "Metadata", desc: "Author, timestamp, version, description" },
                { icon: "🔗", title: "Lineage", desc: "Parent models, fine-tuning history, dataset refs" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Use Cases */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Protect Against Model Threats</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  threat: "Model Tampering",
                  desc: "Detect unauthorized modifications to weights or architecture",
                  protection: "Instant verification against stored fingerprint",
                },
                {
                  threat: "Supply Chain Attacks",
                  desc: "Malicious models injected into your pipeline",
                  protection: "Verify authenticity at every deployment stage",
                },
                {
                  threat: "Model Swapping",
                  desc: "Production model replaced with compromised version",
                  protection: "Continuous integrity monitoring in production",
                },
                {
                  threat: "Backdoor Injection",
                  desc: "Hidden triggers added during fine-tuning",
                  protection: "Track all modifications with immutable audit trail",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive shrink-0">
                      ⚠️
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.threat}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{item.desc}</p>
                      <p className="text-sm text-primary">✓ {item.protection}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Supported Formats */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Supported Model Formats</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "PyTorch (.pt, .pth)",
                "TensorFlow (SavedModel)",
                "ONNX (.onnx)",
                "Keras (.h5, .keras)",
                "Hugging Face",
                "JAX/Flax",
                "scikit-learn (.pkl)",
                "XGBoost",
                "LightGBM",
                "GGUF/GGML",
                "SafeTensors",
                "MLflow",
              ].map((format, index) => (
                <div
                  key={index}
                  className="px-4 py-2 rounded-lg bg-secondary border border-border text-sm font-medium hover:border-primary/50 transition-colors"
                >
                  {format}
                </div>
              ))}
            </div>
          </section>

          {/* Integration */}
          <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Integrate with Your Pipeline</h2>
                <p className="text-muted-foreground">
                  Model fingerprinting integrates seamlessly with your existing ML workflow.
                  Generate fingerprints during training, verify during deployment.
                </p>
                <ul className="space-y-2">
                  {[
                    "GitHub Actions & GitLab CI integration",
                    "MLflow & Kubeflow plugins",
                    "REST API for custom workflows",
                    "CLI tool for local development",
                    "SDK for Python, JavaScript, Go",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-card border border-border p-4 font-mono text-sm">
                <div className="text-muted-foreground mb-2"># Generate fingerprint</div>
                <div className="text-primary">nexula fingerprint model.pt</div>
                <div className="text-muted-foreground mt-4 mb-2"># Verify in production</div>
                <div className="text-primary">nexula verify --model model.pt \</div>
                <div className="text-primary pl-4">--fingerprint abc123...</div>
                <div className="text-green-500 mt-2">✓ Model integrity verified</div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Start Protecting Your Models Today</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Generate your first model fingerprint in under 2 minutes. Free for up to 10 models.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Talk to Sales</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
