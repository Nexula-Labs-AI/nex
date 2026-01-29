"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Menu,
  X,
  Layers,
  Building2,
  CreditCard,
  FileText,
  Sparkles,
  ChevronDown,
  Shield,
  FileCode,
  Container,
  Flame,
  MessageSquare,
  FileCheck,
  Eye,
  GitBranch,
  Target,
  Newspaper,
  Calendar,
  Briefcase,
  Mail,
  PackageCheck,
  Fingerprint,
  Key,
  Swords,
  Plug,
  Users,
} from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showFloatingDock, setShowFloatingDock] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null)

  const featuresMenu = [
    {
      icon: Shield,
      href: "/scanner",
      label: "AI/ML Vulnerability",
      description: "Scan AI libraries for CVEs and security risks",
    },
    {
      icon: FileCode,
      href: "/sbom",
      label: "AIBOM & SBOM",
      description: "Generate comprehensive AI dependency graphs",
    },
    {
      icon: Fingerprint,
      href: "/model-fingerprinting",
      label: "Model Fingerprinting",
      description: "Cryptographic signatures for ML models",
    },
    {
      icon: Container,
      href: "/container-security",
      label: "Container Security",
      description: "Secure Docker, Kubernetes, and registries",
    },
    {
      icon: Key,
      href: "/secret-scanning",
      label: "Secret Scanning",
      description: "Detect API keys, tokens, and credentials",
    },
    {
      icon: Swords,
      href: "/adversarial-testing",
      label: "Adversarial Testing",
      description: "Test models against real-world attacks",
    },
    {
      icon: Flame,
      href: "/model-poisoning",
      label: "Model Poisoning",
      description: "Detect tampering in pre-trained models",
    },
    {
      icon: MessageSquare,
      href: "/llm-security",
      label: "LLM & RAG Security",
      description: "Protect against prompt injection attacks",
    },
    {
      icon: PackageCheck,
      href: "/model-provenance",
      label: "Model Provenance",
      description: "Track and verify AI model origins and lineage",
    },
    {
      icon: FileCheck,
      href: "/compliance",
      label: "CERT-In Compliance",
      description: "India-first compliance and reporting",
    },
    {
      icon: Plug,
      href: "/integrations",
      label: "Integrations",
      description: "Connect with 19+ platforms and tools",
    },
    {
      icon: Eye,
      href: "/monitoring",
      label: "Real Time Monitoring",
      description: "Continuous security with instant alerts",
    },
    {
      icon: GitBranch,
      href: "/devsecops",
      label: "DevSecOps Integration",
      description: "Seamless CI/CD pipeline integration",
    },
    {
      icon: Target,
      href: "/risk-scoring",
      label: "Risk Scoring Analysis",
      description: "Executive summaries and risk reports",
    },
  ]

  const companyLinks = [
    { icon: Building2, href: "/about", label: "About Us", description: "Our story and mission" },
    { icon: Users, href: "/team", label: "Our Team", description: "Meet the team behind Nexula" },
    { icon: Newspaper, href: "/newsroom", label: "Newsroom", description: "Latest news and updates" },
    {
      icon: Calendar,
      href: "https://nexula.one/events",
      label: "Events",
      description: "Upcoming events and webinars",
      external: true,
    },
    { icon: Briefcase, href: "/careers", label: "Careers", description: "Join our team" },
    { icon: Mail, href: "/contact", label: "Contact Us", description: "Get in touch" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingDock(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl transition-all duration-500 ${
          showFloatingDock ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image
                src="/nexula-logo.png"
                alt="Nexula"
                width={150}
                height={50}
                className="h-[50px] w-[150px]"
                priority
              />
            </Link>

            <div className="hidden items-center gap-6 md:flex">
              <div
                className="relative group"
                onMouseEnter={() => setOpenDropdown("features")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <Layers className="h-4 w-4" />
                  Platform
                  <ChevronDown className="h-3 w-3" />
                </button>

                {openDropdown === "features" && (
                  <div className="absolute left-0 top-full pt-2 w-[900px] animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="rounded-2xl border border-border/40 bg-background/95 backdrop-blur-2xl shadow-2xl p-6">
                      <div className="grid grid-cols-4 gap-3">
                        {featuresMenu.map((feature, index) => (
                          <Link
                            key={index}
                            href={feature.href}
                            className="group/item flex flex-col gap-2 rounded-xl border border-transparent p-4 hover:border-primary/40 hover:bg-primary/5 transition-all"
                          >
                            <div className="flex items-start gap-3">
                              <div className="rounded-lg bg-primary/10 p-2 group-hover/item:bg-primary/20 transition-colors">
                                <feature.icon className="h-5 w-5 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-semibold text-foreground mb-1 group-hover/item:text-primary transition-colors">
                                  {feature.label}
                                </h4>
                                <p className="text-xs text-muted-foreground line-clamp-2">{feature.description}</p>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="relative group"
                onMouseEnter={() => setOpenDropdown("company")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <Building2 className="h-4 w-4" />
                  Company
                  <ChevronDown className="h-3 w-3" />
                </button>

                {openDropdown === "company" && (
                  <div className="absolute left-0 top-full pt-2 w-[280px] animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="rounded-2xl border border-border/40 bg-background/95 backdrop-blur-2xl shadow-2xl p-3">
                      {companyLinks.map((link, index) =>
                        link.external ? (
                          <a
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/item flex items-start gap-3 rounded-xl border border-transparent p-3 hover:border-primary/40 hover:bg-primary/5 transition-all"
                          >
                            <div className="rounded-lg bg-primary/10 p-2 group-hover/item:bg-primary/20 transition-colors">
                              <link.icon className="h-4 w-4 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-semibold text-foreground mb-0.5 group-hover/item:text-primary transition-colors">
                                {link.label}
                              </h4>
                              <p className="text-xs text-muted-foreground">{link.description}</p>
                            </div>
                          </a>
                        ) : (
                          <Link
                            key={index}
                            href={link.href}
                            className="group/item flex items-start gap-3 rounded-xl border border-transparent p-3 hover:border-primary/40 hover:bg-primary/5 transition-all"
                          >
                            <div className="rounded-lg bg-primary/10 p-2 group-hover/item:bg-primary/20 transition-colors">
                              <link.icon className="h-4 w-4 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-semibold text-foreground mb-0.5 group-hover/item:text-primary transition-colors">
                                {link.label}
                              </h4>
                              <p className="text-xs text-muted-foreground">{link.description}</p>
                            </div>
                          </Link>
                        ),
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/pricing"
                className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <CreditCard className="h-4 w-4" />
                Pricing
              </Link>

              <Link
                href="/blogs"
                className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <FileText className="h-4 w-4" />
                Blogs
              </Link>

              <Link
                href="/ai-engine"
                className="relative flex items-center gap-1 text-sm text-foreground font-semibold transition-colors hover:text-primary"
              >
                <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                <span className="relative">
                  Nexula Labs
                  <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary animate-ping" />
                </span>
              </Link>
            </div>

            <div className="hidden items-center gap-4 md:flex">
              <Button asChild variant="ghost" size="sm">
                <a href="https://cloud.nexula.one/login" target="_blank" rel="noopener noreferrer">
                  Sign In
                </a>
              </Button>
              <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                  Get Started
                </a>
              </Button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-border/40 py-4 md:hidden max-h-[calc(100vh-5rem)] overflow-y-auto">
              <div className="flex flex-col gap-2">
                {/* Platform Dropdown */}
                <div>
                  <button
                    className="flex w-full items-center justify-between px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setMobileOpenDropdown(mobileOpenDropdown === "platform" ? null : "platform")}
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="h-4 w-4" />
                      Platform
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileOpenDropdown === "platform" ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileOpenDropdown === "platform" && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-border/40 pl-4">
                      {featuresMenu.map((feature, index) => (
                        <Link
                          key={index}
                          href={feature.href}
                          className="flex items-start gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setMobileOpenDropdown(null)
                          }}
                        >
                          <feature.icon className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                          <div>
                            <div className="font-medium">{feature.label}</div>
                            <div className="text-xs text-muted-foreground/80">{feature.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Company Dropdown */}
                <div>
                  <button
                    className="flex w-full items-center justify-between px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setMobileOpenDropdown(mobileOpenDropdown === "company" ? null : "company")}
                  >
                    <span className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      Company
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileOpenDropdown === "company" ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileOpenDropdown === "company" && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-border/40 pl-4">
                      {companyLinks.map((link, index) =>
                        link.external ? (
                          <a
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              setMobileMenuOpen(false)
                              setMobileOpenDropdown(null)
                            }}
                          >
                            <link.icon className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                            <div>
                              <div className="font-medium">{link.label}</div>
                              <div className="text-xs text-muted-foreground/80">{link.description}</div>
                            </div>
                          </a>
                        ) : (
                          <Link
                            key={index}
                            href={link.href}
                            className="flex items-start gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              setMobileMenuOpen(false)
                              setMobileOpenDropdown(null)
                            }}
                          >
                            <link.icon className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                            <div>
                              <div className="font-medium">{link.label}</div>
                              <div className="text-xs text-muted-foreground/80">{link.description}</div>
                            </div>
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>

                <Link
                  href="/pricing"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <CreditCard className="h-4 w-4" />
                  Pricing
                </Link>

                <Link
                  href="/blogs"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FileText className="h-4 w-4" />
                  Blogs
                </Link>

                <Link
                  href="/ai-engine"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-primary font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  Nexula Labs
                </Link>

                <div className="flex flex-col gap-2 pt-4 px-3">
                  <Button asChild variant="ghost" size="sm" className="w-full justify-start">
                    <a href="https://cloud.nexula.one/login" target="_blank" rel="noopener noreferrer">
                      Sign In
                    </a>
                  </Button>
                  <Button asChild size="sm" className="w-full bg-primary hover:bg-primary/90 justify-start">
                    <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                      Get Started
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div
        className={`fixed bottom-4 sm:bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ease-out px-2 ${
          showFloatingDock ? "translate-y-0 opacity-100" : "translate-y-32 opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 animate-pulse rounded-full bg-primary/20 blur-xl" />
          <div
            className="absolute inset-0 animate-ping rounded-full bg-primary/10 blur-2xl"
            style={{ animationDuration: "2s" }}
          />
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 rounded-full border border-border/40 bg-background/60 px-2 sm:px-4 py-2 sm:py-3 shadow-2xl backdrop-blur-2xl">
          <Link
            href="/features"
            className="group relative flex flex-col items-center gap-0.5 sm:gap-1 rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 transition-all hover:bg-primary/10"
          >
            <Layers className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground transition-all group-hover:scale-125 group-hover:text-primary" />
            <span className="text-[9px] sm:text-[10px] font-medium text-muted-foreground transition-colors group-hover:text-primary">
              Platform
            </span>
          </Link>

          <Link
            href="/about"
            className="group relative flex flex-col items-center gap-0.5 sm:gap-1 rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 transition-all hover:bg-primary/10"
          >
            <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground transition-all group-hover:scale-125 group-hover:text-primary" />
            <span className="text-[9px] sm:text-[10px] font-medium text-muted-foreground transition-colors group-hover:text-primary">
              Company
            </span>
          </Link>

          <Link
            href="/pricing"
            className="group relative flex flex-col items-center gap-0.5 sm:gap-1 rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 transition-all hover:bg-primary/10"
          >
            <CreditCard className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground transition-all group-hover:scale-125 group-hover:text-primary" />
            <span className="text-[9px] sm:text-[10px] font-medium text-muted-foreground transition-colors group-hover:text-primary">
              Pricing
            </span>
          </Link>

          <Link
            href="/blogs"
            className="group relative flex flex-col items-center gap-0.5 sm:gap-1 rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 transition-all hover:bg-primary/10"
          >
            <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground transition-all group-hover:scale-125 group-hover:text-primary" />
            <span className="text-[9px] sm:text-[10px] font-medium text-muted-foreground transition-colors group-hover:text-primary">
              Blogs
            </span>
          </Link>

          <Link
            href="/ai-engine"
            className="group relative flex flex-col items-center gap-0.5 sm:gap-1 rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 transition-all hover:bg-primary/10"
          >
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary animate-pulse transition-all group-hover:scale-125" />
            <span className="text-[9px] sm:text-[10px] font-medium text-primary transition-colors group-hover:text-primary">
              Nexula Labs
            </span>
          </Link>

          <div className="ml-0.5 sm:ml-1 pl-2 sm:pl-3 border-l border-border/40">
            <Button
              asChild
              size="sm"
              className="bg-primary hover:bg-primary/90 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-semibold h-7 sm:h-auto"
            >
              <a href="https://cloud.nexula.one/register/" target="_blank" rel="noopener noreferrer">
                Start
              </a>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
