import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Calendar, ArrowLeft, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getWordPressPostBySlug, formatDate } from "@/lib/wordpress"

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const post = await getWordPressPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]
  const author = post._embedded?.author?.[0]
  const categories = post._embedded?.["wp:term"]?.[0] || []
  const tags = post._embedded?.["wp:term"]?.[1] || []

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="container relative mx-auto px-4 py-12">
          <Link href="/blogs">
            <Button variant="ghost" size="sm" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blogs
            </Button>
          </Link>
          <div className="mx-auto max-w-4xl">
            {categories.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span
                    key={category.id}
                    className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            )}
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight lg:text-5xl text-balance">
              {post.title.rendered}
            </h1>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              {author && (
                <div className="flex items-center gap-2">
                  {author.avatar_urls?.["48"] && (
                    <Image
                      src={author.avatar_urls["48"] || "/placeholder.svg"}
                      alt={author.name}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  )}
                  <span className="font-medium">{author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(post.date)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <article className="mx-auto max-w-4xl">
            {featuredImage && (
              <div className="relative mb-12 h-96 w-full overflow-hidden rounded-lg">
                <Image
                  src={featuredImage.source_url || "/placeholder.svg"}
                  alt={featuredImage.alt_text || post.title.rendered}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div
              className="prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground prose-img:rounded-lg"
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />

            {tags.length > 0 && (
              <Card className="mt-12 border-border/40 p-6">
                <div className="flex items-start gap-3">
                  <Tag className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h3 className="mb-3 text-sm font-semibold">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag.id}
                          className="inline-block rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </article>
        </div>
      </section>
    </div>
  )
}
