import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../api/client'
import { postsKey } from './usePosts'

export function useEditPost(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (content: string) => {
      await apiFetch(`/posts/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ content }),
      })
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: postsKey }),
  })
}
