"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function ContactPageClient() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Message sent successfully!",
          description: "We'll get back to you within 24-48 hours.",
        })
        // Reset form
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          subject: "",
          message: "",
        })
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      toast({
        title: "Failed to send message",
        description: "Please try again or email us directly at hello@nexula.one",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: "hello@nexula.one",
      description: "General inquiries & support",
      link: "mailto:hello@nexula.one",
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+91 8940189694",
      description: "Mon-Fri from 9am to 6pm IST",
      link: "tel:+918940189694",
    },
    {
      icon: MapPin,
      title: "Office",
      details: "Nagercoil, Kanniyakumari",
      description: "Tamil Nadu, India",
    },
    {
      icon: Clock,
      title: "Response Time",
      details: "24-48 hours",
      description: "We'll get back to you soon",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Have questions about Nexula? We&apos;re here to help. Reach out to our team and we'll respond as soon as
              possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 border-border/40 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">{info.title}</h3>
                {info.link ? (
                  <a href={info.link} className="text-lg font-semibold mb-1 hover:text-primary transition-colors block">
                    {info.details}
                  </a>
                ) : (
                  <p className="text-lg font-semibold mb-1">{info.details}</p>
                )}
                <p className="text-xs text-muted-foreground">{info.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-5">
              {/* Form */}
              <div className="lg:col-span-3">
                <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        placeholder="Your company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="What is this regarding?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your needs..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>

              {/* Side Info */}
              <div className="lg:col-span-2">
                <Card className="p-6 border-border/40 bg-card sticky top-24">
                  <h3 className="text-xl font-semibold mb-4">Why Choose Nexula?</h3>
                  <ul className="space-y-4 text-sm text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary shrink-0">✓</span>
                      <span>India&apos;s first multilingual AI security platform</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary shrink-0">✓</span>
                      <span>CERT-In compliant and data localized in India</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary shrink-0">✓</span>
                      <span>24/7 real-time monitoring and alerts</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary shrink-0">✓</span>
                      <span>Support in 11+ Indian languages</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary shrink-0">✓</span>
                      <span>98% cost savings with hybrid cloud architecture</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary shrink-0">✓</span>
                      <span>Built in Tier-3 to Global</span>
                    </li>
                  </ul>

                  <div className="mt-6 pt-6 border-t border-border/40">
                    <h4 className="text-sm font-semibold mb-2">Contact Details</h4>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div>
                        <p className="font-medium text-foreground">Email:</p>
                        <a href="mailto:hello@nexula.one" className="hover:text-primary transition-colors">
                          hello@nexula.one
                        </a>
                        <br />
                        <a href="mailto:support@nexula.one" className="hover:text-primary transition-colors">
                          support@nexula.one
                        </a>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Phone:</p>
                        <a href="tel:+918940189694" className="hover:text-primary transition-colors">
                          +91 8940189694
                        </a>
                        <br />
                        <a href="tel:+919944224438" className="hover:text-primary transition-colors">
                          +91 9944224438
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Common Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">How quickly will I get a response?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We typically respond within 24-48 hours during business days. For urgent matters, please call us
                  directly.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Can I schedule a demo?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Mention your preferred time in the message, and we&apos;ll arrange a personalized demo of the
                  platform.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Do you offer on-premise deployment?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, we offer on-premise and air-gapped deployment options for government and enterprise customers.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">What languages do you support?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our platform supports 11+ Indian languages including Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati,
                  Kannada, Malayalam, Punjabi, Odia, and Assamese.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
