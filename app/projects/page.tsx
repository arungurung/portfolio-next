import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import ProjectsPage from '@/components/projects-page'
import { getQueryClient } from '@/lib/get-query-client'
import type { ProjectMetadata } from '@/lib/projects'
import { contentOptions } from '@/lib/queries'

const Page = async () => {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery(
    contentOptions<ProjectMetadata>(`/api/projects`)
  )

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectsPage />
    </HydrationBoundary>
  )
}

export default Page
