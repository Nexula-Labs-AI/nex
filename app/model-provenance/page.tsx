export const metadata = {
  title: "Model Provenance - Nexula AI",
  description: "Track and verify AI model origins, lineage, and supply chain integrity",
}

export default function ModelProvenancePage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Model Provenance</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Complete <span className="text-primary">Model Lineage</span> Tracking
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Verify authenticity, track modifications, and maintain chain-of-custody for all your AI models
            </p>
          </section>

          {/* What We Track */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Complete Supply Chain Visibility</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "🏷️", label: "Model Source", desc: "Original repository and author" },
                { icon: "📅", label: "Training Data", desc: "Dataset provenance and dates" },
                { icon: "🔧", label: "Modifications", desc: "All fine-tuning and changes" },
                { icon: "✅", label: "Verification", desc: "Cryptographic signatures" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-center rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Provenance Chain */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Model Lifecycle Tracking</h2>
            <div className="relative space-y-6">
              {[
                { stage: "Source", desc: "Downloaded from HuggingFace", time: "2024-01-15" },
                { stage: "Fine-tuning", desc: "Trained on internal dataset", time: "2024-01-20" },
                { stage: "Quantization", desc: "Optimized for deployment", time: "2024-01-22" },
                { stage: "Validation", desc: "Security scan completed", time: "2024-01-23" },
                { stage: "Deployment", desc: "Production release", time: "2024-01-25" },
              ].map((event, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border-2 border-primary font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 rounded-xl border border-border/40 bg-card p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{event.stage}</h4>
                        <p className="text-sm text-muted-foreground">{event.desc}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{event.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Benefits */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Why Model Provenance Matters</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Compliance", desc: "Meet regulatory requirements for AI governance" },
                { title: "Trust", desc: "Verify models haven't been tampered with" },
                { title: "Audit Trail", desc: "Complete history for incident response" },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Track Your Model Lineage</h2>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Start Tracking
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
