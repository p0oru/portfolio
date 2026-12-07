import styles from './WorkPreview.module.scss'

export default function WorkPreview({ project }) {
  if (project.slug === 'propel') {
    return (
      <figure className={styles.propel}>
        <img src="/work/propel-checkin.webp" width="1280" height="860" alt="PROPEL weekly check-in screen with a question about belonging at ASU." />
      </figure>
    )
  }
  if (project.slug === 'field-record-evaluation') {
    return (
      <figure className={styles.study}>
        <figcaption>Kasekela Tiki sheets</figcaption>
        <div className={styles.stat}><strong>~95%</strong><span>Recorded presence time captured</span></div>
        <div className={styles.track}><i style={{width:'95%'}} /></div>
        <div className={styles.stat}><strong>&gt;99%</strong><span>Reported presence time supported by the sheets</span></div>
        <div className={styles.track}><i style={{width:'99%'}} /></div>
      </figure>
    )
  }
  if (project.slug === 'offline-convert') {
    return (
      <figure className={styles.formats}>
        <figcaption>Offline Convert</figcaption>
        <table><thead><tr><th>Source file</th><th>Output</th></tr></thead>
          <tbody><tr><td>Word document</td><td>PDF</td></tr>
          <tr><td>MP4 video</td><td>Audio track</td></tr>
          <tr><td>Multipage PDF</td><td>Image archive</td></tr></tbody>
        </table>
      </figure>
    )
  }
  return null
}
