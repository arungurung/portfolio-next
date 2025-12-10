import Projects from '@/components/projects'
import { getProjects } from '@/lib/projects'

const ProjectsPage = async () => {
  const projects = await getProjects()

  return (
    <section className='pt-40 pb-24'>
      <div className='container max-w-3xl'>
        <h1 className='title mb-12'>Projects</h1>

        {projects && projects.length > 0 && <Projects projects={projects} />}
        {(!projects || projects.length === 0) && (
          <p className='text-muted-foreground text-center'>
            No projects found.
          </p>
        )}
      </div>
    </section>
  )
}

export default ProjectsPage
