import { z } from 'zod'

export const RegisterSchema = z.object({
  username: z.string()
    .trim()
    .min(3, 'Saisissez au moins 3 caractères.')
    .max(20, 'Saisissez au plus 20 caractères.')
    .regex(/^[a-z0-9_]+$/i, 'Utilisez des lettres, des chiffres ou le caractère _.'),
  displayName: z.string()
    .trim()
    .min(1, 'Saisissez votre nom affiché.')
    .max(40, 'Saisissez au plus 40 caractères.'),
  password: z.string().min(6, 'Saisissez au moins 6 caractères.'),
})

export type RegisterInput = z.input<typeof RegisterSchema>
