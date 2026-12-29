import { author } from './author'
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

export type ItemKind = 'open' | 'reply' | 'approve' | 'choose' | 'confirm'

export type Choice = {
  id: string
  label: string
}

export type InterfaceItem = {
  id?: string
  kind?: ItemKind
  sourceUrl: string
  sourceName: string
  sourceFaviconUrl: string
  sourceBrandColor: string
  action: string
  people: Person[]
  company: Company | null
  sentence: SentencePart[]
  content: string | null
  draft?: string | null
  choices?: Choice[] | null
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
  media?: 'image' | 'video'
  mediaSrc?: string
  mediaTitle?: string
  mediaLabel?: string
}

const favicon = {
  upwork: '/favicons/upwork.svg',
  linkedin: '/favicons/linkedin.svg',
  x: '/favicons/x.svg',
  gmail: '/favicons/gmail.svg',
  youtube: '/favicons/youtube.svg',
  linear: '/favicons/linear.svg',
  paper: '/favicons/paper.svg',
  didon: '/logos/didon.svg',
  linkvoices: '/logos/linkvoices.png',
} as const

export const people = {
  maya: {
    name: 'Maya Okafor',
    avatarUrl: '/images/people/maya-okafor.jpg',
    url: 'https://www.linkedin.com/in/maya-okafor',
  },
  daniel: {
    name: 'Daniel Reyes',
    avatarUrl: '/images/people/daniel-reyes.jpg',
    url: 'https://www.linkedin.com/in/daniel-reyes',
  },
  priya: {
    name: 'Priya Shah',
    avatarUrl: '/images/people/priya-shah.jpg',
    url: null,
  },
  jonas: {
    name: 'Jonas Berg',
    avatarUrl: '/images/people/jonas-berg.jpg',
    url: null,
  },
  nina: {
    name: 'Nina Alvarez',
    avatarUrl: '/images/people/nina-alvarez.jpg',
    url: 'https://www.linkedin.com/in/nina-alvarez',
  },
  babak: {
    name: author.name,
    avatarUrl: '/images/babak-profile.jpg',
    url: author.site,
  },
} as const satisfies Record<string, Person>

export const companies = {
  brightwave: {
    name: 'Brightwave',
    logoUrl: '/logos/brightwave.svg',
    url: 'https://brightwave.example',
  },
  northwind: {
    name: 'Northwind',
    logoUrl: '/logos/northwind.svg',
    url: 'https://northwind.example',
  },
  fieldnote: {
    name: 'Fieldnote',
    logoUrl: '/logos/fieldnote.svg',
    url: 'https://fieldnote.example',
  },
  paper: {
    name: 'Paper',
    logoUrl: '/logos/paper.png',
    url: 'https://paper.design',
  },
  didon: {
    name: 'Didon',
    logoUrl: '/logos/didon.svg',
    url: 'https://didon.app',
  },
  linkvoices: {
    name: 'LinkVoices',
    logoUrl: '/logos/linkvoices.png',
    url: 'https://linkvoices.com',
  },
} as const satisfies Record<string, Company>

