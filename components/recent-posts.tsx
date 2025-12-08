import Link from 'next/link'
import { getPosts } from '@/lib/posts'
import Posts from './posts'

const RecentPosts = async () => {
  const posts = await getPosts(4)

  return (
    <section className='pb-24'>
      <div>
        <h2 className='title mb-12'>Recent Posts</h2>
        <Posts posts={posts} />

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
