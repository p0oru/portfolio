import { Outlet, useLocation } from 'react-router'
import Navigation from './Navigation'
import { useSettings } from '../../hooks/useSettings'
import styles from './Layout.module.scss'

export default function Layout() {
  const { pathname } = useLocation()
  const { settings } = useSettings()
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <Navigation key={'navigation:' + pathname} email={settings.email} />
      <main key={pathname} id="main-content" className={styles.main}><Outlet /></main>
      <footer className={styles.footer}>
        <div className={'container ' + styles.footerInner}>
          <span>© {new Date().getFullYear()} Puru Singh</span>
          <div><a href={'mailto:' + settings.email}>{settings.email}</a><a href={settings.github_url}>GitHub</a><a href={settings.linkedin_url}>LinkedIn</a></div>
        </div>
      </footer>
    </div>
  )
}