const demoFeed: DemoItem[] = [
  {
    id: 'itm_01',
    kind: 'open',
    tab: 'jobs',
    sourceUrl: 'https://www.upwork.com/jobs/~01brightwave',
    sourceName: 'Upwork',
    sourceFaviconUrl: favicon.upwork,
    sourceBrandColor: '#14A800',
    action: 'Outreach',
    people: [],
    company: companies.brightwave,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' needs a product designer for a dashboard redesign' },
    ],
    content: null,
    draft: null,
    choices: null,
    summary:
      'Mirrors your Ledgerly dashboard work and pays 20% above your minimum rate. · $85–100/hour · 6–8 weeks · Remote, EU hours',
    agent: 'Job Seeker Agent',
    time: '2h ago',
  },
  {
    id: 'itm_05',
    kind: 'choose',
    tab: 'people',
    sourceUrl: 'https://www.linkedin.com/in/maya-okafor',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: favicon.linkedin,
    sourceBrandColor: '#0A66C2',
    action: 'Connect',
    people: [people.maya],
    company: companies.northwind,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ', Head of Design at ' },
      { type: 'company' },
    ],
    content: null,
    draft: null,
    choices: [
      { id: 'intro', label: 'Send a short intro' },
      { id: 'comment', label: 'Comment on her post first' },
      { id: 'leo', label: 'Ask Leo for an intro' },
      { id: 'later', label: 'Not now' },
    ],
    summary:
      'Her team opened a contract role for dashboard work three days ago. · 2 mutual connections · Berlin',
    agent: 'People Scout Agent',
    time: '1d ago',
  },
  {
    id: 'itm_06',
    kind: 'reply',
    tab: 'todo',
    sourceUrl: 'https://mail.google.com/mail/u/0/#inbox/priya-shah',
    sourceName: 'Gmail',
    sourceFaviconUrl: favicon.gmail,
    sourceBrandColor: '#EA4335',
    action: 'Answer',
    people: [people.priya],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' asked whether the proposal covers the March launch' },
    ],
    content:
      'Can you confirm the proposal includes the March launch checklist and the handoff notes?',
    draft:
      'Yes. The proposal covers the March launch checklist and the handoff notes.',
    choices: null,
    agent: 'Inbox Agent',
    time: '3h ago',
  },
  {
    id: 'itm_11',
    kind: 'approve',
    tab: 'todo',
    sourceUrl: 'https://didon.app',
    sourceName: 'Didon',
    sourceFaviconUrl: favicon.didon,
    sourceBrandColor: '#87C198',
    action: 'Review',
    people: [people.babak],
    company: companies.didon,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' needs a review of the work journal onboarding' },
    ],
    content: 'From the Didon build. Check the first-run path before the next ship.',
    draft:
      'The first-run path is clear. Add a next step on the empty journal before the next ship.',
    choices: null,
    agent: 'Inbox Agent',
    time: '6h ago',
  },
  {
    id: 'itm_07',
    kind: 'open',
    tab: 'collaboration',
    sourceUrl: 'https://www.youtube.com/watch?v=demo',
    sourceName: 'YouTube',
    sourceFaviconUrl: favicon.youtube,
    sourceBrandColor: '#FF0000',
    action: 'Watch',
    people: [people.jonas],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' posted a 12-minute critique of dashboard empty states' },
    ],
    content:
      'A short walkthrough of empty states that still ask the user to decide. Useful if you are rewriting a feed.',
    draft: null,
    choices: null,
    media: 'video',
    mediaSrc: '/images/media/dashboard-critique.jpg',
    mediaTitle: 'Dashboard empty states, first 30 seconds',
    mediaLabel: '12:48',
    agent: 'Growth Agent',
    time: '5h ago',
  },
  {
    id: 'itm_02',
    kind: 'reply',
    tab: 'people',
    sourceUrl: 'https://x.com/danielreyes/status/onboarding',
    sourceName: 'X',
    sourceFaviconUrl: favicon.x,
    sourceBrandColor: '#0F1A14',
    action: 'Engage',
    people: [people.daniel],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' asked for feedback on his onboarding flow' },
    ],
    content:
      'Just shipped a new onboarding for our hiring tool. Honest feedback welcome, especially from designers. What’s confusing in the first 30 seconds?',
    draft:
      'The first screen is clear. The empty state still asks me to decide before I know what the tool does.',
    choices: null,
    agent: 'People Scout Agent',
    time: '2h ago',
  },
  {
    id: 'itm_03',
    kind: 'open',
    tab: 'jobs',
    sourceUrl: 'https://www.linkedin.com/posts/daniel-reyes-hiring',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: favicon.linkedin,
    sourceBrandColor: '#0A66C2',
    action: 'Connect',
    people: [people.daniel],
    company: companies.brightwave,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' at ' },
      { type: 'company' },
      { type: 'text', value: ' is hiring a product designer' },
    ],
    content: null,
    draft: null,
    choices: null,
    summary: 'The role is a contract, remote, and focused on product dashboards.',
    agent: 'Job Seeker Agent',
    time: '8h ago',
  },
  {
    id: 'itm_12',
    kind: 'open',
    tab: 'people',
    sourceUrl: author.site,
    sourceName: 'babakzy.com',
    sourceFaviconUrl: '/favicons/babakzy.svg',
    sourceBrandColor: '#111111',
    action: 'Read',
    people: [people.babak],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' asked for notes on the OneFeed card format' },
    ],
    content:
      'The sample interface should read one JSON file. The cards should show a person, a company, and the sentence in that order.',
    draft: null,
    choices: null,
    agent: 'Inbox Agent',
    time: '12h ago',
  },
  {
    id: 'itm_08',
    kind: 'choose',
    tab: 'todo',
    sourceUrl: 'https://linear.app/fieldnote/invoice',
    sourceName: 'Linear',
    sourceFaviconUrl: favicon.linear,
    sourceBrandColor: '#5E6AD2',
    action: 'Solve',
    people: [],
    company: companies.fieldnote,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' flagged an invoice that does not match the signed scope' },
    ],
    content: null,
    draft: null,
    choices: [
      { id: 'approve', label: 'Approve the invoice' },
      { id: 'correct', label: 'Ask for a corrected copy' },
      { id: 'later', label: 'Leave it for later' },
    ],
    agent: 'Inbox Agent',
    time: '1d ago',
  },
  {
    id: 'itm_04',
    kind: 'open',
    tab: 'marketing',
    sourceUrl: 'https://www.linkedin.com/posts/brightwave-hiring-note',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: favicon.linkedin,
    sourceBrandColor: '#0A66C2',
    action: 'Read',
    people: [people.daniel],
    company: companies.brightwave,
    sentence: [
      { type: 'company' },
      { type: 'text', value: "'s " },
      { type: 'person', index: 0 },
      { type: 'text', value: ' shared a hiring note' },
    ],
    content:
      'We are hiring a product designer who can sit with messy dashboard problems and leave a clearer path.',
    draft: null,
    choices: null,
    media: 'image',
    mediaSrc: '/images/media/hiring-note.jpg',
    mediaTitle: 'Hiring note from Brightwave',
    mediaLabel: 'Hiring note',
    agent: 'Growth Agent',
    time: '1d ago',
  },
  {
    id: 'itm_13',
    kind: 'reply',
    tab: 'todo',
    sourceUrl: 'https://linkvoices.com',
    sourceName: 'LinkVoices',
    sourceFaviconUrl: favicon.linkvoices,
    sourceBrandColor: '#111111',
    action: 'Reply',
    people: [people.babak],
    company: companies.linkvoices,
    sentence: [
      { type: 'company' },
      { type: 'text', value: "'s " },
      { type: 'person', index: 0 },
      { type: 'text', value: ' asked whether the invoice copy is ready' },
    ],
    content: null,
    draft: 'The invoice copy is ready. I attached it here.',
    choices: null,
    agent: 'Inbox Agent',
    time: '1d ago',
  },
  {
    id: 'itm_14',
    kind: 'confirm',
    tab: 'todo',
    sourceUrl: 'https://linear.app/fieldnote/handoff',
    sourceName: 'Linear',
    sourceFaviconUrl: favicon.linear,
    sourceBrandColor: '#5E6AD2',
    action: 'Confirm',
    people: [],
    company: companies.fieldnote,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' asked you to confirm the handoff notes are attached' },
    ],
    content: 'Mark this done once the March launch checklist and handoff notes are in the proposal.',
    draft: null,
    choices: null,
    agent: 'Inbox Agent',
    time: '1d ago',
  },
  {
    id: 'itm_09',
    kind: 'open',
    tab: 'collaboration',
    sourceUrl: 'https://www.linkedin.com/in/nina-alvarez',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: favicon.linkedin,
    sourceBrandColor: '#0A66C2',
    action: 'Create',
    people: [people.nina],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' is looking for a designer to pair on a client onboarding kit' },
    ],
    content: null,
    draft: null,
    choices: null,
    summary: 'Two-week collaboration. You would own the empty states and review flow.',
    agent: 'Collab Finder',
    time: '2d ago',
  },
  {
    id: 'itm_10',
    kind: 'open',
    tab: 'marketing',
    sourceUrl: 'https://paper.design',
    sourceName: 'Paper',
    sourceFaviconUrl: favicon.paper,
    sourceBrandColor: '#1F6B4F',
    action: 'Use',
    people: [],
    company: companies.paper,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' added a faster way to review feed cards with a client' },
    ],
    content: null,
    draft: null,
    choices: null,
    summary: 'Worth a look if you share work-in-progress screens every week.',
    agent: 'Growth Agent',
    time: '2d ago',
  },
]

function withAssetUrls(item: DemoItem): DemoItem {
  return {
    ...item,
    sourceFaviconUrl: assetUrl(item.sourceFaviconUrl),
    mediaSrc: item.mediaSrc ? assetUrl(item.mediaSrc) : item.mediaSrc,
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

export const sampleItems = demoFeed.map(withAssetUrls)

export function itemKind(item: InterfaceItem): ItemKind {
  return item.kind ?? 'open'
}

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

export function railBackground(color: string) {
  return `linear-gradient(180deg, ${color} 0%, color-mix(in srgb, ${color} 55%, var(--color-surface)) 100%)`
}
