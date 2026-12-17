const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '')

export const TOKEN_KEY = 'chirpy.token'
export const LOGOUT_EVENT = 'chirpy:logout'

interface ApiOptions extends RequestInit {
  authenticated?: boolean
}

export async function apiFetch(path: string, { authenticated = true, ...options }: ApiOptions = {}): Promise<Response> {
  const headers = new Headers(options.headers)
  const token = authenticated ? localStorage.getItem(TOKEN_KEY) : null

  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${apiUrl}${path}`, { ...options, headers })
  if (!response.ok) {
    if (response.status === 401 && token && localStorage.getItem(TOKEN_KEY) === token) {
      window.dispatchEvent(new Event(LOGOUT_EVENT))
    }

    const body: { error?: string } | null = await response.json().catch(() => null)
    throw new Error(body?.error ?? `HTTP ${response.status}`)
  }
  return response
}
