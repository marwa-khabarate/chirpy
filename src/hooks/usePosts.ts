import { useQuery } from '@tanstack/react-query'
import { apiFetch } from '../api/client'
import type { Post } from '../types'

export const postsKey = ['posts'] as const

export function usePosts() {
  return useQuery({
    queryKey: postsKey,
    queryFn: async ({ signal }): Promise<Post[]> => {
      const response = await apiFetch('/posts', { signal })
      return response.json()
    },
  })
}
