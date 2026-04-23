import styles from './PortalCards.module.css'

interface PortalCardProps {
  title: string
  description: string
  href: string
  icon: React.ReactNode
}

export function PortalCard({ title, description, href, icon }: PortalCardProps) {
  return (
    <a href={href} className={styles.card} aria-label={`Open ${title}`}>
      <div className={styles.cardIcon}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      <span className={styles.cardCta}>
        Open
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
          <path d="M3.333 8h9.334M8 3.333L12.667 8 8 12.667" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  )
}
