"use client"

import { useEffect, useRef, useState } from "react"

const languages = [
  "Hindi",
  "Tamil",
  "Telugu",
  "Bengali",
  "Marathi",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
  "Odia",
  "Assamese",
  "English",
]

export function TechStack() {
  const [visibleLanguages, setVisibleLanguages] = useState<number[]>([])
  const languageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            languages.forEach((_, index) => {
              setTimeout(() => {
                setVisibleLanguages((prev) => [...prev, index])
              }, index * 80)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 },
    )

    if (languageRef.current) {
      observer.observe(languageRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Language Support */}
        <div ref={languageRef} className="text-center">
          <h3 className="text-3xl font-bold text-balance mb-4">
            <span className="text-primary">Multilingual</span> Reports
          </h3>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Security in your language. Reports you can understand. Training your team can follow.
          </p>
          <p className="text-sm text-muted-foreground/70 mb-8">Powered by Sarvam.ai</p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {languages.map((lang, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-500 ${
                  visibleLanguages.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <span className="font-medium">{lang}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
