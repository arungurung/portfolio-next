import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import PostsPage from '@/components/posts-page'
import { getQueryClient } from '@/lib/get-query-client'
import type { PostMetadata } from '@/lib/posts'
import { contentOptions } from '@/lib/queries'

const Page = async () => {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery(contentOptions<PostMetadata>(`/api/posts`))

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostsPage />
    </HydrationBoundary>
  )
}

export default Page
