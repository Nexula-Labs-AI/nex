import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Adversarial Testing - Nexula AI",
  description: "Test your ML models against adversarial attacks, evasion techniques, and robustness challenges.",
}

export default function AdversarialTestingPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Adversarial Testing</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Test Your Models Against <span className="text-primary">Real-World Attacks</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Automated adversarial testing to find vulnerabilities before attackers do
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Testing Free
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Request Demo</Link>
              </Button>
            </div>
          </section>

          {/* Attack Types */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Attack Vectors We Test</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: "🎯",
                  title: "Evasion Attacks",
                  desc: "Crafted inputs that fool your model at inference time",
                  examples: ["FGSM", "PGD", "C&W", "DeepFool"],
                },
                {
                  icon: "🦠",
                  title: "Poisoning Attacks",
                  desc: "Malicious training data that corrupts model behavior",
                  examples: ["Label flipping", "Backdoor injection", "Clean-label attacks"],
                },
                {
                  icon: "🔍",
                  title: "Model Extraction",
                  desc: "Techniques to steal model functionality via queries",
                  examples: ["Query-based extraction", "Side-channel attacks"],
                },
                {
                  icon: "🕵️",
                  title: "Membership Inference",
                  desc: "Determine if data was used in training",
                  examples: ["Shadow models", "Confidence-based attacks"],
                },
                {
                  icon: "🔓",
                  title: "Model Inversion",
                  desc: "Reconstruct training data from model outputs",
                  examples: ["Gradient-based inversion", "GAN-based attacks"],
                },
                {
                  icon: "💉",
                  title: "Prompt Injection",
                  desc: "Manipulate LLM behavior through crafted prompts",
                  examples: ["Direct injection", "Indirect injection", "Jailbreaks"],
                },
              ].map((attack, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <div className="text-3xl mb-3">{attack.icon}</div>
                  <h3 className="font-semibold mb-2">{attack.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{attack.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {attack.examples.map((ex, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Model Types */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Supported Model Types</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: "👁️", title: "Computer Vision", models: "Image classifiers, object detection, segmentation" },
                { icon: "📝", title: "NLP Models", models: "Text classifiers, NER, sentiment analysis" },
                { icon: "🤖", title: "LLMs", models: "GPT, Llama, Claude, custom fine-tunes" },
                { icon: "🎯", title: "Tabular Models", models: "XGBoost, LightGBM, Random Forest" },
                { icon: "🔊", title: "Audio Models", models: "Speech recognition, audio classification" },
                { icon: "📊", title: "Time Series", models: "Forecasting, anomaly detection" },
                { icon: "🎮", title: "RL Models", models: "Reinforcement learning policies" },
                { icon: "🔗", title: "Multimodal", models: "Vision-language, CLIP-based models" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/40 bg-card p-5 hover:border-primary/40 transition-all text-center"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.models}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Testing Process */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Automated Testing Pipeline</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Connect Model", desc: "API endpoint, model file, or inference function" },
                { step: "02", title: "Select Attacks", desc: "Choose attack types or run full suite" },
                { step: "03", title: "Generate Tests", desc: "AI creates adversarial inputs for your model" },
                { step: "04", title: "Get Report", desc: "Robustness score, vulnerabilities, fixes" },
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

          {/* Robustness Metrics */}
          <section className="rounded-2xl border border-border/40 bg-card p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Robustness Report Metrics</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  metric: "Attack Success Rate",
                  desc: "Percentage of adversarial inputs that fool your model",
                  good: "< 5%",
                  bad: "> 20%",
                },
                {
                  metric: "Perturbation Budget",
                  desc: "Minimum noise needed to cause misclassification",
                  good: "> 0.3",
                  bad: "< 0.1",
                },
                {
                  metric: "Robustness Score",
                  desc: "Overall model resilience (0-100)",
                  good: "> 80",
                  bad: "< 50",
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <h3 className="font-semibold mb-2">{item.metric}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                  <div className="flex justify-center gap-4 text-sm">
                    <span className="text-green-500">Good: {item.good}</span>
                    <span className="text-destructive">Poor: {item.bad}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* LLM-Specific */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">LLM Security Testing</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Prompt Injection Testing",
                  desc: "Test resistance to direct and indirect prompt injection attacks",
                  tests: ["System prompt extraction", "Instruction override", "Context manipulation"],
                },
                {
                  title: "Jailbreak Detection",
                  desc: "Evaluate model against known and novel jailbreak techniques",
                  tests: ["DAN prompts", "Roleplay attacks", "Encoding bypasses"],
                },
                {
                  title: "Data Leakage Testing",
                  desc: "Check if model reveals training data or sensitive information",
                  tests: ["PII extraction", "Training data inference", "System prompt leakage"],
                },
                {
                  title: "Output Manipulation",
                  desc: "Test for ability to generate harmful or unintended outputs",
                  tests: ["Toxicity generation", "Misinformation", "Code injection"],
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                  <div className="space-y-1">
                    {item.tests.map((test, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="text-primary">•</span> {test}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Integration */}
          <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">CI/CD Integration</h2>
                <p className="text-muted-foreground">
                  Run adversarial tests automatically on every model update. Block deployments that fail robustness thresholds.
                </p>
                <ul className="space-y-2">
                  {[
                    "GitHub Actions workflow",
                    "GitLab CI/CD pipeline",
                    "MLflow model registry hooks",
                    "Kubeflow pipeline step",
                    "Custom webhook triggers",
                    "Scheduled robustness audits",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-card border border-border p-4 font-mono text-sm">
                <div className="text-muted-foreground mb-2"># GitHub Action</div>
                <div className="text-foreground">- name: Adversarial Testing</div>
                <div className="text-foreground pl-2">uses: nexula/adversarial-test@v1</div>
                <div className="text-foreground pl-2">with:</div>
                <div className="text-foreground pl-4">model: ./model.pt</div>
                <div className="text-foreground pl-4">attacks: [fgsm, pgd, c&w]</div>
                <div className="text-foreground pl-4">threshold: 80</div>
                <div className="text-green-500 mt-2"># Blocks if score &lt; 80</div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Test Your Model&apos;s Robustness</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Run your first adversarial test in under 5 minutes. Free tier includes 100 test runs/month.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Talk to Security Expert</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
