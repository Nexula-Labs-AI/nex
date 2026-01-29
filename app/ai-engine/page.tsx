import type { Metadata } from "next"
import AIEngineClientPage from "./ai-engine-client"

export const metadata: Metadata = {
  title: "AI Engine - Mistral-7B Powered Vulnerability Intelligence",
  description:
    "Nexula's GPU-accelerated AI engine powered by Mistral-7B on NVIDIA L4 GPUs. Enterprise-grade vulnerability detection and CERT-In compliance intelligence.",
}

export default function AIEnginePage() {
  return <AIEngineClientPage />
}
