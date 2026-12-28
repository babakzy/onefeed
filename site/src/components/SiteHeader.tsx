import { Link } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { repo } from '../lib/author'
import { GithubIcon } from './BrandIcons'
import { Logo } from './Logo'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="page flex items-center justify-between gap-4 py-3.5">
        <Logo />
        <nav className="flex items-center gap-1.5 text-[14px] font-semibold">
          <Link
            to="/demo"
            className="rounded-full px-3 py-2 no-underline hover:bg-wash"
          >
            Demo
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 no-underline hover:bg-wash"
          >
            <BookOpen size={15} strokeWidth={2.2} />
            Docs
          </Link>
          <a
            href={repo.github}
            className="btn btn-dark ml-1 px-3.5 py-2"
            rel="noreferrer"
            target="_blank"
          >
            <GithubIcon size={15} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
