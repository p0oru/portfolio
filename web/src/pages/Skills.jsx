import { useSkills } from '../hooks/useSkills'
import { skillsMeta } from '../seo/pages'
import styles from './Skills.module.scss'

export const meta = skillsMeta

export default function Skills() {
  const { skills } = useSkills()
  return <div className="container page">
    <div className="page-intro"><h1>Technical skills</h1></div>
    <dl className={styles.list}>{Object.entries(skills).map(([category,items]) =>
      <div key={category}><dt>{category}</dt><dd>{items.map(s => s.name).join(', ')}</dd></div>
    )}</dl>
  </div>
}
