"use client"

import { useEffect, useRef, useState } from "react"
import { DiPython, DiJavascript1, DiJava, DiDocker } from "react-icons/di"
import {
  SiGo,
  SiRust,
  SiCplusplus,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiKubernetes,
  SiAmazon,
} from "react-icons/si"
import { VscAzure } from "react-icons/vsc"

export function LanguageSupport() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const languages = [
    { name: "Python", icon: DiPython, color: "#3776AB" },
    { name: "JavaScript", icon: DiJavascript1, color: "#F7DF1E" },
    { name: "Java", icon: DiJava, color: "#007396" },
    { name: "Go", icon: SiGo, color: "#00ADD8" },
    { name: "Rust", icon: SiRust, color: "#CE422B" },
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
  ]

  const frameworks = [
    { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
    { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
    { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
  ]

  const infrastructure = [
    { name: "Docker", icon: DiDocker, color: "#2496ED" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
    { name: "AWS", icon: SiAmazon, color: "#FF9900" },
    { name: "Azure", icon: VscAzure, color: "#0078D4" },
  ]

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">Universal Technology Support</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Scan AI systems built with any language, framework, or infrastructure
          </p>
        </div>

        {/* Programming Languages */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">Programming Languages</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {languages.map((lang, index) => {
              const Icon = lang.icon
              return (
                <div
                  key={lang.name}
                  className={`bg-card border border-border rounded-lg p-6 flex flex-col items-center justify-center gap-3 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <Icon className="h-12 w-12" style={{ color: lang.color }} />
                  <span className="font-medium text-sm text-center">{lang.name}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI/ML Frameworks */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">AI/ML Frameworks</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {frameworks.map((framework, index) => {
              const Icon = framework.icon
              return (
                <div
                  key={framework.name}
                  className={`bg-card border border-border rounded-lg p-8 flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    transitionDelay: `${(languages.length + index) * 100}ms`,
                  }}
                >
                  <Icon className="h-14 w-14" style={{ color: framework.color }} />
                  <span className="font-medium text-center">{framework.name}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Cloud & Container Infrastructure */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Cloud & Container Infrastructure</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {infrastructure.map((infra, index) => {
              const Icon = infra.icon
              return (
                <div
                  key={infra.name}
                  className={`bg-card border border-border rounded-lg p-8 flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    transitionDelay: `${(languages.length + frameworks.length + index) * 100}ms`,
                  }}
                >
                  <Icon className="h-14 w-14" style={{ color: infra.color }} />
                  <span className="font-medium text-center">{infra.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
