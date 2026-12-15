import { z } from 'zod'

export const MAX_POST_LENGTH = 280

export const PostSchema = z.object({
  content: z.string()
    .max(MAX_POST_LENGTH, `Maximum ${MAX_POST_LENGTH} caractères`)
    .trim()
    .min(1, 'Le contenu ne peut pas être vide'),
})
