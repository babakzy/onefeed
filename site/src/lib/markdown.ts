import path from 'node:path'

import { marked } from 'marked'

const GITHUB = 'https://github.com/babakzy/onefeed/blob/main'

const pageByFile: Record<string, string> = {
  'README.md': '/',
  'docs/README.md': '/docs',
  'docs/getting-started.md': '/docs/getting-started',
  'docs/feed.md': '/docs/feed',
  'docs/agents.md': '/docs/agents',
  'docs/system.md': '/docs/system',
  'protocol/README.md': '/docs/protocol',
  'PLAN.md': '/docs/plan',
}

function rewriteHref(href: string, currentFile: string) {
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('#')
  ) {
    return href
  }

  const [rawPath, hash] = href.split('#')
  const resolved = path.posix.normalize(
    path.posix.join(path.posix.dirname(currentFile), rawPath || ''),
  )
  const mapped = pageByFile[resolved]
  const clean = resolved.replace(/\/$/, '')
  const next = mapped
    ? mapped
    : clean && !clean.startsWith('..')
      ? `${GITHUB.replace('/blob/', path.posix.extname(clean) ? '/blob/' : '/tree/')}/${clean}`
      : href

  return hash ? `${next}#${hash}` : next
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\- ]+/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function renderMarkdown(source: string, currentFile: string) {
  const renderer = new marked.Renderer()

  renderer.heading = ({ text, depth }) => {
    const id = slugify(text)
    return `<h${depth} id="${id}">${text}</h${depth}>`
  }

  renderer.link = ({ href, title, text }) => {
    const next = rewriteHref(href ?? '', currentFile)
    const titleAttr = title ? ` title="${title}"` : ''
    const external = next.startsWith('http')
    const extra = external ? ' rel="noreferrer"' : ''
    return `<a href="${next}"${titleAttr}${extra}>${text}</a>`
  }

  return marked.parse(source, { renderer, gfm: true, async: false }) as string
}
