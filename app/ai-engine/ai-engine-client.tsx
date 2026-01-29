"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function AIEngineClientPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  }

  return (
    <main className="min-h-screen overflow-hidden">
      {/* Hero Section - Keep home style background */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4 py-20 sm:py-32 lg:py-40">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mx-auto max-w-5xl text-center"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 mb-6">
                <span className="text-sm text-foreground">Enterprise AI Intelligence</span>
              </div>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="mb-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-balance"
            >
              Nexula-AIBOM-8B Built on Llama
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary/60">
                Enterprise AI Security
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mb-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
            >
              Enterprise-grade AI model trained on NVIDIA L4 GPUs for lightning-fast vulnerability analysis and CERT-In
              compliance
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://cloud.nexula.one/register"
                className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all inline-flex items-center justify-center gap-2 group"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary/10 transition-all"
              >
                Request Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Model Specifications */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { label: "Base Model", value: "Nexula-AIBOM-8B", detail: "8 billion parameters" },
              { label: "Training Infrastructure", value: "NVIDIA L4 GPUs", detail: "Enterprise-grade computing" },
              { label: "Fine-tuning Method", value: "LoRA", detail: "Low-Rank Adaptation for precision" },
              { label: "Training Dataset", value: "10,050+", detail: "Real-world vulnerability examples" },
              { label: "Memory Configuration", value: "32GB VRAM", detail: "4-bit quantization optimization" },
              { label: "Specialization", value: "CERT-In Compliance", detail: "Indian enterprise cybersecurity" },
            ].map((spec, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group p-6 rounded-xl bg-primary/5 border border-primary/10 hover:border-primary/30 hover:bg-primary/10 transition-all duration-300"
              >
                <p className="text-xs font-semibold text-primary/70 uppercase tracking-wide mb-3">{spec.label}</p>
                <p className="text-2xl font-bold text-foreground mb-2">{spec.value}</p>
                <p className="text-sm text-muted-foreground">{spec.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What Makes Unique - Elegant Layout */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
            className="text-4xl sm:text-5xl font-bold text-center mb-16 text-balance"
          >
            What Makes Nexula AI Unique
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                title: "GPU-Accelerated Training",
                points: [
                  "Lightning-fast inference (sub-second vulnerability analysis)",
                  "Advanced neural processing for complex threat patterns",
                  "Continuous learning from latest CVE databases",
                  "Enterprise-scale performance handling 1000+ scans simultaneously",
                ],
              },
              {
                title: "NVD Integration Excellence",
                points: [
                  "Real-time NVD synchronization with NIST vulnerability database",
                  "Automated CVE parsing and severity assessment",
                  "CVSS score interpretation tailored for Indian enterprises",
                  "Threat intelligence correlation across multiple data sources",
                ],
              },
              {
                title: "CERT-In Compliance Mastery",
                points: [
                  "Regulatory expertise built into AI responses",
                  "Automated compliance reporting for Indian IT Act 2000",
                  "6-hour critical vulnerability reporting automation",
                  "Government sector security guidelines integration",
                ],
              },
              {
                title: "Continuous Intelligence",
                points: [
                  "Real-time model updates with new threat intelligence",
                  "Adaptive learning from vulnerability patterns",
                  "Multi-source data integration and correlation",
                  "Predictive threat analysis and risk scoring",
                ],
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-8 rounded-xl bg-background border border-primary/10 hover:border-primary/30 transition-all duration-300 group"
              >
                <h3 className="text-xl font-bold text-foreground mb-6 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <ul className="space-y-3">
                  {feature.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground text-sm">
                      <span className="text-primary font-bold flex-shrink-0">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
            className="text-4xl sm:text-5xl font-bold text-center mb-16 text-balance"
          >
            Performance Metrics
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { metric: "Sub-second", label: "Inference Speed" },
              { metric: "32GB", label: "VRAM Capacity" },
              { metric: "10,050+", label: "Training Samples" },
              { metric: "1000+", label: "Concurrent Scans" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="text-center p-8 rounded-xl bg-primary/5 border border-primary/10 hover:border-primary/30 hover:bg-primary/10 transition-all"
              >
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="text-4xl sm:text-5xl font-bold text-primary mb-3"
                >
                  {item.metric}
                </motion.div>
                <p className="text-muted-foreground font-medium">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" variants={staggerContainer}>
            <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
              Experience Enterprise AI Security
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 text-balance">
              Harness the power of GPU-accelerated threat intelligence for your organization
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://cloud.nexula.one/register"
                className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all inline-flex items-center justify-center gap-2 group"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary/10 transition-all"
              >
                Request Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
