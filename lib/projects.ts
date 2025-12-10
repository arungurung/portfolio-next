import matter from 'gray-matter'
import { unstable_cache } from 'next/cache'
import { getMdxFileBySlug, getMdxFilesFromFolder } from './drive'

export type Project = {
  metadata: ProjectMetadata
  content: string
}

export type ProjectMetadata = {
  title?: string
  summary?: string
  image?: string
  featured?: boolean
  publishedAt?: string
  author?: string
  slug: string
}

const getCachedProject = unstable_cache(
  async (slug: string) => {
    return fetchProjectBySlugFromDrive(slug)
  },
  ['project-by-slug'],
  {
    revalidate: 3600,
    tags: ['projects']
  }
)

async function fetchProjectBySlugFromDrive(
  slug: string
): Promise<Project | null> {
  try {
    const file = await getMdxFileBySlug('projects', slug)

    if (!file) {
      return null
    }

    const { data, content } = matter(file.content)

    return {
      metadata: { ...data, slug },
      content
    }
  } catch (error) {
    console.error(`Error fetching project by slug "${slug}":`, error)
    return null
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return getCachedProject(slug)
}

const getCachedProjects = unstable_cache(
  async (limit?: number) => {
    return fetchProjectsFromDrive(limit)
  },
  ['projects-list'],
  {
    revalidate: 3600,
    tags: ['projects']
  }
)

async function fetchProjectsFromDrive(
  limit?: number
): Promise<ProjectMetadata[] | null> {
  try {
    const files = await getMdxFilesFromFolder('projects')

    if (!files) {
      return null
    }

    const projects = files
      .map(file => getProjectMetadata(file.content))
      .sort((a, b) => {
        // Featured projects first
        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1
        // Then alphabetically by title
        return (a.title ?? '').localeCompare(b.title ?? '')
      })

    return limit ? projects.slice(0, limit) : projects
  } catch (error) {
    console.error('Error fetching projects from Drive:', error)
    return null
  }
}

export async function getProjects(
  limit?: number
): Promise<ProjectMetadata[] | null> {
  return getCachedProjects(limit)
}

export function getProjectMetadata(fileContent: string): ProjectMetadata {
  const { data } = matter(fileContent)
  const { title } = data

  return {
    ...data,
    slug: title?.toLowerCase().replace(/\s+/g, '-') ?? 'untitled'
  }
}
