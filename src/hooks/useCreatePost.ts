import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../api/client'
import type { Post } from '../types'
import { postsKey } from './usePosts'

export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (content: string): Promise<Post> => {
      const response = await apiFetch('/posts', {
        method: 'POST',
        body: JSON.stringify({ content }),
      })
      return response.json()
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: postsKey }),
  })
}
