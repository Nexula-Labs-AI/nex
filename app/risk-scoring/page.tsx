export const metadata = {
  title: "Risk Scoring & Analysis - Nexula AI",
  description: "Executive-level security risk reports and intelligent prioritization for AI systems",
}

export default function RiskScoringPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Risk Scoring & Analysis</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              <span className="text-primary">Intelligent Risk</span> Prioritization
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Executive dashboards and actionable insights to focus on what matters most
            </p>
          </section>

          {/* Risk Metrics */}
          <section className="grid md:grid-cols-4 gap-6">
            {[
              { score: "85", label: "Overall Risk Score", status: "High", color: "text-red-500" },
              { score: "23", label: "Critical Issues", status: "Requires Action", color: "text-orange-500" },
              { score: "156", label: "Total Findings", status: "Tracked", color: "text-yellow-500" },
              { score: "92%", label: "Compliance", status: "CERT-In Aligned", color: "text-green-500" },
            ].map((metric, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 hover:shadow-xl transition-all"
              >
                <p className={`text-4xl font-bold mb-2 ${metric.color}`}>{metric.score}</p>
                <p className="font-semibold mb-1">{metric.label}</p>
                <p className="text-xs text-muted-foreground">{metric.status}</p>
              </div>
            ))}
          </section>

          {/* Scoring Factors */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">What Influences Your Risk Score</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { factor: "Vulnerability Severity", weight: "40%", desc: "CVSS scores and exploitability" },
                { factor: "Asset Criticality", weight: "25%", desc: "Business impact of affected systems" },
                { factor: "Exposure", weight: "20%", desc: "Public-facing vs internal systems" },
                { factor: "Patch Availability", weight: "15%", desc: "Whether fixes exist" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{item.factor}</h3>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                      {item.weight}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Report Types */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Executive Reports</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { type: "Executive Summary", desc: "High-level security posture for C-suite" },
                { type: "Technical Deep-Dive", desc: "Detailed findings for security teams" },
                { type: "Compliance Report", desc: "CERT-In and regulatory alignment" },
              ].map((report, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="font-semibold mb-2">{report.type}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{report.desc}</p>
                  <button className="text-sm text-primary hover:underline">Download Sample →</button>
                </div>
              ))}
            </div>
          </section>

          {/* Prioritization */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Smart Prioritization</h2>
            <div className="space-y-4">
              {[
                {
                  priority: "P0",
                  title: "Fix Now",
                  desc: "Exploitable critical vulnerabilities in production",
                  count: 3,
                },
                { priority: "P1", title: "This Week", desc: "High severity with available patches", count: 12 },
                { priority: "P2", title: "This Month", desc: "Medium risk or limited exposure", count: 47 },
                { priority: "P3", title: "Backlog", desc: "Low priority or false positives", count: 94 },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-xl border border-border/40 hover:border-primary/40 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-sm">
                      {item.priority}
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-muted-foreground">{item.count}</div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20">
            <h2 className="text-3xl font-bold">Get Your Security Risk Score</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Understand your AI security posture in minutes</p>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Generate Risk Report
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
