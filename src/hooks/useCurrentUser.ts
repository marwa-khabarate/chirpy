import { useQuery } from '@tanstack/react-query'
import { apiFetch } from '../api/client'
import type { User } from '../types'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['current-user'],
    enabled: Boolean(import.meta.env.VITE_DEV_TOKEN),
    retry: false,
    queryFn: async ({ signal }): Promise<User> => {
      const response = await apiFetch('/auth/me', { signal })
      return response.json()
    },
  })
}
