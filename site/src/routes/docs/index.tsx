import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { GithubIcon } from '../../components/BrandIcons'
import { DocsShell } from '../../components/DocsShell'
import { repo } from '../../lib/author'
import { docPages } from '../../lib/docs'

export const Route = createFileRoute('/docs/')({
  component: DocsIndex,
  head: () => ({
    meta: [{ title: 'Docs · OneFeed' }],
  }),
})

function DocsIndex() {
  return (
    <DocsShell current="overview">
      <article className="docs-body">
        <h1>Docs</h1>
        <p>
          OneFeed is the interface. Agents live elsewhere. These pages describe the
          card format, how agents connect, and how the local system is meant to
          work.
        </p>
        <p>Read in this order:</p>
        <ol>
          {docPages.map((page) => (
            <li key={page.slug}>
              <Link to="/docs/$slug" params={{ slug: page.slug }}>
                {page.title}
              </Link>
            </li>
          ))}
        </ol>
        <p>
          The sample JSON is in the{' '}
          <a href={`${repo.github}/tree/main/protocol`}>protocol</a> folder.
          The website itself is a TanStack Start app in{' '}
          <a href={`${repo.github}/tree/main/site`}>site</a>. Try the sample
          interface on the <Link to="/demo">demo page</Link>.
        </p>
        <p className="flex flex-wrap items-center gap-4">
          <Link
            to="/docs/$slug"
            params={{ slug: 'getting-started' }}
            className="inline-flex items-center gap-1 no-underline"
          >
            Start with getting started
            <ArrowRight size={14} />
          </Link>
          <a
            href={repo.github}
            className="inline-flex items-center gap-1.5 no-underline"
            rel="noreferrer"
            target="_blank"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
        </p>
      </article>
    </DocsShell>
  )
}
