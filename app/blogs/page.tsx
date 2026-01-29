import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Calendar, User, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getWordPressPosts, stripHtmlTags, formatDate } from "@/lib/wordpress"

export const metadata: Metadata = {
  title: "Blog - AI Security Insights",
  description:
    "Read the latest insights on AI security, supply chain protection, vulnerability management, CERT-In compliance, and cybersecurity trends.",
}

export default async function BlogsPage() {
  const { posts, totalPages } = await getWordPressPosts(1, 12)

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">
              Nexula Blog
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Insights on AI security, supply chain protection, and CERT-In compliance
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-4xl">
              <Card className="p-8 text-center border-border/40">
                <FileText className="h-12 w-12 mx-auto mb-4 text-primary" />
                <p className="text-muted-foreground mb-4">No blog articles found. Check back soon!</p>
                <Button>Subscribe to Newsletter</Button>
              </Card>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url
                const author = post._embedded?.author?.[0]
                const categories = post._embedded?.["wp:term"]?.[0] || []

                return (
                  <Card
                    key={post.id}
                    className="group overflow-hidden border-border/40 hover:border-primary/50 transition-all duration-300"
                  >
                    {featuredImage && (
                      <div className="relative h-48 w-full overflow-hidden bg-muted">
                        <Image
                          src={featuredImage || "/placeholder.svg"}
                          alt={post.title.rendered}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      {categories.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2">
                          {categories.slice(0, 2).map((category) => (
                            <span
                              key={category.id}
                              className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                            >
                              {category.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <h3 className="mb-3 text-xl font-bold leading-tight text-balance group-hover:text-primary transition-colors">
                        <Link href={`/blogs/${post.slug}`}>{post.title.rendered}</Link>
                      </h3>
                      <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
                        {stripHtmlTags(post.excerpt.rendered)}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-4">
                          {author && (
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span>{author.name}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(post.date)}</span>
                          </div>
                        </div>
                      </div>
                      <Link href={`/blogs/${post.slug}`}>
                        <Button variant="ghost" size="sm" className="mt-4 w-full group/btn">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
