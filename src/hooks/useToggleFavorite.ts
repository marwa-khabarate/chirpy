import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../api/client'
import { postsKey } from './usePosts'

export function useToggleFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await apiFetch(`/posts/${encodeURIComponent(id)}/favorite`, { method: 'POST' })
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: postsKey }),
  })
}
