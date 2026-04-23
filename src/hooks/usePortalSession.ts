import { useEffect, useState } from 'react'

type SessionStatus = 'loading' | 'anonymous' | 'authenticated'

interface PortalUser {
  username: string
  fullName: string
}

interface PortalSession {
  status: SessionStatus
  user?: PortalUser
}

export function usePortalSession(): PortalSession {
  const [session, setSession] = useState<PortalSession>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    fetch('/portal/sharing/rest/portals/self?f=json', {
      credentials: 'include',
      signal: controller.signal,
    })
      .then(res => res.json())
      .then((json: { user?: { username?: string; fullName?: string } }) => {
        const username = json.user?.username
        if (username && username !== 'esri_anonymous') {
          setSession({
            status: 'authenticated',
            user: {
              username,
              fullName: json.user?.fullName ?? username,
            },
          })
        } else {
          setSession({ status: 'anonymous' })
        }
      })
      .catch(err => {
        if ((err as Error).name !== 'AbortError') {
          setSession({ status: 'anonymous' })
        }
      })

    return () => controller.abort()
  }, [])

  return session
}
