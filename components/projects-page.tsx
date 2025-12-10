'use client'

import { useQuery } from '@tanstack/react-query'
import type { ProjectMetadata } from '@/lib/projects'
import { contentOptions } from '@/lib/queries'
import Loading from './loading'
import Projects from './projects'

const ProjectsPage = () => {
  const { data: projects, isLoading } = useQuery(
    contentOptions<ProjectMetadata>(`/api/projects`)
  )

  return (
    <section className='pt-40 pb-24'>
      <div className='container max-w-3xl'>
        <h1 className='title mb-12'>Projects</h1>

        <Loading isLoading={isLoading}>
          {projects &&
            (projects.length === 0 ? (
              <p className='text-muted-foreground text-center'>
                No projects found.
              </p>
            ) : (
              <Projects projects={projects} />
            ))}
        </Loading>
      </div>
    </section>
  )
}

export default ProjectsPage
