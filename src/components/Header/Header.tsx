import { useState, useEffect } from 'react'
import styles from './Header.module.css'
import { usePortalSession } from '../../hooks/usePortalSession'
import { UserMenu } from './UserMenu'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const session = usePortalSession()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className={styles.header} data-scrolled={isScrolled}>
      <div className={styles.container}>
        <a href={import.meta.env.BASE_URL} className={styles.logo}>
          <img
            src={`${import.meta.env.BASE_URL}campos-logo-epc-yellow.svg`}
            alt="Campos EPC"
            className={styles.logoImage}
          />
        </a>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <a
            href="https://camposepc.com"
            className={styles.navLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Campos EPC
          </a>
          <a href="/portal/home/gallery.html" className={styles.navLink}>
            Gallery
          </a>
          {session.status === 'authenticated' && session.user ? (
            <UserMenu fullName={session.user.fullName} username={session.user.username} />
          ) : (
            <a href="/portal/home/signin.html" className={styles.navLinkCta}>
              Sign In
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                <path d="M3.333 8h9.334M8 3.333L12.667 8 8 12.667" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </nav>

        <button
          className={styles.menuButton}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          <span className={`${styles.menuIcon} ${isMenuOpen ? styles.menuIconOpen : ''}`} />
        </button>
      </div>
    </header>
  )
}
