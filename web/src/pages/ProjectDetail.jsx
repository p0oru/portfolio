import { useParams, Link } from 'react-router'
import { marked } from 'marked'
import WorkPreview from '../components/ProjectCard/WorkPreview'
import { useProject } from '../hooks/useProjects'
import { projectMeta } from '../seo/pages'
import NotFound from './NotFound'
import styles from './ProjectDetail.module.scss'

export function meta({ params }) { return projectMeta(params.slug) }

export default function ProjectDetail() {
  const { slug } = useParams()
  const { project } = useProject(slug)
  if (!project) return <NotFound />
  return (
    <article className={'container page ' + styles.wrap}>
      <Link to="/projects/" className="text-link">All projects</Link>
      <div className={styles.heading}>
        <p className="kicker">{project.tagline}</p>
        <h1>{project.title}</h1>
        <p className={styles.summary}>{project.short_desc}</p>
        {project.slug === 'offline-convert' && (
          <div className={styles.download}>
            <a className="btn" href="https://puru.live/downloads/offline-convert.exe">Download for Windows</a>
            <p>64-bit Windows 10 or 11 · 82 MB</p>
          </div>
        )}
      </div>
      {project.featured && <WorkPreview project={project} />}
      <div className={styles.columns}>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: marked.parse(project.long_desc) }} />
        <aside><h2>Built with</h2><p>{project.tech_stack.join(', ')}</p>
        </aside>
      </div>
    </article>
  )
}
