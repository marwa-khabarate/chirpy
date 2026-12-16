import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../api/client'
import { postsKey } from './usePosts'

export function useToggleLike() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await apiFetch(`/posts/${encodeURIComponent(id)}/like`, { method: 'POST' })
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: postsKey }),
  })
}
