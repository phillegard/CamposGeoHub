import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className="eyebrow">Campos EPC · GIS Portal</span>
        <h1 className={styles.title}>
          Campos <span className={styles.titleAccent}>GeoHub</span>
        </h1>
        <p className={styles.subtitle}>
          Your central platform for geographic data, interactive maps, and spatial analysis tools.
          Access project maps, dashboards, and geospatial content across the organization.
        </p>
        <div className={styles.actions}>
          <a href="#quick-access" className={styles.primaryButton}>
            Explore
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
              <path d="M9 3.75v10.5M3.75 9L9 14.25 14.25 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
      <div className={styles.pattern} aria-hidden="true" />
      <div className={styles.scrollCue} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Explore</span>
      </div>
    </section>
  )
}
