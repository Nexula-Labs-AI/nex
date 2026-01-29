import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FileQuestion } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4">
        <Card className="mx-auto max-w-md p-8 text-center border-border/40">
          <FileQuestion className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="mb-2 text-2xl font-bold">Blog Post Not Found</h2>
          <p className="mb-6 text-muted-foreground">
            The blog post you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/blogs">
            <Button>Back to Blogs</Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
