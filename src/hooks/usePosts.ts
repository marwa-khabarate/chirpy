import { useEffect, useState } from 'react'
import { apiFetch } from '../api/client'
import type { ApiPost } from '../api/posts'

export function usePosts() {
  const [posts, setPosts] = useState<ApiPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await apiFetch('/posts', { signal: controller.signal })
        const result: ApiPost[] = await response.json()
        if (!controller.signal.aborted) setPosts(result)
      } catch (cause) {
        if (!controller.signal.aborted) {
          setError(cause instanceof Error ? cause : new Error('Chargement impossible'))
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void load()
    return () => controller.abort()
  }, [])

  return { posts, loading, error }
}
