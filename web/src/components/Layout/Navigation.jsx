import { NavLink } from 'react-router'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import styles from './Layout.module.scss'

const links = [['/projects/', 'Projects'], ['/about/', 'About'], ['/resume/', 'Résumé']]

export default function Navigation({ email }) {
  const [open, setOpen] = useState(false)
  return (
    <header className={styles.header} onKeyDown={e => {
      if (open && e.key === 'Escape') {
        setOpen(false)
        e.currentTarget.querySelector('button').focus()
      }
    }}>
      <div className={'container ' + styles.bar}>
        <NavLink to="/" aria-label="Puru Singh, home" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">ps</span> puru.live
        </NavLink>
        <button data-needs-js className={styles.menuButton} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={styles.nav} data-open={open}>
          {links.map(([to,label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <a className={styles.contact} href={'mailto:' + email}>Get in touch</a>
        </nav>
      </div>
    </header>
  )
}
