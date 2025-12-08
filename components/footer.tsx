import { GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react'

const navigationItems = [
  {
    name: 'GitHub',
    href: 'https://github.com/Arungurung',
    icon: GithubIcon
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arun-gurung-927b6215b/',
    icon: LinkedinIcon
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/ArunGurungDev',
    icon: TwitterIcon
  }
]

const Footer = () => {
  return (
    <footer className='py-1'>
      <div className='container max-w-3xl'>
        <div className='md:flex md:items-center md:justify-between'>
          <div className='flex justify-center space-x-6 md:order-2'>
            {navigationItems.map(item => (
              <a
                key={item.name}
                target='_blank'
                rel='noreferrer noopener'
                href={item.href}
                className='text-muted-foreground hover:text-foreground'
              >
                <span className='sr-only'>{item.name}</span>
                <item.icon aria-hidden='true' className='size-5' />
              </a>
            ))}
          </div>
          <div className='mt-8 md:order-1 md:mt-0'>
            <p className='text-muted-foreground text-center text-xs leading-5'>
              &copy; {new Date().getFullYear()} Arun Gurung. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
