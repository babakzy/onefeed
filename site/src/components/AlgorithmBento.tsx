import type { ReactNode } from 'react'

import { assetUrl } from '../lib/assets'
import { Avatar, CompanyMark } from './ui'

const maya = {
  name: 'Maya Okafor',
  src: assetUrl('/images/people/maya-okafor.jpg'),
}
const daniel = {
  name: 'Daniel Reyes',
  src: assetUrl('/images/people/daniel-reyes.jpg'),
}
const brightwave = {
  name: 'Brightwave',
  src: assetUrl('/logos/brightwave.svg'),
}
const northwind = {
  name: 'Northwind',
  src: assetUrl('/logos/northwind.svg'),
}

const socialPills = [
  { label: 'LinkedIn', tone: 'leaf' },
  { label: 'X', tone: 'ink' },
  { label: 'Reddit', tone: 'wash' },
  { label: 'Instagram', tone: 'soft' },
  { label: 'Threads', tone: 'wash' },
  { label: 'Hacker News', tone: 'leaf' },
  { label: 'Bluesky', tone: 'soft' },
  { label: 'Mastodon', tone: 'ink' },
  { label: 'Dribbble', tone: 'wash' },
  { label: 'Discord', tone: 'leaf' },
] as const

const pillClass = {
  leaf: 'bg-leaf-soft text-leaf',
  ink: 'bg-ink text-on-ink',
  wash: 'bg-surface text-ink ring-1 ring-line',
  soft: 'bg-warm text-ink-soft',
} as const

const news = [
  { source: 'The Verge', title: 'Local agents are eating the dashboard' },
  { source: 'Wired', title: 'Scrolling is the new inbox' },
  { source: 'FT', title: 'Why hiring still needs a human in the loop' },
]

const loopItems = [
  { n: 1, label: 'Agent proposes' },
  { n: 2, label: 'You decide' },
  { n: 3, label: 'Agent learns' },
]

function BentoCard({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <article
      className={`flex min-h-0 flex-col overflow-hidden rounded-[22px] border border-line bg-surface shadow-card ${className ?? ''}`}
    >
      {children}
    </article>
  )
}

function CardHeading({
  title,
  kicker,
  light,
}: {
  title: string
  kicker?: string
  light?: boolean
}) {
  return (
    <header className="shrink-0 px-5 pt-5 pb-3">
      <h3
        className={`m-0 text-[1.05rem] font-semibold tracking-[-0.03em] ${light ? 'text-on-strong' : 'text-ink'}`}
      >
        {title}
      </h3>
      {kicker ? (
        <p className={`mt-1 mb-0 text-[13px] leading-snug ${light ? 'text-on-strong/70' : 'text-mute'}`}>
          {kicker}
        </p>
      ) : null}
    </header>
  )
}

function PersonChip({ name, src }: { name: string; src: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">
      <Avatar src={src} name={name} size={24} />
      <span className="font-semibold text-ink">{name}</span>
    </span>
  )
}

function CompanyChip({ name, src }: { name: string; src: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">
      <CompanyMark src={src} name={name} size={24} />
      <span className="font-semibold text-ink">{name}</span>
    </span>
  )
}

function FeedLine({
  action,
  children,
}: {
  action: string
  children: ReactNode
}) {
  return (
    <p className="m-0 text-[15px] leading-8 tracking-[-0.02em] md:text-[16px]">
      <span className="font-semibold text-ink">{action}</span>{' '}
      {children}
    </p>
  )
}

