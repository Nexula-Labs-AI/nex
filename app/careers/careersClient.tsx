"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Briefcase, Users, Mail } from "lucide-react"
import Link from "next/link"
import { JobApplicationModal } from "@/components/job-application-modal"

const jobs = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    department: "Engineering",
    type: "Internship",
    location: "Remote",
    description:
      "Build beautiful, responsive user interfaces for India's first multilingual AI security platform. Work with React, Next.js, and modern frontend technologies.",
    responsibilities: [
      "Develop and maintain responsive web applications using React and Next.js",
      "Implement pixel-perfect UI designs with Tailwind CSS",
      "Build reusable components and optimize application performance",
      "Collaborate with backend team to integrate REST APIs",
      "Ensure cross-browser compatibility and accessibility standards",
    ],
    requirements: [
      "Strong knowledge of JavaScript, TypeScript, React, and Next.js",
      "Experience with modern CSS frameworks (Tailwind CSS preferred)",
      "Understanding of responsive design and mobile-first development",
      "Familiarity with Git and version control workflows",
      "Good problem-solving skills and attention to detail",
      "Currently pursuing or recently completed degree in Computer Science or related field",
    ],
    niceToHave: [
      "Experience with state management (Redux, Zustand)",
      "Knowledge of accessibility (WCAG) standards",
      "Experience with testing frameworks (Jest, React Testing Library)",
      "Understanding of cybersecurity or AI/ML concepts",
    ],
  },
  {
    id: 2,
    title: "Backend Developer Intern",
    department: "Engineering",
    type: "Internship",
    location: "Remote",
    description:
      "Design and develop scalable backend systems for AI security and vulnerability scanning. Work with Python, FastAPI, and cloud technologies.",
    responsibilities: [
      "Build RESTful APIs using Python and FastAPI framework",
      "Integrate with AI models (Llama, GPT-4o) for vulnerability analysis",
      "Work with PostgreSQL databases and implement efficient queries",
      "Develop background job processing with Celery and Redis",
      "Implement authentication, authorization, and security best practices",
    ],
    requirements: [
      "Strong programming skills in Python",
      "Understanding of REST API design and development",
      "Knowledge of relational databases (PostgreSQL, MySQL)",
      "Familiarity with Git and collaborative development workflows",
      "Basic understanding of cloud platforms (AWS, Azure)",
      "Currently pursuing or recently completed degree in Computer Science or related field",
    ],
    niceToHave: [
      "Experience with FastAPI, Flask, or Django frameworks",
      "Knowledge of Docker and containerization",
      "Understanding of AI/ML concepts and libraries (TensorFlow, PyTorch)",
      "Experience with task queues (Celery, RabbitMQ)",
      "Knowledge of cybersecurity principles",
    ],
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    department: "Data & Analytics",
    type: "Internship",
    location: "Remote",
    description:
      "Analyze vulnerability data, generate insights, and help improve our AI models. Work with large datasets related to cybersecurity and AI supply chain risks.",
    responsibilities: [
      "Analyze vulnerability data from NVD, CERT-In, OSV databases",
      "Create dashboards and visualizations for security insights",
      "Process and clean large datasets for model training",
      "Generate reports on AI supply chain trends and patterns",
      "Collaborate with AI team to improve detection accuracy",
    ],
    requirements: [
      "Strong analytical and problem-solving skills",
      "Proficiency in Python and data analysis libraries (pandas, NumPy)",
      "Experience with data visualization tools (Matplotlib, Plotly, Tableau)",
      "Understanding of statistical analysis and data modeling",
      "Ability to work with SQL databases",
      "Currently pursuing or recently completed degree in Data Science, Statistics, or related field",
    ],
    niceToHave: [
      "Experience with machine learning libraries (scikit-learn, TensorFlow)",
      "Knowledge of cybersecurity concepts and CVE databases",
      "Familiarity with cloud data platforms (AWS, Azure)",
      "Experience with BI tools (Power BI, Looker)",
      "Understanding of AI/ML model evaluation metrics",
    ],
  },
]

export function CareersClient() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleApplyClick = (jobTitle: string) => {
    setSelectedJob(jobTitle)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedJob(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">We&apos;re Hiring</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Join Us in Building the Future of AI Security
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
            Be part of India&apos;s first multilingual AI security platform. Work remotely, learn cutting-edge
            technologies, and make an impact from day one.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Remote First</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span>Startup Culture</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <span>Learning & Growth</span>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-12 px-4 border-y border-border/40 bg-card/50">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="font-semibold text-lg mb-2">Mission-Driven</h3>
              <p className="text-sm text-muted-foreground">
                Secure AI systems for Bharat and beyond. Make a real impact on national cybersecurity.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Innovation First</h3>
              <p className="text-sm text-muted-foreground">
                Work with cutting-edge AI, cloud architectures, and multilingual technologies.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Tier-3 Proud</h3>
              <p className="text-sm text-muted-foreground">
                Built from Nagercoil with global ambitions. Creating high-value jobs beyond metros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
            <p className="text-muted-foreground">
              All positions are remote internships. Join us and grow your career in AI security.
            </p>
          </div>

          <div className="space-y-6">
            {jobs.map((job) => (
              <Card key={job.id} className="border-border/40 hover:border-primary/40 transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-3">{job.title}</CardTitle>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Briefcase className="h-3 w-3" />
                          {job.type}
                        </Badge>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </Badge>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {job.department}
                        </Badge>
                      </div>
                    </div>
                    <Button className="w-full md:w-auto" onClick={() => handleApplyClick(job.title)}>
                      Apply Now
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-muted-foreground leading-relaxed">{job.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Key Responsibilities</h4>
                    <ul className="space-y-2">
                      {job.responsibilities.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Requirements</h4>
                    <ul className="space-y-2">
                      {job.requirements.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Nice to Have</h4>
                    <ul className="space-y-2">
                      {job.niceToHave.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-muted-foreground/50 mt-1">○</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto max-w-3xl text-center">
          <Mail className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Don&apos;t See Your Role?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We're always looking for talented individuals who are passionate about AI security and want to make a
            difference. Send us your resume and tell us why you'd be a great fit.
          </p>
          <Link href="mailto:culture@nexula.one?subject=General Application - Nexula Careers">
            <Button size="lg" className="gap-2">
              <Mail className="h-4 w-4" />
              Email Us at culture@nexula.one
            </Button>
          </Link>
        </div>
      </section>

      {/* Application Modal */}
      {selectedJob && <JobApplicationModal isOpen={isModalOpen} onClose={handleCloseModal} jobTitle={selectedJob} />}
    </div>
  )
}
