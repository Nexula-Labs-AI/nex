import type { Metadata } from "next"
import ScannerClientPage from "./scanner-client"

export const metadata: Metadata = {
  title: "AI/ML Vulnerability Scanner - Deep Security Scanning",
  description:
    "Detect vulnerabilities, misconfigurations, and security risks across your entire AI/ML stack. Scan TensorFlow, PyTorch, dependencies, and model files with our GPU-accelerated AI scanner.",
}

export default function ScannerPage() {
  return <ScannerClientPage />
}
