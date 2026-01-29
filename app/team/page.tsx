import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Linkedin, Mail, MapPin, Users, Target, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Our Team - Nexula AI",
  description: "Meet the passionate team behind Nexula AI - India's first AI security platform. Our founders and team are dedicated to securing AI/ML systems globally.",
}

const teamMembers = [
  {
    name: "Joshie David Edward",
    role: "Founder & CEO",
    image: "/founders/joshie.jpg",
    linkedin: "https://www.linkedin.com/in/joshie-david-edward/",
    bio: "Visionary leader driving India's first AI security platform. Passionate about building innovative solutions to secure AI/ML systems globally.",
    highlights: [
      "Founded Nexula AI with a mission to democratize AI security",
      "Building India's first comprehensive AI supply chain security platform",
      "Focused on CERT-In compliance and global security standards",
    ],
  },
  {
    name: "Vasanth Subburaj",
    role: "AI Researcher & Developer",
    image: "/founders/mine.jpg",
    linkedin: "#",
    bio: "Seasoned technologist with 15+ years of web application development experience and 3 years dedicated to AI/ML research and application development.",
    highlights: [
      "15+ years of expertise in web application development",
      "3 years of focused research in AI/ML applications",
      "Architecting scalable AI security scanning solutions",
    ],
  },
]

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We're committed to making AI security accessible to every organization, from startups to enterprises.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Constantly pushing boundaries with cutting-edge research in AI vulnerability detection and threat analysis.",
  },
  {
    icon: Users,
    title: "Community Focused",
    description: "Building tools and resources that empower the global AI security community.",
  },
]

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-foreground">Meet Our Team</span>
            </div>

            <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              The People Behind <span className="text-primary">Nexula AI</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              A passionate team of security researchers, AI experts, and developers working together
              to secure the future of artificial intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-border/40 bg-card/50 p-8 transition-all hover:border-primary/40 hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Profile Image */}
                  <div className="relative mb-6">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary/50 to-primary/20 opacity-0 blur transition-opacity group-hover:opacity-100" />
                    <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-background shadow-xl">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Name & Role */}
                  <h3 className="mb-1 text-2xl font-bold text-foreground">{member.name}</h3>
                  <p className="mb-4 text-primary font-semibold">{member.role}</p>

                  {/* Bio */}
                  <p className="mb-6 text-muted-foreground leading-relaxed">{member.bio}</p>

                  {/* Highlights */}
                  <div className="mb-6 w-full space-y-2">
                    {member.highlights.map((highlight, hIndex) => (
                      <div
                        key={hIndex}
                        className="flex items-start gap-2 text-left text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex items-center gap-3">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-background transition-all hover:border-primary hover:bg-primary/10"
                    >
                      <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="mb-4 text-3xl sm:text-4xl font-bold">Our Values</h2>
            <p className="text-muted-foreground">
              The principles that guide everything we do at Nexula AI.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border/40 bg-card/50 p-6 text-center transition-all hover:border-primary/40"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Built in India, Securing AI Globally</span>
            </div>
            <h2 className="mb-6 text-3xl sm:text-4xl font-bold">
              Proudly Built from <span className="text-primary">India</span>
            </h2>
            <p className="mb-8 text-muted-foreground leading-relaxed">
              Nexula AI is headquartered in India, developing cutting-edge AI security solutions
              that serve organizations worldwide. We're committed to putting India on the map
              as a leader in AI security innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-16 sm:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl sm:text-4xl font-bold">Join Our Mission</h2>
            <p className="mb-8 text-muted-foreground">
              We're always looking for talented individuals who are passionate about AI security.
              If you want to make a difference, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/careers">
                  View Open Positions
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
