import { z } from 'zod'

export const ContactSchema = z.object({
  email: z.email('Adresse e-mail invalide'),
  message: z.string().trim().min(10, 'Le message doit contenir au moins 10 caractères'),
  newsletter: z.boolean().default(false),
})

export type Contact = z.infer<typeof ContactSchema>
export type ContactInput = z.input<typeof ContactSchema>
