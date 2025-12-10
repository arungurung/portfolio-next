import Link from 'next/link'
import { getProjects } from '@/lib/projects'
import Projects from './projects'

const RecentProjects = async () => {
  const projects = await getProjects(4)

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
