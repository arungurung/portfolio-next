import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import Intro from '@/components/intro'
import RecentPosts from '@/components/recent-posts'
import RecentProjects from '@/components/recent-projects'
import { getQueryClient } from '@/lib/get-query-client'
import type { PostMetadata } from '@/lib/posts'
import type { ProjectMetadata } from '@/lib/projects'
import { contentOptions } from '@/lib/queries'

export default async function Home() {
  const queryClient = getQueryClient()

  // Prefetch data on the server
  await Promise.all([
    queryClient.prefetchQuery(contentOptions<PostMetadata>(`/api/posts`, 3)),
    queryClient.prefetchQuery(
      contentOptions<ProjectMetadata>(`/api/projects`, 3)
    )
  ])

  return (
    <section className='py-24'>
      <div className='container max-w-3xl'>
        <Intro />

        <HydrationBoundary state={dehydrate(queryClient)}>
          <RecentProjects />
          <RecentPosts />
        </HydrationBoundary>
      </div>
    </section>
  )
}
