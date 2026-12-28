import items from '../../../protocol/examples/feed.json'
import { assetUrl } from './assets'

export type SentencePart =
  | { type: 'text'; value: string }
  | { type: 'person'; index: number }
  | { type: 'company' }

export type Person = {
  name: string
  avatarUrl: string | null
  url: string | null
}

export type Company = {
  name: string
  logoUrl: string | null
  url: string | null
}

export type InterfaceItem = {
  id?: string
  sourceUrl: string
  sourceName: string
  sourceFaviconUrl: string
  sourceBrandColor: string
  action: string
  people: Person[]
  company: Company | null
  sentence: SentencePart[]
  content: string | null
  publishedAt?: string | null
}

export type DemoTab =
  | 'all'
  | 'jobs'
  | 'collaboration'
  | 'todo'
  | 'people'
  | 'marketing'

export type DemoItem = InterfaceItem & {
  tab?: Exclude<DemoTab, 'all'>
  agent?: string
  time?: string
  summary?: string
  choices?: string[]
  reply?: boolean
  media?: 'image' | 'video'
  mediaLabel?: string
}

function withAssetUrls(item: DemoItem): DemoItem {
  return {
    ...item,
    sourceFaviconUrl: assetUrl(item.sourceFaviconUrl),
    people: item.people.map((person) => ({
      ...person,
      avatarUrl: person.avatarUrl ? assetUrl(person.avatarUrl) : null,
    })),
    company: item.company
      ? {
          ...item.company,
          logoUrl: item.company.logoUrl ? assetUrl(item.company.logoUrl) : null,
        }
      : null,
  }
}

export const sampleItems = (items as DemoItem[]).map(withAssetUrls)

export function personAt(item: InterfaceItem, index: number): Person | null {
  if (!Array.isArray(item.people) || !Number.isInteger(index)) return null
  return item.people[index] ?? null
}

export const demoTabs: {
  id: DemoTab
  label: string
  icon?: 'briefcase' | 'handshake' | 'check' | 'users' | 'megaphone'
}[] = [
  { id: 'all', label: 'All' },
  { id: 'jobs', label: 'Freelance jobs', icon: 'briefcase' },
  { id: 'collaboration', label: 'Collaboration', icon: 'handshake' },
  { id: 'todo', label: 'To do', icon: 'check' },
  { id: 'people', label: 'People', icon: 'users' },
  { id: 'marketing', label: 'Marketing', icon: 'megaphone' },
]

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function sourceMark(name: string) {
  if (name === 'LinkedIn') return 'in'
  if (name === 'Upwork') return 'Up'
  if (name === 'YouTube') return '▶'
  return name.slice(0, 1)
}

export function railBackground(color: string) {
  return `linear-gradient(180deg, ${color} 0%, color-mix(in srgb, ${color} 55%, white) 100%)`
}
