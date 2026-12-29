import { useState, type ReactNode } from 'react'

import { assetUrl } from '../lib/assets'
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from './BrandIcons'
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

const loopChoices = [
  'Send a short intro',
  'Comment on her post first',
  'Ask Leo for an intro',
  'Not now',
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

function CardHeading({ title, kicker }: { title: string; kicker?: string }) {
  return (
    <header className="shrink-0 px-5 pt-5 pb-3">
      <h3 className="m-0 text-[1.05rem] font-semibold tracking-[-0.03em] text-heading">
        {title}
      </h3>
      {kicker ? (
        <p className="mt-1 mb-0 text-[13px] leading-snug text-mute">{kicker}</p>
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

function SourceMark({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <span
      title={label}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-wash ${className ?? ''}`}
    >
      {children}
    </span>
  )
}

function FeedRow({
  source,
  action,
  children,
}: {
  source: ReactNode
  action: string
  children: ReactNode
}) {
  return (
    <div className="flex items-start gap-3 px-4 py-3.5">
      {source}
      <p className="m-0 min-w-0 text-[15px] leading-7 tracking-[-0.02em] md:text-[16px]">
        <span className="font-normal text-mute">{action}</span>{' '}
        {children}
      </p>
    </div>
  )
}

function HumanLoopCard() {
  const [choice, setChoice] = useState(loopChoices[0])

  return (
    <BentoCard className="bento-loop">
      <CardHeading
        title="Human-in-Loop"
        kicker="The agent proposes options. You choose."
      />
      <div className="flex flex-1 flex-col justify-end px-5 pb-5">
        <div className="rounded-[16px] bg-wash px-4 py-4">
          <div className="mb-3 flex items-center gap-2.5">
            <Avatar src={maya.src} name={maya.name} size={32} />
            <div className="min-w-0">
              <p className="m-0 text-[13px] font-semibold text-ink">{maya.name}</p>
              <p className="m-0 text-[12px] text-mute">Connect · Head of Design at Northwind</p>
            </div>
          </div>
          <p className="mt-0 mb-2 text-[12px] font-semibold text-mute">
            How would you like to act?
          </p>
          <div className="flex flex-col gap-1.5">
            {loopChoices.map((option) => {
              const selected = choice === option
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setChoice(option)}
                  className={`rounded-[12px] border-0 px-3 py-2 text-left text-[13px] font-semibold ${
                    selected
                      ? 'bg-leaf text-on-leaf'
                      : 'bg-surface text-ink ring-1 ring-line hover:bg-leaf-soft'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </BentoCard>
  )
}

export function AlgorithmBento() {
  return (
    <div className="algorithm-bento">
      <BentoCard className="bento-people">
        <CardHeading
          title="Jobs, Clients, People"
          kicker="Companies too. Same stream, same decision."
        />
        <div className="flex flex-1 flex-col justify-end px-5 pb-5">
          <div className="overflow-hidden rounded-[16px] bg-surface ring-1 ring-line">
            <div className="border-b border-line">
              <FeedRow
                source={
                  <SourceMark label="LinkedIn" className="text-[#0A66C2]">
                    <LinkedinIcon size={15} />
                  </SourceMark>
                }
                action="Outreach"
              >
                <CompanyChip {...brightwave} />
                <span className="text-mute">
                  {' '}
                  needs a product designer for a dashboard redesign
                </span>
              </FeedRow>
            </div>
            <div className="border-b border-line">
              <FeedRow
                source={
                  <SourceMark label="LinkedIn" className="text-[#0A66C2]">
                    <LinkedinIcon size={15} />
                  </SourceMark>
                }
                action="Connect"
              >
                <PersonChip {...maya} />
                <span className="text-mute">, Head of Design at </span>
                <CompanyChip {...northwind} />
              </FeedRow>
            </div>
            <FeedRow
              source={
                <SourceMark label="Instagram" className="text-[#E1306C]">
                  <InstagramIcon size={15} />
                </SourceMark>
              }
              action="Engage"
            >
              <PersonChip {...daniel} />
              <span className="text-mute">
                {' '}
                asked for feedback on his onboarding flow
              </span>
            </FeedRow>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="bento-drafts">
        <CardHeading
          title="Drafts Waiting for Approval"
          kicker="Read it. Keep it, or send it back."
        />
        <div className="flex flex-1 items-end px-5 pb-5">
          <div className="w-full rounded-[16px] bg-paper px-4 py-4 ring-1 ring-line">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-surface ring-1 ring-line">
                  <img
                    src={assetUrl('/favicons/gmail.png')}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] object-contain"
                  />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-ink">Gmail draft</span>
                  <span className="block text-[11px] text-faint">To Maya Okafor</span>
                </span>
              </span>
              <span className="rounded-full bg-leaf-soft px-2 py-0.5 text-[11px] font-bold text-leaf">
                Needs you
              </span>
            </div>
            <p className="mt-0 mb-2 text-[13px] font-semibold text-ink">
              Re: dashboard redesign kickoff
            </p>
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

      <BentoCard className="bento-read">
        <CardHeading
          title="Resources to Read by Your Algorithm"
          kicker="Not clickbait. Videos, papers, and essays worth your time."
        />
        <div className="flex flex-1 flex-col justify-end gap-3 px-5 pb-5">
          <article className="flex flex-col gap-3 rounded-[16px] bg-wash p-2.5 sm:flex-row">
            <div className="relative h-[132px] w-full shrink-0 overflow-hidden rounded-[12px] bg-[#141414] sm:h-[108px] sm:w-[168px]">
              <div className="absolute inset-0 bg-[linear-gradient(145deg,#2c2c2c,#121212)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgb(255_255_255_/_0.12),transparent_50%)]" />
              <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF0033]">
                <span className="ml-0.5 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" />
              </span>
              <span className="absolute right-1.5 bottom-1.5 rounded-[4px] bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                18:42
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5 pr-1">
              <span className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-mute">
                <YoutubeIcon size={12} className="text-[#FF0033]" />
                YouTube
              </span>
              <p className="m-0 text-[14px] leading-snug font-semibold text-heading">
                How local agents change the feed
              </p>
              <p className="mt-1 mb-0 text-[12px] text-mute">Design Notes · 18 min</p>
            </div>
          </article>

          <div className="grid gap-2 sm:grid-cols-2">
            <article className="flex gap-3 rounded-[16px] bg-surface px-3 py-3 ring-1 ring-line">
              <span className="flex h-[52px] w-10 shrink-0 flex-col justify-center gap-[5px] rounded-[6px] bg-warm px-1.5 ring-1 ring-line">
                <span className="h-[2px] w-full rounded-full bg-mute/35" />
                <span className="h-[2px] w-[85%] rounded-full bg-mute/30" />
                <span className="h-[2px] w-[70%] rounded-full bg-mute/25" />
                <span className="h-[2px] w-[78%] rounded-full bg-mute/20" />
              </span>
              <div className="min-w-0">
                <p className="m-0 text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">
                  Paper
                </p>
                <p className="mt-1 mb-0 text-[13px] leading-snug font-semibold text-heading">
                  Attention Is All You Need
                </p>
                <p className="mt-1 mb-0 text-[12px] text-mute">arXiv · 12 min read</p>
              </div>
            </article>
            <article className="flex gap-3 rounded-[16px] bg-surface px-3 py-3 ring-1 ring-line">
              <span className="flex h-[52px] w-10 shrink-0 flex-col justify-center gap-[5px] rounded-[6px] bg-paper px-1.5 ring-1 ring-line">
                <span className="h-[2px] w-full rounded-full bg-mute/35" />
                <span className="h-[2px] w-[80%] rounded-full bg-mute/30" />
                <span className="h-[2px] w-[88%] rounded-full bg-mute/25" />
                <span className="h-[2px] w-[62%] rounded-full bg-mute/20" />
              </span>
              <div className="min-w-0">
                <p className="m-0 text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">
                  Essay
                </p>
                <p className="mt-1 mb-0 text-[13px] leading-snug font-semibold text-heading">
                  Local agents and the end of dashboards
                </p>
                <p className="mt-1 mb-0 text-[12px] text-mute">Personal site · 8 min read</p>
              </div>
            </article>
          </div>
        </div>
      </BentoCard>

      <HumanLoopCard />
    </div>
  )
}
