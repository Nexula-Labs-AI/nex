import type { Metadata } from "next"
import ContactPageClient from "./contact-client"

export const metadata: Metadata = {
  title: "Contact Nexula - Get in Touch",
  description:
    "Contact Nexula AI for inquiries, demos, and support. Based in Nagercoil, Tamil Nadu, India. Available for 24-48 hour response.",
}

export default function ContactPage() {
  return <ContactPageClient />
}
