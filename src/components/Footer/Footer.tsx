import styles from './Footer.module.css'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <a href={import.meta.env.BASE_URL} className={styles.logo}>
            <img
              src={`${import.meta.env.BASE_URL}campos-yellow.svg`}
              alt="Campos"
              className={styles.logoIcon}
            />
            <span>Campos GeoHub</span>
          </a>
          <span className={`eyebrow ${styles.brandEyebrow}`}>Enterprise GIS</span>
          <p className={styles.brandText}>
            Enterprise geographic information system portal for Campos EPC.
          </p>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <h4 className={styles.linkGroupTitle}>Portal</h4>
            <ul className={styles.linkList}>
              <li><a href="/portal/home/gallery.html">Gallery</a></li>
              <li><a href="/portal/home/groups.html">Groups</a></li>
              <li><a href="/portal/home/content.html">Content</a></li>
              <li><a href="/portal/home/organization.html">Organization</a></li>
              <li><a href="/portal/apps/dashboards/">Dashboards</a></li>
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkGroupTitle}>Company</h4>
            <ul className={styles.linkList}>
              <li>
                <a href="https://camposepc.com" target="_blank" rel="noopener noreferrer">
                  Campos EPC Website
                </a>
              </li>
              <li>
                <a href="https://camposepc.com/about" target="_blank" rel="noopener noreferrer">
                  About Us
                </a>
              </li>
              <li>
                <a href="https://camposepc.com/contact" target="_blank" rel="noopener noreferrer">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkGroupTitle}>Resources</h4>
            <ul className={styles.linkList}>
              <li>
                <a href="https://enterprise.arcgis.com/en/portal/latest/use/" target="_blank" rel="noopener noreferrer">
                  Help &amp; Support
                </a>
              </li>
              <li>
                <a href="https://camposepc.com/contact" target="_blank" rel="noopener noreferrer">
                  Report an Issue
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            &copy; {currentYear} Campos EPC. All rights reserved.
          </p>
          <p className={styles.buildInfo}>
            v1.0 · Built with ArcGIS Enterprise
          </p>
        </div>
      </div>
    </footer>
  )
}
