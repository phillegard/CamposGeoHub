import styles from './About.module.css'

export function About() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.copy}>
          <span className="eyebrow">About the Platform</span>
          <h2 className={styles.title}>About GeoHub</h2>
          <p className={styles.text}>
            Campos GeoHub is our enterprise geographic information system (GIS) portal,
            powered by ArcGIS Enterprise. It provides a centralized platform for creating,
            managing, and sharing maps, applications, and spatial data across the organization.
          </p>
          <p className={styles.text}>
            Whether you need to visualize project locations, analyze spatial data, or
            collaborate on mapping projects, GeoHub gives you the tools to make informed
            decisions with geographic context.
          </p>
        </div>

        <div className={styles.featureDivider} />

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <h3 className={styles.featureTitle}>Interactive Maps</h3>
            <p className={styles.featureText}>
              Create and share dynamic web maps with real-time data layers.
            </p>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 14l4-4 4 4 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className={styles.featureTitle}>Data Analysis</h3>
            <p className={styles.featureText}>
              Perform spatial analysis and generate insights from your data.
            </p>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className={styles.featureTitle}>Data Management</h3>
            <p className={styles.featureText}>
              Securely store and manage geospatial data with version control.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
