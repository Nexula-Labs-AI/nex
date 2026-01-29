export default function SBOMAIBOMPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-background to-muted/20 px-6 py-20 lg:py-32">
        <div className="container mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Complete Supply Chain Transparency
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-6xl">
              SBOM & AIBOM Generation
            </h1>
            <p className="mb-10 text-pretty text-lg text-muted-foreground lg:text-xl">
              Comprehensive bill of materials for traditional software dependencies and AI model components. Track,
              verify, and secure every layer of your technology stack.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://cloud.nexula.one"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                Generate Your BOM
              </a>
              <a
                href="https://docs.nexula.one"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-background px-6 py-3 font-semibold text-foreground transition-all hover:bg-accent"
              >
                View Documentation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SBOM vs AIBOM Comparison */}
      <section className="border-b border-border px-6 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">Understanding SBOM & AIBOM</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Two complementary approaches to supply chain transparency
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* SBOM Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-lg transition-all hover:border-primary/50 hover:shadow-xl">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">SBOM</h3>
              <p className="mb-4 text-sm text-muted-foreground">Software Bill of Materials</p>
              <p className="mb-6 text-muted-foreground">
                A comprehensive inventory of all software components, libraries, and dependencies used in your
                application. Essential for vulnerability tracking and compliance.
              </p>
              <ul className="space-y-3">
                {[
                  "Open source libraries",
                  "Package dependencies",
                  "Third-party SDKs",
                  "Runtime environments",
                  "License information",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AIBOM Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-lg transition-all hover:border-primary/50 hover:shadow-xl">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">AIBOM</h3>
              <p className="mb-4 text-sm text-muted-foreground">AI Bill of Materials</p>
              <p className="mb-6 text-muted-foreground">
                A specialized inventory for AI/ML systems capturing model components, training data, frameworks, and
                algorithms. Critical for AI supply chain security.
              </p>
              <ul className="space-y-3">
                {[
                  "Pre-trained models",
                  "Training datasets",
                  "ML frameworks (TensorFlow, PyTorch)",
                  "Model architectures",
                  "Fine-tuning data",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Generation Process */}
      <section className="border-b border-border bg-muted/30 px-6 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">How Nexula Generates BOMs</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Automated analysis across your entire technology stack
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Code Analysis",
                desc: "Scan source code, configs, and manifests",
                icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
              },
              {
                step: "02",
                title: "Dependency Resolution",
                desc: "Map all direct and transitive dependencies",
                icon: "M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5z",
              },
              {
                step: "03",
                title: "AI Component Detection",
                desc: "Identify models, datasets, and frameworks",
                icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
              },
              {
                step: "04",
                title: "BOM Export",
                desc: "Generate SPDX, CycloneDX, or custom formats",
                icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10",
              },
            ].map((item, i) => (
              <div key={i} className="group relative">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all group-hover:scale-110">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <div className="mb-2 text-sm font-bold text-primary">{item.step}</div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Formats */}
      <section className="border-b border-border px-6 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">Industry-Standard Formats</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Export BOMs in multiple formats for seamless integration
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "SPDX", desc: "Software Package Data Exchange standard", color: "blue" },
              { name: "CycloneDX", desc: "OWASP-maintained BOM specification", color: "green" },
              { name: "SWID Tags", desc: "ISO/IEC 19770-2 standard", color: "purple" },
              { name: "JSON", desc: "Custom JSON schema for APIs", color: "yellow" },
              { name: "XML", desc: "Structured XML format", color: "orange" },
              { name: "CSV", desc: "Spreadsheet-compatible export", color: "red" },
            ].map((format, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground">{format.name}</h3>
                <p className="text-sm text-muted-foreground">{format.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-b border-border bg-muted/30 px-6 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">Why Generate BOMs?</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Vulnerability Management",
                desc: "Quickly identify which components are affected by newly discovered vulnerabilities",
                icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
              },
              {
                title: "License Compliance",
                desc: "Ensure all components meet licensing requirements and avoid legal risks",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Supply Chain Security",
                desc: "Track provenance and detect malicious or compromised dependencies",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
              {
                title: "Regulatory Compliance",
                desc: "Meet CERT-In, GDPR, and other regulatory requirements for transparency",
                icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
              },
              {
                title: "AI Model Tracking",
                desc: "Document AI models, versions, and training data for reproducibility",
                icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
              },
              {
                title: "Incident Response",
                desc: "Rapidly assess impact scope when security incidents occur",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
              },
            ].map((useCase, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={useCase.icon} />
                  </svg>
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{useCase.title}</h3>
                <p className="text-sm text-muted-foreground">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden px-6 py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
        <div className="container relative mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl">Start Generating BOMs Today</h2>
          <p className="mb-10 text-lg text-muted-foreground">
            Get complete visibility into your software and AI supply chains
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://cloud.nexula.one"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
            >
              Try for Free
            </a>
            <a
              href="/contact"
              className="rounded-lg border border-border bg-background px-8 py-3 font-semibold text-foreground transition-all hover:bg-accent"
            >
              Schedule Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
