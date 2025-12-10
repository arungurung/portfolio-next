import matter from 'gray-matter'
import { getMdxFileBySlug, getMdxFilesFromFolder } from './drive'

export type Post = {
  metadata: PostMetadata
  content: string
}

export type PostMetadata = {
  title?: string
  summary?: string
  image?: string
  publishedAt?: string
  author?: string
  slug: string
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const file = await getMdxFileBySlug('posts', slug)

    if (!file) {
      return null
    }

    const { data, content } = matter(file.content)

    return {
      metadata: { ...data, slug },
      content
    }
  } catch (error) {
    console.error(`Error fetching post by slug "${slug}":`, error)
    return null
  }
}

export async function getPosts(limit?: number): Promise<PostMetadata[] | null> {
  try {
    const files = await getMdxFilesFromFolder('posts')

    if (!files) {
      return null
    }

    const posts = files
      .map(file => getPostMetadata(file.content))
      .sort((a, b) => {
        const dateA = new Date(a.publishedAt ?? 0).getTime()
        const dateB = new Date(b.publishedAt ?? 0).getTime()
        return dateB - dateA
      })

    return limit ? posts.slice(0, limit) : posts
  } catch (error) {
    console.error('Error fetching posts from Drive:', error)
    return null
  }
}

export function getPostMetadata(fileContent: string): PostMetadata {
  const { data } = matter(fileContent)
  const { title } = data

  return {
    ...data,
    slug: title?.toLowerCase().replace(/\s+/g, '-') ?? 'untitled'
  }
}
