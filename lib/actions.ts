'use server'

import { Resend } from 'resend'
import type z from 'zod'
import ContactFormEmail from '@/emails/contact-form-email'
import { ContactFormSchema } from './schemas'

type ContactFormInputs = z.infer<typeof ContactFormSchema>
const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail(data: ContactFormInputs) {
  const result = ContactFormSchema.safeParse(data)

  if (result.error) {
    return { error: result.error.format() }
  }

  try {
    const { name, email, message } = result.data
    const { data, error } = await resend.emails.send({
      from: 'Arun <hello@updates.arungurung.dev>',
      to: [email],
      cc: 'hello@arungurung.dev',
      subject: 'Contact Form Submission',
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      react: ContactFormEmail({ name, email, message })
    })

    if (!data || error) {
      console.error(error)
      throw new Error('Failed to send email')
    }

    return { success: true }
  } catch (error) {
    console.error(error)
    return { error }
  }
}
