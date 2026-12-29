import { Link } from '@tanstack/react-router'
import {
  BookOpen,
  Bot,
  FileCode,
  LayoutList,
  Map,
  Palette,
  Rss,
  Server,
} from 'lucide-react'
import type { ReactNode } from 'react'

import { docPages } from '../lib/docs'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

const icons: Record<string, typeof BookOpen> = {
  overview: BookOpen,
  'getting-started': Rss,
  feed: LayoutList,
  agents: Bot,
  system: Server,
  core: Server,
  themes: Palette,
  protocol: FileCode,
  plan: Map,
}

export function DocsShell({
  current,
  children,
}: {
  current?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <div className="page grid gap-10 py-10 md:grid-cols-[230px_minmax(0,1fr)] md:gap-14 md:py-12">
        <nav aria-label="Docs" className="md:sticky md:top-24 md:self-start">
          <p className="mt-0 mb-3 px-3 text-[12px] font-semibold tracking-[0.08em] text-faint uppercase">
            Docs
          </p>
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            <DocsLink slug="overview" current={current} to="/docs" label="Overview" />
            {docPages.map((page) => (
              <li key={page.slug}>
                <Link
                  to="/docs/$slug"
                  params={{ slug: page.slug }}
                  className={`flex items-center gap-2 rounded-full px-3 py-2 text-[14px] no-underline ${
                    current === page.slug
                      ? 'bg-surface font-semibold text-ink shadow-[0_0_0_1px_var(--color-line)]'
                      : 'font-medium text-mute hover:bg-wash hover:text-ink'
                  }`}
                >
                  <DocIcon slug={page.slug} />
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="surface min-w-0 px-6 py-7 md:px-8">{children}</div>
      </div>
      <SiteFooter />
    </div>
  )
}

function DocIcon({ slug }: { slug: string }) {
  const Icon = icons[slug] ?? BookOpen
  return <Icon size={15} strokeWidth={2} />
}

function DocsLink({
  slug,
  current,
  to,
  label,
}: {
  slug: string
  current?: string
  to: '/docs'
  label: string
}) {
  return (
    <li>
      <Link
        to={to}
        activeOptions={{ exact: true }}
        className={`flex items-center gap-2 rounded-full px-3 py-2 text-[14px] no-underline ${
          current === slug
            ? 'bg-surface font-semibold text-ink shadow-[0_0_0_1px_var(--color-line)]'
            : 'font-medium text-mute hover:bg-wash hover:text-ink'
        }`}
      >
        <DocIcon slug={slug} />
        {label}
      </Link>
    </li>
  )
}
