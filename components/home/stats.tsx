export function Stats() {
  const stats = [
    { value: "324,749+", label: "AI/ML Vulnerabilities Tracked" },
    { value: "14", label: "Security Scanners" },
    { value: "18", label: "Compliance Frameworks" },
    { value: "19+", label: "Platform Integrations" },
  ]

  return (
    <section className="border-y border-border/40 bg-card/30 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
