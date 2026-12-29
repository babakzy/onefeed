export const docPages = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    file: 'docs/getting-started.md',
  },
  { slug: 'feed', title: 'Interface', file: 'docs/feed.md' },
  { slug: 'agents', title: 'Agents', file: 'docs/agents.md' },
  { slug: 'system', title: 'System', file: 'docs/system.md' },
  { slug: 'core', title: 'Core', file: 'docs/core.md' },
  { slug: 'themes', title: 'Themes', file: 'docs/themes.md' },
  { slug: 'protocol', title: 'Protocol', file: 'protocol/README.md' },
  { slug: 'plan', title: 'Plan', file: 'PLAN.md' },
] as const

export type DocSlug = (typeof docPages)[number]['slug']

export function isDocSlug(value: string): value is DocSlug {
  return docPages.some((page) => page.slug === value)
}

export function docBySlug(slug: string) {
  return docPages.find((page) => page.slug === slug)
}
