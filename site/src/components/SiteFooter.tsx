import { Link } from '@tanstack/react-router'

import { repo } from '../lib/author'
import { GithubIcon } from './BrandIcons'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 max-w-[20rem] text-[12px] leading-relaxed text-faint">
          Open source. Runs on your machine. Your agents, your interface, your rules.
        </p>
        <p className="m-0 flex flex-wrap items-center gap-4 text-[12px] text-mute">
          <Link to="/demo" className="no-underline hover:text-ink">
            Demo
          </Link>
          <Link to="/docs" className="no-underline hover:text-ink">
            Docs
          </Link>
          <a
            href={repo.github}
            className="inline-flex items-center gap-1.5 no-underline hover:text-ink"
            rel="noreferrer"
          >
            <GithubIcon size={13} />
            GitHub
          </a>
          <a
            href={repo.license}
            className="no-underline hover:text-ink"
            rel="noreferrer"
          >
            Apache-2.0
          </a>
        </p>
      </div>
    </footer>
  )
}
