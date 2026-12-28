import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react'
import { useState } from 'react'

import {
  personAt,
  railBackground,
  type Company,
  type DemoItem,
  type InterfaceItem,
  type Person,
} from '../lib/feed'
import { Avatar, CompanyMark, IconButton } from './ui'

function PersonName({ person }: { person: Person }) {
  const inner = (
    <>
      <Avatar src={person.avatarUrl} name={person.name} size={24} />
      <span className="font-semibold text-ink">{person.name}</span>
    </>
  )

  if (person.url) {
    return (
      <a
        href={person.url}
        className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap no-underline hover:underline hover:decoration-line underline-offset-[3px]"
        rel="noreferrer"
        target="_blank"
      >
        {inner}
      </a>
    )
  }

  return <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">{inner}</span>
}

function CompanyName({ company }: { company: Company }) {
  const inner = (
    <>
      <CompanyMark src={company.logoUrl} name={company.name} size={24} />
      <span className="font-semibold text-ink">{company.name}</span>
    </>
  )

  if (company.url) {
    return (
      <a
        href={company.url}
        className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap no-underline hover:underline hover:decoration-line underline-offset-[3px]"
        rel="noreferrer"
        target="_blank"
      >
        {inner}
      </a>
    )
  }

  return <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">{inner}</span>
}

export function InterfaceCard({
  item,
  saved = false,
  onSave,
  onDone,
}: {
  item: InterfaceItem | DemoItem
  saved?: boolean
  onSave?: () => void
  onDone?: () => void
}) {
  const demo = item as DemoItem
  const [vote, setVote] = useState<'like' | 'dislike' | null>(null)
  const [localSaved, setLocalSaved] = useState(false)
  const isSaved = onSave ? saved : localSaved
  const [choice, setChoice] = useState<string | null>(null)
  const [reply, setReply] = useState('')
  const [sent, setSent] = useState(false)
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="flex border-b border-line bg-surface">
      <div
        className="flex w-10 shrink-0 items-start justify-center pt-[22px]"
        style={{ background: railBackground(item.sourceBrandColor) }}
        title={item.sourceName}
      >
        <img
          src={item.sourceFaviconUrl}
          alt=""
          width={16}
          height={16}
          className="h-4 w-4 rounded-[3px] object-contain"
        />
      </div>
      <div className="min-w-0 flex-1 px-5 py-5">
        <div className="mb-2 flex items-start justify-between gap-4">
          <p className="m-0 min-w-0 text-[18px] leading-8 tracking-[-0.02em] md:text-[19px]">
            <span className="font-semibold text-ink">{item.action}</span>{' '}
            {item.sentence.map((part, index) => {
              if (part.type === 'text') {
                return (
                  <span key={index} className="text-mute">
                    {part.value}
                  </span>
                )
              }
              if (part.type === 'person') {
                const person = personAt(item, part.index)
                return person ? <PersonName key={index} person={person} /> : null
              }
              return item.company ? (
                <CompanyName key={index} company={item.company} />
              ) : null
            })}
          </p>
          <a
            href={item.sourceUrl}
            className="mt-1 inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-faint no-underline hover:text-leaf"
            rel="noreferrer"
            target="_blank"
          >
            Open
            <ExternalLink size={13} />
          </a>
        </div>

        {demo.summary ? (
          <p className="mt-0 mb-3 text-[14px] leading-[21px] text-mute">{demo.summary}</p>
        ) : null}

        {item.content ? (
          <p className="mt-0 mb-3 text-[14px] leading-[21px] text-mute">
            {expanded || item.content.length < 140
              ? item.content
              : `${item.content.slice(0, 140)}…`}
            {item.content.length >= 140 ? (
              <>
                {' '}
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-[14px] font-semibold text-leaf"
                  onClick={() => setExpanded((value) => !value)}
                >
                  {expanded ? 'See less' : 'See more'}
                </button>
              </>
            ) : null}
          </p>
        ) : null}

        {demo.media ? (
          <div className="mb-3 overflow-hidden rounded-[8px] bg-wash">
            <div className="flex h-40 items-end justify-between bg-[linear-gradient(135deg,#d7e4dc,#f3f6f4)] px-4 py-3">
              <span className="text-[13px] font-semibold text-mute">
                {demo.media === 'video' ? 'Video' : 'Image'}
              </span>
              {demo.mediaLabel ? (
                <span className="rounded-full bg-ink-soft px-2 py-0.5 text-[12px] font-semibold text-white">
                  {demo.mediaLabel}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}

        {demo.choices ? (
          <div className="mb-3">
            <p className="mt-0 mb-2 text-[13px] font-semibold text-mute">
              How would you like to act?
            </p>
            <div className="flex flex-wrap gap-2">
              {demo.choices.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setChoice(option)}
                  className={`rounded-full border-0 px-3 py-1.5 text-[13px] font-semibold ${
                    choice === option
                      ? 'bg-ink text-white'
                      : 'bg-wash text-ink hover:bg-leaf-soft'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {demo.reply ? (
          <form
            className="mb-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (reply.trim()) setSent(true)
            }}
          >
            <label className="sr-only" htmlFor={`reply-${item.id}`}>
              Reply
            </label>
            <textarea
              id={`reply-${item.id}`}
              value={reply}
              onChange={(event) => setReply(event.target.value)}
              rows={3}
              placeholder="Write a reply"
              className="mb-2 w-full resize-y rounded-[8px] border border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-leaf"
            />
            <button type="submit" className="btn btn-primary px-3.5 py-1.5 text-[13px]">
              {sent ? 'Reply saved' : 'Save reply'}
            </button>
          </form>
        ) : null}

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="m-0 text-[12px] leading-4 text-faint">
            {demo.time ?? 'Sample'} · By {demo.agent ?? 'Sample Agent'}
          </p>
          <div className="flex items-center gap-0.5">
            <IconButton
              label="Like"
              active={vote === 'like'}
              onClick={() => setVote(vote === 'like' ? null : 'like')}
            >
              <ThumbsUp size={16} strokeWidth={1.8} />
            </IconButton>
            <IconButton
              label="Dislike"
              active={vote === 'dislike'}
              onClick={() => setVote(vote === 'dislike' ? null : 'dislike')}
            >
              <ThumbsDown size={16} strokeWidth={1.8} />
            </IconButton>
            <IconButton
              label={isSaved ? 'Saved' : 'Save'}
              active={isSaved}
              onClick={() => {
                if (onSave) onSave()
                else setLocalSaved((value) => !value)
              }}
            >
              <Bookmark
                size={16}
                strokeWidth={1.8}
                fill={isSaved ? 'currentColor' : 'none'}
              />
            </IconButton>
            <IconButton label="Done" tone="leaf" onClick={onDone}>
              <CheckCircle2 size={18} strokeWidth={1.8} />
            </IconButton>
          </div>
        </div>
      </div>
    </article>
  )
}
