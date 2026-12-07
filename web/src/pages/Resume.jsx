import { useExperience } from '../hooks/useExperience'
import { useEducation } from '../hooks/useEducation'
import { useSettings } from '../hooks/useSettings'
import { resumeMeta } from '../seo/pages'
import styles from './Resume.module.scss'

export const meta = resumeMeta
const month = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
function dateLabel(date) { return date ? month.format(new Date(date + '-01T00:00:00Z')) : 'Present' }

export default function Resume() {
  const { experience } = useExperience()
  const { education } = useEducation()
  const { settings } = useSettings()
  return (
    <div className={'container page ' + styles.wrap}>
      <header className={styles.heading}>
        <div><p className="kicker">{settings.name}</p><h1>Résumé</h1></div>
        <a className={'btn ' + styles.download} href="https://puru.live/downloads/resume.pdf">Download résumé PDF</a>
        <p className={styles.printContact}>{settings.email} · puru.live</p>
      </header>
      <section className={styles.section}><h2>Experience</h2><div>
        {experience.map(item => <article key={item.id} className={styles.entry}>
          <p className={styles.meta}>{dateLabel(item.start_date)} – {dateLabel(item.end_date)}</p>
          <h3>{item.role}</h3><p className={styles.company}>{item.company}</p><p>{item.description}</p>
        </article>)}
      </div></section>
      <section className={styles.section}><h2>Education</h2><div>
        {education.map(item => <article key={item.id} className={styles.entry}>
          <p className={styles.meta}>{dateLabel(item.start_date)} – {dateLabel(item.end_date)}</p>
          <h3>{item.degree} in {item.field}</h3><p className={styles.company}>{item.institution} · Ira A. Fulton Schools of Engineering</p>
          <p>{item.gpa} cumulative GPA through {item.gpa_term}. {item.honors.join('. ')}.</p>
          <h4>Selected coursework</h4><p>{item.coursework.join(', ')}.</p>
        </article>)}
      </div></section>
      <section className={styles.section}><h2>Certification</h2><div><h3>Programming with JavaScript</h3><p>Meta via Coursera, 2024</p></div></section>
    </div>
  )
}
