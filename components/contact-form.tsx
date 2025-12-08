'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { z } from 'zod'
import { sendEmail } from '@/lib/actions'
import { ContactFormSchema } from '@/lib/schemas'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'

type Inputs = z.infer<typeof ContactFormSchema>

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<Inputs>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: ''
    }
  })

  const processForm: SubmitHandler<Inputs> = async data => {
    const result = await sendEmail(data)

    if (result.error) {
      toast.error('An error occurred! Please try again.')
      return
    }

    toast.success('Message sent successfully!')
    reset()
  }

  return (
    <section className='relative isolate'>
      <div className='relative'>
        <form
          onSubmit={handleSubmit(processForm)}
          className='mt-16 lg:flex-auto'
          noValidate
        >
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
            <div>
              <Input
                {...register('name')}
                type='text'
                name='name'
                id='name'
                placeholder='Name'
                autoComplete='given-name'
              />

              {errors.name?.message && (
                <p className='mt-2 ml-1 text-sm text-rose-400'>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <Input
                {...register('email')}
                type='text'
                name='email'
                id='email'
                placeholder='Email'
                autoComplete='email'
              />

              {errors.email?.message && (
                <p className='mt-2 ml-1 text-sm text-rose-400'>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className='sm:col-span-2'>
              <Textarea
                {...register('message')}
                rows={4}
                placeholder='Message'
              />

              {errors.message?.message && (
                <p className='mt-2 ml-1 text-sm text-rose-400'>
                  {errors.message.message}
                </p>
              )}
            </div>
          </div>

          <div className='mt-6'>
            <Button
              type='submit'
              disabled={isSubmitting}
              className='w-full disabled:opacity-50'
            >
              {isSubmitting ? 'Submitting...' : 'Contact Me'}
            </Button>
          </div>

          <p className='text-muted-foreground mt-4 text-xs'>
            By submitting this form, you agree to the{' '}
            <Link href='/privacy' className='font-bold underline'>
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>
    </section>
  )
}

export default ContactForm
