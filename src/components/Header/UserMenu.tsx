import { useEffect, useRef, useState } from 'react'
import styles from './UserMenu.module.css'

interface UserMenuProps {
  fullName: string
  username: string
}

export function UserMenu({ fullName, username }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const signOutUrl =
    `/portal/sharing/rest/portals/self/signout?redirect_uri=${encodeURIComponent(window.location.href)}`

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <button
        className={styles.pill}
        onClick={() => setOpen(prev => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {fullName}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className={open ? styles.chevronOpen : undefined}
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className={styles.dropdown} role="menu">
          <a
            href="/portal/home/"
            className={styles.item}
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            My Portal
          </a>
          <a
            href={`/portal/home/user.html?user=${encodeURIComponent(username)}`}
            className={styles.item}
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            My Profile
          </a>
          <a
            href={signOutUrl}
            className={`${styles.item} ${styles.signOut}`}
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            Sign Out
          </a>
        </div>
      )}
    </div>
  )
}
