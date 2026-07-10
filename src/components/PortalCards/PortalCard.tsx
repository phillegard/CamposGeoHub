import styles from './PortalCards.module.css'

interface PortalCardProps {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  external?: boolean
  thumbnail?: { webp?: string; src: string; alt: string }
}

export function PortalCard({
  title,
  description,
  href,
  icon,
  external,
  thumbnail,
}: PortalCardProps) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  const cardClass = thumbnail
    ? `${styles.card} ${styles.featuredCard}`
    : styles.card

  return (
    <a
      href={href}
      className={cardClass}
      aria-label={`Open ${title}`}
      {...externalProps}
    >
      {thumbnail && (
        <div className={styles.cardThumb}>
          <picture>
            {thumbnail.webp && <source srcSet={thumbnail.webp} type="image/webp" />}
            <img src={thumbnail.src} alt={thumbnail.alt} loading="lazy" />
          </picture>
        </div>
      )}
      <div className={styles.cardBody}>
        <div className={styles.cardIcon}>{icon}</div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
        <span className={styles.cardCta}>
          Open
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
            <path d="M3.333 8h9.334M8 3.333L12.667 8 8 12.667" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </a>
  )
}
