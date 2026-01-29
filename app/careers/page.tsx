import type { Metadata } from "next"
import { CareersClient } from "./careersClient"

export const metadata: Metadata = {
  title: "Careers - Join Nexula AI | Remote Internships",
  description:
    "Join Nexula AI and help build India's first multilingual AI security platform. Remote internship opportunities in frontend, backend, and data analytics.",
}

export default function CareersPage() {
  return <CareersClient />
}
