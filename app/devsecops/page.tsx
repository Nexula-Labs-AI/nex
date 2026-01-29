export const metadata = {
  title: "DevSecOps Integration - Nexula AI",
  description: "Seamless security integration into your CI/CD pipelines and development workflow",
}

export default function DevSecOpsPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">DevSecOps Integration</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Security in Your <span className="text-primary">CI/CD Pipeline</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Automated security scanning at every stage of your development lifecycle
            </p>
          </section>

          {/* Platform Integrations */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Supported Platforms</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "GitHub Actions", icon: "🐙" },
                { name: "GitLab CI", icon: "🦊" },
                { name: "Jenkins", icon: "👷" },
                { name: "CircleCI", icon: "⭕" },
                { name: "Azure DevOps", icon: "☁️" },
                { name: "Bitbucket Pipelines", icon: "🪣" },
                { name: "Travis CI", icon: "🚀" },
                { name: "Custom Webhooks", icon: "🔗" },
              ].map((platform, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 text-center hover:border-primary/40 hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-3">{platform.icon}</div>
                  <p className="font-semibold">{platform.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pipeline Stages */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Security at Every Stage</h2>
            <div className="space-y-6">
              {[
                { stage: "Code Commit", check: "Dependency vulnerability scan", when: "Pre-commit hooks" },
                { stage: "Build", check: "Container image analysis", when: "Docker build completion" },
                { stage: "Test", check: "Model security validation", when: "Integration tests" },
                { stage: "Deploy", check: "Production readiness check", when: "Pre-deployment gate" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border-2 border-primary font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1 rounded-xl border border-border/40 bg-card p-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Stage</p>
                        <p className="font-semibold">{item.stage}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Security Check</p>
                        <p className="font-semibold">{item.check}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Trigger</p>
                        <p className="font-semibold">{item.when}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Policy Enforcement */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Automated Policy Enforcement</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { policy: "Block on Critical", desc: "Fail builds with critical vulnerabilities" },
                { policy: "License Compliance", desc: "Enforce approved open-source licenses" },
                { policy: "Container Standards", desc: "Require minimal base images" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="font-semibold mb-2">{item.policy}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Integrate Security into Your Pipeline</h2>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              View Integration Docs
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
