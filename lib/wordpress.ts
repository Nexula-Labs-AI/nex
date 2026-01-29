export interface WordPressPost {
  id: number
  date: string
  slug: string
  title: {
    rendered: string
  }
  excerpt: {
    rendered: string
  }
  content: {
    rendered: string
  }
  author: number
  featured_media: number
  categories: number[]
  tags: number[]
  _embedded?: {
    author?: Array<{
      id: number
      name: string
      avatar_urls: { [key: string]: string }
    }>
    "wp:featuredmedia"?: Array<{
      source_url: string
      alt_text: string
    }>
    "wp:term"?: Array<
      Array<{
        id: number
        name: string
        slug: string
      }>
    >
  }
}

const WORDPRESS_URL = "https://blog.nexula.one"

async function fetchWithFallback(endpoint: string) {
  const patterns = [
    `${WORDPRESS_URL}/wp-json${endpoint}`, // Standard REST API
    `${WORDPRESS_URL}/index.php/wp-json${endpoint}`, // With index.php
    `${WORDPRESS_URL}/?rest_route=${endpoint}`, // Query parameter fallback
  ]

  for (const url of patterns) {
    try {
      console.log("[v0] Trying WordPress API:", url)
      const response = await fetch(url, {
        next: { revalidate: 60 },
        headers: {
          'Accept': 'application/json',
        },
      })

      console.log("[v0] WordPress API response status:", response.status)
      if (response.ok) {
        const text = await response.text()
        console.log("[v0] WordPress API response length:", text.length)
        // Parse and return a new response-like object
        return {
          json: () => JSON.parse(text),
          headers: response.headers,
        }
      }
    } catch (error) {
      console.log("[v0] WordPress API error:", error)
      continue
    }
  }

  throw new Error("Failed to connect to WordPress API with any URL pattern")
}

export async function getWordPressPosts(page = 1, perPage = 10) {
  try {
    let excludeParam = ""
    try {
      const categoryResponse = await fetchWithFallback("/wp/v2/categories?slug=newsroom")
      const categories = await categoryResponse.json()
      if (categories && categories.length > 0) {
        const newsroomId = categories[0].id
        excludeParam = `&categories_exclude=${newsroomId}`
      }
    } catch (error) {
      // No newsroom category to exclude
    }

    const response = await fetchWithFallback(`/wp/v2/posts?page=${page}&per_page=${perPage}&_embed=true${excludeParam}`)

    const posts: WordPressPost[] = await response.json()
    const totalPages = response.headers.get("X-WP-TotalPages")

    return {
      posts,
      totalPages: totalPages ? Number.parseInt(totalPages) : 1,
    }
  } catch (error) {
    return {
      posts: [],
      totalPages: 1,
    }
  }
}

export async function getWordPressPostsByCategory(categorySlug: string, page = 1, perPage = 10) {
  try {
    // First, get the category ID from slug
    const categoryResponse = await fetchWithFallback(`/wp/v2/categories?slug=${categorySlug}`)
    const categories = await categoryResponse.json()

    if (!categories || categories.length === 0) {
      return {
        posts: [],
        totalPages: 1,
      }
    }

    const categoryId = categories[0].id

    // Fetch posts by category ID
    const response = await fetchWithFallback(
      `/wp/v2/posts?categories=${categoryId}&page=${page}&per_page=${perPage}&_embed=true`,
    )

    const posts: WordPressPost[] = await response.json()
    const totalPages = response.headers.get("X-WP-TotalPages")

    return {
      posts,
      totalPages: totalPages ? Number.parseInt(totalPages) : 1,
    }
  } catch (error) {
    return {
      posts: [],
      totalPages: 1,
    }
  }
}

export async function getWordPressCategories() {
  try {
    const response = await fetchWithFallback("/wp/v2/categories")
    const categories = await response.json()
    return categories
  } catch (error) {
    return []
  }
}

export async function getWordPressPostBySlug(slug: string) {
  try {
    const response = await fetchWithFallback(`/wp/v2/posts?slug=${slug}&_embed=true`)

    const posts: WordPressPost[] = await response.json()
    return posts[0] || null
  } catch (error) {
    return null
  }
}

export function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, "")
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
