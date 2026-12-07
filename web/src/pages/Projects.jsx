import { Link } from 'react-router'
import { useProjects } from '../hooks/useProjects'
import ProjectCard from '../components/ProjectCard/ProjectCard'
import { projectsMeta } from '../seo/pages'
import styles from './Projects.module.scss'

export const meta = projectsMeta

export default function Projects() {
  const { projects } = useProjects()
  return (
    <div className="container page">
      <div className="page-intro"><h1>Projects</h1></div>
      <div className={styles.featured}>{projects.filter(p => p.featured).map(p => <ProjectCard key={p.slug} project={p} />)}</div>
      <section className={styles.archive}>
        <h2>More work</h2>
        {projects.filter(p => !p.featured).map(p => (
          <Link className={styles.row} to={'/projects/' + p.slug + '/'} key={p.slug}>
            <h3>{p.title}</h3><p>{p.short_desc}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
