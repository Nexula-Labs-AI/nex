export const metadata = {
  title: "Model Poisoning Detection - Nexula AI",
  description: "Detect tampering and backdoors in pre-trained AI models before deployment",
}

export default function ModelPoisoningPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Model Poisoning Detection</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Detect <span className="text-primary">Tampered Models</span> Before Deployment
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Advanced detection of backdoors, data poisoning, and malicious modifications in pre-trained AI models
            </p>
          </section>

          {/* Threat Types */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Types of Model Poisoning We Detect</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Backdoor Attacks",
                  description: "Hidden triggers that cause models to behave maliciously on specific inputs",
                  severity: "Critical",
                },
                {
                  title: "Data Poisoning",
                  description: "Maliciously corrupted training data that degrades model performance",
                  severity: "High",
                },
                {
                  title: "Weight Tampering",
                  description: "Direct modifications to model weights to alter behavior",
                  severity: "Critical",
                },
                {
                  title: "Architecture Injection",
                  description: "Hidden layers or neurons added to compromise model integrity",
                  severity: "High",
                },
              ].map((threat, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-red-500/40 hover:shadow-xl transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold">{threat.title}</h3>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-500/10 text-red-500">
                      {threat.severity}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{threat.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Detection Methods */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Our Detection Approach</h2>
            <div className="space-y-6">
              {[
                { method: "Statistical Analysis", desc: "Anomaly detection in weight distributions" },
                { method: "Behavioral Testing", desc: "Automated testing with adversarial inputs" },
                { method: "Provenance Verification", desc: "Chain-of-custody tracking from source" },
                { method: "Signature Scanning", desc: "Known backdoor pattern recognition" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border/40 hover:border-primary/40 transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.method}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20">
            <h2 className="text-3xl font-bold">Protect Your AI Pipeline</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't deploy compromised models. Verify integrity before production.
            </p>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Start Scanning Models
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
