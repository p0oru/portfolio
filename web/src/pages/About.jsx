import { Link } from 'react-router'
import { useSettings } from '../hooks/useSettings'
import { aboutMeta } from '../seo/pages'
import styles from './About.module.scss'

export const meta = aboutMeta

const chapters = [
  { title: 'Research at ASU', text: 'At the AI Cloud Innovation Center, I work with researchers on the software behind their studies. For PROPEL, that meant turning a weekly check-in protocol into something students could complete and coaches could follow up on. For the Jane Goodall Institute, it meant going back to the paper when a database and a scan disagreed.', to: '/projects/field-record-evaluation/', label: 'Read the JGI field evaluation' },
  { title: 'Teaching web design', text: 'As a teaching assistant for CIS 300, I worked with Professor Paul McCarthy and reviewed students’ HTML and CSS assignments. During the same semester, I worked on video controls at Superstars WebApp, switching between students’ first websites and an Angular component library used across a product.' },
  { title: 'Running a home server', text: 'The first version of this portfolio lived on my Raspberry Pi 5 alongside a media server and a file browser. I wired a Git push to a deployment webhook. Owning both ends meant I could follow a change from the source file all the way to the machine serving it.', to: '/projects/home-server/', label: 'Read about the Raspberry Pi' }
]

export default function About() {
  const { settings } = useSettings()
  return (
    <>
      <section className={styles.hero}>
        <div className={'container ' + styles.heroInner}>
          <div className={styles.intro}>
            <p className="kicker">About me</p>
            <h1>Hi, I’m <em>Puru.</em></h1>
            <p>I study computer science at Arizona State University. I split my time between classes in Tempe, building research software at ASU’s AI Cloud Innovation Center, and writing little tools for my own laptop.</p>
            <div className={styles.actions}><Link to="/resume/">My résumé</Link><a href={'mailto:' + settings.email}>Email me</a></div>
          </div>
          <figure className={styles.portrait}><img src="/puru-portrait.webp" width="810" height="1080" alt="Puru Singh" /></figure>
        </div>
      </section>
      <section className={'container ' + styles.chapters}>
        <div className={styles.sectionTitle}><h2>Along <em>the way</em></h2><p>Research, teaching, and the machine that hosted my first portfolio.</p></div>
        <div className={styles.entries}>
          {chapters.map((c,i) => <details key={c.title} name="about-chapters" open={i === 0}>
            <summary>{c.title}</summary><div className={styles.story}><p>{c.text}</p>{c.to && <Link className="text-link" to={c.to}>{c.label}</Link>}</div>
          </details>)}
        </div>
      </section>
      <section className={styles.offHours}><div className={'container ' + styles.offHoursInner}>
        <h2>After <em>hours</em></h2>
        <div><p>I’m usually playing a game, watching a film, or following world politics. My watchlist leans toward science fiction. <cite>Interstellar</cite>, <cite>Inception</cite>, and the <cite>Dune</cite> films are favorites. I also follow <cite>One Piece</cite>.</p>
        <p>Some side projects start with a much smaller question. PlanePing came from wanting to know which plane I could hear overhead.</p>
        <Link className="text-link" to="/projects/planeping/">Read about PlanePing</Link></div>
      </div></section>
    </>
  )
}
