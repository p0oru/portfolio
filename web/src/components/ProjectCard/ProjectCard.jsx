import { Link } from 'react-router'
import WorkPreview from './WorkPreview'
import styles from './ProjectCard.module.scss'

export default function ProjectCard({ project }) {
  return (
    <Link to={'/projects/' + project.slug + '/'} className={styles.card}>
      <WorkPreview project={project} />
      <p className={styles.meta}>{project.tagline}</p>
      <h3>{project.title}</h3>
      <p>{project.short_desc}</p>
    </Link>
  )
}
