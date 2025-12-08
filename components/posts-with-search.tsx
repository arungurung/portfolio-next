'use client'

import { X } from 'lucide-react'
import React from 'react'
import type { PostMetadata } from '@/lib/posts'
import Posts from './posts'
import { Button } from './ui/button'
import { Input } from './ui/input'

const PostsWithSearch = ({ posts }: { posts: PostMetadata[] }) => {
  const [query, setQuery] = React.useState('')
  const filtered = posts.filter(post =>
    post.title?.toLowerCase().includes(query.toLowerCase())
  )

  const isFiltered = query.length > 0
  function resetFilters() {
    setQuery('')
  }

  return (
    <div>
      <div className='mb-12 flex items-center gap-3'>
        <Input
          type='text'
          placeholder='Search posts...'
          className='h-9 w-full sm:w-1/2'
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        {isFiltered && (
          <Button
            size={'sm'}
            variant={'secondary'}
            className='h-8 px-2 lg:px-3'
            onClick={resetFilters}
          >
            Reset <X className='ml-2 h-4 w-4' />
          </Button>
        )}
      </div>

      <Posts posts={filtered} />
    </div>
  )
}

export default PostsWithSearch
