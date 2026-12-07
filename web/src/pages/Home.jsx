import { useState } from 'react'
import { Link } from 'react-router'
import WorkPreview from '../components/ProjectCard/WorkPreview'
import { useProjects } from '../hooks/useProjects'
import { homeMeta } from '../seo/pages'
import styles from './Home.module.scss'

export const meta = homeMeta

export default function Home() {
  const { projects } = useProjects()
  const featured = projects.filter(project => project.featured)
  const [selected, setSelected] = useState(featured[0].slug)
  const active = featured.find(project => project.slug === selected)
  return (
    <>
      <section className={'container ' + styles.intro}>
        <div>
          <p className="kicker">Software engineer · Tempe, Arizona</p>
          <h1>Puru <em>Singh.</em></h1>
        </div>
        <div className={styles.statement}>
          <p>I build software for research teams at ASU’s AI Cloud Innovation Center. Lately, that’s meant student wellbeing studies and handwritten chimpanzee field records.</p>
          <Link to="/about/" className="text-link">More about me</Link>
        </div>
      </section>
      <section className={styles.work} aria-labelledby="selected-work">
        <div className="container">
          <div className={styles.workTitle}><h2 id="selected-work">Selected <em>work</em></h2><Link className="text-link" to="/projects/">All projects</Link></div>
          <div className={styles.gallery}>
            <div className={styles.choices} role="group" aria-label="Choose a project to preview" data-needs-js>
              {featured.map(project => (
                <button type="button" key={project.slug} aria-pressed={selected === project.slug} aria-controls="project-preview" onClick={() => setSelected(project.slug)}>
                  <small>{project.tagline}</small><span>{project.title}</span>
                </button>
              ))}
            </div>
            <div id="project-preview" aria-live="polite" className={styles.preview}>
              <div key={active.slug}>
                <WorkPreview project={active} />
                <div className={styles.caption}><p>{active.short_desc}</p><Link to={'/projects/' + active.slug + '/'} aria-label={'Read about ' + active.title}>Read project</Link></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
