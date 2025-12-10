'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import type { PostMetadata } from '@/lib/posts'
import { contentOptions } from '@/lib/queries'
import Loading from './loading'
import PostsWithSearch from './posts-with-search'

const PostsPage = () => {
  const { data: posts, isLoading } = useSuspenseQuery(
    contentOptions<PostMetadata>(`/api/posts`)
  )

  return (
    <section className='pt-40 pb-24'>
      <div className='container max-w-3xl'>
        <h1 className='title mb-12'>Posts</h1>

        <Loading isLoading={isLoading} loaderType='bar'>
          {posts &&
            (posts.length === 0 ? (
              <p className='text-muted-foreground text-center'>
                No posts found.
              </p>
            ) : (
              <PostsWithSearch posts={posts} />
            ))}
        </Loading>
      </div>
    </section>
  )
}

export default PostsPage
