import { Link, createFileRoute } from '@tanstack/react-router'
import {
  Bookmark,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  CheckCircle2,
  Handshake,
  House,
  Megaphone,
  Rss,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import { GithubIcon } from '../components/BrandIcons'
import { InterfaceCard } from '../components/InterfaceCard'
import { Logo } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'
import { author, repo } from '../lib/author'
import { demoTabs, sampleItems, type DemoTab } from '../lib/feed'

export const Route = createFileRoute('/demo')({
  component: DemoPage,
  head: () => ({
    meta: [{ title: 'Demo · OneFeed' }],
  }),
})

const navItems = [
  { id: 'interface', label: 'Interface', icon: Rss },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'done', label: 'Done', icon: CheckCircle2 },
  { id: 'agents', label: 'Agents', icon: Bot },
] as const

const tabIcons = {
  briefcase: Briefcase,
  handshake: Handshake,
  check: Check,
  users: Users,
  megaphone: Megaphone,
}

function DemoPage() {
  const [tab, setTab] = useState<DemoTab>('all')
  const [view, setView] = useState<(typeof navItems)[number]['id']>('interface')
  const [doneIds, setDoneIds] = useState<string[]>([])
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [showNew, setShowNew] = useState(false)

  const visible = useMemo(() => {
    const filtered = sampleItems.filter((item) => {
      const id = item.id ?? item.sourceUrl
      if (view === 'done') return doneIds.includes(id)
      if (doneIds.includes(id)) return false
      if (view === 'saved') return savedIds.includes(id)
      if (tab !== 'all' && item.tab !== tab) return false
      return true
    })

    if (view === 'interface' && !showNew) {
      return filtered.slice(0, 5)
    }

    return filtered
  }, [doneIds, savedIds, showNew, tab, view])

  const counts = useMemo(() => {
    const open = sampleItems.filter((item) => !doneIds.includes(item.id ?? item.sourceUrl))
    return {
      jobs: open.filter((item) => item.tab === 'jobs').length,
      collaboration: open.filter((item) => item.tab === 'collaboration').length,
      todo: open.filter((item) => item.tab === 'todo').length,
      people: open.filter((item) => item.tab === 'people').length,
      marketing: open.filter((item) => item.tab === 'marketing').length,
    }
  }, [doneIds])

  return (
    <div className="min-h-screen bg-paper">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] justify-center">
        <aside className="hidden w-[260px] shrink-0 flex-col justify-between px-5 py-6 md:sticky md:top-0 md:flex md:h-screen">
          <div>
            <div className="mb-7 px-2">
              <Logo />
            </div>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`flex items-center justify-between rounded-full px-3 py-[11px] text-left text-[15px] ${
                    view === item.id
                      ? 'bg-surface font-semibold text-ink shadow-[0_0_0_1px_var(--color-line)]'
                      : 'font-medium text-ink hover:bg-wash'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <item.icon size={16} strokeWidth={2} />
                    {item.label}
                  </span>
                  {item.id === 'saved' ? (
                    <span className="text-[12px] text-mute">{savedIds.length}</span>
                  ) : null}
                  {item.id === 'done' ? (
                    <span className="text-[12px] text-mute">{doneIds.length}</span>
                  ) : null}
                </button>
              ))}
              <Link
                to="/docs"
                className="inline-flex items-center gap-2.5 rounded-full px-3 py-[11px] text-[15px] font-medium text-ink no-underline hover:bg-wash"
              >
                <BookOpen size={16} />
                Docs
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 rounded-full px-3 py-[11px] text-[15px] font-medium text-ink no-underline hover:bg-wash"
              >
                <House size={16} />
                Site
              </Link>
              <a
                href={repo.github}
                className="inline-flex items-center gap-2.5 rounded-full px-3 py-[11px] text-[15px] font-medium text-ink no-underline hover:bg-wash"
                rel="noreferrer"
                target="_blank"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <ThemeToggle withLabel />
            </nav>
            <p className="chip mt-5 mb-0 w-full justify-center py-2">
              Sample interface
            </p>
          </div>
          <a
            href={author.site}
            className="flex items-center gap-3 rounded-[10px] px-2 py-2 no-underline hover:bg-wash"
            rel="noreferrer"
            target="_blank"
          >
            <img
              src={author.photo}
              alt={author.name}
              width={40}
              height={40}
              className="avatar h-10 w-10 rounded-full"
            />
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold text-ink">
                {author.shortName}
              </span>
              <span className="block truncate text-[12px] text-mute">{author.siteLabel}</span>
            </span>
          </a>
        </aside>

        <main className="flex min-h-screen w-full max-w-[860px] flex-col border-line bg-surface pb-16 md:border-x md:pb-0">
          <div className="flex items-center justify-between border-b border-line px-4 py-3 md:hidden">
            <Logo />
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <a
                href={author.site}
                className="inline-flex items-center gap-2 no-underline"
                rel="noreferrer"
                target="_blank"
              >
                <img
                  src={author.photo}
                  alt={author.name}
                  width={32}
                  height={32}
                  className="avatar h-8 w-8 rounded-full"
                />
              </a>
            </div>
          </div>

          {view === 'interface' ? (
            <div className="flex gap-1.5 overflow-x-auto border-b border-line px-4 py-3.5 md:flex-wrap md:px-5">
              {demoTabs.map((item) => {
                const count =
                  item.id === 'all'
                    ? undefined
                    : counts[item.id as Exclude<DemoTab, 'all'>]
                const active = tab === item.id
                const Icon = item.icon ? tabIcons[item.icon] : null
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold ${
                      active ? 'bg-ink text-on-ink' : 'bg-wash text-ink'
                    }`}
                  >
                    {Icon ? <Icon size={14} strokeWidth={2.1} /> : null}
                    {item.label}
                    {typeof count === 'number' ? (
                      <span
                        className={`rounded-full px-1.5 text-[12px] ${
                          active ? 'bg-on-ink/15 text-on-ink' : 'bg-surface text-mute'
                        }`}
                      >
                        {count}
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="border-b border-line px-6 py-5">
              <h1 className="m-0 text-[20px] font-semibold tracking-[-0.02em]">
                {view === 'saved' ? 'Saved' : view === 'done' ? 'Done' : 'Agents'}
              </h1>
            </div>
          )}

          {view === 'interface' && !showNew && tab === 'all' ? (
            <button
              type="button"
              onClick={() => setShowNew(true)}
              className="border-0 border-b border-line bg-surface py-3 text-[13px] font-semibold text-leaf"
            >
              Show new items
            </button>
          ) : null}

          {view === 'agents' ? (
            <div className="px-6 py-8">
              <p className="mt-0 mb-4 text-[15px] text-mute">
                This demo uses sample agents. In the real app, you connect your
                own agents and they publish into this interface.
              </p>
              <ul className="m-0 list-none p-0">
                {['Job Seeker Agent', 'People Scout Agent', 'Inbox Agent', 'Growth Agent', 'Collab Finder'].map(
                  (agent) => (
                    <li
                      key={agent}
                      className="flex items-center justify-between border-b border-line py-3 text-[15px]"
                    >
                      <span className="inline-flex items-center gap-2 font-semibold">
                        <Bot size={16} className="text-leaf" />
                        {agent}
                      </span>
                      <span className="text-[13px] text-leaf">Connected</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ) : visible.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="mt-0 mb-2 text-[16px] font-semibold">Nothing here yet.</p>
              <p className="m-0 text-[14px] text-mute">
                {view === 'saved'
                  ? 'Save a card from the interface to keep it here.'
                  : view === 'done'
                    ? 'Mark a card done and it will land here.'
                    : 'No cards in this tab.'}
              </p>
            </div>
          ) : (
            <div>
              {visible.map((item) => {
                const id = item.id ?? item.sourceUrl
                return (
                  <InterfaceCard
                    key={id}
                    item={item}
                    saved={savedIds.includes(id)}
                    onSave={() =>
                      setSavedIds((current) =>
                        current.includes(id)
                          ? current.filter((value) => value !== id)
                          : [...current, id],
                      )
                    }
                    onDone={() =>
                      setDoneIds((current) =>
                        current.includes(id) ? current : [...current, id],
                      )
                    }
                  />
                )
              })}
              {view === 'interface' && (showNew || tab !== 'all') ? (
                <div className="px-6 py-10 text-center">
                  <p className="mt-0 mb-1 text-[16px] font-semibold">You're caught up.</p>
                  <p className="m-0 text-[13px] text-faint">
                    Last checked just now. This demo uses sample data only.
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-surface/95 px-2 py-2 backdrop-blur md:hidden">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center gap-1 rounded-[8px] py-1.5 text-[11px] font-semibold ${
              view === item.id ? 'text-leaf' : 'text-mute'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
