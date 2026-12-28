import fs from 'node:fs'
import path from 'node:path'

import { createServerFn } from '@tanstack/react-start'

import { docBySlug, isDocSlug } from './docs'
import { renderMarkdown } from './markdown'

function repoRoot() {
  const candidates = [
    path.resolve(process.cwd(), '..'),
    path.resolve(process.cwd()),
  ]

  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'docs/feed.md'))) {
      return dir
    }
  }

  throw new Error('Could not find the OneFeed docs.')
}

export const loadDoc = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    if (!isDocSlug(slug)) {
      return null
    }

    const page = docBySlug(slug)
    if (!page) {
      return null
    }

    const source = await fs.promises.readFile(
      path.join(repoRoot(), page.file),
      'utf8',
    )

    return {
      title: page.title,
      html: renderMarkdown(source, page.file),
    }
  })
