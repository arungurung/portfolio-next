'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import Link from 'next/link'
import type { ProjectMetadata } from '@/lib/projects'
import { contentOptions } from '@/lib/queries'
import Posts from './posts'

const RecentPosts = () => {
  const { data: posts } = useSuspenseQuery(
    contentOptions<ProjectMetadata>(`/api/posts`, 3)
  )

  return (
    <section className='pb-24'>
      <div>
        <h2 className='title mb-12'>Recent Posts</h2>
        {posts && posts.length > 0 && <Posts posts={posts} />}
        {((posts && posts.length === 0) || !posts) && (
          <p className='text-muted-foreground mt-8 text-sm font-light'>
            No posts found
          </p>
        )}

        <Link
          href={'/posts'}
          className='text-muted-foreground mt-8 inline-flex items-center text-sm font-medium underline'
        >
          <span>All posts</span>
        </Link>
      </div>
    </section>
  )
}

export default RecentPosts
