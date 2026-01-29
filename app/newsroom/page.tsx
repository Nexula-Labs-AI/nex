import type { Metadata } from "next"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getWordPressPostsByCategory, stripHtmlTags, formatDate } from "@/lib/wordpress"
import Link from "next/link"
import Image from "next/image"
import { Calendar, ArrowRight, Newspaper } from "lucide-react"

export const metadata: Metadata = {
  title: "Newsroom - Latest Updates from Nexula AI",
  description:
    "Stay updated with the latest news, announcements, and press releases from Nexula AI on AI security innovations.",
}

export const revalidate = 60

export default async function NewsroomPage() {
  const { posts } = await getWordPressPostsByCategory("newsroom", 1, 20)

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <Newspaper className="h-16 w-16 text-primary" />
            </div>
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">Newsroom</h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Latest updates, announcements, and insights from Nexula AI
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-4xl">
              <Card className="p-8 text-center border-border/40">
                <p className="text-muted-foreground mb-4">
                  No news articles found. Make sure you have a "newsroom" category in WordPress with published posts.
                </p>
                <Link href="/blogs">
                  <Button>View All Blog Posts</Button>
                </Link>
              </Card>
            </div>
          ) : (
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => {
                  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url
                  const categories = post._embedded?.["wp:term"]?.[0] || []

                  return (
                    <Card
                      key={post.id}
                      className="group overflow-hidden border-border/40 transition-all hover:border-primary/50 hover:shadow-lg"
                    >
                      {featuredImage && (
                        <div className="relative h-48 w-full overflow-hidden">
                          <Image
                            src={featuredImage || "/placeholder.svg"}
                            alt={post.title.rendered}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <div className="mb-3 flex flex-wrap gap-2">
                          {categories.slice(0, 2).map((category: any) => (
                            <Badge key={category.id} variant="secondary" className="text-xs">
                              {category.name}
                            </Badge>
                          ))}
                        </div>
                        <CardTitle className="line-clamp-2 text-xl group-hover:text-primary transition-colors">
                          {stripHtmlTags(post.title.rendered)}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="line-clamp-3 text-sm text-muted-foreground">
                          {stripHtmlTags(post.excerpt.rendered)}
                        </p>
                      </CardContent>
                      <CardFooter className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {formatDate(post.date)}
                        </div>
                        <Link href={`/blogs/${post.slug}`}>
                          <Button variant="ghost" size="sm" className="gap-2">
                            Read More
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
