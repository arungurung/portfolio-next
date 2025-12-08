import Link from 'next/link'
import ThemeToggle from './theme-toggle'

const Header = () => {
  return (
    <header className='bg-background/75 background fixed inset-x-0 top-0 z-50 py-1'>
      <nav className='container flex max-w-3xl items-center justify-between'>
        <Link href='/' className='font-serif text-2xl font-bold'>
          AG
        </Link>

        <ul className='text-muted-foreground flex items-center gap-6 text-sm font-light'>
          <li className='hover:text-foreground transition-colors'>
            <Link href='/posts'>Posts</Link>
          </li>
          <li className='hover:text-foreground transition-colors'>
            <Link href='/projects'>Projects</Link>
          </li>
          <li className='hover:text-foreground transition-colors'>
            <Link href='/contact'>Contact</Link>
          </li>
        </ul>

        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Header
