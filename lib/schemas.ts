import { z } from 'zod'

export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, { message: 'Name must be at least 2 characters' }),
  email: z.email('Invalid email address').min(1, 'Email is required'),
  message: z.string().min(1, 'Message is required')
})
