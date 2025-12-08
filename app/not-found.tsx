import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const NotFound = () => {
  return (
    <section className='pt-40 pb-24'>
      <div className='min-h-full px-4 sm:px-6 sm:py-24 md:grid md:place-items-center'>
        <div className='mx-auto max-w-max'>
          <main className='sm:flex'>
            <p className='text-muted-foreground text-4xl font-bold tracking-tight'>
              404
            </p>
            <div className='sm:ml-6'>
              <div className='sm:border-l sm:border-gray-200 sm:pl-6'>
                <h1 className='text-3xl font-bold tracking-tight sm:text-5xl'>
                  Page not found
                </h1>
                <p className='text-muted-foreground mt-1 text-base'>
                  Please check the URL in the address bar and try again.
                </p>
              </div>
              <div className='mt-10 flex space-x-3 sm:border-l sm:border-transparent'>
                <Link
                  href='/'
                  className='bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center rounded-md px-4 py-2 text-sm font-medium'
                >
                  <ArrowLeft className='h-5 w-5' />
                  <span className='ml-2'>Go back home</span>
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  )
}

export default NotFound
