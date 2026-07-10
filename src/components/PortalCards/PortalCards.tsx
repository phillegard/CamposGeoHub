import { PortalCard } from './PortalCard'
import styles from './PortalCards.module.css'

const GalleryIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const GroupsIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 19c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 19c0-2.21 1.343-4 3-4s3 1.79 3 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ContentIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 13h8M8 17h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const OrganizationIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 21h18M5 21V7l7-4 7 4v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="9" y="9" width="2" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="9" width="2" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="9" y="13" width="2" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="13" width="2" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="9" y="17" width="2" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="17" width="2" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const DashboardsIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="8" height="10" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="3" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="11" width="8" height="10" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="3" y="15" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const SurveyIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M9 4H6a2 2 0 00-2 2v13a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="9" y="3" width="6" height="3" rx="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 12l2 2 4-4M8 17h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const portalLinks = [
  {
    title: 'Gallery',
    description: 'Browse interactive maps, web applications, and data visualizations shared across the organization.',
    href: '/portal/home/gallery.html',
    icon: <GalleryIcon />,
  },
  {
    title: 'Groups',
    description: 'Collaborate with team members and access shared content within your project groups.',
    href: '/portal/home/groups.html',
    icon: <GroupsIcon />,
  },
  {
    title: 'Content',
    description: 'Manage your maps, layers, and applications. Upload, organize, and share your geospatial content.',
    href: '/portal/home/content.html',
    icon: <ContentIcon />,
  },
  {
    title: 'Organization',
    description: 'View organization settings, members, and administrative resources.',
    href: '/portal/home/organization.html',
    icon: <OrganizationIcon />,
  },
  {
    title: 'Dashboards',
    description: 'Access real-time dashboards with charts, gauges, and maps to monitor key metrics.',
    href: '/portal/apps/dashboards/',
    icon: <DashboardsIcon />,
  },
]

const appLinks = [
  {
    title: 'Campos Survey',
    description: 'Field data collection web app for survey operations and planning.',
    href: 'https://cepcgis.camposepc.com/apps/campossurvey/',
    icon: <SurveyIcon />,
    external: true,
    thumbnail: {
      webp: `${import.meta.env.BASE_URL}campos-survey-thumb.webp`,
      src: `${import.meta.env.BASE_URL}campos-survey-thumb.png`,
      alt: 'Campos Survey web app showing a U.S. county coverage map',
    },
  },
]

export function PortalCards() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <span className="eyebrow">GeoHub · Portal Sections</span>
        <h2 className={styles.sectionTitle}>Quick Access</h2>
        <p className={styles.sectionSubtitle}>
          Navigate to the portal sections you need
        </p>
        <div className={styles.grid}>
          {portalLinks.map((link) => (
            <PortalCard key={link.title} {...link} />
          ))}
        </div>
        <div className={styles.appRow}>
          {appLinks.map((link) => (
            <PortalCard key={link.title} {...link} />
          ))}
        </div>
      </div>
    </section>
  )
}
