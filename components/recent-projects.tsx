'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import Link from 'next/link'
import type { ProjectMetadata } from '@/lib/projects'
import { contentOptions } from '@/lib/queries'
import Projects from './projects'

const RecentProjects = () => {
  const { data: projects } = useSuspenseQuery(
    contentOptions<ProjectMetadata>(`/api/projects`, 3)
  )

  return (
    <section className='pb-24'>
      <h2 className='title mb-12'>Recent Projects</h2>
      {projects && projects.length > 0 && <Projects projects={projects} />}
      {!projects || projects.length === 0 ? (
        <p className='text-muted-foreground text-center'>No projects found.</p>
      ) : null}

      <Link
        href='/projects'
        className='text-muted-foreground mt-8 inline-flex items-center text-sm font-medium underline'
      >
        View All Projects
      </Link>
    </section>
  )
}

export default RecentProjects
