export function TrustBadges() {
  const badges = ["AWS", "Azure", "TensorFlow", "PyTorch", "Kubernetes", "Docker", "CERT-In", "MLflow"]

  return (
    <section className="border-y border-border/40 bg-card/50 py-12">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-muted-foreground mb-8">INTEGRATES WITH YOUR ENTIRE AI/ML STACK</p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {badges.map((badge) => (
            <div
              key={badge}
              className="text-lg font-semibold text-muted-foreground/60 hover:text-foreground transition-colors"
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
