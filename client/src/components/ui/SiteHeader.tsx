import { Link } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6">
      <Link
        to="/"
        className="text-lg font-medium text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        MeetUp
      </Link>
      <ThemeToggle />
    </header>
  )
}
