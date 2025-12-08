import PostsWithSearch from '@/components/posts-with-search'
import { getPosts } from '@/lib/posts'

const PostsPage = async () => {
  const posts = await getPosts()

  return (
    <section className='pt-40 pb-24'>
      <div className='container max-w-3xl'>
        <h1 className='title mb-12'>Posts</h1>

        <PostsWithSearch posts={posts} />
      </div>
    </section>
  )
}

export default PostsPage
