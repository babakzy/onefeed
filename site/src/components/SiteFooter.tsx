import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'

import { author, repo } from '../lib/author'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="page flex flex-col gap-6 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <p className="m-0 max-w-[22rem] text-[13px] leading-relaxed text-mute">
            Open source. Runs on your machine. Your agents, your interface, your
            rules.
          </p>
          <p className="m-0 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-mute">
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
              target="_blank"
            >
              <GithubIcon size={13} />
              GitHub
            </a>
            <a
              href={repo.license}
              className="no-underline hover:text-ink"
              rel="noreferrer"
              target="_blank"
            >
              Apache-2.0
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={author.site}
            className="group inline-flex items-center gap-3 no-underline"
            rel="noreferrer"
            target="_blank"
          >
            <img
              src={author.photo}
              alt=""
              width={36}
              height={36}
              className="avatar h-9 w-9 rounded-full"
            />
            <span>
              <span className="flex items-center gap-1 text-[14px] font-semibold text-ink">
                {author.name}
                <ArrowUpRight
                  size={13}
                  strokeWidth={2.2}
                  className="text-faint transition-colors group-hover:text-ink"
                />
              </span>
              <span className="block text-[12px] text-mute">{author.siteLabel}</span>
            </span>
          </a>
          <p className="m-0 flex items-center gap-1">
            <a
              href={author.github}
              aria-label="GitHub"
              className="icon-btn"
              rel="noreferrer"
              target="_blank"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href={author.linkedin}
              aria-label="LinkedIn"
              className="icon-btn"
              rel="noreferrer"
              target="_blank"
            >
              <LinkedinIcon size={14} />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
