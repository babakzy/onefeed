import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import { defineConfig } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))

const isProduction = process.env.NODE_ENV === 'production'
const basePath = isProduction ? '/onefeed/' : '/'

function docsPlugin() {
  const virtualModuleId = 'virtual:docs-data'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  return {
    name: 'docs-plugin',
    resolveId(id: string) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    async load(id: string) {
      if (id === resolvedVirtualModuleId) {
        const { marked } = await import('marked')
        const repoRoot = path.resolve(root, '..')

        const docPages = [
          { slug: 'getting-started', title: 'Getting started', file: 'docs/getting-started.md' },
          { slug: 'feed', title: 'Interface', file: 'docs/feed.md' },
          { slug: 'agents', title: 'Agents', file: 'docs/agents.md' },
          { slug: 'system', title: 'System', file: 'docs/system.md' },
          { slug: 'core', title: 'Core', file: 'docs/core.md' },
          { slug: 'themes', title: 'Themes', file: 'docs/themes.md' },
          { slug: 'protocol', title: 'Protocol', file: 'protocol/README.md' },
          { slug: 'plan', title: 'Plan', file: 'PLAN.md' },
        ]

        const GITHUB = 'https://github.com/babakzy/onefeed/blob/main'
        const pageByFile: Record<string, string> = {
          'README.md': '/',
          'docs/README.md': '/docs',
          'docs/getting-started.md': '/docs/getting-started',
          'docs/feed.md': '/docs/feed',
          'docs/agents.md': '/docs/agents',
          'docs/system.md': '/docs/system',
          'docs/core.md': '/docs/core',
          'docs/themes.md': '/docs/themes',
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

        function renderMarkdown(source: string, currentFile: string) {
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

        const docs: Record<string, { title: string; html: string }> = {}

        for (const page of docPages) {
          const filePath = path.join(repoRoot, page.file)
          if (fs.existsSync(filePath)) {
            const source = fs.readFileSync(filePath, 'utf8')
            docs[page.slug] = {
              title: page.title,
              html: renderMarkdown(source, page.file),
            }
          }
        }

        return `export const docsData = ${JSON.stringify(docs)};`
      }
    },
  }
}

export default defineConfig({
  base: basePath,
  resolve: { tsconfigPaths: true },
  server: {
    port: 3000,
    fs: { allow: [path.resolve(root, '..')] },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  plugins: [
    TanStackRouterVite({ target: 'react', autoCodeSplitting: true }),
    viteReact(),
    tailwindcss(),
    docsPlugin(),
  ],
})
