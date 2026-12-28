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
  tab: Exclude<DemoTab, 'all'>
  agent: string
  time: string
  summary?: string
  choices?: string[]
  reply?: boolean
  media?: 'image' | 'video'
  mediaLabel?: string
}

export const sampleItems = items as InterfaceItem[]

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

const people = {
  maya: {
    name: 'Maya Okafor',
    avatarUrl: assetUrl('/images/people/maya-okafor.jpg'),
    url: 'https://www.linkedin.com/in/maya-okafor',
  },
  daniel: {
    name: 'Daniel Reyes',
    avatarUrl: assetUrl('/images/people/daniel-reyes.jpg'),
    url: 'https://www.linkedin.com/in/daniel-reyes',
  },
  priya: {
    name: 'Priya Shah',
    avatarUrl: assetUrl('/images/people/priya-shah.jpg'),
    url: null,
  },
  jonas: {
    name: 'Jonas Berg',
    avatarUrl: assetUrl('/images/people/jonas-berg.jpg'),
    url: null,
  },
  nina: {
    name: 'Nina Alvarez',
    avatarUrl: assetUrl('/images/people/nina-alvarez.jpg'),
    url: 'https://www.linkedin.com/in/nina-alvarez',
  },
} as const

const companies = {
  brightwave: {
    name: 'Brightwave',
    logoUrl: assetUrl('/logos/didon.svg'),
    url: 'https://brightwave.example',
  },
  northwind: {
    name: 'Northwind',
    logoUrl: assetUrl('/logos/linkvoices.png'),
    url: 'https://northwind.example',
  },
  fieldnote: {
    name: 'Fieldnote',
    logoUrl: assetUrl('/logos/babakzy.svg'),
    url: 'https://fieldnote.example',
  },
  paper: {
    name: 'Paper',
    logoUrl: assetUrl('/logos/paper.png'),
    url: 'https://paper.design',
  },
} as const

export const demoItems: DemoItem[] = [
  {
    id: 'itm_01',
    tab: 'jobs',
    sourceUrl: 'https://www.upwork.com/jobs/~01brightwave',
    sourceName: 'Upwork',
    sourceFaviconUrl: assetUrl('/favicons/upwork.svg'),
    sourceBrandColor: '#14A800',
    action: 'Outreach',
    people: [],
    company: companies.brightwave,
    sentence: [
      { type: 'company' },
      {
        type: 'text',
        value: ' needs a product designer for a dashboard redesign',
      },
    ],
    content: null,
    summary:
      'Mirrors your Ledgerly dashboard work and pays 20% above your minimum rate. · $85–100/hour · 6–8 weeks · Remote, EU hours',
    agent: 'Job Seeker Agent',
    time: '2h ago',
  },
  {
    id: 'itm_05',
    tab: 'people',
    sourceUrl: 'https://www.linkedin.com/in/maya-okafor',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: assetUrl('/favicons/linkedin.svg'),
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
    summary:
      'Her team opened a contract role for dashboard work three days ago. · 2 mutual connections · Berlin',
    choices: [
      'Send a short intro',
      'Comment on her post first',
      'Ask Leo for an intro',
      'Not now',
    ],
    agent: 'People Scout Agent',
    time: '1d ago',
  },
  {
    id: 'itm_02',
    tab: 'people',
    sourceUrl: 'https://x.com/daniel-reyes-onboarding',
    sourceName: 'X',
    sourceFaviconUrl: assetUrl('/favicons/x.svg'),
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
    agent: 'People Scout Agent',
    time: '2h ago',
  },
  {
    id: 'itm_06',
    tab: 'todo',
    sourceUrl: 'https://mail.example/priya-shah',
    sourceName: 'Gmail',
    sourceFaviconUrl: assetUrl('/favicons/gmail.svg'),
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
    reply: true,
    agent: 'Inbox Agent',
    time: '3h ago',
  },
  {
    id: 'itm_07',
    tab: 'collaboration',
    sourceUrl: 'https://www.youtube.com/watch?v=demo',
    sourceName: 'YouTube',
    sourceFaviconUrl: assetUrl('/favicons/youtube.svg'),
    sourceBrandColor: '#FF0000',
    action: 'Watch',
    people: [people.jonas],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' posted a 12-minute critique of dashboard empty states' },
    ],
    content:
      'A short walkthrough of empty states that still ask the user to decide. Useful if you are rewriting an interface.',
    media: 'video',
    mediaLabel: '12:48',
    agent: 'Growth Agent',
    time: '5h ago',
  },
  {
    id: 'itm_03',
    tab: 'jobs',
    sourceUrl: 'https://www.linkedin.com/posts/daniel-reyes-hiring',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: assetUrl('/favicons/linkedin.svg'),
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
    summary: 'The role is a contract, remote, and focused on product dashboards.',
    agent: 'Job Seeker Agent',
    time: '8h ago',
  },
  {
    id: 'itm_08',
    tab: 'todo',
    sourceUrl: 'https://linear.example/invoice',
    sourceName: 'Linear',
    sourceFaviconUrl: assetUrl('/favicons/linear.svg'),
    sourceBrandColor: '#5E6AD2',
    action: 'Solve',
    people: [],
    company: companies.fieldnote,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' flagged an invoice that does not match the signed scope' },
    ],
    content: null,
    choices: ['Approve the invoice', 'Ask for a corrected copy', 'Leave it for later'],
    agent: 'Inbox Agent',
    time: '1d ago',
  },
  {
    id: 'itm_04',
    tab: 'marketing',
    sourceUrl: 'https://www.linkedin.com/posts/brightwave-hiring-note',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: assetUrl('/favicons/linkedin.svg'),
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
    media: 'image',
    mediaLabel: 'Hiring note',
    agent: 'Growth Agent',
    time: '1d ago',
  },
  {
    id: 'itm_09',
    tab: 'collaboration',
    sourceUrl: 'https://www.linkedin.com/in/nina-alvarez',
    sourceName: 'LinkedIn',
    sourceFaviconUrl: assetUrl('/favicons/linkedin.svg'),
    sourceBrandColor: '#0A66C2',
    action: 'Create',
    people: [people.nina],
    company: null,
    sentence: [
      { type: 'person', index: 0 },
      { type: 'text', value: ' is looking for a designer to pair on a client onboarding kit' },
    ],
    content: null,
    summary: 'Two-week collaboration. You would own the empty states and review flow.',
    agent: 'Collab Finder',
    time: '2d ago',
  },
  {
    id: 'itm_10',
    tab: 'marketing',
    sourceUrl: 'https://paper.example/tools',
    sourceName: 'Paper',
    sourceFaviconUrl: assetUrl('/favicons/paper.svg'),
    sourceBrandColor: '#1F6B4F',
    action: 'Use',
    people: [],
    company: companies.paper,
    sentence: [
      { type: 'company' },
      { type: 'text', value: ' added a faster way to review interface cards with a client' },
    ],
    content: null,
    summary: 'Worth a look if you share work-in-progress screens every week.',
    agent: 'Growth Agent',
    time: '2d ago',
  },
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