export function AlgorithmBento() {
  return (
    <div className="algorithm-bento">
      <BentoCard className="bento-people">
        <CardHeading
          title="Jobs, clients, people"
          kicker="Companies too. Same stream, same decision."
        />
        <div className="flex flex-1 flex-col justify-end px-5 pb-5">
          <div className="overflow-hidden rounded-[16px] bg-surface ring-1 ring-line">
            <div className="border-b border-line px-4 py-3.5">
              <FeedLine action="Outreach">
                <CompanyChip {...brightwave} />
                <span className="text-mute">
                  {' '}
                  needs a product designer for a dashboard redesign
                </span>
              </FeedLine>
            </div>
            <div className="border-b border-line px-4 py-3.5">
              <FeedLine action="Connect">
                <PersonChip {...maya} />
                <span className="text-mute">, Head of Design at </span>
                <CompanyChip {...northwind} />
              </FeedLine>
            </div>
            <div className="px-4 py-3.5">
              <FeedLine action="Engage">
                <PersonChip {...daniel} />
                <span className="text-mute">
                  {' '}
                  asked for feedback on his onboarding flow
                </span>
              </FeedLine>
            </div>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="bento-news border-0 bg-strong shadow-none">
        <CardHeading title="News articles" kicker="What your algorithm wants you to read." light />
        <div className="flex flex-1 flex-col justify-end gap-2 px-5 pb-5">
          {news.map((item) => (
            <div
              key={item.title}
              className="rounded-[14px] bg-on-strong/10 px-3.5 py-3 ring-1 ring-on-strong/10"
            >
              <p className="m-0 text-[11px] font-semibold tracking-[0.08em] text-on-strong/70 uppercase">
                {item.source}
              </p>
              <p className="mt-1 mb-0 text-[14px] leading-snug font-medium text-on-strong">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </BentoCard>

      <BentoCard className="bento-social min-h-[240px]">
        <CardHeading
          title="Social posts"
          kicker="Anything from the networks you already scroll."
        />
        <div className="relative min-h-[132px] flex-1 overflow-hidden" aria-hidden="true">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full text-line/80"
            viewBox="0 0 280 120"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M10 36C70 8 110 48 168 28C214 12 240 48 274 34"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3 5"
            />
            <path
              d="M8 82C64 104 122 54 186 76C228 90 250 62 276 74"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3 5"
            />
          </svg>
          <div className="relative flex flex-wrap content-center justify-center gap-2 px-4 py-2">
            {socialPills.map((pill, index) => (
              <span
                key={pill.label}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${pillClass[pill.tone]}`}
                style={{ transform: `rotate(${index % 2 === 0 ? -3 : 4}deg)` }}
              >
                {pill.label}
              </span>
            ))}
          </div>
        </div>
      </BentoCard>

      <BentoCard className="bento-drafts">
        <CardHeading
          title="Drafts waiting for approval"
          kicker="Read it. Keep it, or send it back."
        />
        <div className="flex flex-1 items-end px-5 pb-5">
          <div className="w-full rounded-[16px] bg-paper px-4 py-4 ring-1 ring-line">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.12em] text-faint uppercase">
                Draft
              </span>
              <span className="rounded-full bg-leaf-soft px-2 py-0.5 text-[11px] font-bold text-leaf">
                Needs you
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-[88%] rounded-full bg-line" />
              <div className="h-2 w-[72%] rounded-full bg-line" />
              <div className="h-2 w-[64%] rounded-full bg-line" />
            </div>
            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-leaf px-3 py-1.5 text-[12px] font-semibold text-on-leaf">
                Approve
              </span>
              <span className="rounded-full bg-surface px-3 py-1.5 text-[12px] font-semibold text-ink ring-1 ring-line">
                Request changes
              </span>
            </div>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="bento-comments">
        <CardHeading
          title="Posts waiting for a comment"
          kicker="Someone asked. Your algorithm brought it here."
        />
        <div className="flex flex-1 items-end px-5 pb-5">
          <div className="w-full rounded-[16px] bg-surface px-4 py-4 ring-1 ring-line">
            <div className="mb-2 flex items-center gap-2">
              <Avatar src={daniel.src} name={daniel.name} size={32} />
              <div>
                <p className="m-0 text-[13px] font-semibold text-ink">{daniel.name}</p>
                <p className="m-0 text-[11px] text-faint">asked for feedback · 2h</p>
              </div>
            </div>
            <p className="mt-0 mb-3 text-[13px] leading-snug text-mute">
              Just shipped a new onboarding. Honest notes welcome — especially from designers.
            </p>
            <div className="flex items-center gap-2 rounded-full bg-paper px-3 py-2 ring-1 ring-line">
              <span className="text-[12px] text-faint">Write a comment</span>
            </div>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="bento-loop">
        <CardHeading
          title="Human-in-loop"
          kicker="The agent proposes. You stay in the loop."
        />
        <div className="flex flex-1 flex-col items-center justify-end px-5 pb-6">
          <div className="mb-3 flex items-center gap-2 text-line" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full ring-2 ring-current" />
            <span className="h-2 w-8 rounded-full bg-leaf-soft" />
            <span className="h-2.5 w-2.5 rounded-full bg-leaf-soft" />
          </div>
          <ol className="m-0 flex w-full max-w-[240px] list-none flex-col gap-2 p-0">
            {loopItems.map((item) => (
              <li
                key={item.n}
                className={`flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[14px] font-semibold ${
                  item.n === 2 ? 'bg-highlight text-ink' : 'bg-wash text-mute'
                }`}
              >
                <span
                  className={`w-4 text-[13px] ${
                    item.n === 2 ? 'text-ink' : 'text-mute'
                  }`}
                >
                  {item.n}
                </span>
                {item.label}
              </li>
            ))}
          </ol>
          <div className="mt-3 flex items-center gap-2 text-line" aria-hidden="true">
            <span className="h-2 w-2 rounded-[2px] ring-2 ring-current" />
            <span className="h-2.5 w-2.5 rounded-full bg-leaf-soft" />
          </div>
        </div>
      </BentoCard>
    </div>
  )
}
