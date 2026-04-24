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

const OAUTH_TIMEOUT_MS = 4000

export function usePortalSession(): PortalSession {
  const [session, setSession] = useState<PortalSession>({ status: 'loading' })

  useEffect(() => {
    const clientId = import.meta.env.VITE_PORTAL_OAUTH_CLIENT_ID
    if (!clientId) {
      setSession({ status: 'anonymous' })
      return
    }

    const callbackUrl =
      `${window.location.origin}${import.meta.env.BASE_URL}oauth-callback.html`
    const authorizeUrl =
      `/portal/sharing/oauth2/authorize` +
      `?client_id=${encodeURIComponent(clientId)}` +
      `&response_type=token` +
      `&redirect_uri=${encodeURIComponent(callbackUrl)}` +
      `&expiration=20160`

    const iframe = document.createElement('iframe')
    iframe.style.cssText = 'display:none;position:absolute;width:0;height:0'

    let settled = false
    let mounted = true
    const abort = new AbortController()

    const removeIframe = () => {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe)
    }

    const onMessage = (event: MessageEvent) => {
      if (settled || event.origin !== window.location.origin) return
      if (!event.data || event.data.type !== 'geohub-oauth-callback') return

      settled = true
      clearTimeout(timer)
      window.removeEventListener('message', onMessage)
      removeIframe()

      const token = event.data.access_token as string | null
      if (!token || event.data.error) {
        if (mounted) setSession({ status: 'anonymous' })
        return
      }

      fetch(
        `/portal/sharing/rest/portals/self?f=json&token=${encodeURIComponent(token)}`,
        { signal: abort.signal },
      )
        .then(res => res.json())
        .then((json: { user?: { username?: string; fullName?: string } }) => {
          if (!mounted) return
          const username = json.user?.username
          if (username && username !== 'esri_anonymous') {
            setSession({
              status: 'authenticated',
              user: { username, fullName: json.user?.fullName ?? username },
            })
          } else {
            setSession({ status: 'anonymous' })
          }
        })
        .catch(err => {
          if (mounted && (err as Error).name !== 'AbortError') {
            setSession({ status: 'anonymous' })
          }
        })
    }

    // eslint-disable-next-line prefer-const
    let timer = window.setTimeout(() => {
      if (!settled) {
        settled = true
        window.removeEventListener('message', onMessage)
        removeIframe()
        if (mounted) setSession({ status: 'anonymous' })
      }
    }, OAUTH_TIMEOUT_MS)

    window.addEventListener('message', onMessage)
    document.body.appendChild(iframe)
    iframe.src = authorizeUrl

    return () => {
      mounted = false
      settled = true
      clearTimeout(timer)
      abort.abort()
      window.removeEventListener('message', onMessage)
      removeIframe()
    }
  }, [])

  return session
}
