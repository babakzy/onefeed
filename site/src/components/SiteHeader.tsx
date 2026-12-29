import { Link } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { repo } from '../lib/author'
import { GithubIcon } from './BrandIcons'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="page flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:gap-4 py-3">
        <Logo />
        <nav className="flex items-center gap-0.5 text-[14px] font-semibold">
          <Link to="/demo" className="nav-link">
            Demo
          </Link>
          <Link to="/docs" className="nav-link">
            <BookOpen className="hidden sm:block" size={15} strokeWidth={2.2} />
            Docs
          </Link>
          <ThemeToggle />
          <a
            href={repo.github}
            className="btn btn-dark ml-1.5 px-3.5 py-2"
            rel="noreferrer"
            target="_blank"
            aria-label="GitHub"
          >
            <GithubIcon size={15} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
